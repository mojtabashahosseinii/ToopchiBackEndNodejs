/*
  Warnings:

  - You are about to drop the column `league` on the `team` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE `team` DROP COLUMN `league`,
    ADD COLUMN `leage` VARCHAR(191) NULL;
