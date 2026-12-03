/**
 * Level 1 — Bamboo Forest Morning.
 * The valley wakes up in a misty bamboo grove. The morning sun peeps over the far peaks, mist
 * drifts between the pale stalks, and a stepping-stone path winds off into the green. Dumpling
 * sits by the path munching a leafy bamboo stick, Ren peeks out from behind a clump of stalks,
 * Kumo balances on one leg in a little pool, and the sparrows line up on the bamboo fence.
 * The world's first and gentlest picture: colours, counting, left & right and the weather.
 */
import type { Level, Point } from '../../core/types.ts';
import { circle, darken, defs, ellipse, g, lighten, n, path, rng, shine, sparkle, stroke } from '../../art/kit.ts';
import { butterflies, dumpling, kumo, ren, sparrowPoints, sparrows } from './characters.ts';
import {
  V,
  bamboo,
  bambooFence,
  flowerBush,
  grassTuft,
  koiPond,
  meadow,
  mist,
  mistyMountains,
  place,
  reeds,
  steppingStone,
  sun,
  swirlCloud,
  teaBush,
  valleyDefs,
  valleyPath,
  valleySky,
} from './props.ts';

/* ------------------------------------------------------------------ layout */

const GROUND = 334;
const SUN: [number, number, number] = [118, 92, 40];

/** Dumpling sitting by the path (ground point, scale). */
const DUMP: [number, number, number] = [190, 578, 1.12];

/** The bamboo fence the sparrows perch on, and the sparrows on its top rail. */
const FENCE = { x0: 234, x1: 422, base: 440, h: 64 };
const RAIL_Y = FENCE.base - FENCE.h * 0.72;
const BIRD_S = 1;
const BIRD_GAP = 46;
const BIRD_X = 258;
const birdPts = (count: number): Point[] => sparrowPoints(BIRD_X, RAIL_Y, count, { gap: BIRD_GAP }).map(([x, y]) => [x, y - 19] as Point);

/** Ren hiding behind a bamboo clump (clump x, ground, Ren scale, how far Ren leans out). */
const REN = { x: 532, base: 478, s: 0.68, off: 40 };

/** Kumo balancing in the little pool. */
const POOL: [number, number, number, number] = [698, 538, 94, 26];
const KUMO: [number, number, number] = [690, 542, 0.7];

/** Bamboo shoots poking up by the path: base points and scales; the third only in the changed picture. */
const SHOOTS: Array<[number, number, number]> = [
  [522, 580, 1],
  [560, 570, 0.82],
  [598, 578, 0.92],
];
const shootPts = (count: number): Point[] => SHOOTS.slice(0, count).map(([x, y, s]) => [x, y - 22 * s] as Point);

/* ------------------------------------------------------------------ local helpers */

/** Pointed leaf as one closed path: from p, `len` long, at angle `deg`, `w` half-width. */
function leafD(px: number, py: number, len: number, deg: number, w: number): string {
  const a = (deg * Math.PI) / 180;
  const ux = Math.cos(a);
  const uy = Math.sin(a);
  const tx = px + ux * len;
  const ty = py + uy * len;
  const mx = px + ux * len * 0.42;
  const my = py + uy * len * 0.42;
  return `M${n(px)} ${n(py)}Q${n(mx - uy * w)} ${n(my + ux * w)} ${n(tx)} ${n(ty)}Q${n(mx + uy * w)} ${n(my - ux * w)} ${n(px)} ${n(py)}Z`;
}

/** Far, misty bamboo: a few pale stalks and leaf sprays, drawn as a handful of paths. */
function farBamboo(x: number, base: number, h: number, seed: number, o: { stalks?: number; color?: string; leaf?: string } = {}): string {
  const r = rng(seed);
  const color = o.color ?? '#D2EBC6';
  const leaf = o.leaf ?? '#C4E6C3';
  const ln = darken(color, 0.16);
  const k = o.stalks ?? 3;
  let st = '';
  let nodes = '';
  let leaves = '';
  for (let i = 0; i < k; i++) {
    const sx = x + (i - (k - 1) / 2) * 24 + (r() - 0.5) * 10;
    const hh = h * (0.78 + r() * 0.22);
    const lean = (r() - 0.5) * 16;
    st += `M${n(sx)} ${base}L${n(sx + lean)} ${n(base - hh)}`;
    for (let yy = 36; yy < hh - 8; yy += 36) nodes += `M${n(sx + lean * (yy / hh) - 5)} ${n(base - yy)}h10`;
    for (let j = 0; j < 3; j++) {
      const yy = hh * (0.55 + j * 0.16);
      const px = sx + lean * (yy / hh);
      const side = (i + j) % 2 ? 1 : -1;
      for (const d of [20, 44]) leaves += leafD(px, base - yy, 30, side > 0 ? d : 180 - d, 6);
    }
    leaves += leafD(sx + lean, base - hh, 26, -60, 5) + leafD(sx + lean, base - hh, 24, -130, 5);
  }
  return path(st, 'none', stroke(ln, 11)) + path(st, 'none', stroke(color, 7)) + path(nodes, 'none', { ...stroke(ln, 2.2), opacity: 0.8 }) + path(leaves, leaf, { ...stroke(darken(leaf, 0.14), 1.6) });
}

/** A fat bamboo shoot poking out of the ground on (x, base). ≈ 34 wide × 50 tall at s = 1. */
function shoot(x: number, base: number, s: number): string {
  const sheath = '#E7BE8A';
  const sheath2 = '#D9A574';
  const sl = darken(sheath, 0.42);
  let a = ellipse(0, 0, 22, 5, '#6F64B0', { opacity: 0.16 });
  // the pointed shoot, wrapped in overlapping sheaths that end in little green tips
  a += path('M-16 0C-18 -22 -8 -44 0 -56C8 -44 18 -22 16 0Q0 4 -16 0Z', sheath, stroke(sl, 2.8));
  a += path('M-16 0C-16 -16 -10 -30 -1 -38C-3 -24 0 -10 4 0Z', sheath2, stroke(sl, 2.2));
  a += path('M16 0C16 -14 11 -26 3 -32C4 -20 3 -8 -2 0Z', lighten(sheath2, 0.12), stroke(sl, 2.2));
  a += path('M-6 -30C-6 -42 -2 -50 0 -56C3 -48 4 -38 2 -30Z', sheath2, stroke(sl, 2));
  a += path('M-12 -12l3 -4M-8 -22l3 -4M8 -10l-3 -4M6 -20l-3 -4', 'none', { ...stroke(sl, 1.6), opacity: 0.5 });
  a += path('M-1 -38q-6 -6 -10 -4q4 6 10 6ZM3 -32q6 -6 10 -4q-4 6 -10 6ZM0 -56q2 -10 8 -12q0 8 -6 13Z', V.leaf, stroke(V.leafLine, 1.6));
  a += shine(-8, -18, 3, 7, 10, 0.5);
  return place(a, x, base, s);
}

/** Dumpling's leafy bamboo stick, in his sitting upper-body coordinates (paws near (0, -46)). */
const STICK_A: [number, number] = [-36, -12];
const STICK_B: [number, number] = [14, -104];
function stickPart(t0: number, t1: number, leaves: boolean): string {
  const [ax, ay] = STICK_A;
  const [bx, by] = STICK_B;
  const p = (t: number): [number, number] => [ax + (bx - ax) * t, ay + (by - ay) * t];
  const [x0, y0] = p(t0);
  const [x1, y1] = p(t1);
  const d = `M${n(x0)} ${n(y0)}L${n(x1)} ${n(y1)}`;
  let a = path(d, 'none', stroke(V.bambooLine, 13)) + path(d, 'none', stroke(V.bamboo, 8));
  let nodes = '';
  for (const t of [0.12, 0.42, 0.72]) {
    if (t < t0 || t > t1) continue;
    const [nx, ny] = p(t);
    nodes += `M${n(nx - 5)} ${n(ny - 2.5)}l10 5`;
  }
  if (nodes) a += path(nodes, 'none', stroke(V.bambooLine, 2.6));
  a += path(`M${n(x0 - 2.5)} ${n(y0 - 2)}L${n(x1 - 2.5)} ${n(y1 - 2)}`, 'none', { ...stroke('#FFFFFF', 2), opacity: 0.5 });
  if (leaves) {
    const lf = leafD(bx - 2, by + 2, 34, -44, 7) + leafD(bx - 2, by + 2, 32, -12, 6.5) + leafD(bx - 2, by + 4, 26, 18, 6);
    a += path(lf, V.leaf, stroke(V.leafLine, 2)) + path(`M${n(bx)} ${n(by + 2)}l28 -6`, 'none', { ...stroke(V.leafLine, 1.2), opacity: 0.5 });
  }
  return a;
}

/** Ren leaning out from behind the clump: to the right (a) or to the left (b). */
function peekingRen(left: boolean): string {
  const { x, base, s, off } = REN;
  const rx = left ? x - off : x + off;
  const lean = left ? -9 : 9;
  return g(ren(rx, base, { s, mood: 'joy', look: left ? 1 : -1, flip: left, shadow: false }), { transform: `rotate(${lean} ${n(rx)} ${base})` });
}

/* ------------------------------------------------------------------ level */

export const level1: Level = {
  id: 'lv-1',
  title: 'Bamboo Forest Morning',
  findCount: 3,
  bigCount: 5,
  differences: [
    {
      id: 'hat',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'rect', x: 132, y: 364, w: 90, h: 80 },
      label: 'Pink hat or blue hat?',
      say: "Dumpling's sun hat is pink… and blue!",
    },
    {
      id: 'sparrows',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 234, y: 330, w: 192, h: 74 },
      label: '3 sparrows and 4 sparrows',
      say: 'Three little sparrows… and four!',
      count: { a: birdPts(3), b: birdPts(4) },
    },
    {
      id: 'ren',
      kind: 'position',
      theme: 'left-right',
      hit: { type: 'rect', x: 436, y: 346, w: 194, h: 142 },
      label: 'Ren peeks left or right?',
      say: 'Ren peeks out on this side… and on that side!',
    },
    {
      id: 'kumo-wing',
      kind: 'position',
      theme: 'position',
      hit: { type: 'rect', x: 640, y: 382, w: 136, h: 120 },
      label: 'Wing up or wing down?',
      say: 'Kumo tucks a wing in… and lifts it up high!',
    },
    {
      id: 'cloud',
      kind: 'add',
      theme: 'weather',
      hit: { type: 'ellipse', cx: 140, cy: 104, rx: 86, ry: 56 },
      label: 'Cloud or no cloud?',
      say: 'A fluffy cloud floats past the sun!',
    },
    // replay extra
    {
      id: 'shoots',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 498, y: 512, w: 128, h: 72 },
      label: '2 shoots and 3 shoots',
      say: 'Two bamboo shoots… and three!',
      count: { a: shootPts(2), b: shootPts(3) },
    },
  ],
  draw(c) {
    let s = defs(valleyDefs());

    /* sky, sun and far peaks */
    s += valleySky();
    s += sun(SUN[0], SUN[1], SUN[2], 'joy');
    s += swirlCloud(404, 62, 0.56, { opacity: 0.95 }) + swirlCloud(700, 92, 0.5, { flip: true, opacity: 0.9 });
    if (c.on('cloud')) s += swirlCloud(150, 118, 0.62);
    s += mistyMountains(GROUND - 6, { seed: 5, height: 0.86 });

    /* the far, misty grove (a clearing in the middle where the path leads) */
    for (const [x, h, seed] of [
      [26, 300, 1],
      [118, 150, 2],
      [214, 286, 3],
      [300, 230, 4],
      [604, 240, 5],
      [690, 296, 6],
      [778, 262, 7],
    ] as const)
      s += farBamboo(x, GROUND + 4, h, seed);
    s += mist(GROUND - 40, { h: 110, opacity: 0.9 });
    s += meadow(GROUND, { seed: 3, wave: 8, flowers: 16 });
    s += mist(GROUND + 6, { h: 40, opacity: 0.7 });

    /* the path winding into the grove, with its stepping stones */
    s += valleyPath(458, GROUND + 2, 410, 612, { w0: 24, w1: 190, bend: -70, stones: false });
    for (const [x, y, k] of [
      [456, 350, 0.34],
      [442, 376, 0.42],
      [420, 408, 0.52],
      [404, 446, 0.64],
      [404, 492, 0.78],
      [422, 546, 0.94],
    ] as const)
      s += steppingStone(x, y, k);

    /* middle grove */
    s += bamboo(92, 452, 330, { stalks: 2, seed: 11, color: '#B9E3A2' });
    s += bambooFence(FENCE.x0, FENCE.x1, FENCE.base, FENCE.h);
    s += sparrows(BIRD_X, RAIL_Y, { count: c.pick('sparrows', 3, 4), gap: BIRD_GAP, s: BIRD_S, colors: ['#E6BC98', '#F2C9A6', '#E0B08C'] });

    /* Ren hiding behind his bamboo clump */
    s += peekingRen(c.on('ren'));
    s += bamboo(REN.x, REN.base, 300, { stalks: 3, seed: 21 });
    s += teaBush(REN.x - 4, REN.base + 4, 1.3);

    /* Kumo balancing in the little pool */
    s += koiPond(POOL[0], POOL[1], POOL[2], POOL[3], { lilies: 1, ripples: false, seed: 4 });
    s += reeds(770, 548, 0.62, { count: 4, flip: true });
    s += kumo(KUMO[0], KUMO[1], { s: KUMO[2], oneLeg: true, pose: c.pick('kumo-wing', 'stand', 'wave'), mood: 'calm', shadow: false });
    s += path(`M${KUMO[0] - 34} ${KUMO[1] + 2}q10 -6 20 0M${KUMO[0] + 4} ${KUMO[1] + 4}q10 -6 20 0`, 'none', { ...stroke('#FFFFFF', 2.6), opacity: 0.9 });

    /* front corners: big bamboo */
    s += bamboo(26, 612, 560, { stalks: 3, seed: 31 });
    s += bamboo(790, 616, 520, { stalks: 2, seed: 33, flip: true });

    /* bamboo shoots by the path */
    SHOOTS.slice(0, c.pick('shoots', 2, 3)).forEach(([x, y, k]) => (s += shoot(x, y, k)));
    s += grassTuft(520, 590, 1) + grassTuft(690, 592, 0.9) + grassTuft(330, 594, 1);

    /* Dumpling munching his bamboo */
    const [dx, dy, ds] = DUMP;
    const inUp = (art: string): string => place(g(art, { transform: 'translate(0 12)' }), dx, dy, ds);
    s += dumpling(dx, dy, { s: ds, pose: 'sit', mood: 'joy', hat: c.pick('hat', '#FF9EC4', '#8EC8FF'), scarf: '#86DDB0', holding: stickPart(0, 0.62, false) });
    s += inUp(stickPart(0.62, 1, true));
    s += flowerBush(56, 600, 0.62, { flowers: 5, flower: '#FF9EC4' });

    /* a couple of butterflies and morning twinkles */
    s += butterflies(4, 2, { x: 300, y: 470, w: 80, h: 80 }, { s: 0.6 });
    s += sparkle(250, 230, 7, '#FFFFFF') + sparkle(520, 190, 6, '#FFFFFF') + sparkle(340, 300, 5, '#FFFFFF');
    return s;
  },
  sticker: {
    id: 'st-lv-1',
    name: 'Munching Dumpling',
    draw: () => {
      let a = defs(valleyDefs());
      a += circle(100, 104, 84, '#DFF3D6');
      a += farBamboo(48, 186, 150, 3, { stalks: 2 }) + farBamboo(156, 186, 140, 5, { stalks: 2 });
      a += ellipse(100, 188, 80, 12, '#B9E3A2');
      a += dumpling(100, 186, { s: 0.88, pose: 'sit', mood: 'joy', hat: '#FF9EC4', scarf: '#86DDB0', holding: stickPart(0, 0.62, false) });
      a += place(g(stickPart(0.62, 1, true), { transform: 'translate(0 12)' }), 100, 186, 0.88);
      a += sparkle(34, 44, 8, '#FFF3C8') + sparkle(170, 60, 7, '#FFF3C8');
      return a;
    },
  },
};
