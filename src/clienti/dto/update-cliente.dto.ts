import { ApiPropertyOptional } from '@nestjs/swagger';
import { TipoCliente } from '../../generated/prisma/client';
import {
  IsBoolean,
  IsEmail,
  IsEnum,
  IsInt,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';

export class UpdateClienteDto {
  @ApiPropertyOptional({
    enum: TipoCliente,
    example: TipoCliente.AZIENDA,
    description: 'Tipologia del cliente',
  })
  @IsOptional()
  @IsEnum(TipoCliente)
  tipo?: TipoCliente;

  @ApiPropertyOptional({
    example: 'Luxurya Parfum SRL',
    description: 'Ragione sociale del cliente',
    maxLength: 150,
  })
  @IsOptional()
  @IsString()
  @MaxLength(150)
  ragioneSociale?: string;

  @ApiPropertyOptional({
    example: 'Luxurya Parfum Milano',
    description: 'Denominazione del cliente',
    maxLength: 150,
  })
  @IsOptional()
  @IsString()
  @MaxLength(150)
  denominazione?: string;

  @ApiPropertyOptional({
    example: 'Mario',
    description: 'Nome del referente o cliente privato',
    maxLength: 100,
  })
  @IsOptional()
  @IsString()
  @MaxLength(100)
  nome?: string;

  @ApiPropertyOptional({
    example: 'Rossi',
    description: 'Cognome del referente o cliente privato',
    maxLength: 100,
  })
  @IsOptional()
  @IsString()
  @MaxLength(100)
  cognome?: string;

  @ApiPropertyOptional({
    example: '12345678901',
    description: 'Partita IVA del cliente',
    maxLength: 20,
  })
  @IsOptional()
  @IsString()
  @MaxLength(20)
  piva?: string;

  @ApiPropertyOptional({
    example: 'RSSMRA80A01H501U',
    description: 'Codice fiscale del cliente',
    maxLength: 20,
  })
  @IsOptional()
  @IsString()
  @MaxLength(20)
  codiceFiscale?: string;

  @ApiPropertyOptional({
    example: '+39 081 1234567',
    description: 'Telefono principale',
    maxLength: 30,
  })
  @IsOptional()
  @IsString()
  @MaxLength(30)
  telefono1?: string;

  @ApiPropertyOptional({
    example: '+39 081 7654321',
    description: 'Telefono secondario',
    maxLength: 30,
  })
  @IsOptional()
  @IsString()
  @MaxLength(30)
  telefono2?: string;

  @ApiPropertyOptional({
    example: '+39 333 1234567',
    description: 'Cellulare',
    maxLength: 30,
  })
  @IsOptional()
  @IsString()
  @MaxLength(30)
  cellulare?: string;

  @ApiPropertyOptional({
    example: 'cliente@luxurya.it',
    description: 'Email del cliente',
    maxLength: 150,
  })
  @IsOptional()
  @IsEmail()
  @MaxLength(150)
  email?: string;

  @ApiPropertyOptional({
    example: 'ABC1234',
    description: 'Codice SDI',
    maxLength: 20,
  })
  @IsOptional()
  @IsString()
  @MaxLength(20)
  sdi?: string;

  @ApiPropertyOptional({
    example: 'cliente@pec.it',
    description: 'PEC del cliente',
    maxLength: 150,
  })
  @IsOptional()
  @IsEmail()
  @MaxLength(150)
  pec?: string;

  @ApiPropertyOptional({
    example: 1,
    description: 'ID della zona commerciale assegnata',
  })
  @IsOptional()
  @IsInt()
  idZona?: number;

  @ApiPropertyOptional({
    example: true,
    description: 'Indica se il cliente è attivo',
  })
  @IsOptional()
  @IsBoolean()
  attivo?: boolean;
}
