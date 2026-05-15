import { ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  IsBooleanString,
  IsInt,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';

export class FilterProvinceDto {
  @ApiPropertyOptional({
    example: 'RM',
    description: 'Filtra per codice della provincia',
    maxLength: 10,
  })
  @IsOptional()
  @IsString()
  @MaxLength(10)
  codice?: string;

  @ApiPropertyOptional({
    example: 'RM',
    description: 'Filtra per sigla della provincia',
    maxLength: 5,
  })
  @IsOptional()
  @IsString()
  @MaxLength(5)
  sigla?: string;

  @ApiPropertyOptional({
    example: 'Roma',
    description: 'Filtra per descrizione della provincia',
    maxLength: 100,
  })
  @IsOptional()
  @IsString()
  @MaxLength(100)
  descrizione?: string;

  @ApiPropertyOptional({
    example: 1,
    description: 'Filtra per ID della regione',
  })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  idRegione?: number;

  @ApiPropertyOptional({
    example: 'true',
    description: 'Filtra per stato attivo',
    enum: ['true', 'false'],
  })
  @IsOptional()
  @IsBooleanString()
  attivo?: string;
}
