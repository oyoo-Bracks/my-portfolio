# Design system

## Direction

The portfolio follows a Technical Editorial direction: a restrained dark canvas, clear typographic hierarchy, and project evidence presented with the directness of an engineer's working record. The visual identity should support hiring managers and collaborators evaluating real work, not compete with it.

Keep the composition calm and purposeful. Use left-aligned headings, minimal decoration, and avoid generic SaaS card patterns, excessive gradients, purple accents, and glow effects. Preserve the existing portfolio content and behavior.

## Typography

- **Geist Sans** is the primary face for headings, body copy, navigation, and interface text.
- **Geist Mono** is reserved for code, technical values, and other genuinely fixed-width content.
- Use weight, size, and line length to establish hierarchy. Keep paragraphs readable and avoid unnecessary all-caps labels or decorative type treatments.

Both fonts are loaded through `next/font` in the root layout and exposed as CSS variables.

## Color palette

The selected `alternative` theme is the default. The `primary` theme remains available.

| Token | Selected alternative | Primary |
| --- | --- | --- |
| Background | `#202734` | `#0F1C38` |
| Surface | `#36415A` | `#0B4352` |
| Elevated surface | `#46536B` | `#155563` |
| Primary text | `#F1F5EB` | `#F2F5F4` |
| Secondary text | `#D6E0CC` | `#B8C8CB` |
| Accent | `#B7D894` | `#157A7A` |
| Secondary accent | `#E0F8C7` | `#FA932C` |
| Border | `#536078` | `#285363` |
| Focus | `#E0F8C7` | `#6FA6A5` |
| Disabled surface | `#293548` | `#152B46` |
| Disabled text | `#9DAF89` | `#B8C8CB` |

Use the sage accent for meaningful emphasis and interaction, not as a broad decorative wash. Keep text and controls distinguishable against their surfaces.

## Spacing and layout

- Use the existing Tailwind spacing scale; keep related controls and text compact, with clearer separation between sections.
- Align headings and content to a consistent left edge rather than centering editorial content.
- Keep reading measures comfortable and let content determine vertical rhythm.
- Use responsive spacing and widths so the same hierarchy remains legible on narrow screens without horizontal overflow.

## Components

- Prefer simple, reusable components that present one clear purpose.
- Use surfaces and borders to distinguish actual content groups or interaction states, not to turn every element into a card.
- Preserve existing navigation, project links, contact actions, and screenshot-carousel behavior.
- Keep interactive states visible, including keyboard focus and disabled states.
- Motion should be restrained, purposeful, and respect reduced-motion preferences.

## Responsive behavior

- Start with a readable single-column flow on small screens; expand layout only when the viewport supports it.
- Allow text and controls to wrap naturally and maintain usable touch targets.
- Keep project content, actions, and media usable at mobile widths as well as desktop widths.
- Test key breakpoints for overflow, legibility, focus visibility, and operable controls.
