# 🔍 Architecture audit — GAME.XandO (2026-10-30)

Audited against the APK.audio multi-repo architecture standard: coupling, boundaries, duplication, contracts.
← [Audits](INDEX.md) · Improvements: [🛣Roadmap/IMPROVEMENTS.md](../%F0%9F%9B%A3Roadmap/IMPROVEMENTS.md)

## Bounded context
Two-player tic-tac-toe on a photographed hand-drawn card with scanned tokens: `index.html` (~380 lines), token/card PNGs, and offline Python+OpenCV asset tools (`fix_images.py`, `tools/*.py`, `requirements.txt`); the ~54 MB of source scans are in history, not the tree. All code read.

## Context map
| Talks to | How (topic / endpoint / file / import) | Relationship |
|---|---|---|
| APK:OS Launch Pad (WEB.OsApi walker, WEB.Frontend-Assets snapshot) | `display.json` manifest | Published Language (manifest) — Conformist |
| WEB.Frontend-Assets (web-static image) | the whole Softapps tree is `COPY`d into the image by the parent | Customer–Supplier (by design: Softapps are baked into one image) |
| Google Fonts | CSS `@import` of fonts.googleapis.com | Conformist (external CDN) |
| APK.audio root `.dockerignore` | excludes `Softapps/**/*.py` (house rule); its `GAME.XandO/archive` line only covers a local restore now | none needed for packaging |

## Scorecard
| Category | Score (0–3) | Finding |
|---|---|---|
| Coupling & Cohesion | 3 | Self-contained page; what this repo tracks is what ships. |
| Boundary Integrity | 3 | No vendor APIs; OpenCV only in offline tools. |
| Duplication Control | 3 | One board image; scans kept only in history (by choice, for provenance). |
| Testing & Contracts | 3 | `node --test` covers the win/draw rules and the image set; tools declare `requirements.txt`. |
| Change management | 2 | No versioning beyond git (house norm); the manifest `topic` is the window address by design. |
Score key: 3 meets the standard · 2 minor gaps · 1 significant gaps · 0 absent / violated.

## Findings
1. GOOD — the grid tracks are measured from the image by [tools/analyze_board.py](../../tools/analyze_board.py) rather than guessed, and the README records the uneven `30.5% 15.4% 54.1%` tracks.
