# Design: Happy Yatraa

The locked system. Every Hallmark run reads this first and pages share it. Change it on purpose; the file is the rule.

## System
- Genre: editorial
- Shape of the first page: Photographic (adapted from draw 1f080a)
- Theme: Editorial (deal 1/3, seed ai-powered-travel-destination-discovery-3cf1·b87c6b53·2026-11-29·r0)
- Axes: light/display-condensed/chromatic-green · posture: restrained · modes: light+dark

## Tokens
`tokens.css` is the source of truth. The roles:
```css
:root {
  --color-paper: oklch(97% 0.007 86);  --color-paper-2: oklch(94% 0.010 86);  --color-paper-3: oklch(91% 0.012 84);
  --color-ink: oklch(16% 0.012 280);  --color-ink-2: oklch(29% 0.011 280);  --color-muted: oklch(48% 0.010 75);  --color-rule: oklch(85% 0.009 85);  --color-rule-2: oklch(64% 0.010 80);
  --color-accent: oklch(49% 0.130 152);  --color-accent-ink: oklch(98% 0.005 88);  --color-focus: oklch(52% 0.135 152);
  --font-display: "Bricolage Grotesque", ui-sans-serif, sans-serif;  --font-body: "Source Serif 4", ui-serif, Georgia, serif;
  --radius-card: 0px;  --radius-pill: 0px;  --rule-hair: 1px;  --rule-heavy: 4px;  --shadow-card: none;
}
```
The spacing scale, the type scale, the easings, the durations, and derived `.dark` / `[data-mode="dark"]` tokens live in `frontend/src/tokens.css`.

## Controls
- Primary: `--color-ink` background with `--color-paper` text · square (`0px` radius) · `48px` height (`36px`–`40px` in app screens)
- Secondary: transparent with `1px` `--color-ink` or `--color-rule-2` border · square (`0px` radius) · same height
- Accent (`--color-accent` printer's green): reserved strictly as a signal (< 5% of viewport) for focus rings, active tags, and link hover underlines.

## Motion
- Character: state-only (`--dur-micro` 120ms, `--dur-short` 220ms, `--ease-out`); no decorative scroll reveals or spatial hover lifts on photographs; under `prefers-reduced-motion: reduce` all motion collapses immediately.

## Exports
`frontend/src/tokens.css` and `frontend/src/index.css` (Tailwind v4 `@theme static` + shadcn/ui variable mapping, with `--color-signal` and `--color-ink-muted` aliasing Hallmark's accent and muted ink to prevent collision with shadcn's `--color-accent` and `--color-muted` surface tokens).
