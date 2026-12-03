/**
 * Level 3 — Baobab Treehouse.
 * A giant baobab with a little thatched treehouse in its crown, strung with bunting. Ziggy has
 * already reached the platform and cheers Jabari on as he climbs the rope ladder. Songbirds
 * sing on the acacia, washing flaps on the line, Kito cheers from below, a tortoise plods past
 * the roots and three baskets of fruit wait for a treetop picnic.
 * Practises colours, patterns, position, counting, left & right and nature.
 */
import type { Level, Point } from '../../core/types.ts';
import { circle, cloud, defs, ellipse, n, path, stroke } from '../../art/kit.ts';
import { gazelleHerd, jabari, kito, songbird, tortoise, ziggy } from './characters.ts';
import {
  SV,
  acacia,
  aloe,
  baobab,
  basket,
  bloom,
  bunting,
  bush,
  farPlain,
  farTrees,
  flowerPatch,
  fruit,
  grassTuft,
  haze,
  hotAirBalloon,
  mountains,
  pot,
  savannaDefs,
  savannaGround,
  savannaSheet,
  sky,
  sun,
  tallGrass,
  textile,
} from './props.ts';
import type { Pattern } from './props.ts';

/* ------------------------------------------------------------------ layout */

const HORIZON = 332;
const GROUND = 362;
/** The giant baobab: trunk foot x, base, scale. */
const BAO: [number, number, number] = [292, 574, 1.12];
/** Scene point of a local baobab point. */
const bao = (lx: number, ly: number): [number, number] => [BAO[0] + lx * BAO[2], BAO[1] + ly * BAO[2]];
/** The treehouse platform (scene y) and the ladder's centre line (scene x). */
const PLATFORM_Y = bao(0, -246)[1];
const LADDER_X = bao(-43, 0)[0];
/** Jabari on the ladder: ground y low down, or high up near the platform. */
const JAB_LOW = 548;
const JAB_HIGH = 430;
const JAB_S = 0.56;
/** The hollow in the trunk. */
const HOLLOW: [number, number] = [364, 438];

/** The acacia and its singing birds (feet points); the third only lands in the changed picture. */
const ACACIA: [number, number, number] = [664, 360, 0.72];
const BIRDS: Array<[number, number, string, boolean]> = [
  [622, 192, SV.birds[0], false],
  [660, 186, SV.birds[4], true],
  [698, 192, SV.birds[2], true],
];
const birdPts = (count: number): Point[] => BIRDS.slice(0, count).map(([x, y]) => [x, y - 22] as Point);

/** The washing line: from a peg on the baobab to a pole, and its cloths (centre x, width, height, pattern, colours). */
const LINE: [number, number, number, number] = [424, 380, 752, 386];
const LINE_SAG = 16;
const CLOTHS: Array<[number, number, number, Pattern, string[]]> = [
  [496, 58, 62, 'stripes', ['#FFE3B8', SV.coral, SV.marigold]],
  [590, 70, 62, 'zigzag', ['#E9F6FF', SV.teal, SV.violet]],
  [680, 58, 62, 'diamonds', ['#FFE6F0', SV.pink, SV.marigold]],
];
/** y of the washing line at x. */
function lineY(x: number): number {
  const [x0, y0, x1, y1] = LINE;
  const t = (x - x0) / (x1 - x0);
  return (1 - t) * (1 - t) * y0 + 2 * t * (1 - t) * ((y0 + y1) / 2 + LINE_SAG * 2) + t * t * y1;
}

/** The mango basket on the picnic mat (base point, scale) and its big mangoes (centres). */
const MANGO: [number, number, number] = [626, 576, 1.15];
const MANGO_RIM = MANGO[1] - 46 * MANGO[2];
const mangoPts = (count: number): Point[] =>
  (count === 3 ? [-30, 0, 30] : [-39, -13, 13, 39]).map((dx, i) => [MANGO[0] + dx, n(MANGO_RIM - 6 - (i % 2) * 9)] as Point);

/** The tortoise plodding past the roots towards the picnic. */
const TORT: [number, number, number] = [394, 578, 1.18];
/** Kito cheering Jabari on from the ground. */
const KITO: [number, number, number] = [110, 568, 0.8];

/* ------------------------------------------------------------------ local helpers */

/** A round hollow in the trunk; `bird` puts a sleepy songbird inside. */
function hollow(x: number, y: number, bird: boolean): string {
  let s = ellipse(x, y, 25, 33, '#8A5A55', stroke(SV.baobabLine, 4)) + ellipse(x, y + 9, 17, 20, '#6E4446', { opacity: 0.6 });
  if (bird) s += songbird(x - 2, y + 30, 1.12, { color: SV.birds[3], flip: true, sleepy: true });
  s += path(`M${x - 20} ${y - 19}Q${x} ${y - 42} ${x + 20} ${y - 19}`, 'none', { ...stroke('#F7E2D6', 4), opacity: 0.8 });
  return s;
}

/** A woven picnic mat lying on the grass, centred on (x, y). */
function mat(x: number, y: number, w: number, h: number): string {
  const d = `M${x - w / 2} ${y}L${x - w / 2 + 30} ${y - h}H${x + w / 2 - 30}L${x + w / 2} ${y}Z`;
  let s = path(d, '#FFE7BF', stroke('#D9AE76', 3));
  for (let i = 1; i < 5; i++) {
    const t = i / 5;
    s += path(`M${n(x - w / 2 + 30 * (1 - t))} ${n(y - h * (1 - t))}H${n(x + w / 2 - 30 * (1 - t))}`, 'none', { ...stroke(i % 2 ? SV.coral : SV.teal, 4), opacity: 0.7 });
  }
  return s + path(d, 'none', stroke('#D9AE76', 3));
}

/** Wooden washing-line pole standing on (x, base) with its top at y. */
const pole = (x: number, base: number, top: number): string =>
  path(`M${x} ${base}V${top}`, 'none', stroke(SV.woodLine, 11)) + path(`M${x} ${base}V${top}`, 'none', stroke(SV.wood, 6)) + circle(x, top - 2, 6, SV.woodDeep, stroke(SV.woodLine, 2.6));

/* ------------------------------------------------------------------ level */

export const level3: Level = {
  id: 'sa-3',
  title: 'Baobab Treehouse',
  findCount: 4,
  bigCount: 6,
  differences: [
    {
      id: 'roof',
      kind: 'color',
      theme: 'colors',
      hit: {
        type: 'poly',
        points: [
          [196, 246],
          [292, 116],
          [388, 246],
        ],
      },
      label: 'Yellow roof or pink roof?',
      say: 'A yellow straw roof… and a pink roof!',
    },
    {
      id: 'cloth',
      kind: 'pattern',
      theme: 'patterns',
      hit: { type: 'rect', x: 548, y: 392, w: 84, h: 78 },
      label: 'Zigzags or spots?',
      say: 'A cloth with zigzags… and a cloth with spots!',
    },
    {
      id: 'jabari',
      kind: 'position',
      theme: 'position',
      hit: { type: 'rect', x: 194, y: 320, w: 100, h: 238 },
      label: 'Low on the ladder or high?',
      say: 'Jabari is low on the ladder… and high up, nearly at the top!',
    },
    {
      id: 'mangoes',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 564, y: 484, w: 124, h: 60 },
      label: '3 mangoes and 4 mangoes',
      say: 'Three juicy mangoes… and four!',
      count: { a: mangoPts(3), b: mangoPts(4) },
    },
    {
      id: 'birds',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 590, y: 136, w: 148, h: 64 },
      label: '2 birds and 3 birds',
      say: 'Two little birds singing… and three!',
      count: { a: birdPts(2), b: birdPts(3) },
    },
    {
      id: 'tortoise',
      kind: 'direction',
      theme: 'left-right',
      hit: { type: 'rect', x: 306, y: 500, w: 174, h: 84 },
      label: 'Walking left or right?',
      say: 'The tortoise walks one way… and the other way!',
    },
    // replay extra
    {
      id: 'hollow',
      kind: 'add',
      theme: 'nature',
      hit: { type: 'circle', cx: HOLLOW[0], cy: HOLLOW[1] + 2, r: 40 },
      label: 'Empty hollow or a bird?',
      say: 'The hollow is empty… and a little bird is napping inside!',
    },
  ],
  draw(c) {
    let s = defs(savannaDefs());

    /* sky */
    s += sky('day');
    s += sun(82, 78, 36, { mood: 'joy' });
    s += cloud(476, 70, 0.6) + cloud(730, 112, 0.42, { opacity: 0.95 }) + cloud(170, 168, 0.36, { opacity: 0.9 });
    s += hotAirBalloon(520, 122, 0.38, { pattern: 'hearts', colors: [SV.violet, SV.sky], accent: '#FFFFFF' });

    /* far landscape */
    s += mountains(HORIZON, { height: 70, seed: 9, peaks: 4 });
    s += farPlain(HORIZON - 6, GROUND + 4, { seed: 7 });
    s += farTrees(12, 7, HORIZON, { s: 0.9 });
    s += haze(HORIZON + 2, { h: 44 });
    s += gazelleHerd(470, 350, { count: 3, s: 0.24, seed: 6, graze: [1] });
    s += savannaGround(GROUND, { seed: 17, wave: 10 });

    /* the acacia and its singing birds */
    s += acacia(ACACIA[0], ACACIA[1], ACACIA[2], { tiers: 2, nests: 2 });
    for (const [x, y, col, flip] of BIRDS.slice(0, c.pick('birds', 2, 3))) s += songbird(x, y, 1.2, { color: col, flip });

    /* the washing line */
    const [x0, y0, x1, y1] = LINE;
    s += pole(x1, 466, y1 - 6);
    s += path(`M${x0} ${y0}Q${(x0 + x1) / 2} ${(y0 + y1) / 2 + LINE_SAG * 2} ${x1} ${y1}`, 'none', stroke('#B98A5E', 2.6));
    CLOTHS.forEach(([x, w, h, pattern, colors], i) => {
      const kind: Pattern = i === 1 ? c.pick('cloth', pattern, 'dots') : pattern;
      s += textile(x, lineY(x) + 2, w, h, { pattern: kind, colors, rod: false });
      s += path(`M${x - w / 2 + 8} ${lineY(x - w / 2 + 8) - 4}v10M${x + w / 2 - 8} ${lineY(x + w / 2 - 8) - 4}v10`, 'none', stroke(SV.woodLine, 4));
    });

    /* the giant baobab with its treehouse and rope ladder */
    s += baobab(BAO[0], BAO[1], BAO[2], {
      fruit: 2,
      roof: c.on('roof') ? '#FFA3BE' : undefined,
      door: SV.teal,
      bunting: [SV.coral, SV.marigold, SV.sky, SV.mint, SV.pink, SV.violet],
    });
    s += hollow(HOLLOW[0], HOLLOW[1], c.on('hollow'));
    s += pot(bao(-80, -262)[0], PLATFORM_Y - 14, 0.4, { plant: SV.leafDeep, pattern: 'zigzag' });
    s += bunting(bao(90, -282)[0], bao(90, -282)[1], 642, 300, { flags: 7, sag: 14, size: 15, colors: [SV.marigold, SV.teal, SV.coral, SV.violet] });

    /* Ziggy has made it to the top; Jabari is climbing */
    s += ziggy(bao(-74, 0)[0], PLATFORM_Y - 10, { s: 0.48, pose: 'cheer', mood: 'joy', stripes: 4, bow: SV.pink });
    const jy = c.pick('jabari', JAB_LOW, JAB_HIGH);
    s += jabari(LADDER_X, jy, { s: JAB_S, pose: 'cheer', mood: 'joy', shadow: false });

    /* the picnic: a mat and three baskets of fruit */
    s += mat(630, 588, 300, 48);
    s += basket(530, 576, 0.82, { fill: 'oranges', count: 3, band: SV.teal, band2: SV.marigold, pattern: 'triangles' });
    for (const [x, y] of mangoPts(c.pick('mangoes', 3, 4))) s += fruit(x, y, 15, 'mango');
    s += basket(MANGO[0], MANGO[1], MANGO[2], { band: SV.coral, band2: SV.teal, pattern: 'zigzag' });
    s += basket(726, 578, 0.84, { fill: 'bananas', count: 2, band: SV.violet, band2: SV.marigold, pattern: 'checks', shape: 'handle' });

    /* the tortoise and the plants around the roots */
    s += tortoise(TORT[0], TORT[1], TORT[2], { mood: 'happy', flip: c.on('tortoise') });
    s += bush(34, 452, 0.72, { berries: 4 }) + aloe(186, 452, 0.42, { spikes: 1 });
    s += kito(KITO[0], KITO[1], { s: KITO[2], pose: 'cheer', trunk: 'up', mood: 'joy', look: 1, hat: '#F2DDAE' });
    s += flowerPatch(11, 3, { x: 196, y: 578, w: 60, h: 18 }, [SV.pink, SV.marigold, '#FFFFFF'], { s: 0.8 });
    s += grassTuft(788, 520, 0.8, { flip: true }) + grassTuft(20, 560, 0.8);
    s += tallGrass(-14, 30, 612, { h: 60, seed: 4 }) + tallGrass(772, 814, 612, { h: 60, seed: 12 });
    s += bloom(784, 598, 0.8, SV.pink) + bloom(292, 598, 0.75, SV.violet, { kind: 'star' });
    return s;
  },
  sticker: {
    id: 'st-sa-3',
    name: 'Cosy Treehouse',
    draw: () =>
      savannaSheet() +
      path('M18 186Q100 170 182 186Q176 198 100 198Q24 198 18 186Z', '#F7D78C', stroke('#E2B05E', 3)) +
      baobab(100, 190, 0.45, { fruit: 2, door: SV.teal, bunting: [SV.coral, SV.marigold, SV.sky, SV.mint, SV.pink, SV.violet] }) +
      jabari(78, 170, { s: 0.3, pose: 'cheer', mood: 'joy', shadow: false }),
  },
};
