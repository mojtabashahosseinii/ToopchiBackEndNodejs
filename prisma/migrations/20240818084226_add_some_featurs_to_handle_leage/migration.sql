-- DropForeignKey
ALTER TABLE `profile` DROP FOREIGN KEY `Profile_leageId_fkey`;

-- AlterTable
ALTER TABLE `profile` MODIFY `leageId` INTEGER NULL;

-- AddForeignKey
ALTER TABLE `Profile` ADD CONSTRAINT `Profile_leageId_fkey` FOREIGN KEY (`leageId`) REFERENCES `Leage`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;
