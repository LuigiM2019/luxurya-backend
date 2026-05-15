import { ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsBooleanString,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';

export class FilterZoneDto {
  @ApiPropertyOptional({
    example: 'napoli',
    description: 'Filtra per descrizione della zona',
    maxLength: 255,
  })
  @IsOptional()
  @IsString()
  @MaxLength(255)
  descrizione?: string;

  @ApiPropertyOptional({
    example: 'true',
    description: 'Filtra per stato attivo della zona',
    enum: ['true', 'false'],
  })
  @IsOptional()
  @IsBooleanString()
  attivo?: string;
}
