/*
  Warnings:

  - You are about to drop the column `regionId` on the `WebsiteTick` table. All the data in the column will be lost.

*/
-- DropForeignKey
ALTER TABLE "WebsiteTick" DROP CONSTRAINT "WebsiteTick_regionId_fkey";

-- AlterTable
ALTER TABLE "Website" ADD COLUMN     "userId" TEXT;

-- AlterTable
ALTER TABLE "WebsiteTick" DROP COLUMN "regionId";

-- CreateTable
CREATE TABLE "User" (
    "id" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "password" TEXT NOT NULL,

    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "User_email_key" ON "User"("email");

-- AddForeignKey
ALTER TABLE "Website" ADD CONSTRAINT "Website_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;
