import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsBoolean, IsInt, IsOptional } from 'class-validator';

export class UpdateAgenteZonaDto {
  @ApiPropertyOptional({
    example: 1,
    description: "ID dell'agente a cui assegnare la zona",
  })
  @IsOptional()
  @IsInt()
  idAgente?: number;

  @ApiPropertyOptional({
    example: 2,
    description: 'ID della zona da assegnare',
  })
  @IsOptional()
  @IsInt()
  idZona?: number;

  @ApiPropertyOptional({
    example: false,
    description: "Indica se l'assegnazione della zona e' attiva",
  })
  @IsOptional()
  @IsBoolean()
  attivo?: boolean;
}
