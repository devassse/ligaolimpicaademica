"use client";
import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const items = [
  { img: "av1", q: "A LOA é uma iniciativa incrível que valoriza o esforço das nossas crianças e escolas.", w: "Encarregada de Educação" },
  { img: "av2", q: "Uma plataforma que promove a excelência e inspira o futuro da nossa sociedade.", w: "Director de Escola" },
  { img: "av3", q: "Estou muito feliz por participar e aprender mais!", w: "Aluno Participante" },
  { ini: "PR", q: "A competição motivou os nossos alunos a estudar mais Matemática e Português.", w: "Professora" },
  { ini: "DP", q: "Foi a oportunidade de mostrar o trabalho que a nossa escola faz todos os dias.", w: "Directora Pedagógica" },
  { ini: "AL", q: "Gostei de conhecer outras escolas e de aprender com os colegas.", w: "Aluna Participante" },
];
const pages = [items.slice(0, 3), items.slice(3, 6)];

export default function TestimonialSlider() {
  const [p, setP] = useState(0);
  const [paused, setPaused] = useState(false);
  const go = (n) => setP((n + pages.length) % pages.length);
  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setP((v) => (v + 1) % pages.length), 7000);
    return () => clearInterval(t);
  }, [paused]);

  return (
    <section className="quotes" aria-roledescription="carousel" aria-label="Testemunhos"
      onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <h2 className="serif">O que dizem sobre a LOA?</h2>
      <div className="t-wrap">
        <button className="t-btn l" onClick={() => go(p - 1)} aria-label="Testemunhos anteriores"><ChevronLeft /></button>
        <div className="t-view">
          <div className="t-track" style={{ transform: `translateX(-${p * 100}%)` }}>
            {pages.map((pg, i) => (
              <div className="t-page" key={i} aria-hidden={i !== p}>
                {pg.map((t) => (
                  <figure className="tcard" key={t.w + t.q}>
                    {t.img ? <img src={`/img/${t.img}.jpg`} alt="" /> : <span className="ini serif" aria-hidden="true">{t.ini}</span>}
                    <blockquote><span className="qm serif">“</span>{t.q}<footer>— {t.w}</footer></blockquote>
                  </figure>
                ))}
              </div>
            ))}
          </div>
        </div>
        <button className="t-btn r" onClick={() => go(p + 1)} aria-label="Próximos testemunhos"><ChevronRight /></button>
      </div>
      <div className="t-dots">{pages.map((_, i) => <button key={i} className={i === p ? "on" : ""} aria-label={`Página ${i + 1}`} aria-current={i === p} onClick={() => setP(i)} />)}</div>
    </section>
  );
}
