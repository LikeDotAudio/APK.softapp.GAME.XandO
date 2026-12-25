# Contracts — Tic-Tac-Toe

← [Repo README](../../README.md)

| Item | Content | Kept at |
|---|---|---|
| `findWin(state)` | the three winning cells or null | `index.html:341` |
| `isDraw(state)` | full board, no line | `index.html:347` |
| Token files | X: even numbers 0000–0008; O: odd 0001–0007 | `index.html` |
| `describe()` | problem `http_not_found` | `index.html:398` |

## Asset tools

`tools/extract_orange_tokens.py <scan.png> [output_dir]`, `tools/parse_tokens.py`, `tools/analyze_board.py`, `fix_images.py`. Each extract tool deletes its output folder first. `requirements.txt`: opencv-python, numpy, Pillow.

## Network

No bus topic. One external request: Google Fonts (`index.html:8`).

## Launcher manifest

`display.json`: id `Games_XandO`, group `Games`, sub-group `Board`, `kind: web`, `class: artifact`, topic `APK.audio/Gui/Display/Games_XandO` (the window address; the page publishes nothing on it).

## Tool inputs and outputs

| Tool | Reads | Writes | Kept at |
|---|---|---|---|
| `tools/extract_orange_tokens.py <scan.png> [output_dir]` | one scan; default folder `parsed_tokens_orange` | `X/`, `O/`, `uncategorized/` with `new_token_NNNN.png` | `tools/extract_orange_tokens.py:87` |
| `tools/parse_tokens.py` (no arguments) | `RAW token/*.jpg` | `parsed_tokens/{X,O,card,uncategorized}/tile_NNNN.png` | `tools/parse_tokens.py:108` |
| `tools/analyze_board.py` | `new_playing_card.png` | standard output only | `tools/analyze_board.py:18` |
| `fix_images.py` | `new_token_*.png` in the current folder | the same files | `fix_images.py:26` |

The source scans are in `/archive/`, which git ignores (`.gitignore:5`).

## Audit coverage

Read in full: `index.html` (without its style sheet), `display.json`, `fix_images.py`, the three files in `tools/`, `requirements.txt`, `.gitignore`, `test/rules.test.js`.

Not read: the style sheet in `index.html`, the pictures, the vendored code in `vendor/`, `README.md` and the other pages in `Documentation/`.
