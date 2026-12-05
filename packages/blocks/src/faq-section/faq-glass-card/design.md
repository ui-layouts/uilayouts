# Glass Card — Design System

> Use this file as the complete visual and implementation brief for extending the `faq-glass-card` block. Read the referenced source before coding; the effect recipes describe which part is unique and how it is assembled.

## Source of truth

**Repository:** [ui-layouts/uilayouts](https://github.com/ui-layouts/uilayouts)

Use the links below; do not search for these paths in the consuming project.

- [`packages/blocks/src/faq-section/faq-glass-card.tsx`](https://github.com/ui-layouts/uilayouts/blob/main/packages/blocks/src/faq-section/faq-glass-card.tsx) — the canonical block source and the exact effect composition
- [`apps/ui-layout/components/ui/timeline-animation.tsx`](https://github.com/ui-layouts/uilayouts/blob/main/apps/ui-layout/components/ui/timeline-animation.tsx) — the scroll-triggered stagger primitive used to sequence the block
- [`apps/ui-layout/hooks/use-media-query.tsx`](https://github.com/ui-layouts/uilayouts/blob/main/apps/ui-layout/hooks/use-media-query.tsx) — the breakpoint hook that switches the mobile composition
- [`packages/shadcn/src/index.tsx`](https://github.com/ui-layouts/uilayouts/blob/main/packages/shadcn/src/index.tsx) — the open-source workspace component barrel used by this block

## Required libraries and primitives

- **@repo/shadcn** (workspace) — an existing workspace design primitive; reuse it rather than replacing its behavior.
- **@/components/ui/timeline-animation** (repository primitive) — the scroll-triggered stagger primitive used to sequence the block. Retrieve it from the linked repository source above; do not look for the alias in the consuming project.
- **@/hooks/use-media-query** (repository primitive) — the breakpoint hook that switches the mobile composition. Retrieve it from the linked repository source above; do not look for the alias in the consuming project.
- **motion** (external) — provides the entrance, presence, drag, spring, and layout animation behavior. Install with `pnpm add motion`.

## Design thesis

A photographic stage gives the stacked FAQ panels a translucent surface.

## Typography

Questions are medium/semibold and answers are relaxed body text; category labels remain compact and muted. The source’s concrete type anchors are `text-4xl`, `font-medium`, `font-semibold`, `leading-relaxed`, `text-3xl`, `tracking-tight`, `text-base`, `text-sm`.

## Palette and contrast

Core palette: `text-neutral-900`, `text-white`, `border-white/40`, `bg-white/70`, `border-white/15`, `bg-black/65`, `bg-white/20`, `text-slate-900`. Keep the canvas, text, border, and accent roles distinct.

## Composition and rhythm

Use consistent question heights, short gaps, and full-width rows. Align the answer inset with the question label.

## Background construction

Use a single glass layer per item, with strong foreground contrast and increased fill opacity over busy parts of the photograph.

## Imagery and iconography

Use preview/product imagery when it clarifies answers; decorative scenery must remain behind a contrast layer.

## Unique components and signature effects

1. **Landscape glass accordion.** Use a single glass layer per item, with strong foreground contrast and increased fill opacity over busy parts of the photograph.
   - **Use it for:** keeping questions readable while preserving an atmospheric backdrop
   - **Implementation:** use the audited GitHub ranges below.

<!-- source-audit:start -->
## Audited source implementation

These linked source ranges contain the block’s highest-signal visual decisions. Treat them as part of its identity and preserve their values, stacking order, and interaction state.

### 1. Source-specific visual behavior

[Open the exact implementation (lines 90–96)](https://github.com/ui-layouts/uilayouts/blob/main/packages/blocks/src/faq-section/faq-glass-card.tsx#L90-L96) — This source fragment contains a high-signal visual or interaction decision unique to the block.

### 2. Translucent glass layer

[Open the exact implementation (lines 98–106)](https://github.com/ui-layouts/uilayouts/blob/main/packages/blocks/src/faq-section/faq-glass-card.tsx#L98-L106) — Blur, transparency, border, and stacking work together as one glass treatment.
<!-- source-audit:end -->

## Buttons

Use CTA styling only outside accordion rows; the entire question header is the disclosure button with visible focus.

## Motion and interaction states

Rotate plus/chevron indicators and reveal answer height/opacity; preserve keyboard controls and reduced-motion behavior.

## Rules for extending this design

1. Carry the **Landscape glass accordion** into at least one meaningful focal area; reproduce its layer recipe rather than substituting a generic gradient.
2. Preserve the same responsive hierarchy and provide keyboard-visible focus and reduced-motion behavior.

## Do not

- Do not replace the signature construction with a generic gradient, shadow, card, or animation.
- Do not introduce a competing palette, type system, or image treatment.

## AI implementation instruction

Open the linked source files first. Reuse the applicable unique effect with its exact values and layer order, then extend the same typography, spacing, surfaces, imagery, controls, and responsive behavior into the requested UI. Keep the result accessible and production-ready.
