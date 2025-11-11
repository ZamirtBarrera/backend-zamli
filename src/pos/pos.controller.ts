import { Body, Controller, Post, Req, UseGuards } from '@nestjs/common';

import { Roles } from '../common/decorators/roles.decorator';
import { Role } from '../common/enums/role.enum';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { CreateSaleDto } from './dto/create-sale.dto';
import { PosService } from './pos.service';

@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(Role.ADMIN, Role.CAJERO)
@Controller('pos')
export class PosController {
  constructor(private readonly posService: PosService) {}

  @Post('sale')
  createSale(@Req() req: any, @Body() dto: CreateSaleDto) {
    return this.posService.createSale(req.user.id, dto);
  }
}

