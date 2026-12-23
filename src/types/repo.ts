export type RepoCategory =
  | 'Design Systems'
  | 'Animation & Motion'
  | 'Web 3D & Shaders'
  | 'Game Dev & MCPs'
  | '3D/Prompt Repos'
  | 'UI Galleries';

export type CategoryFilter = 'All' | RepoCategory;

export type RepoStage =
  | 'compose'
  | 'animate'
  | 'render'
  | 'design-system'
  | 'ui-library'
  | 'prompts'
  | 'video-studio'
  | 'inspiration'
  | 'spacing-spec'
  | 'agent-mcp';

export type StyleTag =
  | 'Dark Obsidian'
  | 'Light Editorial'
  | 'Bento'
  | 'Spatial 3D'
  | 'Kinetic';

export type PreviewViewport = 'desktop' | 'tablet' | 'mobile';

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

export type MobileNavView = 'library' | 'explore' | 'remixer' | 'saved';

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
  styleTags: StyleTag[];
  recommendedStacks: TargetStackId[];
  motif: PreviewMotif;
  eyebrow: string;
  displayWord: string;
  tokens: VisualTokens;
  swatches: [string, string, string];
  keepRules: [string, string];
  adaptRules: [string, string];
  designMd: string;
  stage?: RepoStage;
  subRoutes?: string[];
  mcpUrl?: string;
  altLocaleUrl?: string;
  webUrl?: string;
  registryUrl?: string;
  family?: string;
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

export interface SecurityChecklistOption {
  id: SecurityCheckId;
  label: string;
  directive: string;
}

export interface FaqEntry {
  id: string;
  question: string;
  answer: string;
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
