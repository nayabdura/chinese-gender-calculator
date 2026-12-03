"use client";

import { useId, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  Calendar,
  Info,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import {
  CalculationResult,
  DateInputMode,
  LeapMonthRule,
  calculateChineseGender,
} from "@/lib/lunar-calculator";

const INPUT_MODE_META: Record<
  DateInputMode,
  { label: string; fieldLabel: string; helper: string }
> = {
  conception: {
    label: "Conception Date",
    fieldLabel: "Estimated Conception Date",
    helper: "Enter the date of conception if known.",
  },
  due_date: {
    label: "Due Date",
    fieldLabel: "Estimated Due Date (EDD)",
    helper: "We estimate conception by subtracting 266 days (38 weeks) from your due date.",
  },
  lmp: {
    label: "Last Period",
    fieldLabel: "First Day of Last Menstrual Period",
    helper: "We estimate conception by adding 14 days to your last menstrual period.",
  },
};

export function GenderCalculator() {
  const [motherDob, setMotherDob] = useState("1995-05-15");
  const [targetDate, setTargetDate] = useState("2025-06-10");
  const [inputMode, setInputMode] = useState<DateInputMode>("conception");
  const [leapMonthRule, setLeapMonthRule] = useState<LeapMonthRule>("same_month");
  const [submitted, setSubmitted] = useState(true);
  const [fieldError, setFieldError] = useState<{
    field: "dob" | "targetDate" | "range";
    message: string;
  } | null>(null);
  const [result, setResult] = useState<CalculationResult | null>(() => {
    const initial = calculateChineseGender({
      motherDobISO: "1995-05-15",
      targetDateISO: "2025-06-10",
      inputMode: "conception",
      leapMonthRule: "same_month",
    });
    return initial.ok ? initial : null;
  });

  const dobId = useId();
  const dobErrorId = useId();
  const targetId = useId();
  const targetErrorId = useId();

  function runCalculation(
    nextDob: string,
    nextTarget: string,
    nextMode: DateInputMode,
    nextLeap: LeapMonthRule
  ) {
    const output = calculateChineseGender({
      motherDobISO: nextDob,
      targetDateISO: nextTarget,
      inputMode: nextMode,
      leapMonthRule: nextLeap,
    });
    setSubmitted(true);
    if (output.ok) {
      setFieldError(null);
      setResult(output);
    } else {
      setFieldError({ field: output.field, message: output.message });
      setResult(null);
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    runCalculation(motherDob, targetDate, inputMode, leapMonthRule);
  }

  function handleReset() {
    setMotherDob("");
    setTargetDate("");
    setInputMode("conception");
    setLeapMonthRule("same_month");
    setSubmitted(false);
    setFieldError(null);
    setResult(null);
  }

  const modeMeta = INPUT_MODE_META[inputMode];
  const dobInvalid = submitted && fieldError?.field === "dob";
  const targetInvalid = submitted && fieldError?.field === "targetDate";

  return (
    <section
      aria-labelledby="calculator-heading"
      className="rounded-[10px] border border-[var(--border-default)] bg-[var(--bg-surface)] p-5 shadow-xs sm:p-8"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-4">
        <div>
          <h2 id="calculator-heading" className="text-2xl font-bold text-[var(--text-primary)]">
            Calculate Traditional Lunar Prediction
          </h2>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            Runs 100% locally in your browser. Your dates are never stored or transmitted.
          </p>
        </div>
        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-default)] bg-[var(--bg-canvas)] px-3 py-1.5 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          Reset
        </button>
      </div>

      <div className="mt-6 grid gap-8 lg:grid-cols-12">
        <form onSubmit={handleSubmit} noValidate className="space-y-5 lg:col-span-6">
          {/* Input Mode Tabs */}
          <fieldset>
            <legend className="text-sm font-semibold text-[var(--text-primary)]">
              1. Choose which date you know
            </legend>
            <div className="mt-2 grid grid-cols-3 gap-2">
              {(Object.keys(INPUT_MODE_META) as DateInputMode[]).map((mode) => {
                const active = inputMode === mode;
                return (
                  <button
                    key={mode}
                    type="button"
                    aria-pressed={active}
                    onClick={() => {
                      setInputMode(mode);
                      if (motherDob && targetDate) {
                        runCalculation(motherDob, targetDate, mode, leapMonthRule);
                      }
                    }}
                    className={`rounded-md border px-2.5 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                      active
                        ? "border-[var(--accent-primary)] bg-[var(--accent-soft)] text-[var(--accent-primary)]"
                        : "border-[var(--border-default)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]"
                    }`}
                  >
                    {INPUT_MODE_META[mode].label}
                  </button>
                );
              })}
            </div>
          </fieldset>

          {/* Mother's DOB */}
          <div>
            <label htmlFor={dobId} className="block text-sm font-semibold text-[var(--text-primary)]">
              2. Mother&apos;s Date of Birth
            </label>
            <div className="relative mt-1.5">
              <input
                id={dobId}
                type="date"
                required
                value={motherDob}
                aria-invalid={dobInvalid ? "true" : "false"}
                aria-describedby={dobInvalid ? dobErrorId : undefined}
                onChange={(e) => setMotherDob(e.target.value)}
                className={`w-full rounded-md border bg-[var(--bg-surface)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] tabular-nums ${
                  dobInvalid
                    ? "border-[var(--danger-fg)] bg-[var(--danger-bg)]"
                    : "border-[var(--border-default)]"
                }`}
              />
            </div>
            <p className="mt-1 text-xs text-[var(--text-muted)]">
              Used to find your Chinese lunar birth year and Xu Sui lunar age.
            </p>
            {dobInvalid && (
              <p id={dobErrorId} className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[var(--danger-fg)]">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                {fieldError?.message}
              </p>
            )}
          </div>

          {/* Target Date */}
          <div>
            <label htmlFor={targetId} className="block text-sm font-semibold text-[var(--text-primary)]">
              3. {modeMeta.fieldLabel}
            </label>
            <div className="relative mt-1.5">
              <input
                id={targetId}
                type="date"
                required
                value={targetDate}
                aria-invalid={targetInvalid ? "true" : "false"}
                aria-describedby={targetInvalid ? targetErrorId : undefined}
                onChange={(e) => setTargetDate(e.target.value)}
                className={`w-full rounded-md border bg-[var(--bg-surface)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] tabular-nums ${
                  targetInvalid
                    ? "border-[var(--danger-fg)] bg-[var(--danger-bg)]"
                    : "border-[var(--border-default)]"
                }`}
              />
            </div>
            <p className="mt-1 text-xs text-[var(--text-muted)]">{modeMeta.helper}</p>
            {targetInvalid && (
              <p id={targetErrorId} className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[var(--danger-fg)]">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                {fieldError?.message}
              </p>
            )}
          </div>

          {/* Leap Month Rule */}
          <div>
            <label
              htmlFor="leap-rule-select"
              className="block text-sm font-semibold text-[var(--text-primary)]"
            >
              4. Leap Lunar Month Convention
            </label>
            <select
              id="leap-rule-select"
              value={leapMonthRule}
              onChange={(e) => {
                const next = e.target.value as LeapMonthRule;
                setLeapMonthRule(next);
                if (motherDob && targetDate) {
                  runCalculation(motherDob, targetDate, inputMode, next);
                }
              }}
              className="mt-1.5 w-full rounded-md border border-[var(--border-default)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-sm text-[var(--text-primary)]"
            >
              <option value="same_month">Standard: Count leap month as its numbered month</option>
              <option value="split_15th">Alternative: Split at lunar day 15 (days 16+ = next month)</option>
            </select>
          </div>

          <button
            type="submit"
            className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[var(--accent-primary)] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[var(--accent-hover)]"
          >
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            Calculate Chinese Gender Prediction
          </button>
        </form>

        {/* Result Panel */}
        <div className="lg:col-span-6" aria-live="polite">
          {fieldError?.field === "range" ? (
            <div className="rounded-lg border border-[var(--danger-fg)]/30 bg-[var(--danger-bg)] p-6">
              <div className="flex items-start gap-3">
                <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[var(--danger-fg)]" aria-hidden="true" />
                <div>
                  <h3 className="text-lg font-bold text-[var(--danger-fg)]">
                    Outside Traditional Chart Range
                  </h3>
                  <p className="mt-1 text-sm text-[var(--text-primary)]">{fieldError.message}</p>
                </div>
              </div>
            </div>
          ) : result ? (
            <div className="flex h-full flex-col justify-between rounded-lg border border-[var(--border-default)] bg-[var(--bg-canvas)] p-6">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                    Traditional Qinggongtu Result
                  </span>
                  <span className="inline-flex items-center gap-1 rounded border border-[var(--border-default)] bg-[var(--bg-surface)] px-2 py-0.5 text-xs font-medium text-[var(--text-secondary)] tabular-nums">
                    Age {result.lunarAge} &times; Month {result.effectiveLunarMonth}
                  </span>
                </div>

                <div
                  className={`mt-4 rounded-lg border p-5 ${
                    result.prediction === "Boy"
                      ? "border-[var(--boy-border)] bg-[var(--boy-bg)] text-[var(--boy-fg)]"
                      : "border-[var(--girl-border)] bg-[var(--girl-bg)] text-[var(--girl-fg)]"
                  }`}
                >
                  <p className="text-xs font-semibold uppercase tracking-wider opacity-85">
                    Traditional Chart Prediction
                  </p>
                  <p
                    style={{ fontFamily: "var(--font-serif)" }}
                    className="mt-1 text-4xl font-bold tracking-tight"
                  >
                    It&apos;s a {result.prediction}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed opacity-90">
                    Folklore result for Lunar Age <strong>{result.lunarAge}</strong> and Lunar
                    Conception <strong>Month {result.effectiveLunarMonth}</strong>.
                  </p>
                </div>

                {result.conceptionLunar.isLeapMonth && (
                  <div className="mt-3 rounded-md border border-[var(--gold-accent)]/30 bg-[var(--gold-bg)] p-3 text-xs text-[var(--text-primary)]">
                    <strong>Leap Lunar Month Detected:</strong> Your conception date falls in{" "}
                    <strong>
                      Leap Month {result.conceptionLunar.lunarMonth} (Day{" "}
                      {result.conceptionLunar.lunarDay})
                    </strong>
                    .{" "}
                    {result.leapMonthAdjusted
                      ? `Using the 15th-day split rule, Month ${result.effectiveLunarMonth} was used.`
                      : `Using the standard rule, Month ${result.effectiveLunarMonth} was used.`}
                  </div>
                )}

                {/* Transparent Math Breakdown */}
                <dl className="mt-5 grid grid-cols-2 gap-3 border-t border-[var(--border-subtle)] pt-4 text-sm">
                  <div>
                    <dt className="text-xs text-[var(--text-muted)]">Mother&apos;s Lunar Birth Year</dt>
                    <dd className="font-semibold text-[var(--text-primary)] tabular-nums">
                      {result.motherLunarBirth.lunarYear} ({result.motherLunarBirth.yearName})
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[var(--text-muted)]">Chinese Lunar Age (Xu Sui)</dt>
                    <dd className="font-semibold text-[var(--text-primary)] tabular-nums">
                      {result.lunarAge} years{" "}
                      <span className="font-normal text-[var(--text-muted)]">
                        (Western: {result.westernAgeAtConception})
                      </span>
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[var(--text-muted)]">Conception Date Used</dt>
                    <dd className="font-semibold text-[var(--text-primary)] tabular-nums">
                      {result.estimatedConceptionISO}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[var(--text-muted)]">Lunar Conception Month</dt>
                    <dd className="font-semibold text-[var(--text-primary)] tabular-nums">
                      {result.conceptionLunar.monthLabel}, Day {result.conceptionLunar.lunarDay}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-4 text-xs text-[var(--text-muted)]">
                <span className="inline-flex items-center gap-1.5">
                  <Info className="h-3.5 w-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
                  Folklore only (~50% accuracy in studies).
                </span>
                <Link
                  href={`/chinese-gender-chart?age=${result.lunarAge}&month=${result.effectiveLunarMonth}`}
                  className="inline-flex items-center gap-1 font-semibold text-[var(--accent-primary)] hover:underline"
                >
                  <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                  View highlighted cell on full chart
                </Link>
              </div>
            </div>
          ) : (
            <div className="flex h-full flex-col items-center justify-center rounded-lg border border-dashed border-[var(--border-default)] bg-[var(--bg-canvas)] p-8 text-center">
              <Calendar className="h-8 w-8 text-[var(--text-muted)]" aria-hidden="true" />
              <p className="mt-3 text-sm font-medium text-[var(--text-primary)]">
                Enter your dates to see the lunar breakdown
              </p>
              <p className="mt-1 max-w-xs text-xs text-[var(--text-muted)]">
                We will convert your Gregorian dates to the Chinese lunisolar calendar and look up
                the Qinggongtu chart cell.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
