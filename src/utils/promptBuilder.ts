import {
  DEFAULT_NARRATIVE,
  SECURITY_CHECKLIST,
  STACK_TEMPLATES,
} from '../data/templates';
import {
  ProductNarrative,
  PromptMode,
  RepoTemplate,
  SecurityCheckId,
  TargetStackId,
} from '../types/repo';
import {sanitizeUserInput} from './sanitize';

export interface AssemblePromptParams {
  item: RepoTemplate;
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
  item,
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

  // Ensure billing & SaaS security defaults are automatically included when Full SaaS is active
  const effectiveSecuritySet = new Set<SecurityCheckId>(securityIds);
  if (stackId === 'full-saas') {
    effectiveSecuritySet.add('parameterized-queries');
    effectiveSecuritySet.add('uuid-isolation');
    effectiveSecuritySet.add('webhook-idempotency');
    effectiveSecuritySet.add('server-secrets');
  }

  const activeChecks = SECURITY_CHECKLIST.filter((c) =>
    effectiveSecuritySet.has(c.id),
  );

  const resolvedDesignMd = resolveNarrativeSlots(
    item.designMd,
    narrative,
    stack.stackProfile,
  );
  const resolvedKeepRules = item.keepRules.map((rule) =>
    resolveNarrativeSlots(rule, narrative, stack.stackProfile),
  );
  const resolvedAdaptRules = item.adaptRules.map((rule) =>
    resolveNarrativeSlots(rule, narrative, stack.stackProfile),
  );

  if (mode === 'design-md') {
    const securityFooter =
      activeChecks.length > 0
        ? `\n\n## Security & Engineering Defaults\n${activeChecks
            .map((c) => `- **${c.label}**: ${c.directive}`)
            .join('\n')}`
        : '';

    return `${resolvedDesignMd}

## Rework Rules (Keep vs. Adapt)
### Keep (Structural & Aesthetic Invariants)
${resolvedKeepRules.map((r) => `- ${r}`).join('\n')}

### Adapt (Narrative Rework for ${productName})
${resolvedAdaptRules.map((r) => `- ${r}`).join('\n')}

## Target Stack (${stack.label})
Profile: ${stack.stackProfile}
${stack.instructions.map((line) => `- ${line}`).join('\n')}${securityFooter}`;
  }

  if (mode === 'system-instruction') {
    const lines: string[] = [
      `You are a senior frontend engineer and product designer building "${productName}" by reworking the design grammar of "${item.name}" (${item.url}).`,
      '',
      '### Product Narrative Context',
      `- Product Name: ${productName}`,
      `- Core Story / Audience: ${narrativeArc}`,
      `- Visual Mood: ${visualMood}`,
      `- Stack Profile: ${stack.stackProfile}`,
      '',
      '### Visual Token Contract',
      `- Canvas: ${item.tokens.bg}`,
      `- Surface: ${item.tokens.surface} | Elevated: ${item.tokens.surfaceElevated}`,
      `- Hairline Border: ${item.tokens.border}`,
      `- Ink: ${item.tokens.text} | Muted: ${item.tokens.muted}`,
      `- Primary Accent: ${item.tokens.accent} (Contrast: ${item.tokens.accentContrast})`,
      `- Radius: ${item.tokens.radius} | Typography Voice: ${item.tokens.fontStyle} | Density: ${item.tokens.density}`,
      '',
      '### Rework Rules — Keep',
      ...resolvedKeepRules.map((r) => `- ${r}`),
      '',
      '### Rework Rules — Adapt',
      ...resolvedAdaptRules.map((r) => `- ${r}`),
      '- Never output generic purple gradients, pulsing decorative dots, pill badge sandwiches on cards, or nested card borders.',
      '',
      `### Stack Architecture (${stack.label})`,
      ...stack.instructions.map((s) => `- ${s}`),
    ];

    if (activeChecks.length > 0) {
      lines.push('', '### Mandatory Security & Hygiene Defaults');
      for (const check of activeChecks) {
        lines.push(`- [${check.label}] ${check.directive}`);
      }
    }

    return lines.join('\n');
  }

  // Default: Narrative-Aware AI Studio Build Prompt
  const sections: string[] = [
    `Build **${productName}** in Google AI Studio by reworking the curated template **${item.name}** (${item.url}) to fit our product narrative and stack architecture.`,
    '',
    '## Product Narrative Slots',
    `- **Product Name**: ${productName}`,
    `- **Core Story / Audience**: ${narrativeArc}`,
    `- **Visual Mood**: ${visualMood}`,
    `- **Reworkable For**: ${item.reworkableFor.join(', ')}`,
    `- **Stack Profile**: ${stack.stackProfile}`,
    '',
    `## Visual Token Contract (${item.category})`,
    `- **Canvas**: \`${item.tokens.bg}\``,
    `- **Surface / Elevated**: \`${item.tokens.surface}\` / \`${item.tokens.surfaceElevated}\``,
    `- **Hairline Border**: 1px \`${item.tokens.border}\``,
    `- **Typography**: ${item.tokens.fontStyle} system stack — Primary \`${item.tokens.text}\`, Muted \`${item.tokens.muted}\`, \`tabular-nums\` on numbers`,
    `- **Accent Budget (<= 10%)**: \`${item.tokens.accent}\` with \`${item.tokens.accentContrast}\` foreground`,
    `- **Geometry**: Radius \`${item.tokens.radius}\`, Density \`${item.tokens.density}\`, Shadow \`${item.tokens.shadow}\``,
    '',
    '## Repo Rework Rules',
    '### Keep (Do Not Break These Invariants)',
    ...resolvedKeepRules.map((r) => `- ${r}`),
    '',
    `### Adapt (Rework for ${productName})`,
    ...resolvedAdaptRules.map((r) => `- ${r}`),
    '- Replace any generic template copy with authentic language tailored to the core story above.',
    '- Maintain anti-slop discipline: no unrequested scoreboards, no fake telemetry tickers, no thick left accent bars, and no static pill chips.',
    '',
    `## Reworkable Stack Template: ${stack.label}`,
    stack.architectureNote,
    ...stack.instructions.map((s) => `- ${s}`),
  ];

  if (activeChecks.length > 0) {
    sections.push('', '## Security & Hygiene Defaults');
    for (const check of activeChecks) {
      sections.push(`- **${check.label}**: ${check.directive}`);
    }
  }

  sections.push(
    '',
    '## Adapted DESIGN.md Specification',
    '```markdown',
    resolvedDesignMd,
    '```',
  );

  return sections.join('\n');
}
