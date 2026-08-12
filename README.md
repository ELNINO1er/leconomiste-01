# L'Économiste — Média international premium

> _L'information qui éclaire vos décisions._

Plateforme média moderne, élégante et responsive inspirée des grands médias
internationaux (BBC, Reuters, France 24, Jeune Afrique, Bloomberg, The Economist),
avec une identité rouge / blanc / noir propre à **L'Économiste**.

Ce premier lot livre le **frontend vitrine complet** + un **dashboard
d'administration** (données simulées), avec **internationalisation FR / EN**.

## Stack

- **Next.js 15** (App Router) · **React 19** · **TypeScript**
- **Tailwind CSS v4** (design system par tokens dans `globals.css`)
- **next-intl** (i18n FR/EN, routing localisé, middleware)
- **Framer Motion**, **GSAP**, **Swiper** (hero + carrousels), **Lucide** (icônes)
- Polices éditoriales : **Newsreader** (serif titres) + **Inter** (UI)

> ℹ️ Le backend cible (Spring Boot + PostgreSQL, JWT/OAuth Google) n'est pas
> inclus dans ce lot : toutes les données proviennent d'une couche mock
> (`src/lib/`). L'architecture est prête à être branchée sur une vraie API.

## Démarrer

```bash
npm install
npm run dev          # http://localhost:3000  (redirige vers /fr)
```

Production :

```bash
npm run build
npm run start
```

> ⚠️ **Important — ne pas utiliser `--turbopack` pour le build/dev.** Avec cette
> version de Next (15.5.22), le build Turbopack casse le routing des segments
> `[locale]` + groupes de routes (toutes les routes sauf `/` renvoient 404) et
> `next start` échoue (`routesManifest.dataRoutes is not iterable`). Les scripts
> `dev`/`build` utilisent donc Webpack. À revérifier lors des montées de version.

## Structure

```
src/
├── app/
│   ├── [locale]/
│   │   ├── layout.tsx            # <html>, polices, provider i18n
│   │   ├── (site)/               # site public (Header + Footer)
│   │   │   ├── page.tsx          # accueil (hero + toutes les sections)
│   │   │   ├── article/[slug]/   # page article (partage, similaires, commentaires)
│   │   │   ├── section/[slug]/   # rubrique / région / pays / format + filtres
│   │   │   └── search/           # résultats de recherche
│   │   ├── admin/                # console d'administration
│   │   │   ├── layout.tsx        # sidebar + topbar
│   │   │   ├── page.tsx          # dashboard (KPIs, graphes, tableaux)
│   │   │   └── articles · categories · journalists · comments ·
│   │   │       newsletter · ads · seo · countries · languages ·
│   │   │       tags · users · stats
│   │   └── not-found.tsx
│   ├── sitemap.ts · robots.ts    # SEO
│   └── globals.css               # design system (tokens, utilitaires, animations)
├── components/  (layout · home · article · section · admin · ui)
├── i18n/        (routing · request · navigation · middleware)
├── lib/         (types · articles · reference · labels · admin-data · utils)
└── messages/    (fr.json · en.json)
```

## Fonctionnalités

**Vitrine** — Header premium (méga-nav, recherche intelligente, sélecteurs
pays/langue, newsletter, connexion, ticker « Dernière minute »), hero slider
Swiper plein écran, sections Économie/Business/Finance/Afrique/International/
Tech/Agriculture/Santé/Culture/Sport/Opinions, carrousels recommandés,
podcasts & vidéos, articles populaires / les plus lus / sponsorisés,
emplacements publicitaires, filtres multi-pays (pays, catégorie, auteur, tri),
page article complète (partage réseaux sociaux, articles similaires,
commentaires, barre de progression de lecture), footer complet.

**Multi-pays** — 10 pays (CI, SN, CM, RDC, ML, BF, NG, FR, BE, CA) ; chaque
article peut appartenir à plusieurs pays ; filtrage par pays/langue/catégorie/
date/auteur/popularité.

**Admin** — dashboard (KPIs, trafic, audience par pays), gestion des articles,
catégories, tags, journalistes, commentaires (modération), newsletter,
publicités (campagnes), SEO (score par article), pays, langues, utilisateurs,
statistiques.

**SEO & perf** — métadonnées dynamiques, Open Graph, Twitter Cards, JSON-LD
(schema.org NewsArticle), sitemap.xml, robots.txt, balises canoniques,
alternances de langue, `next/image`, lazy-loading, animations au scroll,
accessibilité (navigation clavier, focus visibles, `prefers-reduced-motion`).

## À brancher ensuite

- API Spring Boot + PostgreSQL (remplacer `src/lib/*` par des appels réels)
- Authentification JWT + OAuth Google (pages `/connexion`, protection `/admin`)
- Éditeur d'articles riche, upload d'images, gestion réelle des médias
- Newsletter transactionnelle, régie publicitaire (Google Ad Manager)

---

_Images de démonstration : Lorem Picsum (`picsum.photos`). À remplacer par des
visuels professionnels libres de droits (Unsplash / Pexels / Pixabay) alignés
sur la palette éditoriale._
