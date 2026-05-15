import { ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  IsBooleanString,
  IsInt,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';

export class FilterRegioniDto {
  @ApiPropertyOptional({
    example: 'LAZ',
    description: 'Filtra per codice della regione',
    maxLength: 10,
  })
  @IsOptional()
  @IsString()
  @MaxLength(10)
  codice?: string;

  @ApiPropertyOptional({
    example: 'Lazio',
    description: 'Filtra per descrizione della regione',
    maxLength: 100,
  })
  @IsOptional()
  @IsString()
  @MaxLength(100)
  descrizione?: string;

  @ApiPropertyOptional({
    example: 1,
    description: 'Filtra per ID dello stato',
  })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  idStato?: number;

  @ApiPropertyOptional({
    example: 'true',
    description: 'Filtra per stato attivo',
    enum: ['true', 'false'],
  })
  @IsOptional()
  @IsBooleanString()
  attivo?: string;
}
