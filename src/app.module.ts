import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AgentiModule } from './agenti/agenti.module';
import { AgentiZoneModule } from './agenti-zone/agenti-zone.module';
import { PrismaModule } from './prisma/prisma.module';
import { ZoneModule } from './zone/zone.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    PrismaModule,
    ZoneModule,
    AgentiModule,
    AgentiZoneModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
