import Link from "next/link";
import { Medal, ExternalLink } from "lucide-react";
import { tiers } from "@/lib/data";

export const metadata = { title: "Parceiros – LOA" };

export default function Parceiros() {
  return (
    <>
      <section className="pt-head">
        <p className="kicker c dbl serif">Parcerias Estratégicas</p>
        <h1 className="serif">Juntos pela educação de qualidade</h1>
        <p>Conheça quem apoia a LOA e descubra como a sua marca pode fazer parte da jornada.</p>
        <nav className="chips" aria-label="Categorias de parceiros">
          {tiers.map((t) => <a key={t.id} href={`#${t.id}`}>{t.name}</a>)}
        </nav>
      </section>
      <section className="pt-body">
        {tiers.map((t) => {
                    return (
            <div key={t.id} id={t.id} className="tier" style={{ "--tc": t.color }}>
              <header><Medal size={34} /><div><h2 className="serif">{t.name}</h2><p>{t.desc}</p></div></header>
              <div className="tgrid">
                {t.partners.map((p) => (
                  <a key={p.name} href={p.url} target="_blank" rel="noopener noreferrer" className="pcard" aria-label={`${p.name} – abrir website (novo separador)`}>
                    <img src={p.logo} alt="" /><ExternalLink size={14} className="ext" />
                  </a>
                ))}
              </div>
            </div>
          );
        })}
        <div className="pt-cta"><h2 className="serif">Quer ser parceiro da LOA?</h2><p>Fale connosco e descubra a categoria que melhor se adapta à sua organização.</p><Link href="/#demo" className="btn gold big">Quero ser parceiro</Link></div>
      </section>
    </>
  );
}
