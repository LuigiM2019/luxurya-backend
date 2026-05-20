import { ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { TipoIndirizzoCliente } from '../../generated/prisma/client';
import {
  IsBooleanString,
  IsEnum,
  IsInt,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';

export class FilterClientiIndirizziDto {
  @ApiPropertyOptional({
    example: 1,
    description: 'Filtra per ID cliente',
  })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  idCliente?: number;

  @ApiPropertyOptional({
    example: 1,
    description: 'Filtra per ID comune',
  })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  idComune?: number;

  @ApiPropertyOptional({
    enum: TipoIndirizzoCliente,
    example: TipoIndirizzoCliente.SEDE_OPERATIVA,
    description: "Filtra per tipologia dell'indirizzo",
  })
  @IsOptional()
  @IsEnum(TipoIndirizzoCliente)
  tipo?: TipoIndirizzoCliente;

  @ApiPropertyOptional({
    example: 'true',
    description: 'Filtra per indirizzo principale',
    enum: ['true', 'false'],
  })
  @IsOptional()
  @IsBooleanString()
  principale?: string;

  @ApiPropertyOptional({
    example: 'true',
    description: "Filtra per stato attivo dell'indirizzo",
    enum: ['true', 'false'],
  })
  @IsOptional()
  @IsBooleanString()
  attivo?: string;

  @ApiPropertyOptional({
    example: '80100',
    description: 'Filtra per CAP',
    maxLength: 10,
  })
  @IsOptional()
  @IsString()
  @MaxLength(10)
  cap?: string;

  @ApiPropertyOptional({
    example: 'roma',
    description: 'Ricerca testuale su indirizzo, località e CAP',
    maxLength: 150,
  })
  @IsOptional()
  @IsString()
  @MaxLength(150)
  search?: string;
}
