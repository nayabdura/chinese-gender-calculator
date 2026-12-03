import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { LunarAgeTool } from "@/components/LunarAgeTool";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo-helpers";

export const metadata = buildPageMetadata({
  title: "Chinese Lunar Age Calculator (Xu Sui)",
  description:
    "Calculate your traditional Chinese lunar age (Xu Sui) from your Gregorian birth date and a target conception date, accounting for Chinese New Year boundaries.",
  path: "/lunar-age-calculator",
});

export default function LunarAgeCalculatorPage() {
  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Lunar Age Calculator", href: "/lunar-age-calculator" },
  ];

  return (
    <>
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />

      <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-12">
        <Breadcrumbs items={breadcrumbs} />

        <h1 className="text-3xl font-bold text-[var(--text-primary)] sm:text-4xl">
          Chinese Lunar Age Calculator (Xu Sui)
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">
          Before reading the{" "}
          <Link href="/chinese-gender-chart" className="font-semibold text-[var(--accent-primary)] hover:underline">
            Chinese gender prediction chart
          </Link>
          , you need your traditional Chinese lunar age (<em>Xu Sui</em>), which differs from your
          Western age by 1 or 2 years.
        </p>

        <div className="mt-8">
          <LunarAgeTool />
        </div>

        <section className="mt-10 space-y-4 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
          <h2 className="text-2xl font-bold text-[var(--text-primary)]">
            Why Lunar Age Can Be 1 or 2 Years Higher
          </h2>
          <p>
            Under traditional Chinese age reckoning, a newborn starts at <strong>1 year old</strong>{" "}
            at birth (counting gestation as the first year), and everyone ages up together on{" "}
            <strong>Chinese New Year</strong> rather than on their individual birthday.
          </p>
          <p>
            If your birthday falls in January or February <em>before</em> that year&apos;s Chinese
            New Year, your lunar birth year belongs to the previous Chinese calendar year—making
            your lunar age 2 years higher than your Western age for much of the year.
          </p>
        </section>
      </div>
    </>
  );
}
