-- CreateTable
CREATE TABLE "agenti" (
    "id" SERIAL NOT NULL,
    "codice" VARCHAR(50) NOT NULL,
    "nome" VARCHAR(100) NOT NULL,
    "cognome" VARCHAR(100) NOT NULL,
    "telefono" VARCHAR(30),
    "email" VARCHAR(150),
    "username" VARCHAR(100),
    "password_hash" VARCHAR(255),
    "attivo" BOOLEAN NOT NULL DEFAULT true,
    "id_viceresponsabile" INTEGER,
    "id_responsabile" INTEGER,
    "id_direttore" INTEGER,
    "data_insert" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "data_upd" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "agenti_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "agenti_codice_key" ON "agenti"("codice");

-- CreateIndex
CREATE UNIQUE INDEX "agenti_username_key" ON "agenti"("username");

-- AddForeignKey
ALTER TABLE "agenti" ADD CONSTRAINT "agenti_id_viceresponsabile_fkey" FOREIGN KEY ("id_viceresponsabile") REFERENCES "agenti"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "agenti" ADD CONSTRAINT "agenti_id_responsabile_fkey" FOREIGN KEY ("id_responsabile") REFERENCES "agenti"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "agenti" ADD CONSTRAINT "agenti_id_direttore_fkey" FOREIGN KEY ("id_direttore") REFERENCES "agenti"("id") ON DELETE SET NULL ON UPDATE CASCADE;
