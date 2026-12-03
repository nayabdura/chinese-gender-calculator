import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { QinggongtuTable } from "@/components/QinggongtuTable";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo-helpers";

export const metadata = buildPageMetadata({
  title: "Chinese Gender Prediction Chart (18–45 Full Table)",
  description:
    "Explore the complete traditional Chinese Gender Prediction Chart (Qinggongtu) for maternal lunar ages 18 to 45 and lunar conception months 1 to 12.",
  path: "/chinese-gender-chart",
});

export default async function ChineseGenderChartPage({
  searchParams,
}: {
  searchParams: Promise<{ age?: string; month?: string }>;
}) {
  const params = await searchParams;
  const parsedAge = params.age ? Number.parseInt(params.age, 10) : undefined;
  const parsedMonth = params.month ? Number.parseInt(params.month, 10) : undefined;

  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Chinese Gender Chart", href: "/chinese-gender-chart" },
  ];

  return (
    <>
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />

      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
        <Breadcrumbs items={breadcrumbs} />

        <header className="max-w-3xl">
          <h1 className="text-3xl font-bold text-[var(--text-primary)] sm:text-4xl">
            Chinese Gender Prediction Chart (Ages 18–45)
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">
            The traditional <em>Qinggongtu</em> (Qing Dynasty birth chart) maps a mother&apos;s{" "}
            <strong>Chinese lunar age</strong> (rows 18–45) against the{" "}
            <strong>Chinese lunar month of conception</strong> (columns M1–M12).
          </p>
        </header>

        <div className="mt-8">
          <QinggongtuTable highlightAge={parsedAge} highlightMonth={parsedMonth} />
        </div>

        <section className="mt-10 grid gap-6 md:grid-cols-2">
          <div className="rounded-lg border border-[var(--border-default)] bg-[var(--bg-surface)] p-6">
            <h2 className="text-xl font-bold text-[var(--text-primary)]">
              How to Read This Chart Correctly
            </h2>
            <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm text-[var(--text-secondary)]">
              <li>
                Do not use your Western birthday age directly—find your{" "}
                <Link href="/lunar-age-calculator" className="font-semibold text-[var(--accent-primary)] hover:underline">
                  Chinese lunar age (Xu Sui)
                </Link>{" "}
                at the time of conception.
              </li>
              <li>
                Convert your Gregorian conception date into the{" "}
                <Link href="/chinese-lunar-calendar" className="font-semibold text-[var(--accent-primary)] hover:underline">
                  Chinese lunar month
                </Link>
                , especially if conception occurred in January, February, or a leap month.
              </li>
              <li>
                Find the intersection of your lunar age row and lunar month column, or let our{" "}
                <Link href="/" className="font-semibold text-[var(--accent-primary)] hover:underline">
                  Chinese Gender Calculator
                </Link>{" "}
                compute both automatically.
              </li>
            </ol>
          </div>

          <div className="rounded-lg border border-[var(--border-default)] bg-[var(--bg-surface)] p-6">
            <h2 className="text-xl font-bold text-[var(--text-primary)]">
              Note on Published Chart Variations
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
              Because the Qinggongtu has been reprinted across many almanacs and modern parenting
              websites, minor cell-level differences exist in a few rows (for example, age 20 months
              6–12) between circulating editions. All versions are traditional folklore with roughly
              50% accuracy in population studies.
            </p>
          </div>
        </section>
      </div>
    </>
  );
}
