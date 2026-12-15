# Echo Harbor

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/IqbalRebel21/musecloe-echo-harbor-20261215/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/IqbalRebel21/musecloe-echo-harbor-20261215/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

**Every harbor echoes twice — spot what changed.**

A complete spot-the-difference voyage in one static page — no build step, no network, plays offline in desktop Chrome with mouse, touch and keyboard.

## The mechanic

Each harbor is painted twice, side by side, as a bright key-art postcard. The second echo hides **7–10 changes**; click either panel where they disagree. Found echoes are ringed in green with floating points, and the voyage **accumulates**: score, best, stamps, postcards and cleared scenes persist across scenes and across visits (localStorage), a scene stamps the album once ever, and reopening the game resumes at the first uncleared harbor.

## Content

- **425 scenes** — 25 per world, **3,611 differences** in all, four rotating compositions (terraces, amphitheatre arcs, a river S-curve, rings around a centre hero) so no two neighbouring scenes share a skeleton
- **17 worlds** — Coral Coast, Violet Hollow, Frostpine Bay, Emerald Canopy, Golden Dunes, Ruby Volcano, Sapphire Reef, Rosewood Fair, Midnight Observatory, Amber Autumn, Jade Bamboo, Pearl Lagoon, Copper Canyon, Mint Aurora, Turquoise Oasis, Scarlet Carnival, Indigo Glacier, each with its own hand-drawn mascot (a different silhouette per world, never an emoji)
- **116 object families** — cottages, lighthouses, trains, ferris wheels, submarines, airships, waterfalls, volcanoes, pyramids, carousels, snowglobes, guitars, crabs, owls, pandas, cupcakes, bicycles, trumpets, rainbows, planets and more; every silhouette is pixel-hash verified distinct (`verify.mjs`), and each world only hosts objects that belong there (snowflakes only over snow, planets only over the observatory, fountains only in plaza and garden worlds — never on the volcano or in the canyon, the golden key only in Violet Hollow, crowns only at the fairs). Each panel is composed around one big themed hero (a saguaro in the canyon, a carousel with two galloping horses at the carnival) on a stepped gold plinth with an aura halo and sparkles, a strong second on a teal plinth, and at most five big name labels locked identical in both panels; the hero and second never vanish, appear or resize between echoes. Fifteen big objects in organic layered compositions over a grounded stage — bright palettes in all 17 worlds, high horizon, every object standing on a themed mound, stone plinth, velvet cushion, cake stand, wooden stage, rails, road strip or its own pond over a contact shadow. Placement is collision-aware with a repair pass that guarantees every pair of objects in all 425 scenes keeps at least a full ellipse of separation (audited minimum 1.03), edge margins grow with object size so nothing clips the panel frame, and corner sky objects duck below the panel pills. The painting is layered and hand-textured: gradient-lit shapes with highlights instead of flat fills, seeded brush dabs in sky and ground, shaded clouds, faceted seeded ridges where no two peaks share a width or slope, and a footer of only big readable numbers — found, stamps, achievements, timer, mode, quest, postcards, hints — that stays legible at thumbnail size
- **13 difference kinds** — recolor, vanish, appear, resize, shrink, flip, pattern, face, glow, tilt, duplicate, hat, sparkle
- **14 modes** — Classic, Timed Rush (half time, ×2 pts), Mirror (right panel flipped), Night, Limited Hearts, Zen, Combo Frenzy, **Lantern** (a warm circle of light follows your cursor at the same spot in both bright panels), **Swap** (the panels trade places after every find), **Curtain** (velvet drapes cover the echo panel except a lit slit that follows your cursor), **Drift** (echo objects wander on slow orbits), **Flash Memory** (the echo panel blinks in and out; click from memory), **Chain** (echoes must be found in the shown kind order), **Sonar** (fog covers the echo panel; every click pings a ring of clarity)
- **153 postcards** to collect, 9 per world, each card a different little painting of its world (hero, mascot, second and six more themed families on their own skies); **425 scene stamps** and **18 achievements** tracked in the HUD
- Score, combo chain, best score, strikes/hearts, hints, world gates and quests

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
node verify.mjs      # pixel-hash silhouette check for all 116 families
```

## Hand-in

```
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) copies `game/` and `screenshots/` to the output directory and writes `dossier.json` with the vendored make.fun library.
