# Testing & QA Report

## 1. Automated Unit Tests (`Vitest`)
- **Command:** `npm test` (`vitest run`)
- **Result:** **PASS** — `1 passed (1)` test file, `9 passed (9)` tests (`src/lib/__tests__/lunar-calculator.test.ts`).
- **Coverage:**
  - Qinggongtu matrix completeness (ages 18–45, 12 months each) and boundary lookups (`17`, `46` -> `null`).
  - Chinese New Year boundary conversion (`2025-01-28` -> lunar year 2024 vs `2025-01-29` -> lunar year 2025).
  - Leap 6th month detection in 2025 (`2025-08-01` -> `isLeapMonth: true`, day 8).
  - *Xu Sui* lunar age (+2 years over Western age when born before CNY).
  - `same_month` vs `split_15th` leap month rules.
  - EDD (`-266` days) and LMP (`+14` days) conception date derivation.
  - Invalid date, future DOB, and out-of-range (<18 / >45) validation.

## 2. TypeScript & Production Build
- **Command:** `npx tsc --noEmit` -> **PASS** (0 errors).
- **Command:** `npm run build` -> **PASS** (Next.js 16.5.0 Turbopack, 15 routes built).

## 3. Playwright Browser QA (`qa/qa-results.json`)
- **Routes Tested:** All 11 indexable routes returned HTTP `200`, 1 `<h1>`, unique `<title>`, `<meta name="description">`, `<link rel="canonical">`, and `JSON-LD`.
- **Technical Routes:** `/robots.txt` (`200`), `/sitemap.xml` (`200`), `/nonexistent-page-xyz` (`404`).
- **Interactive Flows:** Initial calculation, Due Date mode switch, out-of-range error handling, and Reset all **PASS**.
- **Responsive Viewports:** `1440x900`, `768x1024`, and `375x812` all recorded `scrollWidth <= clientWidth` (zero horizontal overflow). Screenshots inspected directly.
