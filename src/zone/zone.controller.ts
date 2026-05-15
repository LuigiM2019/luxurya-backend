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
import { ZoneService } from './zone.service';
import { CreateZoneDto } from './dto/create-zone.dto';
import { FilterZoneDto } from './dto/filter-zone.dto';
import { UpdateZoneDto } from './dto/update-zone.dto';

@ApiTags('Zone')
@Controller('zone')
export class ZoneController {
  constructor(private readonly zoneService: ZoneService) {}

  @Get()
  @ApiQuery({ name: 'descrizione', required: false, type: String })
  @ApiQuery({
    name: 'attivo',
    required: false,
    type: String,
    enum: ['true', 'false'],
  })
  findAll(@Query() filters: FilterZoneDto) {
    return this.zoneService.findAll(filters);
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.zoneService.findOne(id);
  }

  @Post()
  create(@Body() data: CreateZoneDto) {
    return this.zoneService.create(data);
  }

  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() data: UpdateZoneDto) {
    return this.zoneService.update(id, data);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.zoneService.remove(id);
  }
}
