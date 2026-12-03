import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo-helpers";

export const metadata = buildPageMetadata({
  title: "Chinese Gender Predictor FAQ",
  description:
    "Answers to common questions about the Chinese Gender Calculator: accuracy, Xu Sui lunar age, leap months, due dates, twins, and age limits.",
  path: "/faq",
});

const FAQS = [
  {
    q: "How accurate is the Chinese gender predictor?",
    a: "Large-scale medical studies (including a 2010 Swedish Medical Birth Registry study of 2.84 million births) found the chart is roughly 50% accurate—the same as flipping a coin. Treat it purely as cultural entertainment.",
  },
  {
    q: "How do I calculate my Chinese lunar age for the chart?",
    a: "In traditional Chinese reckoning (Xu Sui), you are 1 year old at birth and gain a year on each Chinese New Year rather than on your Gregorian birthday. Our calculator computes this automatically using astronomical lunar year boundaries.",
  },
  {
    q: "What if I only know my due date or last menstrual period (LMP)?",
    a: "Switch the input mode on the homepage calculator to 'Due Date' (we subtract 266 days / 38 weeks) or 'Last Period' (we add 14 days) to estimate your conception date.",
  },
  {
    q: "How are Chinese leap months handled?",
    a: "Roughly every 2–3 years, the Chinese calendar includes a leap lunar month. By default we map a leap month to its numbered month (e.g., Leap Month 6 = Month 6), and we also offer the traditional 15th-day split option.",
  },
  {
    q: "What if my lunar age is under 18 or over 45?",
    a: "The traditional Qinggongtu table only defines rows for maternal lunar ages 18 through 45. Our calculator validates this range and informs you rather than inventing out-of-range predictions.",
  },
  {
    q: "Does the Chinese gender chart work for twins or IVF?",
    a: "No. Because the chart is folklore rather than biology, it cannot account for fraternal twins, identical twins, or assisted reproduction.",
  },
  {
    q: "What are medically proven ways to find out a baby's sex?",
    a: "Non-invasive prenatal testing (NIPT) blood work around 10 weeks and a mid-pregnancy anatomy ultrasound around 18–22 weeks are standard clinical methods.",
  },
];

export default function FaqPage() {
  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "FAQ", href: "/faq" },
  ];

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };

  return (
    <>
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      <JsonLd data={faqJsonLd} />

      <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-12">
        <Breadcrumbs items={breadcrumbs} />

        <h1 className="text-3xl font-bold text-[var(--text-primary)] sm:text-4xl">
          Chinese Gender Calculator — Frequently Asked Questions
        </h1>
        <p className="mt-3 text-base text-[var(--text-secondary)]">
          Clear, honest answers on lunar date math, edge cases, and scientific limitations.
        </p>

        <div className="mt-8 divide-y divide-[var(--border-default)] rounded-lg border border-[var(--border-default)] bg-[var(--bg-surface)]">
          {FAQS.map((item) => (
            <section key={item.q} className="p-6">
              <h2 className="text-lg font-bold text-[var(--text-primary)]">{item.q}</h2>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">{item.a}</p>
            </section>
          ))}
        </div>

        <p className="mt-8 text-sm text-[var(--text-secondary)]">
          Have more questions?{" "}
          <Link href="/" className="font-semibold text-[var(--accent-primary)] hover:underline">
            Return to the Chinese Gender Calculator
          </Link>{" "}
          or{" "}
          <Link href="/contact" className="font-semibold text-[var(--accent-primary)] hover:underline">
            contact us
          </Link>
          .
        </p>
      </div>
    </>
  );
}
