"use client";
import { useCallback, useMemo, useState } from "react";
import AdminTable from "./AdminTable";

export default function DemosManager({ initial }) {
  const [rows, setRows] = useState(initial);

  const toggle = useCallback(async (row, close) => {
    const done = row.estado !== "Respondido";
    const res = await fetch(`/api/admin/demos/${row.id}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ respondido: done }) });
    if (!res.ok) return window.alert("Não foi possível actualizar. Tente novamente.");
    setRows((rs) => rs.map((r) => (r.id === row.id ? { ...r, estado: done ? "Respondido" : "Por responder" } : r)));
    close();
  }, []);

  const remove = useCallback(async (row, close) => {
    if (!window.confirm(`Apagar o pedido de ${row.nome}? Esta ação não pode ser desfeita.`)) return;
    const res = await fetch(`/api/admin/demos/${row.id}`, { method: "DELETE" });
    if (!res.ok) return window.alert("Não foi possível apagar. Tente novamente.");
    close();
    setRows((rs) => rs.filter((r) => r.id !== row.id));
  }, []);

  const tableRows = useMemo(() => rows.map((r) => ({
    ...r,
    detail: {
      kind: "Pedido de demo", title: r.nome, subtitle: r.escola, initials: r.nome.slice(0, 2).toUpperCase(), badges: [r.estado],
      sections: [
        { title: "Contacto", rows: [["Email", r.email], ["Telefone", r.telefone], ["Qualidade", r.cargo]] },
        { title: "Pedido", rows: [["Recebido em", r.recebido], ["Mensagem", r.mensagem], ["Email de aviso enviado", r.emailEnviado ? "Sim" : "Não"]] },
      ],
      actions: [
        { label: r.estado === "Respondido" ? "Marcar como por responder" : "Marcar como respondido", onClick: (close) => toggle(r, close) },
        { label: "Apagar pedido", danger: true, onClick: (close) => remove(r, close) },
      ],
    },
  })), [rows, toggle, remove]);

  return (
    <AdminTable
      rows={tableRows} defaultSize={10} searchKeys={["nome", "escola", "email"]}
      filters={[{ key: "estado", options: ["Por responder", "Respondido"], label: "Estado" }]}
      empty="Ainda não há pedidos de demo."
      columns={[
        { key: "nome", label: "Nome", type: "person", sub: "email" },
        { key: "escola", label: "Escola" },
        { key: "cargo", label: "Qualidade" },
        { key: "recebido", label: "Recebido" },
        { key: "estado", label: "Estado", type: "badge" },
      ]}
    />
  );
}
