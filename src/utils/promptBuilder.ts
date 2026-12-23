import {
  DEFAULT_NARRATIVE,
  SECURITY_CHECKLIST,
  STACK_TEMPLATES,
  VISUAL_STYLE_SCHEMA_TEXT,
} from '../data/catalog';
import {
  CatalogRepo,
  ProductNarrative,
  PromptMode,
  SecurityCheckId,
  TargetStackId,
} from '../types/repo';
import {sanitizeUserInput} from './sanitize';

export interface AssemblePromptParams {
  repo: CatalogRepo;
  stackId: TargetStackId;
  mode: PromptMode;
  securityIds: SecurityCheckId[];
  narrative: ProductNarrative;
}

export function resolveNarrativeSlots(
  templateText: string,
  narrative: ProductNarrative,
  stackProfile: string,
): string {
  const productName =
    sanitizeUserInput(narrative.productName, 80).trim() ||
    DEFAULT_NARRATIVE.productName;
  const narrativeArc =
    sanitizeUserInput(narrative.narrativeArc, 260).trim() ||
    DEFAULT_NARRATIVE.narrativeArc;
  const visualMood =
    sanitizeUserInput(narrative.visualMood, 80).trim() ||
    DEFAULT_NARRATIVE.visualMood;

  return templateText
    .replaceAll('{{PRODUCT_NAME}}', productName)
    .replaceAll('{{NARRATIVE_ARC}}', narrativeArc)
    .replaceAll('{{VISUAL_MOOD}}', visualMood)
    .replaceAll('{{STACK_PROFILE}}', stackProfile);
}

export function assembleStudioPrompt({
  repo,
  stackId,
  mode,
  securityIds,
  narrative,
}: AssemblePromptParams): string {
  const stack =
    STACK_TEMPLATES.find((s) => s.id === stackId) ?? STACK_TEMPLATES[0];

  const productName =
    sanitizeUserInput(narrative.productName, 80).trim() ||
    DEFAULT_NARRATIVE.productName;
  const narrativeArc =
    sanitizeUserInput(narrative.narrativeArc, 260).trim() ||
    DEFAULT_NARRATIVE.narrativeArc;
  const visualMood =
    sanitizeUserInput(narrative.visualMood, 80).trim() ||
    DEFAULT_NARRATIVE.visualMood;

  const effectiveSecurity = new Set<SecurityCheckId>(securityIds);
  if (stackId === 'full-saas') {
    effectiveSecurity.add('parameterized-queries');
    effectiveSecurity.add('uuid-isolation');
    effectiveSecurity.add('webhook-idempotency');
    effectiveSecurity.add('server-secrets');
  }

  const activeChecks = SECURITY_CHECKLIST.filter((c) =>
    effectiveSecurity.has(c.id),
  );

  const resolvedDesignMd = resolveNarrativeSlots(
    repo.designMd,
    narrative,
    stack.stackProfile,
  );
  const keepRules = repo.keepRules.map((r) =>
    resolveNarrativeSlots(r, narrative, stack.stackProfile),
  );
  const adaptRules = repo.adaptRules.map((r) =>
    resolveNarrativeSlots(r, narrative, stack.stackProfile),
  );

  const sourceRef = repo.url ? ` (${repo.url})` : '';
  const metaLines: string[] = [];
  if (repo.stage) metaLines.push(`- **Pipeline Stage**: ${repo.stage}`);
  if (repo.family) metaLines.push(`- **Family**: ${repo.family}`);
  if (repo.webUrl) metaLines.push(`- **Web**: ${repo.webUrl}`);
  if (repo.mcpUrl) metaLines.push(`- **MCP Endpoint**: ${repo.mcpUrl}`);
  if (repo.registryUrl) metaLines.push(`- **Registry JSON**: ${repo.registryUrl}`);
  if (repo.altLocaleUrl) metaLines.push(`- **Alternate Locale**: ${repo.altLocaleUrl}`);
  if (repo.subRoutes && repo.subRoutes.length > 0) {
    metaLines.push(`- **Sub-Routes**: ${repo.subRoutes.join(', ')}`);
  }

  if (mode === 'design-md') {
    const securityBlock =
      activeChecks.length > 0
        ? `\n\n## Security & Engineering Checklist\n${activeChecks
            .map((c) => `- **${c.label}**: ${c.directive}`)
            .join('\n')}`
        : '';

    return `${resolvedDesignMd}

## Target Stack (${stack.label})
Profile: ${stack.stackProfile}
${stack.instructions.map((line) => `- ${line}`).join('\n')}${securityBlock}

## Visual-Style Schema (Preview Art & Thumbnails)
${VISUAL_STYLE_SCHEMA_TEXT}`;
  }

  if (mode === 'system-instruction') {
    const lines: string[] = [
      `You are a senior frontend engineer and product designer building "${productName}" by reworking "${repo.name}"${sourceRef}.`,
      '',
      '### Product Narrative',
      `- Product Name: ${productName}`,
      `- Core Story / Audience: ${narrativeArc}`,
      `- Visual Mood: ${visualMood}`,
      `- Stack Profile: ${stack.stackProfile}`,
      ...metaLines.map((l) => l.replaceAll('**', '')),
      '',
      '### Visual Token Contract',
      `- Canvas: ${repo.tokens.bg} | Surface: ${repo.tokens.surface} | Border: ${repo.tokens.border}`,
      `- Text: ${repo.tokens.text} | Muted: ${repo.tokens.muted}`,
      `- Accent: ${repo.tokens.accent} (Alt: ${repo.tokens.accentAlt}, Contrast: ${repo.tokens.accentContrast})`,
      `- Radius: ${repo.tokens.radius} | Type Voice: ${repo.tokens.fontStyle}`,
      '',
      '### Keep (Invariants)',
      ...keepRules.map((r) => `- ${r}`),
      '',
      '### Adapt (For This Product)',
      ...adaptRules.map((r) => `- ${r}`),
      '',
      `### Stack Rules (${stack.label})`,
      ...stack.instructions.map((s) => `- ${s}`),
    ];

    if (activeChecks.length > 0) {
      lines.push('', '### Security Guardrails');
      for (const c of activeChecks) {
        lines.push(`- [${c.label}] ${c.directive}`);
      }
    }

    return lines.join('\n');
  }

  const sections: string[] = [
    `Build **${productName}** using your AI coding agent by reworking **${repo.name}**${sourceRef}.`,
    '',
    '## Product Narrative',
    `- **Product Name**: ${productName}`,
    `- **Core Story / Audience**: ${narrativeArc}`,
    `- **Visual Mood**: ${visualMood}`,
    `- **Reworkable For**: ${repo.reworkableFor}`,
    `- **Stack Profile**: ${stack.stackProfile}`,
    ...metaLines,
    '',
    `## Visual Tokens (${repo.category})`,
    `- **Canvas / Surface**: \`${repo.tokens.bg}\` / \`${repo.tokens.surface}\``,
    `- **Border**: 1px \`${repo.tokens.border}\``,
    `- **Ink / Muted**: \`${repo.tokens.text}\` / \`${repo.tokens.muted}\``,
    `- **Accent / Alt**: \`${repo.tokens.accent}\` / \`${repo.tokens.accentAlt}\``,
    `- **Radius / Type**: \`${repo.tokens.radius}\` · ${repo.tokens.fontStyle} system stack`,
    '',
    '## Keep vs. Adapt Rules',
    '### Keep',
    ...keepRules.map((r) => `- ${r}`),
    '',
    `### Adapt for ${productName}`,
    ...adaptRules.map((r) => `- ${r}`),
    '',
    `## Stack Architecture: ${stack.label}`,
    stack.architectureNote,
    ...stack.instructions.map((s) => `- ${s}`),
  ];

  if (activeChecks.length > 0) {
    sections.push('', '## Security & Hygiene Checklist');
    for (const check of activeChecks) {
      sections.push(`- **${check.label}**: ${check.directive}`);
    }
  }

  sections.push(
    '',
    '## Visual-Style Schema (Preview Art & Thumbnails)',
    VISUAL_STYLE_SCHEMA_TEXT,
    '',
    '## Adapted DESIGN.md',
    resolvedDesignMd,
  );

  return sections.join('\n');
}

export function assembleGlobalSystemPrompt(
  narrative: ProductNarrative,
  stackId: TargetStackId,
): string {
  const stack =
    STACK_TEMPLATES.find((s) => s.id === stackId) ?? STACK_TEMPLATES[0];
  const productName =
    sanitizeUserInput(narrative.productName, 80).trim() ||
    DEFAULT_NARRATIVE.productName;
  const narrativeArc =
    sanitizeUserInput(narrative.narrativeArc, 260).trim() ||
    DEFAULT_NARRATIVE.narrativeArc;
  const visualMood =
    sanitizeUserInput(narrative.visualMood, 80).trim() ||
    DEFAULT_NARRATIVE.visualMood;

  return [
    `You are a senior product designer and software engineer building ${productName}.`,
    '',
    `Core Story: ${narrativeArc}`,
    `Visual Mood: ${visualMood}`,
    `Stack Profile: ${stack.stackProfile}`,
    '',
    'Design Standards:',
    '- High-contrast intentional palette: 60% canvas, 30% structural surfaces, 10% accent.',
    '- System sans-serif and monospace stacks with tabular-nums on numeric readouts.',
    '- Zero generic AI slop: no unrequested scoreboards, no pulsing dots, no nested card soup, no raw HTML injection.',
    '- Responsive from 375px mobile up to 1440px+ desktop with visible focus rings and WCAG AA contrast.',
    '',
    'Security & Route Hygiene:',
    '- Keep public showcase/catalog routes separate from authenticated /app/* workspace state.',
    '- Sanitize and length-bound all user inputs; never use dangerouslySetInnerHTML.',
    '- Use parameterized queries, UUID ownership isolation (RLS), and idempotent webhook verification when billing/auth exist.',
    '- Keep private keys and API secrets strictly in server/Worker environment variables.',
  ].join('\n');
}
