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
import { AgentiService } from './agenti.service';
import { CreateAgenteDto } from './dto/create-agente.dto';
import { UpdateAgenteDto } from './dto/update-agente.dto';

@ApiTags('Agenti')
@Controller('agenti')
export class AgentiController {
  constructor(private readonly agentiService: AgentiService) {}

  @Get()
  findAll() {
    return this.agentiService.findAll();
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
