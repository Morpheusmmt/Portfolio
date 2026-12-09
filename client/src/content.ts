export type Lang = "pt" | "en";

type Project = {
  name: string;
  status: "live" | "building";
  summary: string;
  detail: string;
  stack: string[];
  repo?: string;
  image?: string;
  imageAlt?: string;
};

type Step = { when: string; title: string; place: string };

type Content = {
  nav: { about: string; work: string; projects: string; path: string; contact: string; switchTo: string };
  hero: {
    title: string;
    lead: string;
    cta: string;
    chartTitle: string;
    stock: string;
    safety: string;
    rupture: string;
    restock: string;
    days: string;
  };
  about: { title: string; paragraphs: string[]; offTitle: string; off: string[] };
  work: { title: string; items: { title: string; text: string }[] };
  sql: { caption: string };
  projects: { title: string; intro: string; code: string; building: string; list: Project[] };
  stack: { title: string; groups: { name: string; items: string }[] };
  path: { title: string; steps: Step[] };
  contact: { title: string; text: string; email: string; linkedin: string; github: string };
  footer: string;
};

const repo = (name: string) => `https://github.com/Morpheusmmt/${name}`;
const raw = (name: string, file: string) =>
  `https://raw.githubusercontent.com/Morpheusmmt/${name}/main/${file}`;

export const content: Record<Lang, Content> = {
  pt: {
    nav: { about: "Sobre mim", work: "O que eu faço", projects: "Projetos", path: "Trajetória", contact: "Contato", switchTo: "English" },
    hero: {
      title: "Dados que mantêm a prateleira cheia.",
      lead:
        "Sou Maida Martins, analista de dados numa rede de supermercados em Fortaleza. Crio e otimizo views no Oracle, monto painéis no Power BI e estou me tornando engenheira de dados.",
      cta: "Ver projetos",
      chartTitle: "Exemplo ilustrativo: estoque de um item ao longo de 30 dias",
      stock: "Estoque",
      safety: "Estoque de segurança",
      rupture: "Ruptura",
      restock: "Reposição",
      days: "dias",
    },
    about: {
      title: "Sobre mim",
      paragraphs: [
        "Comecei pela infraestrutura: fiz o técnico em Redes e meu primeiro estágio foi em administração de sistemas. Foi ali, mexendo no banco de dados do ERP, que eu descobri do que mais gosto: entender como os dados estão organizados e fazer eles responderem perguntas.",
        "Hoje sou analista de dados e quero seguir para engenharia de dados ou banco de dados. Aprendo melhor fazendo, então cada dúvida do trabalho vira estudo, e cada estudo vira um projeto aberto aqui.",
      ],
      offTitle: "Fora do trabalho",
      off: [
        "Leio história e filosofia; a meta para 2027 é um livro por mês",
        "Tenho um clube de cinema com amigas, com notas e ranking",
        "Estou estudando inglês",
        "Moro em Fortaleza",
      ],
    },
    work: {
      title: "O que eu faço",
      items: [
        {
          title: "Crio views no Oracle",
          text: "Escrevo as views sobre o ERP TOTVS RMS que alimentam relatórios e painéis de estoque, compras, vendas e reposição.",
        },
        {
          title: "Corrijo e acelero views",
          text: "Encontro o erro de views que trazem dados errados e reescrevo as lentas para rodarem em menos tempo.",
        },
        {
          title: "Monto painéis no Power BI",
          text: "Modelo os dados, escrevo as medidas em DAX e entrego painéis que as lojas e o time de compras usam no dia a dia.",
        },
        {
          title: "Analiso estoque, compras e vendas",
          text: "Acompanho ruptura e excesso de estoque e faço estudos para ajustar o estoque de cada loja.",
        },
      ],
    },
    sql: { caption: "Um padrão que uso muito: a última alteração de cada item." },
    projects: {
      title: "Projetos",
      intro: "Projetos com dados públicos ou sintéticos. Nenhum usa dados da empresa.",
      code: "Ver código",
      building: "Em construção",
      list: [
        {
          name: "Nexus Retail Analytics",
          status: "live",
          summary: "Pipeline de ponta a ponta para um varejo fictício.",
          detail:
            "Gera clientes, produtos e pedidos com Python, carrega num PostgreSQL em Docker, organiza em star schema e mostra faturamento por categoria e por mês no Power BI.",
          stack: ["Python", "PostgreSQL", "Docker", "Power BI"],
          repo: repo("nexus-retail-analytics"),
          image: raw("nexus-retail-analytics", "dashboard.png"),
          imageAlt: "Painel do Nexus Retail Analytics no Power BI",
        },
        {
          name: "Análise de sentimentos no X",
          status: "live",
          summary: "Coleta e mineração de comentários de um portal de notícias.",
          detail:
            "Coleta as últimas postagens e seus comentários com Selenium, limpa o texto, classifica o sentimento em português com LeIA e grava tudo em CSV.",
          stack: ["Python", "Selenium", "Pandas", "Matplotlib"],
          repo: repo("analise-sentimentos"),
        },
        {
          name: "API de dados climáticos",
          status: "live",
          summary: "Integra clima e geografia de cidades brasileiras.",
          detail:
            "API REST que junta duas APIs públicas e devolve clima por cidade e cidades por estado, com testes automatizados.",
          stack: ["Node.js", "REST", "Jest"],
          repo: repo("api-clima-integracao"),
        },
        {
          name: "Pipeline de dados públicos",
          status: "building",
          summary: "Ingestão orquestrada de dados abertos do governo.",
          detail: "Carga incremental, testes de qualidade e modelagem em camadas.",
          stack: ["Airflow", "dbt", "PostgreSQL"],
        },
        {
          name: "Previsão de ruptura",
          status: "building",
          summary: "Risco de faltar produto, a partir de vendas e estoque sintéticos.",
          detail: "Leva para um projeto aberto o problema que resolvo no trabalho.",
          stack: ["Python", "SQL", "Power BI"],
        },
      ],
    },
    stack: {
      title: "Ferramentas",
      groups: [
        { name: "Bancos de dados", items: "Oracle (SQL, PL/SQL, views, tuning), PostgreSQL, MySQL" },
        { name: "Engenharia de dados", items: "Python (Pandas, Psycopg2), ETL/ELT, modelagem dimensional, Docker" },
        { name: "BI", items: "Power BI (DAX, Power Query), Excel, Metabase" },
        { name: "Nuvem e infra", items: "AWS (EC2, S3, RDS), Linux, redes" },
        { name: "ERP", items: "TOTVS RMS e TOTVS RM" },
        { name: "Estudando agora", items: "Airflow, dbt, Spark e inglês" },
      ],
    },
    path: {
      title: "Trajetória",
      steps: [
        { when: "2023", title: "Técnica em Redes de Computadores", place: "EEEP Prof. Francisco Aristóteles de Souza" },
        { when: "abr 2024", title: "Estágio em Administração de Sistemas", place: "Rede de supermercados, Fortaleza" },
        { when: "abr 2025", title: "Estágio em Inteligência de Dados", place: "Rede de supermercados, Fortaleza" },
        { when: "fev 2026", title: "Analista de Dados", place: "Rede de supermercados, Fortaleza" },
        { when: "jun 2026", title: "Tecnóloga em Análise e Desenvolvimento de Sistemas", place: "Unifor" },
        { when: "2027", title: "Especialização em Engenharia de Dados", place: "Unifor (próximo passo)" },
      ],
    },
    contact: {
      title: "Vamos conversar",
      text: "Estou aberta a vagas de analista de dados, engenharia de dados e banco de dados, presenciais em Fortaleza, híbridas ou remotas.",
      email: "Enviar e-mail",
      linkedin: "LinkedIn",
      github: "GitHub",
    },
    footer: "Maida Martins, Fortaleza",
  },
  en: {
    nav: { about: "About me", work: "What I do", projects: "Projects", path: "Path", contact: "Contact", switchTo: "Português" },
    hero: {
      title: "Data that keeps the shelves stocked.",
      lead:
        "I'm Maida Martins, a data analyst at a supermarket chain in Fortaleza, Brazil. I build and tune Oracle views, create Power BI dashboards and I'm growing into data engineering.",
      cta: "See projects",
      chartTitle: "Illustrative example: stock of one item over 30 days",
      stock: "Stock",
      safety: "Safety stock",
      rupture: "Stock-out",
      restock: "Restock",
      days: "days",
    },
    about: {
      title: "About me",
      paragraphs: [
        "I started on the infrastructure side: a technical degree in computer networks and a first internship in systems administration. That's where, working with the ERP's database, I found what I enjoy most: understanding how data is organized and making it answer questions.",
        "Today I'm a data analyst heading toward data engineering or database work. I learn best by doing, so every question at work becomes study, and every study becomes an open project here.",
      ],
      offTitle: "Outside work",
      off: [
        "I read history and philosophy; my goal for 2027 is one book a month",
        "I run a film club with friends, with scores and rankings",
        "I'm studying English",
        "I live in Fortaleza, Brazil",
      ],
    },
    work: {
      title: "What I do",
      items: [
        {
          title: "Build Oracle views",
          text: "I write the views on top of the TOTVS RMS ERP that feed inventory, purchasing, sales and replenishment reports and dashboards.",
        },
        {
          title: "Fix and speed up views",
          text: "I track down views that return wrong data and rewrite slow ones so they run faster.",
        },
        {
          title: "Create Power BI dashboards",
          text: "I model the data, write the DAX measures and ship dashboards that stores and buyers use every day.",
        },
        {
          title: "Analyze inventory, purchasing and sales",
          text: "I monitor stock-outs and overstock and run studies to adjust stock levels for each store.",
        },
      ],
    },
    sql: { caption: "A pattern I use a lot: the latest change for each item." },
    projects: {
      title: "Projects",
      intro: "Built with public or synthetic data. None of them uses company data.",
      code: "View code",
      building: "In progress",
      list: [
        {
          name: "Nexus Retail Analytics",
          status: "live",
          summary: "End-to-end pipeline for a fictional retailer.",
          detail:
            "Generates customers, products and orders in Python, loads them into PostgreSQL on Docker, models a star schema and shows revenue by category and month in Power BI.",
          stack: ["Python", "PostgreSQL", "Docker", "Power BI"],
          repo: repo("nexus-retail-analytics"),
          image: raw("nexus-retail-analytics", "dashboard.png"),
          imageAlt: "Nexus Retail Analytics dashboard in Power BI",
        },
        {
          name: "Sentiment analysis on X",
          status: "live",
          summary: "Collects and mines comments from a news outlet.",
          detail:
            "Scrapes recent posts and their comments with Selenium, cleans the text, scores sentiment in Portuguese with LeIA and stores everything as CSV.",
          stack: ["Python", "Selenium", "Pandas", "Matplotlib"],
          repo: repo("analise-sentimentos"),
        },
        {
          name: "Climate data API",
          status: "live",
          summary: "Combines weather and geography for Brazilian cities.",
          detail:
            "A REST API that joins two public APIs and returns weather by city and cities by state, with automated tests.",
          stack: ["Node.js", "REST", "Jest"],
          repo: repo("api-clima-integracao"),
        },
        {
          name: "Public data pipeline",
          status: "building",
          summary: "Orchestrated ingestion of open government data.",
          detail: "Incremental loads, data quality tests and layered modeling.",
          stack: ["Airflow", "dbt", "PostgreSQL"],
        },
        {
          name: "Stock-out forecasting",
          status: "building",
          summary: "Risk of running out, from synthetic sales and inventory.",
          detail: "Turns the problem I solve at work into an open project.",
          stack: ["Python", "SQL", "Power BI"],
        },
      ],
    },
    stack: {
      title: "Tools",
      groups: [
        { name: "Databases", items: "Oracle (SQL, PL/SQL, views, tuning), PostgreSQL, MySQL" },
        { name: "Data engineering", items: "Python (Pandas, Psycopg2), ETL/ELT, dimensional modeling, Docker" },
        { name: "BI", items: "Power BI (DAX, Power Query), Excel, Metabase" },
        { name: "Cloud and infra", items: "AWS (EC2, S3, RDS), Linux, networking" },
        { name: "ERP", items: "TOTVS RMS and TOTVS RM" },
        { name: "Learning now", items: "Airflow, dbt, Spark and English" },
      ],
    },
    path: {
      title: "Path",
      steps: [
        { when: "2023", title: "Computer Networks Technician", place: "EEEP Prof. Francisco Aristóteles de Souza" },
        { when: "Apr 2024", title: "Systems Administration Intern", place: "Supermarket chain, Fortaleza" },
        { when: "Apr 2025", title: "Data Intelligence Intern", place: "Supermarket chain, Fortaleza" },
        { when: "Feb 2026", title: "Data Analyst", place: "Supermarket chain, Fortaleza" },
        { when: "Jun 2026", title: "Technologist degree in Systems Analysis and Development", place: "Unifor" },
        { when: "2027", title: "Graduate program in Data Engineering", place: "Unifor (next step)" },
      ],
    },
    contact: {
      title: "Let's talk",
      text: "I'm open to data analyst, data engineering and database roles: on-site in Fortaleza, hybrid or remote.",
      email: "Send an email",
      linkedin: "LinkedIn",
      github: "GitHub",
    },
    footer: "Maida Martins, Fortaleza, Brazil",
  },
};

export const links = {
  email: "mailto:1maida.martins@gmail.com",
  linkedin: "https://www.linkedin.com/in/maida-martins23",
  github: "https://github.com/Morpheusmmt",
};
