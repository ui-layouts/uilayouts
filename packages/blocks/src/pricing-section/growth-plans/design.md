# Growth Plans — Design System

> Use this file as the complete visual and implementation brief for extending the `growth-plans` block. Read the referenced source before coding; the effect recipes describe which part is unique and how it is assembled.

## Source of truth

**Repository:** [ui-layouts/uilayouts](https://github.com/ui-layouts/uilayouts)

Use the links below; do not search for these paths in the consuming project.

- [`packages/blocks/src/pricing-section/growth-plans.tsx`](https://github.com/ui-layouts/uilayouts/blob/main/packages/blocks/src/pricing-section/growth-plans.tsx) — the canonical block source and the exact effect composition
- [`apps/ui-layout/lib/utils.ts`](https://github.com/ui-layouts/uilayouts/blob/main/apps/ui-layout/lib/utils.ts) — the class-merging utility
- [`packages/shadcn/src/index.tsx`](https://github.com/ui-layouts/uilayouts/blob/main/packages/shadcn/src/index.tsx) — the open-source workspace component barrel used by this block
- [`packages/ui/src/index.tsx`](https://github.com/ui-layouts/uilayouts/blob/main/packages/ui/src/index.tsx) — the open-source workspace UI primitive barrel used by this block

## Required libraries and primitives

- **lucide-react** (external) — provides the line-icon vocabulary used by controls and labels. Install with `pnpm add lucide-react`.
- **motion** (external) — provides the entrance, presence, drag, spring, and layout animation behavior. Install with `pnpm add motion`.
- **@number-flow/react** (external) — animates changing numeric price and metric values. Install with `pnpm add @number-flow/react`.
- **@repo/ui/shadcn** (workspace) — an existing workspace design primitive; reuse it rather than replacing its behavior.
- **@/lib/utils** (repository primitive) — the class-merging utility. Retrieve it from the linked repository source above; do not look for the alias in the consuming project.
- **@repo/shadcn** (workspace) — an existing workspace design primitive; reuse it rather than replacing its behavior.
- **clsx** (external) — provides an external primitive used by this effect. Install with `pnpm add clsx`.
- **tailwind-merge** (external) — provides an external primitive used by this effect. Install with `pnpm add tailwind-merge`.

## Design thesis

Three equal-width plans compare price and features. The featured plan uses an accent edge and the primary action.

## Typography

Prices use large tabular figures; plan names are medium weight, descriptions muted, and feature lists compact. The source’s concrete type anchors are `text-4xl`, `font-semibold`, `tracking-tight`, `text-sm`, `font-medium`, `text-lg`, `text-3xl`, `text-xs`.

## Palette and contrast

Core palette: `bg-background`, `text-foreground`, `text-muted-foreground`, `border-border`, `bg-muted/50`, `text-blue-700`, `text-blue-300`, `bg-card`. Keep the canvas, text, border, and accent roles distinct.

## Composition and rhythm

Align all plan names, figures, buttons, and features. Keep the billing control above the comparison and stack cards on narrow screens.

## Background construction

Use one border on each card with an accent border on the featured plan. A quieter billing surface groups the labels and switch.

## Imagery and iconography

Use tiny product icons or abstract glow only; never distract from price, billing period and included features.

## Unique components and signature effects

1. **Featured pricing tier.** Use one border on each card with an accent border on the featured plan. A quieter billing surface groups the labels and switch.
   - **Use it for:** making the featured plan clear while keeping prices aligned
   - **Implementation:** use the audited GitHub ranges below.

<!-- source-audit:start -->
## Audited source implementation

These linked source ranges contain the block’s highest-signal visual decisions. Treat them as part of its identity and preserve their values, stacking order, and interaction state.

### 1. Structural border treatment

[Open the exact implementation (lines 102–108)](https://github.com/ui-layouts/uilayouts/blob/main/packages/blocks/src/pricing-section/growth-plans.tsx#L102-L108) — The border placement creates the block’s visual grouping and alignment.

### 2. Structural border treatment

[Open the exact implementation (lines 109–116)](https://github.com/ui-layouts/uilayouts/blob/main/packages/blocks/src/pricing-section/growth-plans.tsx#L109-L116) — The border placement creates the block’s visual grouping and alignment.

### 3. Structural border treatment

[Open the exact implementation (lines 127–133)](https://github.com/ui-layouts/uilayouts/blob/main/packages/blocks/src/pricing-section/growth-plans.tsx#L127-L133) — The border placement creates the block’s visual grouping and alignment.
<!-- source-audit:end -->

## Buttons

Use full-width, high-contrast CTAs with real press feedback; featured plans own the accent while secondary plans stay neutral.

## Motion and interaction states

Animate numeric billing changes and press states; avoid gratuitous card movement that harms comparison.

## Rules for extending this design

1. Carry the **Featured pricing tier** into at least one meaningful focal area; reproduce its layer recipe rather than substituting a generic gradient.
2. Preserve the same responsive hierarchy and provide keyboard-visible focus and reduced-motion behavior.

## Do not

- Do not replace the signature construction with a generic gradient, shadow, card, or animation.
- Do not introduce a competing palette, type system, or image treatment.

## AI implementation instruction

Open the linked source files first. Reuse the applicable unique effect with its exact values and layer order, then extend the same typography, spacing, surfaces, imagery, controls, and responsive behavior into the requested UI. Keep the result accessible and production-ready.
