export type GenderPrediction = "Boy" | "Girl";

export const MIN_LUNAR_AGE = 18;
export const MAX_LUNAR_AGE = 45;
export const LUNAR_MONTHS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12] as const;

export type LunarMonth = (typeof LUNAR_MONTHS)[number];

/**
 * Standard Qinggongtu (Qing Dynasty Chinese Gender Prediction Chart) matrix.
 * Rows: Mother's Chinese Lunar Age (Xu Sui) from 18 to 45.
 * Columns: Chinese Lunar Conception Month from 1 to 12.
 *
 * Note on historical variants: Minor cell differences exist across modern
 * published reprints (for example, age 20 months 6-12). This dataset follows
 * the widely circulated standard chart documented in our methodology report.
 */
const B: GenderPrediction = "Boy";
const G: GenderPrediction = "Girl";

export const QINGGONGTU_CHART: Record<number, readonly GenderPrediction[]> = {
  18: [G, B, G, B, B, B, B, B, B, B, B, B],
  19: [B, G, B, G, G, B, B, B, B, B, G, G],
  20: [G, B, G, B, B, B, B, B, B, G, G, G],
  21: [B, G, G, G, G, G, G, G, G, G, G, G],
  22: [G, B, B, G, B, G, G, B, G, G, G, G],
  23: [B, B, G, B, B, G, B, G, B, B, B, G],
  24: [B, G, B, B, G, B, B, G, G, G, G, G],
  25: [G, B, B, G, G, B, G, B, B, B, B, B],
  26: [B, G, B, G, G, B, G, B, G, G, G, G],
  27: [G, B, G, B, G, G, B, B, B, B, G, B],
  28: [B, G, B, G, G, G, B, B, B, B, G, G],
  29: [G, B, G, G, B, B, B, B, B, G, G, G],
  30: [B, G, G, G, G, G, G, G, G, G, B, B],
  31: [B, B, B, G, G, G, G, G, G, G, G, B],
  32: [B, B, B, G, G, B, G, G, G, G, B, B],
  33: [G, G, B, B, G, G, G, B, G, G, G, B],
  34: [B, B, B, G, B, B, G, G, G, G, B, B],
  35: [B, G, G, B, G, G, G, B, G, G, B, B],
  36: [G, B, B, G, B, G, G, G, B, B, B, B],
  37: [B, B, B, B, G, B, G, B, G, B, G, B],
  38: [G, G, G, B, B, G, B, G, B, G, B, G],
  39: [B, B, B, B, G, B, G, B, G, B, G, G],
  40: [G, G, G, B, G, B, B, G, B, G, B, G],
  41: [B, B, B, G, B, G, B, B, G, B, G, B],
  42: [G, G, G, B, G, B, G, B, B, G, B, G],
  43: [B, B, B, G, B, G, B, G, B, B, B, B],
  44: [G, G, B, G, G, G, B, G, B, G, B, B],
  45: [G, B, B, G, G, G, B, G, B, G, B, B],
};

export function lookupChartPrediction(
  lunarAge: number,
  lunarMonth: LunarMonth
): GenderPrediction | null {
  const row = QINGGONGTU_CHART[lunarAge];
  if (!row) return null;
  const idx = lunarMonth - 1;
  return row[idx] ?? null;
}
