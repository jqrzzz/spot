/**
 * Level 9 — Lodge Market Day.
 * Golden hour at the safari lodge, and it is market day! Bunting and glowing lanterns are strung
 * from the lodge roof, Kiko sells fruit from a table with a patterned cloth, Zuri minds a rack of
 * bright woven textiles, and Kito, Jabari and Ziggy go shopping with a big basket of mangoes.
 * The safari jeep and a canvas tent wait nearby as the big sun goes down.
 * Practises patterns, counting (flags, mangoes), colours, left & right and position.
 */
import type { Level, Point } from '../../core/types.ts';
import { circle, defs, path, rect, sparkle, stroke, url } from '../../art/kit.ts';
import { jabari, kiko, kito, songbird, zuri, ziggy } from './characters.ts';
import type { Pattern } from './props.ts';
import {
  SV,
  basket,
  basketPoints,
  bigSun,
  bloom,
  bunting,
  duskVeil,
  farPlain,
  farTrees,
  fruit,
  grassTuft,
  haze,
  jeep,
  lantern,
  lodge,
  mountains,
  patternRect,
  pot,
  savannaDefs,
  savannaGround,
  sky,
  streakCloud,
  tallGrass,
  tent,
  textile,
} from './props.ts';

/* ------------------------------------------------------------------ layout */

const GROUND = 320;
/** Lodge: centre x, base, scale. Its roof ridge ends hold the bunting lines. */
const LODGE: [number, number, number] = [400, 372, 0.78];
const RIDGE_L: [number, number] = [LODGE[0] - 96 * LODGE[2], LODGE[1] - 264 * LODGE[2]];
const RIDGE_R: [number, number] = [LODGE[0] + 96 * LODGE[2], LODGE[1] - 264 * LODGE[2]];
/** Bunting poles at the picture edges (x, ground, top). */
const POLE_L: [number, number, number] = [24, 392, 168];
const POLE_R: [number, number, number] = [774, 384, 180];
/** Jeep (left, behind the fruit table) and tent (right, behind the textile rack). */
const JEEP: [number, number, number] = [128, 382, 0.54];
const TENT: [number, number, number] = [690, 370, 0.6];
/** Lanterns hanging from the right bunting line (t along the line). The second one can go dark. */
const LANTERN_T = [0.3, 0.72];
/** Fruit table: left x, right x, top. */
const TABLE: [number, number, number] = [26, 206, 420];
/** Textile rack: left post, right post, crossbar y; cloth centres. */
const RACK: [number, number, number] = [520, 686, 396];
const CLOTHS = [550, 604, 658];
/** Big basket of mangoes on the ground. */
const MANGO: [number, number, number] = [212, 590, 1.25];
const KITO: [number, number, number] = [362, 590, 0.9];
const ZURI: [number, number, number] = [728, 596, 0.78];

const bez = (p0: [number, number], p1: [number, number], sag: number, t: number): [number, number] => {
  const mx = (p0[0] + p1[0]) / 2;
  const my = (p0[1] + p1[1]) / 2 + sag * 2;
  return [(1 - t) * (1 - t) * p0[0] + 2 * t * (1 - t) * mx + t * t * p1[0], (1 - t) * (1 - t) * p0[1] + 2 * t * (1 - t) * my + t * t * p1[1]];
};
const LINE_A: [[number, number], [number, number], number] = [[POLE_L[0], POLE_L[2]], RIDGE_L, 22];
const LINE_B: [[number, number], [number, number], number] = [RIDGE_R, [POLE_R[0], POLE_R[2]], 18];
const lanternAt = (i: number): [number, number] => bez(LINE_B[0], LINE_B[1], LINE_B[2], LANTERN_T[i]);
const LAMP = lanternAt(1);

/** Flag points of bunting line A (centre of each pennant). */
function flagPts(count: number): Point[] {
  const [p0, p1, sag] = LINE_A;
  return Array.from({ length: count }, (_, i) => {
    const [x, y] = bez(p0, p1, sag, (i + 0.5) / count);
    return [x, y + 10] as Point;
  });
}
const mangoPts = (count: number): Point[] => basketPoints(MANGO[0], MANGO[1], MANGO[2], { count }).map(([x, y]) => [x, y] as Point);

/* ------------------------------------------------------------------ local helpers */

/** A wooden bunting pole from the ground up to `top`. */
function pole(x: number, base: number, top: number): string {
  return rect(x - 5, top, 10, base - top, 4, url('svWood'), stroke(SV.woodLine, 3)) + circle(x, top - 2, 6, SV.woodDeep, stroke(SV.woodLine, 2.6));
}

/** The fruit table: a wooden top with a patterned cloth hanging down the front. */
function fruitTable(x0: number, x1: number, top: number, pattern: Pattern): string {
  let s = '';
  for (const lx of [x0 + 10, x1 - 18]) s += rect(lx, top, 8, 52, 3, SV.woodDeep, stroke(SV.woodLine, 2.6));
  s += rect(x0 - 6, top - 8, x1 - x0 + 12, 12, 4, url('svWood'), stroke(SV.woodLine, 3));
  s += patternRect(x0, top + 4, x1 - x0, 40, pattern, ['#FFF1D6', SV.coral, SV.teal], { rx: 3 });
  let hem = `M${x0} ${top + 44}`;
  const k = 9;
  const w = (x1 - x0) / k;
  for (let i = 0; i < k; i++) hem += `q${w / 2} 10 ${w} 0`;
  s += path(hem, SV.marigold, stroke('#C98A3E', 2.4));
  return s;
}

/** A wooden rack with three woven textiles hanging from its crossbar. */
function textileRack(middle: Pattern): string {
  const [x0, x1, y] = RACK;
  let s = '';
  for (const px of [x0, x1]) s += rect(px - 5, y - 8, 10, 104, 4, url('svWood'), stroke(SV.woodLine, 3));
  const cloths: Array<[Pattern, string[]]> = [
    ['stripes', ['#FFE3B8', SV.violet, SV.coral]],
    [middle, ['#FFF1D6', SV.teal, SV.marigold]],
    ['triangles', ['#FFE3EC', SV.pink, SV.sky]],
  ];
  CLOTHS.forEach((cx, i) => (s += textile(cx, y + 2, 50, 80, { pattern: cloths[i][0], colors: cloths[i][1], rod: false })));
  s += path(`M${x0 - 10} ${y}H${x1 + 10}`, 'none', stroke(SV.woodLine, 9)) + path(`M${x0 - 10} ${y}H${x1 + 10}`, 'none', stroke(SV.wood, 5));
  return s;
}

/* ------------------------------------------------------------------ level */

export const level9: Level = {
  id: 'sa-9',
  title: 'Lodge Market Day',
  findCount: 6,
  bigCount: 9,
  differences: [
    {
      id: 'jeep',
      kind: 'direction',
      theme: 'left-right',
      hit: { type: 'rect', x: 28, y: 252, w: 198, h: 136 },
      label: 'Jeep faces left or right?',
      say: 'The jeep faces this way… and that way!',
    },
    {
      id: 'tent',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'rect', x: 606, y: 292, w: 170, h: 78 },
      label: 'Cream or pink tent?',
      say: 'The tent is creamy white… and pretty pink!',
    },
    {
      id: 'textile',
      kind: 'pattern',
      theme: 'patterns',
      hit: { type: 'rect', x: CLOTHS[1] - 30, y: 394, w: 60, h: 96 },
      label: 'Zigzags or checks?',
      say: 'The cloth has zigzags… and checks!',
    },
    {
      id: 'bunting',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 20, y: 156, w: 312, h: 68 },
      label: '5 flags and 6 flags',
      say: 'Five little flags… and six little flags!',
      count: { a: flagPts(5), b: flagPts(6) },
    },
    {
      id: 'neck',
      kind: 'position',
      theme: 'position',
      hit: { type: 'ellipse', cx: 720, cy: 458, rx: 60, ry: 78 },
      label: 'Straight or tilted neck?',
      say: 'Zuri stands up straight… and tilts her long neck!',
    },
    {
      id: 'lantern',
      kind: 'remove',
      theme: 'memory',
      hit: { type: 'circle', cx: LAMP[0], cy: LAMP[1] + 40, r: 50 },
      label: 'Lantern on or off?',
      say: 'The lantern glows… and now it is dark!',
    },
    // big-kid extras
    {
      id: 'mangoes',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'ellipse', cx: MANGO[0] + 2, cy: 535, rx: 80, ry: 50 },
      label: '3 mangoes and 4 mangoes',
      say: 'Three mangoes… and four mangoes!',
      count: { a: mangoPts(3), b: mangoPts(4) },
    },
    {
      id: 'cloth',
      kind: 'pattern',
      theme: 'patterns',
      hit: { type: 'rect', x: TABLE[0], y: TABLE[2] - 2, w: TABLE[1] - TABLE[0], h: 56 },
      label: 'Stripes or dots?',
      say: 'The tablecloth has stripes… and dots!',
    },
    {
      id: 'hat',
      kind: 'add',
      theme: 'memory',
      hit: { type: 'ellipse', cx: KITO[0], cy: 424, rx: 62, ry: 32 },
      label: 'Hat or no hat?',
      say: 'Kito wears his sun hat… and now he has no hat!',
    },
    {
      id: 'bird',
      kind: 'add',
      theme: 'nature',
      hit: { type: 'circle', cx: LODGE[0], cy: 142, r: 32 },
      label: 'Bird or no bird?',
      say: 'A little bird sits on the lodge roof!',
    },
  ],
  draw(c) {
    let s = defs(savannaDefs());

    /* ---------------- golden-hour sky */
    s += sky('sunset');
    s += streakCloud(150, 70, 170, { color: '#FFE3EE', shade: '#F6B4CF' }) + streakCloud(560, 52, 150, { color: '#FFE3EE', shade: '#F6B4CF' }) + streakCloud(420, 118, 90, { color: '#FFEBD8', shade: '#F7C0B4', opacity: 0.9 });
    s += bigSun(574, 300, 58, { bands: 3 });
    s += path('M232 108q7 -7 14 0q7 -7 14 0M262 92q6 -6 12 0q6 -6 12 0M640 112q6 -6 12 0q6 -6 12 0', 'none', { ...stroke('#9A6A8E', 2.6), opacity: 0.8 });
    s += mountains(306, { time: 'sunset', height: 60, seed: 9, peaks: 4 });
    s += farPlain(296, GROUND + 8, { time: 'sunset' });
    s += farTrees(23, 5, 304, { time: 'sunset', s: 0.85 });
    s += haze(312, { h: 44, opacity: 0.5 });
    s += savannaGround(GROUND, { time: 'sunset', seed: 17, wave: 6, marks: 20 });

    /* ---------------- the lodge, tent and jeep */
    s += pole(POLE_L[0], POLE_L[1], POLE_L[2]) + pole(POLE_R[0], POLE_R[1], POLE_R[2]);
    s += lodge(LODGE[0], LODGE[1], LODGE[2], { lit: true, windows: 2, baskets: 2, bunting: false, curtain: 'diamonds', curtainColors: ['#FFE3B8', SV.violet, SV.teal], band: 'zigzag' });
    if (c.on('bird')) s += songbird(LODGE[0] + 4, RIDGE_L[1] - 2, 1.15, { color: SV.birds[0] });
    s += tent(TENT[0], TENT[1], TENT[2], { color: c.pick('tent', '#F7E6C8', '#FFB9CF'), trim: SV.teal, lit: true });
    s += jeep(JEEP[0], JEEP[1], JEEP[2], { color: SV.coral, decal: 'zigzag', decalColors: [SV.coral, '#FFFFFF', SV.marigold], luggage: 2, flip: c.on('jeep') });

    /* ---------------- bunting and lanterns */
    s += bunting(LINE_A[0][0], LINE_A[0][1], LINE_A[1][0], LINE_A[1][1], { flags: c.pick('bunting', 5, 6), sag: LINE_A[2], size: 22, colors: [SV.marigold, SV.teal, SV.pink, SV.violet, SV.coral, SV.sky] });
    s += bunting(LINE_B[0][0], LINE_B[0][1], LINE_B[1][0], LINE_B[1][1], { flags: 7, sag: LINE_B[2], size: 18, colors: [SV.sky, SV.coral, SV.mint, SV.marigold] });
    LANTERN_T.forEach((_, i) => {
      const [lx, ly] = lanternAt(i);
      s += lantern(lx, ly, 1.05, { lit: !(i === 1 && c.on('lantern')), color: i ? SV.coral : SV.marigold });
    });

    /* ---------------- Kiko's fruit table */
    s += kiko(116, TABLE[2] + 8, { s: 0.66, pose: 'wave', mood: 'joy', shadow: false, scarf: SV.teal });
    s += fruitTable(TABLE[0], TABLE[1], TABLE[2], c.pick('cloth', 'stripes', 'dots'));
    s += basket(58, TABLE[2] - 4, 0.48, { fill: 'oranges', count: 3, band: SV.teal, pattern: 'dots' });
    s += basket(116, TABLE[2] - 4, 0.48, { fill: 'bananas', count: 2, band: SV.violet, pattern: 'zigzag' });
    s += basket(172, TABLE[2] - 4, 0.48, { fill: 'mangoes', count: 3, band: SV.coral, pattern: 'diamonds' });

    /* ---------------- Zuri's textile rack */
    s += textileRack(c.pick('textile', 'zigzag', 'checks'));
    s += zuri(ZURI[0], ZURI[1], { s: ZURI[2], flip: true, neck: c.pick('neck', 'straight', 'tilt'), mood: 'happy', look: -1, scarf: SV.violet });

    /* ---------------- the shoppers */
    s += ziggy(566, 590, { s: 0.72, pose: 'wave', mood: 'joy', bag: SV.marigold, stripes: 4 });
    s += jabari(470, 592, { s: 0.74, pose: 'hold', mood: 'happy', holding: fruit(0, -56, 18, 'melon') });
    s += kito(KITO[0], KITO[1], { s: KITO[2], pose: 'wave', mood: 'joy', trunk: 'up', bag: SV.teal, hat: c.on('hat') ? false : '#F2DDAE' });
    s += basket(MANGO[0], MANGO[1], MANGO[2], { fill: 'mangoes', count: c.pick('mangoes', 3, 4), shape: 'bowl', band: SV.coral, band2: SV.teal, pattern: 'diamonds' });

    /* ---------------- foreground */
    s += pot(50, 572, 0.72, { pattern: 'zigzag', bandColors: ['#FFD9C6', '#FFFFFF', SV.teal] }) + pot(100, 588, 0.56, { color: '#E9B6E0', pattern: 'dots', bandColors: ['#F7DDF2', '#FFFFFF', SV.coral], plant: SV.leafDeep });
    s += tallGrass(-10, 30, 606, { h: 54, seed: 5 }) + tallGrass(660, 700, 606, { h: 46, seed: 3 });
    s += grassTuft(296, 600, 0.6) + bloom(40, 596, 0.8, SV.pink) + bloom(640, 598, 0.7, '#FFFFFF', { kind: 'star' });
    s += sparkle(330, 230, 7, '#FFF6D8') + sparkle(520, 206, 6, '#FFF6D8');
    s += duskVeil({ opacity: 0.08 });
    return s;
  },
  sticker: {
    id: 'st-sa-9',
    name: 'Market Day Kito',
    draw: () =>
      defs(savannaDefs()) +
      circle(100, 106, 86, '#FFE6D2', { opacity: 0.9 }) +
      bunting(18, 40, 182, 40, { flags: 6, sag: 10, size: 18 }) +
      kito(92, 192, { s: 0.74, pose: 'wave', mood: 'joy', trunk: 'up', hat: '#F2DDAE', shadow: false }) +
      basket(150, 194, 0.56, { fill: 'mangoes', count: 3, band: SV.coral, pattern: 'diamonds' }) +
      sparkle(170, 76, 7) +
      sparkle(26, 92, 6),
  },
};
