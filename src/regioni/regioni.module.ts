import { Module } from '@nestjs/common';
import { PrismaModule } from '../prisma/prisma.module';
import { RegioniController } from './regioni.controller';
import { RegioniService } from './regioni.service';

@Module({
  imports: [PrismaModule],
  controllers: [RegioniController],
  providers: [RegioniService],
})
export class RegioniModule {}
