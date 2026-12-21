export type RepoCategory =
  | 'Design & UI'
  | 'Animation'
  | 'Web 3D'
  | 'Game Dev'
  | 'Galleries';

export type CategoryFilter = 'All' | RepoCategory;

export type TargetStackId =
  | 'static-cloudflare'
  | 'interactive-builder'
  | 'full-saas';

export type PromptMode = 'build-prompt' | 'system-instruction' | 'design-md';

export type SecurityCheckId =
  | 'sanitize-inputs'
  | 'parameterized-queries'
  | 'uuid-isolation'
  | 'webhook-idempotency'
  | 'server-secrets';

export type MobileNavView = 'explore' | 'favorites' | 'builder';

export type PreviewMotif =
  | 'poster'
  | 'swiss-grid'
  | 'bento'
  | 'terminal'
  | 'shader'
  | 'wireframe'
  | 'blueprint'
  | 'cozy-grid'
  | 'audio-wave'
  | 'deck'
  | 'orbit'
  | 'editorial'
  | 'particles'
  | 'controls'
  | 'timeline'
  | 'pixel'
  | 'arch-layers'
  | 'specimen';

export interface VisualTokens {
  bg: string;
  surface: string;
  border: string;
  text: string;
  muted: string;
  accent: string;
  accentAlt: string;
  accentContrast: string;
  radius: string;
  fontStyle: 'Sans' | 'Mono' | 'Serif' | 'Geometric';
}

export interface ProductNarrative {
  productName: string;
  narrativeArc: string;
  visualMood: string;
}

export interface CatalogRepo {
  id: string;
  name: string;
  owner: string;
  category: RepoCategory;
  url: string | null;
  summary: string;
  reworkableFor: string;
  tags: string[];
  motif: PreviewMotif;
  eyebrow: string;
  displayWord: string;
  tokens: VisualTokens;
  swatches: [string, string, string];
  keepRules: [string, string];
  adaptRules: [string, string];
  designMd: string;
}

export interface StackTemplateOption {
  id: TargetStackId;
  label: string;
  shortLabel: string;
  badge: string;
  highlighted?: boolean;
  stackProfile: string;
  costLabel: string;
  description: string;
  features: string[];
  architectureNote: string;
  instructions: string[];
  recommendedSecurity: SecurityCheckId[];
}

export interface ComparisonRow {
  feature: string;
  group: 'Stack Layers' | 'Security Defaults' | 'Output Modes';
  static: boolean | string;
  interactive: boolean | string;
  saas: boolean | string;
}

export interface SecurityChecklistOption {
  id: SecurityCheckId;
  label: string;
  directive: string;
}

export interface SavedNarrativePreset {
  id: string;
  name: string;
  repoId: string;
  stackId: TargetStackId;
  mode: PromptMode;
  securityIds: SecurityCheckId[];
  narrative: ProductNarrative;
  updatedAt: string;
}
