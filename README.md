# Safaa Safiyyah Word Wonderland

A cute vocabulary game for little learners (ages 5–6) in **English**, **Bahasa Melayu** and **Arabic** (full diacritics).
By THE SAFAA SAFIYYAH PUBLICATION. It is an installable, offline-capable PWA and a plain static site (no framework, no build step needed to deploy).

- 14 topics + Surprise Mix, 10 questions per round, 3 levels
  - **Easy:** match the picture to the word
  - **Intermediate:** tap the missing letters
  - **Advanced:** type the word (English/Malay) or tap the letters in order (Arabic)
- All pictures are original illustrations drawn in code (`src/art*.js`), so there are no image files and no licensing worries.
- Works offline once opened, and installs to the home screen (Android/desktop Chrome/Edge: "Install app" button; iPhone/iPad: Share → Add to Home Screen).

## Deploy on Vercel

1. In Vercel choose **Add New → Project** and import this repository.
2. Framework preset: **Other**. Leave Build Command and Output Directory empty (the site is served from the repo root).
3. Deploy. `vercel.json` already sets the service-worker, manifest and caching headers.

The site must be served over HTTPS for the service worker and install prompt (Vercel does this automatically).

## Run locally

```bash
python3 -m http.server 8000   # then open http://localhost:8000
```

## Editing

`index.html` is generated from `src/`. After changing anything in `src/`:

```bash
python3 scripts/build.py
```

Then **bump `VERSION` in `sw.js`** (e.g. `ww-v2`) so returning players get the update, and commit `index.html` together with your changes.

| Path | What it is |
|---|---|
| `src/data.js` | Word lists (English / Malay / Arabic) and interface text |
| `src/art1.js`, `art2.js`, `art3.js` | The illustrations |
| `src/app.js`, `src/style.css` | Game logic and styling |
| `scripts/build.py` | Inlines `src/` into `index.html` |
| `sw.js`, `manifest.webmanifest` | Offline support and install info |
| `icons/` | App icons and logo (`make_icons.py` regenerates the icon PNGs; needs Playwright and Chrome) |
| `fonts/` | Self-hosted Fredoka and Noto Naskh Arabic (SIL Open Font License) so the game looks right offline |

## Licence

The logo, illustrations, word lists and game are © THE SAFAA SAFIYYAH PUBLICATION. All rights reserved.
The bundled fonts keep their own open licences (SIL OFL 1.1).
