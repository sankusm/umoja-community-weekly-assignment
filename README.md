# Umoja Community — App Shell and Communities Directory

This project implements the web app shell and the first community directory pages.

## Requirements

- Node.js 20 or later
- npm

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (normally http://localhost:5173).

## Production build

```bash
npm run build
npm run preview
```

## Structure

```text
apps/web/src/
  App.tsx
  main.tsx
  styles.css
  core/
    modules.tsx
    components/
      CommunityCard.tsx
    layout/
      AppShell.tsx
    pages/
      CommunitiesPage.tsx
      CommunityPage.tsx
      NotFoundPage.tsx
    data/
      communities.ts
  modules/
    .gitkeep
```

## Feature flags

Enabled platform modules are declared in `apps/web/src/core/modules.tsx`.
The `filterEnabledModules` helper removes modules whose feature flag is not enabled.
Set flags in `apps/web/.env` using the `VITE_FEATURE_` prefix, for example:

```env
VITE_FEATURE_EVENTS=true
VITE_FEATURE_MESSAGES=false
```

Restart Vite after changing environment variables. The Communities page is part of the core and does not depend on a feature flag.

## Routes

- `/` — searchable communities directory
- `/communities/:id` — one community
- `*` — not-found page

The directory currently uses a small typed in-memory sample dataset so the pages work immediately. Replace `core/data/communities.ts` with API calls when the backend endpoint is ready. Vite proxies `/api` requests to `http://localhost:3000`.
