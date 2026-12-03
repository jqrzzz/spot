/**
 * Level 9 — Ice Cave Crystals.
 * Deep inside a glowing turquoise ice cave, looking back out through its mouth at the sunny bay.
 * The walls are banded with blue ice, with pebbles and silver bubbles frozen inside them; long
 * icicles hang from the ceiling, a feathery frost crystal glitters on the wall and smooth ice
 * towers rise from the glassy floor. Flip leads the way with his goggles down and a lantern held
 * high, Puddle gazes up in wonder, Squish pops up through a hole in the ice, and Professor
 * Pemberton studies a seashell frozen in a block of ancient ice with his magnifier.
 * Pure ice and light (no crystal trees): counting, colours, shapes, size, symmetry and nature.
 */
import type { Level, Point } from '../../core/types.ts';
import { circle, darken, defs, ellipse, g, linear, n, path, polar, radial, range, rect, shine, sparkle, stroke, url } from '../../art/kit.ts';
import { flip, pemberton, puddle, squish } from './characters.ts';
import { PN, farBergs, icicle, iceberg, magnifier, place, polarDefs, polarSheet, pshadow, softGlow, sun, whaleTail } from './props.ts';

/* ------------------------------------------------------------------ layout */

/** The cave mouth (an arch in the back wall) and the outside horizon seen through it. */
const MOUTH = { x0: 352, x1: 588, top: 108, base: 352 };
const MX = (MOUTH.x0 + MOUTH.x1) / 2;
const OUT_HZ = 262;

/** Cast. Flip holds his lantern out on his outstretched flipper. */
const FLIP: [number, number, number] = [196, 574, 1.1];
/** Lantern glass centre in scene coords (hangs from Flip's flipper tip at local 74, -68). */
const LAMP: Point = [FLIP[0] + 74 * FLIP[2], FLIP[1] - 34 * FLIP[2]];
const PUD: [number, number, number] = [78, 584, 0.82];
const PEM: [number, number, number] = [660, 594, 0.95];
/** Squish's hole in the ice floor (centre of the water). */
const HOLE: [number, number, number] = [400, 566, 44];
/** The block of ancient ice with the seashell, studied by Pemberton. */
const BLOCK: [number, number, number, number] = [502, 550, 108, 76];

/** Ceiling icicles on the left: [x, length]; the fifth only grows in the changed picture. */
const ICICLES: Array<[number, number]> = [
  [82, 112],
  [136, 92],
  [190, 120],
  [244, 98],
];
const ICICLE_EXTRA: [number, number] = [298, 124];
const ICICLE_TOP = 50;
const ICICLE_W = 32;

/** Pebbles frozen in the left wall: [x, y, rx, ry, colour, rotation]; the fourth only in the changed picture. */
const PEBBLES: Array<[number, number, number, number, string, number]> = [
  [72, 282, 26, 19, '#FFC6A6', -12],
  [136, 322, 24, 18, '#D8C6FF', 18],
  [80, 362, 25, 18, '#FFB5CF', 6],
];
const PEBBLE_EXTRA: [number, number, number, number, string, number] = [146, 258, 24, 18, '#FFE08A', -20];

/** Silver bubbles frozen in the right wall, rising in a chain; the fourth only in the changed picture. */
const BUBBLES: Array<[number, number, number]> = [
  [744, 316, 19],
  [762, 282, 16],
  [740, 252, 18],
];
const BUBBLE_EXTRA: [number, number, number] = [760, 220, 18];

/** Frost crystal on the upper right wall. */
const FROST: [number, number, number] = [662, 146, 44];
/** The ice tower at the foot of the right wall: x, base, half-width; tall or short. */
const TOWER: [number, number, number] = [752, 486, 24];

/** The whale tail out in the bay (seen through the mouth). */
const TAIL: [number, number, number] = [514, 276, 0.5];

/* ------------------------------------------------------------------ local helpers */

/** The cave wall: everything above the floor line, minus the arched mouth (even-odd hole). */
const WALL_D =
  `M-10 -10H810V528C730 452 650 376 ${MOUTH.x1} ${MOUTH.base + 4}H${MOUTH.x0}C290 372 150 440 -10 528Z` +
  `M${MOUTH.x0} ${MOUTH.base}C${MOUTH.x0} ${MOUTH.top + 52} ${MX - 70} ${MOUTH.top} ${MX} ${MOUTH.top}C${MX + 70} ${MOUTH.top} ${MOUTH.x1} ${MOUTH.top + 52} ${MOUTH.x1} ${MOUTH.base}Z`;
const MOUTH_ARC = `M${MOUTH.x0} ${MOUTH.base}C${MOUTH.x0} ${MOUTH.top + 52} ${MX - 70} ${MOUTH.top} ${MX} ${MOUTH.top}C${MX + 70} ${MOUTH.top} ${MOUTH.x1} ${MOUTH.top + 52} ${MOUTH.x1} ${MOUTH.base}`;

/** Bands of deeper and paler ice arching round the mouth. */
function strata(): string {
  let s = '';
  for (let k = 1; k <= 6; k++) {
    const d = k * 46;
    const arc = `M${MOUTH.x0 - d} ${MOUTH.base + 30 + k * 10}C${MOUTH.x0 - d} ${MOUTH.top + 52 - d * 0.6} ${MX - 70 - d * 0.7} ${MOUTH.top - d} ${MX} ${MOUTH.top - d}C${MX + 70 + d * 0.7} ${MOUTH.top - d} ${MOUTH.x1 + d} ${MOUTH.top + 52 - d * 0.6} ${MOUTH.x1 + d} ${MOUTH.base + 30 + k * 10}`;
    s += path(arc, 'none', { ...stroke(k % 2 ? '#B8EEF3' : '#3F8DB8', k % 2 ? 9 : 12), opacity: k % 2 ? 0.35 : 0.28 });
  }
  return s;
}

/** A pebble frozen into the ice wall. */
function frozenPebble([x, y, rx, ry, c, rot]: readonly [number, number, number, number, string, number]): string {
  const t = `rotate(${rot} ${x} ${y})`;
  return ellipse(x, y, rx + 7, ry + 7, '#DDF8FB', { opacity: 0.28, transform: t }) + ellipse(x, y, rx, ry, c, { ...stroke(darken(c, 0.38), 2.6), transform: t }) + ellipse(x - rx * 0.32, y - ry * 0.36, rx * 0.32, ry * 0.2, '#FFFFFF', { opacity: 0.75, transform: t }) + ellipse(x, y, rx, ry, '#E9FBFF', { opacity: 0.18, transform: t });
}

/** A silver air bubble frozen into the ice. */
function frozenBubble([x, y, r]: readonly [number, number, number]): string {
  return circle(x, y, r, '#EFFFFF', { ...stroke('#FFFFFF', 3.4), opacity: 0.92 }) + circle(x, y, r * 0.62, '#CFF6FA', { opacity: 0.7 }) + path(`M${n(x - r * 0.6)} ${n(y - r * 0.1)}A${n(r * 0.6)} ${n(r * 0.6)} 0 0 1 ${n(x - r * 0.05)} ${n(y - r * 0.62)}`, 'none', stroke('#FFFFFF', 2.6));
}

/** Feathery frost crystal with `arms` arms (snowflakes always have six). */
function frost(x: number, y: number, r: number, arms: number): string {
  let d = '';
  for (let i = 0; i < arms; i++) {
    const a = -90 + (360 / arms) * i;
    const [ex, ey] = polar(x, y, r, a);
    d += `M${n(x)} ${n(y)}L${n(ex)} ${n(ey)}`;
    for (const [t, len] of [
      [0.42, 0.3],
      [0.7, 0.22],
    ]) {
      const [bx, by] = polar(x, y, r * t, a);
      for (const side of [-1, 1]) {
        const [cx, cy] = polar(bx, by, r * len, a + side * 50);
        d += `M${n(bx)} ${n(by)}L${n(cx)} ${n(cy)}`;
      }
    }
  }
  const hex = range(6)
    .map((i) => polar(x, y, r * 0.18, i * 60))
    .map(([px, py], i) => `${i ? 'L' : 'M'}${n(px)} ${n(py)}`)
    .join('');
  const w = Math.max(3, r * 0.18);
  return softGlow(x, y, r * 1.1, '#F2FFFF', 0.9) + path(d, 'none', stroke('#4FA0BF', w)) + path(d, 'none', stroke('#FFFFFF', w * 0.52)) + path(hex + 'Z', '#FFFFFF', stroke('#4FA0BF', Math.max(1.4, r * 0.055))) + (r > 20 ? sparkle(x + r * 0.5, y - r * 0.7, 6) : '');
}

/** A smooth ice tower (stalagmite) rising from the floor at (x, base). */
function iceTower(x: number, base: number, hw: number, h: number): string {
  const body = `M${-hw} 0C${-hw * 1.05} ${-h * 0.45} ${-hw * 0.35} ${-h * 0.86} 0 ${-h}C${hw * 0.35} ${-h * 0.86} ${hw * 1.05} ${-h * 0.45} ${hw} 0Z`;
  let a = pshadow(0, 0, hw * 1.4, 6, 0.2);
  a += path(body, '#E3FAFD');
  a += path(`M${hw * 0.15} ${-h * 0.95}C${hw * 0.6} ${-h * 0.8} ${hw * 1.05} ${-h * 0.45} ${hw} 0H${hw * 0.2}C${hw * 0.4} ${-h * 0.4} ${hw * 0.35} ${-h * 0.7} ${hw * 0.15} ${-h * 0.95}Z`, '#A6E2EC');
  a += path(`M${-hw * 0.8} ${-h * 0.3}Q0 ${-h * 0.22} ${hw * 0.8} ${-h * 0.32}M${-hw * 0.6} ${-h * 0.58}Q0 ${-h * 0.52} ${hw * 0.55} ${-h * 0.6}`, 'none', { ...stroke('#C4EEF4', 3), opacity: 0.9 });
  a += path(body, 'none', stroke('#4FA0BF', 3.4));
  a += path(`M${-hw * 0.5} ${-h * 0.2}Q${-hw * 0.6} ${-h * 0.55} ${-hw * 0.2} ${-h * 0.82}`, 'none', { ...stroke('#FFFFFF', 4), opacity: 0.9 });
  a += sparkle(-hw * 0.1, -h * 0.9, 5);
  return place(a, x, base, 1);
}

/** A seashell: 'spiral' (snail) or 'fan' (scallop), centred on (x, y). */
function shell(x: number, y: number, kind: 'spiral' | 'fan'): string {
  if (kind === 'fan') {
    const c = '#FFB5CF';
    const ln = darken(c, 0.38);
    let a = path('M0 18L-8 24H8Z', c, stroke(ln, 2.4));
    a += path('M0 18C-30 14 -36 -12 -24 -22C-12 -30 12 -30 24 -22C36 -12 30 14 0 18Z', c, stroke(ln, 2.8));
    a += path('M0 16L-22 -16M0 16L-10 -24M0 16L2 -26M0 16L13 -24M0 16L24 -15', 'none', stroke(ln, 2.2));
    a += shine(-12, -14, 6, 3, -30, 0.7);
    return place(a, x, y, 1);
  }
  const c = '#FFD9A8';
  const ln = darken(c, 0.4);
  let a = path('M-28 14C-30 -6 -18 -24 2 -24C22 -24 30 -8 28 6C26 18 14 22 4 20L-20 22Z', c, stroke(ln, 2.8));
  a += path('M4 16C16 14 20 2 14 -8C8 -16 -4 -14 -6 -4C-8 4 0 8 6 4C10 0 6 -6 2 -4', 'none', stroke(ln, 2.6));
  a += path('M-28 14L-34 20L-20 22Z', c, stroke(ln, 2.4));
  a += shine(-10, -14, 7, 3, -20, 0.7);
  return place(a, x, y, 1);
}

/** A clear block of ancient ice with a seashell frozen inside. */
function iceBlock(x: number, base: number, w: number, h: number, kind: 'spiral' | 'fan'): string {
  const hw = w / 2;
  let s = pshadow(x, base, hw + 8, 7, 0.22);
  s += rect(x - hw, base - h, w, h, 14, '#C9F2F7', stroke('#4FA0BF', 3.4));
  s += path(`M${x + hw - 26} ${base - h + 6}H${x + hw - 6}V${base - 8}H${x + hw - 26}Z`, '#A6E2EC', { opacity: 0.8 });
  s += ellipse(x - 26, base - h * 0.36, 7, 7, '#EFFFFF', stroke('#FFFFFF', 2)) + ellipse(x + 28, base - h * 0.74, 5, 5, '#EFFFFF', stroke('#FFFFFF', 2));
  s += shell(x, base - h * 0.48, kind);
  s += rect(x - hw, base - h, w, h, 14, '#F2FFFF', { opacity: 0.22 });
  s += path(`M${x - hw + 12} ${base - h + 14}Q${x - hw + 10} ${base - h * 0.5} ${x - hw + 16} ${base - 18}`, 'none', { ...stroke('#FFFFFF', 4), opacity: 0.9 });
  s += path(`M${x - hw + 22} ${base - h + 8}H${x + 6}`, 'none', { ...stroke('#FFFFFF', 3), opacity: 0.8 });
  s += rect(x - hw, base - h, w, h, 14, 'none', stroke('#4FA0BF', 3.4));
  return s;
}

/** Flip's lantern hanging from his outstretched flipper tip (local Flip coords, tip at 74, -68). */
function lantern(lit: boolean): string {
  const lx = 74;
  const glass = lit ? '#FFF1B8' : '#B9DCE6';
  let a = path(`M${lx} -70Q${lx - 14} -68 ${lx - 12} -58M${lx} -70Q${lx + 14} -68 ${lx + 12} -58`, 'none', stroke(PN.metalLine, 3));
  a += rect(lx - 18, -60, 36, 9, 4.5, PN.hut, stroke(PN.hutDeep, 2.6));
  a += rect(lx - 16, -52, 32, 38, 8, glass, stroke(PN.metalLine, 2.8));
  if (lit) a += ellipse(lx, -32, 7, 11, '#FFD27A') + ellipse(lx, -30, 3.4, 6, '#FFFFFF', { opacity: 0.9 });
  else a += path(`M${lx - 8} -44L${lx - 2} -37M${lx - 8} -32L${lx - 4} -28`, 'none', { ...stroke('#FFFFFF', 2.6), opacity: 0.9 });
  a += path(`M${lx - 6} -52V-14M${lx + 6} -52V-14`, 'none', { ...stroke(PN.metalLine, 2), opacity: 0.45 });
  a += rect(lx - 18, -16, 36, 9, 4.5, PN.hut, stroke(PN.hutDeep, 2.6));
  return a;
}

/* ------------------------------------------------------------------ level */

const towerH = (tall: boolean): number => (tall ? 126 : 66);

export const level9: Level = {
  id: 'pp-9',
  title: 'Ice Cave Crystals',
  findCount: 6,
  bigCount: 9,
  differences: [
    {
      id: 'lamp',
      kind: 'add',
      theme: 'matching',
      hit: { type: 'rect', x: LAMP[0] - 52, y: LAMP[1] - 58, w: 104, h: 584 - (LAMP[1] - 58) },
      label: 'Lamp on or lamp off?',
      say: "Flip's lantern glows… and now it is off!",
    },
    {
      id: 'icicles',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 58, y: 42, w: 264, h: 134 },
      label: '4 icicles and 5 icicles',
      say: 'Four long icicles… and five!',
      count: { a: ICICLES.map(([x, len]) => [x, ICICLE_TOP + len * 0.4] as Point), b: [...ICICLES, ICICLE_EXTRA].map(([x, len]) => [x, ICICLE_TOP + len * 0.4] as Point) },
    },
    {
      id: 'squish',
      kind: 'add',
      theme: 'nature',
      hit: { type: 'rect', x: HOLE[0] - 50, y: HOLE[1] - 84, w: 100, h: 103 },
      label: 'Seal pup or no seal pup?',
      say: 'Peekaboo! Squish pops up through the ice!',
    },
    {
      id: 'tail',
      kind: 'add',
      theme: 'nature',
      hit: { type: 'rect', x: TAIL[0] - 54, y: TAIL[1] - 70, w: 108, h: 80 },
      label: 'Whale tail or no tail?',
      say: 'A whale waves its tail outside the cave!',
    },
    {
      id: 'tower',
      kind: 'size',
      theme: 'size',
      hit: { type: 'rect', x: TOWER[0] - 32, y: TOWER[1] - 138, w: 64, h: 148 },
      label: 'Tall or short ice tower?',
      say: 'A tall ice tower… and a short one!',
    },
    {
      id: 'scarf',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'rect', x: PEM[0] - 46, y: PEM[1] - 152, w: 92, h: 66 },
      label: 'Blue or pink scarf?',
      say: "Professor Pemberton's scarf is blue… and pink!",
    },
    // big-kid set
    {
      id: 'pebbles',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 40, y: 230, w: 140, h: 156 },
      label: '3 pebbles and 4 pebbles',
      say: 'Three pebbles frozen in the ice… and four!',
      count: { a: PEBBLES.map(([x, y]) => [x, y] as Point), b: [...PEBBLES, PEBBLE_EXTRA].map(([x, y]) => [x, y] as Point) },
    },
    {
      id: 'shell',
      kind: 'shape',
      theme: 'shapes',
      hit: { type: 'rect', x: BLOCK[0] - 40, y: BLOCK[1] - BLOCK[3] * 0.48 - 34, w: 80, h: 64 },
      label: 'Snail shell or fan shell?',
      say: 'A curly snail shell… and a fan-shaped shell!',
    },
    {
      id: 'frost',
      kind: 'shape',
      theme: 'symmetry',
      hit: { type: 'circle', cx: FROST[0], cy: FROST[1], r: FROST[2] + 14 },
      label: '6-arm or 8-arm snowflake?',
      say: 'Real snowflakes always have six arms!',
    },
    // replay extra
    {
      id: 'bubbles',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 712, y: 196, w: 72, h: 140 },
      label: '3 bubbles and 4 bubbles',
      say: 'Three bubbles in the ice… and four!',
      count: { a: BUBBLES.map(([x, y]) => [x, y] as Point), b: [...BUBBLES, BUBBLE_EXTRA].map(([x, y]) => [x, y] as Point) },
    },
  ],
  draw(c) {
    let s = defs(
      polarDefs(),
      radial('pp9Wall', [
        [0, '#D2F7F9'],
        [0.32, '#8ADAE6'],
        [0.7, '#4E9FC6'],
        [1, '#3A79A8'],
      ], 0.59, 0.36, 0.72),
      linear('pp9Floor', [
        [0, '#D7F6F9'],
        [0.5, '#B3E8F0'],
        [1, '#86CDE0'],
      ]),
      linear('pp9Ceil', [
        [0, '#EAFCFE'],
        [1, '#BDEFF5'],
      ]),
      linear('pp9Ray', [
        [0, '#FFFFFF', 0.55],
        [1, '#FFFFFF', 0],
      ]),
    );

    /* the bright bay outside, seen through the mouth */
    s += rect(MOUTH.x0 - 10, MOUTH.top - 10, MOUTH.x1 - MOUTH.x0 + 20, OUT_HZ - MOUTH.top + 14, 0, url('ppSkyDay'));
    s += sun(MX - 52, 164, 20, { mood: 'happy' });
    s += rect(MOUTH.x0 - 10, OUT_HZ, MOUTH.x1 - MOUTH.x0 + 20, 80, 0, url('ppSeaDay'));
    s += path(`M${MOUTH.x0} ${OUT_HZ}H${MOUTH.x1}`, 'none', { ...stroke('#FFFFFF', 3), opacity: 0.8 });
    s += farBergs(OUT_HZ, { seed: 3, count: 4 });
    s += iceberg(404, OUT_HZ + 22, 0.3, { shape: 'arch', under: false });
    if (c.on('tail')) s += whaleTail(TAIL[0], TAIL[1], TAIL[2], { pattern: 'spots', drops: 2 });
    for (const [x, y] of [
      [450, 292],
      [560, 300],
      [380, 306],
    ])
      s += path(`M${x - 12} ${y}q12 -5 24 0`, 'none', { ...stroke('#FFFFFF', 2.6), opacity: 0.8 });
    // the snowy doorstep just outside
    s += path(`M${MOUTH.x0 - 10} 330Q${MX - 40} 300 ${MOUTH.x1 + 10} 318V${MOUTH.base + 10}H${MOUTH.x0 - 10}Z`, '#FFFFFF');
    s += path(`M${MOUTH.x0 - 10} 330Q${MX - 40} 300 ${MOUTH.x1 + 10} 318`, 'none', stroke('#A5C6DE', 3));

    /* the glassy ice floor, with light pouring in from the mouth */
    s += rect(-10, MOUTH.base - 10, 820, 620 - MOUTH.base, 0, url('pp9Floor'));
    s += path(`M${MX - 70} ${MOUTH.base}H${MX + 70}L${MX + 190} 610H${MX - 210}Z`, url('pp9Ray'), { opacity: 0.7 });
    s += path('M120 520q40 -8 80 0M600 520q30 -6 60 0M300 470q30 -6 60 0M520 452q24 -5 48 0M40 590q30 -6 60 0', 'none', { ...stroke('#FFFFFF', 4), opacity: 0.6 });
    s += path('M250 450l14 6l10 -6l16 8M600 470l12 -6l14 4M150 560l12 6l10 -4', 'none', { ...stroke('#7FC6DE', 2.4), opacity: 0.7 });

    /* the cave wall with its mouth, bands of blue ice and things frozen inside */
    s += path(WALL_D, url('pp9Wall'), { 'fill-rule': 'evenodd' });
    s += strata();
    // soft light spilling round the mouth
    s += softGlow(MX, MOUTH.base - 90, 190, '#E8FFFF', 0.7);
    for (const p of PEBBLES) s += frozenPebble(p);
    if (c.on('pebbles')) s += frozenPebble(PEBBLE_EXTRA);
    for (const p of [
      [212, 236, 15, 11, '#B6C9E6', 10],
      [610, 300, 16, 12, '#E2C8D8', -14],
    ] as const)
      s += frozenPebble(p);
    for (const b of BUBBLES) s += frozenBubble(b);
    if (c.on('bubbles')) s += frozenBubble(BUBBLE_EXTRA);
    for (const b of [
      [258, 300, 9],
      [272, 280, 6],
      [638, 230, 8],
      [44, 420, 10],
      [190, 380, 7],
    ] as const)
      s += frozenBubble(b);
    s += frost(FROST[0], FROST[1], FROST[2], c.pick('frost', 6, 8));
    // little frost crystals glittering on the walls
    for (const [x, y, r] of [
      [304, 196, 12],
      [30, 150, 13],
      [606, 214, 11],
      [232, 336, 10],
      [780, 404, 10],
    ] as const)
      s += frost(x, y, r, 6);
    // the bright icy lip of the mouth with little icicles
    s += path(MOUTH_ARC, 'none', stroke('#4FA0BF', 16)) + path(MOUTH_ARC, 'none', stroke('#F2FFFF', 9));
    for (const t of [0.26, 0.4, 0.55, 0.7]) {
      const ix = MOUTH.x0 + (MOUTH.x1 - MOUTH.x0) * t;
      const iy = MOUTH.top + 4 + Math.pow(Math.abs(t - 0.5) * 2, 2) * 50;
      s += icicle(ix, iy, 18 + ((t * 100) % 3) * 6, 9, { fill: '#E3FAFF', line: '#4FA0BF' });
    }
    // where the walls meet the floor
    s += path(`M810 528C730 452 650 376 ${MOUTH.x1} ${MOUTH.base + 4}H${MOUTH.x0}C290 372 150 440 -10 528`, 'none', stroke('#4FA0BF', 4));
    s += path(`M810 534C730 458 650 382 ${MOUTH.x1} ${MOUTH.base + 10}H${MOUTH.x0}C290 378 150 446 -10 534`, 'none', { ...stroke('#FFFFFF', 4), opacity: 0.6 });

    /* the ceiling: a lumpy ledge of pale ice with icicles */
    let ceil = 'M-10 -10H810V34';
    for (let i = 16; i > 0; i--) {
      const x0 = -10 + (820 * i) / 16;
      const x1 = -10 + (820 * (i - 1)) / 16;
      ceil += `Q${n((x0 + x1) / 2)} ${i % 2 ? 66 : 58} ${n(x1)} ${i % 3 ? 42 : 36}`;
    }
    s += path(ceil + 'Z', url('pp9Ceil'), stroke('#4FA0BF', 3.4));
    s += path('M-10 18H810', 'none', { ...stroke('#FFFFFF', 8), opacity: 0.5 });
    const icicles = c.on('icicles') ? [...ICICLES, ICICLE_EXTRA] : ICICLES;
    for (const [x, len] of icicles) s += icicle(x, ICICLE_TOP - 6, len, ICICLE_W, { fill: '#F2FDFF', line: '#4FA0BF' });
    for (const [x, len, w] of [
      [574, 70, 20],
      [618, 96, 26],
      [664, 54, 18],
      [730, 84, 24],
      [778, 60, 18],
      [20, 64, 18],
    ] as const)
      s += icicle(x, ICICLE_TOP - 6, len, w, { fill: '#F2FDFF', line: '#4FA0BF' });

    /* ice towers rising from the floor */
    s += iceTower(28, 520, 20, 92);
    s += iceTower(TOWER[0], TOWER[1], TOWER[2], towerH(!c.on('tower')));

    /* the block of ancient ice that Pemberton is studying */
    s += iceBlock(BLOCK[0], BLOCK[1], BLOCK[2], BLOCK[3], c.pick('shell', 'spiral', 'fan'));

    /* Squish's hole in the ice */
    const [hx, hy, hr] = HOLE;
    s += ellipse(hx, hy + 2, hr + 12, hr * 0.42 + 9, '#EAFBFD', stroke('#4FA0BF', 3));
    s += ellipse(hx, hy, hr, hr * 0.42, url('ppHole'), stroke(PN.iceLine, 3));
    if (c.on('squish')) {
      s += squish(hx, hy + 4, { s: 0.72, pose: 'peek', mood: 'joy', look: -0.6 });
      s += path(`M${hx - hr + 4} ${hy + 6}Q${hx} ${hy + hr * 0.5 + 4} ${hx + hr - 4} ${hy + 6}`, 'none', stroke('#EAFBFD', 7));
    } else s += path(`M${hx - 18} ${hy + 2}q18 -6 36 0`, 'none', { ...stroke('#FFFFFF', 2.6), opacity: 0.7 });
    s += path(`M${hx - hr - 4} ${hy + 10}Q${hx} ${hy + hr * 0.5 + 12} ${hx + hr + 4} ${hy + 10}`, 'none', { ...stroke('#4FA0BF', 3), opacity: 0.6 });

    /* Puddle gazes up at the icicles */
    s += puddle(PUD[0], PUD[1], { s: PUD[2], pose: 'stand', mood: 'surprised', look: 0.6, bow: false, earmuffs: PN.brights[0], mittens: PN.brights[0], scarf: PN.lemon, scarfStripe: PN.hut });

    /* Flip leads the way with his lantern held high */
    if (c.on('lamp') === false) s += softGlow(LAMP[0], LAMP[1], 46, '#FFE9A8', 1.5);
    s += flip(FLIP[0], FLIP[1], { s: FLIP[2], pose: 'point', mood: 'joy', goggles: 'down', goggleColor: PN.hut, lens: '#BDEBF5', backpack: PN.mint, holding: lantern(!c.on('lamp')) });

    /* Professor Pemberton and his magnifier */
    s += pemberton(PEM[0], PEM[1], {
      s: PEM[2],
      pose: 'point',
      flip: true,
      mood: 'surprised',
      clipboard: false,
      scarf: c.pick('scarf', PN.blue, PN.brights[0]),
      scarfStripe: PN.lemon,
      satchel: PN.wood,
      holding: magnifier(186, -128, 1.25, { color: PN.brights[3], rot: 140 }),
    });

    /* twinkles in the ice */
    s += g([sparkle(318, 96, 7), sparkle(470, 70, 6), sparkle(36, 200, 6), sparkle(782, 200, 5), sparkle(560, 420, 6), sparkle(250, 400, 5), sparkle(30, 470, 5)].join(''));
    return s;
  },
  sticker: {
    id: 'st-pp-9',
    name: 'Lantern Explorer',
    draw: () => polarSheet() + softGlow(158, 150, 56, '#FFE9A8', 1.4) + frost(44, 44, 30, 6) + flip(86, 192, { s: 1.0, pose: 'point', mood: 'joy', goggles: 'down', goggleColor: PN.hut, backpack: PN.mint, holding: lantern(true) }) + sparkle(170, 150, 7) + sparkle(20, 120, 6),
  },
};
