import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { ApiQuery, ApiTags } from '@nestjs/swagger';
import { AgentiZoneService } from './agenti-zone.service';
import { CreateAgenteZonaDto } from './dto/create-agente-zona.dto';
import { FilterAgentiZoneDto } from './dto/filter-agenti-zone.dto';
import { UpdateAgenteZonaDto } from './dto/update-agente-zona.dto';

@ApiTags('Agenti Zone')
@Controller('agenti-zone')
export class AgentiZoneController {
  constructor(private readonly agentiZoneService: AgentiZoneService) {}

  @Get()
  @ApiQuery({ name: 'idAgente', required: false, type: Number })
  @ApiQuery({ name: 'idZona', required: false, type: Number })
  @ApiQuery({
    name: 'attivo',
    required: false,
    type: String,
    enum: ['true', 'false'],
  })
  @ApiQuery({ name: 'searchAgente', required: false, type: String })
  @ApiQuery({ name: 'searchZona', required: false, type: String })
  findAll(@Query() filters: FilterAgentiZoneDto) {
    return this.agentiZoneService.findAll(filters);
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.agentiZoneService.findOne(id);
  }

  @Post()
  create(@Body() data: CreateAgenteZonaDto) {
    return this.agentiZoneService.create(data);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() data: UpdateAgenteZonaDto,
  ) {
    return this.agentiZoneService.update(id, data);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.agentiZoneService.remove(id);
  }
}
