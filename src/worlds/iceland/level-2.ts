/**
 * Level 2 — Geyser Valley at Sunset.
 * A peachy sunset over the geyser valley. The big geyser whooshes up a tower of water and steam
 * while Tock times it with his clock, Biscotti lifts the lid on a pot of rye bread baked in the
 * warm ground and Ember soaks happily in a steaming hot pool. Lundi cheers every splash. Behind
 * them stand turf-roofed houses with woolly knits drying on a line, and fluffy-maned little horses
 * graze in their fenced field.
 * Practises size, counting, position, colours, weather, patterns, emotions and nature.
 */
import type { Level, Point } from '../../core/types.ts';
import { defs } from '../../art/kit.ts';
import { biscotti, ember, tock } from '../castle-town/characters.ts';
import { lundi } from './characters.ts';
import {
  IC,
  breadPot,
  farMountains,
  fence,
  geyser,
  gull,
  horse,
  hotPool,
  icelandDefs,
  knitLine,
  lupineClump,
  meadow,
  mossRock,
  poolFront,
  sky,
  sparkle,
  steam,
  steamVent,
  sun,
  sunsetCloud,
  thrift,
  turfHouse,
  visitorHat,
} from './props.ts';
import type { KnitItem } from './props.ts';

/* ------------------------------------------------------------------ layout */

const HZ = 262;
/** The big geyser (x, mound front, scale). */
const GEYSER: [number, number, number] = [474, 404, 0.84];
/** The sun: x, y (A), y (B), r. */
const SUN: [number, number, number, number] = [76, 168, 92, 30];
/** The big turf house (x, base, scale); its chimney smoke drifts. */
const HOUSE: [number, number, number] = [150, 372, 0.8];
/** Where the chimney's smoke starts. */
const SMOKE: Point = [HOUSE[0] + 44 * HOUSE[2], HOUSE[1] - 128 * HOUSE[2]];
/** Horses in the field: x, base, scale, flip, graze. The third only joins in the changed picture. */
const HORSES: Array<[number, number, number, boolean, boolean, number]> = [
  [612, 432, 0.56, false, false, 0],
  [742, 440, 0.54, true, true, 1],
];
const HORSE_EXTRA: [number, number, number, boolean, boolean, number] = [680, 400, 0.46, true, false, 2];
const horsePts = (list: typeof HORSES): Point[] => list.map(([x, y, s]) => [x, y - 70 * s] as Point);

/** The knitting line between the houses (start, end, sag). */
const LINE: [number, number, number, number, number] = [24, 410, 250, 404, 12];

/** Characters (ground point, scale). */
const BISCOTTI: [number, number, number] = [196, 586, 0.86];
const LUNDI: [number, number, number] = [318, 590, 1.16];
const TOCK: [number, number, number] = [544, 582, 0.8];
/** The hot pool (centre, radii) and Ember soaking in it. */
const POOL: [number, number, number, number] = [690, 528, 96, 30];
const EMBER: [number, number, number] = [700, 560, 0.66];

/* ------------------------------------------------------------------ level */

export const level2: Level = {
  id: 'ic-2',
  title: 'Geyser Valley at Sunset',
  findCount: 4,
  bigCount: 8,
  differences: [
    {
      id: 'geyser',
      kind: 'size',
      theme: 'size',
      hit: {
        type: 'poly',
        points: [
          [GEYSER[0] - 70, 84],
          [GEYSER[0] + 70, 84],
          [GEYSER[0] + 70, 236],
          [GEYSER[0] + 84, 266],
          [GEYSER[0] + 84, 382],
          [GEYSER[0] - 84, 382],
          [GEYSER[0] - 84, 266],
          [GEYSER[0] - 70, 236],
        ],
      },
      label: 'Tall or short geyser?',
      say: 'Whoosh! A tall geyser… and a short one!',
    },
    {
      id: 'sun',
      kind: 'position',
      theme: 'position',
      hit: { type: 'rect', x: SUN[0] - 52, y: SUN[2] - 62, w: 104, h: SUN[1] - SUN[2] + 112 },
      label: 'Sun high or sun low?',
      say: 'The sun sits low… and a little higher!',
    },
    {
      id: 'horses',
      kind: 'count',
      theme: 'counting',
      hit: {
        type: 'poly',
        points: [
          [574, 350],
          [640, 318],
          [700, 318],
          [784, 350],
          [784, 446],
          [574, 446],
        ],
      },
      label: '2 horses and 3 horses',
      say: 'Two fluffy horses… and three fluffy horses!',
      count: { a: horsePts(HORSES), b: horsePts([...HORSES, HORSE_EXTRA]) },
    },
    {
      id: 'house',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'rect', x: HOUSE[0] - 40, y: HOUSE[1] - 92, w: 80, h: 94 },
      label: 'Coral or yellow house?',
      say: 'The turf house is coral… and buttery yellow!',
    },
    {
      id: 'clock',
      kind: 'remove',
      theme: 'memory',
      hit: { type: 'ellipse', cx: TOCK[0], cy: TOCK[1] - 50, rx: 58, ry: 46 },
      label: 'Clock or no clock?',
      say: 'Tock puts down his geyser-timing clock!',
    },
    {
      id: 'hat',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'ellipse', cx: LUNDI[0], cy: 390, rx: 58, ry: 46 },
      label: 'Blue or mint hat?',
      say: "Lundi's woolly hat is blue… and minty green!",
    },
    {
      id: 'smoke',
      kind: 'direction',
      theme: 'weather',
      hit: { type: 'rect', x: SMOKE[0] - 50, y: SMOKE[1] - 126, w: 100, h: 120 },
      label: 'Smoke blows left or right?',
      say: 'The breeze blows the chimney smoke the other way!',
    },
    {
      id: 'ember',
      kind: 'shape',
      theme: 'shapes',
      hit: { type: 'ellipse', cx: EMBER[0], cy: EMBER[1] - 92 * EMBER[2], rx: 70, ry: 44 },
      label: 'Wings open or folded?',
      say: 'Ember spreads her wings… then folds them up snug!',
    },
    // replay extra
    {
      id: 'sweater',
      kind: 'add',
      theme: 'seasons',
      hit: { type: 'rect', x: 158, y: 386, w: 72, h: 62 },
      label: 'Sweater or no sweater?',
      say: 'A cosy woolly sweater hangs up to dry!',
    },
  ],
  draw(c) {
    let s = defs(icelandDefs());

    /* sunset sky and mountains */
    s += sky('sunset');
    s += sun(SUN[0], c.pick('sun', SUN[1], SUN[2]), SUN[3], { mood: 'calm' });
    s += sunsetCloud(300, 70, 0.56) + sunsetCloud(640, 44, 0.48) + sunsetCloud(760, 150, 0.36, 0.85);
    s += farMountains(HZ, {
      time: 'sunset',
      seed: 8,
      peaks: [
        [250, 176, 130, 'table'],
        [470, 150, 110, 'cone'],
        [690, 182, 140, 'table'],
      ],
    });
    s += gull(380, 70, 0.6) + gull(420, 92, 0.48, { flip: true });

    /* the valley floor */
    s += meadow(HZ, { time: 'sunset', seed: 4, tufts: 10, flowers: ['#FFFFFF', '#FFD66B'] });

    /* turf houses and the knitting line */
    s += turfHouse(330, 330, 0.5, { time: 'sunset', wall: IC.walls[2], door: IC.doors[3], windows: 1, flowers: ['#FFFFFF'] });
    s += turfHouse(HOUSE[0], HOUSE[1], HOUSE[2], { time: 'sunset', wall: c.pick('house', IC.walls[0], '#FFD66B'), door: '#5C8EE6', chimney: true, flowers: ['#FFFFFF', '#FFD66B'] });
    s += steam(SMOKE[0], SMOKE[1], 1.15, { opacity: 0.8, color: '#F4ECF4', flip: c.on('smoke') });
    const knits: KnitItem[] = [
      { kind: 'mitten', color: IC.wool[0] },
      { kind: 'sock', color: IC.wool[2] },
      { kind: 'hat', color: IC.wool[3] },
    ];
    if (c.on('sweater')) knits.push({ kind: 'sweater', color: IC.wool[4] });
    s += knitLine(LINE[0], LINE[1], LINE[2], LINE[3], LINE[4], knits, { slots: 4, base: 470, time: 'sunset' });

    /* geysers */
    s += steamVent(610, 314, 0.5, { time: 'sunset' });
    s += geyser(GEYSER[0], GEYSER[1], GEYSER[2], { state: 'erupt', time: 'sunset', height: c.pick('geyser', 290, 150) });

    /* the horse field */
    s += fence(560, 812, 446, { time: 'sunset' });
    const horses = c.on('horses') ? [HORSE_EXTRA, ...HORSES] : HORSES;
    const manes = ['#FFF1D6', '#5E4E7A', '#FFE7B0'];
    const coats = ['#E7B98F', '#9C8DB8', '#F6E9DA'];
    horses.forEach(([x, y, k, fl, gr, i]) => (s += horse(x, y, k, { flip: fl, graze: gr, coat: coats[i], mane: manes[i], mood: gr ? 'happy' : 'joy' })));

    /* foreground: lupines, rocks and the hot pool */
    s += lupineClump(40, 520, 0.9, { count: 5, seed: 7 }) + lupineClump(790, 560, 0.7, { count: 3, seed: 3 });
    s += thrift(110, 590, 0.9) + thrift(300, 500, 0.7) + mossRock(40, 596, 70, 30, {});
    s += steamVent(446, 478, 0.6, { time: 'sunset' }) + lupineClump(452, 572, 0.8, { count: 4, seed: 11 }) + thrift(410, 596, 0.7, '#FFB3C8');
    s += hotPool(POOL[0], POOL[1], POOL[2], POOL[3], { time: 'sunset', steam: 2 });
    s += ember(EMBER[0], EMBER[1], { s: EMBER[2], mood: 'joy', wings: c.on('ember') ? 'folded' : 'open', scarf: IC.wool[1], pose: 'wave', shadow: false });
    s += poolFront(POOL[0], POOL[1], POOL[2], POOL[3], POOL[1] + 2, { time: 'sunset' });

    /* Biscotti bakes bread in the warm ground, Tock times the geyser */
    s += breadPot(92, 574, 0.86, { open: true, steam: true });
    s += biscotti(BISCOTTI[0], BISCOTTI[1], { s: BISCOTTI[2], hat: false, scarf: IC.wool[3], carry: 'none', apronPattern: 'stripes', mood: 'joy', pose: 'wave', flip: true });
    s += visitorHat('biscotti', BISCOTTI[0], BISCOTTI[1], BISCOTTI[2], IC.wool[0], { pattern: 'dots', accent: '#FFFFFF', flip: true });
    s += tock(TOCK[0], TOCK[1], { s: TOCK[2], goggles: false, scarf: IC.wool[5], carry: c.on('clock') ? 'none' : 'clock', hour: 6, minute: 0, mood: 'surprised' });
    s += visitorHat('tock', TOCK[0], TOCK[1], TOCK[2], IC.wool[1], { pattern: 'zigzag' });

    /* Lundi cheers every splash */
    s += lundi(LUNDI[0], LUNDI[1], { s: LUNDI[2], pose: 'cheer', mood: 'joy', hat: c.pick('hat', IC.wool[3], '#8FE0B0'), hatPattern: 'stripe', scarf: IC.wool[0], scarfStripe: '#FFFFFF', look: 1 });

    s += sparkle(330, 214, 7, '#FFF3C8') + sparkle(560, 240, 6) + sparkle(30, 440, 6) + sparkle(780, 470, 7);
    return s;
  },
  sticker: {
    id: 'st-ic-2',
    name: 'Whoosh Geyser',
    draw: () =>
      defs(icelandDefs()) +
      geyser(100, 186, 0.62, { state: 'erupt', height: 200 }) +
      sparkle(30, 60, 8, '#FFF3C8') +
      sparkle(172, 50, 7) +
      sparkle(168, 120, 6),
  },
};
