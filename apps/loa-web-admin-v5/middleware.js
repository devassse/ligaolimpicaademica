import { NextResponse } from "next/server";
import { COOKIE, verifySession } from "@/lib/session";

// Protege o painel e a API do painel. Sem sessão válida: páginas -> /login, API -> 401.
export async function middleware(req) {
  if (await verifySession(req.cookies.get(COOKIE)?.value)) return NextResponse.next();

  const { pathname, search } = req.nextUrl;
  if (pathname.startsWith("/api/")) return Response.json({ ok: false, error: "Não autorizado." }, { status: 401 });

  // O middleware exige URL absoluta. Atrás do Caddy usamos o host/protocolo públicos (X-Forwarded-*),
  // para que o redirect nunca aponte para o host interno (web:3000 / 0.0.0.0).
  const h = req.headers;
  const proto = h.get("x-forwarded-proto")?.split(",")[0].trim() || req.nextUrl.protocol.replace(":", "");
  const host = h.get("x-forwarded-host")?.split(",")[0].trim() || h.get("host") || req.nextUrl.host;
  return NextResponse.redirect(new URL(`/login?next=${encodeURIComponent(pathname + search)}`, `${proto}://${host}`));
}

export const config = { matcher: ["/admin/:path*", "/api/admin/:path*"] };
