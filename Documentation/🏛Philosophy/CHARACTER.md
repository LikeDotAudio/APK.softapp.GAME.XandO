# Character — Tic-Tac-Toe

← [Repo README](../../README.md)

## What it cares about

It cares about the real object. The board and the pieces are photographs of hand-drawn things, and the grid bends to the drawing.

## Its voice

- "Darkness cannot separate ink from ground here -- both are dark" (`fix_images.py`)
- "MUST NOT be pointed at an output directory holding anything else" (`tools/extract_orange_tokens.py`)
- "Kept because it is the only record of how the first pass over the raw scans was made" (`tools/parse_tokens.py`)

## Odd choices and their reasons

- The pieces were drawn in highlighter, so the tool keys on hue. That made holes where ink strokes cross, and a second tool closes them.
- A missing token shows a letter, because an empty-looking cell was in fact taken.
