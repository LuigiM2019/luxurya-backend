import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
} from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { AgentiZoneService } from './agenti-zone.service';
import { CreateAgenteZonaDto } from './dto/create-agente-zona.dto';
import { UpdateAgenteZonaDto } from './dto/update-agente-zona.dto';

@ApiTags('Agenti Zone')
@Controller('agenti-zone')
export class AgentiZoneController {
  constructor(private readonly agentiZoneService: AgentiZoneService) {}

  @Get()
  findAll() {
    return this.agentiZoneService.findAll();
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
