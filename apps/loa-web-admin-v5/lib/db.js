import { PrismaClient } from "@prisma/client";

// Uma só instância (evita abrir ligações a mais com o hot-reload do `next dev`).
const g = globalThis;
export const prisma = g.__prisma ?? new PrismaClient();
if (process.env.NODE_ENV !== "production") g.__prisma = prisma;
