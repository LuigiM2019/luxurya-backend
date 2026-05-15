import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Prisma, RuoloAgente } from '../generated/prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateAgenteZonaDto } from './dto/create-agente-zona.dto';
import { FilterAgentiZoneDto } from './dto/filter-agenti-zone.dto';
import { UpdateAgenteZonaDto } from './dto/update-agente-zona.dto';

const agenteZonaSelect = {
  id: true,
  idAgente: true,
  idZona: true,
  attivo: true,
  dataInsert: true,
  dataUpd: true,
  agente: {
    select: {
      id: true,
      codice: true,
      nome: true,
      cognome: true,
      ruolo: true,
    },
  },
  zona: {
    select: {
      id: true,
      descrizione: true,
      attivo: true,
    },
  },
} satisfies Prisma.AgenteZonaSelect;

@Injectable()
export class AgentiZoneService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(filters?: FilterAgentiZoneDto) {
    const where: Prisma.AgenteZonaWhereInput = {};
    const searchAgente = filters?.searchAgente?.trim();
    const searchZona = filters?.searchZona?.trim();

    if (filters?.idAgente !== undefined) {
      where.idAgente = filters.idAgente;
    }

    if (filters?.idZona !== undefined) {
      where.idZona = filters.idZona;
    }

    if (filters?.attivo !== undefined) {
      where.attivo = filters.attivo === 'true';
    }

    if (searchAgente) {
      where.agente = {
        is: {
          OR: [
            {
              codice: {
                contains: searchAgente,
                mode: 'insensitive',
              },
            },
            {
              nome: {
                contains: searchAgente,
                mode: 'insensitive',
              },
            },
            {
              cognome: {
                contains: searchAgente,
                mode: 'insensitive',
              },
            },
          ],
        },
      };
    }

    if (searchZona) {
      where.zona = {
        is: {
          descrizione: {
            contains: searchZona,
            mode: 'insensitive',
          },
        },
      };
    }

    return this.prisma.agenteZona.findMany({
      where,
      select: agenteZonaSelect,
      orderBy: {
        id: 'asc',
      },
    });
  }

  async findOne(id: number) {
    const assegnazione = await this.prisma.agenteZona.findUnique({
      where: {
        id,
      },
      select: agenteZonaSelect,
    });

    if (!assegnazione) {
      throw new NotFoundException('Assegnazione zona non trovata');
    }

    return assegnazione;
  }

  async create(data: CreateAgenteZonaDto) {
    await this.verificaAgenteEZona(data.idAgente, data.idZona);
    await this.verificaZonaAssegnata(data.idZona);

    return this.prisma.agenteZona.create({
      data: {
        idAgente: data.idAgente,
        idZona: data.idZona,
        attivo: data.attivo ?? true,
      },
      select: agenteZonaSelect,
    });
  }

  async update(id: number, data: UpdateAgenteZonaDto) {
    const assegnazione = await this.findOne(id);

    const idAgente = data.idAgente ?? assegnazione.idAgente;
    const idZona = data.idZona ?? assegnazione.idZona;

    await this.verificaAgenteEZona(idAgente, idZona);

    if (data.idZona !== undefined && data.idZona !== assegnazione.idZona) {
      await this.verificaZonaAssegnata(data.idZona, id);
    }

    return this.prisma.agenteZona.update({
      where: {
        id,
      },
      data: {
        idAgente: data.idAgente,
        idZona: data.idZona,
        attivo: data.attivo,
      },
      select: agenteZonaSelect,
    });
  }

  async remove(id: number) {
    await this.findOne(id);

    return this.prisma.agenteZona.delete({
      where: {
        id,
      },
      select: agenteZonaSelect,
    });
  }

  private async verificaAgenteEZona(idAgente: number, idZona: number) {
    const [agente, zona] = await Promise.all([
      this.prisma.agente.findUnique({
        where: {
          id: idAgente,
        },
        select: {
          id: true,
          ruolo: true,
        },
      }),
      this.prisma.zona.findUnique({
        where: {
          id: idZona,
        },
        select: {
          id: true,
        },
      }),
    ]);

    if (!agente || !zona) {
      throw new NotFoundException('Agente o zona non trovati');
    }

    if (agente.ruolo !== RuoloAgente.AGENTE) {
      throw new BadRequestException(
        'Solo un agente operativo può essere assegnato a una zona',
      );
    }
  }

  private async verificaZonaAssegnata(idZona: number, excludeId?: number) {
    const assegnazioneEsistente = await this.prisma.agenteZona.findUnique({
      where: {
        idZona,
      },
      select: {
        id: true,
      },
    });

    if (
      assegnazioneEsistente &&
      (excludeId === undefined || assegnazioneEsistente.id !== excludeId)
    ) {
      throw new ConflictException('Zona già assegnata a un agente');
    }
  }
}
