# Troops — Design System

> Use this file as the complete visual and implementation brief for extending the `team-troops` block. Read the referenced source before coding; the effect recipes describe which part is unique and how it is assembled.

## Source of truth

**Repository:** [ui-layouts/uilayouts](https://github.com/ui-layouts/uilayouts)

Use the links below; do not search for these paths in the consuming project.

- [`packages/blocks/src/team-section/team-troops.tsx`](https://github.com/ui-layouts/uilayouts/blob/main/packages/blocks/src/team-section/team-troops.tsx) — the canonical block source and the exact effect composition
- [`apps/ui-layout/components/ui/timeline-animation.tsx`](https://github.com/ui-layouts/uilayouts/blob/main/apps/ui-layout/components/ui/timeline-animation.tsx) — the scroll-triggered stagger primitive used to sequence the block

## Required libraries and primitives

- **@/components/ui/timeline-animation** (repository primitive) — the scroll-triggered stagger primitive used to sequence the block. Retrieve it from the linked repository source above; do not look for the alias in the consuming project.
- **motion** (external) — provides the entrance, presence, drag, spring, and layout animation behavior. Install with `pnpm add motion`.

## Design thesis

A portrait grid presents each role and person on the same visual rail.

## Typography

Use a strong team heading, readable names, muted roles, and 10–12px metadata only for tags/status. The source’s concrete type anchors are `text-6xl`, `font-semibold`, `font-spaceGrotesk`, `text-lg`, `text-base`, `text-sm`, `text-4xl`, `tracking-tight`.

## Palette and contrast

Core palette: `bg-white`, `text-[#4B70F5]`, `text-neutral-500`, `text-blue-700`, `text-neutral-600`, `border-white`, `border-black`. Keep the canvas, text, border, and accent roles distinct.

## Composition and rhythm

Reflow equal-width portrait tracks from two columns to three and then five as space allows. Keep the name and role aligned above each portrait.

## Background construction

Use a plain canvas and reserve the blue accent for names and the illustrated callout. Preserve the grayscale portrait hover effect.

## Imagery and iconography

Portraits are the visual core. Preserve deliberate grayscale, crop, overlay, and color-reveal treatment across new people.

## Unique components and signature effects

1. **Graphic monochrome roster.** Use a plain canvas and reserve the blue accent for names and the illustrated callout. Preserve the grayscale portrait hover effect.
   - **Use it for:** making a team feel like a bold collection of profile cards
   - **Implementation:** use the audited GitHub ranges below.

<!-- source-audit:start -->
## Audited source implementation

These linked source ranges contain the block’s highest-signal visual decisions. Treat them as part of its identity and preserve their values, stacking order, and interaction state.

### 1. Depth and glow treatment

[Open the exact implementation (lines 92–98)](https://github.com/ui-layouts/uilayouts/blob/main/packages/blocks/src/team-section/team-troops.tsx#L92-L98) — These exact shadows and blur layers distinguish foreground from atmosphere.
<!-- source-audit:end -->

## Buttons

Actions are compact social/contact controls derived from the accent; give each at least a 44px hit area.

## Motion and interaction states

Use group hover to connect portrait, name and action; also expose equivalent keyboard focus behavior.

## Rules for extending this design

1. Carry the **Graphic monochrome roster** into at least one meaningful focal area; reproduce its layer recipe rather than substituting a generic gradient.
2. Preserve the same responsive hierarchy and provide keyboard-visible focus and reduced-motion behavior.

## Do not

- Do not replace the signature construction with a generic gradient, shadow, card, or animation.
- Do not introduce a competing palette, type system, or image treatment.

## AI implementation instruction

Open the linked source files first. Reuse the applicable unique effect with its exact values and layer order, then extend the same typography, spacing, surfaces, imagery, controls, and responsive behavior into the requested UI. Keep the result accessible and production-ready.
