// Arquivo de dados mockados para a InnovationPlatform

export interface Comment {
  id: number;
  author: string;
  content: string;
  date: string;
  likes: number;
}

export interface Idea {
  id: number;
  title: string;
  description: string;
  author: string;
  authorRole: string;
  date: string;
  status: "Nova" | "Em avaliação" | "Em colaboração" | "Implementada";
  tags: string[];
  likes: number;
  comments: Comment[];
  alignment: "high" | "medium" | "low";
  category: string;
  impact: "Alto" | "Médio" | "Baixo";
  difficulty: "Fácil" | "Médio" | "Difícil";
  liked: boolean;
  bookmarked: boolean;
  following: boolean;
}

export const mockComments: Comment[] = [
  {
    id: 1,
    author: "Pedro Ferreira",
    content:
      "Excelente proposta! Já temos casos de uso similares no projeto Alpha. Podemos fazer uma PoC integrada.",
    date: "2024-01-16",
    likes: 5,
  },
  {
    id: 2,
    author: "Julia Oliveira",
    content:
      "Concordo! Sugiro integrar com nossa API de dados para maior eficiência na implementação.",
    date: "2024-01-16",
    likes: 3,
  },
];

export const mockIdeas: Idea[] = [
  {
    id: 1,
    title: "Sistema de IA para Análise Preditiva de Dados",
    description:
      "Implementar machine learning para prever tendências de mercado e comportamento de clientes usando big data analytics.",
    author: "Ana Silva",
    authorRole: "Data Scientist - Equipe de IA",
    date: "2024-01-15",
    status: "Em colaboração",
    tags: ["IA", "Machine Learning", "Analytics", "Big Data"],
    likes: 23,
    comments: mockComments,
    alignment: "high",
    category: "Tecnologia",
    impact: "Alto",
    difficulty: "Difícil",
    liked: false,
    bookmarked: true,
    following: true,
  },
  {
    id: 2,
    title: "Plataforma de Automação de Processos (RPA)",
    description:
      "Desenvolver bots inteligentes para automatizar tarefas repetitivas e aumentar a produtividade das equipes.",
    author: "Carlos Santos",
    authorRole: "Engenheiro de Software - DevOps",
    date: "2024-01-12",
    status: "Em avaliação",
    tags: ["RPA", "Automação", "Produtividade", "Bots"],
    likes: 15,
    comments: [],
    alignment: "high",
    category: "Eficiência",
    impact: "Alto",
    difficulty: "Médio",
    liked: true,
    bookmarked: false,
    following: false,
  },
  {
    id: 3,
    title: "Dashboard Interativo com Realidade Aumentada",
    description:
      "Interface AR para visualização de dados complexos em tempo real, permitindo interação gestual e colaboração remota.",
    author: "Marina Costa",
    authorRole: "UX Designer - Innovation Team",
    date: "2024-01-10",
    status: "Nova",
    tags: ["AR", "Dashboard", "UX", "Colaboração"],
    likes: 12,
    comments: [],
    alignment: "medium",
    category: "Interface",
    impact: "Médio",
    difficulty: "Difícil",
    liked: false,
    bookmarked: false,
    following: false,
  },
  {
    id: 4,
    title: "Blockchain para Segurança de Dados",
    description:
      "Implementar blockchain para garantir integridade e rastreabilidade de dados sensíveis dos clientes.",
    author: "Roberto Almeida",
    authorRole: "Arquiteto de Soluções - Security",
    date: "2024-01-08",
    status: "Implementada",
    tags: ["Blockchain", "Segurança", "Dados", "Criptografia"],
    likes: 34,
    comments: [],
    alignment: "high",
    category: "Segurança",
    impact: "Alto",
    difficulty: "Difícil",
    liked: true,
    bookmarked: true,
    following: true,
  },
  {
    id: 5,
    title: "Chatbot com Processamento de Linguagem Natural",
    description:
      "Bot inteligente para suporte técnico 24/7 usando NLP avançado e integração com base de conhecimento.",
    author: "Fernanda Rocha",
    authorRole: "Engenheira de IA - NLP Team",
    date: "2024-01-05",
    status: "Em avaliação",
    tags: ["NLP", "Chatbot", "Suporte", "IA"],
    likes: 18,
    comments: [],
    alignment: "medium",
    category: "Atendimento",
    impact: "Médio",
    difficulty: "Médio",
    liked: false,
    bookmarked: false,
    following: false,
  },
];

export const aiResponses = {
  "Como posso melhorar minha ideia?":
    "Para melhorar sua ideia, considere: 1) Definir KPIs e métricas de ROI claras, 2) Identificar stakeholders internos e clientes impactados, 3) Avaliar recursos necessários (equipe, tecnologia, budget), 4) Considerar aspectos de escalabilidade e manutenção, 5) Planejar um MVP para validação rápida.",
  "Existe algo semelhante?":
    "Analisando nossa base de projetos, encontrei 2 iniciativas similares: 'Plataforma de Analytics Avançado' (em desenvolvimento) e 'Sistema de Automação Inteligente' (fase de testes). Recomendo conversar com os tech leads para possível sinergia.",
  "Como montar um plano de ação?":
    "Sugiro este roadmap ágil: 1) Discovery Sprint (1 semana) - validar problema e solução, 2) MVP Development (3 semanas) - versão mínima funcional, 3) User Testing (1 semana) - feedback de usuários, 4) Iteração (2 semanas), 5) Go-to-Market (4 semanas).",
  "Qual o impacto esperado?":
    "Com base em projetos similares na L3, estimo: Aumento de 35-50% na eficiência operacional, Redução de 25% nos custos operacionais, ROI positivo em 12-18 meses, Melhoria significativa na experiência do usuário e satisfação da equipe.",
  "Como validar a viabilidade?":
    "Para validar: 1) Análise técnica com arquitetos de solução, 2) Business case com projeção financeira, 3) Compliance check com políticas internas, 4) User research e entrevistas, 5) Benchmarking com mercado, 6) Prototipagem rápida para proof of concept.",
};

export const suggestedQuestions = Object.keys(aiResponses);

export const demoIdeas = [
  {
    title: "Sistema de Monitoramento IoT com Edge Computing",
    description:
      "Plataforma para monitorar dispositivos IoT em tempo real usando edge computing para reduzir latência e melhorar performance.",
    problem:
      "Crescimento exponencial de dispositivos IoT gera sobrecarga na rede e latência alta para tomada de decisões críticas.",
  },
  {
    title: "Plataforma de Colaboração com Realidade Virtual",
    description:
      "Ambiente VR para reuniões e colaboração remota, permitindo interação natural entre equipes distribuídas globalmente.",
    problem:
      "Trabalho remoto limita colaboração efetiva e criatividade em projetos complexos que requerem brainstorming visual.",
  },
  {
    title: "IA para Otimização de Recursos de Cloud",
    description:
      "Sistema inteligente para otimizar automaticamente recursos de cloud computing baseado em padrões de uso e demanda.",
    problem:
      "Custos elevados de cloud por má gestão de recursos e falta de otimização automática baseada em uso real.",
  },
];
