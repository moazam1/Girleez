# Slow Days Planner

A ten-page life planner / journal in a warm minimalist stationery style.
Every page is A5 at 96 ppi (559 × 794 px), so the set prints as-is.

## Design system

| | |
|---|---|
| Paper | `#FAF8F5` warm oat · `#F2EFEB` soft sand |
| Ink | `#2D2D2D` muted charcoal · `#8C8579` soft label grey |
| Highlighter key | rose `#D9A6A0` · apricot `#E3B48A` · buttercup `#E5CE94` · sage `#A9BCA1` · sky indigo `#9BAAC4` · lavender `#B8AEC9` |
| Headers / labels | Jost, lowercase, `.34em` letter-spacing |
| Prompts / quotes | Cormorant Garamond italic |

Shared chrome on every page: the `J F M A M J J A S O N D` month selector,
`M T W T F S S`, and date / week blanks. Body type never drops below 12 pt.

## Pages

| File | Page |
|---|---|
| `Main.dc.html` | Daily "one breath" spread — intention, top three, 6a–10p flow timeline, water / energy / mood strip, wind-down dot grid |
| `Weekly.dc.html` | Weekly rhythm matrix, step ladder, micro-rewards |
| `SelfCareMenu.dc.html` | Slow days menu (15 ideas) + breathwork tracing loop |
| `MoodTracker.dc.html` | 31 teacup doodles, six-mood colour key |
| `SoulJar.dc.html` | Corked flask, 41 petals, activity key |
| `MindGarden.dc.html` | Glass cloche, 24 leaves |
| `SleepMap.dc.html` | 31-star constellation, shade by hours slept |
| `BookNook.dc.html` | Bookshelf, 28 blank spines |
| `RainJar.dc.html` | Mason jar, 36 drops, 31-day no-spend strip |
| `Stickers.dc.html` | Washi, weather pills, habit badges, memos, seals, line art |

Outlines in the trackers are drawn hollow on purpose — they are meant to be
coloured in against the side key.

## Build

The `.dc.html` artboards are the source of truth. The `gen-*.mjs` scripts
generated them (they emit literal markup, so every cell and petal stays
individually editable) — re-running one overwrites its pages, so edit the
`.dc.html` files directly for one-off tweaks.

```
node gen-daily.mjs      # Main, Weekly
node gen-trackers.mjs   # MoodTracker, SleepMap
node gen-jars.mjs       # SoulJar, MindGarden
node gen-shelf.mjs      # BookNook, RainJar
node gen-menu.mjs       # SelfCareMenu
node gen-stickers.mjs   # Stickers
```

`canvas.json` lays the ten artboards out on the design canvas.
`slow-days-planner.html` is the assembled canvas — open it in a browser, or
view it as a published artifact.
