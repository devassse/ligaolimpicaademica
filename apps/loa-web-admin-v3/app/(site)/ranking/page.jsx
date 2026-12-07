import RankingBoard from "@/components/RankingBoard";

export const metadata = { title: "Ranking Académico – LOA" };

export default function RankingPage() {
  return (
    <>
      <section className="rk-head">
        <p className="kicker serif">Ranking Académico</p>
        <h1 className="serif">Conheça as escolas de excelência</h1>
        <p>Acompanhe a classificação das escolas participantes e celebre o mérito académico.</p>
      </section>
      <section className="rk-body"><RankingBoard /></section>
    </>
  );
}
