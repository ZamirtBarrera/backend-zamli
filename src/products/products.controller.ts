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
  create(@Body() dto: CreateProductDto) {
    return this.productsService.createProduct(dto);
  }

  @Get()
  @Roles(Role.ADMIN, Role.BODEGUERO, Role.CAJERO)
  findAll(@Query() query: PaginationQueryDto) {
    return this.productsService.findAllProducts(query);
  }

  @Get('low-stock')
  @Roles(Role.ADMIN, Role.BODEGUERO)
  findLowStock() {
    return this.productsService.findLowStockProducts();
  }

  @Get(':id')
  @Roles(Role.ADMIN, Role.BODEGUERO, Role.CAJERO)
  findOne(@Param('id') id: string) {
    return this.productsService.findOneProduct(id);
  }

  @Patch(':id')
  @Roles(Role.ADMIN, Role.BODEGUERO)
  update(@Param('id') id: string, @Body() dto: UpdateProductDto) {
    return this.productsService.updateProduct(id, dto);
  }

  @Delete(':id')
  @Roles(Role.ADMIN)
  remove(@Param('id') id: string) {
    return this.productsService.removeProduct(id);
  }

  // Categories
  @Post('categories')
  @Roles(Role.ADMIN, Role.BODEGUERO)
  createCategory(@Body() dto: CreateCategoryDto) {
    return this.productsService.createCategory(dto);
  }

  @Get('categories')
  @Roles(Role.ADMIN, Role.BODEGUERO, Role.CAJERO)
  findCategories() {
    return this.productsService.findAllCategories();
  }

  @Patch('categories/:id')
  @Roles(Role.ADMIN, Role.BODEGUERO)
  updateCategory(@Param('id') id: string, @Body() dto: UpdateCategoryDto) {
    return this.productsService.updateCategory(id, dto);
  }

  @Delete('categories/:id')
  @Roles(Role.ADMIN)
  removeCategory(@Param('id') id: string) {
    return this.productsService.removeCategory(id);
  }

  // Providers
  @Post('providers')
  @Roles(Role.ADMIN, Role.BODEGUERO)
  createProvider(@Body() dto: CreateProviderDto) {
    return this.productsService.createProvider(dto);
  }

  @Get('providers')
  @Roles(Role.ADMIN, Role.BODEGUERO, Role.CAJERO)
  findProviders() {
    return this.productsService.findAllProviders();
  }

  @Patch('providers/:id')
  @Roles(Role.ADMIN, Role.BODEGUERO)
  updateProvider(@Param('id') id: string, @Body() dto: UpdateProviderDto) {
    return this.productsService.updateProvider(id, dto);
  }

  @Delete('providers/:id')
  @Roles(Role.ADMIN)
  removeProvider(@Param('id') id: string) {
    return this.productsService.removeProvider(id);
  }
}

