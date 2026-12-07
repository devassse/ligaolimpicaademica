import PageHead from "@/components/admin/PageHead";
import AdminTable from "@/components/admin/AdminTable";
import { resultRows } from "@/lib/admin-mock";

export const metadata = { title: "Resultados – Painel LOA" };
export default function Resultados() {
  return (
    <>
      <PageHead title="Resultados" desc="Notas das provas de Matemática e Português." />
      <AdminTable rows={resultRows} searchKeys={["aluno", "escola"]} defaultSize={10}
        filters={[{ key: "trimestre", options: ["1.º Trimestre", "2.º Trimestre", "3.º Trimestre"], label: "Trimestre" }, { key: "prova", options: ["Matemática", "Português"], label: "Prova" }]}
        columns={[{ key: "aluno", label: "Aluno", type: "person", sub: "escola" }, { key: "classe", label: "Classe" }, { key: "prova", label: "Prova" }, { key: "trimestre", label: "Trimestre" }, { key: "nota", label: "Nota", type: "num" }]} />
    </>
  );
}
