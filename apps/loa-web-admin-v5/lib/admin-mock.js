// Dados de demonstração (determinísticos) — serão substituídos pela API.
const ph = (i) =>
  `+258 8${[2, 3, 4, 5, 6, 7][i % 6]} ${100 + ((i * 37) % 900)} ${1000 + ((i * 911) % 9000)}`;
const geo = {
  Sul: [
    ["Maputo", "Maputo Cidade"],
    ["Matola", "Maputo Província"],
    ["Xai-Xai", "Gaza"],
    ["Inhambane", "Inhambane"],
  ],
  Centro: [
    ["Beira", "Sofala"],
    ["Chimoio", "Manica"],
    ["Quelimane", "Zambézia"],
    ["Tete", "Tete"],
  ],
  Norte: [
    ["Nampula", "Nampula"],
    ["Pemba", "Cabo Delgado"],
    ["Lichinga", "Niassa"],
  ],
};
const names = [
  "Escola Primária São João",
  "Colégio Nova Esperança",
  "Escola Sol Nascente",
  "Colégio Horizonte Azul",
  "Escola Estrela do Sul",
  "Colégio Saber e Crescer",
  "Escola Primária Boa Semente",
  "Colégio Luz do Futuro",
  "Escola Os Pequenos Génios",
  "Colégio Aurora",
  "Escola Primária Pérola do Índico",
  "Colégio Monte Sinai",
  "Escola Esperança Viva",
  "Colégio Mar e Sol",
  "Escola Primária Flor de Maio",
  "Colégio Novo Amanhecer",
  "Escola Pequenos Campeões",
  "Colégio Rio Limpopo",
  "Colégio Raízes do Saber",
  "Escola Primária Vale Verde",
  "Colégio Cinco Estrelas",
  "Escola Caminho da Luz",
  "Colégio Pérola Azul",
  "Escola Primária Alvorada",
];
const pattern = [
  "Sul",
  "Sul",
  "Centro",
  "Sul",
  "Norte",
  "Sul",
  "Centro",
  "Sul",
  "Sul",
  "Centro",
  "Norte",
  "Sul",
  "Centro",
  "Sul",
  "Norte",
  "Sul",
  "Sul",
  "Centro",
  "Norte",
  "Sul",
  "Sul",
  "Centro",
  "Sul",
  "Centro",
];
const directors = [
  "Ana Machava",
  "Carlos Mondlane",
  "Rosa Tembe",
  "Jorge Sitoe",
  "Lúcia Cossa",
  "Paulo Chissano",
  "Marta Mabunda",
  "Hélio Nhaca",
];
const first = [
  "Ana",
  "Carlos",
  "Beatriz",
  "Daniel",
  "Elsa",
  "Fábio",
  "Graça",
  "Hugo",
  "Isabel",
  "João",
  "Laura",
  "Miguel",
  "Nádia",
  "Óscar",
  "Patrícia",
  "Rui",
  "Sara",
  "Tiago",
  "Vânia",
  "Zito",
];
const last = [
  "Machava",
  "Cossa",
  "Tembe",
  "Sitoe",
  "Mabunda",
  "Nhaca",
  "Chongo",
  "Bila",
  "Matsinhe",
  "Langa",
];
const skip = ["Escola", "Colégio", "Primária", "Os", "Pequenos"];
const ini = (s) =>
  s
    .split(" ")
    .filter((w) => /^[A-ZÀ-Ý]/.test(w) && !skip.includes(w))
    .slice(0, 2)
    .map((w) => w[0])
    .join("") || s.slice(0, 2).toUpperCase();

export const buildSchool = (v, i = 0) => {
  const photo =
    "photo" in v
      ? v.photo
      : i % 4 < 3
        ? `/avatars/school${(i % 4) + 1}.jpg`
        : null;
  return {
    id: v.id ?? `e${i}`,
    escola: v.name,
    regiao: v.regiao,
    cidade: v.cidade,
    alunos: Number(v.alunos) || 0,
    estado: v.estado || "Pendente",
    photo,
    square: true,
    isNew: !!v.isNew,
    t1: v.t1 || 0,
    t2: v.t2 || 0,
    total: (v.t1 || 0) + (v.t2 || 0),
    pos: v.pos ?? "—",
    detail: {
      kind: "Escola",
      title: v.name,
      subtitle: `${v.cidade}${v.provincia ? `, ${v.provincia}` : ""}`,
      photo,
      initials: ini(v.name),
      square: true,
      badges: [v.estado || "Pendente", v.regiao],
      stats: [
        ["Alunos", Number(v.alunos) || 0],
        ["Posição", v.pos ?? "—"],
        ["Pontos", (v.t1 || 0) + (v.t2 || 0)],
      ],
      sections: [
        {
          title: "Informação",
          rows: [
            ["Tipo", v.tipo || "Particular"],
            ["Região", v.regiao],
            ["Cidade", v.cidade],
            ["Fundada em", v.fundacao || String(2005 + (i % 15))],
          ],
        },
        {
          title: "Contactos",
          rows: [
            ["Director(a)", v.director || directors[i % directors.length]],
            ["Email", v.email || `geral@escola${i + 1}.exemplo.mz`],
            ["Telefone", v.telefone || ph(i)],
          ],
        },
        {
          title: "Participação",
          rows: [
            ["Classes", "1.ª a 6.ª"],
            ["Pontos 1.º trimestre", v.t1 || "—"],
            ["Pontos 2.º trimestre", v.t2 || "—"],
            ["Inscrita desde", "2026"],
          ],
        },
      ],
      links: [
        {
          label: "Ver alunos desta escola",
          href: `/admin/alunos?escola=${v.id ?? `e${i}`}`,
        },
        { label: "Ver no ranking", href: "/admin/ranking", ghost: true },
      ],
    },
  };
};
const base = names.map((name, i) => {
  const regiao = pattern[i],
    g = geo[regiao],
    [cidade, provincia] = g[i % g.length];
  const t1 = 410 + ((i * 53) % 75),
    t2 = 400 + ((i * 37) % 75);
  return {
    name,
    regiao,
    cidade,
    provincia,
    alunos: 380 + ((i * 173) % 900),
    estado: i % 7 === 3 ? "Pendente" : "Activa",
    t1,
    t2,
    total: t1 + t2,
  };
});
[...base]
  .sort((a, b) => b.total - a.total)
  .forEach((s, k) => {
    s.pos = k + 1;
  });
export const schoolRows = base.map((s, i) => buildSchool(s, i));
export const rankedRows = [...schoolRows].sort((a, b) => a.pos - b.pos);

export const buildStudent = (v, i = 0) => {
  const photo =
    "photo" in v
      ? v.photo
      : i % 5 !== 4
        ? `/avatars/s${(i % 10) + 1}.jpg`
        : null;
  const classe = v.classe || `${1 + (i % 6)}.ª`,
    n = parseInt(classe, 10) || 1;
  const pontos = v.pontos ?? 70 + ((i * 37) % 30);
  return {
    id: v.id ?? `a${i}`,
    aluno: v.nome,
    classe,
    escola: v.escola,
    escolaId: v.escolaId,
    regiao: v.regiao,
    pontos,
    photo,
    isNew: !!v.isNew,
    detail: {
      kind: "Aluno",
      title: v.nome,
      subtitle: `${classe} classe · ${v.escola}`,
      photo,
      initials: ini(v.nome),
      badges: [`${classe} classe`, v.regiao],
      stats: [
        ["Pontos", pontos],
        ["Matemática", v.mat ?? 12 + ((i * 3) % 9)],
        ["Português", v.por ?? 12 + ((i * 5) % 9)],
      ],
      sections: [
        {
          title: "Dados do aluno",
          rows: [
            ["Idade", `${v.idade || n + 5} anos`],
            ["Género", v.genero || (i % 2 ? "Masculino" : "Feminino")],
            ["Classe", classe],
          ],
        },
        {
          title: "Encarregado de educação",
          rows: [
            [
              "Nome",
              v.encarregado || `${first[(i + 7) % 20]} ${last[(i + 3) % 10]}`,
            ],
            ["Telefone", v.telefone || ph(i + 11)],
          ],
        },
        {
          title: "Escola",
          rows: [
            ["Nome", v.escola],
            ["Região", v.regiao],
          ],
        },
      ],
      link: { label: "Ver resultados", href: "/admin/resultados" },
    },
  };
};
const schoolByName = Object.fromEntries(base.map((s) => [s.name, s]));
export const studentRows = Array.from({ length: 40 }, (_, i) => {
  const s = base[(i * 5) % 24];
  return buildStudent(
    {
      nome: `${first[i % 20]} ${last[(i * 3) % 10]}`,
      escola: s.name,
      escolaId: `e${(i * 5) % 24}`,
      regiao: s.regiao,
    },
    i,
  );
});
export const studentSchoolOptions = names;
export const schoolIdOf = (n) => { const i = names.indexOf(n); return i < 0 ? undefined : `e${i}`; };
export const regionOfSchool = (n) => schoolByName[n]?.regiao || "Sul";

const examsRaw = [];
[
  [
    "1.º Trimestre",
    ["25 Nov 2026", "27 Nov 2026", "02 Dez 2026", "04 Dez 2026"],
    "Agendado",
  ],
  [
    "2.º Trimestre",
    ["10 Mar 2027", "12 Mar 2027", "17 Mar 2027", "19 Mar 2027"],
    "Agendado",
  ],
  [
    "3.º Trimestre",
    ["A definir", "A definir", "A definir", "A definir"],
    "A definir",
  ],
].forEach(([t, dates, estado], ti) =>
  ["Matemática", "Português"].forEach((d, di) =>
    ["1.ª a 3.ª", "4.ª a 6.ª"].forEach((g, gi) => {
      const k = di * 2 + gi,
        i = examsRaw.length;
      examsRaw.push({
        id: `p${i}`,
        prova: `Prova de ${d} · ${g} classe`,
        trimestre: t,
        data: dates[k],
        local:
          ti === 0
            ? k % 2
              ? "Matola, Escola Sede"
              : "Maputo, Centro de Convenções"
            : "A definir",
        estado,
        detail: {
          kind: "Prova",
          title: `Prova de ${d}`,
          subtitle: `${t} · ${g} classe`,
          initials: d.slice(0, 3).toUpperCase(),
          badges: [estado, t],
          stats: [
            ["Escolas", 48],
            ["Alunos", 12450 - k * 1200],
            ["Duração", "2 h"],
          ],
          sections: [
            {
              title: "Informação",
              rows: [
                ["Data", dates[k]],
                ["Horário", "08:00 – 12:00"],
                [
                  "Local",
                  ti === 0
                    ? k % 2
                      ? "Matola, Escola Sede"
                      : "Maputo, Centro de Convenções"
                    : "A definir",
                ],
                ["Classes", `${g} classe`],
              ],
            },
            {
              title: "Regras",
              rows: [
                ["Disciplina", d],
                ["Transitam", ["25 alunos", "15 alunos", "5 alunos"][ti]],
                ["Pontuação", "Acumula (1.º e 2.º trimestres)"],
              ],
            },
            {
              title: "Organização",
              rows: [
                ["Responsável", directors[k % 8]],
                ["Contacto", ph(k + 3)],
              ],
            },
          ],
          link: { label: "Ver resultados", href: "/admin/resultados" },
        },
      });
    }),
  ),
);
export const examRows = examsRaw;

export const resultRows = Array.from({ length: 30 }, (_, i) => {
  const st = studentRows[i],
    t = i < 20 ? "1.º Trimestre" : "2.º Trimestre",
    prova = i % 2 ? "Português" : "Matemática",
    nota = 10 + ((i * 7) % 11);
  return {
    id: `r${i}`,
    aluno: st.aluno,
    classe: st.classe,
    escola: st.escola,
    prova,
    trimestre: t,
    nota,
    photo: st.photo,
    detail: {
      kind: "Resultado",
      title: st.aluno,
      subtitle: `${prova} · ${t}`,
      photo: st.photo,
      initials: ini(st.aluno),
      badges: [`Nota ${nota}/20`, t],
      stats: [
        ["Nota", `${nota}/20`],
        ["Classe", st.classe],
        ["Posição", `${(i % 12) + 1}.º`],
      ],
      sections: [
        {
          title: "Resultado",
          rows: [
            ["Prova", prova],
            ["Trimestre", t],
            ["Nota", `${nota} / 20`],
            ["Estado", nota >= 14 ? "Transita" : "Não transita"],
          ],
        },
        {
          title: "Aluno",
          rows: [
            ["Classe", st.classe],
            ["Escola", st.escola],
            ["Região", st.regiao],
          ],
        },
      ],
      link: { label: "Ver aluno", href: "/admin/alunos" },
    },
  };
});

const provRaw = [
  ["Cabo Delgado", "Norte", 2, "Pemba"],
  ["Niassa", "Norte", 2, "Lichinga"],
  ["Nampula", "Norte", 3, "Nampula"],
  ["Zambézia", "Centro", 3, "Quelimane"],
  ["Tete", "Centro", 2, "Tete"],
  ["Manica", "Centro", 3, "Chimoio"],
  ["Sofala", "Centro", 4, "Beira"],
  ["Inhambane", "Sul", 2, "Inhambane"],
  ["Gaza", "Sul", 3, "Xai-Xai"],
  ["Maputo Província", "Sul", 8, "Matola"],
  ["Maputo Cidade", "Sul", 16, "Maputo"],
];
export const provinceRows = provRaw.map(
  ([provincia, regiao, escolas, capital], i) => ({
    id: `pv${i}`,
    provincia,
    regiao,
    escolas,
    detail: {
      kind: "Província",
      title: provincia,
      subtitle: `Região ${regiao}`,
      initials: ini(provincia),
      badges: [regiao],
      stats: [
        ["Escolas", escolas],
        ["Alunos", escolas * 260],
        ["Capital", capital],
      ],
      sections: [
        {
          title: "Informação",
          rows: [
            ["Região", regiao],
            ["Capital provincial", capital],
            ["Escolas inscritas", escolas],
            ["Alunos inscritos", (escolas * 260).toLocaleString("pt-PT")],
          ],
        },
      ],
      link: { label: "Ver escolas", href: "/admin/escolas" },
    },
  }),
);

export const phaseDetails = {
  "1.º Trimestre": { dates: "Nov – Dez 2026", escolas: 48, alunos: 12450 },
  "2.º Trimestre": { dates: "Mar 2027", escolas: "—", alunos: 25 * 48 },
  "3.º Trimestre": {
    dates: "A definir",
    escolas: "—",
    alunos: "15 finalistas",
  },
};
export const phaseDetail = (p) => ({
  kind: "Fase",
  title: p.name,
  subtitle: p.title,
  initials: p.name.slice(0, 3),
  badges: [p.status],
  stats: [
    ["Transitam", p.advance],
    ["Escolas", phaseDetails[p.name].escolas],
    ["Provas", 4],
  ],
  sections: [
    {
      title: "Calendário",
      rows: [
        ["Período", phaseDetails[p.name].dates],
        ["Provas", "Matemática e Português"],
        ["Estado", p.status],
      ],
    },
    {
      title: "Regras",
      rows: [
        ["Alunos que transitam", p.advance],
        [
          "Pontuação",
          p.name === "3.º Trimestre" ? "Gala final" : "Acumula pontos",
        ],
        ["Nota", p.note],
      ],
    },
  ],
  link: { label: "Ver calendário de provas", href: "/admin/competicoes" },
});
export const regionDetail = (r) => ({
  kind: "Região",
  title: `Região ${r.name}`,
  subtitle: `${r.count} escolas inscritas`,
  initials: r.name.slice(0, 2).toUpperCase(),
  badges: [r.name],
  stats: [
    ["Escolas", r.count],
    ["Alunos", r.students.toLocaleString("pt-PT")],
    ["Províncias", provRaw.filter((p) => p[1] === r.name).length],
  ],
  sections: [
    {
      title: "Províncias",
      rows: provRaw
        .filter((p) => p[1] === r.name)
        .map((p) => [p[0], `${p[2]} escolas`]),
    },
  ],
  link: { label: "Ver escolas", href: "/admin/escolas" },
});
const phasesRaw = [
  {
    name: "1.º Trimestre",
    title: "Participação e Classificação",
    status: "A decorrer",
    advance: 25,
    note: "Participam tantas escolas quantas quiserem.",
  },
  {
    name: "2.º Trimestre",
    title: "Aprimoramento dos Finalistas",
    status: "Agendado",
    advance: 15,
    note: "Acumula pontos com o 1.º trimestre.",
  },
  {
    name: "3.º Trimestre",
    title: "Grande Gala Final",
    status: "Agendado",
    advance: 5,
    note: "Celebração dos campeões.",
  },
];
export const phases = phasesRaw.map((p) => ({ ...p, detail: phaseDetail(p) }));
export const nextEventDetail = examRows[0].detail;
