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
import { TipoCliente } from '../generated/prisma/client';
import { ClientiService } from './clienti.service';
import { CreateClienteDto } from './dto/create-cliente.dto';
import { FilterClientiDto } from './dto/filter-clienti.dto';
import { UpdateClienteDto } from './dto/update-cliente.dto';

@ApiTags('Clienti')
@Controller('clienti')
export class ClientiController {
  constructor(private readonly clientiService: ClientiService) {}

  @Get()
  @ApiQuery({ name: 'tipo', required: false, enum: TipoCliente })
  @ApiQuery({
    name: 'attivo',
    required: false,
    type: String,
    enum: ['true', 'false'],
  })
  @ApiQuery({ name: 'denominazione', required: false, type: String })
  @ApiQuery({ name: 'ragioneSociale', required: false, type: String })
  @ApiQuery({ name: 'nome', required: false, type: String })
  @ApiQuery({ name: 'cognome', required: false, type: String })
  @ApiQuery({ name: 'piva', required: false, type: String })
  @ApiQuery({ name: 'codiceFiscale', required: false, type: String })
  @ApiQuery({ name: 'email', required: false, type: String })
  @ApiQuery({ name: 'pec', required: false, type: String })
  @ApiQuery({ name: 'idZona', required: false, type: Number })
  @ApiQuery({ name: 'search', required: false, type: String })
  findAll(@Query() filters: FilterClientiDto) {
    return this.clientiService.findAll(filters);
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.clientiService.findOne(id);
  }

  @Post()
  create(@Body() data: CreateClienteDto) {
    return this.clientiService.create(data);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() data: UpdateClienteDto,
  ) {
    return this.clientiService.update(id, data);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.clientiService.remove(id);
  }
}
