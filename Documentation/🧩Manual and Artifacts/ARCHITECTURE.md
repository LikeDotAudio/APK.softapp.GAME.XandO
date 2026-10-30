# Architecture — Tic-Tac-Toe

## Using it

Two players at one screen, X first. Click a cell to place a random hand-drawn token of your side. Three in a line wins (`Player X Wins! 🎉`, the line glows, the other tokens fade); a full board is a draw. *Play Again* rebuilds the board.

## Inside (`index.html`)

| Piece | What |
| --- | --- |
| `initBoard()` | Nine cells over the photographed card in a CSS grid with the measured tracks. |
| `handleCellClick()` | Places `getRandomImage(player)` — X from `new_token_0000/2/4/6/8.png`, O from `0001/3/5/7` — then `checkWin()`, then switches player. |
| `checkWin()` | The eight lines; marks winners, fades the rest, or declares a draw. |
| `resetGame()` | Clears state and calls `initBoard()`. |

## The asset pipeline (run once, by hand; Python 3 + OpenCV)

| Script | Reads → writes |
| --- | --- |
| `archive/parse_tokens.py` | `RAW token/*.jpg` → `parsed_tokens/{X,O,card,uncategorized}/` (deletes its output first) |
| `archive/extract_orange_tokens.py <scan.png> [out]` | one scan → `<out>/{X,O}/new_token_*.png`, X/O by which half of the sheet (deletes its output first) |
| `fix_images.py` | `new_token_*.png` in the current folder, in place — closes alpha holes (run once) |
| `archive/analyze_board.py` | `new_playing_card.png` → prints the grid rules |
