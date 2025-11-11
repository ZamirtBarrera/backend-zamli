import {
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsPositive,
  IsString,
  Min,
} from 'class-validator';
import { Type } from 'class-transformer';
import { TipoMedida } from '@prisma/client';

export class CreateProductDto {
  @IsString()
  @IsNotEmpty()
  nombre!: string;

  @IsString()
  @IsNotEmpty()
  codigoBarras!: string;

  @IsString()
  @IsOptional()
  descripcion?: string;

  @Type(() => Number)
  @IsNumber({ allowNaN: false, allowInfinity: false })
  @IsPositive()
  precio!: number;

  @Type(() => Number)
  @IsInt()
  @Min(0)
  stockActual!: number;

  @Type(() => Number)
  @IsInt()
  @Min(0)
  stockMinimo!: number;

  @IsEnum(TipoMedida)
  tipoMedida!: TipoMedida;

  @IsString()
  @IsNotEmpty()
  categoryId!: string;

  @IsString()
  @IsOptional()
  providerId?: string;
}

