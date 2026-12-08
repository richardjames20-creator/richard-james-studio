import type { Metadata } from "next";
import { FadeIn } from "@/components/fade-in";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "About",
  description: "About Richard James — author and filmmaker.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto w-full max-w-3xl px-6 pt-28 pb-20 md:px-10 md:pt-32 md:pb-28">
      <FadeIn>
        <p className="text-[0.75rem] font-medium tracking-[0.18em] text-[var(--ink-muted)] uppercase">
          About
        </p>
        <h1 className="font-display mt-4 text-5xl leading-none md:text-6xl">
          {site.name}
        </h1>
      </FadeIn>

      <FadeIn delay="1" className="mt-10 space-y-6 text-lg leading-relaxed text-[var(--ink-soft)]">
        <p>
          {site.brand} is the home for books and film projects by Richard
          James — a quiet place to find the work without the noise.
        </p>
        <p>
          Richard writes fiction and develops screen work with the same
          attention to atmosphere, character, and craft. More biography can
          be added here whenever you are ready.
        </p>
        <p>
          For rights, press, or collaboration inquiries:{" "}
          <a
            href={`mailto:${site.email}`}
            className="text-[var(--moss)] underline-offset-4 hover:underline"
          >
            {site.email}
          </a>
          .
        </p>
      </FadeIn>
    </div>
  );
}
