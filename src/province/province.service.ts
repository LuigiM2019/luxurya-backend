import { Injectable, NotFoundException } from '@nestjs/common';
import { Prisma } from '../generated/prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { FilterProvinceDto } from './dto/filter-province.dto';

const provinciaSelect = {
  id: true,
  codice: true,
  sigla: true,
  descrizione: true,
  idRegione: true,
  attivo: true,
  dataInsert: true,
  dataUpd: true,
  regione: {
    select: {
      id: true,
      codice: true,
      descrizione: true,
    },
  },
} satisfies Prisma.ProvinciaSelect;

@Injectable()
export class ProvinceService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(filters?: FilterProvinceDto) {
    const where: Prisma.ProvinciaWhereInput = {};
    const codice = filters?.codice?.trim();
    const sigla = filters?.sigla?.trim();
    const descrizione = filters?.descrizione?.trim();

    if (codice) {
      where.codice = {
        contains: codice,
        mode: 'insensitive',
      };
    }

    if (sigla) {
      where.sigla = {
        contains: sigla,
        mode: 'insensitive',
      };
    }

    if (descrizione) {
      where.descrizione = {
        contains: descrizione,
        mode: 'insensitive',
      };
    }

    if (filters?.idRegione !== undefined) {
      where.idRegione = filters.idRegione;
    }

    if (filters?.attivo !== undefined) {
      where.attivo = filters.attivo === 'true';
    }

    return this.prisma.provincia.findMany({
      where,
      select: provinciaSelect,
      orderBy: {
        id: 'asc',
      },
    });
  }

  async findOne(id: number) {
    const provincia = await this.prisma.provincia.findUnique({
      where: {
        id,
      },
      select: provinciaSelect,
    });

    if (!provincia) {
      throw new NotFoundException('Provincia non trovata');
    }

    return provincia;
  }
}
