/**
 * Level 1 — Hello, Penguin Point.
 * The world's first, gentlest picture. Flip the emperor chick explorer stands at the edge of the
 * turquoise bay and waves hello, his little sister Puddle cheering beside him and the emperor
 * colony huddled behind. Out in the bay an arched iceberg glows under the midnight sun, Breeze the
 * humpback calf blows a spout, a little chick paddles a kayak and, far off on the ice shelf, the
 * coral research station sends up a curl of steam.
 * Practises colours, counting, shapes and nature.
 */
import type { Level, Point } from '../../core/types.ts';
import { defs, sparkle } from '../../art/kit.ts';
import { breeze, colonyChick, emperor, flip, puddle } from './characters.ts';
import {
  PN,
  antennaMast,
  bay,
  cloud,
  farBergs,
  farRange,
  fishBucket,
  fishingHole,
  footprints,
  greenhouse,
  iceShelf,
  iceberg,
  kayak,
  midnightSun,
  pebbles,
  polarDefs,
  polarSky,
  researchHut,
  ripples,
  shoreRock,
  snowDrift,
  snowFlag,
  snowGround,
  snowballs,
  spout,
  streakCloud,
  sunGlitter,
} from './props.ts';

/* ------------------------------------------------------------------ layout */

const HZ = 214;
const SHORE = 396;

/** Midnight sun (x, y, r). */
const SUN: [number, number, number] = [236, HZ - 40, 26];
/** The berg that changes shape (x, waterline, scale). */
const BERG: [number, number, number] = [116, 322, 0.6];
/** The arched iceberg in the middle of the bay. */
const ARCH: [number, number, number] = [372, 306, 0.56];
/** The research station hut far off on the ice shelf (x, base, scale). */
const HUT: [number, number, number] = [690, 238, 0.36];
/** Breeze at the surface (waterline under her back, scale). */
const BREEZE: [number, number, number] = [528, 340, 0.5];
/** Her blowhole in scene coords (local (42, -48) after the surface shift). */
const BLOW: Point = [BREEZE[0] + 42 * BREEZE[2], BREEZE[1] - 48 * BREEZE[2]];

/** Flip and Puddle (ground point, scale). */
const FLIP: [number, number, number] = [334, 584, 1.3];
const PUD: [number, number, number] = [176, 548, 0.96];

/** The colony huddled behind Flip: x, ground y, scale, chick?, faces left?  The fifth only joins in the changed picture. */
const COLONY: Array<[number, number, number, boolean, boolean]> = [
  [508, 448, 0.9, false, false],
  [568, 440, 0.88, false, true],
  [628, 450, 0.9, false, false],
  [546, 478, 1.08, true, false],
];
const COLONY_EXTRA: [number, number, number, boolean, boolean] = [668, 482, 0.96, false, true];
const colonyPts = (list: typeof COLONY): Point[] => list.map(([x, y, s, chick]) => [x, y - (chick ? 22 : 40) * s] as Point);

/* ------------------------------------------------------------------ level */

export const level1: Level = {
  id: 'pp-1',
  title: 'Hello, Penguin Point',
  findCount: 3,
  bigCount: 5,
  differences: [
    {
      id: 'hat',
      kind: 'add',
      theme: 'seasons',
      hit: { type: 'circle', cx: PUD[0], cy: PUD[1] - 104, r: 48 },
      label: 'Bobble hat or no hat?',
      say: 'Puddle pops on her cosy bobble hat!',
    },
    {
      id: 'colony',
      kind: 'count',
      theme: 'counting',
      hit: {
        type: 'poly',
        points: [
          [474, 406],
          [496, 372],
          [688, 376],
          [712, 424],
          [712, 498],
          [474, 498],
        ],
      },
      label: '4 penguins and 5 penguins',
      say: 'Four penguins… and five penguins!',
      count: { a: colonyPts(COLONY), b: colonyPts([...COLONY, COLONY_EXTRA]) },
    },
    {
      id: 'berg',
      kind: 'shape',
      theme: 'shapes',
      hit: { type: 'rect', x: 26, y: 208, w: 182, h: 170 },
      label: 'Pointy or flat iceberg?',
      say: 'A pointy iceberg… and a flat iceberg!',
    },
    {
      id: 'spout',
      kind: 'add',
      theme: 'nature',
      hit: { type: 'rect', x: BLOW[0] - 50, y: BLOW[1] - 92, w: 100, h: 100 },
      label: 'Whale spout or no spout?',
      say: 'Whoosh! Breeze blows a big whale spout!',
    },
    {
      id: 'backpack',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'ellipse', cx: FLIP[0], cy: 512, rx: 80, ry: 62 },
      label: 'Coral or mint backpack?',
      say: "Flip's backpack is coral… and mint green!",
    },
    // replay extra
    {
      id: 'hut',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'ellipse', cx: HUT[0] - 2, cy: 204, rx: 62, ry: 40 },
      label: 'Coral or lemon hut?',
      say: 'The faraway hut is coral… and lemon yellow!',
    },
  ],
  draw(c) {
    let s = defs(polarDefs());

    /* sky, far mountains and the open bay */
    s += polarSky(HZ);
    s += streakCloud(470, 70, 260) + streakCloud(150, 112, 170, { opacity: 0.8 }) + cloud(700, 64, 0.42) + cloud(60, 52, 0.34, { opacity: 0.9 });
    s += midnightSun(SUN[0], SUN[1], SUN[2], { mood: 'calm' });
    s += farRange(HZ, { seed: 5, height: 80 });
    s += bay(HZ, { wavelets: 9, seed: 11 });
    s += sunGlitter(SUN[0], HZ + 2, { len: 120, w: 44 });
    s += farBergs(HZ, { seed: 7, count: 3 });

    /* the research station, far off on the ice shelf */
    s += iceShelf(560, 830, HUT[1] - 2, 270, { seed: 4 });
    s += antennaMast(784, HUT[1], 92, { stripes: 3 });
    s += greenhouse(606, HUT[1], 0.3, { plants: [PN.brights[0], PN.brights[1], PN.brights[4]] });
    s += researchHut(HUT[0], HUT[1], HUT[2], { wall: c.pick('hut', PN.hut, PN.lemon), portholes: 3, chimney: 2, sign: 'fish', lamp: 'off' });
    s += snowFlag(744, HUT[1], 0.36, { pattern: 'star', color: PN.brights[2], mound: false });

    /* icebergs */
    s += c.on('berg') ? iceberg(BERG[0], BERG[1], BERG[2], { shape: 'table', snow: true }) : iceberg(BERG[0], BERG[1], BERG[2], { shape: 'peak' });
    s += iceberg(ARCH[0], ARCH[1], ARCH[2], { shape: 'arch' });

    /* Breeze blows hello, and a chick paddles past */
    s += breeze(BREEZE[0], BREEZE[1], { s: BREEZE[2], pose: 'swim', mood: 'joy' });
    if (c.on('spout')) s += spout(BLOW[0], BLOW[1], 0.72);
    s += kayak(702, 352, 0.46, { color: PN.brights[1], rider: colonyChick(0, 4, 1, { mood: 'joy' }), flip: true });
    s += ripples(250, 372, 36, { rings: 2, opacity: 0.6 });

    /* the snowy shore */
    s += snowGround(SHORE, { seed: 8, wave: 12 });
    s += snowDrift(760, 470, 120, 34);
    s += shoreRock(36, 418, 90, 40, {}) + snowDrift(92, 424, 70, 20, { sparkle: false });
    s += footprints(420, 594, 362, 470, 5, {});

    /* the colony, huddled behind Flip */
    const colony = c.on('colony') ? [...COLONY, COLONY_EXTRA] : COLONY;
    [...colony]
      .sort((a, b) => a[1] - b[1])
      .forEach(([x, y, k, chick, fl]) => (s += chick ? colonyChick(x, y, k, { flip: fl, mood: 'joy' }) : emperor(x, y, k, { flip: fl })));

    /* foreground bits */
    s += snowFlag(732, 576, 0.64, { pattern: 'heart', color: PN.brights[0] });
    s += fishingHole(622, 560, 40, { fish: 1 });
    s += fishBucket(504, 590, 0.62, { fish: 3 });
    s += snowballs(56, 592, 0.62, { count: 6 });
    s += pebbles(256, 596, 0.6, { count: 4 });

    /* Puddle cheers and Flip waves hello */
    s += puddle(PUD[0], PUD[1], { s: PUD[2], pose: 'cheer', mood: 'joy', hat: c.on('hat') ? PN.brights[3] : false, hatStripe: '#FFFFFF' });
    s += flip(FLIP[0], FLIP[1], { s: FLIP[2], pose: 'wave', mood: 'joy', backpack: c.pick('backpack', PN.hut, PN.mint), scarf: PN.blue, scarfStripe: '#FFFFFF' });

    s += sparkle(452, 420, 8) + sparkle(96, 440, 6) + sparkle(770, 420, 7) + sparkle(300, 250, 6);
    return s;
  },
  sticker: {
    id: 'st-pp-1',
    name: 'Hello Flip',
    draw: () =>
      defs(polarDefs()) +
      iceberg(64, 128, 0.42, { shape: 'arch', under: false, foam: false }) +
      snowDrift(100, 186, 170, 40, { sparkle: false }) +
      flip(108, 188, { s: 0.92, pose: 'wave', mood: 'joy', backpack: PN.hut, scarf: PN.blue, scarfStripe: '#FFFFFF', shadow: false }) +
      sparkle(170, 46, 9, '#FFF3C8') +
      sparkle(30, 58, 7) +
      sparkle(176, 150, 6),
  },
};
