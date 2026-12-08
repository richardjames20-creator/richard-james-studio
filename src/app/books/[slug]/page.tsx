import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FadeIn } from "@/components/fade-in";
import { books, getBook } from "@/data/site";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return books.map((book) => ({ slug: book.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const book = getBook(slug);
  if (!book) return { title: "Book" };
  return {
    title: book.title,
    description: book.blurb,
  };
}

function statusLabel(status: (typeof books)[number]["status"]) {
  if (status === "forthcoming") return "Forthcoming";
  if (status === "published") return "Published";
  return "In progress";
}

export default async function BookPage({ params }: PageProps) {
  const { slug } = await params;
  const book = getBook(slug);
  if (!book) notFound();

  const isTiger = book.slug === "the-shrinking-tiger";

  return (
    <article
      className={
        isTiger
          ? "tiger-field min-h-[100svh] text-[var(--ink)]"
          : "min-h-[100svh]"
      }
    >
      <div className="mx-auto w-full max-w-4xl px-6 pt-28 pb-20 md:px-10 md:pt-32 md:pb-28">
        <FadeIn>
          <Link
            href="/books"
            className={`text-[0.75rem] font-medium tracking-[0.18em] uppercase ${
              isTiger
                ? "text-white/70 hover:text-white"
                : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
            }`}
          >
            Books
          </Link>
        </FadeIn>

        <FadeIn delay="1" className="mt-8">
          <p
            className={`text-[0.75rem] font-medium tracking-[0.18em] uppercase ${
              isTiger ? "text-[#9db5a8]" : "text-[var(--moss)]"
            }`}
          >
            {statusLabel(book.status)}
            {book.year ? ` · ${book.year}` : ""}
          </p>
          <h1
            className={`font-display mt-4 text-[clamp(2.8rem,8vw,5.5rem)] leading-[0.95] ${
              isTiger ? "text-[#f3f6f4]" : "text-[var(--ink)]"
            }`}
          >
            {book.title}
          </h1>
          {book.subtitle ? (
            <p
              className={`mt-4 text-lg ${
                isTiger ? "text-white/70" : "text-[var(--ink-soft)]"
              }`}
            >
              {book.subtitle}
            </p>
          ) : null}
        </FadeIn>

        {isTiger ? (
          <FadeIn delay="2" className="mt-12">
            <svg
              viewBox="0 0 640 220"
              className="h-auto w-full max-w-xl opacity-80"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden
            >
              <path
                d="M40 170 C120 90, 180 70, 260 95 C300 40, 360 35, 400 80 C460 55, 520 70, 580 120"
                stroke="rgba(243,246,244,0.35)"
                strokeWidth="1.25"
              />
              <ellipse
                cx="320"
                cy="140"
                rx="150"
                ry="42"
                fill="rgba(243,246,244,0.05)"
              />
              <path
                d="M210 145 C240 105, 280 95, 320 110 C355 95, 390 105, 420 140 C390 155, 350 165, 320 160 C285 165, 245 155, 210 145 Z"
                fill="rgba(243,246,244,0.12)"
              />
              <circle cx="285" cy="118" r="3" fill="rgba(243,246,244,0.55)" />
              <circle cx="355" cy="118" r="3" fill="rgba(243,246,244,0.55)" />
            </svg>
          </FadeIn>
        ) : null}

        <FadeIn delay="2" className="mt-12 max-w-2xl">
          <p
            className={`text-lg leading-relaxed md:text-xl ${
              isTiger ? "text-[#e4ebe7]" : "text-[var(--ink-soft)]"
            }`}
          >
            {book.blurb}
          </p>
          {isTiger ? (
            <p className="mt-8 text-sm leading-relaxed text-white/55">
              Dedicated domain:{" "}
              <span className="text-white/80">theshrinkingtiger.com</span>
              . Point that domain at this project in Vercel and visitors will
              land here automatically.
            </p>
          ) : (
            <p className="mt-8 text-sm leading-relaxed text-[var(--ink-muted)]">
              Replace this copy in{" "}
              <code className="text-[var(--ink-soft)]">src/data/site.ts</code>{" "}
              when you are ready to publish details, cover art, or buy links.
            </p>
          )}
        </FadeIn>
      </div>
    </article>
  );
}
