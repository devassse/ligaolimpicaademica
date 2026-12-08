import { prisma } from "@/lib/db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  try {
    await prisma.$queryRaw`SELECT 1`;
    return Response.json({ ok: true });
  } catch (e) {
    console.error("[health] base de dados indisponível:", e.message);
    return Response.json({ ok: false }, { status: 503 });
  }
}
