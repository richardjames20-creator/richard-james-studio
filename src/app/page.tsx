import Image from "next/image";
import { Suspense } from "react";
import { FadeIn } from "@/components/fade-in";
import { ScrollToHash } from "@/components/scroll-to-hash";
import { books, films, site } from "@/data/site";

function statusBook(status: (typeof books)[number]["status"]) {
  if (status === "forthcoming") return "Forthcoming";
  if (status === "published") return "Published";
  return "In progress";
}

function statusFilm(status: (typeof films)[number]["status"]) {
  if (status === "released") return "Released";
  if (status === "in-production") return "In production";
  return "In development";
}

export default function HomePage() {
  const featured = books.find((book) => book.featured) ?? books[0];

  return (
    <div className="min-h-full">
      <Suspense fallback={null}>
        <ScrollToHash />
      </Suspense>

      <section className="relative overflow-hidden">
        <div className="hero-atmosphere" aria-hidden />
        <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col justify-center gap-10 px-6 py-16 md:min-h-[70svh] md:flex-row md:items-center md:justify-between md:gap-16 md:px-10 md:py-24">
          <div className="max-w-3xl">
            <FadeIn>
              <h1 className="font-display text-[clamp(3.2rem,9vw,6.5rem)] leading-[0.92] font-medium tracking-[-0.02em] text-[var(--ink)]">
                {site.brand}
              </h1>
            </FadeIn>
            <FadeIn delay="1">
              <p className="mt-5 max-w-md text-base leading-relaxed text-[var(--ink-soft)] md:text-lg">
                {site.tagline}
              </p>
            </FadeIn>
          </div>
          <FadeIn delay="2" className="shrink-0">
            <Image
              src={site.portrait}
              alt={site.name}
              width={160}
              height={160}
              priority
              className="hero-portrait size-28 rounded-full object-cover object-[center_18%] md:size-36"
            />
          </FadeIn>
        </div>
      </section>

      <section
        id="the-shrinking-tiger"
        className="scroll-mt-0 bg-[var(--tiger-night)] text-white"
      >
        <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-6 py-20 md:grid-cols-2 md:gap-16 md:px-10 md:py-28">
          <FadeIn className="order-2 md:order-1">
            <p className="text-[0.75rem] font-medium tracking-[0.2em] text-[var(--tiger-orange)] uppercase">
              Featured book
            </p>
            <div className="mt-6 max-w-md">
              <Image
                src="/images/shrinking-tiger-title.png"
                alt="The Shrinking Tiger"
                width={1240}
                height={794}
                className="h-auto w-full"
              />
            </div>
            {featured.pitch ? (
              <p className="font-display mt-8 max-w-md text-2xl leading-snug text-white md:text-3xl">
                {featured.pitch}
              </p>
            ) : null}
            <p className="mt-5 max-w-md text-base leading-relaxed text-[var(--tiger-mist)] md:text-lg">
              {featured.blurb}
            </p>
            <p className="mt-6 text-sm tracking-[0.12em] text-white/45 uppercase">
              {statusBook(featured.status)}
              {featured.subtitle ? ` · ${featured.subtitle}` : ""}
            </p>
          </FadeIn>
          <FadeIn delay="1" className="order-1 md:order-2">
            <Image
              src="/images/shrinking-tiger-art.png"
              alt="Illustration from The Shrinking Tiger"
              width={1200}
              height={1480}
              className="mx-auto h-auto w-full max-w-md"
              priority
            />
          </FadeIn>
        </div>
      </section>

      <section className="border-t border-[var(--line)]">
        <div className="mx-auto w-full max-w-6xl px-6 py-20 md:px-10 md:py-24">
          <FadeIn>
            <h2 className="font-display text-4xl md:text-5xl">Books</h2>
          </FadeIn>

          <ul className="mt-12 divide-y divide-[var(--line)] border-y border-[var(--line)]">
            {books.map((book, index) => (
              <li key={book.slug}>
                <FadeIn
                  delay={String(Math.min(index, 3)) as "0" | "1" | "2" | "3"}
                  className="work-row flex flex-col gap-3 py-8 md:flex-row md:items-baseline md:justify-between md:gap-10"
                >
                  <div>
                    <h3 className="font-display text-3xl md:text-4xl">
                      {book.title}
                    </h3>
                    {book.subtitle ? (
                      <p className="mt-2 text-sm text-[var(--ink-muted)]">
                        {book.subtitle}
                      </p>
                    ) : null}
                    {book.pitch ? (
                      <p className="mt-3 max-w-2xl text-base font-medium text-[var(--ink)]">
                        {book.pitch}
                      </p>
                    ) : null}
                    <p className="mt-4 max-w-2xl text-[0.95rem] leading-relaxed text-[var(--ink-soft)]">
                      {book.blurb}
                    </p>
                    {book.url ? (
                      <a
                        href={book.url}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-4 inline-flex text-sm font-medium tracking-[0.06em] text-[var(--accent-link)] underline-offset-4 hover:underline"
                      >
                        Visit the book site
                      </a>
                    ) : null}
                  </div>
                  <div className="shrink-0 text-sm tracking-[0.08em] text-[var(--ink-muted)] uppercase md:text-right">
                    <p>{statusBook(book.status)}</p>
                    {book.year ? <p className="mt-1">{book.year}</p> : null}
                  </div>
                </FadeIn>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-[var(--line)] bg-[color-mix(in_oklab,white_40%,transparent)]">
        <div className="mx-auto w-full max-w-6xl px-6 py-20 md:px-10 md:py-24">
          <FadeIn>
            <h2 className="font-display text-4xl md:text-5xl">Films</h2>
          </FadeIn>

          <ul className="mt-12 divide-y divide-[var(--line)] border-y border-[var(--line)]">
            {films.map((film, index) => (
              <li key={film.slug}>
                <FadeIn
                  delay={String(Math.min(index, 3)) as "0" | "1" | "2" | "3"}
                  className="work-row flex flex-col gap-3 py-8 md:flex-row md:items-baseline md:justify-between md:gap-10"
                >
                  <div>
                    <h3 className="font-display text-3xl md:text-4xl">
                      {film.title}
                    </h3>
                    <p className="mt-2 text-sm text-[var(--ink-muted)]">
                      {film.role}
                    </p>
                    <p className="mt-4 max-w-2xl text-[0.95rem] leading-relaxed text-[var(--ink-soft)]">
                      {film.blurb}
                    </p>
                    {film.url ? (
                      <a
                        href={film.url}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-4 inline-flex text-sm font-medium tracking-[0.06em] text-[var(--accent-link)] underline-offset-4 hover:underline"
                      >
                        Visit the film site
                      </a>
                    ) : null}
                  </div>
                  <div className="shrink-0 text-sm tracking-[0.08em] text-[var(--ink-muted)] uppercase md:text-right">
                    <p>{statusFilm(film.status)}</p>
                    {film.year ? <p className="mt-1">{film.year}</p> : null}
                  </div>
                </FadeIn>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <footer className="border-t border-[var(--line)]">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-6 py-12 md:flex-row md:items-end md:justify-between md:px-10">
          <div>
            <p className="font-display text-xl">{site.name}</p>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-[var(--ink-muted)]">
              For rights, press, or collaboration inquiries.
            </p>
          </div>
          <a
            href={`mailto:${site.email}`}
            className="text-sm tracking-[0.06em] text-[var(--accent-link)] underline-offset-4 hover:underline"
          >
            {site.email}
          </a>
        </div>
      </footer>
    </div>
  );
}
