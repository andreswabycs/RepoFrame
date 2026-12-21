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
    .replace(/^-+|-+$/g, '') || 'gridcraft-design';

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
