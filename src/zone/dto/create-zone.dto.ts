import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsBoolean,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';

export class CreateZoneDto {
  @ApiProperty({
    example: 'Zona A',
    description: 'Descrizione della zona',
    maxLength: 255,
  })
  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  descrizione: string;

  @ApiPropertyOptional({
    example: true,
    description: 'Indica se la zona è attiva',
    default: true,
  })
  @IsOptional()
  @IsBoolean()
  attivo?: boolean;
}
