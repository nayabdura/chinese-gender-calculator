# Content Gap Analysis

Based on competitor evaluation (`BabyCenter`, `What to Expect`, `The Bump`, `Pampers`, `Prokerala`), the following content and functional gaps were identified:

## 1. Table-Stakes Features (Expected by All Users)
- Fast calculator accepting Mother's DOB and Conception Date.
- Automatic conversion to Chinese Lunar Age and Lunar Conception Month.
- Clear Boy / Girl prediction output.
- Explicit disclaimer that the method is traditional folklore (~50% accuracy, not medical advice).
- Overview of medically proven alternatives (NIPT at ~10 weeks, anatomy ultrasound at 18–22 weeks).

## 2. Differentiating Gaps We Will Solve Better
1. **Transparent Step-by-Step Lunar Audit Trail:**
   - Competitors hide the intermediate math. We will display the exact derived **Chinese Lunar Birth Year**, **Chinese Lunar Conception Year**, **Calculated Lunar Age (*Xu Sui*)**, **Lunar Conception Month**, and **Leap Month status** right alongside the prediction.
2. **Due Date & LMP Input Modes:**
   - Users often only know their Estimated Due Date (EDD) or Last Menstrual Period (LMP). We will support all three modes (Conception Date, Estimated Due Date, Last Menstrual Period) with transparent medical-standard offset math (EDD − 266 days; LMP + 14 days) while noting these are estimates.
3. **Explicit Leap Month (Intercalary Month) Handling:**
   - Competitors ignore leap months. We will detect leap months accurately using the astronomical Chinese calendar (`Intl.DateTimeFormat('en-u-ca-chinese')`), inform the user when a date falls in a leap month, and document both the standard same-month rule and the 15th-day split custom.
4. **Honest Documentation of Chart Variations:**
   - Rather than pretending only one immutable chart exists, we will document that minor cell variations exist across circulating modern reprints of the Qinggongtu, and clearly specify the standard 18–45 matrix we use.
5. **Primary-Source Scientific Context:**
   - Instead of vague "studies say 50%" statements, we will cite the actual 2010 Swedish Medical Birth Registry study by Villamor et al. (2,840,755 singleton births, 1973–2006, Cohen's kappa = 0.0002).
6. **Zero-Tracking Privacy:**
   - All calculations run locally in the browser with no database storage, no account walls, and no ad-tech tracking.
