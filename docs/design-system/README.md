# AQENLY Design System — direction 1.0

**Status:** visual direction approved; design tokens and component specification are the next design deliverable.

## Brand

- Product name: AQENLY
- Category: Learning Intelligence Platform
- Tagline: Intelligence That Evolves.

## Visual palette

| Token | Hex | Intended role |
|---|---|---|
| Midnight Navy | #10172A | Primary dark foundation |
| Graphite | #242B3A | Elevated surfaces and dark neutrals |
| Electric Blue | #536BFF | Primary interactive accent |
| Tech Cyan | #00D4FF | Secondary highlight and intelligence signal |
| Ice White | #F3F6FC | Light surfaces |
| Silver | #A9B3C5 | Secondary text and neutral detail |
| Violet | Pending | Restrained accent; exact value must pass contrast testing |

Do not use color as the only carrier of meaning. Validate contrast in light and dark themes.

## Typography

- Inter: primary interface typography.
- Montserrat: optional institutional/display use where hierarchy benefits.

## Experience principles

- Premium, technological, calm, and focused.
- Dashboard emphasizes active goals, next best action, plan, progress, deadlines, and Assistant.
- Shared component language across all Workspaces.
- Workspace accents may aid orientation but must not create five unrelated visual products.
- Responsive layouts for mobile, tablet, and desktop.
- Portuguese and English foundations.
- Target WCAG 2.2 AA; verify contrast, focus, keyboard navigation, semantics, motion, and screen-reader behavior.
- Respect reduced-motion preferences; never communicate state through color alone.
- Every critical workflow defines loading, empty, error, retry, offline, denied and success states.

## Token specification still required

Define and document:
- semantic color tokens for light/dark themes, status, surfaces, borders, text and focus;
- typography scale, line heights, weights and responsive behavior;
- spacing, container widths, grid, breakpoints and density;
- radii, elevation, borders, shadows, overlays and z-index layers;
- motion durations/easing and reduced-motion variants;
- focus rings, disabled states, validation and error semantics.

## Component specification still required

Specify anatomy, variants, states, responsive behavior, keyboard behavior and accessibility acceptance for:
- application shell, navigation, Workspace switcher and account menu;
- dashboard, goal cards, next-action panel, progress and readiness visualizations;
- forms, date/time controls, tables, filters, dialogs, drawers and notifications;
- question/answer, rubric, explanation, source/provenance and confidence patterns;
- document upload, extraction review, job status, page viewer and correction;
- study session, timer, revision queue, error notebook and plan editor;
- Assistant conversation, citations, tool proposal, confirmation and action history.

## Design validation

The design system is not complete until:
- tokens render in both themes with contrast evidence;
- critical components pass keyboard and screen-reader checks;
- mobile, tablet and desktop prototypes use realistic content density;
- all five Workspaces share the same interaction grammar;
- usability tests validate core task completion, not just visual preference.

Do not finalize a component based only on a static mockup.
