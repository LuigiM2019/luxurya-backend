import { Injectable, NotFoundException } from '@nestjs/common';
import { Prisma } from '../generated/prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { FilterRegioniDto } from './dto/filter-regioni.dto';

const regioneSelect = {
  id: true,
  codice: true,
  descrizione: true,
  idStato: true,
  attivo: true,
  dataInsert: true,
  dataUpd: true,
  stato: {
    select: {
      id: true,
      codice: true,
      descrizione: true,
    },
  },
} satisfies Prisma.RegioneSelect;

@Injectable()
export class RegioniService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(filters?: FilterRegioniDto) {
    const where: Prisma.RegioneWhereInput = {};
    const codice = filters?.codice?.trim();
    const descrizione = filters?.descrizione?.trim();

    if (codice) {
      where.codice = {
        contains: codice,
        mode: 'insensitive',
      };
    }

    if (descrizione) {
      where.descrizione = {
        contains: descrizione,
        mode: 'insensitive',
      };
    }

    if (filters?.idStato !== undefined) {
      where.idStato = filters.idStato;
    }

    if (filters?.attivo !== undefined) {
      where.attivo = filters.attivo === 'true';
    }

    return this.prisma.regione.findMany({
      where,
      select: regioneSelect,
      orderBy: {
        id: 'asc',
      },
    });
  }

  async findOne(id: number) {
    const regione = await this.prisma.regione.findUnique({
      where: {
        id,
      },
      select: regioneSelect,
    });

    if (!regione) {
      throw new NotFoundException('Regione non trovata');
    }

    return regione;
  }
}
