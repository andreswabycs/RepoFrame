import {Eye, FolderGit2, Terminal} from 'lucide-react';
import {useEffect, useMemo, useState} from 'react';
import {CatalogSidebar} from './components/CatalogSidebar';
import {CommandSearchModal} from './components/CommandSearchModal';
import {LivePreviewStage} from './components/LivePreviewStage';
import {PromptBuilderPane} from './components/PromptBuilderPane';
import {TopBar} from './components/TopBar';
import {
  DEFAULT_NARRATIVE,
  REPO_TEMPLATES,
  STACK_TEMPLATES,
} from './data/templates';
import {
  CategoryFilter,
  MobilePane,
  ProductNarrative,
  PromptMode,
  SavedNarrativePrompt,
  SecurityCheckId,
  TargetStackId,
  ViewportSize,
} from './types/repo';
import {normalizeSearchQuery, sanitizeUserInput} from './utils/sanitize';

const FAVORITES_STORAGE_KEY = 'repoframe:favorites:v1';
const NARRATIVE_STORAGE_KEY = 'repoframe:narrative:v1';
const SAVED_PROMPTS_STORAGE_KEY = 'repoframe:saved-prompts:v1';

function loadStoredFavorites(): string[] {
  try {
    const raw = localStorage.getItem(FAVORITES_STORAGE_KEY);
    if (!raw) return ['awesome-design-md', 'hallmark', 'taste-skill'];
    const parsed: unknown = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed.filter((id): id is string => typeof id === 'string');
    }
  } catch {
    // Ignore storage read errors
  }
  return ['awesome-design-md', 'hallmark', 'taste-skill'];
}

function loadStoredNarrative(): ProductNarrative {
  try {
    const raw = localStorage.getItem(NARRATIVE_STORAGE_KEY);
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

function loadStoredPrompts(): SavedNarrativePrompt[] {
  try {
    const raw = localStorage.getItem(SAVED_PROMPTS_STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed.filter(
        (p): p is SavedNarrativePrompt =>
          typeof p === 'object' &&
          p !== null &&
          typeof (p as SavedNarrativePrompt).id === 'string' &&
          typeof (p as SavedNarrativePrompt).name === 'string' &&
          typeof (p as SavedNarrativePrompt).narrative === 'object',
      );
    }
  } catch {
    // Ignore storage read errors
  }
  return [];
}

export default function App() {
  const [selectedId, setSelectedId] = useState<string>(REPO_TEMPLATES[0].id);
  const [category, setCategory] = useState<CategoryFilter>('All');
  const [activeTag, setActiveTag] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [onlyFavorites, setOnlyFavorites] = useState<boolean>(false);
  const [favorites, setFavorites] = useState<string[]>(loadStoredFavorites);
  const [narrative, setNarrative] = useState<ProductNarrative>(
    loadStoredNarrative,
  );
  const [savedPrompts, setSavedPrompts] = useState<SavedNarrativePrompt[]>(
    loadStoredPrompts,
  );

  const [viewport, setViewport] = useState<ViewportSize>('desktop');
  const [stackId, setStackId] = useState<TargetStackId>('static-showcase');
  const [promptMode, setPromptMode] = useState<PromptMode>('build-prompt');
  const [securityIds, setSecurityIds] = useState<SecurityCheckId[]>([
    'sanitize-inputs',
    'server-secrets',
  ]);

  const [isSearchOpen, setIsSearchOpen] = useState<boolean>(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState<boolean>(false);
  const [mobilePane, setMobilePane] = useState<MobilePane>('preview');

  useEffect(() => {
    try {
      localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(favorites));
    } catch {
      // Ignore quota errors
    }
  }, [favorites]);

  useEffect(() => {
    try {
      localStorage.setItem(NARRATIVE_STORAGE_KEY, JSON.stringify(narrative));
    } catch {
      // Ignore quota errors
    }
  }, [narrative]);

  useEffect(() => {
    try {
      localStorage.setItem(
        SAVED_PROMPTS_STORAGE_KEY,
        JSON.stringify(savedPrompts),
      );
    } catch {
      // Ignore quota errors
    }
  }, [savedPrompts]);

  // Global Cmd+K / Ctrl+K shortcut
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsSearchOpen((open) => !open);
      } else if (e.key === 'Escape' && isDrawerOpen) {
        setIsDrawerOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isDrawerOpen]);

  const availableTags = useMemo(() => {
    const counts = new Map<string, number>();
    for (const item of REPO_TEMPLATES) {
      if (category !== 'All' && item.category !== category) continue;
      for (const tag of item.narrativeTags) {
        counts.set(tag, (counts.get(tag) ?? 0) + 1);
      }
    }
    return Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 10)
      .map(([tag]) => tag);
  }, [category]);

  const filteredItems = useMemo(() => {
    const q = normalizeSearchQuery(searchQuery);
    return REPO_TEMPLATES.filter((item) => {
      if (category !== 'All' && item.category !== category) return false;
      if (activeTag && !item.narrativeTags.includes(activeTag)) return false;
      if (onlyFavorites && !favorites.includes(item.id)) return false;
      if (!q) return true;
      const hay = [
        item.name,
        item.owner,
        item.category,
        item.summary,
        ...item.narrativeTags,
        ...item.reworkableFor,
        ...item.swatches,
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });
  }, [category, activeTag, onlyFavorites, favorites, searchQuery]);

  const selectedItem = useMemo(
    () =>
      REPO_TEMPLATES.find((item) => item.id === selectedId) ??
      REPO_TEMPLATES[0],
    [selectedId],
  );

  const handleStackChange = (nextStack: TargetStackId) => {
    setStackId(nextStack);
    const stackMeta = STACK_TEMPLATES.find((s) => s.id === nextStack);
    if (stackMeta) {
      setSecurityIds(stackMeta.recommendedSecurity);
    }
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

  const handleSavePrompt = (name: string) => {
    const cleanName = sanitizeUserInput(name, 40).trim();
    if (!cleanName) return;
    const nextSaved: SavedNarrativePrompt = {
      id: `saved-${Date.now()}`,
      name: cleanName,
      repoId: selectedItem.id,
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
    setSavedPrompts((prev) => [nextSaved, ...prev.slice(0, 7)]);
  };

  const handleLoadSavedPrompt = (saved: SavedNarrativePrompt) => {
    if (REPO_TEMPLATES.some((item) => item.id === saved.repoId)) {
      setSelectedId(saved.repoId);
    }
    setStackId(saved.stackId);
    setPromptMode(saved.mode);
    setSecurityIds(saved.securityIds);
    setNarrative({
      productName: sanitizeUserInput(saved.narrative.productName, 60),
      narrativeArc: sanitizeUserInput(saved.narrative.narrativeArc, 240),
      visualMood: sanitizeUserInput(saved.narrative.visualMood, 60),
    });
  };

  const handleDeleteSavedPrompt = (id: string) => {
    setSavedPrompts((prev) => prev.filter((p) => p.id !== id));
  };

  const handleSelectRepo = (id: string) => {
    setSelectedId(id);
    if (mobilePane === 'catalog') {
      setMobilePane('preview');
    }
  };

  const sidebarNode = (
    <CatalogSidebar
      items={filteredItems}
      allCount={REPO_TEMPLATES.length}
      selectedId={selectedItem.id}
      onSelect={handleSelectRepo}
      category={category}
      onCategoryChange={(next) => {
        setCategory(next);
        setActiveTag(null);
      }}
      activeTag={activeTag}
      onTagChange={setActiveTag}
      searchQuery={searchQuery}
      onSearchChange={setSearchQuery}
      favorites={favorites}
      onToggleFavorite={handleToggleFavorite}
      onlyFavorites={onlyFavorites}
      onToggleOnlyFavorites={() => setOnlyFavorites((v) => !v)}
      availableTags={availableTags}
      onCloseDrawer={isDrawerOpen ? () => setIsDrawerOpen(false) : undefined}
    />
  );

  return (
    <div className="h-dvh w-full flex flex-col bg-[#09090B] text-[#FAFAFA] overflow-hidden">
      <TopBar
        viewport={viewport}
        onViewportChange={setViewport}
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenDrawer={() => setIsDrawerOpen(true)}
      />

      {/* Desktop 3-Pane Studio (>= 1024px) */}
      <main className="flex-1 min-h-0 hidden lg:grid lg:grid-cols-[280px_minmax(0,1fr)_380px]">
        <div className="border-r border-[#27272A] min-h-0 overflow-hidden">
          {sidebarNode}
        </div>
        <div className="min-h-0 overflow-hidden">
          <LivePreviewStage
            item={selectedItem}
            viewport={viewport}
            onViewportChange={setViewport}
            narrative={narrative}
            stackId={stackId}
          />
        </div>
        <div className="border-l border-[#27272A] min-h-0 overflow-hidden">
          <PromptBuilderPane
            item={selectedItem}
            stackId={stackId}
            onStackChange={handleStackChange}
            mode={promptMode}
            onModeChange={setPromptMode}
            securityIds={securityIds}
            onToggleSecurity={handleToggleSecurity}
            narrative={narrative}
            onNarrativeChange={setNarrative}
            savedPrompts={savedPrompts}
            onSavePrompt={handleSavePrompt}
            onLoadSavedPrompt={handleLoadSavedPrompt}
            onDeleteSavedPrompt={handleDeleteSavedPrompt}
          />
        </div>
      </main>

      {/* Mobile & Tablet (< 1024px) Active Pane + Bottom Nav */}
      <main className="flex-1 min-h-0 flex flex-col lg:hidden">
        <div className="flex-1 min-h-0 overflow-hidden">
          {mobilePane === 'catalog' && sidebarNode}
          {mobilePane === 'preview' && (
            <LivePreviewStage
              item={selectedItem}
              viewport={viewport}
              onViewportChange={setViewport}
              narrative={narrative}
              stackId={stackId}
            />
          )}
          {mobilePane === 'prompt' && (
            <PromptBuilderPane
              item={selectedItem}
              stackId={stackId}
              onStackChange={handleStackChange}
              mode={promptMode}
              onModeChange={setPromptMode}
              securityIds={securityIds}
              onToggleSecurity={handleToggleSecurity}
              narrative={narrative}
              onNarrativeChange={setNarrative}
              savedPrompts={savedPrompts}
              onSavePrompt={handleSavePrompt}
              onLoadSavedPrompt={handleLoadSavedPrompt}
              onDeleteSavedPrompt={handleDeleteSavedPrompt}
            />
          )}
        </div>

        {/* Clean Mobile Bottom Navigation Bar */}
        <nav
          aria-label="Mobile studio views"
          className="h-14 shrink-0 bg-[#111113] border-t border-[#27272A] grid grid-cols-3"
        >
          {(
            [
              {id: 'catalog', label: 'Catalog', Icon: FolderGit2},
              {id: 'preview', label: 'Preview', Icon: Eye},
              {id: 'prompt', label: 'Prompt', Icon: Terminal},
            ] as {id: MobilePane; label: string; Icon: typeof FolderGit2}[]
          ).map(({id, label, Icon}) => {
            const active = mobilePane === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setMobilePane(id)}
                className={`flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium transition-colors ${
                  active ? 'text-[#F59E0B]' : 'text-[#A1A1AA] hover:text-[#FAFAFA]'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{label}</span>
              </button>
            );
          })}
        </nav>
      </main>

      {/* Slide-out Catalog Drawer (< 1024px) */}
      {isDrawerOpen && (
        <div
          className="fixed inset-0 z-40 lg:hidden flex"
          role="dialog"
          aria-modal="true"
          aria-label="Repository catalog drawer"
        >
          <div
            className="fixed inset-0 bg-black/70"
            onClick={() => setIsDrawerOpen(false)}
          />
          <div className="relative z-10 w-[280px] max-w-[85vw] h-full border-r border-[#27272A] bg-[#111113] shadow-2xl">
            {sidebarNode}
          </div>
        </div>
      )}

      {/* Global Cmd+K Command Search */}
      <CommandSearchModal
        isOpen={isSearchOpen}
        items={REPO_TEMPLATES}
        onSelect={handleSelectRepo}
        onClose={() => setIsSearchOpen(false)}
      />
    </div>
  );
}
