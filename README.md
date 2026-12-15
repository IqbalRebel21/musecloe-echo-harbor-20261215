# Echo Harbor

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/IqbalRebel21/musecloe-echo-harbor-20261215/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/IqbalRebel21/musecloe-echo-harbor-20261215/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

**Every harbor echoes twice — spot what changed.**

A complete spot-the-difference voyage in one static page — no build step, no network, plays offline in desktop Chrome with mouse, touch and keyboard.

## The mechanic

Each harbor is painted twice, side by side. The second echo hides **7–10 changes**; click either panel where they disagree. Found echoes are ringed in green with floating points, a counter tracks how many remain, and clearing a scene stamps a postcard into your collection.

## Content

- **221 scenes** — 13 per world, each with its own seeded layout, palette and mascot guide
- **17 worlds** — Coral Coast, Violet Hollow, Frostpine Bay, Emerald Canopy, Golden Dunes, Ruby Volcano, Sapphire Reef, Rosewood Fair, Midnight Observatory, Amber Autumn, Jade Bamboo, Pearl Lagoon, Copper Canyon, Mint Aurora, Turquoise Oasis, Scarlet Carnival, Indigo Glacier
- **52 object families** — cottages, lighthouses, trains, ferris wheels, submarines, airships, waterfalls, volcanoes, pyramids, carousels, snowglobes, guitars and more; every silhouette is pixel-hash verified distinct (`verify.mjs`), and each world only hosts objects that belong there
- **13 difference kinds** — recolor, vanish, appear, resize, shrink, flip, pattern, face, glow, tilt, duplicate, hat, sparkle
- **9 modes** — Classic, Timed Rush (half time, ×2 pts), Mirror (right panel flipped), Night, Limited Hearts, Zen, Combo Frenzy, **Lantern** (both panels dark except a warm circle of light that follows your cursor at the same spot in both), **Swap** (the panels trade places after every find)
- **119 postcards** to collect, 7 per world, each stamped with its world's mascot
- Score, combo chain, best score, strikes/hearts, hints, lantern-light meter, world gates and quests

Every number on screen is counted from the game's data tables, not typed by hand.

## Play

Open `game/index.html`, or serve locally:

```
node serve.ts        # http://localhost:8080
```

- Click / tap either panel to mark a difference
- Move the mouse to carry the lantern in Lantern mode
- `H` hint · `R` restart scene · `N` next scene

## Verify

```
node verify.mjs      # pixel-hash silhouette check for all 52 families
```

## Hand-in

```
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) copies `game/` and `screenshots/` to the output directory and writes `dossier.json` with the vendored make.fun library.
