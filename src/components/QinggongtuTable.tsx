"use client";

import { useState } from "react";
import {
  LUNAR_MONTHS,
  MAX_LUNAR_AGE,
  MIN_LUNAR_AGE,
  QINGGONGTU_CHART,
} from "@/lib/qinggongtu-chart";

interface QinggongtuTableProps {
  highlightAge?: number;
  highlightMonth?: number;
}

export function QinggongtuTable({
  highlightAge,
  highlightMonth,
}: QinggongtuTableProps) {
  const [selectedAge, setSelectedAge] = useState<number | "all">(
    highlightAge && highlightAge >= MIN_LUNAR_AGE && highlightAge <= MAX_LUNAR_AGE
      ? highlightAge
      : "all"
  );

  const ages =
    selectedAge === "all"
      ? Array.from({ length: MAX_LUNAR_AGE - MIN_LUNAR_AGE + 1 }, (_, i) => MIN_LUNAR_AGE + i)
      : [selectedAge];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-4 text-xs font-medium">
          <span className="inline-flex items-center gap-1.5">
            <span className="inline-block h-3 w-3 rounded-xs border border-[var(--boy-border)] bg-[var(--boy-bg)]" />
            B = Boy
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="inline-block h-3 w-3 rounded-xs border border-[var(--girl-border)] bg-[var(--girl-bg)]" />
            G = Girl
          </span>
        </div>

        <div className="flex items-center gap-2">
          <label htmlFor="age-filter" className="text-xs font-semibold text-[var(--text-secondary)]">
            Filter Lunar Age:
          </label>
          <select
            id="age-filter"
            value={selectedAge}
            onChange={(e) =>
              setSelectedAge(e.target.value === "all" ? "all" : Number(e.target.value))
            }
            className="rounded-md border border-[var(--border-default)] bg-[var(--bg-surface)] px-2.5 py-1.5 text-xs font-medium text-[var(--text-primary)] tabular-nums"
          >
            <option value="all">All Ages (18–45)</option>
            {Array.from({ length: MAX_LUNAR_AGE - MIN_LUNAR_AGE + 1 }, (_, i) => MIN_LUNAR_AGE + i).map(
              (age) => (
                <option key={age} value={age}>
                  Lunar Age {age}
                </option>
              )
            )}
          </select>
        </div>
      </div>

      <div
        tabIndex={0}
        role="region"
        aria-labelledby="qinggongtu-caption"
        className="table-wrapper"
      >
        <table className="chart-table text-center text-xs sm:text-sm">
          <caption id="qinggongtu-caption" className="visually-hidden">
            Traditional Chinese Gender Prediction Chart for maternal lunar ages 18 to 45 and lunar
            conception months 1 to 12.
          </caption>
          <thead>
            <tr>
              <th
                scope="col"
                className="px-3 py-2.5 text-left text-xs font-semibold text-[var(--text-primary)]"
              >
                Lunar Age
              </th>
              {LUNAR_MONTHS.map((m) => (
                <th
                  key={m}
                  scope="col"
                  className="px-2 py-2.5 text-xs font-semibold text-[var(--text-secondary)] tabular-nums"
                >
                  M{m}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {ages.map((age) => {
              const row = QINGGONGTU_CHART[age];
              const isHighlightedRow = highlightAge === age;
              return (
                <tr
                  key={age}
                  className={`border-b border-[var(--border-subtle)] last:border-b-0 ${
                    isHighlightedRow ? "bg-[var(--gold-bg)]/50" : ""
                  }`}
                >
                  <th
                    scope="row"
                    className="px-3 py-2 text-left text-xs font-bold text-[var(--text-primary)] tabular-nums"
                  >
                    {age}
                  </th>
                  {row.map((cell, idx) => {
                    const monthNum = idx + 1;
                    const isExactCell =
                      isHighlightedRow && highlightMonth === monthNum;
                    const isBoy = cell === "Boy";
                    return (
                      <td
                        key={monthNum}
                        aria-label={`Age ${age}, Lunar Month ${monthNum}: ${cell}`}
                        className={`px-2 py-2 font-semibold ${
                          isBoy
                            ? "bg-[var(--boy-bg)]/70 text-[var(--boy-fg)]"
                            : "bg-[var(--girl-bg)]/70 text-[var(--girl-fg)]"
                        } ${
                          isExactCell
                            ? "ring-2 ring-inset ring-[var(--accent-primary)] font-bold"
                            : ""
                        }`}
                      >
                        {isBoy ? "B" : "G"}
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
