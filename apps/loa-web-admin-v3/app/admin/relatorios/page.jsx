import { FileText } from "lucide-react";
import PageHead from "@/components/admin/PageHead";
import { reports } from "@/lib/admin-data";

export const metadata = { title: "Relatórios – Painel LOA" };
export default function Relatorios() {
  return (
    <>
      <PageHead title="Relatórios" desc="Relatórios exportáveis da plataforma." />
      <div className="ad-reports">
        {reports.map(([t, d]) => (
          <article key={t} className="ad-card ad-pad"><FileText size={30} color="#2b6fd6" /><h2>{t}</h2><p className="ad-sub">{d}</p>
            <button className="btn ghost" disabled title="Disponível quando a API estiver ligada">Gerar (em breve)</button></article>
        ))}
      </div>
    </>
  );
}
