# Tabbed Explorer FAQ — Design System

> Use this file as the complete visual and implementation brief for extending the `faq-tabbed-explorer` block. Read the referenced source before coding; the effect recipes describe which part is unique and how it is assembled.

## Source of truth

**Repository:** [ui-layouts/uilayouts](https://github.com/ui-layouts/uilayouts)

Use the links below; do not search for these paths in the consuming project.

- [`packages/blocks/src/faq-section/faq-tabbed-explorer.tsx`](https://github.com/ui-layouts/uilayouts/blob/main/packages/blocks/src/faq-section/faq-tabbed-explorer.tsx) — the canonical block source and the exact effect composition
- [`apps/ui-layout/lib/utils.ts`](https://github.com/ui-layouts/uilayouts/blob/main/apps/ui-layout/lib/utils.ts) — the class-merging utility
- [`packages/shadcn/src/index.tsx`](https://github.com/ui-layouts/uilayouts/blob/main/packages/shadcn/src/index.tsx) — the open-source workspace component barrel used by this block

## Required libraries and primitives

- **@repo/shadcn** (workspace) — an existing workspace design primitive; reuse it rather than replacing its behavior.
- **lucide-react** (external) — provides the line-icon vocabulary used by controls and labels. Install with `pnpm add lucide-react`.
- **@/lib/utils** (repository primitive) — the class-merging utility. Retrieve it from the linked repository source above; do not look for the alias in the consuming project.
- **clsx** (external) — provides an external primitive used by this effect. Install with `pnpm add clsx`.
- **tailwind-merge** (external) — provides an external primitive used by this effect. Install with `pnpm add tailwind-merge`.

## Design thesis

A quiet two-pane knowledge base gives categories and question rows separate working areas.

## Typography

Questions are medium/semibold and answers are relaxed body text; category labels remain compact and muted. The source’s concrete type anchors are `text-sm`, `font-semibold`, `font-medium`, `text-2xl`, `text-xs`, `tracking-tight`.

## Palette and contrast

Core palette: `bg-background`, `text-foreground`, `border-border`, `bg-card`, `bg-muted/50`, `text-muted-foreground`, `bg-primary/10`, `bg-muted`. Keep the canvas, text, border, and accent roles distinct.

## Composition and rhythm

Use a compact sidebar on desktop and a two-column category grid above the questions on narrow screens. Use even-height, ruled disclosure rows.

## Background construction

Use a muted sidebar, a card surface for answers, and a subtle tint to identify the category with aria-pressed set to true.

## Imagery and iconography

Use preview/product imagery when it clarifies answers; decorative scenery must remain behind a contrast layer.

## Unique components and signature effects

1. **Topic explorer.** Use a muted sidebar, a card surface for answers, and a subtle tint to identify the category with aria-pressed set to true.
   - **Use it for:** browsing a large FAQ by topic
   - **Implementation:** use the audited GitHub ranges below.

<!-- source-audit:start -->
## Audited source implementation

These linked source ranges contain the block’s highest-signal visual decisions. Treat them as part of its identity and preserve their values, stacking order, and interaction state.

### 1. Structural border treatment

[Open the exact implementation (lines 181–188)](https://github.com/ui-layouts/uilayouts/blob/main/packages/blocks/src/faq-section/faq-tabbed-explorer.tsx#L181-L188) — The border placement creates the block’s visual grouping and alignment.

### 2. Source-specific visual behavior

[Open the exact implementation (lines 197–203)](https://github.com/ui-layouts/uilayouts/blob/main/packages/blocks/src/faq-section/faq-tabbed-explorer.tsx#L197-L203) — This source fragment contains a high-signal visual or interaction decision unique to the block.

### 3. Structural border treatment

[Open the exact implementation (lines 217–224)](https://github.com/ui-layouts/uilayouts/blob/main/packages/blocks/src/faq-section/faq-tabbed-explorer.tsx#L217-L224) — The border placement creates the block’s visual grouping and alignment.
<!-- source-audit:end -->

## Buttons

Use CTA styling only outside accordion rows; the entire question header is the disclosure button with visible focus.

## Motion and interaction states

Rotate plus/chevron indicators and reveal answer height/opacity; preserve keyboard controls and reduced-motion behavior.

## Rules for extending this design

1. Carry the **Topic explorer** into at least one meaningful focal area; reproduce its layer recipe rather than substituting a generic gradient.
2. Preserve the same responsive hierarchy and provide keyboard-visible focus and reduced-motion behavior.

## Do not

- Do not replace the signature construction with a generic gradient, shadow, card, or animation.
- Do not introduce a competing palette, type system, or image treatment.

## AI implementation instruction

Open the linked source files first. Reuse the applicable unique effect with its exact values and layer order, then extend the same typography, spacing, surfaces, imagery, controls, and responsive behavior into the requested UI. Keep the result accessible and production-ready.
