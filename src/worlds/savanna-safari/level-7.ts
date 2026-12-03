/**
 * Level 7 — Giraffe Treetop Snack.
 * A bright morning under a huge snowy mountain. Zuri leans her long neck over to nibble the very
 * top of a tall acacia, where weaver birds hang their nests and two songbirds sing on the crown.
 * Down below Jabari and Kiko try to reach the leaves too: Kiko balances on Jabari's fluffy head
 * with her paws stretched up high. Grown-up giraffes graze far away on the plain.
 * Practises counting (giraffes, nests), big and small, shapes, patterns, feelings and left & right.
 */
import type { Level, Point } from '../../core/types.ts';
import { circle, darken, defs, ellipse, lighten, path, shine, sparkle, stroke } from '../../art/kit.ts';
import { butterflies, jabari, kiko, tortoise, zuri } from './characters.ts';
import {
  SV,
  acacia,
  acaciaPoints,
  aloe,
  bigMountain,
  bloom,
  bush,
  cloud,
  farPlain,
  farTrees,
  flowerPatch,
  grassTuft,
  gshadow,
  haze,
  hotAirBalloon,
  mountains,
  place,
  savannaDefs,
  savannaGround,
  signpost,
  sky,
  sun,
  tallGrass,
} from './props.ts';

/* ------------------------------------------------------------------ layout */

const GROUND = 334;
/** The tall acacia: trunk foot x, base, scale (3 tiers). */
const TREE: [number, number, number] = [300, 540, 1.15];
/** Zuri: ground point x, y, scale. Flipped so her tilted neck leans left over the tree. */
const ZURI: [number, number, number] = [530, 588, 1.6];
/** Jabari (ground point) with Kiko balancing on his head. */
const JAB: [number, number, number] = [100, 578, 0.95];
const KIKO: [number, number, number] = [102, JAB[1] - 158 * JAB[2], 0.82];
/** Grown-up giraffes far away: x, base, scale, facing left. The third only strolls in in one picture. */
const FAR: Array<[number, number, number, boolean]> = [
  [652, 352, 0.56, false],
  [708, 346, 0.5, true],
];
const FAR_EXTRA: [number, number, number, boolean] = [758, 350, 0.46, true];
/** The hot-air balloon drifting by. */
const BALLOON: [number, number, number] = [170, 96, 0.42];
/** Berry bush between the trunk and Zuri. */
const BUSH: [number, number, number] = [392, 574, 1];
const TORT: [number, number, number] = [642, 592, 0.68];
/** Signpost with one arrow board, pointing to the watering hole. */
const SIGN: [number, number, number] = [732, 590, 0.86];

const nestPts = (count: number): Point[] => acaciaPoints(TREE[0], TREE[1], TREE[2], { tiers: 3, nests: count }).nests.map(([x, y]) => [x, y] as Point);
const farPts = (list: Array<[number, number, number, boolean]>): Point[] => list.map(([x, base, s]) => [x, base - 100 * s] as Point);

/* ------------------------------------------------------------------ local helpers */

/** A grown-up giraffe far away (side view, facing right), hooves on (x, base). ≈ 110 wide × 196 tall at s = 1. */
function farGiraffe(x: number, base: number, s: number, flip: boolean): string {
  const coat = '#FCDDA2';
  const far = '#F2CD92';
  const L = '#C79A6A';
  const spot = '#F0AE7C';
  const mane = '#E9A072';
  let a = gshadow(0, 0, 42, 5, 0.12);
  const leg = (lx: number, c: string) => path(`M${lx} -78V-3`, 'none', stroke(L, 9)) + path(`M${lx} -78V-3`, 'none', stroke(c, 5)) + path(`M${lx - 3.5} -3H${lx + 3.5}`, 'none', stroke('#9A6A56', 5));
  a += leg(-18, far) + leg(26, far);
  // tail
  a += path('M-38 -98Q-48 -88 -46 -68', 'none', stroke(L, 3.4)) + ellipse(-46, -64, 3.6, 6, mane, stroke(L, 1.6));
  // body (higher at the shoulders)
  const body = 'M-40 -90C-42 -108 -24 -118 4 -116C28 -114 44 -108 42 -90C40 -76 22 -72 0 -73C-22 -74 -38 -76 -40 -90Z';
  a += path(body, coat, stroke(L, 3.4));
  for (const [sx, sy, r] of [
    [-24, -96, 7],
    [-6, -104, 7],
    [14, -100, 6.5],
    [-14, -82, 5.5],
    [6, -84, 5.5],
    [30, -92, 5],
  ] as const)
    a += ellipse(sx, sy, r, r * 0.8, spot);
  a += path(body, 'none', stroke(L, 3.4));
  a += shine(-18, -108, 9, 3.4, -8, 0.5);
  a += leg(-28, coat) + leg(16, coat);
  // long neck
  a += path('M14 -106L40 -176L58 -170L38 -92Z', coat, stroke(L, 3.2));
  a += path('M16 -110L41 -177', 'none', stroke(mane, 5));
  for (const [sx, sy, r] of [
    [32, -118, 5],
    [38, -138, 4.5],
    [45, -156, 4],
  ] as const)
    a += ellipse(sx, sy, r, r * 0.85, spot);
  // ear + ossicones
  a += ellipse(40, -186, 7, 3.6, coat, { ...stroke(L, 2.4), transform: 'rotate(-30 40 -186)' });
  a += path('M48 -186L46 -200M55 -184L56 -198', 'none', stroke(L, 5)) + path('M48 -186L46 -200M55 -184L56 -198', 'none', stroke(coat, 2.4));
  a += circle(46, -201, 3.4, '#C98A5E') + circle(56, -199, 3.4, '#C98A5E');
  // head, pointing down to the right
  a += ellipse(60, -178, 16, 9, coat, { ...stroke(L, 3), transform: 'rotate(28 60 -178)' });
  a += ellipse(70, -172, 7, 6, '#FFF0D6', { transform: 'rotate(28 70 -172)' });
  a += circle(57, -182, 2.4, '#3D2C52') + circle(58, -183, 0.9, '#FFFFFF') + ellipse(61, -176, 3, 1.8, '#FF8FB1', { opacity: 0.6 });
  return place(a, x, base, s, flip);
}

/** A leafy acacia twig, held at (x, y) (the stalk end), reaching `len` to the left. */
function twig(x: number, y: number, s: number, len = 50): string {
  const stem = `M0 0Q${-len * 0.4} -6 ${-len} 4`;
  let a = path(stem, 'none', stroke(SV.barkLine, 6)) + path(stem, 'none', stroke(SV.bark, 3));
  const k = Math.max(4, Math.round(len / 11));
  for (let i = 0; i < k; i++) {
    const t = (i + 1) / (k + 0.4);
    const lx = -len * t;
    const ly = (i % 2 ? 8 : -9) + 4 * t;
    const rot = i % 2 ? 34 : -34;
    a += ellipse(lx, ly, 8, 4.6, i % 3 === 2 ? SV.leafDeep : SV.leaf, { ...stroke(SV.leafLine, 2), transform: `rotate(${rot} ${lx} ${ly})` });
  }
  a += circle(-len - 4, 4, 4, '#FFE48A', stroke('#D9AE4A', 1.6)) + circle(-len * 0.5, -14, 3.4, '#FFE48A', stroke('#D9AE4A', 1.6));
  return place(a, x, y, s);
}

/* ------------------------------------------------------------------ level */

export const level7: Level = {
  id: 'sa-7',
  title: 'Giraffe Treetop Snack',
  findCount: 5,
  bigCount: 8,
  differences: [
    {
      id: 'giraffes',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 618, y: 226, w: 166, h: 136 },
      label: '2 giraffes and 3 giraffes',
      say: 'Two grown-up giraffes… and three grown-up giraffes!',
      count: { a: farPts(FAR), b: farPts([...FAR, FAR_EXTRA]) },
    },
    {
      id: 'ruff',
      kind: 'shape',
      theme: 'shapes',
      hit: { type: 'circle', cx: JAB[0], cy: JAB[1] - 124 * JAB[2], r: 60 },
      label: 'Fluffy ruff or no ruff?',
      say: 'Jabari has a big fluffy ruff… and now just a little tuft!',
    },
    {
      id: 'balloon',
      kind: 'pattern',
      theme: 'patterns',
      hit: { type: 'circle', cx: BALLOON[0], cy: BALLOON[1] + 12, r: 58 },
      label: 'Up-down or round stripes?',
      say: 'The balloon has up-and-down stripes… and round-and-round stripes!',
    },
    {
      id: 'zuri-eyes',
      kind: 'expression',
      theme: 'emotions',
      hit: { type: 'circle', cx: 491, cy: 244, r: 50 },
      label: 'Laughing or surprised?',
      say: 'Zuri is laughing… and now she looks surprised!',
    },
    {
      id: 'snow',
      kind: 'remove',
      theme: 'weather',
      hit: { type: 'ellipse', cx: 646, cy: 178, rx: 70, ry: 32 },
      label: 'Snowy top or bare top?',
      say: 'The big mountain has a snowy top… and now it is bare!',
    },
    // big-kid extras
    {
      id: 'nests',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 160, y: 340, w: 244, h: 82 },
      label: '2 nests and 3 nests',
      say: 'Two weaver nests… and three weaver nests!',
      count: { a: nestPts(2), b: nestPts(3) },
    },
    {
      id: 'scarf',
      kind: 'add',
      theme: 'memory',
      hit: { type: 'circle', cx: ZURI[0] + 2, cy: 430, r: 54 },
      label: 'Scarf or no scarf?',
      say: 'Zuri wears her teal scarf… and now she has none!',
    },
    {
      id: 'sign',
      kind: 'direction',
      theme: 'left-right',
      hit: { type: 'rect', x: SIGN[0] - 58, y: 432, w: 110, h: 64 },
      label: 'Arrow points left or right?',
      say: 'The arrow points this way… and that way!',
    },
    {
      id: 'berries',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'circle', cx: BUSH[0], cy: 532, r: 52 },
      label: 'Red or purple berries?',
      say: 'The bush has red berries… and purple berries!',
    },
  ],
  draw(c) {
    let s = defs(savannaDefs());

    /* ---------------- sky and the big mountain */
    s += sky('day');
    s += sun(744, 58, 26, { mood: 'happy' });
    s += cloud(318, 58, 0.48) + cloud(470, 104, 0.34, { opacity: 0.9 }) + cloud(36, 150, 0.36, { opacity: 0.85 });
    s += mountains(328, { height: 70, seed: 11, peaks: 4 });
    s += bigMountain(646, 334, 430, 176, { clouds: true, snow: !c.on('snow') });
    // a few far birds and the drifting balloon
    s += path('M402 150q7 -7 14 0q7 -7 14 0M440 132q6 -6 12 0q6 -6 12 0M378 170q5 -5 10 0q5 -5 10 0', 'none', { ...stroke('#8A7AAE', 2.6), opacity: 0.8 });
    s += hotAirBalloon(BALLOON[0], BALLOON[1], BALLOON[2], { colors: [SV.coral, SV.marigold, SV.sky, SV.mint], pattern: c.pick('balloon', 'gores', 'rings'), panels: 6, sandbags: 2 });

    /* ---------------- far plain with the grown-up giraffes */
    s += farPlain(314, GROUND + 10);
    s += farTrees(17, 6, 322, { s: 0.85 });
    s += haze(328, { h: 50, opacity: 0.6 });
    s += savannaGround(GROUND, { seed: 13, wave: 8, marks: 20 });
    for (const [x, base, k, flip] of c.on('giraffes') ? [...FAR, FAR_EXTRA] : FAR) s += farGiraffe(x, base, k, flip);

    /* ---------------- the tall acacia */
    s += acacia(TREE[0], TREE[1], TREE[2], { tiers: 3, nests: c.pick('nests', 2, 3), birds: 2, birdColors: [SV.birds[0], SV.birds[2]] });

    /* ---------------- ground details behind the cast */
    s += aloe(236, 566, 0.62, { spikes: 2 });
    s += grassTuft(282, 560, 0.7) + grassTuft(518, 590, 0.7, { flip: true });
    s += bush(BUSH[0], BUSH[1], BUSH[2], { berries: 8, berry: c.pick('berries', SV.coral, '#9A7BF2') });
    s += flowerPatch(5, 5, { x: 190, y: 470, w: 90, h: 40 }, [SV.pink, '#FFFFFF', SV.marigold], { s: 0.8 });

    /* ---------------- Jabari with Kiko balancing on his head */
    s += jabari(JAB[0], JAB[1], { s: JAB[2], pose: 'cheer', mood: 'joy', look: 1, ruff: c.pick('ruff', 'fluffy', 'tuft') });
    s += kiko(KIKO[0], KIKO[1], { s: KIKO[2], pose: 'cheer', mood: 'joy', shadow: false });

    /* ---------------- Zuri nibbling the treetop */
    s += zuri(ZURI[0], ZURI[1], { s: ZURI[2], neck: 'tilt', flip: true, mood: c.pick('zuri-eyes', 'joy', 'surprised'), scarf: c.on('scarf') ? false : SV.teal, spots: 12 });
    s += twig(506, 284, 1.05, 66);

    /* ---------------- foreground */
    s += signpost(SIGN[0], SIGN[1], SIGN[2], { boards: 1, icons: ['drop'], colors: [SV.teal], flip: c.on('sign') });
    s += tortoise(TORT[0], TORT[1], TORT[2], { mood: 'happy' });
    s += tallGrass(-10, 40, 606, { h: 60, seed: 4 }) + tallGrass(770, 812, 606, { h: 56, seed: 9 });
    s += bloom(300, 596, 0.8, SV.pink) + bloom(640, 594, 0.8, '#FFFFFF', { kind: 'star' }) + bloom(186, 596, 0.7, SV.marigold, { kind: 'cup' });
    s += butterflies(12, 2, { x: 626, y: 372, w: 120, h: 30 }, { s: 0.6 });
    s += flowerPatch(8, 4, { x: 600, y: 408, w: 110, h: 26 }, [SV.marigold, SV.pink, '#FFFFFF'], { s: 0.62 }) + grassTuft(770, 420, 0.6, { flip: true, seeds: true });
    s += sparkle(560, 180, 7, '#FFFFFF') + sparkle(400, 210, 6, '#FFFFFF');
    return s;
  },
  sticker: {
    id: 'st-sa-7',
    name: 'Treetop Snack Zuri',
    draw: () =>
      defs(savannaDefs()) +
      circle(100, 106, 86, '#D9F0FF', { opacity: 0.85 }) +
      path('M14 76C10 52 34 34 62 40C76 22 110 24 120 44C142 40 160 56 150 76C140 90 26 92 14 76Z', SV.leaf, stroke(darken(SV.leaf, 0.4), 4)) +
      path('M30 60Q46 44 66 48M96 40Q110 36 120 48', 'none', { ...stroke(lighten(SV.leaf, 0.5), 3.4), opacity: 0.9 }) +
      circle(40, 80, 5, '#FFE48A', stroke('#D9AE4A', 1.6)) +
      circle(130, 74, 5, '#FFE48A', stroke('#D9AE4A', 1.6)) +
      zuri(124, 198, { s: 0.6, neck: 'tilt', flip: true, mood: 'love', scarf: SV.teal, shadow: false }) +
      twig(110, 87, 0.6) +
      sparkle(170, 30, 8) +
      sparkle(26, 132, 6),
  },
};
