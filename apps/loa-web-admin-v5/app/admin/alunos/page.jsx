import EntityManager from "@/components/admin/EntityManager";

export const metadata = { title: "Alunos – Painel LOA" };

// /admin/alunos?escola=<id da escola> mostra só os alunos dessa escola
export default async function Alunos({ searchParams }) {
  const { escola } = await searchParams;
  return <EntityManager kind="aluno" escolaId={typeof escola === "string" ? escola : undefined} />;
}