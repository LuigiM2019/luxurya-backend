-- CreateTable
CREATE TABLE "stati" (
    "id" SERIAL NOT NULL,
    "codice" VARCHAR(10) NOT NULL,
    "descrizione" VARCHAR(100) NOT NULL,
    "attivo" BOOLEAN NOT NULL DEFAULT true,
    "data_insert" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "data_upd" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "stati_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "regioni" (
    "id" SERIAL NOT NULL,
    "codice" VARCHAR(10) NOT NULL,
    "descrizione" VARCHAR(100) NOT NULL,
    "id_stato" INTEGER NOT NULL,
    "attivo" BOOLEAN NOT NULL DEFAULT true,
    "data_insert" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "data_upd" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "regioni_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "province" (
    "id" SERIAL NOT NULL,
    "codice" VARCHAR(10) NOT NULL,
    "sigla" VARCHAR(5) NOT NULL,
    "descrizione" VARCHAR(100) NOT NULL,
    "id_regione" INTEGER NOT NULL,
    "attivo" BOOLEAN NOT NULL DEFAULT true,
    "data_insert" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "data_upd" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "province_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "comuni" (
    "id" SERIAL NOT NULL,
    "codice_istat" VARCHAR(20) NOT NULL,
    "descrizione" VARCHAR(150) NOT NULL,
    "cap" VARCHAR(10),
    "id_provincia" INTEGER NOT NULL,
    "attivo" BOOLEAN NOT NULL DEFAULT true,
    "data_insert" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "data_upd" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "comuni_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "stati_codice_key" ON "stati"("codice");

-- CreateIndex
CREATE UNIQUE INDEX "regioni_codice_key" ON "regioni"("codice");

-- CreateIndex
CREATE INDEX "regioni_id_stato_idx" ON "regioni"("id_stato");

-- CreateIndex
CREATE UNIQUE INDEX "province_codice_key" ON "province"("codice");

-- CreateIndex
CREATE INDEX "province_id_regione_idx" ON "province"("id_regione");

-- CreateIndex
CREATE UNIQUE INDEX "comuni_codice_istat_key" ON "comuni"("codice_istat");

-- CreateIndex
CREATE INDEX "comuni_id_provincia_idx" ON "comuni"("id_provincia");

-- AddForeignKey
ALTER TABLE "regioni" ADD CONSTRAINT "regioni_id_stato_fkey" FOREIGN KEY ("id_stato") REFERENCES "stati"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "province" ADD CONSTRAINT "province_id_regione_fkey" FOREIGN KEY ("id_regione") REFERENCES "regioni"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "comuni" ADD CONSTRAINT "comuni_id_provincia_fkey" FOREIGN KEY ("id_provincia") REFERENCES "province"("id") ON DELETE CASCADE ON UPDATE CASCADE;
