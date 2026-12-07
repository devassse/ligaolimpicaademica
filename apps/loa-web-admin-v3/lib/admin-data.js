// Dados de demonstração do painel — serão substituídos pela API.
export const kpis = [
  { href: "/admin/escolas", icon: "school", value: "48", label: "Escolas Participantes", trend: "+12%", color: "#2b6fd6", fill: 70 },
  { href: "/admin/alunos", icon: "users", value: "12.450", label: "Alunos Inscritos", trend: "+8%", color: "#0b1f4d", fill: 62 },
  { href: "/admin/competicoes", icon: "trophy", value: "3", label: "Trimestres", trend: "Atual: 1.º Trimestre", color: "#d4a73c", fill: 34 },
  { href: "/admin/ranking", icon: "star", value: "320", label: "Favoritos", trend: "+15%", color: "#7c3aed", fill: 28 },
];
export const months = ["Jan", "Fev", "Mar", "Abr", "Mai", "Jun", "Jul"];
export const performance = {
  "Este Ano": { Escolas: [48, 60, 64, 68, 72, 80, 88], Alunos: [33, 36, 44, 54, 64, 70, 75], Resultados: [10, 16, 29, 40, 47, 50, 52] },
  "Ano Passado": { Escolas: [30, 38, 44, 50, 55, 60, 66], Alunos: [20, 26, 30, 38, 44, 50, 55], Resultados: [6, 10, 18, 26, 32, 38, 42] },
};
export const seriesColors = { Escolas: "#2b6fd6", Alunos: "#f59e0b", Resultados: "#7c3aed" };
export const regionCounts = [
  { name: "Sul", count: 29, color: "#0b1f4d", students: 7450 },
  { name: "Centro", count: 12, color: "#d4a73c", students: 3100 },
  { name: "Norte", count: 7, color: "#3b78c4", students: 1900 },
];
const act = (kind, title, time, who, desc, href, label) => ({ kind, title, subtitle: time, initials: kind.slice(0, 2).toUpperCase(), badges: [kind],
  sections: [{ title: "Detalhes", rows: [["Tipo", kind], ["Quando", time], ["Registado por", who], ["Descrição", desc]] }], link: { label, href } });
export const activities = [
  { icon: "school", text: "Nova escola inscrita: Escola Primária São João", time: "Há 2 horas", detail: act("Inscrição", "Nova escola inscrita", "Há 2 horas", "Sistema", "A Escola Primária São João concluiu a inscrição e aguarda validação.", "/admin/escolas", "Ver escolas") },
  { icon: "check", text: "Resultados do 1.º Trimestre publicados", time: "Há 4 horas", detail: act("Resultados", "Resultados do 1.º Trimestre publicados", "Há 4 horas", "Administrador LAO", "Foram publicadas as notas de Matemática e Português do 1.º trimestre.", "/admin/resultados", "Ver resultados") },
  { icon: "medal", text: "Medalhas atribuídas na Categoria 1.ª Classe", time: "Há 1 dia", detail: act("Prémios", "Medalhas atribuídas", "Há 1 dia", "Administrador LAO", "Medalhas atribuídas aos melhores alunos da 1.ª classe.", "/admin/ranking", "Ver ranking") },
];
export const nextEvent = { day: "25", month: "NOV", title: "Prova de Matemática – 1.º Trimestre", place: "Maputo, Centro de Convenções", time: "08:00 – 12:00" };
export const notifications = ["Nova escola inscrita: Escola Primária São João", "Resultados do 1.º Trimestre publicados", "3 pedidos de demo por responder"];

export const reports = [
  ["Relatório por trimestre", "Participação, pontuação e transições de cada fase."],
  ["Relatório por região", "Escolas e alunos por Sul, Centro e Norte."],
  ["Lista de escolas", "Todas as escolas inscritas e o seu estado."],
  ["Resultados por classe", "Notas de Matemática e Português da 1.ª à 6.ª classe."],
];
