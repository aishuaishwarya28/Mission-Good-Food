/*
  Warnings:

  - A unique constraint covering the columns `[slug]` on the table `Blogs` will be added. If there are existing duplicate values, this will fail.
  - Made the column `slug` on table `Blogs` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE "Blogs" ALTER COLUMN "slug" SET NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "Blogs_slug_key" ON "Blogs"("slug");
