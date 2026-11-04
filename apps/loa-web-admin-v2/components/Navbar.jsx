"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowRight, Menu, X } from "lucide-react";

const links = [["Home", "/"], ["Sobre", "/#sobre"], ["Parceiros", "/#parceiros"], ["Contactos", "/#contactos"]];

export default function Navbar() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const isActive = (t) => (t === "Home" ? path === "/" : t === "Parceiros" ? path.startsWith("/parceiros") : false);

  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className="nav">
      <Link href="/" className="brand" aria-label="LOA – Início">
        <img src="/logo-crest.png" alt="" />
        <span className="serif">Liga Olímpica Académica</span>
      </Link>
      <nav aria-label="Principal">
        {links.map(([t, h]) => <Link key={t} href={h} className={isActive(t) ? "active" : ""}>{t}</Link>)}
      </nav>
      <Link href="/#demo" className="btn gold">Requisitar Demo <ArrowRight size={16} /></Link>
      <button className="menu-btn" aria-label={open ? "Fechar menu" : "Abrir menu"} aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)}>
        {open ? <X size={26} /> : <Menu size={26} />}
      </button>
      {open && (
        <div id="mobile-menu" className="mpanel">
          {links.map(([t, h]) => <Link key={t} href={h} className={isActive(t) ? "active" : ""} onClick={() => setOpen(false)}>{t}</Link>)}
          <Link href="/#demo" className="btn gold" onClick={() => setOpen(false)}>Requisitar Demo <ArrowRight size={16} /></Link>
        </div>
      )}
    </header>
  );
}
