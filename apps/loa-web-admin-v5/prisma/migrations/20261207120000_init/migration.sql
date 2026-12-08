-- CreateEnum
CREATE TYPE "EstadoInscricao" AS ENUM ('NOVA', 'VISTA');

-- CreateTable
CREATE TABLE "inscricoes" (
    "id" TEXT NOT NULL,
    "encarregado" TEXT NOT NULL,
    "aluno" TEXT NOT NULL,
    "idade" INTEGER NOT NULL,
    "fotoMime" TEXT NOT NULL,
    "fotoBytes" INTEGER NOT NULL,
    "estado" "EstadoInscricao" NOT NULL DEFAULT 'NOVA',
    "emailEnviado" BOOLEAN NOT NULL DEFAULT false,
    "vistaEm" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "inscricoes_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "inscricoes_createdAt_idx" ON "inscricoes"("createdAt" DESC);

-- CreateIndex
CREATE INDEX "inscricoes_estado_idx" ON "inscricoes"("estado");
