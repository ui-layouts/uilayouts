# Feature Service — Design System

> Use this file as the complete visual and implementation brief for extending the `feature-service` block. Read the referenced source before coding; the effect recipes describe which part is unique and how it is assembled.

## Source of truth

**Repository:** [ui-layouts/uilayouts](https://github.com/ui-layouts/uilayouts)

Use the links below; do not search for these paths in the consuming project.

- [`packages/blocks/src/feature-section/feature-service.tsx`](https://github.com/ui-layouts/uilayouts/blob/main/packages/blocks/src/feature-section/feature-service.tsx) — the canonical block source and the exact effect composition
- [`apps/ui-layout/lib/utils.ts`](https://github.com/ui-layouts/uilayouts/blob/main/apps/ui-layout/lib/utils.ts) — the class-merging utility
- [`packages/shadcn/src/index.tsx`](https://github.com/ui-layouts/uilayouts/blob/main/packages/shadcn/src/index.tsx) — the open-source workspace component barrel used by this block

## Required libraries and primitives

- **lucide-react** (external) — provides the line-icon vocabulary used by controls and labels. Install with `pnpm add lucide-react`.
- **@/lib/utils** (repository primitive) — the class-merging utility. Retrieve it from the linked repository source above; do not look for the alias in the consuming project.
- **@repo/shadcn** (workspace) — an existing workspace design primitive; reuse it rather than replacing its behavior.
- **clsx** (external) — provides an external primitive used by this effect. Install with `pnpm add clsx`.
- **tailwind-merge** (external) — provides an external primitive used by this effect. Install with `pnpm add tailwind-merge`.

## Design thesis

Blue service pedestal defines the identity. The section should feel purposeful and visually specific; new sections should inherit its visual mechanism, not merely its colors.

## Typography

Use a confident section heading, readable slate body copy, and compact uppercase or icon labels inside cards. The source’s concrete type anchors are `font-dmSans`, `text-xs`, `font-bold`, `tracking-widest`, `text-4xl`, `leading-tight`, `text-lg`, `leading-relaxed`, `text-2xl`.

## Palette and contrast

Core palette: `bg-slate-50`, `text-slate-500`, `text-slate-900`, `bg-blue-600`, `bg-blue-700`, `shadow-blue-100`, `border-neutral-200`, `text-white`. Keep the canvas, text, border, and accent roles distinct.

## Composition and rhythm

Build a responsive 1–3 column grid or carousel; vary span only when hierarchy requires it and keep card padding consistent.

## Background construction

Use a bright blue card or CTA as the anchor on a slate-50 field, with stacked blue-100/200 shadows that read like a raised pedestal; use white/20 icon wells.

## Imagery and iconography

Favor product crops, diagrams, or symbolic line icons; each should explain the capability rather than decorate it.

## Unique components and signature effects

1. **Blue service pedestal.** Use a bright blue card or CTA as the anchor on a slate-50 field, with stacked blue-100/200 shadows that read like a raised pedestal; use white/20 icon wells.
   - **Use it for:** making a service offering feel dependable and actionable
   - **Implementation:** use the audited GitHub ranges below.

<!-- source-audit:start -->
## Audited source implementation

These linked source ranges contain the block’s highest-signal visual decisions. Treat them as part of its identity and preserve their values, stacking order, and interaction state.

### 1. Structural border treatment

[Open the exact implementation (lines 13–19)](https://github.com/ui-layouts/uilayouts/blob/main/packages/blocks/src/feature-section/feature-service.tsx#L13-L19) — The border placement creates the block’s visual grouping and alignment.

### 2. Depth and glow treatment

[Open the exact implementation (lines 24–30)](https://github.com/ui-layouts/uilayouts/blob/main/packages/blocks/src/feature-section/feature-service.tsx#L24-L30) — These exact shadows and blur layers distinguish foreground from atmosphere.

### 3. Depth and glow treatment

[Open the exact implementation (lines 63–69)](https://github.com/ui-layouts/uilayouts/blob/main/packages/blocks/src/feature-section/feature-service.tsx#L63-L69) — These exact shadows and blur layers distinguish foreground from atmosphere.
<!-- source-audit:end -->

## Buttons

Primary actions use the accent fill; card-level actions are compact arrows or icon controls and must visibly respond on hover.

## Motion and interaction states

Reveal secondary layers on group hover and keep transforms small so the grid remains stable.

## Rules for extending this design

1. Carry the **Blue service pedestal** into at least one meaningful focal area; reproduce its layer recipe rather than substituting a generic gradient.
2. Preserve the same responsive hierarchy and provide keyboard-visible focus and reduced-motion behavior.

## Do not

- Do not replace the signature construction with a generic gradient, shadow, card, or animation.
- Do not introduce a competing palette, type system, or image treatment.

## AI implementation instruction

Open the linked source files first. Reuse the applicable unique effect with its exact values and layer order, then extend the same typography, spacing, surfaces, imagery, controls, and responsive behavior into the requested UI. Keep the result accessible and production-ready.
