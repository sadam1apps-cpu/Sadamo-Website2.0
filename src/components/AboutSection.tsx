import {MouseEvent} from 'react';
import {ArrowRight} from 'lucide-react';
import {motion} from 'motion/react';
import {getAboutFacts, Language, UI_COPY} from '../data/companyData';
import {getRouteHref, navigateToRoute, PageRoute} from '../utils/seoRoutes';

interface AboutSectionProps {
  lang: Language;
  isStandalonePage?: boolean;
}

export function AboutSection({
  lang,
  isStandalonePage = false,
}: AboutSectionProps) {
  const t = UI_COPY[lang].about;
  const facts = getAboutFacts(lang);

  const handleNav = (e: MouseEvent<HTMLAnchorElement>, path: PageRoute) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    navigateToRoute(path);
  };

  return (
    <section
      id="about"
      className="py-14 lg:py-20 bg-slate-50 border-b border-slate-200 scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <motion.div
            initial={{opacity: 0, y: 14}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.15}}
            transition={{duration: 0.35, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-5"
          >
            <p className="text-xs font-semibold text-sky-700 tracking-wide mb-2">
              {t.eyebrow}
            </p>
            {isStandalonePage ? (
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 text-balance">
                {t.headline}
              </h2>
            ) : (
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 text-balance">
                {t.headline}
              </h2>
            )}
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              {t.description}
            </p>

            <div className="mt-6 pt-5 border-t border-slate-200 flex flex-wrap items-center gap-5">
              <a
                href={getRouteHref('/services')}
                onClick={(e) => handleNav(e, '/services')}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-900 hover:text-sky-700 transition-colors"
              >
                <span>{t.ctaServices}</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href={getRouteHref('/contact')}
                onClick={(e) => handleNav(e, '/contact')}
                className="text-sm font-semibold text-slate-600 hover:text-slate-900 underline underline-offset-4"
              >
                {t.ctaLicensing}
              </a>
            </div>
          </motion.div>

          <div className="lg:col-span-7 flex gap-4 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-2 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:pb-0">
            {facts.map((fact, idx) => (
              <motion.article
                key={fact.index}
                initial={{opacity: 0, y: 12}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true, amount: 0.15}}
                transition={{
                  duration: 0.3,
                  delay: Math.min(idx * 0.05, 0.15),
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="min-w-[80%] sm:min-w-0 snap-start p-5 bg-white border border-slate-200 rounded-xl flex flex-col justify-between"
              >
                <div>
                  <p className="text-xs font-mono font-semibold text-sky-700 tabular-nums">
                    {fact.index} {fact.label}
                  </p>
                  <h3 className="mt-1.5 text-sm sm:text-base font-bold text-slate-900 leading-snug">
                    {fact.value}
                  </h3>
                </div>
                <p className="mt-3 pt-3 border-t border-slate-100 text-xs text-slate-600 leading-relaxed">
                  {fact.detail}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
