import { Controller, Get, Param, ParseIntPipe, Query } from '@nestjs/common';
import { ApiQuery, ApiTags } from '@nestjs/swagger';
import { ComuniService } from './comuni.service';
import { FilterComuniDto } from './dto/filter-comuni.dto';

@ApiTags('Comuni')
@Controller('comuni')
export class ComuniController {
  constructor(private readonly comuniService: ComuniService) {}

  @Get()
  @ApiQuery({ name: 'codiceIstat', required: false, type: String })
  @ApiQuery({ name: 'descrizione', required: false, type: String })
  @ApiQuery({ name: 'cap', required: false, type: String })
  @ApiQuery({ name: 'idProvincia', required: false, type: Number })
  @ApiQuery({
    name: 'attivo',
    required: false,
    type: String,
    enum: ['true', 'false'],
  })
  findAll(@Query() filters: FilterComuniDto) {
    return this.comuniService.findAll(filters);
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.comuniService.findOne(id);
  }
}
