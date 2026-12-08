-- CreateEnum
CREATE TYPE "EstadoDemo" AS ENUM ('POR_RESPONDER', 'RESPONDIDO');

-- CreateTable
CREATE TABLE "pedidos_demo" (
    "id" TEXT NOT NULL,
    "nome" TEXT NOT NULL,
    "escola" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "telefone" TEXT,
    "cargo" TEXT NOT NULL,
    "mensagem" TEXT,
    "estado" "EstadoDemo" NOT NULL DEFAULT 'POR_RESPONDER',
    "emailEnviado" BOOLEAN NOT NULL DEFAULT false,
    "respondidoEm" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "pedidos_demo_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "pedidos_demo_createdAt_idx" ON "pedidos_demo"("createdAt" DESC);

-- CreateIndex
CREATE INDEX "pedidos_demo_estado_idx" ON "pedidos_demo"("estado");
