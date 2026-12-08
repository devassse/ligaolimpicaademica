"use client";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Plus, Save } from "lucide-react";
import PageHead from "./PageHead";
import AdminTable from "./AdminTable";
import Drawer from "./Drawer";
import Avatar from "./Avatar";
import { schoolRows, studentRows, buildSchool, buildStudent, studentSchoolOptions, regionOfSchool, schoolIdOf } from "@/lib/admin-mock";

const R = ["Sul", "Centro", "Norte"];
const config = {
  escola: {
    title: "Escolas", desc: "Escolas particulares inscritas na LOA.", add: "Adicionar escola", drawer: "Nova escola", done: "Escola adicionada", rows: schoolRows,
    searchKeys: ["escola", "cidade"], filters: [{ key: "regiao", options: R, label: "Região" }],
    columns: [{ key: "escola", label: "Escola", type: "person", sub: "cidade" }, { key: "regiao", label: "Região" }, { key: "alunos", label: "Alunos", type: "num", href: (r) => `/admin/alunos?escola=${r.id}` }, { key: "estado", label: "Estado", type: "badge" }],
    fields: [{ name: "name", label: "Nome da escola *", required: true }, { name: "regiao", label: "Região *", type: "select", options: R, required: true }, { name: "cidade", label: "Cidade *", required: true },
      { name: "tipo", label: "Tipo", type: "select", options: ["Privada", "Comunitária"] }, { name: "director", label: "Director(a)" }, { name: "email", label: "Email", type: "email" }, { name: "telefone", label: "Telefone", type: "tel" }, { name: "alunos", label: "Nº de alunos", type: "number" }],
    build: (v, n, photo) => buildSchool({ ...v, estado: "Pendente", photo, isNew: true, id: `new${n}` }, 100 + n),
  },
  aluno: {
    title: "Alunos", desc: "Alunos inscritos, da 1.ª à 6.ª classe.", add: "Adicionar aluno", drawer: "Novo aluno", done: "Aluno adicionado", rows: studentRows,
    searchKeys: ["aluno", "escola"], filters: [{ key: "regiao", options: R, label: "Região" }, { key: "classe", options: ["1.ª", "2.ª", "3.ª", "4.ª", "5.ª", "6.ª"], label: "Classe" }, { key: "escola", options: studentSchoolOptions, label: "Escola" }],
    columns: [{ key: "aluno", label: "Aluno", type: "person", sub: "escola" }, { key: "classe", label: "Classe" }, { key: "regiao", label: "Região" }, { key: "pontos", label: "Pontos", type: "num" }],
    fields: [{ name: "nome", label: "Nome completo *", required: true }, { name: "classe", label: "Classe *", type: "select", options: ["1.ª", "2.ª", "3.ª", "4.ª", "5.ª", "6.ª"], required: true }, { name: "escola", label: "Escola *", type: "select", options: studentSchoolOptions, required: true },
      { name: "genero", label: "Género", type: "select", options: ["Feminino", "Masculino"] }, { name: "idade", label: "Idade", type: "number" }, { name: "encarregado", label: "Encarregado de educação" }, { name: "telefone", label: "Telefone", type: "tel" }],
    build: (v, n, photo) => buildStudent({ ...v, escolaId: schoolIdOf(v.escola), regiao: regionOfSchool(v.escola), pontos: 0, photo, isNew: true, id: `new${n}` }, 100 + n),
  },
};

export default function EntityManager({ kind, escolaId }) {
  const base = config[kind];
  // Alunos filtrados por escola (/admin/alunos?escola=<id>): esconde o filtro "Escola" e pré-selecciona-a no formulário
  const scope = kind === "aluno" && escolaId ? schoolRows.find((s) => s.id === escolaId) : null;
  const c = scope
    ? { ...base, filters: base.filters.filter((f) => f.key !== "escola"), fields: base.fields.map((f) => (f.name === "escola" ? { ...f, defaultValue: scope.escola } : f)) }
    : base;
  const [rows, setRows] = useState(c.rows);
  const visible = useMemo(() => (scope ? rows.filter((r) => r.escolaId === scope.id) : rows), [rows, scope]);
  const [open, setOpen] = useState(false);
  const [preview, setPreview] = useState(null);
  const [msg, setMsg] = useState("");
  useEffect(() => { if (!msg) return; const t = setTimeout(() => setMsg(""), 4500); return () => clearTimeout(t); }, [msg]);

  function submit(e) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget), v = Object.fromEntries(fd);
    const row = c.build(v, rows.length, preview);
    setRows([row, ...rows]); setOpen(false); setPreview(null);
    setMsg(`${c.done}: ${row.detail.title}. Dados de demonstração — não são guardados.`);
  }
  const pick = (e) => { const file = e.target.files?.[0]; setPreview(file ? URL.createObjectURL(file) : null); };

  return (
    <>
      <PageHead title={c.title} desc={c.desc}><button className="btn gold" onClick={() => setOpen(true)}><Plus size={18} /> {c.add}</button></PageHead>
      {scope && (
        <div className="ad-scope" role="status">
          <span>A mostrar apenas os alunos de <b>{scope.escola}</b> ({visible.length})</span>
          <Link href="/admin/alunos">Ver todos os alunos</Link>
        </div>
      )}
      <AdminTable columns={c.columns} rows={visible} filters={c.filters} searchKeys={c.searchKeys} defaultSize={10} />
      {open && (
        <Drawer label={c.drawer} onClose={() => { setOpen(false); setPreview(null); }}>
          <form className="ad-addform" onSubmit={submit}>
            <div className="ad-photo"><Avatar photo={preview} name={c.drawer} initials="+" size={88} square={kind === "escola"} />
              <label className="btn ghost">Escolher foto<input type="file" accept="image/*" onChange={pick} hidden /></label></div>
            {c.fields.map((f) => (
              <label key={f.name} className="fld"><span>{f.label}</span>
                {f.type === "select"
                  ? <select name={f.name} required={f.required} defaultValue={f.defaultValue ?? ""}>{<option value="" disabled>Seleccionar…</option>}{f.options.map((o) => <option key={o}>{o}</option>)}</select>
                  : <input name={f.name} type={f.type || "text"} required={f.required} min={f.type === "number" ? 0 : undefined} />}
              </label>
            ))}
            <button className="btn gold big"><Save size={18} /> Guardar</button>
          </form>
        </Drawer>
      )}
      {msg && <div className="ad-toast" role="status">{msg}</div>}
    </>
  );
}