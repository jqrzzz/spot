/**
 * Level 1 — Trimming the Christmas Tree.
 * A cosy living room on Christmas Eve: the big tree stands on a rosy rug, Comet and Ginger hang
 * the last ornaments, Santa brings a box of baubles and Pip has a present ready. Snow falls
 * outside the window. The first and easiest picture of Jingle Bell Village — big, bold changes.
 */
import type { Level, Point } from '../../core/types.ts';
import { darken, defs, ellipse, g, lighten, path, rect, shine, sparkle, stroke, url } from '../../art/kit.ts';
import { ginger, pip, reindeer, santa } from './characters.ts';
import {
  X,
  fallingSnow,
  farPine,
  fireplace,
  holly,
  lshadow,
  moon,
  nightWindow,
  ornament,
  present,
  room,
  snowman,
  stocking,
  stringLights,
  wreath,
  xmasDefs,
  xmasTree,
} from './props.ts';

const FLOOR = 430;
/** The tree: centre x, base y, height. */
const TREE: [number, number, number] = [400, 522, 420];
/** Counted red baubles on the middle branch (3 in one picture, 4 in the other). */
const BALLS_A: Point[] = [
  [348, 366],
  [400, 374],
  [452, 366],
];
const BALLS_B: Point[] = [
  [334, 362],
  [378, 372],
  [422, 372],
  [466, 362],
];
/** Window with the snowy night view. */
const WIN = { cx: 122, cy: 206, w: 164, h: 196 };

/** An open cardboard box full of shiny baubles, drawn in local coords around (0, 0) = box bottom centre. */
function baubleBox(): string {
  const box = '#F3C79A';
  const bl = darken(box, 0.38);
  let a = '';
  // baubles peeking out
  a += ornament(-18, -50, 11, X.blue) + ornament(4, -56, 12, X.gold, 'star') + ornament(22, -48, 10, '#FF9DC9');
  a += rect(-36, -42, 72, 42, 5, box, stroke(bl, 3.4));
  a += path('M-36 -42L-48 -56L-30 -56L-20 -42Z', lighten(box, 0.2), stroke(bl, 3)) + path('M36 -42L48 -56L30 -56L20 -42Z', lighten(box, 0.2), stroke(bl, 3));
  a += rect(-36, -26, 72, 9, 2, X.red, stroke(X.redDeep, 2));
  a += shine(-24, -34, 6, 3.5);
  return a;
}

/** A little ornament dangling from a paw on a short string. */
function dangling(x: number, y: number, color: string, shape: 'ball' | 'star' | 'heart' = 'ball'): string {
  return path(`M${x} ${y}V${y + 12}`, 'none', stroke(X.goldDeep, 2.4)) + ornament(x, y + 26, 13, color, shape);
}

export const level1: Level = {
  id: 'xm-1',
  title: 'Trimming the Christmas Tree',
  findCount: 3,
  differences: [
    {
      id: 'topper',
      kind: 'shape',
      theme: 'shapes',
      hit: { type: 'circle', cx: 400, cy: 90, r: 58 },
      label: 'Star or heart on top?',
      say: 'A shiny star… and a pink heart on top of the tree!',
    },
    {
      id: 'present',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'rect', x: 432, y: 488, w: 100, h: 86 },
      label: 'Blue present and pink present',
      say: 'A blue present… and a pink present!',
    },
    {
      id: 'balls',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 310, y: 340, w: 180, h: 58 },
      label: '3 red balls and 4 red balls',
      say: 'Three red balls… and four red balls!',
      count: { a: BALLS_A, b: BALLS_B },
    },
    // replay extras
    {
      id: 'lights',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'rect', x: 22, y: 20, w: 266, h: 64 },
      label: 'Lights on and lights off',
      say: 'Twinkle twinkle! These lights are on… and off.',
    },
    {
      id: 'snowman',
      kind: 'add',
      theme: 'seasons',
      hit: { type: 'rect', x: 46, y: 196, w: 96, h: 104 },
      label: 'Snowman and no snowman',
      say: 'Peekaboo! A snowman is waving outside.',
    },
  ],
  draw(c) {
    let s = defs(
      xmasDefs(),
      `<clipPath id="x1win"><rect x="${WIN.cx - WIN.w / 2}" y="${WIN.cy - WIN.h / 2}" width="${WIN.w}" height="${WIN.h}" rx="12"/></clipPath>`,
      `<radialGradient id="x1treeGlow"><stop offset="0" stop-color="#FFF3C8" stop-opacity="0.85"/><stop offset="0.5" stop-color="#FFE0E6" stop-opacity="0.4"/><stop offset="1" stop-color="#FFE0E6" stop-opacity="0"/></radialGradient>`,
    );

    // ---- the room
    s += room(FLOOR);

    // ---- window with a snowy night outside
    const wx0 = WIN.cx - WIN.w / 2;
    const wy0 = WIN.cy - WIN.h / 2;
    let view = moon(wx0 + 118, wy0 + 40, 18, false, '');
    view += farPine(wx0 + 22, wy0 + WIN.h - 16, 60, '#8C96D6', '#EEEAFF') + farPine(wx0 + 142, wy0 + WIN.h - 18, 74, '#8C96D6', '#EEEAFF');
    if (c.on('snowman')) view += snowman(wx0 + 42, wy0 + WIN.h - 12, 0.36, { buttons: 3, hat: X.red, scarf: X.green, mood: 'joy' });
    view += fallingSnow(31, 9, { x: wx0 + 6, y: wy0 + 6, w: WIN.w - 12, h: WIN.h - 50 }, { opacity: 0.9 });
    s += nightWindow(WIN.cx, WIN.cy, WIN.w, WIN.h, g(view, { 'clip-path': url('x1win') }));
    s += holly(WIN.cx, wy0 - 4, 1.1);

    // ---- twinkle lights along the top of the wall
    s += stringLights(30, 32, 282, 32, 12, 9, X.baubles, { lit: !c.on('lights'), bulb: 8 });
    s += stringLights(518, 32, 770, 32, 12, 9, X.baubles, { bulb: 8 });

    // ---- fireplace with stockings and a wreath (right)
    s += wreath(690, 140, 40, { bow: X.red });
    s += fireplace(690, FLOOR + 4, 176, 166);
    s += stocking(642, 284, 0.62, X.red, { pattern: 'stripes' }) + stocking(704, 284, 0.62, X.green, { pattern: 'dots' });

    // ---- rug and the big tree
    s += ellipse(400, 548, 300, 44, url('xmRug')) + ellipse(400, 548, 300, 44, 'none', { ...stroke('#FFFFFF', 4), 'stroke-dasharray': '2 12', opacity: 0.8 });
    s += ellipse(400, 290, 250, 250, url('x1treeGlow'));
    const [tx, tb, th] = TREE;
    s += xmasTree(tx, tb, th, {
      topper: c.pick('topper', 'star', 'heart'),
      topperColor: c.pick('topper', X.gold, X.red),
      lights: true,
      seed: 7,
      garland: X.gold,
      pot: X.red,
      ornaments: [
        // top tier
        [384, 178, X.blue, 'ball', 11],
        [420, 206, '#FF9DC9', 'drop', 11],
        // upper tier
        [362, 286, X.gold, 'bell', 13],
        [438, 280, X.plum, 'heart', 13],
        [400, 248, X.green, 'ball', 10],
        // bottom tier
        [338, 450, X.plum, 'ball', 13],
        [386, 458, X.gold, 'star', 13],
        [434, 456, X.blue, 'ball', 13],
        [474, 444, X.green, 'heart', 12],
      ],
    });
    for (const [bx, by] of c.pick('balls', BALLS_A, BALLS_B)) s += ornament(bx, by, 15, X.red, 'ball');

    // ---- presents under the tree
    s += present(320, 556, 70, 50, X.green, X.red, { pattern: 'dots' });
    s += present(398, 568, 56, 38, X.gold, X.plum, { pattern: 'stars' });
    s += present(482, 566, 78, 62, c.pick('present', X.blue, '#FF9DC9'), c.pick('present', X.gold, '#FFFFFF'), { pattern: 'stripes' });

    // ---- Comet (left) hangs a blue bauble
    s += reindeer(214, 572, { s: 1.28, pose: 'wave', mood: 'joy', look: 1, collar: X.red });
    s += dangling(291, 430, X.blue);

    // ---- Ginger (right) hangs a golden star
    s += ginger(588, 576, { s: 1.28, pose: 'wave', mood: 'joy', look: -1, flip: true });
    s += dangling(509, 434, X.gold, 'star');

    // ---- Pip (far left) with a present
    s += pip(84, 590, { s: 0.92, pose: 'hold', mood: 'happy', scarf: X.red, hat: X.green, holding: present(0, -26, 40, 32, '#FF9DC9', X.gold, { shadow: false }) });

    // ---- Santa (far right) with a box of baubles
    s += lshadow(712, 590, 64, 10, 0.2);
    s += santa(714, 588, { s: 0.92, pose: 'hold', mood: 'happy', look: -1, holding: g(baubleBox(), { transform: 'translate(0 -14)' }) });

    // ---- warm sparkles in the air
    s += g(
      [
        [250, 120],
        [560, 118],
        [300, 230],
        [520, 250],
        [470, 150],
      ]
        .map(([x, y], i) => sparkle(x, y, 6 + (i % 2) * 3, '#FFFFFF', 0.9))
        .join(''),
    );
    return s;
  },
  sticker: {
    id: 'st-xm-1',
    name: 'Twinkle Tree',
    draw: () =>
      defs(xmasDefs()) +
      xmasTree(100, 190, 156, {
        topper: 'star',
        pot: X.red,
        garland: X.gold,
        lights: true,
        seed: 3,
        shadow: false,
        ornaments: [
          [74, 160, X.red, 'ball', 9],
          [126, 156, X.blue, 'ball', 9],
          [100, 126, X.plum, 'heart', 8],
          [86, 98, X.gold, 'star', 8],
          [112, 76, X.red, 'ball', 7],
        ],
      }) +
      present(42, 192, 36, 28, X.blue, X.gold, { shadow: false }) +
      present(160, 192, 34, 32, '#FF9DC9', '#FFFFFF', { shadow: false }) +
      sparkle(36, 60, 9) +
      sparkle(166, 92, 8),
  },
};
