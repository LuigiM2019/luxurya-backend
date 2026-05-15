import { Injectable, NotFoundException } from '@nestjs/common';
import { Prisma } from '../generated/prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { FilterStatiDto } from './dto/filter-stati.dto';

@Injectable()
export class StatiService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(filters?: FilterStatiDto) {
    const where: Prisma.StatoWhereInput = {};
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

    if (filters?.attivo !== undefined) {
      where.attivo = filters.attivo === 'true';
    }

    return this.prisma.stato.findMany({
      where,
      orderBy: {
        id: 'asc',
      },
    });
  }

  async findOne(id: number) {
    const stato = await this.prisma.stato.findUnique({
      where: {
        id,
      },
    });

    if (!stato) {
      throw new NotFoundException('Stato non trovato');
    }

    return stato;
  }
}
