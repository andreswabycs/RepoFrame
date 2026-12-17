import {
  CatalogItem,
  SecurityChecklistOption,
  TargetStackOption,
} from '../types/repo';

export const CATALOG_ITEMS: CatalogItem[] = [
  {
    id: 'awesome-design-md',
    name: 'VoltAgent/awesome-design-md',
    owner: 'VoltAgent',
    category: 'DESIGN.md',
    url: 'https://github.com/VoltAgent/awesome-design-md',
    summary:
      'Curated collection of production DESIGN.md specs modeling Apple, Spotify, Claude, Linear, and Stripe visual grammar.',
    tags: ['design-md', 'brand-systems', 'tokens', 'typography'],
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
    principles: [
      'Encode brand personality as explicit color ratios, type scales, and spacing tokens.',
      'Separate canvas luminance from elevated surface cards with <= 7% light delta.',
      'Enforce single-accent restraint: 90% neutral structure, 10% primary interactive cue.',
    ],
    designMd: `# DESIGN.md — VoltAgent/awesome-design-md

## Aesthetic Direction
Warm editorial precision inspired by flagship product systems (Apple, Claude, Spotify). Zero generic neon gradients or heavy card shadows.

## Color Tokens
- Canvas: #FAF8F5 (Claude Warm Paper) / #000000 (Spotify OLED) / #FFFFFF (Apple Pure)
- Elevated Surface: #FFFFFF (1px hairline border #E5E0D8)
- Primary Ink: #1A1816
- Muted Ink: #6E675F
- Accent: #D97757 (Terracotta) | #1DB954 (Spotify Signal) | #0071E3 (Apple Action)

## Typography & Spacing
- Headline: Editorial serif or tight geometric sans, tracking -0.025em, text-wrap: balance
- Body: 15px–16px, line-height 1.6, max-measure 68ch
- Radius: 12px outer containers, 8px inner interactive controls (r_inner = r_outer - padding)`,
  },
  {
    id: 'hallmark',
    name: 'Nutlope/hallmark',
    owner: 'Nutlope',
    category: 'Skills',
    url: 'https://github.com/Nutlope/hallmark',
    summary:
      'Design system and polish skill focused on optical balance, crisp hairline borders, and tactile micro-hierarchy.',
    tags: ['polish', 'saas', 'hairline', 'audit'],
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
    principles: [
      'Audit every container for optical alignment, consistent padding multiples, and 1px hairline borders.',
      'Replace decorative badges and pulsing dots with crisp tabular numerals and quiet labels.',
      'Ensure hover and focus states settle within 150ms without shifting layout geometry.',
    ],
    designMd: `# DESIGN.md — Nutlope/hallmark

## Polish & Craft Standard
Eliminate rough AI-generated edges by enforcing strict 4px/8px spatial grids, hairline borders, and single-elevation hierarchy.

## Visual Tokens
- Canvas: #0C0D10
- Surface: #13151A
- Elevated: #1A1D24
- Border: #262A34
- Text: #F4F5F7 / Muted: #8F96A3
- Primary Action: #3B82F6

## Component Rules
- Max 1 level of card elevation; separate internal sections with 1px dividers rather than nested cards.
- Align numeric tables with font-variant-numeric: tabular-nums.
- Button horizontal padding must equal ~2x vertical padding (e.g. py-2 px-4).`,
  },
  {
    id: 'ui-ux-pro-max-skill',
    name: 'nextlevelbuilder/ui-ux-pro-max-skill',
    owner: 'nextlevelbuilder',
    category: 'Skills',
    url: 'https://github.com/nextlevelbuilder/ui-ux-pro-max-skill',
    summary:
      'Comprehensive UI/UX Pro Max skill pairing domain-specific typography, WCAG AA contrast, and multi-state completeness.',
    tags: ['ux-skill', 'accessibility', 'states', 'dashboard'],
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
    principles: [
      'Design complete populated, empty, loading, and error states for every data view.',
      'Enforce WCAG AA contrast (>= 4.5:1 body text) and 44px minimum touch targets on mobile.',
      'Keep primary controls on a single line with whitespace-nowrap and predictable focus rings.',
    ],
    designMd: `# DESIGN.md — nextlevelbuilder/ui-ux-pro-max-skill

## UX Architecture
High-clarity SaaS console design prioritizing rapid scannability, keyboard accessibility, and zero dead affordances.

## Color & Contrast
- Canvas: #090D16
- Surface: #111827
- Elevated: #1F2937
- Border: #2D3748
- Text: #F9FAFB (Contrast > 14:1)
- Muted: #9CA3AF
- Semantic Accent: #10B981 (Paired with explicit text labels—never color alone)

## Interaction Checklist
- Visible focus-visible outlines on all interactive controls.
- Populated, empty, and filtered states explicitly handled.
- Tabular alignment across all KPI figures and timestamps.`,
  },
  {
    id: 'taste-skill',
    name: 'Leonxlnx/taste-skill',
    owner: 'Leonxlnx',
    category: 'Skills',
    url: 'https://github.com/Leonxlnx/taste-skill',
    summary:
      'High-craft interface taste guidelines banning generic AI gradients, pill sandwiches, and symmetrical bloat.',
    tags: ['taste', 'anti-slop', 'editorial', 'typography'],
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
    principles: [
      'Ban purple-blue gradients, sparkle icons, fake telemetry tickers, and stacked pill badges.',
      'Use asymmetric editorial proportions, sharp 4px radii, and quiet typographic dividers.',
      'Anchor every viewport around a single focal element with generous breathing room.',
    ],
    designMd: `# DESIGN.md — Leonxlnx/taste-skill

## Editorial Taste Mandate
Reject generic template symmetry. Pair high-contrast editorial typography with matte tactile surfaces and crisp 1px rules.

## Visual Tokens
- Canvas: #F7F7F5
- Surface: #EFEFED
- Card: #FFFFFF (zero drop shadow, 1px border #DCDCD7)
- Ink: #141413
- Muted: #666661
- Accent: #C2410C (Burnt Sienna)

## Anti-Slop Rules
- No static pill enclosures around tags or metadata—use inline text with middle-dot separators.
- No thick left accent borders (border-l-4) on callouts.
- No unrequested scoreboards or decorative pulsing status dots.`,
  },
  {
    id: 'stitch-skills',
    name: 'google-labs-code/stitch-skills',
    owner: 'google-labs-code',
    category: 'Skills',
    url: 'https://github.com/google-labs-code/stitch-skills',
    summary:
      'Google Stitch UI skills for composing clean multi-screen application flows, responsive grids, and structured prompts.',
    tags: ['stitch', 'flows', 'responsive', 'mobile-web'],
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
    principles: [
      'Structure screens around explicit user journeys with clear primary actions per view.',
      'Maintain strict responsive parity between mobile thumb zones and desktop multi-column layouts.',
      'Use clean tonal surface layering rather than heavy dark outlines.',
    ],
    designMd: `# DESIGN.md — google-labs-code/stitch-skills

## Multi-Screen Flow System
Designed for rapid UI synthesis with coherent navigation hierarchy, crisp tonal surfaces, and clear action affordances.

## Tokens
- Canvas: #F8FAFC
- Card Surface: #FFFFFF
- Tonal Wash: #F1F5F9
- Hairline: #E2E8F0
- Text: #0F172A / Secondary: #475569
- Primary Blue: #2563EB

## Responsive Rules
- Mobile: <= 15% sticky chrome, 44px minimum touch targets.
- Desktop: Max 1200px structured container with balanced 2-column or 3-column rhythm.`,
  },
  {
    id: 'jakubkrehel-skills',
    name: 'jakubkrehel/skills',
    owner: 'jakubkrehel',
    category: '3D/Motion',
    url: 'https://github.com/jakubkrehel/skills',
    summary:
      'Interaction and micro-motion craft guidelines emphasizing physical spring feel, compositor-only transforms, and latency discipline.',
    tags: ['motion', 'interactions', 'easing', 'micro-ux'],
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
    principles: [
      'Animate strictly compositor properties (transform, opacity, filter)—never width, height, or margin.',
      'Target 120ms–200ms settling curves with cubic-bezier(0.16, 1, 0.3, 1) for tactile responsiveness.',
      'Respect prefers-reduced-motion by disabling non-essential motion while keeping state instant.',
    ],
    designMd: `# DESIGN.md — jakubkrehel/skills

## Motion & Tactile Craft
Motion exists to clarify spatial transitions and confirm user intent—never to delay interaction.

## Visual Tokens
- Canvas: #09090B
- Surface: #121215
- Elevated: #1C1C21
- Border: #27272E
- Primary: #FAFAFA / Muted: #A1A1AA
- Signal Accent: #F59E0B

## Physics & Timing
- Routine Hover/Press: 140ms cubic-bezier(0.16, 1, 0.3, 1)
- Drawer/Modal Enter: 200ms transform + opacity only
- Zero layout thrashing: never transition width, top, left, or padding.`,
  },
  {
    id: 'scroll-world',
    name: 'oso95/scroll-world',
    owner: 'oso95',
    category: '3D/Motion',
    url: 'https://github.com/oso95/scroll-world',
    summary:
      'Scroll-driven storytelling framework synchronizing narrative chapters, progress rail indicators, and spatial depth transitions.',
    tags: ['scroll', 'storytelling', 'editorial', 'chapters'],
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
    principles: [
      'Pace narrative chapters with clear scroll-progress landmarks and immediate DOM readability.',
      'Ensure critical copy is visible without waiting for scroll-reveal thresholds to fire.',
      'Use sticky focal stages paired with concise editorial prose columns.',
    ],
    designMd: `# DESIGN.md — oso95/scroll-world

## Scroll-Driven Narrative System
Combines sticky visual stages with paced editorial chapters and lightweight progress scrubbing.

## Tokens
- Deep Slate Canvas: #0B0F14
- Chapter Surface: #111821
- Elevated Frame: #18222F
- Border: #243244
- Primary Text: #F1F5F9 / Muted: #94A3B8
- Progress Accent: #38BDF8

## Narrative Rules
- Critical headings and metrics remain immediately accessible in DOM.
- Use CSS transform translate3d for smooth parallax without scroll jank.`,
  },
  {
    id: 'diagram-design',
    name: 'cathrynlavery/diagram-design',
    owner: 'cathrynlavery',
    category: 'Skills',
    url: 'https://github.com/cathrynlavery/diagram-design',
    summary:
      'Technical diagramming specification for crisp system architectures, flowcharts, and annotated vector schematics.',
    tags: ['diagrams', 'svg', 'technical', 'schematics'],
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
    principles: [
      'Use orthogonal connectors, explicit directional arrowheads, and monospace node labels.',
      'Separate data flow lines from control flow using stroke weight and subtle dash intervals.',
      'Keep node density readable with minimum 24px gutters between adjacent blocks.',
    ],
    designMd: `# DESIGN.md — cathrynlavery/diagram-design

## Technical Schematic Standard
Crisp, print-grade architectural diagrams with zero visual clutter and unambiguous signal paths.

## Tokens
- Drafting Paper: #FAFAFA
- Grid Surface: #F4F4F5
- Node Fill: #FFFFFF
- Stroke / Border: #D4D4D8
- Ink: #18181B / Annotation: #52525B
- Active Signal Line: #0284C7

## Diagram Rules
- Orthogonal routing (90-degree corners with 4px rounded elbows).
- Tabular monospace labels for ports, latencies, and protocol identifiers.`,
  },
  {
    id: 'archify',
    name: 'tt-a1i/archify',
    owner: 'tt-a1i',
    category: 'DESIGN.md',
    url: 'https://github.com/tt-a1i/archify',
    summary:
      'Architecture-first layout blueprints featuring structural grid lines, layered system planes, and developer documentation aesthetics.',
    tags: ['architecture', 'blueprint', 'grid', 'docs'],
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
    principles: [
      'Expose structural grid seams with 1px hairline rules rather than floating drop shadows.',
      'Group system tiers horizontally (Edge -> Compute -> Storage) with explicit boundary labels.',
      'Use crisp monospace metadata for endpoint paths and runtime constraints.',
    ],
    designMd: `# DESIGN.md — tt-a1i/archify

## Blueprint Architecture Language
Structured, grid-exposed developer layout engineered for system topology and documentation portals.

## Tokens
- Blueprint Night: #080C14
- Plane Surface: #0E1525
- Elevated Module: #162036
- Grid Hairline: #233252
- Primary Text: #E2E8F0 / Muted: #8899B4
- Blueprint Cyan: #60A5FA

## Grid Discipline
- Sharp 4px corners, exposed 1px structural borders, zero decorative blur blobs.`,
  },
  {
    id: 'frontend-slides',
    name: 'zarazhangrui/frontend-slides',
    owner: 'zarazhangrui',
    category: 'Skills',
    url: 'https://github.com/zarazhangrui/frontend-slides',
    summary:
      'Presentation-style web layout engine with 16:9 viewport framing, keyboard slide navigation, and bold typographic focal points.',
    tags: ['slides', 'presentations', 'keynote', 'typography'],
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
    principles: [
      'Limit each slide frame to one core thesis, one visual anchor, and <= 3 concise bullet points.',
      'Support instant Left/Right keyboard stepping with tabular slide counters (01 / 04).',
      'Scale headline type boldly within 16:9 stage aspect ratio without text overflow.',
    ],
    designMd: `# DESIGN.md — zarazhangrui/frontend-slides

## Keynote Web Stage
High-contrast 16:9 presentation layouts built in React + Tailwind with zero slide-deck bloat.

## Tokens
- Stage Backdrop: #101012
- Slide Canvas: #18181B
- Elevated Callout: #222226
- Frame Border: #2E2E34
- Headline Ink: #FAFAFA / Secondary: #A1A1AA
- Spotlight Gold: #EAB308

## Slide Constraints
- Max 35 words per slide body.
- Tabular numeric slide index (01 / 04) pinned to bottom corner.`,
  },
  {
    id: 'ai-website-cloner-template',
    name: 'JCodesMore/ai-website-cloner-template',
    owner: 'JCodesMore',
    category: 'Skills',
    url: 'https://github.com/JCodesMore/ai-website-cloner-template',
    summary:
      'Structural layout cloning template for reverse-engineering reference landing pages into clean modular React sections.',
    tags: ['template', 'landing', 'sections', 'cloner'],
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
    principles: [
      'Decompose any reference page into discrete semantic sections: TopBar, HeroSplit, ProofStrip, FeatureGrid, Footer.',
      'Replicate spatial cadence and typographic scale faithfully before customizing copy.',
      'Preserve strict 3-zone top navigation without overflowing controls.',
    ],
    designMd: `# DESIGN.md — JCodesMore/ai-website-cloner-template

## Structural Decomposition Template
Turns visual references into deterministic, responsive React + Tailwind sections.

## Tokens
- Light Canvas: #FFFFFF
- Alternating Section Wash: #F9FAFB
- Hairline Divider: #E5E7EB
- Ink: #111827 / Muted: #6B7280
- Primary CTA: #18181B

## Section Cadence
1. 3-Zone Header (Brand / Links / Primary Action)
2. Hero Split with balanced headline measure
3. 4-Column Proof / Specification Strip
4. Modular Feature Band`,
  },
  {
    id: 'shadcn-ui',
    name: 'shadcn/ui',
    owner: 'shadcn-ui',
    category: 'Components',
    url: 'https://github.com/shadcn-ui/ui',
    summary:
      'Accessible, copy-pasteable Radix-inspired component primitives built with crisp zinc neutrals and Tailwind CSS variables.',
    tags: ['components', 'primitives', 'accessible', 'radix'],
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
    principles: [
      'Own your component source directly in-repo with semantic CSS variables and zero black-box lock-in.',
      'Enforce WAI-ARIA keyboard navigation, focus traps, and screen-reader labels on every primitive.',
      'Rely on high-contrast monochrome zinc tokens before introducing brand accent hues.',
    ],
    designMd: `# DESIGN.md — shadcn/ui

## Component Primitive System
Minimalist, accessible UI primitives styled with neutral zinc tokens and crisp 1px borders.

## Tokens
- --background: #09090B
- --card: #111113
- --popover: #18181B
- --border: #27272A
- --foreground: #FAFAFA
- --muted-foreground: #A1A1AA
- --primary: #FAFAFA (--primary-foreground: #09090B)
- --radius: 0.5rem (8px)`,
  },
  {
    id: 'aceternity-ui',
    name: 'Aceternity UI',
    owner: 'ui.aceternity.com',
    category: 'Components',
    url: 'https://ui.aceternity.com',
    summary:
      'High-impact dark spotlight cards, bento showcase grids, and subtle radial beam accents for product launches.',
    tags: ['bento', 'spotlight', 'landing', 'dark-ui'],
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
    principles: [
      'Use restrained radial surface highlights only on focal hero cards—never across every grid tile.',
      'Maintain strict readable text contrast (>= 4.5:1) over dark spotlight surfaces.',
      'Pair dramatic hero showcases with grounded, tabular feature specifications.',
    ],
    designMd: `# DESIGN.md — Aceternity UI

## Spotlight Bento System
Dark architectural showcase components with subtle rim lighting and asymmetric bento grids.

## Tokens
- Deep Canvas: #06070A
- Bento Tile: #0F1117
- Hover Surface: #171A23
- Rim Border: #252936
- Ink: #F8FAFC / Muted: #94A3B8
- Warm Rim Accent: #F59E0B`,
  },
  {
    id: 'magic-ui',
    name: 'Magic UI',
    owner: 'magicui.design',
    category: 'Components',
    url: 'https://magicui.design',
    summary:
      'Animated marquee, dock, and interactive bento components engineered for developer tools and SaaS marketing pages.',
    tags: ['bento', 'marquee', 'developer-tools', 'motion'],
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
    principles: [
      'Demonstrate live product mechanics inside interactive bento tiles instead of static screenshots.',
      'Use GPU-composited marquee and shimmer effects sparingly so main copy remains effortless to read.',
      'Include prefers-reduced-motion fallbacks for every animated component.',
    ],
    designMd: `# DESIGN.md — Magic UI

## Interactive Marketing Primitives
Purpose-built bento grids, interactive docks, and developer showcase frames.

## Tokens
- Canvas: #0A0A0C
- Surface: #131316
- Elevated: #1B1B20
- Border: #2A2A32
- Ink: #F4F4F5 / Muted: #A1A1AA
- Signal Teal: #14B8A6`,
  },
  {
    id: '21st-dev',
    name: '21st.dev',
    owner: '21st.dev',
    category: 'Components',
    url: 'https://21st.dev',
    summary:
      'Community registry of production-tested React + Tailwind components, pricing tables, and navigation patterns.',
    tags: ['registry', 'react', 'tailwind', 'patterns'],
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
    principles: [
      'Standardize component APIs around clean TypeScript props and Tailwind utility composition.',
      'Design pricing and comparison tables with explicit limits and tabular numeric alignment.',
      'Keep interactive states self-contained and accessible via keyboard.',
    ],
    designMd: `# DESIGN.md — 21st.dev

## Composable Registry Patterns
Modular React + Tailwind UI blocks designed for fast assembly and zero runtime overhead.

## Tokens
- Canvas: #0B0B0D
- Surface: #141418
- Elevated: #1D1D22
- Border: #2C2C34
- Ink: #FAFAFA / Muted: #9E9EA9
- Action Orange: #EA580C`,
  },
  {
    id: 'awwwards',
    name: 'awwwards.com',
    owner: 'Awwwards',
    category: 'DESIGN.md',
    url: 'https://www.awwwards.com',
    summary:
      'Reference gallery of jury-awarded editorial grids, bold oversized typography, and disciplined whitespace pacing.',
    tags: ['inspiration', 'editorial', 'grids', 'award-grade'],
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
    principles: [
      'Lead with commanding typographic hierarchy and generous negative space.',
      'Use neutral gallery mats so featured visual work commands 100% of attention.',
      'Maintain crisp, unboxed metadata rows underneath showcase thumbnails.',
    ],
    designMd: `# DESIGN.md — awwwards.com

## Editorial Showcase Gallery
Museum-mat neutral background engineered to let featured interfaces and typography breathe.

## Tokens
- Mat Gray: #E9E9E7
- Surface: #F4F4F2
- Pure Card: #FFFFFF
- Hairline: #D2D2CE
- Charcoal Ink: #222222 / Muted: #6E6E6B`,
  },
  {
    id: 'godly-website',
    name: 'godly.website',
    owner: 'Godly',
    category: '3D/Motion',
    url: 'https://godly.website',
    summary:
      'Curated showcase of kinetic web design, experimental layouts, and high-craft digital product launches.',
    tags: ['inspiration', 'kinetic', 'launches', 'showcase'],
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
    principles: [
      'Prioritize rhythmic pacing between bold hero statements and tight specification grids.',
      'Use crisp kinetic hover states (subtle scale 1.015 or translateY -2px) without disorienting motion.',
      'Keep chrome ultra-minimal so interactive previews occupy center stage.',
    ],
    designMd: `# DESIGN.md — godly.website

## Kinetic Product Showcase
Dark obsidian gallery framing experimental and high-craft product websites.

## Tokens
- Obsidian: #08080A
- Frame: #101014
- Elevated: #18181E
- Border: #24242C
- Text: #F5F5F7 / Muted: #8E8E98
- Amber Highlight: #F59E0B`,
  },
  {
    id: 'inspora-design',
    name: 'inspora.design',
    owner: 'Inspora',
    category: 'DESIGN.md',
    url: 'https://inspora.design',
    summary:
      'Clean visual index of SaaS interfaces, onboarding flows, and modern product design patterns.',
    tags: ['inspiration', 'saas', 'flows', 'patterns'],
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
    principles: [
      'Organize UI references by functional flow (Onboarding, Pricing, Settings, Empty State).',
      'Use quiet light-mode surfaces with crisp 1px borders and deep pine-teal action cues.',
      'Present metadata as clean single-line text without stacked pill clutter.',
    ],
    designMd: `# DESIGN.md — inspora.design

## SaaS Pattern Index
Clean light-mode directory designed for fast pattern comparison and layout clarity.

## Tokens
- Canvas: #F8F9FA
- Card: #FFFFFF
- Tonal Strip: #F1F3F5
- Hairline: #DEE2E6
- Ink: #111315 / Muted: #5C636A
- Pine Accent: #0F766E`,
  },
  {
    id: 'fontinlogo',
    name: 'fontinlogo.com',
    owner: 'FontInLogo',
    category: 'DESIGN.md',
    url: 'https://fontinlogo.com',
    summary:
      'Brand typography reference cataloging wordmark pairings, tracking ratios, and geometric vs. serif identity systems.',
    tags: ['typography', 'wordmarks', 'branding', 'pairing'],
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
    principles: [
      'Treat typography as primary architecture: pair at most 2 intentional type voices + 1 monospace outlier.',
      'Calibrate display tracking (-0.03em) and body line-height (1.6) per typeface weight.',
      'Eliminate ornamental clutter around brand wordmarks.',
    ],
    designMd: `# DESIGN.md — fontinlogo.com

## Typographic Identity System
Specimen-grade dark studio layout showcasing brand wordmarks, optical kerning, and type pairing discipline.

## Tokens
- Specimen Black: #111111
- Plate Surface: #191919
- Elevated: #222222
- Rule: #2E2E2E
- Specimen Ink: #F5F5F5 / Muted: #999999
- Editorial Crimson: #E11D48`,
  },
  {
    id: 'design-recordmee',
    name: 'design.recordmee.com',
    owner: 'Recordmee',
    category: 'DESIGN.md',
    url: 'https://design.recordmee.com',
    summary:
      'Curated design system index highlighting high-craft interface tokens, spacing grids, and Swiss-inspired visual discipline.',
    tags: ['inspiration', 'swiss-grid', 'tokens', 'curation'],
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
    principles: [
      'Enforce Swiss grid discipline: strict column alignment, exposed 1px dividers, and tabular indices.',
      'Keep accent color strictly below 10% of viewport pixels.',
      'Pair concise editorial titles with clean monospace token readouts.',
    ],
    designMd: `# DESIGN.md — design.recordmee.com

## Swiss Token Index
Precision catalog layout pairing exposed hairline grids with amber-gold selection markers.

## Tokens
- Matte Carbon: #0E0E10
- Pane: #16161A
- Elevated: #1F1F24
- Grid Rule: #2A2A32
- Ink: #F4F4F6 / Muted: #9494A0
- Amber Marker: #F59E0B`,
  },
  {
    id: '3d-site-recordmee',
    name: '3d.site.recordmee.com',
    owner: 'Recordmee 3D',
    category: '3D/Motion',
    url: 'https://3d.site.recordmee.com',
    summary:
      'Spatial web showcase indexing WebGL, Three.js, and interactive depth-layered site experiences with clean HUD overlays.',
    tags: ['3d', 'webgl', 'spatial', 'threejs'],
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
    principles: [
      'Keep HUD controls minimal and anchored to perimeter corners so the 3D viewport commands >= 80% of space.',
      'Use hardware-calibrated matte surfaces and realistic directional lighting over neon wireframes.',
      'Provide instant camera/preset controls with smooth damping and reduced-motion fallbacks.',
    ],
    designMd: `# DESIGN.md — 3d.site.recordmee.com

## Spatial Web & HUD System
Minimalist dark viewport framing interactive 3D scenes with disciplined corner HUD controls.

## Tokens
- Spatial Void: #07080C
- HUD Panel: #10121A
- Elevated Control: #181B26
- Hairline: #252A3B
- Ink: #F2F4F8 / Muted: #8D95A8
- Camera Axis Accent: #38BDF8`,
  },
];

export const TARGET_STACKS: TargetStackOption[] = [
  {
    id: 'cloudflare-pages',
    label: 'Cloudflare Pages',
    shortLabel: 'Cloudflare Pages',
    architectureNote:
      'Static React + TypeScript + Vite SPA built to dist/ for zero-cost Cloudflare Pages deployment via GitHub.',
    instructions: [
      'Use React 19 + TypeScript + Vite + Tailwind CSS configured for static build (`npm run build` -> `dist/`).',
      'Zero paid databases or external font CDNs; rely on system sans/mono stacks and local static TypeScript registries.',
      'Persist optional user preferences (favorites, presets) safely in `localStorage` with schema validation.',
    ],
  },
  {
    id: 'supabase-saas',
    label: 'Supabase SaaS',
    shortLabel: 'Supabase SaaS',
    architectureNote:
      'Multi-tenant SaaS architecture backed by Supabase Auth, Postgres Row-Level Security (RLS), and typed client queries.',
    instructions: [
      'Use Supabase Auth + Postgres with strict Row-Level Security (RLS) enabled on every user-owned table.',
      'Keep `SUPABASE_SERVICE_ROLE_KEY` strictly on server/edge functions—never expose service keys in client bundles.',
      'Handle loading, empty, and permission-denied states cleanly in the UI without silent failures.',
    ],
  },
  {
    id: 'stripe-checkout',
    label: 'Stripe Checkout',
    shortLabel: 'Stripe Checkout',
    architectureNote:
      'Server-verified Stripe Checkout + Billing Portal flow with idempotent webhook fulfillment.',
    instructions: [
      'Create Stripe Checkout sessions exclusively via server-side API routes using `STRIPE_SECRET_KEY` from `process.env`.',
      'Verify Stripe webhook signatures (`stripe-signature` header) before granting entitlements or updating plan state.',
      'Keep pricing cards grounded with concrete limits, billing cadence, and clear primary actions.',
    ],
  },
];

export const SECURITY_CHECKLIST: SecurityChecklistOption[] = [
  {
    id: 'sanitize-inputs',
    label: 'Sanitize Inputs & No Raw HTML',
    directive:
      'Sanitize and length-bound all user-entered search queries, filters, and form inputs; never use `dangerouslySetInnerHTML`, `innerHTML`, or `eval()`.',
  },
  {
    id: 'server-secrets',
    label: 'Server-Only Env Vars & Secrets',
    directive:
      'Never hardcode API keys or expose private credentials in client code; read secrets strictly via server-side `process.env` and document placeholders in `.env.example`.',
  },
  {
    id: 'csp-headers',
    label: 'CSP, Frame & Link Hygiene',
    directive:
      'Enforce strict `rel="noopener noreferrer"` on all external links, validate URL protocols (`https://` only), and avoid `window.alert` or unguarded `window.open`.',
  },
  {
    id: 'rls-auth',
    label: 'Server Auth & Access Checks',
    directive:
      'Verify authenticated user ownership and role permissions server-side (or via Postgres RLS) on every mutation and private read—never trust client-sent user IDs.',
  },
  {
    id: 'webhook-sig',
    label: 'Parameterized Queries & Rate Limits',
    directive:
      'Use parameterized queries/ORM bindings exclusively (zero raw SQL string interpolation) and validate request payloads with strict schemas at API boundaries.',
  },
];
