import {CornerDownLeft, Search, X} from 'lucide-react';
import {useEffect, useMemo, useRef, useState} from 'react';
import {RepoTemplate} from '../types/repo';
import {normalizeSearchQuery, sanitizeUserInput} from '../utils/sanitize';

interface CommandSearchModalProps {
  isOpen: boolean;
  items: RepoTemplate[];
  onSelect: (id: string) => void;
  onClose: () => void;
}

export function CommandSearchModal({
  isOpen,
  items,
  onSelect,
  onClose,
}: CommandSearchModalProps) {
  const [query, setQuery] = useState('');
  const [highlightedIndex, setHighlightedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setHighlightedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [isOpen]);

  const results = useMemo(() => {
    const q = normalizeSearchQuery(query);
    if (!q) return items;
    return items.filter((item) => {
      const haystack = [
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
      return haystack.includes(q);
    });
  }, [items, query]);

  useEffect(() => {
    setHighlightedIndex(0);
  }, [results.length]);

  if (!isOpen) return null;

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setHighlightedIndex((prev) =>
        results.length === 0 ? 0 : (prev + 1) % results.length,
      );
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setHighlightedIndex((prev) =>
        results.length === 0
          ? 0
          : (prev - 1 + results.length) % results.length,
      );
    } else if (e.key === 'Enter' && results[highlightedIndex]) {
      e.preventDefault();
      onSelect(results[highlightedIndex].id);
      onClose();
    } else if (e.key === 'Escape') {
      e.preventDefault();
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-[12vh] px-4 bg-black/75"
      role="dialog"
      aria-modal="true"
      aria-label="Global repository search"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl rounded-lg bg-[#111113] border border-[#27272A] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={handleKeyDown}
      >
        <div className="flex items-center gap-2.5 px-3.5 h-12 border-b border-[#27272A]">
          <Search className="w-4 h-4 text-[#F59E0B] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(sanitizeUserInput(e.target.value, 100))}
            placeholder="Jump to repo template, mood tag, use case, or hex..."
            className="flex-1 bg-transparent text-sm text-[#FAFAFA] placeholder:text-[#71717A] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="inline-flex items-center justify-center w-7 h-7 rounded text-[#A1A1AA] hover:text-[#FAFAFA] hover:bg-[#18181B]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[54vh] overflow-y-auto p-1.5 space-y-0.5">
          {results.length === 0 ? (
            <div className="py-10 text-center text-xs text-[#A1A1AA]">
              No matching templates found.
            </div>
          ) : (
            results.map((item, idx) => {
              const active = idx === highlightedIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setHighlightedIndex(idx)}
                  onClick={() => {
                    onSelect(item.id);
                    onClose();
                  }}
                  className={`w-full text-left px-3 py-2.5 rounded-md flex items-center justify-between gap-3 transition-colors ${
                    active ? 'bg-[#18181B] text-[#FAFAFA]' : 'text-[#E4E4E7]'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="text-xs font-medium truncate">
                      {item.name}
                    </div>
                    <div className="text-[11px] text-[#A1A1AA] truncate mt-0.5">
                      {item.category} · {item.reworkableFor.join(', ')}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <div className="flex items-center gap-1">
                      {item.swatches.map((hex, i) => (
                        <span
                          key={`${item.id}-cmd-${i}`}
                          className="w-2.5 h-2.5 rounded-full border border-[#27272A]"
                          style={{backgroundColor: hex}}
                        />
                      ))}
                    </div>
                    {active && (
                      <CornerDownLeft className="w-3.5 h-3.5 text-[#F59E0B]" />
                    )}
                  </div>
                </button>
              );
            })
          )}
        </div>

        <div className="px-3.5 py-2 border-t border-[#27272A] bg-[#09090B] flex items-center justify-between text-[11px] text-[#71717A]">
          <span>Use ↑ ↓ to navigate, Enter to select</span>
          <span className="font-mono tabular-nums">{results.length} templates</span>
        </div>
      </div>
    </div>
  );
}
