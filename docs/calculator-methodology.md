# Calculator Methodology

## 1. Gregorian-to-Chinese-Lunar Conversion
Implemented in `src/lib/lunar-calculator.ts` using ECMAScript `Intl.DateTimeFormat('en-u-ca-chinese')` at UTC noon (`12:00:00Z`) to eliminate timezone and DST drift.
- Extracts `relatedYear` (lunar year), `month` (1–12, plus `bis` suffix for leap months), `day` (1–30), and `yearName` (sexagenary cycle name).

## 2. Chinese Lunar Age (*Xu Sui*)
Traditional Chinese age starts at **1** at birth and increments on **Chinese New Year**:
$$\text{Lunar Age} = \text{Lunar Year of Conception} - \text{Lunar Year of Birth} + 1$$

## 3. Conception Date Estimation Modes
- **Conception Date:** Used directly.
- **Estimated Due Date (EDD):** `EDD - 266 days` (38 weeks).
- **Last Menstrual Period (LMP):** `LMP + 14 days`.

## 4. Leap Month (Intercalary Month) Rules
- **Standard (`same_month`):** Maps a leap month (e.g., Leap Month 6) to its numbered month (Month 6).
- **15th-Day Split (`split_15th`):** Days 1–15 map to the numbered month; days 16–30 shift to the next lunar month.

## 5. Qinggongtu Chart Matrix (`src/lib/qinggongtu-chart.ts`)
- Covers maternal lunar ages **18 through 45** and lunar months **1 through 12**.
- Ages outside 18–45 return an explicit validation message rather than inventing out-of-range predictions.
- Minor cell variations exist across circulating modern reprints; this implementation uses the standard 18–45 matrix and documents the limitation transparently.
