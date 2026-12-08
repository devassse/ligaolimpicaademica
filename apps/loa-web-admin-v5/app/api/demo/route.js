import nodemailer from "nodemailer";
import { prisma } from "@/lib/db";
import { clientIp, hit } from "@/lib/rate-limit";

export const runtime = "nodejs";

const ROLES = ["Gestor de escola", "Encarregado de educação", "Parceiro / Fornecedor", "Outro"];
const esc = (s) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

// Aviso por email (opcional). O pedido já está guardado; falhar aqui não o perde.
async function notify(d) {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, DOMAIN } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) return false;
  const port = Number(SMTP_PORT) || 587;
  const t = nodemailer.createTransport({ host: SMTP_HOST, port, secure: port === 465, auth: { user: SMTP_USER, pass: SMTP_PASS } });
  const panel = DOMAIN && DOMAIN !== "localhost" ? `https://${DOMAIN}/admin/pedidos-demo` : null;
  try {
    await t.sendMail({
      from: `"Site LOA" <${process.env.SMTP_FROM || SMTP_USER}>`,
      to: process.env.INSCRICAO_TO || "info@loa-academica.com",
      replyTo: d.email,
      subject: `Novo pedido de demo: ${d.escola}`,
      text: `Nome: ${d.nome}\nEscola: ${d.escola}\nEmail: ${d.email}\nTelefone: ${d.telefone || "-"}\nQualidade: ${d.cargo}\n\n${d.mensagem || ""}${panel ? `\n\nPainel: ${panel}` : ""}`,
      html: `<h2>Novo pedido de demo</h2><table cellpadding="6" style="font-family:Arial,sans-serif">
<tr><td><strong>Nome</strong></td><td>${esc(d.nome)}</td></tr><tr><td><strong>Escola</strong></td><td>${esc(d.escola)}</td></tr>
<tr><td><strong>Email</strong></td><td>${esc(d.email)}</td></tr><tr><td><strong>Telefone</strong></td><td>${esc(d.telefone || "-")}</td></tr>
<tr><td><strong>Qualidade</strong></td><td>${esc(d.cargo)}</td></tr></table>${d.mensagem ? `<p>${esc(d.mensagem).replace(/\n/g, "<br>")}</p>` : ""}${panel ? `<p><a href="${panel}">Abrir no painel</a></p>` : ""}`,
    });
    return true;
  } catch (e) { console.error("[demo] falha ao enviar email:", e); return false; }
}

export async function POST(req) {
  if (hit(`demo:${clientIp(req)}`, 5, 10 * 60 * 1000)) {
    return Response.json({ ok: false, error: "Demasiados envios. Tente novamente dentro de alguns minutos." }, { status: 429 });
  }
  let b;
  try { b = await req.json(); } catch { return Response.json({ ok: false, error: "Pedido inválido." }, { status: 400 }); }
  if (!b || typeof b !== "object") return Response.json({ ok: false, error: "Pedido inválido." }, { status: 400 });
  if (b.website) return Response.json({ ok: true }); // honeypot

  const v = (k) => (typeof b[k] === "string" ? b[k].trim() : "");
  const errors = {};
  if (v("nome").length < 2 || v("nome").length > 120) errors.nome = "Indique o seu nome.";
  if (v("escola").length < 2 || v("escola").length > 160) errors.escola = "Indique a escola ou instituição.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v("email")) || v("email").length > 160) errors.email = "Indique um email válido.";
  if (v("telefone").length > 40) errors.telefone = "Telefone inválido.";
  if (v("mensagem").length > 2000) errors.mensagem = "Mensagem demasiado longa (máx. 2000 caracteres).";
  if (Object.keys(errors).length) return Response.json({ ok: false, errors }, { status: 422 });

  const data = {
    nome: v("nome"), escola: v("escola"), email: v("email"),
    telefone: v("telefone") || null, cargo: ROLES.includes(v("cargo")) ? v("cargo") : "Outro", mensagem: v("mensagem") || null,
  };
  let row;
  try { row = await prisma.pedidoDemo.create({ data }); }
  catch (e) {
    console.error("[demo] falha ao guardar:", e);
    return Response.json({ ok: false, error: "Não foi possível guardar o pedido." }, { status: 500 });
  }
  if (await notify(data)) await prisma.pedidoDemo.update({ where: { id: row.id }, data: { emailEnviado: true } }).catch(() => {});
  return Response.json({ ok: true });
}
