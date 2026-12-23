# Feature Bento — Design System

> Use this file as the complete visual and implementation brief for extending the `feature-bento` block. Read the referenced source before coding; the effect recipes describe which part is unique and how it is assembled.

## Source of truth

**Repository:** [ui-layouts/uilayouts](https://github.com/ui-layouts/uilayouts)

Use the links below; do not search for these paths in the consuming project.

- [`packages/blocks/src/feature-section/feature-bento.tsx`](https://github.com/ui-layouts/uilayouts/blob/main/packages/blocks/src/feature-section/feature-bento.tsx) — the canonical block source and the exact effect composition

## Required libraries and primitives

- **lucide-react** (external) — provides the line-icon vocabulary used by controls and labels. Install with `pnpm add lucide-react`.

## Design thesis

A photographic lead tile explains the product. Supporting features and metrics share a consistent grid.

## Typography

Use a confident section heading, readable slate body copy, and compact sentence-case labels inside cards. The source’s concrete type anchors are `text-sm`, `font-medium`, `text-5xl`, `tracking-tight`, `text-4xl`, `font-semibold`, `text-base`, `text-xl`.

## Palette and contrast

Core palette: `bg-background`, `text-foreground`, `bg-slate-950`, `text-white`, `from-slate-950`, `via-slate-950/60`, `text-slate-200`, `border-border`. Keep the canvas, text, border, and accent roles distinct.

## Composition and rhythm

Use a 2-column lead tile beside two smaller cards on desktop and stack all three on narrow screens. Align the metrics in one ruled strip.

## Background construction

Use a dark photographic lead tile with one gradient behind the copy. Give supporting cards semantic surfaces, one border, and restrained blue icons.

## Imagery and iconography

Favor product crops, diagrams, or symbolic line icons; each should explain the capability rather than decorate it.

## Unique components and signature effects

1. **Photographic bento.** Use a dark photographic lead tile with one gradient behind the copy. Give supporting cards semantic surfaces, one border, and restrained blue icons.
   - **Use it for:** pairing a lead feature with supporting details and comparable metrics
   - **Implementation:** use the audited GitHub ranges below.

<!-- source-audit:start -->
## Audited source implementation

These linked source ranges contain the block’s highest-signal visual decisions. Treat them as part of its identity and preserve their values, stacking order, and interaction state.

### 1. Source-specific visual behavior

[Open the exact implementation (lines 13–21)](https://github.com/ui-layouts/uilayouts/blob/main/packages/blocks/src/feature-section/feature-bento.tsx#L13-L21) — This source fragment contains a high-signal visual or interaction decision unique to the block.

### 2. Structural border treatment

[Open the exact implementation (lines 28–34)](https://github.com/ui-layouts/uilayouts/blob/main/packages/blocks/src/feature-section/feature-bento.tsx#L28-L34) — The border placement creates the block’s visual grouping and alignment.

### 3. Structural border treatment

[Open the exact implementation (lines 36–42)](https://github.com/ui-layouts/uilayouts/blob/main/packages/blocks/src/feature-section/feature-bento.tsx#L36-L42) — The border placement creates the block’s visual grouping and alignment.
<!-- source-audit:end -->

## Buttons

Primary actions use the accent fill; card-level actions are compact arrows or icon controls and must visibly respond on hover.

## Motion and interaction states

Reveal secondary layers on group hover and keep transforms small so the grid remains stable.

## Rules for extending this design

1. Carry the **Photographic bento** into at least one meaningful focal area; reproduce its layer recipe rather than substituting a generic gradient.
2. Preserve the same responsive hierarchy and provide keyboard-visible focus and reduced-motion behavior.

## Do not

- Do not replace the signature construction with a generic gradient, shadow, card, or animation.
- Do not introduce a competing palette, type system, or image treatment.

## AI implementation instruction

Open the linked source files first. Reuse the applicable unique effect with its exact values and layer order, then extend the same typography, spacing, surfaces, imagery, controls, and responsive behavior into the requested UI. Keep the result accessible and production-ready.
