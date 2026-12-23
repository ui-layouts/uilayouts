# Footer Minimal — Design System

> Use this file as the complete visual and implementation brief for extending the `footer-minimal` block. Read the referenced source before coding; the effect recipes describe which part is unique and how it is assembled.

## Source of truth

**Repository:** [ui-layouts/uilayouts](https://github.com/ui-layouts/uilayouts)

Use the links below; do not search for these paths in the consuming project.

- [`packages/blocks/src/footer-section/footer-minimal.tsx`](https://github.com/ui-layouts/uilayouts/blob/main/packages/blocks/src/footer-section/footer-minimal.tsx) — the canonical block source and the exact effect composition
- [`packages/ui/src/index.tsx`](https://github.com/ui-layouts/uilayouts/blob/main/packages/ui/src/index.tsx) — the open-source workspace UI primitive barrel used by this block

## Required libraries and primitives

- **lucide-react** (external) — provides the line-icon vocabulary used by controls and labels. Install with `pnpm add lucide-react`.
- **@repo/ui** (workspace) — an existing workspace design primitive; reuse it rather than replacing its behavior.

## Design thesis

A compact footer groups brand, navigation, and newsletter signup on one content rail.

## Typography

Use clear link-group headings, compact links and a brand statement sized to the footer’s role; legal text is smallest but readable. The source’s concrete type anchors are `text-sm`, `font-semibold`, `tracking-tight`, `leading-relaxed`, `text-xs`.

## Palette and contrast

Core palette: `text-zinc-600`, `border-border`, `bg-background`, `text-foreground`, `bg-foreground`, `text-muted-foreground`, `bg-muted`, `text-zinc-900`. Keep the canvas, text, border, and accent roles distinct.

## Composition and rhythm

Stack groups on narrow screens. Use a hairline above the legal links and allow the legal row to wrap.

## Background construction

Use the background and border tokens with muted secondary copy, a clear input edge, and a primary icon button.

## Imagery and iconography

Use a wordmark, small brand symbol or restrained background art—never unrelated stock imagery.

## Unique components and signature effects

1. **Centered minimal footer.** Use the background and border tokens with muted secondary copy, a clear input edge, and a primary icon button.
   - **Use it for:** providing a quiet conclusion after visually rich content
   - **Implementation:** use the audited GitHub ranges below.

<!-- source-audit:start -->
## Audited source implementation

These linked source ranges contain the block’s highest-signal visual decisions. Treat them as part of its identity and preserve their values, stacking order, and interaction state.

### 1. Structural border treatment

[Open the exact implementation (lines 4–10)](https://github.com/ui-layouts/uilayouts/blob/main/packages/blocks/src/footer-section/footer-minimal.tsx#L4-L10) — The border placement creates the block’s visual grouping and alignment.

### 2. Structural border treatment

[Open the exact implementation (lines 112–118)](https://github.com/ui-layouts/uilayouts/blob/main/packages/blocks/src/footer-section/footer-minimal.tsx#L112-L118) — The border placement creates the block’s visual grouping and alignment.

### 3. Structural border treatment

[Open the exact implementation (lines 132–138)](https://github.com/ui-layouts/uilayouts/blob/main/packages/blocks/src/footer-section/footer-minimal.tsx#L132-L138) — The border placement creates the block’s visual grouping and alignment.
<!-- source-audit:end -->

## Buttons

Newsletter and final CTAs use the block’s primary contrast; utility/social controls are smaller but retain 44px targets.

## Motion and interaction states

Keep footer motion minimal: link color/underline and button press states are sufficient.

## Rules for extending this design

1. Carry the **Centered minimal footer** into at least one meaningful focal area; reproduce its layer recipe rather than substituting a generic gradient.
2. Preserve the same responsive hierarchy and provide keyboard-visible focus and reduced-motion behavior.

## Do not

- Do not replace the signature construction with a generic gradient, shadow, card, or animation.
- Do not introduce a competing palette, type system, or image treatment.

## AI implementation instruction

Open the linked source files first. Reuse the applicable unique effect with its exact values and layer order, then extend the same typography, spacing, surfaces, imagery, controls, and responsive behavior into the requested UI. Keep the result accessible and production-ready.
