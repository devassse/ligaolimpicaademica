import Link from "next/link";
import HeroSlider from "@/components/HeroSlider";
import RegionCards from "@/components/RegionCards";
import DemoForm from "@/components/DemoForm";
import InscricaoForm from "@/components/InscricaoForm";
import TestimonialSlider from "@/components/TestimonialSlider";
import { Eye, Rocket, Gem, Check, BookOpen, FileText, ScrollText, Handshake, Sparkles, ChevronRight, MapPin } from "lucide-react";

const pillars = [["trophy", "Excelência Académica", "em destaque"], ["star", "Mérito Visível", "para todas as escolas"], ["shield", "Avaliação Credível", "e Transparente"], ["users", "Uma Comunidade", "pelo Conhecimento"]];
const rounds = [["clip", "1.º Trimestre", "Participação e Classificação"], ["medal", "2.º Trimestre", "Aprimoramento dos Finalistas"], ["trophy", "3.º Trimestre", "Grande Gala Final", "Celebração dos Campeões"]];
const partners = [[BookOpen, "Livrarias Parceiras"], [FileText, "Fornecedores de Material Escolar"], [ScrollText, "Produtores de Folhas de Exercícios"], [Handshake, "Instituições de Ensino"], [Sparkles, "Parceiros Institucionais"]];
const quotes = [["av1", "A LOA é uma iniciativa incrível que valoriza o esforço das nossas crianças e escolas.", "Encarregada de Educação"], ["av2", "Uma plataforma que promove a excelência e inspira o futuro da nossa sociedade.", "Director de Escola"], ["av3", "Estou muito feliz por participar e aprender mais!", "Aluno Participante"]];

export default function Home() {
  return (
    <>
      <HeroSlider />
      {/* <section className="pillars">
        {pillars.map(([ic, a, b]) => (
          <div key={a}><img src={`/img/pillar-${ic}.png`} alt="" /><p className="serif"><strong>{a}</strong><span>{b}</span></p></div>
        ))}
      </section> */}

      <section id="jornada" className="journey">
        <div className="jbg" aria-hidden="true" />
        <div className="j-in">
          <p className="kicker c serif">A Nossa Jornada</p>
          <h2 className="serif">Uma competição em três trimestres</h2>
          <p className="lead">Uma jornada de mérito, talento e reconhecimento, dividida em três fases:</p>
          <div className="rounds">
            {rounds.map(([ic, t, a, b], i) => (
              <div key={t} className="round">
                <img src={`/img/icon-${ic}.png`} alt="" />
                <div><span className="tag">{t}</span><p><strong>{a}</strong>{b && <><br />{b}</>}</p></div>
                {i < 2 && <ChevronRight className="arrow" size={26} />}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="sobre" className="about">
        <img src="/img/student.jpg" alt="Aluno a escrever na sala de aula" />
        <div className="about-text">
          <p className="kicker serif">Sobre a LOA</p>
          <h2 className="serif">Valorizando a excelência nas escolas particulares</h2>
          <p>A LOA é mais do que uma competição de Matemática e Português. É uma plataforma que dá visibilidade e reconhecimento ao trabalho de excelência das escolas, promovendo o talento dos alunos e aproximando a comunidade.</p>
          <a href="/regulamento.pdf" className="btn gold">Saber Mais <ChevronRight size={16} /></a>
        </div>
        <div className="mvv">
          <div><Eye size={36} /><h3 className="serif">Visão</h3><p>Ser a plataforma de referência que coloca cada escola no topo do reconhecimento social.</p></div>
          <div><Rocket size={36} /><h3 className="serif">Missão</h3><p>Dar mais visibilidade ao excelente trabalho das escolas particulares.</p></div>
          <div><Gem size={36} /><h3 className="serif">Valores</h3><ul>{["Amplificação", "Mérito Visível", "Credibilidade"].map((v) => <li key={v}><Check size={14} /> {v}</li>)}</ul></div>
        </div>
      </section>

      <section className="ranking">
        <div className="rk-in">
          <div className="rk-text">
            <p className="kicker serif">Ranking Académico</p>
            <h2 className="serif">Conheça as escolas de excelência</h2>
            <p>Acompanhe a classificação das escolas participantes e celebre o mérito académico.</p>
            <Link href="/ranking" className="btn gold">Ver Ranking Completo <ChevronRight size={16} /></Link>
          </div>
          <div className="rk-art"><img className="rk-img" src="/img/podium.jpg" alt="Pódio com troféus de ouro, prata e bronze" /></div>
          <RegionCards />
        </div>
        <svg className="rk-wave" viewBox="0 0 1440 130" preserveAspectRatio="none" aria-hidden="true">
          <defs><linearGradient id="g1" x1="0" x2="1"><stop offset="0" stopColor="#b8892a" /><stop offset=".5" stopColor="#f0d27a" /><stop offset="1" stopColor="#b8892a" /></linearGradient></defs>
          <path d="M0 130V96Q720-72 1440 96V130Z" fill="#fbf7ee" />
          <path d="M0 96Q720-72 1440 96" fill="none" stroke="url(#g1)" strokeWidth="3" />
        </svg>
      </section>

      <section id="parceiros" className="partners">
        <p className="kicker c dbl serif">Parcerias Estratégicas</p>
        <h2 className="serif sub">Juntos pela educação de qualidade</h2>
        <div className="pgrid">{partners.map(([I, t]) => <Link key={t} href="/parceiros"><I size={28} /><span>{t}</span></Link>)}</div>
        <Link href="/parceiros" className="btn gold" style={{ marginTop: "1.6rem" }}>Ver todos os parceiros <ChevronRight size={16} /></Link>
      </section>

      <TestimonialSlider />

      <section id="inscricao" className="demo insc">
        <div className="demo-in">
          <div className="demo-text">
            <p className="kicker serif">Inscrição</p>
            <h2 className="serif">Envie a redação aqui!</h2>
            <p>Preencha os dados abaixo e anexe uma fotografia da redação. A nossa equipa recebe a submissão e entrará em contacto consigo.</p>
          </div>
          <InscricaoForm />
        </div>
      </section>

      <section id="demo" className="demo">
        <div className="demo-in">
          <div className="demo-text">
            <p className="kicker serif">Requisitar Demo</p>
            <h2 className="serif">Veja a LOA em acção</h2>
            <p>Preencha o formulário e agendamos uma demonstração da plataforma, do regulamento e do calendário das três fases.</p>
            <ul>
              <li><Check size={16} /> Demonstração para gestores de escolas e encarregados de educação</li>
              <li><Check size={16} /> Esclarecimento do regulamento e das responsabilidades de cada parte</li>
              <li><Check size={16} /> Informação sobre parcerias</li>
            </ul>
          </div>
          <DemoForm />
        </div>
      </section>

      <section className="cta">
        <svg className="cta-wave" viewBox="0 0 1440 60" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 0H1440V4C1260 8 1160 52 900 40 650 28 300 50 0 46Z" fill="#fbf7ee" />
          <path d="M1170 50C1300 46 1390 22 1440 0V16C1385 36 1300 56 1170 52Z" fill="#d4a73c" />
        </svg>
        <img src="/img/cap.jpg" alt="" />
        <div className="cta-text"><h2 className="serif">Faça parte da transformação da educação</h2><p>Junte-se à LOA e contribua para uma educação de excelência em Moçambique.</p></div>
        <Link href="/#demo" className="btn gold big">Requisitar Demo <ChevronRight size={18} /></Link>
      </section>
    </>
  );
}
