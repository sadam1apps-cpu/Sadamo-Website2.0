import {MouseEvent, useState} from 'react';
import {Menu, X} from 'lucide-react';
import {motion, useScroll, useSpring} from 'motion/react';
import {COMPANY_LOGO, Language, UI_COPY} from '../data/companyData';
import {getRouteHref, navigateToRoute, PageRoute} from '../utils/seoRoutes';
import {LanguageSwitcher} from './LanguageSwitcher';

interface NavbarProps {
  currentRoute: PageRoute;
  lang: Language;
  onLanguageChange: (lang: Language) => void;
  selectedCount: number;
  onProposalClick: () => void;
}

export function Navbar({
  currentRoute,
  lang,
  onLanguageChange,
  selectedCount,
  onProposalClick,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const t = UI_COPY[lang].nav;

  const navLinks: {path: PageRoute; label: string}[] = [
    {path: '/', label: t.home},
    {path: '/about', label: t.about},
    {path: '/services', label: t.services},
    {path: '/why-choose-us', label: t.whyChooseUs},
    {path: '/contact', label: t.contact},
  ];

  const {scrollYProgress} = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 32,
    restDelta: 0.001,
  });

  const handleLinkClick = (
    e: MouseEvent<HTMLAnchorElement>,
    path: PageRoute,
  ) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    setMobileOpen(false);
    navigateToRoute(path);
  };

  const handleMobileAction = () => {
    setMobileOpen(false);
    onProposalClick();
  };

  return (
    <header className="sticky top-0 z-40 bg-slate-950/95 backdrop-blur-md border-b border-slate-800/80 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 xl:gap-8">
        {/* Zone 1: Brand mark & wordmark */}
        <a
          href={getRouteHref('/')}
          onClick={(e) => handleLinkClick(e, '/')}
          className="inline-flex items-center gap-2.5 text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-400 rounded-sm"
        >
          <span className="inline-flex items-center justify-center h-8 px-1.5 rounded-md bg-white shrink-0">
            <img
              src={COMPANY_LOGO}
              alt="STech Global, LDA logo"
              className="h-6 w-auto object-contain"
            />
          </span>
          <span>STech Global</span>
        </a>

        {/* Zone 2: Multi-page clean URL links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-5 xl:gap-6 text-sm font-medium"
        >
          {navLinks.map((link) => {
            const isActive = currentRoute === link.path;
            return (
              <a
                key={link.path}
                href={getRouteHref(link.path)}
                onClick={(e) => handleLinkClick(e, link.path)}
                aria-current={isActive ? 'page' : undefined}
                className={`transition-colors duration-150 whitespace-nowrap shrink-0 underline-offset-8 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-400 rounded-sm ${
                  isActive
                    ? 'text-white underline decoration-sky-400 decoration-2'
                    : 'text-slate-300 hover:text-white hover:underline decoration-sky-400/70'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Standard top-right EN | PT utility & primary CTA */}
        <div className="flex items-center gap-3 shrink-0">
          <LanguageSwitcher
            lang={lang}
            onChange={onLanguageChange}
            variant="dark"
          />

          <span
            aria-hidden="true"
            className="hidden sm:block w-px h-5 bg-slate-800 shrink-0"
          />

          <button
            type="button"
            onClick={onProposalClick}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 min-h-[40px] text-xs font-semibold text-white bg-sky-600 hover:bg-sky-500 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
          >
            <span className="xl:hidden">
              {selectedCount > 0 ? `${t.ctaShort} (${selectedCount})` : t.ctaShort}
            </span>
            <span className="hidden xl:inline">
              {selectedCount > 0 ? `${t.ctaFull} (${selectedCount})` : t.ctaFull}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? t.closeMenu : t.openMenu}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-slate-200 hover:text-white hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Scroll Reading Progress Track */}
      <motion.div
        aria-hidden="true"
        className="h-[2px] bg-sky-500 origin-left"
        style={{scaleX}}
      />

      {/* Mobile & Tablet Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-800 bg-slate-950 px-4 py-4 space-y-3">
          <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
            {navLinks.map((link) => {
              const isActive = currentRoute === link.path;
              return (
                <a
                  key={link.path}
                  href={getRouteHref(link.path)}
                  onClick={(e) => handleLinkClick(e, link.path)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`px-3 py-2.5 text-sm font-medium rounded-md ${
                    isActive
                      ? 'bg-slate-900 text-sky-400'
                      : 'text-slate-300 hover:text-white hover:bg-slate-900'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={handleMobileAction}
            className="w-full py-2.5 px-4 min-h-[44px] text-sm font-semibold text-white bg-sky-600 hover:bg-sky-500 rounded-lg transition-colors cursor-pointer"
          >
            {selectedCount > 0 ? `${t.ctaFull} (${selectedCount})` : t.ctaFull}
          </button>
        </div>
      )}
    </header>
  );
}
