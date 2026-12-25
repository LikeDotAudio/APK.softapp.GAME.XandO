# GAME.XandO — Tic-Tac-Toe

Documentation: [Manual](Documentation/%F0%9F%A7%A9Manual%20and%20Artifacts/MANUAL.md) · [Contracts](Documentation/%F0%9F%A4%9DStandards%20and%20Protocols/CONTRACTS.md) · [Character](Documentation/%F0%9F%8F%9BPhilosophy/CHARACTER.md) · [Development ideas](Documentation/%F0%9F%92%A1Notes%20and%20Ideas/DEVELOPMENT-IDEAS.md)

> ⭕ Two-player tic-tac-toe in one HTML file, played with hand-drawn tokens photographed and cut
> out with OpenCV, laid on a photographed, hand-drawn card. The repo also keeps the scripts that
> produced those assets; the scans they ran on are in its history, one command away.

| | |
|---|---|
| **Launcher id** | `Games_XandO` (`display.json`) |
| **Launcher tile** | Games → Board, "Tic-Tac-Toe", ⭕ |
| **Served path** | `APK:Softapps/GAMES/GAME.XandO/index.html` |
| **On disk** | `PODS/POD.THIN/Softapps/GAMES/GAME.XandO/` (its own git repo, a submodule of the Softapps tree) |
| **Code** | `index.html` (the game); `fix_images.py` and `tools/*.py` (one-off asset tools, Python + OpenCV, `requirements.txt`); `test/rules.test.js` |
| **Wiki** | [Documentation/README.md](Documentation/README.md) — principles, architecture, delivery |

---

## What it does

Everything below is in `index.html`.

- **Board.** `new_playing_card.png` (684×922) stretched over a fixed 450×607 px container. The
  3×3 grid is a CSS grid whose uneven tracks (`30.5% 15.4% 54.1%` × `22.6% 18.0% 59.4%`) match
  the inner rules `tools/analyze_board.py` measures on that image — the card is hand-drawn,
  so its cells are not equal.
- **Play.** Two players at one screen, X first, alternating clicks. Each placement shows a
  random token image of that side: X from `new_token_0000/2/4/6/8.png`, O from
  `new_token_0001/3/5/7.png`.
- **End.** The eight lines are checked after every move. On a win the status reads
  `Player X Wins! 🎉`, the three winning cells glow and pulse, and every other token fades out; on
  a full board it reads `It's a Draw!`. Either way a `Play Again` button appears and rebuilds the
  board.

There is no AI opponent, no score keeping and no saved state. The heading font is **Outfit**,
loaded from Google Fonts with `@import` — the only network request; without it the browser falls
back to `sans-serif`. The page neither publishes nor subscribes on the bus; the `topic` in
`display.json` (`APK.audio/Gui/Display/Games_XandO`) is the shell's address for the window
(OsApi defaults it when absent; the desktop card shows it), not a bus channel.

## The asset pipeline

The shipped images were produced once, by hand, with these scripts. They are not part of running
the game and nothing calls them. They need Python 3 and `requirements.txt`
(`python3 -m pip install -r requirements.txt`: `opencv-python`, `numpy`, `Pillow`).

| Script | Reads | Writes | Notes |
|---|---|---|---|
| `tools/parse_tokens.py` | `RAW token/*.jpg` (run from a restored `archive/`: `python3 ../tools/parse_tokens.py`) | `parsed_tokens/{X,O,card,uncategorized}/tile_*.png` | First batch pass over the ten raw scans. **Deletes its output folder first.** |
| `tools/extract_orange_tokens.py` | the scan named as its first argument (`<scan.png> [output_dir]`) | `parsed_tokens_orange/{X,O}/new_token_*.png` | Keys on orange ink in HSV; sorts X/O by which half of the sheet a token sits in. **Deletes its output folder first.** |
| `fix_images.py` | `new_token_*.png` in the current directory | the same files, in place | Closes the alpha holes the orange key punched where strokes cross a token (15 px elliptical close). Run once only. |
| `tools/analyze_board.py` | `new_playing_card.png` in the current directory | stdout only | Canny + Hough line finder; prints the grid rules. |

**The scans are not in the tree.** The raw scans (`RAW token/`, ~15 MB), every intermediate tile
set (`parsed_tokens/` ~35 MB, `parsed_tokens_orange/`, `parsed_tokens_new/`), the photos and a
duplicate of the board used to sit in `archive/`. Because this whole repo is copied into the
web-static image, keeping them out of it depended on the monorepo's `.dockerignore`. On 2026-10-30
they left the tree (not the history): restore them with

```sh
git checkout ba236a95e7a0 -- archive
```

and `.gitignore` keeps a restored `archive/` local. Nothing was rewritten.

---

## Run it

No build step: open `index.html` in a browser, or serve the folder
(`python3 -m http.server 8000`, then `http://localhost:8000/index.html`). The PNGs must sit
beside `index.html`.

In the bench the page is served from the web-static image (`WEB.Frontend-Assets`); an edit
reaches it only after `PODS/POD.manager/MANAGER.Docktor/K8/up-stack.sh WEB.Frontend-Assets`. See
[Delivery](Documentation/🌍Publishing/DELIVERY.md).

To re-measure the board (read-only):

```sh
cd PODS/POD.THIN/Softapps/GAMES/GAME.XandO && python3 tools/analyze_board.py
# Image shape: (922, 684, 3)
# Horizontal lines roughly at: [208.0, 373.67, 890.0]
# Vertical lines roughly at: [38.5, 209.0, 314.0]
```

## Test it

`node --test` in this folder (Node 18+, no dependencies) runs `test/rules.test.js`: it takes the
inline script out of `index.html`, runs it in a `vm` with a stub DOM, and checks `findWin()` on all
eight lines for both sides, `isDraw()`, a full board with a line, and that every image the page
names is in the repo. Checked by hand on 2026-10-30: `analyze_board.py` prints the output above, and
in headless Chrome a five-move X win shows `Player X Wins! 🎉` with three
winning cells and no page errors.

---

## Philosophy

What this app actually does, in the ecosystem's vocabulary
(`Documentation/🏛Philosophy/Soft Apps/readme.Soft Apps.md`):

- **It declares itself.** `display.json` carries the ten launcher keys including `topic`.
- **The artefact is the asset.** The board and tokens are photographs of real hand-drawn pieces,
  not redrawn vectors; `index.html` bends its grid to the drawing (`grid-template-columns`) rather
  than the drawing to a grid.
- **Measured, not guessed.** The grid percentages come from `tools/analyze_board.py`'s
  measurement of the card (209/684 ≈ 30.5 %, 105/684 ≈ 15.4 %; 208/922 ≈ 22.6 %).
- **Keep the provenance, out of what ships.** The scripts stay in `tools/`, the raw scans and every
  intermediate pass stay in the repo's history (restore above), and each script's header says what
  it reads, what it destroys and why it was kept (`tools/parse_tokens.py`: "the only record of how
  the first pass … was made").
- **Comments carry the constraint, not the action.** `fix_images.py` explains why alpha is
  repaired rather than re-cut, and why it must not be run twice.

## Loose ends

Present tense:

- The source scan for the shipped tokens was never in `archive/`.
- `index.html` fixes the board at 450×607 px with `body { overflow: hidden }`, so on a viewport
  narrower than ~470 px the board is clipped — Soft Apps golden rule 6 (no hard-coded pixel
  layout) is not followed.
- `index.html` loads the Outfit font from `fonts.googleapis.com`, the page's one external
  dependency.

<!-- wiki:smoke -->
**Smoke test** — ✅ PASS 2/2 since 2026-11-12 00:40 EST — [results](Documentation/%F0%9F%A7%A9Manual%20and%20Artifacts/SMOKE.md)
<!-- /wiki:smoke -->
