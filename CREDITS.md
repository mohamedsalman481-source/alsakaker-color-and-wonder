# Credits and asset notes

**Game:** ALSAKAKER — Color & Wonder, 2026.

**Characters and branding:** Layla, Layali and ALSAKAKER Games, supplied by the user. The studio logo is carried over from the user's existing ALSAKAKER project. Character illustrations are original stylized interpretations; no real family photos are shipped.

**Coloring artwork:** Original code-native closed SVG paths designed for this game. Sixteen scenes, four albums, plus free drawing. These paths are fully editable in `pages.js` and rendered with native Canvas 2D. The closed paths provide dependable fill and brush boundaries.

**Cover:** New generated illustration guided by the existing sisters' character reference; optimized WebP, 1536 × 864. Production brief and reference notes are in `scripts/art-notes.md`. The cover is a decorative library illustration; all actual coloring pages are interactive paths.

**Music:** Four original compositions and synthesized recordings, dedicated to CC0 1.0 to the extent rights arise:

| Runtime file | Title | Album |
| --- | --- | --- |
| `audio/safari.mp3` | Sunlit Footsteps | Safari Friends |
| `audio/garden.mp3` | Petal Parade | Garden Party |
| `audio/ocean.mp3` | A Little Blue Current | Ocean Wonders |
| `audio/dream.mp3` | Pillow of Starlight | Dreamland |

The composer emits the last track as `dreamland.mp3`; the game distribution names it `dream.mp3` to match the album id. Exact source and manifests are included in `scripts/audio/`.

**Speech:** Fifty-two bundled isolated English labels synthesized with stock Microsoft `en-US-JennyNeural`, -10% rate. No real child or family member's voice was cloned. Speech production used the public `edge-tts` client with TLS verification and no embedded key. Speech outputs and the provider's voice engine are excluded from the music CC0 dedication and the code license. See `audio/README.md` for provider/client details and regeneration notes. Runtime playback uses the bundled files; the browser's English voice is a fallback only.

**Effects and icons:** Original soft Web Audio interface tones and original inline SVG icons. System fonts only. No runtime dependency downloads.

**Data:** Drawings, preferences and discovered words are saved only in the visitor's browser. No analytics, accounts, ads or remote drawing uploads are implemented.
