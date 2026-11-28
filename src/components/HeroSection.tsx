import {MouseEvent} from 'react';
import {ArrowRight, ArrowUpRight} from 'lucide-react';
import {motion} from 'motion/react';
import {
  COMPANY_INFO,
  getHeroHighlights,
  HERO_IMAGE,
  Language,
  UI_COPY,
} from '../data/companyData';
import {getRouteHref, navigateToRoute} from '../utils/seoRoutes';
import {ResilientImage} from './ResilientImage';

interface HeroSectionProps {
  lang: Language;
  onProposalClick: () => void;
}

export function HeroSection({lang, onProposalClick}: HeroSectionProps) {
  const t = UI_COPY[lang].hero;
  const highlights = getHeroHighlights(lang);

  const handleServicesClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    navigateToRoute('/services');
  };

  return (
    <section
      id="home"
      className="bg-slate-950 text-white border-b border-slate-800 scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-12 lg:pt-14 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <motion.div
            initial={{opacity: 0, y: 14}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.4, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-6 flex flex-col justify-between py-1"
          >
            <div>
              {/* Clean metadata line */}
              <p className="text-xs font-medium text-slate-400 tracking-wide flex flex-wrap items-center gap-x-2 gap-y-1 mb-5">
                <span className="text-white font-semibold">
                  {COMPANY_INFO.legalName}
                </span>
                <span aria-hidden="true">·</span>
                <span className="text-sky-400">{t.location}</span>
              </p>

              <h1
                className="font-bold tracking-tight text-white text-balance leading-[1.06]"
                style={{fontSize: 'clamp(2.25rem, 4vw, 3.5rem)'}}
              >
                {t.headline}
              </h1>

              <p className="mt-5 text-base sm:text-lg text-slate-300 leading-relaxed tracking-[0.01em] max-w-xl">
                {t.subtitle}
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-800 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onProposalClick}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[44px] text-sm font-semibold text-white bg-sky-600 hover:bg-sky-500 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
              >
                <span>{t.primaryCta}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href={getRouteHref('/services')}
                onClick={handleServicesClick}
                className="inline-flex items-center gap-1.5 px-4 py-3 min-h-[44px] text-sm font-semibold text-slate-200 hover:text-sky-400 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400 rounded-lg"
              >
                <span>{t.secondaryCta}</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{opacity: 0, scale: 0.98}}
            animate={{opacity: 1, scale: 1}}
            transition={{duration: 0.45, delay: 0.05, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-6 relative rounded-xl overflow-hidden border border-slate-800 bg-slate-900 min-h-[280px] lg:min-h-[420px]"
          >
            <ResilientImage
              src={HERO_IMAGE}
              alt={t.imageAlt}
              className="w-full h-full lg:h-full object-cover"
              fallbackTitle={COMPANY_INFO.legalName}
              fallbackSubtitle={t.location}
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/95 via-slate-950/65 to-transparent p-6">
              <p className="text-xs font-mono text-sky-300 tabular-nums">
                {t.operationsTitle}
              </p>
              <p className="text-sm font-medium text-white mt-1">
                {COMPANY_INFO.address[lang]}
              </p>
            </div>
          </motion.div>
        </div>

        {/* Responsive 4-Column Capability Bar */}
        <div className="mt-10 pt-8 border-t border-slate-800 flex gap-4 overflow-x-auto snap-x snap-mandatory no-scrollbar lg:grid lg:grid-cols-4 lg:gap-6 lg:overflow-visible">
          {highlights.map((item, idx) => (
            <div
              key={item.title}
              className="min-w-[78%] sm:min-w-[46%] lg:min-w-0 snap-start p-4 rounded-xl bg-slate-900/75 border border-slate-800"
            >
              <p className="text-xs font-mono text-sky-400 tabular-nums mb-1">
                0{idx + 1}.
              </p>
              <p className="text-sm font-bold text-white">{item.title}</p>
              <p className="mt-1 text-xs text-slate-400 leading-relaxed tracking-[0.01em]">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
