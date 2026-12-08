import Link from "next/link";
import { site } from "@/data/site";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-[var(--line)]">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-6 py-10 md:flex-row md:items-center md:justify-between md:px-10">
        <div>
          <p className="font-display text-base text-[var(--ink)]">{site.brand}</p>
          <p className="mt-1 text-sm text-[var(--ink-muted)]">{site.tagline}</p>
        </div>
        <div className="flex flex-wrap items-center gap-5 text-sm text-[var(--ink-soft)]">
          <Link href="/books" className="transition-colors hover:text-[var(--ink)]">
            Books
          </Link>
          <Link href="/film" className="transition-colors hover:text-[var(--ink)]">
            Film
          </Link>
          <a
            href={`mailto:${site.email}`}
            className="transition-colors hover:text-[var(--ink)]"
          >
            Contact
          </a>
        </div>
      </div>
    </footer>
  );
}
