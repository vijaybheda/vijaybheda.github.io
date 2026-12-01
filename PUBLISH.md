# Publish checklist

## One-time GitHub setup

1. Create repo **`vijaybheda.github.io`** on GitHub (public).
2. Enable **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Push this repository (without gitignored files):

```bash
cd /path/to/portfolio.vijaybheda
git init
git add .
git status   # confirm Vijay_Bheda_*.md and projects.nda.local.ts are NOT listed
git commit -m "Portfolio site and profile README"
git remote add origin git@github.com:vijaybheda/vijaybheda.github.io.git
git branch -M main
git push -u origin main
```

4. Pin the repo on your GitHub profile.

## Before every push

```bash
cd app && npm run check:nda && npm run build
```

## Still need your input

| Item | Action |
|------|--------|
| **Screenshots** | Drop PNG/WebP in `app/public/projects/`; set `image` in `projects.public.ts` |
| **NDA local map** | Keep `projects.nda.local.ts` only on your machine (copy from example if missing) |
| **Services copy** | Review motion/haptics & AI-assisted lines in `Services.tsx` |
| **Impero dates** | Aug 2025 – Nov 2026 on site & README |
| **More projects** | Add rows to `projects.public.ts` (generic titles only) |

Site: **https://vijaybheda.is-a.dev/** (custom domain) · also **https://vijaybheda.github.io/**  
is-a.dev DNS is already registered (`domains/vijaybheda.json` → CNAME `vijaybheda.github.io`). Keep `app/public/CNAME` as `vijaybheda.is-a.dev` and Enforce HTTPS in Pages settings after the cert provisions.