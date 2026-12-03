/**
 * Level 7 — Tree-Frog Pond Concert.
 * Dusk on the jungle pond. Pepper stands on the giant lily-pad stage and leads a choir of
 * colourful tree frogs singing from lily pads and a mossy log, while a string of lanterns
 * glows overhead and the first fireflies blink on. The audience is all ears: Mango and a
 * parrot on a branch, Snooze dangling above, Zip hovering by the heliconia, Bongo (with a
 * little bird on his head and a jar of fireflies) and Luna on the banks, and a curious fish
 * peeking out of the water.
 * Practises shapes (moon), counting (frogs, lanterns), colours, emotions and left & right.
 */
import type { Level, Point } from '../../core/types.ts';
import { circle, darken, defs, ellipse, face, heart, lighten, linear, n, path, radial, rect, shine, sparkle, stroke, url } from '../../art/kit.ts';
import { bongo, luna, mango, parrot, pepper, snooze, zip } from './characters.ts';
import {
  J,
  blossom,
  branch,
  branchPoint,
  bromeliad,
  farCanopy,
  firefly,
  fireflyJar,
  forestFloor,
  grassTuft,
  heliconia,
  jshadow,
  jungleDefs,
  jungleSky,
  jungleTree,
  lantern,
  lilyPad,
  log,
  mist,
  moon,
  mountains,
  mushrooms,
  place,
  sagPoint,
  softGlow,
  waterLily,
} from './props.ts';

/* ------------------------------------------------------------------ layout */

/** The pond: centre and radii. */
const POND: [number, number, number, number] = [400, 452, 368, 116];

const MOON: [number, number, number] = [520, 70, 28];

/** Left branch (Mango's perch) and right branch (Snooze's bar). */
const LB: [number, number, number, number] = [-10, 214, 256, 204];
const LB_THICK = 24;
const RB: [number, number, number, number] = [812, 134, 610, 150];
const RB_THICK = 22;
/** Snooze hangs at this point along the right branch (t), and further out in the changed picture. */
const SNOOZE_T: [number, number] = [0.554, 0.792];
const SNOOZE_S = 0.6;

/** The lantern string across the top: ends, sag, and lantern slots (t along the string). */
const STRING: [number, number, number, number, number] = [240, 200, 600, 160, 26];
const LANTERN_COLS = [J.coral, J.lemon, J.orchid, J.teal, J.mango, J.lilac];
const lanternTs = (count: number): number[] => Array.from({ length: count }, (_, i) => 0.1 + (0.8 * i) / (count - 1));
const LANTERN_S = 0.56;
const LANTERN_CORD = 8;

/** The mossy log at the back of the pond, and the choir frogs sitting on it. */
const LOG: [number, number, number] = [238, 388, 180];
const LOG_TOP = LOG[1] - 50;
const LOG_FROGS: Array<[number, string]> = [
  [174, '#FFE38A'],
  [218, '#9FD3FF'],
  [262, '#FF9FD0'],
  [306, '#8FE0C8'],
];
const LOG_FROG_S = 0.34;

/** Pepper on the big lily-pad stage. */
const PEP: [number, number, number] = [400, 452, 0.86];

/** Choir frogs on lily pads: [x, y (frog ground), s, pad r]. */
const FROG_BR: [number, number, number, number] = [614, 398, 0.38, 40];
const FROG_FL: [number, number, number, number] = [246, 514, 0.46, 50];
const FROG_FR: [number, number, number, number] = [570, 518, 0.46, 50];

/** The big water lily at the front. */
const LILY: [number, number] = [452, 540];

/** Audience. */
const BONGO: [number, number, number] = [98, 592, 0.72];
const LUNA: [number, number, number] = [712, 596, 0.66];
const ZIP: [number, number, number] = [738, 330, 0.62];

/* ------------------------------------------------------------------ local helpers */

/** A clump of reeds with cattail heads on (x, base). ≈ 70 wide × 165 tall at s = 1. */
function reeds(x: number, base: number, s: number, o: { heads?: number; flip?: boolean } = {}): string {
  const leaf = '#9AD08A';
  const ll = darken(leaf, 0.45);
  let a = jshadow(0, 0, 30, 5);
  const heads: Array<[number, number]> = [
    [-6, -150],
    [12, -128],
    [-22, -112],
  ];
  for (const [hx, hy] of heads.slice(0, o.heads ?? 3)) {
    const d = `M${n(hx * 0.3)} 0Q${n(hx * 0.7)} ${n(hy * 0.5)} ${hx} ${hy + 20}`;
    a += path(d, 'none', stroke(ll, 6)) + path(d, 'none', stroke('#B9E09A', 2.6));
    a += path(`M${hx} ${hy - 4}V${hy - 16}`, 'none', stroke(ll, 2.6));
    a += rect(hx - 7, hy - 6, 14, 32, 7, '#CF9670', stroke('#7D4E36', 2.8)) + shine(hx - 2.5, hy + 4, 2, 7, 0, 0.45);
  }
  const blades: Array<[number, number, number]> = [
    [-16, -118, -18],
    [14, -100, 16],
    [-2, -132, 4],
    [26, -70, 26],
    [-28, -74, -28],
  ];
  for (const [bx, h, lean] of blades) {
    const d = `M${bx - 4} 0Q${n(bx + lean * 0.25)} ${n(h * 0.55)} ${bx + lean} ${h}Q${n(bx + 3 + lean * 0.35)} ${n(h * 0.5)} ${bx + 4} 0Z`;
    a += path(d, leaf, stroke(ll, 2.6));
  }
  return place(a, x, base, s, !!o.flip);
}

/**
 * A flat lily pad centred on (x, y) with its notch facing the viewer (r = half-width). Drawn here
 * so the pad sits exactly under whatever stands on it.
 */
function pad(x: number, y: number, r: number, o: { color?: string; flower?: string | false } = {}): string {
  const color = o.color ?? '#8FD89A';
  const ln = darken(color, 0.42);
  const ry = r * 0.38;
  const at = (deg: number, k = 1): [number, number] => [Math.cos((deg * Math.PI) / 180) * r * k, Math.sin((deg * Math.PI) / 180) * ry * k];
  const [ax, ay] = at(66);
  const [bx, by] = at(98);
  let a = ellipse(0, 4, r * 1.04, ry * 1.1, '#FFFFFF', { opacity: 0.35 });
  a += path(`M0 2L${n(ax)} ${n(ay)}A${n(r)} ${n(ry)} 0 1 0 ${n(bx)} ${n(by)}Z`, color, stroke(ln, 3.2));
  let veins = '';
  for (let i = 0; i < 8; i++) {
    const [vx, vy] = at(124 + i * 37, 0.86);
    veins += `M0 0L${n(vx)} ${n(vy)}`;
  }
  a += path(veins, 'none', { ...stroke(lighten(color, 0.35), 2), opacity: 0.8 });
  a += ellipse(-r * 0.42, -ry * 0.36, r * 0.22, ry * 0.2, '#FFFFFF', { opacity: 0.4 });
  if (o.flower) a += waterLily(-r * 0.3, -ry * 0.2, Math.max(0.5, r / 70), o.flower);
  return place(a, x, y);
}

/** A pastel music note centred near (x, y): a single quaver or a beamed pair. ≈ 20 × 34 at s = 1. */
function note(x: number, y: number, s: number, color: string, double = false, rot = 0): string {
  const ln = darken(color, 0.42);
  const head = (hx: number, hy: number): string => ellipse(hx, hy, 8, 6, color, { ...stroke(ln, 2.6), transform: `rotate(-22 ${hx} ${hy})` }) + circle(hx - 3, hy - 2, 1.6, '#FFFFFF', { opacity: 0.8 });
  let a = '';
  if (double) {
    const st = 'M-4 2V-28M18 -4V-34';
    a += path(st, 'none', stroke(ln, 5.4)) + path('M-4 -28L18 -34', 'none', stroke(ln, 9)) + path('M-4 -28L18 -34', 'none', stroke(color, 4)) + path(st, 'none', stroke(color, 2.2));
    a += head(-11, 3) + head(11, -3);
  } else {
    a += path('M6 -2V-30Q16 -24 15 -12', 'none', stroke(ln, 5.4)) + path('M6 -2V-30Q16 -24 15 -12', 'none', stroke(color, 2.2));
    a += head(0, 0);
  }
  return place(a, x, y, s, false, rot);
}

/**
 * A little choir tree frog (Pepper's shape, fewer details so a whole choir stays light), sitting
 * on (x, y) with both arms up, singing. ≈ 142 tall × 136 wide at s = 1.
 */
function choirFrog(x: number, y: number, s: number, color: string, o: { mood?: 'joy' | 'happy' | 'calm'; flip?: boolean; wave?: boolean } = {}): string {
  const L = darken(color, 0.45);
  const toes = '#FFB86B';
  const tl = darken(toes, 0.36);
  let a = '';
  for (const sx of [-1, 1]) a += ellipse(sx * 34, -26, 22, 20, color, stroke(L, 4)) + ellipse(sx * 50, -7, 13, 6, toes, stroke(tl, 2.4));
  a += circle(-26, -114, 19, color, stroke(L, 4)) + circle(26, -114, 19, color, stroke(L, 4));
  a += path('M0 -124C30 -124 52 -110 52 -86C52 -70 44 -62 40 -56C46 -40 44 -14 26 -6C14 0 -14 0 -26 -6C-44 -14 -46 -40 -40 -56C-44 -62 -52 -70 -52 -86C-52 -110 -30 -124 0 -124Z', color, stroke(L, 4));
  a += circle(-26, -114, 15.5, color) + circle(26, -114, 15.5, color);
  a += path('M-26 -50C-28 -30 -20 -8 0 -6C20 -8 28 -30 26 -50Q0 -42 -26 -50Z', '#F6FFDC');
  const spot = darken(color, 0.18);
  a += circle(-30, -56, 6, spot, { opacity: 0.85 }) + circle(30, -54, 6, spot, { opacity: 0.85 }) + circle(0, -78, 5, spot, { opacity: 0.85 });
  const arms: Array<[number, number, number, number]> = o.wave
    ? [
        [-30, -54, -36, -10],
        [30, -54, 70, -100],
      ]
    : [
        [-30, -54, -70, -100],
        [30, -54, 70, -100],
      ];
  for (const [x0, y0, x1, y1] of arms) {
    const d = `M${x0} ${y0}Q${n((x0 + x1) / 2 + Math.sign(x1) * 10)} ${n((y0 + y1) / 2)} ${x1} ${y1}`;
    a += path(d, 'none', stroke(L, 16)) + path(d, 'none', stroke(color, 9)) + circle(x1, y1, 8, toes, stroke(tl, 2.4));
  }
  a += face({ x: 0, y: -110, s: 1.12, mood: o.mood ?? 'joy', gap: 24, blush: '#FF9FB0' });
  return place(a, x, y, s, !!o.flip);
}

/** A curious fish peeking out of the water (head and fins only) at the waterline (x, y). */
function peekFish(x: number, y: number, s: number, color: string): string {
  const ln = darken(color, 0.42);
  let a = path('M-22 0C-22 -20 -8 -30 4 -30C18 -30 26 -18 26 0Z', color, stroke(ln, 3));
  a += path('M-6 -28Q2 -40 12 -30Z', lighten(color, 0.3), stroke(ln, 2.4));
  a += path('M-14 -6Q0 -2 18 -6', 'none', { ...stroke(lighten(color, 0.5), 4) });
  a += circle(-4, -16, 4.6, '#FFFFFF', stroke(ln, 1.6)) + circle(-3, -16, 2.6, '#3D2C52') + circle(-2, -17.5, 1, '#FFFFFF');
  a += circle(12, -16, 4.6, '#FFFFFF', stroke(ln, 1.6)) + circle(13, -16, 2.6, '#3D2C52') + circle(14, -17.5, 1, '#FFFFFF');
  a += ellipse(4, -6, 3.4, 2.6, '#B4587C');
  a += shine(-12, -20, 4, 2.4, -25, 0.6);
  a += path('M-34 2Q-20 -4 -6 2T22 2T38 2', 'none', stroke('#FFFFFF', 3));
  return place(a, x, y, s);
}

/** The dusk pond: grassy rim, water, the moon's shimmer and soft sunset reflections. */
function pond(): string {
  const [x, y, rx, ry] = POND;
  let s = ellipse(x, y + 6, rx + 14, ry + 10, '#A9C98A', stroke('#7FA46E', 3));
  s += ellipse(x, y, rx, ry, url('rnRiverDusk'), stroke('#7F86C2', 3.5));
  s += ellipse(x - 30, y - 30, rx * 0.8, ry * 0.42, '#FFE3EC', { opacity: 0.35 });
  // the moon's shimmer on the water
  for (const [gx, gy, w] of [
    [MOON[0], 372, 46],
    [MOON[0] + 8, 392, 30],
    [MOON[0] - 6, 410, 20],
  ])
    s += path(`M${n(gx - w / 2)} ${gy}q${n(w / 2)} -5 ${w} 0`, 'none', { ...stroke('#FFF6CF', 3.4), opacity: 0.8 });
  // gentle ripple lines
  for (const [gx, gy, w] of [
    [120, 452, 40],
    [680, 470, 44],
    [600, 560, 26],
    [150, 500, 28],
  ])
    s += path(`M${n(gx - w / 2)} ${gy}q${n(w / 2)} -5 ${w} 0`, 'none', { ...stroke('#FFFFFF', 3), opacity: 0.6 });
  return s;
}

/** Scene positions of the lanterns on the string (where each hangs from it). */
function lanternAnchors(count: number): Point[] {
  const [x0, y0, x1, y1, sag] = STRING;
  return lanternTs(count).map((t) => sagPoint(x0, y0, x1, y1, t, sag) as Point);
}

/* ------------------------------------------------------------------ level */

const logFrogPts = (count: number): Point[] => LOG_FROGS.slice(0, count).map(([x]) => [x, LOG_TOP - 22] as Point);
const lanternPts = (count: number): Point[] => lanternAnchors(count).map(([x, y]) => [x, y + (LANTERN_CORD + 24) * LANTERN_S] as Point);

export const level7: Level = {
  id: 'ra-7',
  title: 'Tree-Frog Pond Concert',
  findCount: 5,
  bigCount: 8,
  differences: [
    {
      id: 'moon',
      kind: 'shape',
      theme: 'shapes',
      hit: { type: 'circle', cx: MOON[0], cy: MOON[1], r: 52 },
      label: 'Crescent or round moon?',
      say: 'A thin crescent moon… and a big round moon!',
    },
    {
      id: 'frog-color',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'ellipse', cx: FROG_FR[0], cy: 486, rx: 50, ry: 46 },
      label: 'Purple or orange frog?',
      say: 'This little singer is purple… and orange!',
    },
    {
      id: 'log-frogs',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 140, y: 286, w: 198, h: 108 },
      label: '3 frogs and 4 frogs on the log',
      say: 'Three frogs sing on the log… and four!',
      count: { a: logFrogPts(3), b: logFrogPts(4) },
    },
    {
      id: 'jar',
      kind: 'remove',
      theme: 'nature',
      hit: { type: 'rect', x: 40, y: 494, w: 116, h: 90 },
      label: 'Firefly jar or no jar?',
      say: 'Bongo holds a jar of fireflies… and now his paws are empty!',
    },
    {
      id: 'pepper-face',
      kind: 'expression',
      theme: 'emotions',
      hit: { type: 'rect', x: 348, y: 296, w: 108, h: 120 },
      label: 'Singing or heart eyes?',
      say: 'Pepper is singing… and has heart eyes!',
    },
    // big-kid extras
    {
      id: 'lanterns',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 222, y: 176, w: 372, h: 82 },
      label: '5 lanterns and 6 lanterns',
      say: 'Five glowing lanterns… and six!',
      count: { a: lanternPts(5), b: lanternPts(6) },
    },
    {
      id: 'zip',
      kind: 'direction',
      theme: 'left-right',
      hit: { type: 'circle', cx: ZIP[0], cy: ZIP[1], r: 44 },
      label: 'Zip faces left or right?',
      say: 'Zip looks this way… and that way!',
    },
    {
      id: 'lily',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'ellipse', cx: LILY[0], cy: LILY[1] - 8, rx: 56, ry: 38 },
      label: 'Pink or yellow water lilies?',
      say: 'The water lilies are pink… and yellow!',
    },
    {
      id: 'snooze',
      kind: 'position',
      theme: 'position',
      hit: { type: 'rect', x: 616, y: 124, w: 132, h: 144 },
      label: 'Where does Snooze hang?',
      say: 'Snooze naps here… and now he hangs a little further along!',
    },
  ],
  draw(c) {
    let s = defs(
      jungleDefs(),
      linear('ra7Dusk', [
        [0, '#8E86D8', 0.45],
        [1, '#8E86D8', 0],
      ]),
      radial('ra7Stage', [
        [0, '#FFF6D8', 0.85],
        [0.55, '#FFE9C4', 0.4],
        [1, '#FFE3B0', 0],
      ]),
    );

    /* ---------------- dusk sky, moon, distant hills */
    s += jungleSky({ time: 'sunset' });
    s += rect(-2, -2, 804, 150, 0, url('ra7Dusk'));
    for (const [x, y, r] of [
      [312, 40, 6],
      [400, 92, 4],
      [446, 30, 5],
      [612, 30, 5],
      [276, 118, 4],
    ])
      s += sparkle(x, y, r, '#FFF6D0', 0.9);
    for (const [x, y] of [
      [350, 70],
      [470, 132],
      [590, 96],
      [230, 60],
    ])
      s += circle(x, y, 1.8, '#FFFFFF', { opacity: 0.8 });
    s += c.on('moon') ? moon(MOON[0], MOON[1], MOON[2], { full: true, mood: 'calm' }) : moon(MOON[0], MOON[1], MOON[2]);
    s += mountains(250, { time: 'sunset', peaks: 4, height: 120, seed: 5 });
    s += mist(248, { h: 50, opacity: 0.8 });
    s += farCanopy(292, { time: 'sunset', depth: 0, height: 44, emergents: 2, seed: 4 });
    s += mist(306, { h: 40, opacity: 0.7, seed: 4 });
    s += farCanopy(326, { time: 'sunset', depth: 1, height: 32, size: 30, seed: 8 });
    s += forestFloor(338, { time: 'sunset', seed: 7, wave: 10, tufts: false });

    /* ---------------- framing trees, branches and the lantern string */
    s += jungleTree(-24, 600, 610, { w: 270, vines: 2, seed: 3 });
    s += jungleTree(826, 600, 600, { w: 250, vines: 1, seed: 8, leaf: '#6CC995' });
    s += branch(LB[0], LB[1], LB[2], LB[3], { thick: LB_THICK, leaves: 5, flowers: J.orchid });
    s += branch(RB[0], RB[1], RB[2], RB[3], { thick: RB_THICK, leaves: 5, flowers: J.lemon });
    const [sx0, sy0, sx1, sy1, sag] = STRING;
    s += path(`M${sx0} ${sy0}Q${n((sx0 + sx1) / 2)} ${n((sy0 + sy1) / 2 + sag * 2)} ${sx1} ${sy1}`, 'none', stroke(J.ropeLine, 2.6));
    lanternAnchors(c.pick('lanterns', 5, 6)).forEach(([lx, ly], i) => (s += lantern(lx, ly, LANTERN_S, { color: LANTERN_COLS[i], lit: true, cord: LANTERN_CORD })));

    /* Mango and a parrot friend on the left branch */
    const [mx, my] = branchPoint(LB[0], LB[1], LB[2], LB[3], 0.46, { thick: LB_THICK });
    s += mango(mx, my + 2, { s: 0.52, mood: 'joy', look: 1, shadow: false });
    const [px, py] = branchPoint(LB[0], LB[1], LB[2], LB[3], 0.8, { thick: LB_THICK });
    s += parrot(px, py + 2, 0.64, { color: '#FFD66B', head: J.coral, wing: '#8FDC8A', mood: 'joy' });

    /* Snooze dangles from the right branch in his nightcap, dozing off */
    const [nx, ny] = branchPoint(RB[0], RB[1], RB[2], RB[3], c.pick('snooze', SNOOZE_T[0], SNOOZE_T[1]), { thick: RB_THICK });
    s += snooze(nx, ny + 1, { s: SNOOZE_S, mood: 'sleepy', cap: J.lilac });

    /* ---------------- the first fireflies of the evening */
    for (const [x, y] of [
      [96, 330],
      [170, 262],
      [330, 274],
      [470, 290],
      [560, 250],
      [640, 300],
      [700, 412],
      [36, 380],
    ])
      s += firefly(x, y, 0.8);

    /* ---------------- the pond */
    s += pond();
    s += reeds(46, 438, 0.78) + reeds(700, 386, 0.62, { heads: 2, flip: true }) + reeds(778, 470, 0.72, { flip: true });

    // the mossy log with its row of singers
    s += log(LOG[0], LOG[1], LOG[2], { mushrooms: 0 });
    s += path(`M${LOG[0] - 96} ${LOG[1] + 4}q20 -6 40 0M${LOG[0] + 40} ${LOG[1] + 6}q22 -6 44 0`, 'none', { ...stroke('#FFFFFF', 3), opacity: 0.7 });
    LOG_FROGS.slice(0, c.pick('log-frogs', 3, 4)).forEach(([x, col], i) => (s += choirFrog(x, LOG_TOP, LOG_FROG_S, col, { mood: i % 2 ? 'joy' : 'happy', flip: i === 0, wave: i === 2 })));

    // choir frogs on their lily pads
    s += pad(FROG_BR[0], FROG_BR[1] + 4, FROG_BR[3]) + choirFrog(FROG_BR[0], FROG_BR[1], FROG_BR[2], '#9FD3FF', { flip: true, wave: true });
    s += pad(120, 470, 30, { flower: J.lilac }) + pad(682, 452, 26);
    s += pad(FROG_FL[0], FROG_FL[1] + 4, FROG_FL[3]) + pepper(FROG_FL[0], FROG_FL[1], { s: FROG_FL[2], color: '#FFB3A8', pose: 'cheer', mood: 'joy', shadow: false });
    s += pad(FROG_FR[0], FROG_FR[1] + 4, FROG_FR[3], { color: '#7FD0A0' }) + pepper(FROG_FR[0], FROG_FR[1], { s: FROG_FR[2], color: c.pick('frog-color', '#CDB0FF', '#FFBE7A'), pose: 'cheer', mood: 'joy', flip: true, shadow: false });

    // Pepper's stage: a giant rimmed lily pad in a warm pool of light
    s += ellipse(PEP[0], 406, 120, 90, url('ra7Stage'));
    s += lilyPad(PEP[0], PEP[1] + 4, 80, { rim: true });
    s += pepper(PEP[0], PEP[1], { s: PEP[2], pose: 'cheer', mood: c.pick('pepper-face', 'joy', 'love'), bow: J.orchid, shadow: false });
    if (c.on('pepper-face')) s += heart(368, 332, 12, '#FF7F9E', stroke('#C2506E', 2.6)) + heart(434, 326, 13, '#FF9DB4', stroke('#C2506E', 2.6)) + heart(401, 310, 10, '#FF7F9E', stroke('#C2506E', 2.4));

    // the big water lily at the front, and a curious fish
    s += pad(LILY[0], LILY[1] + 4, 50, { color: '#8FD89A' });
    s += waterLily(LILY[0] - 10, LILY[1] - 2, 1.55, c.pick('lily', J.orchid, J.lemon)) + waterLily(LILY[0] + 28, LILY[1] + 8, 0.95, c.pick('lily', J.orchid, J.lemon));
    s += peekFish(340, 558, 0.86, J.mango);

    // music notes floating up from the singers
    s += note(312, 352, 0.8, J.orchid, false, -12) + note(488, 330, 0.9, J.lemon, true, 10) + note(512, 384, 0.7, '#9FD3FF', false, 14);
    s += note(204, 462, 0.62, J.coral, false, -10) + note(620, 336, 0.6, J.lilac, false, 12) + note(150, 296, 0.6, J.lemon, true, -8);

    /* ---------------- the audience on the banks */
    s += heliconia(756, 440, 0.5, { bracts: 4 });
    s += zip(ZIP[0], ZIP[1], { s: ZIP[2], pose: 'hover', mood: 'joy', flip: !c.on('zip') });

    s += bromeliad(24, 600, 0.55, { flower: J.orchid }) + mushrooms(178, 596, 0.7, { color: J.orchid });
    const jar = c.on('jar') ? '' : fireflyJar(0, -26, 1.05, { fireflies: 4 });
    s += bongo(BONGO[0], BONGO[1], { s: BONGO[2], mood: 'calm', pose: c.on('jar') ? 'stand' : 'hold', onHead: 'bird', topper: J.lemon, holding: jar });
    s += luna(LUNA[0], LUNA[1], { s: LUNA[2], pose: 'cheer', mood: 'joy', flip: true, bow: J.coral });
    s += bromeliad(790, 604, 0.5, { flower: J.lemon, flip: true });
    s += grassTuft(296, 598, 0.6) + grassTuft(520, 600, 0.55, { flip: true }) + blossom(270, 590, 6, J.lemon) + blossom(612, 592, 6, J.orchid);
    s += sparkle(300, 410, 6, '#FFF6D0') + sparkle(560, 420, 5, '#FFF6D0') + sparkle(90, 230, 5, '#FFF6D0');
    return s;
  },
  sticker: {
    id: 'st-ra-7',
    name: 'Pond-Star Pepper',
    draw: () =>
      defs(jungleDefs()) +
      softGlow(100, 98, 90, '#FFE9C4', 1.3) +
      lilyPad(100, 172, 74, { rim: true }) +
      pepper(100, 168, { s: 0.98, pose: 'cheer', mood: 'joy', bow: J.orchid, shadow: false }) +
      note(30, 70, 1, J.orchid, false, -12) +
      note(168, 52, 1, J.lemon, true, 10) +
      sparkle(174, 116, 8, '#FFF6D0') +
      sparkle(24, 128, 6, '#FFF6D0'),
  },
};
