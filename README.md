# LunarNest — Chinese Gender Calculator

A modern, ad-free, mathematically transparent **Chinese Gender Calculator** built with Next.js App Router, React, TypeScript, and Tailwind CSS.

## Key Features
- **Astronomical Chinese Lunar Conversion:** Converts Gregorian dates to Chinese lunar year, month, day, and leap-month status using standard ECMAScript `Intl.DateTimeFormat('en-u-ca-chinese')` (zero external calendar dependency).
- **Three Input Modes:** Supports **Conception Date**, **Estimated Due Date** (EDD &minus; 266 days), and **Last Menstrual Period** (LMP + 14 days).
- **Explicit Leap Month Handling:** Automatically detects intercalary leap months and lets users choose between the standard same-month rule and the 15th-day split convention.
- **Full Interactive 18&ndash;45 Qinggongtu Chart:** Filterable, screen-reader accessible `<table>` with sticky headers and direct cell highlighting from calculator results (`/chinese-gender-chart?age=...&month=...`).
- **100% Client-Side Privacy:** No personal dates are stored in any database or transmitted to external servers.
- **Honest Folklore Framing:** Clearly presents the 2010 Swedish Medical Birth Registry study (2.84 million births, ~50% accuracy) and clinical alternatives (NIPT, anatomy ultrasound).

## Tech Stack
- **Framework:** Next.js 16.5 (App Router, Turbopack)
- **Language:** TypeScript 6
- **UI & Styling:** React 19, Tailwind CSS 4, Lucide Icons
- **Testing:** Vitest (unit tests) + Playwright (visual, responsive, functional, and SEO QA)

## Local Development
```bash
npm install
npm test
npm run build
npm run start
```
