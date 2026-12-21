import {X} from 'lucide-react';
import {useEffect, useMemo, useState} from 'react';
import {AtmosphericFooter} from './components/AtmosphericFooter';
import {BeforeAfterSection} from './components/BeforeAfterSection';
import {CommandSearchModal} from './components/CommandSearchModal';
import {FaqSection} from './components/FaqSection';
import {HeroSection} from './components/HeroSection';
import {MobileBottomNav} from './components/MobileBottomNav';
import {PreviewRemixModal} from './components/PreviewRemixModal';
import {StackTierSection} from './components/StackTierSection';
import {TemplateGrid} from './components/TemplateGrid';
import {TopBar} from './components/TopBar';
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
  StyleTag,
  TargetStackId,
} from './types/repo';
import {normalizeSearchQuery, sanitizeUserInput} from './utils/sanitize';

const FAVORITES_KEY = 'gridcraft:favorites:v2';
const NARRATIVE_KEY = 'gridcraft:narrative:v2';
const PRESETS_KEY = 'gridcraft:presets:v2';

function detectDemoMode(): boolean {
  try {
    return new URLSearchParams(window.location.search).get('mode') === 'demo';
  } catch {
    return false;
  }
}

function loadFavorites(): string[] {
  const defaults = ['awesome-design-md', 'hallmark', 'motion', 'three-js'];
  try {
    const raw =
      localStorage.getItem(FAVORITES_KEY) ??
      localStorage.getItem('gridcraft:favorites:v1') ??
      localStorage.getItem('repoframe:favorites:v4');
    if (!raw) return defaults;
    const parsed: unknown = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed.filter((id): id is string => typeof id === 'string');
    }
  } catch {
    // Ignore storage read errors
  }
  return defaults;
}

function loadNarrative(): ProductNarrative {
  try {
    const raw =
      localStorage.getItem(NARRATIVE_KEY) ??
      localStorage.getItem('gridcraft:narrative:v1') ??
      localStorage.getItem('repoframe:narrative:v4');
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
    const raw =
      localStorage.getItem(PRESETS_KEY) ??
      localStorage.getItem('gridcraft:presets:v1') ??
      localStorage.getItem('repoframe:presets:v4');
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
  const isDemoMode = useMemo(detectDemoMode, []);
  const [category, setCategory] = useState<CategoryFilter>('All');
  const [activeStyle, setActiveStyle] = useState<StyleTag | null>(null);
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

  const [modalRepo, setModalRepo] = useState<CatalogRepo | null>(null);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Skip writing to localStorage when opened via isolated public demo route (/?mode=demo)
  useEffect(() => {
    if (isDemoMode) return;
    try {
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
    } catch {
      // Ignore quota errors
    }
  }, [favorites, isDemoMode]);

  useEffect(() => {
    if (isDemoMode) return;
    try {
      localStorage.setItem(NARRATIVE_KEY, JSON.stringify(narrative));
    } catch {
      // Ignore quota errors
    }
  }, [narrative, isDemoMode]);

  useEffect(() => {
    if (isDemoMode) return;
    try {
      localStorage.setItem(PRESETS_KEY, JSON.stringify(presets));
    } catch {
      // Ignore quota errors
    }
  }, [presets, isDemoMode]);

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
    const crossTagByCategory: Partial<Record<CategoryFilter, string>> = {
      'Animation & Motion': 'animation-motion',
      'Web 3D & Shaders': 'web-3d',
      'Game Dev & MCPs': 'game-dev',
      'UI Galleries': 'ui-galleries',
    };

    return CATALOG_REPOS.filter((repo) => {
      if (category !== 'All') {
        const crossTag = crossTagByCategory[category];
        const matchesCategory =
          repo.category === category ||
          (crossTag ? repo.tags.includes(crossTag) : false);
        if (!matchesCategory) return false;
      }
      if (activeStyle && !repo.styleTags.includes(activeStyle)) return false;
      if (onlyFavorites && !favorites.includes(repo.id)) return false;
      if (!q) return true;
      const hay = [
        repo.name,
        repo.owner,
        repo.category,
        repo.url ?? '',
        repo.summary,
        repo.reworkableFor,
        ...repo.styleTags,
        ...repo.tags,
        ...repo.swatches,
        ...repo.keepRules,
        ...repo.adaptRules,
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });
  }, [category, activeStyle, onlyFavorites, favorites, searchQuery]);

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) el.scrollIntoView({behavior: 'smooth', block: 'start'});
  };

  const handleNavigateCategory = (nextCat: CategoryFilter, sectionId: string) => {
    if (sectionId === 'library') {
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
    if (!cleanName || !modalRepo) return;
    const next: SavedNarrativePreset = {
      id: `preset-${Date.now()}`,
      name: cleanName,
      repoId: modalRepo.id,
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
    if (target) setModalRepo(target);
    setStackId(preset.stackId);
    setPromptMode(preset.mode);
    setSecurityIds(preset.securityIds);
    setNarrative({
      productName: sanitizeUserInput(preset.narrative.productName, 60),
      narrativeArc: sanitizeUserInput(preset.narrative.narrativeArc, 240),
      visualMood: sanitizeUserInput(preset.narrative.visualMood, 60),
    });
  };

  const handleOpenRemixer = () => {
    setModalRepo((curr) => curr ?? filteredRepos[0] ?? CATALOG_REPOS[0]);
  };

  const handleMobileNav = (view: MobileNavView) => {
    if (view === 'library') {
      setModalRepo(null);
      setOnlyFavorites(false);
      scrollToSection('library');
    } else if (view === 'explore') {
      setModalRepo(null);
      setIsSearchOpen(true);
    } else if (view === 'remixer') {
      handleOpenRemixer();
    } else {
      setModalRepo(null);
      setCategory('All');
      setActiveStyle(null);
      setOnlyFavorites(true);
      scrollToSection('library');
    }
  };

  const activeMobileView: MobileNavView = modalRepo
    ? 'remixer'
    : isSearchOpen
      ? 'explore'
      : onlyFavorites
        ? 'saved'
        : 'library';

  return (
    <div className="min-h-screen w-full bg-[#0A0A0C] text-[#FAFAFA] flex flex-col">
      <TopBar
        onNavigateCategory={handleNavigateCategory}
        onOpenLibrary={() => scrollToSection('library')}
        onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
      />

      <main className="flex-1">
        <HeroSection
          repos={CATALOG_REPOS}
          isDemoMode={isDemoMode}
          onExplore={() => scrollToSection('library')}
          onSeeHowItWorks={() => scrollToSection('how-it-works')}
        />

        <TemplateGrid
          repos={filteredRepos}
          totalCount={CATALOG_REPOS.length}
          category={category}
          onCategoryChange={setCategory}
          activeStyle={activeStyle}
          onStyleChange={setActiveStyle}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onOpenSearch={() => setIsSearchOpen(true)}
          favorites={favorites}
          onToggleFavorite={handleToggleFavorite}
          onlyFavorites={onlyFavorites}
          onToggleOnlyFavorites={() => setOnlyFavorites((v) => !v)}
          onSelectRepo={(repo) => setModalRepo(repo)}
        />

        <BeforeAfterSection
          narrative={narrative}
          onOpenRemixer={handleOpenRemixer}
        />

        <StackTierSection
          activeStackId={stackId}
          onSelectStack={(nextStack) => {
            handleStackChange(nextStack);
            handleOpenRemixer();
          }}
        />

        <FaqSection />
      </main>

      <AtmosphericFooter
        totalCount={CATALOG_REPOS.length}
        onExplore={() => scrollToSection('library')}
        onOpenRemixer={handleOpenRemixer}
        onSelectCategory={(cat) => {
          setCategory(cat);
          setOnlyFavorites(false);
          scrollToSection('library');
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
          <div className="relative z-10 w-72 max-w-[82vw] h-full bg-[#121216] border-r border-[#24242C] p-5 flex flex-col justify-between text-[#FAFAFA]">
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <span className="font-display text-sm font-bold">Gridcraft</span>
                <button
                  type="button"
                  onClick={() => setIsMobileMenuOpen(false)}
                  aria-label="Close menu"
                  className="inline-flex items-center justify-center w-8 h-8 rounded-full text-[#A1A1AA] hover:text-white cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="space-y-1">
                {CATEGORY_TABS.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => handleNavigateCategory(cat, 'library')}
                    className={`w-full text-left px-3.5 py-2.5 rounded-full text-sm font-medium transition-colors cursor-pointer ${
                      category === cat && !onlyFavorites
                        ? 'bg-[#FFFFFF] text-[#0A0A0C]'
                        : 'text-[#A1A1AA] hover:text-white hover:bg-[#1A1A20]'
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
                handleOpenRemixer();
              }}
              className="w-full h-10 rounded-full bg-[#FFFFFF] text-[#0A0A0C] text-xs font-semibold cursor-pointer"
            >
              Open Remixer
            </button>
          </div>
        </div>
      )}

      {/* Interactive Live Preview & Narrative Remix Drawer */}
      <PreviewRemixModal
        repo={modalRepo}
        onClose={() => setModalRepo(null)}
        isFavorite={modalRepo ? favorites.includes(modalRepo.id) : false}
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
        onSelect={(repo) => setModalRepo(repo)}
        onClose={() => setIsSearchOpen(false)}
      />

      {/* Mobile Bottom Nav */}
      <MobileBottomNav
        activeView={activeMobileView}
        favoritesCount={favorites.length}
        onSelect={handleMobileNav}
      />
    </div>
  );
}
