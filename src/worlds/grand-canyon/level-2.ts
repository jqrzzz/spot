/**
 * Level 2 — Mule Trail Switchbacks.
 * Bright noon on the trail into the canyon. A narrow path zig-zags down a huge banded wall in
 * tight hairpin turns, a little train of pack mules plods down the middle legs and Dusty rides
 * a mule of his own. At the bottom of the wall the trail widens into a shady rest stop: Ringo
 * waves with his canteen, Sage cools off by the water tap, Hoot perches on the trail sign and a big
 * mule with bright saddlebags stops for a drink. The rest of the canyon opens up on the right.
 * Practises counting, colours, nature, memory, left & right, shapes, size, patterns and position.
 */
import type { Level, Point } from '../../core/types.ts';
import { darken, defs, lighten, n, path, sparkle, stroke } from '../../art/kit.ts';
import { dusty, hoot, sage } from '../sunset-canyon/characters.ts';
import { MULE_SEAT, condor, mule, mulePoint, ringo, ringoRingPoints } from './characters.ts';
import {
  G,
  S,
  agave,
  boulder,
  canyonVista,
  cloud,
  desertFlower,
  dshadow,
  grandDefs,
  grandSky,
  grassTuft,
  juniper,
  pebbles,
  pine,
  ridge,
  rimGround,
  strataWall,
  streakCloud,
  sun,
  switchbacks,
  trailSign,
  waterTap,
} from './props.ts';

/* ------------------------------------------------------------------ layout */

const GROUND = 486;

/** The big wall the trail is cut into (polygon, top → bottom). */
const WALL: ReadonlyArray<readonly [number, number]> = [
  [-10, 122],
  [120, 112],
  [250, 116],
  [360, 128],
  [452, 156],
  [520, 206],
  [560, 276],
  [586, 360],
  [616, 440],
  [660, GROUND + 20],
  [-10, GROUND + 20],
];

/** Switchback legs: [x, y, half-width] of each hairpin, top to bottom. */
const LEGS: ReadonlyArray<readonly [number, number, number]> = [
  [30, 138, 5],
  [380, 152, 6],
  [96, 200, 7.5],
  [470, 234, 9],
  [120, 300, 11],
  [536, 344, 13],
  [150, 420, 16],
  [600, GROUND + 4, 22],
];

/** A point on the leg from hairpin i to i+1 at t (0–1), on the trail's walking line. */
function legPoint(i: number, t: number): Point {
  const [ax, ay, aw] = LEGS[i];
  const [bx, by, bw] = LEGS[i + 1];
  const w = aw + (bw - aw) * t;
  return [n(ax + (bx - ax) * t), n(ay + (by - ay) * t + w * 0.55)];
}

/** The little mule train on leg 2 (t along the leg); the fourth mule only in the changed picture. */
const TRAIN_T = [0.1, 0.28, 0.46];
const TRAIN_EXTRA = 0.64;
const TRAIN_S = 0.3;
const trainPts = (ts: number[]): Point[] =>
  ts.map((t) => {
    const [x, y] = legPoint(2, t);
    return mulePoint(x, y, TRAIN_S);
  });

/** Dusty's mule on leg 4. */
const RIDE: [number, number] = [0.8, 0.52];
const RINGO: [number, number, number] = [334, 584, 0.92];
const RINGS = 6;
const MULE_BIG: [number, number, number] = [626, 584, 0.86];
const SIGN: [number, number, number] = [172, 590, 0.86];
const ROCK: [number, number] = [64, 592];
const TAP: [number, number, number] = [474, 566, 0.92];
const AGAVE: [number, number, number] = [758, 596, 0.66];
const CONDOR: [number, number] = [690, 128];

/** A trailside rock: rounded or with a pointy top. ≈ 70 wide × 60 tall. */
function trailRock(x: number, base: number, pointy: boolean): string {
  const c = G.stoneAlt;
  const ln = darken(c, 0.4);
  const d = pointy ? 'M-36 0C-36 -22 -20 -34 -4 -66C10 -40 34 -24 36 0Z' : 'M-36 0C-38 -34 -18 -52 0 -52C20 -52 38 -34 36 0Z';
  const hl = pointy ? 'M-22 -20Q-14 -36 -6 -52' : 'M-22 -26Q-14 -42 0 -44';
  const art = path(d, c, stroke(ln, 3)) + path('M-30 -10Q0 -2 30 -10', 'none', { ...stroke(darken(c, 0.1), 5), opacity: 0.6 }) + path(hl, 'none', { ...stroke(lighten(c, 0.6), 3.5), opacity: 0.8 });
  return dshadow(x, base, 54, 7, 0.2) + `<g transform="translate(${n(x)} ${n(base)}) scale(1.32)">${art}</g>`;
}

/* ------------------------------------------------------------------ level */

export const level2: Level = {
  id: 'gc-2',
  title: 'Mule Trail Switchbacks',
  findCount: 4,
  bigCount: 8,
  differences: [
    {
      id: 'mules',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 100, y: 140, w: 272, h: 100 },
      label: '3 mules and 4 mules',
      say: 'Three mules on the trail… and four mules!',
      count: { a: trainPts(TRAIN_T), b: trainPts([...TRAIN_T, TRAIN_EXTRA]) },
    },
    {
      id: 'bags',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'rect', x: 584, y: 470, w: 76, h: 70 },
      label: 'Pink or blue saddlebags?',
      say: 'Pink saddlebags… and blue saddlebags!',
    },
    {
      id: 'stalk',
      kind: 'add',
      theme: 'nature',
      hit: { type: 'rect', x: 728, y: 438, w: 58, h: 128 },
      label: 'Flower stalk or no stalk?',
      say: 'The agave grows a tall flower stalk!',
    },
    {
      id: 'tap',
      kind: 'remove',
      theme: 'memory',
      hit: { type: 'rect', x: 446, y: 492, w: 60, h: 80 },
      label: 'Water tap or no tap?',
      say: 'A water tap for thirsty hikers… and now it is gone!',
    },
    {
      id: 'ride',
      kind: 'direction',
      theme: 'left-right',
      hit: { type: 'rect', x: 384, y: 206, w: 140, h: 146 },
      label: 'Walking left or right?',
      say: "Dusty's mule walks this way… and that way!",
    },
    {
      id: 'rock',
      kind: 'shape',
      theme: 'shapes',
      hit: { type: 'rect', x: 15, y: 494, w: 100, h: 90 },
      label: 'Round or pointy rock?',
      say: 'A round rock… and a pointy rock!',
    },
    {
      id: 'condor',
      kind: 'size',
      theme: 'size',
      hit: { type: 'circle', cx: CONDOR[0], cy: CONDOR[1], r: 74 },
      label: 'Big or small condor?',
      say: 'A small condor… and a big condor!',
    },
    {
      id: 'rings',
      kind: 'pattern',
      theme: 'patterns',
      hit: { type: 'rect', x: 240, y: 418, w: 70, h: 156 },
      label: '6 rings and 5 rings',
      say: "Count the rings on Ringo's stripy tail!",
      count: { a: ringoRingPoints(RINGO[0], RINGO[1], { s: RINGO[2], pose: 'wave', rings: RINGS }), b: ringoRingPoints(RINGO[0], RINGO[1], { s: RINGO[2], pose: 'wave', rings: RINGS - 1 }) },
    },
    // replay extra
    {
      id: 'hoot',
      kind: 'position',
      theme: 'position',
      hit: { type: 'rect', x: 134, y: 364, w: 94, h: 128 },
      label: 'On the post or on the sign?',
      say: 'Hoot sits on top of the post… and then on the sign!',
    },
  ],
  draw(c) {
    let s = defs(grandDefs());

    /* ---------------- noon sky and the open canyon on the right */
    s += grandSky('day');
    s += sun(540, 62, 30, { mood: 'joy' });
    s += cloud(330, 52, 0.42) + streakCloud(720, 70, 150, { opacity: 0.9 }) + cloud(110, 70, 0.3, { opacity: 0.85 });
    s += canyonVista({ hz: 176, gorge: 352, rows: 3, time: 'day', seed: 14, gorgeW: 12 });
    s += ridge({ x0: 540, x1: 830, rim: 338, base: 470, floor: 500, time: 'day', fade: 0.06, seed: 27, saddle: 0.36, temples: [{ x: 620, hw: 70, cap: 'point', level: 0.9 }, { x: 760, hw: 96, cap: 'dome', level: 0.78 }] });

    /* ---------------- the big banded wall with the zig-zag trail */
    s += strataWall(WALL, { top: 118, bottom: GROUND + 40, time: 'day', seed: 8, streaks: 12 });
    // rim pines along the top of the wall
    for (const [x, h] of [
      [16, 56],
      [58, 70],
      [176, 50],
      [214, 62],
      [300, 46],
      [410, 40],
    ] as const)
      s += pine(x, 124 + (x > 360 ? (x - 360) * 0.3 : 0), h, { tiers: 3, shadow: false });
    s += switchbacks(LEGS);
    // little junipers and agaves clinging to the ledges
    s += juniper(250, 186, 0.26, { berries: 0 }) + juniper(470, 300, 0.3, { berries: 0, flip: true }) + juniper(330, 404, 0.36, { berries: 0 });
    s += agave(196, 268, 0.26) + agave(420, 198, 0.22, { flip: true }) + agave(60, 380, 0.3);

    /* ---------------- the little mule train (leg 2) */
    const train = c.on('mules') ? [...TRAIN_T, TRAIN_EXTRA] : TRAIN_T;
    train.forEach((t, i) => {
      const [x, y] = legPoint(2, t);
      s += mule(x, y, { s: TRAIN_S, bags: G.brights[(i + 1) % 6], load: i % 2 ? G.brights[3] : false, step: (i % 2) as 0 | 1, halter: G.brights[(i + 3) % 6] });
    });

    /* ---------------- Dusty rides a mule down leg 4 */
    {
      const [x, y] = legPoint(4, RIDE[0]);
      const rider = dusty(MULE_SEAT[0] + 4, MULE_SEAT[1] + 10, { s: 0.62, pose: 'wave', mood: 'joy', hat: '#FF9F7A', hatStyle: 'cowboy', shadow: false });
      s += mule(x, y, { s: RIDE[1], flip: c.on('ride'), bags: G.brights[4], load: G.brights[1], rider, mood: 'happy' });
    }

    /* ---------------- condor riding the warm air */
    s += condor(CONDOR[0], CONDOR[1], c.pick('condor', 0.34, 0.54), { flip: true, tilt: 6, mood: 'happy' });

    /* ---------------- the rest stop at the foot of the wall */
    s += rimGround(GROUND, { time: 'day', seed: 9, wave: 5, stones: 8 });
    s += path(`M-10 ${GROUND + 34}Q300 ${GROUND + 20} 560 ${GROUND + 24}T810 ${GROUND + 40}V${GROUND + 84}Q420 ${GROUND + 70} -10 ${GROUND + 86}Z`, G.trail, { ...stroke(G.trailLine, 3), opacity: 0.85 });
    s += pebbles(4, 10, { x: 20, y: GROUND + 40, w: 760, h: 90 });
    s += boulder(380, 512, 86, 44, { flower: S.flowers[0] });
    s += pine(26, 520, 150, { tiers: 4, cones: 2 });
    s += trailRock(ROCK[0], ROCK[1], c.on('rock'));

    // trail sign with Hoot on top of the post (or on the top board)
    s += trailSign(SIGN[0], SIGN[1], SIGN[2], { boards: [{ symbol: 'mountain', dir: -1 }, { symbol: 'drop', dir: 1 }, { symbol: 'tent', dir: -1 }] });
    const postTop: Point = [SIGN[0], SIGN[1] - 166 * SIGN[2]];
    const hootAt: Point = c.on('hoot') ? [SIGN[0] + 30, SIGN[1] - 124 * SIGN[2]] : postTop;
    s += hoot(hootAt[0], hootAt[1], { s: 0.5, pose: 'wave', mood: 'happy', shadow: false });

    // water tap and Sage
    if (!c.on('tap')) s += waterTap(TAP[0], TAP[1], TAP[2], { drops: 2 });
    s += sage(418, 592, { s: 0.7, pose: 'cheer', mood: 'joy', bandana: S.brights[2] });

    // Ringo waving with his canteen
    s += ringo(RINGO[0], RINGO[1], { s: RINGO[2], pose: 'wave', item: 'canteen', itemColor: '#7FC8FF', mood: 'joy', rings: c.pick('rings', RINGS, RINGS - 1), bandana: G.brights[1], bandanaDots: true });

    // the big mule stopping for a drink, and the agave
    s += mule(MULE_BIG[0], MULE_BIG[1], { s: MULE_BIG[2], bags: c.pick('bags', '#FF8FB0', '#7FC8FF'), load: G.brights[3], mood: 'joy', hat: '#7FC8FF', halter: G.brights[5] });
    s += agave(AGAVE[0], AGAVE[1], AGAVE[2], { stalk: c.on('stalk') });

    /* ---------------- little things */
    s += grassTuft(232, 596, 0.8) + grassTuft(530, 598, 0.7) + grassTuft(702, 600, 0.8);
    s += desertFlower(346, 600, 0.55, { kind: 'poppy', color: S.flowers[0] }) + desertFlower(538, 590, 0.55, { kind: 'lupine' }) + desertFlower(96, 600, 0.5, { kind: 'daisy', color: S.flowers[1] });
    s += sparkle(620, 236, 6) + sparkle(470, 96, 5) + sparkle(250, 470, 5) + sparkle(760, 380, 5);
    return s;
  },
  sticker: {
    id: 'st-gc-2',
    name: 'Trail Buddy Mule',
    draw: () => defs(grandDefs()) + mule(92, 186, { s: 0.78, bags: '#FF8FB0', load: G.brights[3], hat: '#7FC8FF', mood: 'joy', halter: G.brights[5], shadow: true }) + sparkle(30, 60, 8, '#FFE38A') + sparkle(180, 40, 7, '#FFE38A'),
  },
};
