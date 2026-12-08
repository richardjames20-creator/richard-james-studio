"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";

export function SiteFooter() {
  const pathname = usePathname();
  const onDark = pathname === "/books/the-shrinking-tiger";

  return (
    <footer
      className={cn(
        "mt-auto border-t",
        onDark
          ? "border-white/10 bg-[#1a2421] text-[#f3f6f4]"
          : "border-[var(--line)]",
      )}
    >
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-6 py-10 md:flex-row md:items-center md:justify-between md:px-10">
        <div>
          <p
            className={cn(
              "font-display text-base",
              onDark ? "text-[#f3f6f4]" : "text-[var(--ink)]",
            )}
          >
            {site.brand}
          </p>
          <p
            className={cn(
              "mt-1 text-sm",
              onDark ? "text-white/55" : "text-[var(--ink-muted)]",
            )}
          >
            {site.tagline}
          </p>
        </div>
        <div
          className={cn(
            "flex flex-wrap items-center gap-5 text-sm",
            onDark ? "text-white/65" : "text-[var(--ink-soft)]",
          )}
        >
          <Link
            href="/books"
            className={cn(
              "transition-colors",
              onDark ? "hover:text-white" : "hover:text-[var(--ink)]",
            )}
          >
            Books
          </Link>
          <Link
            href="/film"
            className={cn(
              "transition-colors",
              onDark ? "hover:text-white" : "hover:text-[var(--ink)]",
            )}
          >
            Film
          </Link>
          <a
            href={`mailto:${site.email}`}
            className={cn(
              "transition-colors",
              onDark ? "hover:text-white" : "hover:text-[var(--ink)]",
            )}
          >
            Contact
          </a>
        </div>
      </div>
    </footer>
  );
}
