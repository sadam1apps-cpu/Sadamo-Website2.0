import {useEffect, useState} from 'react';
import {ArrowUp} from 'lucide-react';
import {MotionConfig} from 'motion/react';
import {Language, UI_COPY} from './data/companyData';
import {
  navigateToRoute,
  useDocumentSeo,
  usePageRoute,
} from './utils/seoRoutes';
import {Navbar} from './components/Navbar';
import {PageHeader} from './components/PageHeader';
import {HeroSection} from './components/HeroSection';
import {AboutSection} from './components/AboutSection';
import {ServicesSection} from './components/ServicesSection';
import {CatalogSection} from './components/CatalogSection';
import {TeamAndPillarsSection} from './components/TeamAndPillarsSection';
import {ExecutionAndCoverageSection} from './components/ExecutionAndCoverageSection';
import {SustainabilitySection} from './components/SustainabilitySection';
import {ComplianceAndScheduleSection} from './components/ComplianceAndScheduleSection';
import {Footer} from './components/Footer';
import {InquiryChatWidget} from './components/InquiryChatWidget';

export default function App() {
  const currentRoute = usePageRoute();

  const [lang, setLang] = useState<Language>(() => {
    try {
      const saved = window.localStorage.getItem('stech-lang');
      return saved === 'pt' ? 'pt' : 'en';
    } catch {
      return 'en';
    }
  });
  const [selectedScopeIds, setSelectedScopeIds] = useState<string[]>([]);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useDocumentSeo(currentRoute, lang);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      window.localStorage.setItem('stech-lang', lang);
    } catch {
      // Ignore storage failures in restricted contexts
    }
  }, [lang]);

  useEffect(() => {
    const onScroll = () => {
      setShowBackToTop(window.scrollY > 480);
    };
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleToggleScopeId = (id: string) => {
    setSelectedScopeIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const handleRemoveScopeId = (id: string) => {
    setSelectedScopeIds((prev) => prev.filter((item) => item !== id));
  };

  const handleClearScope = () => {
    setSelectedScopeIds([]);
  };

  const handleProposalClick = () => {
    navigateToRoute('/contact', 'request-proposal');
  };

  const scrollToTop = () => {
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 overflow-x-clip">
        <Navbar
          currentRoute={currentRoute}
          lang={lang}
          onLanguageChange={setLang}
          selectedCount={selectedScopeIds.length}
          onProposalClick={handleProposalClick}
        />

        <main className="flex-1">
          {currentRoute === '/' && (
            <>
              <HeroSection
                lang={lang}
                onProposalClick={handleProposalClick}
              />
              <AboutSection lang={lang} />
              <ServicesSection
                lang={lang}
                selectedScopeIds={selectedScopeIds}
                onToggleScopeId={handleToggleScopeId}
              />
              <CatalogSection
                lang={lang}
                selectedScopeIds={selectedScopeIds}
                onToggleScopeId={handleToggleScopeId}
                onProceedToSchedule={handleProposalClick}
              />
              <TeamAndPillarsSection lang={lang} />
              <ExecutionAndCoverageSection lang={lang} />
              <SustainabilitySection lang={lang} />
              <ComplianceAndScheduleSection
                lang={lang}
                selectedScopeIds={selectedScopeIds}
                onRemoveScopeId={handleRemoveScopeId}
                onClearScope={handleClearScope}
              />
            </>
          )}

          {currentRoute === '/about' && (
            <>
              <PageHeader route="/about" lang={lang} />
              <AboutSection lang={lang} isStandalonePage />
              <ExecutionAndCoverageSection lang={lang} />
              <SustainabilitySection lang={lang} />
            </>
          )}

          {currentRoute === '/services' && (
            <>
              <PageHeader route="/services" lang={lang} />
              <ServicesSection
                lang={lang}
                selectedScopeIds={selectedScopeIds}
                onToggleScopeId={handleToggleScopeId}
              />
              <CatalogSection
                lang={lang}
                selectedScopeIds={selectedScopeIds}
                onToggleScopeId={handleToggleScopeId}
                onProceedToSchedule={handleProposalClick}
              />
              <ExecutionAndCoverageSection lang={lang} />
            </>
          )}

          {currentRoute === '/why-choose-us' && (
            <>
              <PageHeader route="/why-choose-us" lang={lang} />
              <TeamAndPillarsSection lang={lang} />
              <SustainabilitySection lang={lang} />
            </>
          )}

          {currentRoute === '/contact' && (
            <>
              <PageHeader route="/contact" lang={lang} />
              <ComplianceAndScheduleSection
                lang={lang}
                selectedScopeIds={selectedScopeIds}
                onRemoveScopeId={handleRemoveScopeId}
                onClearScope={handleClearScope}
              />
            </>
          )}
        </main>

        <Footer lang={lang} onLanguageChange={setLang} />

        {showBackToTop && (
          <button
            type="button"
            onClick={scrollToTop}
            aria-label={UI_COPY[lang].footer.backToTop}
            className="fixed bottom-4 left-4 sm:bottom-5 sm:left-5 z-30 inline-flex items-center justify-center w-11 h-11 rounded-lg bg-slate-900 text-white border border-slate-700 shadow-lg hover:bg-sky-700 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        )}

        <InquiryChatWidget lang={lang} selectedScopeIds={selectedScopeIds} />
      </div>
    </MotionConfig>
  );
}
