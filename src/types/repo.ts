export type RepoCategory = 'DESIGN.md' | 'Skills' | 'Components' | '3D/Motion';

export type CategoryFilter = 'All' | RepoCategory;

export type ViewportSize = 'desktop' | 'tablet' | 'mobile';

export type StageTab = 'preview' | 'tokens' | 'design-md';

export type TargetStackId =
  | 'static-showcase'
  | 'interactive-builder'
  | 'full-saas';

export type PromptMode = 'build-prompt' | 'system-instruction' | 'design-md';

export type SecurityCheckId =
  | 'sanitize-inputs'
  | 'parameterized-queries'
  | 'uuid-isolation'
  | 'webhook-idempotency'
  | 'server-secrets';

export type MobilePane = 'catalog' | 'preview' | 'prompt';

export type PreviewArchetype =
  | 'design-md-brands'
  | 'polish-saas'
  | 'pro-max-console'
  | 'editorial-taste'
  | 'stitch-mobile'
  | 'motion-craft'
  | 'scroll-narrative'
  | 'technical-diagram'
  | 'arch-blueprint'
  | 'slide-deck'
  | 'cloner-landing'
  | 'component-system'
  | 'gallery-showcase'
  | 'spatial-3d';

export interface VisualTokens {
  bg: string;
  surface: string;
  surfaceElevated: string;
  border: string;
  text: string;
  muted: string;
  accent: string;
  accentContrast: string;
  radius: string;
  fontStyle: 'Sans' | 'Mono' | 'Serif' | 'Geometric';
  density: 'Compact' | 'Balanced' | 'Airy';
  shadow: string;
}

export interface ProductNarrative {
  productName: string;
  narrativeArc: string;
  visualMood: string;
}

export interface RepoTemplate {
  id: string;
  name: string;
  owner: string;
  category: RepoCategory;
  url: string;
  summary: string;
  narrativeTags: string[];
  reworkableFor: string[];
  keepRules: string[];
  adaptRules: string[];
  archetype: PreviewArchetype;
  tokens: VisualTokens;
  swatches: [string, string, string];
  designMd: string;
}

export interface StackTemplateOption {
  id: TargetStackId;
  label: string;
  shortLabel: string;
  stackProfile: string;
  architectureNote: string;
  instructions: string[];
  recommendedSecurity: SecurityCheckId[];
}

export interface SecurityChecklistOption {
  id: SecurityCheckId;
  label: string;
  directive: string;
}

export interface SavedNarrativePrompt {
  id: string;
  name: string;
  repoId: string;
  stackId: TargetStackId;
  mode: PromptMode;
  securityIds: SecurityCheckId[];
  narrative: ProductNarrative;
  updatedAt: string;
}
