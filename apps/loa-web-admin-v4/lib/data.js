// Dados de demonstração — serão substituídos pela API.
export const regionShare = [
  { name: "Sul", pct: 60, color: "#0b1f4d" },
  { name: "Centro", pct: 25, color: "#c9a13b" },
  { name: "Norte", pct: 15, color: "#3b78c4" },
];

export const schools = [
  ["Escola Exemplo 1", "Sul", "Maputo", 482, 470], ["Escola Exemplo 2", "Sul", "Matola", 475, 455],
  ["Escola Exemplo 3", "Centro", "Beira", 460, 462], ["Escola Exemplo 4", "Norte", "Nampula", 452, 440],
  ["Escola Exemplo 5", "Sul", "Maputo", 447, 431], ["Escola Exemplo 6", "Centro", "Chimoio", 430, 428],
  ["Escola Exemplo 7", "Sul", "Matola", 421, 415], ["Escola Exemplo 8", "Norte", "Pemba", 410, 402],
].map(([name, region, city, t1, t2]) => ({ name, region, city, t1, t2, total: t1 + t2 }))
  .sort((a, b) => b.total - a.total).map((s, i) => ({ ...s, pos: i + 1 }));

// Parceiros fictícios (dummy). logo e url serão substituídos pelos reais.
export const tiers = [
  { id: "platina", name: "Platina", color: "#aab4c4", slots: 2, desc: "Parceiros principais da Liga, com a máxima visibilidade em todas as fases e na Gala Final.", partners: [{ name: "Horizonte Livros", category: "Livraria", logo: "/partners/horizonte-livros.svg", url: "https://example.com/horizonte-livros" }, { name: "Nova Era Educação", category: "Instituição de ensino", logo: "/partners/nova-era-educacao.svg", url: "https://example.com/nova-era-educacao" }] },
  { id: "gold", name: "Gold", color: "#d4a73c", slots: 3, desc: "Presença de destaque nas fases da competição e nos materiais oficiais.", partners: [{ name: "Papelaria Central", category: "Material escolar", logo: "/partners/papelaria-central.svg", url: "https://example.com/papelaria-central" }, { name: "Saber Mais Editora", category: "Folhas de exercícios", logo: "/partners/saber-mais-editora.svg", url: "https://example.com/saber-mais-editora" }, { name: "Mundo Escolar", category: "Material escolar", logo: "/partners/mundo-escolar.svg", url: "https://example.com/mundo-escolar" }] },
  { id: "silver", name: "Silver", color: "#9aa4b5", slots: 4, desc: "Presença nos materiais da LOA e nas redes sociais.", partners: [{ name: "Folhas Certas", category: "Folhas de exercícios", logo: "/partners/folhas-certas.svg", url: "https://example.com/folhas-certas" }, { name: "Escola Viva", category: "Instituição de ensino", logo: "/partners/escola-viva.svg", url: "https://example.com/escola-viva" }, { name: "Aprender+", category: "Parceiro institucional", logo: "/partners/aprendermais.svg", url: "https://example.com/aprendermais" }] },
  { id: "bronze", name: "Bronze", color: "#b8743a", slots: 6, desc: "Apoio à competição, com presença no site e nos eventos.", partners: [{ name: "Caderno & Cia", category: "Livraria", logo: "/partners/caderno-e-cia.svg", url: "https://example.com/caderno-e-cia" }, { name: "Lápis de Ouro", category: "Material escolar", logo: "/partners/lapis-de-ouro.svg", url: "https://example.com/lapis-de-ouro" }, { name: "Tinta Azul", category: "Papelaria", logo: "/partners/tinta-azul.svg", url: "https://example.com/tinta-azul" }, { name: "Estudo Fácil", category: "Folhas de exercícios", logo: "/partners/estudo-facil.svg", url: "https://example.com/estudo-facil" }] },
  { id: "estrategicos", name: "Estratégicos", color: "#0b1f4d", slotLabels: ["Livrarias parceiras", "Fornecedores de material escolar", "Produtores de folhas de exercícios", "Instituições de ensino", "Parceiros institucionais"], desc: "Organizações que apoiam a LOA com produtos, serviços e conhecimento.", partners: [{ name: "Livraria Saber", category: "Livrarias parceiras", logo: "/partners/livraria-saber.svg", url: "https://example.com/livraria-saber" }, { name: "Casa do Estudante", category: "Material escolar", logo: "/partners/casa-do-estudante.svg", url: "https://example.com/casa-do-estudante" }, { name: "Exercita", category: "Folhas de exercícios", logo: "/partners/exercita.svg", url: "https://example.com/exercita" }, { name: "Colégio Aliança", category: "Instituições de ensino", logo: "/partners/colegio-alianca.svg", url: "https://example.com/colegio-alianca" }, { name: "Fundação Futuro", category: "Parceiros institucionais", logo: "/partners/fundacao-futuro.svg", url: "https://example.com/fundacao-futuro" }] },
];
