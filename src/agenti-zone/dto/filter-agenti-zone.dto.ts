import { ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  IsBooleanString,
  IsInt,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';

export class FilterAgentiZoneDto {
  @ApiPropertyOptional({
    example: 4,
    description: "Filtra per ID dell'agente",
  })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  idAgente?: number;

  @ApiPropertyOptional({
    example: 2,
    description: 'Filtra per ID della zona',
  })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  idZona?: number;

  @ApiPropertyOptional({
    example: 'true',
    description: "Filtra per stato attivo dell'assegnazione",
    enum: ['true', 'false'],
  })
  @IsOptional()
  @IsBooleanString()
  attivo?: string;

  @ApiPropertyOptional({
    example: 'rossi',
    description:
      "Ricerca testuale sull'agente collegato per codice, nome o cognome",
    maxLength: 100,
  })
  @IsOptional()
  @IsString()
  @MaxLength(100)
  searchAgente?: string;

  @ApiPropertyOptional({
    example: 'napoli',
    description: 'Ricerca testuale sulla descrizione della zona collegata',
    maxLength: 255,
  })
  @IsOptional()
  @IsString()
  @MaxLength(255)
  searchZona?: string;
}
