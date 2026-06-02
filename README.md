# Next.js Boilerplate

Boilerplate personnel — Next.js 16, Drizzle ORM, NextAuth v5, Tailwind CSS v4.

## Stack

| Couche | Tech |
|---|---|
| Framework | Next.js 16 (App Router, React Compiler) |
| Auth | NextAuth v5 — Credentials (téléphone + mot de passe) + Google OAuth |
| DB | Drizzle ORM + SQLite local / Turso (prod) |
| UI | Tailwind CSS v4 + composants custom |
| Validation | Zod v4 + `next-safe-form` |
| SSE | Server-Sent Events pour les mises à jour temps réel |
| Analytics | PostHog (optionnel) |

## Démarrage rapide

```bash
# 1. Copier les variables d'environnement
cp .env.example .env.local

# 2. Renseigner AUTH_SECRET, DB_FILE_NAME, AUTH_GOOGLE_*

# 3. Installer les dépendances
npm install

# 4. Créer le répertoire databases/
mkdir databases

# 5. Lancer le dev (le schema et le seed admin s'appliquent automatiquement)
bun run dev
```

L'admin par défaut utilise les variables `SEED_ADMIN_PHONE` / `SEED_ADMIN_PASSWORD` / `SEED_ADMIN_EMAIL` du `.env.local`. Si absentes, les valeurs de fallback sont `0000000000` / `admin1234` / `admin@example.com`.

## Structure

```
src/
├── proxy.ts                     ← protection des routes (edge, NextAuth)
├── app/
│   ├── (auth)/connexion/        ← login (credentials + Google)
│   ├── (main)/
│   │   ├── layout.tsx           ← layout protégé (sidebar + header)
│   │   └── dashboard/           ← page exemple vide
│   └── api/
│       ├── auth/[...nextauth]/  ← handler NextAuth
│       ├── sse/                 ← Server-Sent Events
│       └── ingest/[...path]/    ← proxy PostHog
├── components/
│   ├── ui/
│   │   ├── spinner.tsx          ← spinner animé (5 tailles, couleurs app)
│   │   ├── loading-screen.tsx   ← écran de chargement plein-page
│   │   ├── suspense-wrapper.tsx ← Suspense avec LoadingScreen par défaut
│   │   └── ...                  ← autres composants primitifs
│   ├── fields/                  ← inputs avec label + hint
│   ├── layouts/                 ← auth-layout, page-header
│   ├── sidebar/                 ← sidebar responsive
│   └── providers/               ← SSE, PostHog
├── lib/
│   ├── auth.ts                  ← config NextAuth (JWT 7j, callbacks)
│   ├── auth.config.ts           ← config edge-compatible (proxy)
│   ├── get-session.ts           ← getCurrentUserId() server-only
│   ├── database/
│   │   ├── drizzle.ts           ← connexion SQLite/Turso
│   │   └── schema.ts            ← tables users + configuration
│   └── sse/                     ← store + types SSE
├── helpers/
│   ├── config.ts                ← APP_DATA (nom, description, slogan)
│   ├── utils.ts                 ← tryCatch
│   └── functions.ts             ← onLogout
├── hooks/
│   ├── use-pagination.ts
│   └── use-sse.ts
└── types/
    ├── next-auth.d.ts
    ├── shared.types.ts
    └── field.types.ts
```

## Personnalisation par projet

### 1. Identité de l'application
Modifier [src/helpers/config.ts](src/helpers/config.ts) :
```ts
export const APP_DATA = {
  name: "Mon App",
  description: "...",
  slogan: "...",
};
```

### 2. Navigation sidebar
Modifier la liste `navMenus` dans [src/components/sidebar/sidebar-nav-section.tsx](src/components/sidebar/sidebar-nav-section.tsx).

### 3. Schéma DB
Ajouter vos tables dans [src/lib/database/schema.ts](src/lib/database/schema.ts) puis :
```bash
npm run db:push:local
```

### 4. Couleurs Tailwind
Modifier les tokens CSS dans [src/app/globals.css](src/app/globals.css) :
```css
--color-primary: #15696f;
--color-secondary: #0e5057;
--color-accent: #63bdb5;
```

### 5. Nouveaux événements SSE
1. Ajouter le type dans [src/lib/sse/sse-types.ts](src/lib/sse/sse-types.ts)
2. Émettre depuis le serveur via `sseStore.send(userId, { type: "...", payload: {...} })`
3. Gérer côté client dans [src/sse/users.sse.ts](src/sse/users.sse.ts) ou un nouveau fichier

## Scripts DB

```bash
npm run db:generate        # générer les migrations
npm run db:push:local      # appliquer le schema en local
npm run db:push:turso      # appliquer le schema sur Turso
npm run db:migrate:local   # migrer en local
npm run db:migrate:turso   # migrer sur Turso
npm run db:seed            # seeder l'admin
```

## Variables d'environnement

| Variable | Requis | Description |
|---|---|---|
| `DB_FILE_NAME` | Oui | Chemin SQLite local (ex: `file:./databases/local.db`) |
| `AUTH_SECRET` | Oui | Secret NextAuth (`npx auth secret`) |
| `AUTH_URL` | Oui | URL de l'app (ex: `http://localhost:3018`) — fixe les cookies de session |
| `AUTH_GOOGLE_ID` | Non | Client ID Google OAuth |
| `AUTH_GOOGLE_SECRET` | Non | Client secret Google OAuth |
| `TURSO_DATABASE_URL` | Non | URL Turso (prod) |
| `TURSO_AUTH_TOKEN` | Non | Token Turso (prod) |
| `NEXT_PUBLIC_APP_URL` | Non | URL publique de l'app |
| `NEXT_PUBLIC_POSTHOG_KEY` | Non | Clé PostHog |
| `SEED_ADMIN_PHONE` | Non | Téléphone admin (défaut: `0000000000`) |
| `SEED_ADMIN_PASSWORD` | Non | Mot de passe admin (défaut: `admin1234`) |
| `SEED_ADMIN_EMAIL` | Non | Email admin (défaut: `admin@example.com`) |
