import 'dotenv/config';
import * as path from 'node:path';
import * as XLSX from 'xlsx';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../src/generated/prisma/client';

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
});

const prisma = new PrismaClient({
  adapter,
});

const ISTAT_FILE_PATH = path.resolve(
  process.cwd(),
  'prisma/seed-data/elenco-comuni-italiani.xlsx',
);
const ITALIA_CODICE = 'IT';
const ITALIA_DESCRIZIONE = 'Italia';
const DEFAULT_SIGLA_PROVINCIA = 'ND';

type RowValue = string | number | boolean | null | undefined;
type SheetRow = RowValue[];

type ColumnMap = {
  codiceRegione: number;
  denominazioneRegione: number;
  codiceProvincia: number;
  denominazioneProvincia: number;
  siglaAutomobilistica: number;
  codiceComune: number;
  denominazioneComune: number;
};

function normalizeHeader(header: RowValue): string {
  return String(header ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[\r\n]+/g, ' ')
    .replace(/['’`"]/g, '')
    .replace(/[^a-zA-Z0-9]+/g, ' ')
    .trim()
    .toLowerCase();
}

function findColumn(headers: RowValue[], possibleNames: string[]): number {
  const normalizedHeaders = headers.map(normalizeHeader);
  const normalizedCandidates = possibleNames.map(normalizeHeader);

  for (const candidate of normalizedCandidates) {
    const exactIndex = normalizedHeaders.findIndex(
      (header) => header === candidate,
    );
    if (exactIndex >= 0) {
      return exactIndex;
    }
  }

  for (const candidate of normalizedCandidates) {
    const partialIndex = normalizedHeaders.findIndex(
      (header) => header.includes(candidate) || candidate.includes(header),
    );
    if (partialIndex >= 0) {
      return partialIndex;
    }
  }

  throw new Error(
    `Colonna non trovata. Possibili intestazioni: ${possibleNames.join(', ')}`,
  );
}

function getCell(row: SheetRow, columnIndex: number): string {
  const value = row[columnIndex];

  if (value === null || value === undefined) {
    return '';
  }

  return String(value)
    .replace(/[\r\n]+/g, ' ')
    .trim();
}

function normalizeCode(value: string): string {
  return value.trim();
}

function buildColumnMap(headers: RowValue[]): ColumnMap {
  return {
    codiceRegione: findColumn(headers, ['Codice Regione']),
    denominazioneRegione: findColumn(headers, ['Denominazione Regione']),
    codiceProvincia: findColumn(headers, [
      'Codice Provincia',
      "Codice dell'Unità territoriale sovracomunale",
    ]),
    denominazioneProvincia: findColumn(headers, [
      'Denominazione Provincia',
      "Denominazione dell'Unità territoriale sovracomunale",
    ]),
    siglaAutomobilistica: findColumn(headers, ['Sigla automobilistica']),
    codiceComune: findColumn(headers, [
      'Codice Comune',
      'Codice Comune formato numerico',
      'Codice Comune formato alfanumerico',
    ]),
    denominazioneComune: findColumn(headers, ['Denominazione in italiano']),
  };
}

async function main() {
  const workbook = XLSX.readFile(ISTAT_FILE_PATH);
  const firstSheetName = workbook.SheetNames[0];

  if (!firstSheetName) {
    throw new Error('Il file Excel ISTAT non contiene fogli.');
  }

  const worksheet = workbook.Sheets[firstSheetName];
  const sheetRows = XLSX.utils.sheet_to_json<RowValue[]>(worksheet, {
    header: 1,
    defval: '',
    raw: false,
  });

  if (sheetRows.length < 2) {
    throw new Error('Il file Excel ISTAT non contiene righe dati sufficienti.');
  }

  const headers = sheetRows[0];
  const dataRows = sheetRows.slice(1);
  const columns = buildColumnMap(headers);

  const stato = await prisma.stato.upsert({
    where: {
      codice: ITALIA_CODICE,
    },
    update: {
      descrizione: ITALIA_DESCRIZIONE,
      attivo: true,
    },
    create: {
      codice: ITALIA_CODICE,
      descrizione: ITALIA_DESCRIZIONE,
      attivo: true,
    },
  });

  const regioniByCode = new Map<string, number>();
  const provinceByCode = new Map<string, number>();

  let regioniImportateAggiornate = 0;
  let provinceImportateAggiornate = 0;
  let comuniImportatiAggiornati = 0;
  let righeSaltate = 0;

  for (const row of dataRows) {
    const codiceRegione = normalizeCode(getCell(row, columns.codiceRegione));
    const denominazioneRegione = getCell(row, columns.denominazioneRegione);
    const codiceProvincia = normalizeCode(
      getCell(row, columns.codiceProvincia),
    );
    const denominazioneProvincia = getCell(row, columns.denominazioneProvincia);
    const siglaAutomobilistica =
      getCell(row, columns.siglaAutomobilistica) || DEFAULT_SIGLA_PROVINCIA;
    const codiceComune = normalizeCode(getCell(row, columns.codiceComune));
    const denominazioneComune = getCell(row, columns.denominazioneComune);

    const hasEssentialData =
      codiceRegione &&
      denominazioneRegione &&
      codiceProvincia &&
      denominazioneProvincia &&
      codiceComune &&
      denominazioneComune;

    if (!hasEssentialData) {
      righeSaltate += 1;
      continue;
    }

    try {
      let idRegione = regioniByCode.get(codiceRegione);

      if (!idRegione) {
        const regione = await prisma.regione.upsert({
          where: {
            codice: codiceRegione,
          },
          update: {
            descrizione: denominazioneRegione,
            idStato: stato.id,
            attivo: true,
          },
          create: {
            codice: codiceRegione,
            descrizione: denominazioneRegione,
            idStato: stato.id,
            attivo: true,
          },
        });

        idRegione = regione.id;
        regioniByCode.set(codiceRegione, regione.id);
        regioniImportateAggiornate += 1;
      }

      let idProvincia = provinceByCode.get(codiceProvincia);

      if (!idProvincia) {
        const provincia = await prisma.provincia.upsert({
          where: {
            codice: codiceProvincia,
          },
          update: {
            sigla: siglaAutomobilistica,
            descrizione: denominazioneProvincia,
            idRegione,
            attivo: true,
          },
          create: {
            codice: codiceProvincia,
            sigla: siglaAutomobilistica,
            descrizione: denominazioneProvincia,
            idRegione,
            attivo: true,
          },
        });

        idProvincia = provincia.id;
        provinceByCode.set(codiceProvincia, provincia.id);
        provinceImportateAggiornate += 1;
      }

      await prisma.comune.upsert({
        where: {
          codiceIstat: codiceComune,
        },
        update: {
          descrizione: denominazioneComune,
          cap: null,
          idProvincia,
          attivo: true,
        },
        create: {
          codiceIstat: codiceComune,
          descrizione: denominazioneComune,
          cap: null,
          idProvincia,
          attivo: true,
        },
      });

      comuniImportatiAggiornati += 1;
    } catch (error) {
      righeSaltate += 1;
      console.warn(
        `Riga saltata per errore. Regione=${codiceRegione}, Provincia=${codiceProvincia}, Comune=${codiceComune}`,
        error,
      );
    }
  }

  console.log('Seed geografico completato.');
  console.log(`Regioni importate/aggiornate: ${regioniImportateAggiornate}`);
  console.log(`Province importate/aggiornate: ${provinceImportateAggiornate}`);
  console.log(`Comuni importati/aggiornati: ${comuniImportatiAggiornati}`);
  console.log(`Righe saltate: ${righeSaltate}`);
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
