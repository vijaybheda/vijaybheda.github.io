# Vijay Bheda — portfolio (Vite)

Source for https://vijaybheda.is-a.dev/ (GitHub Pages: `vijaybheda.github.io`)

## Develop

```bash
npm install
npm run dev
```

Open the URL shown in the terminal (default `http://127.0.0.1:5173`).

## Build

```bash
npm run build
npm run preview
```

## Project data (NDA)

- Public copy: [`src/data/projects.public.ts`](src/data/projects.public.ts) — safe to commit.
- Private mapping (real names / store URLs): copy [`projects.nda.local.example.ts`](src/data/projects.nda.local.example.ts) to `projects.nda.local.ts`. That file is **gitignored** and is **not** imported by the app.

## Screenshots

Add images under [`public/projects/`](public/projects/) and set `image` on each entry in `projects.public.ts`, e.g. `image: '/projects/news-home.webp'`. Projects without `image` show a placeholder frame.

## Deploy

Pushes to `main` on `vijaybheda.github.io` run [`.github/workflows/deploy-pages.yml`](../.github/workflows/deploy-pages.yml) (repo root).