import {CornerDownLeft, Search, X} from 'lucide-react';
import {useEffect, useMemo, useRef, useState} from 'react';
import {CatalogRepo} from '../types/repo';
import {normalizeSearchQuery, sanitizeUserInput} from '../utils/sanitize';

interface CommandSearchModalProps {
  isOpen: boolean;
  repos: CatalogRepo[];
  onSelect: (repo: CatalogRepo) => void;
  onClose: () => void;
}

export function CommandSearchModal({
  isOpen,
  repos,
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
    if (!q) return repos;
    return repos.filter((repo) => {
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
  }, [repos, query]);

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
      onSelect(results[highlightedIndex]);
      onClose();
    } else if (e.key === 'Escape') {
      e.preventDefault();
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-[12vh] px-4 bg-black/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Global repository search"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl rounded-2xl bg-[#121216] border border-[#24242C] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={handleKeyDown}
      >
        <div className="flex items-center gap-2.5 px-4 h-12 border-b border-[#24242C]">
          <Search className="w-4 h-4 text-[#C26D44] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(sanitizeUserInput(e.target.value, 100))}
            placeholder={`Search ${repos.length} templates, tags, rework rules...`}
            className="flex-1 bg-transparent text-sm text-[#FAFAFA] placeholder:text-[#71717A] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="inline-flex items-center justify-center w-7 h-7 rounded-md text-[#A1A1AA] hover:text-[#FAFAFA] hover:bg-[#1A1A20] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[54vh] overflow-y-auto p-1.5 space-y-0.5">
          {results.length === 0 ? (
            <div className="py-10 text-center text-xs text-[#A1A1AA]">
              No matching repositories found.
            </div>
          ) : (
            results.map((repo, idx) => {
              const active = idx === highlightedIndex;
              return (
                <button
                  key={repo.id}
                  type="button"
                  onMouseEnter={() => setHighlightedIndex(idx)}
                  onClick={() => {
                    onSelect(repo);
                    onClose();
                  }}
                  className={`w-full text-left px-3 py-2.5 rounded-xl flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                    active ? 'bg-[#1A1A20] text-[#FAFAFA]' : 'text-[#E4E4E7]'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="text-xs font-medium truncate">
                      {repo.name}
                    </div>
                    <div className="text-[11px] text-[#A1A1AA] truncate mt-0.5">
                      {repo.category} · {repo.reworkableFor}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <div className="flex items-center gap-1">
                      {repo.swatches.map((hex, i) => (
                        <span
                          key={`${repo.id}-cmd-${i}`}
                          className="w-2.5 h-2.5 rounded-full border border-white/15"
                          style={{backgroundColor: hex}}
                        />
                      ))}
                    </div>
                    {active && (
                      <CornerDownLeft className="w-3.5 h-3.5 text-[#C26D44]" />
                    )}
                  </div>
                </button>
              );
            })
          )}
        </div>

        <div className="px-4 py-2 border-t border-[#24242C] bg-[#0A0A0C] flex items-center justify-between text-[11px] text-[#71717A]">
          <span>↑ ↓ navigate · Enter open live preview</span>
          <span className="font-mono tabular-nums">{results.length} repos</span>
        </div>
      </div>
    </div>
  );
}
