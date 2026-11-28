import {useMemo, useState} from 'react';
import {Check, Plus, Search} from 'lucide-react';
import {
  CatalogFilter,
  getCatalogItems,
  Language,
  UI_COPY,
} from '../data/companyData';

interface CatalogSectionProps {
  lang: Language;
  selectedScopeIds: string[];
  onToggleScopeId: (id: string) => void;
  onProceedToSchedule: () => void;
}

const FILTER_IDS: CatalogFilter[] = [
  'all',
  'scm',
  'cloud-software',
  'infrastructure',
];

export function CatalogSection({
  lang,
  selectedScopeIds,
  onToggleScopeId,
  onProceedToSchedule,
}: CatalogSectionProps) {
  const [filter, setFilter] = useState<CatalogFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const t = UI_COPY[lang].catalog;
  const items = getCatalogItems(lang);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return items.filter((item) => {
      const matchesFilter = filter === 'all' || item.category === filter;
      const matchesQuery =
        !q ||
        item.code.toLowerCase().includes(q) ||
        item.name.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q);
      return matchesFilter && matchesQuery;
    });
  }, [items, filter, searchQuery]);

  return (
    <section
      id="catalog"
      className="py-12 lg:py-16 bg-slate-50 border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Compact Header Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-6">
          <div>
            <p className="text-xs font-semibold text-sky-700 tracking-wide mb-1.5">
              {t.eyebrow}
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 text-balance">
              {t.headline}
            </h2>
            <p className="mt-1.5 text-sm text-slate-600">{t.description}</p>
          </div>

          {selectedScopeIds.length > 0 && (
            <button
              type="button"
              onClick={onProceedToSchedule}
              className="inline-flex items-center justify-center px-4 py-2.5 min-h-[40px] text-xs font-semibold text-white bg-sky-700 hover:bg-sky-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {t.goToForm} ({selectedScopeIds.length})
            </button>
          )}
        </div>

        {/* Single-Row Filter + Search Toolbar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-200">
          <div
            className="flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg overflow-x-auto no-scrollbar"
            role="group"
            aria-label="Category filter"
          >
            {FILTER_IDS.map((tabId) => {
              const isActive = filter === tabId;
              return (
                <button
                  key={tabId}
                  type="button"
                  onClick={() => setFilter(tabId)}
                  className={`px-3 py-1.5 min-h-[34px] text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {t.tabs[tabId]}
                </button>
              );
            })}
          </div>

          <div className="relative sm:w-56 shrink-0">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.searchPlaceholder}
              aria-label={t.searchPlaceholder}
              className="w-full pl-8 pr-3 py-1.5 min-h-[38px] text-xs bg-white border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-sky-600"
            />
          </div>
        </div>

        {filteredItems.length === 0 ? (
          <div className="py-10 text-center border border-slate-200 rounded-xl mt-5 bg-white">
            <p className="text-sm font-semibold text-slate-900">
              {t.emptyState}
            </p>
            <button
              type="button"
              onClick={() => {
                setFilter('all');
                setSearchQuery('');
              }}
              className="mt-3 px-4 py-2 text-xs font-semibold text-white bg-slate-900 hover:bg-sky-700 rounded-lg cursor-pointer"
            >
              {t.showAll}
            </button>
          </div>
        ) : (
          <>
            {/* Mobile Compact Snap-Scroll Cards */}
            <div className="md:hidden mt-5 flex gap-3.5 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-2">
              {filteredItems.map((item) => {
                const selected = selectedScopeIds.includes(item.id);
                return (
                  <article
                    key={item.id}
                    className="min-w-[78%] snap-start p-4 bg-white border border-slate-200 rounded-xl flex flex-col justify-between"
                  >
                    <div>
                      <p className="font-mono text-xs font-semibold text-sky-800 tabular-nums">
                        {item.code}
                      </p>
                      <h3 className="mt-1.5 text-sm font-bold text-slate-900 leading-snug">
                        {item.name}
                      </h3>
                      <p className="mt-1 text-xs text-slate-600">
                        {item.summary}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => onToggleScopeId(item.id)}
                      className={`mt-3.5 w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 min-h-[38px] text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                        selected
                          ? 'bg-emerald-50 text-emerald-800 border border-emerald-300'
                          : 'bg-slate-900 text-white hover:bg-sky-700'
                      }`}
                    >
                      {selected ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>{t.addedBtn}</span>
                        </>
                      ) : (
                        <>
                          <Plus className="w-3.5 h-3.5" />
                          <span>{t.addMobileBtn}</span>
                        </>
                      )}
                    </button>
                  </article>
                );
              })}
            </div>

            {/* Desktop & Tablet Crisp Compact Schedule Table */}
            <div className="hidden md:block mt-5 overflow-x-auto bg-white border border-slate-200 rounded-xl">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-100/80 border-b border-slate-200 text-xs font-semibold text-slate-700">
                    <th className="py-2.5 px-4 whitespace-nowrap">{t.colCode}</th>
                    <th className="py-2.5 px-4">{t.colCategory}</th>
                    <th className="py-2.5 px-4 text-right whitespace-nowrap">
                      {t.colSelect}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-xs sm:text-sm">
                  {filteredItems.map((item) => {
                    const selected = selectedScopeIds.includes(item.id);
                    return (
                      <tr
                        key={item.id}
                        className="hover:bg-slate-50/90 transition-colors"
                      >
                        <td className="py-3 px-4 font-mono text-xs font-semibold text-sky-800 tabular-nums whitespace-nowrap">
                          {item.code}
                        </td>
                        <td className="py-3 px-4">
                          <span className="font-semibold text-slate-900">
                            {item.name}
                          </span>
                          <span className="text-slate-400 mx-2" aria-hidden="true">
                            ·
                          </span>
                          <span className="text-xs text-slate-600">
                            {item.summary}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-right whitespace-nowrap">
                          <button
                            type="button"
                            onClick={() => onToggleScopeId(item.id)}
                            className={`inline-flex items-center gap-1 px-2.5 py-1.5 min-h-[32px] text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                              selected
                                ? 'bg-emerald-50 text-emerald-800 border border-emerald-300'
                                : 'bg-slate-900 text-white hover:bg-sky-700'
                            }`}
                          >
                            {selected ? (
                              <>
                                <Check className="w-3.5 h-3.5" />
                                <span>{t.addedBtn}</span>
                              </>
                            ) : (
                              <>
                                <Plus className="w-3.5 h-3.5" />
                                <span>{t.addBtn}</span>
                              </>
                            )}
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
