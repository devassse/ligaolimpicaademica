import PageHead from "@/components/admin/PageHead";

export const metadata = { title: "Configurações – Painel LOA" };
export default function Configuracoes() {
  return (
    <>
      <PageHead title="Configurações" desc="Dados da plataforma e notificações." />
      <form className="ad-card ad-pad ad-form">
        <h2>Plataforma</h2>
        <div className="two">
          <label className="fld"><span>Nome</span><input defaultValue="Liga Olímpica Académica" /></label>
          <label className="fld"><span>Email de contacto</span><input type="email" defaultValue="info@lao.mz" /></label>
        </div>
        <h2>Notificações</h2>
        <label className="ad-check"><input type="checkbox" defaultChecked /> Novos pedidos de demo</label>
        <label className="ad-check"><input type="checkbox" defaultChecked /> Novas escolas inscritas</label>
        <label className="ad-check"><input type="checkbox" /> Resumo semanal por email</label>
        <button type="button" className="btn gold" disabled title="Disponível quando a API estiver ligada">Guardar (em breve)</button>
      </form>
    </>
  );
}
