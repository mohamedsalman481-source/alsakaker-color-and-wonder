# Release verification — 14 December 2026

- Seven Node test groups passed: drawing history/branching/clear, persisted-data validation, speech throttling, page/region identity, history limits, SVG/palette completeness and statistics.
- Ten real browser checks passed: all artboard paths/transformations, semantic hit testing, fill boundaries, brush boundaries, erasing, operation order, reversible clear, glitter/stickers, actual PNG dimensions and IndexedDB round trip.
- Browser UI checks: fill, brush drag crossing a boundary, undo/redo, automatic save and home thumbnail; keyboard area picker; speech repeat, color voice toggle and PNG preview/download link.
- Bundled audio confirmed in DOM media state: Elephant, Butterfly and Blue clips loaded with readyState 4 and no media error. Safari and Garden tracks loaded and played after user interactions; switching to the Butterfly page selected Garden music.
- Layouts inspected at desktop, 390×844, 360×740, 844×390 and 768×1024. No horizontal overflow observed on the compact phone. Palette swipes horizontally on phones. Landscape combines the word chip into the header to preserve canvas height.
- No physical iOS/Android hardware testing was performed. Mobile audio permissions still require the first user gesture, as in other browser games.
- Temporary QA pages are excluded from all published/exported game files. Browser tests remain in the source package under `tests/` for reviewers to run.
