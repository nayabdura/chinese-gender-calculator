# Performance Report

## Measured & Architectural Characteristics
- **Zero Heavy Calendar Dependencies:** Chinese lunisolar conversion uses native ECMAScript `Intl.DateTimeFormat('en-u-ca-chinese')` (~0 KB bundle overhead) instead of large third-party calendar tables.
- **Server-First Rendering:** 10 of 11 content routes are statically prerendered (`○ Static`) at build time via Next.js App Router; `/chinese-gender-chart` is server-rendered on demand (`ƒ Dynamic`) to support `?age=&month=` query highlighting.
- **Font Optimization:** `Cormorant Garamond` and `Plus Jakarta Sans` are loaded via `next/font/google` with `display: "swap"` to minimize CLS.
- **Image Optimization:** Custom `16:9` assets served via `next/image` with explicit `width`, `height`, `sizes`, and `avif`/`webp` format negotiation enabled in `next.config.ts`.
- **Not Measured:** Automated Lighthouse / Core Web Vitals (LCP, INP, CLS) scores were **NOT TESTED** because Chrome DevTools / Lighthouse CLI was not executed against a live public deployment.
