/*
  Warnings:

  - You are about to alter the column `day` on the `userreward` table. The data in that column could be lost. The data in that column will be cast from `VarChar(191)` to `Int`.

*/
-- AlterTable
ALTER TABLE `userreward` MODIFY `day` INTEGER NOT NULL;
