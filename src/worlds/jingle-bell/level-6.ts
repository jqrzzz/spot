/**
 * Level 6 — Christmas Morning Surprise.
 * The grand finale: a sunny Christmas morning in the village square. Everyone gathers by the
 * giant lit tree to open presents and share them. Comet gives Ginger a gift, Pip unwraps a
 * teddy, Pebble shows off a new bobble hat, Sprout hands out parcels, the snow-friend wears a
 * new scarf and Santa waves goodbye from his sleigh. Kindness theme: giving and sharing.
 */
import type { Level, Point } from '../../core/types.ts';
import { P, circle, darken, defs, ellipse, face, g, lighten, linear, n, path, range, rect, rng, shine, sparkle, star, stroke, url } from '../../art/kit.ts';
import { bunny, chick, elf, ginger, pebble, pip, reindeer, santa, snowFinch } from './characters.ts';
import { F, X, bow, candyCane, fallingSnow, farPine, glow, holly, lightsHouse, mountains, present, snowBank, snowman, stringLights, xmasDefs, xmasTree } from './props.ts';
import { sun } from '../frostlight/props.ts';

/* the big tree */
const TREE: [number, number, number] = [400, 446, 340];

/* presents under the tree: three on the snow, the fourth stacked on top in picture b */
const GIFTS: Array<[number, number, number, number, string, string, 'dots' | 'stripes' | 'stars' | 'none']> = [
  [342, 492, 58, 44, X.blue, X.gold, 'dots'],
  [402, 496, 52, 54, '#FF9DC9', '#FFFFFF', 'stripes'],
  [462, 492, 60, 42, X.green, X.red, 'stars'],
];
const GIFT4: [number, number, number, number, string, string] = [402, 434, 40, 30, X.gold, X.red];
const giftPts = (k: number): Point[] => {
  const pts: Point[] = GIFTS.map(([x, b, , h]) => [x, b - h / 2] as Point);
  if (k === 4) pts.push([GIFT4[0], GIFT4[1] - GIFT4[3] / 2]);
  return pts;
};

/* characters */
const GINGER: [number, number, number] = [118, 588, 1.14];
const COMET: [number, number, number] = [256, 590, 1.05];
const PIP: [number, number, number] = [594, 590, 1.05];
const PEBBLE: [number, number, number] = [716, 590, 1.0];
const TOY_Y = 540;
const SUN: [number, number, number] = [688, 166, 58];
const SNOWMAN: [number, number, number] = [646, 398, 0.7];
const HOUSE_L: [number, number, number] = [92, 352, 0.7];

/* ------------------------------------------------------------------ local helpers */

/** A cuddly teddy bear centred on (x, y), about 56 tall at s = 1. */
function teddy(x: number, y: number, s = 1): string {
  const fur = '#D9A77E';
  const L = '#9C6A4C';
  let a = '';
  a += ellipse(-15, 22, 10, 8, fur, stroke(L, 3)) + ellipse(15, 22, 10, 8, fur, stroke(L, 3));
  a += ellipse(-15, 23, 5, 4, '#FFE6CF');
  a += ellipse(15, 23, 5, 4, '#FFE6CF');
  a += ellipse(0, 10, 19, 17, fur, stroke(L, 3.4)) + ellipse(0, 12, 10, 9, '#FFE6CF');
  a += circle(-17, -24, 8, fur, stroke(L, 3)) + circle(17, -24, 8, fur, stroke(L, 3));
  a += circle(-17, -24, 4, '#FFC2C8') + circle(17, -24, 4, '#FFC2C8');
  a += circle(0, -12, 20, fur, stroke(L, 3.4));
  a += ellipse(0, -5, 9, 7, '#FFE6CF');
  a += face({ x: 0, y: -14, s: 0.5, mood: 'happy', gap: 14, blush: '#FF9DB0' });
  a += ellipse(0, -8, 3.4, 2.4, P.ink);
  a += shine(-9, -22, 5, 3, -25, 0.5);
  a += bow(0, 4, 0.42, X.red);
  return g(a, { transform: `translate(${n(x)} ${n(y)}) scale(${n(s)})` });
}

/** A present held out in two hooves/paws, standing on (x, base). */
function heldGift(x: number, base: number, color: string, hand: string, line: string): string {
  return present(x, base, 54, 42, color, '#FFFFFF', { pattern: 'dots', shadow: false }) + circle(x - 28, base - 22, 8, hand, stroke(line, 3)) + circle(x + 28, base - 22, 8, hand, stroke(line, 3));
}

/** A bouncy striped toy ball centred on (x, y), radius r. */
function toyBall(x: number, y: number, r: number): string {
  return (
    circle(x, y, r, '#FFFFFF', stroke('#6E8FD8', 3.4)) +
    path(`M${n(x - r)} ${n(y)}Q${n(x)} ${n(y - r * 0.55)} ${n(x + r)} ${n(y)}Q${n(x)} ${n(y + r * 0.55)} ${n(x - r)} ${n(y)}Z`, '#8EC5FF', stroke('#6E8FD8', 2.6)) +
    path(`M${n(x)} ${n(y - r)}Q${n(x - r * 0.5)} ${n(y)} ${n(x)} ${n(y + r)}`, 'none', stroke(X.red, 5)) +
    path(`M${n(x)} ${n(y - r)}Q${n(x + r * 0.5)} ${n(y)} ${n(x)} ${n(y + r)}`, 'none', stroke(X.gold, 5)) +
    star(x, y, r * 0.22, '#FFFFFF', { outline: '#6E8FD8', width: 2 }) +
    shine(x - r * 0.45, y - r * 0.45, r * 0.24, r * 0.14)
  );
}

/** Curly ribbon streamer (confetti) from (x, y). */
function streamer(x: number, y: number, len: number, color: string, rot: number): string {
  const d = `M0 0q${len * 0.25} ${-len * 0.18} ${len * 0.5} 0t${len * 0.5} 0`;
  return path(d, 'none', { ...stroke(color, 4), transform: `translate(${n(x)} ${n(y)}) rotate(${n(rot)})` });
}

/** Confetti pieces and curly streamers scattered over boxes (deterministic). */
type Box = { x: number; y: number; w: number; h: number };
const inBox = (x: number, y: number, b: Box): boolean => x > b.x && x < b.x + b.w && y > b.y && y < b.y + b.h;

function confetti(seed: number, count: number, boxes: Box[], avoid: Box[] = []): string {
  const r = rng(seed);
  const cols = ['#FF9DC4', '#8FC0F6', '#FFE07A', '#9EF2D6', '#C6B3FF', '#F47C8C'];
  let out = '';
  for (const i of range(count)) {
    const b = boxes[i % boxes.length];
    const x = b.x + r() * b.w;
    const y = b.y + r() * b.h;
    const col = cols[Math.floor(r() * cols.length)];
    const rot = Math.floor(r() * 180);
    const kind = r();
    if (avoid.some((a) => inBox(x, y, a))) continue;
    if (kind < 0.18) out += streamer(x, y, 22, col, rot);
    else if (kind < 0.4) out += circle(x, y, 3.2, col);
    else out += rect(x - 4.5, y - 2.2, 9, 4.4, 1.5, col, { transform: `rotate(${rot} ${n(x)} ${n(y)})` });
  }
  return g(out);
}

/** Santa in his flying sleigh, waving goodbye (no ground shadow: it is up in the sky). */
function skySleigh(x: number, y: number): string {
  const ln = darken(X.red, 0.34);
  const k = 0.5;
  const runner = 'M-100 -4H90Q118 -4 118 -26Q118 -40 104 -40';
  let a = santa(-16, -24, { s: 0.42, pose: 'wave', mood: 'joy', shadow: false, flip: true });
  a += present(-40, -24, 22, 18, X.blue, X.gold, { shadow: false });
  let b = path(runner, 'none', stroke(X.goldDeep, 10)) + path(runner, 'none', stroke(X.gold, 5)) + path('M-70 -4V-24M50 -4V-24', 'none', stroke(X.goldDeep, 6));
  b += path('M-108 -110Q-120 -110 -116 -96L-100 -32Q-96 -22 -84 -22H74Q96 -22 100 -44L104 -70Q106 -84 92 -82L40 -76Q24 -74 20 -90L14 -104Q10 -116 -4 -116Z', X.red, stroke(ln, 4.5));
  b += path('M-96 -40H74Q88 -40 92 -56', 'none', stroke(X.gold, 6)) + path('M-104 -96Q-60 -84 0 -104', 'none', stroke(lighten(X.red, 0.4), 4));
  b += path('M-60 -60c8 -14 22 -14 26 0c4 -14 18 -14 26 0', 'none', stroke(X.gold, 4)) + shine(-80, -84, 10, 5);
  a += g(b, { transform: `scale(${k})` });
  return g(a, { transform: `translate(${x} ${y}) rotate(-6)` });
}

/** Rolling snowy hills with rooftops peeking in the distance. */
function farHills(): string {
  let s = path('M0 300Q120 262 250 284T520 276T800 286V380H0Z', '#E2DCF8');
  s += path('M0 300Q120 262 250 284T520 276T800 286', 'none', { ...stroke('#C9C1EE', 3), opacity: 0.7 });
  for (const [x, h] of [
    [26, 44],
    [176, 40],
    [236, 52],
    [566, 46],
    [598, 36],
    [776, 48],
  ] as const)
    s += farPine(x, 292, h, '#9FB6DE', '#F6F4FF');
  return s;
}

/* ------------------------------------------------------------------ the level */

export const level6: Level = {
  id: 'xm-6',
  title: 'Christmas Morning Surprise',
  findCount: 5,
  differences: [
    {
      id: 'topper',
      kind: 'shape',
      theme: 'shapes',
      hit: { type: 'circle', cx: 400, cy: 92, r: 52 },
      label: 'Star or bow on top?',
      say: 'A shiny star… and a big red bow!',
    },
    {
      id: 'teddy',
      kind: 'shape',
      theme: 'matching',
      hit: { type: 'ellipse', cx: PIP[0], cy: 540, rx: 42, ry: 44 },
      label: 'Teddy or ball?',
      say: 'Pip unwrapped a cuddly teddy… and a bouncy ball!',
    },
    {
      id: 'presents',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 314, y: 372, w: 182, h: 128 },
      label: '3 presents and 4 presents',
      say: 'Three presents… and four presents!',
      count: { a: giftPts(3), b: giftPts(4) },
    },
    {
      id: 'sun',
      kind: 'expression',
      theme: 'emotions',
      hit: { type: 'circle', cx: SUN[0], cy: SUN[1], r: 50 },
      label: 'Happy sun or surprised sun?',
      say: 'The sun is laughing… and then says Wow, presents!',
    },
    {
      id: 'scarf',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'ellipse', cx: 652, cy: 326, rx: 44, ry: 38 },
      label: 'Green scarf and pink scarf',
      say: "The snow-friend's new scarf is green… and pink!",
    },
    // replay extras
    {
      id: 'bird',
      kind: 'add',
      theme: 'nature',
      hit: { type: 'circle', cx: HOUSE_L[0], cy: 206, r: 36 },
      label: 'A little bird on the roof',
      say: 'A little bird came to say Merry Christmas!',
    },
    {
      id: 'gift',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'rect', x: 210, y: 494, w: 92, h: 90 },
      label: 'Red gift and purple gift',
      say: 'Comet shares a red present… and a purple one!',
    },
  ],
  draw(c) {
    let s = defs(
      xmasDefs(),
      linear('x6sky', [
        [0, '#A9D8FF'],
        [0.45, '#CFE6FF'],
        [0.75, '#FFE6EC'],
        [1, '#FFF1DA'],
      ]),
      linear('x6square', [
        [0, '#FFFFFF'],
        [0.55, '#F6F2FF'],
        [1, '#E6DFF8'],
      ]),
    );
    s += rect(0, 0, 800, 600, 0, url('x6sky'));

    // morning sun peeking over the snowy mountains
    s += sun(SUN[0], SUN[1], SUN[2], false) + face({ x: SUN[0], y: SUN[1] - 10, s: 1.6, mood: c.pick('sun', 'joy', 'surprised'), gap: 15, blush: '#FF9F8F' });
    s += mountains(
      [
        [520, 210, 130],
        [640, 196, 120],
        [786, 214, 110],
        [80, 214, 130],
        [250, 226, 120],
      ],
      300,
      '#CBC8F0',
      '#FFFFFF',
    );
    s += farHills();

    // Santa waves goodbye from his sleigh
    s += path('M128 150Q170 168 212 160', 'none', { ...stroke('#FFFFFF', 3), 'stroke-dasharray': '2 10', opacity: 0.9 });
    s += skySleigh(268, 156);
    s += sparkle(120, 140, 7) + sparkle(338, 120, 6) + sparkle(160, 96, 5, '#FFF3C8');

    // village houses with snowy rooftops
    s += lightsHouse(HOUSE_L[0], HOUSE_L[1], HOUSE_L[2], { wall: '#FFD3C2', roof: '#B7A3F0' });
    s += lightsHouse(734, 352, 0.68, { wall: '#C9EEDC', roof: X.red, door: '#B79BFF' });
    if (c.on('bird')) s += snowFinch(HOUSE_L[0] + 2, HOUSE_L[1] - 168 * HOUSE_L[2] + 4, 1.05, { color: '#FF9DB0', belly: '#FFE6CF', mood: 'joy', hat: X.red });

    // the snowy square
    s += path('M0 352Q200 330 400 344T800 340V600H0Z', url('x6square')) + path('M0 352Q200 330 400 344T800 340', 'none', { ...stroke(F.snowLine, 3.5), opacity: 0.6 });
    s += ellipse(400, 470, 250, 46, url('fkGlow'), { opacity: 0.45 });

    // string lights across the square
    s += stringLights(10, 214, 268, 250, 14, 10);
    s += stringLights(532, 250, 790, 214, 14, 10);

    // Sprout the elf brings more parcels (left, behind)
    s += elf(206, 404, { s: 0.74, pose: 'hold', mood: 'joy', holding: present(0, -26, 36, 28, X.plum, X.gold, { shadow: false }) });

    // the giant tree
    s += circle(TREE[0], 280, 220, url('xmRedGlow'), { opacity: 0.6 });
    s += xmasTree(TREE[0], TREE[1], TREE[2], {
      topper: c.pick('topper', 'star', 'bow'),
      topperColor: c.pick('topper', X.gold, X.red),
      lights: true,
      seed: 21,
      garland: X.gold,
      snowy: true,
      pot: false,
      ornaments: [
        [352, 386, X.red, 'ball', 13],
        [452, 380, X.blue, 'ball', 13],
        [404, 330, X.plum, 'heart', 12],
        [366, 280, X.gold, 'star', 12],
        [436, 276, X.red, 'ball', 11],
        [400, 214, '#FF9DC9', 'ball', 10],
        [312, 410, X.gold, 'bell', 12],
        [490, 406, '#FF9DC9', 'drop', 11],
        [378, 168, X.blue, 'ball', 8],
      ],
    });

    // snow-friend with a brand new scarf (right, behind)
    s += snowman(SNOWMAN[0], SNOWMAN[1], SNOWMAN[2], { buttons: 3, hat: '#8EC5FF', scarf: c.pick('scarf', X.green, '#FF8FB8'), mood: 'joy', mitten: X.red });

    // presents under the tree
    for (const [x, b, w, h, col, rib, pat] of GIFTS) s += present(x, b, w, h, col, rib, { pattern: pat });
    if (c.on('presents')) s += present(GIFT4[0], GIFT4[1], GIFT4[2], GIFT4[3], GIFT4[4], GIFT4[5], { pattern: 'none', shadow: false });

    // little helpers in front of the presents
    s += bunny(364, 588, 0.92, { mood: 'joy', scarf: '#FFB0CF' });
    s += chick(446, 586, 0.95, { mood: 'joy', hat: X.red });
    s += candyCane(404, 592, 70, { stripe: X.green });

    // Ginger receives a present from Comet
    s += ginger(GINGER[0], GINGER[1], { s: GINGER[2], pose: 'cheer', mood: 'joy', bowTie: X.green });
    s += reindeer(COMET[0], COMET[1], { s: COMET[2], pose: 'hold', mood: 'joy', look: -1, collar: X.green });
    s += heldGift(COMET[0], COMET[1] - 18, c.pick('gift', X.red, X.plum), '#7A5A46', '#5A4034');

    // Pip unwraps her present, Pebble shows off a new bobble hat
    s += pip(PIP[0], PIP[1], { s: PIP[2], pose: 'hold', mood: 'joy', scarf: X.red, flip: true });
    s += c.pick('teddy', teddy(PIP[0], TOY_Y, 1.22), toyBall(PIP[0], TOY_Y, 32));
    s += circle(PIP[0] - 30, TOY_Y + 6, 8, '#FFE2CC', stroke('#C9806A', 3)) + circle(PIP[0] + 30, TOY_Y + 6, 8, '#FFE2CC', stroke('#C9806A', 3));
    s += pebble(PEBBLE[0], PEBBLE[1], { s: PEBBLE[2], pose: 'wave', mood: 'joy', hat: '#FF9DC9', hatStripe: '#FFFFFF', scarf: '#8EC5FF' });

    // foreground framing
    s += snowBank([
      [-6, 606, 46],
      [806, 606, 40],
    ]);
    s += holly(30, 560, 1.0, -10) + holly(778, 562, 1.0, 12);

    // confetti and ribbons everywhere
    s += confetti(
      66,
      70,
      [
        { x: 24, y: 20, w: 320, h: 170 },
        { x: 460, y: 16, w: 300, h: 70 },
        { x: 20, y: 360, w: 760, h: 60 },
      ],
      [
        { x: 160, y: 60, w: 190, h: 120 },
        { x: 150, y: 290, w: 120, h: 130 },
        { x: 290, y: 340, w: 230, h: 90 },
        { x: 590, y: 200, w: 120, h: 220 },
        { x: 210, y: 380, w: 100, h: 60 },
      ],
    );
    s += fallingSnow(83, 14, { x: 20, y: 20, w: 760, h: 300 }, { big: 3, opacity: 0.75 });
    return s;
  },
  sticker: {
    id: 'st-xm-6',
    name: 'Teddy Surprise Pip',
    draw: () => defs(xmasDefs()) + glow(100, 104, 96, 'fkGlow', 0.8) + pip(104, 190, { s: 1.0, pose: 'hold', mood: 'joy', scarf: X.red }) + teddy(104, 142, 1.2) + circle(76, 148, 8, '#FFE2CC', stroke('#C9806A', 3)) + circle(132, 148, 8, '#FFE2CC', stroke('#C9806A', 3)) + sparkle(34, 56, 9) + sparkle(168, 70, 8) + sparkle(160, 150, 6, '#FFF3C8'),
  },
};
