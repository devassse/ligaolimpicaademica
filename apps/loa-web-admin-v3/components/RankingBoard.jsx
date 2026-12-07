"use client";
import { useMemo, useState } from "react";
import { Search, Trophy } from "lucide-react";
import { schools } from "@/lib/data";
import RegionCards from "@/components/RegionCards";


export default function RankingBoard() {
  const [region, setRegion] = useState("Todas");
  const [q, setQ] = useState("");
  const rows = useMemo(() => schools.filter((s) => (region === "Todas" || s.region === region) && s.name.toLowerCase().includes(q.toLowerCase())), [region, q]);
  const top = [schools[1], schools[0], schools[2]];

  return (
    <>
      <div className="podium3" aria-label="Três primeiras escolas">
        {top.map((s) => (
          <div key={s.pos} className={`pod p${s.pos}`}>
            <Trophy size={s.pos === 1 ? 46 : 36} />
            <strong className="serif">{s.name}</strong><span>{s.region} · {s.city} · {s.total} pts</span>
            <b className="serif">{s.pos}</b>
          </div>
        ))}
      </div>
      <div className="rk-zones"><RegionCards /></div>
      <div className="rk-tools">
        <div className="tabs" role="tablist">{["Todas", "Sul", "Centro", "Norte"].map((r) => <button key={r} role="tab" aria-selected={region === r} className={region === r ? "on" : ""} onClick={() => setRegion(r)}>{r}</button>)}</div>
        <label className="search"><Search size={16} /><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Procurar escola" aria-label="Procurar escola" /></label>
      </div>
      <div className="tbl-wrap">
        <table className="tbl">
          <thead><tr><th>#</th><th>Escola</th><th>Região</th><th>1.º Trimestre</th><th>2.º Trimestre</th><th>3.º Trimestre</th><th>Total</th></tr></thead>
          <tbody>
            {rows.map((s) => (
              <tr key={s.pos}><td className="serif pos">{s.pos}</td><td>{s.name}</td><td>{s.region} · {s.city}</td><td>{s.t1}</td><td>{s.t2}</td><td>—</td><td><b>{s.total}</b></td></tr>
            ))}
            {!rows.length && <tr><td colSpan="7" className="empty">Nenhuma escola encontrada. Tente outro nome ou região.</td></tr>}
          </tbody>
        </table>
      </div>
      <p className="note">Dados de demonstração. A classificação real será ligada à plataforma.</p>
    </>
  );
}
