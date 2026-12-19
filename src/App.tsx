import {X} from 'lucide-react';
import {useEffect, useMemo, useState} from 'react';
import {AtmosphericFooter} from './components/AtmosphericFooter';
import {CommandSearchModal} from './components/CommandSearchModal';
import {HeroSection} from './components/HeroSection';
import {MobileBottomNav} from './components/MobileBottomNav';
import {TemplateDrawer} from './components/TemplateDrawer';
import {TemplateGrid} from './components/TemplateGrid';
import {TopBar} from './components/TopBar';
import {WorkflowSection} from './components/WorkflowSection';
import {
  CATALOG_REPOS,
  CATEGORY_TABS,
  DEFAULT_NARRATIVE,
  STACK_TEMPLATES,
} from './data/catalog';
import {
  CatalogRepo,
  CategoryFilter,
  MobileNavView,
  ProductNarrative,
  PromptMode,
  SavedNarrativePreset,
  SecurityCheckId,
  TargetStackId,
} from './types/repo';
import {assembleGlobalSystemPrompt} from './utils/promptBuilder';
import {
  copyPlainText,
  normalizeSearchQuery,
  sanitizeUserInput,
} from './utils/sanitize';

const FAVORITES_KEY = 'repoframe:favorites:v2';
const NARRATIVE_KEY = 'repoframe:narrative:v2';
const PRESETS_KEY = 'repoframe:presets:v2';

function loadFavorites(): string[] {
  try {
    const raw = localStorage.getItem(FAVORITES_KEY);
    if (!raw) return ['awesome-design-md', 'hallmark', 'three-js', 'mengto-fishing'];
    const parsed: unknown = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed.filter((id): id is string => typeof id === 'string');
    }
  } catch {
    // Ignore storage read errors
  }
  return ['awesome-design-md', 'hallmark', 'three-js', 'mengto-fishing'];
}

function loadNarrative(): ProductNarrative {
  try {
    const raw = localStorage.getItem(NARRATIVE_KEY);
    if (!raw) return DEFAULT_NARRATIVE;
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed === 'object' && parsed !== null) {
      const obj = parsed as Partial<ProductNarrative>;
      return {
        productName:
          typeof obj.productName === 'string'
            ? sanitizeUserInput(obj.productName, 60)
            : DEFAULT_NARRATIVE.productName,
        narrativeArc:
          typeof obj.narrativeArc === 'string'
            ? sanitizeUserInput(obj.narrativeArc, 240)
            : DEFAULT_NARRATIVE.narrativeArc,
        visualMood:
          typeof obj.visualMood === 'string'
            ? sanitizeUserInput(obj.visualMood, 60)
            : DEFAULT_NARRATIVE.visualMood,
      };
    }
  } catch {
    // Ignore storage read errors
  }
  return DEFAULT_NARRATIVE;
}

function loadPresets(): SavedNarrativePreset[] {
  try {
    const raw = localStorage.getItem(PRESETS_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed.filter(
        (p): p is SavedNarrativePreset =>
          typeof p === 'object' &&
          p !== null &&
          typeof (p as SavedNarrativePreset).id === 'string' &&
          typeof (p as SavedNarrativePreset).name === 'string' &&
          typeof (p as SavedNarrativePreset).narrative === 'object',
      );
    }
  } catch {
    // Ignore storage read errors
  }
  return [];
}

export default function App() {
  const [category, setCategory] = useState<CategoryFilter>('All');
  const [activeMood, setActiveMood] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [onlyFavorites, setOnlyFavorites] = useState(false);
  const [favorites, setFavorites] = useState<string[]>(loadFavorites);

  const [narrative, setNarrative] = useState<ProductNarrative>(loadNarrative);
  const [presets, setPresets] = useState<SavedNarrativePreset[]>(loadPresets);
  const [stackId, setStackId] = useState<TargetStackId>('static-cloudflare');
  const [promptMode, setPromptMode] = useState<PromptMode>('build-prompt');
  const [securityIds, setSecurityIds] = useState<SecurityCheckId[]>([
    'sanitize-inputs',
    'server-secrets',
  ]);

  const [drawerRepo, setDrawerRepo] = useState<CatalogRepo | null>(null);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [copiedSystemPrompt, setCopiedSystemPrompt] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
    } catch {
      // Ignore quota errors
    }
  }, [favorites]);

  useEffect(() => {
    try {
      localStorage.setItem(NARRATIVE_KEY, JSON.stringify(narrative));
    } catch {
      // Ignore quota errors
    }
  }, [narrative]);

  useEffect(() => {
    try {
      localStorage.setItem(PRESETS_KEY, JSON.stringify(presets));
    } catch {
      // Ignore quota errors
    }
  }, [presets]);

  // Global Cmd+K / Ctrl+K shortcut
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsSearchOpen((open) => !open);
      } else if (e.key === 'Escape' && isMobileMenuOpen) {
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isMobileMenuOpen]);

  const filteredRepos = useMemo(() => {
    const q = normalizeSearchQuery(searchQuery);
    return CATALOG_REPOS.filter((repo) => {
      if (category !== 'All' && repo.category !== category) return false;
      if (activeMood && !repo.moods.includes(activeMood)) return false;
      if (onlyFavorites && !favorites.includes(repo.id)) return false;
      if (!q) return true;
      const hay = [
        repo.name,
        repo.owner,
        repo.category,
        repo.summary,
        repo.reworkableFor,
        ...repo.moods,
        ...repo.swatches,
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });
  }, [category, activeMood, onlyFavorites, favorites, searchQuery]);

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) el.scrollIntoView({behavior: 'smooth', block: 'start'});
  };

  const handleNavigateCategory = (nextCat: CategoryFilter, sectionId: string) => {
    if (sectionId === 'explore') {
      setCategory(nextCat);
      setOnlyFavorites(false);
    }
    setIsMobileMenuOpen(false);
    scrollToSection(sectionId);
  };

  const handleStackChange = (nextStack: TargetStackId) => {
    setStackId(nextStack);
    const meta = STACK_TEMPLATES.find((s) => s.id === nextStack);
    if (meta) setSecurityIds(meta.recommendedSecurity);
  };

  const handleToggleFavorite = (id: string) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const handleToggleSecurity = (id: SecurityCheckId) => {
    setSecurityIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const handleSavePreset = (name: string) => {
    const cleanName = sanitizeUserInput(name, 40).trim();
    if (!cleanName || !drawerRepo) return;
    const next: SavedNarrativePreset = {
      id: `preset-${Date.now()}`,
      name: cleanName,
      repoId: drawerRepo.id,
      stackId,
      mode: promptMode,
      securityIds,
      narrative: {
        productName: sanitizeUserInput(narrative.productName, 60),
        narrativeArc: sanitizeUserInput(narrative.narrativeArc, 240),
        visualMood: sanitizeUserInput(narrative.visualMood, 60),
      },
      updatedAt: new Date().toISOString(),
    };
    setPresets((prev) => [next, ...prev.slice(0, 7)]);
  };

  const handleLoadPreset = (preset: SavedNarrativePreset) => {
    const target = CATALOG_REPOS.find((r) => r.id === preset.repoId);
    if (target) setDrawerRepo(target);
    setStackId(preset.stackId);
    setPromptMode(preset.mode);
    setSecurityIds(preset.securityIds);
    setNarrative({
      productName: sanitizeUserInput(preset.narrative.productName, 60),
      narrativeArc: sanitizeUserInput(preset.narrative.narrativeArc, 240),
      visualMood: sanitizeUserInput(preset.narrative.visualMood, 60),
    });
  };

  const handleCopyGlobalSystemPrompt = async () => {
    const text = assembleGlobalSystemPrompt(narrative, stackId);
    const ok = await copyPlainText(text);
    if (ok) {
      setCopiedSystemPrompt(true);
      setTimeout(() => setCopiedSystemPrompt(false), 1800);
    }
  };

  const handleOpenBuilder = () => {
    setDrawerRepo((current) => current ?? filteredRepos[0] ?? CATALOG_REPOS[0]);
  };

  const handleMobileNav = (view: MobileNavView) => {
    if (view === 'explore') {
      setDrawerRepo(null);
      setOnlyFavorites(false);
      scrollToSection('explore');
    } else if (view === 'favorites') {
      setDrawerRepo(null);
      setCategory('All');
      setActiveMood(null);
      setOnlyFavorites(true);
      scrollToSection('explore');
    } else {
      handleOpenBuilder();
    }
  };

  const activeMobileView: MobileNavView = drawerRepo
    ? 'prompt'
    : onlyFavorites
      ? 'favorites'
      : 'explore';

  return (
    <div className="min-h-screen w-full bg-[#08080A] text-[#FAFAFA] flex flex-col">
      <TopBar
        onNavigateCategory={handleNavigateCategory}
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenBuilder={handleOpenBuilder}
        onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
      />

      <main className="flex-1">
        <HeroSection
          totalCount={CATALOG_REPOS.length}
          copiedSystemPrompt={copiedSystemPrompt}
          onBrowseTemplates={() => scrollToSection('explore')}
          onCopySystemPrompt={handleCopyGlobalSystemPrompt}
          onSelectCategoryPill={(cat) => {
            setCategory(cat);
            setOnlyFavorites(false);
            scrollToSection('explore');
          }}
        />

        <TemplateGrid
          repos={filteredRepos}
          totalCount={CATALOG_REPOS.length}
          category={category}
          onCategoryChange={setCategory}
          activeMood={activeMood}
          onMoodChange={setActiveMood}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onOpenSearch={() => setIsSearchOpen(true)}
          favorites={favorites}
          onToggleFavorite={handleToggleFavorite}
          onlyFavorites={onlyFavorites}
          onToggleOnlyFavorites={() => setOnlyFavorites((v) => !v)}
          onSelectRepo={(repo) => setDrawerRepo(repo)}
        />

        <WorkflowSection
          activeStackId={stackId}
          onSelectStackAndOpen={(nextStack) => {
            handleStackChange(nextStack);
            handleOpenBuilder();
          }}
        />
      </main>

      <AtmosphericFooter
        onBrowseTemplates={() => scrollToSection('explore')}
        onOpenBuilder={handleOpenBuilder}
        onSelectCategory={(cat) => {
          setCategory(cat);
          setOnlyFavorites(false);
          scrollToSection('explore');
        }}
      />

      {/* Mobile Navigation Drawer */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 md:hidden flex"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation drawer"
        >
          <div
            className="fixed inset-0 bg-black/75 backdrop-blur-sm"
            onClick={() => setIsMobileMenuOpen(false)}
          />
          <div className="relative z-10 w-72 max-w-[82vw] h-full bg-[#111114] border-r border-white/10 p-5 flex flex-col justify-between">
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-[#FAFAFA]">
                  RepoFrame
                </span>
                <button
                  type="button"
                  onClick={() => setIsMobileMenuOpen(false)}
                  aria-label="Close navigation menu"
                  className="inline-flex items-center justify-center w-8 h-8 rounded-lg text-[#A1A1AA] hover:text-[#FAFAFA]"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-1">
                {CATEGORY_TABS.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => handleNavigateCategory(cat, 'explore')}
                    className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                      category === cat && !onlyFavorites
                        ? 'bg-[#FFFFFF] text-[#08080A]'
                        : 'text-[#A1A1AA] hover:text-[#FAFAFA] hover:bg-white/5'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                setIsMobileMenuOpen(false);
                handleOpenBuilder();
              }}
              className="w-full h-10 rounded-full bg-[#FFFFFF] text-[#08080A] text-xs font-semibold"
            >
              Open Prompt Builder
            </button>
          </div>
        </div>
      )}

      {/* Slide-Over Template & Prompt Builder Drawer */}
      <TemplateDrawer
        repo={drawerRepo}
        onClose={() => setDrawerRepo(null)}
        isFavorite={drawerRepo ? favorites.includes(drawerRepo.id) : false}
        onToggleFavorite={handleToggleFavorite}
        narrative={narrative}
        onNarrativeChange={setNarrative}
        stackId={stackId}
        onStackChange={handleStackChange}
        mode={promptMode}
        onModeChange={setPromptMode}
        securityIds={securityIds}
        onToggleSecurity={handleToggleSecurity}
        presets={presets}
        onSavePreset={handleSavePreset}
        onLoadPreset={handleLoadPreset}
        onDeletePreset={(id) =>
          setPresets((prev) => prev.filter((p) => p.id !== id))
        }
      />

      {/* Global Cmd+K Search */}
      <CommandSearchModal
        isOpen={isSearchOpen}
        repos={CATALOG_REPOS}
        onSelect={(repo) => setDrawerRepo(repo)}
        onClose={() => setIsSearchOpen(false)}
      />

      {/* Mobile Compact Bottom Bar */}
      <MobileBottomNav
        activeView={activeMobileView}
        favoritesCount={favorites.length}
        onSelect={handleMobileNav}
      />
    </div>
  );
}
