import { ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { RuoloAgente } from '../../generated/prisma/client';
import {
  IsBooleanString,
  IsEnum,
  IsInt,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';

export class FilterAgentiDto {
  @ApiPropertyOptional({
    enum: RuoloAgente,
    example: RuoloAgente.AGENTE,
    description: "Filtra per ruolo dell'agente",
  })
  @IsOptional()
  @IsEnum(RuoloAgente)
  ruolo?: RuoloAgente;

  @ApiPropertyOptional({
    example: 'true',
    description: "Filtra per stato attivo dell'agente",
    enum: ['true', 'false'],
  })
  @IsOptional()
  @IsBooleanString()
  attivo?: string;

  @ApiPropertyOptional({
    example: 'AG001',
    description: "Filtra per codice dell'agente",
    maxLength: 50,
  })
  @IsOptional()
  @IsString()
  @MaxLength(50)
  codice?: string;

  @ApiPropertyOptional({
    example: 'mrossi',
    description: "Filtra per username dell'agente",
    maxLength: 100,
  })
  @IsOptional()
  @IsString()
  @MaxLength(100)
  username?: string;

  @ApiPropertyOptional({
    example: 'rossi@luxurya.it',
    description: "Filtra per email dell'agente",
    maxLength: 150,
  })
  @IsOptional()
  @IsString()
  @MaxLength(150)
  email?: string;

  @ApiPropertyOptional({
    example: 'rossi',
    description:
      "Ricerca testuale su codice, nome, cognome, email e username dell'agente",
    maxLength: 150,
  })
  @IsOptional()
  @IsString()
  @MaxLength(150)
  search?: string;

  @ApiPropertyOptional({
    example: 10,
    description: 'Filtra per ID del viceresponsabile',
  })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  idViceresponsabile?: number;

  @ApiPropertyOptional({
    example: 20,
    description: 'Filtra per ID del responsabile',
  })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  idResponsabile?: number;

  @ApiPropertyOptional({
    example: 30,
    description: 'Filtra per ID del direttore',
  })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  idDirettore?: number;
}
