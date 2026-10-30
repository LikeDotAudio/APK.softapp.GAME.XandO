# Delivery — Tic-Tac-Toe

How `GAME.XandO` is built, checked and shipped, and where it lands.

## Build and check

There is no build: `index.html`, the board and token PNGs and `display.json` are served as they sit in the repo. There is no CI workflow and no test suite in this repo. The check used on 2026-10-30 was a scripted headless-Chrome run (Chrome DevTools Protocol) of the page, asserting on the DOM and on page errors:

* a five-move X win shows `Player X Wins! 🎉` with three winning cells and no page errors;
* `python3 archive/analyze_board.py` prints the grid rules; `python3 archive/extract_orange_tokens.py` with no argument prints its usage and exits 1.

## Where it lands

1. **GitHub** — `https://github.com/LikeDotAudio/APK.softapp.GAME.XandO`, pushed by hand or by the monorepo's `.apk.scripts/deploy_all.py` (push every submodule, then bump the pointers in `APK.softapp.GAMES` and APK.audio).
2. **The bench** — the repo is the submodule `PODS/POD.THIN/Softapps/GAMES/GAME.XandO`. The web-static image (stack `WEB.Frontend-Assets`) bakes the whole Softapps tree (`COPY PODS/POD.THIN/Softapps /srv/www/Softapps`), and the launcher opens `APK:Softapps/GAMES/GAME.XandO/index.html` in an iframe (`display.json` → `app`). An edit reaches the running bench only after `PODS/POD.manager/MANAGER.Docktor/K8/up-stack.sh WEB.Frontend-Assets`. Storage-Portal (`DATABASE.server.SQL`) no longer carries Softapps (PLAN-3421.01), so it needs no rebuild.
3. **Anywhere else** — open `index.html` from disk or any static server.

There is no public live URL: no workflow publishes this repo to a site.

## Not automated

* No tests and no CI: the headless-Chrome check above is run by hand.
* Pushing, bumping the parent pointers and rebuilding the web-static image are manual steps.
* `archive/` and the `.py` tools are not in any image: the monorepo's `.dockerignore` excludes `PODS/POD.THIN/Softapps/GAMES/GAME.XandO/archive` and `PODS/POD.THIN/Softapps/**/*.py`.
