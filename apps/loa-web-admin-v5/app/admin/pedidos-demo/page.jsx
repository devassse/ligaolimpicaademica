import PageHead from "@/components/admin/PageHead";
import DemosManager from "@/components/admin/DemosManager";
import { prisma } from "@/lib/db";

export const metadata = { title: "Pedidos de demo – Painel LOA" };
export const dynamic = "force-dynamic";

const fmt = new Intl.DateTimeFormat("pt-PT", { dateStyle: "medium", timeStyle: "short", timeZone: "Africa/Maputo" });

export default async function PedidosDemo() {
  const items = await prisma.pedidoDemo.findMany({ orderBy: { createdAt: "desc" }, take: 1000 });
  const rows = items.map((i) => ({
    id: i.id, nome: i.nome, escola: i.escola, email: i.email, telefone: i.telefone || "—", cargo: i.cargo, mensagem: i.mensagem || "—",
    estado: i.estado === "RESPONDIDO" ? "Respondido" : "Por responder", recebido: fmt.format(i.createdAt), emailEnviado: i.emailEnviado,
  }));
  const por = rows.filter((r) => r.estado === "Por responder").length;
  return (
    <>
      <PageHead title="Pedidos de demo" desc={`Pedidos do formulário “Requisitar Demo”. ${por ? `${por} por responder.` : "Tudo respondido."}`} />
      <DemosManager initial={rows} />
    </>
  );
}
