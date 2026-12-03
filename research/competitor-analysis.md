# Competitor Analysis: Chinese Gender Calculator

**Primary Keyword:** `Chinese Gender Calculator`
**Competitors Analyzed:** 5 major ranking platforms identified via web search (`BabyCenter`, `What to Expect`, `The Bump`, `Pampers`, `Prokerala` / dedicated chart sites such as `ChineseGenderChart.info`).

---

## 1. Competitor Comparison Matrix

| Dimension | BabyCenter | What to Expect | The Bump | Pampers | Dedicated Chart Sites (e.g., Prokerala / ChineseGenderChart) |
|---|---|---|---|---|---|
| **Primary Role** | Major parenting portal | Major pregnancy portal | Pregnancy & baby brand | Diaper/baby care brand | Single-purpose utility / astrology site |
| **Calculator Inputs** | Mother's age / DOB + conception month | Mother's age + conception month | Mother's DOB + conception date | Mother's DOB + conception date | Mother's DOB + conception/due date |
| **Lunar Conversion** | Automatic | Automatic or manual guidance | Automatic | Automatic | Automatic |
| **Full Chart Display** | Secondary / article link | Embedded summary | Separate / linked | Article explanation | Often full grid table |
| **Leap Month Handling** | Rarely explained clearly | Not surfaced in UI | Not surfaced in UI | Not surfaced in UI | Sometimes noted in footnotes |
| **UX / Ad Load** | Heavy display ads & popups | Heavy ads & newsletter modals | Moderate ads | Branded product promos | Cluttered ads, dated UI |
| **Accuracy Disclaimer** | Yes ("just for fun", ~50%) | Yes (entertainment only) | Yes (not scientific) | Yes (old wives' tale) | Often vague or overstated |

---

## 2. Key Competitor Weaknesses & Opportunities

1. **Opaque Lunar Math ("Black Box" Calculators):**
   - Most competitors take a Gregorian DOB and conception date and output "Boy" or "Girl" without showing *how* the mother's Chinese lunar age (*Xu Sui*) or lunar conception month was derived.
   - **Our Opportunity:** Show the exact step-by-step lunar conversion breakdown (Gregorian -> Chinese Lunar Year/Month/Day, Lunar Age formula, and highlighted cell on the 18–45 chart).

2. **Poor Leap Month (Intercalary Month) Transparency:**
   - Chinese lunar leap months occur roughly every 2–3 years (e.g., 2023 had Leap 2nd Month, 2025 has Leap 6th Month). Most calculators silently ignore them or fail to explain which rule they apply.
   - **Our Opportunity:** Detect leap lunar months automatically via astronomical ICU calendar (`Intl.DateTimeFormat('en-u-ca-chinese')`), clearly badge when a conception date falls in a leap month, and let users see the traditional rule applied (matching the numbered month, plus noting the split-month alternative).

3. **Cluttered, Ad-Heavy, Template UX:**
   - Large parenting portals surround the calculator with sticky video ads, newsletter popups, and dozens of unrelated links.
   - **Our Opportunity:** Fast, calm, ad-free, editorial-grade interface with immediate above-the-fold calculator usability and zero dark patterns.

4. **Missing Due Date / LMP Helper:**
   - Many expectant parents know their Estimated Due Date (EDD) or Last Menstrual Period (LMP) rather than their exact conception date.
   - **Our Opportunity:** Provide a clean input mode toggle: **Exact Conception Date**, **Estimated Due Date (subtracts 266 days / 38 weeks)**, or **Last Menstrual Period (adds 14 days)**.

5. **Weak Interactive Chart Exploration:**
   - Static HTML tables or image-only charts are hard to read on mobile (375px).
   - **Our Opportunity:** An interactive, accessible, filterable 18–45 × 1–12 chart that highlights the user's exact calculated cell and works cleanly on mobile and desktop.

6. **Privacy Concerns:**
   - Many sites run third-party ad trackers on form inputs.
   - **Our Opportunity:** 100% client-side calculation with zero database storage and zero transmission of birth or pregnancy dates.
