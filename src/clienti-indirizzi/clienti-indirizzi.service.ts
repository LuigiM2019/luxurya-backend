import { Injectable, NotFoundException } from '@nestjs/common';
import { Prisma } from '../generated/prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateClienteIndirizzoDto } from './dto/create-cliente-indirizzo.dto';
import { FilterClientiIndirizziDto } from './dto/filter-clienti-indirizzi.dto';
import { UpdateClienteIndirizzoDto } from './dto/update-cliente-indirizzo.dto';

const clienteIndirizzoSelect = {
  id: true,
  idCliente: true,
  tipo: true,
  indirizzo: true,
  civico: true,
  cap: true,
  idComune: true,
  localita: true,
  latitudine: true,
  longitudine: true,
  placeId: true,
  principale: true,
  attivo: true,
  dataInsert: true,
  dataUpd: true,
  cliente: {
    select: {
      id: true,
      denominazione: true,
      piva: true,
      codiceFiscale: true,
    },
  },
  comune: {
    select: {
      id: true,
      codiceIstat: true,
      descrizione: true,
      provincia: {
        select: {
          id: true,
          sigla: true,
          descrizione: true,
        },
      },
    },
  },
} satisfies Prisma.ClienteIndirizzoSelect;

@Injectable()
export class ClientiIndirizziService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(filters?: FilterClientiIndirizziDto) {
    const where: Prisma.ClienteIndirizzoWhereInput = {};
    const cap = filters?.cap?.trim();
    const search = filters?.search?.trim();

    if (filters?.idCliente !== undefined) {
      where.idCliente = filters.idCliente;
    }

    if (filters?.idComune !== undefined) {
      where.idComune = filters.idComune;
    }

    if (filters?.tipo !== undefined) {
      where.tipo = filters.tipo;
    }

    if (filters?.principale !== undefined) {
      where.principale = filters.principale === 'true';
    }

    if (filters?.attivo !== undefined) {
      where.attivo = filters.attivo === 'true';
    }

    if (cap) {
      where.cap = {
        contains: cap,
        mode: 'insensitive',
      };
    }

    if (search) {
      where.OR = [
        { indirizzo: { contains: search, mode: 'insensitive' } },
        { localita: { contains: search, mode: 'insensitive' } },
        { cap: { contains: search, mode: 'insensitive' } },
      ];
    }

    return this.prisma.clienteIndirizzo.findMany({
      where,
      select: clienteIndirizzoSelect,
      orderBy: {
        id: 'asc',
      },
    });
  }

  async findOne(id: number) {
    const indirizzo = await this.prisma.clienteIndirizzo.findUnique({
      where: {
        id,
      },
      select: clienteIndirizzoSelect,
    });

    if (!indirizzo) {
      throw new NotFoundException('Indirizzo cliente non trovato');
    }

    return indirizzo;
  }

  async create(data: CreateClienteIndirizzoDto) {
    const normalizedData = this.normalizeIndirizzoData(data);

    await this.ensureClienteExists(normalizedData.idCliente);
    await this.ensureComuneExists(normalizedData.idComune);

    const indirizzo = await this.prisma.$transaction(async (tx) => {
      if (normalizedData.principale ?? true) {
        await tx.clienteIndirizzo.updateMany({
          where: {
            idCliente: normalizedData.idCliente,
            principale: true,
          },
          data: {
            principale: false,
          },
        });
      }

      return tx.clienteIndirizzo.create({
        data: {
          idCliente: normalizedData.idCliente,
          tipo: normalizedData.tipo,
          indirizzo: normalizedData.indirizzo,
          civico: normalizedData.civico,
          cap: normalizedData.cap,
          idComune: normalizedData.idComune,
          localita: normalizedData.localita,
          latitudine: normalizedData.latitudine,
          longitudine: normalizedData.longitudine,
          placeId: normalizedData.placeId,
          principale: normalizedData.principale ?? true,
          attivo: normalizedData.attivo ?? true,
        },
        select: clienteIndirizzoSelect,
      });
    });

    return indirizzo;
  }

  async update(id: number, data: UpdateClienteIndirizzoDto) {
    const existing = await this.findOne(id);
    const normalizedData = this.normalizeIndirizzoData(data);

    const targetIdCliente = normalizedData.idCliente ?? existing.idCliente;
    const targetPrincipale = normalizedData.principale ?? existing.principale;

    if (normalizedData.idCliente !== undefined) {
      await this.ensureClienteExists(normalizedData.idCliente);
    }

    if (normalizedData.idComune !== undefined) {
      await this.ensureComuneExists(normalizedData.idComune);
    }

    return this.prisma.$transaction(async (tx) => {
      if (targetPrincipale) {
        await tx.clienteIndirizzo.updateMany({
          where: {
            idCliente: targetIdCliente,
            principale: true,
            id: {
              not: id,
            },
          },
          data: {
            principale: false,
          },
        });
      }

      return tx.clienteIndirizzo.update({
        where: {
          id,
        },
        data: {
          idCliente: normalizedData.idCliente,
          tipo: normalizedData.tipo,
          indirizzo: normalizedData.indirizzo,
          civico: normalizedData.civico,
          cap: normalizedData.cap,
          idComune: normalizedData.idComune,
          localita: normalizedData.localita,
          latitudine: normalizedData.latitudine,
          longitudine: normalizedData.longitudine,
          placeId: normalizedData.placeId,
          principale: normalizedData.principale,
          attivo: normalizedData.attivo,
        },
        select: clienteIndirizzoSelect,
      });
    });
  }

  async remove(id: number) {
    await this.findOne(id);

    return this.prisma.clienteIndirizzo.delete({
      where: {
        id,
      },
      select: clienteIndirizzoSelect,
    });
  }

  private normalizeIndirizzoData<T extends Partial<CreateClienteIndirizzoDto>>(
    data: T,
  ): T {
    return {
      ...data,
      indirizzo: this.normalizeRequiredString(data.indirizzo),
      civico: this.normalizeOptionalString(data.civico),
      cap: this.normalizeOptionalString(data.cap),
      localita: this.normalizeOptionalString(data.localita),
      placeId: this.normalizeOptionalString(data.placeId),
    };
  }

  private normalizeOptionalString(value?: string | null) {
    if (value === undefined) {
      return undefined;
    }

    const trimmed = value?.trim();
    return trimmed ? trimmed : null;
  }

  private normalizeRequiredString(value?: string) {
    if (value === undefined) {
      return undefined;
    }

    return value.trim();
  }

  private async ensureClienteExists(id: number) {
    const cliente = await this.prisma.cliente.findUnique({
      where: {
        id,
      },
      select: {
        id: true,
      },
    });

    if (!cliente) {
      throw new NotFoundException('Cliente non trovato');
    }
  }

  private async ensureComuneExists(id: number) {
    const comune = await this.prisma.comune.findUnique({
      where: {
        id,
      },
      select: {
        id: true,
      },
    });

    if (!comune) {
      throw new NotFoundException('Comune non trovato');
    }
  }
}
