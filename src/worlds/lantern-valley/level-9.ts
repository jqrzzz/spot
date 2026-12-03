/**
 * Level 9 — Misty Mountain Village.
 * A village of curved-roof houses climbs a misty mountainside in three green terraces, linked
 * by stone steps and a winding valley path. A waterfall tumbles off the cliff into Goldie's
 * pool, tea grows on the top terrace and a quilt is out airing. Today everybody is visiting
 * neighbours: Dumpling carries a basket of peaches up the path, Suki waits by the moon gate
 * under her parasol, Ren knocks on a door with a pot of tea and Kumo flies over with the post.
 * Sparrows are everywhere.
 * Practises colours, shapes, counting, patterns, sizes, left & right, memory and the weather.
 */
import type { Level, Point } from '../../core/types.ts';
import { circle, defs, ellipse, linear, n, path, rainbow, rect, rng, sparkle, stroke, url } from '../../art/kit.ts';
import { dumpling, goldie, kumo, ren, sparrow, sparrowPoints, sparrows, suki } from './characters.ts';
import {
  V,
  bamboo,
  blossomTree,
  cloudPine,
  flowerBush,
  gardenRock,
  grassTuft,
  house,
  kite,
  koiPond,
  mist,
  mistyMountains,
  moonGate,
  parasol,
  peachBasket,
  reeds,
  softCloud,
  sun,
  swirlCloud,
  teaBush,
  teaTerraces,
  teapot,
  valleyDefs,
  valleyPath,
  valleySky,
  waterfall,
} from './props.ts';

/* ------------------------------------------------------------------ layout */

/** Terrace tops (top, middle, front) and the stone walls in front of the upper two. */
const T3 = 204;
const T2 = 322;
const T1 = 448;
const WALL3 = T3 + 50;
const WALL2 = T2 + 50;

/** Waterfall [x, top, base, width], Goldie's pool [cx, cy, rx, ry], Goldie and the rainbow. */
const FALL: [number, number, number, number] = [148, 150, 452, 36];
const POOL: [number, number, number, number] = [148, 484, 104, 30];
const GOLDIE: [number, number, number] = [150, 440, 0.46];
const BOW: [number, number, number] = [148, 336, 66];

/** Tea terraces on the top terrace (the number of rows is a difference). */
const TEA: [number, number, number] = [490, T3 + 4, 196];
const teaPts = (rows: number): Point[] => Array.from({ length: rows }, (_, i) => [TEA[0], n(TEA[1] - (i + 0.6) * 30)] as Point);

/** Houses: [x, base, scale]. */
const TOP_A: [number, number, number] = [626, T3 + 4, 0.3];
const TOP_B: [number, number, number] = [750, T3, 0.32];
const MID_A: [number, number, number] = [560, T2 + 6, 0.42];
const MID_B: [number, number, number] = [728, T2 + 4, 0.4];
const FRONT: [number, number, number] = [706, 548, 0.54];

/** The moon gate on the front terrace and the blossom tree peeking over it. */
const GATE: [number, number, number] = [500, 526, 0.5];
const TREE: [number, number] = [548, 478];

/** The flying sparrow flock (first bird) and the airing quilt. */
const FLOCK: [number, number, number] = [262, 50, 0.6];
const flockPts = (count: number): Point[] => sparrowPoints(FLOCK[0], FLOCK[1], count, { fly: true, s: FLOCK[2], seed: 6 }).map(([x, y]) => [x, n(y + 2)] as Point);
const QUILT: [number, number] = [366, 270];
/** The kite flown from the top terrace (its shape is a difference) and the little red panda flying it. */
const KITE: [number, number, number] = [706, 104, 0.5];
const KITE_KID: [number, number] = [678, T3 + 2];
/** Flower bush by the pool (flower colour is a difference). */
const BUSH: [number, number, number] = [110, 588, 0.85];

/** The cast. */
const DUMPLING: [number, number, number] = [318, 594, 0.72];
const SUKI: [number, number, number] = [424, 590, 0.6];
const REN: [number, number, number] = [690, T2 + 6, 0.36];
const KUMO: [number, number, number] = [244, 166, 0.42];

/* ------------------------------------------------------------------ local helpers */

/** Gentle wavy line from x0 to x1 around y (path commands without the initial M). */
function wavyTo(x0: number, x1: number, y: number, amp: number, seed: number, seg = 4): string {
  const r = rng(seed);
  const step = (x1 - x0) / seg;
  let d = '';
  for (let i = 0; i < seg; i++) d += `Q${n(x0 + step * (i + 0.5))} ${n(y + (r() - 0.5) * amp * 2)} ${n(x0 + step * (i + 1))} ${n(y + (r() - 0.5) * amp)}`;
  return d;
}

/** A grassy terrace: flat top at y from x0 to the right edge, its left end rounding down. */
function ledge(x0: number, y: number, depth: number, seed: number): string {
  const top = `M${x0} ${y + depth}C${x0 + 14} ${y + 10} ${x0 + 34} ${y} ${x0 + 74} ${y}${wavyTo(x0 + 74, 812, y, 4, seed)}`;
  return path(`${top}V${y + depth}Z`, url('l9Ledge')) + path(top, 'none', { ...stroke('#EAF9DC', 4), opacity: 0.9 });
}

/** Stone retaining wall along the front of a terrace (from x0 to the right edge), with steps at sx. */
function stoneWall(x0: number, y: number, h: number, sx: number): string {
  let a = rect(x0, y, 822 - x0, h, 5, url('lvStone'), stroke(V.stoneLine, 2.6));
  let d = '';
  for (let x = x0 + 18; x < 810; x += 36) d += `M${x} ${y + 2}V${y + h / 2}M${x + 18} ${y + h / 2}V${y + h - 2}`;
  a += path(`${d}M${x0} ${y + h / 2}H812`, 'none', { ...stroke(V.stoneLine, 1.8), opacity: 0.45 });
  a += path(`M${x0 + 4} ${y + 3}H812`, 'none', { ...stroke('#FFFFFF', 2.4), opacity: 0.6 });
  // little stone steps where the path comes down
  for (let i = 0; i < 3; i++) a += rect(sx - 16 - i * 3, y + 1 + i * (h / 3), 32 + i * 6, h / 3, 2, V.path, stroke(V.pathLine, 2));
  return a;
}

/** The rocky cliff on the left, with moss on top and soft rock layers. */
function cliff(): string {
  const d = 'M-12 456V150C8 118 58 104 112 108C164 112 200 134 214 182C228 230 222 300 236 360C244 400 250 430 258 456Z';
  let a = path(d, url('l9Cliff'), stroke('#9C93D6', 3));
  a += path('M-12 150C8 118 58 104 112 108C164 112 200 134 214 182C190 160 160 140 112 136C60 134 20 146 -12 170Z', '#B8E3A8', stroke('#7FBF8E', 2.6));
  a += path('M10 230Q60 214 104 226M186 250Q206 246 220 256M20 320Q70 306 110 318M190 340Q212 336 230 346M30 400Q80 390 110 398', 'none', { ...stroke('#9C93D6', 2.4), opacity: 0.4 });
  a += path('M196 196C206 240 204 300 216 360', 'none', { ...stroke('#FFFFFF', 3), opacity: 0.35 });
  // mossy ledges and little flowers on the rock face
  for (const [x, y, w] of [
    [44, 270, 46],
    [200, 236, 30],
    [64, 372, 52],
    [218, 318, 26],
  ] as const) {
    a += path(`M${x - w / 2} ${y}Q${x} ${y - 10} ${x + w / 2} ${y}Q${x} ${y + 8} ${x - w / 2} ${y}Z`, '#C6CBEE', stroke('#9C93D6', 2.2)) + path(`M${x - w / 2 + 4} ${y - 2}Q${x} ${y - 10} ${x + w / 2 - 4} ${y - 2}`, 'none', stroke('#A8DC9A', 4));
    a += grassTuft(x - w / 6, y - 3, 0.42, '#7FBF8E') + circle(x + w / 5, y - 7, 3, '#FFC4D8', stroke('#E58FAF', 1.4));
  }
  return a;
}

/** A quilt airing on a bamboo frame (stripes, or zigzags when `zig`). */
function quilt(x: number, y: number, zig: boolean): string {
  const w = 76;
  const h = 58;
  const c = '#FFB3CB';
  const ln = '#D27C9A';
  const pole = `M${x - 58} ${y + 58}V${y - 6}M${x + 58} ${y + 58}V${y - 6}M${x - 64} ${y}H${x + 64}`;
  let a = ellipse(x, y + 58, 70, 6, '#6F64B0', { opacity: 0.12 });
  a += path(pole, 'none', stroke(V.bambooLine, 7)) + path(pole, 'none', stroke(V.bamboo, 4));
  const body = `M${x - w / 2} ${y - 2}H${x + w / 2}V${y + h - 4}Q${x + w / 4} ${y + h + 2} ${x} ${y + h - 4}Q${x - w / 4} ${y + h + 2} ${x - w / 2} ${y + h - 4}Z`;
  a += path(body, c, stroke(ln, 2.6));
  if (zig) {
    for (const fy of [12, 30, 48]) {
      let d = `M${x - w / 2 + 3} ${y + fy}`;
      for (let i = 1; i <= 8; i++) d += `L${n(x - w / 2 + 3 + ((w - 6) * i) / 8)} ${y + fy + (i % 2 ? -8 : 0)}`;
      a += path(d, 'none', stroke('#FFFFFF', 4.4));
    }
  } else {
    for (const fx of [-27, -9, 9, 27]) a += path(`M${x + fx} ${y + 2}V${y + h - 6}`, 'none', stroke('#FFFFFF', 6));
  }
  a += path(body, 'none', stroke(ln, 2.6));
  a += path(`M${x - 64} ${y}H${x + 64}`, 'none', stroke(V.bambooLine, 7)) + path(`M${x - 64} ${y}H${x + 64}`, 'none', stroke(V.bamboo, 4));
  return a;
}

/* ------------------------------------------------------------------ level */

export const level9: Level = {
  id: 'lv-9',
  title: 'Misty Mountain Village',
  findCount: 6,
  bigCount: 9,
  differences: [
    {
      id: 'rainbow',
      kind: 'add',
      theme: 'weather',
      hit: { type: 'rect', x: 76, y: 264, w: 144, h: 76 },
      label: 'Rainbow or no rainbow?',
      say: 'A little rainbow shines in the waterfall spray!',
    },
    {
      id: 'roof',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'rect', x: 630, y: 446, w: 152, h: 56 },
      label: 'Blue roof or green roof?',
      say: 'The big house has a blue roof… and a green roof!',
    },
    {
      id: 'parasol',
      kind: 'remove',
      theme: 'memory',
      hit: { type: 'rect', x: 370, y: 474, w: 108, h: 106 },
      label: 'Parasol or no parasol?',
      say: 'Suki waits under her parasol… and now it is gone!',
    },
    {
      id: 'goldie',
      kind: 'direction',
      theme: 'left-right',
      hit: { type: 'rect', x: 84, y: 402, w: 132, h: 86 },
      label: 'Goldie jumps left or right?',
      say: 'Goldie jumps this way… and that way!',
    },
    {
      id: 'kite',
      kind: 'shape',
      theme: 'shapes',
      hit: { type: 'rect', x: 654, y: 50, w: 106, h: 136 },
      label: 'Diamond kite or butterfly?',
      say: 'A diamond kite… and a butterfly kite!',
    },
    {
      id: 'tea',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 384, y: 92, w: 214, h: 122 },
      label: '2 rows and 3 rows of tea',
      say: 'Two rows of tea bushes… and three rows!',
      count: { a: teaPts(2), b: teaPts(3) },
    },
    // big-kid set
    {
      id: 'sparrows',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 226, y: 18, w: 180, h: 64 },
      label: '3 sparrows and 5 sparrows',
      say: 'Three little sparrows… and five sparrows flying!',
      count: { a: flockPts(3), b: flockPts(5) },
    },
    {
      id: 'quilt',
      kind: 'pattern',
      theme: 'patterns',
      hit: { type: 'rect', x: 322, y: 262, w: 88, h: 64 },
      label: 'Stripes or zigzags?',
      say: 'A stripy quilt… and a zigzag quilt!',
    },
    {
      id: 'tree',
      kind: 'size',
      theme: 'size',
      hit: { type: 'rect', x: 474, y: 338, w: 146, h: 108 },
      label: 'Big tree or little tree?',
      say: 'A little blossom tree… and a big one peeking over the wall!',
    },
    // replay extra
    {
      id: 'flowers',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'rect', x: 60, y: 524, w: 98, h: 60 },
      label: 'Pink or yellow flowers?',
      say: 'Pink flowers… and yellow flowers!',
    },
  ],
  draw(c) {
    let s = defs(
      valleyDefs(),
      linear('l9Ledge', [
        [0, '#CBEFB4'],
        [1, '#A6DC9C'],
      ]),
      linear('l9Cliff', [
        [0, '#D7D4F2'],
        [1, '#EEEBFA'],
      ]),
    );

    /* sky, sun, far mountains and mist */
    s += valleySky({ time: 'day' });
    s += sun(84, 62, 28, 'happy');
    s += swirlCloud(630, 60, 0.5, { opacity: 0.95 }) + swirlCloud(780, 130, 0.34, { flip: true, opacity: 0.85 });
    s += mistyMountains(252, { seed: 9, height: 0.74, layers: 2 });
    s += mist(196, { h: 70, opacity: 0.9 });

    /* the top terrace: tea and two little houses */
    s += ledge(392, T3, 150, 3);
    s += teaTerraces(TEA[0], TEA[1], TEA[2], { rows: c.pick('tea', 2, 3) });
    s += house(TOP_A[0], TOP_A[1], TOP_A[2], { roof: '#79C2A8', windows: 'square' });
    s += house(TOP_B[0], TOP_B[1], TOP_B[2], { storeys: 2, lanterns: [V.lanterns[0], V.lanterns[2]] });
    s += ren(KITE_KID[0], KITE_KID[1], { s: 0.2, pose: 'wave', mood: 'joy', fur: '#F0B48C', flip: true });
    s += kite(KITE[0], KITE[1], KITE[2], { shape: c.pick('kite', 'diamond', 'butterfly'), color: '#FF9EC4', accent: '#FFD66B', bows: 3, line: [KITE_KID[0] + 7, KITE_KID[1] - 26] });
    s += stoneWall(392, WALL3, 18, 420);
    s += mist(WALL3 + 26, { h: 54 }) + mist(WALL3 + 30, { h: 30 });
    s += softCloud(458, 250, 0.7, '#FFFFFF', 0.75) + softCloud(790, 246, 0.6, '#FFFFFF', 0.7);

    /* the middle terrace: bamboo, the airing quilt, two houses, Ren visiting */
    s += ledge(220, T2, 150, 5);
    s += bamboo(266, T2 + 8, 130, { stalks: 3, seed: 5 });
    s += quilt(QUILT[0], QUILT[1], c.on('quilt'));
    s += house(MID_A[0], MID_A[1], MID_A[2], { storeys: 2, door: 'round', curtain: '#FFAE6B', lanterns: [V.lanterns[3], V.lanterns[4]] });
    s += house(MID_B[0], MID_B[1], MID_B[2], { roof: '#B9A2FF', windows: 'square', plants: '#FF9EC4' });
    s += ren(REN[0], REN[1], { s: REN[2], pose: 'hold', mood: 'joy', scarf: '#86DDB0', look: 1, holding: teapot(0, -36, 0.42, { color: '#9FD3C0', pattern: 'dots' }) });
    s += stoneWall(220, WALL2, 18, 466);
    s += mist(WALL2 + 30, { h: 50, opacity: 0.85 }) + mist(WALL2 + 34, { h: 26 });
    s += softCloud(640, 368, 0.62, '#FFFFFF', 0.7);

    /* the cliff, the waterfall and Goldie's pool */
    s += cliff();
    s += cloudPine(60, 140, 0.3, { pads: 3, shadow: false }) + cloudPine(196, 196, 0.22, { pads: 2, shadow: false, flip: true });
    s += waterfall(FALL[0], FALL[1], FALL[2], FALL[3]);

    /* the front terrace */
    const front = `M-10 ${T1 + 8}Q60 ${T1 - 6} 140 ${T1}${wavyTo(140, 812, T1, 5, 8)}`;
    s += path(`${front}V610H-10Z`, url('lvGrass')) + path(front, 'none', { ...stroke('#E3F7CF', 4), opacity: 0.9 });
    s += koiPond(POOL[0], POOL[1], POOL[2], POOL[3], { lilies: 2, seed: 3 });
    s += goldie(GOLDIE[0], GOLDIE[1], { s: GOLDIE[2], pose: 'jump', mood: 'joy', flip: c.on('goldie') });
    if (c.on('rainbow')) s += rainbow(BOW[0], BOW[1], BOW[2], 7, undefined, 0.85);
    s += reeds(262, T1 + 70, 0.6, { count: 4 });

    // the winding valley path down from the middle terrace
    s += valleyPath(466, WALL2 + 18, 340, 612, { w0: 34, w1: 120, bend: -40 });

    // the moon gate with its blossom tree peeking over
    s += blossomTree(TREE[0], TREE[1], c.pick('tree', 0.42, 0.54), { flowers: 0, falling: 0, shadow: false });
    s += moonGate(GATE[0], GATE[1], GATE[2], { flowers: 4 });

    // the big front house, sparrows on its ridge
    s += house(FRONT[0], FRONT[1], FRONT[2], { roof: c.pick('roof', V.roof, '#79C2A8'), lanterns: [V.lanterns[0], V.lanterns[1]], plants: '#FFD66B' });
    s += sparrow(686, 460, 0.48) + sparrow(710, 458, 0.48, { flip: true });

    // Suki under her parasol, Dumpling bringing peaches
    s += suki(SUKI[0], SUKI[1], { s: SUKI[2], pose: 'hold', mood: 'joy', bow: '#FF9EC4' });
    if (!c.on('parasol')) s += parasol(SUKI[0] + 4, SUKI[1] - 30 * SUKI[2], 0.58, { color: '#B9A2FF', pattern: 'petals', rot: -8 });
    s += dumpling(DUMPLING[0], DUMPLING[1], { s: DUMPLING[2], pose: 'hold', mood: 'happy', look: 1, scarf: V.red, holding: peachBasket(0, -24, 0.62, { count: 4 }) });
    s += flowerBush(BUSH[0], BUSH[1], BUSH[2], { flowers: 5, flower: c.pick('flowers', '#FF9EC4', '#FFD66B') });
    s += teaBush(600, 594, 0.8) + teaBush(782, 600, 0.7) + grassTuft(232, 598, 0.9) + gardenRock(30, 598, 56, 24, { moss: '#B8E8B4' });

    /* the sky: Kumo flies the post over, and a flock of sparrows */
    s += kumo(KUMO[0], KUMO[1], { s: KUMO[2], pose: 'fly', mood: 'joy', bag: '#FFAE6B' });
    s += sparrows(FLOCK[0], FLOCK[1], { count: c.pick('sparrows', 3, 5), fly: true, s: FLOCK[2], seed: 6 });
    s += sparkle(372, 210, 5, '#FFFFFF') + sparkle(240, 420, 6, '#FFFFFF') + circle(780, 220, 2, '#FFFFFF', { opacity: 0.8 });
    return s;
  },
  sticker: {
    id: 'st-lv-9',
    name: 'Peach Basket Dumpling',
    draw: () =>
      defs(valleyDefs()) +
      circle(100, 104, 84, '#FFEFE6', { opacity: 0.9 }) +
      dumpling(100, 190, { s: 0.92, pose: 'hold', mood: 'joy', scarf: V.red, holding: peachBasket(0, -24, 0.7, { count: 5 }) }) +
      sparkle(34, 56, 8) +
      sparkle(168, 48, 7) +
      sparkle(26, 140, 6),
  },
};
