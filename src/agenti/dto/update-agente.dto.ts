import { ApiPropertyOptional } from '@nestjs/swagger';
import { RuoloAgente } from '../../generated/prisma/client';
import {
  IsBoolean,
  IsEnum,
  IsEmail,
  IsInt,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';

export class UpdateAgenteDto {
  @ApiPropertyOptional({
    example: 'AG001',
    description: "Codice univoco dell'agente",
    maxLength: 50,
  })
  @IsOptional()
  @IsString()
  @MaxLength(50)
  codice?: string;

  @ApiPropertyOptional({
    example: 'Mario',
    description: "Nome dell'agente",
    maxLength: 100,
  })
  @IsOptional()
  @IsString()
  @MaxLength(100)
  nome?: string;

  @ApiPropertyOptional({
    example: 'Rossi',
    description: "Cognome dell'agente",
    maxLength: 100,
  })
  @IsOptional()
  @IsString()
  @MaxLength(100)
  cognome?: string;

  @ApiPropertyOptional({
    enum: RuoloAgente,
    example: RuoloAgente.AGENTE,
    description: "Ruolo dell'agente",
  })
  @IsOptional()
  @IsEnum(RuoloAgente)
  ruolo?: RuoloAgente;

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
    example: 'NuovaPasswordSicura123',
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
  })
  @IsOptional()
  @IsBoolean()
  attivo?: boolean;

  @ApiPropertyOptional({
    example: 10,
    description: 'ID del viceresponsabile',
    nullable: true,
  })
  @IsOptional()
  @IsInt()
  idViceresponsabile?: number | null;

  @ApiPropertyOptional({
    example: 20,
    description: 'ID del responsabile',
    nullable: true,
  })
  @IsOptional()
  @IsInt()
  idResponsabile?: number | null;

  @ApiPropertyOptional({
    example: 30,
    description: 'ID del direttore',
    nullable: true,
  })
  @IsOptional()
  @IsInt()
  idDirettore?: number | null;
}
