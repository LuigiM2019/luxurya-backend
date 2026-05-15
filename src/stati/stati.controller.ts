import { Controller, Get, Param, ParseIntPipe, Query } from '@nestjs/common';
import { ApiQuery, ApiTags } from '@nestjs/swagger';
import { FilterStatiDto } from './dto/filter-stati.dto';
import { StatiService } from './stati.service';

@ApiTags('Stati')
@Controller('stati')
export class StatiController {
  constructor(private readonly statiService: StatiService) {}

  @Get()
  @ApiQuery({ name: 'codice', required: false, type: String })
  @ApiQuery({ name: 'descrizione', required: false, type: String })
  @ApiQuery({
    name: 'attivo',
    required: false,
    type: String,
    enum: ['true', 'false'],
  })
  findAll(@Query() filters: FilterStatiDto) {
    return this.statiService.findAll(filters);
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.statiService.findOne(id);
  }
}
