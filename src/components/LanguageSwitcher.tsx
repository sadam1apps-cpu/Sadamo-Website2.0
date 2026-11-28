import {Globe} from 'lucide-react';
import {Language} from '../data/companyData';

interface LanguageSwitcherProps {
  lang: Language;
  onChange: (lang: Language) => void;
  variant?: 'dark' | 'light';
}

export function LanguageSwitcher({
  lang,
  onChange,
  variant = 'dark',
}: LanguageSwitcherProps) {
  const isDark = variant === 'dark';

  return (
    <div
      className={`inline-flex items-center rounded-lg border p-0.5 shrink-0 transition-colors ${
        isDark
          ? 'bg-slate-900/90 border-slate-700/80'
          : 'bg-slate-100 border-slate-200'
      }`}
      role="group"
      aria-label="Language selector"
    >
      <span
        className={`inline-flex items-center justify-center pl-2 pr-1.5 ${
          isDark ? 'text-sky-400' : 'text-sky-700'
        }`}
        aria-hidden="true"
      >
        <Globe className="w-3.5 h-3.5" strokeWidth={1.85} />
      </span>

      <button
        type="button"
        onClick={() => onChange('en')}
        aria-pressed={lang === 'en'}
        aria-label="English"
        title="English"
        className={`px-2.5 py-1 min-h-[28px] text-[11px] font-semibold tracking-wider uppercase rounded-md transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-sky-400 ${
          lang === 'en'
            ? isDark
              ? 'bg-slate-800 text-white border border-sky-400/50 shadow-xs'
              : 'bg-white text-slate-900 border border-slate-200 shadow-xs'
            : isDark
              ? 'text-slate-400 hover:text-white border border-transparent'
              : 'text-slate-600 hover:text-slate-900 border border-transparent'
        }`}
      >
        EN
      </button>

      <span
        aria-hidden="true"
        className={`w-px h-3.5 mx-0.5 ${
          isDark ? 'bg-slate-800' : 'bg-slate-300'
        }`}
      />

      <button
        type="button"
        onClick={() => onChange('pt')}
        aria-pressed={lang === 'pt'}
        aria-label="Português"
        title="Português"
        className={`px-2.5 py-1 min-h-[28px] text-[11px] font-semibold tracking-wider uppercase rounded-md transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-sky-400 ${
          lang === 'pt'
            ? isDark
              ? 'bg-slate-800 text-white border border-sky-400/50 shadow-xs'
              : 'bg-white text-slate-900 border border-slate-200 shadow-xs'
            : isDark
              ? 'text-slate-400 hover:text-white border border-transparent'
              : 'text-slate-600 hover:text-slate-900 border border-transparent'
        }`}
      >
        PT
      </button>
    </div>
  );
}
