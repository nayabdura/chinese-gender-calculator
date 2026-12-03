# Image & Graphic Strategy

## 1. Visual Direction
All imagery supports the **LunarNest** warm editorial aesthetic (ivory `#FBF9F5`, terracotta `#B44332`, sage `#2E6F5E`, charcoal `#1C1917`). We avoid generic stock photos, fake ultrasound images, fake charts with illegible text, or misleading medical imagery.

## 2. Planned Visual Assets

| Asset | Placement | Dimensions / Aspect | Format | Alt Text Strategy |
|---|---|---|---|---|
| `hero-lunar-phases.png` | Homepage subtle editorial accent / OG image base | `16:9` (1344×768) | WebP / PNG via `next/image` | Descriptive alt: *"Minimalist editorial illustration of lunar phases and botanical motifs on warm ivory paper"* |
| `lunar-calendar-illustration.png` | `/chinese-lunar-calendar` & `/how-it-works` | `16:9` (1344×768) | WebP / PNG via `next/image` | Descriptive alt: *"Traditional lunisolar calendar illustration showing waxing and waning moon phases"* |
| `icon-mark.svg` | Header & Footer brand mark | `32×32` | Inline SVG | Decorative (`aria-hidden="true"`) paired with brand text |
| **Interactive 18–45 Chart** | `/chinese-gender-chart` & `/` | Responsive HTML Table | Semantic HTML + CSS | Screen-reader accessible `<table>` (never a static image!) |

## 3. Image Generation Prompts

### Prompt 1 — Hero Editorial Illustration (`hero-lunar-phases.png`)
- **Subject & Action:** Minimalist editorial illustration of crescent and full moon phases arranged in a delicate arc above subtle botanical plum-blossom branches.
- **Composition & Negative Space:** Wide 16:9 framing with generous clean warm-ivory negative space on the left and center so layout remains airy.
- **Lighting & Materials:** Soft natural daylight on textured cotton rag paper, fine-line ink and muted watercolor wash.
- **Color Palette:** Warm ivory `#FBF9F5`, muted terracotta `#B44332`, sage jade `#2E6F5E`, warm gold `#B48332`, charcoal `#1C1917`.
- **Aspect Ratio:** `16:9`
- **Exclusions:** No embedded text, no numbers, no watermarks, no 3D floating icons, no people or babies.

### Prompt 2 — Lunar Calendar Illustration (`lunar-calendar-illustration.png`)
- **Subject & Action:** Calm editorial flat-lay style illustration of a brass astrolabe ring, lunar phase dial, and rice paper scroll.
- **Composition & Negative Space:** Balanced horizontal composition with clean margins.
- **Lighting & Materials:** Soft studio daylight, matte paper texture, brushed brass.
- **Color Palette:** Warm ivory `#FBF9F5`, brushed gold `#B48332`, sage `#2E6F5E`, charcoal `#1C1917`.
- **Aspect Ratio:** `16:9`
- **Exclusions:** No embedded text, no readable characters or fake charts, no watermarks.

## 4. Optimization Rules
- Serve all raster images via `next/image` with explicit `width`, `height`, and `sizes` to prevent Cumulative Layout Shift (CLS).
- Set `priority` only on above-the-fold hero imagery if rendered above the fold; lazy-load below-the-fold educational visuals.
- Provide clean fallback (inline SVG lunar phase graphic) if image generation is unavailable.
