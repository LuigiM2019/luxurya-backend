import { Module } from '@nestjs/common';
import { PrismaModule } from '../prisma/prisma.module';
import { ClientiIndirizziController } from './clienti-indirizzi.controller';
import { ClientiIndirizziService } from './clienti-indirizzi.service';

@Module({
  imports: [PrismaModule],
  controllers: [ClientiIndirizziController],
  providers: [ClientiIndirizziService],
})
export class ClientiIndirizziModule {}
