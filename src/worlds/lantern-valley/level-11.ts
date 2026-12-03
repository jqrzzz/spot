/**
 * Level 11 — The Grand Lantern Festival.
 * The valley's grand finale: on the night of the full moon the whole village gathers on the
 * meadow. Strings of paper lanterns in every shape and pattern glow overhead, kites dance in the
 * moonlight and two food stalls sell dumplings, noodles, mooncakes and tea. Dumpling beats the
 * big festival drum, Suki twirls under a parasol, Ren flies a kite, Kumo dances, the duck family
 * marches past and Goldie peeks out of the koi pond between the blossom trees.
 * Practises colours, counting (koi), shapes, sizes, patterns and sequences, position and left & right.
 */
import type { Level, Point } from '../../core/types.ts';
import { circle, defs, n, path, rng, sparkle, stroke, url } from '../../art/kit.ts';
import { dumpling, ducklingLine, goldie, koi, kumo, ren, sparrow, suki } from './characters.ts';
import {
  V,
  blossomTree,
  fallingPetals,
  festivalDrum,
  firework,
  foodStall,
  grassTuft,
  kite,
  koiPond,
  lilyPad,
  meadow,
  mistyMountains,
  moon,
  mooncake,
  paperLantern,
  parasol,
  sagPoint,
  skyStars,
  teacup,
  teapot,
  valleyDefs,
  valleySky,
} from './props.ts';
import type { LanternOpts } from './props.ts';

/* ------------------------------------------------------------------ layout */

const MOON: [number, number] = [400, 104];

/** Two lantern strings across the top: [x0, y0, x1, y1, sag]. */
const ROPE_L: [number, number, number, number, number] = [-10, 16, 334, 30, 30];
const ROPE_R: [number, number, number, number, number] = [466, 30, 810, 16, 30];
const LS = 0.7;
const ropeAt = (r: typeof ROPE_L, t: number): Point => sagPoint(r[0], r[1], r[2], r[3], r[4], t) as Point;
const TS = [0.2, 0.4, 0.6, 0.8];

/** Kites: the fish kite flown by Suki (left) and the kite flown by Ren (right). */
const FISH_KITE: [number, number, number] = [196, 204, 0.5];
const KITE: [number, number, number] = [624, 196, 0.5];

/** Blossom trees and food stalls along the back of the meadow. */
const TREE_L: [number, number, number] = [110, 434, 0.74];
const TREE_R: [number, number, number] = [702, 434, 0.74];
const STALL_L: [number, number, number] = [262, 432, 0.56];
const STALL_R: [number, number, number] = [562, 432, 0.56];

/** The big drum and Dumpling behind it. */
const DRUM: [number, number, number] = [410, 456, 1.12];
const DUMP: [number, number, number] = [410, 376, 0.84];

/** Ren on the right with the kite string; Kumo dancing in front of him. */
const REN: [number, number, number] = [722, 448, 0.6];
const KUMO: [number, number, number] = [690, 586, 0.62];

/** Suki at the front left, the duck parade and the koi pond. */
const SUKI: [number, number, number] = [92, 590, 0.7];
const DUCKS: [number, number, number] = [360, 580, 0.62];
const POND: [number, number, number, number] = [446, 526, 168, 48];
const GOLDIE: [number, number, number] = [426, 512, 0.48];
/** Koi in the pond (x, y, heading, colour); the fourth only swims in the changed picture. */
const KOI: Array<[number, number, number, string]> = [
  [500, 506, 200, '#FFA36B'],
  [576, 500, 150, '#F47C86'],
  [566, 548, 20, '#FFD66B'],
  [512, 550, -20, '#FFFFFF'],
];
const KOI_S = 0.75;

const koiPts = (count: number): Point[] => KOI.slice(0, count).map(([x, y]) => [x, y] as Point);

/* ------------------------------------------------------------------ local helpers */

/** Left string: one lantern of every shape, each with its own pattern. The second changes shape. */
function leftLanterns(shape2: 'drum' | 'tall'): LanternOpts[] {
  return [
    { color: V.lanterns[0], shape: 'round', pattern: 'stripes' },
    { color: V.lanterns[1], shape: shape2, pattern: 'zigzag' },
    { color: V.lanterns[2], shape: 'tall', pattern: 'waves' },
    { color: V.lanterns[6], shape: 'oval', pattern: 'swirl' },
  ];
}

/** Right string: blue, pink, blue, pink round dotty lanterns (the middle two swap in the changed picture). */
function rightLanterns(swap: boolean): LanternOpts[] {
  const blue = V.lanterns[4];
  const pink = V.lanterns[3];
  const cols = swap ? [blue, blue, pink, pink] : [blue, pink, blue, pink];
  return cols.map((color) => ({ color, shape: 'round', pattern: 'dots' }));
}

/** A rope of lanterns with a steady glow behind each lantern (the glow never changes). */
function lanternRope(r: typeof ROPE_L, lanterns: LanternOpts[]): string {
  let s = '';
  for (const t of TS) {
    const [px, py] = ropeAt(r, t);
    s += circle(px, py + 28, 44, url('lvLanternGlow'));
  }
  s += path(`M${r[0]} ${r[1]}Q${n((r[0] + r[2]) / 2)} ${n((r[1] + r[3]) / 2 + r[4] * 2)} ${r[2]} ${r[3]}`, 'none', stroke('#A98BB0', 2.6));
  lanterns.forEach((lo, i) => {
    const [px, py] = ropeAt(r, TS[i]);
    s += paperLantern(px, py, LS, { cord: 8, lit: true, glow: false, ...lo });
  });
  return s;
}

/** Drumstick held from (x0, y0) with its round head at (x1, y1) (local coords). */
function drumStick(x0: number, y0: number, x1: number, y1: number): string {
  const d = `M${x0} ${y0}L${x1} ${y1}`;
  return path(d, 'none', stroke(V.woodLine, 8)) + path(d, 'none', stroke(V.wood, 4)) + circle(x1, y1, 8, V.red, stroke(V.redDeep, 2.4)) + circle(x1 - 2.5, y1 - 2.5, 2.4, '#FFFFFF', { opacity: 0.7 });
}

/* ------------------------------------------------------------------ level */

export const level11: Level = {
  id: 'lv-11',
  title: 'The Grand Lantern Festival',
  findCount: 6,
  bigCount: 11,
  differences: [
    {
      id: 'tree',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'rect', x: 15, y: 238, w: 194, h: 142 },
      label: 'Pink or white blossoms?',
      say: 'The blossom tree is pink… and snowy white!',
    },
    {
      id: 'drum',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'circle', cx: 414, cy: 362, r: 62 },
      label: 'Red drum or blue drum?',
      say: "Dumpling's drum is red… and blue!",
    },
    {
      id: 'koi',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 464, y: 478, w: 140, h: 96 },
      label: '3 koi and 4 koi',
      say: 'Three koi… and four koi!',
      count: { a: koiPts(3), b: koiPts(4) },
    },
    {
      id: 'parasol',
      kind: 'add',
      theme: 'memory',
      hit: { type: 'rect', x: 86, y: 408, w: 106, h: 112 },
      label: 'Parasol or no parasol?',
      say: 'Suki is waving… and now she has a parasol!',
    },
    {
      id: 'kite',
      kind: 'shape',
      theme: 'shapes',
      hit: { type: 'rect', x: 574, y: 148, w: 100, h: 142 },
      label: 'Diamond or butterfly kite?',
      say: 'A diamond kite… and a butterfly kite!',
    },
    {
      id: 'kumo',
      kind: 'position',
      theme: 'position',
      hit: { type: 'rect', x: 612, y: 476, w: 156, h: 82 },
      label: 'Wings up or wings down?',
      say: "Kumo's wings are down… and up for a dance!",
    },
    // big-kid extras
    {
      id: 'lantern',
      kind: 'shape',
      theme: 'shapes',
      hit: { type: 'circle', cx: 128, cy: 90, r: 50 },
      label: 'Wide or tall lantern?',
      say: 'A wide lantern… and a tall one!',
    },
    {
      id: 'pattern',
      kind: 'pattern',
      theme: 'sequences',
      hit: { type: 'rect', x: 566, y: 46, w: 144, h: 86 },
      label: 'Blue-pink pattern mix-up',
      say: 'Blue, pink, blue, pink… oops, the lanterns are mixed up!',
    },
    {
      id: 'moon',
      kind: 'size',
      theme: 'size',
      hit: { type: 'circle', cx: MOON[0], cy: MOON[1], r: 60 },
      label: 'Big moon or small moon?',
      say: 'A big full moon… and a smaller one!',
    },
    {
      id: 'tail',
      kind: 'position',
      theme: 'position',
      hit: { type: 'rect', x: 704, y: 356, w: 81, h: 108 },
      label: "Ren's tail up or curled?",
      say: "Ren's tail is up high… and curled down low!",
    },
    {
      id: 'ducks',
      kind: 'direction',
      theme: 'left-right',
      hit: { type: 'rect', x: 204, y: 514, w: 196, h: 71 },
      label: 'Ducks walk left or right?',
      say: 'The ducks march this way… and that way!',
    },
  ],
  draw(c) {
    let s = defs(valleyDefs());

    /* ---------------- the full-moon sky */
    s += valleySky({ time: 'night' });
    s += skyStars(17, 24, { x: 16, y: 10, w: 768, h: 230 });
    s += circle(MOON[0], MOON[1], 124, url('lvMoonGlow'));
    s += moon(MOON[0], MOON[1], c.pick('moon', 52, 38), { mood: 'calm', glow: false });

    /* ---------------- kites dancing in the moonlight (strings run down to Suki and Ren) */
    const sukiPaw: [number, number] = [SUKI[0] - 40 * SUKI[2], SUKI[1] - 38 * SUKI[2]];
    const renPaw: [number, number] = [REN[0] - 62 * REN[2], REN[1] - 110 * REN[2]];
    s += kite(FISH_KITE[0], FISH_KITE[1], FISH_KITE[2], { shape: 'fish', color: '#FF9EC4', accent: '#FFFFFF', line: sukiPaw, rot: -8, mood: 'joy' });
    s += kite(KITE[0], KITE[1], KITE[2], { shape: c.pick('kite', 'diamond', 'butterfly'), color: '#FFD66B', accent: '#8EC8FF', bows: 3, line: renPaw, rot: 8 });

    /* ---------------- the valley behind the festival */
    s += mistyMountains(304, { time: 'night', seed: 21, height: 0.62, layers: 2 });
    s += firework(296, 168, 22, { style: 'peony', color: '#FFAE6B', color2: '#FFE38A', rays: 10, trail: true });
    s += firework(512, 170, 20, { style: 'burst', color: '#86DDB0', color2: '#FFFFFF', rays: 10, trail: true });
    s += meadow(300, { time: 'night', seed: 5, flowers: 4, wave: 8 });

    /* ---------------- blossom trees and food stalls along the back */
    s += blossomTree(TREE_L[0], TREE_L[1], TREE_L[2], { blossom: c.pick('tree', V.blossom, '#FFFFFF'), flowers: 4, falling: 0, lanterns: [V.lanterns[4]], seed: 4 });
    s += blossomTree(TREE_R[0], TREE_R[1], TREE_R[2], { flowers: 4, falling: 0, lanterns: [V.lanterns[0]], flip: true, seed: 6 });
    s += foodStall(STALL_L[0], STALL_L[1], STALL_L[2], { awning: V.red, curtain: '#8EC8FF', lanterns: [V.lanterns[2], V.lanterns[3]], lit: true, sign: V.red, baskets: 2, bowls: 1 });
    s += foodStall(STALL_R[0], STALL_R[1], STALL_R[2], { awning: '#8EC8FF', roof: '#B9A2FF', curtain: '#FF9EC4', lanterns: [V.lanterns[6], V.lanterns[1]], lit: true, sign: '#FFAE6B', baskets: 0, bowls: 0 });
    const counter = STALL_R[1] - 84 * STALL_R[2];
    s += mooncake(518, counter, 12) + mooncake(540, counter + 1, 11, { pattern: 'petals' }) + teapot(592, counter, 0.36, { color: '#FFC4D8', pattern: 'dots', steam: true }) + teacup(620, counter, 0.52, { color: '#FFE38A' });

    /* ---------------- Dumpling beats the big festival drum */
    const sticks = drumStick(-62, -110, -92, -170) + drumStick(62, -110, 94, -166);
    s += dumpling(DUMP[0], DUMP[1], { s: DUMP[2], pose: 'cheer', mood: 'joy', scarf: '#FFD66B', shadow: false, holding: sticks });
    s += festivalDrum(DRUM[0], DRUM[1], DRUM[2], { color: c.pick('drum', V.red, '#7FB8F2'), sticks: false, flower: '#FFC4D8' });
    s += sparkle(338, 300, 7, '#FFF6D6') + sparkle(486, 296, 6, '#FFF6D6');

    /* ---------------- Ren flies his kite on the right */
    s += ren(REN[0], REN[1], { s: REN[2], pose: 'wave', mood: 'joy', flip: true, scarf: '#B9A2FF', hat: '#86DDB0', tail: c.pick('tail', 'up', 'low') });

    /* ---------------- the koi pond with Goldie */
    s += koiPond(POND[0], POND[1], POND[2], POND[3], { time: 'night', lilies: 0, seed: 3 });
    s += lilyPad(326, 512, 0.62, { flower: '#FFC4D8', rot: 30 }) + lilyPad(430, 556, 0.5, { rot: 80 }) + lilyPad(366, 544, 0.46, { flower: '#FFFFFF', rot: 10 });
    KOI.slice(0, c.pick('koi', 3, 4)).forEach(([x, y, rot, col]) => (s += koi(x, y, KOI_S, col === '#FFFFFF' ? { color: '#F47C86', body: '#FFFFFF', spots: 1, rot } : { color: col, rot })));
    s += goldie(GOLDIE[0], GOLDIE[1], { pose: 'peek', s: GOLDIE[2], mood: 'joy', flower: '#FFC4D8', water: '#8088D2' });

    /* ---------------- Suki with her parasol, holding the fish kite */
    const brolly = c.on('parasol') ? parasol(64, -112, 0.9, { color: '#B9A2FF', accent: '#FFE0EC', pattern: 'petals', rot: 8 }) : '';
    s += suki(SUKI[0], SUKI[1], { s: SUKI[2], pose: 'wave', mood: 'joy', flower: '#FF9EC4', holding: brolly });
    s += grassTuft(170, 596, 0.9, '#4F5C9E') + grassTuft(20, 600, 0.8, '#4F5C9E');

    /* ---------------- the duck parade */
    const [dx, db, ds] = DUCKS;
    const span = 92 * ds + 2 * 52 * ds;
    s += c.on('ducks') ? ducklingLine(dx - span, db, { count: 3, s: ds, mama: true, flip: true, mood: 'joy' }) : ducklingLine(dx, db, { count: 3, s: ds, mama: true, mood: 'joy' });

    /* ---------------- Kumo dances */
    s += kumo(KUMO[0], KUMO[1], { s: KUMO[2], pose: c.pick('kumo', 'stand', 'cheer'), mood: 'joy', flip: true, scarf: '#FFAE6B' });
    s += grassTuft(782, 598, 0.9, '#4F5C9E');

    /* ---------------- lantern strings overhead, with sparrows on the ropes */
    s += lanternRope(ROPE_L, leftLanterns(c.pick('lantern', 'drum', 'tall')));
    s += lanternRope(ROPE_R, rightLanterns(c.on('pattern')));
    const [s1x, s1y] = ropeAt(ROPE_L, 0.11);
    const [s2x, s2y] = ropeAt(ROPE_R, 0.9);
    s += sparrow(s1x, s1y + 2, 0.5, { flip: true }) + sparrow(s2x, s2y + 2, 0.5);

    /* ---------------- drifting petals and twinkles */
    s += fallingPetals(29, 8, { x: 230, y: 230, w: 340, h: 60 });
    const r = rng(11);
    for (const [x, y] of [
      [30, 214],
      [262, 250],
      [760, 236],
      [470, 452],
      [214, 470],
    ] as const)
      s += sparkle(x, y, 5 + r() * 4, '#FFF6D6', 0.9);
    return s;
  },
  sticker: {
    id: 'st-lv-11',
    name: 'Drummer Dumpling',
    draw: () => {
      const sticks = drumStick(-62, -110, -92, -170) + drumStick(62, -110, 94, -166);
      return (
        defs(valleyDefs()) +
        circle(100, 100, 88, '#5B5AB0', { opacity: 0.95 }) +
        circle(100, 100, 88, 'none', stroke('#B48ECB', 4)) +
        skyStars(5, 7, { x: 24, y: 30, w: 152, h: 70 }) +
        circle(100, 82, 76, url('lvMoonGlow')) +
        moon(100, 82, 50, { glow: false }) +
        dumpling(100, 146, { s: 0.58, pose: 'cheer', mood: 'joy', scarf: '#FFD66B', shadow: false, holding: sticks }) +
        festivalDrum(104, 190, 0.82, { sticks: false, flower: '#FFC4D8' }) +
        sparkle(30, 120, 7, '#FFF6D6') +
        sparkle(172, 126, 6, '#FFF6D6')
      );
    },
  },
};

