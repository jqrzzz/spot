/**
 * Level 8 — Ranger Lookout Tower.
 * Up on a high mesa top stands the ranger lookout tower, with a sweeping view over the pine
 * forest, the winding river, a puffing geyser and far-away mesas dotted with hot-air balloons.
 * Ranger Bramble, in his campaign hat, scans the valley with his binoculars; Sage reads the trail
 * map, Juno waves from the tower deck and Hoot keeps watch from the railing. A backpack and a
 * canteen wait for the hike home.
 * Practises counting (balloons, pines), colours, feelings, position, patterns and left & right.
 */
import type { Level, Point } from '../../core/types.ts';
import { circle, defs, ellipse, heart, path, sparkle, stroke } from '../../art/kit.ts';
import { bisonHerd, bramble, butterflies, hoot, jackrabbit, juno, sage } from './characters.ts';
import {
  S,
  backpack,
  binoculars,
  boulder,
  canteen,
  canyonDefs,
  desertFlower,
  desertGround,
  dshadow,
  farMesas,
  flowerPatch,
  geyser,
  grassTuft,
  hotAirBalloon,
  hotSpring,
  lookoutTower,
  mesa,
  pebbles,
  pine,
  pineRow,
  place,
  river,
  sky,
  streakCloud,
  sun,
  trailMap,
} from './props.ts';

/* ------------------------------------------------------------------ layout */

/** Where the mesa top (our ground) ends and the valley view begins. */
const EDGE = 446;

/** The lookout tower: base point and scale (deck ≈ base − 206·s, railing top ≈ base − 230·s). */
const TOWER: [number, number, number] = [630, 488, 1.06];
const RAIL_Y = TOWER[1] - 230 * TOWER[2];
const DECK_Y = TOWER[1] - 206 * TOWER[2];

/** Far balloons over the valley (count); the fourth only floats by in the changed picture. */
const FAR_BALLOONS: Array<[number, number, number, string, string]> = [
  [236, 112, 0.26, '#FF9FB4', '#FFE38A'],
  [300, 72, 0.21, '#9CC9FF', '#FFFFFF'],
  [366, 122, 0.3, '#B79BFF', '#FFE38A'],
  [428, 80, 0.34, '#FFB45C', '#FFFFFF'],
];
const balloonPts = (count: number): Point[] => FAR_BALLOONS.slice(0, count).map(([x, y]) => [x, y] as Point);

/** The big near balloon (pattern). */
const BIG_BALLOON: [number, number, number] = [748, 104, 0.44];

/** Pines on the left of the mesa top (count); the fourth grows only in the changed picture. */
const PINES: Array<[number, number, number]> = [
  [36, 474, 104],
  [86, 462, 124],
  [134, 478, 92],
  [176, 470, 78],
];
const pinePts = (count: number): Point[] => PINES.slice(0, count).map(([x, b, h]) => [x, b - h * 0.5] as Point);

const BRAMBLE: [number, number, number] = [412, 588, 1.12];
/** Little hearts floating round Bramble's head when he loves the view. */
const HEARTS: Array<[number, number, number]> = [
  [342, 398, 15],
  [482, 394, 16],
  [466, 356, 11],
  [354, 360, 10],
];
const SAGE: [number, number, number] = [224, 590, 0.8];
const CANTEEN: [number, number, number] = [306, 534, 1.15];
const PACK: [number, number, number] = [542, 548, 1.1];
const GEYSER: [number, number, number] = [254, 420, 0.42];
const RABBIT: [number, number, number] = [712, 566, 0.74];

/* ------------------------------------------------------------------ local helpers */

/** The deck boards and railing of `lookoutTower()` again, drawn over whoever stands on the deck. */
function towerRail(): string {
  const [x, base, s] = TOWER;
  const rail = 'M-70 -222H70M-70 -206V-230M-35 -206V-230M0 -206V-230M35 -206V-230M70 -206V-230';
  const a = path(rail, 'none', stroke(S.woodLine, 6)) + path(rail, 'none', stroke(S.wood, 2.6));
  return place(a, x, base, s);
}

/** Valley floor seen from high up: sage meadows and sand between the far forest and the mesa edge. */
function valley(): string {
  let s = path('M-10 332C120 324 260 338 400 330C540 322 680 336 810 328V450H-10Z', '#F6E2C0');
  s += path('M-10 352C90 344 170 360 280 352C330 348 360 356 380 362C300 372 160 374 -10 370Z', '#D3E8BC', { opacity: 0.9 });
  s += path('M440 356C520 346 640 352 810 344V366C700 374 560 372 440 356Z', '#D3E8BC', { opacity: 0.9 });
  s += path('M-10 402C80 396 160 404 240 400C200 414 80 418 -10 416Z', '#D9EBC2', { opacity: 0.85 });
  return s;
}

/** A little clump of valley pines (no shadows), back to front. */
function pineClump(x: number, base: number, h: number, count: number): string {
  let s = '';
  for (let i = 0; i < count; i++) s += pine(x + (i - (count - 1) / 2) * h * 0.42, base + (i % 2) * 4, h * (0.8 + (i % 3) * 0.12), { shadow: false, tiers: 3 });
  return s;
}

/* ------------------------------------------------------------------ level */

export const level8: Level = {
  id: 'sc-8',
  title: 'Ranger Lookout Tower',
  findCount: 5,
  bigCount: 9,
  differences: [
    {
      id: 'balloons',
      kind: 'count',
      theme: 'counting',
      hit: {
        type: 'poly',
        points: [
          [206, 80],
          [270, 44],
          [404, 40],
          [462, 48],
          [462, 118],
          [404, 168],
          [206, 156],
        ],
      },
      label: '3 balloons and 4 balloons',
      say: 'Three hot-air balloons… and four!',
      count: { a: balloonPts(3), b: balloonPts(4) },
    },
    {
      id: 'face',
      kind: 'expression',
      theme: 'emotions',
      hit: { type: 'rect', x: 318, y: 338, w: 186, h: 146 },
      label: 'Laughing or heart eyes?',
      say: 'Bramble is laughing… and he loves the view!',
    },
    {
      id: 'pack',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'rect', x: PACK[0] - 34, y: 498, w: 68, h: 86 },
      label: 'Blue or pink backpack?',
      say: 'The backpack is blue… and pink!',
    },
    {
      id: 'geyser',
      kind: 'add',
      theme: 'nature',
      hit: { type: 'rect', x: GEYSER[0] - 40, y: 300, w: 80, h: 124 },
      label: 'Geyser splashing or resting?',
      say: 'Whoosh! The geyser shoots up high… and now it rests.',
    },
    {
      id: 'canteen',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'rect', x: CANTEEN[0] - 30, y: 506, w: 60, h: 60 },
      label: 'Yellow or green canteen?',
      say: 'The canteen is yellow… and green!',
    },
    // big-kid set
    {
      id: 'pines',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 16, y: 338, w: 182, h: 140 },
      label: '3 pines and 4 pines',
      say: 'Three tall pine trees… and four!',
      count: { a: pinePts(3), b: pinePts(4) },
    },
    {
      id: 'hoot',
      kind: 'position',
      theme: 'position',
      hit: { type: 'rect', x: 550, y: 126, w: 68, h: 126 },
      label: 'Hoot on the rail or roof?',
      say: 'Hoot sits on the railing… and up on the roof!',
    },
    {
      id: 'rabbit',
      kind: 'direction',
      theme: 'left-right',
      hit: { type: 'rect', x: RABBIT[0] - 62, y: 494, w: 124, h: 86 },
      label: 'Hopping left or right?',
      say: 'The jackrabbit hops this way… and that way!',
    },
    {
      id: 'big-balloon',
      kind: 'pattern',
      theme: 'patterns',
      hit: { type: 'rect', x: 714, y: 64, w: 68, h: 100 },
      label: 'Stripes or zigzags?',
      say: 'The big balloon has stripes… and zigzags!',
    },
  ],
  draw(c) {
    let s = defs(canyonDefs());

    /* ---------------- sky and balloons */
    s += sky('day', { glow: [84, 76, 120] });
    s += sun(84, 76, 36, { mood: 'happy' });
    s += streakCloud(560, 54, 190) + streakCloud(160, 186, 150, { opacity: 0.9 }) + streakCloud(470, 210, 120, { opacity: 0.85 });
    FAR_BALLOONS.slice(0, c.pick('balloons', 3, 4)).forEach(([x, y, k, col, st], i) => (s += hotAirBalloon(x, y, k, { color: col, stripe: st, stripes: i % 2 ? 2 : 3, pattern: i === 1 ? 'bands' : 'gores', flame: i !== 1 })));
    s += hotAirBalloon(BIG_BALLOON[0], BIG_BALLOON[1], BIG_BALLOON[2], { color: '#FF9FB4', stripe: '#FFF3C4', stripes: 3, pattern: c.pick('big-balloon', 'gores', 'zigzag'), sandbags: 2 });

    /* ---------------- the sweeping view */
    s += farMesas(288, { seed: 21, height: 66, color: '#EFCBD3' });
    s += farMesas(314, { seed: 5, height: 70 });
    s += pineRow(-10, 810, 332, { h: 34, seed: 4, color: '#A9D6BC' });
    s += valley();
    s += pineRow(460, 810, 354, { h: 46, seed: 9, color: '#8DC6A6' });
    s += pineRow(-10, 150, 352, { h: 40, seed: 2, color: '#8DC6A6' });
    s += mesa(560, 400, 120, 52, { seed: 9, bands: 2, top: 0.5 });
    s += river(
      [
        [478, 340, 3],
        [424, 348, 5],
        [340, 358, 7],
        [262, 372, 9],
        [160, 390, 12],
        [50, 404, 14],
        [-20, 410, 15],
      ],
      { dir: 'across', seed: 8 },
    );
    s += bisonHerd(526, 398, { count: 2, s: 0.2, spacing: 120 });
    s += pineClump(362, 424, 40, 3) + pineClump(738, 420, 42, 3) + pineClump(184, 422, 30, 2);
    s += hotSpring(162, 426, 30, 8, { steam: 1 });
    s += geyser(GEYSER[0], GEYSER[1], GEYSER[2], c.on('geyser') ? { height: 0, steam: false } : { height: 150, drops: 4 });
    if (c.on('geyser')) s += ellipse(GEYSER[0], GEYSER[1] - 16, 10, 3, '#FFFFFF', { opacity: 0.8 });

    /* ---------------- the mesa top we stand on */
    s += desertGround(EDGE, { seed: 14, wave: 8, tufts: 3, pebbles: 5 });
    s += path(`M-10 ${EDGE + 6}C200 ${EDGE - 2} 600 ${EDGE + 10} 810 ${EDGE + 2}`, 'none', { ...stroke('#FFFFFF', 4), opacity: 0.45 });
    // pines on the left
    PINES.slice(0, c.pick('pines', 3, 4))
      .map((p, i) => [p, i] as const)
      .sort((p, q) => p[0][1] - q[0][1])
      .forEach(([[x, b, h], i]) => (s += pine(x, b, h, { cones: i === 1 ? 3 : 1 })));

    /* ---------------- the lookout tower, Juno on the deck and Hoot on watch */
    s += lookoutTower(TOWER[0], TOWER[1], TOWER[2], { roof: '#F28B7C', flag: '#7FC8FF', stairs: true });
    s += juno(TOWER[0] + 18, DECK_Y + 4, { s: 0.42, pose: 'wave', mood: 'joy', shadow: false, bandana: S.brights[1] });
    s += towerRail();
    s += c.on('hoot') ? hoot(588, TOWER[1] - 280 * TOWER[2] + 2, { s: 0.42, mood: 'happy', shadow: false }) : hoot(580, RAIL_Y + 2, { s: 0.42, mood: 'happy', shadow: false });

    /* ---------------- the foreground: Sage with the map, the canteen, Bramble and the pack */
    s += flowerPatch(3, 4, { x: 14, y: 520, w: 120, h: 60 }, { s: 0.8 });
    s += sage(SAGE[0], SAGE[1], { s: SAGE[2], pose: 'hold', mood: 'happy', look: 1, holding: trailMap(0, -46, 0.82) });
    s += boulder(CANTEEN[0], 592, 96, 40, { color: '#F7C0A4' });
    s += canteen(CANTEEN[0], CANTEEN[1], CANTEEN[2], c.pick('canteen', '#FFD45C', '#7FD8A4'));
    s += bramble(BRAMBLE[0], BRAMBLE[1], {
      s: BRAMBLE[2],
      pose: 'hold',
      mood: c.pick('face', 'joy', 'love'),
      hat: '#E9B872',
      hatStyle: 'ranger',
      hatBand: '#6FBF8E',
      bandana: '#7FC8FF',
      holding: binoculars(0, -54, 1.05),
    });
    if (c.on('face')) for (const [hx, hy, hs] of HEARTS) s += heart(hx, hy, hs, '#FF7F9E', stroke('#C2506E', 2.6)) + circle(hx - hs * 0.4, hy - hs * 0.3, hs * 0.16, '#FFFFFF', { opacity: 0.8 });
    s += dshadow(PACK[0], PACK[1] + 40, 34, 6, 0.2) + backpack(PACK[0], PACK[1], PACK[2], c.pick('pack', '#7FC8FF', '#FF9FC0'));
    s += grassTuft(588, 588, 0.9) + desertFlower(604, 592, 0.8, { kind: 'poppy', color: S.flowers[3] });
    s += jackrabbit(RABBIT[0], RABBIT[1], RABBIT[2], { pose: 'hop', flip: c.on('rabbit') });
    s += pebbles(6, 4, { x: 640, y: 584, w: 140, h: 10 });
    s += desertFlower(780, 594, 0.8, { kind: 'lupine' }) + grassTuft(760, 596, 0.8);

    s += butterflies(146, 300, { count: 2, s: 0.3, spread: 0.5, seed: 8 });
    s += sparkle(470, 26, 7, '#FFFFFF') + sparkle(690, 210, 6, '#FFFFFF') + sparkle(30, 160, 6, '#FFFFFF');
    return s;
  },
  sticker: {
    id: 'st-sc-8',
    name: 'Ranger Bramble',
    draw: () => {
      let s = defs(canyonDefs());
      s += circle(100, 102, 86, '#D7F0E0', { opacity: 0.95 });
      s += pine(34, 176, 92, { shadow: false }) + pine(170, 176, 80, { shadow: false });
      s += bramble(100, 190, {
        s: 0.84,
        pose: 'hold',
        mood: 'joy',
        hat: '#E9B872',
        hatStyle: 'ranger',
        hatBand: '#6FBF8E',
        bandana: '#7FC8FF',
        holding: binoculars(0, -54, 1.05),
      });
      s += sparkle(160, 40, 8, '#FFFFFF') + sparkle(40, 58, 6, '#FFFFFF');
      return s;
    },
  },
};
