import { Body, Controller, Get, Post, Req, UseGuards } from '@nestjs/common';

import { Roles } from '../common/decorators/roles.decorator';
import { Role } from '../common/enums/role.enum';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { CreateAdjustmentDto } from './dto/create-adjustment.dto';
import { InventoryService } from './inventory.service';

@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(Role.ADMIN, Role.BODEGUERO)
@Controller('inventory')
export class InventoryController {
  constructor(private readonly inventoryService: InventoryService) {}

  @Get('logs')
  findLogs() {
    return this.inventoryService.findLogs();
  }

  @Post('adjustments')
  createAdjustment(@Req() req: any, @Body() dto: CreateAdjustmentDto) {
    return this.inventoryService.createAdjustment(req.user.id, dto);
  }
}

