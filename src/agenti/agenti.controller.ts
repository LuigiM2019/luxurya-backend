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
import { AgentiService } from './agenti.service';
import { CreateAgenteDto } from './dto/create-agente.dto';
import { FilterAgentiDto } from './dto/filter-agenti.dto';
import { UpdateAgenteDto } from './dto/update-agente.dto';
import { RuoloAgente } from '../generated/prisma/client';

@ApiTags('Agenti')
@Controller('agenti')
export class AgentiController {
  constructor(private readonly agentiService: AgentiService) {}

  @Get()
  @ApiQuery({ name: 'ruolo', required: false, enum: RuoloAgente })
  @ApiQuery({
    name: 'attivo',
    required: false,
    type: String,
    enum: ['true', 'false'],
  })
  @ApiQuery({ name: 'codice', required: false, type: String })
  @ApiQuery({ name: 'username', required: false, type: String })
  @ApiQuery({ name: 'email', required: false, type: String })
  @ApiQuery({ name: 'search', required: false, type: String })
  @ApiQuery({ name: 'idViceresponsabile', required: false, type: Number })
  @ApiQuery({ name: 'idResponsabile', required: false, type: Number })
  @ApiQuery({ name: 'idDirettore', required: false, type: Number })
  findAll(@Query() filters: FilterAgentiDto) {
    return this.agentiService.findAll(filters);
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.agentiService.findOne(id);
  }

  @Post()
  create(@Body() data: CreateAgenteDto) {
    return this.agentiService.create(data);
  }

  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() data: UpdateAgenteDto) {
    return this.agentiService.update(id, data);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.agentiService.remove(id);
  }
}
