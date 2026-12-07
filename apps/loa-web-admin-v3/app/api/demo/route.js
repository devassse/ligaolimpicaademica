// Validação simples. Quando a API estiver pronta, guardar/enviar o pedido aqui.
export async function POST(req) {
  let b;
  try { b = await req.json(); } catch { return Response.json({ ok: false, error: "Pedido inválido." }, { status: 400 }); }
  if (b.website) return Response.json({ ok: true }); // honeypot
  const v = (k) => (typeof b[k] === "string" ? b[k].trim() : "");
  const errors = {};
  if (v("nome").length < 2) errors.nome = "Indique o seu nome.";
  if (v("escola").length < 2) errors.escola = "Indique a escola ou instituição.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v("email"))) errors.email = "Indique um email válido.";
  if (Object.keys(errors).length) return Response.json({ ok: false, errors }, { status: 422 });
  // TODO: persistir o pedido (base de dados / email).
  return Response.json({ ok: true });
}
