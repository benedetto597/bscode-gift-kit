# Gift kit (MIT)

Self-hosted renderer for the Navidad "snow globe" gift.

- `gift.json` — your gift (free-tier rules: up to 3 memories, no music, no custom ending).
- `public/photos/` — your photos; reference them by file name in `memories[].photoId`.
- `npm run dev` / `npm run build` — Vite dev server / static build in `dist/` (relative paths, works under any GitHub Pages sub-path).

Photos here are **not encrypted** and become public if the repository or site is public.
