# ALSAKAKER Color & Wonder — audio assets

## Original instrumental album loops

All four compositions, note arrangements, synthesis patches and the composer source were created specifically for **ALSAKAKER Color & Wonder**. No existing songs, sampled recordings, stock music, premade musical loops, vocals or sound packs were used. The four music recordings and `compose-color-wonder.py` are dedicated to **CC0 1.0** to the extent rights arise. They may be copied, modified and used in this game without a music subscription or attribution fee.

CC0 legal text: https://creativecommons.org/publicdomain/zero/1.0/legalcode

| File | Album | Original title | Instruments and feel | Length |
| --- | --- | --- | --- | --- |
| `safari.mp3` | Safari Friends | Sunlit Footsteps | Warm marimba, low hand drums, soft shaker, rounded bass | 46.83 s |
| `garden.mp3` | Garden Party | Petal Parade | Plucked pizzicato, small music-box melody, very light wood percussion | 48.00 s |
| `ocean.mp3` | Ocean Wonders | A Little Blue Current | Flowing tropical bells, gentle flute layer, quiet hand percussion, lilting 3/4 | 53.33 s |
| `dream.mp3` (exported as `dreamland.mp3` by the composer) | Dreamland | Pillow of Starlight | Sparkly celesta, warm sustained pads, slow floating phrasing; no drum kit | 56.47 s |

Each file is **44.1 kHz stereo MP3, 96 kb/s**, with 16 bars and an original A/A-variation/B/return melody structure. The tracks are deliberately calm and lightly arranged for coloring. Quiet mastering leaves room for object pronunciation and interface sounds. Start with a music volume around 0.25–0.35 and let the user adjust or mute it. Duck the music during pronunciation.

Instrument release tails and room reflections wrap across the musical boundary. There is no intro voice, long fade-out or end sting. A 20 ms boundary guard prevents MP3 edge-ringing clicks without changing the musical phrase. MP3 gapless metadata is included; decoding to a Web Audio `AudioBuffer` and looping it is recommended when the application needs sample-accurate looping.

Recreate the four files:

```sh
python -m pip install numpy scipy
python compose-color-wonder.py
```

FFmpeg with `libmp3lame` must be installed. The composer uses deterministic seeds; `music-manifest.json` records the meter, tempo, exact intended length, sample rate, mastering measurements, bytes and SHA-256 for each file.

## Bundled English object and color names

The `voice/` folder contains 52 isolated names rendered with the stock synthetic English voice **`en-US-JennyNeural`**, speaking rate **-10%**. The exact labels supplied for the game are listed in `render-words.py`; `voice-manifest.json` records every successful clip, duration, source label, checksum and mastering measurements. The files are not recordings or clones of any real child or family member.

Each delivered name has excessive outer silence removed while preserving quiet consonants, plus an 80 ms lead-in and 160 ms comfortable tail. Active speech levels are normalized with peak headroom. Final word files are compact 24 kHz mono MP3 at 48 kb/s. The music remains separate, so the game can duck its background volume during pronunciation. `elephant-sample.mp3` is the initial unprocessed production-route proof; `voice/elephant.mp3` is the final normalized dictionary version.

Production route: the documented public `edge-tts` Python client, https://github.com/rany2/edge-tts . No credentials or API key were used. TLS verification remains enabled; the script uses the normal operating-system certificate bundle when available. Network synthesis is only needed while producing these files; the game can play the local MP3 files without a runtime speech endpoint.

The stock voice service and client are third-party products. **The music CC0 dedication does not apply to Microsoft's voice engine or to these speech outputs.** Provider terms are separate. A browser's installed English speech voice can remain a fallback if an optional local word file is unavailable.

Regenerate or complete missing word files:

```sh
python -m pip install edge-tts numpy
python render-words.py
```

FFmpeg with libmp3lame is required for trimming, normalization and final encoding. Existing valid output clips are reused; failed words remain listed in the manifest so that an incomplete synthesis batch cannot be mistaken for a complete dictionary. `tts-sample.py` is a small standalone production-route example.

Composer and narration scripts plus checksum manifests are in `scripts/audio/` in the source package. The raw initial TTS proof is not shipped; the production Elephant clip is `voice/elephant.mp3`.
