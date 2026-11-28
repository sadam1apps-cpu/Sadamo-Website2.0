import {motion} from 'motion/react';
import {
  getSustainabilityGoals,
  Language,
  UI_COPY,
} from '../data/companyData';

interface SustainabilitySectionProps {
  lang: Language;
}

export function SustainabilitySection({lang}: SustainabilitySectionProps) {
  const t = UI_COPY[lang].sustainability;
  const goals = getSustainabilityGoals(lang);

  return (
    <section
      id="sustainability"
      className="py-12 lg:py-16 bg-slate-900 text-white border-b border-slate-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold text-sky-400 tracking-wide mb-2">
            {t.eyebrow}
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white text-balance">
            {t.headline}
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-slate-300 leading-relaxed tracking-[0.01em]">
            {t.description}
          </p>
        </div>

        <div className="mt-8 flex gap-4 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-2 lg:grid lg:grid-cols-4 lg:gap-5 lg:overflow-visible lg:pb-0">
          {goals.map((goal, idx) => (
            <motion.article
              key={goal.sdgNumber}
              initial={{opacity: 0, y: 12}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true, amount: 0.15}}
              transition={{
                duration: 0.3,
                delay: Math.min(idx * 0.05, 0.15),
                ease: [0.16, 1, 0.3, 1],
              }}
              className="min-w-[76%] sm:min-w-[46%] lg:min-w-0 snap-start p-5 bg-slate-950/60 border border-slate-700 rounded-xl"
            >
              <p className="text-xs font-mono font-semibold text-emerald-400 tabular-nums">
                {goal.sdgNumber}
              </p>
              <h3 className="mt-1.5 text-base font-bold text-white">
                {goal.title}
              </h3>
              <p className="mt-2 text-xs text-slate-300 leading-relaxed tracking-[0.01em]">
                {goal.alignment}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
