/**
 * Level 10 — Firefly Night Glow.
 * The rainforest at night. A smiling moon shines down through the canopy and soft moonbeams fall
 * into the clearing, where swarms of fireflies drift and glow. The treehouse windows are warm and
 * bright, firefly jars light up the lookout deck and little lanterns sway on the rope bridge.
 * Snooze is finally wide awake and hangs from the bridge to watch the show, while Mango dozes in
 * his nest in a nightcap and Zip naps on the bridge rope. Down below, Luna chases fireflies,
 * Pepper sits on a mossy log and Bongo floats in the moonlit pool.
 * Practises shapes (moon), counting, feelings, colours, left & right, size and sequences.
 */
import type { Level, Point } from '../../core/types.ts';
import { circle, darken, defs, ellipse, g, lighten, linear, path, sparkle, star, stroke, url } from '../../art/kit.ts';
import { bongo, luna, mango, pepper, snooze, zip, zzz } from './characters.ts';
import {
  J,
  branch,
  branchPoint,
  bromeliad,
  deck,
  farCanopy,
  fern,
  firefly,
  fireflyJar,
  forestFloor,
  grassTuft,
  jshadow,
  jungleDefs,
  jungleSky,
  jungleTree,
  lantern,
  leafCanopy,
  leafFan,
  lilyPad,
  log,
  mist,
  moon,
  mountains,
  mushrooms,
  nest,
  orchid,
  place,
  pool,
  ropeBridge,
  sagPoint,
  softGlow,
  treehouse,
  waterLily,
} from './props.ts';

/* ------------------------------------------------------------------ layout */

/** Night leaf colours: moonlit blue-greens. */
const NIGHT_LEAVES = ['#4C8CA6', '#5BA0B2', '#3F7895'];

/** The moon: centre and radius. */
const MOON: [number, number, number] = [330, 98, 40];

/** Shooting star head (it streaks down to the left). */
const SHOOT: Point = [490, 120];

/** Treehouse deck centre and scale (left tree). */
const TH: [number, number, number] = [118, 262, 0.8];

/** Lookout deck on the right tree: centre x, floor y, width. */
const DK: [number, number, number] = [650, 286, 150];

/** Rope bridge between the two decks. */
const BR = { x0: 205, y0: 262, x1: 578, y1: 286, sag: 24, planks: 13 };
/** The bridge's front hand rope (Zip naps on it). */
const RAIL = { x0: BR.x0, y0: BR.y0 - 50, x1: BR.x1, y1: BR.y1 - 50, sag: BR.sag * 0.55 };

/** Firefly jars on the lookout deck (the fourth only in the changed picture). */
const JAR_X = [600, 636, 672, 708];
const JAR_S = 0.62;
const JAR_BASE = DK[1] - 6;
const jarPts = (count: number): Point[] => JAR_X.slice(0, count).map((x) => [x, JAR_BASE - 28] as Point);

/** Branch on the right tree with Mango's nest. */
const BRANCH: [number, number, number, number] = [764, 214, 598, 194];
const NEST_T = 0.5;
const MANGO_S = 0.68;

/** Snooze hangs from the middle plank of the bridge. */
const SNOOZE_S = 0.78;

/** Pepper's mossy log, Luna, the pool and Bongo. */
const LOG: [number, number, number] = [116, 530, 150];
const PEP: [number, number, number] = [110, 480, 0.62];
const LUNA: [number, number, number] = [262, 588, 0.8];
const POOL: [number, number, number, number] = [505, 530, 140, 38];
const BONGO: [number, number, number] = [530, 548, 0.74];

/** Glowing mushrooms (bottom right). */
const SHROOM: [number, number] = [706, 560];

/* ------------------------------------------------------------------ local helpers */

/** Soft moonbeams falling from the moon into the clearing. */
function moonbeams(): string {
  const [mx, my] = MOON;
  const beams: Array<[number, number, number]> = [
    [-14, 170, 262],
    [0, 340, 450],
    [14, 520, 610],
  ];
  return beams.map(([dx, a, b]) => path(`M${mx + dx - 10} ${my + 30}L${a} 600H${b}L${mx + dx + 10} ${my + 30}Z`, url('rnBeam'))).join('');
}

/** A shooting star: a twinkly star head with a long fading tail up to the right. */
function shootingStar(x: number, y: number): string {
  const tail = `M${x} ${y}L${x + 84} ${y - 52}`;
  return (
    path(tail, 'none', { ...stroke('#FFF6C8', 16), opacity: 0.18 }) +
    path(`M${x} ${y}L${x + 74} ${y - 46}`, 'none', { ...stroke('#FFF6C8', 9), opacity: 0.4 }) +
    path(`M${x} ${y}L${x + 60} ${y - 37}`, 'none', { ...stroke('#FFFFFF', 4), opacity: 0.85 }) +
    circle(x, y, 20, '#FFF6C8', { opacity: 0.3 }) +
    star(x, y, 13, '#FFF3B0', { outline: '#F2C04A', width: 3, rot: -14 }) +
    sparkle(x + 28, y + 12, 5, '#FFFFFF') +
    sparkle(x + 44, y - 14, 4, '#FFF6C8')
  );
}

/** Mango's floppy nightcap (Mango-local coords: head centre (2, -140)); the tip flops backwards. */
function nightcap(color: string): string {
  const cl = darken(color, 0.34);
  let a = path('M-34 -16C-34 -44 -6 -54 16 -48C36 -42 52 -26 60 -2L48 2C42 -14 30 -22 20 -22Q-10 -20 -34 -16Z', color, stroke(cl, 3.4));
  a += star(2, -36, 4.5, lighten(color, 0.6), { outline: lighten(color, 0.6), width: 1.5 }) + star(30, -26, 3.5, lighten(color, 0.6), { outline: lighten(color, 0.6), width: 1.2 }) + star(-18, -30, 3.2, lighten(color, 0.6), { outline: lighten(color, 0.6), width: 1.2 });
  a += path('M-34 -16Q0 -30 34 -18', 'none', stroke(cl, 11)) + path('M-34 -16Q0 -30 34 -18', 'none', stroke('#FFFFFF', 7.4));
  a += circle(56, 4, 9, '#FFFFFF', stroke('#CFC6E6', 2.6)) + circle(53, 1, 3, '#FFFFFF');
  return place(a, 2, -144, 1.2, true);
}

/** Bongo's lily-pad hat with a water lily on top (capybara head-local coords). */
function lilyHat(x: number, y: number): string {
  return g(lilyPad(0, 0, 38, { rim: true, color: '#8FD89A', flower: false }) + waterLily(6, -6, 0.9, '#FFC1E3'), { transform: `translate(${x} ${y}) rotate(-8)` });
}

/** A hanging glow-swarm: a faint golden haze with a few fireflies. */
function swarm(pts: Point[], s = 0.8): string {
  return pts.map(([x, y]) => firefly(x, y, s)).join('');
}

/** Tiny glowing dots (distant fireflies). */
function glowDots(pts: Point[]): string {
  return pts.map(([x, y], i) => circle(x, y, i % 2 ? 4.5 : 3.5, '#FFF6A8', { opacity: 0.35 }) + circle(x, y, 1.8, '#FFFBD6')).join('');
}

/* ------------------------------------------------------------------ level */

export const level10: Level = {
  id: 'ra-10',
  title: 'Firefly Night Glow',
  findCount: 6,
  bigCount: 10,
  differences: [
    {
      id: 'moon',
      kind: 'shape',
      theme: 'shapes',
      hit: { type: 'circle', cx: MOON[0], cy: MOON[1], r: 52 },
      label: 'Round moon or crescent moon?',
      say: 'A big round moon… and a thin crescent moon!',
    },
    {
      id: 'jars',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 574, y: 222, w: 156, h: 68 },
      label: '3 jars and 4 jars',
      say: 'Three firefly jars… and four firefly jars!',
      count: { a: jarPts(3), b: jarPts(4) },
    },
    {
      id: 'snooze',
      kind: 'expression',
      theme: 'emotions',
      hit: { type: 'rect', x: 340, y: 296, w: 158, h: 106 },
      label: 'Snooze awake or asleep?',
      say: 'Snooze is wide awake… and fast asleep!',
    },
    {
      id: 'windows',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'rect', x: 48, y: 122, w: 164, h: 124 },
      label: 'Treehouse lights on or off?',
      say: 'The treehouse lights are on… and off!',
    },
    {
      id: 'pepper',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'rect', x: 56, y: 380, w: 110, h: 110 },
      label: 'Green or pink Pepper?',
      say: 'Pepper is green… and pink!',
    },
    {
      id: 'bongo',
      kind: 'add',
      theme: 'memory',
      hit: { type: 'circle', cx: 543, cy: 472, r: 40 },
      label: 'Lily-pad hat or no hat?',
      say: 'Bongo wears a lily-pad hat… and no hat at all!',
    },
    // big-kid extras
    {
      id: 'star',
      kind: 'add',
      theme: 'nature',
      hit: { type: 'rect', x: 466, y: 56, w: 114, h: 90 },
      label: 'Shooting star or no star?',
      say: 'Whoosh, a shooting star! Make a wish!',
    },
    {
      id: 'mushrooms',
      kind: 'size',
      theme: 'size',
      hit: { type: 'rect', x: 638, y: 474, w: 118, h: 98 },
      label: 'Big or small mushrooms?',
      say: 'Big glowing mushrooms… and little ones!',
    },
    {
      id: 'cap',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'rect', x: 642, y: 68, w: 94, h: 70 },
      label: 'Purple or green nightcap?',
      say: "Mango's nightcap is purple… and green!",
    },
    {
      id: 'zip',
      kind: 'direction',
      theme: 'left-right',
      hit: { type: 'circle', cx: 280, cy: 204, r: 44 },
      label: 'Zip faces left or right?',
      say: 'Sleepy Zip faces this way… and that way!',
    },
  ],
  draw(c) {
    let s = defs(
      jungleDefs(),
      linear('rnBeam', [
        [0, '#FFF8DA', 0.3],
        [0.6, '#FFF8DA', 0.1],
        [1, '#FFF8DA', 0],
      ]),
    );

    /* ---------------- night sky, moon and misty distance */
    s += jungleSky({ time: 'night', stars: 30, seed: 8 });
    s += moon(MOON[0], MOON[1], MOON[2], c.pick('moon', { full: true, mood: 'happy' as const }, { full: false }));
    if (c.on('star')) s += shootingStar(SHOOT[0], SHOOT[1]);
    s += mountains(300, { time: 'night', peaks: 4, height: 140, seed: 5 });
    s += mist(300, { h: 50, opacity: 0.22 });
    s += farCanopy(344, { time: 'night', depth: 0, height: 42, emergents: 2, seed: 4 });
    s += mist(356, { h: 40, opacity: 0.18, seed: 5 });
    s += farCanopy(398, { time: 'night', depth: 1, height: 34, size: 32, seed: 10 });
    s += moonbeams();

    /* ---------------- the clearing floor and the moonlit pool */
    s += forestFloor(440, { time: 'night', seed: 7, wave: 12 });
    s += ellipse(420, 520, 300, 70, '#FFF8DA', { opacity: 0.08 });
    s += pool(POOL[0], POOL[1], POOL[2], POOL[3], { time: 'night', rim: 'stones' });
    s += ellipse(POOL[0] - 40, POOL[1] - 6, 70, 10, '#FFF8DA', { opacity: 0.22 }) + path(`M${POOL[0] - 90} ${POOL[1] + 8}q14 -5 28 0M${POOL[0] + 60} ${POOL[1] + 18}q12 -5 24 0`, 'none', { ...stroke('#FFFFFF', 3), opacity: 0.5 });
    s += lilyPad(410, 540, 26, { color: '#6FB79A', flower: '#FFC1E3' }) + lilyPad(612, 518, 20, { color: '#6FB79A' });

    /* ---------------- the two big trees */
    s += jungleTree(70, 470, 560, { w: 300, leaf: '#4F8FA8', trunk: '#9686BA', vines: 1, seed: 5 });
    s += jungleTree(742, 470, 540, { w: 290, leaf: '#4A88A2', trunk: '#9686BA', vines: 0, seed: 8 });
    s += leafCanopy({ time: 'night', depth: 56, seed: 6, vines: 0 });

    /* ---------------- the treehouse (left) */
    s += treehouse(TH[0], TH[1], TH[2], {
      windows: 3,
      lit: c.pick('windows', true, false),
      lantern: c.pick('windows', 'lit', 'unlit'),
      ladder: true,
      roof: '#5FA897',
      walls: '#F0D2B0',
      bunting: [J.coral, J.lemon, J.teal, J.lilac, J.orchid],
      flag: J.lemon,
    });

    /* ---------------- lookout deck (right) with firefly jars */
    s += deck(DK[0], DK[1], 1, { w: DK[2] });
    JAR_X.slice(0, c.pick('jars', 3, 4)).forEach((x, i) => (s += fireflyJar(x, JAR_BASE, JAR_S, { fireflies: 3 + (i % 2), lid: [J.coral, J.lilac, J.teal, J.lemon][i] })));

    /* ---------------- rope bridge with lanterns, and Snooze */
    s += ropeBridge(BR.x0, BR.y0, BR.x1, BR.y1, { planks: BR.planks, sag: BR.sag });
    for (const [t, col] of [
      [0.3, J.coral],
      [0.74, J.lilac],
    ] as Array<[number, string]>) {
      const [lx, ly] = sagPoint(RAIL.x0, RAIL.y0, RAIL.x1, RAIL.y1, t, RAIL.sag);
      s += lantern(lx, ly - 2, 0.72, { lit: true, color: col, cord: 14 });
    }
    const [sx, sy] = sagPoint(BR.x0, BR.y0, BR.x1, BR.y1, 0.5, BR.sag);
    s += snooze(sx, sy - 6, { s: SNOOZE_S, mood: c.pick('snooze', 'joy', 'sleepy'), look: -0.4 });
    if (c.on('snooze')) s += zzz(sx + 52, sy + 88, 1.2, '#E8DDFF');

    /* ---------------- Zip naps on the bridge rope */
    const [zx, zy] = sagPoint(RAIL.x0, RAIL.y0, RAIL.x1, RAIL.y1, 0.2, RAIL.sag);
    s += zip(zx, zy + 2, { s: 0.6, pose: 'perch', mood: 'sleepy', flip: c.on('zip') });

    /* ---------------- Mango dozes in his nest */
    s += branch(BRANCH[0], BRANCH[1], BRANCH[2], BRANCH[3], { thick: 20, leaves: 5, color: '#C9A285' });
    const [nx, ny] = branchPoint(BRANCH[0], BRANCH[1], BRANCH[2], BRANCH[3], NEST_T, { thick: 20 });
    const mx = nx;
    const my = ny + 10;
    s += mango(mx, my, { s: MANGO_S, mood: 'sleepy', flip: true, shadow: false });
    s += place(nightcap(c.pick('cap', '#CDB0FF', '#86DDA8')), mx, my, MANGO_S, true);
    s += nest(nx, ny + 2, 1.5, { eggs: 0 });
    s += zzz(mx + 34, my - 120, 0.62, '#E8DDFF');

    /* ---------------- down in the clearing */
    s += log(LOG[0], LOG[1], LOG[2], { mushrooms: 0 });
    s += pepper(PEP[0], PEP[1], { s: PEP[2], mood: 'joy', color: c.pick('pepper', undefined, '#FFB3D1'), toes: c.pick('pepper', undefined, '#FFE08A'), look: 0.6 });
    s += orchid(196, 470, 0.5, { color: '#FFC1E3', blooms: 3 });
    s += luna(LUNA[0], LUNA[1], { s: LUNA[2], pose: 'pounce', mood: 'joy', look: 0.8 });
    s += bongo(BONGO[0], BONGO[1], {
      s: BONGO[2],
      pose: 'swim',
      mood: 'calm',
      onHead: c.on('bongo') ? 'none' : lilyHat(-8, -94),
    });
    s += softGlow(SHROOM[0], SHROOM[1] - 34, 62, '#BFE6FF', 1.1);
    s += mushrooms(SHROOM[0], SHROOM[1], c.pick('mushrooms', 1.4, 0.9), { count: 3, color: '#8FD0FF' });

    /* ---------------- foreground leaves and plants */
    s += leafFan(-8, 608, 0.66, { from: 10, to: 76, count: 4, seed: 3, colors: NIGHT_LEAVES });
    s += leafFan(808, 608, 0.62, { from: -76, to: -12, count: 4, seed: 6, colors: NIGHT_LEAVES });
    s += fern(372, 600, 0.5, { color: '#4C8CA6' }) + bromeliad(640, 602, 0.5, { color: '#5BA0B2', flower: '#FFC1E3' });
    s += grassTuft(316, 446, 0.6, { color: '#5A7FB2' }) + grassTuft(612, 450, 0.55, { color: '#5A7FB2', flip: true });

    /* ---------------- fireflies everywhere */
    s += glowDots([
      [236, 140],
      [440, 186],
      [560, 160],
      [214, 330],
      [300, 366],
      [516, 396],
      [520, 420],
      [600, 350],
      [40, 380],
      [760, 360],
      [340, 446],
      [690, 420],
    ]);
    s += swarm([
      [252, 368],
      [522, 332],
      [462, 458],
      [330, 498],
      [362, 466],
      [212, 456],
      [612, 466],
      [744, 300],
      [28, 270],
      [190, 556],
    ]);
    s += sparkle(560, 36, 6, '#FFF6C8') + sparkle(196, 34, 5, '#FFF6C8') + sparkle(768, 214, 5, '#FFF6C8');
    return s;
  },
  sticker: {
    id: 'st-ra-10',
    name: 'Wide-Awake Snooze',
    draw: () =>
      defs(jungleDefs()) +
      circle(100, 104, 88, '#5468AE', { opacity: 0.9 }) +
      circle(100, 104, 88, 'none', { ...stroke('#3E4E92', 4) }) +
      moon(52, 52, 20, {}) +
      sparkle(150, 40, 7, '#FFF6C8') +
      sparkle(170, 76, 5, '#FFF6C8') +
      sparkle(32, 110, 5, '#FFF6C8') +
      jshadow(100, 186, 50, 8) +
      snooze(100, 186, { s: 0.84, pose: 'hold', mood: 'joy', holding: fireflyJar(0, -28, 0.7, { fireflies: 4, lid: J.coral }) }) +
      firefly(160, 130, 0.9) +
      firefly(40, 150, 0.8) +
      firefly(146, 168, 0.6),
  },
};

