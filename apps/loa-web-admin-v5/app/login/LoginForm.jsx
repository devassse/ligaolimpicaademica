"use client";
import { useState } from "react";
import { LogIn } from "lucide-react";

export default function LoginForm({ next }) {
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);

  async function onSubmit(e) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    setBusy(true); setErr("");
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: fd.get("email"), password: fd.get("password") }),
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok && json.ok) return window.location.assign(next);
      setErr(json.error || "Não foi possível entrar.");
    } catch { setErr("Sem ligação ao servidor."); }
    setBusy(false);
  }

  return (
    <form className="demo-form" onSubmit={onSubmit}>
      <h1 className="serif" style={{ fontSize: "1.6rem", textAlign: "center" }}>Painel Administrativo</h1>
      <label className="fld"><span>Email</span><input name="email" type="email" required autoComplete="username" /></label>
      <label className="fld"><span>Palavra-passe</span><input name="password" type="password" required autoComplete="current-password" /></label>
      {err && <p className="form-err" role="alert">{err}</p>}
      <button className="btn gold big" disabled={busy}>{busy ? "A entrar…" : <>Entrar <LogIn size={18} /></>}</button>
    </form>
  );
}
