import Link from "next/link";
import { site } from "@/data/site";

const links = [
  { href: "/books", label: "Books" },
  { href: "/film", label: "Film" },
  { href: "/about", label: "About" },
];

export function SiteHeader() {
  return (
    <header className="site-header absolute inset-x-0 top-0 z-20">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-6 md:px-10">
        <Link
          href="/"
          className="font-display text-lg tracking-[0.02em] text-[var(--ink)] transition-opacity hover:opacity-70"
        >
          {site.name}
        </Link>
        <nav aria-label="Primary" className="flex items-center gap-6 md:gap-8">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="nav-link text-[0.8rem] font-medium tracking-[0.14em] text-[var(--ink-soft)] uppercase"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
