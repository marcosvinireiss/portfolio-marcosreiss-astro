// src/features/home/components/credibility/i18n.ts

export type Lang = "pt" | "en";

export type CredibilityItem = {
  question: string;
  answer: string;
  proof: {
    project: string;
    launch: string; // YYYY-MM-DD
    detailsLink: string;
    note?: string;
  };
  testimonial?: {
    quote: string;
    author: string;
    role: string;
  };
};

export type CredibilityCopy = {
  eyebrow: string;
  title: string;
  description: string;
  liveLabel: string; // "no ar há"
  daysUnit: string; // "dias"
  metaDays: string; // "dias de operação acumulados"
  items: CredibilityItem[];
  ledgerTitle: string;
  bridgeText: string;
  bridgeCta: string;
};

export const credibilityCopy: Record<Lang, CredibilityCopy> = {
  pt: {
    eyebrow: "Projetos reais · Desde 2024",
    title: "Experiência construída em projetos reais.",
    description:
      "Não sabe o que esperar ao contratar um desenvolvedor? Baseado em mais de 30 atendimentos desde 2024, listei as principais dúvidas dos meus clientes mostrando exatamente o que já entreguei para resolvê-las.",
    liveLabel: "no ar há",
    daysUnit: "dias",
    metaDays: "dias de operação acumulados",
    items: [
      {
        question: "E se eu precisar de ajuda depois da entrega?",
        answer:
          "Todo projeto tem 30 dias de suporte gratuito, direto no WhatsApp com resposta em menos de meia hora. Na Gestão Treinamento meu cliente já é mais idoso, desenvolvi um painel simples, sob medida, para gerenciar professores, cursos e categorias. Treinei o uso depois da entrega e, até hoje, quando surge uma dúvida, ele chama e eu resolvo. Se o você quiser continuidade, existe plano mensal de suporte ou proposta para melhorias pontuais.",
        proof: {
          project: "Gestão Treinamento",
          launch: "2024-10-16",
          detailsLink: "/projetos/gestão-treinamento",
        },
      },
      {
        question: "Vou depender de um programador para qualquer mudança?",
        answer:
          "De jeito nenhum. O site precisa trabalhar para a sua equipe, e não virar um gargalo. No Sindjusma, criei uma experiência de edição visual completa: do menu ao rodapé, eles criam novas páginas e reorganizam blocos como galerias e listas interativas sozinhos. Entreguei o projeto com treinamento prático e, hoje, a rotina de publicar 3 notícias por semana roda 100% dentro de casa.",
        proof: {
          project: "Sindjusma",
          launch: "2026-03-30",
          detailsLink: "/projetos/sindjus-ma",
          note: "+3 publicações semanais",
        },
        // MOCK: substituir pelo depoimento real e remover `mock`
        testimonial: {
          quote: "Depoimento do cliente a ser inserido.",
          author: "Cris",
          role: "Diretor de publicidade, SINDJUS-MA",
        },
      },
      {
        question: "Ele entende o meu negócio ou só programa?",
        answer:
          "Meu trabalho é transformar o seu modelo de negócio em um processo digital fluido. Para a Appia Engenharia, criei um ecossistema de vendas sob medida para o Jardim di Berlim: a empresa aprova imobiliárias parceiras via link exclusivo, os corretores reservam lotes para seus leads e a equipe interna da Appia conduz o fechamento da venda com controle total. Tudo isso integrado a um mapa interativo que mostra em tempo real a disponibilidade dos 171 lotes e respeita fielmente o manual da marca.",
        proof: {
          project: "Jardim di Berlim",
          launch: "2025-12-24",
          detailsLink: "/projetos/jardim-di-berlim",
          note: "+20 lotes já vendidos",
        },
      },
      {
        question: "Vai entregar no prazo e dar resultado?",
        answer:
          "Não trabalho no volume, trabalho com agenda fechada por projeto. Só assumo o que consigo entregar com excelência, reservando tempo dedicado para cada cliente. Foi assim com a Midas: entregamos um site institucional de alto padrão, fiel ao posicionamento tecnológico da marca, rigorosamente dentro dos 30 dias combinados. Meu foco não é despachar código, mas entregar uma ferramenta pronta para atrair clientes e fortalecer seu negócio.",
        proof: {
          project: "Midas",
          launch: "2025-07-15",
          detailsLink: "/projetos/midas-desenvolvimento",
          note: "prazo, excelência e suporte",
        },
      },
    ],
    ledgerTitle: "Relógio de produção",
    bridgeText:
      "Tudo começa com uma conversa sobre o que você precisa mudar no seu negócio.",
    bridgeCta: "Vamos conversar sobre a sua ideia?",
  },

  en: {
    eyebrow: "Real projects · Since 2024",
    title: "Experience built on real projects.",
    description:
      "Not sure what to expect when hiring a developer? Based on 30+ client engagements since 2024, I’ve listed the questions clients ask most and shown exactly what I’ve delivered to answer them.",
    liveLabel: "live for",
    daysUnit: "days",
    metaDays: "days of operation",
    items: [
      {
        question: "What if I need help after delivery?",
        answer:
          "Every project includes 30 days of free support, directly on WhatsApp, with replies in under half an hour. For Gestão Treinamento, whose client is older, I built a simple custom panel to manage teachers, courses and categories. I trained him after delivery, and whenever a question comes up, he messages me and I take care of it. For ongoing support, there’s a monthly plan or a quote for specific improvements.",
        proof: {
          project: "Gestão Treinamento",
          launch: "2024-10-16",
          detailsLink: "/projetos/gestão-treinamento",
        },
      },
      {
        question: "Will I depend on a developer for every change?",
        answer:
          "Not at all. The website should work for your team, not become a bottleneck. For Sindjusma, I built a complete visual editing experience: the team creates pages and rearranges blocks such as galleries and interactive lists, from menu to footer. I delivered the project with hands-on training, and today they publish three news stories a week entirely in-house.",
        proof: {
          project: "Sindjusma",
          launch: "2026-03-30",
          detailsLink: "/projetos/sindjus-ma",
          note: "~3 posts per week",
        },
        testimonial: {
          quote: "Client testimonial to be added.",
          author: "Cris",
          role: "Advertising Director, SINDJUS-MA",
        },
      },
      {
        question: "Does he understand my business, or just code?",
        answer:
          "My work is to turn your business model into a smooth digital process. For Appia Engenharia, I built a custom sales ecosystem for Jardim di Berlim: the company approves partner real estate agencies through an exclusive link, brokers reserve lots for their leads, and Appia’s internal team manages each sale through closing. It all connects to an interactive map showing real-time availability across 171 lots, faithfully following the brand guidelines.",
        proof: {
          project: "Jardim di Berlim",
          launch: "2025-12-24",
          detailsLink: "/projetos/jardim-di-berlim",
          note: "+20 lots sold",
        },
      },
      {
        question: "Will it be delivered on time, and will it work?",
        answer:
          "I don’t work at volume; I keep a dedicated schedule for each project. I only take on what I can deliver excellently, setting aside focused time for every client. For Midas, we delivered a high-quality corporate website that reflects the brand’s technology positioning, right within the agreed 30 days. My goal isn’t to rush out code, but to deliver a tool ready to attract clients and strengthen the business.",
        proof: {
          project: "Midas",
          launch: "2025-07-15",
          detailsLink: "/projetos/midas-desenvolvimento",
          note: "on time, quality and support",
        },
      },
    ],
    ledgerTitle: "Production clock",
    bridgeText:
      "It all starts with a conversation about what you need to change in your business.",
    bridgeCta: "Shall we talk about your idea?",
  },
};
