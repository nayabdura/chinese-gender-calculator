import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo-helpers";

export const metadata = buildPageMetadata({
  title: "Chinese Lunar Calendar & Leap Months Explained",
  description:
    "Understand how the Chinese lunisolar calendar differs from the Gregorian calendar, how lunar conception months work, and how leap months are handled.",
  path: "/chinese-lunar-calendar",
});

export default function ChineseLunarCalendarPage() {
  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Chinese Lunar Calendar", href: "/chinese-lunar-calendar" },
  ];

  return (
    <>
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />

      <article className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-12">
        <Breadcrumbs items={breadcrumbs} />

        <h1 className="text-3xl font-bold text-[var(--text-primary)] sm:text-4xl">
          Chinese Lunar Calendar &amp; Leap Months Explained
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">
          The Chinese calendar is <strong>lunisolar</strong>—it tracks moon phases for months while
          adding occasional leap months to stay aligned with the solar seasons.
        </p>

        <div className="mt-6 overflow-hidden rounded-[10px] border border-[var(--border-default)] bg-[var(--bg-surface)]">
          <Image
            src="/images/lunar-calendar-illustration.jpg"
            alt="Minimalist editorial illustration of a brushed gold lunar phase dial and rice paper scroll on warm ivory"
            width={1344}
            height={768}
            sizes="(max-width: 896px) 100vw, 896px"
            className="h-auto w-full object-cover"
          />
        </div>

        <div className="mt-8 space-y-6 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
          <section>
            <h2 className="text-2xl font-bold text-[var(--text-primary)]">
              Gregorian Months vs. Chinese Lunar Months
            </h2>
            <p className="mt-2">
              A Gregorian month has 28 to 31 days and does not track the moon. A Chinese lunar
              month always begins on the day of the new moon and lasts 29 or 30 days. Because 12
              lunar months total about 354 days (11 days shorter than a solar year), Chinese New
              Year shifts between late January and mid-February each year.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[var(--text-primary)]">
              How Intercalary (Leap) Lunar Months Work
            </h2>
            <p className="mt-2">
              Roughly every 2 to 3 years, the Chinese calendar inserts an extra{" "}
              <strong>leap month</strong> (<em>Run Yue</em>), such as the Leap 6th Month in 2025.
              Because the traditional{" "}
              <Link href="/chinese-gender-chart" className="font-semibold text-[var(--accent-primary)] hover:underline">
                Qinggongtu chart
              </Link>{" "}
              only has 12 month columns, two conventions exist:
            </p>
            <ul className="mt-3 list-disc space-y-2 pl-5">
              <li>
                <strong>Standard Rule:</strong> Count the leap month as its numbered month (for
                example, Leap Month 6 maps to Month 6).
              </li>
              <li>
                <strong>15th-Day Split Custom:</strong> Days 1–15 of the leap month use the
                numbered month, while days 16–30 shift to the following month.
              </li>
            </ul>
            <p className="mt-3">
              Our{" "}
              <Link href="/" className="font-semibold text-[var(--accent-primary)] hover:underline">
                Chinese Gender Calculator
              </Link>{" "}
              automatically flags when a conception date lands in a leap month and lets you switch
              between both rules.
            </p>
          </section>
        </div>
      </article>
    </>
  );
}
