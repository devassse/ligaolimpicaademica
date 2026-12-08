import PageHead from "@/components/admin/PageHead";
import RedacoesManager from "@/components/admin/RedacoesManager";
import { prisma } from "@/lib/db";

export const metadata = { title: "Redações – Painel LOA" };
export const dynamic = "force-dynamic";

const fmt = new Intl.DateTimeFormat("pt-PT", { dateStyle: "medium", timeStyle: "short", timeZone: "Africa/Maputo" });

export default async function Redacoes() {
  const items = await prisma.inscricao.findMany({ orderBy: { createdAt: "desc" }, take: 1000 });
  const rows = items.map((i) => ({
    id: i.id, encarregado: i.encarregado, aluno: i.aluno, idade: i.idade,
    estado: i.estado === "NOVA" ? "Nova" : "Vista", enviada: fmt.format(i.createdAt), emailEnviado: i.emailEnviado,
  }));
  const novas = rows.filter((r) => r.estado === "Nova").length;
  return (
    <>
      <PageHead title="Redações" desc={`Inscrições recebidas pelo formulário “Envie a redação aqui!”. ${novas ? `${novas} por ver.` : "Tudo visto."}`} />
      <RedacoesManager initial={rows} />
    </>
  );
}
