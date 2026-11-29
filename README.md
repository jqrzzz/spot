# Little Wonder — A World of Tiny Discoveries

An original, ad-free spot-the-difference game for young children (first made for Jett, June and Isabella).
Children compare two illustrations, tap what is different, and collect stickers — quietly practising
counting, colours, shapes, patterns, feelings, left & right, seasons and symmetry along the way.

- **Four worlds, 24 pictures:** Rainbow Valley · Monster Pop Academy · Frostlight Kingdom · Jingle Bell Village
  (a Christmas world of tree trimming, gingerbread baking, Santa's workshop and Christmas morning), 6 pictures each.
- **Three players to start:** Jett (Zing the sky dragon), June (Puff the cloud unicorn) and Isabella (Holly the
  Christmas reindeer, with a candy-cane card). Grown-ups can add, rename or remove players.
- **Seasonal touch:** gentle snow falls on the home screen from 1 December to 6 January.
- **Travel the world:** after choosing a player you spin a globe and fly your buddy (in a hot-air balloon)
  to a region. Today's worlds live at the North Pole and on the Wonder Isles; other regions are "coming soon"
  and get adventures by adding a world id to `src/atlas/regions.ts`.
- **Challenge mode (older kids, on for Isabella):** 3 hearts per picture. Wrong taps cost a heart (never a tap on
  something already found, never an accidental double-tap); losing all three restarts the picture with a fresh
  mix. One extra difference, one hint, and a 1–3 star score shown on the map. Switch per player in Grown-ups.
- **Languages:** English and Spanish flags on the home screen. Menus and spoken prompts are translated
  (`src/core/i18n.ts`); level captions are still English and are spoken with an English voice.
- **Pressure-free by default:** no timers, no lives, no scores, no ads, no accounts. Wrong taps are silent
  (unless a grown-up switches on challenge mode for an older child).
- **Made for small hands:** big forgiving tap areas, synced pinch-zoom on both pictures, a buddy who gives gentle hints.
- **Learns while playing:** each discovery is spoken aloud ("Three apples… and four apples!") and counting
  differences pop number badges in both pictures.
- **Works everywhere:** phones, tablets and desktop; installable to the home screen; plays offline after the first visit.
- **Private by design:** progress lives only in the device's local storage.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173  (level lab: /lab.html)
```

```bash
npm run build      # type-check + production build into dist/
```

## Quality gates

| command | what it checks |
| --- | --- |
| `npm test` | unit tests for tap detection, round planning, namespacing, saving and save upgrades |
| `npm run validate` | renders every level and compares pixels: each difference must be clearly visible, nothing may change outside its tap area, tap areas never overlap |
| `npm run playtest` | a robot child plays on iPad, phone and desktop sizes (taps, misses, zoom/pinch, resume after reload, celebration, sticker book) |
| `npm run prodcheck` | serves the production build with the real security headers and checks it loads, plays and works offline |
| `npm run snap -- --world rainbow-valley --level rv-1 --out sheet.png` | contact sheet for visual review |

## How a level works

Each level is **one** illustration drawn by code (`draw(ctx)` returns SVG for a 800×600 scene). The game
renders it twice with different difference switches, so the two pictures are identical by construction
except for the intended differences. Each difference declares its tap area explicitly; taps are never
judged by comparing images at play time.

```ts
const level: Level = {
  id: 'rv-1',
  title: 'Picnic on Apple Hill',
  findCount: 3, // found per play; extra candidates make replays fresh
  differences: [
    { id: 'apples', kind: 'count', theme: 'counting', hit: { type: 'circle', cx: 610, cy: 240, r: 70 },
      label: '3 apples and 4 apples', say: 'Three apples… and four apples!',
      count: { a: [...], b: [...] } },
    // …
  ],
  draw: (c) => `…${tree(c.pick('apples', 3, 4))}…`,
  sticker: { id: 'st-rv-1', name: 'Apple Puffcorn', draw: () => '…' },
};
```

Contracts live in `src/core/types.ts`; shared art primitives (palette, the family `face()`, clouds, rainbows,
sparkles…) in `src/art/kit.ts`; worlds in `src/worlds/<world>/`. See `src/worlds/example/` for a compact pattern.

## Project layout

```
src/core      types, hit-testing, round planning, storage, audio synth, voice
src/art       shared SVG art kit
src/worlds    the four worlds (characters, props, levels, covers, stickers)
src/identity  buddies, logo, title art, UI icons
src/screens   home, travel globe, worlds, map, play, celebration, sticker book, grown-ups panel
src/atlas     travel regions and the globe's projection + continent outlines
src/ui        router, DOM helpers, confetti, sticker frames
src/dev       level lab + validator (dev only, never shipped)
public        manifest, service worker, icons, font
```

Fonts: Fredoka (SIL Open Font License, `public/fonts/OFL-Fredoka.txt`). All artwork is original.
