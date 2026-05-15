import { ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsBooleanString,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';

export class FilterStatiDto {
  @ApiPropertyOptional({
    example: 'IT',
    description: 'Filtra per codice dello stato',
    maxLength: 10,
  })
  @IsOptional()
  @IsString()
  @MaxLength(10)
  codice?: string;

  @ApiPropertyOptional({
    example: 'Italia',
    description: 'Filtra per descrizione dello stato',
    maxLength: 100,
  })
  @IsOptional()
  @IsString()
  @MaxLength(100)
  descrizione?: string;

  @ApiPropertyOptional({
    example: 'true',
    description: 'Filtra per stato attivo',
    enum: ['true', 'false'],
  })
  @IsOptional()
  @IsBooleanString()
  attivo?: string;
}
