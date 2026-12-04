/**
 * Level 1 — Condor Lookout.
 * A fresh morning at a stone lookout on the rim of the Grand Canyon. Soft clouds of mist lie
 * between rows and rows of layered stone temples, the far rim is a thin line of tiny pines, and the
 * green river glints in its dark gorge a mile below. Condors soar on huge fingered wings, Ringo the
 * ringtail scans the view from the parapet with his binoculars, Bramble waves hello, Juno sits by
 * the second viewing scope and Hoot perches on the railing.
 * Practises counting, colours, shapes, left & right, feelings and nature.
 */
import type { Level, Point } from '../../core/types.ts';
import { defs, sparkle } from '../../art/kit.ts';
import { bramble, hoot, juno } from '../sunset-canyon/characters.ts';
import { condor, ringo, squirrel } from './characters.ts';
import {
  S,
  cloud,
  desertFlower,
  grandDefs,
  grandSky,
  grassTuft,
  innerGorge,
  juniper,
  mist,
  northRim,
  pine,
  pinecone,
  railTop,
  railing,
  ridge,
  rimGround,
  stoneWall,
  strataColor,
  streakCloud,
  sun,
  temple,
  viewer,
} from './props.ts';

/* ------------------------------------------------------------------ layout */

const HZ = 176;
const GORGE = 352;
const WALL_TOP = 462;
const WALL_H = 54;
const GROUND = 506;
/** Railing on the parapet: from, to, height. */
const RAIL: [number, number, number] = [236, 812, 50];

/** Small far condors circling over the canyon (the third only in the changed picture). */
const FAR_CONDORS: Array<[number, number, number, boolean]> = [
  [196, 222, 0.4, false],
  [306, 260, 0.38, true],
];
const FAR_EXTRA: [number, number, number, boolean] = [196, 270, 0.44, true];
const condorPts = (list: Array<[number, number, number, boolean]>): Point[] => list.map(([x, y]) => [x, y - 2] as Point);

/** The big condor gliding over the gorge (x, y, scale). */
const BIG: [number, number, number] = [488, 276, 0.6];
/** The temple whose top changes (x, base, half-width, height). */
const TEMPLE: [number, number, number, number] = [646, 344, 84, 112];
/** Morning sun (x, y, radius in the original picture). */
const SUN: [number, number, number] = [100, 84, 28];
const VIEW1: [number, number, number] = [196, 578, 1];
const VIEW2: [number, number, number] = [606, 560, 0.86];
const RINGO: [number, number, number] = [334, WALL_TOP + 2, 0.8];
const BRAMBLE: [number, number, number] = [458, 592, 0.92];
const JUNO: [number, number, number] = [696, 590, 0.8];
const SQUIRREL: [number, number, number] = [744, WALL_TOP + 2, 0.78];

/* ------------------------------------------------------------------ level */

export const level1: Level = {
  id: 'gc-1',
  title: 'Condor Lookout',
  findCount: 3,
  bigCount: 6,
  differences: [
    {
      id: 'condors',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 134, y: 226, w: 190, h: 90 },
      label: '2 condors and 3 condors',
      say: 'Two condors soaring… and three condors!',
      count: { a: condorPts(FAR_CONDORS), b: condorPts([...FAR_CONDORS, FAR_EXTRA]) },
    },
    {
      id: 'viewer',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'rect', x: 136, y: 410, w: 128, h: 76 },
      label: 'Blue or lemon viewer?',
      say: 'The viewing scope is blue… and lemon yellow!',
    },
    {
      id: 'squirrel',
      kind: 'add',
      theme: 'nature',
      hit: { type: 'circle', cx: SQUIRREL[0], cy: SQUIRREL[1] - 34, r: 42 },
      label: 'Squirrel or no squirrel?',
      say: 'A tufty-eared squirrel pops up on the wall!',
    },
    {
      id: 'hat',
      kind: 'remove',
      theme: 'memory',
      hit: { type: 'rect', x: 386, y: 396, w: 144, h: 72 },
      label: 'Ranger hat or no hat?',
      say: 'Bramble wears his ranger hat… and now he does not!',
    },
    {
      id: 'temple',
      kind: 'shape',
      theme: 'shapes',
      hit: { type: 'rect', x: 584, y: 190, w: 124, h: 94 },
      label: 'Pointy or flat rock top?',
      say: 'A pointy stone temple… and a flat-topped one!',
    },
    {
      id: 'condor',
      kind: 'direction',
      theme: 'left-right',
      hit: { type: 'rect', x: 410, y: 238, w: 160, h: 82 },
      label: 'Flying left or right?',
      say: 'The big condor glides this way… and that way!',
    },
    // replay extra
    {
      id: 'sun',
      kind: 'size',
      theme: 'size',
      hit: { type: 'circle', cx: SUN[0], cy: SUN[1], r: 62 },
      label: 'Big sun or small sun?',
      say: 'A little morning sun… and a big round sun!',
    },
  ],
  draw(c) {
    let s = defs(grandDefs());

    /* ---------------- morning sky */
    s += grandSky('morning');
    const sunR = c.pick('sun', SUN[2], 38);
    s += sun(SUN[0], SUN[1], sunR, { mood: 'happy', glow: 60 / sunR });
    s += streakCloud(560, 52, 220, { color: '#FFF4F6' }) + cloud(352, 78, 0.4) + cloud(744, 112, 0.28, { opacity: 0.9 }) + streakCloud(220, 140, 120, { opacity: 0.8 });

    /* ---------------- the vast canyon: far rim, rows of temples, mist and the gorge */
    s += northRim(HZ, { time: 'morning', depth: 80, seed: 4 });
    s += ridge({ rim: HZ + 18, base: HZ + 62, floor: HZ + 110, time: 'morning', fade: 0.66, seed: 21, saddle: 0.36, temples: [{ x: 30, hw: 44, cap: 'dome' }, { x: 120, hw: 30, cap: 'point' }, { x: 196, hw: 40 }, { x: 290, hw: 52, level: 0.7 }, { x: 384, hw: 34, cap: 'point' }, { x: 470, hw: 48, cap: 'dome' }, { x: 566, hw: 36 }, { x: 650, hw: 30, cap: 'point' }, { x: 730, hw: 50 }, { x: 812, hw: 34, cap: 'dome' }] });
    s += mist(-10, 810, HZ + 52, 30, { seed: 3, opacity: 0.5 });
    s += ridge({ rim: HZ + 38, base: HZ + 114, floor: HZ + 166, time: 'morning', fade: 0.46, seed: 5, saddle: 0.3, temples: [{ x: -4, hw: 60, cap: 'point' }, { x: 120, hw: 52, level: 0.62 }, { x: 230, hw: 64, cap: 'dome' }, { x: 344, hw: 48, cap: 'spire', skew: 0.2 }, { x: 466, hw: 74 }, { x: 568, hw: 44, cap: 'point' }, { x: 690, hw: 40, level: 0.55 }, { x: 772, hw: 66, cap: 'dome' }] });
    s += mist(-10, 810, HZ + 104, 32, { seed: 8, opacity: 0.42 });
    s += ridge({ rim: HZ + 70, base: GORGE - 12, floor: GORGE + 20, time: 'morning', fade: 0.24, seed: 9, saddle: 0.22, temples: [{ x: 60, hw: 78, cap: 'dome', skew: -0.2 }, { x: 222, hw: 62, cap: 'point' }, { x: 372, hw: 84, level: 0.7 }, { x: 520, hw: 58, cap: 'point', level: 0.74 }, { x: 790, hw: 84, cap: 'point' }] });
    // the temple that changes its top
    s += temple(TEMPLE[0], TEMPLE[1], TEMPLE[2], TEMPLE[3], { cap: 'point', level: c.pick('temple', 9, 0.6), time: 'morning', fade: 0.16, floor: GORGE + 14 });
    // the platform and the inner gorge far, far below
    s += `<path d="M-10 ${GORGE - 16}Q200 ${GORGE - 22} 400 ${GORGE - 16}T810 ${GORGE - 14}V${GROUND}H-10Z" fill="${strataColor('tonto', 'morning', 0.22)}"/>`;
    s += innerGorge(
      [
        [-20, GORGE + 10, 10],
        [110, GORGE - 2, 12],
        [230, GORGE + 8, 13],
        [340, GORGE - 2, 12],
        [450, GORGE + 8, 13],
        [560, GORGE + 2, 12],
        [680, GORGE + 12, 12],
        [830, GORGE + 4, 10],
      ],
      { time: 'morning', seed: 6 },
    );
    // the temples right below us, and the near spur of our own rim
    s += ridge({ rim: 394, base: 522, floor: 540, time: 'morning', fade: 0.06, seed: 31, saddle: 0.42, temples: [{ x: 300, hw: 104, level: 0.76 }, { x: 470, hw: 70, cap: 'point', level: 0.98 }, { x: 640, hw: 120, cap: 'dome', level: 0.74, skew: -0.1 }, { x: 830, hw: 90 }] });
    s += ridge({ x0: -20, x1: 250, rim: 296, base: 470, floor: 500, time: 'morning', fade: 0.04, seed: 12, saddle: false, temples: [{ x: 70, hw: 150, cap: 'flat', level: 0.74, skew: 0.1 }] });

    /* ---------------- condors over the canyon */
    const far = c.on('condors') ? [...FAR_CONDORS, FAR_EXTRA] : FAR_CONDORS;
    for (const [x, y, k, fl] of far) s += condor(x, y, k, { flip: fl, tilt: fl ? 6 : -6 });
    s += condor(BIG[0], BIG[1], BIG[2], { flip: c.on('condor'), tilt: c.on('condor') ? 4 : -4, mood: 'joy' });

    /* ---------------- the lookout: pines, parapet, railing and viewing scopes */
    s += rimGround(GROUND, { time: 'morning', seed: 5, wave: 6 });
    s += pine(118, 524, 178, { cones: 2, tiers: 4 });
    s += stoneWall(-10, 810, WALL_TOP, WALL_H, { seed: 4 });
    s += railing(RAIL[0], RAIL[1], WALL_TOP, RAIL[2]);
    s += pine(38, 560, 300, { cones: 3, tiers: 5 });
    s += juniper(790, 560, 0.62, { berries: 4 });

    // Ringo on the parapet with his binoculars, and the squirrel at the far end of the wall
    s += ringo(RINGO[0], RINGO[1], { s: RINGO[2], pose: 'hold', item: 'binoculars', mood: 'happy', bandana: S.brights[0], look: 0.4 });
    if (c.on('squirrel')) s += squirrel(SQUIRREL[0], SQUIRREL[1], SQUIRREL[2], { mood: 'joy' });
    // Hoot perches on a railing post
    const [hx, hy] = railTop(RAIL[0], RAIL[1], WALL_TOP, RAIL[2], 3);
    s += hoot(hx, hy + 4, { s: 0.52, pose: 'stand', mood: 'happy', shadow: false });

    // the two viewing scopes
    s += viewer(VIEW1[0], VIEW1[1], VIEW1[2], { color: c.pick('viewer', '#7FC8FF', '#FFD75E') });
    s += viewer(VIEW2[0], VIEW2[1], VIEW2[2], { color: '#B79BFF', tilt: -4 });

    /* ---------------- friends on the overlook */
    s += juno(JUNO[0], JUNO[1], { s: JUNO[2], pose: 'sit', mood: 'happy', bandana: S.brights[4] });
    s += bramble(BRAMBLE[0], BRAMBLE[1], { s: BRAMBLE[2], pose: 'wave', mood: 'joy', hat: c.on('hat') ? false : '#8FBF6E', hatStyle: 'ranger', hatBand: '#FFD66B', bandana: '#7FC8FF', pack: '#FF9F7A' });

    /* ---------------- little things on the ground */
    s += pinecone(268, 580, 1) + pinecone(286, 590, 0.9, { rot: 40 }) + pinecone(560, 594, 0.9, { rot: -30 });
    s += grassTuft(330, 560, 0.8) + grassTuft(780, 596, 0.7) + grassTuft(110, 590, 0.8);
    s += desertFlower(318, 596, 0.6, { kind: 'lupine' }) + desertFlower(346, 592, 0.55, { kind: 'daisy', color: S.flowers[1] }) + desertFlower(584, 596, 0.55, { kind: 'poppy', color: S.flowers[0] });
    s += sparkle(250, 330, 6) + sparkle(700, 400, 6) + sparkle(560, 160, 5) + sparkle(30, 140, 5);
    return s;
  },
  sticker: {
    id: 'st-gc-1',
    name: 'Lookout Ringo',
    draw: () =>
      defs(grandDefs()) +
      condor(116, 46, 0.36, { mood: 'joy' }) +
      ringo(96, 186, { s: 0.92, pose: 'hold', item: 'binoculars', mood: 'joy', bandana: S.brights[0], shadow: false }) +
      sparkle(26, 70, 8, '#FFE38A') +
      sparkle(176, 120, 7, '#FFE38A'),
  },
};
