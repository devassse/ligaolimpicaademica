"use client";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Search, Eye, ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from "lucide-react";
import Avatar from "./Avatar";
import DetailDrawer from "./DetailDrawer";

const slug = (v) => String(v).toLowerCase().normalize("NFD").replace(/[^a-z0-9]+/g, "-");
const pageList = (cur, n) => {
  if (n <= 7) return Array.from({ length: n }, (_, i) => i + 1);
  const s = new Set([1, n, cur - 1, cur, cur + 1].filter((p) => p >= 1 && p <= n));
  const arr = [...s].sort((a, b) => a - b), out = [];
  arr.forEach((p, i) => { if (i && p - arr[i - 1] > 1) out.push("…"); out.push(p); });
  return out;
};

export default function AdminTable({ columns, rows, filters = [], searchKeys = [], sizes = [5, 10, 20], defaultSize = 10, empty = "Sem resultados.", onOpen }) {
  const [q, setQ] = useState("");
  const [f, setF] = useState({});
  const [page, setPage] = useState(1);
  const [size, setSize] = useState(defaultSize);
  const [sel, setSel] = useState(null);
  const hasDetail = rows.some((r) => r.detail);
  const open = (r) => { setSel(r); onOpen?.(r); };

  useEffect(() => setPage(1), [rows.length]);
  const filtered = useMemo(() => rows.filter((r) =>
    filters.every((fl) => !f[fl.key] || f[fl.key] === "Todos" || String(r[fl.key]) === f[fl.key]) &&
    (!q || searchKeys.some((k) => String(r[k]).toLowerCase().includes(q.toLowerCase())))), [rows, q, f, filters, searchKeys]);

  const pages = Math.max(1, Math.ceil(filtered.length / size));
  const cur = Math.min(page, pages);
  const from = filtered.length ? (cur - 1) * size : 0;
  const shown = filtered.slice(from, from + size);
  const setFilter = (k, v) => { setF({ ...f, [k]: v }); setPage(1); };

  return (
    <div className="ad-card">
      <div className="ad-tools">
        {searchKeys.length > 0 && <label className="ad-search"><Search size={16} /><input value={q} onChange={(e) => { setQ(e.target.value); setPage(1); }} placeholder="Pesquisar" aria-label="Pesquisar" /></label>}
        <div className="ad-filters">
          {filters.map((fl, i) => i === 0 ? (
            <div key={fl.key} className="ad-tabs" role="tablist" aria-label={fl.label || "Filtro"}>
              {["Todos", ...fl.options].map((o) => <button key={o} role="tab" aria-selected={(f[fl.key] || "Todos") === o} className={(f[fl.key] || "Todos") === o ? "on" : ""} onClick={() => setFilter(fl.key, o)}>{o}</button>)}
            </div>
          ) : (
            <label key={fl.key} className="ad-sel"><span>{fl.label}</span>
              <select value={f[fl.key] || "Todos"} onChange={(e) => setFilter(fl.key, e.target.value)}>{["Todos", ...fl.options].map((o) => <option key={o}>{o}</option>)}</select></label>
          ))}
        </div>
      </div>
      <div className="ad-tbl-wrap">
        <table className="ad-tbl">
          <thead><tr>{columns.map((c) => <th key={c.key} className={c.type === "num" ? "r" : ""}>{c.label}</th>)}{hasDetail && <th className="r">Ações</th>}</tr></thead>
          <tbody>
            {shown.map((r, i) => (
              <tr key={r.id ?? i} className={`${hasDetail ? "clk" : ""}${r.isNew ? " new" : ""}`} onClick={() => r.detail && open(r)}>
                {columns.map((c) => (
                  <td key={c.key} className={c.type === "num" ? "r" : ""}>
                    {c.type === "photo" ? <Avatar photo={r.photo} name={r.aluno} size={44} square />
                      : c.type === "badge" ? <span className={`ad-badge ${slug(r[c.key])}`}>{r[c.key]}</span>
                      : c.type === "num" ? (c.href ? <Link href={c.href(r)} className="ad-numlink" onClick={(e) => e.stopPropagation()} title="Ver alunos"><b>{r[c.key]}</b></Link> : <b>{r[c.key]}</b>)
                      : c.type === "person" ? <div className="ad-person"><Avatar photo={r.photo} name={r[c.key]} initials={r.detail?.initials} size={38} square={r.square} /><div><b>{r[c.key]}</b>{c.sub && <small>{r[c.sub]}</small>}</div></div>
                      : r[c.key]}
                  </td>
                ))}
                {hasDetail && <td className="r"><button type="button" className="ad-act-btn" onClick={(e) => { e.stopPropagation(); open(r); }} aria-label={`Ver detalhes: ${r.detail?.title}`}><Eye size={15} /> Ver detalhes</button></td>}
              </tr>
            ))}
            {!shown.length && <tr><td colSpan={columns.length + (hasDetail ? 1 : 0)} className="ad-empty">{empty}</td></tr>}
          </tbody>
        </table>
      </div>
      <div className="ad-pg">
        <span>{filtered.length ? `A mostrar ${from + 1}–${from + shown.length} de ${filtered.length}` : "0 resultados"}</span>
        <nav className="ad-pgbtns" aria-label="Paginação">
          <button onClick={() => setPage(1)} disabled={cur === 1} aria-label="Primeira página"><ChevronsLeft size={16} /></button>
          <button onClick={() => setPage(cur - 1)} disabled={cur === 1} aria-label="Página anterior"><ChevronLeft size={16} /></button>
          {pageList(cur, pages).map((p, i) => p === "…" ? <span key={`e${i}`}>…</span> : <button key={p} className={p === cur ? "on" : ""} aria-current={p === cur ? "page" : undefined} onClick={() => setPage(p)}>{p}</button>)}
          <button onClick={() => setPage(cur + 1)} disabled={cur === pages} aria-label="Página seguinte"><ChevronRight size={16} /></button>
          <button onClick={() => setPage(pages)} disabled={cur === pages} aria-label="Última página"><ChevronsRight size={16} /></button>
        </nav>
        <label className="ad-sel"><span>Linhas</span><select value={size} onChange={(e) => { setSize(Number(e.target.value)); setPage(1); }}>{sizes.map((s) => <option key={s}>{s}</option>)}</select></label>
      </div>
      {sel?.detail && <DetailDrawer detail={sel.detail} onClose={() => setSel(null)} />}
    </div>
  );
}