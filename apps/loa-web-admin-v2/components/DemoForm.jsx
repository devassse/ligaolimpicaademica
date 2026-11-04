"use client";
import { useState } from "react";
import { Send, CheckCircle2 } from "lucide-react";

const roles = ["Gestor de escola", "Encarregado de educação", "Parceiro / Fornecedor", "Outro"];

export default function DemoForm() {
  const [status, setStatus] = useState("idle"); // idle | sending | done | error
  const [errors, setErrors] = useState({});

  async function onSubmit(e) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    setStatus("sending"); setErrors({});
    try {
      const res = await fetch("/api/demo", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      const json = await res.json();
      if (res.ok && json.ok) return setStatus("done");
      setErrors(json.errors || {}); setStatus("error");
    } catch { setStatus("error"); }
  }

  if (status === "done") {
    return (
      <div className="form-ok" role="status">
        <CheckCircle2 size={44} />
        <h3 className="serif">Pedido enviado</h3>
        <p>Obrigado! Entraremos em contacto em breve para agendar a sua demonstração.</p>
        <button className="btn ghost" onClick={() => setStatus("idle")}>Enviar outro pedido</button>
      </div>
    );
  }

  const field = (name, label, props = {}) => (
    <label className="fld">
      <span>{label}</span>
      <input name={name} aria-invalid={!!errors[name]} aria-describedby={errors[name] ? `${name}-err` : undefined} {...props} />
      {errors[name] && <em id={`${name}-err`} role="alert">{errors[name]}</em>}
    </label>
  );

  return (
    <form className="demo-form" onSubmit={onSubmit} noValidate>
      <div className="two">
        {field("nome", "Nome completo *", { required: true, autoComplete: "name" })}
        {field("escola", "Escola ou instituição *", { required: true, autoComplete: "organization" })}
      </div>
      <div className="two">
        {field("email", "Email *", { type: "email", required: true, autoComplete: "email" })}
        {field("telefone", "Telefone / WhatsApp", { type: "tel", autoComplete: "tel" })}
      </div>
      <label className="fld"><span>Em que qualidade nos contacta?</span>
        <select name="cargo" defaultValue={roles[0]}>{roles.map((r) => <option key={r}>{r}</option>)}</select>
      </label>
      <label className="fld"><span>Mensagem</span><textarea name="mensagem" rows="4" placeholder="Conte-nos o que gostaria de ver na demonstração" /></label>
      <input name="website" tabIndex="-1" autoComplete="off" aria-hidden="true" className="hp" />
      {status === "error" && !Object.keys(errors).length && <p className="form-err" role="alert">Não foi possível enviar. Verifique a ligação e tente novamente.</p>}
      <button className="btn gold big" disabled={status === "sending"}>{status === "sending" ? "A enviar…" : <>Requisitar Demo <Send size={18} /></>}</button>
    </form>
  );
}
