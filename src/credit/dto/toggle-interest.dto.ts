import { IsBoolean } from 'class-validator';

export class ToggleInterestDto {
  @IsBoolean()
  status!: boolean;
}

