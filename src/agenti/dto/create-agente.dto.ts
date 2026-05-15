import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { RuoloAgente } from '../../generated/prisma/client';
import {
  IsBoolean,
  IsEnum,
  IsEmail,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';

export class CreateAgenteDto {
  @ApiProperty({
    example: 'AG001',
    description: "Codice univoco dell'agente",
    maxLength: 50,
  })
  @IsString()
  @IsNotEmpty()
  @MaxLength(50)
  codice: string;

  @ApiProperty({
    example: 'Mario',
    description: "Nome dell'agente",
    maxLength: 100,
  })
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  nome: string;

  @ApiProperty({
    example: 'Rossi',
    description: "Cognome dell'agente",
    maxLength: 100,
  })
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  cognome: string;

  @ApiProperty({
    enum: RuoloAgente,
    example: RuoloAgente.AGENTE,
    description: "Ruolo dell'agente",
  })
  @IsEnum(RuoloAgente)
  ruolo: RuoloAgente;

  @ApiPropertyOptional({
    example: '+39 333 1234567',
    description: "Telefono dell'agente",
    maxLength: 30,
  })
  @IsOptional()
  @IsString()
  @MaxLength(30)
  telefono?: string;

  @ApiPropertyOptional({
    example: 'mario.rossi@luxurya.it',
    description: "Email dell'agente",
    maxLength: 150,
  })
  @IsOptional()
  @IsEmail()
  @MaxLength(150)
  email?: string;

  @ApiPropertyOptional({
    example: 'mrossi',
    description: "Username dell'agente",
    maxLength: 100,
  })
  @IsOptional()
  @IsString()
  @MaxLength(100)
  username?: string;

  @ApiPropertyOptional({
    example: 'PasswordSicura123',
    description: "Password in chiaro dell'agente",
    maxLength: 100,
  })
  @IsOptional()
  @IsString()
  @MaxLength(100)
  password?: string;

  @ApiPropertyOptional({
    example: true,
    description: "Indica se l'agente è attivo",
    default: true,
  })
  @IsOptional()
  @IsBoolean()
  attivo?: boolean;

  @ApiPropertyOptional({
    example: 10,
    description: 'ID del viceresponsabile',
  })
  @IsOptional()
  @IsInt()
  idViceresponsabile?: number;

  @ApiPropertyOptional({
    example: 20,
    description: 'ID del responsabile',
  })
  @IsOptional()
  @IsInt()
  idResponsabile?: number;

  @ApiPropertyOptional({
    example: 30,
    description: 'ID del direttore',
  })
  @IsOptional()
  @IsInt()
  idDirettore?: number;
}
