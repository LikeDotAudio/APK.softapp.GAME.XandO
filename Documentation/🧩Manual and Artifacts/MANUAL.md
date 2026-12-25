# Tic-Tac-Toe — player manual

← [Repo README](../../README.md)

## Purpose

Two players play tic-tac-toe on a photographed card with hand-drawn pieces.

## Before you start

- Open the game from the OS **Games** menu, or open `index.html` in a browser.

## The screen

![The empty hand-drawn board, X to move](../%F0%9F%93%B8Shots/tic-tac-toe.png)

The title and the turn text are at the top. The board is a photograph of a hand-drawn card.

## Play

1. Player X presses an empty cell.
2. Player O presses an empty cell.
3. Continue until one player has three in a line, or the board is full.
4. Press **Play Again**.

The winning cells glow. The other pieces fade.

## Troubleshooting

| Problem | Cause | Action |
|---|---|---|
| A letter shows instead of a picture | A token file is missing | Restore `new_token_0000.png` to `new_token_0008.png`. |
| The board is cut off | The window is narrower than about 470 px | Make the window wider. |
| The heading looks different | No access to Google Fonts | This is normal. |

## Limits

- There is no computer opponent.
- The game keeps no score.
- The board has a fixed size of 450 by 607 px.
