"use client";
import { useState } from "react";
import { BarChart3, ChevronDown } from "lucide-react";
import { months, performance, seriesColors } from "@/lib/admin-data";

const W = 600, H = 250, L = 40, R = 14, T = 16, B = 30;
const X = (i) => L + (i * (W - L - R)) / (months.length - 1);
const Y = (v) => T + (1 - v / 100) * (H - T - B);
const path = (vals) => vals.map((v, i) => (i ? `C${(X(i - 1) + X(i)) / 2},${Y(vals[i - 1])} ${(X(i - 1) + X(i)) / 2},${Y(v)} ${X(i)},${Y(v)}` : `M${X(0)},${Y(v)}`)).join(" ");

export default function PerformanceChart() {
  const [period, setPeriod] = useState("Este Ano");
  const data = performance[period];
  return (
    <section className="ad-card ad-pad">
      <header className="ad-ch"><h2><BarChart3 size={22} /> Desempenho Geral</h2>
        <label className="ad-select"><select value={period} onChange={(e) => setPeriod(e.target.value)} aria-label="Período">{Object.keys(performance).map((p) => <option key={p}>{p}</option>)}</select><ChevronDown size={14} /></label>
      </header>
      <ul className="ad-legend">{Object.keys(data).map((k) => <li key={k}><i style={{ background: seriesColors[k] }} />{k}</li>)}</ul>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Gráfico de desempenho geral">
        <defs>{Object.entries(seriesColors).map(([k, c]) => <linearGradient key={k} id={`g-${k}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={c} stopOpacity=".18" /><stop offset="1" stopColor={c} stopOpacity="0" /></linearGradient>)}</defs>
        {[0, 25, 50, 75, 100].map((v) => <g key={v}><line x1={L} x2={W - R} y1={Y(v)} y2={Y(v)} stroke="#e6ecf5" /><text x={L - 8} y={Y(v) + 4} textAnchor="end" fontSize="12" fill="#55607a">{v}</text></g>)}
        {months.map((m, i) => <text key={m} x={X(i)} y={H - 8} textAnchor="middle" fontSize="12" fill="#55607a">{m}</text>)}
        {Object.entries(data).map(([k, vals]) => (
          <g key={k}>
            <path d={`${path(vals)} L${X(vals.length - 1)},${Y(0)} L${X(0)},${Y(0)}Z`} fill={`url(#g-${k})`} />
            <path d={path(vals)} fill="none" stroke={seriesColors[k]} strokeWidth="2.5" strokeLinecap="round" />
            {vals.map((v, i) => <circle key={i} cx={X(i)} cy={Y(v)} r="3.5" fill="#fff" stroke={seriesColors[k]} strokeWidth="2"><title>{`${k} · ${months[i]}: ${v}`}</title></circle>)}
          </g>
        ))}
      </svg>
    </section>
  );
}
