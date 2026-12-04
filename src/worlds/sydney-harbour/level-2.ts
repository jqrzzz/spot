/**
 * Level 2 — Harbour Beach Day.
 * A bright, hot midday on a little harbour beach, with the bridge and the sail roofs far across
 * the water. Hopper builds a sandcastle with his bucket, Shelby cools off under a beach umbrella
 * with an ice cream, Pinch flies a kite from the rocks, pelicans line up on the sandstone, Inky
 * and a reef fish splash about in a rock pool, and Splash surfs the curling waves.
 * Practises colours, counting, size, position, patterns, shapes and left & right.
 */
import type { Level, Point } from '../../core/types.ts';
import { defs, ellipse, path, sparkle, stroke } from '../../art/kit.ts';
import { beachBall, beachUmbrella, bucket, sandcastle, scallop, spiralShell, starfish } from '../coral-cove/props.ts';
import { coralFish, inky, pinch, shelby, splash } from '../coral-cove/characters.ts';
import { hopper, pelicanBodyPoints, pelicanRow } from './characters.ts';
import {
  H,
  beachSand,
  dots,
  ferry,
  harbourBridge,
  harbourDefs,
  harbourSky,
  harbourWater,
  headland,
  iceCream,
  kite,
  rockPool,
  rockPoolFront,
  rockShelf,
  sailHouse,
  skyline,
  softCloud,
  sun,
  surfWave,
  surfboard,
  towel,
  yacht,
} from './props.ts';

/* ------------------------------------------------------------------ layout */

const HZ = 232;
const SUN: [number, number, number] = [730, 64, 32];

/** The kite in the sky, and Pinch on the rocks holding its string. */
const KITE: [number, number, number] = [214, 92, 1.0];
const PINCH: [number, number, number] = [312, 410, 0.56];
const CLAW: Point = [PINCH[0] + 70 * PINCH[2], PINCH[1] - 112 * PINCH[2] + 4];

/** The rock shelf at the water's edge and the pelicans standing on it. */
const SHELF_TOP = 404;
const PEL = { x: 46, y: SHELF_TOP, s: 0.8, spread: 1.0, mixed: true, seed: 3 } as const;
const pelPts = (count: number): Point[] => pelicanBodyPoints(PEL.x, PEL.y, { ...PEL, count });

const POOL: [number, number, number, number] = [112, 528, 78, 24];
const STAR: Point = [70, 530];

const HOP: [number, number, number] = [366, 588, 0.95];
const CASTLE: [number, number] = [496, 576];
const UMB: [number, number, number] = [652, 560, 0.76];
const SHELBY: [number, number, number] = [664, 592, 0.62];
const TOWEL: [number, number, number, number] = [722, 566, 112, 36];

/** Surfboards stuck in the sand; the third only appears in the changed picture. */
const BOARD_X = [230, 258, 286];
const BOARD_BASE = 560;
const boardPts = (count: number): Point[] => BOARD_X.slice(0, count).map((x) => [x, BOARD_BASE - 50] as Point);

/** The yacht far out (direction difference). */
const YACHT: [number, number, number] = [640, 304, 0.5];

/* ------------------------------------------------------------------ level */

export const level2: Level = {
  id: 'sy-2',
  title: 'Harbour Beach Day',
  findCount: 4,
  bigCount: 8,
  differences: [
    {
      id: 'kite',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'rect', x: 150, y: 40, w: 130, h: 184 },
      label: 'Pink or blue kite?',
      say: 'The kite is pink… and blue!',
    },
    {
      id: 'pelicans',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 18, y: 316, w: 250, h: 96 },
      label: '3 pelicans and 4 pelicans',
      say: 'Three pelicans… and four pelicans!',
      count: { a: pelPts(3), b: pelPts(4) },
    },
    {
      id: 'castle',
      kind: 'size',
      theme: 'size',
      hit: { type: 'rect', x: 422, y: 444, w: 144, h: 142 },
      label: 'Big or small sandcastle?',
      say: 'A little sandcastle… and a great big sandcastle!',
    },
    {
      id: 'umbrella',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'rect', x: 578, y: 382, w: 152, h: 92 },
      label: 'Coral or lemon umbrella?',
      say: 'The beach umbrella is coral… and lemon yellow!',
    },
    // big-kid set
    {
      id: 'shades',
      kind: 'position',
      theme: 'position',
      hit: { type: 'circle', cx: HOP[0], cy: HOP[1] - 158 * HOP[2], r: 44 },
      label: 'Sunglasses up or down?',
      say: 'Hopper wears his sunglasses up… and down!',
    },
    {
      id: 'towel',
      kind: 'pattern',
      theme: 'patterns',
      hit: { type: 'rect', x: 652, y: 532, w: 134, h: 56 },
      label: 'Stripes or spots towel?',
      say: 'The towel has stripes… and spots!',
    },
    {
      id: 'starfish',
      kind: 'shape',
      theme: 'shapes',
      hit: { type: 'circle', cx: STAR[0], cy: STAR[1], r: 40 },
      label: 'Starfish or shell?',
      say: 'A starfish in the rock pool… and a seashell!',
    },
    {
      id: 'yacht',
      kind: 'direction',
      theme: 'left-right',
      hit: { type: 'rect', x: 586, y: 214, w: 108, h: 104 },
      label: 'Sailing left or right?',
      say: 'The yacht sails this way… and that way!',
    },
    // replay extra
    {
      id: 'boards',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 206, y: 452, w: 104, h: 116 },
      label: '2 surfboards and 3 surfboards',
      say: 'Two surfboards… and three surfboards!',
      count: { a: boardPts(2), b: boardPts(3) },
    },
  ],
  draw(c) {
    let s = defs(harbourDefs());

    /* bright midday sky and the harbour far across the water */
    s += harbourSky(HZ, { time: 'day' });
    s += sun(SUN[0], SUN[1], SUN[2], 'joy');
    s += softCloud(90, 52, 0.8) + softCloud(470, 70, 0.66, '#FFFFFF', 0.85) + softCloud(600, 150, 0.46, '#FFFFFF', 0.75);
    s += headland(-10, 230, HZ, { time: 'day', height: 38, seed: 9 });
    s += skyline(300, 600, HZ, { time: 'day', seed: 12, maxH: 66, k: 0.62, tower: 420, towerH: 112 });
    s += headland(600, 810, HZ, { time: 'day', height: 30, seed: 2 });
    s += harbourWater(HZ, { time: 'day', seed: 6, wavelets: 9 });
    s += harbourBridge(318, HZ + 1, 0.34, { time: 'day', train: 3, approach: 120 });
    s += sailHouse(512, HZ + 8, 0.28, { time: 'day' });
    s += ferry(104, 270, 0.3, { wake: true });

    /* the kite, flown by Pinch from the rocks */
    const kiteCol = c.pick('kite', ['#FFB8D6', '#FFE38A'], ['#9FD3FF', '#B8EBD0']);
    s += kite(KITE[0], KITE[1], KITE[2], { color: kiteCol[0], color2: kiteCol[1], bows: 3, string: [CLAW[0], CLAW[1]], rot: -10 });

    /* sailing boats */
    s += yacht(YACHT[0], YACHT[1], YACHT[2], { spinnaker: '#FFB8D6', flip: c.on('yacht'), hull: '#FFFFFF' });
    s += yacht(452, 286, 0.32, { sail: '#FFE38A', hull: '#9FD3FF' });

    /* surf rolling in, with Splash riding the wave */
    s += surfWave(396, 380, 300, 64, { color: '#9FE3EE' });
    s += splash(372, 312, { s: 0.5, pose: 'jump', mood: 'joy' });
    s += surfWave(690, 374, 190, 38, { color: '#A8E8EF', flip: true });

    /* the beach */
    s += beachSand([
      [-10, 392],
      [140, 386],
      [320, 396],
      [520, 388],
      [700, 394],
      [810, 388],
    ]);

    /* rocks at the back with pelicans and Pinch */
    s += rockShelf(150, 440, 320, 46, {});
    s += pelicanRow(PEL.x, PEL.y, { ...PEL, count: c.pick('pelicans', 3, 4) });
    s += pinch(PINCH[0], PINCH[1], { s: PINCH[2], pose: 'wave', mood: 'joy', shadow: false });

    /* surfboards stuck in the sand */
    const cols = ['#9FD3FF', '#FFB8D6', '#FFE38A'];
    const pats = ['stripe', 'zigzag', 'dots'] as const;
    BOARD_X.slice(0, c.pick('boards', 2, 3)).forEach((x, i) => (s += surfboard(x, BOARD_BASE, 0.62, { color: cols[i], pattern: pats[i], rot: (i - 1) * 5 })));

    /* the rock pool with Inky, a reef fish and a starfish (or shell) */
    s += rockShelf(POOL[0], POOL[1] + 40, 230, 52, {});
    s += rockPool(POOL[0], POOL[1], POOL[2], POOL[3]);
    s += coralFish(118, POOL[1] - 4, { s: 0.26, color: '#FFE38A', stripe: '#FFFFFF', mood: 'joy' });
    s += c.on('starfish') ? scallop(STAR[0], STAR[1] - 4, 1.0, '#FFE38A', { rot: -8 }) : starfish(STAR[0], STAR[1], 30, '#FF9DB4', { rot: 8 });
    s += inky(162, POOL[1] + 18, { s: 0.36, pose: 'wave', mood: 'joy', shadow: false, color: '#D7B8FF' });
    s += rockPoolFront(POOL[0], POOL[1], POOL[2], POOL[3]);
    s += spiralShell(218, 584, 0.6, '#C9AEFF', { rot: -10 });

    /* sandcastle, umbrella and towel */
    const big = c.on('castle');
    s += sandcastle(CASTLE[0], CASTLE[1], big ? 0.86 : 0.56, { towers: 3, flag: H.brights[0] });
    s += beachUmbrella(UMB[0], UMB[1], UMB[2], { a: c.pick('umbrella', '#FF9DBB', '#FFE38A'), b: '#FFFFFF', panels: 6, tilt: 6 });
    s += towel(TOWEL[0], TOWEL[1], TOWEL[2], TOWEL[3], { color: '#9FD3FF', color2: '#FFFFFF', pattern: c.pick('towel', 'stripes', 'dots') });
    s += beachBall(580, 592, 14);

    /* Shelby with an ice cream, and Hopper with his bucket */
    s += shelby(SHELBY[0], SHELBY[1], { s: SHELBY[2], pose: 'hold', mood: 'joy', hat: '#FFE38A', holding: iceCream(0, -60, 1.4, { scoops: 2, colors: ['#FFB8D6', '#B8EBD0'] }) });
    s += hopper(HOP[0], HOP[1], {
      s: HOP[2],
      pose: 'hold',
      mood: 'joy',
      hat: '#B8EBD0',
      hatBand: '#FFB8D6',
      shades: c.pick('shades', 'up', 'down'),
      shadeColor: '#FF7F9E',
      pouch: 'shell',
      holding: bucket(0, -36, 0.92, '#9FD3FF', { spade: '#FFE38A', sand: true }),
    });

    s += dots(
      [
        [250, 470],
        [560, 600],
        [40, 600],
      ],
      2,
      '#FFFFFF',
    );
    s += path('M440 420q10 -4 20 0M600 420q10 -4 20 0', 'none', { ...stroke(H.sandDeep, 3), opacity: 0.6 });
    s += sparkle(560, 350, 7) + sparkle(160, 300, 6) + sparkle(470, 330, 5) + sparkle(780, 300, 6);
    return s;
  },
  sticker: {
    id: 'st-sy-2',
    name: 'Sandcastle Hopper',
    draw: () =>
      defs(harbourDefs()) +
      ellipse(100, 100, 86, 86, '#C4E9FF') +
      path('M14 116H186A86 86 0 0 1 14 116Z', '#FFE7C2') +
      sandcastle(148, 170, 0.42, { towers: 3, flag: H.brights[0] }) +
      hopper(86, 190, { s: 0.66, pose: 'hold', mood: 'joy', hat: '#B8EBD0', hatBand: '#FFB8D6', shades: 'down', holding: bucket(0, -36, 0.92, '#9FD3FF', { spade: '#FFE38A', sand: true }), shadow: false }) +
      sparkle(170, 50, 8, '#FFF3C8') +
      sparkle(30, 70, 6),
  },
};
