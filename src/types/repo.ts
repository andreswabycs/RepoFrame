export type RepoCategory =
  | 'Design Systems'
  | 'UI Skills'
  | 'Components'
  | 'Game Dev'
  | '3D & Motion'
  | 'Engines & MCPs';

export type CategoryFilter = 'All' | RepoCategory;

export type RepoGroup = 'web' | 'components' | 'gamedev' | 'engines' | 'web3d';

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

export type MobileNavView = 'explore' | 'favorites' | 'prompt';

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
  group: RepoGroup;
  category: RepoCategory;
  url: string | null;
  summary: string;
  reworkableFor: string;
  moods: string[];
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
