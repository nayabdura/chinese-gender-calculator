# Source Verification Log

All factual claims in this project are traced to verified sources inspected during research.

| Claim / Data Point | Verification Source | Notes |
|---|---|---|
| **Swedish Medical Birth Registry Study (2010):** 2,840,755 singleton births (1973–2006), overall accuracy ~50%, Cohen's kappa = 0.0002 (no better than a coin toss), led by Eduardo Villamor. | PubMed / NIH (`nih.gov`), ResearchGate (`researchgate.net`), BabyCenter (`babycenter.com`) | Verified via web search summary. |
| **Chinese Lunar Age (*Xu Sui*) Formula:** Baby is 1 at birth; age increments at Chinese New Year; `Lunar Age = Lunar Conception Year - Lunar Birth Year + 1`. | `calendarchinese.com`, `rforrabbit.com`, `kaucim.ai` | Verified across multiple independent cultural/calendar references. |
| **Leap Month (Intercalary Month) Handling:** Standard practice treats a leap month as its corresponding numbered month (e.g., Leap 6 = Month 6), while an alternative custom splits at day 15. | `fortunecloud.co`, `momcozy.com` | Both conventions documented transparently. |
| **Qinggongtu Chart Range (Ages 18–45, Months 1–12):** Traditional grid covers maternal lunar ages 18 through 45 and lunar months 1 through 12; minor cell variations exist across published reprints. | `calendarchinese.com`, `rforrabbit.com`, `scribd.com`, `imaginemybaby.com` | Full 18–45 matrix compiled and variations noted honestly. |
| **Medical Alternatives:** NIPT (Non-Invasive Prenatal Testing) available around ~10 weeks (~99%+ accuracy); Anatomy Ultrasound typically at 18–22 weeks. | `imaginemybaby.com`, `babycenter.com`, `baby-chick.com` | Presented clearly as the only medically reliable methods. |
| **Astronomical Chinese Calendar Conversion:** `Intl.DateTimeFormat('en-u-ca-chinese')` in ECMAScript/ICU provides accurate Chinese lunar year (`relatedYear`), month (including `bis` suffix for leap months), and day. | Tested directly in Node.js v26.5.1 (`2025-07-25` -> Sixth Month 30; `2025-08-01` -> Sixth Monthbis 7). | Verified via direct command execution. |
