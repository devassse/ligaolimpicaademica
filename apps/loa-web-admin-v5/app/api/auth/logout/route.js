import { COOKIE } from "@/lib/session";

export const runtime = "nodejs";

export async function GET() {
  // Location relativo: atrás do Caddy o host interno (web:3000) não deve aparecer no redirect.
  return new Response(null, {
    status: 303,
    headers: { Location: "/login", "Set-Cookie": `${COOKIE}=; Path=/; Max-Age=0; HttpOnly; SameSite=Lax` },
  });
}
