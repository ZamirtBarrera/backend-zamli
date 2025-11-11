/*
  Warnings:

  - A unique constraint covering the columns `[codigoBarras]` on the table `Product` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `codigoBarras` to the `Product` table without a default value. This is not possible if the table is not empty.
  - Changed the type of `role` on the `User` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.

*/
-- CreateEnum
CREATE TYPE "RoleName" AS ENUM ('ADMIN', 'CAJERO', 'BODEGUERO');

-- AlterTable
ALTER TABLE "Product" ADD COLUMN     "codigoBarras" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "User" DROP COLUMN "role",
ADD COLUMN     "role" "RoleName" NOT NULL;

-- DropEnum
DROP TYPE "Role";

-- CreateIndex
CREATE UNIQUE INDEX "Product_codigoBarras_key" ON "Product"("codigoBarras");
