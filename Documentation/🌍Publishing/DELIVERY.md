# Delivery — Tic-Tac-Toe

How `GAME.XandO` is built, checked and shipped, and where it lands.

## Build and check

There is no build: `index.html`, the board and token PNGs and `display.json` are served as they sit in the repo. There is no CI workflow; the unit tests are `node --test` in this folder (`test/rules.test.js`). The check used on 2026-10-30 was a scripted headless-Chrome run (Chrome DevTools Protocol) of the page, asserting on the DOM and on page errors:

* a five-move X win shows `Player X Wins! 🎉` with three winning cells and no page errors;
* `python3 tools/analyze_board.py` prints the grid rules; `python3 tools/extract_orange_tokens.py` with no argument prints its usage and exits 1.

## Where it lands

1. **GitHub** — `https://github.com/LikeDotAudio/APK.softapp.GAME.XandO`, pushed by hand or by the monorepo's `.apk.scripts/deploy_all.py` (push every submodule, then bump the pointers in `APK.softapp.GAMES` and APK.audio).
2. **The bench** — the repo is the submodule `PODS/POD.THIN/Softapps/GAMES/GAME.XandO`. The web-static image (stack `WEB.Frontend-Assets`) bakes the whole Softapps tree (`COPY PODS/POD.THIN/Softapps /srv/www/Softapps`), and the launcher opens `APK:Softapps/GAMES/GAME.XandO/index.html` in an iframe (`display.json` → `app`). An edit reaches the running bench only after `PODS/POD.manager/MANAGER.Docktor/K8/up-stack.sh WEB.Frontend-Assets`. Storage-Portal (`DATABASE.server.SQL`) no longer carries Softapps (PLAN-3421.01), so it needs no rebuild.
3. **Anywhere else** — open `index.html` from disk or any static server.

There is no public live URL: no workflow publishes this repo to a site.

## Not automated

* No CI: `node --test` and the headless-Chrome check above are run by hand.
* Pushing, bumping the parent pointers and rebuilding the web-static image are manual steps.
* The `.py` tools are not in any image (`PODS/POD.THIN/Softapps/**/*.py` in the monorepo's `.dockerignore`). The scans are not in the tree at all (below).

## Delivered from the 2026-10-30 audit

GAME.XandO is a softapp tile in the APK:OS Launch Pad (Games → Board), served from the web-static image.

- **Source scans out of the served tree** — `archive/` (~54 MB: raw scans, intermediate tiles, photos) removed from the tip with `git rm`, history untouched; the three tools moved to `tools/`. Reversible: `git checkout ba236a95e7a0 -- archive`; `.gitignore` keeps `/archive/` local. The repo's working tree went from ~54 MB to ~1.5 MB, so what this repo tracks is what web-static serves and packaging no longer rests on the parent's `.dockerignore` (its `GAME.XandO/archive` line is now harmless belt-and-braces). Docs (README, ARCHITECTURE, PRINCIPLES "Keep the provenance") updated.
- **Duplicate board image gone** — `archive/new_playing_card.png` (byte-identical to the root copy) left with `archive/`; `index.html` reads the one root `new_playing_card.png` (the test checks it exists).
- **`requirements.txt` for the asset tools** — `opencv-python`, `numpy`, `Pillow`; `python3 -m py_compile fix_images.py tools/*.py` passes.
- **Win/draw rules extracted and tested** — `findWin(state)` and `isDraw(state)` in `index.html` (the page stays one file); `checkWin()` applies them. `test/rules.test.js` (`node --test`, 5 cases): all eight lines for X and O, non-wins, draw, a full board with a line, every named image present. 5/5 pass.
- **Manifest `topic`** — Kept by design: it is the shell's window address (OsApi `server.py` default, desktop topic chip), not a bus promise; README and ARCHITECTURE.md say so.

## Delivered 2026-11-11 – 2026-11-12

From this repository's own commits (the commit message is the record):

- vendor: apk-contracts web bundle refreshed from contracts/generated/web (report.ts: LogLine + ProblemRecord, System/Problems family) (`9f39ab6`)
- vendor/apk-softapp: re-vendored — every problem card is reported through the SDK (ROAD-3695 step 2) (`4b01b63`)
- vendor: apk-contracts web bundle refreshed from contracts/generated/web (five report codes, ROAD-3695; unit-gate, ROAD-3684) (`84949eb`)
- re-vendor apk-contracts web bundle: contracts 2.4.0 retires APK.audio/Tests/{suite} (ROAD-3729) (`c515317`)
- wiki: lanes, README and smoke result refreshed (wiki.py + smoke.py) (`e73ccec`)
- docs(smoke): pass — results in the wiki (`9900bc1`)
- vendor: apk-contracts re-vendored (contracts gained the youtube_audio problem codes, root f013ba68a) (`4389d71`)
- vendor/apk-contracts: refresh to contracts/generated/web after ROAD-3759 (contracts split; CHAT_TOPIC origin note) (`fc08e51`)
- vendor: apk-softapp / apk-table re-joined from their parts (one GENERATED banner line; ROAD-3762) (`7c317b1`)

## Releases
- **Released `2.0.0`, tag `v2.0.0`** (2026-11-01, ROAD-3452, the owner's V2) — no SDK pin; every manifest says 2.0.0; GitHub release `v2.0.0`.
