import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AgentiModule } from './agenti/agenti.module';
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
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
