import {MouseEvent} from 'react';
import {
  COMPANY_INFO,
  COMPANY_LOGO,
  Language,
  UI_COPY,
} from '../data/companyData';
import {getRouteHref, navigateToRoute, PageRoute} from '../utils/seoRoutes';
import {LanguageSwitcher} from './LanguageSwitcher';

interface FooterProps {
  lang: Language;
  onLanguageChange: (lang: Language) => void;
}

export function Footer({lang, onLanguageChange}: FooterProps) {
  const t = UI_COPY[lang].footer;
  const nav = UI_COPY[lang].nav;

  const links: {path: PageRoute; label: string}[] = [
    {path: '/', label: nav.home},
    {path: '/about', label: nav.about},
    {path: '/services', label: nav.services},
    {path: '/why-choose-us', label: nav.whyChooseUs},
    {path: '/contact', label: nav.contact},
  ];

  const handleLinkClick = (
    e: MouseEvent<HTMLAnchorElement>,
    path: PageRoute,
  ) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    navigateToRoute(path);
  };

  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-slate-800">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center justify-center h-10 px-2 rounded-lg bg-white shrink-0">
                <img
                  src={COMPANY_LOGO}
                  alt="STech Global, LDA logo"
                  className="h-7 w-auto object-contain"
                />
              </span>
              <p className="text-lg font-bold tracking-tight text-white">
                {COMPANY_INFO.legalName}
              </p>
            </div>
            <p className="mt-2 text-sm text-slate-400 leading-relaxed max-w-sm">
              {t.tagline}
            </p>
            <div className="mt-4">
              <LanguageSwitcher
                lang={lang}
                onChange={onLanguageChange}
                variant="dark"
              />
            </div>
          </div>

          <div className="md:col-span-4 space-y-1 text-xs">
            <p className="font-semibold text-white mb-2">{t.officeTitle}</p>
            <p className="text-slate-400">{COMPANY_INFO.address[lang]}</p>
            <p className="font-mono text-slate-300 tabular-nums pt-1 flex flex-wrap items-center gap-x-1.5">
              <a
                href={`tel:${COMPANY_INFO.phones[0].replace(/\s+/g, '')}`}
                className="hover:text-white"
              >
                {COMPANY_INFO.phones[0]}
              </a>
              <span className="text-slate-500" aria-hidden="true">
                /
              </span>
              <a
                href={`tel:${COMPANY_INFO.phones[1].replace(/\s+/g, '')}`}
                className="hover:text-white"
              >
                {COMPANY_INFO.phones[1]}
              </a>
            </p>
            <p className="text-slate-400">
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="hover:text-white"
              >
                {COMPANY_INFO.email}
              </a>
              <span className="mx-1.5 text-slate-600" aria-hidden="true">
                ·
              </span>
              <a
                href={`mailto:${COMPANY_INFO.salesEmail}`}
                className="hover:text-white"
              >
                {COMPANY_INFO.salesEmail}
              </a>
            </p>
          </div>

          <div className="md:col-span-3 space-y-2 text-xs">
            <p className="font-semibold text-white mb-2">{t.menuTitle}</p>
            <nav
              className="flex flex-col space-y-1.5"
              aria-label="Footer navigation"
            >
              {links.map((link) => (
                <a
                  key={link.path}
                  href={getRouteHref(link.path)}
                  onClick={(e) => handleLinkClick(e, link.path)}
                  className="text-slate-400 hover:text-white"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            © {new Date().getFullYear()} {COMPANY_INFO.legalName}. {t.rights}
          </p>
          <p>{t.region}</p>
        </div>
      </div>
    </footer>
  );
}
