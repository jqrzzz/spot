/**
 * Level 2 — Butterfly Clearing.
 * A sunny opening in the rainforest where the light pours down onto a soft green clearing full
 * of flowers: tall heliconias, orchid sprays on a mossy log, bromeliads and a banana plant. Dozens
 * of patterned butterflies flutter about, and Luna the jaguar cub and Pepper the tree frog leap
 * and pounce after them (gently — they only want to play). Leaf-cutter ants march past and a
 * hungry caterpillar munches a leaf.
 * Practises colours, counting, position, wing patterns, nature and left & right.
 */
import type { Level, Point } from '../../core/types.ts';
import { circle, darken, defs, ellipse, g, lighten, path, sparkle, stroke, url } from '../../art/kit.ts';
import { antTrail, butterfly, luna, pepper } from './characters.ts';
import type { WingPattern } from './characters.ts';
import {
  J,
  bananaPlant,
  bigLeaf,
  blossom,
  bromeliad,
  farCanopy,
  forestFloor,
  grassTuft,
  heliconia,
  jungleDefs,
  jungleSky,
  jungleTree,
  leafCanopy,
  leafFan,
  log,
  mist,
  mushrooms,
  orchid,
  place,
  puffOutline,
  sun,
} from './props.ts';

/* ------------------------------------------------------------------ layout */

const FLOOR = 318;
/** Pepper mid-leap (body centre), scale. */
const PEPPER: [number, number, number] = [520, 384, 0.86];
/** Luna pouncing (ground point), scale. */
const LUNA: [number, number, number] = [262, 566, 1.04];
/** The orange butterfly Luna pounces at: in the air in front of her, or landed on her head. */
const LUNA_BF_AIR: [number, number, number] = [376, 398, 14];
const LUNA_BF_HEAD: [number, number, number] = [286, 404, -8];
/** The big patterned butterfly Pepper is leaping for. */
const BIG_BF: [number, number, number] = [384, 232, 1.7];
/** The mossy log with orchids and its resting butterflies. */
const LOG: [number, number, number] = [676, 474, 190];
/** Resting butterflies on the orchid blooms: x, y, colour, wing pattern, tilt. The fourth only lands in the changed picture. */
const RESTING: Array<[number, number, string, WingPattern, number]> = [
  [640, 322, J.blue, 'spots', -16],
  [714, 312, J.mango, 'eyes', 12],
  [740, 374, J.lemon, 'stripes', 20],
  [668, 384, '#8FE3C4', 'spots', -6],
];
const RESTING_S = 0.96;
const restingPts = (count: number): Point[] => RESTING.slice(0, count).map(([x, y]) => [x, y] as Point);
/** The caterpillar on the big leaf on the left (centre), scale. */
const CAT: [number, number, number] = [112, 418, 1];
/** The ant trail along the front of the clearing. */
const ANTS = { x0: 372, x1: 548, y: 578, count: 5, s: 0.9 };

/* ------------------------------------------------------------------ local helpers */

/**
 * A big showy butterfly with bold wing markings: three big dots or three bold stripes on each
 * wing, in a deep tone of the wing colour. Centred on its body.
 */
function showyButterfly(x: number, y: number, s: number, color: string, marks: 'dots' | 'stripes', rot = 0): string {
  const mark = darken(color, 0.55);
  let m = '';
  if (marks === 'dots') m = circle(-21, -13, 5.4, mark) + circle(-9, -7, 3.2, mark) + circle(-13, 13, 4.4, mark) + circle(-22.5, -14.5, 1.6, '#FFFFFF', { opacity: 0.8 }) + circle(-14, 11.5, 1.3, '#FFFFFF', { opacity: 0.8 });
  else m = path('M-10 -14Q-12 -6 -8 0M-19 -20Q-22 -10 -18 -1M-27 -18Q-29 -11 -26 -5M-7 6Q-11 12 -8 17M-15 9Q-19 15 -15 20', 'none', stroke(mark, 3.8));
  const both = g(m) + g(m, { transform: 'scale(-1 1)' });
  return butterfly(x, y, s, { color, pattern: 'plain', rot }) + place(both, x, y, s, false, rot);
}

/** A plump little caterpillar centred on (x, y), crawling right (≈ 84 wide × 40 tall at s = 1). */
function caterpillar(x: number, y: number, s: number, o: { color?: string; spot?: string } = {}): string {
  const color = o.color ?? '#B9EB86';
  const spot = o.spot ?? J.lemon;
  const ln = darken(color, 0.44);
  let a = '';
  // body segments, tail first; they hump up in the middle like an inchworm
  const segs: Array<[number, number, number]> = [
    [-34, 6, 9],
    [-22, 0, 10.5],
    [-9, -5, 11.5],
    [5, -3, 11.5],
    [18, 2, 10.5],
  ];
  for (const [sx, sy] of segs) a += path(`M${sx - 3} ${sy + 8}l-2 7M${sx + 3} ${sy + 8}l2 7`, 'none', stroke(ln, 3));
  for (const [sx, sy, r] of segs) a += circle(sx, sy, r, color, stroke(ln, 2.8)) + circle(sx - 1, sy - r * 0.45, r * 0.3, spot);
  // head
  a += circle(32, -6, 13.5, lighten(color, 0.12), stroke(ln, 2.8));
  a += path('M26 -18Q22 -30 16 -32M36 -19Q40 -31 46 -33', 'none', stroke(ln, 2.4)) + circle(16, -32, 3, J.coral, stroke(darken(J.coral, 0.3), 1.6)) + circle(46, -33, 3, J.coral, stroke(darken(J.coral, 0.3), 1.6));
  a += circle(30, -9, 2.4, '#3D2C52') + circle(38, -9, 2.4, '#3D2C52') + circle(30.8, -9.8, 0.8, '#fff') + circle(38.8, -9.8, 0.8, '#fff');
  a += path('M30 -1Q34 2 38 -1', 'none', stroke('#3D2C52', 1.8)) + ellipse(26, -3, 3, 1.8, '#FF8FB1', { opacity: 0.6 }) + ellipse(42, -3, 3, 1.8, '#FF8FB1', { opacity: 0.6 });
  return place(a, x, y, s);
}

/** A soft, outline-free leafy bush on (x, base) for the back of the clearing (≈ 130 wide at s = 1). */
function bush(x: number, base: number, s: number, color: string): string {
  const circles: Array<[number, number, number]> = [
    [-44, -22, 26],
    [-14, -40, 32],
    [22, -36, 30],
    [48, -18, 22],
    [0, -14, 30],
  ];
  return place(puffOutline(circles, color, darken(color, 0.36), 3.4) + ellipse(-22, -52, 12, 6, lighten(color, 0.35), { opacity: 0.7, transform: 'rotate(-20 -22 -52)' }), x, base, s);
}

/** A sunny spotlight on the clearing floor and soft light shafts from the canopy gap. */
function sunlight(): string {
  let s = ellipse(410, 470, 300, 110, url('rnLight'));
  for (const [x0, w, op] of [
    [300, 90, 0.2],
    [440, 60, 0.16],
    [200, 40, 0.12],
  ] as Array<[number, number, number]>)
    s += path(`M${x0} 60L${x0 + w} 60L${x0 + w + 120} 520L${x0 + 60} 520Z`, '#FFFDE8', { opacity: op });
  return s;
}

/* ------------------------------------------------------------------ level */

export const level2: Level = {
  id: 'ra-2',
  title: 'Butterfly Clearing',
  findCount: 3,
  bigCount: 6,
  differences: [
    {
      id: 'pepper',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'ellipse', cx: PEPPER[0] - 16, cy: PEPPER[1] + 16, rx: 82, ry: 90 },
      label: 'Green frog or orange frog?',
      say: 'Pepper is green… and orange!',
    },
    {
      id: 'resting',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 606, y: 284, w: 168, h: 128 },
      label: '3 butterflies and 4 butterflies',
      say: 'Three butterflies on the orchids… and four!',
      count: { a: restingPts(3), b: restingPts(4) },
    },
    {
      id: 'luna-bf',
      kind: 'position',
      theme: 'position',
      hit: { type: 'rect', x: 246, y: 362, w: 164, h: 76 },
      label: "In the air or on Luna's head?",
      say: "The butterfly flutters in the air… and lands on Luna's head!",
    },
    {
      id: 'wings',
      kind: 'pattern',
      theme: 'patterns',
      hit: { type: 'circle', cx: BIG_BF[0], cy: BIG_BF[1], r: 60 },
      label: 'Spotty wings or stripy wings?',
      say: 'The big butterfly has spots… and stripes!',
    },
    {
      id: 'caterpillar',
      kind: 'add',
      theme: 'nature',
      hit: { type: 'circle', cx: CAT[0], cy: CAT[1] - 4, r: 54 },
      label: 'Caterpillar or no caterpillar?',
      say: 'A hungry caterpillar is munching the leaf!',
    },
    {
      id: 'ants',
      kind: 'direction',
      theme: 'left-right',
      hit: { type: 'rect', x: 350, y: 510, w: 220, h: 74 },
      label: 'Ants march left or right?',
      say: 'The ants march this way… and that way!',
    },
  ],
  draw(c) {
    let s = defs(jungleDefs());

    /* sky through the canopy gap, far trees and mist */
    s += jungleSky();
    s += sun(468, 92, 28, 'happy');
    s += farCanopy(206, { depth: 0, height: 50, emergents: 3, seed: 21 });
    s += mist(226, { h: 56, opacity: 0.9, seed: 5 });
    s += farCanopy(282, { depth: 1, height: 46, size: 44, seed: 8 });
    s += mist(300, { h: 40, opacity: 0.8, seed: 9 });

    /* the clearing floor and the sunshine on it */
    s += forestFloor(FLOOR, { seed: 14, wave: 10 });
    s += sunlight();

    /* the big framing trees */
    s += jungleTree(36, 470, 560, { w: 300, vines: 2, seed: 9 });
    s += jungleTree(772, 452, 540, { w: 290, vines: 2, seed: 3, leaf: '#6CC995' });

    /* back of the clearing: banana plant, bushes and mushrooms */
    s += bush(150, 344, 1, J.teal) + bush(300, 338, 0.9, J.leafDeep) + bush(650, 336, 0.8, J.teal);
    s += bananaPlant(560, 336, 0.5, { leaves: 5, bananas: 5 });
    s += mushrooms(420, 344, 0.7, { count: 3, color: J.coral });

    /* left: heliconia and bromeliads, the big leaf with the caterpillar */
    s += heliconia(208, 470, 0.86, { bracts: 6, color: J.coral });
    s += bigLeaf(64, 512, 0.98, { kind: 'heart', color: J.leafDeep, rot: 24, stem: 30 });
    if (c.on('caterpillar')) s += caterpillar(CAT[0], CAT[1], CAT[2]);
    else s += path('M138 402q6 -6 12 0q-6 8 -12 0Z', J.leafDeep, { opacity: 0.4 });
    s += bromeliad(330, 470, 0.6, { flower: J.orchid, stripes: true });

    /* right: the mossy log with its orchid spray and resting butterflies */
    const [lx, ly, lw] = LOG;
    s += log(lx, ly, lw, { mushrooms: 0 });
    s += orchid(628, ly - 44, 0.9, { blooms: 5, color: J.orchid });
    s += orchid(712, ly - 48, 0.74, { blooms: 4, color: J.lilac, flip: true });
    RESTING.slice(0, c.on('resting') ? 4 : 3).forEach(([x, y, col, pat, rot]) => (s += butterfly(x, y, RESTING_S, { color: col, pattern: pat, rot, open: 0.86 })));
    s += bromeliad(762, 514, 0.52, { flower: J.lemon });
    s += mushrooms(586, 516, 0.8, { count: 2, color: J.lilac });

    /* the friends */
    s += luna(LUNA[0], LUNA[1], { s: LUNA[2], pose: 'pounce', mood: 'joy', look: 1 });
    const [bx, by, br] = c.pick('luna-bf', LUNA_BF_AIR, LUNA_BF_HEAD);
    s += butterfly(bx, by, 0.86, { color: J.mango, pattern: 'eyes', rot: br });
    s += pepper(PEPPER[0], PEPPER[1], { s: PEPPER[2], pose: 'jump', mood: 'joy', look: -0.8, color: c.on('pepper') ? '#FFB27A' : undefined, spots: 5 });
    s += showyButterfly(BIG_BF[0], BIG_BF[1], BIG_BF[2], J.lilac, c.on('wings') ? 'stripes' : 'dots', -12);

    /* more butterflies fluttering all over the clearing */
    const free: Array<[number, number, number, string, WingPattern, number]> = [
      [178, 206, 0.72, J.blue, 'stripes', -18],
      [250, 300, 0.62, J.lemon, 'spots', 10],
      [560, 214, 0.7, J.coral, 'spots', 16],
      [660, 168, 0.6, J.mango, 'stripes', -10],
      [96, 300, 0.6, J.orchid, 'eyes', 8],
      [470, 300, 0.56, '#9FE3C8', 'stripes', -20],
      [742, 250, 0.58, J.blue, 'eyes', 12],
    ];
    for (const [x, y, sc, col, pat, rot] of free) s += butterfly(x, y, sc, { color: col, pattern: pat, rot });

    /* the leaf-cutter ants marching across the front */
    const ants = c.on('ants') ? [ANTS.x1, ANTS.x0] : [ANTS.x0, ANTS.x1];
    s += antTrail(ants[0], ANTS.y, ants[1], ANTS.y, ANTS.count, { s: ANTS.s, leaves: [J.leaf, J.orchid, J.lime, J.lemon, J.leafDeep] });

    /* front plants and framing */
    s += leafCanopy({ depth: 66, seed: 13, vines: 2 });
    s += leafFan(-10, 612, 0.66, { from: 14, to: 80, count: 4, seed: 8 });
    s += leafFan(810, 612, 0.66, { from: -80, to: -14, count: 4, seed: 2 });
    s += grassTuft(300, 598, 0.7) + grassTuft(620, 596, 0.7, { flip: true }) + grassTuft(470, 520, 0.6);
    for (const [x, y, col] of [
      [190, 560, J.orchid],
      [214, 574, J.lemon],
      [596, 560, J.lilac],
      [640, 572, J.orchid],
      [436, 512, J.lemon],
    ] as Array<[number, number, string]>)
      s += blossom(x, y, 7, col);
    s += sparkle(330, 150, 7) + sparkle(610, 270, 6) + sparkle(130, 420, 6) + sparkle(470, 450, 5);
    return s;
  },
  sticker: {
    id: 'st-ra-2',
    name: 'Flutterby Luna',
    draw: () =>
      defs(jungleDefs()) +
      circle(100, 104, 86, '#FFF1D6', { opacity: 0.85 }) +
      bigLeaf(40, 190, 0.7, { kind: 'monstera', color: J.leafDeep, rot: -40 }) +
      heliconia(162, 192, 0.5, { bracts: 4, leaves: false }) +
      luna(92, 186, { s: 0.88, pose: 'cheer', mood: 'love', look: 0.6 }) +
      showyButterfly(150, 58, 1.1, J.lilac, 'dots', 14) +
      butterfly(38, 70, 0.7, { color: J.blue, pattern: 'stripes', rot: -16 }) +
      sparkle(176, 120, 7) +
      sparkle(24, 130, 6),
  },
};
