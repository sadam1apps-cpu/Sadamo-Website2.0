import {useRef} from 'react';
import {ChevronLeft, ChevronRight} from 'lucide-react';
import {motion} from 'motion/react';
import {
  getAdvantagePillars,
  getTeamMembers,
  Language,
  TEAM_IMAGE,
  UI_COPY,
} from '../data/companyData';
import {ResilientImage} from './ResilientImage';

interface TeamAndPillarsSectionProps {
  lang: Language;
}

export function TeamAndPillarsSection({lang}: TeamAndPillarsSectionProps) {
  const teamRailRef = useRef<HTMLDivElement>(null);
  const t = UI_COPY[lang].whyChoose;
  const pillars = getAdvantagePillars(lang);
  const members = getTeamMembers(lang);

  const scrollTeam = (direction: 'left' | 'right') => {
    const container = teamRailRef.current;
    if (!container) return;
    const step = Math.max(container.clientWidth * 0.78, 240);
    container.scrollBy({
      left: direction === 'left' ? -step : step,
      behavior: 'smooth',
    });
  };

  return (
    <section
      id="why-choose-us"
      className="py-14 lg:py-20 bg-white border-b border-slate-200 scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <motion.div
            initial={{opacity: 0, y: 14}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.15}}
            transition={{duration: 0.35, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-6 rounded-xl overflow-hidden border border-slate-200 bg-slate-900 min-h-[260px]"
          >
            <ResilientImage
              src={TEAM_IMAGE}
              alt={t.teamImageAlt}
              className="w-full h-full lg:h-full object-cover"
              fallbackTitle="STech Global, LDA"
              fallbackSubtitle={t.teamTitle}
            />
          </motion.div>

          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs font-semibold text-sky-700 tracking-wide mb-2">
              {t.eyebrow}
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 text-balance">
              {t.headline}
            </h2>
            <p className="mt-2.5 text-base text-slate-600 leading-relaxed">
              {t.description}
            </p>

            <div className="mt-6 divide-y divide-slate-200 border-t border-b border-slate-200">
              {pillars.map((pillar) => (
                <div key={pillar.index} className="py-3">
                  <h3 className="text-sm font-bold text-slate-900">
                    <span className="font-mono text-sky-700 mr-2 tabular-nums">
                      {pillar.index}
                    </span>
                    {pillar.title}
                  </h3>
                  <p className="mt-0.5 text-sm text-slate-600">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Team Leads with Mobile/Tablet Horizontal Scroll Controls */}
        <div className="mt-12 pt-10 border-t border-slate-200">
          <div className="flex items-center justify-between gap-4 mb-6">
            <h3 className="text-xl font-bold text-slate-900">{t.teamTitle}</h3>
            <div className="flex lg:hidden items-center gap-2">
              <button
                type="button"
                onClick={() => scrollTeam('left')}
                aria-label="Scroll team left"
                className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollTeam('right')}
                aria-label="Scroll team right"
                className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div
            ref={teamRailRef}
            className="flex gap-4 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-2 lg:grid lg:grid-cols-4 lg:gap-5 lg:overflow-visible lg:pb-0"
          >
            {members.map((member, idx) => (
              <motion.article
                key={member.id}
                initial={{opacity: 0, y: 12}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true, amount: 0.15}}
                transition={{
                  duration: 0.3,
                  delay: Math.min(idx * 0.05, 0.15),
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="min-w-[78%] sm:min-w-[46%] lg:min-w-0 snap-start p-5 bg-slate-50 border border-slate-200 rounded-xl flex flex-col justify-between"
              >
                <div>
                  <h4 className="text-base font-bold text-slate-900">
                    {member.name}
                  </h4>
                  <p className="text-xs font-semibold text-sky-700 mt-0.5">
                    {member.role}
                  </p>
                </div>
                <p className="mt-3 pt-3 border-t border-slate-200 text-xs text-slate-600 leading-relaxed">
                  {member.specialty}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
