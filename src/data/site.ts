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
    slug: "sample-collection",
    title: "Sample Title",
    subtitle: "Replace with your book",
    year: "2024",
    status: "draft",
    blurb:
      "Edit this entry in src/data/site.ts. Add a short blurb, year, and status for each of your books.",
  },
];

export const films: FilmProject[] = [
  {
    slug: "sample-feature",
    title: "Sample Feature",
    role: "Writer / Producer",
    status: "in-development",
    blurb:
      "Replace with a film project. Keep the description to one or two sentences — the site is designed to stay spare.",
  },
  {
    slug: "sample-short",
    title: "Sample Short",
    role: "Director",
    year: "2023",
    status: "released",
    blurb:
      "A placeholder for a completed short or series episode. Update title, role, year, and blurb when ready.",
  },
];

export function getBook(slug: string) {
  return books.find((book) => book.slug === slug);
}

export function getFilm(slug: string) {
  return films.find((film) => film.slug === slug);
}
