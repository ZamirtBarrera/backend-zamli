import { Injectable, NotFoundException } from '@nestjs/common';
import { Prisma } from '@prisma/client';

import { PrismaService } from '../prisma/prisma.service';
import { CreateClientDto } from './dto/create-client.dto';
import { UpdateClientDto } from './dto/update-client.dto';

@Injectable()
export class ClientsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateClientDto) {
    const data: Prisma.ClientCreateInput = {
      nombre: dto.nombre,
      apellido: dto.apellido,
      email: dto.email,
      telefono: dto.telefono,
      creditAccount: {
        create: {
          limiteCredito: new Prisma.Decimal(dto.limiteCredito ?? 0),
          saldoActual: new Prisma.Decimal(0),
          cobraIntereses: dto.cobraIntereses ?? false,
        },
      },
    };

    return this.prisma.client.create({
      data,
      include: this.defaultInclude(),
    });
  }

  async findAll() {
    return this.prisma.client.findMany({
      include: this.defaultInclude(),
      orderBy: { nombre: 'asc' },
    });
  }

  async findOne(id: string) {
    const client = await this.prisma.client.findUnique({
      where: { id },
      include: this.defaultInclude(),
    });

    if (!client) {
      throw new NotFoundException(`Cliente con id ${id} no encontrado`);
    }

    return client;
  }

  async update(id: string, dto: UpdateClientDto) {
    try {
      return await this.prisma.client.update({
        where: { id },
        data: {
          nombre: dto.nombre,
          apellido: dto.apellido,
          email: dto.email,
          telefono: dto.telefono,
          creditAccount: dto.limiteCredito !== undefined || dto.cobraIntereses !== undefined
            ? {
                update: {
                  limiteCredito:
                    dto.limiteCredito !== undefined
                      ? new Prisma.Decimal(dto.limiteCredito)
                      : undefined,
                  cobraIntereses: dto.cobraIntereses,
                },
              }
            : undefined,
        },
        include: this.defaultInclude(),
      });
    } catch (error) {
      throw new NotFoundException(`Cliente con id ${id} no encontrado`);
    }
  }

  async remove(id: string) {
    try {
      await this.prisma.client.delete({ where: { id } });
      return { message: 'Cliente eliminado' };
    } catch (error) {
      throw new NotFoundException(`Cliente con id ${id} no encontrado`);
    }
  }

  private defaultInclude(): Prisma.ClientInclude {
    return {
      creditAccount: true,
    };
  }
}

