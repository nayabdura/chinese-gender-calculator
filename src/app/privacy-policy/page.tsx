import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo-helpers";

export const metadata = buildPageMetadata({
  title: "Privacy Policy",
  description:
    "LunarNest Privacy Policy: all Chinese Gender Calculator computations run locally in your browser with zero personal date storage.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Privacy Policy", href: "/privacy-policy" },
  ];

  return (
    <>
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      <article className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-12">
        <Breadcrumbs items={breadcrumbs} />
        <h1 className="text-3xl font-bold text-[var(--text-primary)] sm:text-4xl">
          Privacy Policy
        </h1>
        <div className="mt-6 space-y-4 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
          <p>
            <strong>Zero Personal Date Collection:</strong> When you enter a birth date, conception
            date, due date, or last menstrual period into the Chinese Gender Calculator or Lunar Age
            Calculator, all calculations execute locally in your browser using JavaScript.
          </p>
          <p>
            We do not store your dates in a database, we do not transmit your inputs to an external
            API, and we do not sell or share personal information with third-party advertisers.
          </p>
        </div>
      </article>
    </>
  );
}
