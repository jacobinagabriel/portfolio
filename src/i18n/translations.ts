import type { Lang } from './lang';

// Interface copy. English is the reference: the Portuguese dictionary must
// match its shape, so a key added to one and not the other fails the build.
const en = {
  documentTitle: 'Gabriel Jacobina Portfolio',
  nav: {
    hero: 'Home',
    skills: 'Skills',
    certifications: 'Certifications',
    projects: 'Projects',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    language: 'Language',
  },
  hero: {
    intro: 'Hi, my name is',
    role: 'Data Engineer',
    summary:
      'AWS & dbt certified data engineer at GCB Investimentos, building scalable data solutions. ' +
      'Three years in the financial sector, an engineering degree from USP and a postgraduate degree in ' +
      "data engineering from FIAP. I own the group's data lake and data warehouse on AWS, and brought in " +
      'dbt to build the governed layer the business reports from.',
    downloadCv: 'Download CV',
    viewSkills: 'View My Skills',
    pipeline: {
      label:
        'Animated data pipeline: records flow from Postgres, an API and an event stream into a lakehouse, ' +
        'are refined through bronze, silver and gold layers, are defined as business metrics in a semantic ' +
        'layer, and feed a dashboard and a KPI trend.',
      sources: 'Sources',
      lakehouse: 'Lakehouse',
      semantic: 'Semantic layer',
      serving: 'Serving',
      status: 'dbt build ok',
      rows: 'rows',
    },
  },
  skills: {
    title: 'Technical Skills',
    intro:
      'The stack I build on day to day — cloud infrastructure and transformation first, then the languages and the tools the business reads the data through.',
    proficiency: {
      Expert: 'Expert',
      Advanced: 'Advanced',
      Intermediate: 'Intermediate',
      Beginner: 'Beginner',
    },
    logoAlt: (name: string) => `${name} logo`,
  },
  certifications: {
    title: 'Certifications',
    intro:
      'Credentials backing the cloud and transformation work. Filled hexagons are earned; the rest are on the roadmap.',
    // Follows the earned count, which is rendered on its own so it can be highlighted
    ofTotalEarned: (total: number) => ` of ${total} earned`,
    earnedList: 'Earned: ',
    earnedStatus: (validity: string) => `earned, valid ${validity}`,
    notEarned: 'not yet earned',
  },
  projects: {
    title: 'Featured Projects',
    intro:
      'This section is still a work in progress — the card below is a placeholder with Lorem Ipsum content, kept only to show how real projects will be presented here.',
    mockBadge: 'Mock project',
    liveDemo: 'Live Demo',
  },
  footer: {
    tagline: 'Transforming data into actionable insights',
    rights: (year: number) => `© ${year} Gabriel Jacobina. All rights reserved.`,
  },
  salesDemo: {
    back: 'Back to Portfolio',
    title: 'Sales Performance Dashboard',
    placeholder: 'Mock project — the live dashboard embed will go here.',
    overviewTitle: 'Overview',
    overview:
      'This interactive dashboard provides real-time insights into our sales performance metrics. ' +
      'Users can filter data by date range, product category, and region to analyze specific trends ' +
      'and patterns in sales data.',
    featuresTitle: 'Key Features',
    features: [
      'Real-time sales metrics and KPIs',
      'Interactive filters and drill-down capabilities',
      'Regional sales performance comparison',
      'Product category analysis',
      'Year-over-year growth tracking',
    ],
    technologiesTitle: 'Technologies Used',
  },
};

export type Dictionary = typeof en;

const pt: Dictionary = {
  documentTitle: 'Portfólio de Gabriel Jacobina',
  nav: {
    hero: 'Início',
    skills: 'Habilidades',
    certifications: 'Certificações',
    projects: 'Projetos',
    openMenu: 'Abrir menu',
    closeMenu: 'Fechar menu',
    language: 'Idioma',
  },
  hero: {
    intro: 'Olá, meu nome é',
    role: 'Engenheiro de Dados',
    summary:
      'Engenheiro de dados certificado em AWS e dbt na GCB Investimentos, construindo soluções de dados escaláveis. ' +
      'Três anos no setor financeiro, graduação em engenharia pela USP e pós-graduação em engenharia de dados ' +
      'pela FIAP. Sou responsável pelo data lake e pelo data warehouse do grupo na AWS, e introduzi o dbt para ' +
      'construir a camada governada que alimenta os relatórios do negócio.',
    downloadCv: 'Baixar CV',
    viewSkills: 'Ver minhas habilidades',
    pipeline: {
      label:
        'Pipeline de dados animado: registros saem de um Postgres, de uma API e de um fluxo de eventos para um ' +
        'lakehouse, são refinados nas camadas bronze, silver e gold, viram métricas de negócio numa camada ' +
        'semântica e alimentam um dashboard e uma tendência de KPI.',
      sources: 'Fontes',
      lakehouse: 'Lakehouse',
      semantic: 'Camada semântica',
      serving: 'Consumo',
      status: 'dbt build ok',
      rows: 'linhas',
    },
  },
  skills: {
    title: 'Habilidades Técnicas',
    intro:
      'A stack que uso no dia a dia — primeiro infraestrutura em nuvem e transformação de dados, depois as linguagens e as ferramentas pelas quais o negócio lê os dados.',
    proficiency: {
      Expert: 'Especialista',
      Advanced: 'Avançado',
      Intermediate: 'Intermediário',
      Beginner: 'Iniciante',
    },
    logoAlt: (name: string) => `Logo do ${name}`,
  },
  certifications: {
    title: 'Certificações',
    intro:
      'Credenciais que sustentam o trabalho em nuvem e transformação de dados. Os hexágonos preenchidos são certificações conquistadas; os demais estão no roadmap.',
    ofTotalEarned: (total: number) => ` de ${total} conquistadas`,
    earnedList: 'Conquistadas: ',
    earnedStatus: (validity: string) => `conquistada, válida de ${validity}`,
    notEarned: 'ainda não conquistada',
  },
  projects: {
    title: 'Projetos em Destaque',
    intro:
      'Esta seção ainda está em construção — o card abaixo é um placeholder com conteúdo Lorem Ipsum, mantido apenas para mostrar como os projetos reais serão apresentados aqui.',
    mockBadge: 'Projeto fictício',
    liveDemo: 'Ver demo',
  },
  footer: {
    tagline: 'Transformando dados em insights acionáveis',
    rights: (year: number) => `© ${year} Gabriel Jacobina. Todos os direitos reservados.`,
  },
  salesDemo: {
    back: 'Voltar ao portfólio',
    title: 'Painel de Desempenho de Vendas',
    placeholder: 'Projeto fictício — o painel ao vivo será incorporado aqui.',
    overviewTitle: 'Visão geral',
    overview:
      'Este painel interativo oferece insights em tempo real sobre as métricas de desempenho de vendas. ' +
      'É possível filtrar os dados por período, categoria de produto e região para analisar tendências ' +
      'e padrões específicos.',
    featuresTitle: 'Principais recursos',
    features: [
      'Métricas e KPIs de vendas em tempo real',
      'Filtros interativos e drill-down',
      'Comparação de desempenho de vendas por região',
      'Análise por categoria de produto',
      'Acompanhamento do crescimento ano a ano',
    ],
    technologiesTitle: 'Tecnologias utilizadas',
  },
};

export const translations: Record<Lang, Dictionary> = { en, pt };
