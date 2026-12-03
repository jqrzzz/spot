/**
 * Level 10 — Campfire Stories.
 * A cosy evening campsite at the canyon rim. The sun has just gone down behind the mesas, the
 * first stars twinkle and paper lanterns glow on a string between two poles. Hoot stands on a tree
 * stump telling a story with her wings spread wide, while the campfire crackles and the friends
 * listen: Bramble with a mug of cocoa behind his log bench, Dusty popping out of his burrow, Sage
 * toasting marshmallows and Juno curled up on a blanket. The tents glow, the log cabin's windows
 * are lit and a quail family has fallen asleep by the warm fire.
 * Practises colours, counting (lanterns, chicks), shapes, patterns and feelings.
 */
import type { Level, Point } from '../../core/types.ts';
import { P, circle, darken, defs, ellipse, g, heart, lighten, linear, n, path, rect, scatter, shine, sparkle, stroke, url } from '../../art/kit.ts';
import { bramble, dusty, hoot, jackrabbit, juno, quail, quailChick, sage } from './characters.ts';
import {
  S,
  barrelCactus,
  campfire,
  campLantern,
  canyonDefs,
  desertGround,
  dshadow,
  farMesas,
  grassTuft,
  logCabin,
  marshmallowStick,
  moon,
  nightVeil,
  pebbles,
  pine,
  pineRow,
  pricklyPear,
  sky,
  softGlow,
  starField,
  steam,
  tent,
  trail,
} from './props.ts';

/* ------------------------------------------------------------------ layout */

const GROUND = 346;

const MOON: [number, number, number] = [96, 86, 30];

/** Lantern string: left pole top, right pole top and the sag control point. */
const STR_A: Point = [236, 172];
const STR_B: Point = [560, 174];
const STR_C: Point = [398, 212];
const LANTERN_T: Record<number, number[]> = {
  3: [0.25, 0.5, 0.75],
  4: [0.2, 0.4, 0.6, 0.8],
};
const LANTERN_COLS = ['#FF9FB4', '#FFD66B', '#9EE0C0', '#C6B3FF'];
const LANTERN_R = 13;

/** Big tent (left) and its little sister behind it. */
const TENT: [number, number, number] = [138, 412, 0.8];

/** The log cabin (right) and its chimney smoke. */
const CABIN: [number, number, number] = [640, 376, 0.7];
const SMOKE: Point = [CABIN[0] + 72 * CABIN[2], CABIN[1] - 228 * CABIN[2]];

/** Jackrabbit peeking round the cabin's corner. */
const HARE: [number, number, number] = [752, 380, 0.72];

/** Storyteller Hoot on her stump, and the campfire. */
const STUMP: [number, number] = [400, 404];
const HOOT: [number, number, number] = [400, 384, 1.04];
const FIRE: [number, number, number] = [400, 534, 0.85];

/** The listeners. */
const BRAMBLE: [number, number, number] = [292, 508, 0.9];
const DUSTY: [number, number, number] = [92, 566, 1.0];
const SAGE: [number, number, number] = [522, 540, 0.88];
const JUNO: [number, number, number] = [650, 552, 0.95];
const BLANKET: [number, number, number, number] = [674, 556, 94, 22];

/** Sleeping quail mama (facing the fire) with her chicks snuggled up behind her. */
const QUAIL: [number, number, number] = [318, 578, 1.15];
const CHICK_DX = 34;
const chickFeet = (count: number): Point[] => Array.from({ length: count }, (_, i) => [QUAIL[0] - 50 * QUAIL[2] - i * CHICK_DX, QUAIL[1] + (i % 2 ? 3 : -1)] as Point);
const chickPts = (count: number): Point[] => chickFeet(count).map(([x, y]) => [n(x), n(y - 19 * QUAIL[2])] as Point);

/* ------------------------------------------------------------------ local helpers */

/** Point on the lantern string at t. */
function strPoint(t: number): Point {
  const u = 1 - t;
  return [u * u * STR_A[0] + 2 * u * t * STR_C[0] + t * t * STR_B[0], u * u * STR_A[1] + 2 * u * t * STR_C[1] + t * t * STR_B[1]];
}
const lanternPts = (count: number): Point[] =>
  LANTERN_T[count].map((t) => {
    const [x, y] = strPoint(t);
    return [n(x), n(y + 22)] as Point;
  });

/** Round paper lantern glowing warm, body centred on (x, y), hanging by a cord from (x, y - r - 9). */
function paperLantern(x: number, y: number, r: number, color: string): string {
  const ln = darken(color, 0.34);
  let s = softGlow(x, y, r * 2.2, lighten(color, 0.45), 1.1);
  s += path(`M${n(x)} ${n(y - r - 9)}V${n(y - r)}`, 'none', stroke(P.inkSoft, 1.8));
  s += ellipse(x, y, r * 1.08, r, color, stroke(ln, 2.6));
  s += ellipse(x, y + 1, r * 0.62, r * 0.66, '#FFF7D6', { opacity: 0.6 });
  s += path(`M${n(x - r * 0.55)} ${n(y - r * 0.84)}Q${n(x - r * 0.9)} ${n(y)} ${n(x - r * 0.55)} ${n(y + r * 0.84)}M${n(x)} ${n(y - r)}V${n(y + r)}M${n(x + r * 0.55)} ${n(y - r * 0.84)}Q${n(x + r * 0.9)} ${n(y)} ${n(x + r * 0.55)} ${n(y + r * 0.84)}`, 'none', { ...stroke(ln, 1.5), opacity: 0.45 });
  s += rect(x - r * 0.52, y - r - 3, r * 1.04, 5, 2, '#C9925E', stroke(S.woodLine, 1.6));
  s += rect(x - r * 0.52, y + r - 2, r * 1.04, 5, 2, '#C9925E', stroke(S.woodLine, 1.6));
  s += path(`M${n(x)} ${n(y + r + 3)}v7`, 'none', stroke(ln, 2.4));
  s += shine(x - r * 0.45, y - r * 0.4, r * 0.18, r * 0.3, 20, 0.6);
  return s;
}

/** Wooden lantern pole from the ground (x, base) up to `top`. */
function pole(x: number, base: number, top: number): string {
  return (
    dshadow(x, base, 12, 3, 0.2) +
    rect(x - 5, top - 4, 10, base - top + 6, 4, S.wood, stroke(S.woodLine, 3)) +
    ellipse(x, top - 4, 6, 2.6, '#F2C9A0', stroke(S.woodLine, 1.8)) +
    path(`M${n(x - 1.5)} ${n(top + 8)}V${n(base - 8)}`, 'none', { ...stroke('#FFFFFF', 2), opacity: 0.4 })
  );
}

/** The lantern string with `count` lanterns. */
function lanternString(count: number): string {
  let s = path(`M${STR_A[0]} ${STR_A[1]}Q${STR_C[0]} ${STR_C[1]} ${STR_B[0]} ${STR_B[1]}`, 'none', stroke(darken('#E9CFA4', 0.45), 2.6));
  lanternPts(count).forEach(([x, y], i) => {
    const [sx, sy] = strPoint(LANTERN_T[count][i]);
    s += path(`M${n(sx)} ${n(sy)}L${n(x)} ${n(y - LANTERN_R - 9)}`, 'none', stroke(P.inkSoft, 1.8));
    s += paperLantern(x, y, LANTERN_R, LANTERN_COLS[i % LANTERN_COLS.length]);
  });
  return s;
}

/** Tree stump (Hoot's stage) on (x, base). */
function stump(x: number, base: number, w: number, h: number): string {
  const hw = w / 2;
  let s = dshadow(x, base, hw * 1.25, 6, 0.22);
  s += path(`M${x - hw - 8} ${base}Q${x - hw} ${base - 6} ${x - hw} ${base - h}H${x + hw}Q${x + hw} ${base - 6} ${x + hw + 8} ${base}Q${x} ${base + 6} ${x - hw - 8} ${base}Z`, S.log, stroke(S.woodLine, 3.5));
  s += path(`M${x - hw * 0.5} ${base - h + 6}V${base - 4}M${x + hw * 0.1} ${base - h + 8}V${base - 2}M${x + hw * 0.6} ${base - h + 6}V${base - 5}`, 'none', { ...stroke(S.woodLine, 2), opacity: 0.45 });
  s += ellipse(x, base - h, hw, hw * 0.26, '#F2C9A0', stroke(S.woodLine, 3));
  s += ellipse(x, base - h, hw * 0.62, hw * 0.15, 'none', { ...stroke(S.woodLine, 1.6), opacity: 0.5 });
  s += ellipse(x, base - h, hw * 0.28, hw * 0.07, 'none', { ...stroke(S.woodLine, 1.6), opacity: 0.5 });
  return s;
}

/** A little stack of firewood on (x, base). */
function woodpile(x: number, base: number): string {
  let s = dshadow(x, base, 30, 4, 0.2);
  for (const [dx, dy] of [
    [-14, -8],
    [0, -8],
    [14, -8],
    [-7, -20],
    [7, -20],
    [0, -32],
  ] as const)
    s += circle(x + dx, base + dy, 7.5, '#F2C9A0', stroke(S.woodLine, 2.6)) + circle(x + dx, base + dy, 3, 'none', { ...stroke(S.woodLine, 1.3), opacity: 0.6 });
  return s;
}

/** Log bench lying from x0 to x1 with its centre line at y. */
function logBench(x0: number, x1: number, y: number, r: number): string {
  let s = dshadow((x0 + x1) / 2, y + r - 2, (x1 - x0) / 2 + 6, 6, 0.22);
  s += rect(x0, y - r, x1 - x0, r * 2, r, S.log, stroke(S.woodLine, 3.5));
  s += path(`M${x0 + 18} ${y - r * 0.3}H${x0 + 70}M${x0 + 90} ${y + r * 0.35}H${x1 - 30}`, 'none', { ...stroke(S.woodLine, 2), opacity: 0.4 });
  s += path(`M${x0 + 14} ${y - r * 0.6}H${x1 - 24}`, 'none', { ...stroke('#FFFFFF', 3), opacity: 0.35 });
  s += ellipse(x1 - 4, y, r * 0.55, r, '#F2C9A0', stroke(S.woodLine, 3)) + ellipse(x1 - 4, y, r * 0.25, r * 0.48, 'none', { ...stroke(S.woodLine, 1.5), opacity: 0.55 });
  return s;
}

/** Mug of cocoa with a little steam, centred on (x, y). */
function cocoaMug(x: number, y: number, color: string): string {
  const ln = darken(color, 0.36);
  return (
    path(`M${x + 12} ${y - 8}q12 0 12 9t-12 9`, 'none', stroke(ln, 5)) +
    path(`M${x + 12} ${y - 8}q12 0 12 9t-12 9`, 'none', stroke(color, 2.4)) +
    rect(x - 14, y - 14, 28, 30, 7, color, stroke(ln, 3)) +
    ellipse(x, y - 13, 12, 3.4, '#A86C4C', stroke(ln, 2)) +
    circle(x - 4, y - 14, 2.6, '#FFFFFF') +
    circle(x + 3, y - 15, 2.2, '#FFFFFF') +
    heart(x, y + 3, 5, '#FFFFFF') +
    steam(x - 2, y - 26, 0.45, 2, 0.7)
  );
}

/** Juno's picnic blanket: checks or stripes. */
function blanket(kind: 'checks' | 'stripes'): string {
  const [cx, cy, rx, ry] = BLANKET;
  const base = '#B9A4F2';
  const line = darken(base, 0.36);
  const mark = '#FFFFFF';
  const id = 'sn10Blanket';
  let inner = '';
  if (kind === 'checks') {
    for (let row = 0; row < 5; row++)
      for (let col = 0; col < 12; col++)
        if ((row + col) % 2 === 0) inner += rect(cx - rx + col * 16, cy - ry + row * 9.6, 16, 9.6, 0, mark, { opacity: 0.75 });
  } else {
    for (let col = 0; col < 12; col += 2) inner += rect(cx - rx + col * 16 + 4, cy - ry - 2, 10, ry * 2 + 4, 0, '#FFD66B', { opacity: 0.9 });
  }
  return (
    dshadow(cx + 6, cy + 4, rx + 4, ry * 0.6, 0.2) +
    ellipse(cx, cy, rx, ry, base) +
    `<clipPath id="${id}"><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"/></clipPath>` +
    g(inner, { 'clip-path': url(id) }) +
    ellipse(cx, cy, rx, ry, 'none', stroke(line, 3)) +
    ellipse(cx, cy, rx - 7, ry - 5, 'none', { ...stroke('#FFFFFF', 1.8), opacity: 0.7, 'stroke-dasharray': '4 5' })
  );
}

/** Fireflies: tiny glowing dots drifting in the dusk. */
function fireflies(seed: number, count: number, box: { x: number; y: number; w: number; h: number }): string {
  return scatter(seed, count, box, 40)
    .map(([x, y]) => softGlow(x, y, 9, '#FFF3A0', 1.2) + circle(x, y, 2.2, '#FFF6B8'))
    .join('');
}

/** Little crescent of warm light the fire throws on the ground. */
function fireLight(): string {
  return ellipse(FIRE[0], FIRE[1] - 14, 250, 92, url('sn10Warm'));
}

/* ------------------------------------------------------------------ level */

export const level10: Level = {
  id: 'sc-10',
  title: 'Campfire Stories',
  findCount: 6,
  bigCount: 10,
  differences: [
    {
      id: 'tent',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'rect', x: 82, y: 300, w: 134, h: 116 },
      label: 'Peach tent or mint tent?',
      say: 'The big tent is peach… and minty green!',
    },
    {
      id: 'moon',
      kind: 'shape',
      theme: 'shapes',
      hit: { type: 'circle', cx: MOON[0], cy: MOON[1], r: 48 },
      label: 'Crescent moon or full moon?',
      say: 'A thin crescent moon… and a big round full moon!',
    },
    {
      id: 'lanterns',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 256, y: 170, w: 286, h: 84 },
      label: '3 lanterns and 4 lanterns',
      say: 'Three glowing lanterns… and four!',
      count: { a: lanternPts(3), b: lanternPts(4) },
    },
    {
      id: 'hat',
      kind: 'remove',
      theme: 'memory',
      hit: { type: 'rect', x: 234, y: 322, w: 116, h: 64 },
      label: 'Hat or no hat?',
      say: 'Bramble wears his cowboy hat… and now he does not!',
    },
    {
      id: 'dusty',
      kind: 'expression',
      theme: 'emotions',
      hit: { type: 'rect', x: 28, y: 432, w: 124, h: 100 },
      label: 'Sleepy or wide-awake Dusty?',
      say: 'Dusty is sleepy… and Dusty is wide awake and cheering!',
    },
    {
      id: 'hare',
      kind: 'add',
      theme: 'nature',
      hit: { type: 'rect', x: 718, y: 284, w: 62, h: 102 },
      label: 'Jackrabbit or no jackrabbit?',
      say: 'A jackrabbit is peeking round the cabin to hear the story!',
    },
    // big-kid extras
    {
      id: 'blanket',
      kind: 'pattern',
      theme: 'patterns',
      hit: { type: 'ellipse', cx: BLANKET[0], cy: BLANKET[1], rx: BLANKET[2] + 6, ry: BLANKET[3] + 6 },
      label: 'Checks or stripes blanket?',
      say: "Juno's blanket has checks… and stripes!",
    },
    {
      id: 'toast',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'ellipse', cx: 447, cy: 466, rx: 48, ry: 34 },
      label: 'White or toasty marshmallows?',
      say: 'Fluffy white marshmallows… and golden toasty ones!',
    },
    {
      id: 'chicks',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 164, y: 526, w: 120, h: 58 },
      label: '2 chicks and 3 chicks',
      say: 'Two sleepy chicks… and three!',
      count: { a: chickPts(2), b: chickPts(3) },
    },
    {
      id: 'smoke',
      kind: 'remove',
      theme: 'memory',
      hit: { type: 'circle', cx: SMOKE[0], cy: SMOKE[1] - 36, r: 48 },
      label: 'Chimney smoke or none?',
      say: 'Smoke puffs out of the chimney… and then it does not!',
    },
  ],
  draw(c) {
    let s = defs(
      canyonDefs(),
      linear('sn10Dusk', [
        [0, '#FFB7A8', 0],
        [0.55, '#FFB8B0', 0.45],
        [1, '#FFD3A8', 0.95],
      ]),
      `<radialGradient id="sn10Warm" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#FFD9A0" stop-opacity="0.55"/><stop offset="0.6" stop-color="#FFC38A" stop-opacity="0.22"/><stop offset="1" stop-color="#FFB27A" stop-opacity="0"/></radialGradient>`,
    );

    /* ---------------- the evening sky */
    s += sky('night', { stars: 0 });
    s += rect(0, 150, 800, 190, 0, url('sn10Dusk'));
    s += farMesas(GROUND - 16, { time: 'night', seed: 7, height: 104 });
    s += pineRow(150, 330, GROUND - 4, { time: 'night', h: 46, seed: 5 });
    s += desertGround(GROUND, { time: 'night', seed: 31, wave: 10, tufts: 0, pebbles: 0 });
    s += nightVeil(0.28);
    s += trail(
      [
        [626, 380, 14],
        [588, 416, 20],
        [530, 450, 28],
        [472, 470, 34],
      ],
      { color: '#AE9CD8', line: '#8471B8' },
    );
    s += starField(17, 30, { x: 160, y: 14, w: 630, h: 140 });
    s += starField(23, 6, { x: 10, y: 150, w: 130, h: 60 });
    s += moon(MOON[0], MOON[1], MOON[2], { full: c.on('moon'), mood: c.on('moon') ? 'calm' : false });

    /* ---------------- pines, tents and the log cabin */
    s += pine(22, 392, 212, { cones: 2 });
    s += tent(46, 380, 0.52, { color: '#FFE38A', glow: true, flag: S.brights[2] });
    s += tent(TENT[0], TENT[1], TENT[2], { color: c.pick('tent', '#FFB49A', '#9EE6C4'), glow: true, flag: S.brights[0] });
    s += campLantern(222, 418, 0.55);
    s += pine(778, 400, 196, { cones: 1 });
    if (c.on('hare')) s += jackrabbit(HARE[0], HARE[1], HARE[2], { flip: true, mood: 'happy' });
    s += logCabin(CABIN[0], CABIN[1], CABIN[2], { lit: true, smoke: false, windows: 2, flowers: S.flowers[0], roof: '#8FB8E0' });
    if (!c.on('smoke')) s += steam(SMOKE[0], SMOKE[1] - 4, 1, 3, 0.85);
    s += barrelCactus(556, 392, 0.48, { blooms: 3, crown: S.flowers[2] });

    /* ---------------- the lantern string */
    s += pole(STR_A[0], 398, STR_A[1]) + pole(STR_B[0], 396, STR_B[1]);
    s += lanternString(c.pick('lanterns', 3, 4));

    /* ---------------- firelight on the ground */
    s += fireLight();
    s += pebbles(12, 5, { x: 220, y: 420, w: 120, h: 30 });

    /* ---------------- Hoot tells the story from her stump */
    s += stump(STUMP[0], STUMP[1], 82, 22) + woodpile(474, 404);
    s += hoot(HOOT[0], HOOT[1], { s: HOOT[2], pose: 'cheer', mood: 'joy', shadow: false });

    /* ---------------- the friends listening */
    s += bramble(BRAMBLE[0], BRAMBLE[1], {
      s: BRAMBLE[2],
      pose: 'hold',
      mood: 'happy',
      look: 0.6,
      hat: c.on('hat') ? false : '#F28B7C',
      bandana: '#7FC8FF',
      holding: cocoaMug(0, -50, '#FF9FB4'),
    });
    s += logBench(196, 352, 514, 17);
    s += dusty(DUSTY[0], DUSTY[1], {
      s: DUSTY[2],
      burrow: true,
      pose: c.pick('dusty', 'stand', 'cheer'),
      mood: c.pick('dusty', 'sleepy', 'joy'),
    });
    s += grassTuft(176, 560, 0.9, '#9BA6D6') + grassTuft(20, 470, 0.8, '#9BA6D6');

    /* ---------------- the campfire with toasting marshmallows */
    s += campfire(FIRE[0], FIRE[1], FIRE[2], { flames: 4, glow: true });
    s += sage(SAGE[0], SAGE[1], {
      s: SAGE[2],
      pose: 'hold',
      mood: 'joy',
      look: -0.8,
      holding: marshmallowStick(-6, -42, 1.12 / SAGE[2], { rot: -152, count: 3, len: 104, toast: c.pick('toast', 'raw', 'toasty') }),
    });

    /* ---------------- Juno on her blanket */
    s += blanket(c.pick('blanket', 'checks', 'stripes'));
    s += juno(JUNO[0], JUNO[1], { s: JUNO[2], pose: 'sit', mood: 'happy', look: -1, bandana: S.brights[1], shadow: false });

    /* ---------------- the sleepy quail family */
    chickFeet(c.pick('chicks', 2, 3))
      .reverse()
      .forEach(([x, y]) => (s += quailChick(x, y, QUAIL[2], { mood: 'sleepy' })));
    s += quail(QUAIL[0], QUAIL[1], QUAIL[2], { mood: 'sleepy' });

    /* ---------------- foreground plants and fireflies */
    s += pricklyPear(770, 600, 0.5, { pads: 5, flowers: 1, fruit: 1 });
    s += grassTuft(548, 590, 0.9, '#9BA6D6') + grassTuft(236, 596, 0.8, '#9BA6D6');
    s += fireflies(8, 7, { x: 160, y: 250, w: 480, h: 120 });
    s += sparkle(190, 40, 7, '#FFF6E0') + sparkle(720, 120, 6, '#FFF6E0');
    return s;
  },
  sticker: {
    id: 'st-sc-10',
    name: 'Storyteller Hoot',
    draw: () =>
      defs(canyonDefs()) +
      circle(100, 100, 88, '#5A56AE', { opacity: 0.9 }) +
      circle(100, 100, 88, 'none', stroke('#FFE38A', 4)) +
      sparkle(40, 50, 7, '#FFF6D8') +
      sparkle(160, 46, 6, '#FFF6D8') +
      sparkle(150, 86, 4, '#FFF6D8') +
      softGlow(138, 156, 40, '#FFE6A8', 0.9) +
      campfire(138, 178, 0.5, { flames: 3, glow: false }) +
      hoot(84, 180, { s: 0.95, pose: 'cheer', mood: 'joy' }) +
      marshmallowStick(112, 160, 0.5, { rot: -60, count: 2, toast: 'golden' }),
  },
};
