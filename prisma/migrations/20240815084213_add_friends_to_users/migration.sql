-- AlterTable
ALTER TABLE `profile` ADD COLUMN `friends` JSON NOT NULL;

-- AlterTable
ALTER TABLE `user` ADD COLUMN `status` VARCHAR(191) NOT NULL DEFAULT 'free',
    ADD COLUMN `wsId` VARCHAR(191) NULL;
