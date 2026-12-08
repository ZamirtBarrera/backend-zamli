import { Injectable, NotFoundException } from '@nestjs/common';
import { Prisma } from '@prisma/client';

import { PaginationQueryDto } from '../common/dto/pagination-query.dto';
import { PrismaService } from '../prisma/prisma.service';
import { CreateCategoryDto } from './dto/create-category.dto';
import { CreateProductDto } from './dto/create-product.dto';
import { CreateProviderDto } from './dto/create-provider.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { UpdateProviderDto } from './dto/update-provider.dto';

@Injectable()
export class ProductsService {
  constructor(private readonly prisma: PrismaService) {}

  async createProduct(dto: CreateProductDto) {
    try {
      return await this.prisma.product.create({
        data: {
          nombre: dto.nombre,
          codigoBarras: dto.codigoBarras,
          descripcion: dto.descripcion,
          precio: new Prisma.Decimal(dto.precio),
          stockActual: dto.stockActual,
          stockMinimo: dto.stockMinimo,
          tipoMedida: dto.tipoMedida,
          categoryId: dto.categoryId,
          providerId: dto.providerId,
        },
        include: this.productInclude(),
      });
    } catch (error) {
      console.error('Error en createProduct:', error);
      throw error;
    }
  }

  async findAllProducts(query: PaginationQueryDto) {
    try {
      const page = query.page ?? 0;
      const limit = query.limit ?? 25;
      const where: Prisma.ProductWhereInput = query.search
        ? {
            OR: [
              { nombre: { contains: query.search, mode: 'insensitive' } },
              { descripcion: { contains: query.search, mode: 'insensitive' } },
            ],
          }
        : {};

      const [items, total] = await this.prisma.$transaction([
        this.prisma.product.findMany({
          where,
          include: this.productInclude(),
          skip: page * limit,
          take: limit,
          orderBy: { nombre: 'asc' },
        }),
        this.prisma.product.count({ where }),
      ]);

      return {
        data: items,
        total,
        page,
        limit,
      };
    } catch (error) {
      console.error('Error en findAllProducts:', error);
      throw error;
    }
  }

  async findOneProduct(id: string) {
    try {
      const product = await this.prisma.product.findUnique({
        where: { id },
        include: this.productInclude(),
      });

      if (!product) {
        throw new NotFoundException(`Producto con id ${id} no encontrado`);
      }

      return product;
    } catch (error) {
      console.error('Error en findOneProduct:', error);
      if (error instanceof NotFoundException) {
        throw error;
      }
      throw error;
    }
  }

  async updateProduct(id: string, dto: UpdateProductDto) {
    try {
      return await this.prisma.product.update({
        where: { id },
        data: {
          nombre: dto.nombre,
          codigoBarras: dto.codigoBarras,
          descripcion: dto.descripcion,
          precio: dto.precio ? new Prisma.Decimal(dto.precio) : undefined,
          stockActual: dto.stockActual,
          stockMinimo: dto.stockMinimo,
          tipoMedida: dto.tipoMedida,
          categoryId: dto.categoryId,
          providerId: dto.providerId,
        },
        include: this.productInclude(),
      });
    } catch (error) {
      console.error('Error en updateProduct:', error);
      if (error instanceof Prisma.PrismaClientKnownRequestError) {
        if (error.code === 'P2025') {
          throw new NotFoundException(`Producto con id ${id} no encontrado`);
        }
      }
      throw error;
    }
  }

  async removeProduct(id: string) {
    try {
      await this.prisma.product.delete({ where: { id } });
      return { message: 'Producto eliminado' };
    } catch (error) {
      console.error('Error en removeProduct:', error);
      if (error instanceof Prisma.PrismaClientKnownRequestError) {
        if (error.code === 'P2025') {
          throw new NotFoundException(`Producto con id ${id} no encontrado`);
        }
      }
      throw error;
    }
  }

  async findLowStockProducts() {
    try {
      const products = await this.prisma.product.findMany({
        include: this.productInclude(),
      });

      return products.filter((product) => product.stockActual <= product.stockMinimo);
    } catch (error) {
      console.error('Error en findLowStockProducts:', error);
      throw error;
    }
  }

  private productInclude(): Prisma.ProductInclude {
    return {
      category: true,
      provider: true,
    };
  }

  // Category CRUD
  async createCategory(dto: CreateCategoryDto) {
    try {
      return await this.prisma.category.create({ data: dto });
    } catch (error) {
      console.error('Error en createCategory:', error);
      throw error;
    }
  }

  async findAllCategories() {
    try {
      return await this.prisma.category.findMany({ orderBy: { nombre: 'asc' } });
    } catch (error) {
      console.error('Error en findAllCategories:', error);
      throw error;
    }
  }

  async updateCategory(id: string, dto: UpdateCategoryDto) {
    try {
      return await this.prisma.category.update({ where: { id }, data: dto });
    } catch (error) {
      console.error('Error en updateCategory:', error);
      if (error instanceof Prisma.PrismaClientKnownRequestError) {
        if (error.code === 'P2025') {
          throw new NotFoundException(`Categoría con id ${id} no encontrada`);
        }
      }
      throw error;
    }
  }

  async removeCategory(id: string) {
    try {
      await this.prisma.category.delete({ where: { id } });
      return { message: 'Categoría eliminada' };
    } catch (error) {
      console.error('Error en removeCategory:', error);
      if (error instanceof Prisma.PrismaClientKnownRequestError) {
        if (error.code === 'P2025') {
          throw new NotFoundException(`Categoría con id ${id} no encontrada`);
        }
      }
      throw error;
    }
  }

  // Provider CRUD
  async createProvider(dto: CreateProviderDto) {
    try {
      return await this.prisma.provider.create({ data: dto });
    } catch (error) {
      console.error('Error en createProvider:', error);
      throw error;
    }
  }

  async findAllProviders() {
    try {
      return await this.prisma.provider.findMany({ orderBy: { nombre: 'asc' } });
    } catch (error) {
      console.error('Error en findAllProviders:', error);
      throw error;
    }
  }

  async updateProvider(id: string, dto: UpdateProviderDto) {
    try {
      return await this.prisma.provider.update({ where: { id }, data: dto });
    } catch (error) {
      console.error('Error en updateProvider:', error);
      if (error instanceof Prisma.PrismaClientKnownRequestError) {
        if (error.code === 'P2025') {
          throw new NotFoundException(`Proveedor con id ${id} no encontrado`);
        }
      }
      throw error;
    }
  }

  async removeProvider(id: string) {
    try {
      await this.prisma.provider.delete({ where: { id } });
      return { message: 'Proveedor eliminado' };
    } catch (error) {
      console.error('Error en removeProvider:', error);
      if (error instanceof Prisma.PrismaClientKnownRequestError) {
        if (error.code === 'P2025') {
          throw new NotFoundException(`Proveedor con id ${id} no encontrado`);
        }
      }
      throw error;
    }
  }
}

