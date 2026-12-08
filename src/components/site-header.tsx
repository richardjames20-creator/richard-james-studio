"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";

const links = [
  { href: "/books", label: "Books" },
  { href: "/film", label: "Film" },
  { href: "/about", label: "About" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const onDark = pathname === "/books/the-shrinking-tiger";

  return (
    <header className="site-header absolute inset-x-0 top-0 z-20">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-6 md:px-10">
        <Link
          href="/"
          className={cn(
            "font-display text-lg tracking-[0.02em] transition-opacity hover:opacity-70",
            onDark ? "text-[#f3f6f4]" : "text-[var(--ink)]",
          )}
        >
          {site.name}
        </Link>
        <nav aria-label="Primary" className="flex items-center gap-6 md:gap-8">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "nav-link text-[0.75rem] font-medium tracking-[0.14em] uppercase",
                onDark
                  ? "text-[#d7e0db] hover:text-white"
                  : "text-[var(--ink-soft)]",
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
