# Project screenshots

Drop real phone screenshots here (PNG/WebP preferred).

Wire them in `src/data/projects.public.ts`:

```ts
images: ['/projects/news/01.webp', '/projects/news/02.webp'],
// or a single image:
image: '/projects/news-feed.svg',
```

Folders: `public/projects/{project-id}/01.webp`, `02.webp`, …

Own products (e.g. FocusTide) may include a public `href` / `linkLabel` in `projects.public.ts`. Client work stays sector-only with no store URLs.

Placeholder SVGs ship for a few entries so the phone mockups render before real assets arrive.
Projects without `image` show a “screen coming soon” frame.
