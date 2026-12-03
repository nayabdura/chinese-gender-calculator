import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo-helpers";

export const metadata = buildPageMetadata({
  title: "Terms & Medical Disclaimer",
  description:
    "Terms of use and entertainment-only disclaimer for the LunarNest Chinese Gender Calculator.",
  path: "/terms-and-disclaimer",
});

export default function TermsAndDisclaimerPage() {
  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Terms & Disclaimer", href: "/terms-and-disclaimer" },
  ];

  return (
    <>
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      <article className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-12">
        <Breadcrumbs items={breadcrumbs} />
        <h1 className="text-3xl font-bold text-[var(--text-primary)] sm:text-4xl">
          Terms &amp; Medical Disclaimer
        </h1>
        <div className="mt-6 space-y-4 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
          <p>
            <strong>Entertainment &amp; Cultural Folklore Only:</strong> The Chinese Gender
            Calculator and Qinggongtu chart presented on LunarNest are provided strictly for
            cultural curiosity and entertainment.
          </p>
          <p>
            <strong>No Medical Advice:</strong> Predictions are not scientifically validated (~50%
            accuracy in published population studies) and must never be used as a substitute for
            prenatal medical care, ultrasound imaging, NIPT, or professional advice from a
            qualified healthcare provider.
          </p>
        </div>
      </article>
    </>
  );
}
