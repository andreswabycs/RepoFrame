import {CatalogRepo} from '../types/repo';

/**
 * Sanitizes user-entered text inputs (search queries, preset names, project briefs)
 * by removing HTML angle brackets, null bytes, and excessive whitespace.
 */
export function sanitizeUserInput(raw: string, maxLength = 240): string {
  if (!raw) return '';
  return raw
    .replace(/[\u0000-\u001F\u007F]/g, '')
    .replace(/[<>]/g, '')
    .slice(0, maxLength);
}

/**
 * Normalizes a search string for safe, case-insensitive substring matching.
 */
export function normalizeSearchQuery(raw: string): string {
  return sanitizeUserInput(raw, 120).trim().toLowerCase();
}

/**
 * Multi-token case-insensitive search matcher across catalog metadata,
 * normalized URL domain/path, cross-category tags, style tags, stacks, and rules.
 */
export function matchesRepoSearch(repo: CatalogRepo, rawQuery: string): boolean {
  const normalized = normalizeSearchQuery(rawQuery);
  if (!normalized) return true;
  const tokens = normalized.split(/\s+/).filter(Boolean);
  if (tokens.length === 0) return true;

  const domainAndPath = repo.url
    ? repo.url.replace(/^https?:\/\/(www\.)?/i, '')
    : '';

  const haystack = [
    repo.id,
    repo.name,
    repo.owner,
    repo.category,
    repo.stage ?? '',
    repo.family ?? '',
    repo.url ?? '',
    repo.webUrl ?? '',
    repo.mcpUrl ?? '',
    repo.registryUrl ?? '',
    repo.altLocaleUrl ?? '',
    ...(repo.subRoutes ?? []),
    domainAndPath,
    repo.summary,
    repo.reworkableFor,
    repo.eyebrow,
    repo.displayWord,
    ...repo.styleTags,
    ...repo.tags,
    ...repo.recommendedStacks,
    ...repo.swatches,
    ...repo.keepRules,
    ...repo.adaptRules,
  ]
    .join(' ')
    .toLowerCase();

  return tokens.every((token) => haystack.includes(token));
}

/**
 * Copies plain text to clipboard with fallback for restricted environments.
 */
export async function copyPlainText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fallback below
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    textarea.style.pointerEvents = 'none';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

/**
 * Triggers a client-side Markdown (.md) file download without server round-trips.
 */
export function downloadMarkdownFile(filename: string, content: string): void {
  const safeBase = sanitizeUserInput(filename, 80)
    .toLowerCase()
    .replace(/[^a-z0-9-_]+/g, '-')
    .replace(/^-+|-+$/g, '') || 'repoframe-design';

  const blob = new Blob([content], {type: 'text/markdown;charset=utf-8'});
  const objectUrl = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = objectUrl;
  link.download = `${safeBase}.md`;
  link.rel = 'noopener noreferrer';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
}
