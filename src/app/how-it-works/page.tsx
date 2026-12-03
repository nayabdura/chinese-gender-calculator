import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo-helpers";
import { SITE_URL } from "@/lib/site-config";

export const metadata = buildPageMetadata({
  title: "How Does the Chinese Gender Calculator Work?",
  description:
    "Step-by-step explanation of how the Chinese Gender Calculator converts Gregorian dates to lunar age and lunar conception month, plus the folklore origin of the Qinggongtu.",
  path: "/how-it-works",
});

export default function HowItWorksPage() {
  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "How It Works", href: "/how-it-works" },
  ];

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "How Does the Chinese Gender Calculator Work?",
    description: metadata.description,
    mainEntityOfPage: `${SITE_URL}/how-it-works`,
  };

  return (
    <>
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      <JsonLd data={articleJsonLd} />

      <article className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-12">
        <Breadcrumbs items={breadcrumbs} />

        <h1 className="text-3xl font-bold text-[var(--text-primary)] sm:text-4xl">
          How Does the Chinese Gender Calculator Work?
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">
          The Chinese Gender Calculator automates a three-step traditional lookup based on the{" "}
          <strong>Chinese lunisolar calendar</strong> and the <strong>Qinggongtu</strong> (Qing
          Dynasty gender prediction chart).
        </p>

        <div className="mt-8 space-y-8 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
          <section>
            <h2 className="text-2xl font-bold text-[var(--text-primary)]">
              Step 1: Convert Mother&apos;s Birth Date to Chinese Lunar Age
            </h2>
            <p className="mt-2">
              In traditional Chinese age reckoning (<em>Xu Sui</em>), a baby is counted as{" "}
              <strong>1 year old at birth</strong>, and everyone gains one year on{" "}
              <strong>Chinese New Year</strong> rather than on their Gregorian birthday. As a
              result, your Chinese lunar age is calculated as:
            </p>
            <p className="mt-3 rounded-md border border-[var(--border-default)] bg-[var(--bg-surface)] px-4 py-3 font-mono text-sm text-[var(--text-primary)]">
              Lunar Age = Lunar Year of Conception &minus; Lunar Year of Birth + 1
            </p>
            <p className="mt-3">
              For example, a mother born on January 15, 1995 (before the January 31, 1995 Chinese
              New Year) belongs to lunar birth year 1994. If she conceives on February 15, 2025
              (lunar year 2025), her Western age is 30, but her Chinese lunar age is{" "}
              <code className="rounded bg-[var(--bg-subtle)] px-1.5 py-0.5">2025 - 1994 + 1 = 32</code>.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[var(--text-primary)]">
              Step 2: Determine the Lunar Conception Month
            </h2>
            <p className="mt-2">
              Chinese lunar months begin on each astronomical new moon and typically start 20 to 50
              days later than Gregorian calendar months. When you enter an Estimated Due Date
              (EDD), our calculator subtracts 266 days (38 weeks) to estimate conception; when you
              enter a Last Menstrual Period (LMP), it adds 14 days. It then converts that date
              using standard ICU Chinese calendar astronomy.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[var(--text-primary)]">
              Step 3: Cross-Reference the Qinggongtu Chart
            </h2>
            <p className="mt-2">
              Once your lunar age (18–45) and lunar conception month (1–12) are known, the
              calculator looks up the intersecting cell on the{" "}
              <Link href="/chinese-gender-chart" className="font-semibold text-[var(--accent-primary)] hover:underline">
                18–45 Chinese Gender Prediction Chart
              </Link>
              .
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[var(--text-primary)]">
              Folklore Origin vs. Historical Record
            </h2>
            <p className="mt-2">
              Popular legend claims the chart was discovered in a royal Qing Dynasty tomb near
              Beijing over 700 years ago. However, historians and researchers note that verifiable
              printed records of the modern chart only surfaced much more recently, and the chart
              is best understood as cultural folklore rather than an ancient medical science.
            </p>
          </section>
        </div>

        <div className="mt-10 rounded-lg border border-[var(--border-default)] bg-[var(--bg-surface)] p-6">
          <p className="text-sm font-semibold text-[var(--text-primary)]">
            Ready to test your dates?
          </p>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            Run the calculation locally in your browser with full step-by-step lunar math.
          </p>
          <Link
            href="/"
            className="mt-4 inline-flex rounded-md bg-[var(--accent-primary)] px-4 py-2 text-sm font-semibold text-white hover:bg-[var(--accent-hover)]"
          >
            Open Chinese Gender Calculator
          </Link>
        </div>
      </article>
    </>
  );
}
