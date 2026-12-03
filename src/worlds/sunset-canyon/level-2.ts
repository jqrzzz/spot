/**
 * Level 2 — Cactus Garden Picnic.
 * A sunny morning in the cactus garden: Sage the gecko and Dusty the prairie dog spread a
 * checked blanket between the saguaros and prickly pears and share sandwiches, cookies,
 * watermelon and a big jug of lemonade. Butterflies drift over the desert flowers, a quail
 * family trots past and a tumbleweed rolls by under the red-rock arch.
 * Practises colours, counting, left & right and feelings.
 */
import type { Level, Point } from '../../core/types.ts';
import { circle, darken, defs, ellipse, heart, lighten, n, path, rect, shine, sparkle, stroke } from '../../art/kit.ts';
import { butterfly, dusty, jackrabbit, quailFamily, sage } from './characters.ts';
import {
  S,
  barrelCactus,
  canyonDefs,
  cloud,
  desertFlower,
  desertGround,
  dshadow,
  farMesas,
  flowerPatch,
  grassTuft,
  mesa,
  pebbles,
  place,
  pricklyPear,
  rockArch,
  saguaro,
  saguaroTips,
  sky,
  streakCloud,
  sun,
  tumbleweed,
} from './props.ts';

/* ------------------------------------------------------------------ layout */

const SUN: [number, number, number] = [672, 94, 50];
/** The big saguaro on the left: x, base, height. */
const SAG: [number, number, number] = [132, 520, 288];
/** Arm tips of the big saguaro, for the counting badges (trunk top left out). */
const armPts = (arms: number): Point[] => saguaroTips(SAG[0], SAG[1], SAG[2], arms).slice(1).map(([x, y]) => [n(x), n(y + 22)] as Point);
/** Quail family: mama's feet, scale. */
const QUAIL: [number, number, number] = [204, 592, 0.8];
/** Butterflies dancing in front of the arch: x, y, wing colour, pattern. The third only joins in the changed picture. */
const FLIES: Array<[number, number, string, 'dots' | 'stripes' | 'hearts']> = [
  [588, 286, '#FF8FB1', 'dots'],
  [652, 244, '#FFD45C', 'stripes'],
];
const FLY_EXTRA: [number, number, string, 'dots' | 'stripes' | 'hearts'] = [664, 318, '#B79BFF', 'hearts'];
const FLY_S = 0.6;
const flyPts = (list: typeof FLIES): Point[] => list.map(([x, y]) => [x, y] as Point);
/** The picnic blanket corners: back-left, back-right, front-right, front-left. */
const BLANKET: Array<[number, number]> = [
  [262, 452],
  [574, 452],
  [618, 572],
  [214, 572],
];
const SAGE: [number, number, number] = [300, 554, 0.96];
const DUSTY: [number, number, number] = [566, 558, 1.0];
const JUG: [number, number] = [410, 524];
const WEED: [number, number, number] = [384, 354, 28];

/* ------------------------------------------------------------------ local helpers */

const lerp = (a: [number, number], b: [number, number], t: number): [number, number] => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];

/** A checked picnic blanket in perspective (corners back-left, back-right, front-right, front-left). */
function picnicBlanket(q: Array<[number, number]>, cols: number, rows: number, base: string, check: string): string {
  const [bl, br, fr, fl] = q;
  const at = (u: number, v: number) => lerp(lerp(bl, br, u), lerp(fl, fr, u), v);
  const ln = darken(check, 0.34);
  const outline = `M${n(bl[0])} ${n(bl[1])}L${n(br[0])} ${n(br[1])}L${n(fr[0])} ${n(fr[1])}L${n(fl[0])} ${n(fl[1])}Z`;
  let s = dshadow((fl[0] + fr[0]) / 2, fl[1] + 6, (fr[0] - fl[0]) * 0.54, 10, 0.16);
  // hem (thickness along the front edge)
  s += path(`M${n(fl[0])} ${n(fl[1])}L${n(fr[0])} ${n(fr[1])}L${n(fr[0] - 2)} ${n(fr[1] + 8)}L${n(fl[0] + 2)} ${n(fl[1] + 8)}Z`, darken(check, 0.12), stroke(ln, 3));
  s += path(outline, base);
  let cells = '';
  for (let i = 0; i < cols; i++)
    for (let j = 0; j < rows; j++) {
      if ((i + j) % 2) continue;
      const a = at(i / cols, j / rows);
      const b = at((i + 1) / cols, j / rows);
      const c = at((i + 1) / cols, (j + 1) / rows);
      const d = at(i / cols, (j + 1) / rows);
      cells += `M${n(a[0])} ${n(a[1])}L${n(b[0])} ${n(b[1])}L${n(c[0])} ${n(c[1])}L${n(d[0])} ${n(d[1])}Z`;
    }
  s += path(cells, check, { opacity: 0.9 });
  // stitched border
  const inset = [at(0.02, 0.05), at(0.98, 0.05), at(0.98, 0.95), at(0.02, 0.95)];
  s += path(`M${inset.map(([x, y]) => `${n(x)} ${n(y)}`).join('L')}Z`, 'none', { ...stroke('#FFFFFF', 2.2), 'stroke-dasharray': '6 6', opacity: 0.9 });
  s += path(outline, 'none', stroke(ln, 3.5));
  // little tassels on the front corners
  for (const [x, y, d] of [
    [fl[0], fl[1], -1],
    [fr[0], fr[1], 1],
  ])
    s += path(`M${n(x)} ${n(y + 4)}l${d * 8} 6M${n(x)} ${n(y + 4)}l${d * 4} 9`, 'none', stroke(ln, 2.6));
  return s;
}

/** A glass jug of lemonade standing on (x, base); `juice` is the lemonade colour. */
function lemonadeJug(x: number, base: number, juice: string): string {
  const ln = '#8A9CC4';
  const glass = `M${x - 24} ${base}Q${x - 32} ${base - 30} ${x - 24} ${base - 54}L${x - 22} ${base - 68}H${x + 20}L${x + 24} ${base - 54}Q${x + 32} ${base - 30} ${x + 24} ${base}Z`;
  const liquid = `M${x - 23} ${base - 2}Q${x - 30} ${base - 28} ${x - 24} ${base - 50}H${x + 24}Q${x + 30} ${base - 28} ${x + 23} ${base - 2}Z`;
  let a = dshadow(x, base, 36, 6, 0.2);
  // handle (behind)
  a += path(`M${x + 24} ${base - 50}Q${x + 50} ${base - 46} ${x + 44} ${base - 24}Q${x + 40} ${base - 10} ${x + 26} ${base - 12}`, 'none', stroke(ln, 9)) + path(`M${x + 24} ${base - 50}Q${x + 50} ${base - 46} ${x + 44} ${base - 24}Q${x + 40} ${base - 10} ${x + 26} ${base - 12}`, 'none', stroke('#EAF6FF', 4.5));
  a += path(glass, '#EAF6FF', { opacity: 0.85 });
  a += path(liquid, juice, stroke(darken(juice, 0.22), 2.2));
  a += path(`M${x - 24} ${base - 50}Q${x} ${base - 44} ${x + 24} ${base - 50}`, 'none', { ...stroke(lighten(juice, 0.5), 3.5), opacity: 0.9 });
  // ice cubes and a lemon slice
  for (const [ix, iy, rot] of [
    [-10, -38, -12],
    [6, -26, 14],
    [-4, -14, 4],
  ])
    a += rect(x + ix - 7, base + iy - 7, 14, 14, 4, '#FFFFFF', { ...stroke('#C9DDF2', 2), opacity: 0.85, transform: `rotate(${rot} ${x + ix} ${base + iy})` });
  a += circle(x + 12, base - 42, 9, '#FFF3A8', stroke('#E2B84A', 2.4)) + path(`M${x + 12} ${base - 51}V${base - 33}M${x + 3} ${base - 42}H${x + 21}M${x + 6} ${base - 48}L${x + 18} ${base - 36}M${x + 18} ${base - 48}L${x + 6} ${base - 36}`, 'none', { ...stroke('#E9C65A', 1.4), opacity: 0.8 });
  a += path(glass, 'none', stroke(ln, 3.5));
  a += path(`M${x - 26} ${base - 68}H${x + 22}`, 'none', stroke(ln, 4)) + path(`M${x - 22} ${base - 68}Q${x - 30} ${base - 70} ${x - 32} ${base - 64}`, 'none', stroke(ln, 3.5));
  a += path(`M${x - 16} ${base - 60}Q${x - 22} ${base - 34} ${x - 16} ${base - 10}`, 'none', { ...stroke('#FFFFFF', 4), opacity: 0.8 });
  return a;
}

/** A striped paper cup with a bendy straw on (x, base). */
function cup(x: number, base: number, color: string, straw: string): string {
  const ln = darken(color, 0.36);
  return (
    dshadow(x, base, 14, 3, 0.18) +
    path(`M${x + 2} ${base - 30}L${x + 6} ${base - 44}L${x + 14} ${base - 48}`, 'none', stroke(darken(straw, 0.3), 5.5)) +
    path(`M${x + 2} ${base - 30}L${x + 6} ${base - 44}L${x + 14} ${base - 48}`, 'none', stroke(straw, 3)) +
    path(`M${x - 12} ${base - 32}H${x + 12}L${x + 9} ${base}H${x - 9}Z`, '#FFFFFF', stroke(ln, 2.8)) +
    path(`M${x - 6} ${base - 32}L${x - 4} ${base}M${x + 4} ${base - 32}L${x + 3} ${base}`, 'none', stroke(color, 4)) +
    path(`M${x - 13} ${base - 32}H${x + 13}`, 'none', stroke(ln, 3))
  );
}

/** A triangle sandwich (local coordinates, centred on 0,0). */
function sandwich(s: number): string {
  const bread = '#FFE3B0';
  const crust = '#D99A5E';
  return place(
    path('M-22 12L0 -22L22 12Z', bread, stroke(crust, 4)) +
      path('M-20 10Q-10 4 0 10T20 10', 'none', stroke('#8CCB7E', 4)) +
      path('M-17 6H17', 'none', stroke('#FF9F8F', 3.5)) +
      shine(-6, -6, 4, 2.5, -40, 0.6),
    0,
    0,
    s,
  );
}

/** A round chocolate-chip cookie (local, centred on 0,0). */
function cookie(s: number): string {
  return place(
    circle(0, 0, 16, '#F2C48A', stroke('#B9824E', 3)) +
      [
        [-6, -5],
        [6, -7],
        [-1, 4],
        [8, 5],
        [-8, 7],
      ]
        .map(([cx, cy]) => circle(cx, cy, 2.6, '#8E5A4C'))
        .join('') +
      shine(-6, -9, 4, 2.4, -30, 0.55),
    0,
    0,
    s,
  );
}

/** A plate of watermelon slices on (x, y). */
function watermelonPlate(x: number, y: number): string {
  let a = dshadow(x, y + 6, 50, 7, 0.18);
  a += ellipse(x, y, 48, 14, '#FFFFFF', stroke('#B9AED0', 3)) + ellipse(x, y - 1, 34, 9, '#F3EFFA');
  for (const [dx, rot] of [
    [-20, -16],
    [0, 0],
    [20, 16],
  ]) {
    const slice = path('M-15 0A15 15 0 0 1 15 0Z', '#FF8FA3', stroke('#C25A74', 2.4)) + path('M-15 0A15 15 0 0 1 15 0', 'none', stroke('#8CCB8E', 4)) + path('M-15 0A15 15 0 0 1 15 0', 'none', { ...stroke('#3F8C6A', 1.6), opacity: 0.6 }) + circle(-5, -6, 1.6, '#5A3550') + circle(3, -8, 1.6, '#5A3550') + circle(6, -3, 1.6, '#5A3550');
    a += `<g transform="translate(${x + dx} ${y - 2}) rotate(${rot})">${slice}</g>`;
  }
  return a;
}

/** A wicker picnic basket on (x, base), lid propped open with a gingham cloth peeking out. */
function basket(x: number, base: number): string {
  const c = '#E8B77F';
  const ln = darken(c, 0.4);
  let a = dshadow(x, base, 44, 6, 0.2);
  a += path(`M${x - 34} ${base - 40}Q${x} ${base - 92} ${x + 34} ${base - 40}`, 'none', stroke(ln, 8)) + path(`M${x - 34} ${base - 40}Q${x} ${base - 92} ${x + 34} ${base - 40}`, 'none', stroke(c, 4));
  a += path(`M${x - 30} ${base - 42}L${x - 22} ${base - 60}H${x + 26}L${x + 30} ${base - 42}Z`, lighten(c, 0.1), stroke(ln, 3));
  a += path(`M${x - 28} ${base - 44}Q${x - 18} ${base - 56} ${x - 6} ${base - 46}Q${x + 6} ${base - 58} ${x + 18} ${base - 46}Q${x + 26} ${base - 52} ${x + 30} ${base - 42}Z`, '#FF9DB4', stroke('#D0688C', 2.4));
  a += path(`M${x - 36} ${base - 42}H${x + 36}L${x + 30} ${base}H${x - 30}Z`, c, stroke(ln, 3.5));
  a += path(`M${x - 34} ${base - 30}H${x + 34}M${x - 32} ${base - 18}H${x + 32}M${x - 31} ${base - 7}H${x + 31}`, 'none', { ...stroke(ln, 2), opacity: 0.45 });
  a += path(`M${x - 20} ${base - 42}V${base}M${x - 6} ${base - 42}V${base}M${x + 8} ${base - 42}V${base}M${x + 22} ${base - 42}V${base}`, 'none', { ...stroke(ln, 1.6), opacity: 0.35 });
  a += shine(x - 22, base - 34, 5, 3, -20, 0.5);
  return a;
}

/** Heart-shaped sunglasses for the sun's face (eyes centred on (x, y), face scale s). */
function sunglasses(x: number, y: number, s: number): string {
  const gap = 15 * s;
  const lens = (cx: number) => rect(cx - 15.5 * s, y - 10 * s, 31 * s, 21 * s, 9 * s, '#6A5592', stroke('#FF7F9E', 3.4));
  return (
    path(`M${n(x - gap - 15 * s)} ${n(y - 4 * s)}L${n(x - gap - 26 * s)} ${n(y - 8 * s)}M${n(x + gap + 15 * s)} ${n(y - 4 * s)}L${n(x + gap + 26 * s)} ${n(y - 8 * s)}`, 'none', stroke('#FF7F9E', 3.4)) +
    lens(x - gap) +
    lens(x + gap) +
    path(`M${n(x - gap + 14 * s)} ${n(y - 4 * s)}Q${n(x)} ${n(y - 10 * s)} ${n(x + gap - 14 * s)} ${n(y - 4 * s)}`, 'none', stroke('#FF7F9E', 3.4)) +
    path(`M${n(x - gap - 9 * s)} ${n(y - 4 * s)}l${n(7 * s)} ${n(-4 * s)}M${n(x + gap - 9 * s)} ${n(y - 4 * s)}l${n(7 * s)} ${n(-4 * s)}`, 'none', { ...stroke('#FFFFFF', 3), opacity: 0.85 })
  );
}

/* ------------------------------------------------------------------ level */

export const level2: Level = {
  id: 'sc-2',
  title: 'Cactus Garden Picnic',
  findCount: 3,
  bigCount: 6,
  differences: [
    {
      id: 'lemonade',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'rect', x: JUG[0] - 40, y: JUG[1] - 80, w: 92, h: 92 },
      label: 'Pink or yellow lemonade?',
      say: 'Pink lemonade… and yellow lemonade!',
    },
    {
      id: 'arms',
      kind: 'count',
      theme: 'counting',
      hit: {
        type: 'poly',
        points: [
          [20, 302],
          [56, 262],
          [100, 212],
          [168, 212],
          [214, 254],
          [258, 270],
          [258, 466],
          [150, 466],
          [20, 344],
        ],
      },
      label: '2 cactus arms and 3 arms',
      say: 'The big cactus has two arms… and three arms!',
      count: { a: armPts(2), b: armPts(3) },
    },
    {
      id: 'sunglasses',
      kind: 'add',
      theme: 'memory',
      hit: { type: 'circle', cx: SUN[0], cy: SUN[1], r: 62 },
      label: 'Sunglasses or no sunglasses?',
      say: 'The sun puts on cool sunglasses!',
    },
    // big-kid extras
    {
      id: 'butterflies',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 548, y: 206, w: 158, h: 148 },
      label: 'Two or three butterflies?',
      say: 'Two butterflies… and three butterflies!',
      count: { a: flyPts(FLIES), b: flyPts([...FLIES, FLY_EXTRA]) },
    },
    {
      id: 'weed',
      kind: 'direction',
      theme: 'left-right',
      hit: { type: 'rect', x: WEED[0] - 80, y: WEED[1] - 38, w: 160, h: 84 },
      label: 'Rolling left or right?',
      say: 'The tumbleweed rolls this way… and that way!',
    },
    {
      id: 'dusty',
      kind: 'expression',
      theme: 'emotions',
      hit: { type: 'rect', x: DUSTY[0] - 54, y: 368, w: 108, h: 110 },
      label: 'Smiling or heart eyes?',
      say: 'Dusty is smiling… and full of love for cookies!',
    },
  ],
  draw(c) {
    let s = defs(canyonDefs());

    /* ---------------- sky */
    s += sky('day', { glow: [SUN[0], SUN[1], 170] });
    s += sun(SUN[0], SUN[1], SUN[2], { mood: 'happy' });
    if (c.on('sunglasses')) s += sunglasses(SUN[0], SUN[1] - SUN[2] * 0.08, SUN[2] / 46);
    s += cloud(186, 70, 0.62) + streakCloud(420, 52, 180) + streakCloud(512, 140, 110, { opacity: 0.85 }) + cloud(40, 150, 0.4, { opacity: 0.9 });

    /* ---------------- far land and the red rocks */
    s += farMesas(268, { seed: 14, height: 70 });
    s += mesa(266, 314, 190, 96, { seed: 6, top: 0.5 });
    s += rockArch(574, 322, 210, 126, { seed: 7 });
    s += desertGround(300, { seed: 31, wave: 12, tufts: 0, pebbles: 0, ripples: true });
    s += saguaro(744, 366, 150, { arms: 2, flowers: 1, flip: true });
    s += jackrabbit(492, 350, 0.62, { mood: 'happy' });
    s += barrelCactus(650, 440, 0.7, { blooms: 3 });
    s += pebbles(12, 5, { x: 440, y: 380, w: 140, h: 30 });
    s += grassTuft(300, 400, 0.8) + grassTuft(612, 392, 0.7) + grassTuft(760, 420, 0.8);

    // the tumbleweed rolling past
    s += tumbleweed(WEED[0], WEED[1], WEED[2], { motion: true, rot: 20, flip: c.on('weed'), seed: 8 });

    /* ---------------- the big saguaro and its flowers */
    s += saguaro(SAG[0], SAG[1], SAG[2], { arms: c.pick('arms', 2, 3), flowers: 3 });
    s += flowerPatch(5, 5, { x: 24, y: 470, w: 80, h: 30 }, { s: 0.7 });

    /* ---------------- the picnic */
    s += picnicBlanket(BLANKET, 7, 4, '#FFF6F0', '#FF9DB4');
    s += basket(508, 488);
    s += lemonadeJug(JUG[0], JUG[1], c.pick('lemonade', '#FFA8C8', '#FFE36E'));
    s += cup(354, 512, '#7FC8FF', '#FF8FB1') + cup(464, 516, '#B79BFF', '#FFD45C');
    s += watermelonPlate(428, 552);

    // Sage with a sandwich, Dusty with a cookie
    s += sage(SAGE[0], SAGE[1], { s: SAGE[2], pose: 'hold', mood: 'joy', holding: `<g transform="translate(0 -44) rotate(-8)">${sandwich(1.05)}</g>`, bandana: '#FFC35C' });
    s += dusty(DUSTY[0], DUSTY[1], { s: DUSTY[2], pose: 'hold', mood: c.pick('dusty', 'happy', 'love'), holding: `<g transform="translate(0 -48)">${cookie(1)}</g>`, hat: '#FFE08A', hatStyle: 'sun' });
    if (c.on('dusty')) s += heart(DUSTY[0] - 30, 404, 13, '#FF7F9E', stroke('#C2506E', 2.6)) + heart(DUSTY[0] + 2, 386, 15, '#FF9DB4', stroke('#C2506E', 2.6)) + heart(DUSTY[0] + 34, 402, 12, '#FF7F9E', stroke('#C2506E', 2.6));

    /* ---------------- the quail family trotting by */
    s += quailFamily(QUAIL[0], QUAIL[1], { count: 3, s: QUAIL[2], bows: ['#FF8FB1', '#7FC8FF', '#FFD45C'] });

    /* ---------------- the prickly pear and front flowers */
    s += pricklyPear(726, 570, 0.86, { pads: 7, flowers: 2, fruit: 2 });
    s += flowerPatch(9, 5, { x: 628, y: 580, w: 60, h: 12 }, { s: 0.62 });
    s += desertFlower(266, 592, 0.62, { kind: 'poppy', color: S.flowers[3] }) + desertFlower(600, 594, 0.6, { kind: 'daisy', color: S.flowers[4] }) + desertFlower(36, 592, 0.7, { kind: 'lupine' });

    /* ---------------- butterflies */
    for (const [x, y, col, pat] of c.on('butterflies') ? [...FLIES, FLY_EXTRA] : FLIES) s += butterfly(x, y, FLY_S, { wing: col, pattern: pat, rot: x > 640 ? 14 : -12 });
    s += butterfly(64, 434, 0.4, { wing: '#9FD3FF', pattern: 'dots', rot: -10 });
    s += sparkle(160, 470, 6) + sparkle(300, 250, 6) + sparkle(470, 160, 5);
    return s;
  },
  sticker: {
    id: 'st-sc-2',
    name: 'Picnic Pals',
    draw: () =>
      defs(canyonDefs()) +
      circle(100, 104, 86, '#FFE9D2', { opacity: 0.9 }) +
      picnicBlanket(
        [
          [34, 158],
          [166, 158],
          [186, 192],
          [14, 192],
        ],
        5,
        2,
        '#FFF6F0',
        '#FF9DB4',
      ) +
      sage(64, 184, { s: 0.7, pose: 'hold', mood: 'joy', holding: `<g transform="translate(0 -44) rotate(-8)">${sandwich(1.05)}</g>`, bandana: '#FFC35C' }) +
      dusty(140, 186, { s: 0.74, pose: 'hold', mood: 'love', holding: `<g transform="translate(0 -48)">${cookie(1)}</g>`, hat: '#FFE08A', hatStyle: 'sun' }) +
      heart(100, 52, 10, '#FF7F9E', stroke('#C2506E', 2.4)) +
      sparkle(30, 58, 8, '#FFE38A') +
      sparkle(176, 40, 7, '#FFE38A'),
  },
};
