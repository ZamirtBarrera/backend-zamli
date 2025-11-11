import { ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { Prisma, TipoMovimientoStock } from '@prisma/client';

import { PrismaService } from '../prisma/prisma.service';
import { CreateAdjustmentDto } from './dto/create-adjustment.dto';

@Injectable()
export class InventoryService {
  constructor(private readonly prisma: PrismaService) {}

  async findLogs() {
    return this.prisma.stockLog.findMany({
      include: {
        product: true,
        user: {
          select: { id: true, nombre: true, apellido: true, role: true },
        },
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async createAdjustment(userId: string, dto: CreateAdjustmentDto) {
    const product = await this.prisma.product.findUnique({ where: { id: dto.productId } });
    if (!product) {
      throw new NotFoundException(`Producto con id ${dto.productId} no encontrado`);
    }

    const newStock = product.stockActual + dto.cantidad;
    if (newStock < 0) {
      throw new ForbiddenException('El ajuste no puede dejar el stock negativo');
    }

    return this.prisma.$transaction(async (tx) => {
      const updatedProduct = await tx.product.update({
        where: { id: dto.productId },
        data: { stockActual: newStock },
      });

      const log = await tx.stockLog.create({
        data: {
          productId: dto.productId,
          userId,
          cantidad: dto.cantidad,
          descripcion: dto.descripcion,
          tipoMovimiento: TipoMovimientoStock.AJUSTE,
        },
      });

      return { product: updatedProduct, log };
    });
  }
}

