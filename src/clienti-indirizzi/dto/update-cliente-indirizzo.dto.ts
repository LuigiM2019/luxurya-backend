import { ApiPropertyOptional } from '@nestjs/swagger';
import { TipoIndirizzoCliente } from '../../generated/prisma/client';
import {
  IsBoolean,
  IsEnum,
  IsInt,
  IsNumber,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';

export class UpdateClienteIndirizzoDto {
  @ApiPropertyOptional({
    example: 1,
    description: 'ID del cliente',
  })
  @IsOptional()
  @IsInt()
  idCliente?: number;

  @ApiPropertyOptional({
    enum: TipoIndirizzoCliente,
    example: TipoIndirizzoCliente.SEDE_OPERATIVA,
    description: "Tipologia dell'indirizzo cliente",
  })
  @IsOptional()
  @IsEnum(TipoIndirizzoCliente)
  tipo?: TipoIndirizzoCliente;

  @ApiPropertyOptional({
    example: 'Via Roma',
    description: 'Indirizzo',
    maxLength: 150,
  })
  @IsOptional()
  @IsString()
  @MaxLength(150)
  indirizzo?: string;

  @ApiPropertyOptional({
    example: '10',
    description: 'Numero civico',
    maxLength: 20,
  })
  @IsOptional()
  @IsString()
  @MaxLength(20)
  civico?: string;

  @ApiPropertyOptional({
    example: '80100',
    description: 'CAP',
    maxLength: 10,
  })
  @IsOptional()
  @IsString()
  @MaxLength(10)
  cap?: string;

  @ApiPropertyOptional({
    example: 1,
    description: 'ID del comune',
  })
  @IsOptional()
  @IsInt()
  idComune?: number;

  @ApiPropertyOptional({
    example: 'Centro Direzionale',
    description: 'Località',
    maxLength: 100,
  })
  @IsOptional()
  @IsString()
  @MaxLength(100)
  localita?: string;

  @ApiPropertyOptional({
    example: 40.851775,
    description: 'Latitudine',
  })
  @IsOptional()
  @IsNumber()
  latitudine?: number;

  @ApiPropertyOptional({
    example: 14.268124,
    description: 'Longitudine',
  })
  @IsOptional()
  @IsNumber()
  longitudine?: number;

  @ApiPropertyOptional({
    example: 'ChIJ1234567890',
    description: 'Google Place ID',
    maxLength: 255,
  })
  @IsOptional()
  @IsString()
  @MaxLength(255)
  placeId?: string;

  @ApiPropertyOptional({
    example: true,
    description: 'Indica se è l’indirizzo principale',
  })
  @IsOptional()
  @IsBoolean()
  principale?: boolean;

  @ApiPropertyOptional({
    example: true,
    description: "Indica se l'indirizzo è attivo",
  })
  @IsOptional()
  @IsBoolean()
  attivo?: boolean;
}
