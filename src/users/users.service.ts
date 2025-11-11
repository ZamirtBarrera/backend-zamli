import { Injectable, NotFoundException } from '@nestjs/common';
import { Prisma, RoleName } from '@prisma/client';
import * as bcrypt from 'bcrypt';
import { ConfigService } from '@nestjs/config';

import { PrismaService } from '../prisma/prisma.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Injectable()
export class UsersService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly configService: ConfigService,
  ) {}

  private async hashPassword(password: string): Promise<string> {
    const saltOrRounds = this.configService.get<number>('auth.bcryptSaltOrRounds', 10);
    return bcrypt.hash(password, saltOrRounds);
  }

  async create(dto: CreateUserDto) {
    const hashed = await this.hashPassword(dto.password);
    const created = await this.prisma.user.create({
      data: {
        nombre: dto.nombre,
        apellido: dto.apellido,
        email: dto.email,
        password: hashed,
        role: dto.role as RoleName,
      },
    });

    return this.findOne(created.id);
  }

  async findAll() {
    const users = await this.prisma.user.findMany({
      orderBy: { createdAt: 'desc' },
    });

    return users.map((user) => this.mapUser(user));
  }

  async findOne(id: string) {
    const user = await this.prisma.user.findUnique({
      where: { id },
      include: undefined,
    });

    if (!user) {
      throw new NotFoundException(`Usuario con id ${id} no encontrado`);
    }

    return this.mapUser(user);
  }

  async findByEmail(email: string) {
    return this.prisma.user.findUnique({
      where: { email },
      include: undefined,
    });
  }

  async update(id: string, dto: UpdateUserDto) {
    const data: Prisma.UserUpdateInput = {
      nombre: dto.nombre,
      apellido: dto.apellido,
      email: dto.email,
      role: dto.role as RoleName | undefined,
    };

    if (dto.password) {
      data.password = await this.hashPassword(dto.password);
    }

    try {
      const user = await this.prisma.user.update({
        where: { id },
        data,
        include: undefined,
      });
      return this.mapUser(user);
    } catch (error) {
      throw new NotFoundException(`Usuario con id ${id} no encontrado`);
    }
  }

  async remove(id: string) {
    try {
      await this.prisma.user.delete({
        where: { id },
      });
      return { message: 'Usuario eliminado' };
    } catch (error) {
      throw new NotFoundException(`Usuario con id ${id} no encontrado`);
    }
  }

  private mapUser(user: Prisma.UserGetPayload<{}>) {
    const { password: _, ...rest } = user;
    return {
      ...rest,
    };
  }
}

