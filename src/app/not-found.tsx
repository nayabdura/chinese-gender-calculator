import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-20 text-center sm:px-6">
      <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent-primary)]">
        404 &mdash; Page Not Found
      </p>
      <h1 className="mt-2 text-3xl font-bold text-[var(--text-primary)] sm:text-4xl">
        We couldn&apos;t find that page
      </h1>
      <p className="mt-3 text-sm text-[var(--text-secondary)] sm:text-base">
        The link may be outdated or moved. Use the Chinese Gender Calculator or explore the full
        Qinggongtu chart below.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="rounded-md bg-[var(--accent-primary)] px-4 py-2 text-sm font-semibold text-white hover:bg-[var(--accent-hover)]"
        >
          Go to Calculator
        </Link>
        <Link
          href="/chinese-gender-chart"
          className="rounded-md border border-[var(--border-default)] bg-[var(--bg-surface)] px-4 py-2 text-sm font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]"
        >
          View Full Chart
        </Link>
      </div>
    </div>
  );
}
