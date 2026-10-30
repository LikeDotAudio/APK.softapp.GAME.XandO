# GAME.XandO — Tic-Tac-Toe

> ⭕ Two-player tic-tac-toe in one HTML file, played with hand-drawn tokens photographed and cut
> out with OpenCV, laid on a photographed, hand-drawn card. The repo also keeps the scripts and
> scans that produced those assets.

| | |
|---|---|
| **Launcher id** | `Games_XandO` (`display.json`) |
| **Launcher tile** | Games → Board, "Tic-Tac-Toe", ⭕ |
| **Served path** | `APK:Softapps/GAMES/GAME.XandO/index.html` |
| **On disk** | `PODS/POD.THIN/Softapps/GAMES/GAME.XandO/` (its own git repo, a submodule of the Softapps tree) |
| **Code** | `index.html` (the game); `fix_images.py` and `archive/*.py` (one-off asset tools, Python + OpenCV) |

---

## What it does

Everything below is in `index.html`.

- **Board.** `new_playing_card.png` (684×922) stretched over a fixed 450×607 px container. The
  3×3 grid is a CSS grid whose uneven tracks (`30.5% 15.4% 54.1%` × `22.6% 18.0% 59.4%`) match
  the inner rules `archive/analyze_board.py` measures on that image — the card is hand-drawn,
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
`display.json` (`APK.audio/Gui/Display/Games_XandO`) is the launcher's address for the tile.

## The asset pipeline

The shipped images were produced once, by hand, with these scripts. They are not part of running
the game and nothing calls them. They need Python 3 with `opencv-python`, `numpy` and (for
`fix_images.py`) `Pillow`.

| Script | Reads | Writes | Notes |
|---|---|---|---|
| `archive/parse_tokens.py` | `RAW token/*.jpg` (run from `archive/`) | `parsed_tokens/{X,O,card,uncategorized}/tile_*.png` | First batch pass over the ten raw scans. **Deletes its output folder first.** |
| `archive/extract_orange_tokens.py` | one image, path hard-coded in `__main__` | `parsed_tokens_orange/{X,O}/new_token_*.png` | Keys on orange ink in HSV; sorts X/O by which half of the sheet a token sits in. **Deletes its output folder first.** |
| `fix_images.py` | `new_token_*.png` in the current directory | the same files, in place | Closes the alpha holes the orange key punched where strokes cross a token (15 px elliptical close). Run once only. |
| `archive/analyze_board.py` | `new_playing_card.png` in the current directory | stdout only | Canny + Hough line finder; prints the grid rules. |

`archive/` also holds the raw scans (`RAW token/`, ~15 MB), every intermediate tile set
(`parsed_tokens/` ~35 MB, `parsed_tokens_orange/`, `parsed_tokens_new/`), and photos
(`blue_board.jpg`, `child_board*.jpg`, `collage.jpg`, `test_*.jpg`) that no script in the repo
reads or writes. `archive/new_playing_card.png` is byte-identical to the shipped board.

---

## Run it

No build step: open `index.html` in a browser, or serve the folder
(`python3 -m http.server 8000`, then `http://localhost:8000/index.html`). The PNGs must sit
beside `index.html`.

In the bench the page is served from the images that bake `PODS/POD.THIN/Softapps`
(`WEB.Frontend-Assets` and the Storage-Portal on :8080); an edit reaches them only after
`PODS/POD.manager/MANAGER.Docktor/K8/up-stack.sh WEB.Frontend-Assets` and
`… up-stack.sh DATABASE.server.SQL`.

To re-measure the board (read-only):

```sh
cd PODS/POD.THIN/Softapps/GAMES/GAME.XandO && python3 archive/analyze_board.py
# Image shape: (922, 684, 3)
# Horizontal lines roughly at: [208.0, 373.67, 890.0]
# Vertical lines roughly at: [38.5, 209.0, 314.0]
```

## Test it

There are no automated tests in this repo. Checked on 2026-10-30: `analyze_board.py` prints the
output above, and in headless Chrome a five-move X win shows `Player X Wins! 🎉` with three
winning cells and no page errors.

---

## Philosophy

What this app actually does, in the ecosystem's vocabulary
(`Documentation/🏛Philosophy/Soft Apps/readme.Soft Apps.md`):

- **It declares itself.** `display.json` carries the ten launcher keys including `topic`.
- **The artefact is the asset.** The board and tokens are photographs of real hand-drawn pieces,
  not redrawn vectors; `index.html` bends its grid to the drawing (`grid-template-columns`) rather
  than the drawing to a grid.
- **Measured, not guessed.** The grid percentages come from `archive/analyze_board.py`'s
  measurement of the card (209/684 ≈ 30.5 %, 105/684 ≈ 15.4 %; 208/922 ≈ 22.6 %).
- **Keep the provenance.** The raw scans and every intermediate pass stay in `archive/`, and each
  script's header says what it reads, what it destroys and why it was kept
  (`archive/parse_tokens.py`: "the only record of how the first pass … was made").
- **Comments carry the constraint, not the action.** `fix_images.py` explains why alpha is
  repaired rather than re-cut, and why it must not be run twice.

## Loose ends

Present tense:

- `archive/extract_orange_tokens.py`'s docstring says tokens are "classified X or O by fill ratio"
  and written to `/uncategorized` too; the code classifies by which half of the image a token's
  centre falls in and never writes to `uncategorized`.
- `archive/extract_orange_tokens.py` `__main__` hard-codes its input as
  `/home/anthony/.gemini/antigravity-cli/brain/…/uploaded_media_1783105755121.png`, a file
  outside the repo; the source image for the shipped tokens is not in `archive/`.
- `index.html` fixes the board at 450×607 px with `body { overflow: hidden }`, so on a viewport
  narrower than ~470 px the board is clipped — Soft Apps golden rule 6 (no hard-coded pixel
  layout) is not followed.
- `index.html` loads the Outfit font from `fonts.googleapis.com`, the page's one external
  dependency.
- `archive/` is ~53 MB and the root `.dockerignore` does not exclude it, so it rides into every
  image build context that copies `PODS/POD.THIN/Softapps`.

<!-- wiki:smoke -->
**Smoke test** — ✅ PASS 2/2 since 2026-10-30 12:51 EDT — [results](Documentation/%F0%9F%A7%A9Manual%20and%20Artifacts/SMOKE.md)
<!-- /wiki:smoke -->
