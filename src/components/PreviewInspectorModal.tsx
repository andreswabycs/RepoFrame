import {
  Check,
  Copy,
  Heart,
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
import {buildBusinessRemixPrompt} from '../data/showcaseCards';
import {BusinessBrief, PreviewViewport, ShowcaseItem} from '../types/repo';
import {copyPlainText, sanitizeUserInput} from '../utils/sanitize';
import {VividCardArt} from './VividCardArt';

interface PreviewInspectorModalProps {
  item: ShowcaseItem | null;
  businessIdea: string;
  businessBrief: BusinessBrief;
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
  {id: 'desktop', label: 'Desktop', icon: Monitor, widthClass: 'w-full max-w-[1160px]'},
  {id: 'tablet', label: 'Tablet', icon: Tablet, widthClass: 'w-full max-w-[768px]'},
  {id: 'mobile', label: 'Mobile', icon: Smartphone, widthClass: 'w-full max-w-[390px]'},
];

export function PreviewInspectorModal({
  item,
  businessIdea,
  businessBrief,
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

  useEffect(() => {
    if (!item) return;
    setViewport('desktop');
    setIsFullPage(false);
    setApplyBusinessCopy(Boolean(businessIdea.trim()));
  }, [item, businessIdea]);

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
        businessName: item?.title ?? 'Your Brand',
        whatItDoes: item?.subtitle ?? 'A crisp, conversion-focused website built for growth.',
      };
    }
    return {
      ...businessBrief,
      businessName: businessBrief.businessName.trim() || cleanedIdea.split(/\s+/).slice(0, 3).join(' '),
      whatItDoes: businessBrief.whatItDoes.trim() || cleanedIdea,
    };
  }, [businessBrief, businessIdea, item]);

  const derivedHeadline = useMemo(() => {
    const name = sanitizeUserInput(effectiveBrief.businessName, 44).trim();
    if (!name) return undefined;
    return name;
  }, [effectiveBrief.businessName]);

  const derivedSubtitle = useMemo(() => {
    const desc = sanitizeUserInput(effectiveBrief.whatItDoes, 110).trim();
    if (!desc) return undefined;
    return desc;
  }, [effectiveBrief.whatItDoes]);

  if (!item) return null;

  const activeVp = VIEWPORTS.find((v) => v.id === viewport) ?? VIEWPORTS[0];

  const handleCopyPrompt = async () => {
    const prompt = buildBusinessRemixPrompt(item, effectiveBrief);
    await copyPlainText(prompt);
    setCopiedPrompt(true);
    onNotify(`Copied AI prompt for ${item.title}`);
    setTimeout(() => setCopiedPrompt(false), 1800);
  };

  const handleShare = async () => {
    const shareUrl = `${window.location.origin}${window.location.pathname}#template=${encodeURIComponent(item.id)}`;
    await copyPlainText(shareUrl);
    setSharedLink(true);
    onNotify('Copied shareable template link');
    setTimeout(() => setSharedLink(false), 1800);
  };

  const hasIdeaText = Boolean(businessIdea.trim() || businessBrief.businessName.trim());

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Live preview of ${item.title}`}
      className="fixed inset-0 z-50 flex flex-col bg-[#0A0A0C]/98 text-[#FAFAFA] backdrop-blur-md"
    >
      {/* Top Bar */}
      <header className="h-14 shrink-0 px-3 sm:px-5 border-b border-[#24242C] bg-[#0A0A0C] flex items-center justify-between gap-3">
        {/* Left: title + badge */}
        <div className="min-w-0 flex items-center gap-2.5">
          <span className="font-display text-sm sm:text-[15px] font-bold tracking-tight text-[#FAFAFA] truncate">
            {item.title}
          </span>
          <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium border border-[#2A2A34] bg-[#14141A] text-[#A1A1AA] shrink-0">
            {item.isFree ? 'Free' : item.badge}
          </span>
        </div>

        {/* Center: Desktop / Tablet / Mobile viewport switcher */}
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

        {/* Right actions */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setIsFullPage((prev) => !prev)}
            title={isFullPage ? 'Exit full page preview' : 'Open full page preview'}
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
                <span className="hidden sm:inline">Copy AI prompt</span>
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

      {/* Center Live Interactive Stage */}
      <div
        className={`flex-1 min-h-0 overflow-auto flex flex-col items-center justify-center transition-all ${
          isFullPage ? 'p-0' : 'p-4 sm:p-6 lg:p-8'
        }`}
      >
        <div
          className={`transition-all duration-300 mx-auto ${
            isFullPage
              ? 'w-full h-full min-h-[540px]'
              : `${activeVp.widthClass} rounded-2xl overflow-hidden border border-[#2A2A34] shadow-[0_32px_90px_rgba(0,0,0,0.65)] bg-[#121216]`
          }`}
        >
          {/* Minimal browser frame when not full-page */}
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
              <span className="text-[11px] text-[#71717A] font-medium">
                {viewport}
              </span>
            </div>
          )}

          <div
            className={`relative w-full ${
              isFullPage
                ? 'h-full min-h-[calc(100vh-3.5rem)]'
                : viewport === 'mobile'
                  ? 'h-[620px]'
                  : 'aspect-[16/10] max-h-[64vh] min-h-[340px]'
            }`}
          >
            <VividCardArt
              item={item}
              interactive
              customHeadline={applyBusinessCopy ? derivedHeadline : undefined}
              customSubtitle={applyBusinessCopy ? derivedSubtitle : undefined}
            />
          </div>
        </div>
      </div>

      {/* Bottom quick control strip */}
      {!isFullPage && (
        <footer className="shrink-0 px-4 sm:px-6 py-3 border-t border-[#24242C] bg-[#0A0A0C] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3">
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
                  : hasIdeaText
                    ? 'Preview with my business copy'
                    : 'Try headline rewrite'}
              </span>
            </button>

            <p className="text-xs text-[#A1A1AA] line-clamp-1 max-w-md">
              {item.promptSummary}
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              onClose();
              onUseInBuilder(item);
            }}
            className="inline-flex items-center justify-center gap-1.5 h-9 px-4 rounded-full text-xs font-semibold bg-[#C26D44] text-white hover:bg-[#B05E36] transition-colors shrink-0 cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Put My Business in This Template</span>
          </button>
        </footer>
      )}
    </div>
  );
}
