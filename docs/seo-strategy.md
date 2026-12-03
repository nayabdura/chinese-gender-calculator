# SEO Strategy

## Core Principles
1. **Intent Separation:** `/` serves the transactional calculator intent; `/chinese-gender-chart` serves visual chart lookup; `/how-it-works`, `/lunar-age-calculator`, `/chinese-lunar-calendar`, `/accuracy-and-limitations`, and `/faq` capture informational sub-intents.
2. **Server-Rendered Indexable Pages:** All 11 routes are Server Components with `metadataBase`, unique `<title>` (via template), unique `<meta name="description">`, self-referencing `<link rel="canonical">`, Open Graph, and Twitter metadata.
3. **Structured Data (`src/components/JsonLd.tsx`):**
   - `WebSite` & `WebApplication` on `/`
   - `BreadcrumbList` on all subpages
   - `Article` on `/how-it-works` and `/accuracy-and-limitations`
   - `FAQPage` on `/faq`
   - No fake reviews, ratings, or author schemas.
4. **Technical SEO:** Dynamic `app/robots.ts` and `app/sitemap.ts` returning HTTP 200 with valid XML/directives.
