import PageHead from "@/components/admin/PageHead";
import AdminTable from "@/components/admin/AdminTable";
import RegionMap from "@/components/admin/RegionMap";
import DetailButton from "@/components/admin/DetailButton";
import { regionCounts } from "@/lib/admin-data";
import { provinceRows, regionDetail } from "@/lib/admin-mock";

export const metadata = { title: "Regiões – Painel LOA" };
export default function Regioes() {
  const total = regionCounts.reduce((a, r) => a + r.count, 0);
  return (
    <>
      <PageHead title="Regiões" desc="Distribuição das escolas por Sul, Centro e Norte." />
      <div className="ad-reg">
        <section className="ad-card ad-pad"><RegionMap size={420} /></section>
        <div className="ad-regcards">
          {regionCounts.map((r) => (
            <article key={r.name} className="ad-card ad-pad" style={{ borderLeft: `6px solid ${r.color}` }}>
              <h2>{r.name}</h2>
              <div className="ad-big"><b>{r.count}</b> escolas · {Math.round((r.count / total) * 100)}%</div>
              <small>{r.students.toLocaleString("pt-PT")} alunos inscritos</small>
              <DetailButton detail={regionDetail(r)} />
            </article>
          ))}
        </div>
      </div>
      <h2 className="ad-h2">Províncias</h2>
      <AdminTable rows={provinceRows} filters={[{ key: "regiao", options: ["Sul", "Centro", "Norte"], label: "Região" }]} searchKeys={["provincia"]} defaultSize={5}
        columns={[{ key: "provincia", label: "Província" }, { key: "regiao", label: "Região" }, { key: "escolas", label: "Escolas", type: "num" }]} />
    </>
  );
}
