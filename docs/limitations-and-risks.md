# Limitations and Risks

1. **Folklore Accuracy (~50%):** The Chinese gender prediction chart has no scientific validity. Population studies (Villamor et al., 2010) confirm it performs no better than chance.
2. **Chart Edition Variations:** Minor cell differences exist across modern reprints of the Qinggongtu. Our matrix uses one documented standard version and discloses this transparently.
3. **Maternal Age Bounds (18–45):** Ages below 18 or above 45 are not defined in the traditional chart and are rejected with a clear message.
4. **Estimated Conception Dates:** Due Date (`-266` days) and LMP (`+14` days) modes use standard clinical averages and may differ from actual ovulation/conception dates.
5. **Unmeasured Lighthouse / Screen-Reader Audits:** Automated Lighthouse scores and manual screen-reader (NVDA/JAWS) testing were not executed in this environment.
6. **PDF Text Validation:** `pypdf` is not installed in the local Python environment, so `doc-pdf` post-export text extraction could not be run programmatically.
