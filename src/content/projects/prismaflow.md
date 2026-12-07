---
title: PrismaFlow
kind: detailed
category: saas-platform
client: Empresa Pessoal
apresentacao:
  subtitle: Plataforma SaaS de gestão e vendas para óticas independentes.
  description: >
    Sistema web multi-empresa projetado para substituir planilhas e softwares
    legados caros. Centraliza receitas clínicas, vendas no balcão, crediário
    próprio e fluxo de caixa em uma operação rápida e intuitiva.
presentation:
  title: PrismaFlow
  subtitle: Multi-tenant SaaS management platform for independent optical shops.
  description: >
    A cloud platform engineered to replace spreadsheets and costly legacy
    software. It unifies clinical prescriptions, point-of-sale workflows,
    in-house installment plans, and cash flow into a fast, intuitive system.
caseStudy:
  pt:
    context: >
      Óticas independentes costumam ficar presas entre dois extremos: controles
      manuais sujeitos a falhas ou sistemas antigos caros, engessados e sem
      suporte. Na prática, isso gera furos de estoque, perda de histórico de
      receitas e dificuldade para acompanhar parcelas do crediário e o caixa
      diário.
    challenge: >
      Projetar um SaaS B2B acessível e rápido para o ritmo do balcão, sem abrir
      mão de rigor técnico. O sistema precisava isolar dados de múltiplas
      empresas (multi-tenant), suportar várias filiais por loja e permitir
      migração segura de bancos de dados legados.
    solution: >
      Desenvolvi o PrismaFlow de ponta a ponta como uma plataforma SaaS
      completa. O sistema integra o ciclo operacional inteiro da ótica: cadastro
      clínico com cálculo automático de adição, vendas vinculadas a armações e
      lentes, emissão de carnê próprio em A4, controle de despesas e alertas
      automáticos de receitas vencidas e cobranças do dia.
    features:
      - >
        Ficha clínica inteligente com matriz OD/OE e cálculo automático de grau
        de perto pela adição.
      - >
        Frente de caixa e vendas com vínculo direto entre cliente, receita,
        armação, lente e serviços ópticos.
      - >
        Crediário próprio com parcelamento flexível, controle de inadimplência e
        geração de carnê personalizado em A4.
      - >
        Painel diário de ação rápida com alertas de parcelas a vencer, despesas,
        aniversariantes e receitas vencidas.
      - >
        Catálogo completo de produtos, marcas e serviços com movimentação e
        rastreio de estoque em tempo real.
      - >
        Contas a pagar e receber com indicadores financeiros claros para
        acompanhamento de margem e saldo diário.
      - >
        Arquitetura multi-empresa e multi-filial com ambientes isolados para
        cada operação.
      - >
        Controle de acesso granular por perfil (RBAC) e trilha de auditoria para
        rastreabilidade de alterações.
    results:
      - >
        Duas óticas reais operando diariamente em produção com ambientes
        totalmente isolados.
      - >
        Mais de 7.500 clientes e históricos migrados de sistemas legados com
        integridade referencial preservada.
      - >
        Eliminação de controles paralelos em papel e redução drástica no tempo
        de atendimento e fechamento de caixa.
      - >
        Aumento na recorrência de vendas por meio de alertas automáticos de
        vencimento de receitas.
      - >
        Base SaaS pronta para escalar novos clientes com baixo custo de
        infraestrutura e manutenção.
    role: >
      Arquiteto e desenvolvedor responsável por 100% do ciclo do produto, da
      concepção e modelagem de dados ao deploy em produção. Liderei a engenharia
      de backend e frontend, regras financeiras, segurança, scripts de migração
      de bancos legados e validação direta com usuários reais no balcão.
    architecture: >
      Backend construído em Node.js, Express e TypeScript com Prisma ORM sobre
      MySQL, estruturado em arquitetura modular por domínio (routes,
      controllers, services, repositories e DTOs). Implementa isolamento
      multi-tenant, suporte multi-branch, autenticação stateless via JWT,
      autorização baseada em papéis (RBAC), validação rigorosa de payloads e
      logs de auditoria. No frontend, arquitetura React modular orientada a
      domínio garante carregamento rápido, responsividade mobile-first e
      manutenção escalável.
    challenges:
      - >
        Garantir isolamento total entre diferentes empresas na mesma
        infraestrutura. Implementei arquitetura multi-tenant com escopo
        obrigatório por tenant em todas as camadas de consulta e escrita.
      - >
        Suportar óticas com múltiplas unidades e equipes distintas. Modelei uma
        estrutura multi-branch vinculada ao RBAC para restringir dados e ações
        conforme a filial e o cargo do usuário.
      - >
        Migrar milhares de registros de bancos desktop antigos sem perder
        vínculos. Desenvolvi pipelines de ETL com mapeamento de chaves antigas e
        novas preservando todas as relações entre clientes, receitas e vendas.
      - >
        Manter consistência financeira entre vendas, parcelas e fluxo de caixa.
        Estruturei serviços transacionais desacoplados para garantir precisão
        contábil e rastreabilidade via auditoria.
      - >
        Entregar profundidade funcional sem poluir a interface. Projetei fluxos
        guiados e telas responsivas focadas em velocidade operacional no
        atendimento.
  en:
    context: >
      Independent optical shops are often stuck between error-prone manual
      records and expensive, rigid legacy software with no support. In daily
      operations, this leads to inventory discrepancies, lost prescription
      histories, and poor visibility over installment receivables and cash flow.
    challenge: >
      Architect an affordable, high-speed B2B SaaS tailored to retail counter
      workflows without sacrificing engineering rigor. The platform required
      strict multi-tenant data isolation, multi-branch support, and reliable
      migration from legacy desktop databases.
    solution: >
      I engineered PrismaFlow end-to-end as a production-ready SaaS platform. It
      unifies the entire optical retail workflow: clinical prescriptions with
      automatic near-vision calculation, frame and lens sales, printable A4
      installment booklets, expense tracking, and daily alerts for due payments
      and expiring prescriptions.
    features:
      - >
        Smart clinical prescription matrix (OD/OS) with automatic reading power
        calculation from addition values.
      - >
        Point-of-sale workflow linking customers, prescriptions, frames, lenses,
        and custom optical services.
      - >
        In-house installment management with flexible terms, delinquency
        tracking, and branded A4 payment booklets.
      - >
        Actionable daily overview highlighting due installments, scheduled
        expenses, birthdays, and expired prescriptions.
      - |
        Product, brand, and service catalog with real-time inventory tracking.
      - >
        Accounts payable and receivable with clear financial indicators for
        daily cash flow monitoring.
      - >
        Multi-tenant and multi-branch architecture providing isolated
        environments for every business.
      - >
        Role-based access control (RBAC) and operation audit logs for full data
        traceability.
    results:
      - >
        Two real optical businesses running daily operations in production on
        isolated environments.
      - >
        Over 7,500 customer records and histories migrated from legacy systems
        with full referential integrity.
      - >
        Elimination of parallel paper tracking and faster counter checkout and
        daily cash reconciliation.
      - >
        Higher repeat sales driven by automated alerts for expiring customer
        prescriptions.
      - >
        Scalable SaaS foundation ready to onboard new businesses with lean
        infrastructure overhead.
    role: >
      End-to-end product architect and sole developer, taking PrismaFlow from
      initial domain modeling to production deployment. Led backend and frontend
      engineering, financial business rules, security, legacy database migration
      pipelines, and continuous validation with real store operators.
    architecture: >
      Backend built with Node.js, Express, and TypeScript using Prisma ORM and
      MySQL, organized into domain-driven modules (routes, controllers,
      services, repositories, and DTOs). Features strict multi-tenant isolation,
      multi-branch scoping, stateless JWT authentication, granular RBAC, schema
      validation, and audit trails. On the frontend, a modular React
      architecture delivers fast load times, mobile-first responsiveness, and
      clean maintainability.
    challenges:
      - >
        Enforcing strict data isolation across multiple businesses on shared
        infrastructure. Implemented tenant-scoped data access across all service
        and repository layers.
      - >
        Supporting multi-location optical chains with distinct staff roles.
        Designed a multi-branch model integrated with RBAC to restrict
        visibility and actions by branch and role.
      - >
        Migrating thousands of legacy desktop records without breaking data
        relationships. Built custom ETL scripts with old-to-new key mapping to
        preserve links across customers, prescriptions, and sales.
      - >
        Maintaining financial accuracy across sales, installments, and cash
        entries. Engineered transactional domain services backed by operation
        audit logs.
      - >
        Delivering rich business capabilities without UI clutter. Designed
        guided, mobile-first workflows optimized for speed at the sales counter.
highlight:
  pt:
    outcome: >
      SaaS B2B multi-empresa em produção real, substituindo sistemas legados e
      centralizando mais de 7.500 clientes.
    metrics:
      - value: "2"
        label: empresas reais operando em produção
      - value: 7.500+
        label: clientes migrados e ativos na base
  en:
    outcome: >
      Production-grade multi-tenant B2B SaaS replacing legacy software and
      centralizing over 7,500 customer records.
    metrics:
      - value: "2"
        label: real businesses running in production
      - value: 7,500+
        label: active customer records migrated
status: live
featured: true
published: true
stack:
  - Node.js
  - Express
  - TypeScript
  - Prisma ORM
  - MySQL
  - React
  - JWT
startDate: 01-06-2025
launchDate: 20-10-2025
thumb:
  desktop: /uploads/prismaflow-capa.png
  mobile: /uploads/prismaflow-capa-mobile.png
links:
  liveUrl: https://prismaflow.vercel.app/
gallery: []
video:
  src: https://pub-a7e90950960f409c954c1a6a936cb460.r2.dev/prismaflow-demo.mp4
  poster: /uploads/prismaflow-capa.png
---
