import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo-helpers";

export const metadata = buildPageMetadata({
  title: "Contact",
  description:
    "Contact LunarNest for feedback, methodology questions, or corrections regarding the Chinese Gender Calculator.",
  path: "/contact",
});

export default function ContactPage() {
  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Contact", href: "/contact" },
  ];

  return (
    <>
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      <article className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-12">
        <Breadcrumbs items={breadcrumbs} />
        <h1 className="text-3xl font-bold text-[var(--text-primary)] sm:text-4xl">Contact</h1>
        <div className="mt-6 space-y-4 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
          <p>
            We welcome feedback on lunar calendar edge cases, accessibility improvements, or
            editorial accuracy.
          </p>
          <div className="rounded-lg border border-[var(--border-default)] bg-[var(--bg-surface)] p-5">
            <p className="font-semibold text-[var(--text-primary)]">Editorial &amp; Technical Desk</p>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              Email: <span className="font-mono">hello@lunarnest-calculator.example.com</span>
            </p>
            <p className="mt-2 text-xs text-[var(--text-muted)]">
              Please do not send sensitive personal health information. All calculator computations
              run locally in your browser.
            </p>
          </div>
        </div>
      </article>
    </>
  );
}
