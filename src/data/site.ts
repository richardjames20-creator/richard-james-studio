export type Book = {
  slug: string;
  title: string;
  subtitle?: string;
  year?: string;
  status: "published" | "forthcoming" | "draft";
  blurb: string;
  featured?: boolean;
  dedicatedPath?: string;
};

export type FilmProject = {
  slug: string;
  title: string;
  role: string;
  year?: string;
  status: "released" | "in-development" | "in-production";
  blurb: string;
};

export const site = {
  name: "Richard James",
  brand: "Richard James Creative",
  tagline: "Stories for the page and the screen.",
  email: "hello@richardjamescreative.com",
  domains: {
    primary: "richardjamescreative.com",
    book: "theshrinkingtiger.com",
  },
};

export const books: Book[] = [
  {
    slug: "the-shrinking-tiger",
    title: "The Shrinking Tiger",
    subtitle: "A novel",
    status: "forthcoming",
    featured: true,
    dedicatedPath: "/books/the-shrinking-tiger",
    blurb:
      "A quiet, unsettling story about what we lose when the world grows smaller — and what we find when we refuse to disappear with it.",
  },
  {
    slug: "night-letters",
    title: "Night Letters",
    subtitle: "Stories",
    year: "2024",
    status: "draft",
    blurb:
      "A working title for a second book. Swap this entry for your next manuscript when you are ready to list it.",
  },
];

export const films: FilmProject[] = [
  {
    slug: "harbour-light",
    title: "Harbour Light",
    role: "Writer / Producer",
    status: "in-development",
    blurb:
      "A feature in early development. Update the title, role, and synopsis to match your project.",
  },
  {
    slug: "after-rain",
    title: "After Rain",
    role: "Director",
    year: "2023",
    status: "released",
    blurb:
      "A short film placeholder. Replace with your completed short or series episode.",
  },
];

export function getBook(slug: string) {
  return books.find((book) => book.slug === slug);
}

export function getFilm(slug: string) {
  return films.find((film) => film.slug === slug);
}
