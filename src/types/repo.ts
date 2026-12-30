export type RepoCategory =
  | 'Design Systems'
  | 'Animation & Motion'
  | 'Web 3D & Shaders'
  | 'Game Dev & MCPs'
  | '3D/Prompt Repos'
  | 'UI Galleries';

export type CategoryFilter = 'All' | RepoCategory;

export type ShowcaseCategory =
  | 'All'
  | 'Design Systems'
  | 'Camera & Light'
  | 'Animation & Motion'
  | 'Web 3D'
  | 'Game Dev';

export type GallerySort = 'Featured' | 'Popular' | 'Recent';

export type AvailabilityFilter = 'All' | 'Free' | 'Paid';

export type StyleMood =
  | 'Bold Poster'
  | 'Editorial Light'
  | 'Obsidian SaaS'
  | 'Spatial 3D';

export type VividArchetype =
  | 'padlock-shop'
  | 'kitchens-measure'
  | 'kickflip-land'
  | 'proper-bread'
  | 'knot-rope'
  | 'warm-lamp'
  | 'raw-honey'
  | 'automate-step'
  | 'drip-streetwear'
  | 'pressed-citrus'
  | 'web3d-shader-stage'
  | 'game-hud-arcade';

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
  | 'agent-mcp'
  | 'analytics';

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

export type MobileNavView = 'library' | 'builder' | 'mcp' | 'pricing';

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
  needsVerification?: boolean;
  status?: 'verified' | 'needs-verification';
  verificationNote?: string;
  licenseNotes?: string;
  compatNotes?: string;
  subSkills?: string[];
  archive?: string;
  scripts?: string[];
}

export interface CardLayerAssets {
  bg?: string;
  mid?: string;
  fg?: string;
}

export interface NanoBananaLayerSchema {
  model: 'nano-banana-3';
  layers: ['backplate_4k', 'midground_ui_rgba', 'foreground_cutout_rgba'];
  lighting: string;
  framing: string;
  negative_rules: string[];
}

export interface ShowcaseItem {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<ShowcaseCategory, 'All'>;
  sortBucket: GallerySort[];
  isFree: boolean;
  badge: string;
  featuredRank: number;
  popularScore: number;
  recentRank: number;
  archetype?: VividArchetype;
  mood: StyleMood;
  keywords: string[];
  promptSummary: string;
  layers?: CardLayerAssets;
  previewSchema?: NanoBananaLayerSchema;
  repoRef: CatalogRepo;
}

export interface BusinessBrief {
  businessName: string;
  whatItDoes: string;
  audience: string;
  styleMood: StyleMood;
}

export interface PricingTier {
  id: 'free' | 'builder' | 'pro-yearly' | 'lifetime';
  name: string;
  price: string;
  period: string;
  badge?: string;
  compareAt?: string;
  tagline: string;
  features: string[];
  ctaLabel: string;
  highlighted?: boolean;
  seatProgress?: {remaining: number; total: number; label: string};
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
