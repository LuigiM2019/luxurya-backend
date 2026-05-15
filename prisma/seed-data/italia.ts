export type ComuneSeed = {
  codiceIstat: string;
  descrizione: string;
  cap?: string;
  attivo?: boolean;
};

export type ProvinciaSeed = {
  codice: string;
  sigla: string;
  descrizione: string;
  attivo?: boolean;
  comuni: ComuneSeed[];
};

export type RegioneSeed = {
  codice: string;
  descrizione: string;
  attivo?: boolean;
  province: ProvinciaSeed[];
};

export type StatoSeed = {
  codice: string;
  descrizione: string;
  attivo?: boolean;
  regioni: RegioneSeed[];
};

export const statiSeed: StatoSeed[] = [
  {
    codice: 'IT',
    descrizione: 'Italia',
    attivo: true,
    regioni: [
      {
        codice: 'LAZ',
        descrizione: 'Lazio',
        attivo: true,
        province: [
          {
            codice: 'RM',
            sigla: 'RM',
            descrizione: 'Roma',
            attivo: true,
            comuni: [
              {
                codiceIstat: '058091',
                descrizione: 'Roma',
                cap: '00118',
                attivo: true,
              },
              {
                codiceIstat: '058060',
                descrizione: 'Fiumicino',
                cap: '00054',
                attivo: true,
              },
            ],
          },
        ],
      },
      {
        codice: 'CAM',
        descrizione: 'Campania',
        attivo: true,
        province: [
          {
            codice: 'NA',
            sigla: 'NA',
            descrizione: 'Napoli',
            attivo: true,
            comuni: [
              {
                codiceIstat: '063049',
                descrizione: 'Napoli',
                cap: '80100',
                attivo: true,
              },
              {
                codiceIstat: '063025',
                descrizione: 'Giugliano in Campania',
                cap: '80014',
                attivo: true,
              },
            ],
          },
        ],
      },
      {
        codice: 'LOM',
        descrizione: 'Lombardia',
        attivo: true,
        province: [
          {
            codice: 'MI',
            sigla: 'MI',
            descrizione: 'Milano',
            attivo: true,
            comuni: [
              {
                codiceIstat: '015146',
                descrizione: 'Milano',
                cap: '20100',
                attivo: true,
              },
              {
                codiceIstat: '015070',
                descrizione: 'Rho',
                cap: '20017',
                attivo: true,
              },
            ],
          },
        ],
      },
    ],
  },
];
