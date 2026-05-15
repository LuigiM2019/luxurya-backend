-- CreateTable
CREATE TABLE "agenti_zone" (
    "id" SERIAL NOT NULL,
    "id_agente" INTEGER NOT NULL,
    "id_zona" INTEGER NOT NULL,
    "attivo" BOOLEAN NOT NULL DEFAULT true,
    "data_insert" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "data_upd" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "agenti_zone_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "agenti_zone_id_zona_key" ON "agenti_zone"("id_zona");

-- CreateIndex
CREATE INDEX "agenti_zone_id_agente_idx" ON "agenti_zone"("id_agente");

-- AddForeignKey
ALTER TABLE "agenti_zone" ADD CONSTRAINT "agenti_zone_id_agente_fkey" FOREIGN KEY ("id_agente") REFERENCES "agenti"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "agenti_zone" ADD CONSTRAINT "agenti_zone_id_zona_fkey" FOREIGN KEY ("id_zona") REFERENCES "zone"("id") ON DELETE CASCADE ON UPDATE CASCADE;
