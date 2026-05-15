import { Module } from '@nestjs/common';
import { PrismaModule } from '../prisma/prisma.module';
import { StatiController } from './stati.controller';
import { StatiService } from './stati.service';

@Module({
  imports: [PrismaModule],
  controllers: [StatiController],
  providers: [StatiService],
})
export class StatiModule {}
