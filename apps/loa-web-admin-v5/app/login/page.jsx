import LoginForm from "./LoginForm";

export const metadata = { title: "Entrar – Painel LOA", robots: { index: false, follow: false } };

export default async function Login({ searchParams }) {
  const { next } = await searchParams;
  // só aceita destinos dentro do painel (evita open redirect)
  const dest = typeof next === "string" && /^\/admin(\/|$|\?)/.test(next) ? next : "/admin";
  return (
    <main style={{ minHeight: "100vh", display: "grid", placeItems: "center", padding: "1.5rem", background: "#f4f1e8" }}>
      <div style={{ width: "100%", maxWidth: 400 }}>
        <img src="/logo-crest.png" alt="" style={{ display: "block", width: 84, margin: "0 auto 1rem" }} />
        <LoginForm next={dest} />
      </div>
    </main>
  );
}
