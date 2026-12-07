# BSCode Gift Kit

[![Deploy to GitHub Pages](https://github.com/benedetto597/bscode-gift-kit/actions/workflows/pages.yml/badge.svg)](https://github.com/benedetto597/bscode-gift-kit/actions/workflows/pages.yml)
[![Live demo](https://img.shields.io/badge/demo-GitHub%20Pages-brightgreen)](https://benedetto597.github.io/bscode-gift-kit/)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?logo=typescript&logoColor=white)
![Preact](https://img.shields.io/badge/Preact-10-673AB8?logo=preact&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
[![License: MIT](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)

A self-hostable, mobile-first web Christmas gift ("Snow Globe" template) built as a TypeScript and Preact monorepo. Edit a single JSON file, drop in your photos, and deploy a zero-tracking static gift page to GitHub Pages — complete with canvas snowfall, an interactive ornament tree, Polaroid memory dialogs, and Spanish/English localization.

**🔗 Live demo:** https://benedetto597.github.io/bscode-gift-kit/

![BSCode Gift Kit snow globe preview](docs/assets/screenshot.png)

## Overview

BSCode Gift Kit turns photos, captions, and a short letter into an interactive mobile web gift that opens directly in the recipient's browser without accounts, trackers, or backend infrastructure.

The repository separates the domain engine (`@bscode/engine`), the visual template (`@bscode/navidad`), and the static site runner (`@bscode/gift-kit`) into npm workspaces:

- **Self-hosted static kit (`kit/`)**: reads `kit/gift.json` and images from `kit/public/photos/`, validates them against free-tier rules at runtime, and compiles to a relative-path bundle (`kit/dist/`) that runs under any GitHub Pages subpath.
- **Shared core engine (`packages/engine/`)**: defines the content model, Unicode-safe length/tier validation, bilingual `es`/`en` copy dictionaries, and WebCrypto AES-256-GCM encryption + URL-fragment link utilities designed to support client-side encrypted hosting.
- **Privacy note**: this self-hosted kit is **not encrypted**. Photos placed in `kit/public/photos/` are served publicly and committed to your repository (unless you use a private repo with a GitHub plan that supports private Pages). Premium templates, the hosted editor, and the encrypted backend are not part of this repository.

## Features

- **Four-stage interactive gift flow**: animated HTML5 canvas snow globe (`SnowGlobe`) → layered SVG fir tree with clickable ornaments (`Tree`) → handwritten-style letter (`Letter`) → closing screen with replay (`FreeFinale`).
- **Shake or tap to open**: listens to `DeviceMotionEvent` on supported devices (requiring two jolts within 800 ms) and falls back cleanly to tap/click.
- **Accessible Polaroid memory viewer**: clicking each ornament opens a modal dialog (`role="dialog"`, `aria-modal="true"`) with automatic focus management, Escape-to-close, "Next memory" navigation, and a live progress counter (`aria-live="polite"`). The tree-top star unlocks only after all memories have been viewed.
- **Spanish and English i18n (`es` / `en`)**: switch the gift language via the `locale` field in `kit/gift.json`; all UI labels, counters, buttons, and defaults translate via `t(locale, key, vars)` with `{var}` interpolation.
- **Runtime schema validation**: `validateContent()` checks required fields, memory count, and Unicode code-point lengths (`Array.from(s).length`, so accents and emoji count as single characters). Invalid `gift.json` files render a clear error list on screen.
- **Motion-aware and zero-tracking**: respects `prefers-reduced-motion` (renders a single static snow frame and disables CSS animations/transitions), sets `<meta name="robots" content="noindex">`, and bundles Gloock and Kalam fonts locally via Fontsource (SIL Open Font License) with original SVG artwork.
- **Reusable WebCrypto helpers**: `@bscode/engine` ships `AES-GCM` byte/JSON encryption (`encryptBytes`, `decryptBytes`, `encryptJson`, `decryptJson`) with random 12-byte IVs and 256-bit base64url keys, plus `#k=<key>&t=<token>` fragment builders/parsers.

## Architecture

### Workspace and deployment flow

```mermaid
flowchart LR
    GIFT["kit/gift.json<br/>+ kit/public/photos/"] --> KIT["@bscode/gift-kit<br/>(KitApp + Vite)"]
    ENG["@bscode/engine<br/>(validation, i18n, tiers, AES-GCM)"] --> KIT
    ENG --> NAV["@bscode/navidad<br/>(Preact stages + CSS + SVG art)"]
    NAV --> KIT
    KIT -->|"npm run build<br/>(base: './')"| DIST["kit/dist/<br/>static bundle"]
    DIST -->|"GitHub Actions<br/>(pages.yml)"| PAGES["GitHub Pages"]
```

### Interactive gift state machine

```mermaid
flowchart LR
    GLOBE["1. SnowGlobe<br/>(canvas snow + tap/shake)"] -->|"open"| TREE["2. Tree<br/>(ornament slots)"]
    TREE -->|"tap ornament"| MODAL["PolaroidModal<br/>(photo + caption)"]
    MODAL -->|"close / next"| TREE
    TREE -->|"all opened → tap star"| LETTER["3. Letter<br/>(handwritten card)"]
    LETTER -->|"continue"| FINALE["4. Finale<br/>(FreeFinale / finaleSlot)"]
    FINALE -->|"replay"| GLOBE
```

| Workspace | Package | Responsibility |
|---|---|---|
| `packages/engine` | `@bscode/engine` | `GiftContent` types, free/premium `TIER_LIMITS`, `validateContent()`, `es`/`en` i18n dictionaries, base64url & WebCrypto AES-256-GCM helpers, URL fragment link helpers. |
| `templates/navidad` | `@bscode/navidad` | Preact components (`NavidadGift`, `SnowGlobe`, `Tree`, `PolaroidModal`, `Letter`, `FreeFinale`, `Watermark`), canvas snow & shake utilities, SVG tree/star art, and CSS theme. |
| `kit` | `@bscode/gift-kit` | Self-hostable Vite app that loads `gift.json`, validates under `'free'` tier, maps `photoId` to `./photos/<file>`, bundles local Fontsource fonts, and renders `NavidadGift`. |

## Tech stack

| Layer | Technology |
|---|---|
| Language | TypeScript 5.9 (strict mode, ESM) |
| UI framework | Preact 10 (`preact/hooks`, `react-jsx`) |
| Build tool | Vite 8 + `@preact/preset-vite` |
| Styling & typography | Vanilla CSS (custom properties) + `@fontsource/gloock` & `@fontsource/kalam` |
| Cryptography (`@bscode/engine`) | Web Crypto API (`crypto.subtle`, AES-256-GCM) |
| Testing | Vitest 4, `@testing-library/preact`, `happy-dom` |
| CI / Hosting | GitHub Actions (`pages.yml`) → GitHub Pages |

## Getting started

### Prerequisites

- **Node.js 24+** (matches the GitHub Actions workflow) and npm.

### Install and run locally

```bash
git clone https://github.com/benedetto597/bscode-gift-kit.git
cd bscode-gift-kit
npm install
npm run dev        # starts Vite dev server at http://localhost:5173
```

### Build the static site

```bash
npm run build      # outputs static files to kit/dist/
```

## Configuration

All gift content lives in [`kit/gift.json`](kit/gift.json) and photos live in `kit/public/photos/`:

| Field | Required | Limit / Values | Description |
|---|---|---|---|
| `templateId` | Yes | `"navidad"` | Template identifier. |
| `locale` | Yes | `"es"` or `"en"` | UI language for the globe, tree, letter, buttons, and watermark. |
| `to` | Yes | Max 40 characters | Recipient name displayed on the snow globe and letter header. |
| `from` | No | Max 40 characters | Sender name shown in the letter signature (`With love, {from}` / `Con cariño, {from}`). |
| `memories` | Yes | 1–3 items (free tier) | Array of `{ "photoId": "<filename>", "caption": "<text>" }`. Captions: max 120 characters. |
| `letter` | No | Max 600 characters | Letter body; line breaks are preserved (`white-space: pre-line`). |
| `music` | No | `null` (free tier) | Must be `null` or omitted in the self-hosted kit (music is restricted to the premium tier). |

### Self-hosting on GitHub Pages

1. **Fork** this repository on GitHub.
2. **Add your photos** inside `kit/public/photos/` (JPG, PNG, or SVG) and reference each exact file name in `memories[].photoId`.
3. **Edit `kit/gift.json`**: set `locale` to `"en"` or `"es"`, fill in `to`, `from`, up to 3 `memories`, and `letter`. If switching to English, optionally update `<html lang="en">` and `<title>` in [`kit/index.html`](kit/index.html).
4. **Preview and verify locally** with `npm run dev` and `npm test`. Note that [`kit/test/kit.test.tsx`](kit/test/kit.test.tsx) asserts the sample `gift.json` recipient, Spanish copy, and first photo (`posada.svg`), so update those expectations when customizing `kit/gift.json` so the CI test step passes.
5. **Deploy**: push to `main` and open **Settings → Pages → Build and deployment → Source: GitHub Actions**. The workflow in [`.github/workflows/pages.yml`](.github/workflows/pages.yml) runs `npm test`, builds `kit/dist/` with relative asset paths (`base: './'`), and deploys automatically to `https://<your-user>.github.io/<your-repo>/`.

## Testing

Run the full Vitest suite across all three workspaces:

```bash
npm test
```

The test suites cover:

- **`packages/engine`**: content & tier limit validation (including multi-byte Unicode character counting), AES-256-GCM encryption/decryption roundtrips and tamper/wrong-key rejection, base64url validation, `es`/`en` translation interpolation, and share/edit URL fragment parsing.
- **`templates/navidad`**: full four-stage interaction flow, ornament counter and star unlock gating, free watermark vs. premium `finaleSlot`, English/Spanish rendering, and `prefers-reduced-motion` canvas behavior.
- **`kit`**: `gift.json` rendering, `./photos/` URL mapping, and on-screen validation error display.

## Project structure

```text
bscode-gift-kit/
├── .github/workflows/
│   └── pages.yml           # CI workflow: install, test, build, deploy to GitHub Pages
├── docs/assets/
│   └── screenshot.png      # Live demo preview screenshot
├── packages/engine/
│   ├── src/
│   │   ├── content.ts      # GiftContent model and validateContent()
│   │   ├── tiers.ts        # Free/premium limits and character caps
│   │   ├── i18n.ts         # Translation helper t(locale, key, vars)
│   │   ├── locales/        # es.ts and en.ts copy dictionaries
│   │   ├── crypto.ts       # WebCrypto AES-256-GCM byte & JSON helpers
│   │   ├── base64url.ts    # URL-safe base64 encoding/decoding
│   │   └── links.ts        # Fragment share/edit URL builders and parser
│   └── test/               # Engine unit tests (content, crypto, i18n, links)
├── templates/navidad/
│   ├── src/
│   │   ├── NavidadGift.tsx # Root stage orchestrator (globe → tree → letter → finale)
│   │   ├── SnowGlobe.tsx   # Canvas snow globe with tap/shake interaction
│   │   ├── Tree.tsx        # Interactive ornament tree and unlockable star
│   │   ├── PolaroidModal.tsx # Accessible memory photo dialog
│   │   ├── Letter.tsx      # Letter card, FreeFinale, and Watermark components
│   │   ├── snow.ts         # Canvas snowfall loop and DeviceMotion shake detector
│   │   ├── art/Tree.tsx    # Original SVG tree, star, and 12 ornament slots
│   │   └── styles.css      # Theme tokens, animations, reduced-motion overrides
│   └── test/               # Template component and canvas tests
└── kit/
    ├── gift.json           # Editable gift content (locale, names, memories, letter)
    ├── index.html          # HTML shell with noindex meta tag
    ├── vite.config.ts      # Vite + Vitest config (base: './', happy-dom)
    ├── public/photos/      # Gift photos referenced by memories[].photoId
    ├── src/                # Entry point (main.tsx) and KitApp wrapper
    └── test/               # Kit integration tests
```

## License

[MIT](LICENSE) © 2026 Edgar Benedetto. Premium templates, the hosted editor, and the backend are not part of this repository.
