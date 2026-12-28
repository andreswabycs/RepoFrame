import {CATALOG_REPOS} from './catalog';
import {
  BusinessBrief,
  CatalogRepo,
  FaqEntry,
  PricingTier,
  ShowcaseCategory,
  ShowcaseItem,
  StyleMood,
} from '../types/repo';
import {sanitizeUserInput} from '../utils/sanitize';

export interface AiToolLink {
  id: string;
  label: string;
  href?: string;
}

export const AI_TOOL_LINKS: AiToolLink[] = [
  {id: 'claude', label: 'Claude', href: 'https://claude.ai'},
  {id: 'cursor', label: 'Cursor', href: 'https://cursor.com'},
  {id: 'codex', label: 'Codex', href: 'https://openai.com/codex'},
  {id: 'antigravity', label: 'Antigravity'},
  {id: 'lovable', label: 'Lovable', href: 'https://lovable.dev'},
  {id: 'bolt', label: 'Bolt', href: 'https://bolt.new'},
  {id: 'replit', label: 'Replit', href: 'https://replit.com'},
];

export interface McpToolConfig {
  id: 'claude-code' | 'claude-web' | 'cursor' | 'codex' | 'antigravity';
  label: string;
  fileHint: string;
  snippet: string;
  note: string;
}

export const MCP_ENDPOINT = 'https://mcp.repoframe.dev/mcp';

export const MCP_TOOL_CONFIGS: McpToolConfig[] = [
  {
    id: 'claude-code',
    label: 'Claude Code',
    fileHint: 'Terminal',
    snippet:
      'claude mcp add --transport http --scope user repoframe https://mcp.repoframe.dev/mcp && claude mcp login repoframe',
    note: 'Authorizes cleanly via browser OAuth—no API keys to store in config.',
  },
  {
    id: 'claude-web',
    label: 'Claude (Web/Desktop/Mobile)',
    fileHint: 'Settings → Connectors',
    snippet: 'https://mcp.repoframe.dev/mcp',
    note: 'Paste the connector URL once and approve RepoFrame in your browser.',
  },
  {
    id: 'cursor',
    label: 'Cursor',
    fileHint: 'mcp.json',
    snippet: `{
  "mcpServers": {
    "repoframe": {
      "url": "https://mcp.repoframe.dev/mcp"
    }
  }
}`,
    note: 'Drop into ~/.cursor/mcp.json or your workspace .cursor/mcp.json.',
  },
  {
    id: 'codex',
    label: 'Codex CLI',
    fileHint: 'Terminal',
    snippet:
      'codex mcp add repoframe --url https://mcp.repoframe.dev/mcp && codex mcp login repoframe',
    note: 'Opens a one-time OAuth session tied to your RepoFrame seat.',
  },
  {
    id: 'antigravity',
    label: 'Antigravity / VS Code',
    fileHint: '.mcp.json',
    snippet: `{
  "mcpServers": {
    "repoframe": {
      "type": "http",
      "url": "https://mcp.repoframe.dev/mcp"
    }
  }
}`,
    note: 'Workspace-scoped HTTP transport config ready for team repositories.',
  },
];

export const MCP_PERMISSION_SCOPES = [
  {
    scope: 'mcp:read',
    access: 'Free & Paid',
    description: 'Search templates, inspect layout specs, read DESIGN.md tokens and motion rules.',
  },
  {
    scope: 'mcp:write',
    access: 'Builder & Up',
    description: 'Create selection boards, save favorites, and store custom business briefs.',
  },
  {
    scope: 'mcp:install',
    access: 'Pro Yearly & Lifetime',
    description: 'Prepare versioned, single-use component, 3D, and game kit installs.',
  },
];

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'free',
    name: 'Free',
    price: '$0',
    period: '/forever',
    tagline: 'Preview live systems and ship your first starter prompt.',
    features: [
      'Browse every live animated preview',
      'Access monthly rotating Free templates',
      'Copy basic starter DESIGN.md prompts',
      'mcp:read search access in your editor',
    ],
    ctaLabel: 'Start free',
  },
  {
    id: 'builder',
    name: 'Builder',
    price: '$15',
    period: '/mo',
    badge: 'Recommended',
    highlighted: true,
    tagline: 'Turn any business idea into a cohesive, paste-ready UI system.',
    features: [
      'Full AI Business-to-Template Builder',
      '50 tailored AI design prompts per day',
      'Unlimited sections & design systems',
      'Export for Claude, Cursor, Lovable, Bolt & Replit',
      'Commercial license for client work',
    ],
    ctaLabel: 'Get Builder — $15/mo',
  },
  {
    id: 'pro-yearly',
    name: 'Pro Yearly',
    price: '$79',
    period: '/yr',
    badge: 'Save 56%',
    tagline: 'Full 3D, motion & game dev stacks with MCP installs.',
    features: [
      'Everything in Builder',
      'Web 3D, Animation & Game Dev MCP templates',
      'mcp:install versioned single-use installs',
      'Priority access to new drops for 12 months',
      'Team-ready DESIGN.md token bundles',
    ],
    ctaLabel: 'Go Pro — $79/yr',
  },
  {
    id: 'lifetime',
    name: 'Lifetime Launch',
    price: '$99',
    period: 'one-time',
    compareAt: '$299',
    badge: 'Launch pricing',
    tagline: 'Pay once and own every drop, 3D kit, and builder remix forever.',
    features: [
      'Every template, section, 3D & game kit forever',
      'Unlimited AI Builder business remixes',
      'Unlimited mcp:read, mcp:write & mcp:install',
      'All future template & motion drops included',
      'Unlimited commercial client licenses',
    ],
    ctaLabel: 'Claim Lifetime — $99',
    seatProgress: {
      remaining: 6,
      total: 20,
      label: '6 of 20 launch seats left at $99',
    },
  },
];

export const COMMERCIAL_FAQ_ITEMS: FaqEntry[] = [
  {
    id: 'client-license',
    question: 'Can I use RepoFrame templates and prompts for paid client work?',
    answer:
      'Yes. Builder, Pro Yearly, and Lifetime Launch include a full commercial license covering unlimited client websites, SaaS products, and shipped apps. Only redistributing or reselling the raw prompt library itself is excluded.',
  },
  {
    id: 'mcp-oauth',
    question: 'How does MCP OAuth work without pasting API keys?',
    answer:
      'Add https://mcp.repoframe.dev/mcp to Claude Code, Cursor, Codex, or Antigravity, then authorize once inside your browser. Your editor receives a short-lived scoped token (mcp:read, mcp:write, or mcp:install) with zero long-lived keys sitting in dotfiles.',
  },
  {
    id: 'ai-builder-adapt',
    question: 'How does the AI Builder adapt a template to my business?',
    answer:
      'Enter your business name, what you offer, your audience, and a style mood. RepoFrame ranks the closest visual archetypes, maps your narrative into the layout slots, preserves typography and spacing invariants, and outputs a structured prompt with baseline security hygiene ready to paste.',
  },
  {
    id: 'cancel-refund',
    question: 'What is your cancellation and refund policy?',
    answer:
      'Cancel Builder or Pro Yearly in two clicks from your account modal with no penalties—your access stays active through the end of the billing period. Lifetime Launch is a one-time payment backed by a 14-day no-questions-asked refund if it is not right for your workflow.',
  },
  {
    id: 'shared-3d',
    question: 'Do Web 3D and Game Dev libraries duplicate across categories?',
    answer:
      'Never. Shared engines like Three.js, Phaser, and Rapier live as a single canonical record tagged across relevant filters so you get clean, deduplicated search results and MCP installs.',
  },
];

function makePseudoRepo(
  id: string,
  title: string,
  subtitle: string,
  category: Exclude<ShowcaseCategory, 'All'>,
  bg: string,
  surface: string,
  border: string,
  text: string,
  muted: string,
  accent: string,
  accentAlt: string,
  accentContrast: string,
  displayWord: string,
  eyebrow: string,
  keepRules: [string, string],
  adaptRules: [string, string],
  fontStyle: CatalogRepo['tokens']['fontStyle'] = 'Geometric',
): CatalogRepo {
  const mappedCategory: CatalogRepo['category'] =
    category === 'Game Dev'
      ? 'Game Dev & MCPs'
      : category === 'Web 3D'
        ? 'Web 3D & Shaders'
        : category === 'Camera & Light'
          ? 'UI Galleries'
          : category;

  return {
    id,
    name: title,
    owner: 'RepoFrame',
    category: mappedCategory,
    url: null,
    summary: subtitle,
    reworkableFor: subtitle,
    tags: [category.toLowerCase().replace(/\s+/g, '-')],
    styleTags: [bg === '#09090B' || bg === '#0F172A' || bg === '#111827' ? 'Dark Obsidian' : 'Light Editorial'],
    recommendedStacks: ['static-cloudflare', 'interactive-builder'],
    motif: category === 'Web 3D' ? 'wireframe' : category === 'Game Dev' ? 'pixel' : category === 'Camera & Light' ? 'shader' : 'poster',
    eyebrow,
    displayWord,
    tokens: {
      bg,
      surface,
      border,
      text,
      muted,
      accent,
      accentAlt,
      accentContrast,
      radius: '16px',
      fontStyle,
    },
    swatches: [bg, accent, text],
    keepRules,
    adaptRules,
    designMd: `# DESIGN.md — {{PRODUCT_NAME}} (Adapted from ${title})

## Visual Contract
- Canvas: ${bg} | Surface: ${surface} | Border: ${border}
- Primary Ink: ${text} | Muted: ${muted}
- Accent: ${accent} | Secondary: ${accentAlt}
- Font Voice: ${fontStyle} (Plus Jakarta Sans / JetBrains Mono)

## Keep (Invariants)
- ${keepRules[0]}
- ${keepRules[1]}

## Adapt for {{PRODUCT_NAME}}
- ${adaptRules[0]}
- ${adaptRules[1]}`,
    stage: category === 'Web 3D' ? 'render' : category === 'Animation & Motion' ? 'animate' : category === 'Game Dev' ? 'render' : category === 'Camera & Light' ? 'inspiration' : 'design-system',
  };
}

export const VIVID_SHOWCASE_ITEMS: ShowcaseItem[] = [
  {
    id: 'padlock-shop',
    title: 'Combination padlock hero',
    subtitle: 'Interactive spinning dial hero built for tactile product drops and DTC stores.',
    category: 'Animation & Motion',
    sortBucket: ['Featured', 'Popular'],
    isFree: false,
    badge: 'Interactive',
    featuredRank: 1,
    popularScore: 99,
    recentRank: 2,
    archetype: 'padlock-shop',
    mood: 'Bold Poster',
    keywords: ['shop', 'store', 'ecommerce', 'lock', 'drop', 'yellow', 'bold', 'dial', 'retail', 'product'],
    promptSummary: 'Electric yellow (#FACC15) hero with ultra-tight black display headline and clickable combination dial cycling SHOP, PLAY, SWIM.',
    repoRef: makePseudoRepo(
      'padlock-shop',
      'Combination padlock hero',
      'Electric yellow drop hero with interactive spinning dial',
      'Animation & Motion',
      '#FACC15',
      '#0A0A0C',
      '#EAB308',
      '#0A0A0C',
      '#422006',
      '#0A0A0C',
      '#FFFFFF',
      '#FACC15',
      'LOCK IT.',
      'DROP HERO',
      ['Keep headline ultra-bold with -0.05em tracking directly beside the dial.', 'Animate dial rotation strictly with transform on click or hover.'],
      ['Swap dial words to three verbs describing {{PRODUCT_NAME}}.', 'Preserve high-contrast black ink on saturated hero backdrop.'],
    ),
  },
  {
    id: 'kitchens-measure',
    title: 'Kitchens made to fit',
    subtitle: 'Cobalt renovation showcase with animated extending yellow measuring tape bar.',
    category: 'Design Systems',
    sortBucket: ['Featured', 'Popular', 'Recent'],
    isFree: false,
    badge: '2 pages',
    featuredRank: 2,
    popularScore: 94,
    recentRank: 3,
    archetype: 'kitchens-measure',
    mood: 'Bold Poster',
    keywords: ['kitchen', 'home', 'interior', 'renovation', 'architecture', 'studio', 'local', 'craft', 'blue', 'measure', 'service'],
    promptSummary: 'Cobalt (#4F46E5) full-bleed hero with stacked white display type and animated orange/yellow measuring tape rule.',
    repoRef: makePseudoRepo(
      'kitchens-measure',
      'Kitchens made to fit',
      'Cobalt architectural hero with extending tape animation',
      'Design Systems',
      '#4F46E5',
      '#3730A3',
      '#6366F1',
      '#FFFFFF',
      '#C7D2FE',
      '#F97316',
      '#FACC15',
      '#0A0A0C',
      'MADE TO FIT',
      'CUSTOM INTERIORS',
      ['Anchor the animated tape bar strictly on transform: scaleX.', 'Maintain stacked tight-leading headline rhythm above the rule.'],
      ['Replace measurement ticks with milestones for {{PRODUCT_NAME}}.', 'Keep cobalt/amber split balanced across {{VISUAL_MOOD}}.'],
    ),
  },
  {
    id: 'kickflip-land',
    title: 'Kickflip skateboard hero',
    subtitle: 'High-energy kinetic poster pairing yellow canvas, cobalt type, and floating deck.',
    category: 'Animation & Motion',
    sortBucket: ['Featured', 'Popular'],
    isFree: false,
    badge: 'Interactive',
    featuredRank: 3,
    popularScore: 96,
    recentRank: 5,
    archetype: 'kickflip-land',
    mood: 'Bold Poster',
    keywords: ['skate', 'street', 'sports', 'youth', 'fitness', 'pilates', 'gym', 'event', 'brand', 'energy', 'fun', 'play'],
    promptSummary: 'Electric yellow (#FFE500) backdrop with oversized cobalt (#0033FF) LAND wordmark and gently tilting skateboard silhouette.',
    repoRef: makePseudoRepo(
      'kickflip-land',
      'Kickflip skateboard hero',
      'High-energy poster with floating tilting deck silhouette',
      'Animation & Motion',
      '#FFE500',
      '#0033FF',
      '#E6CF00',
      '#0033FF',
      '#1E3A8A',
      '#0033FF',
      '#FFFFFF',
      '#FFE500',
      'LAND',
      'STREET DROP',
      ['Layer the floating silhouette cleanly in front of oversized display type.', 'Keep tilt animation calm with prefers-reduced-motion pause.'],
      ['Replace the deck mark with the signature emblem of {{PRODUCT_NAME}}.', 'Keep a bold two-color palette matching {{VISUAL_MOOD}}.'],
    ),
  },
  {
    id: 'proper-bread',
    title: 'Proper bread, every Friday',
    subtitle: 'Sky-blue bakery storefront hero featuring a popping chrome toaster animation.',
    category: 'Design Systems',
    sortBucket: ['Featured', 'Recent'],
    isFree: false,
    badge: '2 pages',
    featuredRank: 4,
    popularScore: 89,
    recentRank: 1,
    archetype: 'proper-bread',
    mood: 'Editorial Light',
    keywords: ['bakery', 'bread', 'food', 'cafe', 'coffee', 'restaurant', 'subscription', 'weekly', 'local', 'shop', 'artisan'],
    promptSummary: 'Crisp sky-blue (#38BDF8) hero with warm editorial serif headline and playful popping chrome toaster SVG.',
    repoRef: makePseudoRepo(
      'proper-bread',
      'Proper bread, every Friday',
      'Playful sky-blue editorial hero with popping toaster',
      'Design Systems',
      '#38BDF8',
      '#0284C7',
      '#7DD3FC',
      '#082F49',
      '#0C4A6E',
      '#FFFFFF',
      '#F59E0B',
      '#082F49',
      'Every Friday.',
      'ARTISAN BAKERY',
      ['Contrast warm editorial typography against the bright sky backdrop.', 'Loop toast pop animation subtly on GPU translateY only.'],
      ['Rewrite the cadence promise for {{PRODUCT_NAME}} delivery or booking.', 'Pair crisp primary action directly beneath the hero subhead.'],
      'Serif',
    ),
  },
  {
    id: 'knot-rope',
    title: 'Knot climbing rope hero',
    subtitle: 'Minimalist outdoor brand hero with gently swaying dynamic rope vector.',
    category: 'Design Systems',
    sortBucket: ['Featured', 'Popular'],
    isFree: true,
    badge: 'Free',
    featuredRank: 5,
    popularScore: 95,
    recentRank: 6,
    archetype: 'knot-rope',
    mood: 'Bold Poster',
    keywords: ['outdoor', 'climbing', 'adventure', 'travel', 'gear', 'minimal', 'rope', 'fitness', 'wellness', 'austin', 'free'],
    promptSummary: 'Vivid cobalt-sky (#3B82F6) canvas with minimal white typography and a swaying climbing rope anchor.',
    repoRef: makePseudoRepo(
      'knot-rope',
      'Knot climbing rope hero',
      'Minimalist outdoor hero with swaying climbing rope vector',
      'Design Systems',
      '#3B82F6',
      '#1D4ED8',
      '#60A5FA',
      '#FFFFFF',
      '#DBEAFE',
      '#FACC15',
      '#FFFFFF',
      '#0A0A0C',
      'HOLD FAST.',
      'FREE THIS MONTH',
      ['Use abundant open sky around one minimal geometric vector.', 'Keep navigation and metadata ultra-quiet at viewport edges.'],
      ['Swap the rope knot accent to represent {{PRODUCT_NAME}} trust anchor.', 'Adapt copy directly to {{NARRATIVE_ARC}}.'],
    ),
  },
  {
    id: 'warm-lamp',
    title: 'Warm lamp studio',
    subtitle: 'Obsidian studio layout illuminated by a soft breathing amber light orb.',
    category: 'Camera & Light',
    sortBucket: ['Featured', 'Popular', 'Recent'],
    isFree: false,
    badge: 'Lighting',
    featuredRank: 6,
    popularScore: 93,
    recentRank: 4,
    archetype: 'warm-lamp',
    mood: 'Obsidian SaaS',
    keywords: ['studio', 'agency', 'lighting', 'camera', 'portfolio', 'architect', 'luxury', 'dark', 'obsidian', 'editorial', 'boutique', 'design', 'film'],
    promptSummary: 'Deep matte obsidian (#09090B) canvas with breathing warm amber (#F59E0B) glow orb and serif/sans split typography.',
    repoRef: makePseudoRepo(
      'warm-lamp',
      'Warm lamp studio',
      'Obsidian studio hero with warm amber breathing orb',
      'Design Systems',
      '#09090B',
      '#141418',
      '#27272A',
      '#FAFAFA',
      '#A1A1AA',
      '#F59E0B',
      '#C26D44',
      '#09090B',
      'Quiet Light.',
      'DESIGN STUDIO',
      ['Restrain glow strictly to one warm directional orb behind primary type.', 'Balance tight sans display headlines against delicate serif accents.'],
      ['Stage {{PRODUCT_NAME}} story inside the illuminated focal column.', 'Keep surface contrast subtle without neon bleed.'],
      'Serif',
    ),
  },
  {
    id: 'raw-honey',
    title: 'Raw honey comb',
    subtitle: 'Warm amber harvest layout with softly pulsing geometric honeycomb cells.',
    category: 'Design Systems',
    sortBucket: ['Featured', 'Recent'],
    isFree: false,
    badge: '2 pages',
    featuredRank: 7,
    popularScore: 87,
    recentRank: 7,
    archetype: 'raw-honey',
    mood: 'Bold Poster',
    keywords: ['honey', 'organic', 'farm', 'food', 'natural', 'beauty', 'skincare', 'wellness', 'amber', 'gold', 'nature'],
    promptSummary: 'Saturated amber (#FBBF24) background layered with crisp pulsing hexagonal SVG grid behind dark espresso ink.',
    repoRef: makePseudoRepo(
      'raw-honey',
      'Raw honey comb',
      'Amber harvest hero with pulsing hexagonal grid',
      'Design Systems',
      '#FBBF24',
      '#F59E0B',
      '#D97706',
      '#1C1917',
      '#451A03',
      '#1C1917',
      '#FFFFFF',
      '#FBBF24',
      'PURE RAW.',
      'SMALL BATCH',
      ['Pulse background hexagons delicately via opacity and scale only.', 'Ensure deep espresso ink hits strong contrast across amber.'],
      ['Highlight origin, ingredients, or craft proof for {{PRODUCT_NAME}}.', 'Tune warmth to match {{VISUAL_MOOD}}.'],
      'Serif',
    ),
  },
  {
    id: 'automate-step',
    title: 'Automate every step',
    subtitle: 'Royal-blue B2B SaaS hero featuring animated dotted workflow flow-lines.',
    category: 'Design Systems',
    sortBucket: ['Featured', 'Popular', 'Recent'],
    isFree: false,
    badge: 'Interactive',
    featuredRank: 8,
    popularScore: 97,
    recentRank: 2,
    archetype: 'automate-step',
    mood: 'Obsidian SaaS',
    keywords: ['saas', 'ai', 'invoice', 'freelancer', 'automation', 'workflow', 'b2b', 'finance', 'startup', 'software', 'app', 'tool', 'crm', 'dashboard'],
    promptSummary: 'Royal blue (#1D4ED8) SaaS hero with crisp white typography and animated flowing dotted step connectors.',
    repoRef: makePseudoRepo(
      'automate-step',
      'Automate every step',
      'Royal blue SaaS hero with animated dotted flow-lines',
      'Design Systems',
      '#1D4ED8',
      '#1E40AF',
      '#3B82F6',
      '#FFFFFF',
      '#BFDBFE',
      '#FACC15',
      '#FFFFFF',
      '#0A0A0C',
      'Zero busywork.',
      'AI WORKFLOW',
      ['Animate flow-lines linearly with compositor-only translateX.', 'Pair crisp 3-node workflow preview directly below headline.'],
      ['Rename workflow nodes to map {{PRODUCT_NAME}} core user loop.', 'Include security defaults for auth and billing routes.'],
    ),
  },
  {
    id: 'drip-streetwear',
    title: 'Drip streetwear editorial',
    subtitle: 'Crimson editorial drop poster with oversized DRIP display type and glossy frame.',
    category: 'Animation & Motion',
    sortBucket: ['Featured', 'Popular'],
    isFree: false,
    badge: '2 pages',
    featuredRank: 9,
    popularScore: 92,
    recentRank: 8,
    archetype: 'drip-streetwear',
    mood: 'Bold Poster',
    keywords: ['fashion', 'streetwear', 'apparel', 'clothing', 'music', 'editorial', 'red', 'bold', 'merch', 'sneaker', 'drop'],
    promptSummary: 'Bold crimson (#DC2626) canvas framing oversized pure white DRIP typography and glossy liquid border accent.',
    repoRef: makePseudoRepo(
      'drip-streetwear',
      'Drip streetwear editorial',
      'Crimson poster drop with oversized display typography',
      'Animation & Motion',
      '#DC2626',
      '#991B1B',
      '#EF4444',
      '#FFFFFF',
      '#FEE2E2',
      '#FFFFFF',
      '#0A0A0C',
      '#DC2626',
      'DRIP',
      'SEASON 04',
      ['Keep display word filling 70%+ horizontal width inside clean margins.', 'Contrast stark monochrome accents against the saturated canvas.'],
      ['Swap the 4-letter poster anchor for {{PRODUCT_NAME}} flagship drop.', 'Keep sub-copy restrained to one confident sentence.'],
    ),
  },
  {
    id: 'pressed-citrus',
    title: 'Pressed citrus morning',
    subtitle: 'Bright orange editorial poster with floating glass disc and italic serif accent.',
    category: 'Design Systems',
    sortBucket: ['Featured', 'Recent'],
    isFree: false,
    badge: '2 pages',
    featuredRank: 10,
    popularScore: 90,
    recentRank: 4,
    archetype: 'pressed-citrus',
    mood: 'Editorial Light',
    keywords: ['juice', 'drink', 'beverage', 'citrus', 'morning', 'health', 'wellness', 'pilates', 'yoga', 'cafe', 'orange', 'boutique'],
    promptSummary: 'Tangerine orange (#F97316) poster with subtle floating glass circle and editorial italic "this morning" contrast accent.',
    repoRef: makePseudoRepo(
      'pressed-citrus',
      'Pressed citrus morning',
      'Bright orange poster with floating glass accent and italic serif',
      'Design Systems',
      '#F97316',
      '#EA580C',
      '#FB923C',
      '#FFFFFF',
      '#FFEDD5',
      '#FFFFFF',
      '#1C1917',
      '#9A3412',
      'Pressed',
      'THIS MORNING',
      ['Pair bold geometric headline with one contrasting italic serif phrase.', 'Float glass circle gently above text without obstructing legibility.'],
      ['Reframe morning freshness promise around {{PRODUCT_NAME}}.', 'Preserve high contrast white ink across orange backdrop.'],
      'Serif',
    ),
  },
  {
    id: 'web3d-shader-stage',
    title: 'Web 3D shader stage',
    subtitle: 'Dark slate spatial stage with rotating wireframe sphere and live HUD chips.',
    category: 'Web 3D',
    sortBucket: ['Featured', 'Popular', 'Recent'],
    isFree: true,
    badge: '3D Live',
    featuredRank: 11,
    popularScore: 98,
    recentRank: 1,
    archetype: 'web3d-shader-stage',
    mood: 'Spatial 3D',
    keywords: ['3d', 'webgl', 'shader', 'three', 'threejs', 'spatial', 'vr', 'ar', 'cad', 'hardware', 'robotics', 'ai', 'tech', 'free'],
    promptSummary: 'Deep slate (#0F172A) spatial viewport with rotating cyan (#22D3EE) wireframe sphere and minimal corner telemetry HUD.',
    repoRef: makePseudoRepo(
      'web3d-shader-stage',
      'Web 3D shader stage',
      'Rotating wireframe sphere viewport with minimal HUD chips',
      'Web 3D',
      '#0F172A',
      '#1E293B',
      '#334155',
      '#F8FAFC',
      '#94A3B8',
      '#22D3EE',
      '#38BDF8',
      '#0F172A',
      'SPATIAL 3D',
      'WEBGL STAGE',
      ['Anchor sparse HUD labels to corners so the 3D sphere owns the frame.', 'Provide smooth reduced-motion static wireframe fallback.'],
      ['Swap the focal geometry and label cues for {{PRODUCT_NAME}}.', 'Pair with Three.js or R3F canonical stack rules.'],
      'Mono',
    ),
  },
  {
    id: 'game-hud-arcade',
    title: 'Game HUD arcade',
    subtitle: 'Retro-modern pixel viewport with crisp score counter and animated health bar.',
    category: 'Game Dev',
    sortBucket: ['Featured', 'Popular'],
    isFree: true,
    badge: 'Free',
    featuredRank: 12,
    popularScore: 91,
    recentRank: 5,
    archetype: 'game-hud-arcade',
    mood: 'Spatial 3D',
    keywords: ['game', 'arcade', 'pixel', 'rpg', 'indie', 'phaser', 'rapier', 'godot', 'hud', 'retro', 'play', 'interactive', 'free'],
    promptSummary: 'Dark charcoal (#111827) arcade viewport with emerald (#10B981) pixel grid, animated health bar, and crisp monospace score.',
    repoRef: makePseudoRepo(
      'game-hud-arcade',
      'Game HUD arcade',
      'Retro-modern pixel viewport with live HUD & health bar',
      'Game Dev',
      '#111827',
      '#1F2937',
      '#374151',
      '#F9FAFB',
      '#9CA3AF',
      '#10B981',
      '#FACC15',
      '#052E16',
      'STAGE 01',
      'ARCADE HUD',
      ['Use tabular monospace figures on scores and live bar counters.', 'Keep HUD overlays docked cleanly at outer viewport margins.'],
      ['Adapt game title, palette, and mechanics for {{PRODUCT_NAME}}.', 'Persist single-player progress strictly in localStorage.'],
      'Mono',
    ),
  },
];

// Map curated canonical entries from CATALOG_REPOS cleanly (no duplicate Three.js/Phaser/Rapier!)
function mapCatalogCategory(repo: CatalogRepo): Exclude<ShowcaseCategory, 'All'> {
  if (
    repo.id === 'eyecandy' ||
    repo.id === 'camera-shakify' ||
    repo.id === 'gaffer' ||
    repo.id === 'moge' ||
    repo.id === 'grainient'
  ) {
    return 'Camera & Light';
  }
  if (repo.category === 'Animation & Motion') return 'Animation & Motion';
  if (repo.category === 'Web 3D & Shaders') return 'Web 3D';
  if (repo.category === 'Game Dev & MCPs') return 'Game Dev';
  return 'Design Systems';
}

const CURATED_PICK_IDS = [
  'eyecandy',
  'gaffer',
  'camera-shakify',
  'moge',
  'awesome-design-md',
  'hallmark',
  'ui-ux-pro-max-skill',
  'apple-hig-layout',
  'material-3-spacing',
  'motion',
  'gsap',
  'remotion',
  'lenis',
  'lottie-web',
  'motion-canvas',
  'three-js',
  'react-three-fiber',
  'paper-shaders',
  'unicorn-studio',
  'shadertoy',
  'phaser',
  'rapier',
  'godot-engine',
  'playcanvas',
];

const CURATED_SHOWCASE_ITEMS: ShowcaseItem[] = CURATED_PICK_IDS.map((id, idx): ShowcaseItem | null => {
  const repo = CATALOG_REPOS.find((r) => r.id === id);
  if (!repo) return null;
  const cat = mapCatalogCategory(repo);
  const isFree =
    repo.id === 'three-js' ||
    repo.id === 'phaser' ||
    repo.id === 'rapier' ||
    repo.id === 'motion' ||
    repo.id === 'hallmark' ||
    repo.id === 'lenis' ||
    repo.id === 'paper-shaders';
  const mood: StyleMood =
    cat === 'Web 3D' || cat === 'Game Dev'
      ? 'Spatial 3D'
      : repo.styleTags.includes('Light Editorial')
        ? 'Editorial Light'
        : 'Obsidian SaaS';
  const badge = isFree
    ? 'Free'
    : cat === 'Web 3D'
      ? '3D Live'
      : cat === 'Camera & Light'
        ? 'Cinema'
        : repo.stage === 'ui-library'
          ? 'Interactive'
          : 'System';
  const sortBucket: ShowcaseItem['sortBucket'] =
    idx < 8 ? ['Popular', 'Recent'] : idx < 14 ? ['Popular'] : ['Recent'];

  return {
    id: `lib-${repo.id}`,
    title: repo.name,
    subtitle: repo.summary,
    category: cat,
    sortBucket,
    isFree,
    badge,
    featuredRank: 20 + idx,
    popularScore: 86 - idx,
    recentRank: 10 + idx,
    mood,
    keywords: [
      repo.id,
      repo.name,
      repo.owner,
      repo.category,
      repo.stage ?? '',
      repo.summary,
      repo.reworkableFor,
      ...repo.tags,
    ].map((x) => x.toLowerCase()),
    promptSummary: `${repo.summary} Best for: ${repo.reworkableFor}.`,
    repoRef: repo,
  };
}).filter((item): item is ShowcaseItem => item !== null);

export const NANO_BANANA_PREVIEW_SCHEMA: NonNullable<ShowcaseItem['previewSchema']> = {
  model: 'nano-banana-3',
  layers: ['backplate_4k', 'midground_ui_rgba', 'foreground_cutout_rgba'],
  lighting: 'high-contrast rim light + directional key matching obsidian shell',
  framing: '35mm editorial pop with clean alpha edges for Z-axis parallax',
  negative_rules: ['no watermarks', 'no muddy gray backgrounds', 'no garbled text'],
};

export const ALL_SHOWCASE_ITEMS: ShowcaseItem[] = [
  ...VIVID_SHOWCASE_ITEMS,
  ...CURATED_SHOWCASE_ITEMS,
].map((item) => ({
  ...item,
  previewSchema: item.previewSchema ?? NANO_BANANA_PREVIEW_SCHEMA,
}));

/**
 * Ranks the top 3 matching templates for a user's business description and mood.
 */
export function matchTemplatesForBusiness(brief: BusinessBrief): ShowcaseItem[] {
  const raw = sanitizeUserInput(
    `${brief.businessName} ${brief.whatItDoes} ${brief.audience} ${brief.styleMood}`,
    300,
  ).toLowerCase();
  const words = raw.split(/[^a-z0-9]+/).filter((w) => w.length >= 2);

  const scored = ALL_SHOWCASE_ITEMS.map((item) => {
    let score = item.archetype ? 12 : 4;
    if (item.mood === brief.styleMood) score += 18;

    const hay = `${item.title} ${item.subtitle} ${item.category} ${item.keywords.join(' ')}`.toLowerCase();
    for (const w of words) {
      if (hay.includes(w)) score += 9;
    }
    if (words.some((w) => ['3d', 'webgl', 'spatial', 'vr', 'shader', 'cad'].includes(w)) && item.category === 'Web 3D') {
      score += 22;
    }
    if (words.some((w) => ['camera', 'film', 'cinema', 'light', 'lighting', 'hdri', 'grade', 'lens'].includes(w)) && item.category === 'Camera & Light') {
      score += 22;
    }
    if (words.some((w) => ['game', 'arcade', 'rpg', 'pixel', 'unity', 'godot', 'phaser'].includes(w)) && item.category === 'Game Dev') {
      score += 22;
    }
    if (words.some((w) => ['saas', 'invoice', 'tool', 'software', 'ai', 'b2b', 'app', 'crm', 'dashboard', 'freelancer'].includes(w)) && item.id === 'automate-step') {
      score += 20;
    }
    if (words.some((w) => ['pilates', 'yoga', 'fitness', 'studio', 'wellness', 'austin', 'boutique'].includes(w)) && (item.id === 'pressed-citrus' || item.id === 'warm-lamp' || item.id === 'knot-rope')) {
      score += 18;
    }
    if (words.some((w) => ['bakery', 'coffee', 'cafe', 'food', 'bread', 'restaurant'].includes(w)) && (item.id === 'proper-bread' || item.id === 'raw-honey')) {
      score += 24;
    }
    return {item, score};
  });

  scored.sort((a, b) => b.score - a.score || a.item.featuredRank - b.item.featuredRank);
  return scored.slice(0, 3).map((s) => s.item);
}

/**
 * Generates a structured, universal copy-paste prompt tailored to a business brief.
 */
export function buildBusinessRemixPrompt(item: ShowcaseItem, brief: BusinessBrief): string {
  const name = sanitizeUserInput(brief.businessName, 80).trim() || 'Your Product';
  const desc = sanitizeUserInput(brief.whatItDoes, 260).trim() || 'Modern web product designed to convert visitors cleanly.';
  const audience = sanitizeUserInput(brief.audience, 120).trim() || 'Ambitious buyers and founders';
  const mood = brief.styleMood;
  const {tokens} = item.repoRef;

  return `Build a high-converting website for **${name}** inspired by the "${item.title}" visual system.

## Business Narrative
- Business / App Name: ${name}
- What it does: ${desc}
- Target Audience: ${audience}
- Style Mood: ${mood}

## Visual Token Contract (DESIGN.md)
- Canvas: ${tokens.bg}
- Surface: ${tokens.surface}
- Border: 1px ${tokens.border}
- Primary Ink: ${tokens.text} | Muted Ink: ${tokens.muted}
- Accent: ${tokens.accent} | Secondary Accent: ${tokens.accentAlt}
- Display Type: Plus Jakarta Sans (600–800, -0.04em tracking)
- Body Type: Inter (400–600, 1.55 line-height)
- Code / Spec Type: JetBrains Mono (tabular-nums)

## Layout & Motion Rules
- Keep: ${item.repoRef.keepRules[0]}
- Keep: ${item.repoRef.keepRules[1]}
- Adapt: ${item.repoRef.adaptRules[0].replaceAll('{{PRODUCT_NAME}}', name).replaceAll('{{NARRATIVE_ARC}}', desc).replaceAll('{{VISUAL_MOOD}}', mood)}
- Adapt: ${item.repoRef.adaptRules[1].replaceAll('{{PRODUCT_NAME}}', name).replaceAll('{{NARRATIVE_ARC}}', desc).replaceAll('{{VISUAL_MOOD}}', mood)}
- Animate compositor-only properties (transform, opacity) and pause non-essential motion under prefers-reduced-motion.

## Baseline Security Hygiene
- Sanitize and length-bound all user inputs; never use dangerouslySetInnerHTML, innerHTML, or eval().
- Use parameterized SQL/ORM bindings and strict UUID row-level isolation (auth.uid() = user_id) when storing user data.
- Verify Stripe webhook signatures against raw payloads with idempotent event IDs.
- Keep private API keys and secrets strictly in server environment variables.
- Separate public marketing/library pages cleanly from authenticated dashboard routes.

## Target Output
Deliver clean, responsive React + TypeScript + Tailwind CSS components with real interactive controls, WCAG AA contrast, and zero placeholder lorems.`;
}
