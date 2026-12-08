import { promises as fs } from "node:fs";
import { prisma } from "@/lib/db";
import { UUID_RE, originalPath, thumbPath } from "@/lib/uploads";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// GET /api/admin/inscricoes/<id>/foto            -> original
// GET /api/admin/inscricoes/<id>/foto?thumb=1    -> miniatura
// GET /api/admin/inscricoes/<id>/foto?download=1 -> descarregar
// (protegido pelo middleware: só com sessão de administrador)
export async function GET(req, { params }) {
  const { id } = await params;
  if (!UUID_RE.test(id)) return new Response("Não encontrado", { status: 404 });
  const row = await prisma.inscricao.findUnique({ where: { id }, select: { aluno: true, fotoMime: true } });
  if (!row) return new Response("Não encontrado", { status: 404 });

  const q = new URL(req.url).searchParams;
  const thumb = q.has("thumb");
  let file;
  try { file = await fs.readFile(thumb ? thumbPath(id) : originalPath(id, row.fotoMime)); }
  catch { return new Response("Ficheiro em falta", { status: 404 }); }

  const headers = {
    "Content-Type": thumb ? "image/jpeg" : row.fotoMime,
    "Cache-Control": "private, max-age=3600",
    "X-Content-Type-Options": "nosniff",
  };
  if (q.has("download")) {
    const name = row.aluno.normalize("NFD").replace(/[^\w-]+/g, "_").replace(/^_+|_+$/g, "") || "redacao";
    headers["Content-Disposition"] = `attachment; filename="redacao-${name}.${row.fotoMime.split("/")[1].replace("jpeg", "jpg")}"`;
  }
  return new Response(file, { headers });
}
