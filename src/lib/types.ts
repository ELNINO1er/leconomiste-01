export type Locale = "fr" | "en";

export type Localized = { fr: string; en: string };

export type CategorySlug =
  | "economie"
  | "business"
  | "finance"
  | "technologie"
  | "agriculture"
  | "sante"
  | "culture"
  | "sport"
  | "opinion"
  | "politique";

export type ArticleFormat =
  | "article"
  | "opinion"
  | "interview"
  | "enquete"
  | "podcast"
  | "video";

export type Continent = "africa" | "europe" | "america";

export interface Category {
  slug: CategorySlug;
  labelKey: string; // key inside nav.* messages
}

export interface Country {
  code: string;
  name: Localized;
  flag: string; // emoji
  continent: Continent;
}

export interface Author {
  id: string;
  name: string;
  role: Localized;
  avatarSeed: string;
  bio: Localized;
  twitter?: string;
  linkedin?: string;
}

export interface Article {
  id: string;
  slug: string;
  category: CategorySlug;
  format: ArticleFormat;
  title: Localized;
  excerpt: Localized;
  body: Localized;
  imageSeed: string;
  authorId: string;
  countries: string[]; // country codes
  tags: string[];
  publishedAt: string; // ISO
  readingMinutes: number;
  views: number;
  featured?: boolean;
  breaking?: boolean;
  sponsored?: boolean;
}
