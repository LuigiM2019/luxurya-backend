import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsBoolean, IsOptional, IsString, MaxLength } from 'class-validator';

export class UpdateZoneDto {
  @ApiPropertyOptional({
    example: 'Zona A aggiornata',
    description: 'Descrizione aggiornata della zona',
    maxLength: 255,
  })
  @IsOptional()
  @IsString()
  @MaxLength(255)
  descrizione?: string;

  @ApiPropertyOptional({
    example: false,
    description: 'Indica se la zona è attiva',
  })
  @IsOptional()
  @IsBoolean()
  attivo?: boolean;
}
