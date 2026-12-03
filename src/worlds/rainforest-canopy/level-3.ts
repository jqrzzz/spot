/**
 * Level 3 — Waterfall Splash Pool.
 * A tall waterfall tumbles off a mossy cliff into a cool green pool, throwing up a mist with a
 * rainbow in it. Bongo the capybara paddles happily through the lily pads, Pepper the tree frog
 * sits on a giant lily pad under a leaf umbrella (the splashes!), and Mango the toucan watches
 * from his favourite rock. Lilies bloom, a fish leaps and a dragonfly zips over the water.
 * Practises weather, counting, matching, colour order (sequences), size and nature.
 */
import type { Level, Point } from '../../core/types.ts';
import { P, circle, darken, defs, ellipse, g, lighten, linear, n, path, rainbow, rect, sparkle, stroke, url } from '../../art/kit.ts';
import { MANGO_BEAK, bongo, fishGroup, mango, pepper, riverFish } from './characters.ts';
import {
  J,
  bigLeaf,
  blossom,
  bromeliad,
  farCanopy,
  fern,
  grassTuft,
  heliconia,
  jungleDefs,
  jungleSky,
  jungleTree,
  leafCanopy,
  lilyPad,
  mist,
  monstera,
  mountains,
  place,
  ripples,
  rock,
  sun,
  vine,
  waterLily,
  waterfall,
} from './props.ts';

/* ------------------------------------------------------------------ layout */

/** Where the pool's surface starts (the foot of the cliff). */
const WATER = 344;
/** The waterfall: foot x, foot y, width, drop. */
const FALL: [number, number, number, number] = [404, 346, 104, 214];
/** The rainbow in the spray: centre x, ground y, outer radius, band width. */
const BOW: [number, number, number, number] = [450, 354, 98, 10];
/** Mango's rock and Mango standing on it. */
const ROCK: [number, number, number, number] = [136, 462, 132, 78];
const MANGO_S = 1;
/** Bongo paddling (waterline under his chin), scale. */
const BONGO: [number, number, number] = [268, 488, 1.08];
/** Where the little bird or the mango sits on Bongo's head. */
const TOPPER: Point = [286, 378];
/** Pepper's giant lily pad and Pepper sitting on it. */
const PAD: [number, number, number] = [634, 478, 70];
const PEPPER_S = 0.74;
/** Pepper's waving hand (local 'wave' pose hand), where she holds the leaf umbrella. */
const HAND: Point = [PAD[0] + 68 * PEPPER_S, PAD[1] - 4 - 98 * PEPPER_S];
/** The row of lily pads at the front; flowers bloom on the first two (and the third in the changed picture). */
const FRONT: Array<[number, number, number]> = [
  [268, 556, 38],
  [376, 548, 42],
  [494, 556, 44],
];
const LILY_S = 1.6;
const lilyPts = (count: number): Point[] => FRONT.slice(0, count).map(([x, y, r]) => [x + r * 0.3, y - r * 0.08 - 12] as Point);
/** The giant rimmed lily pad on the right that may be big or small. */
const GIANT: [number, number] = [712, 548];
/** The dragonfly over the water near the left bank. */
const DRAGON: [number, number, number] = [132, 538, 1];

/* ------------------------------------------------------------------ local helpers */

/** The pool: a calm green-teal surface from the cliff foot to the bottom, with soft ripple glints. */
function poolWater(): string {
  let s = rect(-10, WATER, 820, 610 - WATER, 0, url('l3Pool'));
  s += path(`M-10 ${WATER}H810`, 'none', { ...stroke('#FFFFFF', 4), opacity: 0.6 });
  for (const [x, y, w] of [
    [60, 380, 40],
    [230, 400, 34],
    [520, 420, 30],
    [700, 448, 36],
    [120, 560, 30],
    [610, 590, 26],
    [470, 470, 28],
    [760, 600, 30],
  ] as Array<[number, number, number]>)
    s += path(`M${n(x - w / 2)} ${n(y)}q${n(w / 2)} -6 ${n(w)} 0`, 'none', { ...stroke('#FFFFFF', 3), opacity: 0.65 });
  return s;
}

/** A grassy bank sloping into the pool from one side (side -1 = left, 1 = right). */
function bank(side: 1 | -1, top: number, reach: number): string {
  const x0 = side < 0 ? -10 : 810;
  const d =
    side < 0
      ? `M${x0} ${top}C${reach * 0.5} ${top - 6} ${reach} ${top + 30} ${reach} ${top + 70}C${reach + 10} ${top + 140} ${reach * 0.5} ${top + 200} ${reach * 0.3} 610H${x0}Z`
      : `M${x0} ${top}C${800 - reach * 0.5} ${top - 6} ${800 - reach} ${top + 30} ${800 - reach} ${top + 70}C${800 - reach - 10} ${top + 140} ${800 - reach * 0.5} ${top + 200} ${800 - reach * 0.3} 610H${x0}Z`;
  return path(d, url('rnGround'), stroke('#6FB87C', 4)) + path(d, 'none', { ...stroke('#FFFFFF', 6), opacity: 0.25, transform: `translate(${side * -6} 4)` });
}

/** A cute dragonfly centred on its body, facing right (≈ 84 wide × 56 tall at s = 1). */
function dragonfly(x: number, y: number, s: number, color: string = J.teal): string {
  const ln = darken(color, 0.44);
  const wing = (rot: number, len: number): string =>
    ellipse(0, -len / 2, 7, len / 2, '#F4FFFF', { ...stroke('#8FBFD6', 2.2), opacity: 0.9, transform: `rotate(${rot})` }) + path(`M0 -4L0 ${-len + 6}`, 'none', { ...stroke('#FFFFFF', 2), opacity: 0.8, transform: `rotate(${rot})` });
  let a = g(wing(-62, 40) + wing(-104, 38), { transform: 'translate(4 -2)' }) + g(wing(-70, 36) + wing(-112, 34), { transform: 'translate(-6 -2)' });
  a += path('M-6 0L-44 4', 'none', stroke(ln, 8)) + path('M-6 0L-44 4', 'none', stroke(color, 4.4));
  for (const t of [-14, -22, -30, -38]) a += path(`M${t} -2.6L${t} 4.6`, 'none', { ...stroke(ln, 1.6), opacity: 0.6 });
  a += ellipse(2, 0, 11, 7, color, stroke(ln, 2.6));
  a += circle(17, -2, 9.5, lighten(color, 0.15), stroke(ln, 2.6));
  a += circle(20, -6, 4.4, '#FFFFFF', stroke(ln, 1.6)) + circle(21, -6, 2.4, P.ink) + circle(21.8, -6.8, 0.8, '#FFFFFF');
  a += path('M14 3Q18 6 22 3', 'none', stroke(P.ink, 1.6)) + ellipse(12, 2, 2.6, 1.6, P.blush, { opacity: 0.6 });
  return place(a, x, y, s);
}

/** Soft white spray clouds at the foot of the waterfall. */
function spray(x: number, y: number): string {
  let s = '';
  for (const [dx, dy, r, op] of [
    [-70, -6, 26, 0.55],
    [-36, -18, 30, 0.6],
    [6, -24, 32, 0.6],
    [48, -16, 28, 0.55],
    [80, -4, 22, 0.5],
    [-10, 2, 40, 0.45],
  ] as Array<[number, number, number, number]>)
    s += circle(x + dx, y + dy, r, '#FFFFFF', { opacity: op });
  return s;
}

/* ------------------------------------------------------------------ level */

export const level3: Level = {
  id: 'ra-3',
  title: 'Waterfall Splash Pool',
  findCount: 4,
  bigCount: 6,
  differences: [
    {
      id: 'rainbow',
      kind: 'remove',
      theme: 'weather',
      hit: { type: 'rect', x: 344, y: 248, w: 212, h: 114 },
      label: 'Rainbow or no rainbow?',
      say: 'A rainbow sparkles in the waterfall mist!',
    },
    {
      id: 'umbrella',
      kind: 'add',
      theme: 'weather',
      hit: { type: 'circle', cx: HAND[0] - 32, cy: HAND[1] - 52, r: 64 },
      label: 'Leaf umbrella or no umbrella?',
      say: 'Pepper keeps dry under a big leaf umbrella!',
    },
    {
      id: 'lilies',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 226, y: 508, w: 320, h: 64 },
      label: '2 water lilies and 3 lilies',
      say: 'Two water lilies… and three water lilies!',
      count: { a: lilyPts(2), b: lilyPts(3) },
    },
    {
      id: 'topper',
      kind: 'shape',
      theme: 'matching',
      hit: { type: 'circle', cx: TOPPER[0], cy: TOPPER[1], r: 44 },
      label: 'A bird or a mango on Bongo?',
      say: 'A little bird rides on Bongo… and a juicy mango!',
    },
    {
      id: 'beak',
      kind: 'pattern',
      theme: 'sequences',
      hit: { type: 'rect', x: 148, y: 250, w: 116, h: 70 },
      label: 'Orange tip or green tip?',
      say: "Mango's beak goes green, yellow, orange… and yellow, orange, green!",
    },
    {
      id: 'giant',
      kind: 'size',
      theme: 'size',
      hit: { type: 'ellipse', cx: GIANT[0], cy: GIANT[1], rx: 66, ry: 34 },
      label: 'Big lily pad or small pad?',
      say: 'A giant lily pad… and a little one!',
    },
    // replay extra
    {
      id: 'dragonfly',
      kind: 'add',
      theme: 'nature',
      hit: { type: 'circle', cx: DRAGON[0], cy: DRAGON[1] - 4, r: 44 },
      label: 'Dragonfly or no dragonfly?',
      say: 'A little dragonfly zips over the water!',
    },
  ],
  draw(c) {
    let s = defs(
      jungleDefs(),
      linear('l3Pool', [
        [0, '#C6F2EA'],
        [0.35, '#A2E2E0'],
        [1, '#7FCAD8'],
      ]),
    );

    /* sky, far mountains and canopy behind the cliff */
    s += jungleSky();
    s += sun(600, 84, 26, 'happy');
    s += mountains(250, { peaks: 4, height: 130, seed: 9 });
    s += mist(246, { h: 50, opacity: 0.9 });
    s += farCanopy(290, { depth: 0, height: 44, emergents: 2, seed: 4 });
    s += farCanopy(330, { depth: 1, height: 36, size: 38, seed: 17 });

    /* the pool, the cliff and the falling water */
    s += poolWater();
    const [fx, fy, fw, fh] = FALL;
    s += waterfall(fx, fy, fw, fh, { pool: false, mist: true, plants: true });
    s += rock(fx - 150, fy + 14, 70, 40, { moss: J.moss }) + rock(fx + 160, fy + 16, 60, 34, { moss: J.moss, flowers: J.orchid });
    s += spray(fx, fy + 6);
    if (!c.on('rainbow')) s += rainbow(BOW[0], BOW[1], BOW[2], BOW[3], P.rainbow, 0.78);
    s += ripples(fx, fy + 30, 1.4, 3);

    /* a leaping fish, and two more gliding under the surface */
    s += riverFish(520, 414, 0.7, { color: J.coral, jump: true, flip: false });
    s += g(fishGroup(470, 470, { count: 2, s: 0.56, flip: true, colors: [J.lemon, J.lilac] }), { opacity: 0.5 });

    /* the banks and the big framing trees */
    s += bank(-1, 368, 180);
    s += bank(1, 380, 104);
    s += jungleTree(30, 400, 420, { w: 250, vines: 2, seed: 12 });
    s += jungleTree(778, 404, 430, { w: 250, vines: 2, seed: 5, leaf: '#6CC995', fruit: J.mango, fruits: 3 });
    s += vine(300, 120, 120, { seed: 3, leaves: 4, flowers: J.orchid, thick: 5 });
    s += vine(520, 122, 96, { seed: 8, leaves: 3, thick: 5 });

    /* left bank: Mango's rock and plants */
    s += monstera(38, 470, 0.5, { leaves: 4 });
    const [rx, ry, rw, rh] = ROCK;
    s += rock(rx, ry, rw, rh, { moss: J.moss, flowers: J.lemon });
    s += mango(rx + 6, ry - rh + 12, { s: MANGO_S, pose: 'stand', mood: 'happy', look: 1, beak: c.on('beak') ? [MANGO_BEAK[1], MANGO_BEAK[2], MANGO_BEAK[0]] : MANGO_BEAK });

    /* right bank plants */
    s += heliconia(758, 474, 0.62, { bracts: 5 });
    s += bromeliad(724, 426, 0.46, { flower: J.orchid });

    /* Bongo paddling with a friend on his head */
    s += ripples(BONGO[0] - 10, BONGO[1] + 10, 1.6, 2);
    s += bongo(BONGO[0], BONGO[1], { s: BONGO[2], pose: 'swim', mood: 'calm', onHead: c.on('topper') ? 'fruit' : 'bird', topper: c.on('topper') ? undefined : J.blue });

    /* Pepper on her giant lily pad */
    const [px, py, pr] = PAD;
    s += lilyPad(px, py, pr, { rim: true });
    s += pepper(px, py - 4, { s: PEPPER_S, pose: 'wave', mood: 'joy' });
    if (!c.on('umbrella')) {
      const [hx, hy] = HAND;
      s += path(`M${n(hx)} ${n(hy + 4)}L${n(hx - 6)} ${n(hy - 62)}`, 'none', stroke(J.leafLine, 5)) + path(`M${n(hx)} ${n(hy + 4)}L${n(hx - 6)} ${n(hy - 62)}`, 'none', stroke('#A6D88A', 2.4));
      s += bigLeaf(hx - 6, hy - 56, 0.72, { kind: 'heart', color: J.teal, rot: -98, stem: 6 });
      s += circle(hx, hy, 6.4, '#9BE39A', stroke(darken('#9BE39A', 0.45), 2.4));
    }

    /* the lily pads at the front */
    FRONT.forEach(([x, y, r], i) => {
      s += lilyPad(x, y, r);
      if (i < (c.on('lilies') ? 3 : 2)) s += waterLily(x + r * 0.3, y - r * 0.08, LILY_S, [J.lemon, J.lilac, J.orchid][i]);
    });
    s += lilyPad(GIANT[0], GIANT[1], c.pick('giant', 52, 34), { rim: true });
    s += lilyPad(70, 590, 34, { flower: J.orchid });

    /* the dragonfly */
    if (c.on('dragonfly')) s += dragonfly(DRAGON[0], DRAGON[1], DRAGON[2]);

    /* leafy frame and sparkles */
    s += leafCanopy({ depth: 64, seed: 21, vines: 0 });
    s += fern(20, 612, 0.56, { color: J.leafDeep }) + bigLeaf(800, 612, 0.7, { kind: 'monstera', color: J.leafDeep, rot: -40 });
    s += sparkle(560, 300, 7) + sparkle(250, 330, 6) + sparkle(610, 556, 6) + sparkle(200, 470, 5);
    s += blossom(196, 380, 6, J.orchid);
    s += grassTuft(190, 392, 0.6) + grassTuft(700, 470, 0.6, { flip: true }) + grassTuft(160, 600, 0.6);
    return s;
  },
  sticker: {
    id: 'st-ra-3',
    name: 'Splashy Bongo',
    draw: () =>
      defs(jungleDefs()) +
      circle(100, 104, 86, '#D8F6F2', { opacity: 0.85 }) +
      rainbow(100, 120, 78, 8, P.rainbow, 0.7) +
      ellipse(100, 150, 84, 26, '#A6E8E8', stroke('#79CBDD', 3)) +
      bongo(104, 150, { s: 0.76, pose: 'swim', mood: 'joy', onHead: 'bird', topper: J.lemon }) +
      waterLily(40, 150, 0.8, J.orchid) +
      sparkle(176, 60, 8) +
      sparkle(26, 70, 6),
  },
};
