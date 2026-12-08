import Link from "next/link";
import { FadeIn } from "@/components/fade-in";
import { books, films, site } from "@/data/site";

export default function HomePage() {
  const featured = books.find((book) => book.featured) ?? books[0];

  return (
    <>
      <section className="relative flex min-h-[100svh] items-end overflow-hidden pb-16 pt-28 md:items-end md:pb-24">
        <div className="hero-atmosphere" aria-hidden />
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-[52%] md:h-[58%]"
          aria-hidden
        >
          <svg
            viewBox="0 0 1440 520"
            preserveAspectRatio="xMidYMax slice"
            className="h-full w-full"
          >
            <path
              d="M0 320 C180 260, 280 250, 420 290 C560 330, 640 220, 780 250 C930 285, 1040 210, 1180 240 C1280 260, 1360 300, 1440 280 L1440 520 L0 520 Z"
              fill="color-mix(in oklab, var(--moss) 18%, transparent)"
            />
            <path
              d="M0 380 C220 340, 340 360, 500 390 C680 425, 760 330, 920 355 C1080 380, 1200 340, 1440 360 L1440 520 L0 520 Z"
              fill="color-mix(in oklab, var(--ink) 10%, transparent)"
            />
            <path
              d="M0 430 C160 410, 300 440, 460 450 C700 465, 820 410, 980 430 C1140 450, 1280 430, 1440 445 L1440 520 L0 520 Z"
              fill="color-mix(in oklab, var(--ink) 16%, transparent)"
            />
          </svg>
        </div>
        <div className="relative z-10 mx-auto w-full max-w-6xl px-6 md:px-10">
          <FadeIn>
            <h1 className="font-display max-w-4xl text-[clamp(3.6rem,11vw,7rem)] leading-[0.9] font-medium tracking-[-0.02em] text-[var(--ink)]">
              {site.brand}
            </h1>
          </FadeIn>
          <FadeIn delay="1">
            <p className="mt-6 max-w-md text-base leading-relaxed text-[var(--ink-soft)] md:text-lg">
              {site.tagline}
            </p>
          </FadeIn>
          <FadeIn delay="2" className="mt-10 flex flex-wrap gap-3">
            <Link
              href="/books"
              className="inline-flex h-11 items-center justify-center rounded-md bg-[var(--ink)] px-5 text-[0.8rem] font-medium tracking-[0.12em] text-[var(--paper)] uppercase transition-opacity hover:opacity-85"
            >
              Books
            </Link>
            <Link
              href="/film"
              className="inline-flex h-11 items-center justify-center rounded-md border border-[var(--ink)]/20 bg-white/40 px-5 text-[0.8rem] font-medium tracking-[0.12em] text-[var(--ink)] uppercase backdrop-blur-sm transition-colors hover:bg-white/70"
            >
              Film
            </Link>
          </FadeIn>
        </div>
      </section>

      <section className="border-t border-[var(--line)] bg-[color-mix(in_oklab,white_55%,transparent)]">
        <div className="mx-auto grid w-full max-w-6xl gap-12 px-6 py-20 md:grid-cols-[1.1fr_0.9fr] md:gap-16 md:px-10 md:py-24">
          <FadeIn>
            <p className="text-[0.75rem] font-medium tracking-[0.18em] text-[var(--ink-muted)] uppercase">
              Featured
            </p>
            <h2 className="font-display mt-4 text-4xl leading-tight md:text-5xl">
              {featured.title}
            </h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--ink-soft)]">
              {featured.blurb}
            </p>
            <Link
              href={featured.dedicatedPath ?? `/books/${featured.slug}`}
              className="mt-8 inline-flex text-sm font-medium tracking-[0.08em] text-[var(--moss)] uppercase underline-offset-4 hover:underline"
            >
              Visit the book page
            </Link>
          </FadeIn>

          <FadeIn delay="1" className="flex flex-col justify-end gap-8">
            <div>
              <p className="text-[0.75rem] font-medium tracking-[0.18em] text-[var(--ink-muted)] uppercase">
                On this site
              </p>
              <ul className="mt-4 space-y-3 text-[var(--ink-soft)]">
                <li>
                  <Link href="/books" className="hover:text-[var(--ink)]">
                    Books
                  </Link>
                </li>
                <li>
                  <Link href="/film" className="hover:text-[var(--ink)]">
                    Film projects
                  </Link>
                </li>
                <li>
                  <Link href="/about" className="hover:text-[var(--ink)]">
                    About
                  </Link>
                </li>
              </ul>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-[var(--ink-muted)]">
              {books.length} title{books.length === 1 ? "" : "s"} and{" "}
              {films.length} film project{films.length === 1 ? "" : "s"}{" "}
              currently listed.
            </p>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
