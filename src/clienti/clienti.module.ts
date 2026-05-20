import { Module } from '@nestjs/common';
import { PrismaModule } from '../prisma/prisma.module';
import { ClientiController } from './clienti.controller';
import { ClientiService } from './clienti.service';

@Module({
  imports: [PrismaModule],
  controllers: [ClientiController],
  providers: [ClientiService],
})
export class ClientiModule {}
