# ALSAKAKER — Color & Wonder

A complete, English-language coloring playground with **Layla and Layali**, designed for phones, tablets and desktop browsers.

- **16 original pictures across four albums:** Safari Friends, Garden Party, Ocean Wonders and Dreamland. The sisters appear beside each picture's learning subject.
- **52 bundled spoken English words.** Opening the Elephant picture says “Elephant”; coloring another object says its name. The speaker repeats the current word. Color-name narration is optional.
- **Four original instrumental soundtracks**, one per album, with automatic volume ducking during speech and separate sound settings.
- Fill, bounded brush, layered crayon, glitter, eraser, three sticker shapes and free drawing.
- Eighteen colors and a custom color picker; zoom and move controls; undo, redo and reversible start-over.
- Automatic device-local saves, a gallery, a discovered-word collection and high-resolution **1800 × 1360 PNG** export.
- Responsive touch controls, an accessible keyboard region picker, reduced-motion support and no timers or ads.

## Run locally

This project uses native ES modules and needs an HTTP server. Opening `index.html` directly as `file://` is not supported by browser module security.

From a GitHub/HTML5 export, run:

```sh
python3 -m http.server 8080
```

Open `http://localhost:8080/`. No Node dependencies or build step are needed to play. In the canonical development checkout, serve `dist/` instead:

```sh
python3 -m http.server 8080 --directory dist
```

## Publish with GitHub Pages

1. Extract the **contents** of the GitHub ZIP. `index.html`, JavaScript, CSS, `assets/` and `audio/` must be together at your repository root.
2. Upload all extracted files and folders to a GitHub repository. Upload the contents, not just the ZIP.
3. Open **Settings → Pages**. Choose **Deploy from a branch**, branch **main**, folder **/(root)**, then Save.
4. Open the GitHub Pages URL after GitHub finishes publishing. All paths are relative and work under a repository subfolder.

The source export includes `.nojekyll`. The HTML5 ZIP can also be uploaded to an HTML5 game host with `index.html` as its entry point.

## Sound, saving and mobile notes

Start a picture with a tap/click to allow the browser to start music and narration. All primary sound files are bundled; no live TTS request, external CDN, account or API key is needed while playing. An installed English browser speech voice is an optional fallback if a bundled clip fails. The source includes the exact narration generation notes and scripts.

On narrow screens, swipe the color palette sideways to see more colors. Use **Pictures** to change the page, **Zoom in** for details and **Move paper** to move a zoomed picture. On desktop: B = brush, F = fill, G = glitter, E = eraser, Ctrl/Command Z = undo, Shift Z = redo.

Drawings are stored in IndexedDB on the current browser/device, with a localStorage fallback. There is no cloud synchronization. Clearing site data or using a private browser may remove saved drawings. Use **Save picture → Download PNG** to keep a permanent copy. On phones, long-pressing the export preview may offer Save Image. The gallery and game downloads never contain test artwork.

## Source map

| File | Purpose |
| --- | --- |
| `pages.js` | Closed-region illustrations, album metadata and named learning objects |
| `renderer.js` | Canvas rendering, hit testing, clipping, texture and PNG export |
| `core.js` | History, safe drawing validation, statistics and device storage |
| `audio.js` | Narration, album music, effects, interruption and volume ducking |
| `app.js` / `style.css` | UI, drawing input, responsive layouts and dialogs |
| `scripts/audio/` | Original music composition and narration production scripts |
| `scripts/art-notes.md` | Cover-art generation brief and identity references |
| `tests/` | Node checks and real-browser canvas/storage tests |

In the canonical Site checkout the web files are under `dist/`. The source ZIP flattens them to the root for GitHub Pages.

## Verification

The source package includes seven Node test groups and a browser test page. Run `npm test` (Node 22+) for data/history/speech policy validation, and `npm run check` for file and audio integrity. Serve the export and visit `/tests/browser.html`, then press **Run real canvas and storage checks** for ten real Canvas/IndexedDB/PNG checks. In the canonical checkout, serve the repository root to open that test page; its imports point to `dist/`.

Verified in the preview: fill and bounded brush, undo/redo, persisted colors, the gallery thumbnail, PNG export, keyboard region coloring, bundled Elephant/Butterfly/Blue narration, album music switching, and layouts at 360×740, 390×844, 768×1024 and 844×390. These are browser viewport checks, not a claim of testing every physical device or Safari version.

## Rights

Game source code is MIT licensed. The four original music recordings and music-composition source are CC0. Character branding, the generated cover illustration, and stock synthesized narration have separate terms; see `CREDITS.md`, `LICENSE` and `audio/README.md`. No third-party songs, game sprites, trackers or advertisements are included.
