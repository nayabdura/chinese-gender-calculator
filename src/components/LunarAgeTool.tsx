"use client";

import { useId, useState } from "react";
import {
  calculateChineseLunarAge,
  calculateWesternAge,
  parseISODateUTC,
  toChineseLunarDate,
} from "@/lib/lunar-calculator";

export function LunarAgeTool() {
  const [dob, setDob] = useState("1995-05-15");
  const [targetDate, setTargetDate] = useState("2025-06-10");
  const dobId = useId();
  const targetId = useId();

  const dobParsed = parseISODateUTC(dob);
  const targetParsed = parseISODateUTC(targetDate);

  const valid =
    dobParsed !== null &&
    targetParsed !== null &&
    targetParsed.getTime() >= dobParsed.getTime();

  const birthLunar = dobParsed ? toChineseLunarDate(dobParsed) : null;
  const targetLunar = targetParsed ? toChineseLunarDate(targetParsed) : null;
  const lunarAge =
    birthLunar && targetLunar
      ? calculateChineseLunarAge(birthLunar.lunarYear, targetLunar.lunarYear)
      : null;
  const westernAge =
    dobParsed && targetParsed
      ? calculateWesternAge(dobParsed, targetParsed)
      : null;

  return (
    <div className="rounded-[10px] border border-[var(--border-default)] bg-[var(--bg-surface)] p-6">
      <h2 className="text-xl font-bold text-[var(--text-primary)]">
        Calculate Your Chinese Lunar Age (Xu Sui)
      </h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor={dobId} className="block text-sm font-semibold text-[var(--text-primary)]">
            Date of Birth
          </label>
          <input
            id={dobId}
            type="date"
            value={dob}
            onChange={(e) => setDob(e.target.value)}
            className="mt-1.5 w-full rounded-md border border-[var(--border-default)] bg-[var(--bg-canvas)] px-3 py-2 text-sm tabular-nums"
          />
        </div>
        <div>
          <label htmlFor={targetId} className="block text-sm font-semibold text-[var(--text-primary)]">
            Reference / Conception Date
          </label>
          <input
            id={targetId}
            type="date"
            value={targetDate}
            onChange={(e) => setTargetDate(e.target.value)}
            className="mt-1.5 w-full rounded-md border border-[var(--border-default)] bg-[var(--bg-canvas)] px-3 py-2 text-sm tabular-nums"
          />
        </div>
      </div>

      {valid && birthLunar && targetLunar && lunarAge !== null && westernAge !== null ? (
        <dl className="mt-6 grid gap-4 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4 sm:grid-cols-3">
          <div>
            <dt className="text-xs text-[var(--text-muted)]">Chinese Lunar Age (Xu Sui)</dt>
            <dd className="mt-1 text-2xl font-bold text-[var(--accent-primary)] tabular-nums">
              {lunarAge} years
            </dd>
          </div>
          <div>
            <dt className="text-xs text-[var(--text-muted)]">Western Age on Date</dt>
            <dd className="mt-1 text-lg font-semibold text-[var(--text-primary)] tabular-nums">
              {westernAge} years
            </dd>
          </div>
          <div>
            <dt className="text-xs text-[var(--text-muted)]">Lunar Birth Year</dt>
            <dd className="mt-1 text-lg font-semibold text-[var(--text-primary)] tabular-nums">
              {birthLunar.lunarYear} ({birthLunar.yearName})
            </dd>
          </div>
        </dl>
      ) : (
        <p className="mt-4 text-sm text-[var(--danger-fg)]">
          Please enter a valid birth date and a reference date on or after the birth date.
        </p>
      )}
    </div>
  );
}
