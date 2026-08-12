import type { Article, ArticleFormat, CategorySlug, Locale } from "./types";
import { getCountry } from "./reference";

/* ---------- Rich body generator (mock editorial content) ---------- */

function body(
  leadFr: string,
  leadEn: string,
  subFr: string,
  subEn: string,
  quoteFr: string,
  quoteEn: string,
): { fr: string; en: string } {
  const fr = `
<p class="lead"><strong>${leadFr}</strong></p>
<p>Selon plusieurs sources concordantes consultées par L'Économiste, les évolutions en cours redessinent en profondeur les équilibres du secteur. Les acteurs interrogés soulignent l'ampleur des ajustements à venir, dans un contexte marqué par une conjoncture internationale incertaine et des besoins de financement croissants.</p>
<p>Les données disponibles montrent une dynamique contrastée selon les pays. Si certaines économies affichent une résilience notable, d'autres restent exposées à la volatilité des cours des matières premières et aux tensions sur les chaînes d'approvisionnement.</p>
<h2>${subFr}</h2>
<p>Sur le terrain, les décideurs plaident pour une approche coordonnée. « ${quoteFr} », résume l'un des experts sollicités, insistant sur la nécessité d'investissements structurants et d'un cadre réglementaire stable.</p>
<blockquote>${quoteFr}</blockquote>
<p>À moyen terme, les perspectives dépendront de la capacité des institutions à mobiliser l'épargne domestique, à approfondir les marchés de capitaux régionaux et à accélérer la transformation numérique. Les prochains mois seront décisifs.</p>
<h3>Ce qu'il faut retenir</h3>
<p>L'enjeu, rappellent les analystes, n'est pas seulement conjoncturel : il touche à la souveraineté économique et à la place du continent dans les échanges mondiaux. L'Économiste poursuivra sa couverture de ce dossier.</p>`;
  const en = `
<p class="lead"><strong>${leadEn}</strong></p>
<p>According to several concurring sources consulted by L'Économiste, the ongoing shifts are reshaping the sector's balance in depth. The stakeholders interviewed stress the scale of the adjustments ahead, in a context marked by an uncertain international climate and growing financing needs.</p>
<p>Available data show a mixed dynamic across countries. While some economies display notable resilience, others remain exposed to commodity-price volatility and supply-chain pressures.</p>
<h2>${subEn}</h2>
<p>On the ground, decision-makers are calling for a coordinated approach. "${quoteEn}", summarised one of the experts consulted, insisting on the need for structuring investment and a stable regulatory framework.</p>
<blockquote>${quoteEn}</blockquote>
<p>In the medium term, prospects will hinge on institutions' ability to mobilise domestic savings, deepen regional capital markets and accelerate the digital transformation. The coming months will be decisive.</p>
<h3>Key takeaways</h3>
<p>The challenge, analysts recall, is not merely cyclical: it touches economic sovereignty and the continent's place in global trade. L'Économiste will continue its coverage of this story.</p>`;
  return { fr, en };
}

type Seed = {
  id: string;
  slug: string;
  category: CategorySlug;
  format?: ArticleFormat;
  tFr: string;
  tEn: string;
  eFr: string;
  eEn: string;
  subFr: string;
  subEn: string;
  qFr: string;
  qEn: string;
  imageSeed: string;
  authorId: string;
  countries: string[];
  tags: string[];
  publishedAt: string;
  readingMinutes: number;
  views: number;
  featured?: boolean;
  breaking?: boolean;
  sponsored?: boolean;
};

const SEEDS: Seed[] = [
  {
    id: "1",
    slug: "bceao-releve-taux-directeur-2026",
    category: "finance",
    tFr: "La BCEAO relève son taux directeur pour contenir l'inflation dans l'UEMOA",
    tEn: "The BCEAO raises its key rate to curb inflation across the WAEMU",
    eFr: "La banque centrale ouest-africaine durcit sa politique monétaire face à la persistance des tensions sur les prix alimentaires et l'énergie.",
    eEn: "The West African central bank tightens monetary policy as food and energy price pressures persist.",
    subFr: "Un arbitrage délicat entre croissance et stabilité",
    subEn: "A delicate trade-off between growth and stability",
    qFr: "La priorité est d'ancrer les anticipations d'inflation sans casser la reprise",
    qEn: "The priority is to anchor inflation expectations without breaking the recovery",
    imageSeed: "finance-bank-tower",
    authorId: "a-diallo",
    countries: ["CI", "SN", "ML", "BF"],
    tags: ["BCEAO", "inflation", "UEMOA", "politique monétaire"],
    publishedAt: "2026-07-26T07:10:00Z",
    readingMinutes: 6,
    views: 48210,
    featured: true,
    breaking: true,
  },
  {
    id: "2",
    slug: "cacao-cote-divoire-prix-record-transformation",
    category: "agriculture",
    tFr: "Cacao : la Côte d'Ivoire mise sur la transformation locale pour capter plus de valeur",
    tEn: "Cocoa: Côte d'Ivoire bets on local processing to capture more value",
    eFr: "Premier producteur mondial, le pays veut transformer 50 % de sa récolte d'ici 2030 et sortir de la dépendance aux fèves brutes.",
    eEn: "The world's top producer aims to process 50% of its harvest by 2030 and end its reliance on raw beans.",
    subFr: "Des usines pour remonter la chaîne de valeur",
    subEn: "Factories to move up the value chain",
    qFr: "Exporter la fève, c'est exporter des emplois ; il faut transformer ici",
    qEn: "Exporting the bean means exporting jobs; we must process here",
    imageSeed: "cocoa-farm-africa",
    authorId: "a-traore",
    countries: ["CI", "CM"],
    tags: ["cacao", "agro-industrie", "souveraineté", "export"],
    publishedAt: "2026-07-26T05:30:00Z",
    readingMinutes: 8,
    views: 39544,
    featured: true,
  },
  {
    id: "3",
    slug: "fintech-abidjan-levee-fonds-record",
    category: "technologie",
    tFr: "Une fintech ivoirienne lève 45 millions de dollars, record pour l'Afrique francophone",
    tEn: "An Ivorian fintech raises $45 million, a record for Francophone Africa",
    eFr: "La startup ambitionne de bancariser dix millions de nouveaux utilisateurs grâce au paiement mobile et au crédit instantané.",
    eEn: "The startup aims to bank ten million new users through mobile payments and instant credit.",
    subFr: "L'inclusion financière comme moteur",
    subEn: "Financial inclusion as the engine",
    qFr: "Le mobile a fait pour la banque ce que rien d'autre n'avait réussi en trente ans",
    qEn: "Mobile has done for banking what nothing else achieved in thirty years",
    imageSeed: "fintech-mobile-payment",
    authorId: "a-mensah",
    countries: ["CI", "SN", "NG"],
    tags: ["fintech", "startup", "mobile money", "levée de fonds"],
    publishedAt: "2026-07-25T16:20:00Z",
    readingMinutes: 5,
    views: 61230,
    featured: true,
  },
  {
    id: "4",
    slug: "zlecaf-echanges-intra-africains-bilan",
    category: "economie",
    tFr: "ZLECAf : où en est vraiment le grand marché continental africain ?",
    tEn: "AfCFTA: where does Africa's grand continental market really stand?",
    eFr: "Trois ans après son lancement opérationnel, la zone de libre-échange peine encore à lever les barrières non tarifaires.",
    eEn: "Three years after its operational launch, the free-trade area still struggles to lift non-tariff barriers.",
    subFr: "Des promesses à la réalité logistique",
    subEn: "From promises to logistical reality",
    qFr: "Le tarif douanier n'est qu'une partie de l'équation ; le vrai frein, c'est la logistique",
    qEn: "Tariffs are only part of the equation; the real brake is logistics",
    imageSeed: "africa-trade-port",
    authorId: "a-kone",
    countries: ["CI", "SN", "CM", "CD", "NG"],
    tags: ["ZLECAf", "commerce", "intégration régionale"],
    publishedAt: "2026-07-25T11:00:00Z",
    readingMinutes: 9,
    views: 28770,
    featured: true,
  },
  {
    id: "5",
    slug: "brvm-introduction-bourse-groupe-agro",
    category: "finance",
    tFr: "BRVM : l'introduction en bourse d'un géant agro-industriel très attendue",
    tEn: "BRVM: the awaited IPO of an agro-industrial giant",
    eFr: "L'opération pourrait devenir la plus importante de l'histoire de la place financière régionale d'Abidjan.",
    eEn: "The deal could become the largest in the history of Abidjan's regional exchange.",
    subFr: "Un test pour l'épargne régionale",
    subEn: "A test for regional savings",
    qFr: "Mobiliser l'épargne locale est la clé de notre indépendance financière",
    qEn: "Mobilising local savings is the key to our financial independence",
    imageSeed: "stock-exchange-board",
    authorId: "a-diallo",
    countries: ["CI", "SN", "BF"],
    tags: ["BRVM", "IPO", "bourse", "épargne"],
    publishedAt: "2026-07-25T08:45:00Z",
    readingMinutes: 6,
    views: 33110,
  },
  {
    id: "6",
    slug: "energie-solaire-sahel-mega-projet",
    category: "business",
    tFr: "Énergie : un méga-projet solaire pour électrifier le Sahel",
    tEn: "Energy: a mega solar project to electrify the Sahel",
    eFr: "Un consortium international investit deux milliards de dollars dans des centrales et des mini-réseaux ruraux.",
    eEn: "An international consortium invests two billion dollars in plants and rural mini-grids.",
    subFr: "L'accès à l'énergie, condition de l'industrialisation",
    subEn: "Energy access, a condition for industrialisation",
    qFr: "Sans électricité fiable, il n'y a pas d'usine, pas d'emploi, pas de croissance",
    qEn: "Without reliable power, there is no factory, no job, no growth",
    imageSeed: "solar-farm-desert",
    authorId: "a-lambert",
    countries: ["ML", "BF", "SN"],
    tags: ["énergie", "solaire", "infrastructure", "Sahel"],
    publishedAt: "2026-07-24T14:15:00Z",
    readingMinutes: 7,
    views: 21980,
  },
  {
    id: "7",
    slug: "dette-africaine-restructuration-fmi",
    category: "economie",
    tFr: "Dette : les pays africains cherchent un nouvel équilibre avec leurs créanciers",
    tEn: "Debt: African nations seek a new balance with their creditors",
    eFr: "Entre bailleurs traditionnels et nouveaux partenaires, la renégociation de la dette redessine les rapports de force.",
    eEn: "Between traditional lenders and new partners, debt renegotiation is reshaping the balance of power.",
    subFr: "Le poids du service de la dette",
    subEn: "The weight of debt servicing",
    qFr: "Chaque franc consacré à la dette est un franc en moins pour l'école et la santé",
    qEn: "Every franc spent on debt is one less for schools and health",
    imageSeed: "finance-ministry-building",
    authorId: "a-kone",
    countries: ["CD", "CM", "ML"],
    tags: ["dette", "FMI", "finances publiques"],
    publishedAt: "2026-07-24T09:30:00Z",
    readingMinutes: 8,
    views: 18640,
  },
  {
    id: "8",
    slug: "coton-afrique-ouest-filiere-defis",
    category: "agriculture",
    tFr: "Coton : la filière ouest-africaine face au défi de la valeur ajoutée",
    tEn: "Cotton: West Africa's sector faces the value-added challenge",
    eFr: "Le « or blanc » nourrit des millions de familles mais reste exporté à l'état brut, faute d'industrie textile.",
    eEn: "White gold feeds millions of families but is still exported raw, for lack of a textile industry.",
    subFr: "Relancer le textile local",
    subEn: "Reviving local textiles",
    qFr: "Nous cultivons le coton mais nous importons nos tissus : c'est un paradoxe",
    qEn: "We grow the cotton but import our fabric: it's a paradox",
    imageSeed: "cotton-field-farmer",
    authorId: "a-traore",
    countries: ["BF", "ML", "CI"],
    tags: ["coton", "textile", "industrialisation"],
    publishedAt: "2026-07-23T13:00:00Z",
    readingMinutes: 7,
    views: 15220,
  },
  {
    id: "9",
    slug: "intelligence-artificielle-afrique-talents",
    category: "technologie",
    tFr: "Intelligence artificielle : l'Afrique veut former et retenir ses talents",
    tEn: "Artificial intelligence: Africa wants to train and retain its talent",
    eFr: "Universités, hubs et grandes entreprises multiplient les programmes pour éviter la fuite des cerveaux.",
    eEn: "Universities, hubs and large firms are multiplying programmes to stem the brain drain.",
    subFr: "Construire un écosystème durable",
    subEn: "Building a lasting ecosystem",
    qFr: "Le talent est là ; ce qui manque, ce sont les opportunités pour le garder",
    qEn: "The talent is here; what's missing are the opportunities to keep it",
    imageSeed: "ai-datacenter-tech",
    authorId: "a-mensah",
    countries: ["CI", "SN", "NG", "FR"],
    tags: ["IA", "compétences", "innovation", "éducation"],
    publishedAt: "2026-07-23T10:10:00Z",
    readingMinutes: 6,
    views: 42015,
  },
  {
    id: "10",
    slug: "port-abidjan-modernisation-terminal",
    category: "business",
    tFr: "Le port d'Abidjan accélère sa modernisation pour rester le hub régional",
    tEn: "The Port of Abidjan speeds up modernisation to remain the regional hub",
    eFr: "Nouveaux terminaux, digitalisation des douanes : le premier port de la sous-région joue son avenir.",
    eEn: "New terminals and customs digitalisation: the sub-region's leading port is playing for its future.",
    subFr: "La bataille des corridors",
    subEn: "The battle of the corridors",
    qFr: "Celui qui contrôle le corridor contrôle le commerce de la sous-région",
    qEn: "Whoever controls the corridor controls the sub-region's trade",
    imageSeed: "container-port-cranes",
    authorId: "a-kone",
    countries: ["CI", "ML", "BF"],
    tags: ["port", "logistique", "commerce", "infrastructure"],
    publishedAt: "2026-07-22T15:40:00Z",
    readingMinutes: 7,
    views: 19870,
  },
  {
    id: "11",
    slug: "sante-industrie-pharmaceutique-locale",
    category: "sante",
    tFr: "Santé : l'Afrique veut produire ses propres médicaments",
    tEn: "Health: Africa wants to produce its own medicines",
    eFr: "La pandémie a révélé la dépendance du continent aux importations ; des usines locales émergent.",
    eEn: "The pandemic exposed the continent's reliance on imports; local factories are emerging.",
    subFr: "De la dépendance à la production",
    subEn: "From dependence to production",
    qFr: "La souveraineté sanitaire commence par la capacité à produire",
    qEn: "Health sovereignty starts with the ability to produce",
    imageSeed: "pharma-lab-research",
    authorId: "a-lambert",
    countries: ["SN", "CI", "NG"],
    tags: ["santé", "pharmacie", "industrie", "souveraineté"],
    publishedAt: "2026-07-22T08:00:00Z",
    readingMinutes: 6,
    views: 13400,
  },
  {
    id: "12",
    slug: "opinion-diversifier-economies-rentieres",
    category: "opinion",
    format: "opinion",
    tFr: "Opinion — Sortir de l'économie de rente : l'urgence de diversifier",
    tEn: "Opinion — Beyond the rentier economy: the urgency of diversifying",
    eFr: "Trop d'économies africaines restent suspendues au cours d'une seule matière première. Il est temps de changer de modèle.",
    eEn: "Too many African economies still hang on a single commodity's price. It is time to change the model.",
    subFr: "Un choix politique avant tout",
    subEn: "A political choice above all",
    qFr: "La diversification n'est pas un luxe, c'est une question de survie",
    qEn: "Diversification is not a luxury, it's a matter of survival",
    imageSeed: "opinion-columnist-desk",
    authorId: "a-okoro",
    countries: ["CI", "CM", "CD"],
    tags: ["diversification", "politique économique", "tribune"],
    publishedAt: "2026-07-21T17:00:00Z",
    readingMinutes: 5,
    views: 26510,
  },
  {
    id: "13",
    slug: "interview-jeune-entrepreneure-agritech",
    category: "business",
    format: "interview",
    tFr: "Interview — « L'agritech peut nourrir le continent », entretien avec une entrepreneure",
    tEn: "Interview — 'Agritech can feed the continent', a conversation with a founder",
    eFr: "Rencontre avec une fondatrice qui connecte petits producteurs et marchés grâce à la donnée.",
    eEn: "A meeting with a founder connecting smallholders and markets through data.",
    subFr: "La donnée au service des champs",
    subEn: "Data serving the fields",
    qFr: "Un agriculteur informé négocie mieux et gaspille moins",
    qEn: "An informed farmer negotiates better and wastes less",
    imageSeed: "agritech-founder-field",
    authorId: "a-mensah",
    countries: ["CI", "SN"],
    tags: ["agritech", "entrepreneuriat", "interview"],
    publishedAt: "2026-07-21T09:20:00Z",
    readingMinutes: 8,
    views: 17330,
  },
  {
    id: "14",
    slug: "enquete-flux-financiers-illicites",
    category: "economie",
    format: "enquete",
    tFr: "Enquête — Les milliards perdus des flux financiers illicites",
    tEn: "Investigation — The lost billions of illicit financial flows",
    eFr: "Chaque année, l'Afrique perdrait plus qu'elle ne reçoit en aide. Notre enquête sur un fléau silencieux.",
    eEn: "Each year, Africa reportedly loses more than it receives in aid. Our investigation into a silent scourge.",
    subFr: "Suivre l'argent",
    subEn: "Following the money",
    qFr: "L'argent qui fuit, ce sont des hôpitaux et des écoles qui ne se construisent pas",
    qEn: "The money that flees is hospitals and schools that never get built",
    imageSeed: "investigation-documents",
    authorId: "a-kone",
    countries: ["NG", "CD", "CM"],
    tags: ["enquête", "corruption", "fiscalité", "transparence"],
    publishedAt: "2026-07-20T12:00:00Z",
    readingMinutes: 12,
    views: 34980,
  },
  {
    id: "15",
    slug: "diaspora-transferts-argent-investissement",
    category: "finance",
    tFr: "Diaspora : transformer les transferts d'argent en investissements productifs",
    tEn: "Diaspora: turning remittances into productive investment",
    eFr: "Les envois de la diaspora dépassent l'aide publique. Comment les orienter vers l'économie réelle ?",
    eEn: "Diaspora remittances exceed official aid. How can they be channelled into the real economy?",
    subFr: "Au-delà de la consommation",
    subEn: "Beyond consumption",
    qFr: "La diaspora ne demande qu'à investir chez elle, encore faut-il des produits adaptés",
    qEn: "The diaspora is eager to invest at home, but suitable products are needed",
    imageSeed: "diaspora-money-transfer",
    authorId: "a-diallo",
    countries: ["SN", "CI", "FR", "BE", "CA"],
    tags: ["diaspora", "transferts", "investissement"],
    publishedAt: "2026-07-20T08:30:00Z",
    readingMinutes: 6,
    views: 22140,
  },
  {
    id: "16",
    slug: "monde-taux-fed-consequences-afrique",
    category: "economie",
    tFr: "Monde : ce que les décisions de la Fed changent pour les économies africaines",
    tEn: "World: what the Fed's decisions change for African economies",
    eFr: "La politique monétaire américaine pèse sur les devises, la dette et les investissements du continent.",
    eEn: "US monetary policy weighs on the continent's currencies, debt and investment.",
    subFr: "Un effet domino mondial",
    subEn: "A global domino effect",
    qFr: "Quand la Fed éternue, les marchés émergents s'enrhument",
    qEn: "When the Fed sneezes, emerging markets catch a cold",
    imageSeed: "global-markets-screens",
    authorId: "a-lambert",
    countries: ["FR", "CA", "NG", "CI"],
    tags: ["Fed", "devises", "marchés", "international"],
    publishedAt: "2026-07-19T16:00:00Z",
    readingMinutes: 7,
    views: 20330,
  },
  {
    id: "17",
    slug: "sport-economie-caf-droits-tv",
    category: "sport",
    tFr: "L'économie du football africain : la bataille des droits TV s'intensifie",
    tEn: "The economics of African football: the TV-rights battle heats up",
    eFr: "Streaming, sponsors, formation : le ballon rond devient un secteur économique à part entière.",
    eEn: "Streaming, sponsors, academies: football is becoming a fully fledged economic sector.",
    subFr: "Monétiser la passion",
    subEn: "Monetising the passion",
    qFr: "Le football africain vaut de l'or, encore faut-il structurer sa valeur",
    qEn: "African football is worth gold, but its value must be structured",
    imageSeed: "football-stadium-crowd",
    authorId: "a-mensah",
    countries: ["CI", "SN", "CM", "NG"],
    tags: ["sport", "football", "droits TV", "économie"],
    publishedAt: "2026-07-19T10:45:00Z",
    readingMinutes: 5,
    views: 29870,
  },
  {
    id: "18",
    slug: "culture-industries-creatives-nollywood",
    category: "culture",
    tFr: "Culture : les industries créatives, nouvel eldorado économique",
    tEn: "Culture: creative industries, a new economic frontier",
    eFr: "Cinéma, musique, mode : la création africaine s'exporte et génère emplois et devises.",
    eEn: "Film, music, fashion: African creativity is exporting and generating jobs and foreign currency.",
    subFr: "Le soft power au service de l'économie",
    subEn: "Soft power at the service of the economy",
    qFr: "Nos artistes sont nos meilleurs ambassadeurs économiques",
    qEn: "Our artists are our best economic ambassadors",
    imageSeed: "creative-studio-music",
    authorId: "a-lambert",
    countries: ["NG", "CI", "SN"],
    tags: ["culture", "industries créatives", "export", "soft power"],
    publishedAt: "2026-07-18T14:30:00Z",
    readingMinutes: 6,
    views: 16750,
  },
  {
    id: "19",
    slug: "politique-reformes-climat-affaires",
    category: "politique",
    tFr: "Réformes : la course pour améliorer le climat des affaires",
    tEn: "Reforms: the race to improve the business climate",
    eFr: "Guichets uniques, fiscalité, justice commerciale : les gouvernements rivalisent pour attirer les investisseurs.",
    eEn: "One-stop shops, taxation, commercial courts: governments compete to attract investors.",
    subFr: "La confiance, monnaie rare",
    subEn: "Trust, a scarce currency",
    qFr: "Les investisseurs ne financent pas des slogans, ils financent la prévisibilité",
    qEn: "Investors don't fund slogans, they fund predictability",
    imageSeed: "government-policy-meeting",
    authorId: "a-okoro",
    countries: ["CI", "SN", "BF", "CM"],
    tags: ["réformes", "investissement", "gouvernance"],
    publishedAt: "2026-07-18T08:15:00Z",
    readingMinutes: 7,
    views: 14260,
  },
  {
    id: "20",
    slug: "podcast-economie-semaine-decryptage",
    category: "economie",
    format: "podcast",
    tFr: "Podcast — L'Éco de la semaine : taux, cacao et fintech au menu",
    tEn: "Podcast — The week in economics: rates, cocoa and fintech",
    eFr: "Notre rendez-vous audio décrypte en vingt minutes les temps forts de l'actualité économique.",
    eEn: "Our audio show unpacks the week's economic highlights in twenty minutes.",
    subFr: "Écouter l'économie autrement",
    subEn: "A different way to hear economics",
    qFr: "Comprendre l'économie ne devrait pas être réservé aux experts",
    qEn: "Understanding economics shouldn't be reserved for experts",
    imageSeed: "podcast-studio-mic",
    authorId: "a-diallo",
    countries: ["CI", "SN", "FR"],
    tags: ["podcast", "décryptage", "hebdo"],
    publishedAt: "2026-07-17T18:00:00Z",
    readingMinutes: 20,
    views: 11890,
  },
  {
    id: "21",
    slug: "video-reportage-marche-abidjan",
    category: "economie",
    format: "video",
    tFr: "Vidéo — Reportage : une journée au cœur d'un grand marché d'Abidjan",
    tEn: "Video — Report: a day inside a major Abidjan market",
    eFr: "Immersion dans l'économie informelle qui fait vivre des millions de personnes au quotidien.",
    eEn: "An immersion into the informal economy that sustains millions every day.",
    subFr: "L'informel, colonne vertébrale",
    subEn: "The informal, a backbone",
    qFr: "Ici, tout se négocie, tout circule, tout crée de la valeur",
    qEn: "Here, everything is negotiated, everything moves, everything creates value",
    imageSeed: "market-abidjan-people",
    authorId: "a-mensah",
    countries: ["CI"],
    tags: ["vidéo", "informel", "reportage"],
    publishedAt: "2026-07-17T12:30:00Z",
    readingMinutes: 9,
    views: 38620,
  },
  {
    id: "22",
    slug: "business-assurance-inclusive-croissance",
    category: "business",
    tFr: "Assurance inclusive : un marché à peine effleuré et déjà convoité",
    tEn: "Inclusive insurance: a barely tapped market already coveted",
    eFr: "Micro-assurance santé, agricole, mobile : les acteurs se ruent sur un secteur au potentiel immense.",
    eEn: "Health, agricultural and mobile micro-insurance: players are rushing into a sector with huge potential.",
    subFr: "Protéger pour développer",
    subEn: "Protecting to develop",
    qFr: "Une famille assurée, c'est une famille qui ose entreprendre",
    qEn: "An insured family is a family that dares to build",
    imageSeed: "insurance-office-team",
    authorId: "a-diallo",
    countries: ["CI", "SN", "CM"],
    tags: ["assurance", "inclusion", "microfinance"],
    publishedAt: "2026-07-16T09:00:00Z",
    readingMinutes: 6,
    views: 9870,
  },
  {
    id: "23",
    slug: "sponsorise-banque-digitale-pme",
    category: "finance",
    format: "article",
    sponsored: true,
    tFr: "Comment une banque digitale accompagne la croissance des PME",
    tEn: "How a digital bank supports SME growth",
    eFr: "Contenu partenaire — Des solutions de financement pensées pour les petites et moyennes entreprises.",
    eEn: "Partner content — Financing solutions designed for small and medium-sized enterprises.",
    subFr: "Un partenaire au quotidien",
    subEn: "A day-to-day partner",
    qFr: "Le financement des PME est le nerf de la croissance",
    qEn: "SME financing is the lifeblood of growth",
    imageSeed: "digital-bank-office",
    authorId: "a-mensah",
    countries: ["CI", "SN"],
    tags: ["PME", "banque", "financement", "partenaire"],
    publishedAt: "2026-07-15T10:00:00Z",
    readingMinutes: 4,
    views: 7420,
  },
  {
    id: "24",
    slug: "technologie-datacenters-souverainete-numerique",
    category: "technologie",
    tFr: "Data centers : la course à la souveraineté numérique africaine",
    tEn: "Data centres: the race for African digital sovereignty",
    eFr: "Héberger les données du continent sur son sol devient un enjeu stratégique et économique majeur.",
    eEn: "Hosting the continent's data on its own soil is becoming a major strategic and economic issue.",
    subFr: "Garder la donnée à la maison",
    subEn: "Keeping data at home",
    qFr: "La donnée est le pétrole du XXIe siècle ; il faut la raffiner chez nous",
    qEn: "Data is the oil of the 21st century; we must refine it at home",
    imageSeed: "datacenter-servers-blue",
    authorId: "a-mensah",
    countries: ["CI", "NG", "SN", "FR"],
    tags: ["data center", "cloud", "souveraineté numérique"],
    publishedAt: "2026-07-14T15:20:00Z",
    readingMinutes: 7,
    views: 18990,
  },
];

export const ARTICLES: Article[] = SEEDS.map((s) => ({
  id: s.id,
  slug: s.slug,
  category: s.category,
  format: s.format ?? "article",
  title: { fr: s.tFr, en: s.tEn },
  excerpt: { fr: s.eFr, en: s.eEn },
  body: body(s.eFr, s.eEn, s.subFr, s.subEn, s.qFr, s.qEn),
  imageSeed: s.imageSeed,
  authorId: s.authorId,
  countries: s.countries,
  tags: s.tags,
  publishedAt: s.publishedAt,
  readingMinutes: s.readingMinutes,
  views: s.views,
  featured: s.featured,
  breaking: s.breaking,
  sponsored: s.sponsored,
}));

/* ---------------------- Query helpers ---------------------- */

const byDateDesc = (a: Article, b: Article) =>
  new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime();

export function getAllArticles(): Article[] {
  return [...ARTICLES].sort(byDateDesc);
}

export function getArticleBySlug(slug: string): Article | undefined {
  return ARTICLES.find((a) => a.slug === slug);
}

export function getFeatured(limit = 5): Article[] {
  return ARTICLES.filter((a) => a.featured).sort(byDateDesc).slice(0, limit);
}

export function getBreaking(): Article[] {
  return ARTICLES.filter((a) => a.breaking).sort(byDateDesc);
}

export function getLatest(limit = 8): Article[] {
  return getAllArticles().slice(0, limit);
}

export function getByCategory(category: CategorySlug, limit?: number): Article[] {
  const list = ARTICLES.filter((a) => a.category === category).sort(byDateDesc);
  return limit ? list.slice(0, limit) : list;
}

export function getByFormat(format: ArticleFormat, limit?: number): Article[] {
  const list = ARTICLES.filter((a) => a.format === format).sort(byDateDesc);
  return limit ? list.slice(0, limit) : list;
}

export function getPopular(limit = 6): Article[] {
  return [...ARTICLES].sort((a, b) => b.views - a.views).slice(0, limit);
}

export function getSponsored(limit = 3): Article[] {
  return ARTICLES.filter((a) => a.sponsored).slice(0, limit);
}

export function getByRegion(region: "cotedivoire" | "afrique" | "monde", limit?: number): Article[] {
  const list = ARTICLES.filter((a) => {
    if (region === "cotedivoire") return a.countries.includes("CI");
    const continents = a.countries.map((c) => getCountry(c)?.continent);
    if (region === "afrique") return continents.includes("africa");
    return continents.some((c) => c === "europe" || c === "america");
  }).sort(byDateDesc);
  return limit ? list.slice(0, limit) : list;
}

export function getByCountry(code: string, limit?: number): Article[] {
  const list = ARTICLES.filter((a) => a.countries.includes(code)).sort(byDateDesc);
  return limit ? list.slice(0, limit) : list;
}

export function getRelated(article: Article, limit = 4): Article[] {
  return ARTICLES.filter(
    (a) =>
      a.id !== article.id &&
      (a.category === article.category ||
        a.countries.some((c) => article.countries.includes(c))),
  )
    .sort(byDateDesc)
    .slice(0, limit);
}

export function getByAuthor(authorId: string, limit?: number): Article[] {
  const list = ARTICLES.filter((a) => a.authorId === authorId).sort(byDateDesc);
  return limit ? list.slice(0, limit) : list;
}

export interface Filters {
  country?: string;
  category?: string;
  author?: string;
  sort?: "newest" | "oldest" | "popular";
  query?: string;
}

export function filterArticles(filters: Filters, locale: Locale = "fr"): Article[] {
  let list = [...ARTICLES];
  if (filters.country) list = list.filter((a) => a.countries.includes(filters.country!));
  if (filters.category) list = list.filter((a) => a.category === filters.category);
  if (filters.author) list = list.filter((a) => a.authorId === filters.author);
  if (filters.query) {
    const q = filters.query.toLowerCase();
    list = list.filter(
      (a) =>
        a.title[locale].toLowerCase().includes(q) ||
        a.excerpt[locale].toLowerCase().includes(q) ||
        a.tags.some((tg) => tg.toLowerCase().includes(q)),
    );
  }
  switch (filters.sort) {
    case "oldest":
      list.sort((a, b) => new Date(a.publishedAt).getTime() - new Date(b.publishedAt).getTime());
      break;
    case "popular":
      list.sort((a, b) => b.views - a.views);
      break;
    default:
      list.sort(byDateDesc);
  }
  return list;
}
