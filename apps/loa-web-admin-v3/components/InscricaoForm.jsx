"use client";
import { useEffect, useRef, useState } from "react";
import { Send, CheckCircle2, Camera, X } from "lucide-react";

const MAX_MB = 4;
const TYPES = ["image/jpeg", "image/png", "image/webp"];

export default function InscricaoForm() {
  const [status, setStatus] = useState("idle"); // idle | sending | done | error
  const [errors, setErrors] = useState({});
  const [preview, setPreview] = useState(null);
  const fileRef = useRef(null);

  useEffect(() => () => preview && URL.revokeObjectURL(preview), [preview]);

  function clearPhoto() {
    if (fileRef.current) fileRef.current.value = "";
    setPreview(null);
  }

  function onPhoto(e) {
    const f = e.target.files?.[0];
    setErrors((p) => ({ ...p, foto: undefined }));
    if (!f) return clearPhoto();
    if (!TYPES.includes(f.type)) {
      clearPhoto();
      return setErrors((p) => ({ ...p, foto: "Use uma imagem JPG, PNG ou WebP." }));
    }
    if (f.size > MAX_MB * 1024 * 1024) {
      clearPhoto();
      return setErrors((p) => ({ ...p, foto: `A foto não pode ter mais de ${MAX_MB} MB.` }));
    }
    setPreview(URL.createObjectURL(f));
  }

  async function onSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const errs = {};
    if ((data.get("encarregado") || "").toString().trim().length < 2) errs.encarregado = "Indique o nome do encarregado.";
    if ((data.get("aluno") || "").toString().trim().length < 2) errs.aluno = "Indique o nome do aluno.";
    const idade = Number(data.get("idade"));
    if (!Number.isInteger(idade) || idade < 3 || idade > 25) errs.idade = "Indique uma idade válida.";
    const foto = data.get("foto");
    if (!foto || !foto.size) errs.foto = "Carregue uma foto da redação.";
    else if (errors.foto) errs.foto = errors.foto;
    if (Object.keys(errs).length) { setErrors(errs); return setStatus("error"); }

    setStatus("sending"); setErrors({});
    try {
      const res = await fetch("/api/inscricao", { method: "POST", body: data });
      const json = await res.json().catch(() => ({}));
      if (res.ok && json.ok) { form.reset(); clearPhoto(); return setStatus("done"); }
      setErrors(json.errors || {}); setStatus("error");
    } catch { setStatus("error"); }
  }

  if (status === "done") {
    return (
      <div className="form-ok" role="status">
        <CheckCircle2 size={44} />
        <h3 className="serif">Inscrição enviada</h3>
        <p>Obrigado! Recebemos os dados do aluno e entraremos em contacto em breve.</p>
        <button className="btn ghost" onClick={() => setStatus("idle")}>Enviar outra inscrição</button>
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
      {field("encarregado", "Nome do encarregado *", { required: true, autoComplete: "name" })}
      <div className="two">
        {field("aluno", "Nome do aluno *", { required: true, autoComplete: "off" })}
        {field("idade", "Idade *", { type: "number", min: 3, max: 25, inputMode: "numeric", required: true, autoComplete: "off" })}
      </div>

      <div className="fld">
        <span>Foto da redação *</span>
        <div className={`upload${errors.foto ? " bad" : ""}`}>
          {preview ? (
            <div className="upload-prev">
              <img src={preview} alt="Pré-visualização da foto da redação" />
              <button type="button" className="upload-x" onClick={clearPhoto} aria-label="Remover foto"><X size={16} /></button>
            </div>
          ) : (
            <label htmlFor="foto" className="upload-drop">
              <Camera size={28} />
              <strong>Carregar foto</strong>
              <small>JPG, PNG ou WebP · máx. {MAX_MB} MB</small>
            </label>
          )}
          <input id="foto" ref={fileRef} name="foto" type="file" accept="image/jpeg,image/png,image/webp" onChange={onPhoto}
            className={preview ? "" : "sr-file"} aria-invalid={!!errors.foto} aria-describedby={errors.foto ? "foto-err" : undefined} />
        </div>
        {errors.foto && <em id="foto-err" role="alert">{errors.foto}</em>}
      </div>

      <input name="website" tabIndex="-1" autoComplete="off" aria-hidden="true" className="hp" />
      {status === "error" && !Object.keys(errors).length && <p className="form-err" role="alert">Não foi possível enviar. Verifique a ligação e tente novamente.</p>}
      <button className="btn gold big" disabled={status === "sending"}>{status === "sending" ? "A enviar…" : <>Enviar inscrição <Send size={18} /></>}</button>
    </form>
  );
}
