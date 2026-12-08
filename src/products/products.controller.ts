import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';

import { Roles } from '../common/decorators/roles.decorator';
import { Role } from '../common/enums/role.enum';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { PaginationQueryDto } from '../common/dto/pagination-query.dto';
import { CreateCategoryDto } from './dto/create-category.dto';
import { CreateProductDto } from './dto/create-product.dto';
import { CreateProviderDto } from './dto/create-provider.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { UpdateProviderDto } from './dto/update-provider.dto';
import { ProductsService } from './products.service';

@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Post()
  @Roles(Role.ADMIN, Role.BODEGUERO)
  async create(@Body() dto: CreateProductDto) {
    const result = await this.productsService.createProduct(dto);
    return {
      status: 'success',
      data: result,
    };
  }

  @Get()
  @Roles(Role.ADMIN, Role.BODEGUERO, Role.CAJERO)
  async findAll(@Query() query: PaginationQueryDto) {
    const result = await this.productsService.findAllProducts(query);
    return {
      status: 'success',
      data: result,
    };
  }

  @Get('low-stock')
  @Roles(Role.ADMIN, Role.BODEGUERO)
  async findLowStock() {
    const result = await this.productsService.findLowStockProducts();
    return {
      status: 'success',
      data: result,
    };
  }

  @Get(':id')
  @Roles(Role.ADMIN, Role.BODEGUERO, Role.CAJERO)
  async findOne(@Param('id') id: string) {
    const result = await this.productsService.findOneProduct(id);
    return {
      status: 'success',
      data: result,
    };
  }

  @Patch(':id')
  @Roles(Role.ADMIN, Role.BODEGUERO)
  async update(@Param('id') id: string, @Body() dto: UpdateProductDto) {
    const result = await this.productsService.updateProduct(id, dto);
    return {
      status: 'success',
      data: result,
    };
  }

  @Delete(':id')
  @Roles(Role.ADMIN)
  async remove(@Param('id') id: string) {
    const result = await this.productsService.removeProduct(id);
    return {
      status: 'success',
      data: result,
    };
  }

  // Categories
  @Post('categories')
  @Roles(Role.ADMIN, Role.BODEGUERO)
  async createCategory(@Body() dto: CreateCategoryDto) {
    const result = await this.productsService.createCategory(dto);
    return {
      status: 'success',
      data: result,
    };
  }

  @Get('categories')
  @Roles(Role.ADMIN, Role.BODEGUERO, Role.CAJERO)
  async findCategories() {
    const result = await this.productsService.findAllCategories();
    return {
      status: 'success',
      data: result,
    };
  }

  @Patch('categories/:id')
  @Roles(Role.ADMIN, Role.BODEGUERO)
  async updateCategory(@Param('id') id: string, @Body() dto: UpdateCategoryDto) {
    const result = await this.productsService.updateCategory(id, dto);
    return {
      status: 'success',
      data: result,
    };
  }

  @Delete('categories/:id')
  @Roles(Role.ADMIN)
  async removeCategory(@Param('id') id: string) {
    const result = await this.productsService.removeCategory(id);
    return {
      status: 'success',
      data: result,
    };
  }

  // Providers
  @Post('providers')
  @Roles(Role.ADMIN, Role.BODEGUERO)
  async createProvider(@Body() dto: CreateProviderDto) {
    const result = await this.productsService.createProvider(dto);
    return {
      status: 'success',
      data: result,
    };
  }

  @Get('providers')
  @Roles(Role.ADMIN, Role.BODEGUERO, Role.CAJERO)
  async findProviders() {
    const result = await this.productsService.findAllProviders();
    return {
      status: 'success',
      data: result,
    };
  }

  @Patch('providers/:id')
  @Roles(Role.ADMIN, Role.BODEGUERO)
  async updateProvider(@Param('id') id: string, @Body() dto: UpdateProviderDto) {
    const result = await this.productsService.updateProvider(id, dto);
    return {
      status: 'success',
      data: result,
    };
  }

  @Delete('providers/:id')
  @Roles(Role.ADMIN)
  async removeProvider(@Param('id') id: string) {
    const result = await this.productsService.removeProvider(id);
    return {
      status: 'success',
      data: result,
    };
  }
}

