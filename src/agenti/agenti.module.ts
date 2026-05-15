import { Module } from '@nestjs/common';
import { PrismaModule } from '../prisma/prisma.module';
import { AgentiController } from './agenti.controller';
import { AgentiService } from './agenti.service';

@Module({
  imports: [PrismaModule],
  controllers: [AgentiController],
  providers: [AgentiService],
})
export class AgentiModule {}
