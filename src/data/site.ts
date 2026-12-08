export type Book = {
  slug: string;
  title: string;
  subtitle?: string;
  year?: string;
  status: "published" | "forthcoming" | "draft";
  pitch?: string;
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
  url?: string;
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
    pitch: "A boy grows up while his tiger grows down.",
    blurb:
      "When you’re small, the world is big, and it helps to have a tiger by your side. But as Jack gets bigger, the tiger gets smaller, until there’s not much tiger left at all. A story about growing up, getting brave, and discovering that big and small are sometimes a matter of perspective.",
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
    slug: "lightbox-pictures",
    title: "Lightbox Pictures",
    role: "Production studio",
    status: "released",
    url: "https://lightboxpictures.tv",
    blurb:
      "Melbourne production studio — home base for documentary and adventure film work.",
  },
  {
    slug: "hard-money",
    title: "Hard Money",
    role: "Director / Writer / Producer",
    year: "2020",
    status: "released",
    url: "https://hardmoneyfilm.com",
    blurb:
      "A short documentary on sound versus unsound money — what changed when the dollar left gold in 1971, and why hard money still matters.",
  },
  {
    slug: "anatomy-of-the-state",
    title: "Anatomy of the State",
    role: "Director",
    year: "2020",
    status: "released",
    url: "https://anatomystatefilm.com",
    blurb:
      "A bite-sized documentary based on Murray Rothbard’s essay of the same name — how the state funds itself through coercion, debt, and monopoly money.",
  },
  {
    slug: "petrodollars",
    title: "Petrodollars",
    role: "Director",
    status: "released",
    url: "https://petrodollarsfilm.com",
    blurb:
      "A documentary based on Alex Gladstein’s article ‘The Hidden Costs of the Petrodollar System’ — oil, dollar power, and the price of the status quo.",
  },
  {
    slug: "top-deck",
    title: "Top Deck",
    role: "Director",
    year: "2023",
    status: "released",
    url: "https://topdeckfilm.com",
    blurb:
      "A Lightbox Pictures film. Watch details and updates on the project site.",
  },
];
