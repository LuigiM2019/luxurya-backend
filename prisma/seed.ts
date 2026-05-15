import 'dotenv/config';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../src/generated/prisma/client';
import { statiSeed } from './seed-data/italia';

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
});

const prisma = new PrismaClient({
  adapter,
});

async function main() {
  // Per il dataset ISTAT completo, mantenere qui il caricamento da file locale
  // (CSV/XLSX) e trasformarlo nello stesso formato di `statiSeed`.
  for (const statoSeed of statiSeed) {
    const stato = await prisma.stato.upsert({
      where: {
        codice: statoSeed.codice,
      },
      update: {
        descrizione: statoSeed.descrizione,
        attivo: statoSeed.attivo ?? true,
      },
      create: {
        codice: statoSeed.codice,
        descrizione: statoSeed.descrizione,
        attivo: statoSeed.attivo ?? true,
      },
    });

    for (const regioneSeed of statoSeed.regioni) {
      const regione = await prisma.regione.upsert({
        where: {
          codice: regioneSeed.codice,
        },
        update: {
          descrizione: regioneSeed.descrizione,
          idStato: stato.id,
          attivo: regioneSeed.attivo ?? true,
        },
        create: {
          codice: regioneSeed.codice,
          descrizione: regioneSeed.descrizione,
          idStato: stato.id,
          attivo: regioneSeed.attivo ?? true,
        },
      });

      for (const provinciaSeed of regioneSeed.province) {
        const provincia = await prisma.provincia.upsert({
          where: {
            codice: provinciaSeed.codice,
          },
          update: {
            sigla: provinciaSeed.sigla,
            descrizione: provinciaSeed.descrizione,
            idRegione: regione.id,
            attivo: provinciaSeed.attivo ?? true,
          },
          create: {
            codice: provinciaSeed.codice,
            sigla: provinciaSeed.sigla,
            descrizione: provinciaSeed.descrizione,
            idRegione: regione.id,
            attivo: provinciaSeed.attivo ?? true,
          },
        });

        for (const comuneSeed of provinciaSeed.comuni) {
          await prisma.comune.upsert({
            where: {
              codiceIstat: comuneSeed.codiceIstat,
            },
            update: {
              descrizione: comuneSeed.descrizione,
              cap: comuneSeed.cap,
              idProvincia: provincia.id,
              attivo: comuneSeed.attivo ?? true,
            },
            create: {
              codiceIstat: comuneSeed.codiceIstat,
              descrizione: comuneSeed.descrizione,
              cap: comuneSeed.cap,
              idProvincia: provincia.id,
              attivo: comuneSeed.attivo ?? true,
            },
          });
        }
      }
    }
  }
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error('Errore durante il seed geografico:', error);
    await prisma.$disconnect();
    process.exit(1);
  });
