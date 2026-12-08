import PageHead from "@/components/admin/PageHead";
import AdminTable from "@/components/admin/AdminTable";
import { rankedRows } from "@/lib/admin-mock";

export const metadata = { title: "Ranking – Painel LOA" };
export default function Ranking() {
  return (
    <>
      <PageHead title="Ranking" desc="Classificação das escolas. O 1.º e o 2.º trimestres acumulam pontos." />
      <AdminTable rows={rankedRows} searchKeys={["escola", "cidade"]} filters={[{ key: "regiao", options: ["Sul", "Centro", "Norte"], label: "Região" }]} defaultSize={10}
        columns={[{ key: "pos", label: "#", type: "num" }, { key: "escola", label: "Escola", type: "person", sub: "cidade" }, { key: "regiao", label: "Região" }, { key: "t1", label: "1.º Trim.", type: "num" }, { key: "t2", label: "2.º Trim.", type: "num" }, { key: "total", label: "Total", type: "num" }]} />
    </>
  );
}
