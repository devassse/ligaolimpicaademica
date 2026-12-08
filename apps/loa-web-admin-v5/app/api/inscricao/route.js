import { randomUUID } from "node:crypto";
import nodemailer from "nodemailer";
import { prisma } from "@/lib/db";
import { saveImage, removeImage } from "@/lib/uploads";
import { clientIp, hit } from "@/lib/rate-limit";

export const runtime = "nodejs";

const TO = process.env.INSCRICAO_TO || "info@loa-academica.com";
const MAX_BYTES = 4 * 1024 * 1024;
const EXT = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp" };

const esc = (s) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

// Confirma pelo conteúdo (e não só pelo tipo declarado) que o ficheiro é mesmo uma imagem.
function sniff(buf) {
  if (buf.length > 12 && buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) return "image/jpeg";
  if (buf.length > 8 && buf.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return "image/png";
  if (buf.length > 12 && buf.toString("ascii", 0, 4) === "RIFF" && buf.toString("ascii", 8, 12) === "WEBP") return "image/webp";
  return null;
}

// O email é um aviso: a inscrição já está guardada, por isso uma falha aqui não a perde.
async function notifyByEmail({ aluno, encarregado, idade, mime, buf }) {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, DOMAIN } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
    console.warn("[inscricao] SMTP não configurado — email não enviado (a inscrição foi guardada).");
    return false;
  }
  const port = Number(SMTP_PORT) || 587;
  const transporter = nodemailer.createTransport({ host: SMTP_HOST, port, secure: port === 465, auth: { user: SMTP_USER, pass: SMTP_PASS } });
  const safeName = aluno.normalize("NFD").replace(/[^\w-]+/g, "_").replace(/^_+|_+$/g, "") || "aluno";
  const panel = DOMAIN && DOMAIN !== "localhost" ? `https://${DOMAIN}/admin/redacoes` : null;
  try {
    await transporter.sendMail({
      from: `"Site LOA" <${process.env.SMTP_FROM || SMTP_USER}>`,
      to: TO,
      subject: `Nova inscrição: ${aluno}`,
      text: `Nova inscrição recebida pelo site\n\nEncarregado: ${encarregado}\nAluno: ${aluno}\nIdade: ${idade}\n\nA foto da redação segue em anexo.${panel ? `\nPainel: ${panel}` : ""}`,
      html: `<h2>Nova inscrição recebida pelo site</h2>
<table cellpadding="6" style="border-collapse:collapse;font-family:Arial,sans-serif">
<tr><td><strong>Encarregado</strong></td><td>${esc(encarregado)}</td></tr>
<tr><td><strong>Aluno</strong></td><td>${esc(aluno)}</td></tr>
<tr><td><strong>Idade</strong></td><td>${idade}</td></tr>
</table><p>A foto da redação segue em anexo.</p>${panel ? `<p><a href="${panel}">Abrir no painel</a></p>` : ""}`,
      attachments: [{ filename: `${safeName}.${EXT[mime]}`, content: buf, contentType: mime }],
    });
    return true;
  } catch (err) {
    console.error("[inscricao] falha ao enviar email:", err);
    return false;
  }
}

export async function POST(req) {
  // 5 inscrições / 10 min por IP (anti-spam; protege o disco)
  if (hit(`inscricao:${clientIp(req)}`, 5, 10 * 60 * 1000)) {
    return Response.json({ ok: false, error: "Demasiados envios. Tente novamente dentro de alguns minutos." }, { status: 429 });
  }
  let fd;
  try { fd = await req.formData(); } catch { return Response.json({ ok: false, error: "Pedido inválido." }, { status: 400 }); }
  if (fd.get("website")) return Response.json({ ok: true }); // honeypot

  const v = (k) => (typeof fd.get(k) === "string" ? fd.get(k).trim() : "");
  const errors = {};
  const encarregado = v("encarregado");
  const aluno = v("aluno");
  const idade = Number(v("idade"));
  const foto = fd.get("foto");

  if (encarregado.length < 2 || encarregado.length > 120) errors.encarregado = "Indique o nome do encarregado.";
  if (aluno.length < 2 || aluno.length > 120) errors.aluno = "Indique o nome do aluno.";
  if (!Number.isInteger(idade) || idade < 3 || idade > 25) errors.idade = "Indique uma idade válida.";

  let buf = null, mime = null;
  if (!foto || typeof foto === "string" || !foto.size) errors.foto = "Carregue uma foto da redação.";
  else if (foto.size > MAX_BYTES) errors.foto = "A foto não pode ter mais de 4 MB.";
  else {
    buf = Buffer.from(await foto.arrayBuffer());
    mime = sniff(buf);
    if (!mime) errors.foto = "Use uma imagem JPG, PNG ou WebP.";
  }
  if (Object.keys(errors).length) return Response.json({ ok: false, errors }, { status: 422 });

  // 1) ficheiros + base de dados (se algo falhar aqui, o utilizador vê erro e pode repetir)
  const id = randomUUID();
  try {
    await saveImage(id, mime, buf);
  } catch (err) {
    console.error("[inscricao] imagem inválida ou erro a gravar:", err);
    return Response.json({ ok: false, errors: { foto: "Não foi possível processar a imagem. Tente outra foto." } }, { status: 422 });
  }
  try {
    await prisma.inscricao.create({ data: { id, encarregado, aluno, idade, fotoMime: mime, fotoBytes: buf.length } });
  } catch (err) {
    console.error("[inscricao] falha ao guardar na base de dados:", err);
    await removeImage(id, mime);
    return Response.json({ ok: false, error: "Não foi possível guardar a inscrição." }, { status: 500 });
  }

  // 2) aviso por email (não bloqueia o sucesso)
  const sent = await notifyByEmail({ aluno, encarregado, idade, mime, buf });
  if (sent) await prisma.inscricao.update({ where: { id }, data: { emailEnviado: true } }).catch(() => {});

  return Response.json({ ok: true });
}
