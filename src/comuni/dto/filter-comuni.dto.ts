import { ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  IsBooleanString,
  IsInt,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';

export class FilterComuniDto {
  @ApiPropertyOptional({
    example: '058091',
    description: 'Filtra per codice ISTAT del comune',
    maxLength: 20,
  })
  @IsOptional()
  @IsString()
  @MaxLength(20)
  codiceIstat?: string;

  @ApiPropertyOptional({
    example: 'Roma',
    description: 'Filtra per descrizione del comune',
    maxLength: 150,
  })
  @IsOptional()
  @IsString()
  @MaxLength(150)
  descrizione?: string;

  @ApiPropertyOptional({
    example: '00100',
    description: 'Filtra per CAP del comune',
    maxLength: 10,
  })
  @IsOptional()
  @IsString()
  @MaxLength(10)
  cap?: string;

  @ApiPropertyOptional({
    example: 1,
    description: 'Filtra per ID della provincia',
  })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  idProvincia?: number;

  @ApiPropertyOptional({
    example: 'true',
    description: 'Filtra per stato attivo',
    enum: ['true', 'false'],
  })
  @IsOptional()
  @IsBooleanString()
  attivo?: string;
}
