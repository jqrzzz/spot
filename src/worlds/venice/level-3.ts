/**
 * Level 3 — Lantern Night on the Lagoon (the finale).
 * The festival night: out on the wide lagoon the city is a twinkly silhouette of domes and lit
 * windows, the moon smiles down, and fireworks pop over the water. Gilda rows Waddles in her
 * gondola with its little lantern glowing, Tock holds up a lantern on a pole from his rowing boat,
 * Biscotti floats by under a string of lanterns, Flora watches from the quay by the old lamp and
 * Ember zooms between the sparkles. Lantern boats bob far away and gulls glide home.
 */
import type { Level, Point } from '../../core/types.ts';
import { circle, darken, defs, ellipse, heart, n, path, rng, star, stroke } from '../../art/kit.ts';
import { biscotti, ember, flora, tock, waddles } from '../castle-town/characters.ts';
import { gilda, gull } from './characters.ts';
import {
  VE,
  burst,
  glitter,
  gondola,
  lantern,
  lanternBoat,
  lanternString,
  moon,
  mooringPole,
  place,
  quay,
  ripples,
  skyline,
  sparkle,
  streetLamp,
  veniceDefs,
  veniceSky,
  water,
} from './props.ts';
import type { BurstStyle } from './props.ts';

/* ------------------------------------------------------------------ layout */

const HORIZON = 300;

/** Sky: the moon, the shooting star, the big firework and the little firework group. */
const MOON: [number, number, number] = [96, 88, 36];
const STAR_HEAD: Point = [226, 82];
const BIG: [number, number] = [404, 124];
type Burst = [number, number, number, string, string, BurstStyle];
const GROUP: Burst[] = [
  [566, 70, 30, VE.carnival[2], '#FFFFFF', 'ring'],
  [660, 48, 26, VE.carnival[1], '#FFFFFF', 'star'],
  [730, 110, 30, VE.carnival[4], '#FFF3C8', 'willow'],
];
const GROUP_EXTRA: Burst = [632, 134, 40, '#B99BFF', '#FFF3C8', 'peony'];

/** The gulls gliding home (direction change). */
const GULLS: Array<[number, number, number]> = [
  [168, 222, 0.6],
  [228, 200, 0.54],
  [286, 228, 0.58],
];

/** Far lantern boats bobbing on the left (count change). */
const FAR_BOATS: Array<[number, number, number]> = [
  [72, 326, 0.44],
  [250, 328, 0.42],
];
const FAR_EXTRA: [number, number, number] = [161, 320, 0.4];
const farPt = ([x, y, k]: [number, number, number]): Point => [x, y - 52 * k];

/** The quay (bottom left) with Flora and the old lamp. */
const QUAY = { x1: 248, top: 470, edge: 494, wl: 540 };
const FLORA: [number, number, number] = [104, 486, 0.8];
const LAMP: [number, number, number] = [222, 482, 70];
const lampY = LAMP[1] - LAMP[2] - 12;
const floraEyes: Point = [FLORA[0], FLORA[1] - 86 * FLORA[2]];

/** Tock's little boat (middle) and his lantern pole, up high or down low. */
const TOCK_BOAT: [number, number, number] = [420, 404, 0.62];
/** Tock's x and scale (he sits in the boat). */
const TOCK: [number, number] = [430, 0.44];
const POLE_FOOT: Point = [446, 378];
const POLE_UP: Point = [462, 286];
const POLE_DOWN: Point = [506, 352];

/** The lantern string between two mooring poles (right, colour pattern change). */
const STRING = { x0: 604, y0: 352, x1: 768, y1: 340, sag: 34, r: 15 };
const STRING_A = [VE.carnival[0], VE.carnival[2], VE.carnival[0], VE.carnival[2], VE.carnival[0]];
const STRING_B = [VE.carnival[0], VE.carnival[0], VE.carnival[2], VE.carnival[0], VE.carnival[0]];

/** Gilda's gondola (front middle) and Biscotti's lantern boat (front right). */
const BOAT: [number, number, number] = [452, 562, 0.86];
const BIS_BOAT: [number, number, number] = [704, 540, 0.84];

/** Little floating candle lanterns drifting on the water: [x, y, scale, colour index]. */
const FLOATERS: Array<[number, number, number, number]> = [
  [46, 568, 1, 0],
  [170, 580, 0.9, 1],
  [270, 548, 0.8, 2],
  [612, 584, 0.9, 4],
  [530, 452, 0.7, 1],
  [318, 420, 0.62, 0],
  [560, 396, 0.56, 3],
];

/* ------------------------------------------------------------------ helpers */

/** A little paper boat lantern with a candle glow, floating at (x, y). */
function floater(x: number, y: number, k: number, color: string): string {
  let a = circle(x, y - 12 * k, 26 * k, '#FFE9A0', { opacity: 0.16 });
  a += path(`M${n(x - 18 * k)} ${n(y - 6 * k)}L${n(x + 18 * k)} ${n(y - 6 * k)}L${n(x + 11 * k)} ${n(y + 4 * k)}H${n(x - 11 * k)}Z`, color, stroke(darken(color, 0.36), 2));
  a += path(`M${n(x - 9 * k)} ${n(y - 6 * k)}L${n(x - 6 * k)} ${n(y - 22 * k)}H${n(x + 6 * k)}L${n(x + 9 * k)} ${n(y - 6 * k)}Z`, '#FFF3C4', stroke('#E8B64A', 1.8));
  a += path(`M${n(x)} ${n(y - 12 * k)}q${n(-3 * k)} ${n(-4 * k)} 0 ${n(-8 * k)}q${n(3 * k)} ${n(4 * k)} 0 ${n(8 * k)}Z`, '#FFB347');
  a += path(`M${n(x - 20 * k)} ${n(y + 6 * k)}q${n(10 * k)} ${n(-4 * k)} ${n(20 * k)} 0t${n(20 * k)} 0`, 'none', { ...stroke('#C2C8F5', 2), opacity: 0.6 });
  return a;
}

/** Twinkly reflections of the city's lit windows just below the horizon. */
function cityGlints(): string {
  const r = rng(31);
  let d = '';
  for (let i = 0; i < 46; i++) {
    const x = 8 + r() * 784;
    const y = HORIZON + 5 + r() * 12;
    d += `M${n(x)} ${n(y)}v${n(3 + r() * 5)}`;
  }
  return path(d, 'none', { ...stroke('#FFE79A', 2.2), opacity: 0.55 });
}

/** A shooting star with a soft tapering tail, its head at (x, y), flying down-left. */
function shootingStar(x: number, y: number): string {
  let a = path(`M${x + 4} ${y - 10}L${x + 92} ${y - 52}L${x + 10} ${y + 6}Z`, '#FFF3C8', { opacity: 0.45 });
  a += path(`M${x + 6} ${y - 4}L${x + 70} ${y - 36}`, 'none', { ...stroke('#FFFFFF', 3), opacity: 0.8 });
  a += circle(x, y, 18, '#FFF3B0', { opacity: 0.25 });
  a += star(x, y, 13, '#FFE27A', { outline: '#E8B64A', width: 2.4, inner: 0.48, rot: -12 });
  a += sparkle(x + 30, y - 30, 5, '#FFFFFF') + sparkle(x + 58, y - 30, 4, '#FFF3C8');
  return a;
}

/** Tock's lantern pole from his paws to `tip`, with the lantern hanging from the tip. */
function lanternPole(tip: Point): string {
  const [fx, fy] = POLE_FOOT;
  const [tx, ty] = tip;
  let a = path(`M${fx} ${fy}L${tx} ${ty}`, 'none', stroke(VE.woodLine, 6)) + path(`M${fx} ${fy}L${tx} ${ty}`, 'none', stroke(VE.wood, 3));
  a += path(`M${tx} ${ty}V${ty + 10}`, 'none', stroke('#6E64A6', 2));
  a += lantern(tx, ty + 22, 12, { color: VE.carnival[1], lit: true });
  return a;
}

/* ------------------------------------------------------------------ level */

export const level3: Level = {
  id: 've-3',
  title: 'Lantern Night on the Lagoon',
  findCount: 5,
  bigCount: 11,
  differences: [
    {
      id: 'hull',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'poly', points: [[BOAT[0] - 140, BOAT[1] - 74], [BOAT[0] - 90, BOAT[1] - 74], [BOAT[0] - 90, BOAT[1] - 36], [BOAT[0] + 134, BOAT[1] - 50], [BOAT[0] + 134, BOAT[1] + 22], [BOAT[0] - 140, BOAT[1] + 22]] },
      label: 'Purple boat or blue boat?',
      say: 'Gilda’s gondola is purple… and blue!',
    },
    {
      id: 'fireworks',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'ellipse', cx: 646, cy: 104, rx: 114, ry: 80 },
      label: '3 fireworks and 4 fireworks',
      say: 'Three little fireworks… and four! Pop, pop!',
      count: { a: GROUP.map(([x, y]) => [x, y] as Point), b: [...GROUP, GROUP_EXTRA].map(([x, y]) => [x, y] as Point) },
    },
    {
      id: 'lamp',
      kind: 'remove',
      theme: 'memory',
      hit: { type: 'circle', cx: LAMP[0], cy: lampY + 2, r: 52 },
      label: 'Lamp on or lamp off?',
      say: 'The old lamp glows… and now it is dark!',
    },
    {
      id: 'burst',
      kind: 'size',
      theme: 'size',
      hit: { type: 'circle', cx: BIG[0], cy: BIG[1], r: 70 },
      label: 'Big firework or small one?',
      say: 'A small pink firework… and a great big one!',
    },
    {
      id: 'moon',
      kind: 'shape',
      theme: 'shapes',
      hit: { type: 'circle', cx: MOON[0], cy: MOON[1], r: 50 },
      label: 'Round moon or crescent moon?',
      say: 'A round full moon… and a thin crescent moon!',
    },
    {
      id: 'gulls',
      kind: 'direction',
      theme: 'left-right',
      hit: { type: 'rect', x: 128, y: 166, w: 196, h: 94 },
      label: 'Gulls fly left or right?',
      say: 'The gulls fly home this way… and that way!',
    },
    {
      id: 'boats',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 22, y: 276, w: 280, h: 62 },
      label: '2 boats and 3 boats',
      say: 'Two little lantern boats far away… and three!',
      count: { a: FAR_BOATS.map(farPt), b: [...FAR_BOATS, FAR_EXTRA].map(farPt) },
    },
    {
      id: 'star',
      kind: 'add',
      theme: 'nature',
      hit: { type: 'rect', x: 196, y: 24, w: 128, h: 82 },
      label: 'Shooting star or no star?',
      say: 'Whoosh! A shooting star zooms across the sky!',
    },
    {
      id: 'flora',
      kind: 'expression',
      theme: 'emotions',
      hit: { type: 'rect', x: FLORA[0] - 52, y: floraEyes[1] - 58, w: 104, h: 96 },
      label: 'Happy or heart eyes?',
      say: 'Flora loves the fireworks so much!',
    },
    {
      id: 'pole',
      kind: 'position',
      theme: 'position',
      hit: { type: 'rect', x: 434, y: 262, w: 104, h: 144 },
      label: 'Lantern up or down?',
      say: 'Tock holds his lantern up high… and down low!',
    },
    {
      id: 'string',
      kind: 'pattern',
      theme: 'sequences',
      hit: { type: 'rect', x: 586, y: 326, w: 198, h: 100 },
      label: 'Which lantern pattern?',
      say: 'Pink, blue, pink, blue… and pink, pink, blue!',
    },
  ],
  draw(c) {
    let s = defs(veniceDefs());
    s += veniceSky('night', { stars: 46, seed: 12 });

    /* the moon, fireworks and a shooting star */
    s += moon(MOON[0], MOON[1], MOON[2], { phase: c.pick('moon', 'full', 'crescent'), mood: 'happy' });
    if (c.on('star')) s += shootingStar(STAR_HEAD[0], STAR_HEAD[1]);
    s += burst(BIG[0], BIG[1], c.pick('burst', 34, 54), { color: VE.carnival[0], color2: VE.gold, style: 'peony', rays: 14 });
    for (const [x, y, r, col, col2, st] of c.on('fireworks') ? [...GROUP, GROUP_EXTRA] : GROUP) s += burst(x, y, r, { color: col, color2: col2, style: st });

    /* gulls gliding home */
    for (const [x, y, k] of GULLS) s += gull(x, y, k, { pose: 'fly', flip: c.on('gulls'), mood: 'happy' });

    /* the twinkly city across the lagoon */
    s += skyline(HORIZON, { mode: 'night', lit: true, height: 40, seed: 9, domes: [[470, 60, 104], [408, 34, 62], [532, 34, 62]], tower: [330, 22, 140] });
    s += water(HORIZON, 600, { mode: 'night', seed: 13, ripples: 22 });
    s += path(`M0 ${HORIZON + 1}H800`, 'none', { ...stroke('#8E93D8', 3), opacity: 0.6 }) + cityGlints();
    s += glitter(MOON[0], HORIZON + 22, 470, { w: 70, color: '#FFF3C4', seed: 4, opacity: 0.7 });
    s += glitter(BIG[0], HORIZON + 22, 380, { w: 40, color: '#FF9FC4', seed: 6, opacity: 0.5 });
    s += glitter(650, HORIZON + 22, 336, { w: 50, color: '#9FE3FF', seed: 8, opacity: 0.45 });
    for (const [x, y, k, ci] of FLOATERS) s += floater(x, y, k, VE.carnival[ci]);

    /* Ember zooms between the sparkles */
    s += ember(560, 246, { s: 0.48, pose: 'fly', mood: 'joy', breath: 'sparkles', crown: true, shadow: false });

    /* far lantern boats */
    for (const [x, y, k] of c.on('boats') ? [...FAR_BOATS, FAR_EXTRA] : FAR_BOATS) s += lanternBoat(x, y, k, { lit: true, mode: 'night', lanterns: [VE.carnival[1], VE.carnival[0], VE.carnival[2]], hull: '#FF9DBE', trim: '#FFE9A8' });

    /* the lantern string on its poles */
    s += mooringPole(STRING.x0, 452, 0.72, { h: 150, b: VE.carnival[3], top: 'ball', mode: 'night' });
    s += mooringPole(STRING.x1, 440, 0.72, { h: 150, b: VE.carnival[3], top: 'ball', mode: 'night' });
    s += lanternString(STRING.x0, STRING.y0, STRING.x1, STRING.y1, STRING.sag, c.pick('string', STRING_A, STRING_B), { r: STRING.r, lit: true });

    /* Tock in his little boat with the lantern pole */
    const [tbx, tby, tbs] = TOCK_BOAT;
    s += lanternBoat(tbx, tby, tbs, { pole: 0, hull: '#8FD3C0', mode: 'night', passenger: tock((TOCK[0] - tbx) / tbs, 12, { s: TOCK[1] / tbs, pose: 'hold', mood: 'joy', goggles: 'up', shadow: false }) });
    s += lanternPole(c.on('pole') ? POLE_DOWN : POLE_UP);

    /* the quay, the old lamp and Flora */
    s += quay(-10, QUAY.x1, QUAY.top, QUAY.edge, QUAY.wl, { mode: 'night', rings: [60, 180] });
    s += place(streetLamp(0, 0, LAMP[2], { lit: !c.on('lamp'), color: '#4E4890' }), LAMP[0], LAMP[1], 1);
    s += flora(FLORA[0], FLORA[1], { s: FLORA[2], mood: c.pick('flora', 'happy', 'love'), carry: 'bouquet', flowers: [VE.carnival[0], '#FFFFFF', VE.carnival[1]], look: 0.6 });
    if (c.on('flora')) s += heart(FLORA[0] - 40, floraEyes[1] - 30, 12, '#FF7F9E', stroke('#C2506E', 2.4)) + heart(FLORA[0] + 2, floraEyes[1] - 46, 14, '#FF9DB4', stroke('#C2506E', 2.4)) + heart(FLORA[0] + 40, floraEyes[1] - 28, 12, '#FF7F9E', stroke('#C2506E', 2.4));

    /* Biscotti's lantern boat */
    const [bx, by, bs] = BIS_BOAT;
    s += path(`M${bx + 62 * bs} ${by - 18 * bs}V${by - 96 * bs}`, 'none', stroke(VE.woodLine, 5)) + path(`M${bx + 62 * bs} ${by - 18 * bs}V${by - 96 * bs}`, 'none', stroke(VE.wood, 2.4));
    s += lantern(bx + 62 * bs, by - 84 * bs, 11, { color: VE.carnival[2], lit: true });
    s += lanternBoat(bx, by, bs, { pole: 0, mode: 'night', hull: '#F2A48A', passenger: biscotti(-10, 0, { s: 0.56, pose: 'wave', mood: 'joy', hat: 'short', shadow: false, kerchief: VE.carnival[0] }), flip: true });

    /* Gilda rows Waddles home in the gondola */
    const [gx, gy, gs] = BOAT;
    const passenger = waddles(0, 0, { s: 0.5, pose: 'cheer', mood: 'joy', shadow: false, shield: false, cape: VE.carnival[3] });
    const rower = gilda(0, 0, { s: 0.62, pose: 'row', mood: 'happy', shadow: false, scarf: VE.carnival[0], ribbon: VE.carnival[1] });
    s += gondola(gx, gy, gs, { hull: c.pick('hull', VE.hull, '#3F86C2'), lantern: true, lit: true, cushion: '#E86F7E', passenger, rower, mode: 'night' });
    s += ripples(gx - 104, gy + 22, 66, { color: '#B9C2F5', opacity: 0.5 });

    s += sparkle(300, 440, 5, '#FFF3C8') + sparkle(560, 470, 6, '#FFF3C8') + sparkle(352, 300, 5, '#FFFFFF');
    return s;
  },
  sticker: {
    id: 'st-ve-3',
    name: 'Lantern Boat',
    draw: () =>
      defs(veniceDefs()) +
      circle(100, 100, 84, '#3F3A86', { opacity: 0.92 }) +
      burst(100, 38, 16, { color: VE.carnival[0], color2: VE.gold }) +
      sparkle(46, 62, 6, '#FFF3C8') +
      sparkle(158, 70, 5, '#FFFFFF') +
      ellipse(100, 160, 80, 14, '#5C6AC4', { opacity: 0.9 }) +
      lanternBoat(100, 160, 0.72, { pole: 150, lit: true, mode: 'night', lanterns: [VE.carnival[0], VE.carnival[1], VE.carnival[2], VE.carnival[4]], passenger: gilda(0, 0, { s: 0.46, pose: 'wave', mood: 'joy', shadow: false }) }) +
      sparkle(36, 124, 6, '#FFF3C8') +
      sparkle(170, 114, 7, '#FFF3C8'),
  },
};
