/*
  Warnings:

  - Added the required column `shelterId` to the `cats` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "cats" ADD COLUMN     "shelterId" INTEGER NOT NULL;

-- CreateTable
CREATE TABLE "shelters" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,

    CONSTRAINT "shelters_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "cats" ADD CONSTRAINT "cats_shelterId_fkey" FOREIGN KEY ("shelterId") REFERENCES "shelters"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
