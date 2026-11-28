import {MouseEvent} from 'react';
import {ChevronRight} from 'lucide-react';
import {Language} from '../data/companyData';
import {
  getRouteHref,
  navigateToRoute,
  PageRoute,
  ROUTE_META,
} from '../utils/seoRoutes';

interface PageHeaderProps {
  route: PageRoute;
  lang: Language;
}

export function PageHeader({route, lang}: PageHeaderProps) {
  const meta = ROUTE_META[route];
  const homeLabel = ROUTE_META['/'].breadcrumb[lang];

  const handleHomeClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    navigateToRoute('/');
  };

  return (
    <section className="bg-slate-950 text-white border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
        <div className="mb-5">
          {/* Clean unboxed breadcrumb navigation */}
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-xs text-slate-400"
          >
            <a
              href={getRouteHref('/')}
              onClick={handleHomeClick}
              className="hover:text-white transition-colors"
            >
              {homeLabel}
            </a>
            <ChevronRight className="w-3.5 h-3.5 text-slate-600" aria-hidden="true" />
            <span className="text-sky-400 font-medium">
              {meta.breadcrumb[lang]}
            </span>
          </nav>
        </div>

        <h1
          className="font-bold tracking-tight text-white text-balance leading-[1.1]"
          style={{fontSize: 'clamp(1.875rem, 3.2vw, 2.75rem)'}}
        >
          {meta.pageHeading[lang]}
        </h1>
        <p className="mt-3 text-base text-slate-300 leading-relaxed tracking-[0.01em] max-w-2xl">
          {meta.pageSubtitle[lang]}
        </p>
      </div>
    </section>
  );
}
