import {useEffect, useState} from 'react';
import {Language} from '../data/companyData';

export type PageRoute =
  | '/'
  | '/about'
  | '/services'
  | '/why-choose-us'
  | '/contact';

export interface RouteSeoMeta {
  path: PageRoute;
  title: Record<Language, string>;
  description: Record<Language, string>;
  pageHeading: Record<Language, string>;
  pageSubtitle: Record<Language, string>;
  breadcrumb: Record<Language, string>;
}

export const SITE_ORIGIN = 'https://stech-global.com';

export const ROUTE_META: Record<PageRoute, RouteSeoMeta> = {
  '/': {
    path: '/',
    title: {
      en: 'STech Global, LDA – IT, Solar & Supply in Pemba',
      pt: 'STech Global, LDA – TI, Energia Solar e Fornecimento em Pemba',
    },
    description: {
      en: 'STech Global, LDA delivers fiber networks, solar power, CCTV, managed cloud, custom software, and licensed SCM supply in Pemba. Request a quote today.',
      pt: 'A STech Global, LDA oferece fibra óptica, energia solar, CCTV, Cloud gerida, software à medida e fornecimento SCM em Pemba. Peça a sua cotação.',
    },
    pageHeading: {
      en: 'Reliable IT, Solar Power, Security & Supply in Pemba.',
      pt: 'Redes, Energia Solar, Segurança e Fornecimento em Pemba.',
    },
    pageSubtitle: {
      en: 'Practical technology, renewable power, and licensed supply across Cabo Delgado.',
      pt: 'Tecnologia prática, energia renovável e fornecimento licenciado em Cabo Delgado.',
    },
    breadcrumb: {
      en: 'Home',
      pt: 'Início',
    },
  },
  '/about': {
    path: '/about',
    title: {
      en: 'About STech Global, LDA – Pemba ICT & Energy',
      pt: 'Sobre a STech Global, LDA – TIC e Energia em Pemba',
    },
    description: {
      en: 'Learn about STech Global, LDA in Pemba, Cabo Delgado: verified NUIT/NUEL licensing, technical focus, and UN 2030 sustainability commitments.',
      pt: 'Conheça a STech Global, LDA em Pemba, Cabo Delgado: licenciamento NUIT/NUEL verificado, foco técnico e compromisso com a Agenda 2030.',
    },
    pageHeading: {
      en: 'About STech Global, LDA',
      pt: 'Sobre a STech Global, LDA',
    },
    pageSubtitle: {
      en: 'One local partner in Pemba for networks, solar energy, cloud software, and licensed supply.',
      pt: 'Um parceiro local em Pemba para redes, energia solar, software Cloud e fornecimento licenciado.',
    },
    breadcrumb: {
      en: 'About',
      pt: 'Sobre',
    },
  },
  '/services': {
    path: '/services',
    title: {
      en: 'Services & SCM Supply – STech Global, LDA Pemba',
      pt: 'Serviços e Fornecimento SCM – STech Global, LDA Pemba',
    },
    description: {
      en: 'Explore fiber optics, solar energy, CCTV security, cloud software, and 5 registered SCM supply categories from STech Global, LDA in Pemba.',
      pt: 'Explore fibra óptica, energia solar, segurança CCTV, software Cloud e 5 categorias SCM da STech Global, LDA em Pemba.',
    },
    pageHeading: {
      en: 'Services & SCM Supply Categories',
      pt: 'Serviços e Categorias de Fornecimento SCM',
    },
    pageSubtitle: {
      en: 'Practical technology, energy, security, and certified supply tailored to your project.',
      pt: 'Soluções práticas de tecnologia, energia, segurança e fornecimento para o seu projecto.',
    },
    breadcrumb: {
      en: 'Services',
      pt: 'Serviços',
    },
  },
  '/why-choose-us': {
    path: '/why-choose-us',
    title: {
      en: 'Why Choose Us & Team – STech Global, LDA Pemba',
      pt: 'Por que Escolher-nos e Equipa – STech Global, LDA',
    },
    description: {
      en: 'Meet the STech Global, LDA engineering team in Pemba and discover why organizations trust our punctual, secure, and tailored ICT delivery.',
      pt: 'Conheça a equipa técnica da STech Global, LDA em Pemba e descubra porque os clientes confiam na nossa pontualidade, segurança e suporte.',
    },
    pageHeading: {
      en: 'Why Choose STech Global, LDA',
      pt: 'Por que Escolher a STech Global, LDA',
    },
    pageSubtitle: {
      en: 'Experienced local engineers, tested quality, strict safety, and reliable support in Pemba.',
      pt: 'Equipa técnica experiente, qualidade testada, segurança rigorosa e suporte fiável em Pemba.',
    },
    breadcrumb: {
      en: 'Why Choose Us',
      pt: 'Por que Escolher-nos',
    },
  },
  '/contact': {
    path: '/contact',
    title: {
      en: 'Contact & Request a Quote – STech Global, LDA',
      pt: 'Contacto e Pedir Cotação – STech Global, LDA Pemba',
    },
    description: {
      en: 'Contact STech Global, LDA in Pemba (+258 842879960), view NUIT/NUEL registration data, or request a tailored quote and project proposal.',
      pt: 'Contacte a STech Global, LDA em Pemba (+258 842879960), consulte os dados NUIT/NUEL ou peça uma cotação e proposta.',
    },
    pageHeading: {
      en: 'Contact & Request a Proposal',
      pt: 'Contacto e Pedido de Proposta',
    },
    pageSubtitle: {
      en: 'Reach our Pemba office directly, verify licensing credentials, or request a project quote.',
      pt: 'Fale com a nossa equipa em Pemba, consulte os dados legais ou solicite uma cotação.',
    },
    breadcrumb: {
      en: 'Contact',
      pt: 'Contacto',
    },
  },
};

function getBasePrefix(): string {
  const raw = import.meta.env.BASE_URL || '/';
  const normalized = raw.endsWith('/') ? raw.slice(0, -1) : raw;
  return normalized === '/' ? '' : normalized;
}

export function getRouteHref(path: PageRoute): string {
  const base = getBasePrefix();
  if (path === '/') {
    return base ? `${base}/` : '/';
  }
  return `${base}${path}`;
}

export function normalizeRoute(pathname: string): PageRoute {
  const base = getBasePrefix();
  let stripped = pathname;
  if (base && stripped.startsWith(base)) {
    stripped = stripped.slice(base.length) || '/';
  }
  const cleaned = stripped.replace(/\/+$/, '') || '/';
  if (
    cleaned === '/about' ||
    cleaned === '/services' ||
    cleaned === '/why-choose-us' ||
    cleaned === '/contact'
  ) {
    return cleaned;
  }
  return '/';
}

export function navigateToRoute(path: PageRoute, hash?: string) {
  const href = getRouteHref(path);
  const targetUrl = hash ? `${href}#${hash}` : href;
  if (normalizeRoute(window.location.pathname) !== path) {
    window.history.pushState({}, '', targetUrl);
    window.dispatchEvent(new PopStateEvent('popstate'));
  } else if (hash) {
    window.history.replaceState({}, '', targetUrl);
  }

  if (hash) {
    window.setTimeout(() => {
      const el = document.getElementById(hash);
      if (el) {
        el.scrollIntoView({behavior: 'smooth'});
      }
    }, 60);
  } else {
    window.scrollTo({top: 0, behavior: 'smooth'});
  }
}

export function usePageRoute(): PageRoute {
  const [route, setRoute] = useState<PageRoute>(() =>
    normalizeRoute(window.location.pathname),
  );

  useEffect(() => {
    const onPopState = () => {
      setRoute(normalizeRoute(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  return route;
}

export function useDocumentSeo(route: PageRoute, lang: Language) {
  useEffect(() => {
    const meta = ROUTE_META[route];
    const title = meta.title[lang];
    const description = meta.description[lang];
    const canonicalUrl = `${window.location.origin}${getRouteHref(route)}`;

    document.title = title;

    const setMeta = (selector: string, content: string) => {
      const el = document.querySelector<HTMLMetaElement>(selector);
      if (el) el.setAttribute('content', content);
    };

    setMeta('meta[name="description"]', description);
    setMeta('meta[property="og:title"]', title);
    setMeta('meta[property="og:description"]', description);
    setMeta('meta[property="og:url"]', canonicalUrl);
    setMeta('meta[name="twitter:title"]', title);
    setMeta('meta[name="twitter:description"]', description);

    let canonical = document.querySelector<HTMLLinkElement>(
      'link[rel="canonical"]',
    );
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalUrl;
  }, [route, lang]);
}
