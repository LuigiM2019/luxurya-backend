import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { Prisma, RuoloAgente } from '../generated/prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateAgenteDto } from './dto/create-agente.dto';
import { FilterAgentiDto } from './dto/filter-agenti.dto';
import { UpdateAgenteDto } from './dto/update-agente.dto';

const agenteSelect = {
  id: true,
  codice: true,
  nome: true,
  cognome: true,
  ruolo: true,
  telefono: true,
  email: true,
  username: true,
  attivo: true,
  idViceresponsabile: true,
  idResponsabile: true,
  idDirettore: true,
  dataInsert: true,
  dataUpd: true,
  viceresponsabile: {
    select: {
      id: true,
      codice: true,
      nome: true,
      cognome: true,
      ruolo: true,
    },
  },
  responsabile: {
    select: {
      id: true,
      codice: true,
      nome: true,
      cognome: true,
      ruolo: true,
    },
  },
  direttore: {
    select: {
      id: true,
      codice: true,
      nome: true,
      cognome: true,
      ruolo: true,
    },
  },
} satisfies Prisma.AgenteSelect;

type GerarchiaAgenteData = {
  ruolo: RuoloAgente;
  idViceresponsabile?: number | null;
  idResponsabile?: number | null;
  idDirettore?: number | null;
};

@Injectable()
export class AgentiService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(filters?: FilterAgentiDto) {
    const where: Prisma.AgenteWhereInput = {};
    const codice = filters?.codice?.trim();
    const username = filters?.username?.trim();
    const email = filters?.email?.trim();
    const search = filters?.search?.trim();

    if (filters?.ruolo !== undefined) {
      where.ruolo = filters.ruolo;
    }

    if (filters?.attivo !== undefined) {
      where.attivo = filters.attivo === 'true';
    }

    if (codice) {
      where.codice = {
        contains: codice,
        mode: 'insensitive',
      };
    }

    if (username) {
      where.username = {
        contains: username,
        mode: 'insensitive',
      };
    }

    if (email) {
      where.email = {
        contains: email,
        mode: 'insensitive',
      };
    }

    if (filters?.idViceresponsabile !== undefined) {
      where.idViceresponsabile = filters.idViceresponsabile;
    }

    if (filters?.idResponsabile !== undefined) {
      where.idResponsabile = filters.idResponsabile;
    }

    if (filters?.idDirettore !== undefined) {
      where.idDirettore = filters.idDirettore;
    }

    if (search) {
      where.OR = [
        {
          codice: {
            contains: search,
            mode: 'insensitive',
          },
        },
        {
          nome: {
            contains: search,
            mode: 'insensitive',
          },
        },
        {
          cognome: {
            contains: search,
            mode: 'insensitive',
          },
        },
        {
          email: {
            contains: search,
            mode: 'insensitive',
          },
        },
        {
          username: {
            contains: search,
            mode: 'insensitive',
          },
        },
      ];
    }

    return this.prisma.agente.findMany({
      where,
      select: agenteSelect,
      orderBy: {
        id: 'asc',
      },
    });
  }

  async findOne(id: number) {
    const agente = await this.prisma.agente.findUnique({
      where: {
        id,
      },
      select: agenteSelect,
    });

    if (!agente) {
      throw new NotFoundException('Agente non trovato');
    }

    return agente;
  }

  async create(data: CreateAgenteDto) {
    await this.validateGerarchiaAgente(data);

    const agenteData = await this.buildCreateAgenteData(data);

    try {
      return await this.prisma.agente.create({
        data: agenteData,
        select: agenteSelect,
      });
    } catch (error) {
      this.handleUniqueConstraintError(error);
    }
  }

  async update(id: number, data: UpdateAgenteDto) {
    const existingAgente = await this.findOne(id);
    const finalAgenteState = this.buildFinalAgenteState(existingAgente, data);

    this.verificaSuperioreSeStesso(id, finalAgenteState);
    await this.validateGerarchiaAgente(finalAgenteState);

    const agenteData = await this.buildUpdateAgenteData(data);

    try {
      return await this.prisma.agente.update({
        where: {
          id,
        },
        data: agenteData,
        select: agenteSelect,
      });
    } catch (error) {
      this.handleUniqueConstraintError(error);
    }
  }

  async remove(id: number) {
    await this.findOne(id);

    return this.prisma.agente.delete({
      where: {
        id,
      },
      select: agenteSelect,
    });
  }

  private async buildCreateAgenteData(
    data: CreateAgenteDto,
  ): Promise<Prisma.AgenteUncheckedCreateInput> {
    const { password, ruolo, ...rest } = data;

    const agenteData: Prisma.AgenteUncheckedCreateInput = {
      ...rest,
      ruolo,
    };

    if (password !== undefined) {
      agenteData.passwordHash = await bcrypt.hash(password, 10);
    }

    return agenteData;
  }

  private async buildUpdateAgenteData(
    data: UpdateAgenteDto,
  ): Promise<Prisma.AgenteUncheckedUpdateInput> {
    const { password, ruolo, ...rest } = data;

    const agenteData: Prisma.AgenteUncheckedUpdateInput = {
      ...rest,
    };

    if (ruolo !== undefined) {
      agenteData.ruolo = ruolo;
    }

    if (password !== undefined) {
      agenteData.passwordHash = await bcrypt.hash(password, 10);
    }

    return agenteData;
  }

  private verificaSuperioreSeStesso(id: number, data: UpdateAgenteDto) {
    if (
      data.idViceresponsabile === id ||
      data.idResponsabile === id ||
      data.idDirettore === id
    ) {
      throw new BadRequestException(
        'Un agente non può essere superiore di sé stesso',
      );
    }
  }

  private buildFinalAgenteState(
    agente: Pick<
      Prisma.AgenteGetPayload<{ select: typeof agenteSelect }>,
      'ruolo' | 'idViceresponsabile' | 'idResponsabile' | 'idDirettore'
    >,
    data: UpdateAgenteDto,
  ): GerarchiaAgenteData {
    return {
      ruolo: data.ruolo ?? agente.ruolo,
      idViceresponsabile:
        data.idViceresponsabile !== undefined
          ? data.idViceresponsabile
          : agente.idViceresponsabile,
      idResponsabile:
        data.idResponsabile !== undefined
          ? data.idResponsabile
          : agente.idResponsabile,
      idDirettore:
        data.idDirettore !== undefined ? data.idDirettore : agente.idDirettore,
    };
  }

  private async validateGerarchiaAgente(data: GerarchiaAgenteData) {
    this.validateRuoloGerarchia(data);

    await this.validateSuperiori(data);
  }

  private validateRuoloGerarchia(data: GerarchiaAgenteData) {
    const hasViceresponsabile =
      data.idViceresponsabile !== undefined && data.idViceresponsabile !== null;
    const hasResponsabile =
      data.idResponsabile !== undefined && data.idResponsabile !== null;
    const hasDirettore =
      data.idDirettore !== undefined && data.idDirettore !== null;

    switch (data.ruolo) {
      case RuoloAgente.AGENTE:
        return;
      case RuoloAgente.VICERESPONSABILE:
        if (hasViceresponsabile) {
          throw new BadRequestException(
            'Un viceresponsabile non può avere un viceresponsabile superiore',
          );
        }
        return;
      case RuoloAgente.RESPONSABILE:
        if (hasViceresponsabile || hasResponsabile) {
          throw new BadRequestException(
            'Un responsabile può avere solo un direttore superiore',
          );
        }
        return;
      case RuoloAgente.DIRETTORE:
        if (hasViceresponsabile || hasResponsabile || hasDirettore) {
          throw new BadRequestException('Un direttore non può avere superiori');
        }
        return;
    }
  }

  private async validateSuperiori(data: GerarchiaAgenteData) {
    const superiori: Array<{
      id: number;
      ruoloAtteso: RuoloAgente;
      messaggioErroreRuolo: string;
    }> = [];

    if (
      data.idViceresponsabile !== undefined &&
      data.idViceresponsabile !== null
    ) {
      superiori.push({
        id: data.idViceresponsabile,
        ruoloAtteso: RuoloAgente.VICERESPONSABILE,
        messaggioErroreRuolo:
          'Il viceresponsabile indicato non ha ruolo VICERESPONSABILE',
      });
    }

    if (data.idResponsabile !== undefined && data.idResponsabile !== null) {
      superiori.push({
        id: data.idResponsabile,
        ruoloAtteso: RuoloAgente.RESPONSABILE,
        messaggioErroreRuolo:
          'Il responsabile indicato non ha ruolo RESPONSABILE',
      });
    }

    if (data.idDirettore !== undefined && data.idDirettore !== null) {
      superiori.push({
        id: data.idDirettore,
        ruoloAtteso: RuoloAgente.DIRETTORE,
        messaggioErroreRuolo: 'Il direttore indicato non ha ruolo DIRETTORE',
      });
    }

    if (superiori.length === 0) {
      return;
    }

    const agenti = await this.prisma.agente.findMany({
      where: {
        id: {
          in: [...new Set(superiori.map(({ id }) => id))],
        },
      },
      select: {
        id: true,
        ruolo: true,
      },
    });

    if (agenti.length !== new Set(superiori.map(({ id }) => id)).size) {
      throw new NotFoundException(
        'Uno degli agenti indicati come superiore non esiste',
      );
    }

    const agentiById = new Map(agenti.map((agente) => [agente.id, agente]));

    for (const superiore of superiori) {
      this.validateRuoloSuperiore(
        agentiById.get(superiore.id)!,
        superiore.ruoloAtteso,
        superiore.messaggioErroreRuolo,
      );
    }
  }

  private validateRuoloSuperiore(
    superiore: { ruolo: RuoloAgente },
    ruoloAtteso: RuoloAgente,
    messaggioErroreRuolo: string,
  ) {
    if (superiore.ruolo !== ruoloAtteso) {
      throw new BadRequestException(messaggioErroreRuolo);
    }
  }

  private handleUniqueConstraintError(error: unknown): never {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === 'P2002'
    ) {
      throw new ConflictException('Codice o username già esistente');
    }

    throw error;
  }
}
