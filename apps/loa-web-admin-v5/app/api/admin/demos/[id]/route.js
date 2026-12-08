import { prisma } from "@/lib/db";
import { UUID_RE } from "@/lib/uploads";

export const runtime = "nodejs";

// PATCH { respondido: true|false }
export async function PATCH(req, { params }) {
  const { id } = await params;
  if (!UUID_RE.test(id)) return Response.json({ ok: false }, { status: 404 });
  const b = await req.json().catch(() => ({}));
  const done = b.respondido === true;
  try {
    await prisma.pedidoDemo.update({ where: { id }, data: { estado: done ? "RESPONDIDO" : "POR_RESPONDER", respondidoEm: done ? new Date() : null } });
    return Response.json({ ok: true });
  } catch (e) {
    if (e.code === "P2025") return Response.json({ ok: false }, { status: 404 });
    console.error("[admin] demo patch:", e);
    return Response.json({ ok: false }, { status: 500 });
  }
}

export async function DELETE(_req, { params }) {
  const { id } = await params;
  if (!UUID_RE.test(id)) return Response.json({ ok: false }, { status: 404 });
  try {
    await prisma.pedidoDemo.delete({ where: { id } });
    return Response.json({ ok: true });
  } catch (e) {
    if (e.code === "P2025") return Response.json({ ok: false }, { status: 404 });
    console.error("[admin] demo delete:", e);
    return Response.json({ ok: false }, { status: 500 });
  }
}
