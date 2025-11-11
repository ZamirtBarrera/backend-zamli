import { Body, Controller, Get, Param, Patch, Post, UseGuards } from '@nestjs/common';

import { Roles } from '../common/decorators/roles.decorator';
import { Role } from '../common/enums/role.enum';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { CreditService } from './credit.service';
import { CreatePaymentDto } from './dto/create-payment.dto';
import { ToggleInterestDto } from './dto/toggle-interest.dto';

@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(Role.ADMIN, Role.CAJERO)
@Controller('credit')
export class CreditController {
  constructor(private readonly creditService: CreditService) {}

  @Get(':clientId/account')
  getAccount(@Param('clientId') clientId: string) {
    return this.creditService.getAccountByClient(clientId);
  }

  @Post(':clientId/payment')
  registerPayment(@Param('clientId') clientId: string, @Body() dto: CreatePaymentDto) {
    return this.creditService.createPayment(clientId, dto);
  }

  @Patch(':clientId/toggle-interest')
  toggleInterest(
    @Param('clientId') clientId: string,
    @Body() dto: ToggleInterestDto,
  ) {
    return this.creditService.toggleInterest(clientId, dto.status);
  }
}

