import type { Metadata } from "next";
import Link from "next/link";
import { FadeIn } from "@/components/fade-in";
import { books } from "@/data/site";

export const metadata: Metadata = {
  title: "Books",
  description: "Novels and stories by Richard James, including The Shrinking Tiger.",
};

function statusLabel(status: (typeof books)[number]["status"]) {
  if (status === "forthcoming") return "Forthcoming";
  if (status === "published") return "Published";
  return "In progress";
}

export default function BooksPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-6 pt-28 pb-20 md:px-10 md:pt-32 md:pb-28">
      <FadeIn>
        <p className="text-[0.75rem] font-medium tracking-[0.18em] text-[var(--ink-muted)] uppercase">
          Books
        </p>
        <h1 className="font-display mt-4 max-w-2xl text-5xl leading-none md:text-6xl">
          Work for the page
        </h1>
        <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--ink-soft)]">
          A short list, kept current. Each title links through to its own page
          when one exists.
        </p>
      </FadeIn>

      <ul className="mt-16 divide-y divide-[var(--line)] border-y border-[var(--line)]">
        {books.map((book, index) => (
          <li key={book.slug}>
            <FadeIn delay={String(Math.min(index, 3)) as "0" | "1" | "2" | "3"}>
              <Link
                href={book.dedicatedPath ?? `/books/${book.slug}`}
                className="work-row group flex flex-col gap-3 py-8 md:flex-row md:items-baseline md:justify-between md:gap-10"
              >
                <div>
                  <h2 className="font-display text-3xl text-[var(--ink)] md:text-4xl">
                    {book.title}
                  </h2>
                  {book.subtitle ? (
                    <p className="mt-2 text-sm text-[var(--ink-muted)]">
                      {book.subtitle}
                    </p>
                  ) : null}
                  <p className="mt-4 max-w-2xl text-[0.95rem] leading-relaxed text-[var(--ink-soft)]">
                    {book.blurb}
                  </p>
                </div>
                <div className="shrink-0 text-left text-sm tracking-[0.08em] text-[var(--ink-muted)] uppercase md:text-right">
                  <p>{statusLabel(book.status)}</p>
                  {book.year ? <p className="mt-1">{book.year}</p> : null}
                </div>
              </Link>
            </FadeIn>
          </li>
        ))}
      </ul>
    </div>
  );
}
