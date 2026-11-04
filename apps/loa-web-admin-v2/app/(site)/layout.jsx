import Link from "next/link";
import { Facebook, Youtube, Mail, Phone, MapPin } from "lucide-react";
import Navbar from "@/components/Navbar";

export default function SiteLayout({ children }) {
  return (
    <>
      <Navbar />
        <main>{children}</main>
        <footer id="contactos" className="footer">
          <div className="f-main">
            <div className="fbrand">
              <img src="/logo-crest.png" alt="" />
              <div><strong className="serif">Liga Olímpica Académica</strong><p>Excelência · Mérito · Futuro</p></div>
            </div>
            <div className="fcol"><h4>Links Úteis</h4><Link href="/">Home</Link><Link href="/#sobre">Sobre</Link><Link href="/regulamento.pdf">Regulamento</Link><Link href="/ranking">Ranking</Link></div>
            <div className="fcol"><h4>Contactos</h4><p><Mail size={18} /> info@lao.mz</p><p><Phone size={18} /> +258 84 000 0000</p><p><MapPin size={18} /> Maputo, Moçambique</p></div>
            <div className="fcol"><h4>Siga-nos</h4><div className="soc"><a href="#" aria-label="Facebook"><Facebook size={20} fill="currentColor" /></a><a href="#" aria-label="YouTube"><Youtube size={20} /></a></div></div>
            <p className="motto">Juntos por uma educação de excelência!</p>
          </div>
          <div className="f-base"><small>© 2026 Liga Olímpica Académica. Todos os direitos reservados.</small><small>Termos de Uso &nbsp;|&nbsp; Política de Privacidade</small></div>
        </footer>
    </>
  );
}
