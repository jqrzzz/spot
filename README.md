# Little Wonder — A World of Tiny Discoveries

An original, ad-free spot-the-difference game for young children (first made for Jett, June and Isabella).
Children compare two illustrations, tap what is different, and collect stickers — quietly practising
counting, colours, shapes, patterns, feelings, left & right, seasons and symmetry along the way.

- **25 worlds, 143 pictures:**
  - Rainbow Valley · Monster Pop Academy · Frostlight Kingdom · Jingle Bell Village (Christmas): 6 pictures each.
  - Coral Cove (an underwater reef) · Sunset Canyon (desert canyon) · Rainforest Canopy · Storybook Castle Town ·
    Savanna Safari · Lantern Festival Valley · Penguin Point (an Antarctic bay and research station): 11 pictures
    each, with their own cast, music and sticker sets.
  - 14 famous-place worlds (below): 3 pictures each, with a new local mascot and visitors from a nearby world.
- **Three players to start:** Jett (Zing the sky dragon), June (Puff the cloud unicorn) and Isabella (Holly the
  Christmas reindeer, with a candy-cane card). Grown-ups can add, rename or remove players.
- **Seasonal touch:** gentle snow falls on the home screen from 1 December to 6 January.
- **Travel the world:** after choosing a player you spin a globe and fly your buddy (in a hot-air balloon)
  to a region. Every region has a world: North Pole (Frostlight, Jingle Bell), Wonder Isles (Rainbow Valley,
  Monster Pop), North America (Sunset Canyon), South America (Rainforest Canopy), Europe (Castle Town), Africa
  (Savanna Safari), Asia (Lantern Valley), Oceania (Coral Cove) and Antarctica (Penguin Point). A region's worlds
  are listed in `src/atlas/regions.ts`.
- **Famous places:** 14 smaller pins for real landmarks (the Pyramids of Giza, Mount Kilimanjaro, the
  Eiffel Tower, Venice, Iceland's northern lights, Mount Fuji, the Great Wall, the Taj Mahal, Machu Picchu, the
  Galápagos, the Grand Canyon, Niagara Falls, Hawaii's volcanoes and Sydney Harbour). Tapping one shows a drawn
  postcard with "Let's go!", and the balloon flies there. Each place has its own 3-picture world (picture 3 is a
  festive finale with up to 11 differences in big-kid mode). A place's world is listed in `src/atlas/places.ts`;
  a place with no world shows "coming soon" instead.
- **Big-kid mode (10+, on for Isabella):** 3 strikes per picture. A wrong tap shows a STRIKE stamp, a red flash and a
  screen shake (never for a tap on something already found or an accidental double-tap); strike three restarts the
  picture with a fresh mix. More differences to find (up to 11 in the newer worlds' later pictures, set per
  level with `bigCount`), one hint, a 1–3 star score shown on the map, punchier sounds with a drum beat, and a
  quicker, witty voice (`src/core/persona.ts`). Switch per player in Grown-ups.
- **Picture layout:** side by side, top and bottom, or automatic (button next to the map on the play screen).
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
  bigCount: 5, // optional: how many to find in big-kid mode (at most 11, needs that many candidates)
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
src/worlds    the 25 worlds (characters, props, levels, covers, stickers, music style)
src/identity  buddies, logo, title art, UI icons
src/screens   home, travel globe, worlds, map, play, celebration, sticker book, grown-ups panel
src/atlas     travel regions, famous places + postcards, the globe's projection and continent outlines
src/ui        router, DOM helpers, confetti, sticker frames
src/dev       level lab + validator (dev only, never shipped)
public        manifest, service worker, icons, font
```

Fonts: Fredoka (SIL Open Font License, `public/fonts/OFL-Fredoka.txt`). All artwork is original.
