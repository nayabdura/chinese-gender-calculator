import { describe, expect, it } from "vitest";
import {
  calculateChineseGender,
  calculateChineseLunarAge,
  deriveConceptionDate,
  parseISODateUTC,
  toChineseLunarDate,
} from "../lunar-calculator";
import { QINGGONGTU_CHART, lookupChartPrediction } from "../qinggongtu-chart";

describe("Qinggongtu Chart Integrity", () => {
  it("contains all 28 maternal lunar ages from 18 to 45 with 12 months each", () => {
    for (let age = 18; age <= 45; age++) {
      expect(QINGGONGTU_CHART[age]).toBeDefined();
      expect(QINGGONGTU_CHART[age]).toHaveLength(12);
    }
  });

  it("returns verified cell predictions", () => {
    expect(lookupChartPrediction(18, 1)).toBe("Girl");
    expect(lookupChartPrediction(18, 2)).toBe("Boy");
    expect(lookupChartPrediction(26, 1)).toBe("Boy");
    expect(lookupChartPrediction(45, 12)).toBe("Boy");
    expect(lookupChartPrediction(17, 1)).toBeNull();
    expect(lookupChartPrediction(46, 1)).toBeNull();
  });
});

describe("Chinese Lunar Calendar Conversion", () => {
  it("handles Chinese New Year boundary in 2025 (Jan 28 vs Jan 29)", () => {
    const beforeCNY = toChineseLunarDate(parseISODateUTC("2025-01-28")!);
    const onCNY = toChineseLunarDate(parseISODateUTC("2025-01-29")!);

    expect(beforeCNY.lunarYear).toBe(2024);
    expect(beforeCNY.lunarMonth).toBe(12);
    expect(onCNY.lunarYear).toBe(2025);
    expect(onCNY.lunarMonth).toBe(1);
    expect(onCNY.lunarDay).toBe(1);
  });

  it("detects 2025 leap 6th month accurately", () => {
    const regularMonth6 = toChineseLunarDate(parseISODateUTC("2025-07-24")!);
    const leapMonth6 = toChineseLunarDate(parseISODateUTC("2025-08-01")!);

    expect(regularMonth6.lunarMonth).toBe(6);
    expect(regularMonth6.isLeapMonth).toBe(false);
    expect(leapMonth6.lunarMonth).toBe(6);
    expect(leapMonth6.isLeapMonth).toBe(true);
    expect(leapMonth6.lunarDay).toBe(8);
  });
});

describe("Chinese Lunar Age (Xu Sui)", () => {
  it("calculates lunar age as conceptionLunarYear - birthLunarYear + 1", () => {
    expect(calculateChineseLunarAge(1995, 2025)).toBe(31);
    expect(calculateChineseLunarAge(1994, 2025)).toBe(32);
  });

  it("adds 2 years over Western age when born before Chinese New Year", () => {
    // Born Jan 15, 1995 (before CNY Jan 31, 1995 -> Lunar Year 1994)
    // Conceived Feb 15, 2025 (after CNY Jan 29, 2025 -> Lunar Year 2025)
    // Western age = 30, Lunar age = 2025 - 1994 + 1 = 32
    const result = calculateChineseGender({
      motherDobISO: "1995-01-15",
      targetDateISO: "2025-02-15",
      todayISO: "2026-12-03",
    });
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.westernAgeAtConception).toBe(30);
      expect(result.lunarAge).toBe(32);
    }
  });
});

describe("Leap Month Rules & Input Modes", () => {
  it("applies same_month vs split_15th rule in Leap 6th Month 2025", () => {
    // 2025-08-10 is Leap 6th Month, Day 16 (after 15th)
    const sameMonth = calculateChineseGender({
      motherDobISO: "1996-06-15",
      targetDateISO: "2025-08-10",
      leapMonthRule: "same_month",
      todayISO: "2026-12-03",
    });
    const split15th = calculateChineseGender({
      motherDobISO: "1996-06-15",
      targetDateISO: "2025-08-10",
      leapMonthRule: "split_15th",
      todayISO: "2026-12-03",
    });

    expect(sameMonth.ok).toBe(true);
    expect(split15th.ok).toBe(true);
    if (sameMonth.ok && split15th.ok) {
      expect(sameMonth.conceptionLunar.isLeapMonth).toBe(true);
      expect(sameMonth.effectiveLunarMonth).toBe(6);
      expect(sameMonth.leapMonthAdjusted).toBe(false);

      expect(split15th.effectiveLunarMonth).toBe(7);
      expect(split15th.leapMonthAdjusted).toBe(true);
    }
  });

  it("derives conception date from due_date (-266 days) and lmp (+14 days)", () => {
    const edd = parseISODateUTC("2026-06-01")!;
    const fromEdd = deriveConceptionDate(edd, "due_date");
    expect(fromEdd.toISOString().slice(0, 10)).toBe("2025-09-08");

    const lmp = parseISODateUTC("2025-09-01")!;
    const fromLmp = deriveConceptionDate(lmp, "lmp");
    expect(fromLmp.toISOString().slice(0, 10)).toBe("2025-09-15");
  });
});

describe("Validation & Edge Cases", () => {
  it("rejects invalid dates, future DOB, and ages outside 18-45", () => {
    const invalidDob = calculateChineseGender({
      motherDobISO: "not-a-date",
      targetDateISO: "2025-05-01",
      todayISO: "2026-12-03",
    });
    expect(invalidDob.ok).toBe(false);

    const futureDob = calculateChineseGender({
      motherDobISO: "2028-01-01",
      targetDateISO: "2029-01-01",
      todayISO: "2026-12-03",
    });
    expect(futureDob.ok).toBe(false);

    const tooYoung = calculateChineseGender({
      motherDobISO: "2012-05-01",
      targetDateISO: "2025-05-01",
      todayISO: "2026-12-03",
    });
    expect(tooYoung.ok).toBe(false);
    if (!tooYoung.ok) {
      expect(tooYoung.field).toBe("range");
    }

    const tooOld = calculateChineseGender({
      motherDobISO: "1970-05-01",
      targetDateISO: "2025-05-01",
      todayISO: "2026-12-03",
    });
    expect(tooOld.ok).toBe(false);
    if (!tooOld.ok) {
      expect(tooOld.field).toBe("range");
    }
  });
});
