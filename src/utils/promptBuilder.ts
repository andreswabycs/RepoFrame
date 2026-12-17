import {
  SECURITY_CHECKLIST,
  TARGET_STACKS,
} from '../data/catalog';
import {
  CatalogItem,
  PromptMode,
  SecurityCheckId,
  TargetStackId,
} from '../types/repo';
import {sanitizeUserInput} from './sanitize';

export interface AssemblePromptParams {
  item: CatalogItem;
  stackId: TargetStackId;
  mode: PromptMode;
  securityIds: SecurityCheckId[];
  projectBrief: string;
}

export function assembleStudioPrompt({
  item,
  stackId,
  mode,
  securityIds,
  projectBrief,
}: AssemblePromptParams): string {
  const stack = TARGET_STACKS.find((s) => s.id === stackId) ?? TARGET_STACKS[0];
  const activeChecks = SECURITY_CHECKLIST.filter((c) =>
    securityIds.includes(c.id),
  );
  const cleanBrief = sanitizeUserInput(projectBrief, 240).trim();

  if (mode === 'design-md') {
    const securityFooter =
      activeChecks.length > 0
        ? `\n\n## Security & Engineering Guardrails\n${activeChecks
            .map((c) => `- ${c.directive}`)
            .join('\n')}`
        : '';

    return `${item.designMd}\n\n## Target Deployment Stack (${stack.label})\n${stack.instructions
      .map((line) => `- ${line}`)
      .join('\n')}${securityFooter}`;
  }

  if (mode === 'system-instruction') {
    const lines: string[] = [
      `You are a senior frontend engineer and product designer implementing an application modeled on "${item.name}" (${item.url}).`,
      '',
      '### Visual Token Contract',
      `- Canvas: ${item.tokens.bg}`,
      `- Surface: ${item.tokens.surface} | Elevated: ${item.tokens.surfaceElevated}`,
      `- Hairline Border: ${item.tokens.border}`,
      `- Ink: ${item.tokens.text} | Muted: ${item.tokens.muted}`,
      `- Primary Accent: ${item.tokens.accent} (Contrast: ${item.tokens.accentContrast})`,
      `- Radius: ${item.tokens.radius} | Typography Voice: ${item.tokens.fontStyle} | Density: ${item.tokens.density}`,
      '',
      '### Aesthetic & Anti-Slop Rules',
      ...item.principles.map((p) => `- ${p}`),
      '- Never output generic purple gradients, pulsing decorative dots, pill badge sandwiches on cards, or nested card borders.',
      '- Keep controls single-line with `whitespace-nowrap`, use `tabular-nums` for metrics, and maintain WCAG AA contrast.',
      '',
      `### Stack Architecture (${stack.label})`,
      ...stack.instructions.map((s) => `- ${s}`),
    ];

    if (activeChecks.length > 0) {
      lines.push('', '### Mandatory Security Requirements');
      for (const check of activeChecks) {
        lines.push(`- [${check.label}] ${check.directive}`);
      }
    }

    if (cleanBrief) {
      lines.push('', '### Active Project Context', cleanBrief);
    }

    return lines.join('\n');
  }

  // Default: AI Studio Build Prompt
  const sections: string[] = [
    `Build a production-grade web application using the visual grammar and engineering discipline of **${item.name}** (${item.url}).`,
    '',
    cleanBrief
      ? `## Project Brief\n${cleanBrief}`
      : `## Project Brief\nApply this design system to a clean, responsive ${stack.label} web application with real interactive controls and complete state handling.`,
    '',
    `## Design System & Visual Tokens (${item.category})`,
    `- **Background / Canvas**: \`${item.tokens.bg}\``,
    `- **Surface / Elevated**: \`${item.tokens.surface}\` / \`${item.tokens.surfaceElevated}\``,
    `- **Borders**: 1px hairline \`${item.tokens.border}\``,
    `- **Typography**: ${item.tokens.fontStyle} system/clean stack — Primary \`${item.tokens.text}\`, Muted \`${item.tokens.muted}\`, \`tabular-nums\` on all numbers`,
    `- **Accent Budget (<= 10%)**: \`${item.tokens.accent}\` with \`${item.tokens.accentContrast}\` foreground`,
    `- **Geometry**: Radius \`${item.tokens.radius}\`, Density \`${item.tokens.density}\`, Shadow \`${item.tokens.shadow}\``,
    '',
    '## Core Design Principles',
    ...item.principles.map((p) => `- ${p}`),
    '- Eliminate generic AI UI clutter: no unrequested scoreboards, no fake telemetry bars, no thick left accent stripes, and no static pill chips around metadata.',
    '',
    `## Target Stack (${stack.label})`,
    stack.architectureNote,
    ...stack.instructions.map((s) => `- ${s}`),
  ];

  if (activeChecks.length > 0) {
    sections.push('', '## Security & Quality Checklist');
    for (const check of activeChecks) {
      sections.push(`- **${check.label}**: ${check.directive}`);
    }
  }

  sections.push(
    '',
    '## Reference DESIGN.md',
    '```markdown',
    item.designMd,
    '```',
  );

  return sections.join('\n');
}
