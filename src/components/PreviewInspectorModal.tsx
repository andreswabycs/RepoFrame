import {
  Check,
  Copy,
  Heart,
  Layers,
  Maximize2,
  Minimize2,
  Monitor,
  Share2,
  Smartphone,
  Sparkles,
  Tablet,
  X,
} from 'lucide-react';
import {useEffect, useMemo, useState} from 'react';
import {
  buildBusinessRemixPrompt,
  NANO_BANANA_PREVIEW_SCHEMA,
} from '../data/showcaseCards';
import {
  NarrativeContext,
  SecurityDefaults,
  showcaseItemToRepoSpec,
} from '../lib/promptUpgrade';
import {BusinessBrief, PreviewViewport, ShowcaseItem} from '../types/repo';
import {copyPlainText, sanitizeUserInput} from '../utils/sanitize';
import {VividCardArt} from './VividCardArt';
import {WeakVsStrongPanel} from './WeakVsStrongPanel';

interface PreviewInspectorModalProps {
  item: ShowcaseItem | null;
  allItems: ShowcaseItem[];
  onSelectItem: (item: ShowcaseItem) => void;
  businessIdea: string;
  businessBrief: BusinessBrief;
  securityDefaults: SecurityDefaults;
  onSecurityChange: (next: SecurityDefaults) => void;
  isLiked: boolean;
  onToggleLike: (id: string) => void;
  onClose: () => void;
  onUseInBuilder: (item: ShowcaseItem) => void;
  onNotify: (message: string) => void;
}

const VIEWPORTS: {
  id: PreviewViewport;
  label: string;
  icon: typeof Monitor;
  widthClass: string;
}[] = [
  {id: 'desktop', label: 'Desktop', icon: Monitor, widthClass: 'w-full max-w-[960px]'},
  {id: 'tablet', label: 'Tablet', icon: Tablet, widthClass: 'w-full max-w-[700px]'},
  {id: 'mobile', label: 'Mobile', icon: Smartphone, widthClass: 'w-full max-w-[390px]'},
];

export function PreviewInspectorModal({
  item,
  allItems,
  onSelectItem,
  businessIdea,
  businessBrief,
  securityDefaults,
  onSecurityChange,
  isLiked,
  onToggleLike,
  onClose,
  onUseInBuilder,
  onNotify,
}: PreviewInspectorModalProps) {
  const [viewport, setViewport] = useState<PreviewViewport>('desktop');
  const [applyBusinessCopy, setApplyBusinessCopy] = useState(false);
  const [isFullPage, setIsFullPage] = useState(false);
  const [copiedPrompt, setCopiedPrompt] = useState(false);
  const [sharedLink, setSharedLink] = useState(false);
  const [showLayerSchema, setShowLayerSchema] = useState(false);
  const [copiedSchema, setCopiedSchema] = useState(false);

  useEffect(() => {
    if (!item) return;
    setViewport('desktop');
    setIsFullPage(false);
    setShowLayerSchema(false);
    setApplyBusinessCopy(Boolean(businessIdea.trim()));
  }, [item?.id, businessIdea]);

  useEffect(() => {
    if (!item) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (isFullPage) {
          setIsFullPage(false);
        } else {
          onClose();
        }
      }
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [item, isFullPage, onClose]);

  const effectiveBrief = useMemo<BusinessBrief>(() => {
    const cleanedIdea = sanitizeUserInput(businessIdea, 220).trim();
    if (!cleanedIdea && !businessBrief.businessName.trim()) {
      return {
        ...businessBrief,
        businessName: item?.title ?? 'Your Product',
        whatItDoes:
          item?.subtitle ?? 'a crisp, conversion-focused web application.',
      };
    }
    return {
      ...businessBrief,
      businessName:
        businessBrief.businessName.trim() ||
        cleanedIdea.split(/\s+/).slice(0, 3).join(' '),
      whatItDoes: businessBrief.whatItDoes.trim() || cleanedIdea,
    };
  }, [businessBrief, businessIdea, item]);

  const repoSpec = useMemo(
    () => (item ? showcaseItemToRepoSpec(item) : null),
    [item],
  );

  const narrativeContext = useMemo<NarrativeContext>(
    () => ({
      productName: effectiveBrief.businessName,
      businessSummary: effectiveBrief.whatItDoes,
      audience: effectiveBrief.audience,
      mood: effectiveBrief.styleMood,
    }),
    [effectiveBrief],
  );

  if (!item || !repoSpec) return null;

  const activeVp = VIEWPORTS.find((v) => v.id === viewport) ?? VIEWPORTS[0];
  const hasIdeaText = Boolean(
    businessIdea.trim() || businessBrief.businessName.trim(),
  );

  const handleCopyPrompt = async () => {
    const prompt = buildBusinessRemixPrompt(item, effectiveBrief);
    await copyPlainText(prompt);
    setCopiedPrompt(true);
    onNotify(`Copied full build prompt for ${item.title}`);
    setTimeout(() => setCopiedPrompt(false), 1800);
  };

  const handleShare = async () => {
    const shareUrl = `${window.location.origin}${window.location.pathname}#template=${encodeURIComponent(item.id)}`;
    await copyPlainText(shareUrl);
    setSharedLink(true);
    onNotify('Copied shareable template link');
    setTimeout(() => setSharedLink(false), 1800);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Live preview of ${item.title}`}
      className="fixed inset-0 z-50 flex flex-col bg-[#0A0A0C] text-[#FAFAFA]"
    >
      {/* Top Bar */}
      <header className="h-14 shrink-0 px-3 sm:px-5 border-b border-[#24242C] bg-[#0A0A0C] flex items-center justify-between gap-3">
        <div className="min-w-0 flex items-center gap-2.5">
          <span className="inline-flex items-center px-2 py-0.5 rounded-md border border-[#2A2A34] bg-[#14141A] font-mono text-[10px] font-semibold uppercase tracking-wide text-[#F59E0B] shrink-0">
            {item.category}
          </span>
          <span className="font-display text-sm sm:text-[15px] font-bold tracking-tight text-[#FAFAFA] truncate">
            {item.title}
          </span>
        </div>

        {/* Viewport Switcher */}
        <div
          role="group"
          aria-label="Preview viewport size"
          className="hidden md:inline-flex items-center p-0.5 rounded-lg bg-[#121216] border border-[#24242C]"
        >
          {VIEWPORTS.map((vp) => {
            const Icon = vp.icon;
            const active = viewport === vp.id;
            return (
              <button
                key={vp.id}
                type="button"
                onClick={() => {
                  setViewport(vp.id);
                  setIsFullPage(false);
                }}
                aria-pressed={active}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#FAFAFA] text-[#0A0A0C]'
                    : 'text-[#A1A1AA] hover:text-[#FAFAFA]'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{vp.label}</span>
              </button>
            );
          })}
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setIsFullPage((prev) => !prev)}
            className="hidden sm:inline-flex items-center gap-1.5 h-8 px-2.5 rounded-lg text-xs font-medium text-[#D4D4D8] border border-[#24242C] bg-[#121216] hover:bg-[#1A1A20] hover:text-[#FAFAFA] transition-colors cursor-pointer"
          >
            {isFullPage ? (
              <>
                <Minimize2 className="w-3.5 h-3.5" />
                <span>Exit full</span>
              </>
            ) : (
              <>
                <Maximize2 className="w-3.5 h-3.5" />
                <span>Open page</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleCopyPrompt}
            className="inline-flex items-center gap-1.5 h-8 px-3 rounded-lg text-xs font-semibold bg-[#FAFAFA] text-[#0A0A0C] hover:bg-zinc-200 transition-colors cursor-pointer"
          >
            {copiedPrompt ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-600" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Copy full prompt</span>
                <span className="sm:hidden">Copy</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => onToggleLike(item.id)}
            aria-label={isLiked ? 'Remove from favorites' : 'Save to favorites'}
            aria-pressed={isLiked}
            className={`inline-flex items-center justify-center w-8 h-8 rounded-lg border transition-colors cursor-pointer ${
              isLiked
                ? 'border-rose-500/50 bg-rose-500/15 text-rose-400'
                : 'border-[#24242C] bg-[#121216] text-[#A1A1AA] hover:text-[#FAFAFA] hover:bg-[#1A1A20]'
            }`}
          >
            <Heart className={`w-3.5 h-3.5 ${isLiked ? 'fill-current' : ''}`} />
          </button>

          <button
            type="button"
            onClick={handleShare}
            aria-label="Share template link"
            className="inline-flex items-center justify-center w-8 h-8 rounded-lg border border-[#24242C] bg-[#121216] text-[#A1A1AA] hover:text-[#FAFAFA] hover:bg-[#1A1A20] transition-colors cursor-pointer"
          >
            {sharedLink ? (
              <Check className="w-3.5 h-3.5 text-emerald-400" />
            ) : (
              <Share2 className="w-3.5 h-3.5" />
            )}
          </button>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close preview"
            className="inline-flex items-center justify-center w-8 h-8 rounded-lg border border-[#24242C] bg-[#121216] text-[#A1A1AA] hover:text-[#FAFAFA] hover:bg-[#1A1A20] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Two-Column Body: Left Stage + Weak vs Strong | Right Index Rail */}
      <div className="flex-1 min-h-0 flex overflow-hidden">
        {/* Left Main Scrollable Inspector Column */}
        <div
          className={`flex-1 min-w-0 overflow-y-auto ${
            isFullPage ? 'p-0' : 'p-4 sm:p-6 lg:p-8'
          }`}
        >
          <div className={isFullPage ? 'h-full' : 'max-w-[980px] mx-auto space-y-6'}>
            {/* Responsive Preview Stage */}
            <div
              className={`mx-auto transition-all duration-300 ${
                isFullPage
                  ? 'w-full h-full min-h-[calc(100vh-3.5rem)]'
                  : `${activeVp.widthClass} rounded-2xl overflow-hidden border border-[#2A2A34] shadow-[0_28px_80px_rgba(0,0,0,0.65)] bg-[#121216]`
              }`}
            >
              {!isFullPage && (
                <div className="h-9 px-3.5 bg-[#16161C] border-b border-[#24242C] flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#32323D]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#32323D]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#32323D]" />
                  </div>
                  <span className="font-mono text-[11px] text-[#71717A] truncate">
                    {item.id}.preview.repoframe.dev
                  </span>
                  <span className="font-mono text-[11px] text-[#71717A]">
                    {viewport}
                  </span>
                </div>
              )}

              <div
                className={`relative w-full ${
                  isFullPage
                    ? 'h-full min-h-[calc(100vh-3.5rem)]'
                    : viewport === 'mobile'
                      ? 'h-[560px]'
                      : 'aspect-[16/10] max-h-[52vh] min-h-[280px]'
                }`}
              >
                <VividCardArt
                  item={item}
                  interactive
                  customHeadline={
                    applyBusinessCopy ? effectiveBrief.businessName : undefined
                  }
                  customSubtitle={
                    applyBusinessCopy ? effectiveBrief.whatItDoes : undefined
                  }
                />
              </div>
            </div>

            {!isFullPage && (
              <>
                {/* Quick Stage Controls */}
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setApplyBusinessCopy((prev) => !prev)}
                      aria-pressed={applyBusinessCopy}
                      className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                        applyBusinessCopy
                          ? 'border-[#C26D44] bg-[#C26D44]/15 text-[#FDBA74]'
                          : 'border-[#2A2A34] bg-[#14141A] text-[#D4D4D8] hover:border-[#3F3F4A]'
                      }`}
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>
                        {applyBusinessCopy
                          ? hasIdeaText
                            ? 'Showing your business copy'
                            : 'Showing sample rewrite'
                          : 'Preview with business copy'}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setShowLayerSchema((prev) => !prev)}
                      aria-pressed={showLayerSchema}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                        showLayerSchema
                          ? 'border-[#C26D44] bg-[#C26D44]/15 text-[#FDBA74]'
                          : 'border-[#2A2A34] bg-[#14141A] text-[#D4D4D8] hover:border-[#3F3F4A]'
                      }`}
                    >
                      <Layers className="w-3.5 h-3.5" />
                      <span>Layer JSON</span>
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onUseInBuilder(item);
                    }}
                    className="inline-flex items-center justify-center gap-1.5 h-9 px-4 rounded-full text-xs font-semibold bg-[#FAFAFA] text-[#0A0A0C] hover:bg-zinc-200 transition-colors cursor-pointer"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Open in AI Builder</span>
                  </button>
                </div>

                {/* Why This Looks Like a Real System */}
                <div className="rounded-2xl border border-[#24242C] bg-[#121216] p-5 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h3 className="font-display text-sm sm:text-base font-bold tracking-tight text-[#FAFAFA]">
                      Why this looks like a real system
                    </h3>
                    <div className="flex items-center gap-1.5">
                      {item.repoRef.swatches.map((hex) => (
                        <span
                          key={hex}
                          className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full border border-[#2A2A34] bg-[#0A0A0C] font-mono text-[10px] text-[#D4D4D8]"
                        >
                          <span
                            className="w-2 h-2 rounded-full border border-white/20"
                            style={{backgroundColor: hex}}
                          />
                          {hex}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed">
                    <div className="rounded-xl border border-[#24242C] bg-[#0E0E12] p-3.5 space-y-1.5">
                      <span className="font-mono text-[10px] uppercase tracking-wider text-emerald-400 font-semibold">
                        Keep (Structural Invariants)
                      </span>
                      <p className="text-[#E4E4E7]">{item.repoRef.keepRules[0]}</p>
                      <p className="text-[#A1A1AA]">{item.repoRef.keepRules[1]}</p>
                    </div>
                    <div className="rounded-xl border border-[#24242C] bg-[#0E0E12] p-3.5 space-y-1.5">
                      <span className="font-mono text-[10px] uppercase tracking-wider text-[#F59E0B] font-semibold">
                        Adapt (Narrative Slots)
                      </span>
                      <p className="text-[#E4E4E7]">{item.repoRef.adaptRules[0]}</p>
                      <p className="text-[#A1A1AA]">{item.repoRef.adaptRules[1]}</p>
                    </div>
                  </div>
                </div>

                {/* Weak vs. Strong — Instant Upgrade Panel */}
                <WeakVsStrongPanel
                  repo={repoSpec}
                  narrative={narrativeContext}
                  security={securityDefaults}
                  onSecurityChange={onSecurityChange}
                  onNotify={onNotify}
                  darkSurface
                />

                {/* Optional Toggleable Layer Schema JSON */}
                {showLayerSchema && (
                  <div className="rounded-2xl border border-[#24242C] bg-[#0E0E12] p-4 space-y-2.5">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[#A1A1AA]">
                        <Layers className="w-3.5 h-3.5 text-[#C26D44]" />
                        <span>Layer &amp; Asset Schema (JSON)</span>
                      </div>
                      <button
                        type="button"
                        onClick={async () => {
                          const jsonText = JSON.stringify(
                            item.previewSchema ?? NANO_BANANA_PREVIEW_SCHEMA,
                            null,
                            2,
                          );
                          await copyPlainText(jsonText);
                          setCopiedSchema(true);
                          onNotify('Copied layer JSON schema');
                          setTimeout(() => setCopiedSchema(false), 1800);
                        }}
                        className="inline-flex items-center gap-1.5 h-7 px-3 rounded-full text-[11px] font-semibold bg-[#1A1A22] border border-[#2A2A34] text-[#FAFAFA] hover:border-[#C26D44] transition-colors cursor-pointer"
                      >
                        {copiedSchema ? (
                          <Check className="w-3 h-3 text-emerald-400" />
                        ) : (
                          <Copy className="w-3 h-3" />
                        )}
                        <span>{copiedSchema ? 'Copied' : 'Copy JSON'}</span>
                      </button>
                    </div>
                    <pre className="rounded-xl border border-[#24242C] bg-[#0A0A0C] p-3.5 font-mono text-[11px] leading-relaxed text-[#D4D4D8] overflow-x-auto">
                      <code>
                        {JSON.stringify(
                          item.previewSchema ?? NANO_BANANA_PREVIEW_SCHEMA,
                          null,
                          2,
                        )}
                      </code>
                    </pre>
                  </div>
                )}
              </>
            )}
          </div>
        </div>

        {/* Right Index Rail — Jump Between Templates Without Closing Modal */}
        {!isFullPage && (
          <aside
            aria-label="Template index rail"
            className="hidden lg:flex w-72 shrink-0 flex-col border-l border-[#24242C] bg-[#0E0E12]"
          >
            <div className="px-4 py-3 border-b border-[#24242C] flex items-center justify-between">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#A1A1AA]">
                Index Rail
              </span>
              <span className="font-mono text-[11px] text-[#71717A] tabular-nums">
                {allItems.length} systems
              </span>
            </div>

            <div className="flex-1 overflow-y-auto p-2 space-y-1">
              {allItems.map((entry) => {
                const active = entry.id === item.id;
                return (
                  <button
                    key={entry.id}
                    type="button"
                    onClick={() => onSelectItem(entry)}
                    aria-current={active ? 'true' : undefined}
                    className={`w-full px-2.5 py-2 rounded-xl border text-left flex items-center gap-2.5 transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#1A1A22] border-[#C26D44] text-[#FAFAFA]'
                        : 'bg-transparent border-transparent text-[#A1A1AA] hover:bg-[#14141A] hover:text-[#FAFAFA]'
                    }`}
                  >
                    <span
                      className="w-7 h-5 rounded-md border border-white/15 shrink-0 flex items-center justify-center"
                      style={{backgroundColor: entry.repoRef.tokens.bg}}
                    >
                      <span
                        className="w-2 h-2 rounded-full"
                        style={{backgroundColor: entry.repoRef.tokens.accent}}
                      />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-semibold truncate">
                        {entry.title}
                      </p>
                      <p className="font-mono text-[10px] text-[#71717A] truncate">
                        {entry.category}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </aside>
        )}
      </div>
    </div>
  );
}
