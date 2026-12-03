/**
 * Level 5 — Canal Boat Ride.
 * A golden evening on the canal: Tock rows the little gondola while Waddles and Flora ride along,
 * gliding towards the old arched bridge where Biscotti and Ember lean over the parapet to wave.
 * Tall canal houses with flower boxes line the far quay, the lamps are coming on, swans and a
 * line of ducklings paddle by, and striped mooring posts stand in the water.
 */
import type { Level, Point } from '../../core/types.ts';
import { circle, darken, defs, ellipse, n, path, rect, stroke } from '../../art/kit.ts';
import { biscotti, duckling, ducklingPoints, ember, flora, swan, tock, waddles } from './characters.ts';
import {
  T,
  bridge,
  bridgeDeckY,
  canal,
  castleTownDefs,
  flowerPot,
  gableHouse,
  gableHouseWindows,
  gondola,
  moon,
  mooringPost,
  place,
  sky,
  sparkle,
  streetLamp,
  sun,
  sunsetCloud,
  timberHouse,
} from './props.ts';

/* ------------------------------------------------------------------ layout */

const QUAY = 300;
const CANAL_TOP = 330;
const BRIDGE: [number, number, number] = [420, 432, 1.2];
const BOAT: [number, number, number] = [404, 522, 1.15];
const SUN: [number, number] = [112, 90];
/** The lamp on the left end of the bridge (on or off). */
const LAMP: [number, number, number] = [258, 336, 1.3];
const LAMP_H = 64;
/** Scene centre of a bridge lamp's lantern. */
const lanternY = LAMP[1] - (LAMP_H + 12) * LAMP[2];

/** Swans on the right; the third only glides in in the changed picture. */
const SWANS: Array<[number, number, number]> = [
  [612, 578, 0.7],
  [700, 552, 0.64],
];
const SWAN_EXTRA: [number, number, number] = [742, 506, 0.56];
const swanPt = ([x, y, s]: [number, number, number]): Point => [x - 6 * s, y - 30 * s];

/** The ducklings paddle between the quay and the boat (facing right, or turned round to the left). */
const DUCKS = { x0: 64, x1: 196, y: 476, s: 0.62, count: 4 };

/** The canal houses on the far quay: [x, scale, gable, wall, shutters, flower-box colours]. */
type House = [number, number, 'step' | 'bell' | 'neck' | 'point', string, string | false, string[] | false];
const HOUSES: House[] = [
  [40, 0.72, 'bell', T.walls[1], false, [T.brights[0], '#FFFFFF']],
  [262, 0.74, 'step', T.walls[3], T.shutters[4], false],
  [344, 0.68, 'neck', T.walls[4], false, [T.brights[3], '#FFFFFF']],
  [430, 0.76, 'point', T.walls[5], T.shutters[0], false],
  [514, 0.7, 'bell', T.walls[2], false, [T.brights[1], '#FFFFFF']],
];
/** The house on the right whose gable changes shape. */
const GABLE_HOUSE: [number, number] = [742, 0.8];

/* ------------------------------------------------------------------ local helpers */

/** Circle as path commands (so many little flowers can share one <path>). */
const dot = (x: number, y: number, r: number): string => `M${n(x - r)} ${n(y)}a${n(r)} ${n(r)} 0 1 0 ${n(r * 2)} 0a${n(r)} ${n(r)} 0 1 0 ${n(-r * 2)} 0Z`;

/** A light window flower box (few elements): top edge centred on (cx, top), w wide. */
function windowBox(cx: number, top: number, w: number, colors: string[], s: number): string {
  const k = Math.max(3, Math.round(w / (9 * s)));
  const xs = Array.from({ length: k }, (_, i) => cx - w / 2 + 4 * s + (i * (w - 8 * s)) / (k - 1));
  let leaves = '';
  let trail = '';
  xs.forEach((x, i) => {
    leaves += dot(x, top - 2 * s, 5 * s);
    if (i % 2 === 0) trail += `M${n(x)} ${n(top + 4 * s)}q${n(-3 * s)} ${n(8 * s)} ${n(1 * s)} ${n(14 * s)}`;
  });
  let a = path(trail, 'none', stroke(T.leafLine, 3.4 * s)) + path(leaves, T.leaf, stroke(T.leafLine, 1.8 * s));
  const byColor: Record<string, string> = {};
  xs.forEach((x, i) => {
    const c = colors[i % colors.length];
    byColor[c] = (byColor[c] ?? '') + dot(x, top - 5 * s - (i % 2) * 3 * s, 4.4 * s);
  });
  for (const c in byColor) a += path(byColor[c], c, stroke(c.toUpperCase() === '#FFFFFF' ? '#B9AED8' : darken(c, 0.3), 1.6 * s));
  a += path(xs.map((x, i) => dot(x, top - 5 * s - (i % 2) * 3 * s, 1.6 * s)).join(''), T.gold);
  a += rect(cx - w / 2, top, w, 11 * s, 3 * s, T.wood, stroke(darken(T.wood, 0.36), 2.4 * s));
  return a;
}

/** A canal house with light flower boxes under its first-floor windows. */
function canalHouse([x, k, gable, wall, shutters, boxes]: House): string {
  let a = gableHouse(x, QUAY, k, { gable, wall, shutters, boxes: false });
  if (boxes) for (const [wx, wy] of gableHouseWindows(x, QUAY, k).slice(-2)) a += windowBox(wx, wy + 23 * k, 34 * k, boxes, k);
  return a;
}

/** A little stone landing with two steps down into the water, under the end of the bridge. */
function landing(x: number, top: number, w: number, water: number, flip = false): string {
  const k = flip ? -1 : 1;
  const x1 = x + k * w;
  const lo = Math.min(x, x1);
  const sl = T.warmStoneLine;
  let a = path(`M${n(lo)} ${n(top)}H${n(lo + w)}V${n(water)}H${n(lo)}Z`, T.warmStone, stroke(sl, 3));
  a += path(`M${n(lo)} ${n(top - 6)}H${n(lo + w)}`, 'none', stroke(sl, 9)) + path(`M${n(lo)} ${n(top - 6)}H${n(lo + w)}`, 'none', stroke('#FFF8F0', 5));
  a += path(`M${n(lo + 6)} ${n(top + 14)}h18M${n(lo + w - 30)} ${n(top + 26)}h18M${n(lo + 12)} ${n(top + 38)}h16`, 'none', { ...stroke(sl, 2), opacity: 0.4 });
  a += path(`M${n(lo - 6)} ${n(water - 2)}Q${n(lo + w / 2)} ${n(water + 6)} ${n(lo + w + 6)} ${n(water - 2)}`, 'none', { ...stroke('#FFFFFF', 3), opacity: 0.7 });
  return a;
}

/** A little fish leaping out of the canal with a splash ring. */
function leapingFish(x: number, y: number): string {
  const c = T.brights[5];
  const cl = '#C96B4E';
  let a = ellipse(x + 4, y + 30, 26, 6, '#FFFFFF', { opacity: 0.55 }) + path(`M${x - 20} ${y + 30}q8 -10 16 -2M${x + 12} ${y + 28}q8 -8 16 2`, 'none', { ...stroke('#FFFFFF', 3), opacity: 0.85 });
  a += path(`M${x - 18} ${y + 4}C${x - 10} ${y - 14} ${x + 12} ${y - 16} ${x + 18} ${y - 2}C${x + 10} ${y + 10} ${x - 8} ${y + 12} ${x - 18} ${y + 4}Z`, c, stroke(cl, 2.6));
  a += path(`M${x - 16} ${y + 3}L${x - 30} ${y - 8}L${x - 28} ${y + 14}Z`, c, stroke(cl, 2.4));
  a += path(`M${x - 2} ${y - 11}Q${x + 4} ${y - 22} ${x + 10} ${y - 10}`, c, stroke(cl, 2.2));
  a += ellipse(x + 9, y - 3, 2.6, 3, '#3D2C52') + ellipse(x + 9.6, y - 4.2, 0.9, 1, '#FFFFFF');
  a += path(`M${x - 6} ${y - 6}Q${x - 2} ${y} ${x - 6} ${y + 6}`, 'none', { ...stroke('#FFFFFF', 2), opacity: 0.6 });
  a += ellipse(x + 30, y - 6, 3, 3, '#FFFFFF', { opacity: 0.8 }) + ellipse(x + 26, y - 18, 2.2, 2.2, '#FFFFFF', { opacity: 0.8 }) + ellipse(x - 34, y + 18, 2.6, 2.6, '#FFFFFF', { opacity: 0.8 });
  return a;
}

/* ------------------------------------------------------------------ level */

export const level5: Level = {
  id: 'ct-5',
  title: 'Canal Boat Ride',
  findCount: 5,
  bigCount: 7,
  differences: [
    {
      id: 'swans',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'poly', points: [[582, 530], [698, 484], [704, 450], [782, 450], [782, 586], [582, 586]] },
      label: '2 swans and 3 swans',
      say: 'Two swans… and three swans!',
      count: { a: SWANS.map(swanPt), b: [...SWANS, SWAN_EXTRA].map(swanPt) },
    },
    {
      id: 'hull',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'poly', points: [[264, 440], [306, 440], [306, 474], [498, 474], [498, 402], [568, 402], [568, 546], [264, 546]] },
      label: 'Blue boat or pink boat?',
      say: 'The little boat is blue… and pink!',
    },
    {
      id: 'helmet',
      kind: 'remove',
      theme: 'matching',
      hit: { type: 'rect', x: 346, y: 394, w: 76, h: 66 },
      label: 'Helmet on or helmet off?',
      say: 'Waddles wears his knight helmet… and now his fluffy tuft shows!',
    },
    {
      id: 'lamp',
      kind: 'remove',
      theme: 'memory',
      hit: { type: 'circle', cx: LAMP[0], cy: lanternY, r: 62 },
      label: 'Lamp on or lamp off?',
      say: 'The bridge lamp is glowing… and switched off!',
    },
    {
      id: 'ducklings',
      kind: 'direction',
      theme: 'left-right',
      hit: { type: 'rect', x: 34, y: 428, w: 196, h: 62 },
      label: 'Ducklings swim left or right?',
      say: 'The ducklings paddle this way… and that way!',
    },
    // big-kid extras
    {
      id: 'sun',
      kind: 'size',
      theme: 'size',
      hit: { type: 'circle', cx: SUN[0], cy: SUN[1], r: 72 },
      label: 'Big sun or small sun?',
      say: 'A big setting sun… and a small one!',
    },
    {
      id: 'gable',
      kind: 'shape',
      theme: 'shapes',
      hit: { type: 'rect', x: GABLE_HOUSE[0] - 46, y: 86, w: 92, h: 80 },
      label: 'Steps or pointy gable?',
      say: 'The roof top has little steps… and a curvy bell shape!',
    },
    {
      id: 'fish',
      kind: 'add',
      theme: 'nature',
      hit: { type: 'circle', cx: 214, cy: 548, r: 40 },
      label: 'Jumping fish or no fish?',
      say: 'A little fish jumps out of the water!',
    },
  ],
  draw(c) {
    let s = defs(castleTownDefs());
    s += sky('sunset');
    s += sun(SUN[0], SUN[1], c.pick('sun', 34, 22), 'calm');
    s += moon(668, 46, 15, { phase: 'crescent', mood: 'sleepy' });
    s += sunsetCloud(300, 52, 0.5) + sunsetCloud(520, 34, 0.42) + sunsetCloud(596, 88, 0.32, 0.85);
    s += path('M402 98q6 -6 12 0q6 -6 12 0M440 120q5 -5 10 0q5 -5 10 0', 'none', { ...stroke('#8E7CC0', 2.6), opacity: 0.7 });

    /* the far town and the canal houses on the far quay */
    s += timberHouse(150, QUAY, 0.56, { wall: T.plaster, roof: T.roofs[5], pattern: 'cross', boxes: false, shutters: T.shutters[1] });
    s += timberHouse(630, QUAY, 0.58, { wall: T.walls[0], roof: T.roofs[1], pattern: 'diamond', boxes: false, shutters: T.shutters[2] });
    for (const h of HOUSES) s += canalHouse(h);
    s += canalHouse([GABLE_HOUSE[0], GABLE_HOUSE[1], c.pick('gable', 'step', 'point'), T.walls[1], T.shutters[3], [T.brights[0], '#FFFFFF']]);

    /* the canal, quay lamps and flower pots */
    s += canal(CANAL_TOP, 600, { mode: 'sunset', seed: 8, wallH: 24, ripples: 12 });
    s += flowerPot(96, QUAY - 2, 0.42, { kind: 'round', flowers: [T.brights[0], '#FFFFFF'] }) + flowerPot(690, QUAY - 2, 0.42, { kind: 'tulip', flowers: [T.tulips[1], T.tulips[0], T.tulips[3]] });

    /* the bridge, with Ember and Biscotti waving from the top */
    const [bx, by, bs] = BRIDGE;
    s += landing(bx - 204 - 40, by - 52, 44, by + 4) + landing(bx + 204, by - 52, 44, by + 4);
    s += bridge(bx, by, bs, { part: 'back', rail: 'stone' });
    s += ember(bx - 50, bridgeDeckY(by, bs, -50), { s: 0.58, pose: 'wave', mood: 'joy', shadow: false });
    s += biscotti(bx + 52, bridgeDeckY(by, bs, 52), { s: 0.56, pose: 'wave', mood: 'joy', carry: 'baguette', shadow: false, flip: true });
    s += bridge(bx, by, bs, { part: 'front', rail: 'stone' });
    s += place(streetLamp(0, 0, LAMP_H, { lit: !c.on('lamp') }), LAMP[0], LAMP[1], LAMP[2]);
    s += place(streetLamp(0, 0, LAMP_H, { lit: true }), bx + (bx - LAMP[0]), LAMP[1], LAMP[2]);

    /* the ducklings */
    const dflip = c.on('ducklings');
    const lead = dflip ? DUCKS.x0 : DUCKS.x1;
    for (const [i, [dx]] of ducklingPoints(lead, DUCKS.y, DUCKS.count, { s: DUCKS.s, gap: 44, flip: dflip, swim: true }).entries())
      s += duckling(dx, DUCKS.y + (i % 2 ? 2 : 0), DUCKS.s * (i === 0 ? 1.06 : 1), { swim: true, flip: dflip, bow: i === 0 ? T.brights[0] : false });

    /* the gondola: Tock rows, Waddles and Flora ride */
    const passengers =
      waddles(-18, 6, { s: 0.52, pose: 'wave', mood: 'joy', shadow: false, shield: false, cape: T.brights[0], helmet: c.on('helmet') ? false : undefined }) +
      flora(40, 2, { s: 0.5, pose: 'stand', carry: 'bouquet', mood: 'happy', shadow: false, flowers: [T.brights[0], '#FFFFFF', T.brights[1]], look: -0.5 });
    const rower = tock(0, 0, { s: 0.56, pose: 'hold', mood: 'happy', shadow: false, goggles: 'up' });
    const [gx, gy, gs] = BOAT;
    s += gondola(gx, gy, gs, { hull: c.pick('hull', '#7E86D6', '#F28DB2'), cushion: T.brights[1], prow: 'curl', lantern: true, lit: true, passenger: passengers, rower, flowers: [T.brights[0], '#FFFFFF', T.brights[1]] });

    /* the swans */
    for (const [x, y, k] of c.on('swans') ? [...SWANS, SWAN_EXTRA] : SWANS) s += swan(x, y, k, { flip: true, bow: k > 0.6 ? T.brights[3] : false });

    /* a leaping fish */
    if (c.on('fish')) s += leapingFish(214, 540);

    /* mooring posts in the front water */
    s += mooringPost(34, 594, 0.92, { stripe: T.brights[2] }) + mooringPost(104, 578, 0.8, { stripe: T.brights[2] });
    s += sparkle(560, 380, 6, '#FFF6D0') + sparkle(330, 360, 5, '#FFF6D0');
    return s;
  },
  sticker: {
    id: 'st-ct-5',
    name: 'Gondola Ride',
    draw: () =>
      defs(castleTownDefs()) +
      circle(100, 104, 82, '#FFE6EE', { opacity: 0.9 }) +
      ellipse(100, 150, 92, 26, '#A6E2EE', { opacity: 0.9 }) +
      gondola(92, 146, 0.72, {
        cushion: T.brights[1],
        prow: 'curl',
        lantern: true,
        lit: true,
        passenger: waddles(-18, 6, { s: 0.52, pose: 'wave', mood: 'joy', shadow: false, shield: false, cape: T.brights[0] }) + flora(40, 2, { s: 0.5, carry: 'bouquet', mood: 'happy', shadow: false }),
        rower: tock(0, 0, { s: 0.56, pose: 'hold', mood: 'joy', shadow: false }),
      }) +
      sparkle(170, 40, 7, '#FFF3C8') +
      sparkle(30, 70, 5, '#FFF3C8'),
  },
};
