# Architecture — Tic-Tac-Toe

## Using it

Two players at one screen, X first. Click a cell to place a random hand-drawn token of your side. Three in a line wins (`Player X Wins! 🎉`, the line glows, the other tokens fade); a full board is a draw. *Play Again* rebuilds the board.

## Inside (`index.html`)

| Piece | What |
| --- | --- |
| `initBoard()` | Nine cells over the photographed card in a CSS grid with the measured tracks. |
| `handleCellClick()` | Places `getRandomImage(player)` — X from `new_token_0000/2/4/6/8.png`, O from `0001/3/5/7` — then `checkWin()`, then switches player. |
| `findWin(state)`, `isDraw(state)` | The rules, pure: the winning line's cells or null; a full board with no line. |
| `checkWin()` | Applies them: marks winners, fades the rest, or declares a draw. |
| `resetGame()` | Clears state and calls `initBoard()`. |

## The asset pipeline (run once, by hand; Python 3 + `requirements.txt`)

| Script | Reads → writes |
| --- | --- |
| `tools/parse_tokens.py` (from a restored `archive/`) | `RAW token/*.jpg` → `parsed_tokens/{X,O,card,uncategorized}/` (deletes its output first) |
| `tools/extract_orange_tokens.py <scan.png> [out]` | one scan → `<out>/{X,O}/new_token_*.png`, X/O by which half of the sheet (deletes its output first) |
| `fix_images.py` | `new_token_*.png` in the current folder, in place — closes alpha holes (run once) |
| `tools/analyze_board.py` | `new_playing_card.png` → prints the grid rules |

## What ships, and where the scans went

The served tree is exactly what is tracked: `index.html`, the PNGs, `display.json`, the docs,
`requirements.txt`, the test and the tools (`*.py` never reaches an image, PLAN-3422.01). The ~54 MB
of scans and intermediate tiles left the tree on 2026-10-30 and stay in history:
`git checkout ba236a95e7a0 -- archive`. `/archive/` is in `.gitignore`, so a restored copy stays local. The monorepo's
`.dockerignore` line for `GAME.XandO/archive` is now belt-and-braces for such a local copy.

## The manifest's `topic`

`topic: APK.audio/Gui/Display/Games_XandO` is the shell's address for the WINDOW: WEB.OsApi fills it
in when a manifest leaves it out (`server.py`, `manifest.get('topic') or
f'APK.audio/Gui/Display/{slug(name)}'`) and the desktop card prints it as its topic chip
(`OS/Desktop/render-icons/render-desktop-icons.js`). Nothing publishes on it, by design.

## Tests

`node --test` runs `test/rules.test.js` (5 cases) against the page's own inline script in a `vm`.
