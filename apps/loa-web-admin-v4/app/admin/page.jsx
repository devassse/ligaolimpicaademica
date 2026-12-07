import Link from "next/link";
import { School, Users, Trophy, Star, ArrowRight, BarChart3, MapPin, Zap, Settings, FileText, Clock, Calendar, CheckCircle2, Medal } from "lucide-react";
import PerformanceChart from "@/components/admin/PerformanceChart";
import RegionMap from "@/components/admin/RegionMap";
import DetailButton from "@/components/admin/DetailButton";
import { kpis, regionCounts, activities, nextEvent } from "@/lib/admin-data";
import { nextEventDetail } from "@/lib/admin-mock";

const kIcon = { school: School, users: Users, trophy: Trophy, star: Star };
const aIcon = { school: [School, "#2b6fd6"], check: [CheckCircle2, "#2e9e4f"], medal: [Medal, "#f59e0b"] };

export default function Dashboard() {
  return (
    <>
      <section className="ad-banner">
        <div className="ad-bn-text">
          <p className="ad-bn-label"><img src="/logo-crest.png" alt="" />Liga Olímpica Académica</p>
          <h1>Excelência Académica,<br /><em className="serif">Um Futuro Maior!</em></h1>
          <p>Promovendo o mérito, valorizando o talento<br />e construindo uma geração de campeões.</p>
          <Link href="/admin/ranking" className="btn gold"><BarChart3 size={18} /> Ver Ranking <ArrowRight size={16} /></Link>
        </div>
        <svg className="ad-bn-sw" viewBox="0 0 900 120" preserveAspectRatio="none" aria-hidden="true">
          <defs><linearGradient id="sw" x1="0" x2="1"><stop offset="0" stopColor="#d4a73c" stopOpacity="0" /><stop offset=".4" stopColor="#f0d27a" /><stop offset="1" stopColor="#b8892a" /></linearGradient></defs>
          <path d="M120 120C330 100 520 60 760 22C610 80 420 118 120 120Z" fill="url(#sw)" />
        </svg>
        <div className="ad-bn-crest"><img src="/logo-crest.png" alt="Emblema LOA" /><strong className="serif">Liga Olímpica Académica</strong></div>
      </section>

      <section className="ad-kpis" aria-label="Indicadores">
        {kpis.map((k) => {
          const I = kIcon[k.icon];
          return (
            <Link key={k.label} href={k.href} className="ad-kpi" style={{ "--c": k.color }} aria-label={`${k.label}: ${k.value}. Ver detalhes`}>
              <I size={46} strokeWidth={1.6} fill={k.icon === "star" ? k.color : "none"} />
              <div><b>{k.value}</b><span>{k.label}</span></div>
              <em style={{ color: k.trend.startsWith("+") ? "#2e9e4f" : "#2b6fd6" }}>{k.trend.startsWith("+") ? "↑ " : ""}{k.trend}</em>
              <i className="bar"><u style={{ width: `${k.fill}%` }} /></i>
            </Link>
          );
        })}
      </section>

      <div className="ad-row r2">
        <PerformanceChart />
        <section className="ad-card ad-pad">
          <header className="ad-ch"><h2><MapPin size={22} /> Distribuição das Escolas</h2><Link href="/admin/regioes" className="ad-more">Ver detalhes <ArrowRight size={14} /></Link></header>
          <div className="ad-dist">
            <RegionMap size={200} />
            <ul>{regionCounts.map((r) => <li key={r.name}><i style={{ background: r.color }} />{r.name}<b>{r.count}</b></li>)}</ul>
          </div>
        </section>
        <section className="ad-quick">
          <h2><Zap size={22} /> Ações Rápidas</h2>
          <div>
            <Link href="/admin/escolas"><Users size={30} />Gerir Escolas</Link>
            <Link href="/admin/competicoes"><Trophy size={30} />Gerir Competições</Link>
            <Link href="/admin/relatorios"><FileText size={30} />Ver Relatórios</Link>
            <Link href="/admin/configuracoes"><Settings size={30} />Configurações</Link>
          </div>
        </section>
      </div>

      <div className="ad-row r3">
        <section className="ad-card ad-pad">
          <header className="ad-ch"><h2><Clock size={22} /> Atividades Recentes</h2><Link href="/admin/resultados" className="ad-more">Ver Todas <ArrowRight size={14} /></Link></header>
          <ul className="ad-act">{activities.map((a) => { const [I, c] = aIcon[a.icon]; return <li key={a.text}><I size={22} color={c} /><span>{a.text}</span><small>{a.time}</small><DetailButton detail={a.detail} iconOnly className="ad-icbtn" label={`Ver detalhes: ${a.text}`} /></li>; })}</ul>
        </section>
        <section className="ad-card ad-pad">
          <header className="ad-ch"><h2><Calendar size={22} /> Próximos Eventos</h2><Link href="/admin/competicoes" className="ad-more">Ver Calendário <ArrowRight size={14} /></Link></header>
          <div className="ad-event">
            <div className="date"><b>{nextEvent.day}</b>{nextEvent.month}</div>
            <div><strong>{nextEvent.title}</strong><p>{nextEvent.place}</p><small><Clock size={14} /> {nextEvent.time}</small><DetailButton detail={nextEventDetail} className="ad-more btn-link ad-evbtn" /></div>
          </div>
        </section>
        <section className="ad-promo">
          <img src="/admin/trophy.jpg" alt="" />
          <p className="serif">Juntos por uma educação de excelência!</p>
        </section>
      </div>
    </>
  );
}
