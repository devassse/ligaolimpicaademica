import { prisma } from "@/lib/db";
import { UUID_RE, removeImage } from "@/lib/uploads";

export const runtime = "nodejs";

// PATCH -> marcar como vista
export async function PATCH(_req, { params }) {
  const { id } = await params;
  if (!UUID_RE.test(id)) return Response.json({ ok: false }, { status: 404 });
  try {
    await prisma.inscricao.updateMany({ where: { id, estado: "NOVA" }, data: { estado: "VISTA", vistaEm: new Date() } });
    return Response.json({ ok: true });
  } catch (e) {
    console.error("[admin] marcar vista:", e);
    return Response.json({ ok: false }, { status: 500 });
  }
}

// DELETE -> apaga registo e ficheiros
export async function DELETE(_req, { params }) {
  const { id } = await params;
  if (!UUID_RE.test(id)) return Response.json({ ok: false }, { status: 404 });
  try {
    const row = await prisma.inscricao.delete({ where: { id }, select: { fotoMime: true } });
    await removeImage(id, row.fotoMime);
    return Response.json({ ok: true });
  } catch (e) {
    if (e.code === "P2025") return Response.json({ ok: false, error: "Não encontrada." }, { status: 404 });
    console.error("[admin] apagar:", e);
    return Response.json({ ok: false }, { status: 500 });
  }
}
