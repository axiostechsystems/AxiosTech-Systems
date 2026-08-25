import type { LucideIcon } from "lucide-react";
import {
  Globe,
  ShoppingCart,
  CalendarClock,
  Code2,
  Wrench,
  MessageSquare,
  Target,
  CheckCircle2,
  Send,
  ShieldCheck,
  TrendingUp,
  Layers,
  Gauge,
  Compass,
  HeartHandshake,
} from "lucide-react";

export const company = {
  name: "AxiosTech Systems",
  tagline: "Sua marca no digital de forma profissional e inteligente.",
  subtitle:
    "Desenvolvemos sites, sistemas e softwares sob medida que transformam a presença digital do seu negócio em resultado real.",
  phoneDisplay: "(11) 98784-6547",
  phoneRaw: "5511987846547",
  email: "axiostechsystems@gmail.com",
  location: "São Paulo, SP - Brasil",
  year: new Date().getFullYear(),
} as const;

const whatsappMessage = encodeURIComponent(
  "Olá! Vim pelo site e gostaria de solicitar um orçamento para o meu projeto digital."
);

export const links = {
  whatsapp: `https://wa.me/${company.phoneRaw}?text=${whatsappMessage}`,
  email: `mailto:${company.email}`,
  phone: `tel:+${company.phoneRaw}`,
} as const;

/** Copy do Hero fullscreen */
export const hero = {
  lines: ["Soluções digitais na", "velocidade do seu negócio."],
  mobileLines: ["Soluções digitais", "na velocidade do seu negócio."],
  subtitleLines: [
    "Desenvolvemos sites, sistemas e softwares sob medida",
    "que transformam a presença digital do seu negócio em resultado real.",
  ],
  mobileSubtitleLines: [
    "Sites, sistemas e softwares sob medida",
    "que transformam sua presença digital em resultado real.",
  ],
  trust: "Resposta em até 24h · Sem compromisso",
} as const;

export interface NavItem {
  label: string;
  href: string;
}

export const navItems: NavItem[] = [
  { label: "O que fazemos", href: "#servicos" },
  { label: "Quem somos", href: "#sobre" },
  // { label: "Trabalhos", href: "#trabalhos" },
  { label: "FAQ", href: "#faq" },
  { label: "Contato", href: "#contato" },
];

export interface Service {
  icon: LucideIcon;
  title: string;
  description: string;
  features: string[];
}

export const services: Service[] = [
  {
    icon: Globe,
    title: "Sites e Landing Pages",
    description:
      "Presença digital profissional e páginas de alta conversão, sob medida para transmitir credibilidade e gerar resultados.",
    features: ["Design personalizado", "Otimizadas para conversão", "SEO e performance"],
  },
  {
    icon: ShoppingCart,
    title: "E-commerce",
    description:
      "Lojas online completas para vender com segurança, integração de pagamento e experiência de compra fluida.",
    features: ["Catálogo e checkout", "Pagamentos e fretes", "Painel de gestão"],
  },
  {
    icon: CalendarClock,
    title: "Sistemas de Gestão",
    description:
      "Agendamento, CRM, painéis administrativos e sistemas web sob medida para o fluxo real do seu negócio.",
    features: ["Agendamento online", "Automação de processos", "Acesso sob medida"],
  },
  {
    icon: Code2,
    title: "Software sob Demanda",
    description:
      "Desenvolvemos qualquer tipo de software que a sua operação precisar, do zero, alinhado ao seu processo.",
    features: ["Escopo sob medida", "Tecnologia moderna", "Evolução contínua"],
  },
  {
    icon: Wrench,
    title: "Manutenção",
    description:
      "Cuidamos do seu site ou sistema depois da entrega, com atualizações, correções e monitoramento para tudo funcionar sem surpresas.",
    features: ["Suporte técnico", "Atualizações e segurança", "Ajustes e melhorias"],
  },
];

export interface ProcessStep {
  icon: LucideIcon;
  title: string;
  description: string;
}

export const processSteps: ProcessStep[] = [
  {
    icon: MessageSquare,
    title: "Contato inicial",
    description: "Conversamos para entender o seu negócio e seus objetivos.",
  },
  {
    icon: Target,
    title: "Entendimento da necessidade",
    description: "Mapeamos seus objetivos, público e requisitos do projeto.",
  },
  {
    icon: Code2,
    title: "Desenvolvimento",
    description: "Criamos sua solução com tecnologia moderna e performática.",
  },
  {
    icon: CheckCircle2,
    title: "Aprovação",
    description: "Você valida e aprova cada detalhe do projeto.",
  },
  {
    icon: Send,
    title: "Publicação",
    description: "Sua solução vai ao ar e começa a gerar resultados.",
  },
];

/** Seção "Quem somos" */
export interface Value {
  icon: LucideIcon;
  title: string;
  description: string;
}

export const about = {
  eyebrow: "Quem somos",
  title: "Tecnologia com propósito, feita para o seu negócio crescer",
  lead: "A AxiosTech Systems é uma empresa de desenvolvimento de software em São Paulo, Brasil, focada em transformar necessidades reais em sites, landing pages e sistemas web sob medida. Unimos engenharia, design e estratégia para entregar produtos que funcionam de verdade.",
  paragraph:
    "Atendemos empresas em todo o Brasil, com base em São Paulo. Trabalhamos lado a lado com cada cliente, do primeiro contato à publicação, com comunicação clara e sem complicação técnica. Nosso compromisso é com o resultado: presença digital que gera credibilidade e vendas.",
  values: [
    {
      icon: Compass,
      title: "Estratégia antes do código",
      description:
        "Entendemos o seu objetivo primeiro. Cada decisão técnica serve a um propósito de negócio.",
    },
    {
      icon: Gauge,
      title: "Performance e qualidade",
      description:
        "Soluções rápidas, seguras e escaláveis, construídas com tecnologia moderna.",
    },
    {
      icon: HeartHandshake,
      title: "Parceria de verdade",
      description:
        "Transparência, prazos honestos e acompanhamento contínuo depois da entrega.",
    },
  ] satisfies Value[],
} as const;

/** Seção "Últimos trabalhos" (placeholder — trocar por cases reais) */
export interface Project {
  title: string;
  segment: string;
  description: string;
  result: string;
  image: string;
  tags: string[];
}

export const projects: Project[] = [
  {
    title: "Studio Bloom",
    segment: "Sistema de Agendamento",
    description:
      "Sistema de agendamento online para salão de beleza, com vitrine institucional, escolha de serviços e marcação de horário em poucos cliques.",
    result: "Agenda 100% digital",
    image: "/work/project-studio-bloom.png",
    tags: ["Agendamento", "Salão de beleza", "Site + Sistema"],
  },
  {
    title: "Dom Giovanni",
    segment: "Landing Page",
    description:
      "Landing page do restaurante Dom Giovanni, cozinha italiana focada em uma experiência gastronômica autêntica. Apresenta o restaurante, pratos, diferenciais, ambiente e contato para convidar o visitante a conhecer o sabor da culinária italiana.",
    result: "Experiência italiana",
    image: "/work/project-dom-giovanni.png",
    tags: ["Restaurante", "Landing Page", "Reserva"],
  },
  {
    title: "Nimbus Analytics",
    segment: "Sistema de Gestão",
    description:
      "Painel administrativo com dashboards em tempo real e automação de relatórios para uma operação SaaS.",
    result: "-40% no tempo de análise",
    image: "/work/project-dashboard.png",
    tags: ["Dashboard", "Web App", "Automação"],
  },
  {
    title: "Vitha Store",
    segment: "E-commerce",
    description:
      "Loja online completa com checkout otimizado, integração de pagamentos e painel de gestão de pedidos.",
    result: "+65% em conversão",
    image: "/work/project-ecommerce.png",
    tags: ["E-commerce", "Pagamentos", "UX"],
  },
  {
    title: "Studio Aurora",
    segment: "Site Institucional",
    description:
      "Site institucional com agendamento online integrado para um estúdio de serviços por hora marcada.",
    result: "+120% em leads",
    image: "/work/project-institutional.png",
    tags: ["Site", "Agendamento", "SEO"],
  },
  {
    title: "FitFlow",
    segment: "Aplicativo Web",
    description:
      "Plataforma de acompanhamento de treinos com área do aluno, planos e notificações automáticas.",
    result: "4.9/5 de satisfação",
    image: "/work/project-app.png",
    tags: ["App Web", "Área do cliente", "Mobile-first"],
  },
];

/** Seção de pitch de vendas */
export interface PitchReason {
  icon: LucideIcon;
  title: string;
  description: string;
}

export const pitch = {
  eyebrow: "O ponto de virada",
  title: "Cada dia sem presença digital profissional é cliente entregue à concorrência.",
  subtitle:
    "Enquanto você depende só das redes sociais, seus concorrentes fecham negócios com um site que trabalha 24 horas por dia. Vamos mudar isso.",
  reasons: [
    {
      icon: ShieldCheck,
      title: "Credibilidade imediata",
      description:
        "Um domínio e uma identidade próprios que transmitem confiança no primeiro clique.",
    },
    {
      icon: TrendingUp,
      title: "Feito para converter",
      description:
        "Cada seção é estruturada para transformar visitantes em clientes reais.",
    },
    {
      icon: Layers,
      title: "Solução completa",
      description: "Do desenvolvimento à publicação, com ou sem gestão contínua.",
    },
  ] satisfies PitchReason[],
  ctaLabel: "Quero começar meu projeto",
} as const;

export interface FooterServiceLink {
  label: string;
}

export const footerServices: FooterServiceLink[] = [
  { label: "Sites e Landing Pages" },
  { label: "E-commerce" },
  { label: "Sistemas de Gestão" },
  { label: "Software sob Demanda" },
  { label: "Manutenção" },
];

/** Seção FAQ — conteúdo citável para Google e IAs */
export interface FaqItem {
  question: string;
  answer: string;
}

export const faq = {
  eyebrow: "Perguntas frequentes",
  title: "Tire suas dúvidas sobre nossos serviços",
  lead: "Respostas objetivas sobre como a AxiosTech Systems pode ajudar o seu negócio no digital.",
} as const;

export const faqItems: FaqItem[] = [
  {
    question: "O que a AxiosTech Systems faz?",
    answer:
      "Somos uma empresa de desenvolvimento de software em São Paulo, Brasil. Criamos sites, landing pages, e-commerces, sistemas de gestão e software sob medida para empresas que querem crescer com presença digital profissional.",
  },
  {
    question: "Quais serviços vocês oferecem?",
    answer:
      "Oferecemos desenvolvimento de sites e landing pages, lojas virtuais (e-commerce), sistemas de gestão e agendamento, software sob demanda e manutenção contínua de sites e sistemas após a entrega.",
  },
  {
    question: "Atendem empresas fora de São Paulo?",
    answer:
      "Sim. Estamos em São Paulo, SP, mas atendemos clientes em todo o Brasil de forma remota, com comunicação clara em todas as etapas do projeto.",
  },
  {
    question: "Quanto tempo leva para entregar um site?",
    answer:
      "O prazo depende do escopo. Landing pages simples podem ficar prontas em poucous dias; sites institucionais e sistemas mais complexos exigem mais tempo. Após entender sua necessidade, apresentamos um cronograma realista.",
  },
  {
    question: "Como solicitar orçamento?",
    answer:
      "Entre em contato pelo WhatsApp (11) 98784-6547 ou pelo e-mail axiostechsystems@gmail.com. Respondemos em até 24 horas, sem compromisso.",
  },
  {
    question: "Vocês fazem manutenção após a entrega?",
    answer:
      "Sim. Oferecemos planos de manutenção com atualizações, correções, monitoramento e melhorias contínuas para manter seu site ou sistema seguro e funcionando.",
  },
  {
    question: "Quais tecnologias utilizam?",
    answer:
      "Trabalhamos com tecnologias web modernas como React, TypeScript, Node.js e bancos de dados atuais. Escolhemos a stack ideal para performance, segurança e escalabilidade de cada projeto.",
  },
];
