import type { Author, Category, Country } from "./types";

export const CATEGORIES: Category[] = [
  { slug: "economie", labelKey: "economie" },
  { slug: "business", labelKey: "business" },
  { slug: "finance", labelKey: "finance" },
  { slug: "politique", labelKey: "politique" },
  { slug: "agriculture", labelKey: "agriculture" },
  { slug: "technologie", labelKey: "technologie" },
  { slug: "sante", labelKey: "sante" },
  { slug: "culture", labelKey: "culture" },
  { slug: "sport", labelKey: "sport" },
  { slug: "opinion", labelKey: "opinion" },
];

export const COUNTRIES: Country[] = [
  { code: "CI", name: { fr: "Côte d'Ivoire", en: "Côte d'Ivoire" }, flag: "🇨🇮", continent: "africa" },
  { code: "SN", name: { fr: "Sénégal", en: "Senegal" }, flag: "🇸🇳", continent: "africa" },
  { code: "CM", name: { fr: "Cameroun", en: "Cameroon" }, flag: "🇨🇲", continent: "africa" },
  { code: "CD", name: { fr: "RDC", en: "DR Congo" }, flag: "🇨🇩", continent: "africa" },
  { code: "ML", name: { fr: "Mali", en: "Mali" }, flag: "🇲🇱", continent: "africa" },
  { code: "BF", name: { fr: "Burkina Faso", en: "Burkina Faso" }, flag: "🇧🇫", continent: "africa" },
  { code: "NG", name: { fr: "Nigéria", en: "Nigeria" }, flag: "🇳🇬", continent: "africa" },
  { code: "FR", name: { fr: "France", en: "France" }, flag: "🇫🇷", continent: "europe" },
  { code: "BE", name: { fr: "Belgique", en: "Belgium" }, flag: "🇧🇪", continent: "europe" },
  { code: "CA", name: { fr: "Canada", en: "Canada" }, flag: "🇨🇦", continent: "america" },
];

export const AUTHORS: Author[] = [
  {
    id: "a-kone",
    name: "Aïcha Koné",
    role: { fr: "Rédactrice en chef · Économie", en: "Editor-in-chief · Economy" },
    avatarSeed: "author-aicha",
    bio: {
      fr: "Journaliste économique depuis quinze ans, Aïcha Koné dirige la rédaction économique de L'Économiste et couvre les grandes transformations du continent africain.",
      en: "An economics journalist for fifteen years, Aïcha Koné leads L'Économiste's economics desk and covers the major transformations across the African continent.",
    },
    twitter: "aichakone",
    linkedin: "aicha-kone",
  },
  {
    id: "a-diallo",
    name: "Mamadou Diallo",
    role: { fr: "Grand reporter · Finance", en: "Senior reporter · Finance" },
    avatarSeed: "author-mamadou",
    bio: {
      fr: "Spécialiste des marchés financiers et de la BRVM, Mamadou Diallo décrypte l'actualité de la finance ouest-africaine.",
      en: "A specialist in financial markets and the BRVM, Mamadou Diallo decodes West African finance.",
    },
    twitter: "mdiallo",
  },
  {
    id: "a-mensah",
    name: "Grace Mensah",
    role: { fr: "Correspondante · Business & Tech", en: "Correspondent · Business & Tech" },
    avatarSeed: "author-grace",
    bio: {
      fr: "Basée à Abidjan, Grace Mensah suit l'écosystème des startups et l'innovation technologique africaine.",
      en: "Based in Abidjan, Grace Mensah follows the startup ecosystem and African tech innovation.",
    },
    linkedin: "grace-mensah",
  },
  {
    id: "a-traore",
    name: "Ibrahim Traoré",
    role: { fr: "Journaliste · Agriculture", en: "Reporter · Agriculture" },
    avatarSeed: "author-ibrahim",
    bio: {
      fr: "Ibrahim Traoré enquête sur les filières agricoles, du cacao au coton, et les enjeux de souveraineté alimentaire.",
      en: "Ibrahim Traoré investigates agricultural value chains, from cocoa to cotton, and food-sovereignty issues.",
    },
    twitter: "itraore",
  },
  {
    id: "a-lambert",
    name: "Claire Lambert",
    role: { fr: "Correspondante · International", en: "Correspondent · International" },
    avatarSeed: "author-claire",
    bio: {
      fr: "Depuis Paris, Claire Lambert analyse les relations économiques entre l'Afrique, l'Europe et le reste du monde.",
      en: "From Paris, Claire Lambert analyses the economic ties between Africa, Europe and the rest of the world.",
    },
    linkedin: "claire-lambert",
  },
  {
    id: "a-okoro",
    name: "Chidi Okoro",
    role: { fr: "Éditorialiste · Opinion", en: "Columnist · Opinion" },
    avatarSeed: "author-chidi",
    bio: {
      fr: "Économiste de formation, Chidi Okoro signe chaque semaine une chronique sur les politiques publiques africaines.",
      en: "An economist by training, Chidi Okoro writes a weekly column on African public policy.",
    },
    twitter: "cokoro",
  },
];

export const AUTHOR_MAP = Object.fromEntries(AUTHORS.map((a) => [a.id, a]));
export const COUNTRY_MAP = Object.fromEntries(COUNTRIES.map((c) => [c.code, c]));

export function getAuthor(id: string): Author | undefined {
  return AUTHOR_MAP[id];
}
export function getCountry(code: string): Country | undefined {
  return COUNTRY_MAP[code];
}
