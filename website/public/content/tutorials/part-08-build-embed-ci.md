# Part 8 — Build, Embed & Ship (GitHub Pages)

> **Status:** Completed Part 0–8 | **Active:** — | **Next:** keep building — see the Companion Workbook for the lab track.

## The Target

A production `dist/` bundle for the lab that (1) works from any sub-path, (2) embeds into the React portal under `/app`, and (3) ships through the repo's audit → test → build → deploy pipeline to GitHub Pages.

## The Concept

Two base-path decisions make the whole deployment portable. The **lab** builds with `base: './'` (relative assets), so the identical bundle works when opened from disk, served under `/app/` by the portal, or hosted under a Pages sub-path. The **portal** builds with `base` from `VITE_BASE` (default `/`), and its router takes `basename={import.meta.env.BASE_URL}` — on Pages, the workflow sets `VITE_BASE: /<repo-name>/` and every route and asset resolves under that prefix. Deep links survive because the build copies `dist/index.html` to `dist/404.html`, which Pages serves for unknown paths before React Router renders its own 404 page.

## The Implementation

Build and embed the lab (the packaging script in the repo does exactly this):

```bash
cd app
npm run build                       # tsc --noEmit && vite build
rm -rf ../website/public/app/*      # replace the embedded bundle
cp -r dist/* ../website/public/app/
```

Build the portal for Pages:

```bash
cd ../website
VITE_BASE=/dfir-academy/ npm run build      # dist/404.html written by the copy-404 plugin
npx serve dist -s                            # local check with SPA fallback
```

The CI workflow (`.github/workflows/deploy-pages.yml`) runs the same sequence on every push: repo audits → app tests → app build → portal tests → portal build with `VITE_BASE: /${{ github.event.repository.name }}/` → Pages deploy. The portal's E2E suite runs against the production preview build, asserting: routes render, unknown routes serve the SPA 404, the lab iframe mounts **without** `allow-same-origin`, the simulator mounts a WebGL canvas or the static fallback, and zero console/page errors occur.

## The Verification

Run the repo's release gate locally — the same script CI uses before packaging:

```bash
node scripts/audit/audit-repo.mjs   # licenses, hygiene, schemas, bundle checks
```

All checks green means: every direct dependency is catalogued in `THIRD_PARTY_NOTICES.md`, no scraper debris or placeholder markers exist, `website/src` is TypeScript-only, every quiz item carries an answer and rationale, the embedded app bundle uses relative asset paths, and the book/manuscript word budgets are met. That is the definition of "shipped" for this project — the lab you built in Parts 1–7 is now one click inside the portal, offline-capable, and reproducibly rebuilt from source by anyone with Node 22.
