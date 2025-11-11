import { Injectable, NotFoundException } from '@nestjs/common';
import { Prisma, TipoMovimientoCredito } from '@prisma/client';

import { PrismaService } from '../prisma/prisma.service';
import { CreatePaymentDto } from './dto/create-payment.dto';

@Injectable()
export class CreditService {
  constructor(private readonly prisma: PrismaService) {}

  async getAccountByClient(clientId: string) {
    const account = await this.prisma.creditAccount.findUnique({
      where: { clientId },
      include: {
        client: true,
        movimientos: {
          orderBy: { createdAt: 'desc' },
        },
      },
    });

    if (!account) {
      throw new NotFoundException(`Cuenta de crédito para cliente ${clientId} no encontrada`);
    }

    return account;
  }

  async createPayment(clientId: string, dto: CreatePaymentDto) {
    const account = await this.prisma.creditAccount.findUnique({
      where: { clientId },
    });

    if (!account) {
      throw new NotFoundException(`Cuenta de crédito para cliente ${clientId} no encontrada`);
    }

    const montoDecimal = new Prisma.Decimal(dto.monto);
    const nuevoSaldo = new Prisma.Decimal(account.saldoActual).minus(montoDecimal);

    return this.prisma.$transaction(async (tx) => {
      await tx.creditMovimiento.create({
        data: {
          accountId: account.id,
          monto: montoDecimal,
          descripcion: dto.descripcion,
          tipoMovimiento: TipoMovimientoCredito.ABONO,
          ventaId: dto.ventaId,
        },
      });

      const updatedAccount = await tx.creditAccount.update({
        where: { id: account.id },
        data: {
          saldoActual: nuevoSaldo,
        },
        include: {
          client: true,
          movimientos: {
            orderBy: { createdAt: 'desc' },
          },
        },
      });

      return updatedAccount;
    });
  }

  async toggleInterest(clientId: string, status: boolean) {
    try {
      return await this.prisma.creditAccount.update({
        where: { clientId },
        data: {
          cobraIntereses: status,
        },
        include: {
          client: true,
        },
      });
    } catch (error) {
      throw new NotFoundException(`Cuenta de crédito para cliente ${clientId} no encontrada`);
    }
  }
}

