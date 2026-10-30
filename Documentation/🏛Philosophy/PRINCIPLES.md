# Principles — Tic-Tac-Toe

What the game and its asset tools hold themselves to, each pointed at the code that keeps it. Ecosystem laws: the monorepo's `Documentation/🏛Philosophy/Soft Apps/readme.Soft Apps.md` and `goldenrule.md`, cited not copied.

## Kept

* **The artefact is the asset.** Board and tokens are photographs of real hand-drawn pieces (`new_playing_card.png`, `new_token_000*.png`); the CSS grid bends to the drawing, not the drawing to a grid.
* **Measured, not guessed.** The uneven tracks (`30.5% 15.4% 54.1%` × `22.6% 18.0% 59.4%`) come from `archive/analyze_board.py`'s Hough-line measurement of the card.
* **Keep the provenance — but out of the images.** The raw scans and every intermediate pass stay in `archive/` with the scripts that made them; the monorepo's root `.dockerignore` keeps `archive/` (~53 MB) out of every build context, and `*.py` never reaches an image (PLAN-3422.01).
* **Tools take their inputs as arguments.** `archive/extract_orange_tokens.py` reads the scan named on its command line, not a path into one machine's home directory.
* **Comments carry the constraint.** `fix_images.py` says why alpha is repaired rather than re-cut, and why it must not run twice; the token cutter says it deletes its output folder first.
* **It declares itself** (law 1) through `display.json`, and stays off the bus.

## Broken, said plainly

* The board is fixed at 450×607 px with `body { overflow: hidden }`; below ~470 px wide it is clipped (golden rule 6).
* The Outfit heading font is fetched from Google Fonts — the page's one external request.
* The source scan for the shipped tokens is not in `archive/`.
