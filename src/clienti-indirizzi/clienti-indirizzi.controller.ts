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
import { TipoIndirizzoCliente } from '../generated/prisma/client';
import { ClientiIndirizziService } from './clienti-indirizzi.service';
import { CreateClienteIndirizzoDto } from './dto/create-cliente-indirizzo.dto';
import { FilterClientiIndirizziDto } from './dto/filter-clienti-indirizzi.dto';
import { UpdateClienteIndirizzoDto } from './dto/update-cliente-indirizzo.dto';

@ApiTags('Clienti Indirizzi')
@Controller('clienti-indirizzi')
export class ClientiIndirizziController {
  constructor(
    private readonly clientiIndirizziService: ClientiIndirizziService,
  ) {}

  @Get()
  @ApiQuery({ name: 'idCliente', required: false, type: Number })
  @ApiQuery({ name: 'idComune', required: false, type: Number })
  @ApiQuery({
    name: 'tipo',
    required: false,
    enum: TipoIndirizzoCliente,
  })
  @ApiQuery({
    name: 'principale',
    required: false,
    type: String,
    enum: ['true', 'false'],
  })
  @ApiQuery({
    name: 'attivo',
    required: false,
    type: String,
    enum: ['true', 'false'],
  })
  @ApiQuery({ name: 'cap', required: false, type: String })
  @ApiQuery({ name: 'search', required: false, type: String })
  findAll(@Query() filters: FilterClientiIndirizziDto) {
    return this.clientiIndirizziService.findAll(filters);
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.clientiIndirizziService.findOne(id);
  }

  @Post()
  create(@Body() data: CreateClienteIndirizzoDto) {
    return this.clientiIndirizziService.create(data);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() data: UpdateClienteIndirizzoDto,
  ) {
    return this.clientiIndirizziService.update(id, data);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.clientiIndirizziService.remove(id);
  }
}
