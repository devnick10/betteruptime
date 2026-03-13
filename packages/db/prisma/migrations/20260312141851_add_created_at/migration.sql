/*
  Warnings:

  - You are about to drop the column `datatime` on the `Website` table. All the data in the column will be lost.
  - You are about to drop the column `datatime` on the `WebsiteTick` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "Website" DROP COLUMN "datatime",
ADD COLUMN     "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP;

-- AlterTable
ALTER TABLE "WebsiteTick" DROP COLUMN "datatime",
ADD COLUMN     "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP;
