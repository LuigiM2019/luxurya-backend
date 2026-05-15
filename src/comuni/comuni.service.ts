import { Injectable, NotFoundException } from '@nestjs/common';
import { Prisma } from '../generated/prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { FilterComuniDto } from './dto/filter-comuni.dto';

const comuneSelect = {
  id: true,
  codiceIstat: true,
  descrizione: true,
  cap: true,
  idProvincia: true,
  attivo: true,
  dataInsert: true,
  dataUpd: true,
  provincia: {
    select: {
      id: true,
      codice: true,
      sigla: true,
      descrizione: true,
    },
  },
} satisfies Prisma.ComuneSelect;

@Injectable()
export class ComuniService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(filters?: FilterComuniDto) {
    const where: Prisma.ComuneWhereInput = {};
    const codiceIstat = filters?.codiceIstat?.trim();
    const descrizione = filters?.descrizione?.trim();
    const cap = filters?.cap?.trim();

    if (codiceIstat) {
      where.codiceIstat = {
        contains: codiceIstat,
        mode: 'insensitive',
      };
    }

    if (descrizione) {
      where.descrizione = {
        contains: descrizione,
        mode: 'insensitive',
      };
    }

    if (cap) {
      where.cap = {
        contains: cap,
        mode: 'insensitive',
      };
    }

    if (filters?.idProvincia !== undefined) {
      where.idProvincia = filters.idProvincia;
    }

    if (filters?.attivo !== undefined) {
      where.attivo = filters.attivo === 'true';
    }

    return this.prisma.comune.findMany({
      where,
      select: comuneSelect,
      orderBy: {
        id: 'asc',
      },
    });
  }

  async findOne(id: number) {
    const comune = await this.prisma.comune.findUnique({
      where: {
        id,
      },
      select: comuneSelect,
    });

    if (!comune) {
      throw new NotFoundException('Comune non trovato');
    }

    return comune;
  }
}
