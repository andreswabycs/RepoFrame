import {CheckCircle2, Moon, Sun, X} from 'lucide-react';
import {useCallback, useEffect, useMemo, useRef, useState} from 'react';
import {AiBuilderSection} from './components/AiBuilderSection';
import {AtmosphericFooter} from './components/AtmosphericFooter';
import {
  AuthCheckoutModal,
  AuthModalMode,
} from './components/AuthCheckoutModal';
import {FaqSection} from './components/FaqSection';
import {HeroSection} from './components/HeroSection';
import {McpHubSection} from './components/McpHubSection';
import {MobileBottomNav} from './components/MobileBottomNav';
import {PreviewInspectorModal} from './components/PreviewInspectorModal';
import {PricingSection} from './components/PricingSection';
import {TemplateGrid} from './components/TemplateGrid';
import {TopBar} from './components/TopBar';
import {
  ALL_SHOWCASE_ITEMS,
  buildBusinessRemixPrompt,
  matchTemplatesForBusiness,
} from './data/showcaseCards';
import {SecurityDefaults} from './lib/promptUpgrade';
import {
  AvailabilityFilter,
  BusinessBrief,
  GallerySort,
  MobileNavView,
  PricingTier,
  ShowcaseCategory,
  ShowcaseItem,
} from './types/repo';
import {copyPlainText, sanitizeUserInput} from './utils/sanitize';

const LIKES_STORAGE_KEY = 'repoframe:likes:v1';
const THEME_STORAGE_KEY = 'repoframe:theme:v1';

const DEFAULT_BRIEF: BusinessBrief = {
  businessName: '',
  whatItDoes: '',
  audience: '',
  styleMood: 'Bold Poster',
};

const DEFAULT_SECURITY: SecurityDefaults = {
  inputSanitization: true,
  parameterizedSql: true,
  uuidIsolation: true,
  webhookVerification: true,
};

function readInitialTheme(): boolean {
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'light') return false;
    if (saved === 'dark') return true;
  } catch {
    // Ignore storage errors
  }
  return true;
}

function readInitialLikes(): string[] {
  try {
    const raw = localStorage.getItem(LIKES_STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed.filter((x): x is string => typeof x === 'string').slice(0, 200);
    }
  } catch {
    // Ignore storage errors
  }
  return [];
}

export default function App() {
  const [isDark, setIsDark] = useState<boolean>(readInitialTheme);
  const [likedIds, setLikedIds] = useState<string[]>(readInitialLikes);

  const [sort, setSort] = useState<GallerySort>('Featured');
  const [category, setCategory] = useState<ShowcaseCategory>('All');
  const [availability, setAvailability] = useState<AvailabilityFilter>('All');

  const [businessIdea, setBusinessIdea] = useState('');
  const [businessBrief, setBusinessBrief] = useState<BusinessBrief>(DEFAULT_BRIEF);
  const [selectedBuilderTemplateId, setSelectedBuilderTemplateId] = useState<
    string | null
  >(null);
  const [hasGeneratedRemix, setHasGeneratedRemix] = useState(false);
  const [securityDefaults, setSecurityDefaults] =
    useState<SecurityDefaults>(DEFAULT_SECURITY);

  const [inspectedItem, setInspectedItem] = useState<ShowcaseItem | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeMobileView, setActiveMobileView] =
    useState<MobileNavView>('library');

  const [authOpen, setAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState<AuthModalMode>('login');
  const [selectedPlanId, setSelectedPlanId] =
    useState<PricingTier['id']>('builder');

  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const notify = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
      toastTimerRef.current = null;
    }, 2600);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  // Sync dual-theme root class + localStorage
  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage errors
    }
  }, [isDark]);

  // Persist favorites in localStorage
  useEffect(() => {
    try {
      localStorage.setItem(LIKES_STORAGE_KEY, JSON.stringify(likedIds));
    } catch {
      // Ignore storage errors
    }
  }, [likedIds]);

  const toggleLike = useCallback(
    (id: string) => {
      setLikedIds((prev) => {
        const exists = prev.includes(id);
        notify(exists ? 'Removed from favorites' : 'Saved to favorites');
        return exists ? prev.filter((item) => item !== id) : [...prev, id];
      });
    },
    [notify],
  );

  const scrollToSection = useCallback((sectionId: string) => {
    setMobileMenuOpen(false);
    if (sectionId === 'library') setActiveMobileView('library');
    if (sectionId === 'ai-builder') setActiveMobileView('builder');
    if (sectionId === 'mcp') setActiveMobileView('mcp');
    if (sectionId === 'pricing') setActiveMobileView('pricing');

    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  }, []);

  const handleMobileNavSelect = useCallback(
    (view: MobileNavView) => {
      setActiveMobileView(view);
      const map: Record<MobileNavView, string> = {
        library: 'library',
        builder: 'ai-builder',
        mcp: 'mcp',
        pricing: 'pricing',
      };
      scrollToSection(map[view]);
    },
    [scrollToSection],
  );

  const handleGenerateFromHero = useCallback(
    (rawIdea: string) => {
      const cleaned = sanitizeUserInput(rawIdea, 220).trim();
      setBusinessIdea(cleaned);
      const inferredName = cleaned
        .replace(/^(a|an|the)\s+/i, '')
        .split(/\s+/)
        .slice(0, 3)
        .join(' ');
      const nextBrief: BusinessBrief = {
        ...businessBrief,
        businessName: businessBrief.businessName.trim() || inferredName,
        whatItDoes: cleaned,
      };
      setBusinessBrief(nextBrief);
      const matches = matchTemplatesForBusiness(nextBrief);
      if (matches[0]) {
        setSelectedBuilderTemplateId(matches[0].id);
      }
      setHasGeneratedRemix(true);
      notify('Matched top 3 templates for your business');
      scrollToSection('ai-builder');
    },
    [businessBrief, notify, scrollToSection],
  );

  const handleCopyStarterForTool = useCallback(
    async (toolLabel: string) => {
      const lead = ALL_SHOWCASE_ITEMS[0];
      const prompt = buildBusinessRemixPrompt(lead, {
        ...businessBrief,
        whatItDoes:
          businessIdea.trim() ||
          businessBrief.whatItDoes.trim() ||
          'A crisp, high-converting web app built on a proven visual system.',
      });
      await copyPlainText(prompt);
      notify(`Starter prompt copied — paste into ${toolLabel}`);
    },
    [businessBrief, businessIdea, notify],
  );

  const handleUseInBuilder = useCallback(
    (item: ShowcaseItem) => {
      setSelectedBuilderTemplateId(item.id);
      setHasGeneratedRemix(true);
      scrollToSection('ai-builder');
      notify(`Loaded "${item.title}" in AI Builder`);
    },
    [notify, scrollToSection],
  );

  const handleOpenAuth = useCallback((mode: 'login' | 'signup') => {
    setAuthMode(mode);
    setAuthOpen(true);
    setMobileMenuOpen(false);
  }, []);

  const handleOpenCheckout = useCallback(
    (planId: PricingTier['id']) => {
      if (planId === 'free') {
        setAuthMode('signup');
        setAuthOpen(true);
        return;
      }
      setSelectedPlanId(planId);
      setAuthMode('checkout');
      setAuthOpen(true);
    },
    [],
  );

  const filteredItems = useMemo(() => {
    const base = ALL_SHOWCASE_ITEMS.filter((item) => {
      if (category !== 'All' && item.category !== category) return false;
      if (availability === 'Free' && !item.isFree) return false;
      if (availability === 'Paid' && item.isFree) return false;
      return true;
    });

    const sorted = [...base];
    if (sort === 'Featured') {
      sorted.sort((a, b) => a.featuredRank - b.featuredRank);
    } else if (sort === 'Popular') {
      sorted.sort((a, b) => b.popularScore - a.popularScore);
    } else {
      sorted.sort((a, b) => a.recentRank - b.recentRank);
    }
    return sorted;
  }, [sort, category, availability]);

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F8FA] text-zinc-950 dark:bg-[#0A0A0C] dark:text-[#FAFAFA] transition-colors">
      <TopBar
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
        onNavigate={scrollToSection}
        onOpenAuth={handleOpenAuth}
        onOpenMobileMenu={() => setMobileMenuOpen(true)}
      />

      {/* Mobile slide-over navigation drawer (<1024px) */}
      {mobileMenuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation menu"
          className="lg:hidden fixed inset-0 z-50 flex"
        >
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-xs"
            onClick={() => setMobileMenuOpen(false)}
          />
          <aside className="relative w-72 max-w-[82vw] h-full bg-white dark:bg-[#121216] border-r border-zinc-200 dark:border-[#24242C] p-6 flex flex-col justify-between shadow-2xl">
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-zinc-200 dark:border-[#24242C]">
                <span className="font-display text-base font-bold tracking-tight">
                  RepoFrame
                </span>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close navigation menu"
                  className="w-8 h-8 rounded-lg inline-flex items-center justify-center text-zinc-500 dark:text-[#A1A1AA] hover:bg-zinc-100 dark:hover:bg-[#1A1A20]"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <nav className="mt-6 flex flex-col gap-1">
                {[
                  {id: 'library', label: 'Library'},
                  {id: 'ai-builder', label: 'AI Builder', pill: 'New'},
                  {id: 'mcp', label: 'MCP'},
                  {id: 'pricing', label: 'Pricing'},
                  {id: 'faq', label: 'FAQ'},
                ].map((link) => (
                  <button
                    key={link.id}
                    type="button"
                    onClick={() => scrollToSection(link.id)}
                    className="h-11 px-3 rounded-xl flex items-center justify-between text-sm font-medium text-zinc-800 dark:text-[#E4E4E7] hover:bg-zinc-100 dark:hover:bg-[#1A1A20] text-left cursor-pointer"
                  >
                    <span>{link.label}</span>
                    {link.pill && (
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-[#C26D44]/15 text-[#C26D44]">
                        {link.pill}
                      </span>
                    )}
                  </button>
                ))}
              </nav>
            </div>

            <div className="space-y-3 pt-6 border-t border-zinc-200 dark:border-[#24242C]">
              <button
                type="button"
                onClick={() => setIsDark((prev) => !prev)}
                className="w-full h-10 px-3 rounded-xl border border-zinc-200 dark:border-[#2A2A34] flex items-center justify-between text-xs font-medium cursor-pointer"
              >
                <span>{isDark ? 'Dark mode' : 'Light mode'}</span>
                {isDark ? (
                  <Moon className="w-4 h-4 text-[#F59E0B]" />
                ) : (
                  <Sun className="w-4 h-4 text-zinc-700" />
                )}
              </button>
              <button
                type="button"
                onClick={() => handleOpenAuth('login')}
                className="w-full h-10 rounded-full border border-zinc-300 dark:border-[#2A2A34] text-xs font-semibold cursor-pointer"
              >
                Log in
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  scrollToSection('pricing');
                }}
                className="w-full h-10 rounded-full bg-zinc-950 text-white dark:bg-[#FAFAFA] dark:text-[#0A0A0C] text-xs font-semibold cursor-pointer"
              >
                Get full access
              </button>
            </div>
          </aside>
        </div>
      )}

      <main className="flex-1">
        <HeroSection
          businessIdea={businessIdea}
          onBusinessIdeaChange={setBusinessIdea}
          onGenerateBusiness={handleGenerateFromHero}
          onScrollToPricing={() => scrollToSection('pricing')}
          onCopyStarterForTool={handleCopyStarterForTool}
          onInspectFeatured={setInspectedItem}
        />

        <TemplateGrid
          items={filteredItems}
          sort={sort}
          onSortChange={setSort}
          category={category}
          onCategoryChange={setCategory}
          availability={availability}
          onAvailabilityChange={setAvailability}
          likedIds={likedIds}
          onToggleLike={toggleLike}
          onSelectItem={setInspectedItem}
        />

        <AiBuilderSection
          brief={businessBrief}
          onBriefChange={setBusinessBrief}
          selectedTemplateId={selectedBuilderTemplateId}
          onSelectTemplateId={setSelectedBuilderTemplateId}
          securityDefaults={securityDefaults}
          onSecurityChange={setSecurityDefaults}
          hasGeneratedRemix={hasGeneratedRemix}
          onGenerateRemix={() => {
            setHasGeneratedRemix(true);
            notify('Generated live remix and paste-ready AI prompt');
          }}
          onOpenCheckout={handleOpenCheckout}
          onNotify={notify}
        />

        <McpHubSection
          onOpenAuth={() => handleOpenAuth('signup')}
          onNotify={notify}
        />

        <PricingSection onSelectTier={handleOpenCheckout} />

        <FaqSection />
      </main>

      <AtmosphericFooter
        onNavigate={scrollToSection}
        onOpenAccess={() => scrollToSection('pricing')}
      />

      <MobileBottomNav
        activeView={activeMobileView}
        onSelect={handleMobileNavSelect}
      />

      <PreviewInspectorModal
        item={inspectedItem}
        allItems={filteredItems.length > 0 ? filteredItems : ALL_SHOWCASE_ITEMS}
        onSelectItem={setInspectedItem}
        businessIdea={businessIdea}
        businessBrief={businessBrief}
        securityDefaults={securityDefaults}
        onSecurityChange={setSecurityDefaults}
        isLiked={inspectedItem ? likedIds.includes(inspectedItem.id) : false}
        onToggleLike={toggleLike}
        onClose={() => setInspectedItem(null)}
        onUseInBuilder={handleUseInBuilder}
        onNotify={notify}
      />

      <AuthCheckoutModal
        isOpen={authOpen}
        mode={authMode}
        selectedPlanId={selectedPlanId}
        onModeChange={setAuthMode}
        onPlanChange={setSelectedPlanId}
        onClose={() => setAuthOpen(false)}
        onNotify={notify}
      />

      {/* Global Toast Notification */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 lg:bottom-6 left-1/2 -translate-x-1/2 z-[60] max-w-[92vw] inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-zinc-950 text-[#FAFAFA] border border-[#2A2A34] shadow-2xl text-xs font-medium whitespace-nowrap"
        >
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
          <span className="truncate">{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
