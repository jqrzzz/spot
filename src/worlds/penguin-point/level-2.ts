/**
 * Level 2 — Iceberg Bay.
 * Out on the open turquoise bay, where the icebergs drift in every shape: a see-through arch, a
 * flat-topped table, a pointy twin and a little round dome. Ice floes ferry emperor penguins
 * about, Squish the elephant seal pup lounges on the biggest floe, Flip paddles his kayak between
 * the bergs, Breeze the humpback calf swims by and a flock of skuas wheels overhead.
 * Practises counting, colours, shapes, patterns, feelings and left & right.
 */
import type { Level, Point } from '../../core/types.ts';
import { defs, n, path, sparkle, stroke } from '../../art/kit.ts';
import { breeze, emperor, flip, krillSwarm, skuaFlock, skuaPoints, squish } from './characters.ts';
import {
  PN,
  bay,
  cloud,
  farBergs,
  farRange,
  iceFloe,
  iceberg,
  kayak,
  midnightSun,
  polarDefs,
  polarSky,
  ripples,
  streakCloud,
  sunGlitter,
  wavelets,
  whaleTail,
} from './props.ts';

/* ------------------------------------------------------------------ layout */

const HZ = 148;

/** Skua flock leader (x, y) and scale. The fourth bird only flies in the changed picture. */
const SKUA: [number, number, number] = [300, 104, 1.12];
const skuaPts = (count: number): Point[] => skuaPoints(SKUA[0], SKUA[1], { count, s: SKUA[2], spread: 0.84, seed: 4 }).map(([x, y]) => [x, y] as Point);

/** The icebergs: x, waterline, scale. */
const ARCH: [number, number, number] = [128, 252, 0.6];
const TABLE: [number, number, number] = [408, 236, 0.66];
const TWIN: [number, number, number] = [664, 258, 0.7];
const DOME: [number, number, number] = [262, 278, 0.42];

/** The ferry floe and its penguins (ground points); the third hops aboard in the changed picture. */
const FERRY: [number, number, number] = [362, 364, 190];
const RIDERS: Array<[number, number, number, boolean]> = [
  [322, 366, 0.8, false],
  [370, 360, 0.82, true],
];
const RIDER_EXTRA: [number, number, number, boolean] = [416, 368, 0.8, true];
const riderPts = (list: typeof RIDERS): Point[] => list.map(([x, y, k]) => [x, y - 40 * k] as Point);

/** Squish's floe and Squish (ground point, scale). */
const SQ_FLOE: [number, number, number] = [176, 514, 300];
const SQUISH: [number, number, number] = [186, 522, 1.04];

/** Breeze swimming by (waterline, scale). */
const BREEZE: [number, number, number] = [590, 514, 0.8];

/** Flip in his kayak (waterline, scale). */
const KAYAK: [number, number, number] = [622, 378, 0.82];

/* ------------------------------------------------------------------ local helpers */

/** Three sleepy "z" squiggles rising up and to the left from (x, y). */
function zzz(x: number, y: number): string {
  const z = (cx: number, cy: number, k: number): string => {
    const d = `M${n(cx - k)} ${n(cy - k)}H${n(cx + k)}L${n(cx - k)} ${n(cy + k)}H${n(cx + k)}`;
    return path(d, 'none', stroke('#7F94C6', k * 0.62 + 4)) + path(d, 'none', stroke('#FFFFFF', k * 0.38 + 1));
  };
  return z(x, y, 7) + z(x - 18, y - 22, 9) + z(x - 28, y - 50, 11);
}

/* ------------------------------------------------------------------ level */

export const level2: Level = {
  id: 'pp-2',
  title: 'Iceberg Bay',
  findCount: 3,
  bigCount: 6,
  differences: [
    {
      id: 'riders',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'ellipse', cx: FERRY[0] + 6, cy: 342, rx: 104, ry: 52 },
      label: '2 penguins and 3 penguins',
      say: 'Two penguins ride the ice… and three penguins!',
      count: { a: riderPts(RIDERS), b: riderPts([...RIDERS, RIDER_EXTRA]) },
    },
    {
      id: 'jade',
      kind: 'color',
      theme: 'nature',
      hit: { type: 'rect', x: TWIN[0] - 92, y: 150, w: 184, h: 156 },
      label: 'White or green iceberg?',
      say: 'A white iceberg… and a green one! Some real icebergs are green!',
    },
    {
      id: 'squish',
      kind: 'expression',
      theme: 'emotions',
      hit: {
        type: 'poly',
        points: [
          [62, 322],
          [122, 322],
          [190, 380],
          [246, 398],
          [262, 470],
          [240, 532],
          [96, 532],
          [62, 440],
        ],
      },
      label: 'Sleepy or waving Squish?',
      say: 'Squish is snoozing… and now he waves hello!',
    },
    {
      id: 'skuas',
      kind: 'count',
      theme: 'counting',
      hit: {
        type: 'poly',
        points: [
          [128, 32],
          [246, 32],
          [300, 60],
          [366, 64],
          [366, 126],
          [300, 158],
          [184, 158],
          [128, 82],
        ],
      },
      label: '3 skuas and 4 skuas',
      say: 'Three skuas fly by… and four skuas!',
      count: { a: skuaPts(3), b: skuaPts(4) },
    },
    {
      id: 'breeze',
      kind: 'direction',
      theme: 'left-right',
      hit: { type: 'rect', x: 450, y: 462, w: 298, h: 116 },
      label: 'Breeze swims left or right?',
      say: 'Breeze swims this way… and that way!',
    },
    {
      id: 'stripe',
      kind: 'pattern',
      theme: 'patterns',
      hit: { type: 'rect', x: TABLE[0] - 98, y: 168, w: 196, h: 78 },
      label: 'Blue stripe or no stripe?',
      say: 'The flat iceberg has a deep blue stripe!',
    },
  ],
  draw(c) {
    let s = defs(polarDefs());

    /* sky and far shore */
    s += polarSky(HZ);
    s += streakCloud(610, 54, 250) + streakCloud(120, 30, 160, { opacity: 0.8 }) + cloud(740, 108, 0.32) + cloud(560, 20, 0.26, { opacity: 0.85 });
    s += midnightSun(540, HZ - 30, 24, { mood: 'happy' });
    s += farRange(HZ, { seed: 9, height: 62, peaks: 6 });
    s += bay(HZ, { wavelets: 0 });
    s += sunGlitter(540, HZ + 2, { len: 70, w: 38 });
    s += farBergs(HZ, { seed: 3, count: 4 });
    s += wavelets(17, 14, { x: 20, y: HZ + 140, w: 760, h: 300 });
    s += whaleTail(770, 196, 0.28, { drops: 2 });

    /* skuas wheel overhead */
    s += skuaFlock(SKUA[0], SKUA[1], { count: c.pick('skuas', 3, 4), s: SKUA[2], spread: 0.84, seed: 4 });

    /* the icebergs, back to front */
    s += iceberg(TABLE[0], TABLE[1], TABLE[2], { shape: 'table', stripe: c.on('stripe') ? '#7FBCE6' : false });
    s += iceberg(ARCH[0], ARCH[1], ARCH[2], { shape: 'arch' });
    s += iceberg(TWIN[0], TWIN[1], TWIN[2], { shape: 'twin', tint: c.on('jade') ? '#5FC99A' : undefined, cave: true });
    s += iceberg(DOME[0], DOME[1], DOME[2], { shape: 'dome', glint: false });

    /* the ferry floe with its penguin passengers */
    s += iceFloe(FERRY[0], FERRY[1], FERRY[2], { seed: 6, lumps: 0, cracks: true });
    (c.on('riders') ? [...RIDERS, RIDER_EXTRA] : RIDERS).forEach(([x, y, k, fl]) => (s += emperor(x, y, k, { flip: fl })));

    /* Flip paddles between the bergs */
    s += kayak(KAYAK[0], KAYAK[1], KAYAK[2], { color: PN.brights[0], paddle: PN.brights[1], rider: flip(0, 0, { s: 0.46, shadow: false, mood: 'joy', goggles: 'up' }) });
    s += krillSwarm(424, 448, { count: 6, s: 0.6, seed: 5 });
    s += ripples(470, 300, 30, { rings: 2, opacity: 0.55 });

    /* a small floe with a snoozy emperor, right */
    s += iceFloe(752, 448, 96, { seed: 9, lumps: 1 });
    s += emperor(748, 446, 0.62, { sleepy: true, flip: true });

    /* Breeze swims by */
    s += breeze(BREEZE[0], BREEZE[1], { s: BREEZE[2], pose: 'swim', mood: 'joy', flip: c.on('breeze'), freckles: 3 });

    /* Squish lounges on the big floe */
    s += iceFloe(SQ_FLOE[0], SQ_FLOE[1], SQ_FLOE[2], { seed: 2, lumps: 2 });
    s += squish(SQUISH[0], SQUISH[1], { s: SQUISH[2], pose: c.pick('squish', 'stand', 'wave'), mood: c.pick('squish', 'sleepy', 'joy'), bow: PN.brights[1] });
    if (!c.on('squish')) s += zzz(112, 392);
    s += iceFloe(352, 560, 70, { seed: 12, lumps: 0 }) + iceFloe(410, 584, 40, { seed: 13, lumps: 0, ripples: false });
    s += ripples(352, 572, 44, { rings: 2, opacity: 0.5 });

    s += sparkle(560, 232, 7) + sparkle(36, 330, 6) + sparkle(760, 560, 7) + sparkle(470, 560, 6) + sparkle(250, 200, 5);
    return s;
  },
  sticker: {
    id: 'st-pp-2',
    name: 'Snoozy Squish',
    draw: () =>
      defs(polarDefs()) +
      iceberg(140, 104, 0.34, { shape: 'twin', under: false, foam: false }) +
      iceFloe(96, 150, 186, { seed: 2, lumps: 0 }) +
      squish(92, 154, { s: 0.76, mood: 'sleepy', bow: PN.brights[1], shadow: false }) +
      sparkle(36, 60, 8, '#FFF3C8') +
      sparkle(176, 160, 6),
  },
};
