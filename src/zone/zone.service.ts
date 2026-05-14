import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateZoneDto } from './dto/create-zone.dto';
import { UpdateZoneDto } from './dto/update-zone.dto';

@Injectable()
export class ZoneService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll() {
    return this.prisma.zona.findMany({
      orderBy: {
        id: 'asc',
      },
    });
  }

    async findOne(id: number) {
    const zona = await this.prisma.zona.findUnique({
        where: {
        id,
        },
    });

    if (!zona) {
        throw new NotFoundException('Zona non trovata');
    }

    return zona;
    }

  async create(data: CreateZoneDto) {
    return this.prisma.zona.create({
      data: {
        descrizione: data.descrizione,
        attivo: data.attivo ?? true,
      },
    });
  }

    async update(id: number, data: UpdateZoneDto) {
    await this.findOne(id);

    return this.prisma.zona.update({
        where: {
        id,
        },
        data: {
        descrizione: data.descrizione,
        attivo: data.attivo,
        },
    });
    }

    async remove(id: number) {
    await this.findOne(id);

    return this.prisma.zona.delete({
        where: {
        id,
        },
    });
    }

}