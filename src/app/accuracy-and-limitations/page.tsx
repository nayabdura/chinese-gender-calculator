import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo-helpers";
import { SITE_URL } from "@/lib/site-config";

export const metadata = buildPageMetadata({
  title: "Is the Chinese Gender Chart Accurate? Scientific Evidence & Limits",
  description:
    "Review the 2010 Swedish Medical Birth Registry study of 2.84 million births, why the Chinese Gender Calculator is ~50% accurate, and medically proven prenatal sex tests.",
  path: "/accuracy-and-limitations",
});

export default function AccuracyAndLimitationsPage() {
  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Accuracy & Limitations", href: "/accuracy-and-limitations" },
  ];

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Is the Chinese Gender Chart Accurate? Scientific Evidence & Limits",
    description: metadata.description,
    mainEntityOfPage: `${SITE_URL}/accuracy-and-limitations`,
  };

  return (
    <>
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      <JsonLd data={articleJsonLd} />

      <article className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-12">
        <Breadcrumbs items={breadcrumbs} />

        <h1 className="text-3xl font-bold text-[var(--text-primary)] sm:text-4xl">
          Is the Chinese Gender Chart Accurate?
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">
          Short answer: <strong>No.</strong> While popular folklore claims high accuracy, large-scale
          medical research shows the Chinese gender prediction chart performs at roughly{" "}
          <strong>50%</strong>—the same odds as flipping a coin.
        </p>

        <div className="mt-8 space-y-8 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
          <section className="rounded-lg border border-[var(--border-default)] bg-[var(--bg-surface)] p-6">
            <h2 className="text-xl font-bold text-[var(--text-primary)]">
              The 2010 Swedish Medical Birth Registry Study
            </h2>
            <p className="mt-2">
              In 2010, epidemiologist Eduardo Villamor and colleagues analyzed population-based
              data from <strong>2,840,755 singleton births</strong> recorded in the Swedish Medical
              Birth Registry between 1973 and 2006. Using recorded dates of last menstrual period
              and maternal age, they converted each pregnancy to Chinese lunar age and lunar
              conception month and compared the chart&apos;s forecast against actual birth sex.
            </p>
            <ul className="mt-3 list-disc space-y-1.5 pl-5">
              <li>
                <strong>Overall accuracy:</strong> Approximately <strong>50%</strong>.
              </li>
              <li>
                <strong>Cohen&apos;s kappa statistic:</strong> <strong>0.0002</strong> (a kappa of 0
                indicates zero predictive power beyond random chance).
              </li>
              <li>
                <strong>Subgroup checks:</strong> Adjusting for maternal age, BMI, education, or
                parity did not improve predictive accuracy.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[var(--text-primary)]">
              Why People Sometimes Feel It Worked
            </h2>
            <p className="mt-2">
              Because human sex at birth is close to a 50/50 outcome, any binary predictor will be
              &ldquo;right&rdquo; about half the time by coincidence. Parents whose prediction
              matches are also more likely to remember and share the result (confirmation bias).
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[var(--text-primary)]">
              Medically Reliable Ways to Learn Fetal Sex
            </h2>
            <div className="mt-4 overflow-x-auto rounded-lg border border-[var(--border-default)] bg-[var(--bg-surface)]">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-[var(--border-default)] bg-[var(--bg-subtle)] text-xs uppercase text-[var(--text-secondary)]">
                  <tr>
                    <th className="px-4 py-3">Method</th>
                    <th className="px-4 py-3">Typical Timing</th>
                    <th className="px-4 py-3">Clinical Role</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-subtle)]">
                  <tr>
                    <td className="px-4 py-3 font-semibold text-[var(--text-primary)]">
                      NIPT (Non-Invasive Prenatal Testing)
                    </td>
                    <td className="px-4 py-3">From ~10 weeks</td>
                    <td className="px-4 py-3">
                      Blood test analyzing cell-free fetal DNA (~99%+ accuracy for sex chromosomes)
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-semibold text-[var(--text-primary)]">
                      Anatomy Ultrasound
                    </td>
                    <td className="px-4 py-3">18–22 weeks</td>
                    <td className="px-4 py-3">
                      Standard clinical imaging scan when fetal position permits clear visualization
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-semibold text-[var(--text-primary)]">
                      Chinese Gender Calculator
                    </td>
                    <td className="px-4 py-3">Anytime</td>
                    <td className="px-4 py-3">
                      Cultural tradition &amp; entertainment only (~50% chance)
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>
        </div>

        <div className="mt-10 flex flex-wrap gap-3">
          <Link
            href="/"
            className="rounded-md bg-[var(--accent-primary)] px-4 py-2 text-sm font-semibold text-white hover:bg-[var(--accent-hover)]"
          >
            Try the Calculator for Fun
          </Link>
          <Link
            href="/faq"
            className="rounded-md border border-[var(--border-default)] bg-[var(--bg-surface)] px-4 py-2 text-sm font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]"
          >
            Read Common Questions
          </Link>
        </div>
      </article>
    </>
  );
}
