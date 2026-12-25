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
