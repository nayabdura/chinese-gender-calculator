import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo-helpers";

export const metadata = buildPageMetadata({
  title: "About LunarNest",
  description:
    "Learn about LunarNest's commitment to transparent Chinese lunar calendar math, zero personal data tracking, and honest folklore framing.",
  path: "/about",
});

export default function AboutPage() {
  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
  ];

  return (
    <>
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      <article className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-12">
        <Breadcrumbs items={breadcrumbs} />
        <h1 className="text-3xl font-bold text-[var(--text-primary)] sm:text-4xl">
          About LunarNest
        </h1>
        <div className="mt-6 space-y-4 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
          <p>
            <strong>LunarNest</strong> was built to offer a clean, ad-free, mathematically
            transparent <strong>Chinese Gender Calculator</strong>. Most online predictors hide how
            they convert Gregorian dates, ignore Chinese leap months, or surround a simple form
            with intrusive popups.
          </p>
          <p>
            We show every step of the astronomical Chinese calendar conversion, support exact
            conception dates as well as Due Date and LMP estimates, and clearly distinguish
            traditional folklore from medical science.
          </p>
          <p>
            Read our{" "}
            <Link href="/privacy-policy" className="font-semibold text-[var(--accent-primary)] hover:underline">
              Privacy Policy
            </Link>{" "}
            or{" "}
            <Link href="/accuracy-and-limitations" className="font-semibold text-[var(--accent-primary)] hover:underline">
              Accuracy &amp; Limitations
            </Link>{" "}
            for full details.
          </p>
        </div>
      </article>
    </>
  );
}
