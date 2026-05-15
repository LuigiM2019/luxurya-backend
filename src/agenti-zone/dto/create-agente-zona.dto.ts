import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsBoolean, IsInt, IsOptional } from 'class-validator';

export class CreateAgenteZonaDto {
  @ApiProperty({
    example: 1,
    description: "ID dell'agente a cui assegnare la zona",
  })
  @IsInt()
  idAgente: number;

  @ApiProperty({
    example: 2,
    description: 'ID della zona da assegnare',
  })
  @IsInt()
  idZona: number;

  @ApiPropertyOptional({
    example: true,
    description: "Indica se l'assegnazione della zona e' attiva",
    default: true,
  })
  @IsOptional()
  @IsBoolean()
  attivo?: boolean;
}
