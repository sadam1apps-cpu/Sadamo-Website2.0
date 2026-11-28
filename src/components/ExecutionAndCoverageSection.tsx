import {useState} from 'react';
import {ChevronDown, MapPin} from 'lucide-react';
import {motion} from 'motion/react';
import {
  getDeliverySteps,
  getQuickFaqs,
  getSectorsServed,
  Language,
  UI_COPY,
} from '../data/companyData';

interface ExecutionAndCoverageSectionProps {
  lang: Language;
}

export function ExecutionAndCoverageSection({
  lang,
}: ExecutionAndCoverageSectionProps) {
  const [openFaqId, setOpenFaqId] = useState<string>('faq-coverage');

  const t = UI_COPY[lang].delivery;
  const steps = getDeliverySteps(lang);
  const sectors = getSectorsServed(lang);
  const faqs = getQuickFaqs(lang);

  return (
    <section
      id="delivery"
      className="py-14 lg:py-20 bg-slate-50 border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header + Regional Coverage Line */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8 lg:mb-10">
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

          <div className="flex items-start gap-2.5 px-4 py-3 rounded-xl bg-white border border-slate-200 max-w-md">
            <MapPin className="w-4 h-4 text-sky-700 mt-0.5 shrink-0" />
            <div className="text-xs">
              <p className="font-semibold text-slate-900">{t.coverageLabel}</p>
              <p className="text-slate-600 mt-0.5 leading-relaxed">
                {t.coverageAreas}
              </p>
            </div>
          </div>
        </div>

        {/* 4-Step Delivery Workflow */}
        <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-2 lg:grid lg:grid-cols-4 lg:gap-5 lg:overflow-visible lg:pb-0">
          {steps.map((item, idx) => (
            <motion.article
              key={item.step}
              initial={{opacity: 0, y: 12}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true, amount: 0.15}}
              transition={{
                duration: 0.3,
                delay: Math.min(idx * 0.05, 0.15),
                ease: [0.16, 1, 0.3, 1],
              }}
              className="min-w-[78%] sm:min-w-[46%] lg:min-w-0 snap-start p-5 bg-white border border-slate-200 rounded-xl flex flex-col justify-between"
            >
              <div>
                <p className="text-xs font-mono font-semibold text-sky-700 tabular-nums">
                  {item.step}
                </p>
                <h3 className="mt-1.5 text-base font-bold text-slate-900">
                  {item.title}
                </h3>
              </div>
              <p className="mt-2.5 pt-2.5 border-t border-slate-100 text-xs sm:text-sm text-slate-600 leading-relaxed">
                {item.detail}
              </p>
            </motion.article>
          ))}
        </div>

        {/* Bottom 2-Column Split: Sectors Served & Quick FAQs */}
        <div className="mt-10 pt-10 border-t border-slate-200 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          <div className="lg:col-span-6">
            <h3 className="text-lg font-bold text-slate-900 mb-4">
              {t.sectorsTitle}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {sectors.map((sector) => (
                <div
                  key={sector.index}
                  className="p-4 bg-white border border-slate-200 rounded-xl"
                >
                  <p className="text-xs font-mono font-semibold text-sky-700 tabular-nums">
                    {sector.index}.
                  </p>
                  <h4 className="mt-1 text-sm font-bold text-slate-900">
                    {sector.title}
                  </h4>
                  <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                    {sector.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <h3 className="text-lg font-bold text-slate-900 mb-4">
              {t.faqTitle}
            </h3>
            <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-200 overflow-hidden">
              {faqs.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div key={faq.id}>
                    <button
                      type="button"
                      onClick={() =>
                        setOpenFaqId(isOpen ? '' : faq.id)
                      }
                      aria-expanded={isOpen}
                      className="w-full px-5 py-3.5 flex items-center justify-between gap-4 text-left hover:bg-slate-50 transition-colors cursor-pointer"
                    >
                      <span className="text-sm font-semibold text-slate-900">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-sky-700 shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-4 text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
