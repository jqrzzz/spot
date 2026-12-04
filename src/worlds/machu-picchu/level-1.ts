/**
 * Level 1 — Good Morning, Llamas!
 * A sunny morning high on the mountain. The stone city sits on its green saddle with the tall
 * pointed peak behind it, and fluffy clouds fill the valleys far below. On the grassy farming
 * terraces a little herd of llamas nibbles breakfast, while Lulu the baby llama waves hello from
 * the meadow. Bongo the capybara has a visitor on his head, Mango the toucan swoops across the
 * sky and Zip the hummingbird zooms over to the lupines.
 * Practises counting, colours, nature, memory, matching, left & right and weather.
 */
import type { Level, Point } from '../../core/types.ts';
import { cloud, defs, path, sparkle, stroke } from '../../art/kit.ts';
import { bongo, mango, zip } from '../rainforest-canopy/characters.ts';
import { grazer, grazerPoint, lulu } from './characters.ts';
import {
  MC,
  TONES,
  blossom,
  boulder,
  citadel,
  cloudPuff,
  cloudSea,
  cloudSwirl,
  farPeaks,
  lupine,
  meadow,
  peak,
  picchuDefs,
  picchuSky,
  saddle,
  stoneHouse,
  sun,
  terraces,
} from './props.ts';

/* ------------------------------------------------------------------ layout */

const T = TONES.day;
/** The foreground farming terraces (x, base, width) and their shape. */
const TER: [number, number, number] = [400, 540, 900];
const TER_O = { rows: 3, rowH: 56, wallH: 30, inset: 40, bow: -6, seed: 2 };

/** The herd on the terraces: x, ground y, scale, head down?, faces left?  The fourth only grazes in the changed picture. */
const HERD: Array<[number, number, number, boolean, boolean]> = [
  [96, 388, 0.6, false, false],
  [204, 390, 0.6, true, true],
  [150, 446, 0.64, true, false],
];
const HERD_EXTRA: [number, number, number, boolean, boolean] = [266, 448, 0.64, false, true];
const herdPts = (list: typeof HERD): Point[] => list.map(([x, y, s]) => grazerPoint(x, y, s) as Point);

const LULU: [number, number, number] = [420, 590, 1];
const BONGO: [number, number, number] = [646, 594, 0.84];
/** Where the little visitor sits on Bongo's head (scene). */
const TOP: Point = [BONGO[0] - 12 * BONGO[2], BONGO[1] - 212 * BONGO[2]];
const HOUSE: [number, number, number] = [702, 386, 0.62];
const ZIP: Point = [100, 514];
const MANGO: Point = [252, 168];
const PEAK: [number, number, number] = [566, 334, 0.92];
const PUFF: Point = [598, 150];

/* ------------------------------------------------------------------ level */

export const level1: Level = {
  id: 'mc-1',
  title: 'Good Morning, Llamas!',
  findCount: 3,
  bigCount: 6,
  differences: [
    {
      id: 'herd',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 50, y: 304, w: 274, h: 150 },
      label: '3 llamas and 4 llamas',
      say: 'Three fluffy llamas… and four fluffy llamas!',
      count: { a: herdPts(HERD), b: herdPts([...HERD, HERD_EXTRA]) },
    },
    {
      id: 'blanket',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'ellipse', cx: LULU[0], cy: 504, rx: 62, ry: 40 },
      label: 'Pink or blue blanket?',
      say: "Lulu's woolly blanket is pink… and blue!",
    },
    {
      id: 'zip',
      kind: 'add',
      theme: 'nature',
      hit: { type: 'ellipse', cx: ZIP[0], cy: ZIP[1], rx: 60, ry: 40 },
      label: 'Hummingbird or no bird?',
      say: 'Zoom! Zip the hummingbird visits the flowers!',
    },
    {
      id: 'roof',
      kind: 'remove',
      theme: 'memory',
      hit: { type: 'rect', x: 650, y: 308, w: 124, h: 60 },
      label: 'Thatch roof or no roof?',
      say: 'The little stone house has a straw roof… and now it has none!',
    },
    {
      id: 'topper',
      kind: 'shape',
      theme: 'matching',
      hit: { type: 'circle', cx: TOP[0], cy: TOP[1] - 2, r: 38 },
      label: 'Bird or flower on Bongo?',
      say: 'A little bird sits on Bongo’s head… and now a flower!',
    },
    {
      id: 'mango',
      kind: 'direction',
      theme: 'left-right',
      hit: { type: 'rect', x: MANGO[0] - 82, y: MANGO[1] - 64, w: 164, h: 122 },
      label: 'Mango flies left or right?',
      say: 'Mango flies this way… and that way!',
    },
    // replay extra
    {
      id: 'cloud',
      kind: 'add',
      theme: 'weather',
      hit: { type: 'ellipse', cx: PUFF[0], cy: PUFF[1] - 4, rx: 64, ry: 38 },
      label: 'Cloud on the peak or none?',
      say: 'A puffy cloud hugs the tall peak!',
    },
  ],
  draw(c) {
    let s = defs(picchuDefs());

    /* ---------------- sky, far snowy ranges and the cloud sea */
    s += picchuSky({ time: 'day' });
    s += sun(88, 80, 32, 'happy');
    s += cloud(410, 66, 0.34, { opacity: 0.95 }) + cloud(742, 58, 0.3, { opacity: 0.9 });
    s += farPeaks(276, { seed: 11, height: 150, peaks: 5 });
    s += peak(54, 336, 0.62, { kind: 'broad', flip: true });
    s += peak(PEAK[0], PEAK[1], PEAK[2], { terraces: true });
    if (c.on('cloud')) s += cloudPuff(PUFF[0], PUFF[1], 0.62);
    s += cloudSea(292, { seed: 4, size: 30, swirls: 0 });

    /* ---------------- the stone city on its saddle */
    s += saddle(440, 302, 300, { depth: 220 });
    s += citadel(440, 334, 0.48, { smoke: 1 });
    s += cloudSwirl(150, 318, 0.56) + cloudSwirl(752, 330, 0.5, { flip: true });

    /* ---------------- Mango swoops across the morning sky */
    s += mango(MANGO[0], MANGO[1], { s: 0.5, pose: 'fly', mood: 'joy', flip: c.on('mango') });

    /* ---------------- the farming terraces */
    s += terraces(TER[0], TER[1], TER[2], TER_O);
    s += stoneHouse(HOUSE[0], HOUSE[1], HOUSE[2], { roof: c.on('roof') ? false : MC.thatch, windows: 1 });
    s += boulder(578, 392, 46, 26, {});
    s += blossom(616, 384, 6, MC.flowers[0]) + blossom(780, 390, 6, MC.flowers[2]);

    /* the herd grazing on the terraces (back step first) */
    const herd = c.on('herd') ? [...HERD, HERD_EXTRA] : HERD;
    [...herd].sort((a, b) => a[1] - b[1]).forEach(([x, y, k, down, fl], i) => (s += grazer(x, y, k, { head: down ? 'down' : 'up', flip: fl, color: ['#FFF6E8', '#EBC59C', '#F7E3CF', '#C99B7A'][i % 4], blanket: i === 1 ? MC.weaves[4] : false })));

    /* ---------------- the morning meadow in front */
    const lawn = 'M-10 548Q120 530 260 540Q420 552 560 538Q690 526 810 544V610H-10Z';
    s += path(lawn, T.grass) + path(lawn.replace(/V610H-10Z$/, ''), 'none', stroke(T.grassLine, 3.4));
    s += path('M30 566q40 -6 80 0M300 580q30 -5 60 0M520 572q40 -6 80 0', 'none', { ...stroke('#FFFFFF', 3), opacity: 0.5 });
    s += lupine(40, 586, 0.9, MC.flowers[1]) + lupine(66, 594, 0.75, MC.flowers[0]) + lupine(150, 592, 0.82, MC.flowers[3]);
    s += meadow(6, 200, 340, 572, { count: 4, dy: 8 }) + meadow(9, 520, 590, 580, { count: 2, dy: 6 }) + meadow(12, 720, 790, 574, { count: 2, dy: 6 });
    s += boulder(752, 598, 70, 38, { moss: true });

    /* ---------------- the friends */
    if (c.on('zip')) s += zip(ZIP[0], ZIP[1], { s: 0.66, pose: 'hover', mood: 'joy', trail: true });
    s += bongo(BONGO[0], BONGO[1], { s: BONGO[2], mood: 'calm', onHead: c.on('topper') ? blossom(-12, -100, 16, MC.pink) : 'bird', topper: MC.lemon });
    s += lulu(LULU[0], LULU[1], { s: LULU[2], pose: 'wave', mood: 'joy', blanket: c.pick('blanket', [MC.pink, MC.lemon, '#FFFFFF'] as [string, string, string], [MC.blue, MC.lemon, '#FFFFFF'] as [string, string, string]), pattern: 'zigzag', tassels: [MC.weaves[1], MC.weaves[3]] });

    s += sparkle(330, 520, 7) + sparkle(530, 470, 6) + sparkle(700, 470, 6) + sparkle(380, 250, 5, '#FFFFFF');
    return s;
  },
  sticker: {
    id: 'st-mc-1',
    name: 'Good Morning Lulu',
    draw: () =>
      defs(picchuDefs()) +
      cloudPuff(54, 70, 0.4) +
      path('M18 176Q100 150 182 176Q178 194 100 196Q22 194 18 176Z', T.grass, stroke(T.grassLine, 3)) +
      lupine(30, 182, 0.6, MC.flowers[1]) +
      lupine(172, 184, 0.55, MC.flowers[0]) +
      lulu(100, 188, { s: 0.74, pose: 'wave', mood: 'joy', blanket: [MC.pink, MC.lemon, '#FFFFFF'], pattern: 'zigzag', tassels: [MC.weaves[1], MC.weaves[3]], shadow: false }) +
      sparkle(160, 50, 8, '#FFF3C8') +
      sparkle(36, 120, 6),
  },
};
