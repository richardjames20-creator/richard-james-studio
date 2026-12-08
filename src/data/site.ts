export type Book = {
  slug: string;
  title: string;
  subtitle?: string;
  year?: string;
  status: "published" | "forthcoming" | "draft";
  blurb: string;
  featured?: boolean;
  url?: string;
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
  email: "hello@richardjames.studio",
  portrait: "/images/richard-james-portrait.jpg",
  domains: {
    primary: "richardjames.studio",
    book: "theshrinkingtiger.com",
  },
};

export const books: Book[] = [
  {
    slug: "the-shrinking-tiger",
    title: "The Shrinking Tiger",
    subtitle: "A picture book",
    status: "forthcoming",
    featured: true,
    blurb:
      "A big tiger, a little child, and a story about what happens when the world feels smaller than you expect.",
  },
  {
    slug: "australias-war-with-france",
    title: "Australia's War With France",
    subtitle: "The Campaign in Syria and Lebanon, 1941",
    year: "2017",
    status: "published",
    url: "https://australiaswarwithfrance.com/",
    blurb:
      "The untold story of Australia's forgotten campaign against Vichy France in Syria and Lebanon — brought to life through archival research, battlefield exploration and the voices of the men who fought it.",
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
