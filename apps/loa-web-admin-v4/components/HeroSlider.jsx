"use client";
import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

// Os botões fazem parte da arte; as "hotspots" (em %) tornam-nos clicáveis.
const slides = [
  { src: "/slides/slide-01.jpg", alt: "LOA – O mérito académico merece um palco", spots: [
    { label: "Conhecer a LOA", href: "/#sobre", x: 6.35, y: 75.8, w: 14.4, h: 8.9 },
    { label: "Ver Regulamento (PDF)", href: "/regulamento.pdf", x: 21.7, y: 75.8, w: 15.2, h: 8.9 } ] },
  { src: "/slides/slide-02.jpg", alt: "LOA – Três trimestres, uma jornada de excelência", spots: [
    { label: "Conhecer a LOA", href: "/#sobre", x: 9.9, y: 76.4, w: 12.6, h: 8.5 } ] },
  { src: "/slides/slide-03.jpg", alt: "LOA – Escolas de excelência, uma referência para o futuro", spots: [] },
];

export default function HeroSlider() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const go = useCallback((n) => setI((n + slides.length) % slides.length), []);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((v) => (v + 1) % slides.length), 6000);
    return () => clearInterval(t);
  }, [paused]);

  return (
    <section className="slider" aria-roledescription="carousel" aria-label="Destaques da LOA"
      onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}
      onKeyDown={(e) => { if (e.key === "ArrowLeft") go(i - 1); if (e.key === "ArrowRight") go(i + 1); }}>
      {slides.map((s, n) => (
        <div key={s.src} className={"slide" + (n === i ? " on" : "")} aria-hidden={n !== i} role="group" aria-label={`${n + 1} de ${slides.length}`}>
          <img src={s.src} alt={s.alt} fetchPriority={n === 0 ? "high" : "auto"} draggable="false" />
          {n === i && s.spots.map((p) => (
            <a key={p.label} href={p.href} aria-label={p.label} className="spot"
              style={{ left: p.x + "%", top: p.y + "%", width: p.w + "%", height: p.h + "%" }} />
          ))}
        </div>
      ))}
      <button className="sl-btn prev" onClick={() => go(i - 1)} aria-label="Slide anterior"><ChevronLeft /></button>
      <button className="sl-btn next" onClick={() => go(i + 1)} aria-label="Slide seguinte"><ChevronRight /></button>
      <div className="dots">
        {slides.map((_, n) => <button key={n} onClick={() => go(n)} aria-label={`Ir para o slide ${n + 1}`} aria-current={n === i} className={n === i ? "on" : ""} />)}
      </div>
    </section>
  );
}
