# Stats Minimal — Design System

> Use this file as the complete visual and implementation brief for extending the `stats-minimal` block. Read the referenced source before coding; the effect recipes describe which part is unique and how it is assembled.

## Source of truth

**Repository:** [ui-layouts/uilayouts](https://github.com/ui-layouts/uilayouts)

Use the links below; do not search for these paths in the consuming project.

- [`packages/blocks/src/stats-section/stats-minimal.tsx`](https://github.com/ui-layouts/uilayouts/blob/main/packages/blocks/src/stats-section/stats-minimal.tsx) — the canonical block source and the exact effect composition

## Required libraries and primitives

- No effect library is required. The effect is built directly in the canonical block with React and CSS/Tailwind.

## Design thesis

A ruled grid lets the four metrics carry the section.

## Typography

Numbers are the display typography; labels remain compact and muted, with descriptions clearly subordinate. The source’s concrete type anchors are `text-3xl`, `tracking-tight`, `font-medium`, `text-sm`, `font-semibold`, `tabular-nums`, `text-4xl`.

## Palette and contrast

Core palette: `bg-background`, `text-foreground`, `border-border`, `bg-border`, `bg-card`, `text-muted-foreground`. Keep the canvas, text, border, and accent roles distinct.

## Composition and rhythm

Use four equal cells on desktop and two on narrow screens. Present label and value with a description list and align the values with tabular figures.

## Background construction

Use a one-pixel grid gap filled with the border color to draw the shared seams. Give each cell the card surface.

## Imagery and iconography

Prefer charts, sparklines and abstract data marks over stock photography; icons remain secondary to figures.

## Unique components and signature effects

1. **Quiet ruled metrics.** Use a one-pixel grid gap filled with the border color to draw the shared seams. Give each cell the card surface.
   - **Use it for:** supporting content where statistics should inform rather than dominate
   - **Implementation:** use the audited GitHub ranges below.

<!-- source-audit:start -->
## Audited source implementation

These linked source ranges contain the block’s highest-signal visual decisions. Treat them as part of its identity and preserve their values, stacking order, and interaction state.

### 1. Structural border treatment

[Open the exact implementation (lines 10–16)](https://github.com/ui-layouts/uilayouts/blob/main/packages/blocks/src/stats-section/stats-minimal.tsx#L10-L16) — The border placement creates the block’s visual grouping and alignment.
<!-- source-audit:end -->

## Buttons

Use buttons only for drill-down or a final CTA; style them as a continuation of the surrounding surface.

## Motion and interaction states

Animate values once on entry and make hover effects explanatory, not celebratory.

## Rules for extending this design

1. Carry the **Quiet ruled metrics** into at least one meaningful focal area; reproduce its layer recipe rather than substituting a generic gradient.
2. Preserve the same responsive hierarchy and provide keyboard-visible focus and reduced-motion behavior.

## Do not

- Do not replace the signature construction with a generic gradient, shadow, card, or animation.
- Do not introduce a competing palette, type system, or image treatment.

## AI implementation instruction

Open the linked source files first. Reuse the applicable unique effect with its exact values and layer order, then extend the same typography, spacing, surfaces, imagery, controls, and responsive behavior into the requested UI. Keep the result accessible and production-ready.
