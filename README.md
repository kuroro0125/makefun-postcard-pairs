# POSTCARD PAIRS — the Twin Postcard Bureau

![make.fun](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)
![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/kuroro0125/makefun-postcard-pairs/rank.svg)
![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/kuroro0125/makefun-postcard-pairs/reward.svg)

Entry for the make.fun bounty
[Make the best spot the difference game](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400).

You clerk at the Twin Postcard Bureau, where every scenic postcard is printed
as a near-identical pair. Before the mail train leaves, find every difference
between the two postcards so the pair can be stamped and sent.

## Scope

- 18 postcard destinations (themes) x 40 hand-drawn object kinds, procedurally
  composed into seeded scenes — no two routes alike, daily seed reproducible.
- 8 difference types: colour, missing, moved, size, shape, pattern, mirror,
  count — each with an enforced fairness floor. Colour differences must clear
  both an RGB distance floor (>= 90) and a colour-vision-deficiency floor:
  under protanopia/deuteranopia/tritanopia simulation (Machado matrices) the
  simulated distance stays >= 60, so no difference is invisible to
  colour-blind players. Hit discs never overlap; every difference is fully
  inside the postcard.
- 16 delivery-route stages in 4 chapters + Today's Post (daily seed) +
  Blank Postcard (free play), saved progression with unlocks, stars, best
  scores and ranks.
- HUD: found pips with remaining counter, timer bar, ink-drop lives, live
  score, combo meter with decay bar, hint charges, zoom lens.
- Meta: a stamp album collecting a stamp per cleared destination (with
  denominations and notes), 16 achievements, pause, fail reveal listing the
  missed differences, live-demo title screen, procedural BGM + SFX.
- Wrong clicks cost score, time and an ink drop; hints cost score; found
  differences are ringed on both postcards.

## Run

Open `game/index.html` in a desktop browser (static files, no network), or
serve the folder: `python3 -m http.server -d game 8080`.
Hand-in: `MAKEFUN_OUTPUT_DIR=out node main.ts` copies `game/` and
`screenshots/` to `out/` and writes `out/dossier.json`.

Built fresh for this competition; original code, art drawn in canvas, sounds
synthesised with WebAudio. MIT licensed (see LICENSE).
