import { ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { TipoCliente } from '../../generated/prisma/client';
import {
  IsBooleanString,
  IsEnum,
  IsInt,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';

export class FilterClientiDto {
  @ApiPropertyOptional({
    enum: TipoCliente,
    example: TipoCliente.AZIENDA,
    description: 'Filtra per tipologia cliente',
  })
  @IsOptional()
  @IsEnum(TipoCliente)
  tipo?: TipoCliente;

  @ApiPropertyOptional({
    example: 'true',
    description: 'Filtra per stato attivo del cliente',
    enum: ['true', 'false'],
  })
  @IsOptional()
  @IsBooleanString()
  attivo?: string;

  @ApiPropertyOptional({
    example: 'Luxurya Parfum Milano',
    description: 'Filtra per denominazione',
    maxLength: 150,
  })
  @IsOptional()
  @IsString()
  @MaxLength(150)
  denominazione?: string;

  @ApiPropertyOptional({
    example: 'Luxurya Parfum SRL',
    description: 'Filtra per ragione sociale',
    maxLength: 150,
  })
  @IsOptional()
  @IsString()
  @MaxLength(150)
  ragioneSociale?: string;

  @ApiPropertyOptional({
    example: 'Mario',
    description: 'Filtra per nome',
    maxLength: 100,
  })
  @IsOptional()
  @IsString()
  @MaxLength(100)
  nome?: string;

  @ApiPropertyOptional({
    example: 'Rossi',
    description: 'Filtra per cognome',
    maxLength: 100,
  })
  @IsOptional()
  @IsString()
  @MaxLength(100)
  cognome?: string;

  @ApiPropertyOptional({
    example: '12345678901',
    description: 'Filtra per partita IVA',
    maxLength: 20,
  })
  @IsOptional()
  @IsString()
  @MaxLength(20)
  piva?: string;

  @ApiPropertyOptional({
    example: 'RSSMRA80A01H501U',
    description: 'Filtra per codice fiscale',
    maxLength: 20,
  })
  @IsOptional()
  @IsString()
  @MaxLength(20)
  codiceFiscale?: string;

  @ApiPropertyOptional({
    example: 'cliente@luxurya.it',
    description: 'Filtra per email',
    maxLength: 150,
  })
  @IsOptional()
  @IsString()
  @MaxLength(150)
  email?: string;

  @ApiPropertyOptional({
    example: 'cliente@pec.it',
    description: 'Filtra per PEC',
    maxLength: 150,
  })
  @IsOptional()
  @IsString()
  @MaxLength(150)
  pec?: string;

  @ApiPropertyOptional({
    example: 1,
    description: 'Filtra per ID zona',
  })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  idZona?: number;

  @ApiPropertyOptional({
    example: 'luxurya',
    description:
      'Ricerca testuale su denominazione, ragione sociale, nome, cognome, partita IVA, codice fiscale, email e PEC',
    maxLength: 150,
  })
  @IsOptional()
  @IsString()
  @MaxLength(150)
  search?: string;
}
