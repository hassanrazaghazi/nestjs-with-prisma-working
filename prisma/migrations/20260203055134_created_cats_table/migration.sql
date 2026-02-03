-- CreateTable
CREATE TABLE "cats" (
    "id" SERIAL NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "name" TEXT NOT NULL,
    "breed" TEXT DEFAULT 'Mixed',
    "age" INTEGER NOT NULL,
    "isCute" BOOLEAN NOT NULL DEFAULT true,

    CONSTRAINT "cats_pkey" PRIMARY KEY ("id")
);
