-- CreateEnum
CREATE TYPE "TipoCliente" AS ENUM ('DITTA_INDIVIDUALE', 'AZIENDA', 'PRIVATO', 'ALTRO');

-- CreateEnum
CREATE TYPE "TipoIndirizzoCliente" AS ENUM ('SEDE_LEGALE', 'SEDE_OPERATIVA', 'PUNTO_VENDITA', 'CONSEGNA', 'ALTRO');

-- CreateTable
CREATE TABLE "clienti" (
    "id" SERIAL NOT NULL,
    "tipo" "TipoCliente" NOT NULL,
    "ragione_sociale" VARCHAR(150),
    "denominazione" VARCHAR(150) NOT NULL,
    "nome" VARCHAR(100),
    "cognome" VARCHAR(100),
    "piva" VARCHAR(20),
    "codice_fiscale" VARCHAR(20),
    "telefono1" VARCHAR(30),
    "telefono2" VARCHAR(30),
    "cellulare" VARCHAR(30),
    "email" VARCHAR(150),
    "sdi" VARCHAR(20),
    "pec" VARCHAR(150),
    "id_zona" INTEGER NOT NULL,
    "attivo" BOOLEAN NOT NULL DEFAULT true,
    "data_insert" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "data_upd" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "clienti_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "clienti_indirizzi" (
    "id" SERIAL NOT NULL,
    "id_cliente" INTEGER NOT NULL,
    "tipo" "TipoIndirizzoCliente" NOT NULL DEFAULT 'SEDE_OPERATIVA',
    "indirizzo" VARCHAR(150) NOT NULL,
    "civico" VARCHAR(20),
    "cap" VARCHAR(10),
    "id_comune" INTEGER NOT NULL,
    "localita" VARCHAR(100),
    "latitudine" DECIMAL(10,7),
    "longitudine" DECIMAL(10,7),
    "place_id" VARCHAR(255),
    "principale" BOOLEAN NOT NULL DEFAULT true,
    "attivo" BOOLEAN NOT NULL DEFAULT true,
    "data_insert" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "data_upd" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "clienti_indirizzi_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "clienti_piva_key" ON "clienti"("piva");

-- CreateIndex
CREATE UNIQUE INDEX "clienti_codice_fiscale_key" ON "clienti"("codice_fiscale");

-- CreateIndex
CREATE INDEX "clienti_id_zona_idx" ON "clienti"("id_zona");

-- CreateIndex
CREATE INDEX "clienti_indirizzi_id_cliente_idx" ON "clienti_indirizzi"("id_cliente");

-- CreateIndex
CREATE INDEX "clienti_indirizzi_id_comune_idx" ON "clienti_indirizzi"("id_comune");

-- AddForeignKey
ALTER TABLE "clienti" ADD CONSTRAINT "clienti_id_zona_fkey" FOREIGN KEY ("id_zona") REFERENCES "zone"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "clienti_indirizzi" ADD CONSTRAINT "clienti_indirizzi_id_cliente_fkey" FOREIGN KEY ("id_cliente") REFERENCES "clienti"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "clienti_indirizzi" ADD CONSTRAINT "clienti_indirizzi_id_comune_fkey" FOREIGN KEY ("id_comune") REFERENCES "comuni"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
