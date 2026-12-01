import heroOperationsImage from '../assets/images/hero_stech_operations_1795799361936.jpg';
import teamCleanImage from '../assets/images/why_choose_stech_team_clean_1795799815806.jpg';
import serviceFiberImage from '../assets/images/service_fiber_network_1795795178165.jpg';
import serviceSolarImage from '../assets/images/service_solar_energy_1795795178225.jpg';
import serviceSecurityImage from '../assets/images/service_security_cctv_1795795180700.jpg';
import serviceCloudImage from '../assets/images/service_cloud_software_1795795481843.jpg';
import serviceSupplyImage from '../assets/images/service_supply_logistics_1795795482939.jpg';
import serviceDashcamGpsImage from '../assets/images/service_dashcam_gps_1795928095207.jpg';

export type Language = 'en' | 'pt';

export interface RegistrationRecord {
  label: string;
  value: string;
}

export interface ServiceDivision {
  id: string;
  index: string;
  title: string;
  summary: string;
  deliverables: string[];
  imageUrl: string;
  imageAlt: string;
}

export type CatalogFilter =
  | 'all'
  | 'scm'
  | 'cloud-software'
  | 'infrastructure';

export interface CatalogItem {
  id: string;
  code: string;
  name: string;
  category: Exclude<CatalogFilter, 'all'>;
  categoryLabel: string;
  summary: string;
  leadTime: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  specialty: string;
}

export interface AdvantagePillar {
  index: string;
  title: string;
  description: string;
}

export interface SustainabilityGoal {
  sdgNumber: string;
  title: string;
  alignment: string;
}

export interface DeliveryStep {
  step: string;
  title: string;
  detail: string;
}

export interface SectorItem {
  index: string;
  title: string;
  detail: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const HERO_IMAGE = heroOperationsImage;
export const TEAM_IMAGE = teamCleanImage;
export const COMPANY_LOGO = `${import.meta.env.BASE_URL}assets/aistudio/sadam_logo_b513d1a2.jpeg`;

export const COMPANY_INFO = {
  legalName: 'STech Global, LDA',
  shortName: 'STech Global',
  nuit: '401847405',
  nuel: '105057767',
  licenseNo: '6768/02/01/PS/2024',
  registrationDate: '03/10/2025',
  address: {
    en: 'Avenida Marginal, Prédio Flávio SOS, City of Pemba',
    pt: 'Avenida Marginal, Prédio Flávio SOS, Cidade de Pemba',
  },
  province: 'Cabo Delgado, Mozambique',
  provincePt: 'Cabo Delgado, Moçambique',
  email: 'info@stech-global.com',
  salesEmail: 'sales@stech-global.com',
  phone: '+258 842879960 / 843936212',
  phones: ['+258 842879960', '+258 843936212'],
  hours: {
    en: 'Mon–Fri, 08:00–17:30',
    pt: 'Seg–Sex, 08:00–17:30',
  },
};

export const UI_COPY = {
  en: {
    nav: {
      home: 'Home',
      about: 'About',
      services: 'Services',
      whyChooseUs: 'Why Choose Us',
      contact: 'Contact',
      ctaShort: 'Request a Quote',
      ctaFull: 'Request a Quote / Get a Proposal',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
      languageLabel: 'Language',
    },
    hero: {
      location: 'Pemba, Cabo Delgado',
      headline: 'Reliable IT, Solar Power, Security & Supply in Pemba.',
      subtitle:
        'We build fiber networks, solar backup power, and CCTV security, manage cloud software, and supply certified equipment across Cabo Delgado.',
      primaryCta: 'Request a Quote / Get a Proposal',
      secondaryCta: 'Explore Services',
      imageAlt: 'STech Global server racks, fiber cabling, and engineers in Pemba',
      operationsTitle: 'Pemba Operations Center · Cabo Delgado',
    },
    about: {
      eyebrow: 'About Us',
      headline: 'One Local Partner for Technology, Power & Supply',
      description:
        'Based in Pemba, STech Global, LDA helps companies, NGOs, and public institutions run reliably—combining physical network and solar installations with managed cloud, custom software, and licensed SCM supply.',
      ctaServices: 'See Our Services',
      ctaLicensing: 'View Licensing Data',
    },
    services: {
      eyebrow: 'Our Services',
      headline: 'Practical Technology, Power & Supply Services',
      description:
        'Six core services tailored to your project—from cabling, solar power, and fleet GPS tracking to cloud software and supply.',
      swipeHint: 'Swipe or scroll',
      includeBtn: 'Include in Proposal',
      addedBtn: 'Added to Proposal',
    },
    catalog: {
      eyebrow: 'Supply & Packages',
      headline: 'SCM Supply Codes & Ready-to-Deploy Packages',
      description:
        'Select any code or package to include in your quote.',
      goToForm: 'Request Quote',
      searchPlaceholder: 'Search code or item...',
      emptyState: 'No matching items found.',
      showAll: 'Show All',
      colCode: 'ID / Code',
      colCategory: 'Category & Summary',
      colDelivery: 'Delivery',
      colSelect: 'Select',
      addBtn: 'Add',
      addMobileBtn: 'Add to Proposal',
      addedBtn: 'Added',
      tabs: {
        all: 'All',
        scm: 'SCM Supply',
        'cloud-software': 'Cloud & Software',
        infrastructure: 'Infrastructure',
      },
    },
    whyChoose: {
      eyebrow: 'Why Choose STech Global, LDA',
      headline: 'Local Experience & Reliable Execution',
      description:
        'Our Pemba team delivers clear communication, safe field work, and dependable after-sales support.',
      teamTitle: 'Our Technical Leads',
      teamImageAlt: 'STech Global technical team inspecting server and power racks',
    },
    sustainability: {
      eyebrow: '2030 Sustainability Agenda',
      headline: 'Aligned with UN Sustainable Development Goals',
      description:
        'We pair clean solar energy and modern infrastructure with safe working conditions and community security.',
    },
    delivery: {
      eyebrow: 'How We Deliver & Coverage',
      headline: 'Clear Process Across Pemba & Cabo Delgado',
      description:
        'From first site visit to after-sales maintenance, every step is documented and delivered on schedule.',
      coverageLabel: 'Coverage Areas',
      coverageAreas:
        'Pemba City · Palma · Mocímboa da Praia · Montepuez · Macomia · Chiúre',
      sectorsTitle: 'Who We Serve',
      faqTitle: 'Common Questions',
    },
    contact: {
      eyebrow: 'Contact & Procurement',
      headline: 'Reach Our Pemba Team',
      description:
        'Contact us directly for project inquiries, site visits, or formal vendor onboarding.',
      registryTitle: 'Vendor & Licensing Credentials',
      registrySubtitle: 'NUIT, NUEL & Alvará for tenders & onboarding',
      copyBtn: 'Copy Details',
      copiedBtn: 'Copied',
      formEyebrow: 'Commercial & Engineering Desk',
      formHeadline: 'Request a Quote / Get a Proposal',
      formDescription:
        'Tell us what you need and our Pemba team will prepare a clear quote or custom project proposal.',
      selectedLabel: 'Selected Services & Items',
      clearBtn: 'Clear',
      emptyScope:
        'Optional: pick services or SCM items above to attach them to your quote request.',
      nameLabel: 'Your Name *',
      namePlaceholder: 'Full name',
      orgLabel: 'Company / Institution *',
      orgPlaceholder: 'Company name',
      emailLabel: 'Email *',
      emailPlaceholder: 'name@company.co.mz',
      phoneLabel: 'Phone / WhatsApp *',
      deliveryLabel: 'Proposal Delivery',
      deliveryOptions: [
        'Email Written Proposal',
        'On-Site Visit in Pemba',
        'Online Proposal Review',
      ],
      dateLabel: 'Target Date *',
      notesLabel: 'Project Details',
      notesPlaceholder:
        'Briefly share your site location, timeline, or equipment quantities...',
      submitBtn: 'Request a Quote / Get a Proposal',
      submittingBtn: 'Sending Request...',
      submitError:
        'Could not send your request right now. Please try again or reach us directly at info@stech-global.com or +258 842879960.',
      permissionDeniedError:
        'Quote submissions are currently paused or unavailable. Please contact us directly at info@stech-global.com or +258 842879960.',
      intakePausedTitle: 'Online Quote Intake Paused',
      intakePausedBody:
        'Online proposal submissions are temporarily paused. Please reach our Pemba team directly by phone or email for immediate assistance.',
      errName: 'Please enter your name.',
      errOrg: 'Please enter your company or organization.',
      errEmail: 'Please enter a valid email address.',
      errPhone: 'Please enter a valid phone number.',
      errDate: 'Please choose a preferred date.',
      receiptTitle: 'Proposal Request Sent',
      receiptThanks: 'Thank you,',
      receiptBody1: 'We have logged your request for',
      receiptBody2: 'targeting',
      receiptBody3: 'and will reply to',
      receiptItems: 'Included Items:',
      receiptReset: 'Submit Another Request',
    },
    footer: {
      tagline:
        'Fiber networks, solar power, CCTV security, cloud software, and licensed supply in Pemba.',
      officeTitle: 'Pemba Office',
      menuTitle: 'Menu',
      rights: 'All rights reserved.',
      region: 'Pemba, Cabo Delgado · Mozambique',
      backToTop: 'Scroll back to top',
    },
  },
  pt: {
    nav: {
      home: 'Início',
      about: 'Sobre',
      services: 'Serviços',
      whyChooseUs: 'Por que Escolher-nos',
      contact: 'Contacto',
      ctaShort: 'Pedir Cotação',
      ctaFull: 'Pedir Cotação / Proposta',
      openMenu: 'Abrir menu',
      closeMenu: 'Fechar menu',
      languageLabel: 'Idioma',
    },
    hero: {
      location: 'Pemba, Cabo Delgado',
      headline: 'Redes, Energia Solar, Segurança e Fornecimento em Pemba.',
      subtitle:
        'Instalamos fibra óptica, energia solar e sistemas CCTV, gerimos soluções Cloud e software à medida, e fornecemos equipamentos certificados em Cabo Delgado.',
      primaryCta: 'Pedir Cotação / Proposta',
      secondaryCta: 'Ver Serviços',
      imageAlt: 'Bastidores de servidores, cablagem de fibra e técnicos da STech Global em Pemba',
      operationsTitle: 'Centro Operacional de Pemba · Cabo Delgado',
    },
    about: {
      eyebrow: 'Sobre Nós',
      headline: 'Um Parceiro Local para Tecnologia, Energia e Fornecimento',
      description:
        'Sediada em Pemba, a STech Global, LDA apoia empresas, ONGs e instituições públicas a operar com fiabilidade—unindo redes de fibra e energia solar com serviços Cloud, software de gestão e fornecimento licenciado (SCM).',
      ctaServices: 'Conhecer os Serviços',
      ctaLicensing: 'Ver Dados Legais',
    },
    services: {
      eyebrow: 'Nossos Serviços',
      headline: 'Soluções Práticas em Tecnologia, Energia e Logística',
      description:
        'Seis áreas técnicas adaptadas ao seu projecto—da cablagem, energia solar e rastreamento GPS de frotas ao software e fornecimento.',
      swipeHint: 'Deslize para ver',
      includeBtn: 'Incluir na Proposta',
      addedBtn: 'Incluído na Proposta',
    },
    catalog: {
      eyebrow: 'Fornecimento e Pacotes',
      headline: 'Códigos SCM e Pacotes Prontos a Implementar',
      description:
        'Seleccione qualquer código ou pacote para pedir cotação.',
      goToForm: 'Pedir Cotação',
      searchPlaceholder: 'Pesquisar código ou item...',
      emptyState: 'Nenhum item encontrado.',
      showAll: 'Mostrar Todos',
      colCode: 'ID / Código',
      colCategory: 'Categoria e Resumo',
      colDelivery: 'Prazo',
      colSelect: 'Seleccionar',
      addBtn: 'Adicionar',
      addMobileBtn: 'Incluir na Proposta',
      addedBtn: 'Adicionado',
      tabs: {
        all: 'Todos',
        scm: 'Fornecimento SCM',
        'cloud-software': 'Cloud e Software',
        infrastructure: 'Infraestrutura',
      },
    },
    whyChoose: {
      eyebrow: 'Por que Escolher a STech Global, LDA',
      headline: 'Experiência Local e Execução Fiável',
      description:
        'A nossa equipa em Pemba garante comunicação clara, trabalho seguro em campo e assistência técnica contínua.',
      teamTitle: 'Liderança Técnica',
      teamImageAlt: 'Equipa técnica da STech Global em inspecção de servidores e energia solar',
    },
    sustainability: {
      eyebrow: 'Agenda 2030 de Sustentabilidade',
      headline: 'Alinhados com os Objectivos de Desenvolvimento Sustentável',
      description:
        'Combinamos energia solar limpa e infraestruturas modernas com segurança no trabalho e protecção comunitária.',
    },
    delivery: {
      eyebrow: 'Como Trabalhamos e Cobertura',
      headline: 'Processo Claro em Pemba e Cabo Delgado',
      description:
        'Da primeira visita técnica à assistência pós-venda, cada fase é documentada e cumprida no prazo.',
      coverageLabel: 'Zonas de Actuação',
      coverageAreas:
        'Cidade de Pemba · Palma · Mocímboa da Praia · Montepuez · Macomia · Chiúre',
      sectorsTitle: 'Sectores Atendidos',
      faqTitle: 'Perguntas Frequentes',
    },
    contact: {
      eyebrow: 'Contacto e Aquisições',
      headline: 'Fale com a Equipa em Pemba',
      description:
        'Contacte-nos directamente para cotações, visitas técnicas ou registo de fornecedor.',
      registryTitle: 'Credenciais de Fornecedor e Licenciamento',
      registrySubtitle: 'NUIT, NUEL e Alvará para concursos e contratos',
      copyBtn: 'Copiar Dados',
      copiedBtn: 'Copiado',
      formEyebrow: 'Atendimento Comercial e Técnico',
      formHeadline: 'Pedir Cotação / Obter Proposta',
      formDescription:
        'Indique o que necessita e a nossa equipa em Pemba preparará uma cotação ou proposta técnica detalhada.',
      selectedLabel: 'Serviços e Itens Seleccionados',
      clearBtn: 'Limpar',
      emptyScope:
        'Opcional: escolha serviços ou códigos SCM acima para anexar ao seu pedido.',
      nameLabel: 'Seu Nome *',
      namePlaceholder: 'Nome completo',
      orgLabel: 'Empresa / Instituição *',
      orgPlaceholder: 'Nome da organização',
      emailLabel: 'Email *',
      emailPlaceholder: 'nome@empresa.co.mz',
      phoneLabel: 'Telefone / WhatsApp *',
      deliveryLabel: 'Formato da Proposta',
      deliveryOptions: [
        'Envio de Proposta por Email',
        'Visita Técnica ao Local (Pemba)',
        'Apresentação Online da Proposta',
      ],
      dateLabel: 'Data Pretendida *',
      notesLabel: 'Detalhes do Projecto',
      notesPlaceholder:
        'Descreva brevemente o local, prazo pretendido ou quantidades necessárias...',
      submitBtn: 'Pedir Cotação / Proposta',
      submittingBtn: 'A Enviar Pedido...',
      submitError:
        'Não foi possível enviar o pedido neste momento. Tente novamente ou contacte-nos em info@stech-global.com ou +258 842879960.',
      permissionDeniedError:
        'Os pedidos de cotação estão temporariamente pausados ou indisponíveis. Contacte-nos directamente em info@stech-global.com ou +258 842879960.',
      intakePausedTitle: 'Pedidos Online Temporariamente Pausados',
      intakePausedBody:
        'O envio de pedidos online está temporariamente pausado. Contacte directamente a nossa equipa em Pemba por telefone ou email para atendimento imediato.',
      errName: 'Por favor, indique o seu nome.',
      errOrg: 'Por favor, indique a empresa ou instituição.',
      errEmail: 'Por favor, insira um email válido.',
      errPhone: 'Por favor, insira um número de telefone válido.',
      errDate: 'Por favor, seleccione uma data pretendida.',
      receiptTitle: 'Pedido Enviado',
      receiptThanks: 'Obrigado,',
      receiptBody1: 'Registámos o seu pedido de',
      receiptBody2: 'com data prevista para',
      receiptBody3: 'e responderemos para',
      receiptItems: 'Itens Incluídos:',
      receiptReset: 'Enviar Novo Pedido',
    },
    footer: {
      tagline:
        'Redes de fibra, energia solar, CCTV, software Cloud e fornecimento licenciado em Pemba.',
      officeTitle: 'Escritório em Pemba',
      menuTitle: 'Menu',
      rights: 'Todos os direitos reservados.',
      region: 'Pemba, Cabo Delgado · Moçambique',
      backToTop: 'Voltar ao topo',
    },
  },
} as const;

export function getRegistrationData(lang: Language): RegistrationRecord[] {
  if (lang === 'pt') {
    return [
      {label: 'Denominação Social', value: 'STech Global, LDA'},
      {label: 'NUIT', value: '401847405'},
      {label: 'NUEL', value: '105057767'},
      {label: 'Licença / Alvará N.º', value: '6768/02/01/PS/2024'},
      {label: 'Endereço', value: 'Avenida Marginal, Prédio Flávio SOS, Cidade de Pemba'},
    ];
  }
  return [
    {label: 'Company Name', value: 'STech Global, LDA'},
    {label: 'NUIT (Tax ID)', value: '401847405'},
    {label: 'NUEL (Business License)', value: '105057767'},
    {label: 'License No.', value: '6768/02/01/PS/2024'},
    {label: 'Address', value: 'Avenida Marginal, Prédio Flávio SOS, City of Pemba'},
  ];
}

export function getHeroHighlights(lang: Language) {
  if (lang === 'pt') {
    return [
      {
        title: 'Redes e Data Centers',
        detail: 'Instalação de fibra, fusão, testes OTDR e Wi-Fi empresarial.',
      },
      {
        title: 'Energia Solar e Backup',
        detail: 'Painéis solares, geradores, sistemas UPS e manutenção eléctrica.',
      },
      {
        title: 'Cloud e Software à Medida',
        detail: 'Alojamento Cloud, backups, websites e sistemas de gestão.',
      },
      {
        title: 'Fornecimento SCM Licenciado',
        detail: 'Equipamento informático, EPIs, agricultura, escritório e manutenção.',
      },
    ];
  }
  return [
    {
      title: 'Networks & Data Centers',
      detail: 'Fiber installation, splicing, OTDR testing, and office Wi-Fi.',
    },
    {
      title: 'Solar & Backup Power',
      detail: 'Solar panels, generators, UPS units, and electrical upkeep.',
    },
    {
      title: 'Cloud & Custom Software',
      detail: 'Managed cloud hosting, backups, websites, and business apps.',
    },
    {
      title: 'Licensed SCM Supply',
      detail: 'IT gear, PPE, agricultural inputs, office supplies, and repairs.',
    },
  ];
}

export function getAboutFacts(lang: Language) {
  if (lang === 'pt') {
    return [
      {
        index: '01.',
        label: 'Sede Operacional',
        value: COMPANY_INFO.address.pt,
        detail: 'Atendimento directo em Pemba e distritos de Cabo Delgado.',
      },
      {
        index: '02.',
        label: 'Licenciamento Activo',
        value: `Alvará ${COMPANY_INFO.licenseNo}`,
        detail: 'NUIT e NUEL verificados para contratos com empresas e ONGs.',
      },
      {
        index: '03.',
        label: 'Especialidade Técnica',
        value: 'TIC, Energia Solar, Segurança e Software',
        detail: 'Responsabilidade única do levantamento técnico à assistência.',
      },
      {
        index: '04.',
        label: 'Fornecimento SCM',
        value: '5 Categorias Licenciadas',
        detail: 'Informática, EPIs, agricultura, consumíveis e manutenção.',
      },
    ];
  }
  return [
    {
      index: '01.',
      label: 'Headquarters',
      value: COMPANY_INFO.address.en,
      detail: 'Serving Pemba and districts across Cabo Delgado.',
    },
    {
      index: '02.',
      label: 'Licensed & Compliant',
      value: `License ${COMPANY_INFO.licenseNo}`,
      detail: 'Verified NUIT & NUEL for corporate, NGO, and public tenders.',
    },
    {
      index: '03.',
      label: 'Technical Focus',
      value: 'ICT, Solar Energy, Security & Software',
      detail: 'Single-vendor responsibility from site survey to support.',
    },
    {
      index: '04.',
      label: 'Licensed SCM Supply',
      value: '5 Verified Supply Categories',
      detail: 'IT equipment, PPE, agriculture, office supplies & maintenance.',
    },
  ];
}

export function getServices(lang: Language): ServiceDivision[] {
  if (lang === 'pt') {
    return [
      {
        id: 'fiber-networks',
        index: '01.',
        title: 'Soluções de Fibra Óptica e Redes',
        summary:
          'Instalamos e testamos cabos de fibra óptica, implementamos redes LAN/WAN e montamos salas de servidores fiáveis.',
        deliverables: [
          'Instalação de fibra, fusão e certificação OTDR',
          'Cablagem estruturada e Wi-Fi empresarial',
          'Montagem de salas técnicas e Data Centers',
        ],
        imageUrl: serviceFiberImage,
        imageAlt: 'Equipamento de fusão de fibra óptica e certificação OTDR',
      },
      {
        id: 'energy-infrastructure',
        index: '02.',
        title: 'Infraestruturas de Energia',
        summary:
          'Mantemos a sua operação ligada com sistemas solares, geradores de emergência, unidades UPS e manutenção eléctrica.',
        deliverables: [
          'Painéis solares comerciais e bancos de baterias',
          'Instalação de geradores e sistemas UPS',
          'Instalações eléctricas e manutenção preventiva',
        ],
        imageUrl: serviceSolarImage,
        imageAlt: 'Painéis solares comerciais e inversores instalados',
      },
      {
        id: 'electronic-security',
        index: '03.',
        title: 'Segurança Electrónica e CCTV',
        summary:
          'Protegemos equipas e instalações com câmaras CCTV, cercas eléctricas, controlo de acessos e monitorização remota.',
        deliverables: [
          'Videovigilância IP em alta definição (CCTV)',
          'Cercas eléctricas perimetrais e alarmes',
          'Controlo biométrico, cartões e visualização remota',
        ],
        imageUrl: serviceSecurityImage,
        imageAlt: 'Câmara IP comercial e leitor biométrico de acesso',
      },
      {
        id: 'it-cloud-software',
        index: '04.',
        title: 'Serviços de TI, Cloud Gerida e Software',
        summary:
          'Asseguramos suporte técnico diário, servidores Cloud, cópias de segurança, cibersegurança, sistemas de gestão e websites.',
        deliverables: [
          'Soluções Cloud, backups e cibersegurança',
          'Sistemas de gestão à medida e criação de websites',
          'Manutenção informática e suporte contínuo',
        ],
        imageUrl: serviceCloudImage,
        imageAlt: 'Equipa de software e Cloud em monitores duplos',
      },
      {
        id: 'consulting-logistics',
        index: '05.',
        title: 'Consultoria e Logística',
        summary:
          'Orientamos a modernização tecnológica, fornecemos materiais certificados e gerimos o transporte seguro até ao local.',
        deliverables: [
          'Consultoria prática em TI e planeamento técnico',
          'Transporte seguro e manuseamento de equipamentos',
          'Fornecimento nas 5 categorias registadas (SCM)',
        ],
        imageUrl: serviceSupplyImage,
        imageAlt: 'Armazém organizado com equipamentos de TI e EPIs',
      },
      {
        id: 'dashcam-gps-tracking',
        index: '06.',
        title: 'Soluções de Dashcam e Rastreamento GPS',
        summary:
          'Equipamos viaturas com câmaras dashcam HD e localizadores GPS em tempo real para acompanhar rotas, reforçar a segurança e proteger a frota.',
        deliverables: [
          'Instalação de dashcams duplas (estrada e cabine)',
          'Rastreamento GPS ao vivo, histórico e cercas virtuais',
          'Alertas de velocidade, controlo de rota e relatórios',
        ],
        imageUrl: serviceDashcamGpsImage,
        imageAlt: 'Dashcam instalada em viatura comercial com sistema de rastreamento GPS',
      },
    ];
  }

  return [
    {
      id: 'fiber-networks',
      index: '01.',
      title: 'Fiber Optic & Network Solutions',
      summary:
        'We install and test fiber optic cables, set up office LAN/WAN networks, and build reliable server rooms.',
      deliverables: [
        'Fiber installation, fusion splicing & OTDR testing',
        'Structured office cabling & enterprise Wi-Fi',
        'Server room & Data Center setup',
      ],
      imageUrl: serviceFiberImage,
      imageAlt: 'Fiber optic fusion splicer and OTDR testing equipment',
    },
    {
      id: 'energy-infrastructure',
      index: '02.',
      title: 'Energy Infrastructure',
      summary:
        'We keep your site powered with solar systems, backup generators, UPS units, and regular electrical maintenance.',
      deliverables: [
        'Commercial solar panels & battery storage',
        'Generator & UPS backup installation',
        'Electrical wiring & routine maintenance',
      ],
      imageUrl: serviceSolarImage,
      imageAlt: 'Commercial solar panels and inverter systems on a rooftop',
    },
    {
      id: 'electronic-security',
      index: '03.',
      title: 'Electronic Security & CCTV',
      summary:
        'We protect your staff and property with CCTV cameras, electric fences, gate access control, and remote monitoring.',
      deliverables: [
        'HD IP video surveillance (CCTV)',
        'Electric perimeter fencing & alarms',
        'Biometric, card access & remote viewing',
      ],
      imageUrl: serviceSecurityImage,
      imageAlt: 'Commercial IP security camera and biometric access panel',
    },
    {
      id: 'it-cloud-software',
      index: '04.',
      title: 'IT Services, Managed Cloud & Software',
      summary:
        'We handle daily IT support, cloud servers, data backups, cybersecurity, custom business software, and websites.',
      deliverables: [
        'Managed cloud hosting, backups & cybersecurity',
        'Custom management systems & company websites',
        'Computer repair & ongoing IT support',
      ],
      imageUrl: serviceCloudImage,
      imageAlt: 'Software and cloud systems team working on monitors',
    },
    {
      id: 'consulting-logistics',
      index: '05.',
      title: 'Consulting & Logistics',
      summary:
        'We guide your IT upgrades, supply certified equipment, and manage safe transport and delivery to your project site.',
      deliverables: [
        'Practical IT & project planning advice',
        'Safe equipment transport & delivery',
        'Supply across 5 registered SCM categories',
      ],
      imageUrl: serviceSupplyImage,
      imageAlt: 'Organized IT equipment and safety gear warehouse',
    },
    {
      id: 'dashcam-gps-tracking',
      index: '06.',
      title: 'Dashcam & GPS Tracking Solutions',
      summary:
        'We equip vehicles with HD dashcams and real-time GPS trackers to monitor routes, improve driver safety, and protect your fleet.',
      deliverables: [
        'Dual-lens road & cabin HD dashcam installation',
        'Live GPS tracking, route history & geofencing',
        'Speed alerts, trip logs & fleet reporting',
      ],
      imageUrl: serviceDashcamGpsImage,
      imageAlt: 'Commercial vehicle dashcam and GPS fleet tracking installation',
    },
  ];
}

export function getCatalogItems(lang: Language): CatalogItem[] {
  if (lang === 'pt') {
    return [
      {
        id: 'scm-001',
        code: 'SCM:45/001/27',
        name: 'Agricultura: Equipamentos e insumos',
        category: 'scm',
        categoryLabel: 'Fornecimento SCM',
        summary: 'Bombas solares, alfaias e insumos certificados.',
        leadTime: '5–14 dias',
      },
      {
        id: 'scm-003',
        code: 'SCM:45/003/27',
        name: 'Equipamento informático e periféricos',
        category: 'scm',
        categoryLabel: 'Fornecimento SCM',
        summary: 'Portáteis, impressoras, monitores, UPS e switches.',
        leadTime: '3–10 dias',
      },
      {
        id: 'scm-002',
        code: 'SCM:45/002/27',
        name: 'Equipamento de protecção individual (EPI)',
        category: 'scm',
        categoryLabel: 'Fornecimento SCM',
        summary: 'Capacetes, botas, luvas e vestuário de segurança.',
        leadTime: '2–7 dias',
      },
      {
        id: 'scm-006',
        code: 'SCM:45/006/27',
        name: 'Serviços de manutenção (Edifícios, Canalização, Electricidade e outros)',
        category: 'scm',
        categoryLabel: 'Fornecimento SCM',
        summary: 'Reparações eléctricas, canalização e edifícios.',
        leadTime: '24–48 h',
      },
      {
        id: 'scm-007',
        code: 'SCM:45/007/27',
        name: 'Consumíveis de escritório e papelaria',
        category: 'scm',
        categoryLabel: 'Fornecimento SCM',
        summary: 'Papel, toners originais e material de arquivo.',
        leadTime: '1–3 dias',
      },
      {
        id: 'sol-cloud',
        code: 'Cloud & Backup',
        name: 'Cloud Gerida e Recuperação de Dados',
        category: 'cloud-software',
        categoryLabel: 'Cloud e Software',
        summary: 'Servidores Cloud, M365, antivírus e backups diários.',
        leadTime: '3–5 dias',
      },
      {
        id: 'sol-erp',
        code: 'Software à Medida',
        name: 'Sistemas de Gestão e Websites',
        category: 'cloud-software',
        categoryLabel: 'Cloud e Software',
        summary: 'Portais de stock/RH e websites empresariais.',
        leadTime: '4–8 sem',
      },
      {
        id: 'sol-fiber-kit',
        code: 'Pacote Integrado',
        name: 'Rede de Fibra e Segurança Solar',
        category: 'infrastructure',
        categoryLabel: 'Infraestrutura',
        summary: 'Fibra OTDR, energia solar e CCTV 24/7.',
        leadTime: '1–3 sem',
      },
      {
        id: 'sol-gps-fleet',
        code: 'Frota e GPS',
        name: 'Kit Dashcam e Localizador GPS para Viaturas',
        category: 'infrastructure',
        categoryLabel: 'Infraestrutura',
        summary: 'Dashcam HD, localizador GPS oculto, alertas e painel de frota.',
        leadTime: '2–5 dias',
      },
    ];
  }

  return [
    {
      id: 'scm-001',
      code: 'SCM:45/001/27',
      name: 'Agriculture: Equipment and inputs',
      category: 'scm',
      categoryLabel: 'SCM Supply',
      summary: 'Irrigation pumps, farm tools & certified inputs.',
      leadTime: '5–14 days',
    },
    {
      id: 'scm-003',
      code: 'SCM:45/003/27',
      name: 'Computer equipment and peripherals',
      category: 'scm',
      categoryLabel: 'SCM Supply',
      summary: 'Laptops, printers, monitors, UPS & network switches.',
      leadTime: '3–10 days',
    },
    {
      id: 'scm-002',
      code: 'SCM:45/002/27',
      name: 'Personal protective equipment',
      category: 'scm',
      categoryLabel: 'SCM Supply',
      summary: 'Hard hats, boots, dielectric gloves & hi-vis gear.',
      leadTime: '2–7 days',
    },
    {
      id: 'scm-006',
      code: 'SCM:45/006/27',
      name: 'Maintenance services (Buildings, Plumbing, Electricity and others)',
      category: 'scm',
      categoryLabel: 'SCM Supply',
      summary: 'Electrical, plumbing & building upkeep.',
      leadTime: '24–48 hrs',
    },
    {
      id: 'scm-007',
      code: 'SCM:45/007/27',
      name: 'Office and stationery consumables',
      category: 'scm',
      categoryLabel: 'SCM Supply',
      summary: 'Copy paper, OEM toners & office supplies.',
      leadTime: '1–3 days',
    },
    {
      id: 'sol-cloud',
      code: 'Cloud & Backup',
      name: 'Managed Cloud & Data Recovery',
      category: 'cloud-software',
      categoryLabel: 'Cloud & Software',
      summary: 'Cloud servers, M365, security & daily backups.',
      leadTime: '3–5 days',
    },
    {
      id: 'sol-erp',
      code: 'Custom Software',
      name: 'Management Systems & Websites',
      category: 'cloud-software',
      categoryLabel: 'Cloud & Software',
      summary: 'Stock, billing & HR apps plus business websites.',
      leadTime: '4–8 wks',
    },
    {
      id: 'sol-fiber-kit',
      code: 'Turnkey IT',
      name: 'Fiber Network & Solar Security Bundle',
      category: 'infrastructure',
      categoryLabel: 'Infrastructure',
      summary: 'OTDR fiber cabling, solar backup & 24/7 CCTV.',
      leadTime: '1–3 wks',
    },
    {
      id: 'sol-gps-fleet',
      code: 'Fleet & GPS',
      name: 'Vehicle Dashcam & Live GPS Tracking Kit',
      category: 'infrastructure',
      categoryLabel: 'Infrastructure',
      summary: 'HD dashcam, hardwired GPS tracker, alerts & fleet dashboard.',
      leadTime: '2–5 days',
    },
  ];
}

export function getTeamMembers(lang: Language): TeamMember[] {
  if (lang === 'pt') {
    return [
      {
        id: 'tm-1',
        name: 'Eng. Sadamo Ali',
        role: 'Redes e Fibra Óptica',
        specialty: 'Fusão de fibra, testes OTDR e salas de servidores',
      },
      {
        id: 'tm-2',
        name: 'Eng. Serafim Junior',
        role: 'Energia e Sistemas Solares',
        specialty: 'Sistemas solares, geradores e energia de reserva UPS',
      },
      {
        id: 'tm-3',
        name: 'Eng. Sualehe Andre',
        role: 'Cloud e Software de Gestão',
        specialty: 'Serviços Cloud, backups e aplicações à medida',
      },
      {
        id: 'tm-4',
        name: 'Lineu',
        role: 'Segurança e Logística SCM',
        specialty: 'CCTV, controlo de acessos e fornecimento SCM',
      },
    ];
  }

  return [
    {
      id: 'tm-1',
      name: 'Eng. Sadamo Ali',
      role: 'Networks & Fiber Lead',
      specialty: 'Fiber splicing, OTDR testing & server rooms',
    },
    {
      id: 'tm-2',
      name: 'Eng. Serafim Junior',
      role: 'Energy & Solar Lead',
      specialty: 'Solar systems, generators & UPS backup power',
    },
    {
      id: 'tm-3',
      name: 'Eng. Sualehe Andre',
      role: 'Cloud & Software Lead',
      specialty: 'Cloud hosting, backups & custom management apps',
    },
    {
      id: 'tm-4',
      name: 'Lineu',
      role: 'Security & Supply Lead',
      specialty: 'CCTV, access control & SCM order fulfillment',
    },
  ];
}

export function getAdvantagePillars(lang: Language): AdvantagePillar[] {
  if (lang === 'pt') {
    return [
      {
        index: '01.',
        title: 'Equipa Técnica Experiente',
        description:
          'Profissionais qualificados e em constante actualização técnica.',
      },
      {
        index: '02.',
        title: 'Qualidade e Pontualidade',
        description:
          'Cumprimento rigoroso dos prazos e verificação técnica antes da entrega.',
      },
      {
        index: '03.',
        title: 'Segurança em Primeiro Lugar',
        description:
          'Protecção rigorosa de pessoas, dados e bens segundo normas internacionais.',
      },
      {
        index: '04.',
        title: 'Soluções Personalizadas',
        description:
          'Projectos desenhados à medida das necessidades reais de cada cliente.',
      },
      {
        index: '05.',
        title: 'Suporte Fiável',
        description:
          'Assistência técnica local em Pemba para manter os sistemas operacionais.',
      },
    ];
  }

  return [
    {
      index: '01.',
      title: 'Experienced Technical Team',
      description:
        'Skilled local technicians and engineers who keep up with modern tools and standards.',
    },
    {
      index: '02.',
      title: 'Quality and Punctuality',
      description:
        'We deliver on time and test every system before handover.',
    },
    {
      index: '03.',
      title: 'Security First',
      description:
        'Strict safety gear on site and strong protection for your data and property.',
    },
    {
      index: '04.',
      title: 'Tailored Solutions',
      description:
        'Every project is sized to fit your exact site needs and budget.',
    },
    {
      index: '05.',
      title: 'Reliable Support',
      description:
        'Fast local assistance in Pemba to keep your systems running smoothly.',
    },
  ];
}

export function getSustainabilityGoals(lang: Language): SustainabilityGoal[] {
  if (lang === 'pt') {
    return [
      {
        sdgNumber: 'ODS 7',
        title: 'Energia Limpa e Acessível',
        alignment:
          'Instalação de sistemas solares e eficiência energética que reduzem o consumo de combustível e emissões.',
      },
      {
        sdgNumber: 'ODS 8',
        title: 'Trabalho Digno e Crescimento',
        alignment:
          'Modernização tecnológica das empresas com um ambiente de trabalho seguro e qualificado.',
      },
      {
        sdgNumber: 'ODS 9',
        title: 'Indústria e Infraestrutura',
        alignment:
          'Desenvolvimento de redes de fibra óptica, Data Centers e ferramentas digitais competitivas.',
      },
      {
        sdgNumber: 'ODS 11',
        title: 'Cidades e Comunidades Seguras',
        alignment:
          'Sistemas de videovigilância e segurança electrónica que reforçam a protecção urbana.',
      },
    ];
  }

  return [
    {
      sdgNumber: 'SDG 7',
      title: 'Clean Energy',
      alignment:
        'Installing solar power and energy-saving systems that cut fuel use and emissions.',
    },
    {
      sdgNumber: 'SDG 8',
      title: 'Decent Work & Growth',
      alignment:
        'Modernizing local businesses while keeping a safe, well-trained technical team.',
    },
    {
      sdgNumber: 'SDG 9',
      title: 'Strong Infrastructure',
      alignment:
        'Building reliable fiber networks, Data Centers, and digital tools for business growth.',
    },
    {
      sdgNumber: 'SDG 11',
      title: 'Safer Communities',
      alignment:
        'Providing reliable CCTV and security systems that protect workplaces and neighborhoods.',
    },
  ];
}

export function getDeliverySteps(lang: Language): DeliveryStep[] {
  if (lang === 'pt') {
    return [
      {
        step: '01.',
        title: 'Levantamento Técnico',
        detail:
          'Visitamos o local em Pemba ou analisamos o seu caderno de encargos e necessidades reais.',
      },
      {
        step: '02.',
        title: 'Cotação Clara',
        detail:
          'Enviamos proposta detalhada com códigos SCM, materiais certificados e prazos definidos.',
      },
      {
        step: '03.',
        title: 'Execução Segura',
        detail:
          'Instalação por técnicos equipados com EPIs, certificação OTDR e testes rigorosos.',
      },
      {
        step: '04.',
        title: 'Entrega e Suporte',
        detail:
          'Formação básica da equipa local, entrega de relatórios e assistência contínua.',
      },
    ];
  }
  return [
    {
      step: '01.',
      title: 'Site Survey & Scope',
      detail:
        'We inspect your site in Pemba or review your technical bill of quantities.',
    },
    {
      step: '02.',
      title: 'Clear Quote & Plan',
      detail:
        'You receive itemized pricing, matching SCM codes, and a realistic delivery timeline.',
    },
    {
      step: '03.',
      title: 'Certified Execution',
      detail:
        'Our crew installs, tests fiber/solar systems, and follows strict site safety rules.',
    },
    {
      step: '04.',
      title: 'Handover & Support',
      detail:
        'We provide test reports, basic staff training, and responsive maintenance.',
    },
  ];
}

export function getSectorsServed(lang: Language): SectorItem[] {
  if (lang === 'pt') {
    return [
      {
        index: '01',
        title: 'Empresas e Escritórios',
        detail: 'Redes estruturadas, servidores Cloud, UPS e segurança CCTV.',
      },
      {
        index: '02',
        title: 'ONGs e Agências Humanitárias',
        detail: 'Energia solar fiável, kits informáticos e fornecimento SCM rápido.',
      },
      {
        index: '03',
        title: 'Instituições Públicas e Escolas',
        detail: 'Software de gestão, manutenção de edifícios e equipamentos.',
      },
      {
        index: '04',
        title: 'Logística, Energia e Agro',
        detail: 'Fibra de estaleiro, cercas eléctricas, EPIs e insumos agrícolas.',
      },
    ];
  }
  return [
    {
      index: '01',
      title: 'Corporate Offices',
      detail: 'Structured office cabling, managed cloud, UPS backup, and CCTV.',
    },
    {
      index: '02',
      title: 'NGOs & Field Operations',
      detail: 'Reliable solar power, IT workstation supply, and licensed SCM kits.',
    },
    {
      index: '03',
      title: 'Public Institutions & Schools',
      detail: 'Management software, facility upkeep, and certified equipment.',
    },
    {
      index: '04',
      title: 'Logistics, Energy & Agriculture',
      detail: 'Site fiber links, perimeter security, PPE gear, and agro inputs.',
    },
  ];
}

export function getQuickFaqs(lang: Language): FaqItem[] {
  if (lang === 'pt') {
    return [
      {
        id: 'faq-coverage',
        question: 'Atendem projectos fora da Cidade de Pemba?',
        answer:
          'Sim. A nossa equipa técnica e logística atende Pemba e os distritos de Cabo Delgado, incluindo Palma, Mocímboa da Praia, Montepuez, Macomia e Chiúre.',
      },
      {
        id: 'faq-docs',
        question: 'Fornecem documentação completa para concursos e fornecedores?',
        answer:
          'Sim. Disponibilizamos NUIT (401847405), NUEL (105057767), Alvará (6768/02/01/PS/2024) e os 5 códigos SCM para registo imediato de fornecedor.',
      },
      {
        id: 'faq-quote',
        question: 'Em quanto tempo enviam uma cotação formal?',
        answer:
          'Pedidos simples de fornecimento ou TI recebem resposta comercial em 24 a 48 horas úteis; projectos complexos incluem agendamento rápido de visita técnica.',
      },
      {
        id: 'faq-maintenance',
        question: 'Oferecem contratos de manutenção contínua?',
        answer:
          'Sim. Prestamos assistência preventiva e correctiva mensal ou anual para redes, painéis solares, CCTV, servidores Cloud e instalações eléctricas.',
      },
    ];
  }
  return [
    {
      id: 'faq-coverage',
      question: 'Do you work outside Pemba City?',
      answer:
        'Yes. Our engineers and logistics team serve Pemba and districts across Cabo Delgado, including Palma, Mocímboa da Praia, Montepuez, Macomia, and Chiúre.',
    },
    {
      id: 'faq-docs',
      question: 'Can you provide verified documents for vendor onboarding or tenders?',
      answer:
        'Yes. We supply our NUIT (401847405), NUEL (105057767), License (6768/02/01/PS/2024), and all 5 registered SCM category codes upon request.',
    },
    {
      id: 'faq-quote',
      question: 'How quickly can STech Global issue a formal quotation?',
      answer:
        'Standard IT and SCM supply quotes are issued within 24–48 business hours. Larger installations include a fast on-site assessment in Pemba.',
    },
    {
      id: 'faq-maintenance',
      question: 'Do you offer ongoing maintenance after installation?',
      answer:
        'Yes. We provide scheduled preventive maintenance and on-call support for networks, solar systems, CCTV, cloud servers, and building electrics.',
    },
  ];
}
