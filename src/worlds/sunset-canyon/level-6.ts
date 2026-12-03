/**
 * Level 6 — Prairie Dog Town.
 * A busy green meadow full of sandy burrows below the far mesas. Dusty's whole family pops up
 * everywhere: Dusty waves from the big burrow in his cowboy hat, his little brothers and sisters
 * peek out in a row, one pup munches a flower, one naps in the sunshine and the lookout stands
 * tall on the hill keeping watch. Jackrabbits rest by the ranch fence, the windpump creaks round,
 * sunflowers nod by the fence and Hoot the burrowing owl visits her neighbours.
 */
import type { Level, Point } from '../../core/types.ts';
import { darken, defs, ellipse, g, lighten, n, path, polar, range, rect, shine, sparkle, stroke, url } from '../../art/kit.ts';
import { butterflies, dusty, hoot, jackrabbitPoints, jackrabbits, quailFamily } from './characters.ts';
import { S, blossom, canyonDefs, cloud, desertFlower, desertGround, dshadow, farMesas, flowerPatch, grassTuft, pebbles, sandHill, sky, sun, windPump } from './props.ts';

/* ------------------------------------------------------------------ layout */

const MEADOW = 300;

/** Ranch fence along the back: posts, base, height; one top-rail section falls off in the changed picture. */
const FENCE_BASE = 338;
const FENCE_H = 56;
const POSTS = range(8).map((i) => 160 + i * 88);
const MISSING_SEG = 5; // between the posts at x 600 and 688
const RAIL_Y = [FENCE_BASE - FENCE_H * 0.3, FENCE_BASE - FENCE_H * 0.8];

/** The sunflower that grows tall or stays short (x, ground, heights). */
const FLOWER: [number, number] = [74, 340];
const FLOWER_H: [number, number] = [160, 98];

/** Jackrabbits hopping along in front of the fence. */
const HARES = { x: 290, y: 352, s: 0.64, spacing: 100, pose: 'sit' as const };

/** The lookout on his hill. */
const LOOKOUT: [number, number, number] = [400, 374, 0.82];

/** The napping pup and his zzz. */
const NAPPER: [number, number, number] = [532, 452, 0.85];

/** Hoot visiting by the burrow on the right. */
const HOOT: [number, number, number] = [710, 480, 0.8];

/** Dusty in the big burrow at the front. */
const DUSTY: [number, number, number] = [150, 574, 1.2];

/** The row of little pups (the last only pops up in the changed picture). */
const PUP_XS = [330, 398, 466];
const PUP_EXTRA = 534;
const PUP_BASE = 568;
const PUP_S = 0.6;
const PUP_LOOK: Array<{ fur: string; mood: 'joy' | 'happy' | 'wink' | 'silly'; flower: string | false }> = [
  { fur: '#E6BE8E', mood: 'joy', flower: '#FF8FB1' },
  { fur: '#E9C49A', mood: 'happy', flower: false },
  { fur: '#E2B686', mood: 'wink', flower: '#FFD45C' },
  { fur: '#EBC8A0', mood: 'silly', flower: '#B79BFF' },
];
const pupPts = (xs: number[]): Point[] => xs.map((x) => [x, n(PUP_BASE - 104 * PUP_S)] as Point);

/* ------------------------------------------------------------------ local helpers */

/** Green prairie meadow rolling down from the fence to the front of the picture. */
function meadow(): string {
  let s = path(`M-10 ${MEADOW + 8}Q200 ${MEADOW - 8} 400 ${MEADOW + 4}T810 ${MEADOW}V610H-10Z`, '#D3EAB4', stroke('#A9D296', 4));
  s += path('M-10 420Q180 396 380 412T810 404V610H-10Z', '#DDF0C2');
  s += path('M-10 520Q220 500 420 514T810 508V610H-10Z', '#E6F5CC');
  // soft grass strokes
  const marks: Array<[number, number]> = [
    [40, 360],
    [250, 330],
    [520, 350],
    [640, 410],
    [770, 470],
    [300, 450],
    [60, 470],
    [600, 540],
    [250, 560],
    [740, 580],
  ];
  for (const [x, y] of marks) s += path(`M${x} ${y}q14 -6 28 0`, 'none', { ...stroke('#A9D296', 3), opacity: 0.7 });
  return s;
}

/** An empty prairie-dog burrow: a sandy mound with a dark hole (same shape as Dusty's burrow). */
function burrow(x: number, base: number, s: number): string {
  let a = dshadow(0, 0, 66, 8, 0.2) + ellipse(0, -40, 36, 10, darken(S.sandDeep, 0.5));
  a += path('M-66 2C-62 -26 -44 -40 -32 -42Q0 -30 32 -42C44 -40 62 -26 66 2Z', url('snSand'), stroke(S.sandLine, 4));
  a += path('M-48 -16q6 -4 12 0M30 -12q6 -4 12 0', 'none', { ...stroke(S.sandLine, 2.4), opacity: 0.6 });
  return g(a, { transform: `translate(${n(x)} ${n(base)}) scale(${n(s)})` });
}

/** Ranch fence with split rails; with `broken` one top rail lies fallen in the grass. */
function fence(broken: boolean): string {
  const c = S.wood;
  const ln = darken(c, 0.42);
  let s = '';
  RAIL_Y.forEach((yy, r) => {
    const xs = [...POSTS, 820];
    for (let j = 0; j < xs.length - 1; j++) {
      if (broken && r === 1 && j === MISSING_SEG) continue;
      const d = `M${xs[j] - 4} ${n(yy + j * 0.3)}L${xs[j + 1] + 4} ${n(yy + (j + 1) * 0.3)}`;
      s += path(d, 'none', stroke(ln, 14)) + path(d, 'none', stroke(r ? lighten(c, 0.1) : c, 8.5));
    }
  });
  if (broken) {
    const x0 = POSTS[MISSING_SEG] + 6;
    const d = `M${x0} ${FENCE_BASE + 4}L${x0 + 78} ${FENCE_BASE - 6}`;
    s += path(d, 'none', stroke(ln, 14)) + path(d, 'none', stroke(lighten(c, 0.1), 8.5));
  }
  for (const px of POSTS) s += dshadow(px, FENCE_BASE, 12, 3, 0.18) + rect(px - 7, FENCE_BASE - FENCE_H - 4, 14, FENCE_H + 6, 5, c, stroke(ln, 3)) + ellipse(px, FENCE_BASE - FENCE_H - 3, 6, 2.6, lighten(c, 0.3), stroke(ln, 1.8));
  return s;
}

/** A nodding sunflower on (x, base), `h` tall, with a shy smile. */
function sunflower(x: number, base: number, h: number): string {
  const stemC = '#8CCB8E';
  const sl = darken(stemC, 0.42);
  const hx = x + 6;
  const hy = base - h;
  const stem = `M${x} ${base}Q${x - 8} ${n(base - h * 0.5)} ${hx} ${n(hy + 18)}`;
  let a = dshadow(x, base, 18, 4, 0.18);
  a += path(stem, 'none', stroke(sl, 9)) + path(stem, 'none', stroke(stemC, 5));
  const ly = base - h * 0.42;
  a += path(`M${x - 3} ${n(ly)}Q${x - 26} ${n(ly - 6)} ${x - 32} ${n(ly - 22)}Q${x - 12} ${n(ly - 20)} ${x - 3} ${n(ly - 6)}Z`, stemC, stroke(sl, 2.6));
  a += path(`M${x - 2} ${n(ly + 22)}Q${x + 22} ${n(ly + 14)} ${x + 28} ${n(ly - 2)}Q${x + 8} ${n(ly)} ${x - 2} ${n(ly + 14)}Z`, stemC, stroke(sl, 2.6));
  let petals = '';
  for (let i = 0; i < 14; i++) {
    const ang = i * (360 / 14);
    const [px, py] = polar(hx, hy, 21, ang);
    petals += ellipse(px, py, 7.5, 14, i % 2 ? '#FFD45C' : '#FFE07A', { ...stroke('#E2A23A', 2.2), transform: `rotate(${n(ang + 90)} ${n(px)} ${n(py)})` });
  }
  a += petals;
  a += ellipse(hx, hy, 15, 15, '#C98E62', stroke(S.woodLine, 2.6));
  for (const [dx, dy] of [
    [-6, -7],
    [3, -9],
    [9, -2],
    [-9, 2],
  ] as const)
    a += ellipse(hx + dx, hy + dy, 1.6, 1.6, darken('#C98E62', 0.3));
  a += path(`M${hx - 5} ${hy + 4}q5 5 10 0`, 'none', stroke(S.woodLine, 2.2)) + ellipse(hx - 9, hy + 4, 3, 2, '#FF9FB0', { opacity: 0.6 }) + ellipse(hx + 9, hy + 4, 3, 2, '#FF9FB0', { opacity: 0.6 });
  a += shine(hx - 7, hy - 8, 4, 2.4, -30, 0.6);
  return a;
}

/** Three sleepy Zs rising above a napping head at (x, y). */
function zzz(x: number, y: number): string {
  const z = (cx: number, cy: number, k: number): string => `M${n(cx - k)} ${n(cy - k)}h${n(2 * k)}l${n(-2 * k)} ${n(2 * k)}h${n(2 * k)}`;
  const d = z(x, y, 7) + z(x - 12, y - 22, 9) + z(x + 4, y - 48, 11);
  return path(d, 'none', stroke('#7A64A8', 8)) + path(d, 'none', stroke('#E6DBFF', 4));
}

/** A little flower held up in a pup's paws (Dusty-local coordinates). */
function heldFlower(color: string): string {
  return path('M0 -46Q-2 -62 2 -76', 'none', stroke(darken('#8CCB8E', 0.42), 5)) + path('M0 -46Q-2 -62 2 -76', 'none', stroke('#8CCB8E', 2.4)) + blossom(2, -80, 7, color);
}

/* ------------------------------------------------------------------ level */

const harePts = (count: number): Point[] => jackrabbitPoints(HARES.x, HARES.y, { ...HARES, count });

export const level6: Level = {
  id: 'sc-6',
  title: 'Prairie Dog Town',
  findCount: 5,
  bigCount: 8,
  differences: [
    {
      id: 'pups',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 284, y: 470, w: 296, h: 106 },
      label: '3 pups and 4 pups',
      say: 'Three little pups pop up… and four!',
      count: { a: pupPts(PUP_XS), b: pupPts([...PUP_XS, PUP_EXTRA]) },
    },
    {
      id: 'hat',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'rect', x: 84, y: 368, w: 132, h: 66 },
      label: 'Blue hat or pink hat?',
      say: "Dusty's cowboy hat is blue… and pink!",
    },
    {
      id: 'hoot',
      kind: 'add',
      theme: 'nature',
      hit: { type: 'rect', x: 670, y: 360, w: 98, h: 126 },
      label: 'Owl or no owl?',
      say: 'Hoot the burrowing owl comes to visit… and now she is gone!',
    },
    {
      id: 'lookout',
      kind: 'direction',
      theme: 'left-right',
      hit: { type: 'rect', x: 334, y: 256, w: 132, h: 124 },
      label: 'Looking left or right?',
      say: 'The lookout pup watches one way… and the other way!',
    },
    {
      id: 'sunflower',
      kind: 'size',
      theme: 'size',
      hit: { type: 'rect', x: 28, y: 136, w: 88, h: 216 },
      label: 'Tall or short sunflower?',
      say: 'A tall sunflower… and a short sunflower!',
    },
    // big-kid extras
    {
      id: 'hares',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 130, y: 268, w: 192, h: 90 },
      label: '2 jackrabbits and 3',
      say: 'Two jackrabbits sit by the fence… and three!',
      count: { a: harePts(2), b: harePts(3) },
    },
    {
      id: 'fence',
      kind: 'remove',
      theme: 'patterns',
      hit: { type: 'rect', x: 590, y: 264, w: 106, h: 86 },
      label: 'Fence rail up or fallen?',
      say: 'Rail, rail, rail… oops, one fence rail fell down!',
    },
    {
      id: 'napper',
      kind: 'expression',
      theme: 'emotions',
      hit: { type: 'rect', x: 478, y: 256, w: 102, h: 136 },
      label: 'Sleepy or wide awake?',
      say: 'One pup is having a nap… and now he is wide awake!',
    },
  ],
  draw(c) {
    let s = defs(canyonDefs());

    /* sky and far land */
    s += sky('day');
    s += sun(112, 74, 40, { mood: 'joy' });
    s += cloud(330, 72, 0.62) + cloud(548, 48, 0.46, { opacity: 0.95 }) + cloud(250, 150, 0.36, { opacity: 0.9 });
    s += farMesas(262, { seed: 21, height: 76 });
    s += desertGround(282, { seed: 6, wave: 6, tufts: 0, pebbles: 0, ripples: false });
    s += meadow();

    /* windpump, sunflowers and the fence */
    s += windPump(712, FENCE_BASE - 2, 186, { blades: 12, tail: '#FF8FB1' });
    s += sunflower(22, FENCE_BASE + 4, 118);
    s += sunflower(FLOWER[0], FLOWER[1], c.pick('sunflower', FLOWER_H[0], FLOWER_H[1]));
    s += fence(c.on('fence'));
    s += grassTuft(176, 344, 0.8) + grassTuft(612, 346, 0.7) + grassTuft(780, 352, 0.8);

    /* jackrabbits resting by the fence */
    s += jackrabbits(HARES.x, HARES.y, { ...HARES, count: c.pick('hares', 2, 3), colors: ['#E3CDB8', '#EAD8C6', '#DCC2AC'] });

    /* the lookout on his hill */
    s += sandHill(400, 400, 196, 32);
    const [lx, ly, ls] = LOOKOUT;
    s += dusty(lx, ly, { s: ls, pose: 'lookout', burrow: true, mood: 'happy', look: 1, flip: c.on('lookout'), bandana: '#FFC35C' });

    /* more burrows across the meadow */
    s += burrow(240, 428, 0.55) + burrow(640, 486, 0.6) + burrow(770, 548, 0.5);
    s += dusty(266, 444, { s: 0.52, pose: 'hold', burrow: true, mood: 'joy', fur: '#E2B686', holding: heldFlower(S.flowers[0]) });

    /* the napping pup */
    const [nx, ny, ns] = NAPPER;
    const awake = c.on('napper');
    s += dusty(nx, ny, { s: ns, burrow: true, mood: awake ? 'joy' : 'sleepy', fur: '#E6BC90' });
    if (!awake) s += zzz(nx + 4, ny - 132 * ns - 6);

    /* Hoot visits her neighbours */
    if (!c.on('hoot')) {
      const [hx, hy, hs] = HOOT;
      s += hoot(hx, hy, { s: hs, pose: 'wave', mood: 'happy', look: -1 });
    }

    /* flowers and butterflies in the grass */
    s += flowerPatch(14, 5, { x: 560, y: 380, w: 90, h: 30 }, { s: 0.62 });
    s += flowerPatch(9, 4, { x: 30, y: 400, w: 60, h: 40 }, { s: 0.62 });
    s += flowerPatch(3, 5, { x: 600, y: 520, w: 170, h: 60 }, { s: 0.72 });
    s += butterflies(248, 486, { count: 2, s: 0.34, spread: 0.55, seed: 8 });
    s += quailFamily(446, 458, { count: 2, s: 0.55, flip: true });
    s += grassTuft(250, 470, 0.9) + grassTuft(620, 452, 0.8) + grassTuft(50, 520, 1);

    /* the little pups popping up in a row */
    const pups = c.on('pups') ? [...PUP_XS, PUP_EXTRA] : PUP_XS;
    pups.forEach((x, i) => {
      const p = PUP_LOOK[i];
      s += dusty(x, PUP_BASE, { s: PUP_S, burrow: true, pose: i % 2 ? 'wave' : 'stand', mood: p.mood, fur: p.fur, flower: p.flower, look: i % 2 ? -0.5 : 0.5 });
    });

    /* Dusty waves from the big burrow */
    const [dx, dy, ds] = DUSTY;
    s += dusty(dx, dy, { s: ds, pose: 'wave', burrow: true, mood: 'joy', look: 1, hat: c.pick('hat', '#7FC8FF', '#FF8FB1'), bandana: '#FFD45C' });

    /* front details */
    s += pebbles(12, 5, { x: 600, y: 584, w: 160, h: 10 });
    s += desertFlower(30, 596, 0.7, { kind: 'daisy', color: '#FFFFFF' }) + desertFlower(262, 598, 0.66, { kind: 'poppy', color: '#FF9F7A' }) + desertFlower(780, 600, 0.7, { kind: 'lupine' });
    s += sparkle(470, 120, 7, '#FFFFFF', 0.9) + sparkle(640, 230, 6, '#FFFFFF', 0.9);
    return s;
  },
  sticker: {
    id: 'st-sc-6',
    name: 'Lookout Dusty',
    draw: () =>
      defs(canyonDefs()) +
      sandHill(100, 192, 200, 34, { fill: '#D3EAB4', line: '#A9D296' }) +
      dusty(100, 186, { s: 1.12, pose: 'lookout', burrow: true, mood: 'happy', look: 1, bandana: '#FFC35C' }) +
      sparkle(36, 52, 8, '#FFE38A') +
      sparkle(170, 70, 7, '#FFE38A') +
      sparkle(168, 140, 6, '#FFFFFF'),
  },
};
