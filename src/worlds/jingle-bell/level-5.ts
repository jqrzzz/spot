/**
 * Level 5 — Christmas Eve by the Fireplace.
 * A cosy night-time living room: the fire crackles under a mantel full of stockings, a plate
 * of cookies and a glass of milk wait for Santa, and through the big window the moon shines
 * while Santa's tiny sleigh flies past. Comet, Ginger, Mochi and Pip snuggle up in blankets
 * and nightcaps beside the glowing tree.
 */
import type { Level, Point } from '../../core/types.ts';
import { P, circle, darken, defs, ellipse, g, lighten, linear, n, path, radial, range, rect, shine, sparkle, stroke, url } from '../../art/kit.ts';
import { ginger, mochi, pip, reindeer } from './characters.ts';
import {
  X,
  candyCane,
  cookie,
  fireplace,
  holly,
  lshadow,
  milk,
  moon,
  mug,
  nightWindow,
  place,
  plate,
  present,
  room,
  skyStars,
  sleigh,
  stocking,
  stringLights,
  wreath,
  xmasDefs,
  xmasTree,
} from './props.ts';
import type { CookieShape } from './props.ts';

/* ------------------------------------------------------------------ layout */

const FLOOR = 410;
/** Fireplace: centre x, base, width, height (mantel top at base - h - 16). */
const FP: [number, number, number, number] = [400, 424, 240, 196];
const MANTEL_Y = FP[1] - FP[3] - 16; // 212
const STOCK_Y = MANTEL_Y + 26; // cuff line under the mantel shelf
const STOCK_S = 0.64;
const STOCK_COLS: Array<[string, 'stripes' | 'dots' | 'heart', string]> = [
  [X.red, 'stripes', '#FFFFFF'],
  [X.green, 'dots', '#FFFFFF'],
  ['#8EC5FF', 'heart', '#FFF3C8'],
  ['#B79BFF', 'stripes', '#FFFFFF'],
  ['#FF9DC9', 'dots', '#FFFFFF'],
];
const stockingXs = (count: number): number[] => {
  const sp = count === 4 ? 62 : 52;
  return range(count).map((i) => FP[0] - 6 + (i - (count - 1) / 2) * sp);
};
const stockingPts = (count: number): Point[] => stockingXs(count).map((x) => [x + 4, STOCK_Y + 32] as Point);

/* window */
const WIN: [number, number, number, number] = [160, 166, 236, 208];
const MOON: [number, number, number] = [224, 112, 27];
const SLEIGH: [number, number] = [84, 128];

/* cookies for Santa */
const PLATE: [number, number] = [398, 540];
const COOKIE_SHAPES: CookieShape[] = ['star', 'tree', 'heart', 'round'];
const COOKIE_ICING = ['#FFF3C8', '#C8F0D8', '#FFC2CB', '#D8C6FF'];
const cookieXs = (count: number): number[] => range(count).map((i) => PLATE[0] + (i - (count - 1) / 2) * (count === 3 ? 32 : 27));
const cookiePts = (count: number): Point[] => cookieXs(count).map((x) => [x, PLATE[1] - 12] as Point);

/* Comet, the sleepy reindeer */
const COMET: [number, number, number] = [214, 592, 1.3];

/* tree */
const TREE: [number, number, number] = [702, 446, 300];
const TOPPER: [number, number] = [702, 138];

/* ------------------------------------------------------------------ local helpers */

/** Floppy nightcap with a pompom, sitting on a head top at (x, y) with half-width hw. */
function nightcap(x: number, y: number, hw: number, color: string, stripe: string = '#FFFFFF', side: 1 | -1 = 1): string {
  const ln = darken(color, 0.34);
  const k = side;
  const tip: [number, number] = [x + hw * 2.1 * k, y - hw * 0.2];
  const d = `M${n(x - hw)} ${n(y + 4)}C${n(x - hw * 0.9)} ${n(y - hw * 1.7)} ${n(x + hw * 1.2 * k)} ${n(y - hw * 2)} ${n(tip[0])} ${n(tip[1])}Q${n(x + hw * 0.9 * k)} ${n(y - hw * 0.9)} ${n(x + hw)} ${n(y + 4)}Z`;
  const dSide = k === 1 ? d : `M${n(x + hw)} ${n(y + 4)}C${n(x + hw * 0.9)} ${n(y - hw * 1.7)} ${n(x - hw * 1.2)} ${n(y - hw * 2)} ${n(tip[0])} ${n(tip[1])}Q${n(x - hw * 0.9)} ${n(y - hw * 0.9)} ${n(x - hw)} ${n(y + 4)}Z`;
  return (
    path(dSide, color, stroke(ln, 3.2)) +
    path(`M${n(x - hw * 0.55)} ${n(y - hw * 0.9)}Q${n(x)} ${n(y - hw * 1.25)} ${n(x + hw * 0.6 * k)} ${n(y - hw * 1.1)}M${n(x + hw * 0.9 * k)} ${n(y - hw * 1.2)}Q${n(x + hw * 1.4 * k)} ${n(y - hw * 1.05)} ${n(x + hw * 1.55 * k)} ${n(y - hw * 0.6)}`, 'none', { ...stroke(stripe, hw * 0.22), opacity: 0.85 }) +
    path(dSide, 'none', stroke(ln, 3.2)) +
    circle(tip[0], tip[1] + hw * 0.1, hw * 0.32, '#FFFFFF', stroke('#CFC6E6', 2.6)) +
    rect(x - hw * 1.12, y - hw * 0.14, hw * 2.24, hw * 0.52, hw * 0.26, '#FFFFFF', stroke('#CFC6E6', 2.8)) +
    shine(x - hw * 0.45, y - hw * 0.7, hw * 0.16, hw * 0.1)
  );
}

/** Snuggly quilt wrapped around someone sitting at (x, base). */
function blanket(x: number, base: number, w: number, h: number, color: string, dots: string): string {
  const ln = darken(color, 0.32);
  const hw = w / 2;
  const top = base - h;
  const d = `M${n(x - hw)} ${n(base)}Q${n(x - hw - 8)} ${n(top + h * 0.45)} ${n(x - hw * 0.62)} ${n(top + 6)}Q${n(x)} ${n(top - 10)} ${n(x + hw * 0.62)} ${n(top + 6)}Q${n(x + hw + 8)} ${n(top + h * 0.45)} ${n(x + hw)} ${n(base)}Q${n(x)} ${n(base + 10)} ${n(x - hw)} ${n(base)}Z`;
  let a = path(d, color, stroke(ln, 4));
  // quilt squares (soft check) and little hearts
  for (const fx of [-0.45, -0.15, 0.15, 0.45]) a += path(`M${n(x + fx * w)} ${n(top + 10)}V${n(base - 2)}`, 'none', { ...stroke(lighten(color, 0.45), 5), opacity: 0.7 });
  for (const fy of [0.35, 0.7]) a += path(`M${n(x - hw + 6)} ${n(top + fy * h)}H${n(x + hw - 6)}`, 'none', { ...stroke(lighten(color, 0.45), 5), opacity: 0.7 });
  for (const [fx, fy] of [
    [-0.3, 0.52],
    [0.3, 0.52],
    [0, 0.86],
    [-0.3, 0.2],
    [0.3, 0.2],
  ])
    a += path(`M${n(x + fx * w)} ${n(top + fy * h + 5)}c-7 -6 -5 -12 0 -8c5 -4 7 2 0 8Z`, dots);
  a += path(`M${n(x - hw * 0.62)} ${n(top + 14)}Q${n(x)} ${n(top + 1)} ${n(x + hw * 0.62)} ${n(top + 14)}`, 'none', { ...stroke('#FFFFFF', 2.4), 'stroke-dasharray': '4 6', opacity: 0.8 });
  a += path(d, 'none', stroke(ln, 4));
  return a;
}

/** Three sleepy "z" squiggles rising up and to the left from (x, y). */
function zzz(x: number, y: number): string {
  const z = (cx: number, cy: number, s: number) => {
    const d = `M${n(cx - s)} ${n(cy - s)}H${n(cx + s)}L${n(cx - s)} ${n(cy + s)}H${n(cx + s)}`;
    return path(d, 'none', stroke('#8E7CD6', s * 0.62 + 4)) + path(d, 'none', stroke('#FFFFFF', s * 0.38 + 1));
  };
  return z(x, y, 8) + z(x - 22, y - 27, 11) + z(x - 34, y - 62, 14);
}

/** Tall candle on the mantel at (x, base). */
function candle(x: number, base: number, h: number, color: string): string {
  const ln = darken(color, 0.32);
  return (
    circle(x, base - h - 10, 22, url('xmWarm'), { opacity: 0.9 }) +
    rect(x - 13, base - 6, 26, 8, 4, X.gold, stroke(X.goldDeep, 2.6)) +
    rect(x - 8, base - h, 16, h - 4, 4, color, stroke(ln, 3)) +
    path(`M${x - 3} ${base - h + 6}V${base - 12}`, 'none', { ...stroke('#FFFFFF', 3), opacity: 0.55 }) +
    path(`M${x} ${base - h - 2}V${base - h - 6}`, 'none', stroke(P.ink, 2)) +
    path(`M${x} ${base - h - 22}C${x + 7} ${base - h - 12} ${x + 6} ${base - h - 5} ${x} ${base - h - 5}C${x - 6} ${base - h - 5} ${x - 7} ${base - h - 12} ${x} ${base - h - 22}Z`, url('xmFire'), stroke('#F2A35E', 1.8))
  );
}

/** Round mantel clock (hands at nearly midnight) standing on (x, base). */
function clock(x: number, base: number): string {
  const cy = base - 30;
  let a = rect(x - 26, base - 10, 52, 12, 5, X.woodDeep, stroke(darken(X.woodDeep, 0.3), 3));
  a += circle(x, cy, 26, X.gold, stroke(X.goldDeep, 3.5)) + circle(x, cy, 19, X.cream, stroke(X.goldDeep, 2.4));
  for (const i of range(12)) {
    const ang = (i * 30 * Math.PI) / 180;
    a += circle(x + Math.cos(ang) * 14.5, cy + Math.sin(ang) * 14.5, i % 3 === 0 ? 2 : 1.2, P.inkSoft);
  }
  a += path(`M${x} ${cy}L${x - 2} ${cy - 10}M${x} ${cy}L${x + 1} ${cy - 15}`, 'none', stroke(P.ink, 2.6)) + circle(x, cy, 2.6, X.red);
  a += circle(x, cy - 30, 5, X.gold, stroke(X.goldDeep, 2.4)) + shine(x - 12, cy - 12, 5, 3);
  return a;
}

/** Tiny reindeer silhouette (flying, facing right) for the night sky. */
function tinyDeer(x: number, y: number, s: number): string {
  const c = '#6A5A9E';
  return place(
    path('M-12 0C-12 -6 -4 -8 6 -6L12 -12L16 -10L13 -4C14 0 10 4 4 3H-8C-12 3 -12 2 -12 0Z', c) +
      path('M12 -12L10 -18M14 -11L18 -16M-8 2L-14 8M-4 3L-2 9M2 3L6 8', 'none', stroke(c, 1.8)),
    x,
    y,
    s,
  );
}

/** Santa's sleigh as a tiny silhouette flying past the moon, with its reindeer and a sparkly trail. */
function flyingSleigh(x: number, y: number): string {
  let a = path(`M${x - 34} ${y + 22}Q${x - 30} ${y + 14} ${x - 24} ${y + 6}`, 'none', { ...stroke('#FFF3C8', 2.6), 'stroke-dasharray': '2 7', opacity: 0.9 });
  a += g(sleigh(0, 0, 0.26, X.red, { load: present(-30, -96, 44, 34, X.blue, X.gold, { shadow: false }) }), { transform: `translate(${x} ${y}) rotate(-10)` });
  a += path(`M${x + 22} ${y - 12}L${x + 34} ${y - 18}L${x + 48} ${y - 24}`, 'none', stroke('#6A5A9E', 1.4));
  a += tinyDeer(x + 36, y - 18, 0.85) + tinyDeer(x + 52, y - 26, 0.85);
  a += sparkle(x - 22, y - 14, 5, '#FFF8D8') + sparkle(x + 30, y + 12, 4, '#FFF8D8');
  return a;
}

/* ------------------------------------------------------------------ level */

export const level5: Level = {
  id: 'xm-5',
  title: 'Christmas Eve by the Fireplace',
  findCount: 5,
  differences: [
    {
      id: 'fire',
      kind: 'remove',
      theme: 'seasons',
      hit: { type: 'ellipse', cx: 400, cy: 380, rx: 86, ry: 76 },
      label: 'Fire on or fire out?',
      say: 'One fire is crackling… and one is all quiet!',
    },
    {
      id: 'stockings',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 262, y: 212, w: 268, h: 78 },
      label: '4 stockings and 5 stockings',
      say: 'Four stockings… and five stockings!',
      count: { a: stockingPts(4), b: stockingPts(5) },
    },
    {
      id: 'comet',
      kind: 'expression',
      theme: 'emotions',
      hit: {
        type: 'poly',
        points: [
          [78, 322],
          [134, 318],
          [180, 356],
          [272, 370],
          [302, 410],
          [300, 478],
          [262, 512],
          [166, 512],
          [126, 476],
          [118, 420],
          [78, 392],
        ],
      },
      label: 'Sleepy Comet or happy Comet?',
      say: 'Comet is sleepy… and Comet is wide awake!',
    },
    {
      id: 'moon',
      kind: 'shape',
      theme: 'shapes',
      hit: { type: 'circle', cx: MOON[0], cy: MOON[1], r: 44 },
      label: 'Crescent moon and round moon',
      say: 'A thin crescent moon… and a big round moon!',
    },
    {
      id: 'cookies',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'ellipse', cx: PLATE[0], cy: PLATE[1] - 10, rx: 72, ry: 40 },
      label: '3 cookies and 4 cookies',
      say: 'Three cookies… and four cookies for Santa!',
      count: { a: cookiePts(3), b: cookiePts(4) },
    },
    // replay extras
    {
      id: 'sleigh',
      kind: 'add',
      theme: 'memory',
      hit: { type: 'rect', x: 44, y: 82, w: 118, h: 76 },
      label: "Santa's sleigh in the sky",
      say: "Look! Santa's sleigh is flying by!",
    },
    {
      id: 'topper',
      kind: 'shape',
      theme: 'shapes',
      hit: { type: 'circle', cx: TOPPER[0], cy: TOPPER[1], r: 42 },
      label: 'Star or heart on the tree?',
      say: 'A golden star… and a pink heart on top!',
    },
  ],
  draw(c) {
    let s = defs(
      xmasDefs(),
      radial('x5Hearth', [
        [0, '#FFE7B0', 0.75],
        [0.5, '#FFD1A0', 0.35],
        [1, '#FFC2A0', 0],
      ]),
      linear('x5Curtain', [
        [0, '#FFB3C4'],
        [1, '#F28CA4'],
      ], 0, 0, 1, 0),
      radial('x5TreeGlow', [
        [0, '#FFF3C8', 0.8],
        [0.5, '#FFE0EA', 0.4],
        [1, '#FFE0EA', 0],
      ]),
    );

    // the room, softly dimmed for night
    s += room(FLOOR);
    s += rect(0, 0, 800, FLOOR, 0, '#9C8FE0', { opacity: 0.14 });
    s += circle(TREE[0], 300, 210, url('x5TreeGlow'));
    s += stringLights(300, 26, 560, 22, 14, 10);

    // big night window with curtains
    let view = skyStars(23, 16, { x: WIN[0] - WIN[2] / 2 + 10, y: WIN[1] - WIN[3] / 2 + 8, w: WIN[2] - 20, h: 120 });
    view += path(`M${WIN[0] - 112} 238Q${WIN[0] - 60} 214 ${WIN[0] - 10} 232T${WIN[0] + 112} 226V262H${WIN[0] - 112}Z`, '#B7A9E8', { opacity: 0.8 });
    for (const [px, ph] of [
      [70, 34],
      [94, 46],
      [226, 40],
      [250, 30],
    ] as const)
      view += path(`M${px} ${244 - ph}L${px + ph * 0.32} 244H${px - ph * 0.32}Z`, '#8E98D6');
    view += rect(152, 222, 22, 18, 3, '#FFE7A6', stroke('#9C86DA', 2)) + path('M148 224L163 212L178 224Z', '#9C86DA');
    view += moon(MOON[0], MOON[1], MOON[2], c.on('moon'), '');
    if (c.on('sleigh')) view += flyingSleigh(SLEIGH[0], SLEIGH[1]);
    s += nightWindow(WIN[0], WIN[1], WIN[2], WIN[3], view);
    s += rect(14, 46, 292, 10, 5, X.woodDeep, stroke(darken(X.woodDeep, 0.3), 2.6)) + circle(14, 51, 8, X.gold, stroke(X.goldDeep, 2.4)) + circle(306, 51, 8, X.gold, stroke(X.goldDeep, 2.4));
    for (const side of [-1, 1] as const) {
      const x0 = side === -1 ? 22 : 298;
      const inner = side === -1 ? 52 : 268;
      const d = `M${x0} 52H${inner}Q${inner + side * -2} 150 ${inner - side * 6} 196Q${inner + side * 8} 250 ${inner} 300H${x0}Z`;
      s += path(d, url('x5Curtain'), stroke('#C9607D', 3));
      s += path(`M${(x0 + inner) / 2} 58V292`, 'none', { ...stroke('#FFFFFF', 3), opacity: 0.35 });
      s += path(`M${x0 - side * 2} 196Q${(x0 + inner) / 2} 206 ${inner + side * 2} 192`, 'none', stroke(X.gold, 6));
    }
    s += holly(160, 50, 0.9);

    // the decorated tree glowing in the corner
    s += xmasTree(TREE[0], TREE[1], TREE[2], {
      topper: c.pick('topper', 'star', 'heart'),
      topperColor: c.pick('topper', X.gold, '#FF8FB8'),
      lights: true,
      seed: 21,
      garland: X.gold,
      pot: X.red,
      ornaments: [
        [660, 372, X.red, 'ball', 13],
        [748, 366, X.blue, 'ball', 13],
        [700, 322, X.plum, 'heart', 12],
        [672, 262, X.gold, 'star', 12],
        [730, 270, X.red, 'ball', 11],
        [704, 206, X.blue, 'ball', 10],
        [628, 400, X.gold, 'bell', 12],
        [778, 398, '#FF9DC9', 'drop', 11],
      ],
    });
    s += present(614, 460, 52, 40, X.blue, X.gold, { pattern: 'dots' }) + present(768, 462, 56, 44, X.green, X.red, { pattern: 'stripes' });

    // wreath above the mantel
    s += wreath(400, 112, 44, { bow: X.red, berries: 6, lights: true });

    // fireplace, with a warm glow on the floor when it is lit
    const fireOn = !c.on('fire');
    if (fireOn) s += ellipse(FP[0], FP[1] + 8, 76, 26, url('x5Hearth'));
    s += fireplace(FP[0], FP[1], FP[2], FP[3], { fire: fireOn, mantel: X.wood });
    if (!fireOn) s += path(`M${FP[0] - 20} ${FP[1] - 26}Q${FP[0] - 28} ${FP[1] - 42} ${FP[0] - 18} ${FP[1] - 54}M${FP[0] + 10} ${FP[1] - 26}Q${FP[0] + 2} ${FP[1] - 46} ${FP[0] + 14} ${FP[1] - 62}`, 'none', { ...stroke('#E6E0F6', 4), opacity: 0.7 });

    // mantel: garland with lights, candles and the clock
    s += path(`M${FP[0] - 140} ${MANTEL_Y + 4}Q${FP[0] - 70} ${MANTEL_Y + 20} ${FP[0]} ${MANTEL_Y + 4}T${FP[0] + 140} ${MANTEL_Y + 4}`, 'none', stroke(X.greenLine, 13));
    s += path(`M${FP[0] - 140} ${MANTEL_Y + 4}Q${FP[0] - 70} ${MANTEL_Y + 20} ${FP[0]} ${MANTEL_Y + 4}T${FP[0] + 140} ${MANTEL_Y + 4}`, 'none', stroke(X.green, 8));
    for (const [hx, hy] of [
      [FP[0] - 140, MANTEL_Y + 2],
      [FP[0] + 140, MANTEL_Y + 2],
    ] as const)
      s += holly(hx, hy, 0.7);
    s += candle(FP[0] - 104, MANTEL_Y, 40, '#FFF3E8') + candle(FP[0] - 78, MANTEL_Y, 28, '#FFC2CB');
    s += candle(FP[0] + 104, MANTEL_Y, 40, '#FFF3E8') + candle(FP[0] + 78, MANTEL_Y, 28, '#C8F0D8');
    s += clock(FP[0], MANTEL_Y);
    s += present(FP[0] - 44, MANTEL_Y, 24, 18, X.plum, X.gold, { shadow: false, bow: true }) + present(FP[0] + 44, MANTEL_Y, 22, 20, '#8EC5FF', '#FFFFFF', { shadow: false });

    // the stockings
    const nst = c.pick('stockings', 4, 5);
    stockingXs(nst).forEach((sx, i) => {
      const [col, pat, cuff] = STOCK_COLS[i];
      s += stocking(sx, STOCK_Y, STOCK_S, col, { pattern: pat, cuff });
    });

    // cosy rug
    s += ellipse(400, 540, 300, 54, darken('#EC7A8D', 0.15), { opacity: 0.35 });
    s += ellipse(400, 534, 296, 52, url('xmRug'), stroke('#D2546A', 4));
    s += ellipse(400, 534, 262, 40, 'none', { ...stroke('#FFFFFF', 3), 'stroke-dasharray': '3 10', opacity: 0.8 });

    // cookies and milk for Santa (and a carrot for the reindeer)
    s += plate(PLATE[0], PLATE[1], 68);
    const nck = c.pick('cookies', 3, 4);
    cookieXs(nck).forEach((cx, i) => (s += cookie(cx, PLATE[1] - 12, 15, COOKIE_SHAPES[i], COOKIE_ICING[i])));
    s += lshadow(484, 552, 18, 4, 0.25) + milk(484, 552, 1.05);
    s += g(
      path('M0 0L36 -6Q40 0 36 6Z', '#FFB26B', stroke('#D9834A', 2.6)) + path('M12 -3V3M22 -4V4', 'none', stroke('#D9834A', 1.8)) + path('M36 -2L48 -10M36 2L48 6M36 0L50 -2', 'none', stroke(X.greenDeep, 3)),
      { transform: 'translate(310 560) rotate(-8)' },
    );

    // Ginger in a nightcap with cocoa (far left)
    s += ginger(80, 592, { s: 1.0, pose: 'hold', mood: 'happy', holding: mug(0, -46, 0.8, '#8EC5FF', { marsh: 2 }) });
    s += place(nightcap(0, -130, 27, '#8EC5FF', '#FFFFFF', 1), 80, 592, 1.0);

    // Comet snuggled in a quilt
    s += reindeer(COMET[0], COMET[1], { s: COMET[2], mood: c.pick('comet', 'sleepy', 'joy'), pose: 'hold', shadow: true });
    s += blanket(COMET[0], COMET[1] + 2, 168, 92, '#B79BFF', '#FFE0EC');
    s += circle(COMET[0] - 22, COMET[1] - 88, 10, '#7A5A46', stroke(darken('#7A5A46', 0.3), 2.6)) + circle(COMET[0] + 22, COMET[1] - 88, 10, '#7A5A46', stroke(darken('#7A5A46', 0.3), 2.6));
    if (!c.on('comet')) s += zzz(COMET[0] - 80, COMET[1] - 188);

    // Mochi curled on a cushion, Pip in pyjamas by the tree
    s += ellipse(560, 586, 92, 20, '#FFD66B', stroke(X.goldDeep, 3.5)) + ellipse(560, 580, 80, 12, '#FFE89A');
    s += pip(684, 594, { s: 0.98, pose: 'hold', mood: 'joy', scarf: X.green, flip: true, holding: mug(0, -44, 0.85, X.red, { marsh: 3 }) });
    s += place(nightcap(0, -142, 30, X.red, '#FFFFFF', 1), 684, 594, 0.98, true);
    s += mochi(560, 582, { s: 1.1, mood: 'sleepy', scarf: false });
    s += place(nightcap(-18, -108, 28, '#7ACFA0', '#FFFFFF', -1), 560, 582, 1.1);

    // foreground framing
    s += candyCane(774, 598, 74, { flip: true, stripe: X.green });
    s += sparkle(330, 470, 6, '#FFF8D8') + sparkle(480, 470, 5, '#FFF8D8') + sparkle(620, 520, 6, '#FFF8D8');
    return s;
  },
  sticker: {
    id: 'st-xm-5',
    name: 'Snuggly Comet',
    draw: () =>
      defs(xmasDefs()) +
      circle(100, 112, 92, url('xmWarm'), { opacity: 0.7 }) +
      reindeer(100, 186, { s: 0.86, pose: 'hold', mood: 'sleepy', shadow: false }) +
      blanket(100, 188, 112, 62, '#B79BFF', '#FFE0EC') +
      circle(86, 128, 7, '#7A5A46') +
      circle(114, 128, 7, '#7A5A46') +
      zzz(184, 102) +
      stocking(30, 120, 0.5, X.red, { pattern: 'stripes' }) +
      sparkle(172, 120, 8, '#FFF3C8'),
  },
};
