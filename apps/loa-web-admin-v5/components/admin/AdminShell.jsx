"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Home, School, Users, PenLine, Mail, Medal, ClipboardList, Trophy, MapPin, FileText, Settings, LogOut, Menu, Bell, ChevronDown, X } from "lucide-react";
import { notifications } from "@/lib/admin-data";

const items = [
  ["Dashboard", "/admin", Home], ["Escolas", "/admin/escolas", School], ["Alunos", "/admin/alunos", Users], ["Redações", "/admin/redacoes", PenLine], ["Pedidos de demo", "/admin/pedidos-demo", Mail],
  ["Competições", "/admin/competicoes", Medal], ["Resultados", "/admin/resultados", ClipboardList], ["Ranking", "/admin/ranking", Trophy],
  ["Regiões", "/admin/regioes", MapPin], ["Relatórios", "/admin/relatorios", FileText], ["Configurações", "/admin/configuracoes", Settings],
];

export default function AdminShell({ children }) {
  const path = usePathname();
  const [closed, setClosed] = useState(false);
  const [drawer, setDrawer] = useState(false);
  const [menu, setMenu] = useState(null);
  const top = useRef(null);

  useEffect(() => { setDrawer(false); setMenu(null); }, [path]);
  useEffect(() => {
    const out = (e) => top.current && !top.current.contains(e.target) && setMenu(null);
    const key = (e) => e.key === "Escape" && (setMenu(null), setDrawer(false));
    document.addEventListener("mousedown", out); document.addEventListener("keydown", key);
    return () => { document.removeEventListener("mousedown", out); document.removeEventListener("keydown", key); };
  }, []);
  const toggle = () => (window.matchMedia("(min-width:901px)").matches ? setClosed((c) => !c) : setDrawer((d) => !d));
  const active = (h) => (h === "/admin" ? path === h : path.startsWith(h));

  return (
    <div className={`ad-shell${closed ? " closed" : ""}`}>
      {drawer && <div className="ad-backdrop" onClick={() => setDrawer(false)} />}
      <aside className={`ad-side${drawer ? " open" : ""}`} aria-label="Menu do painel">
        <button className="ad-close" onClick={() => setDrawer(false)} aria-label="Fechar menu"><X size={22} /></button>
        <Link href="/admin" className="ad-logo"><img src="/logo-crest.png" alt="" /><strong>Liga Olímpica Académica</strong></Link>
        <nav>
          {items.map(([t, h, I]) => <Link key={t} href={h} className={active(h) ? "on" : ""} aria-current={active(h) ? "page" : undefined}><I size={22} />{t}</Link>)}
          <hr />
          <a href="/api/auth/logout"><LogOut size={22} />Sair</a>
        </nav>
        <p className="ad-tag serif">Excelência que inspira, mérito que valoriza.</p>
        <svg className="ad-sw" viewBox="0 0 258 90" preserveAspectRatio="none" aria-hidden="true"><path d="M0 90C60 40 150 20 258 18C170 30 80 60 30 90Z" fill="#d4a73c" /></svg>
      </aside>
      <div className="ad-main">
        <header className="ad-top" ref={top}>
          <button className="ad-icon" onClick={toggle} aria-label="Alternar menu lateral"><Menu size={26} /></button>
          <div className="ad-title"><strong>Painel Administrativo</strong><span>Liga Olímpica Académica – LAO</span></div>
          <div className="ad-right">
            <div className="ad-pop-wrap">
              <button className="ad-icon bell" onClick={() => setMenu(menu === "bell" ? null : "bell")} aria-label="Notificações (3)" aria-expanded={menu === "bell"}><Bell size={24} /><b>3</b></button>
              {menu === "bell" && <div className="ad-pop"><strong>Notificações</strong>{notifications.map((n) => <p key={n}>{n}</p>)}</div>}
            </div>
            <div className="ad-pop-wrap">
              <button className="ad-user" onClick={() => setMenu(menu === "user" ? null : "user")} aria-expanded={menu === "user"}>
                <span className="av">AL</span><span className="who"><strong>Administrador LAO</strong><small>Administrador</small></span><ChevronDown size={16} />
              </button>
              {menu === "user" && <div className="ad-pop r"><Link href="/admin/configuracoes">Configurações</Link><Link href="/">Ver site público</Link><a href="/api/auth/logout">Sair</a></div>}
            </div>
          </div>
        </header>
        <main className="ad-content">{children}</main>
      </div>
    </div>
  );
}
