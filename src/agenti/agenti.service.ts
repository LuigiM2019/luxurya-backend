import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { Prisma } from '../generated/prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateAgenteDto } from './dto/create-agente.dto';
import { UpdateAgenteDto } from './dto/update-agente.dto';

const agenteSelect = {
  id: true,
  codice: true,
  nome: true,
  cognome: true,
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
    },
  },
  responsabile: {
    select: {
      id: true,
      codice: true,
      nome: true,
      cognome: true,
    },
  },
  direttore: {
    select: {
      id: true,
      codice: true,
      nome: true,
      cognome: true,
    },
  },
} satisfies Prisma.AgenteSelect;

@Injectable()
export class AgentiService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll() {
    return this.prisma.agente.findMany({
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
    await this.verificaSuperiori(data);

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
    await this.findOne(id);
    this.verificaSuperioreSeStesso(id, data);
    await this.verificaSuperiori(data);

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
    const { password, ...rest } = data;

    const agenteData: Prisma.AgenteUncheckedCreateInput = {
      ...rest,
    };

    if (password !== undefined) {
      agenteData.passwordHash = await bcrypt.hash(password, 10);
    }

    return agenteData;
  }

  private async buildUpdateAgenteData(
    data: UpdateAgenteDto,
  ): Promise<Prisma.AgenteUncheckedUpdateInput> {
    const { password, ...rest } = data;

    const agenteData: Prisma.AgenteUncheckedUpdateInput = {
      ...rest,
    };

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

  private async verificaSuperiori(
    data: Pick<
      CreateAgenteDto | UpdateAgenteDto,
      'idViceresponsabile' | 'idResponsabile' | 'idDirettore'
    >,
  ) {
    const superioriIds = [
      data.idViceresponsabile,
      data.idResponsabile,
      data.idDirettore,
    ].filter((id): id is number => id !== undefined && id !== null);

    if (superioriIds.length === 0) {
      return;
    }

    const agenti = await this.prisma.agente.findMany({
      where: {
        id: {
          in: [...new Set(superioriIds)],
        },
      },
      select: {
        id: true,
      },
    });

    if (agenti.length !== new Set(superioriIds).size) {
      throw new NotFoundException(
        'Uno degli agenti indicati come superiore non esiste',
      );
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
