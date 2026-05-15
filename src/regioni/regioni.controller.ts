import { Controller, Get, Param, ParseIntPipe, Query } from '@nestjs/common';
import { ApiQuery, ApiTags } from '@nestjs/swagger';
import { FilterRegioniDto } from './dto/filter-regioni.dto';
import { RegioniService } from './regioni.service';

@ApiTags('Regioni')
@Controller('regioni')
export class RegioniController {
  constructor(private readonly regioniService: RegioniService) {}

  @Get()
  @ApiQuery({ name: 'codice', required: false, type: String })
  @ApiQuery({ name: 'descrizione', required: false, type: String })
  @ApiQuery({ name: 'idStato', required: false, type: Number })
  @ApiQuery({
    name: 'attivo',
    required: false,
    type: String,
    enum: ['true', 'false'],
  })
  findAll(@Query() filters: FilterRegioniDto) {
    return this.regioniService.findAll(filters);
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.regioniService.findOne(id);
  }
}
