# Design System

## Aesthetic Direction
**Warm Editorial & Heritage Minimalism** — calm, legible, ad-free, and free of generic SaaS gradients or emoji-based UI.

## Color Tokens (`src/app/globals.css`)
| Token | Value | Role |
|---|---|---|
| `--bg-canvas` | `#FBF9F5` | Primary warm ivory page background |
| `--bg-surface` | `#FFFFFF` | Calculator & content card surfaces |
| `--bg-subtle` | `#F3EDE2` | Table headers, disclaimer bands, footer |
| `--text-primary` | `#1C1917` | Primary charcoal ink |
| `--text-secondary` | `#44403C` | Body prose |
| `--accent-primary` | `#B44332` | Heritage terracotta CTA & active states |
| `--boy-fg` / `--boy-bg` | `#1D5749` / `#E7F3EF` | Boy prediction & chart cells |
| `--girl-fg` / `--girl-bg` | `#8C3754` / `#F8EAF0` | Girl prediction & chart cells |

## Typography
- **Display / Headings:** `Cormorant Garamond` (`--font-serif`)
- **UI & Body:** `Plus Jakarta Sans` (`--font-sans`)
- **Numeric Discipline:** `.tabular-nums` applied to all dates, ages, and chart headers.

## Accessibility & Component Rules
- Visible `2px` `:focus-visible` outlines (`#B44332`).
- `aria-invalid` synchronized on form inputs with descriptive inline errors.
- `aria-live="polite"` on the calculator result region.
- Semantic `<table>` with `<caption>`, `scope="col"`, `scope="row"`, and keyboard-scrollable `.table-wrapper`.
