import {Eye, FolderGit2, Terminal} from 'lucide-react';
import {useEffect, useMemo, useState} from 'react';
import {CatalogSidebar} from './components/CatalogSidebar';
import {CommandSearchModal} from './components/CommandSearchModal';
import {LivePreviewStage} from './components/LivePreviewStage';
import {PromptBuilderPane} from './components/PromptBuilderPane';
import {TopBar} from './components/TopBar';
import {CATALOG_ITEMS} from './data/catalog';
import {
  CategoryFilter,
  MobilePane,
  ProjectPreset,
  PromptMode,
  SecurityCheckId,
  TargetStackId,
  ViewportSize,
} from './types/repo';
import {normalizeSearchQuery, sanitizeUserInput} from './utils/sanitize';

const FAVORITES_STORAGE_KEY = 'repoframe:favorites:v1';
const PRESETS_STORAGE_KEY = 'repoframe:presets:v1';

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

function loadStoredPresets(): ProjectPreset[] {
  try {
    const raw = localStorage.getItem(PRESETS_STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed.filter(
        (p): p is ProjectPreset =>
          typeof p === 'object' &&
          p !== null &&
          typeof (p as ProjectPreset).id === 'string' &&
          typeof (p as ProjectPreset).name === 'string',
      );
    }
  } catch {
    // Ignore storage read errors
  }
  return [];
}

export default function App() {
  const [selectedId, setSelectedId] = useState<string>(CATALOG_ITEMS[0].id);
  const [category, setCategory] = useState<CategoryFilter>('All');
  const [activeTag, setActiveTag] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [onlyFavorites, setOnlyFavorites] = useState<boolean>(false);
  const [favorites, setFavorites] = useState<string[]>(loadStoredFavorites);
  const [presets, setPresets] = useState<ProjectPreset[]>(loadStoredPresets);

  const [viewport, setViewport] = useState<ViewportSize>('desktop');
  const [stackId, setStackId] = useState<TargetStackId>('cloudflare-pages');
  const [promptMode, setPromptMode] = useState<PromptMode>('build-prompt');
  const [securityIds, setSecurityIds] = useState<SecurityCheckId[]>([
    'sanitize-inputs',
    'server-secrets',
    'csp-headers',
  ]);
  const [projectBrief, setProjectBrief] = useState<string>('');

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
      localStorage.setItem(PRESETS_STORAGE_KEY, JSON.stringify(presets));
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
      } else if (e.key === 'Escape' && isDrawerOpen) {
        setIsDrawerOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isDrawerOpen]);

  const availableTags = useMemo(() => {
    const counts = new Map<string, number>();
    for (const item of CATALOG_ITEMS) {
      if (category !== 'All' && item.category !== category) continue;
      for (const tag of item.tags) {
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
    return CATALOG_ITEMS.filter((item) => {
      if (category !== 'All' && item.category !== category) return false;
      if (activeTag && !item.tags.includes(activeTag)) return false;
      if (onlyFavorites && !favorites.includes(item.id)) return false;
      if (!q) return true;
      const hay = [
        item.name,
        item.owner,
        item.category,
        item.summary,
        ...item.tags,
        ...item.swatches,
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });
  }, [category, activeTag, onlyFavorites, favorites, searchQuery]);

  const selectedItem = useMemo(
    () =>
      CATALOG_ITEMS.find((item) => item.id === selectedId) ?? CATALOG_ITEMS[0],
    [selectedId],
  );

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
    if (!cleanName) return;
    const nextPreset: ProjectPreset = {
      id: `preset-${Date.now()}`,
      name: cleanName,
      repoId: selectedItem.id,
      stackId,
      mode: promptMode,
      securityIds,
      projectBrief: sanitizeUserInput(projectBrief, 240),
      updatedAt: new Date().toISOString(),
    };
    setPresets((prev) => [nextPreset, ...prev.slice(0, 7)]);
  };

  const handleLoadPreset = (preset: ProjectPreset) => {
    if (CATALOG_ITEMS.some((item) => item.id === preset.repoId)) {
      setSelectedId(preset.repoId);
    }
    setStackId(preset.stackId);
    setPromptMode(preset.mode);
    setSecurityIds(preset.securityIds);
    setProjectBrief(sanitizeUserInput(preset.projectBrief, 240));
  };

  const handleDeletePreset = (id: string) => {
    setPresets((prev) => prev.filter((p) => p.id !== id));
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
      allCount={CATALOG_ITEMS.length}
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
          />
        </div>
        <div className="border-l border-[#27272A] min-h-0 overflow-hidden">
          <PromptBuilderPane
            item={selectedItem}
            stackId={stackId}
            onStackChange={setStackId}
            mode={promptMode}
            onModeChange={setPromptMode}
            securityIds={securityIds}
            onToggleSecurity={handleToggleSecurity}
            projectBrief={projectBrief}
            onProjectBriefChange={setProjectBrief}
            presets={presets}
            onSavePreset={handleSavePreset}
            onLoadPreset={handleLoadPreset}
            onDeletePreset={handleDeletePreset}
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
            />
          )}
          {mobilePane === 'prompt' && (
            <PromptBuilderPane
              item={selectedItem}
              stackId={stackId}
              onStackChange={setStackId}
              mode={promptMode}
              onModeChange={setPromptMode}
              securityIds={securityIds}
              onToggleSecurity={handleToggleSecurity}
              projectBrief={projectBrief}
              onProjectBriefChange={setProjectBrief}
              presets={presets}
              onSavePreset={handleSavePreset}
              onLoadPreset={handleLoadPreset}
              onDeletePreset={handleDeletePreset}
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
        items={CATALOG_ITEMS}
        onSelect={handleSelectRepo}
        onClose={() => setIsSearchOpen(false)}
      />
    </div>
  );
}
