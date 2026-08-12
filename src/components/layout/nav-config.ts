export interface NavItem {
  key: string; // maps to nav.* translation
  href: string;
}

/** Full primary navigation (matches the brief). */
export const PRIMARY_NAV: NavItem[] = [
  { key: "home", href: "/" },
  { key: "cotedivoire", href: "/section/cotedivoire" },
  { key: "afrique", href: "/section/afrique" },
  { key: "monde", href: "/section/monde" },
  { key: "politique", href: "/section/politique" },
  { key: "economie", href: "/section/economie" },
  { key: "finance", href: "/section/finance" },
  { key: "business", href: "/section/business" },
  { key: "agriculture", href: "/section/agriculture" },
  { key: "technologie", href: "/section/technologie" },
  { key: "sante", href: "/section/sante" },
  { key: "culture", href: "/section/culture" },
  { key: "sport", href: "/section/sport" },
  { key: "opinion", href: "/section/opinion" },
  { key: "podcasts", href: "/section/podcasts" },
  { key: "videos", href: "/section/videos" },
];

/** Grouped for the mega-menu / footer columns. */
export const NAV_GROUPS: { titleKey: string; items: NavItem[] }[] = [
  {
    titleKey: "afrique",
    items: [
      { key: "cotedivoire", href: "/section/cotedivoire" },
      { key: "afrique", href: "/section/afrique" },
      { key: "monde", href: "/section/monde" },
      { key: "politique", href: "/section/politique" },
    ],
  },
  {
    titleKey: "economie",
    items: [
      { key: "economie", href: "/section/economie" },
      { key: "finance", href: "/section/finance" },
      { key: "business", href: "/section/business" },
      { key: "agriculture", href: "/section/agriculture" },
    ],
  },
  {
    titleKey: "culture",
    items: [
      { key: "technologie", href: "/section/technologie" },
      { key: "sante", href: "/section/sante" },
      { key: "culture", href: "/section/culture" },
      { key: "sport", href: "/section/sport" },
    ],
  },
  {
    titleKey: "opinion",
    items: [
      { key: "opinion", href: "/section/opinion" },
      { key: "podcasts", href: "/section/podcasts" },
      { key: "videos", href: "/section/videos" },
    ],
  },
];
