// Sessão assinada (HMAC-SHA256) — usa só Web Crypto, por isso funciona no middleware (Edge) e nas rotas (Node).
export const COOKIE = "loa_admin";
export const MAX_AGE = 60 * 60 * 24 * 7; // 7 dias

const enc = new TextEncoder();
const hex = (buf) => [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");

async function sign(payload) {
  const secret = process.env.AUTH_SECRET;
  if (!secret || secret.length < 32) return null; // sem segredo forte => nada é válido
  const key = await crypto.subtle.importKey("raw", enc.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return hex(await crypto.subtle.sign("HMAC", key, enc.encode(payload)));
}

function safeEqual(a, b) {
  if (a.length !== b.length) return false;
  let d = 0;
  for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return d === 0;
}

export async function createSession() {
  const exp = Math.floor(Date.now() / 1000) + MAX_AGE;
  const sig = await sign(String(exp));
  return sig ? `${exp}.${sig}` : null;
}

export async function verifySession(token) {
  if (!token) return false;
  const [exp, sig] = token.split(".");
  if (!exp || !sig || Number(exp) < Date.now() / 1000) return false;
  const good = await sign(exp);
  return !!good && safeEqual(sig, good);
}
