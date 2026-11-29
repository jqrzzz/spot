/**
 * Level 4 — Sleigh Loading in the Snow.
 * A bright snowy afternoon outside the reindeer stable at the edge of the village. Sprout and
 * Pebble load Santa's red sleigh with presents while Comet and her friend Twinkle get ready with
 * jingle bells. Santa waves from the stable door.
 */
import type { Level, Point } from '../../core/types.ts';
import { P, circle, darken, defs, ellipse, g, lighten, linear, n, path, rect, shine, sparkle, stroke, url } from '../../art/kit.ts';
import { elf, pebble, reindeer, santa } from './characters.ts';
import {
  F,
  X,
  bell,
  buntingPoint,
  candyCane,
  farPine,
  groundSparkles,
  holly,
  lightBulb,
  lshadow,
  mountains,
  pine,
  place,
  present,
  sleigh,
  snowBank,
  snowCloud,
  snowman,
  softCloud,
  wreath,
  xmasDefs,
} from './props.ts';
import { sun } from '../frostlight/props.ts';

/* ------------------------------------------------------------------ layout */

const SUN: Point = [700, 98];
const SLEIGH = { x: 330, base: 524, s: 1.1 };
/** Sleigh-local present slots: [x, base, w, h, colour, ribbon, pattern]. The last is the extra one. */
const LOAD: Array<[number, number, number, number, string, string, 'dots' | 'stripes' | 'stars' | 'none']> = [
  [-78, -100, 42, 46, X.blue, X.gold, 'dots'],
  [-32, -100, 46, 60, X.green, X.red, 'stripes'],
  [14, -86, 38, 42, '#FF9DC9', '#FFFFFF', 'none'],
  [64, -72, 40, 38, X.gold, X.red, 'stars'],
];
/** Scene centre of the visible part of each loaded present (for counting badges). */
const loadPoint = (i: number): Point => {
  const [lx, base, , h] = LOAD[i];
  const visTop = base - h - 8;
  const visBottom = Math.min(base, i < 2 ? -110 : i === 2 ? -94 : -78);
  return [n(SLEIGH.x + lx * SLEIGH.s), n(SLEIGH.base + ((visTop + visBottom) / 2) * SLEIGH.s)];
};

/** Bunting string ends and flag colours (pattern red, green, gold…). */
const BUNT = { x0: 226, y0: 238, x1: 612, y1: 262, sag: 44 };
const FLAGS = [X.red, X.green, X.gold, X.red, X.green, X.gold, X.red];
const ODD_FLAG = 5;
const flagAt = (i: number): Point => buntingPoint(BUNT.x0, BUNT.y0, BUNT.x1, BUNT.y1, BUNT.sag, (i + 0.5) / FLAGS.length);

/* ------------------------------------------------------------------ local helpers */

/** Big pennant flags with a little snow dot, along a sagging string. */
function flags(colors: string[], size = 44): string {
  let out = path(`M${BUNT.x0} ${BUNT.y0}Q${(BUNT.x0 + BUNT.x1) / 2} ${(BUNT.y0 + BUNT.y1) / 2 + BUNT.sag} ${BUNT.x1} ${BUNT.y1}`, 'none', stroke('#8E7BC9', 3));
  colors.forEach((c, i) => {
    const [px, py] = flagAt(i);
    const ln = darken(c, 0.3);
    out +=
      path(`M${n(px - size / 2)} ${n(py)}L${n(px + size / 2)} ${n(py)}L${n(px)} ${n(py + size * 1.15)}Z`, c, stroke(ln, 3)) +
      circle(px, py + size * 0.36, size * 0.12, '#FFFFFF', { opacity: 0.85 }) +
      path(`M${n(px - size * 0.34)} ${n(py + 4)}L${n(px - size * 0.08)} ${n(py + size * 0.7)}`, 'none', { ...stroke(lighten(c, 0.5), 3), opacity: 0.7 });
  });
  return out;
}

/** Cosy wooden reindeer stable with open barn doors, standing on (x, base). Width ≈ 260·s. */
function stable(x: number, base: number, s: number, inside = ''): string {
  const wall = '#F6A99E';
  const wl = darken(wall, 0.34);
  const trim = '#FFF7EA';
  const tl = '#D9C6B8';
  let a = lshadow(0, 2, 140, 12, 0.22);
  // walls with planks
  a += rect(-112, -152, 224, 152, 6, wall, stroke(wl, 4));
  for (let px = -90; px <= 90; px += 22) a += path(`M${px} -146V-4`, 'none', { ...stroke(darken(wall, 0.18), 2.4), opacity: 0.6 });
  // gable
  a += path('M-112 -150L0 -228L112 -150Z', wall, stroke(wl, 4));
  for (let px = -66; px <= 66; px += 22) a += path(`M${px} ${-150 - (112 - Math.abs(px)) * 0.62}V-152`, 'none', { ...stroke(darken(wall, 0.18), 2.4), opacity: 0.6 });
  // roof boards + thick snow
  a += path('M-136 -138L0 -244L136 -138', 'none', stroke(X.woodDeep, 20)) + path('M-136 -138L0 -244L136 -138', 'none', stroke(X.wood, 13));
  a += path(
    'M-144 -140Q-150 -152 -134 -156L-4 -258Q2 -262 8 -258L134 -156Q150 -150 142 -138Q132 -130 124 -140Q116 -128 106 -140Q98 -130 90 -146L0 -232L-90 -146Q-98 -130 -106 -140Q-116 -128 -124 -140Q-132 -130 -144 -140Z',
    url('fkSnow'),
    stroke(F.snowLine, 3.4),
  );
  // twinkle lights along the eaves
  for (let i = 0; i <= 6; i++) {
    const t = i / 6;
    a += lightBulb(-118 + t * 110, -150 - t * 84, 5, X.baubles[i % 6]);
    a += lightBulb(118 - t * 110, -150 - t * 84, 5, X.baubles[(i + 3) % 6]);
  }
  // wreath on the gable
  a += wreath(0, -178, 24, { bow: X.red, berries: 5 });
  // doorway with warm glow and hay
  a += path('M-54 0V-108Q-54 -124 -38 -124H38Q54 -124 54 -108V0Z', '#8E6A7E', stroke(wl, 4));
  a += ellipse(0, -60, 54, 64, url('xmWarm'), { opacity: 0.9 });
  a += path('M-50 0Q-48 -24 -30 -26Q-20 -40 -2 -32Q14 -42 28 -28Q46 -26 50 0Z', '#F7D77E', stroke('#D8A84E', 3));
  a += path('M-34 -12l6 -10M-12 -20l4 -10M10 -18l-4 -10M32 -14l-6 -10', 'none', stroke('#D8A84E', 2.4));
  a += inside;
  // open barn doors with white X-braces
  for (const sx of [-1, 1]) {
    const x0 = sx < 0 ? -96 : 56;
    a += rect(x0, -122, 40, 122, 4, wall, stroke(wl, 3.6));
    a += rect(x0 + 3, -119, 34, 116, 3, 'none', stroke(trim, 5));
    a += path(`M${x0 + 5} -117L${x0 + 35} -5M${x0 + 35} -117L${x0 + 5} -5`, 'none', stroke(trim, 5));
    a += rect(x0, -122, 40, 122, 4, 'none', stroke(tl, 1.4));
  }
  // lantern hook beside the door
  a += path('M-108 -132H-88', 'none', stroke(X.woodDeep, 4)) + bell(-92, -116, 0.5, X.gold);
  // snow drifts at the wall foot
  a += path('M-116 2Q-110 -14 -96 -10Q-90 -20 -76 -12Q-70 2 -116 2Z', '#FFFFFF', stroke(F.snowLine, 2.4));
  a += path('M116 2Q110 -14 96 -10Q90 -20 76 -12Q70 2 116 2Z', '#FFFFFF', stroke(F.snowLine, 2.4));
  return place(a, x, base, s);
}

/** Round hay bale with a snow cap. */
function hayBale(x: number, base: number, s: number): string {
  const a =
    lshadow(0, 2, 46, 6) +
    rect(-40, -44, 80, 44, 14, '#F7D77E', stroke('#C9963E', 3.4)) +
    path('M-28 -36Q-20 -24 -28 -8M-8 -38Q0 -22 -8 -6M14 -38Q22 -22 14 -6M32 -34Q38 -22 32 -10', 'none', { ...stroke('#D8A84E', 2.4), opacity: 0.9 }) +
    rect(-42, -26, 84, 7, 3, '#E68C7E', stroke(darken('#E68C7E', 0.3), 2)) +
    path('M-38 -44Q-36 -58 -18 -54Q0 -62 18 -54Q36 -58 38 -44Q0 -36 -38 -44Z', '#FFFFFF', stroke(F.snowLine, 2.4));
  return place(a, x, base, s);
}

/** Wooden feed bucket full of carrots. */
function carrotBucket(x: number, base: number, s: number): string {
  const wood = X.wood;
  const wl = darken(wood, 0.34);
  let a = lshadow(0, 2, 34, 6);
  for (const [cx, rot] of [
    [-12, -14],
    [2, 4],
    [14, 18],
  ] as const)
    a += g(path('M-5 0L5 0L0 34Z', P.peachDeep, stroke(darken(P.peachDeep, 0.3), 2.2)) + path('M-2 0L-6 -12M0 0L0 -14M2 0L6 -12', 'none', stroke(X.greenDeep, 3)), { transform: `translate(${cx} -56) rotate(${rot})` });
  a += path('M-28 -50L-22 0H22L28 -50Z', wood, stroke(wl, 3.4));
  a += path('M-26 -36H26M-24 -14H24', 'none', stroke('#9AA6C9', 4));
  a += ellipse(0, -50, 28, 6, darken(wood, 0.15), stroke(wl, 3));
  a += path('M-28 -50Q0 -86 28 -50', 'none', stroke('#9AA6C9', 2.6));
  a += shine(-14, -28, 3, 8, -6, 0.4);
  return place(a, x, base, s);
}

/** Two little holly sprigs for the reindeer's antlers (local reindeer coords). */
const antlerHolly = (): string => holly(-24, -160, 0.95, -20) + holly(24, -160, 0.95, 20);

/* ------------------------------------------------------------------ level */

export const level4: Level = {
  id: 'xm-4',
  title: 'Sleigh Loading in the Snow',
  findCount: 5,
  differences: [
    {
      id: 'sun',
      kind: 'shape',
      theme: 'weather',
      hit: { type: 'circle', cx: SUN[0], cy: SUN[1] + 4, r: 80 },
      label: 'Sunshine or a snow cloud?',
      say: 'A sunny sky… and a snowy cloud!',
    },
    {
      id: 'presents',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'ellipse', cx: 332, cy: 388, rx: 118, ry: 70 },
      label: '3 presents and 4 presents',
      say: 'Three presents… and four presents in the sleigh!',
      count: { a: [0, 1, 2].map(loadPoint), b: [0, 1, 2, 3].map(loadPoint) },
    },
    {
      id: 'hat',
      kind: 'add',
      theme: 'seasons',
      hit: { type: 'ellipse', cx: 712, cy: 300, rx: 50, ry: 36 },
      label: 'Hat and no hat',
      say: 'One snow-friend has a cosy hat!',
    },
    {
      id: 'collar',
      kind: 'shape',
      theme: 'matching',
      hit: { type: 'ellipse', cx: 628, cy: 500, rx: 48, ry: 36 },
      label: 'Collar or scarf?',
      say: 'Comet wears a jingle collar… and a cosy scarf!',
    },
    {
      id: 'flag',
      kind: 'pattern',
      theme: 'patterns',
      hit: { type: 'circle', cx: flagAt(ODD_FLAG)[0], cy: flagAt(ODD_FLAG)[1] + 24, r: 40 },
      label: 'Gold flag and blue flag',
      say: 'Red, green, gold… one flag is gold, and one is blue!',
    },
    // replay extras
    {
      id: 'gift',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'ellipse', cx: 512, cy: 546, rx: 44, ry: 40 },
      label: 'Green present and pink present',
      say: 'Pebble carries a green present… and a pink one!',
    },
    {
      id: 'holly',
      kind: 'add',
      theme: 'nature',
      hit: { type: 'ellipse', cx: 732, cy: 410, rx: 50, ry: 34 },
      label: 'Holly and no holly',
      say: 'Twinkle has holly on her antlers!',
    },
  ],
  draw(c) {
    const sky = linear('xm4sky', [
      [0, '#9FCFF6'],
      [0.4, '#C9E4FF'],
      [0.62, '#EEE6FB'],
      [0.78, '#FFE4EC'],
    ]);
    let s = defs(xmasDefs(), sky) + rect(0, 0, 800, 600, 0, url('xm4sky'));

    // ---- sky
    s += softCloud(130, 80, 0.8) + softCloud(420, 60, 0.6, '#FFFFFF', 0.85) + softCloud(560, 140, 0.42, '#FFFFFF', 0.7);
    s += sparkle(260, 40, 7) + sparkle(520, 36, 6) + sparkle(40, 160, 6) + sparkle(600, 190, 5, '#FFFFFF', 0.8);
    s += c.on('sun') ? snowCloud(SUN[0], SUN[1] - 10, 0.74) : sun(SUN[0], SUN[1], 40, 'joy', 1.7);

    // ---- far mountains + pines
    s += mountains(
      [
        [80, 230, 140],
        [300, 206, 140],
        [500, 238, 120],
        [660, 214, 150],
        [800, 232, 120],
      ],
      330,
      '#D6DCF8',
    );
    s += path('M0 324Q140 304 300 318T600 312T800 318V360H0Z', '#EEF2FF');
    for (const [x, h] of [
      [272, 46],
      [298, 60],
      [326, 44],
      [520, 50],
      [546, 64],
      [572, 46],
    ] as const)
      s += farPine(x, 330, h, '#A8D3D5');

    // ---- midground hill
    s += path('M0 404Q200 378 400 394T800 388V600H0Z', url('fkSnow')) + path('M0 404Q200 378 400 394T800 388', 'none', { ...stroke(F.snowLine, 3.5), opacity: 0.7 });

    // stable (Santa waving in the doorway)
    s += stable(138, 418, 1, santa(0, -2, { s: 0.6, pose: 'wave', mood: 'joy', shadow: false }));
    s += hayBale(36, 440, 0.74);

    // pines with lights and the snow-friend
    s += pine(626, 430, 214, { lights: true, seed: 5 });
    s += pine(790, 448, 250, { lights: true, seed: 7 });
    s += snowman(712, 440, 0.6, { buttons: 3, scarf: X.green, hat: c.on('hat') ? false : X.red, mood: 'joy' });

    // bunting from the stable roof to the pine
    s += flags(FLAGS.map((col, i) => (i === ODD_FLAG && c.on('flag') ? X.blue : col)));

    // ---- foreground snow field
    s += path('M0 476Q200 456 400 470T800 466V600H0Z', url('fkSnowWarm')) + path('M0 476Q200 456 400 470T800 466', 'none', { ...stroke(F.snowLine, 4), opacity: 0.75 });
    s += groundSparkles(23, 12, { x: 20, y: 486, w: 760, h: 100 });
    // runner tracks
    s += path('M0 560Q120 548 210 532M0 578Q120 566 214 552', 'none', { ...stroke('#C9C2EC', 3), opacity: 0.7 });

    // ---- the sleigh, loaded with presents
    const nLoad = c.on('presents') ? 4 : 3;
    let load = '';
    for (let i = 0; i < nLoad; i++) {
      const [lx, base, w, h, col, rib, pat] = LOAD[i];
      load += present(lx, base, w, h, col, rib, { pattern: pat, shadow: false });
    }
    s += sleigh(SLEIGH.x, SLEIGH.base, SLEIGH.s, X.red, { load });
    s += holly(SLEIGH.x - 86 * SLEIGH.s, SLEIGH.base - 100 * SLEIGH.s, 0.9, -16);

    // ---- Sprout carries a present to the sleigh
        s += elf(150, 574, { s: 1.05, pose: 'hold', mood: 'joy', look: -1, flip: true, holding: present(0, -24, 54, 40, X.blue, X.gold, { pattern: 'dots', shadow: false }) });

    // ---- the reindeer: Twinkle (behind) and Comet
    s += reindeer(732, 548, { s: 0.86, mood: 'happy', look: -1, scarf: X.plum, pose: 'wave', flip: true, antlerDeco: c.on('holly') ? '' : antlerHolly() });
    s += reindeer(628, 568, {
      s: 1.06,
      mood: 'joy',
      look: -1,
      pose: 'cheer',
      collar: X.red,
      scarf: c.on('collar') ? X.green : false,
    });

    // ---- Pebble helps with a present too
    s += pebble(512, 578, { s: 0.92, pose: 'stand', mood: 'happy', look: -1, hat: X.red, scarf: false, holding: present(0, -10, 56, 42, c.pick('gift', X.green, '#FF9DC9'), X.gold, { shadow: false }) });

    // ---- foreground: carrot bucket, candy cane, snow banks
    s += carrotBucket(46, 572, 1);
    s += candyCane(260, 590, 70, { stripe: X.green });
    s += snowBank([
      [800, 600, 46],
      [770, 614, 34],
    ]);
    s += snowBank([
      [-4, 604, 36],
      [100, 616, 28],
    ]);

    // ---- sparkly air
    s += g(
      [
        [60, 260],
        [200, 140],
        [470, 340],
        [560, 420],
        [380, 140],
        [790, 300],
        [250, 450],
      ]
        .map(([x, y], i) => sparkle(x, y, 5 + (i % 3) * 2, '#FFFFFF', 0.9))
        .join(''),
    );
    return s;
  },
  sticker: {
    id: 'st-xm-4',
    name: 'Jingle Sleigh',
    draw: () =>
      defs(xmasDefs()) +
      sleigh(94, 164, 0.76, X.red, {
        load: present(-60, -96, 44, 46, X.blue, X.gold, { pattern: 'dots', shadow: false }) + present(-12, -98, 46, 60, X.green, X.red, { pattern: 'stripes', shadow: false }) + present(34, -84, 38, 40, '#FF9DC9', '#FFFFFF', { shadow: false }),
      }) +
      bell(170, 52, 0.95, X.gold) +
      holly(30, 100, 0.95, -16) +
      sparkle(30, 50, 10) +
      sparkle(176, 120, 7),
  },
};
