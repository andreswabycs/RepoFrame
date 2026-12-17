import {
  ProductNarrative,
  RepoTemplate,
  SecurityChecklistOption,
  StackTemplateOption,
} from '../types/repo';

export const DEFAULT_NARRATIVE: ProductNarrative = {
  productName: 'LedgerFlow',
  narrativeArc:
    'Independent design studios turning messy client invoicing into calm, predictable cash-flow visibility.',
  visualMood: 'Editorial Precision',
};

export const NARRATIVE_MOOD_PRESETS: string[] = [
  'Editorial Precision',
  'Kinetic Dark Studio',
  'Technical Schematic',
  'Warm Tactile Craft',
  'Minimalist Utility',
];

export const REPO_TEMPLATES: RepoTemplate[] = [
  {
    id: 'awesome-design-md',
    name: 'VoltAgent/awesome-design-md',
    owner: 'VoltAgent',
    category: 'DESIGN.md',
    url: 'https://github.com/VoltAgent/awesome-design-md',
    summary:
      'Brand & product DESIGN.md systems modeling Apple, Spotify, Claude, and Linear visual grammar.',
    narrativeTags: ['editorial', 'brand-voice', 'minimal', 'tokens'],
    reworkableFor: ['Brand Launches', 'Product Narratives'],
    keepRules: [
      'Preserve 90% neutral canvas/surface discipline and <= 10% single-accent restraint.',
      'Maintain balanced headline tracking and <= 7% light-mode / <= 12% dark-mode surface delta.',
    ],
    adaptRules: [
      'Map {{PRODUCT_NAME}} brand voice into the primary accent and display typography pairing.',
      'Translate {{NARRATIVE_ARC}} into the hero thesis and clean 3-item proof strip.',
    ],
    archetype: 'design-md-brands',
    tokens: {
      bg: '#FAF8F5',
      surface: '#F2EFE9',
      surfaceElevated: '#FFFFFF',
      border: '#E5E0D8',
      text: '#1A1816',
      muted: '#6E675F',
      accent: '#D97757',
      accentContrast: '#FFFFFF',
      radius: '12px',
      fontStyle: 'Serif',
      density: 'Airy',
      shadow: '0 1px 3px rgba(26, 24, 22, 0.06)',
    },
    swatches: ['#FAF8F5', '#D97757', '#1A1816'],
    designMd: `# DESIGN.md — {{PRODUCT_NAME}} (Adapted from VoltAgent/awesome-design-md)

## Narrative & Aesthetic Direction
Product: {{PRODUCT_NAME}}
Story: {{NARRATIVE_ARC}}
Mood: {{VISUAL_MOOD}}

## Color Tokens
- Canvas: #FAF8F5 (Warm Paper) / #FFFFFF (Crisp Light) / #09090B (Obsidian Dark)
- Elevated Surface: #FFFFFF (1px hairline border #E5E0D8)
- Primary Ink: #1A1816 | Muted Ink: #6E675F
- Accent Cue: #D97757 (Primary CTA & active focus states only)

## Typography & Layout Invariants
- Display Headline: Editorial serif or tight geometric sans, tracking -0.025em, text-wrap: balance
- Body Copy: 15px–16px, line-height 1.6, measure 65–72ch
- Radius Math: 12px outer containers, 8px inner interactive controls`,
  },
  {
    id: 'hallmark',
    name: 'Nutlope/hallmark',
    owner: 'Nutlope',
    category: 'Skills',
    url: 'https://github.com/Nutlope/hallmark',
    summary:
      'Design polish and visual consistency skill enforcing optical balance, hairline borders, and tactile micro-hierarchy.',
    narrativeTags: ['precision', 'saas', 'minimal', 'polish'],
    reworkableFor: ['SaaS Workspaces', 'Developer Tools'],
    keepRules: [
      'Enforce strict 4px/8px spatial grids, 1px hairline borders, and single-elevation cards.',
      'Use tabular-nums across every counter, timestamp, and billing cell.',
    ],
    adaptRules: [
      'Reframe dashboard headers and empty states around {{PRODUCT_NAME}} core workflow.',
      'Tune surface contrast and accent cues to express {{VISUAL_MOOD}}.',
    ],
    archetype: 'polish-saas',
    tokens: {
      bg: '#0C0D10',
      surface: '#13151A',
      surfaceElevated: '#1A1D24',
      border: '#262A34',
      text: '#F4F5F7',
      muted: '#8F96A3',
      accent: '#3B82F6',
      accentContrast: '#FFFFFF',
      radius: '8px',
      fontStyle: 'Sans',
      density: 'Balanced',
      shadow: '0 1px 2px rgba(0, 0, 0, 0.35)',
    },
    swatches: ['#0C0D10', '#1A1D24', '#3B82F6'],
    designMd: `# DESIGN.md — {{PRODUCT_NAME}} (Adapted from Nutlope/hallmark)

## Polish & Craft Standard
Eliminate rough AI-generated edges for {{PRODUCT_NAME}} ({{VISUAL_MOOD}}) by enforcing strict 4px/8px grids and 1px hairline dividers.

## Visual Tokens
- Canvas: #0C0D10 | Surface: #13151A | Elevated: #1A1D24
- Border: #262A34 | Text: #F4F5F7 | Muted: #8F96A3
- Primary Action: #3B82F6

## Component Rules
- Max 1 level of card elevation; never nest bordered cards inside bordered cards.
- Button padding: horizontal ~2x vertical (py-2 px-4), single-line whitespace-nowrap.`,
  },
  {
    id: 'ui-ux-pro-max-skill',
    name: 'nextlevelbuilder/ui-ux-pro-max-skill',
    owner: 'nextlevelbuilder',
    category: 'Skills',
    url: 'https://github.com/nextlevelbuilder/ui-ux-pro-max-skill',
    summary:
      'UI/UX pattern and layout craft skill ensuring WCAG AA contrast, multi-state completeness, and keyboard accessibility.',
    narrativeTags: ['precision', 'accessible', 'saas', 'data-dense'],
    reworkableFor: ['B2B Consoles', 'Client Portals'],
    keepRules: [
      'Ship complete populated, empty, loading, and error states for every data view.',
      'Enforce WCAG AA contrast (>= 4.5:1) and >= 44px mobile touch targets.',
    ],
    adaptRules: [
      'Tailor table columns, status labels, and empty-state CTAs to {{NARRATIVE_ARC}}.',
      'Keep public narrative pages cleanly separated from authenticated workspace views.',
    ],
    archetype: 'pro-max-console',
    tokens: {
      bg: '#090D16',
      surface: '#111827',
      surfaceElevated: '#1F2937',
      border: '#2D3748',
      text: '#F9FAFB',
      muted: '#9CA3AF',
      accent: '#10B981',
      accentContrast: '#052E16',
      radius: '10px',
      fontStyle: 'Sans',
      density: 'Compact',
      shadow: '0 4px 16px rgba(0, 0, 0, 0.25)',
    },
    swatches: ['#090D16', '#10B981', '#F9FAFB'],
    designMd: `# DESIGN.md — {{PRODUCT_NAME}} (Adapted from ui-ux-pro-max-skill)

## UX Architecture
High-clarity workspace for {{PRODUCT_NAME}}: {{NARRATIVE_ARC}}.

## Color & Contrast
- Canvas: #090D16 | Surface: #111827 | Elevated: #1F2937
- Border: #2D3748 | Text: #F9FAFB | Muted: #9CA3AF
- Semantic Accent: #10B981 (Always paired with explicit text labels)

## State Completeness
- Populated, Empty, Loading, and Error states explicitly designed.
- Visible focus-visible rings on every interactive button, tab, and link.`,
  },
  {
    id: 'taste-skill',
    name: 'Leonxlnx/taste-skill',
    owner: 'Leonxlnx',
    category: 'Skills',
    url: 'https://github.com/Leonxlnx/taste-skill',
    summary:
      'Interface restraint and aesthetic judgment guidelines banning generic AI gradients, pill sandwiches, and symmetrical bloat.',
    narrativeTags: ['editorial', 'anti-slop', 'minimal', 'craft'],
    reworkableFor: ['Editorial Sites', 'Boutique SaaS'],
    keepRules: [
      'Ban purple-blue gradients, pulsing status dots, thick border-l-4 stripes, and stacked pill badges.',
      'Anchor every screen around a single dominant focal point with unboxed metadata (· separators).',
    ],
    adaptRules: [
      'Express {{NARRATIVE_ARC}} through sharp editorial hierarchy and understated copy.',
      'Apply {{VISUAL_MOOD}} via restrained accent allocation rather than decorative clutter.',
    ],
    archetype: 'editorial-taste',
    tokens: {
      bg: '#F7F7F5',
      surface: '#EFEFED',
      surfaceElevated: '#FFFFFF',
      border: '#DCDCD7',
      text: '#141413',
      muted: '#666661',
      accent: '#C2410C',
      accentContrast: '#FFFFFF',
      radius: '4px',
      fontStyle: 'Serif',
      density: 'Airy',
      shadow: 'none',
    },
    swatches: ['#F7F7F5', '#141413', '#C2410C'],
    designMd: `# DESIGN.md — {{PRODUCT_NAME}} (Adapted from Leonxlnx/taste-skill)

## Editorial Restraint Mandate
Craft {{PRODUCT_NAME}} ({{VISUAL_MOOD}}) with asymmetric proportions, matte tactile surfaces, and zero AI clichés.

## Visual Tokens
- Canvas: #F7F7F5 | Surface: #EFEFED | Card: #FFFFFF (1px border #DCDCD7)
- Ink: #141413 | Muted: #666661 | Accent: #C2410C

## Anti-Slop Rules
- Render tags and metadata as clean unboxed text separated by middle dots.
- No fake telemetry tickers, hallucinated scoreboards, or decorative pulsing dots.`,
  },
  {
    id: 'stitch-skills',
    name: 'google-labs-code/stitch-skills',
    owner: 'google-labs-code',
    category: 'Skills',
    url: 'https://github.com/google-labs-code/stitch-skills',
    summary:
      'UI generation and refinement skills for composing coherent multi-screen user flows and responsive grids.',
    narrativeTags: ['flows', 'responsive', 'clean-ui', 'precision'],
    reworkableFor: ['Multi-Step Flows', 'Mobile-First Web'],
    keepRules: [
      'Structure screens around explicit user journeys with a single clear primary action per screen.',
      'Keep mobile sticky chrome <= 15% viewport height with full desktop parity.',
    ],
    adaptRules: [
      'Map onboarding and core conversion steps directly to {{NARRATIVE_ARC}}.',
      'Brand tonal surfaces and action cues for {{PRODUCT_NAME}}.',
    ],
    archetype: 'stitch-mobile',
    tokens: {
      bg: '#F8FAFC',
      surface: '#FFFFFF',
      surfaceElevated: '#F1F5F9',
      border: '#E2E8F0',
      text: '#0F172A',
      muted: '#475569',
      accent: '#2563EB',
      accentContrast: '#FFFFFF',
      radius: '14px',
      fontStyle: 'Geometric',
      density: 'Balanced',
      shadow: '0 2px 8px rgba(15, 23, 42, 0.05)',
    },
    swatches: ['#F8FAFC', '#2563EB', '#0F172A'],
    designMd: `# DESIGN.md — {{PRODUCT_NAME}} (Adapted from stitch-skills)

## Multi-Screen Flow Architecture
Coherent user flows for {{PRODUCT_NAME}}: {{NARRATIVE_ARC}}.

## Tokens
- Canvas: #F8FAFC | Card: #FFFFFF | Tonal Wash: #F1F5F9
- Hairline: #E2E8F0 | Text: #0F172A | Secondary: #475569 | Action: #2563EB`,
  },
  {
    id: 'jakubkrehel-skills',
    name: 'jakubkrehel/skills',
    owner: 'jakubkrehel',
    category: '3D/Motion',
    url: 'https://github.com/jakubkrehel/skills',
    summary:
      'Micro-interaction and motion craft guidelines emphasizing tactile spring physics and GPU-composited transitions.',
    narrativeTags: ['kinetic', 'motion', 'craft', 'interactive'],
    reworkableFor: ['Interactive Tools', 'Product Demos'],
    keepRules: [
      'Animate strictly transform, opacity, and filter—never layout geometry (width, height, margin).',
      'Settle routine hover/press feedback in 120ms–200ms with prefers-reduced-motion support.',
    ],
    adaptRules: [
      'Pair tactile micro-feedback with {{PRODUCT_NAME}} core interactive controls.',
      'Calibrate motion energy to match {{VISUAL_MOOD}}.',
    ],
    archetype: 'motion-craft',
    tokens: {
      bg: '#09090B',
      surface: '#121215',
      surfaceElevated: '#1C1C21',
      border: '#27272E',
      text: '#FAFAFA',
      muted: '#A1A1AA',
      accent: '#F59E0B',
      accentContrast: '#09090B',
      radius: '10px',
      fontStyle: 'Sans',
      density: 'Balanced',
      shadow: '0 8px 24px rgba(0, 0, 0, 0.4)',
    },
    swatches: ['#09090B', '#F59E0B', '#1C1C21'],
    designMd: `# DESIGN.md — {{PRODUCT_NAME}} (Adapted from jakubkrehel/skills)

## Motion & Tactile Craft
Motion reinforces user intent inside {{PRODUCT_NAME}} without delaying content availability.

## Tokens & Physics
- Canvas: #09090B | Surface: #121215 | Elevated: #1C1C21 | Accent: #F59E0B
- Easing: 140ms cubic-bezier(0.16, 1, 0.3, 1) on transform & opacity only.`,
  },
  {
    id: 'scroll-world',
    name: 'oso95/scroll-world',
    owner: 'oso95',
    category: '3D/Motion',
    url: 'https://github.com/oso95/scroll-world',
    summary:
      'Scroll-driven narrative pacing framework synchronizing story chapters, sticky stages, and depth transitions.',
    narrativeTags: ['storytelling', 'kinetic', 'editorial', 'scroll'],
    reworkableFor: ['Launch Stories', 'Interactive Essays'],
    keepRules: [
      'Keep critical copy immediately readable in the DOM without waiting on scroll-reveal thresholds.',
      'Use sticky focal stages paired with concise, paced editorial prose.',
    ],
    adaptRules: [
      'Break {{NARRATIVE_ARC}} into 3–4 clear story chapters for {{PRODUCT_NAME}}.',
      'Use {{VISUAL_MOOD}} lighting and contrast shifts between chapters.',
    ],
    archetype: 'scroll-narrative',
    tokens: {
      bg: '#0B0F14',
      surface: '#111821',
      surfaceElevated: '#18222F',
      border: '#243244',
      text: '#F1F5F9',
      muted: '#94A3B8',
      accent: '#38BDF8',
      accentContrast: '#082F49',
      radius: '8px',
      fontStyle: 'Serif',
      density: 'Airy',
      shadow: '0 10px 30px rgba(0, 0, 0, 0.45)',
    },
    swatches: ['#0B0F14', '#38BDF8', '#F1F5F9'],
    designMd: `# DESIGN.md — {{PRODUCT_NAME}} (Adapted from oso95/scroll-world)

## Scroll-Driven Narrative Pacing
Tell the story of {{PRODUCT_NAME}} ({{NARRATIVE_ARC}}) across paced chapters with sticky visual anchors.

## Tokens
- Deep Slate: #0B0F14 | Chapter Surface: #111821 | Elevated: #18222F | Accent: #38BDF8`,
  },
  {
    id: 'diagram-design',
    name: 'cathrynlavery/diagram-design',
    owner: 'cathrynlavery',
    category: 'Skills',
    url: 'https://github.com/cathrynlavery/diagram-design',
    summary:
      'System and workflow diagramming spec for crisp vector schematics, orthogonal flows, and annotated nodes.',
    narrativeTags: ['technical', 'diagrams', 'precision', 'docs'],
    reworkableFor: ['Workflow Explainers', 'Architecture Docs'],
    keepRules: [
      'Use orthogonal connectors, explicit node labels, and >= 24px gutters between system blocks.',
      'Separate data paths from control signals with clean stroke weight contrast.',
    ],
    adaptRules: [
      'Illustrate {{PRODUCT_NAME}} technical workflow or value loop in interactive SVG nodes.',
      'Align annotations with {{STACK_PROFILE}} runtime boundaries.',
    ],
    archetype: 'technical-diagram',
    tokens: {
      bg: '#FAFAFA',
      surface: '#F4F4F5',
      surfaceElevated: '#FFFFFF',
      border: '#D4D4D8',
      text: '#18181B',
      muted: '#52525B',
      accent: '#0284C7',
      accentContrast: '#FFFFFF',
      radius: '6px',
      fontStyle: 'Mono',
      density: 'Balanced',
      shadow: 'none',
    },
    swatches: ['#FAFAFA', '#0284C7', '#18181B'],
    designMd: `# DESIGN.md — {{PRODUCT_NAME}} (Adapted from cathrynlavery/diagram-design)

## Technical Schematic Standard
Print-grade workflow diagrams explaining {{PRODUCT_NAME}} ({{NARRATIVE_ARC}}).

## Tokens
- Drafting Paper: #FAFAFA | Node Fill: #FFFFFF | Border: #D4D4D8
- Ink: #18181B | Annotation: #52525B | Signal Line: #0284C7`,
  },
  {
    id: 'archify',
    name: 'tt-a1i/archify',
    owner: 'tt-a1i',
    category: 'DESIGN.md',
    url: 'https://github.com/tt-a1i/archify',
    summary:
      'Architecture and layout structures with exposed 1px structural grids, layered system planes, and technical docs clarity.',
    narrativeTags: ['technical', 'blueprint', 'precision', 'docs'],
    reworkableFor: ['Dev Infrastructure', 'API Portals'],
    keepRules: [
      'Expose structural seams with 1px hairline grids rather than floating drop shadows.',
      'Pair sharp 4px corners with tabular monospace specifications.',
    ],
    adaptRules: [
      'Organize {{PRODUCT_NAME}} features as composable system tiers matching {{STACK_PROFILE}}.',
      'Use {{VISUAL_MOOD}} typography and copy discipline in docs headers.',
    ],
    archetype: 'arch-blueprint',
    tokens: {
      bg: '#080C14',
      surface: '#0E1525',
      surfaceElevated: '#162036',
      border: '#233252',
      text: '#E2E8F0',
      muted: '#8899B4',
      accent: '#60A5FA',
      accentContrast: '#080C14',
      radius: '4px',
      fontStyle: 'Mono',
      density: 'Compact',
      shadow: 'none',
    },
    swatches: ['#080C14', '#60A5FA', '#233252'],
    designMd: `# DESIGN.md — {{PRODUCT_NAME}} (Adapted from tt-a1i/archify)

## Blueprint Grid Architecture
Structured, grid-exposed interface for {{PRODUCT_NAME}} built on {{STACK_PROFILE}}.

## Tokens
- Blueprint Night: #080C14 | Plane: #0E1525 | Module: #162036
- Grid Rule: #233252 | Ink: #E2E8F0 | Blueprint Cyan: #60A5FA`,
  },
  {
    id: 'frontend-slides',
    name: 'zarazhangrui/frontend-slides',
    owner: 'zarazhangrui',
    category: 'Skills',
    url: 'https://github.com/zarazhangrui/frontend-slides',
    summary:
      'Editorial and deck-style web flow with 16:9 viewport framing, bold focal statements, and keyboard slide stepping.',
    narrativeTags: ['storytelling', 'editorial', 'keynote', 'minimal'],
    reworkableFor: ['Pitch Decks', 'Interactive Briefs'],
    keepRules: [
      'Limit each frame to one thesis, one visual anchor, and <= 35 words of body copy.',
      'Provide keyboard Left/Right stepping and tabular numeric slide counters (01 / 03).',
    ],
    adaptRules: [
      'Sequence {{NARRATIVE_ARC}} into problem, mechanism, and outcome slides for {{PRODUCT_NAME}}.',
      'Style slide spotlight accents according to {{VISUAL_MOOD}}.',
    ],
    archetype: 'slide-deck',
    tokens: {
      bg: '#101012',
      surface: '#18181B',
      surfaceElevated: '#222226',
      border: '#2E2E34',
      text: '#FAFAFA',
      muted: '#A1A1AA',
      accent: '#EAB308',
      accentContrast: '#101012',
      radius: '12px',
      fontStyle: 'Geometric',
      density: 'Airy',
      shadow: '0 12px 32px rgba(0, 0, 0, 0.45)',
    },
    swatches: ['#101012', '#EAB308', '#FAFAFA'],
    designMd: `# DESIGN.md — {{PRODUCT_NAME}} (Adapted from frontend-slides)

## Keynote Web Flow
High-contrast deck flow presenting {{PRODUCT_NAME}}: {{NARRATIVE_ARC}}.

## Tokens
- Stage Backdrop: #101012 | Slide Surface: #18181B | Border: #2E2E34 | Spotlight: #EAB308`,
  },
  {
    id: 'ai-website-cloner-template',
    name: 'JCodesMore/ai-website-cloner-template',
    owner: 'JCodesMore',
    category: 'Skills',
    url: 'https://github.com/JCodesMore/ai-website-cloner-template',
    summary:
      'Structural layout cloning and adaptation template decomposing landing pages into clean, modular React sections.',
    narrativeTags: ['flows', 'modular', 'clean-ui', 'landing'],
    reworkableFor: ['Marketing Sites', 'Product Homepages'],
    keepRules: [
      'Enforce 3-zone top navigation, balanced Hero split, 4-column proof strip, and clean footer.',
      'Preserve strict section rhythm without overcrowding more than 5 bands.',
    ],
    adaptRules: [
      'Replace all template copy, metrics, and CTAs with authentic {{PRODUCT_NAME}} narrative.',
      'Wire conversion paths according to {{STACK_PROFILE}}.',
    ],
    archetype: 'cloner-landing',
    tokens: {
      bg: '#FFFFFF',
      surface: '#F9FAFB',
      surfaceElevated: '#FFFFFF',
      border: '#E5E7EB',
      text: '#111827',
      muted: '#6B7280',
      accent: '#18181B',
      accentContrast: '#FFFFFF',
      radius: '8px',
      fontStyle: 'Sans',
      density: 'Balanced',
      shadow: '0 1px 3px rgba(0, 0, 0, 0.06)',
    },
    swatches: ['#FFFFFF', '#18181B', '#E5E7EB'],
    designMd: `# DESIGN.md — {{PRODUCT_NAME}} (Adapted from ai-website-cloner-template)

## Modular Landing Cadence
Clean section structure adapted for {{PRODUCT_NAME}} ({{VISUAL_MOOD}}).

## Tokens
- Light Canvas: #FFFFFF | Section Wash: #F9FAFB | Border: #E5E7EB | Primary CTA: #18181B`,
  },
  {
    id: 'shadcn-ui',
    name: 'shadcn/ui',
    owner: 'shadcn-ui',
    category: 'Components',
    url: 'https://github.com/shadcn-ui/ui',
    summary:
      'Accessible component primitives styled with neutral zinc tokens, semantic CSS variables, and zero runtime lock-in.',
    narrativeTags: ['precision', 'accessible', 'saas', 'minimal'],
    reworkableFor: ['SaaS Apps', 'Admin Consoles'],
    keepRules: [
      'Keep monochrome zinc structural tokens and WAI-ARIA keyboard focus semantics.',
      'Own primitive markup directly in-repo with clean Tailwind utility composition.',
    ],
    adaptRules: [
      'Inject {{PRODUCT_NAME}} semantic brand accent strictly on primary buttons and active rings.',
      'Organize workspace navigation around {{NARRATIVE_ARC}}.',
    ],
    archetype: 'component-system',
    tokens: {
      bg: '#09090B',
      surface: '#111113',
      surfaceElevated: '#18181B',
      border: '#27272A',
      text: '#FAFAFA',
      muted: '#A1A1AA',
      accent: '#FAFAFA',
      accentContrast: '#09090B',
      radius: '8px',
      fontStyle: 'Sans',
      density: 'Compact',
      shadow: '0 1px 2px rgba(0, 0, 0, 0.3)',
    },
    swatches: ['#09090B', '#27272A', '#FAFAFA'],
    designMd: `# DESIGN.md — {{PRODUCT_NAME}} (Adapted from shadcn/ui)

## Accessible Primitive System
Zinc-neutral component architecture for {{PRODUCT_NAME}} running on {{STACK_PROFILE}}.

## Tokens
- --background: #09090B | --card: #111113 | --border: #27272A | --foreground: #FAFAFA | --radius: 8px`,
  },
  {
    id: 'aceternity-ui',
    name: 'Aceternity UI',
    owner: 'ui.aceternity.com',
    category: 'Components',
    url: 'https://ui.aceternity.com',
    summary:
      'Dark spotlight cards, asymmetric bento grids, and subtle rim-light surfaces for product launches.',
    narrativeTags: ['kinetic', 'dark-ui', 'bento', 'launch'],
    reworkableFor: ['Product Launches', 'Developer SaaS'],
    keepRules: [
      'Reserve subtle radial highlights strictly for the focal hero module—never every tile.',
      'Maintain >= 4.5:1 text legibility against dark spotlight surfaces.',
    ],
    adaptRules: [
      'Use bento tiles to demonstrate {{PRODUCT_NAME}} live product mechanics rather than generic filler.',
      'Align highlight warmth with {{VISUAL_MOOD}}.',
    ],
    archetype: 'component-system',
    tokens: {
      bg: '#06070A',
      surface: '#0F1117',
      surfaceElevated: '#171A23',
      border: '#252936',
      text: '#F8FAFC',
      muted: '#94A3B8',
      accent: '#F59E0B',
      accentContrast: '#06070A',
      radius: '12px',
      fontStyle: 'Geometric',
      density: 'Balanced',
      shadow: '0 8px 30px rgba(0, 0, 0, 0.5)',
    },
    swatches: ['#06070A', '#171A23', '#F59E0B'],
    designMd: `# DESIGN.md — {{PRODUCT_NAME}} (Adapted from Aceternity UI)

## Spotlight Bento System
Dark architectural showcase framing {{PRODUCT_NAME}}: {{NARRATIVE_ARC}}.

## Tokens
- Deep Canvas: #06070A | Tile: #0F1117 | Hover: #171A23 | Rim Accent: #F59E0B`,
  },
  {
    id: 'magic-ui',
    name: 'Magic UI',
    owner: 'magicui.design',
    category: 'Components',
    url: 'https://magicui.design',
    summary:
      'Animated bento, dock, and marquee primitives engineered for developer products and interactive showcases.',
    narrativeTags: ['kinetic', 'interactive', 'bento', 'developer'],
    reworkableFor: ['DevTools', 'Interactive Demos'],
    keepRules: [
      'Showcase real interactive states inside bento frames instead of static mockups.',
      'Honor prefers-reduced-motion across all animated strips.',
    ],
    adaptRules: [
      'Swap demo widgets to reflect {{PRODUCT_NAME}} actual domain workflows.',
      'Keep copy crisp and grounded in {{NARRATIVE_ARC}}.',
    ],
    archetype: 'component-system',
    tokens: {
      bg: '#0A0A0C',
      surface: '#131316',
      surfaceElevated: '#1B1B20',
      border: '#2A2A32',
      text: '#F4F4F5',
      muted: '#A1A1AA',
      accent: '#14B8A6',
      accentContrast: '#042F2E',
      radius: '12px',
      fontStyle: 'Sans',
      density: 'Balanced',
      shadow: '0 4px 20px rgba(0, 0, 0, 0.35)',
    },
    swatches: ['#0A0A0C', '#14B8A6', '#F4F4F5'],
    designMd: `# DESIGN.md — {{PRODUCT_NAME}} (Adapted from Magic UI)

## Interactive Bento Primitives
Live product mechanics for {{PRODUCT_NAME}} with GPU-composited motion.

## Tokens
- Canvas: #0A0A0C | Surface: #131316 | Border: #2A2A32 | Signal Teal: #14B8A6`,
  },
  {
    id: '21st-dev',
    name: '21st.dev',
    owner: '21st.dev',
    category: 'Components',
    url: 'https://21st.dev',
    summary:
      'Composable React + Tailwind component registry covering pricing tables, navbars, and workspace patterns.',
    narrativeTags: ['saas', 'modular', 'precision', 'pricing'],
    reworkableFor: ['SaaS Pricing', 'Full-Stack Apps'],
    keepRules: [
      'Design pricing tiers with concrete numeric limits and tabular alignment.',
      'Keep interactive component APIs strictly typed and keyboard accessible.',
    ],
    adaptRules: [
      'Tailor tier names and usage quotas to {{PRODUCT_NAME}} business model.',
      'Integrate billing actions cleanly when {{STACK_PROFILE}} includes Stripe.',
    ],
    archetype: 'component-system',
    tokens: {
      bg: '#0B0B0D',
      surface: '#141418',
      surfaceElevated: '#1D1D22',
      border: '#2C2C34',
      text: '#FAFAFA',
      muted: '#9E9EA9',
      accent: '#EA580C',
      accentContrast: '#FFFFFF',
      radius: '10px',
      fontStyle: 'Sans',
      density: 'Compact',
      shadow: '0 2px 10px rgba(0, 0, 0, 0.3)',
    },
    swatches: ['#0B0B0D', '#EA580C', '#1D1D22'],
    designMd: `# DESIGN.md — {{PRODUCT_NAME}} (Adapted from 21st.dev)

## Composable Registry Patterns
Modular React + Tailwind blocks tailored for {{PRODUCT_NAME}} ({{STACK_PROFILE}}).

## Tokens
- Canvas: #0B0B0D | Surface: #141418 | Border: #2C2C34 | Action Orange: #EA580C`,
  },
  {
    id: 'awwwards',
    name: 'awwwards.com',
    owner: 'Awwwards',
    category: 'DESIGN.md',
    url: 'https://www.awwwards.com',
    summary:
      'Editorial gallery grammar featuring museum-mat neutrals, oversized type scale, and disciplined whitespace.',
    narrativeTags: ['editorial', 'storytelling', 'minimal', 'craft'],
    reworkableFor: ['Agency Portfolios', 'Flagship Stories'],
    keepRules: [
      'Use neutral gallery mats so visual work and typography command focus.',
      'Keep metadata unboxed beneath showcase frames.',
    ],
    adaptRules: [
      'Lead with a balanced, memorable headline articulating {{PRODUCT_NAME}} core thesis.',
      'Pace sections to reflect {{VISUAL_MOOD}}.',
    ],
    archetype: 'gallery-showcase',
    tokens: {
      bg: '#E9E9E7',
      surface: '#F4F4F2',
      surfaceElevated: '#FFFFFF',
      border: '#D2D2CE',
      text: '#222222',
      muted: '#6E6E6B',
      accent: '#222222',
      accentContrast: '#FFFFFF',
      radius: '6px',
      fontStyle: 'Geometric',
      density: 'Airy',
      shadow: 'none',
    },
    swatches: ['#E9E9E7', '#222222', '#FFFFFF'],
    designMd: `# DESIGN.md — {{PRODUCT_NAME}} (Adapted from awwwards.com)

## Editorial Showcase Mat
Museum-mat neutral canvas letting {{PRODUCT_NAME}} narrative and craft take center stage.

## Tokens
- Mat Gray: #E9E9E7 | Surface: #F4F4F2 | Pure Card: #FFFFFF | Charcoal: #222222`,
  },
  {
    id: 'godly-website',
    name: 'godly.website',
    owner: 'Godly',
    category: '3D/Motion',
    url: 'https://godly.website',
    summary:
      'Kinetic obsidian showcase framing high-craft product launches and crisp experimental web typography.',
    narrativeTags: ['kinetic', 'dark-ui', 'launch', 'storytelling'],
    reworkableFor: ['Product Launches', 'Creative Studios'],
    keepRules: [
      'Use crisp kinetic hover settling (<= 160ms) without disorienting motion.',
      'Keep top navigation minimal so the central stage dominates.',
    ],
    adaptRules: [
      'Center the stage around {{PRODUCT_NAME}} signature interaction or story.',
      'Tune dark contrast and amber highlights for {{VISUAL_MOOD}}.',
    ],
    archetype: 'gallery-showcase',
    tokens: {
      bg: '#08080A',
      surface: '#101014',
      surfaceElevated: '#18181E',
      border: '#24242C',
      text: '#F5F5F7',
      muted: '#8E8E98',
      accent: '#F59E0B',
      accentContrast: '#08080A',
      radius: '12px',
      fontStyle: 'Geometric',
      density: 'Balanced',
      shadow: '0 8px 24px rgba(0, 0, 0, 0.4)',
    },
    swatches: ['#08080A', '#F59E0B', '#18181E'],
    designMd: `# DESIGN.md — {{PRODUCT_NAME}} (Adapted from godly.website)

## Kinetic Launch Gallery
Obsidian showcase built around {{PRODUCT_NAME}} ({{NARRATIVE_ARC}}).

## Tokens
- Obsidian: #08080A | Frame: #101014 | Elevated: #18181E | Amber: #F59E0B`,
  },
  {
    id: 'inspora-design',
    name: 'inspora.design',
    owner: 'Inspora',
    category: 'DESIGN.md',
    url: 'https://inspora.design',
    summary:
      'Light-mode SaaS pattern index emphasizing clear onboarding flows, clean borders, and pine-teal actions.',
    narrativeTags: ['flows', 'saas', 'minimal', 'clean-ui'],
    reworkableFor: ['SaaS Onboarding', 'Knowledge Tools'],
    keepRules: [
      'Organize interfaces around clear functional flows with quiet 1px borders.',
      'Keep metadata single-line and unboxed.',
    ],
    adaptRules: [
      'Structure user flows around {{NARRATIVE_ARC}} for {{PRODUCT_NAME}}.',
      'Keep public marketing flows lightweight for {{STACK_PROFILE}}.',
    ],
    archetype: 'gallery-showcase',
    tokens: {
      bg: '#F8F9FA',
      surface: '#FFFFFF',
      surfaceElevated: '#F1F3F5',
      border: '#DEE2E6',
      text: '#111315',
      muted: '#5C636A',
      accent: '#0F766E',
      accentContrast: '#FFFFFF',
      radius: '10px',
      fontStyle: 'Sans',
      density: 'Balanced',
      shadow: '0 1px 3px rgba(17, 19, 21, 0.05)',
    },
    swatches: ['#F8F9FA', '#0F766E', '#111315'],
    designMd: `# DESIGN.md — {{PRODUCT_NAME}} (Adapted from inspora.design)

## Light-Mode SaaS Index
Crisp, high-legibility flows tailored for {{PRODUCT_NAME}}.

## Tokens
- Canvas: #F8F9FA | Card: #FFFFFF | Hairline: #DEE2E6 | Pine Accent: #0F766E`,
  },
  {
    id: 'fontinlogo',
    name: 'fontinlogo.com',
    owner: 'FontInLogo',
    category: 'DESIGN.md',
    url: 'https://fontinlogo.com',
    summary:
      'Brand typography specimen system cataloging optical wordmark pairings, tracking ratios, and editorial scale.',
    narrativeTags: ['editorial', 'brand-voice', 'craft', 'typography'],
    reworkableFor: ['Brand Identity', 'Publishing Tools'],
    keepRules: [
      'Pair at most 2 intentional type voices + 1 monospace outlier for specs.',
      'Keep specimen plates clean with zero ornamental clutter.',
    ],
    adaptRules: [
      'Calibrate headline tracking and tone to match {{PRODUCT_NAME}} and {{VISUAL_MOOD}}.',
      'Use typographic hierarchy to carry {{NARRATIVE_ARC}}.',
    ],
    archetype: 'editorial-taste',
    tokens: {
      bg: '#111111',
      surface: '#191919',
      surfaceElevated: '#222222',
      border: '#2E2E2E',
      text: '#F5F5F5',
      muted: '#999999',
      accent: '#E11D48',
      accentContrast: '#FFFFFF',
      radius: '4px',
      fontStyle: 'Serif',
      density: 'Airy',
      shadow: 'none',
    },
    swatches: ['#111111', '#F5F5F5', '#E11D48'],
    designMd: `# DESIGN.md — {{PRODUCT_NAME}} (Adapted from fontinlogo.com)

## Typographic Identity System
Specimen-grade typography carrying the voice of {{PRODUCT_NAME}} ({{VISUAL_MOOD}}).

## Tokens
- Specimen Black: #111111 | Plate: #191919 | Rule: #2E2E2E | Crimson: #E11D48`,
  },
  {
    id: 'design-recordmee',
    name: 'design.recordmee.com',
    owner: 'Recordmee',
    category: 'DESIGN.md',
    url: 'https://design.recordmee.com',
    summary:
      'Swiss-grid design token index pairing exposed 1px dividers, tabular numbering, and amber selection markers.',
    narrativeTags: ['technical', 'precision', 'minimal', 'tokens'],
    reworkableFor: ['Design Systems', 'Catalog Apps'],
    keepRules: [
      'Enforce strict column alignment, exposed 1px dividers, and tabular indices.',
      'Keep accent saturation strictly under 10% of the viewport.',
    ],
    adaptRules: [
      'Structure {{PRODUCT_NAME}} catalog or workspace entries as dense, scannable Swiss plates.',
      'Reflect {{VISUAL_MOOD}} in concise copy and token readouts.',
    ],
    archetype: 'arch-blueprint',
    tokens: {
      bg: '#0E0E10',
      surface: '#16161A',
      surfaceElevated: '#1F1F24',
      border: '#2A2A32',
      text: '#F4F4F6',
      muted: '#9494A0',
      accent: '#F59E0B',
      accentContrast: '#0E0E10',
      radius: '6px',
      fontStyle: 'Mono',
      density: 'Compact',
      shadow: 'none',
    },
    swatches: ['#0E0E10', '#F59E0B', '#2A2A32'],
    designMd: `# DESIGN.md — {{PRODUCT_NAME}} (Adapted from design.recordmee.com)

## Swiss Token Index
Precision grid architecture for {{PRODUCT_NAME}} ({{STACK_PROFILE}}).

## Tokens
- Matte Carbon: #0E0E10 | Pane: #16161A | Grid Rule: #2A2A32 | Amber: #F59E0B`,
  },
  {
    id: '3d-site-recordmee',
    name: '3d.site.recordmee.com',
    owner: 'Recordmee 3D',
    category: '3D/Motion',
    url: 'https://3d.site.recordmee.com',
    summary:
      'Spatial web showcase indexing WebGL, Three.js, and depth-layered interfaces with restrained corner HUDs.',
    narrativeTags: ['spatial', 'kinetic', 'interactive', '3d'],
    reworkableFor: ['3D Showcases', 'Spatial Tools'],
    keepRules: [
      'Reserve >= 80% of the viewport for the spatial stage with perimeter corner HUDs.',
      'Provide instant camera/state resets and reduced-motion fallbacks.',
    ],
    adaptRules: [
      'Anchor HUD controls to {{PRODUCT_NAME}} primary user actions.',
      'Align directional lighting and matte materials with {{VISUAL_MOOD}}.',
    ],
    archetype: 'spatial-3d',
    tokens: {
      bg: '#07080C',
      surface: '#10121A',
      surfaceElevated: '#181B26',
      border: '#252A3B',
      text: '#F2F4F8',
      muted: '#8D95A8',
      accent: '#38BDF8',
      accentContrast: '#07080C',
      radius: '10px',
      fontStyle: 'Geometric',
      density: 'Airy',
      shadow: '0 12px 32px rgba(0, 0, 0, 0.55)',
    },
    swatches: ['#07080C', '#38BDF8', '#181B26'],
    designMd: `# DESIGN.md — {{PRODUCT_NAME}} (Adapted from 3d.site.recordmee.com)

## Spatial Web & HUD System
Restrained corner HUD framing {{PRODUCT_NAME}} spatial interactions.

## Tokens
- Spatial Void: #07080C | HUD: #10121A | Border: #252A3B | Camera Cyan: #38BDF8`,
  },
];

export const STACK_TEMPLATES: StackTemplateOption[] = [
  {
    id: 'static-showcase',
    label: 'Static / Visual Showcase',
    shortLabel: 'Static Showcase',
    stackProfile: 'GitHub + Cloudflare Pages (zero-backend; optional Resend)',
    architectureNote:
      'GitHub + Cloudflare Pages static export (`npm run build` -> `dist/`). Zero paid databases, zero external font locks, optional Resend for lightweight lead/contact forms.',
    instructions: [
      'Build as a static React + TypeScript + Vite + Tailwind CSS SPA deployed to Cloudflare Pages via GitHub.',
      'Keep all catalog, documentation, and narrative data in local TypeScript modules with system sans/mono stacks.',
      'If email capture is included, submit strictly through a tiny serverless/Pages Function calling Resend via `process.env.RESEND_API_KEY`.',
    ],
    recommendedSecurity: ['sanitize-inputs', 'server-secrets'],
  },
  {
    id: 'interactive-builder',
    label: 'Interactive Builder',
    shortLabel: 'Interactive Builder',
    stackProfile: 'GitHub + Cloudflare Pages + local state first, optional Supabase sync',
    architectureNote:
      'Local-first interactive workbench running on Cloudflare Pages with instant `localStorage` persistence and optional Supabase cloud sync.',
    instructions: [
      'Persist active workspace state, drafts, and presets in `localStorage` first so first-load usability requires zero login.',
      'Validate and bound all local state restores with schema checks to prevent malformed storage crashes.',
      'When optional Supabase sync is enabled, use Supabase Auth + Postgres RLS so users sync only their own UUID-scoped records.',
    ],
    recommendedSecurity: [
      'sanitize-inputs',
      'parameterized-queries',
      'uuid-isolation',
      'server-secrets',
    ],
  },
  {
    id: 'full-saas',
    label: 'Full SaaS',
    shortLabel: 'Full SaaS',
    stackProfile:
      'GitHub + Cloudflare Pages/Workers + Supabase + Stripe + Resend',
    architectureNote:
      'Production multi-tenant SaaS on Cloudflare Pages/Workers + Supabase + Stripe + Resend, cleanly separating public narrative pages from authenticated workspace routes.',
    instructions: [
      'Separate public narrative/marketing routes (`/`, `/pricing`, `/docs`) from authenticated workspace routes (`/app/*`) behind verified session guards.',
      'Model user-owned Postgres tables in Supabase with strict UUID ownership policies (`auth.uid() = user_id`) and typed parameterized queries.',
      'Handle Stripe Checkout & Billing Portal in Cloudflare Workers / server routes; send transactional notifications via Resend using server-only env vars.',
    ],
    recommendedSecurity: [
      'sanitize-inputs',
      'parameterized-queries',
      'uuid-isolation',
      'webhook-idempotency',
      'server-secrets',
    ],
  },
];

export const SECURITY_CHECKLIST: SecurityChecklistOption[] = [
  {
    id: 'sanitize-inputs',
    label: 'Input Sanitization & No Raw HTML',
    directive:
      'Sanitize and length-bound all user-entered text, search queries, and form fields; never use `dangerouslySetInnerHTML`, `innerHTML`, or `eval()`.',
  },
  {
    id: 'parameterized-queries',
    label: 'Parameterized Queries & Schema Validation',
    directive:
      'Use parameterized SQL/ORM queries exclusively (zero string-interpolated queries) and validate all API payloads with strict schemas.',
  },
  {
    id: 'uuid-isolation',
    label: 'UUID Ownership Isolation (RLS)',
    directive:
      'Enforce strict UUID ownership isolation (`auth.uid() = user_id`) via Postgres RLS and server-side session checks—never trust client-submitted user IDs.',
  },
  {
    id: 'webhook-idempotency',
    label: 'Webhook Signature & Idempotency',
    directive:
      'Verify Stripe webhook signatures (`stripe-signature`) against raw payloads and store processed event IDs for idempotent billing entitlement updates.',
  },
  {
    id: 'server-secrets',
    label: 'Keep Secrets Out of Client Code',
    directive:
      'Keep `SUPABASE_SERVICE_ROLE_KEY`, `STRIPE_SECRET_KEY`, and `RESEND_API_KEY` strictly in server/Worker env vars; never bundle private keys into client code.',
  },
];
