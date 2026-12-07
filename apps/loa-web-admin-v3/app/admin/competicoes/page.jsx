import PageHead from "@/components/admin/PageHead";
import AdminTable from "@/components/admin/AdminTable";
import DetailButton from "@/components/admin/DetailButton";
import { phases, examRows } from "@/lib/admin-mock";

export const metadata = { title: "Competições – Painel LOA" };
export default function Competicoes() {
  return (
    <>
      <PageHead title="Competições" desc="As três fases da LOA e o calendário de provas." />
      <div className="ad-phases">
        {phases.map((p) => (
          <article key={p.name} className="ad-card ad-pad">
            <span className={`ad-badge ${p.status === "A decorrer" ? "activa" : "pendente"}`}>{p.status}</span>
            <h2>{p.name}</h2><p className="ad-sub">{p.title}</p>
            <div className="ad-big"><b>{p.advance}</b> alunos transitam</div>
            <small>{p.note}</small>
            <DetailButton detail={p.detail} />
          </article>
        ))}
      </div>
      <h2 className="ad-h2">Calendário de provas</h2>
      <AdminTable rows={examRows} searchKeys={["prova", "local"]} filters={[{ key: "trimestre", options: ["1.º Trimestre", "2.º Trimestre", "3.º Trimestre"], label: "Trimestre" }]} defaultSize={5}
        columns={[{ key: "prova", label: "Prova" }, { key: "trimestre", label: "Trimestre" }, { key: "data", label: "Data" }, { key: "local", label: "Local" }, { key: "estado", label: "Estado", type: "badge" }]} />
    </>
  );
}
