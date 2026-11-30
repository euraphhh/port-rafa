// Todo o texto do site fica aqui. Para atualizar o conteúdo, edite só este arquivo.

export const perfil = {
  nome: "Rafaela Santana",
  frase: "Antes de qualquer técnica, existe uma pessoa. É com ela que eu quero estar.",
  papel: "Estudante de Psicologia",
  local: "São José dos Campos, SP",
  instagram: { handle: "@rafasantana.psicostudent", url: "https://instagram.com/rafasantana.psicostudent" },
  linkedin: "https://www.linkedin.com/in/rafaela-santana-551888394/",
  email: "rafa200605@yahoo.com",
  curriculo: "/curriculo.pdf",
};

export const sobre = {
  destaque: "Comecei acompanhando o desenvolvimento de crianças. Foi ali que entendi que o que mais transforma um atendimento é a qualidade do encontro.",
  paragrafos: [
    "Sou a Rafa, estudante de Psicologia na Anhanguera. Atualmente atuo como aplicadora terapêutica na São Francisco Vida, em São José dos Campos.",
    "Hoje caminho em direção à abordagem humanista-existencial: uma psicologia que olha para a pessoa inteira, para a história dela e para o sentido que ela dá à própria vida.",
    "Acredito numa relação calorosa e verdadeira, sem distância entre quem cuida e quem é cuidado.",
  ],
};

export const valores = [
  { nome: "Escuta", texto: "Escutar sem pressa e sem julgamento. Cada pessoa é quem mais entende da própria história.", cor: "sage", hex: "#B9CFAE" },
  { nome: "Presença", texto: "Estar inteira no encontro, com a minha personalidade e a minha verdade. Nada de barreira entre nós.", cor: "butter", hex: "#F2DE9B" },
  { nome: "Sentido", texto: "Acompanhar quem busca entender o que faz a própria vida valer a pena.", cor: "rose", hex: "#EDBFB7" },
] as const;

export const trajetoria = [
  {
    periodo: "Fev 2024 – Jan 2025",
    cargo: "Auxiliar do Desenvolvimento Infantil",
    lugar: "Núcleo Educacional Mariana Ribeiro · Jacareí",
    texto: "Acompanhei crianças em atividades educativas e de apoio ao aprendizado. Foi onde descobri o quanto gosto de estar perto das pessoas.",
  },
  {
    periodo: "Abr 2025",
    cargo: "Estagiária",
    lugar: "São Francisco Vida · São José dos Campos",
    texto: "Entrei como estagiária e aprendi na prática a intervenção comportamental, com supervisão e muita troca com a equipe.",
  },
  {
    periodo: "Desde 2025",
    cargo: "Aplicadora Terapêutica",
    lugar: "São Francisco Vida · São José dos Campos",
    texto: "Fui efetivada na mesma clínica. Hoje conduzo atendimentos e sigo aprendendo todos os dias com cada pessoa que acompanho.",
    atual: true,
  },
];

export const formacao = {
  graduacao: {
    curso: "Psicologia",
    instituicao: "Faculdade Anhanguera",
    periodo: "2023 – 2027",
    nota: "Formatura prevista para dezembro de 2027",
  },
  cursos: [
    { titulo: "Gestão Segura de Crises Comportamentais Agressivas", instituicao: "NCEI · 2026", horas: 40 },
    { titulo: "Contenção física no autismo", instituicao: "Adequa Cursos", horas: 120 },
    { titulo: "Formação de Aplicador Terapêutico ABA", instituicao: "Formação Aplicador Terapêutico ABA", horas: 40 },
    { titulo: "Introdução à Análise do Comportamento Aplicada", instituicao: "JM Psicoterapias", horas: 4 },
    { titulo: "Modelo Denver de Intervenção Precoce", instituicao: "JM Psicoterapias", horas: 4 },
    { titulo: "Introdução à Análise Funcional", instituicao: "JM Psicoterapias", horas: 4 },
    { titulo: "Introdução ao Manejo de Comportamento Disruptivo", instituicao: "JM Psicoterapias", horas: 4 },
  ],
};

export const virada = {
  antes: "E agora, o caminho é outro.",
  rotulo: "Psicologia",
  palavra: "humanista",
  texto:
    "Uma abordagem que acolhe a pessoa inteira, com a sua história, e acompanha a busca pelo sentido da própria vida. É para lá que estou caminhando.",
};

export const convite = {
  titulo: "Que bom que você chegou até aqui.",
  texto: "Para conversar sobre oportunidades, trocar ideias ou só dizer oi, me chama por onde for mais confortável.",
};
