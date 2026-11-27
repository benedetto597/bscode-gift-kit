# BSCode Gift Kit — "Snow Globe" Christmas gift page

A small, open-source web gift you can host yourself: a snow globe with the person's name, a tree whose ornaments open your photos and memories, and a handwritten-style letter. Mobile-first, Spanish and English, no tracking.

> 🇪🇸 **Resumen:** un regalo web de Navidad que puedes alojar gratis tú mismo. Edita `kit/gift.json`, pon tus fotos en `kit/public/photos/` y publícalo con GitHub Pages. ¿Sin código, sin marca de agua, con música y pregunta final? Usa la versión premium de BSCode Gifts.

## Quick start

Requirements: Node 24+.

```bash
npm install
npm run dev        # http://localhost:5173
npm test
npm run build      # static site in kit/dist
```

1. Edit `kit/gift.json`: `to`, `from`, `locale` (`es` or `en`), up to 3 `memories` and the `letter`.
2. Put your photos in `kit/public/photos/` and use each file name as the memory's `photoId`.
3. Push to GitHub and enable **Settings → Pages → Source: GitHub Actions**. The included workflow tests, builds and publishes the gift.

Text limits: names 40 characters, captions 120, letter 600. The page shows what is wrong if `gift.json` breaks a rule.

## Privacy note

This self-hosted kit is **not encrypted**: anyone with the URL can see your photos, and they are public in your repository. Use a private repo with Pages only if your GitHub plan allows it, or use the hosted version, which encrypts photos in the browser so not even the server can see them.

## What's inside

| Path | What it is |
|---|---|
| `packages/engine` | Content model, limits, i18n (ES/EN), AES-GCM helpers |
| `templates/navidad` | The Preact "snow globe" template and its CSS |
| `kit` | The self-hostable app that renders `gift.json` |

Fonts: [Gloock](https://fonts.google.com/specimen/Gloock) and [Kalam](https://fonts.google.com/specimen/Kalam), SIL Open Font License, served locally via Fontsource. Illustrations are original.

## License

MIT — see [LICENSE](LICENSE). Premium templates, the hosted editor and the backend are not part of this repository.
