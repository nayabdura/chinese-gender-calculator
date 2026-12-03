# Website Architecture

## Site Map & URL Hierarchy

```mermaid
flowchart TD
    Home["/ (Chinese Gender Calculator)"] --> Chart["/chinese-gender-chart"]
    Home --> Works["/how-it-works"]
    Home --> Age["/lunar-age-calculator"]
    Home --> Cal["/chinese-lunar-calendar"]
    Home --> Acc["/accuracy-and-limitations"]
    Home --> FAQ["/faq"]
    Home --> About["/about"]
    Home --> Contact["/contact"]
    Home --> Privacy["/privacy-policy"]
    Home --> Terms["/terms-and-disclaimer"]
```

## Navigation & Crawl Depth
- **Maximum Click Depth:** Every indexable page is 1 click from the homepage (via header navigation, contextual homepage cards, or footer links).
- **Orphan Pages:** Zero. All 11 routes in `src/app/sitemap.ts` are linked from the header and/or footer.
- **Technical Routes:** `/robots.txt` (`src/app/robots.ts`), `/sitemap.xml` (`src/app/sitemap.ts`), and custom `404` (`src/app/not-found.tsx`).
