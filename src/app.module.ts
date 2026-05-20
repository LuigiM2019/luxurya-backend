import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AgentiModule } from './agenti/agenti.module';
import { AgentiZoneModule } from './agenti-zone/agenti-zone.module';
import { ClientiIndirizziModule } from './clienti-indirizzi/clienti-indirizzi.module';
import { ClientiModule } from './clienti/clienti.module';
import { ComuniModule } from './comuni/comuni.module';
import { PrismaModule } from './prisma/prisma.module';
import { ProvinceModule } from './province/province.module';
import { RegioniModule } from './regioni/regioni.module';
import { StatiModule } from './stati/stati.module';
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
    ClientiModule,
    ClientiIndirizziModule,
    StatiModule,
    RegioniModule,
    ProvinceModule,
    ComuniModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
