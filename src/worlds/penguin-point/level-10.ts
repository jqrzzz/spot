/**
 * Level 10 — Midnight Sun Games.
 * Under the low midnight sun the penguins hold their silly snow games. Flip belly-slides down
 * the racing lane with a big emperor hot on his tail, toboggans whizz down the hill past the
 * start flag, Puddle lobs snowballs at a target, Squish naps (or cheers!) in the snow and the whole
 * colony flaps along behind the course flags. Professor Pemberton judges the finish with his
 * clipboard, right beside the shiny trophy.
 * Practises counting, colours, shapes, sizes, patterns, position, left & right and feelings.
 */
import type { Level, Point } from '../../core/types.ts';
import { P, circle, darken, defs, ellipse, lighten, n, path, rect, shine, sparkle, star, stroke, url } from '../../art/kit.ts';
import { colonyChick, emperor, flip, pemberton, puddle, skuaFlock, squish } from './characters.ts';
import {
  PN,
  bay,
  cloud,
  crates,
  farBergs,
  farRange,
  groundSparkles,
  iceberg,
  midnightSun,
  place,
  podHut,
  polarDefs,
  polarSky,
  pshadow,
  skis,
  snowDrift,
  snowFlag,
  snowballs,
  streakCloud,
  sunGlitter,
  whaleTail,
} from './props.ts';

/* ------------------------------------------------------------------ layout */

const HZ = 206;
/** The midnight sun skimming the horizon (centre x, y, radius). */
const SUN: [number, number, number] = [240, 186, 40];
const SNOW_LINE = '#C2AED6';
const SHADE = '#EBD5EA';

/** Top edge of the snow: a flat shore on the left that rises into the sledging hill on the right. */
const GROUND: Point[] = [
  [-10, 274],
  [80, 266],
  [190, 276],
  [300, 270],
  [380, 258],
  [470, 236],
  [560, 214],
  [650, 194],
  [730, 180],
  [810, 174],
];

/** Cheering colony behind the course: [x, ground y, scale, chick?]. The last one only joins in the changed picture. */
const CROWD: Array<[number, number, number, boolean]> = [
  [62, 302, 0.7, false],
  [128, 298, 0.88, true],
  [194, 302, 0.7, false],
  [92, 344, 0.8, false],
  [160, 348, 0.96, true],
  [230, 344, 0.86, false],
];
const crowdPts = (count: number): Point[] => CROWD.slice(0, count).map(([x, y, s, chick]) => [x, y - (chick ? 22 : 40) * s] as Point);

/** The racing lanes (centre lines) and their ends. */
const LANE_X0 = 200;
const LANE_X1 = 690;
const BACK_LANE = 418;
const FRONT_LANE = 480;

/** Course flags along the back of the lanes. */
const FLAG_X = [300, 400, 500, 600];
const FLAG_BASE = 394;

/** The big emperor sliding in the back lane (anchor = belly contact point). */
const RIVAL: [number, number, number] = [280, BACK_LANE + 10, 0.86];
const RIVAL_AHEAD = 50;

/** Flip, belly-sliding in the front lane. */
const FLIP: [number, number, number] = [520, FRONT_LANE + 8, 0.92];

/** Toboggans on the hill: [x, y, scale, rotation]; both slide down to the left. */
const TOB_A: [number, number, number, number] = [572, 266, 0.78, -17];
const TOB_B: [number, number, number, number] = [706, 224, 0.62, -12];

/** The start flag on the hilltop. */
const START: [number, number] = [716, 186];

/** Snowball toss: Puddle, her pile and the target. */
const PUD: [number, number, number] = [98, 570, 1];
const TARGET: [number, number] = [296, 590];

const SQUISH: [number, number, number] = [450, 582, 0.64];
const TROPHY: [number, number] = [632, 556];
const PEMB: [number, number, number] = [728, 592, 0.8];

/* ------------------------------------------------------------------ local helpers */

/** Smooth curve through points (quadratic midpoints). */
function smooth(pts: Point[]): string {
  let d = `M${n(pts[0][0])} ${n(pts[0][1])}`;
  for (let i = 1; i < pts.length - 1; i++) {
    const mx = (pts[i][0] + pts[i + 1][0]) / 2;
    const my = (pts[i][1] + pts[i + 1][1]) / 2;
    d += `Q${n(pts[i][0])} ${n(pts[i][1])} ${n(mx)} ${n(my)}`;
  }
  const last = pts[pts.length - 1];
  return d + `L${n(last[0])} ${n(last[1])}`;
}

/** The snowy shore and sledging hill with soft drifts and twinkles. */
function ground(): string {
  const top = smooth(GROUND);
  let s = path(top, 'none', { ...stroke('#FFFFFF', 10), opacity: 0.55, transform: 'translate(0 -5)' });
  s += path(`${top}V610H-10Z`, url('ppSnowSunset'));
  // the hill's shady flank and a soft ridge where it meets the flat
  s += path('M820 300C700 300 560 326 420 360Q560 312 660 262Q740 224 820 214Z', SHADE, { opacity: 0.55 });
  s += path(top, 'none', { ...stroke(SNOW_LINE, 4), opacity: 0.9 });
  for (const [x, y, w] of [
    [70, 400, 90],
    [150, 520, 80],
    [560, 540, 70],
    [740, 360, 60],
    [380, 548, 60],
  ] as const)
    s += path(`M${x - w / 2} ${y}q${w / 2} -12 ${w} 0`, 'none', { ...stroke(SHADE, 4), opacity: 0.8 });
  s += groundSparkles(12, 9, { x: 20, y: 300, w: 760, h: 280 }, '#FFFFFF');
  return s;
}

/** A shallow racing groove in the snow, centred on y. */
function lane(y: number, h: number): string {
  return (
    rect(LANE_X0, y - h / 2, LANE_X1 - LANE_X0, h, h / 2, '#F1DCEB') +
    path(`M${LANE_X0 + h / 2} ${y - h / 2 + 2}H${LANE_X1 - h / 2}`, 'none', { ...stroke('#DCC3E2', 2.6), opacity: 0.9 }) +
    path(`M${LANE_X0 + h / 2} ${y + h / 2}H${LANE_X1 - h / 2}`, 'none', { ...stroke('#FFFFFF', 3.4), opacity: 0.95 })
  );
}

/** Chequered finish strip across both lanes. */
function finishLine(x: number): string {
  let s = '';
  const sz = 12;
  for (let row = 0; row < 9; row++)
    for (let col = 0; col < 2; col++) {
      const y = BACK_LANE - 14 + row * sz;
      s += rect(x + col * sz - row * 0.8, y, sz, sz, 1.5, (row + col) % 2 ? '#FFFFFF' : '#7C77B4');
    }
  return s;
}

/** An adult emperor tobogganing on its tummy, heading right (anchor = belly contact point). */
function slider(x: number, y: number, s: number): string {
  const back = '#565C8C';
  const L = darken(back, 0.38);
  const feet = '#7E84AE';
  let a = pshadow(0, 0, 62, 7, 0.22);
  a += path('M-74 -26H-108M-68 -12H-116M-72 -40H-96', 'none', { ...stroke('#FFFFFF', 4), opacity: 0.9 }) + path('M-74 -26H-108M-68 -12H-116M-72 -40H-96', 'none', { ...stroke(SNOW_LINE, 1.6), opacity: 0.8 });
  for (const dy of [-8, -18]) a += ellipse(-60, dy, 11, 5.5, feet, stroke(darken(feet, 0.34), 2.6));
  // far flipper, swept back
  a += path('M6 -40C-10 -52 -34 -54 -48 -48C-34 -42 -16 -36 4 -34Z', darken(back, 0.08), stroke(L, 2.6));
  // long torpedo body with a white tummy along the snow
  const body = 'M-56 -20C-56 -36 -28 -44 6 -44C34 -44 54 -36 58 -22C60 -8 46 -2 22 -2H-38C-50 -2 -56 -8 -56 -20Z';
  a += path(body, back, stroke(L, 3));
  a += path('M-46 -8C-24 -4 16 -2 46 -10C40 -4 30 -2 22 -2H-38C-42 -2 -45 -4 -46 -8Z', '#FFFFFF');
  a += path('M-40 -10Q0 -4 44 -12', 'none', { ...stroke('#FFFFFF', 4), opacity: 0.9 });
  a += shine(-14, -36, 18, 4, -4, 0.35);
  // head, lifted to see where it's going
  a += circle(54, -32, 17, back, stroke(L, 3));
  a += path('M48 -18C58 -14 68 -18 70 -24C64 -22 56 -22 50 -26Z', '#FFFFFF');
  a += ellipse(46, -24, 5, 8, '#FFD38E', { transform: 'rotate(-30 46 -24)' });
  a += path('M66 -34L86 -30L66 -26Z', '#4A4F7C', stroke(L, 1.8)) + path('M68 -28L80 -29', 'none', stroke('#FFB38A', 1.8));
  a += path('M53 -38q4 -5 8 0', 'none', stroke('#FFFFFF', 2.6));
  // near flipper, tucked along the body
  a += path('M30 -26C14 -18 -12 -14 -30 -18C-12 -26 10 -32 28 -32Z', back, stroke(L, 2.6));
  // snow spray at the nose
  for (const [sx, sy, r] of [
    [92, -10, 3.4],
    [100, -22, 2.8],
    [88, -26, 2.4],
  ] as const)
    a += circle(sx, sy, r, '#FFFFFF', stroke(SNOW_LINE, 1.4));
  return place(a, x, y, s);
}

/** A racing toboggan with a curled front (local, heading right; riders sit on the deck at y ≈ -10). */
function toboggan(color: string, riders: string): string {
  const ln = darken(color, 0.38);
  const d = 'M-84 -7H56C82 -7 96 -22 95 -40C94 -56 76 -60 70 -48';
  let a = pshadow(6, 2, 92, 6, 0.18);
  a += riders;
  a += path(d, 'none', stroke(ln, 17)) + path(d, 'none', stroke(color, 11));
  a += path('M-78 -10H52', 'none', { ...stroke('#FFFFFF', 3), opacity: 0.6 });
  for (const x of [-60, -30, 0, 30]) a += circle(x, -6, 2.6, lighten(color, 0.55));
  a += path('M72 -46Q92 -28 108 -32', 'none', stroke('#C9A27C', 3));
  a += path('M-96 -16H-130M-92 -2H-138M-96 -30H-118', 'none', { ...stroke('#FFFFFF', 4), opacity: 0.9 });
  for (const [sx, sy, r] of [
    [104, -6, 3.6],
    [116, -16, 3],
    [102, -20, 2.4],
  ] as const)
    a += circle(sx, sy, r, '#FFFFFF', stroke(SNOW_LINE, 1.4));
  return a;
}

/** Flip's racing scarf streaming in the wind (Flip-slide local coords: wrapped under his head, tails flying back). */
function racingScarf(color: string): string {
  const ln = darken(color, 0.32);
  const stripe = '#FFFFFF';
  const tails = ['M30 -50C12 -62 -4 -56 -22 -68S-48 -84 -64 -80', 'M30 -42C12 -46 -2 -40 -20 -50S-40 -62 -54 -58'];
  let a = '';
  tails.forEach((d, i) => {
    a += path(d, 'none', stroke(ln, i ? 13 : 14)) + path(d, 'none', stroke(color, i ? 8 : 9)) + path(d, 'none', { ...stroke(stripe, i ? 8 : 9), 'stroke-linecap': 'butt', 'stroke-dasharray': '4 13', 'stroke-dashoffset': '-9' });
  });
  a += path('M-64 -80l-9 -3M-64 -80l-8 5M-54 -58l-9 -3M-54 -58l-8 5', 'none', stroke(ln, 2.6));
  const wrap = 'M34 -62Q20 -40 42 -18';
  a += path(wrap, 'none', stroke(ln, 18)) + path(wrap, 'none', stroke(color, 12)) + path('M31 -52Q27 -40 34 -30', 'none', { ...stroke(stripe, 3), opacity: 0.8 });
  return a;
}

/** Shiny gold trophy cup standing on (x, base); `k` scales it. */
function trophy(x: number, base: number, k: number): string {
  const gold = P.gold;
  const ln = darken(P.goldDeep, 0.25);
  let a = rect(-20, -10, 40, 10, 4, PN.lilac, stroke(PN.lilacDeep, 2.6));
  a += rect(-14, -18, 28, 9, 3, gold, stroke(ln, 2.6));
  a += path('M-5 -18V-34H5V-18Z', gold, stroke(ln, 2.4));
  for (const sx of [-1, 1]) {
    const h = `M${sx * 24} -68C${sx * 42} -70 ${sx * 42} -46 ${sx * 16} -44`;
    a += path(h, 'none', stroke(ln, 8)) + path(h, 'none', stroke(gold, 4));
  }
  a += path('M-26 -76H26C26 -50 14 -34 0 -34C-14 -34 -26 -50 -26 -76Z', gold, stroke(ln, 3));
  a += ellipse(0, -76, 26, 6, lighten(gold, 0.35), stroke(ln, 2.6));
  a += star(0, -56, 8, '#FFF6D8', { outline: P.goldDeep, width: 2 });
  a += shine(-15, -60, 3.6, 9, 10, 0.7);
  a += sparkle(22, -86, 6);
  return place(a, x, base, k);
}

/** Snowball-toss target on a little easel standing on (x, base). */
function target(x: number, base: number, shape: 'round' | 'square'): string {
  const ring = [PN.hut, '#FFFFFF', PN.hut, '#FFFFFF', PN.lemon];
  const ln = darken(PN.hut, 0.36);
  let a = pshadow(0, 0, 46, 6);
  const legs = 'M-30 0L-12 -70M30 0L12 -70M0 4V-50';
  a += path(legs, 'none', stroke(PN.woodLine, 7)) + path(legs, 'none', stroke(PN.wood, 3.5));
  const cy = -84;
  ring.forEach((c, i) => {
    const r = 42 - i * 8.4;
    a += shape === 'round' ? circle(0, cy, r, c, stroke(ln, i === 0 ? 3.6 : 2)) : rect(-r, cy - r, r * 2, r * 2, 6, c, stroke(ln, i === 0 ? 3.6 : 2));
  });
  a += shine(-24, cy - 24, 7, 3.5, -40, 0.6);
  // snowball splats
  for (const [sx, sy] of [
    [-16, cy - 14],
    [20, cy + 18],
  ] as const)
    a += path(`M${sx - 8} ${sy}q2 -8 8 -8q8 -2 9 6q6 4 0 9q-4 6 -10 2q-9 2 -7 -9Z`, '#FFFFFF', stroke(SNOW_LINE, 1.8));
  return place(a, x, base, 1);
}

/** A snowball flying from Puddle to the target. */
function flyingSnowball(x: number, y: number): string {
  return (
    path(`M${x - 64} ${y + 22}Q${x - 36} ${y - 2} ${x - 16} ${y}`, 'none', { ...stroke('#FFFFFF', 4), opacity: 0.9, 'stroke-dasharray': '2 9' }) +
    circle(x, y, 11, '#FFFFFF', stroke(SNOW_LINE, 2.6)) +
    path(`M${x + 1} ${y + 9}A9 9 0 0 0 ${x + 9} ${y + 1}`, 'none', { ...stroke('#E8DDF0', 2.6) }) +
    ellipse(x - 4, y - 4, 3.4, 2, '#FFFFFF')
  );
}

/** A cheering crowd member. */
function fan(x: number, y: number, s: number, chick: boolean, i: number): string {
  if (chick) return colonyChick(x, y, s, { mood: 'joy', flip: i % 2 === 1 });
  return emperor(x, y, s, { flippers: 'up', flip: i % 2 === 1 });
}

/* ------------------------------------------------------------------ level */

const PINK = PN.brights[0];
const BLUE = PN.brights[2];

export const level10: Level = {
  id: 'pp-10',
  title: 'Midnight Sun Games',
  findCount: 6,
  bigCount: 10,
  differences: [
    {
      id: 'colony',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 30, y: 244, w: 240, h: 108 },
      label: '5 penguin fans and 6 fans',
      say: 'Five cheering penguins… and six!',
      count: { a: crowdPts(5), b: crowdPts(6) },
    },
    {
      id: 'scarf',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'rect', x: 444, y: 400, w: 128, h: 86 },
      label: 'Pink or green scarf?',
      say: "Flip's racing scarf is pink… and green!",
    },
    {
      id: 'hat',
      kind: 'add',
      theme: 'memory',
      hit: { type: 'circle', cx: 100, cy: 451, r: 48 },
      label: 'Bobble hat or no hat?',
      say: 'Puddle wears her bow… and a cosy bobble hat!',
    },
    {
      id: 'target',
      kind: 'shape',
      theme: 'shapes',
      hit: { type: 'rect', x: 246, y: 454, w: 100, h: 100 },
      label: 'Round or square target?',
      say: 'A round target… and a square target!',
    },
    {
      id: 'toboggan',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'rect', x: 478, y: 226, w: 168, h: 62 },
      label: 'Blue or yellow toboggan?',
      say: 'The toboggan is blue… and yellow!',
    },
    {
      id: 'trophy',
      kind: 'size',
      theme: 'size',
      hit: { type: 'rect', x: 584, y: 458, w: 94, h: 104 },
      label: 'Big trophy or small trophy?',
      say: 'A big shiny trophy… and a little one!',
    },
    // big-kid extras
    {
      id: 'rival',
      kind: 'position',
      theme: 'position',
      hit: { type: 'rect', x: 174, y: 378, w: 250, h: 56 },
      label: 'Close behind or far behind?',
      say: 'The big penguin is far behind Flip… and close behind!',
    },
    {
      id: 'flags',
      kind: 'pattern',
      theme: 'patterns',
      hit: { type: 'rect', x: 392, y: 312, w: 256, h: 56 },
      label: 'Flag pattern mix-up',
      say: 'Pink, blue, pink, blue… oops, the flags are mixed up!',
    },
    {
      id: 'start',
      kind: 'direction',
      theme: 'left-right',
      hit: { type: 'rect', x: 666, y: 100, w: 100, h: 56 },
      label: 'Flag flies left or right?',
      say: 'The start flag flies this way… and that way!',
    },
    {
      id: 'squish',
      kind: 'expression',
      theme: 'emotions',
      hit: { type: 'rect', x: 378, y: 512, w: 160, h: 72 },
      label: 'Sleepy or cheering Squish?',
      say: 'Squish is having a snooze… and cheering!',
    },
  ],
  draw(c) {
    let s = defs(polarDefs());

    /* ---------------- midnight sky, bay and distant ice */
    s += polarSky(HZ, { time: 'sunset' });
    s += streakCloud(120, 62, 210) + streakCloud(560, 120, 170, { opacity: 0.8 }) + cloud(420, 46, 0.3, { opacity: 0.9 }) + streakCloud(700, 70, 120, { opacity: 0.85 });
    s += farRange(HZ, { time: 'sunset', seed: 4, height: 64 });
    s += midnightSun(SUN[0], SUN[1], SUN[2], { mood: 'calm' });
    s += bay(HZ, { time: 'sunset', wavelets: 6, seed: 3 });
    s += sunGlitter(SUN[0], HZ, { len: 62, w: 44 });
    s += farBergs(HZ, { time: 'sunset', seed: 5, count: 2 });
    s += iceberg(92, 262, 0.36, { shape: 'arch', time: 'sunset' });
    s += whaleTail(338, 250, 0.24, { drops: 2 });
    s += skuaFlock(470, 92, { count: 3, s: 0.46, seed: 4 });

    /* ---------------- the snowy shore and the sledging hill */
    s += ground();
    s += podHut(770, 178, 0.4, { color: PN.lemon, windows: 1, door: PN.hut });
    s += skis(768, 360, 0.5, { color: PN.brights[0] }) + colonyChick(724, 330, 0.9, { mood: 'happy', flip: true }) + snowDrift(700, 352, 70, 16, { time: 'sunset' });
    s += snowDrift(START[0], START[1], 28, 9, { time: 'sunset', sparkle: false }) + snowFlag(START[0], START[1], 0.6, { color: PN.brights[1], pattern: 'star', shape: 'swallow', flip: c.on('start'), mound: false });
    // sledge run down the hill, with little marker flags
    s += path('M760 196Q600 232 440 318', 'none', { ...stroke(SHADE, 7), opacity: 0.9 }) + path('M770 214Q610 252 456 330', 'none', { ...stroke(SHADE, 7), opacity: 0.9 });
    s += snowFlag(470, 300, 0.32, { color: PINK, mound: false }) + snowFlag(650, 230, 0.32, { color: BLUE, mound: false });
    s += place(toboggan(PN.brights[5], emperor(-40, -10, 0.62, { flippers: 'up' }) + emperor(4, -10, 0.62, { flippers: 'up', flip: true })), TOB_B[0], TOB_B[1], TOB_B[2], true, TOB_B[3]);
    s += place(toboggan(c.pick('toboggan', PN.blueDeep, PN.brights[1]), colonyChick(-42, -10, 1.15, { mood: 'joy' }) + colonyChick(0, -10, 1.15, { mood: 'joy', flip: true })), TOB_A[0], TOB_A[1], TOB_A[2], true, TOB_A[3]);

    /* ---------------- the cheering colony on the shore */
    const crowd = CROWD.slice(0, c.pick('colony', 5, 6));
    crowd.forEach(([x, y, k, chick], i) => (s += fan(x, y, k, chick, i)));
    s += sparkle(40, 262, 6) + sparkle(250, 276, 5);

    /* ---------------- the racing lanes */
    s += lane(BACK_LANE, 24) + lane(FRONT_LANE, 28);
    s += path(`M${LANE_X0 + 14} ${BACK_LANE - 14}L${LANE_X0 + 8} ${FRONT_LANE + 16}`, 'none', { ...stroke(PN.brights[4], 4), 'stroke-dasharray': '6 7' });
    s += finishLine(664);
    s += snowFlag(LANE_X0 - 14, BACK_LANE - 8, 0.5, { color: PN.brights[4], pattern: 'dots', flip: true });
    const flagCols = FLAG_X.map((_, i) => (i % 2 ? BLUE : PINK));
    if (c.on('flags')) [flagCols[1], flagCols[2], flagCols[3]] = [PINK, BLUE, PINK];
    FLAG_X.forEach((x, i) => (s += snowFlag(x, FLAG_BASE, 0.55, { color: flagCols[i], pattern: 'plain', h: 120 })));
    s += snowFlag(676, FLAG_BASE + 4, 0.55, { color: PN.brights[3], pattern: 'snowflake', shape: 'banner', h: 120 });

    // the big emperor in the back lane, then Flip whooshing along in front
    s += slider(RIVAL[0] + (c.on('rival') ? RIVAL_AHEAD : 0), RIVAL[1], RIVAL[2]);
    s += flip(FLIP[0], FLIP[1], { s: FLIP[2], pose: 'slide', mood: 'joy', goggleColor: PN.lemonDeep });
    s += place(racingScarf(c.pick('scarf', PINK, PN.brights[4])), FLIP[0], FLIP[1], FLIP[2]);

    /* ---------------- the snowball toss (front left) */
    s += snowballs(176, 590, 0.9, { count: 6 });
    s += target(TARGET[0], TARGET[1], c.pick('target', 'round', 'square'));
    s += flyingSnowball(222, 452);
    s += puddle(PUD[0], PUD[1], { s: PUD[2], pose: 'wave', mood: 'joy', look: 1, hat: c.on('hat') ? PN.brights[3] : false, hatStripe: '#FFFFFF', bow: c.on('hat') ? false : PN.pink });
    s += circle(PUD[0] + 50, PUD[1] - 92, 10, '#FFFFFF', stroke(SNOW_LINE, 2.4)) + ellipse(PUD[0] + 46, PUD[1] - 96, 3, 1.8, '#FFFFFF');

    /* ---------------- Squish cheering in the snow */
    s += squish(SQUISH[0], SQUISH[1], { s: SQUISH[2], pose: c.pick('squish', 'stand', 'cheer'), mood: c.pick('squish', 'sleepy', 'joy'), scarf: PN.brights[1], scarfStripe: '#FFFFFF' });

    /* ---------------- the judges' corner */
    s += crates(TROPHY[0], 596, 0.8, { count: 1, colors: [PN.mint], icons: ['star'] });
    s += trophy(TROPHY[0], TROPHY[1], c.pick('trophy', 1, 0.62));
    s += pemberton(PEMB[0], PEMB[1], { s: PEMB[2], pose: 'hold', mood: 'happy', marks: 3, flip: true, look: -0.6, cap: PN.mint });
    s += snowDrift(790, 600, 60, 18);

    s += sparkle(360, 226, 6) + sparkle(600, 160, 7) + sparkle(30, 470, 6) + sparkle(520, 580, 5) + sparkle(780, 300, 6);
    return s;
  },
  sticker: {
    id: 'st-pp-10',
    name: 'Speedy Slider Flip',
    draw: () =>
      defs(polarDefs()) +
      circle(100, 100, 86, '#FFE6DC') +
      circle(100, 100, 86, 'none', { ...stroke('#FFD2C2', 4), opacity: 0.8 }) +
      circle(150, 66, 30, url('ppGlowSun')) +
      circle(150, 66, 18, url('ppMidSun'), stroke('#F2A77A', 3)) +
      shine(144, 59, 5, 3, -30, 0.7) +
      ellipse(104, 160, 88, 24, url('ppSnowSunset'), stroke(SNOW_LINE, 3)) +
      flip(110, 164, { s: 0.8, pose: 'slide', mood: 'joy', goggleColor: PN.lemonDeep }) +
      place(racingScarf(PN.brights[0]), 110, 164, 0.8) +
      trophy(42, 116, 0.56) +
      sparkle(176, 40, 8) +
      sparkle(30, 56, 6) +
      sparkle(86, 34, 5),
  },
};
