/**
 * Level 3 — River Rafting Splash.
 * Whoosh! Juno, Bramble and Dusty shoot down the turquoise river between towering red cliffs,
 * paddles held high, while spray flies from the raft. A waterfall tumbles off the left cliff,
 * a heron watches from her rock, a fish leaps out to say hello, Hoot flies overhead and Sage
 * cheers from a boulder.
 * Practises colours, counting, weather, left & right and patterns.
 */
import type { Level, Point } from '../../core/types.ts';
import { P, circle, darken, defs, ellipse, lighten, linear, n, path, rainbow, shine, sparkle, stroke, url } from '../../art/kit.ts';
import { bramble, dusty, hoot, juno, sage } from './characters.ts';
import {
  RAFT_SEATS,
  S,
  boulder,
  canyonDefs,
  canyonWall,
  desertGround,
  dshadow,
  farMesas,
  hotAirBalloon,
  paddle,
  pine,
  place,
  raft,
  sky,
  smoothPath,
  streakCloud,
  sun,
  waterfall,
} from './props.ts';

/* ------------------------------------------------------------------ layout */

/** The raft: waterline centre x, y, scale. Riders sit at RAFT_SEATS at RIDER_S (raft-local). */
const RAFT: [number, number, number] = [400, 500, 1.3];
const RIDER_S = 0.58;
const PADDLE_S = 1.0;

/** Raised paws of the riders (raft-local), from each character's 'wave' pose arm. */
const HANDS = {
  juno: [RAFT_SEATS[0][0] - 53.4 * RIDER_S, RAFT_SEATS[0][1] - 103.6 * RIDER_S] as [number, number],
  bramble: [RAFT_SEATS[1][0] + 68 * RIDER_S, RAFT_SEATS[1][1] - 116 * RIDER_S] as [number, number],
  dusty: [RAFT_SEATS[2][0] + 52.6 * RIDER_S, RAFT_SEATS[2][1] - 101.4 * RIDER_S] as [number, number],
};
/** Paddles held high: [paw, tilt in degrees, colour]. Dusty's only appears in the changed picture. */
type Held = [[number, number], number, string];
const PADDLES: Held[] = [
  [HANDS.juno, -14, '#7FC8FF'],
  [HANDS.bramble, 8, '#FF7F9E'],
];
const PADDLE_EXTRA: Held = [HANDS.dusty, 16, '#6FD6A4'];

/** Raft-local → scene. */
const toScene = ([x, y]: [number, number]): [number, number] => [RAFT[0] + x * RAFT[2], RAFT[1] + y * RAFT[2]];
/** Centre of a held paddle (raft-local): the paw grips the T-handle, the blade points up. */
const paddleCentre = ([hx, hy]: [number, number], tilt: number): [number, number] => {
  const t = (tilt * Math.PI) / 180;
  return [hx + 54 * PADDLE_S * Math.sin(t), hy - 54 * PADDLE_S * Math.cos(t)];
};
/** Middle of a held paddle's blade (scene), for the counting badges. */
const bladePt = ([hand, tilt]: Held): Point => {
  const t = (tilt * Math.PI) / 180;
  const [x, y] = toScene([hand[0] + 96 * PADDLE_S * Math.sin(t), hand[1] - 96 * PADDLE_S * Math.cos(t)]);
  return [n(x), n(y)];
};

/** Canyon walls, the waterfall and the rainbow in its spray. */
const LEFT_WALL: [number, number, number] = [252, 342, 282];
const RIGHT_WALL: [number, number, number] = [540, 338, 226];
const FALL: [number, number, number, number] = [70, LEFT_WALL[1] - LEFT_WALL[2] + 2, 344, 38];
const BOW: [number, number, number] = [100, 290, 64];
/** Pines on top of the right cliff: x, height. The third only grows in the changed picture. */
const RIM_Y = RIGHT_WALL[1] - RIGHT_WALL[2] + 2;
const PINES: Array<[number, number]> = [
  [680, 66],
  [718, 56],
];
const PINE_EXTRA: [number, number] = [754, 66];
const pinePts = (list: Array<[number, number]>): Point[] => list.map(([x, h]) => [x, n(RIM_Y - h * 0.5)] as Point);
/** Heron on her rock (feet), fish leaping, the balloon, Sage's boulder. */
const HERON: [number, number, number] = [152, 440, 0.86];
const FISH: [number, number, number] = [650, 378, 1.15];
const BALLOON: [number, number, number] = [420, 76, 0.46];
const SAGE: [number, number, number] = [712, 552, 0.72];

/* ------------------------------------------------------------------ local helpers */

/** The river: a turquoise ribbon widening from the far distance until it fills the canyon floor. */
function canyonRiver(): string {
  const spine: Array<[number, number, number]> = [
    [400, 202, 8],
    [408, 236, 28],
    [396, 270, 72],
    [406, 302, 176],
    [400, 342, 430],
    [400, 420, 520],
    [400, 640, 620],
  ];
  const left = spine.map(([x, y, w]) => [x - w, y] as [number, number]);
  const right = spine.map(([x, y, w]) => [x + w, y] as [number, number]);
  let s = path(`${smoothPath(left)}${smoothPath([...right].reverse(), 'L')}Z`, url('l3Water'));
  s += path(smoothPath(left.slice(0, 4)), 'none', stroke('#FFFFFF', 4)) + path(smoothPath(right.slice(0, 4)), 'none', stroke('#FFFFFF', 4));
  // ripples, getting bigger as the water comes closer
  const rip: Array<[number, number, number]> = [
    [404, 222, 7],
    [392, 254, 12],
    [430, 278, 16],
    [346, 300, 20],
    [470, 318, 22],
    [210, 360, 28],
    [600, 352, 26],
    [60, 410, 30],
    [740, 446, 32],
    [80, 520, 36],
    [250, 560, 40],
    [560, 574, 40],
    [370, 590, 30],
    [26, 470, 24],
  ];
  for (const [x, y, w] of rip) s += path(`M${n(x - w)} ${n(y)}q${n(w / 2)} ${n(-w * 0.2)} ${w} 0t${w} 0`, 'none', { ...stroke('#FFFFFF', Math.max(2.4, w * 0.1)), opacity: 0.8 });
  // foam where the water hits the cliff feet
  s += path(`M-10 352Q60 344 130 350T252 346`, 'none', { ...stroke('#FFFFFF', 5), opacity: 0.85, 'stroke-dasharray': '18 10' });
  s += path(`M540 342Q620 348 700 342T810 346`, 'none', { ...stroke('#FFFFFF', 5), opacity: 0.85, 'stroke-dasharray': '18 10' });
  return s;
}

/** A round white foam crown (spray) at (x, y). */
function foam(x: number, y: number, s: number): string {
  const puffs: Array<[number, number, number]> = [
    [-26, 0, 12],
    [-12, -10, 15],
    [6, -14, 16],
    [22, -6, 13],
    [34, 2, 9],
    [-36, 4, 8],
  ];
  return place(puffs.map(([px, py, r]) => circle(px, py, r + 2.5, '#B8ECEA')).join('') + puffs.map(([px, py, r]) => circle(px, py, r, '#FFFFFF')).join(''), x, y, s);
}

/** Flying water droplets around (x, y), thrown towards `dir` (1 = right, -1 = left). */
function droplets(x: number, y: number, dir: number): string {
  let a = '';
  for (const [dx, dy, r] of [
    [10, -30, 5],
    [26, -44, 4],
    [38, -24, 4.5],
    [18, -58, 3.4],
    [48, -40, 3],
  ])
    a += path(`M${n(x + dir * dx)} ${n(y + dy - r * 1.6)}Q${n(x + dir * dx + r)} ${n(y + dy)} ${n(x + dir * dx)} ${n(y + dy + r)}Q${n(x + dir * dx - r)} ${n(y + dy)} ${n(x + dir * dx)} ${n(y + dy - r * 1.6)}Z`, '#FFFFFF', stroke('#7FCFD0', 1.8));
  return a;
}

/** A pastel heron standing on (x, base), facing right (flip = left). ≈ 110 wide × 135 tall at s = 1. */
function heron(x: number, base: number, s: number, flip: boolean): string {
  const body = '#C6D2F4';
  const bl = darken(body, 0.42);
  const wing = '#A9B8E8';
  const neck = '#F7F8FF';
  const leg = '#F2C46A';
  const ll = darken(leg, 0.4);
  const beak = '#FFC24F';
  let a = dshadow(0, 0, 26, 5, 0.2);
  const legs = 'M-6 -46L-8 -3M6 -46L8 -3';
  a += path(legs, 'none', stroke(ll, 6.5)) + path(legs, 'none', stroke(leg, 3));
  a += path('M-8 -3l-9 2M-8 -3l1 4M8 -3l9 2M8 -3l-1 4', 'none', stroke(ll, 2.6));
  // tail feathers
  a += path('M-28 -62L-52 -54L-44 -50L-54 -42L-30 -48Z', wing, stroke(bl, 3));
  // body + folded wing
  a += path('M-34 -58C-34 -78 -6 -88 14 -82C32 -76 32 -56 18 -46C4 -38 -26 -40 -34 -58Z', body, stroke(bl, 3.5));
  a += path('M-30 -60C-22 -76 2 -78 16 -66C6 -52 -14 -48 -30 -60Z', wing, stroke(bl, 2.6));
  a += path('M-20 -62q6 -5 12 0M-8 -60q6 -5 12 0', 'none', { ...stroke(bl, 1.8), opacity: 0.55 });
  // long S-shaped neck
  const nk = 'M12 -76C32 -86 6 -102 18 -120';
  a += path(nk, 'none', stroke(bl, 15)) + path(nk, 'none', stroke(neck, 9.5));
  a += path('M18 -84q-6 6 -2 14', 'none', { ...stroke('#C6D2F4', 3), opacity: 0.8 });
  // head, crest plume, beak, face
  a += path('M12 -130Q-2 -138 -14 -130', 'none', stroke(P.inkSoft, 4)) + path('M12 -127Q0 -130 -10 -122', 'none', stroke(P.inkSoft, 3));
  a += circle(20, -124, 12, neck, stroke(bl, 3.2));
  a += path('M30 -128L60 -121L30 -116Z', beak, stroke(darken(beak, 0.36), 2.4)) + path('M31 -122L52 -121', 'none', { ...stroke(darken(beak, 0.36), 1.4), opacity: 0.6 });
  a += circle(24, -126, 3, P.ink) + circle(25.2, -127.2, 1.1, '#FFFFFF') + ellipse(19, -117, 4.2, 2.4, P.blush, { opacity: 0.55 });
  a += shine(-18, -72, 7, 3, -20, 0.55) + shine(14, -130, 3, 2, -30, 0.7);
  return place(a, x, base, s, flip);
}

/** A cheerful fish leaping out of the water (centre x, y), arcing up to the left, with its splash. */
function leapingFish(x: number, y: number, s: number): string {
  const c = '#FFB38A';
  const ln = darken(c, 0.38);
  const fin = '#FF8FB1';
  const fl = darken(fin, 0.34);
  let f = '';
  f += path('M24 0C30 -8 38 -14 46 -14C42 -6 42 6 46 14C38 14 30 8 24 0Z', fin, stroke(fl, 2.6));
  f += path('M-6 -14C-2 -26 10 -26 16 -16Z', fin, stroke(fl, 2.4));
  f += path('M-30 0C-26 -14 -10 -20 6 -18C20 -16 28 -8 28 0C28 8 20 16 6 18C-10 20 -26 14 -30 0Z', c, stroke(ln, 3));
  f += path('M-4 -16Q-10 0 -4 16M6 -17Q0 0 6 17', 'none', { ...stroke(lighten(c, 0.5), 4), opacity: 0.9 });
  f += path('M-30 0C-26 -14 -10 -20 6 -18C20 -16 28 -8 28 0C28 8 20 16 6 18C-10 20 -26 14 -30 0Z', 'none', stroke(ln, 3));
  f += path('M2 4C-2 10 -2 14 4 16C8 12 8 8 6 4Z', fin, stroke(fl, 2));
  f += circle(-17, -4, 4, P.ink) + circle(-15.6, -5.6, 1.5, '#FFFFFF') + ellipse(-18, 5, 4, 2.4, P.blush, { opacity: 0.6 });
  f += path('M-29 4q4 3 8 0', 'none', stroke(ln, 2));
  f += shine(-6, -10, 8, 3, -10, 0.6);
  let a = '';
  // splash ring where it jumped out, and a little trail of drops
  a += ellipse(26, 34, 30, 8, 'none', { ...stroke('#FFFFFF', 4), opacity: 0.95 });
  a += foam(26, 34, 0.55);
  a += circle(24, 16, 3.4, '#FFFFFF', stroke('#7FCFD0', 1.6)) + circle(34, 6, 2.6, '#FFFFFF', stroke('#7FCFD0', 1.4)) + circle(14, 22, 2.4, '#FFFFFF', stroke('#7FCFD0', 1.4));
  a += `<g transform="rotate(-28)">${f}</g>`;
  return place(a, x, y, s);
}

/* ------------------------------------------------------------------ level */

export const level3: Level = {
  id: 'sc-3',
  title: 'River Rafting Splash',
  findCount: 4,
  bigCount: 6,
  differences: [
    {
      id: 'raft',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'rect', x: 228, y: 418, w: 344, h: 94 },
      label: 'Yellow raft or pink raft?',
      say: 'A sunny yellow raft… and a bright pink raft!',
    },
    {
      id: 'rainbow',
      kind: 'add',
      theme: 'weather',
      hit: { type: 'rect', x: BOW[0] - BOW[2] - 8, y: BOW[1] - BOW[2] - 8, w: BOW[2] * 2 + 16, h: BOW[2] + 16 },
      label: 'Rainbow or no rainbow?',
      say: 'A rainbow shines in the waterfall spray!',
    },
    {
      id: 'paddles',
      kind: 'count',
      theme: 'counting',
      hit: {
        type: 'poly',
        points: [
          [222, 244],
          [592, 244],
          [592, 282],
          [574, 282],
          [548, 408],
          [508, 408],
          [530, 282],
          [486, 282],
          [470, 396],
          [432, 396],
          [446, 282],
          [292, 282],
          [298, 408],
          [256, 408],
          [222, 282],
        ],
      },
      label: '2 paddles and 3 paddles',
      say: 'Two paddles up… and three paddles up!',
      count: { a: PADDLES.map(bladePt), b: [...PADDLES, PADDLE_EXTRA].map(bladePt) },
    },
    {
      id: 'fish',
      kind: 'add',
      theme: 'nature',
      hit: { type: 'rect', x: 600, y: 334, w: 112, h: 96 },
      label: 'Fish or no fish?',
      say: 'A happy fish leaps out to say hello!',
    },
    // big-kid extras
    {
      id: 'heron',
      kind: 'direction',
      theme: 'left-right',
      hit: { type: 'rect', x: HERON[0] - 56, y: 318, w: 112, h: 128 },
      label: 'Heron looks left or right?',
      say: 'The heron looks this way… and that way!',
    },
    {
      id: 'pines',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 656, y: 36, w: 128, h: 88 },
      label: '2 pine trees and 3 pine trees',
      say: 'Two pine trees on the cliff… and three!',
      count: { a: pinePts(PINES), b: pinePts([...PINES, PINE_EXTRA]) },
    },
    // replay extra
    {
      id: 'balloon',
      kind: 'pattern',
      theme: 'patterns',
      hit: { type: 'rect', x: BALLOON[0] - 36, y: BALLOON[1] - 40, w: 72, h: 72 },
      label: 'Stripes or zigzags?',
      say: 'The balloon has stripes… and zigzags!',
    },
  ],
  draw(c) {
    let s = defs(
      canyonDefs(),
      linear('l3Water', [
        [0, '#C9F4EE'],
        [0.35, '#8FE0D6'],
        [1, '#4FC2C2'],
      ]),
    );

    /* ---------------- sky between the cliffs */
    s += sky('day', { glow: [214, 52, 120] });
    s += sun(214, 52, 28, { mood: 'happy' });
    s += streakCloud(330, 32, 130) + streakCloud(540, 70, 110, { opacity: 0.85 });
    s += hotAirBalloon(BALLOON[0], BALLOON[1], BALLOON[2], { color: '#B9F0C9', stripe: '#FF9FB4', pattern: c.pick('balloon', 'gores', 'zigzag'), stripes: c.pick('balloon', 3, 2) });
    s += farMesas(206, { seed: 5, height: 60 });
    s += desertGround(204, { seed: 41, wave: 6, tufts: 0, pebbles: 0, ripples: false });
    // far cliffs receding up the canyon
    s += canyonWall('left', 338, 270, 116, { w: 214, seed: 9, bands: 3 });
    s += canyonWall('right', 464, 268, 104, { w: 206, seed: 11, bands: 3 });
    s += hoot(300, 178, { s: 0.48, pose: 'fly', mood: 'joy', shadow: false });

    /* ---------------- the red cliffs, the waterfall and the pines on top */
    s += canyonWall('left', LEFT_WALL[0], LEFT_WALL[1], LEFT_WALL[2], { seed: 3 });
    s += canyonWall('right', RIGHT_WALL[0], RIGHT_WALL[1], RIGHT_WALL[2], { seed: 6 });
    s += pine(24, FALL[1] + 2, 52, { shadow: false }) + pine(124, FALL[1] + 2, 40, { shadow: false });
    for (const [x, h] of c.on('pines') ? [...PINES, PINE_EXTRA] : PINES) s += pine(x, RIM_Y, h, { shadow: false, cones: 2 });
    s += waterfall(FALL[0], FALL[1], FALL[2], FALL[3]);
    if (c.on('rainbow')) s += rainbow(BOW[0], BOW[1], BOW[2], 7, P.rainbow, 0.85);

    /* ---------------- the river */
    s += canyonRiver();

    // the heron on her rock by the waterfall pool
    s += boulder(HERON[0], HERON[1] + 30, 104, 40, { color: '#E9C2C9', crack: false });
    s += ellipse(HERON[0], HERON[1] + 30, 66, 9, 'none', { ...stroke('#FFFFFF', 4), opacity: 0.9 });
    s += heron(HERON[0], HERON[1], HERON[2], c.on('heron'));

    // the leaping fish
    if (c.on('fish')) s += leapingFish(FISH[0], FISH[1], FISH[2]);

    /* ---------------- the raft, its riders and their paddles */
    const held = c.on('paddles') ? [...PADDLES, PADDLE_EXTRA] : PADDLES;
    let riders = '';
    for (const [hand, tilt, col] of held) {
      const [px, py] = paddleCentre(hand, tilt);
      riders += paddle(px, py, PADDLE_S, col, 180 + tilt);
    }
    riders += juno(RAFT_SEATS[0][0], RAFT_SEATS[0][1], { s: RIDER_S, pose: 'wave', flip: true, mood: 'joy', bandana: S.brights[1], shadow: false });
    riders += dusty(RAFT_SEATS[2][0], RAFT_SEATS[2][1], { s: RIDER_S, pose: 'wave', mood: 'joy', bandana: S.brights[0], shadow: false });
    riders += bramble(RAFT_SEATS[1][0], RAFT_SEATS[1][1], { s: RIDER_S, pose: 'wave', mood: 'joy', hat: '#F28B7C', bandana: '#7FC8FF', shadow: false });
    const [rx, ry, rs] = RAFT;
    s += foam(rx - 178, ry - 2, 1.1) + foam(rx + 186, ry - 4, 1.1);
    s += raft(rx, ry, rs, { color: c.pick('raft', '#FFC35C', '#FF8FB1'), riders, splash: false });
    s += foam(rx - 150, ry + 10, 0.8) + foam(rx + 156, ry + 8, 0.8);
    s += droplets(rx - 178, ry - 8, -1) + droplets(rx + 180, ry - 10, 1);
    s += path(`M${rx - 190} ${ry + 18}q25 -8 50 0t50 0t50 0t50 0t50 0t50 0t50 0t50 0`, 'none', { ...stroke('#FFFFFF', 5), opacity: 0.9 });

    /* ---------------- Sage cheering from a boulder */
    s += boulder(SAGE[0] + 6, SAGE[1] + 34, 130, 46, { color: '#F2C6B4', crack: false });
    s += ellipse(SAGE[0] + 6, SAGE[1] + 34, 76, 10, 'none', { ...stroke('#FFFFFF', 4), opacity: 0.9 });
    s += sage(SAGE[0], SAGE[1], { s: SAGE[2], pose: 'cheer', mood: 'joy', shadow: false });

    /* ---------------- little rocks in the rapids, sparkles */
    for (const [x, y, w] of [
      [44, 584, 46],
      [300, 586, 34],
      [600, 470, 30],
    ]) {
      s += boulder(x, y, w, w * 0.42, { color: '#E9C2C9', crack: false });
      s += ellipse(x, y, w * 0.62, 6, 'none', { ...stroke('#FFFFFF', 3.5), opacity: 0.9 });
    }
    s += sparkle(250, 560, 7) + sparkle(520, 590, 6) + sparkle(700, 420, 6) + sparkle(110, 400, 6) + sparkle(480, 200, 5);
    return s;
  },
  sticker: {
    id: 'st-sc-3',
    name: 'Splashy Raft',
    draw: () =>
      defs(canyonDefs()) +
      circle(100, 104, 86, '#C9F4EE', { opacity: 0.9 }) +
      raft(100, 166, 0.72, {
        color: '#FFC35C',
        splash: true,
        riders:
          [...PADDLES, PADDLE_EXTRA].map(([hand, tilt, col]) => paddle(...paddleCentre(hand, tilt), PADDLE_S, col, 180 + tilt)).join('') +
          juno(RAFT_SEATS[0][0], RAFT_SEATS[0][1], { s: RIDER_S, pose: 'wave', flip: true, mood: 'joy', bandana: S.brights[1], shadow: false }) +
          dusty(RAFT_SEATS[2][0], RAFT_SEATS[2][1], { s: RIDER_S, pose: 'wave', mood: 'joy', bandana: S.brights[0], shadow: false }) +
          bramble(RAFT_SEATS[1][0], RAFT_SEATS[1][1], { s: RIDER_S, pose: 'wave', mood: 'joy', hat: '#F28B7C', bandana: '#7FC8FF', shadow: false }),
      }) +
      sparkle(24, 64, 8, '#FFE38A') +
      sparkle(178, 56, 7, '#FFE38A'),
  },
};
