export type RepoCategory = 'DESIGN.md' | 'Skills' | 'Components' | '3D/Motion';

export type CategoryFilter = 'All' | RepoCategory;

export type ViewportSize = 'desktop' | 'tablet' | 'mobile';

export type StageTab = 'preview' | 'tokens' | 'design-md';

export type TargetStackId = 'cloudflare-pages' | 'supabase-saas' | 'stripe-checkout';

export type PromptMode = 'build-prompt' | 'system-instruction' | 'design-md';

export type SecurityCheckId =
  | 'sanitize-inputs'
  | 'server-secrets'
  | 'csp-headers'
  | 'rls-auth'
  | 'webhook-sig';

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

export interface ColorSwatchEntry {
  role: string;
  token: string;
  hex: string;
}

export interface CatalogItem {
  id: string;
  name: string;
  owner: string;
  category: RepoCategory;
  url: string;
  summary: string;
  tags: string[];
  archetype: PreviewArchetype;
  tokens: VisualTokens;
  swatches: [string, string, string];
  principles: string[];
  designMd: string;
}

export interface TargetStackOption {
  id: TargetStackId;
  label: string;
  shortLabel: string;
  architectureNote: string;
  instructions: string[];
}

export interface SecurityChecklistOption {
  id: SecurityCheckId;
  label: string;
  directive: string;
}

export interface ProjectPreset {
  id: string;
  name: string;
  repoId: string;
  stackId: TargetStackId;
  mode: PromptMode;
  securityIds: SecurityCheckId[];
  projectBrief: string;
  updatedAt: string;
}
