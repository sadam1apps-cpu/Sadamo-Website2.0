import {useRef} from 'react';
import {Check, ChevronLeft, ChevronRight, Plus} from 'lucide-react';
import {motion} from 'motion/react';
import {
  getServices,
  Language,
  ServiceDivision,
  UI_COPY,
} from '../data/companyData';
import {ResilientImage} from './ResilientImage';

interface ServicesSectionProps {
  lang: Language;
  selectedScopeIds: string[];
  onToggleScopeId: (id: string) => void;
}

export function ServicesSection({
  lang,
  selectedScopeIds,
  onToggleScopeId,
}: ServicesSectionProps) {
  const scrollRailRef = useRef<HTMLDivElement>(null);
  const t = UI_COPY[lang].services;
  const services = getServices(lang);

  const scrollRail = (direction: 'left' | 'right') => {
    const container = scrollRailRef.current;
    if (!container) return;
    const step = Math.max(container.clientWidth * 0.82, 280);
    container.scrollBy({
      left: direction === 'left' ? -step : step,
      behavior: 'smooth',
    });
  };

  const renderCard = (
    service: ServiceDivision,
    idx: number,
    isLarge: boolean,
  ) => {
    const isSelected = selectedScopeIds.includes(service.id);

    return (
      <motion.article
        key={service.id}
        initial={{opacity: 0, y: 16}}
        whileInView={{opacity: 1, y: 0}}
        viewport={{once: true, amount: 0.15}}
        transition={{
          duration: 0.35,
          delay: Math.min(idx * 0.05, 0.2),
          ease: [0.16, 1, 0.3, 1],
        }}
        className={`group min-w-[85%] sm:min-w-[60%] lg:min-w-0 snap-start flex flex-col justify-between bg-white border border-slate-200 rounded-xl overflow-hidden hover:border-slate-300 transition-colors duration-150 ${
          isLarge ? 'lg:col-span-6' : 'lg:col-span-4'
        }`}
      >
        <div>
          <div
            className={`${
              isLarge ? 'aspect-[16/9]' : 'aspect-[4/3]'
            } w-full bg-slate-900 border-b border-slate-200 overflow-hidden`}
          >
            <ResilientImage
              src={service.imageUrl}
              alt={service.imageAlt}
              className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
              fallbackTitle={service.title}
            />
          </div>

          <div className="p-6">
            <p className="text-xs font-mono font-semibold text-sky-700 tabular-nums">
              {service.index}
            </p>
            <h3 className="mt-1.5 text-lg font-bold text-slate-900 leading-snug">
              {service.title}
            </h3>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              {service.summary}
            </p>

            <ul className="mt-4 pt-4 border-t border-slate-100 space-y-1.5 text-xs text-slate-700">
              {service.deliverables.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <Check className="w-3.5 h-3.5 text-sky-700 mt-0.5 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="px-6 pb-6 pt-3">
          <button
            type="button"
            onClick={() => onToggleScopeId(service.id)}
            className={`w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 min-h-[40px] text-xs font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
              isSelected
                ? 'bg-emerald-50 text-emerald-800 border border-emerald-300 hover:bg-emerald-100'
                : 'bg-slate-900 text-white hover:bg-sky-700'
            }`}
          >
            {isSelected ? (
              <>
                <Check className="w-3.5 h-3.5" />
                <span>{t.addedBtn}</span>
              </>
            ) : (
              <>
                <Plus className="w-3.5 h-3.5" />
                <span>{t.includeBtn}</span>
              </>
            )}
          </button>
        </div>
      </motion.article>
    );
  };

  return (
    <section
      id="services"
      className="py-14 lg:py-20 bg-white border-b border-slate-200 scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 lg:mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-sky-700 tracking-wide mb-2">
              {t.eyebrow}
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 text-balance">
              {t.headline}
            </h2>
            <p className="mt-2.5 text-base text-slate-600 leading-relaxed">
              {t.description}
            </p>
          </div>

          <div className="flex lg:hidden items-center gap-2 shrink-0">
            <span className="text-xs text-slate-500 mr-1">{t.swipeHint}</span>
            <button
              type="button"
              onClick={() => scrollRail('left')}
              aria-label="Scroll services left"
              className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollRail('right')}
              aria-label="Scroll services right"
              className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div
          ref={scrollRailRef}
          className="flex gap-5 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-2 lg:grid lg:grid-cols-12 lg:gap-6 lg:overflow-visible lg:pb-0"
        >
          {services.map((service, idx) => renderCard(service, idx, idx < 2))}
        </div>
      </div>
    </section>
  );
}
