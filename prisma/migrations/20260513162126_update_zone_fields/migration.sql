/*
  Warnings:

  - You are about to drop the column `nome` on the `zone` table. All the data in the column will be lost.
  - Made the column `descrizione` on table `zone` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE "zone" DROP COLUMN "nome",
ADD COLUMN     "attivo" BOOLEAN NOT NULL DEFAULT true,
ALTER COLUMN "descrizione" SET NOT NULL;
