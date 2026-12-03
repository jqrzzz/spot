/**
 * Level 8 — The Big Migration.
 * Dawn on the great plain: the huge orange sun climbs out of the mist while long herds of zebras
 * and gazelles march across the grass in clouds of golden dust, a line of songbirds flies
 * overhead and an elephant mum leads her calf along. Kito, Kiko, Jabari and Ziggy watch it all
 * from the top of a kopje.
 * Practises counting (zebras, gazelles, birds), big and small, colours and position.
 */
import type { Level, Point } from '../../core/types.ts';
import { circle, defs, ellipse, g, lighten, n, path, puff, range, rng, sparkle, stroke } from '../../art/kit.ts';
import { birdFlock, birdFlockPoints, elephant, gazelle, jabari, kiko, kito, zebra, ziggy } from './characters.ts';
import {
  SV,
  bigSun,
  binoculars,
  bloom,
  farPlain,
  farTrees,
  footprints,
  grassTuft,
  haze,
  hotAirBalloon,
  kopje,
  kopjeTop,
  mountains,
  savannaDefs,
  savannaGround,
  sky,
  streakCloud,
  tallGrass,
  termiteMound,
} from './props.ts';

/* ------------------------------------------------------------------ layout */

const GROUND = 324;
/** Kopje the friends watch from: x, base, w, h (6 boulders). */
const KOP: [number, number, number, number] = [166, 580, 300, 200];
const TOP = kopjeTop(KOP[0], KOP[1], KOP[2], KOP[3], 6);
/** Kito sits on the left shoulder of the kopje. */
const KITO: [number, number, number] = [94, 482, 0.72];

/** Zebra herd walking right (x, base). The extra one trots along at the back. */
const ZEB_S = 0.5;
const ZEBRAS: Array<[number, number]> = [
  [362, 390],
  [424, 394],
  [486, 389],
  [548, 393],
  [612, 388],
  [674, 392],
];
const ZEB_EXTRA: [number, number] = [304, 393];
/** Gazelle herd walking right, in front of the zebras. The extra one runs in at the front. */
const GAZ_S = 0.62;
const GAZ_COAT = '#E9A274';
const GAZELLES: Array<[number, number]> = [
  [488, 468],
  [548, 472],
  [626, 466],
  [684, 470],
];
const GAZ_EXTRA: [number, number] = [740, 468];
/** The gazelle that leaps in one picture (index into GAZELLES). */
const LEAPER = 1;
/** Line of songbirds flying right: lead bird, scale. */
const FLOCK: [number, number, number] = [480, 104, 1.2];
const BALLOON: [number, number, number] = [702, 104, 0.46];
/** Elephant mum and her calf (x, base, scale). */
const MUM: [number, number, number] = [668, 590, 0.62];
const CALF: [number, number, number] = [556, 580, 0.32];

const zebraPts = (list: Array<[number, number]>): Point[] => list.map(([x, y]) => [x + 5, y - 34] as Point);
const gazellePts = (list: Array<[number, number]>): Point[] => list.map(([x, y]) => [x + 5, y - 44] as Point);
const flockPts = (count: number): Point[] => birdFlockPoints(FLOCK[0], FLOCK[1], { count, s: FLOCK[2], formation: 'line' }).map(([x, y]) => [x, y - 6] as Point);

/* ------------------------------------------------------------------ local helpers */

/** A long line of tiny far-away animals walking right (one soft silhouette path). */
function farHerd(x0: number, x1: number, base: number, seed: number, color: string): string {
  const r = rng(seed);
  let d = '';
  for (let x = x0; x < x1; x += 20 + r() * 16) {
    const k = 0.75 + r() * 0.4;
    const y = base + (r() - 0.5) * 6;
    const q = (v: number) => n(v);
    d += `M${q(x - 10 * k)} ${q(y - 9 * k)}Q${q(x)} ${q(y - 15 * k)} ${q(x + 9 * k)} ${q(y - 10 * k)}L${q(x + 15 * k)} ${q(y - 18 * k)}L${q(x + 19 * k)} ${q(y - 15 * k)}L${q(x + 12 * k)} ${q(y - 7 * k)}Q${q(x + 10 * k)} ${q(y - 3 * k)} ${q(x + 6 * k)} ${q(y - 3 * k)}H${q(x - 8 * k)}Q${q(x - 11 * k)} ${q(y - 4 * k)} ${q(x - 10 * k)} ${q(y - 9 * k)}Z`;
    for (const lx of [-7, -3, 3, 7]) d += `M${q(x + lx * k - 1)} ${q(y - 4 * k)}h${q(2 * k)}v${q(4 * k)}h${q(-2 * k)}Z`;
  }
  return path(d, color, { opacity: 0.75 });
}

/** A nearer line of small pale zebras (one path each colour), walking right on `base`. */
function nearHerd(x0: number, x1: number, base: number, seed: number): string {
  const r = rng(seed);
  let body = '';
  let stripes = '';
  for (let x = x0; x < x1; x += 30 + r() * 14) {
    const k = 1.25 + r() * 0.25;
    const y = base + (r() - 0.5) * 6;
    const q = (v: number) => n(v);
    body += `M${q(x - 10 * k)} ${q(y - 9 * k)}Q${q(x)} ${q(y - 15 * k)} ${q(x + 9 * k)} ${q(y - 10 * k)}L${q(x + 15 * k)} ${q(y - 18 * k)}L${q(x + 19 * k)} ${q(y - 15 * k)}L${q(x + 12 * k)} ${q(y - 7 * k)}Q${q(x + 10 * k)} ${q(y - 3 * k)} ${q(x + 6 * k)} ${q(y - 3 * k)}H${q(x - 8 * k)}Q${q(x - 11 * k)} ${q(y - 4 * k)} ${q(x - 10 * k)} ${q(y - 9 * k)}Z`;
    for (const lx of [-7, -3, 3, 7]) body += `M${q(x + lx * k - 1)} ${q(y - 4 * k)}h${q(2 * k)}v${q(4 * k)}h${q(-2 * k)}Z`;
    for (const sx of [-5, -1, 3]) stripes += `M${q(x + sx * k)} ${q(y - 11 * k)}l${q(1 * k)} ${q(6 * k)}`;
  }
  return path(body, '#FFFDFB', { ...stroke('#A88AAE', 1.6), opacity: 0.9 }) + path(stripes, 'none', { ...stroke('#8E78A6', 1.6), opacity: 0.8 });
}

/** A low billowing cloud of golden dust from (x, y) (left foot) to x + w, ≈ h tall. */
function dust(x: number, y: number, w: number, h: number, seed: number, opacity = 0.85): string {
  const r = rng(seed);
  const k = Math.max(3, Math.round(w / (h * 1.05)));
  const circles: Array<[number, number, number]> = range(k).map((i) => {
    const t = k === 1 ? 0.5 : i / (k - 1);
    const rr = h * (0.3 + 0.22 * Math.sin(t * Math.PI) + r() * 0.08);
    return [x + t * w, y - rr * 0.8 - r() * h * 0.1, rr];
  });
  return g(puff(circles.map(([cx, cy, rr]) => [cx + 2, cy + 3, rr]), '#EFC9A4') + puff(circles, '#FDE8CE') + circles.slice(1, -1).map(([cx, cy, rr]) => ellipse(cx - rr * 0.25, cy - rr * 0.4, rr * 0.4, rr * 0.18, '#FFFFFF', { opacity: 0.7 })).join(''), { opacity });
}

/* ------------------------------------------------------------------ level */

export const level8: Level = {
  id: 'sa-8',
  title: 'The Big Migration',
  findCount: 5,
  bigCount: 9,
  differences: [
    {
      id: 'zebras',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 272, y: 312, w: 194, h: 90 },
      label: '6 zebras and 7 zebras',
      say: 'Six zebras… and seven zebras!',
      count: { a: zebraPts(ZEBRAS), b: zebraPts([ZEB_EXTRA, ...ZEBRAS]) },
    },
    {
      id: 'balloon',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'circle', cx: BALLOON[0], cy: BALLOON[1] + 14, r: 62 },
      label: 'Warm or cool balloon?',
      say: 'The balloon is orange and pink… and blue and green!',
    },
    {
      id: 'flock',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 98, y: 42, w: 418, h: 100 },
      label: '4 birds and 6 birds',
      say: 'Four birds fly by… and six birds fly by!',
      count: { a: flockPts(4), b: flockPts(6) },
    },
    {
      id: 'calf',
      kind: 'add',
      theme: 'size',
      hit: { type: 'ellipse', cx: CALF[0] + 4, cy: 545, rx: 50, ry: 40 },
      label: 'Baby elephant or none?',
      say: 'A little baby elephant walks with its big mum!',
    },
    {
      id: 'leap',
      kind: 'position',
      theme: 'position',
      hit: { type: 'ellipse', cx: GAZELLES[LEAPER][0] + 2, cy: 416, rx: 62, ry: 68 },
      label: 'Walking or leaping?',
      say: 'The gazelle is walking… and now it leaps up high!',
    },
    // big-kid extras
    {
      id: 'ears',
      kind: 'position',
      theme: 'position',
      hit: { type: 'circle', cx: KITO[0], cy: 394, r: 74 },
      label: 'Ears out or ears up?',
      say: "Kito's ears are out… and now they flap up high!",
    },
    {
      id: 'gazelles',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 626, y: 358, w: 158, h: 112 },
      label: '4 gazelles and 5 gazelles',
      say: 'Four gazelles… and five gazelles!',
      count: { a: gazellePts(GAZELLES), b: gazellePts([...GAZELLES, GAZ_EXTRA]) },
    },
    {
      id: 'trunk',
      kind: 'direction',
      theme: 'position',
      hit: { type: 'ellipse', cx: 748, cy: 530, rx: 36, ry: 50 },
      label: 'Trunk up or trunk down?',
      say: "Mummy elephant's trunk points down… and up!",
    },
    {
      id: 'dust',
      kind: 'add',
      theme: 'weather',
      hit: { type: 'ellipse', cx: 418, cy: 546, rx: 80, ry: 40 },
      label: 'Dust cloud or no dust?',
      say: 'A big puff of dust rolls across the grass!',
    },
  ],
  draw(c) {
    let s = defs(savannaDefs());

    /* ---------------- dawn sky with the rising sun */
    s += sky('dawn');
    s += streakCloud(96, 182, 150, { color: '#FFE9F0', shade: '#F7C2D6' }) + streakCloud(560, 52, 120, { color: '#FFE9F0', shade: '#F7C2D6', opacity: 0.9 }) + streakCloud(330, 206, 100, { color: '#FFF1E2', shade: '#F9CFC2', opacity: 0.85 });
    s += bigSun(548, 300, 70, { bands: 3 });
    s += birdFlock(226, 236, { count: 3, s: 0.8, style: 'silhouette', color: '#A27AA0', seed: 4 }) + birdFlock(600, 188, { count: 5, s: 0.7, style: 'silhouette', color: '#A27AA0', formation: 'v' });
    s += hotAirBalloon(BALLOON[0], BALLOON[1], BALLOON[2], { colors: c.pick('balloon', [SV.coral, SV.marigold, SV.pink], [SV.sky, SV.mint, SV.violet]), panels: 7, sandbags: 2 });
    s += birdFlock(FLOCK[0], FLOCK[1], { count: c.pick('flock', 4, 6), s: FLOCK[2], formation: 'line', colors: [SV.birds[0], SV.birds[2], SV.birds[4], SV.birds[1], SV.birds[3]] });

    /* ---------------- far landscape with the endless herd */
    s += mountains(310, { time: 'dawn', height: 56, seed: 3, peaks: 5 });
    s += farPlain(298, GROUND + 8, { time: 'dawn' });
    s += farTrees(5, 5, 304, { time: 'dawn', s: 0.8 });
    s += dust(250, 324, 540, 26, 2, 0.7);
    s += farHerd(266, 790, 318, 7, '#B4889E');
    s += haze(318, { h: 40, opacity: 0.55 });
    s += savannaGround(GROUND, { time: 'dawn', seed: 5, wave: 6, marks: 22 });
    s += dust(360, 352, 420, 22, 4, 0.6) + nearHerd(372, 792, 352, 11);

    /* ---------------- the zebra herd */
    s += dust(270, 398, 450, 30, 9);
    const zebras = c.on('zebras') ? [ZEB_EXTRA, ...ZEBRAS] : ZEBRAS;
    [...zebras].sort((p, q) => p[1] - q[1]).forEach(([x, y]) => (s += zebra(x, y, ZEB_S, { stripes: 6 })));

    /* ---------------- the gazelle herd */
    s += dust(430, 476, 290, 28, 13);
    const gaz = c.on('gazelles') ? [...GAZELLES, GAZ_EXTRA] : GAZELLES;
    [...gaz]
      .map((p, i) => [p, i] as const)
      .sort((p, q) => p[0][1] - q[0][1])
      .forEach(([[x, y], i]) => (s += gazelle(x, y, GAZ_S, { coat: GAZ_COAT, stripe: '#B9704E', pose: i === LEAPER && c.on('leap') ? 'leap' : 'stand' })));

    /* ---------------- bottom middle: termite mound, tracks and the dust puff */
    s += footprints(366, 560, { kind: 'elephant', count: 4, dx: 42, dy: -6, s: 0.7, color: '#D7A27C' });
    if (c.on('dust')) s += dust(368, 574, 100, 52, 21, 0.95);
    s += termiteMound(486, 592, 0.42, { holes: 2, bird: SV.birds[2] });
    s += grassTuft(520, 596, 0.6) + bloom(412, 596, 0.8, SV.pink) + bloom(504, 592, 0.7, '#FFFFFF', { kind: 'star' });

    /* ---------------- elephant mum and her calf */
    if (c.on('calf')) s += elephant(CALF[0], CALF[1], CALF[2], { ear: '#FFD0E0' });
    s += elephant(MUM[0], MUM[1], MUM[2], { trunk: c.pick('trunk', 'down', 'up') });

    /* ---------------- the kopje and the friends watching */
    s += kopje(KOP[0], KOP[1], KOP[2], KOP[3], { boulders: 6 });
    s += kito(KITO[0], KITO[1], { s: KITO[2], pose: 'sit', mood: 'joy', look: 1, ears: c.pick('ears', 'out', 'up'), holding: binoculars(0, -64, 1.05, '#8E7AB8') });
    s += jabari(236, 494, { s: 0.68, pose: 'sit', mood: 'happy', look: 1, hat: '#F2DDAE' });
    s += kiko(TOP[0], TOP[1] + 4, { s: 0.78, pose: 'lookout', mood: 'happy', look: 1, shadow: false });
    s += ziggy(326, 588, { s: 0.66, pose: 'cheer', mood: 'joy', look: 1, stripes: 4 });

    /* ---------------- foreground */
    s += tallGrass(-10, 30, 606, { h: 58, seed: 2 }) + tallGrass(770, 812, 606, { h: 64, seed: 6 });
    s += sparkle(470, 236, 8, '#FFF6D8') + sparkle(612, 214, 6, '#FFF6D8') + circle(400, 250, 2.2, '#FFF6D8');
    return s;
  },
  sticker: {
    id: 'st-sa-8',
    name: 'Marching Zebra',
    draw: () =>
      defs(savannaDefs()) +
      circle(100, 104, 84, '#FFE3CF', { opacity: 0.85 }) +
      circle(100, 104, 52, lighten(SV.sun, 0.35), { opacity: 0.7 }) +
      dust(18, 186, 110, 34, 5, 0.95) +
      zebra(92, 184, 1.12, { stripes: 7 }) +
      sparkle(170, 40, 8) +
      sparkle(28, 60, 6) +
      path('M138 46q7 -7 14 0q7 -7 14 0', 'none', { ...stroke('#A27AA0', 3) }),
  },
};
