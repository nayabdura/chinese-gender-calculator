import Link from "next/link";
import { FOOTER_GROUPS, SITE_NAME } from "@/lib/site-config";

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-[var(--border-default)] bg-[var(--bg-subtle)]/70">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-1">
            <p
              style={{ fontFamily: "var(--font-serif)" }}
              className="text-xl font-bold text-[var(--text-primary)]"
            >
              {SITE_NAME}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
              Transparent Chinese lunar calendar conversion and traditional Qinggongtu chart lookup.
              All calculations run locally in your browser with zero data collection.
            </p>
          </div>

          {FOOTER_GROUPS.map((group) => (
            <div key={group.title}>
              <h2 className="font-sans text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                {group.title}
              </h2>
              <ul className="mt-3 space-y-2">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-[var(--text-secondary)] hover:text-[var(--accent-primary)] hover:underline"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 border-t border-[var(--border-default)] pt-6 text-xs leading-relaxed text-[var(--text-muted)]">
          <p>
            <strong>Entertainment &amp; Folklore Notice:</strong> The Chinese Gender Calculator is
            based on traditional folklore and has no scientific validity (~50% accuracy in clinical
            studies). It does not replace prenatal ultrasound, NIPT, or medical advice.
          </p>
          <p className="mt-2">
            &copy; {new Date().getFullYear()} {SITE_NAME}. All calculations happen client-side.
          </p>
        </div>
      </div>
    </footer>
  );
}
