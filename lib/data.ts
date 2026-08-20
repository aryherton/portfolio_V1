export const personal = {
  name: "Ary Barbosa",
  firstName: "Ary",
  role: "Desenvolvedor Full Stack",
  roleTags: ["Node.js", "React", "Microserviços"],
  location: "Teresina - PI",
  phone: "(86) 99855-8957",
  phoneHref: "+5586998558957",
  email: "aryhertonbarbosa@gmail.com",
  summary:
    "Desenvolvedor Full Stack com experiência em Node.js, TypeScript e React, atuando no desenvolvimento de APIs, microserviços, integrações corporativas e sustentação de sistemas críticos. Experiência com RabbitMQ, Redis, SQL Server, MongoDB e arquiteturas escaláveis. Foco em automação, performance e geração de valor para o negócio.",
  photo: "/images/ary-barbosa.jpeg",
  resumeUrl: "/documents/Ary_Barbosa_Curriculo_Profissional.pdf",
  resumeFileName: "Ary_Barbosa_Curriculo_Profissional.pdf",
} as const;

export const socials = [
  { name: "GitHub", url: "https://github.com/aryherton", icon: "github" },
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/aryherton/",
    icon: "linkedin",
  },
  {
    name: "YouTube",
    url: "https://www.youtube.com/@Dev40Graus",
    icon: "youtube",
  },
] as const;

export const stats = [
  { label: "Anos como Full Stack Dev", value: "4+" },
  { label: "Anos em Tecnologia", value: "17+" },
  { label: "Grandes clientes atendidos", value: "4" },
  { label: "Tecnologias no stack", value: "20+" },
] as const;

export const stackPrincipal = [
  "Node.js",
  "TypeScript",
  "React",
  "Express",
  "SQL Server",
  "MongoDB",
  "RabbitMQ",
  "Redis",
  "Docker",
  "Git",
] as const;

export const skills = [
  { name: "Node.js", level: 90 },
  { name: "TypeScript", level: 90 },
  { name: "JavaScript", level: 90 },
  { name: "React", level: 80 },
  { name: "SQL Server", level: 80 },
  { name: "MongoDB", level: 80 },
  { name: "RabbitMQ", level: 80 },
  { name: "Redis", level: 80 },
  { name: "Docker", level: 70 },
] as const;

export const experience = [
  {
    company: "AtlasGR",
    role: "Desenvolvedor Full Stack",
    period: "2022 – Atual",
    bullets: [
      "Desenvolvimento e manutenção de APIs e microserviços em Node.js e TypeScript.",
      "Implementação de integrações entre sistemas internos e plataformas externas.",
      "Utilização de RabbitMQ e Redis para processamento assíncrono e cache.",
      "Modelagem e manutenção de bancos SQL Server e MongoDB.",
      "Sustentação e evolução de sistema legado PHP, garantindo estabilidade operacional.",
    ],
  },
  {
    company: "Teledata",
    role: "Técnico de Informática",
    period: "2009 – 2015",
    bullets: [
      "Atuação em infraestrutura, redes, servidores e suporte técnico para clientes de grande porte, incluindo Banco do Brasil, Caixa Econômica Federal, Receita Federal e Petrobras.",
    ],
  },
  {
    company: "Instituto Santo Agostinho",
    role: "Instrutor",
    period: "2008 – 2009",
    bullets: [
      "Treinamento, suporte técnico e análise de dados aplicada a processos educacionais e administrativos.",
    ],
  },
] as const;

export const education = [
  {
    school: "Faculdade CET",
    course: "Tecnólogo em Sistemas para Internet",
    period: "2005 – 2008",
  },
  {
    school: "Trybe",
    course: "Desenvolvimento Web (Front-end e React)",
    period: "2021 – 2022",
  },
] as const;

export const languages = [
  { name: "Português", level: "Nativo" },
  { name: "Inglês", level: "Leitura técnica" },
] as const;

export type Project = {
  title: string;
  description: string;
  tags: string[];
  link: string | null;
  placeholder: boolean;
};

export const projects: Project[] = [
  {
    title: "Projeto em breve",
    description:
      "Espaço reservado para um projeto real. Substitua por título, descrição, tecnologias e link do repositório ou deploy.",
    tags: ["Node.js", "TypeScript"],
    link: null,
    placeholder: true,
  },
  {
    title: "Projeto em breve",
    description:
      "Espaço reservado para um projeto real. Substitua por título, descrição, tecnologias e link do repositório ou deploy.",
    tags: ["React", "API REST"],
    link: null,
    placeholder: true,
  },
  {
    title: "Projeto em breve",
    description:
      "Espaço reservado para um projeto real. Substitua por título, descrição, tecnologias e link do repositório ou deploy.",
    tags: ["Microserviços", "RabbitMQ"],
    link: null,
    placeholder: true,
  },
];
