import { COOKIE, MAX_AGE, createSession } from "@/lib/session";
import { checkPassword } from "@/lib/password";
import { clientIp, hit } from "@/lib/rate-limit";

export const runtime = "nodejs";

export async function POST(req) {
  // 8 tentativas / 15 min por IP
  if (hit(`login:${clientIp(req)}`, 8, 15 * 60 * 1000)) {
    return Response.json({ ok: false, error: "Demasiadas tentativas. Tente novamente dentro de alguns minutos." }, { status: 429 });
  }
  let b;
  try { b = await req.json(); } catch { return Response.json({ ok: false, error: "Pedido inválido." }, { status: 400 }); }

  const { ADMIN_EMAIL, ADMIN_PASSWORD_HASH } = process.env;
  const email = typeof b.email === "string" ? b.email.trim().toLowerCase() : "";
  const pw = typeof b.password === "string" ? b.password : "";
  const okEmail = !!ADMIN_EMAIL && email === ADMIN_EMAIL.trim().toLowerCase();
  const okPass = checkPassword(pw, ADMIN_PASSWORD_HASH); // corre sempre (tempo constante entre email certo/errado)
  const token = okEmail && okPass ? await createSession() : null;

  if (!token) return Response.json({ ok: false, error: "Email ou palavra-passe incorretos." }, { status: 401 });

  const res = Response.json({ ok: true });
  res.headers.append("Set-Cookie", `${COOKIE}=${token}; Path=/; Max-Age=${MAX_AGE}; HttpOnly; SameSite=Lax${process.env.NODE_ENV === "production" ? "; Secure" : ""}`);
  return res;
}
