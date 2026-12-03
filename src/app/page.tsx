import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen, Calendar, ShieldCheck, Table2 } from "lucide-react";
import { GenderCalculator } from "@/components/GenderCalculator";
import { JsonLd } from "@/components/JsonLd";
import { buildPageMetadata } from "@/lib/seo-helpers";
import { SITE_NAME, SITE_URL } from "@/lib/site-config";

export const metadata = buildPageMetadata({
  title: "Chinese Gender Calculator — Traditional Lunar Predictor & Chart",
  description:
    "Free Chinese Gender Calculator with automatic Gregorian-to-lunar date conversion, Xu Sui lunar age math, leap month detection, and the 18–45 Qinggongtu chart.",
  path: "/",
});

export default function HomePage() {
  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: SITE_URL,
    description:
      "Traditional Chinese Gender Calculator and educational guide to the Chinese lunar calendar and Qinggongtu birth chart.",
  };

  const webAppJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Chinese Gender Calculator",
    url: SITE_URL,
    applicationCategory: "LifestyleApplication",
    operatingSystem: "Any",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
  };

  return (
    <>
      <JsonLd data={websiteJsonLd} />
      <JsonLd data={webAppJsonLd} />

      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
        {/* Hero */}
        <section className="grid items-center gap-8 pb-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent-primary)]">
              Traditional Qinggongtu &amp; Astronomical Lunar Conversion
            </p>
            <h1 className="mt-2 text-4xl font-bold leading-tight text-[var(--text-primary)] sm:text-5xl">
              Chinese Gender Calculator
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
              Convert your birth date and conception, due date, or last menstrual period into the
              traditional Chinese lunisolar calendar. See your exact <em>Xu Sui</em> lunar age,
              lunar conception month, and Qinggongtu chart prediction—with full mathematical
              transparency.
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-[10px] border border-[var(--border-default)] bg-[var(--bg-surface)]">
              <Image
                src="/images/hero-lunar-phases.jpg"
                alt="Minimalist editorial illustration of crescent and full moon phases above botanical plum-blossom branches on warm ivory paper"
                width={1344}
                height={768}
                priority
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="h-auto w-full object-cover"
              />
            </div>
          </div>
        </section>

        {/* Main Interactive Calculator */}
        <GenderCalculator />

        {/* Honest Folklore & Medical Notice */}
        <section
          aria-label="Folklore and medical disclaimer"
          className="mt-8 rounded-lg border border-[var(--border-default)] bg-[var(--bg-subtle)]/60 p-5 sm:p-6"
        >
          <div className="flex items-start gap-3">
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent-primary)]" aria-hidden="true" />
            <div className="text-sm leading-relaxed text-[var(--text-secondary)]">
              <h2 className="font-sans text-sm font-bold text-[var(--text-primary)]">
                For Cultural Curiosity &amp; Entertainment Only
              </h2>
              <p className="mt-1">
                The Chinese gender prediction chart is a traditional folklore tool, not a medical
                diagnostic. Large-scale demographic research—including a 2010 Swedish Medical Birth
                Registry study of 2.84 million births—found its accuracy to be roughly{" "}
                <strong>50%</strong>, equivalent to chance. For reliable medical determination of
                fetal sex, consult your healthcare provider about{" "}
                <strong>non-invasive prenatal testing (NIPT)</strong> or a{" "}
                <strong>mid-pregnancy anatomy ultrasound</strong>.{" "}
                <Link
                  href="/accuracy-and-limitations"
                  className="font-semibold text-[var(--accent-primary)] hover:underline"
                >
                  Read the scientific evidence
                </Link>
                .
              </p>
            </div>
          </div>
        </section>

        {/* Quick Methodology & Internal Links */}
        <section className="mt-14">
          <h2 className="text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
            How This Chinese Baby Gender Calculator Works
          </h2>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            Most online predictors hide the underlying calendar math. We show every step of the
            traditional conversion so you can verify how your result is derived.
          </p>

          <div className="mt-6 grid gap-6 md:grid-cols-3">
            <article className="rounded-lg border border-[var(--border-default)] bg-[var(--bg-surface)] p-5">
              <Calendar className="h-5 w-5 text-[var(--accent-primary)]" aria-hidden="true" />
              <h3 className="mt-3 text-lg font-bold text-[var(--text-primary)]">
                1. Chinese Lunar Age (Xu Sui)
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                Traditional Chinese age counts a newborn as 1 year old at birth and adds a year at
                each Chinese New Year, making your lunar age 1 to 2 years higher than your Western
                age.
              </p>
              <Link
                href="/lunar-age-calculator"
                className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-[var(--accent-primary)] hover:underline"
              >
                Try the Lunar Age Calculator <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </article>

            <article className="rounded-lg border border-[var(--border-default)] bg-[var(--bg-surface)] p-5">
              <BookOpen className="h-5 w-5 text-[var(--accent-primary)]" aria-hidden="true" />
              <h3 className="mt-3 text-lg font-bold text-[var(--text-primary)]">
                2. Lunar Month &amp; Leap Months
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                Chinese lunar months begin on each new moon and occasionally include an intercalary
                leap month. Our converter detects leap months automatically and lets you choose the
                chart convention.
              </p>
              <Link
                href="/chinese-lunar-calendar"
                className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-[var(--accent-primary)] hover:underline"
              >
                Explore the Lunar Calendar <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </article>

            <article className="rounded-lg border border-[var(--border-default)] bg-[var(--bg-surface)] p-5">
              <Table2 className="h-5 w-5 text-[var(--accent-primary)]" aria-hidden="true" />
              <h3 className="mt-3 text-lg font-bold text-[var(--text-primary)]">
                3. Qinggongtu 18–45 Grid
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                Your lunar age row (18–45) and lunar conception month column (1–12) intersect on the
                traditional Qing Dynasty birth chart to yield a Boy or Girl folklore prediction.
              </p>
              <Link
                href="/chinese-gender-chart"
                className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-[var(--accent-primary)] hover:underline"
              >
                View Full 18–45 Chart <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </article>
          </div>
        </section>
      </div>
    </>
  );
}
