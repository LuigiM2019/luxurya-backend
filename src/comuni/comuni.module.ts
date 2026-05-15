import { Module } from '@nestjs/common';
import { PrismaModule } from '../prisma/prisma.module';
import { ComuniController } from './comuni.controller';
import { ComuniService } from './comuni.service';

@Module({
  imports: [PrismaModule],
  controllers: [ComuniController],
  providers: [ComuniService],
})
export class ComuniModule {}
