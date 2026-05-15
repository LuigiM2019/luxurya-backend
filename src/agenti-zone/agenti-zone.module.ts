import { Module } from '@nestjs/common';
import { PrismaModule } from '../prisma/prisma.module';
import { AgentiZoneController } from './agenti-zone.controller';
import { AgentiZoneService } from './agenti-zone.service';

@Module({
  imports: [PrismaModule],
  controllers: [AgentiZoneController],
  providers: [AgentiZoneService],
})
export class AgentiZoneModule {}
