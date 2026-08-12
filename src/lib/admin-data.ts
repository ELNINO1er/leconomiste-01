import { ARTICLES } from "./articles";
import { AUTHORS, COUNTRIES } from "./reference";

export const KPIS = {
  articles: ARTICLES.length,
  articlesDelta: 12.4,
  views: 1_284_500,
  viewsDelta: 8.7,
  subscribers: 42_380,
  subscribersDelta: 5.1,
  revenue: 18_640,
  revenueDelta: -2.3,
  comments: 3_412,
  commentsDelta: 15.9,
  avgRead: 4.6,
};

// 14-day traffic (thousands of views)
export const TRAFFIC_14D = [
  32, 41, 38, 45, 52, 61, 58, 49, 63, 71, 68, 74, 82, 79,
];

export const TRAFFIC_BY_COUNTRY = [
  { code: "CI", share: 34 },
  { code: "SN", share: 16 },
  { code: "FR", share: 13 },
  { code: "CM", share: 11 },
  { code: "NG", share: 9 },
  { code: "CD", share: 7 },
  { code: "ML", share: 5 },
  { code: "BF", share: 3 },
  { code: "CA", share: 2 },
];

export const TOP_CATEGORIES = [
  { slug: "economie", share: 28 },
  { slug: "finance", share: 22 },
  { slug: "business", share: 16 },
  { slug: "technologie", share: 14 },
  { slug: "agriculture", share: 10 },
  { slug: "sport", share: 6 },
  { slug: "culture", share: 4 },
] as const;

export type ArticleStatus = "published" | "draft" | "review";

// Deterministic status assignment for the admin table
export function statusFor(id: string): ArticleStatus {
  const n = Number(id);
  if (n % 7 === 0) return "review";
  if (n % 5 === 0) return "draft";
  return "published";
}

export const AD_CAMPAIGNS = [
  { id: "cmp-1", name: "Banque Atlantique — Épargne", type: "Bannière", format: "Leaderboard", impressions: 842_300, clicks: 12_640, budget: 4500, spent: 3120, status: "active" },
  { id: "cmp-2", name: "Orange Money — Transferts", type: "Vidéo", format: "Pre-roll", impressions: 512_100, clicks: 18_920, budget: 8000, spent: 6400, status: "active" },
  { id: "cmp-3", name: "MTN Business — Cloud", type: "Native", format: "Article sponsorisé", impressions: 210_500, clicks: 5_310, budget: 3000, spent: 3000, status: "ended" },
  { id: "cmp-4", name: "NSIA Assurances", type: "Bannière", format: "Rectangle", impressions: 388_700, clicks: 7_140, budget: 2500, spent: 1180, status: "active" },
  { id: "cmp-5", name: "Google AdSense", type: "Programmatique", format: "Auto", impressions: 1_920_000, clicks: 24_800, budget: 0, spent: 0, status: "active" },
];

export const RECENT_COMMENTS = [
  { id: 1, author: "Fatou B.", article: "Cacao : la Côte d'Ivoire mise sur la transformation locale", text: "Analyse très claire sur la valeur ajoutée.", status: "approved", time: "il y a 12 min" },
  { id: 2, author: "Jean-Marc K.", article: "La BCEAO relève son taux directeur", text: "Il faudrait aussi parler du financement des PME.", status: "pending", time: "il y a 34 min" },
  { id: 3, author: "spammy_92", article: "Une fintech ivoirienne lève 45 M$", text: "Achetez des followers pas chers >>> lien", status: "spam", time: "il y a 1 h" },
  { id: 4, author: "Awa D.", article: "ZLECAf : où en est le marché continental ?", text: "Excellent dossier, merci pour le travail.", status: "approved", time: "il y a 2 h" },
  { id: 5, author: "Paul N.", article: "Data centers : la course à la souveraineté", text: "La question de l'énergie est sous-estimée ici.", status: "pending", time: "il y a 3 h" },
];

export const SUBSCRIBER_GROWTH = [28, 30, 31, 33, 34, 36, 38, 39, 40, 41, 42];

export const SEGMENTS = [
  { label: "Ouverts", value: 62 },
  { label: "Cliqués", value: 24 },
  { label: "Désinscrits", value: 1.2 },
];

export { AUTHORS, COUNTRIES, ARTICLES };
