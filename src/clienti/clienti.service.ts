import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Prisma, RuoloAgente } from '../generated/prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateClienteDto } from './dto/create-cliente.dto';
import { FilterClientiDto } from './dto/filter-clienti.dto';
import { UpdateClienteDto } from './dto/update-cliente.dto';

const clienteSelect = {
  id: true,
  tipo: true,
  ragioneSociale: true,
  denominazione: true,
  nome: true,
  cognome: true,
  piva: true,
  codiceFiscale: true,
  telefono1: true,
  telefono2: true,
  cellulare: true,
  email: true,
  sdi: true,
  pec: true,
  idZona: true,
  attivo: true,
  dataInsert: true,
  dataUpd: true,
  zona: {
    select: {
      id: true,
      descrizione: true,
      attivo: true,
      agenteZona: {
        select: {
          attivo: true,
          agente: {
            select: {
              id: true,
              codice: true,
              nome: true,
              cognome: true,
              ruolo: true,
            },
          },
        },
      },
    },
  },
  indirizzi: {
    select: {
      id: true,
      tipo: true,
      indirizzo: true,
      civico: true,
      cap: true,
      principale: true,
      attivo: true,
    },
    orderBy: {
      id: 'asc',
    },
  },
} satisfies Prisma.ClienteSelect;

@Injectable()
export class ClientiService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(filters?: FilterClientiDto) {
    const where: Prisma.ClienteWhereInput = {};
    const search = filters?.search?.trim();

    if (filters?.tipo !== undefined) {
      where.tipo = filters.tipo;
    }

    if (filters?.attivo !== undefined) {
      where.attivo = filters.attivo === 'true';
    }

    this.addContainsFilter(where, 'denominazione', filters?.denominazione);
    this.addContainsFilter(where, 'ragioneSociale', filters?.ragioneSociale);
    this.addContainsFilter(where, 'nome', filters?.nome);
    this.addContainsFilter(where, 'cognome', filters?.cognome);
    this.addContainsFilter(where, 'piva', filters?.piva);
    this.addContainsFilter(where, 'codiceFiscale', filters?.codiceFiscale);
    this.addContainsFilter(where, 'email', filters?.email);
    this.addContainsFilter(where, 'pec', filters?.pec);

    if (filters?.idZona !== undefined) {
      where.idZona = filters.idZona;
    }

    if (search) {
      where.OR = [
        { denominazione: { contains: search, mode: 'insensitive' } },
        { ragioneSociale: { contains: search, mode: 'insensitive' } },
        { nome: { contains: search, mode: 'insensitive' } },
        { cognome: { contains: search, mode: 'insensitive' } },
        { piva: { contains: search, mode: 'insensitive' } },
        { codiceFiscale: { contains: search, mode: 'insensitive' } },
        { email: { contains: search, mode: 'insensitive' } },
        { pec: { contains: search, mode: 'insensitive' } },
      ];
    }

    const clienti = await this.prisma.cliente.findMany({
      where,
      select: clienteSelect,
      orderBy: {
        id: 'asc',
      },
    });

    return clienti.map((cliente) => this.mapClienteResponse(cliente));
  }

  async findOne(id: number) {
    const cliente = await this.prisma.cliente.findUnique({
      where: {
        id,
      },
      select: clienteSelect,
    });

    if (!cliente) {
      throw new NotFoundException('Cliente non trovato');
    }

    return this.mapClienteResponse(cliente);
  }

  async create(data: CreateClienteDto) {
    const normalizedData = this.normalizeClienteData(data);

    await this.validateZonaOperativa(normalizedData.idZona);
    await this.ensureUniqueIdentifiers(
      normalizedData.piva,
      normalizedData.codiceFiscale,
    );

    try {
      const cliente = await this.prisma.cliente.create({
        data: {
          tipo: normalizedData.tipo,
          ragioneSociale: normalizedData.ragioneSociale,
          denominazione: normalizedData.denominazione,
          nome: normalizedData.nome,
          cognome: normalizedData.cognome,
          piva: normalizedData.piva,
          codiceFiscale: normalizedData.codiceFiscale,
          telefono1: normalizedData.telefono1,
          telefono2: normalizedData.telefono2,
          cellulare: normalizedData.cellulare,
          email: normalizedData.email,
          sdi: normalizedData.sdi,
          pec: normalizedData.pec,
          idZona: normalizedData.idZona,
          attivo: normalizedData.attivo ?? true,
        },
        select: clienteSelect,
      });

      return this.mapClienteResponse(cliente);
    } catch (error) {
      this.handleUniqueConstraint(error);
    }
  }

  async update(id: number, data: UpdateClienteDto) {
    await this.ensureClienteExists(id);

    const normalizedData = this.normalizeClienteData(data);

    if (normalizedData.idZona !== undefined) {
      await this.validateZonaOperativa(normalizedData.idZona);
    }

    await this.ensureUniqueIdentifiers(
      normalizedData.piva,
      normalizedData.codiceFiscale,
      id,
    );

    try {
      const cliente = await this.prisma.cliente.update({
        where: {
          id,
        },
        data: {
          tipo: normalizedData.tipo,
          ragioneSociale: normalizedData.ragioneSociale,
          denominazione: normalizedData.denominazione,
          nome: normalizedData.nome,
          cognome: normalizedData.cognome,
          piva: normalizedData.piva,
          codiceFiscale: normalizedData.codiceFiscale,
          telefono1: normalizedData.telefono1,
          telefono2: normalizedData.telefono2,
          cellulare: normalizedData.cellulare,
          email: normalizedData.email,
          sdi: normalizedData.sdi,
          pec: normalizedData.pec,
          idZona: normalizedData.idZona,
          attivo: normalizedData.attivo,
        },
        select: clienteSelect,
      });

      return this.mapClienteResponse(cliente);
    } catch (error) {
      this.handleUniqueConstraint(error);
    }
  }

  async remove(id: number) {
    await this.ensureClienteExists(id);

    return this.prisma.cliente.delete({
      where: {
        id,
      },
    });
  }

  private addContainsFilter(
    where: Prisma.ClienteWhereInput,
    field: keyof Pick<
      Prisma.ClienteWhereInput,
      | 'denominazione'
      | 'ragioneSociale'
      | 'nome'
      | 'cognome'
      | 'piva'
      | 'codiceFiscale'
      | 'email'
      | 'pec'
    >,
    value?: string,
  ) {
    const normalizedValue = value?.trim();

    if (!normalizedValue) {
      return;
    }

    where[field] = {
      contains: normalizedValue,
      mode: 'insensitive',
    } as never;
  }

  private normalizeClienteData<T extends Partial<CreateClienteDto>>(
    data: T,
  ): T {
    return {
      ...data,
      ragioneSociale: this.normalizeOptionalString(data.ragioneSociale),
      denominazione: this.normalizeRequiredString(data.denominazione),
      nome: this.normalizeOptionalString(data.nome),
      cognome: this.normalizeOptionalString(data.cognome),
      piva: this.normalizeOptionalString(data.piva),
      codiceFiscale: this.normalizeOptionalString(data.codiceFiscale),
      telefono1: this.normalizeOptionalString(data.telefono1),
      telefono2: this.normalizeOptionalString(data.telefono2),
      cellulare: this.normalizeOptionalString(data.cellulare),
      email: this.normalizeOptionalString(data.email),
      sdi: this.normalizeOptionalString(data.sdi),
      pec: this.normalizeOptionalString(data.pec),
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

  private async validateZonaOperativa(idZona: number) {
    const zona = await this.prisma.zona.findUnique({
      where: {
        id: idZona,
      },
      select: {
        id: true,
        agenteZona: {
          select: {
            attivo: true,
            agente: {
              select: {
                ruolo: true,
              },
            },
          },
        },
      },
    });

    if (!zona) {
      throw new NotFoundException('Zona non trovata');
    }

    if (
      !zona.agenteZona ||
      !zona.agenteZona.attivo ||
      zona.agenteZona.agente.ruolo !== RuoloAgente.AGENTE
    ) {
      throw new BadRequestException(
        'La zona indicata non è assegnata a un agente operativo',
      );
    }
  }

  private async ensureUniqueIdentifiers(
    piva?: string | null,
    codiceFiscale?: string | null,
    excludeId?: number,
  ) {
    if (!piva && !codiceFiscale) {
      return;
    }

    const existing = await this.prisma.cliente.findFirst({
      where: {
        ...(excludeId !== undefined
          ? {
              id: {
                not: excludeId,
              },
            }
          : {}),
        OR: [
          ...(piva ? [{ piva }] : []),
          ...(codiceFiscale ? [{ codiceFiscale }] : []),
        ],
      },
      select: {
        id: true,
      },
    });

    if (existing) {
      throw new ConflictException('Partita IVA o codice fiscale già esistente');
    }
  }

  private handleUniqueConstraint(error: unknown): never {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === 'P2002'
    ) {
      throw new ConflictException('Partita IVA o codice fiscale già esistente');
    }

    throw error;
  }

  private mapClienteResponse(
    cliente: Prisma.ClienteGetPayload<{ select: typeof clienteSelect }>,
  ) {
    const agenteZona = cliente.zona.agenteZona;

    return {
      id: cliente.id,
      tipo: cliente.tipo,
      ragioneSociale: cliente.ragioneSociale,
      denominazione: cliente.denominazione,
      nome: cliente.nome,
      cognome: cliente.cognome,
      piva: cliente.piva,
      codiceFiscale: cliente.codiceFiscale,
      telefono1: cliente.telefono1,
      telefono2: cliente.telefono2,
      cellulare: cliente.cellulare,
      email: cliente.email,
      sdi: cliente.sdi,
      pec: cliente.pec,
      idZona: cliente.idZona,
      attivo: cliente.attivo,
      dataInsert: cliente.dataInsert,
      dataUpd: cliente.dataUpd,
      zona: {
        id: cliente.zona.id,
        descrizione: cliente.zona.descrizione,
        attivo: cliente.zona.attivo,
      },
      agenteRiferimento:
        agenteZona &&
        agenteZona.attivo &&
        agenteZona.agente.ruolo === RuoloAgente.AGENTE
          ? {
              id: agenteZona.agente.id,
              codice: agenteZona.agente.codice,
              nome: agenteZona.agente.nome,
              cognome: agenteZona.agente.cognome,
              ruolo: agenteZona.agente.ruolo,
            }
          : null,
      indirizzi: cliente.indirizzi,
    };
  }
}
