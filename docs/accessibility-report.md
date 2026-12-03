# Accessibility Report

## Implemented Accessibility Controls
- **Skip Navigation:** Hidden-until-focused `"Skip to main content"` link in `src/app/layout.tsx`.
- **Semantic Landmarks:** `<header>`, `<nav aria-label="Primary">`, `<main id="main-content">`, `<footer>`, and `<nav aria-label="Breadcrumb">`.
- **Current Page Indication:** `aria-current="page"` with both background tint and underline decoration (not color alone).
- **Form Accessibility (`src/components/GenderCalculator.tsx`):**
  - Explicit `<label htmlFor>` bindings on all inputs and selects.
  - `aria-invalid="true" | "false"` synchronized with validation state and `aria-describedby` pointing to inline error messages.
  - `aria-live="polite"` on the calculator result/error region.
- **Accessible Data Table (`src/components/QinggongtuTable.tsx`):**
  - Keyboard-scrollable wrapper (`tabindex="0"`, `role="region"`, `aria-labelledby`).
  - Semantic `<caption>`, `<th scope="col">`, `<th scope="row">`, and descriptive `aria-label` on each cell (`"Age 18, Lunar Month 1: Girl"`).
- **Keyboard Focus:** High-contrast `2px solid #B44332` `:focus-visible` outline across interactive elements.
- **Limitation:** Full screen-reader (NVDA/JAWS) manual testing and automated axe-core scan were **NOT TESTED**.
