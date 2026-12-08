"use client";
import { useCallback, useMemo, useState } from "react";
import AdminTable from "./AdminTable";

const foto = (id, qs = "") => `/api/admin/inscricoes/${id}/foto${qs}`;

export default function RedacoesManager({ initial }) {
  const [rows, setRows] = useState(initial);

  const markSeen = useCallback(async (row) => {
    if (row.estado !== "Nova") return;
    setRows((rs) => rs.map((r) => (r.id === row.id ? { ...r, estado: "Vista" } : r)));
    fetch(`/api/admin/inscricoes/${row.id}`, { method: "PATCH" }).catch(() => {});
  }, []);

  const remove = useCallback(async (row, close) => {
    if (!window.confirm(`Apagar a redação de ${row.aluno}? Esta ação não pode ser desfeita.`)) return;
    const res = await fetch(`/api/admin/inscricoes/${row.id}`, { method: "DELETE" });
    if (!res.ok) return window.alert("Não foi possível apagar. Tente novamente.");
    close();
    setRows((rs) => rs.filter((r) => r.id !== row.id));
  }, []);

  const tableRows = useMemo(() => rows.map((r) => ({
    ...r,
    photo: foto(r.id, "?thumb=1"),
    square: true,
    detail: {
      kind: "Redação", title: r.aluno, subtitle: `${r.idade} anos`, initials: r.aluno.slice(0, 2).toUpperCase(),
      image: foto(r.id), imageDownload: foto(r.id, "?download=1"),
      sections: [{ title: "Inscrição", rows: [["Aluno", r.aluno], ["Idade", `${r.idade} anos`], ["Encarregado", r.encarregado], ["Recebida em", r.enviada], ["Email enviado", r.emailEnviado ? "Sim" : "Não"]] }],
      actions: [{ label: "Apagar redação", danger: true, onClick: (close) => remove(r, close) }],
    },
  })), [rows, remove]);

  return (
    <AdminTable
      rows={tableRows} onOpen={markSeen} defaultSize={10}
      searchKeys={["aluno", "encarregado"]}
      filters={[{ key: "estado", options: ["Nova", "Vista"], label: "Estado" }]}
      empty="Ainda não há redações recebidas."
      columns={[
        { key: "foto", label: "Foto", type: "photo" },
        { key: "encarregado", label: "Encarregado" },
        { key: "aluno", label: "Aluno" },
        { key: "idade", label: "Idade", type: "num" },
        { key: "enviada", label: "Recebida" },
        { key: "estado", label: "Estado", type: "badge" },
      ]}
    />
  );
}
