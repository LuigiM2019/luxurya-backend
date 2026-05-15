import { Controller, Get, Param, ParseIntPipe, Query } from '@nestjs/common';
import { ApiQuery, ApiTags } from '@nestjs/swagger';
import { FilterProvinceDto } from './dto/filter-province.dto';
import { ProvinceService } from './province.service';

@ApiTags('Province')
@Controller('province')
export class ProvinceController {
  constructor(private readonly provinceService: ProvinceService) {}

  @Get()
  @ApiQuery({ name: 'codice', required: false, type: String })
  @ApiQuery({ name: 'sigla', required: false, type: String })
  @ApiQuery({ name: 'descrizione', required: false, type: String })
  @ApiQuery({ name: 'idRegione', required: false, type: Number })
  @ApiQuery({
    name: 'attivo',
    required: false,
    type: String,
    enum: ['true', 'false'],
  })
  findAll(@Query() filters: FilterProvinceDto) {
    return this.provinceService.findAll(filters);
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.provinceService.findOne(id);
  }
}
