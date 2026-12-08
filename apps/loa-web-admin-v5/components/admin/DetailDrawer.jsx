"use client";
import Link from "next/link";
import { ArrowRight, Download } from "lucide-react";
import Drawer from "./Drawer";
import Avatar from "./Avatar";

const slug = (v) => String(v).toLowerCase().normalize("NFD").replace(/[^a-z0-9]+/g, "-");

export default function DetailDrawer({ detail, onClose }) {
  if (!detail) return null;
  return (
    <Drawer onClose={onClose} label={detail.kind}>
      <div className="ad-dh">
        <Avatar photo={detail.photo} name={detail.title} initials={detail.initials} size={104} square={detail.square} />
        <h2>{detail.title}</h2>
        {detail.subtitle && <p>{detail.subtitle}</p>}
        {detail.badges && <div className="ad-dbadges">{detail.badges.map((b) => <span key={b} className={`ad-badge ${slug(b)}`}>{b}</span>)}</div>}
      </div>
      {detail.image && (
        <figure className="ad-dimg">
          <a href={detail.image} target="_blank" rel="noopener noreferrer" aria-label="Abrir a foto em tamanho real"><img src={detail.image} alt={`Foto da redação de ${detail.title}`} /></a>
          {detail.imageDownload && <a className="btn ghost" href={detail.imageDownload}><Download size={16} /> Descarregar foto</a>}
        </figure>
      )}
      {detail.stats && <div className="ad-dstats">{detail.stats.map(([k, v]) => <div key={k}><b>{v}</b><span>{k}</span></div>)}</div>}
      {detail.sections.map((s) => (
        <section key={s.title} className="ad-dsec">
          <h3>{s.title}</h3>
          <dl>{s.rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
        </section>
      ))}
      {detail.actions?.map((a) => <button key={a.label} type="button" className={`btn ghost ad-dact${a.danger ? " danger" : ""}`} onClick={() => a.onClick(onClose)}>{a.label}</button>)}
      {detail.links?.map((l) => <Link key={l.href} href={l.href} className={`btn ${l.ghost ? "ghost" : "gold"} ad-dlink`} onClick={onClose}>{l.label} <ArrowRight size={16} /></Link>)}
      {detail.link && <Link href={detail.link.href} className="btn gold ad-dlink" onClick={onClose}>{detail.link.label} <ArrowRight size={16} /></Link>}
    </Drawer>
  );
}