// Single source of truth for the site and the CV PDFs (EN / PT / ES).

export const SITE_URL = 'https://oeduardokvn.vercel.app';

export const person = {
  name: 'Eduardo Kevin',
  handle: 'oeduardokvn',
  email: 'oeduardokevin@gmail.com',
  phoneDisplay: '+55 31 99616-2135',
  phoneE164: '+5531996162135',
  whatsapp: 'https://wa.me/5531996162135',
  linkedin: 'https://www.linkedin.com/in/eduardo-kevin/',
  github: 'https://github.com/oeduardokevin',
  instagram: 'https://www.instagram.com/oeduardokvn/',
  festcore: 'https://festcore.com.br',
};

const gh = (repo) => `https://github.com/oeduardokevin/${repo}`;

// Project metadata shared by every language.
export const projectMeta = [
  { id: 'festcore', name: 'FestCore CRM', repo: gh('festcore'), live: 'https://festcore.com.br', featured: true,
    stack: ['React', 'TypeScript', 'Supabase', 'Multi-tenant', 'AI agents'] },
  { id: 'lamonie', name: 'Espaço Lamoniê', repo: gh('espacolamonie'),
    stack: ['React', 'TypeScript', 'Supabase', 'Pix & cards', 'AI'] },
  { id: 'maljj', name: 'Espaço Maljj', repo: gh('espaco-maljj'),
    stack: ['React', 'TypeScript', 'Supabase', 'PWA'] },
  { id: 'movacar', name: 'Movacar', repo: gh('movacar'),
    stack: ['PWA', 'Supabase', 'Mercado Pago', 'Subscriptions'] },
  { id: 'finora', name: 'Finora', repo: gh('finora'),
    stack: ['React', 'TypeScript', 'Supabase', 'PWA'] },
  { id: 'fitlevup', name: 'FitLevup', repo: gh('fitlevup'),
    stack: ['JavaScript', 'Supabase', 'OpenAI', 'Gamification'] },
];

export const i18n = {
  en: {
    lang: 'en', htmlLang: 'en', ogLocale: 'en_US', path: '/',
    label: 'EN',
    title: 'Eduardo Kevin (oeduardokvn) | CRM Solutions Developer · AI & Automation',
    description: 'Eduardo Kevin (oeduardokvn) is a CRM solutions developer from Belo Horizonte, Brazil, building SaaS platforms, business automation and AI agents. Founder of FestCore CRM.',
    nav: { about: 'About', experience: 'Experience', projects: 'Projects', skills: 'Skills', contact: 'Contact' },
    hero: {
      status: 'Available for new projects',
      scroll: 'Scroll',
      chipA: 'Founder · FestCore CRM',
      chipB: 'AI agents & automation',
      hello: "Hi, I'm",
      role: 'CRM Solutions Developer · AI & Automation',
      lead: 'I build CRM and SaaS platforms, business automations and AI agents that help companies sell more and serve their customers better.',
      location: 'Belo Horizonte, Brazil · Open to remote work',
      ctaProjects: 'View projects', ctaCv: 'Download CV', ctaContact: 'Get in touch',
    },
    about: {
      title: 'About me',
      kicker: 'Who I am',
      paragraphs: [
        'Hands-on experience with CRM, SaaS, business automation and systems integration projects. I design digital solutions for sales management and customer service, combining technology, artificial intelligence and a real background in sales and customer relationships.',
        'I founded <strong>FestCore CRM</strong>, a multi-tenant platform for event venues, and <strong>Aveno</strong>, which builds websites and admin dashboards for the real estate market. I am currently expanding my knowledge of the Salesforce ecosystem.',
      ],
      stats: [
        { value: '7', label: 'digital products built' },
        { value: '2', label: 'companies founded' },
        { value: '3', label: 'AI certifications' },
      ],
    },
    experience: {
      title: 'Experience', kicker: 'Career',
      items: [
        { org: 'FestCore CRM', role: 'Founder & CRM Solutions Developer', period: '2026 – Present', link: 'https://festcore.com.br',
          bullets: [
            'Building a SaaS platform for event venues with scheduling, bookings, digital contracts and financial workflows.',
            'Automating sales workflows, integrating APIs and developing AI agents that support business processes.',
          ] },
        { org: 'Aveno', role: 'Founder & Digital Solutions Developer', period: '2026 – Present',
          bullets: [
            'Developing websites and admin dashboards for the real estate market, focused on property management and integrated customer channels.',
          ] },
        { org: 'Espaço Lamoniê', role: 'Systems Development & Sales Management', period: '',
          bullets: [
            'Built a management solution with an integrated website, bookings, contracts and payments via credit card and Pix.',
            'Customer service, sales follow-up and digitalization of operational processes.',
          ] },
        { org: 'São Luiz Imóveis', role: 'Property Acquisition, Sales & Customer Service', period: 'Mar 2025 – Feb 2026',
          bullets: [
            'Property prospecting and acquisition, customer service, negotiation and management of sales opportunities.',
          ] },
      ],
    },
    projects: {
      title: 'Projects', kicker: 'Portfolio',
      more: 'Everything else lives on GitHub',
      moreText: 'Source code, READMEs and commit history of every project.',
      moreCta: 'Open GitHub',
      intro: 'Products I designed and built end to end, from database and business rules to interface and deployment.',
      code: 'Code', live: 'Live site', featured: 'Featured',
      items: {
        festcore: 'Multi-tenant SaaS CRM for event venues: leads, scheduling, digital contracts, recurring billing, finance and a public booking portal per company.',
        lamonie: 'CRM and website for an event venue: prospecting pipeline, quotes, digital contracts, finance, referral program and an AI assistant.',
        maljj: 'Booking and management platform for an event venue: public website, online reservations, digital contracts and an admin dashboard.',
        movacar: 'Website and PWA for at-home car washing: step-by-step booking, live service tracking with before/after photos and monthly plans.',
        finora: 'Personal finance app designed for people with variable income: cash flow, goals and spending insights.',
        fitlevup: 'Gamified training, nutrition and body-progress app with XP, social features and an AI coach. Offline-first PWA.',
      },
    },
    skills: {
      title: 'Skills', kicker: 'Toolbox',
      groups: [
        { name: 'CRM & SaaS', items: ['CRM platforms', 'Multi-tenant SaaS', 'Sales pipelines', 'Commercial KPIs'] },
        { name: 'AI', items: ['Generative AI', 'AI agents', 'Prompt engineering', 'OpenAI & Claude APIs'] },
        { name: 'Automation & Integrations', items: ['Process automation', 'REST APIs', 'Payments (Pix, cards, Mercado Pago)', 'Webhooks'] },
        { name: 'Data', items: ['SQL', 'PostgreSQL', 'Supabase', 'Row Level Security'] },
        { name: 'Web & Deploy', items: ['React', 'TypeScript', 'Tailwind CSS', 'PWA', 'Vercel', 'Git & GitHub'] },
      ],
    },
    certs: {
      title: 'Certifications', kicker: 'Learning',
      items: [
        { issuer: 'Anthropic', name: 'Claude 101' },
        { issuer: 'Anthropic', name: 'AI Fluency: Framework & Foundations' },
        { issuer: 'Microsoft', name: 'AI Concepts for Developers and Technology Professionals' },
      ],
      eduTitle: 'Education & languages',
      education: 'High school diploma',
      languages: [
        { name: 'Portuguese', level: 'Native' },
        { name: 'English', level: 'Intermediate' },
      ],
    },
    contact: {
      title: "Let's work together", kicker: 'Contact',
      text: 'Looking for someone to build or automate your CRM, sales process or SaaS product? Send me a message.',
      whatsappText: "Hi Eduardo! I found your portfolio and I'd like to talk.",
    },
    footer: 'Built and designed by Eduardo Kevin.',
    cvFile: '/cv/Eduardo-Kevin-CV-EN.pdf',
    cv: { summary: 'Professional summary', experience: 'Experience & projects', skills: 'Technical skills', certs: 'Certifications', edu: 'Education & languages', remote: 'Open to remote work', projects: 'Selected projects' },
  },

  pt: {
    lang: 'pt', htmlLang: 'pt-BR', ogLocale: 'pt_BR', path: '/pt/',
    label: 'PT',
    title: 'Eduardo Kevin (oeduardokvn) | Desenvolvedor de Soluções CRM · IA e Automação',
    description: 'Eduardo Kevin (oeduardokvn) é desenvolvedor de soluções CRM em Belo Horizonte, criando plataformas SaaS, automação empresarial e agentes de IA. Fundador do FestCore CRM.',
    nav: { about: 'Sobre', experience: 'Experiência', projects: 'Projetos', skills: 'Habilidades', contact: 'Contato' },
    hero: {
      status: 'Disponível para novos projetos',
      scroll: 'Role',
      chipA: 'Fundador · FestCore CRM',
      chipB: 'Agentes de IA e automação',
      hello: 'Olá, eu sou',
      role: 'Desenvolvedor de Soluções CRM · IA e Automação',
      lead: 'Crio plataformas CRM e SaaS, automações empresariais e agentes de IA que ajudam empresas a vender mais e atender melhor seus clientes.',
      location: 'Belo Horizonte, MG · Disponível para trabalho remoto',
      ctaProjects: 'Ver projetos', ctaCv: 'Baixar currículo', ctaContact: 'Fale comigo',
    },
    about: {
      title: 'Sobre mim',
      kicker: 'Quem sou',
      paragraphs: [
        'Experiência prática em projetos de CRM, SaaS, automação empresarial e integração de sistemas. Desenvolvo soluções digitais voltadas à gestão comercial e ao atendimento, combinando tecnologia, inteligência artificial e experiência real em vendas e relacionamento com clientes.',
        'Fundei o <strong>FestCore CRM</strong>, plataforma multiempresa para espaços de eventos, e a <strong>Aveno</strong>, que cria sites e painéis administrativos para o mercado imobiliário. Atualmente amplio meus conhecimentos no ecossistema Salesforce.',
      ],
      stats: [
        { value: '7', label: 'produtos digitais criados' },
        { value: '2', label: 'empresas fundadas' },
        { value: '3', label: 'certificações em IA' },
      ],
    },
    experience: {
      title: 'Experiência', kicker: 'Carreira',
      items: [
        { org: 'FestCore CRM', role: 'Fundador e desenvolvedor de soluções CRM', period: '2026 – atual', link: 'https://festcore.com.br',
          bullets: [
            'Desenvolvimento de plataforma SaaS para gestão de espaços de eventos, com agenda, reservas, contratos digitais e processos financeiros.',
            'Automação de fluxos comerciais, integração de APIs e desenvolvimento de agentes de IA para apoiar processos de negócio.',
          ] },
        { org: 'Aveno', role: 'Fundador e desenvolvedor de soluções digitais', period: '2026 – atual',
          bullets: [
            'Desenvolvimento de sites e painéis administrativos para o mercado imobiliário, com foco em gestão de imóveis e integração de canais de atendimento.',
          ] },
        { org: 'Espaço Lamoniê', role: 'Desenvolvimento de sistemas e gestão comercial', period: '',
          bullets: [
            'Desenvolvimento de solução de gestão com site integrado, reservas, contratos e pagamentos via cartão de crédito e Pix.',
            'Atendimento ao cliente, acompanhamento comercial e digitalização de processos operacionais.',
          ] },
        { org: 'São Luiz Imóveis', role: 'Captação, vendas e atendimento', period: 'mar 2025 – fev 2026',
          bullets: [
            'Prospecção e captação de imóveis, atendimento ao cliente, negociação e acompanhamento de oportunidades comerciais.',
          ] },
      ],
    },
    projects: {
      title: 'Projetos', kicker: 'Portfólio',
      more: 'O resto está no GitHub',
      moreText: 'Código-fonte, READMEs e histórico de commits de cada projeto.',
      moreCta: 'Abrir GitHub',
      intro: 'Produtos que idealizei e construí de ponta a ponta, do banco de dados e regras de negócio à interface e ao deploy.',
      code: 'Código', live: 'Site no ar', featured: 'Destaque',
      items: {
        festcore: 'CRM SaaS multiempresa para espaços de eventos: leads, agenda, contratos digitais, cobrança recorrente, financeiro e portal público de reservas por empresa.',
        lamonie: 'CRM e site para espaço de eventos: funil de prospecção, orçamentos, contratos digitais, financeiro, programa de indicações e assistente de IA.',
        maljj: 'Plataforma de reservas e gestão para espaço de eventos: site público, reservas online, contratos digitais e painel administrativo.',
        movacar: 'Site e PWA de lavagem automotiva a domicílio: agendamento em etapas, acompanhamento ao vivo com fotos antes/depois e planos mensais.',
        finora: 'App de finanças pessoais pensado para quem tem renda variável: fluxo de caixa, metas e análise de gastos.',
        fitlevup: 'App gamificado de treino, dieta e evolução corporal com XP, recursos sociais e coach de IA. PWA offline-first.',
      },
    },
    skills: {
      title: 'Habilidades', kicker: 'Ferramentas',
      groups: [
        { name: 'CRM e SaaS', items: ['Plataformas CRM', 'SaaS multiempresa', 'Funis de vendas', 'Indicadores comerciais'] },
        { name: 'IA', items: ['IA generativa', 'Agentes de IA', 'Engenharia de prompts', 'APIs OpenAI e Claude'] },
        { name: 'Automação e integrações', items: ['Automação de processos', 'APIs REST', 'Pagamentos (Pix, cartão, Mercado Pago)', 'Webhooks'] },
        { name: 'Dados', items: ['SQL', 'PostgreSQL', 'Supabase', 'Row Level Security'] },
        { name: 'Web e deploy', items: ['React', 'TypeScript', 'Tailwind CSS', 'PWA', 'Vercel', 'Git e GitHub'] },
      ],
    },
    certs: {
      title: 'Certificações', kicker: 'Aprendizado',
      items: [
        { issuer: 'Anthropic', name: 'Claude 101' },
        { issuer: 'Anthropic', name: 'AI Fluency: Framework & Foundations' },
        { issuer: 'Microsoft', name: 'AI Concepts for Developers and Technology Professionals' },
      ],
      eduTitle: 'Formação e idiomas',
      education: 'Ensino médio completo',
      languages: [
        { name: 'Português', level: 'Nativo' },
        { name: 'Inglês', level: 'Intermediário' },
      ],
    },
    contact: {
      title: 'Vamos trabalhar juntos', kicker: 'Contato',
      text: 'Precisa de alguém para criar ou automatizar seu CRM, processo comercial ou produto SaaS? Me mande uma mensagem.',
      whatsappText: 'Olá, Eduardo! Vi seu portfólio e gostaria de conversar.',
    },
    footer: 'Desenvolvido e projetado por Eduardo Kevin.',
    cvFile: '/cv/Eduardo-Kevin-CV-PT.pdf',
    cv: { summary: 'Resumo profissional', experience: 'Experiência e projetos', skills: 'Conhecimentos técnicos', certs: 'Certificações', edu: 'Formação e idiomas', remote: 'Disponível para trabalho remoto', projects: 'Projetos selecionados' },
  },

  es: {
    lang: 'es', htmlLang: 'es', ogLocale: 'es_ES', path: '/es/',
    label: 'ES',
    title: 'Eduardo Kevin (oeduardokvn) | Desarrollador de Soluciones CRM · IA y Automatización',
    description: 'Eduardo Kevin (oeduardokvn) es desarrollador de soluciones CRM en Belo Horizonte, Brasil, creando plataformas SaaS, automatización empresarial y agentes de IA. Fundador de FestCore CRM.',
    nav: { about: 'Sobre mí', experience: 'Experiencia', projects: 'Proyectos', skills: 'Habilidades', contact: 'Contacto' },
    hero: {
      status: 'Disponible para nuevos proyectos',
      scroll: 'Desliza',
      chipA: 'Fundador · FestCore CRM',
      chipB: 'Agentes de IA y automatización',
      hello: 'Hola, soy',
      role: 'Desarrollador de Soluciones CRM · IA y Automatización',
      lead: 'Creo plataformas CRM y SaaS, automatizaciones empresariales y agentes de IA que ayudan a las empresas a vender más y atender mejor a sus clientes.',
      location: 'Belo Horizonte, Brasil · Disponible para trabajo remoto',
      ctaProjects: 'Ver proyectos', ctaCv: 'Descargar CV', ctaContact: 'Contáctame',
    },
    about: {
      title: 'Sobre mí',
      kicker: 'Quién soy',
      paragraphs: [
        'Experiencia práctica en proyectos de CRM, SaaS, automatización empresarial e integración de sistemas. Desarrollo soluciones digitales para la gestión comercial y la atención al cliente, combinando tecnología, inteligencia artificial y experiencia real en ventas y relación con clientes.',
        'Fundé <strong>FestCore CRM</strong>, una plataforma multiempresa para salones de eventos, y <strong>Aveno</strong>, que crea sitios web y paneles administrativos para el mercado inmobiliario. Actualmente amplío mis conocimientos en el ecosistema Salesforce.',
      ],
      stats: [
        { value: '7', label: 'productos digitales creados' },
        { value: '2', label: 'empresas fundadas' },
        { value: '3', label: 'certificaciones en IA' },
      ],
    },
    experience: {
      title: 'Experiencia', kicker: 'Trayectoria',
      items: [
        { org: 'FestCore CRM', role: 'Fundador y desarrollador de soluciones CRM', period: '2026 – actualidad', link: 'https://festcore.com.br',
          bullets: [
            'Desarrollo de una plataforma SaaS para la gestión de salones de eventos, con agenda, reservas, contratos digitales y procesos financieros.',
            'Automatización de flujos comerciales, integración de APIs y desarrollo de agentes de IA para apoyar procesos de negocio.',
          ] },
        { org: 'Aveno', role: 'Fundador y desarrollador de soluciones digitales', period: '2026 – actualidad',
          bullets: [
            'Desarrollo de sitios web y paneles administrativos para el mercado inmobiliario, con foco en la gestión de inmuebles y la integración de canales de atención.',
          ] },
        { org: 'Espaço Lamoniê', role: 'Desarrollo de sistemas y gestión comercial', period: '',
          bullets: [
            'Desarrollo de una solución de gestión con sitio web integrado, reservas, contratos y pagos con tarjeta de crédito y Pix.',
            'Atención al cliente, seguimiento comercial y digitalización de procesos operativos.',
          ] },
        { org: 'São Luiz Imóveis', role: 'Captación, ventas y atención al cliente', period: 'mar 2025 – feb 2026',
          bullets: [
            'Prospección y captación de inmuebles, atención al cliente, negociación y seguimiento de oportunidades comerciales.',
          ] },
      ],
    },
    projects: {
      title: 'Proyectos', kicker: 'Portafolio',
      more: 'Todo lo demás está en GitHub',
      moreText: 'Código fuente, READMEs e historial de commits de cada proyecto.',
      moreCta: 'Abrir GitHub',
      intro: 'Productos que ideé y construí de principio a fin, desde la base de datos y las reglas de negocio hasta la interfaz y el despliegue.',
      code: 'Código', live: 'Sitio en vivo', featured: 'Destacado',
      items: {
        festcore: 'CRM SaaS multiempresa para salones de eventos: leads, agenda, contratos digitales, cobro recurrente, finanzas y portal público de reservas por empresa.',
        lamonie: 'CRM y sitio web para un salón de eventos: embudo de prospección, presupuestos, contratos digitales, finanzas, programa de referidos y asistente de IA.',
        maljj: 'Plataforma de reservas y gestión para un salón de eventos: sitio público, reservas en línea, contratos digitales y panel administrativo.',
        movacar: 'Sitio web y PWA de lavado de autos a domicilio: reserva por etapas, seguimiento en vivo con fotos de antes/después y planes mensuales.',
        finora: 'App de finanzas personales pensada para personas con ingresos variables: flujo de caja, metas y análisis de gastos.',
        fitlevup: 'App gamificada de entrenamiento, dieta y progreso corporal con XP, funciones sociales y coach de IA. PWA offline-first.',
      },
    },
    skills: {
      title: 'Habilidades', kicker: 'Herramientas',
      groups: [
        { name: 'CRM y SaaS', items: ['Plataformas CRM', 'SaaS multiempresa', 'Embudos de ventas', 'Indicadores comerciales'] },
        { name: 'IA', items: ['IA generativa', 'Agentes de IA', 'Ingeniería de prompts', 'APIs de OpenAI y Claude'] },
        { name: 'Automatización e integraciones', items: ['Automatización de procesos', 'APIs REST', 'Pagos (Pix, tarjetas, Mercado Pago)', 'Webhooks'] },
        { name: 'Datos', items: ['SQL', 'PostgreSQL', 'Supabase', 'Row Level Security'] },
        { name: 'Web y despliegue', items: ['React', 'TypeScript', 'Tailwind CSS', 'PWA', 'Vercel', 'Git y GitHub'] },
      ],
    },
    certs: {
      title: 'Certificaciones', kicker: 'Aprendizaje',
      items: [
        { issuer: 'Anthropic', name: 'Claude 101' },
        { issuer: 'Anthropic', name: 'AI Fluency: Framework & Foundations' },
        { issuer: 'Microsoft', name: 'AI Concepts for Developers and Technology Professionals' },
      ],
      eduTitle: 'Formación e idiomas',
      education: 'Educación secundaria completa',
      languages: [
        { name: 'Portugués', level: 'Nativo' },
        { name: 'Inglés', level: 'Intermedio' },
      ],
    },
    contact: {
      title: 'Trabajemos juntos', kicker: 'Contacto',
      text: '¿Buscas a alguien para crear o automatizar tu CRM, tu proceso comercial o tu producto SaaS? Envíame un mensaje.',
      whatsappText: '¡Hola, Eduardo! Vi tu portafolio y me gustaría conversar.',
    },
    footer: 'Diseñado y desarrollado por Eduardo Kevin.',
    cvFile: '/cv/Eduardo-Kevin-CV-ES.pdf',
    cv: { summary: 'Resumen profesional', experience: 'Experiencia y proyectos', skills: 'Conocimientos técnicos', certs: 'Certificaciones', edu: 'Formación e idiomas', remote: 'Disponible para trabajo remoto', projects: 'Proyectos seleccionados' },
  },
};

export const LANGS = ['en', 'pt', 'es'];
