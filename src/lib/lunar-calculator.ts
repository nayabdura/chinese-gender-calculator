import {
  GenderPrediction,
  LunarMonth,
  MAX_LUNAR_AGE,
  MIN_LUNAR_AGE,
  lookupChartPrediction,
} from "./qinggongtu-chart";

export type DateInputMode = "conception" | "due_date" | "lmp";
export type LeapMonthRule = "same_month" | "split_15th";

export interface ChineseLunarDate {
  lunarYear: number;
  lunarMonth: LunarMonth;
  lunarDay: number;
  isLeapMonth: boolean;
  yearName: string;
  monthLabel: string;
}

export interface CalculationResult {
  ok: true;
  prediction: GenderPrediction;
  lunarAge: number;
  westernAgeAtConception: number;
  effectiveLunarMonth: LunarMonth;
  motherLunarBirth: ChineseLunarDate;
  conceptionLunar: ChineseLunarDate;
  estimatedConceptionISO: string;
  inputMode: DateInputMode;
  leapMonthRule: LeapMonthRule;
  leapMonthAdjusted: boolean;
}

export interface CalculationError {
  ok: false;
  field: "dob" | "targetDate" | "range";
  message: string;
}

export type CalculationOutput = CalculationResult | CalculationError;

const MONTH_NAME_TO_NUMBER: Record<string, LunarMonth> = {
  "first month": 1,
  "second month": 2,
  "third month": 3,
  "fourth month": 4,
  "fifth month": 5,
  "sixth month": 6,
  "seventh month": 7,
  "eighth month": 8,
  "ninth month": 9,
  "tenth month": 10,
  "eleventh month": 11,
  "twelfth month": 12,
};

const chineseFormatter = new Intl.DateTimeFormat("en-u-ca-chinese", {
  year: "numeric",
  month: "long",
  day: "numeric",
  timeZone: "UTC",
});

/**
 * Parses an ISO YYYY-MM-DD string into a UTC Date at noon to avoid DST/timezone drift.
 */
export function parseISODateUTC(iso: string): Date | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso)) return null;
  const [y, m, d] = iso.split("-").map(Number);
  const date = new Date(Date.UTC(y, m - 1, d, 12, 0, 0));
  if (
    date.getUTCFullYear() !== y ||
    date.getUTCMonth() !== m - 1 ||
    date.getUTCDate() !== d
  ) {
    return null;
  }
  return date;
}

export function formatISODateUTC(date: Date): string {
  const y = date.getUTCFullYear();
  const m = String(date.getUTCMonth() + 1).padStart(2, "0");
  const d = String(date.getUTCDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function addDaysUTC(date: Date, days: number): Date {
  const copy = new Date(date.getTime());
  copy.setUTCDate(copy.getUTCDate() + days);
  return copy;
}

/**
 * Converts a UTC Gregorian Date into its Chinese astronomical lunar components
 * using ECMAScript Intl.DateTimeFormat ('en-u-ca-chinese').
 */
export function toChineseLunarDate(date: Date): ChineseLunarDate {
  const parts = chineseFormatter.formatToParts(date);
  let relatedYear = date.getUTCFullYear();
  let rawMonth = "";
  let lunarDay = 1;
  let yearName = "";

  for (const part of parts) {
    const partType = part.type as string;
    if (partType === "relatedYear") {
      relatedYear = Number(part.value);
    } else if (partType === "month") {
      rawMonth = part.value;
    } else if (partType === "day") {
      lunarDay = Number(part.value);
    } else if (partType === "yearName") {
      yearName = part.value;
    }
  }

  const normalized = rawMonth.trim().toLowerCase();
  const isLeapMonth = normalized.endsWith("bis");
  const baseMonthName = isLeapMonth
    ? normalized.slice(0, -3).trim()
    : normalized;

  const numericFallback = Number.parseInt(baseMonthName, 10);
  const lunarMonth: LunarMonth =
    MONTH_NAME_TO_NUMBER[baseMonthName] ??
    (numericFallback >= 1 && numericFallback <= 12
      ? (numericFallback as LunarMonth)
      : 1);

  return {
    lunarYear: relatedYear,
    lunarMonth,
    lunarDay,
    isLeapMonth,
    yearName,
    monthLabel: isLeapMonth ? `Leap Month ${lunarMonth}` : `Month ${lunarMonth}`,
  };
}

/**
 * Calculates traditional Chinese Lunar Age (Xu Sui):
 * A baby is 1 at birth and gains 1 year on each Chinese New Year.
 * Formula: Lunar Conception Year - Lunar Birth Year + 1
 */
export function calculateChineseLunarAge(
  motherBirthLunarYear: number,
  targetLunarYear: number
): number {
  return targetLunarYear - motherBirthLunarYear + 1;
}

export function calculateWesternAge(dob: Date, atDate: Date): number {
  let age = atDate.getUTCFullYear() - dob.getUTCFullYear();
  const monthDiff = atDate.getUTCMonth() - dob.getUTCMonth();
  if (
    monthDiff < 0 ||
    (monthDiff === 0 && atDate.getUTCDate() < dob.getUTCDate())
  ) {
    age--;
  }
  return age;
}

export function deriveConceptionDate(
  targetDate: Date,
  mode: DateInputMode
): Date {
  if (mode === "due_date") {
    // Standard clinical estimate: conception occurs ~266 days (38 weeks) before EDD
    return addDaysUTC(targetDate, -266);
  }
  if (mode === "lmp") {
    // Standard 28-day cycle estimate: ovulation/conception ~14 days after LMP
    return addDaysUTC(targetDate, 14);
  }
  return targetDate;
}

export function calculateChineseGender(params: {
  motherDobISO: string;
  targetDateISO: string;
  inputMode?: DateInputMode;
  leapMonthRule?: LeapMonthRule;
  todayISO?: string;
}): CalculationOutput {
  const inputMode = params.inputMode ?? "conception";
  const leapMonthRule = params.leapMonthRule ?? "same_month";

  const dob = parseISODateUTC(params.motherDobISO);
  if (!dob) {
    return {
      ok: false,
      field: "dob",
      message: "Please enter a valid date of birth for the mother.",
    };
  }

  const targetDate = parseISODateUTC(params.targetDateISO);
  if (!targetDate) {
    return {
      ok: false,
      field: "targetDate",
      message: "Please enter a valid date.",
    };
  }

  const today = params.todayISO
    ? parseISODateUTC(params.todayISO) ?? new Date()
    : new Date();

  if (dob.getTime() > today.getTime()) {
    return {
      ok: false,
      field: "dob",
      message: "Mother's date of birth cannot be in the future.",
    };
  }

  const conceptionDate = deriveConceptionDate(targetDate, inputMode);

  if (conceptionDate.getTime() <= dob.getTime()) {
    return {
      ok: false,
      field: "targetDate",
      message: "Conception date must be after the mother's date of birth.",
    };
  }

  // Allow up to 1 year in the future for planning / due-date mode, reject absurd far-future dates
  const maxAllowedConception = addDaysUTC(today, 366);
  if (conceptionDate.getTime() > maxAllowedConception.getTime()) {
    return {
      ok: false,
      field: "targetDate",
      message:
        "Estimated conception date cannot be more than 12 months in the future.",
    };
  }

  const motherLunarBirth = toChineseLunarDate(dob);
  const conceptionLunar = toChineseLunarDate(conceptionDate);

  const lunarAge = calculateChineseLunarAge(
    motherLunarBirth.lunarYear,
    conceptionLunar.lunarYear
  );

  if (lunarAge < MIN_LUNAR_AGE || lunarAge > MAX_LUNAR_AGE) {
    return {
      ok: false,
      field: "range",
      message: `Calculated Chinese lunar age is ${lunarAge}. The traditional Qinggongtu chart only covers maternal lunar ages ${MIN_LUNAR_AGE} through ${MAX_LUNAR_AGE}.`,
    };
  }

  let effectiveLunarMonth: LunarMonth = conceptionLunar.lunarMonth;
  let leapMonthAdjusted = false;

  if (
    conceptionLunar.isLeapMonth &&
    leapMonthRule === "split_15th" &&
    conceptionLunar.lunarDay > 15
  ) {
    effectiveLunarMonth =
      conceptionLunar.lunarMonth === 12
        ? 1
        : ((conceptionLunar.lunarMonth + 1) as LunarMonth);
    leapMonthAdjusted = true;
  }

  const prediction = lookupChartPrediction(lunarAge, effectiveLunarMonth);
  if (!prediction) {
    return {
      ok: false,
      field: "range",
      message: "Unable to locate a prediction for this age and month.",
    };
  }

  return {
    ok: true,
    prediction,
    lunarAge,
    westernAgeAtConception: calculateWesternAge(dob, conceptionDate),
    effectiveLunarMonth,
    motherLunarBirth,
    conceptionLunar,
    estimatedConceptionISO: formatISODateUTC(conceptionDate),
    inputMode,
    leapMonthRule,
    leapMonthAdjusted,
  };
}
