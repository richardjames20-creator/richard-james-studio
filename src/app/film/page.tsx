import type { Metadata } from "next";
import { FadeIn } from "@/components/fade-in";
import { films } from "@/data/site";

export const metadata: Metadata = {
  title: "Film",
  description: "Film and screen projects by Richard James.",
};

function statusLabel(status: (typeof films)[number]["status"]) {
  if (status === "released") return "Released";
  if (status === "in-production") return "In production";
  return "In development";
}

export default function FilmPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-6 pt-28 pb-20 md:px-10 md:pt-32 md:pb-28">
      <FadeIn>
        <p className="text-[0.75rem] font-medium tracking-[0.18em] text-[var(--ink-muted)] uppercase">
          Film
        </p>
        <h1 className="font-display mt-4 max-w-2xl text-5xl leading-none md:text-6xl">
          Work for the screen
        </h1>
        <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--ink-soft)]">
          Features, shorts, and series — listed without clutter. Update roles
          and status as projects move.
        </p>
      </FadeIn>

      <ul className="mt-16 divide-y divide-[var(--line)] border-y border-[var(--line)]">
        {films.map((film, index) => (
          <li key={film.slug}>
            <FadeIn
              delay={String(Math.min(index, 3)) as "0" | "1" | "2" | "3"}
              className="work-row flex flex-col gap-3 py-8 md:flex-row md:items-baseline md:justify-between md:gap-10"
            >
              <div>
                <h2 className="font-display text-3xl text-[var(--ink)] md:text-4xl">
                  {film.title}
                </h2>
                <p className="mt-2 text-sm text-[var(--ink-muted)]">
                  {film.role}
                </p>
                <p className="mt-4 max-w-2xl text-[0.95rem] leading-relaxed text-[var(--ink-soft)]">
                  {film.blurb}
                </p>
              </div>
              <div className="shrink-0 text-left text-sm tracking-[0.08em] text-[var(--ink-muted)] uppercase md:text-right">
                <p>{statusLabel(film.status)}</p>
                {film.year ? <p className="mt-1">{film.year}</p> : null}
              </div>
            </FadeIn>
          </li>
        ))}
      </ul>
    </div>
  );
}
