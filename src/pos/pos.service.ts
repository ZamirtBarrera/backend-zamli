import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import {
  Prisma,
  TipoMovimientoCredito,
  TipoMovimientoStock,
} from '@prisma/client';

import { PrismaService } from '../prisma/prisma.service';
import { CreateSaleDto, SalePaymentMethod } from './dto/create-sale.dto';

@Injectable()
export class PosService {
  constructor(private readonly prisma: PrismaService) {}

  async createSale(userId: string, dto: CreateSaleDto) {
    const productIds = dto.items.map((item) => item.productId);
    const products = await this.prisma.product.findMany({
      where: { id: { in: productIds } },
    });

    if (products.length !== productIds.length) {
      throw new NotFoundException('Uno o más productos no existen');
    }

    const productMap = new Map(products.map((product) => [product.id, product]));
    const aggregated = new Map<string, number>();
    for (const item of dto.items) {
      aggregated.set(item.productId, (aggregated.get(item.productId) ?? 0) + item.cantidad);
    }

    for (const [productId, quantity] of aggregated.entries()) {
      const product = productMap.get(productId)!;
      if (product.stockActual < quantity) {
        throw new BadRequestException(
          `Stock insuficiente para el producto ${product.nombre}`,
        );
      }
    }

    const total = Array.from(aggregated.entries()).reduce((acc, [productId, quantity]) => {
      const product = productMap.get(productId)!;
      return acc.plus(new Prisma.Decimal(product.precio).times(quantity));
    }, new Prisma.Decimal(0));

    return this.prisma.$transaction(async (tx) => {
      if (dto.paymentMethod === SalePaymentMethod.CREDITO && !dto.clientId) {
        throw new BadRequestException('Se requiere clientId para ventas a crédito');
      }

      const sale = await tx.venta.create({
        data: {
          userId,
          clientId: dto.clientId,
          total,
          paymentMethod: dto.paymentMethod,
        },
      });

      await Promise.all(
        dto.items.map((item) =>
          tx.ventaItem.create({
            data: {
              ventaId: sale.id,
              productId: item.productId,
              cantidad: item.cantidad,
              precioUnitarioHistorico: productMap.get(item.productId)!.precio,
            },
          }),
        ),
      );

      for (const [productId, quantity] of aggregated.entries()) {
        const product = productMap.get(productId)!;
        await tx.product.update({
          where: { id: productId },
          data: {
            stockActual: product.stockActual - quantity,
          },
        });

        await tx.stockLog.create({
          data: {
            productId,
            userId,
            cantidad: -quantity,
            tipoMovimiento: TipoMovimientoStock.VENTA,
            descripcion: `Venta ${sale.id}`,
          },
        });
      }

      if (dto.paymentMethod === SalePaymentMethod.CREDITO && dto.clientId) {
        const account = await tx.creditAccount.findUnique({
          where: { clientId: dto.clientId },
        });

        if (!account) {
          throw new BadRequestException(
            `El cliente ${dto.clientId} no tiene cuenta de crédito`,
          );
        }

        const nuevoSaldo = new Prisma.Decimal(account.saldoActual).plus(total);
        await tx.creditMovimiento.create({
          data: {
            accountId: account.id,
            tipoMovimiento: TipoMovimientoCredito.CARGO_VENTA,
            monto: total,
            descripcion: `Venta ${sale.id}`,
            ventaId: sale.id,
          },
        });

        await tx.creditAccount.update({
          where: { id: account.id },
          data: { saldoActual: nuevoSaldo },
        });
      }

      return tx.venta.findUnique({
        where: { id: sale.id },
        include: {
          items: true,
          cliente: true,
          cajero: {
            select: { id: true, nombre: true, apellido: true },
          },
        },
      });
    });
  }
}

