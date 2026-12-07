import EntityManager from "@/components/admin/EntityManager";

export const metadata = { title: "Escolas – Painel LOA" };
export default function Escolas() { return <EntityManager kind="escola" />; }
