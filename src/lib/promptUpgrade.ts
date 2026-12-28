import type {ShowcaseItem} from '../types/repo';

export interface RepoTemplateSpec {
  id: string;
  name: string;
  category: string;
  tags: string[];
  sourceLabel?: string;
  tokens: {
    canvas: string;
    surface: string;
    accent: string;
    ink: string;
    motion: string;
  };
  keepStructure: string[];
  adaptToNarrative: string[];
}

export interface NarrativeContext {
  productName: string;
  businessSummary: string;
  audience?: string;
  mood?: string;
  stackTier?: 'free' | 'builder' | 'pro' | 'lifetime';
}

export interface SecurityDefaults {
  inputSanitization: boolean;
  parameterizedSql: boolean;
  uuidIsolation: boolean;
  webhookVerification: boolean;
}

export interface WeakVsStrongUpgrade {
  repoId: string;
  repoName: string;
  weakPrompt: string;
  strongPrompt: string;
  starterSnap: string;
  whyItWorks: string[];
  securityChecklist: string[];
}

const sanitizeText = (value: string, fallback: string): string => {
  const cleaned = value
    .replace(/[<>`]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
  return cleaned.length > 0 ? cleaned.slice(0, 240) : fallback;
};

export function buildWeakVsStrongUpgrade(
  repo: RepoTemplateSpec,
  narrative: NarrativeContext,
  security: SecurityDefaults,
): WeakVsStrongUpgrade {
  const productName = sanitizeText(narrative.productName, 'Your Product');
  const businessSummary = sanitizeText(
    narrative.businessSummary,
    'a focused web application with clear value delivery',
  );
  const audience = sanitizeText(
    narrative.audience ?? 'modern buyers and builders',
    'modern buyers and builders',
  );
  const mood = sanitizeText(
    narrative.mood ?? repo.tokens.motion,
    repo.tokens.motion,
  );

  const securityChecklist: string[] = [];
  if (security.inputSanitization) {
    securityChecklist.push('Strict input sanitization & zero dangerouslySetInnerHTML');
  }
  if (security.parameterizedSql) {
    securityChecklist.push('Parameterized SQL queries & schema validation');
  }
  if (security.uuidIsolation) {
    securityChecklist.push('UUID-based ownership checks & row-level isolation');
  }
  if (security.webhookVerification) {
    securityChecklist.push('Webhook signature verification & idempotency keys');
  }

  const weakPrompt = `Build a ${repo.category.toLowerCase()} site for ${productName} that does ${businessSummary}. Make it look modern and cool.`;

  const keepSummary =
    repo.keepStructure.slice(0, 2).join('; ') || 'locked grid rhythm';
  const adaptSummary =
    repo.adaptToNarrative.slice(0, 2).join('; ') ||
    'copy, imagery, and CTA hierarchy';

  const strongPrompt = [
    `Build ${productName} for ${audience} — ${businessSummary}.`,
    `Ground the visual system in ${repo.name} (${repo.category}), preserving ${keepSummary} while adapting ${adaptSummary} to the narrative.`,
    `Tokens: canvas ${repo.tokens.canvas}, surface ${repo.tokens.surface}, accent ${repo.tokens.accent}, ink ${repo.tokens.ink}.`,
    `Motion & framing: ${mood}; single focal subject, deliberate lighting contrast, zero generic SaaS cards.`,
    securityChecklist.length > 0
      ? `Security defaults: ${securityChecklist.join('; ')}.`
      : 'Security defaults: client/server input validation and no exposed secrets.',
  ].join(' ');

  const starterSnap = `Locked ${repo.tokens.motion} framing | [SUBJECT: ${productName}] | [OUTCOME: ${businessSummary}] | [PALETTE: ${repo.tokens.canvas}/${repo.tokens.accent}] | [TAGS: ${repo.tags.slice(0, 3).join(', ')}]`;

  const whyItWorks = [
    `Replaces vague adjectives with a concrete ${repo.name} structural contract.`,
    `Locks palette (${repo.tokens.accent} on ${repo.tokens.canvas}) and camera/motion pacing before code generation.`,
    `Embeds ${securityChecklist.length} active security guardrails directly into the build spec.`,
  ];

  return {
    repoId: repo.id,
    repoName: repo.name,
    weakPrompt,
    strongPrompt,
    starterSnap,
    whyItWorks,
    securityChecklist,
  };
}

/**
 * Adapts a RepoFrame ShowcaseItem into a strict RepoTemplateSpec for buildWeakVsStrongUpgrade.
 */
export function showcaseItemToRepoSpec(item: ShowcaseItem): RepoTemplateSpec {
  const {tokens, keepRules, adaptRules, tags, owner} = item.repoRef;
  const motion =
    item.category === 'Camera & Light'
      ? 'cinema-key-35mm'
      : item.category === 'Web 3D'
        ? 'spatial-orbit'
        : item.category === 'Animation & Motion'
          ? 'spring-kinetic'
          : item.category === 'Game Dev'
            ? 'deterministic-60fps'
            : 'editorial-lift';

  return {
    id: item.id,
    name: item.title,
    category: item.category,
    tags: tags.slice(0, 6),
    sourceLabel: owner === 'RepoFrame' ? 'RepoFrame System' : owner,
    tokens: {
      canvas: tokens.bg,
      surface: tokens.surface,
      accent: tokens.accent,
      ink: tokens.text,
      motion,
    },
    keepStructure: [...keepRules],
    adaptToNarrative: [...adaptRules],
  };
}
