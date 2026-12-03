/**
 * Level 11 — Rainforest Carnival.
 * The grand finale of Rainforest Canopy: everyone dances at a carnival in the clearing below the
 * great waterfall, with a rainbow arching behind it. Bunting and flower garlands are strung between
 * the giant trees, parrots swoop overhead and butterflies flutter everywhere. Bongo bangs his
 * conga drums, Mango leads the dance in a flower necklace, Luna and Pepper bounce along, Snooze
 * swings from a flowery branch and Zip zooms past the falls. A fruit feast waits on a big leaf.
 * Practises counting (drums, parrots), colours, shapes, feelings, patterns, size and left & right.
 */
import type { Level, Point } from '../../core/types.ts';
import { P, circle, darken, defs, ellipse, g, heart, lighten, n, path, polar, shine, sparkle, stroke } from '../../art/kit.ts';
import { bongo, butterfly, luna, mango, parrot, parrotFlock, parrotPoints, pepper, snooze, zip } from './characters.ts';
import {
  J,
  bigLeaf,
  blanket,
  blossom,
  branch,
  branchPoint,
  bromeliad,
  farCanopy,
  forestFloor,
  fruitBasket,
  grassTuft,
  heliconia,
  jshadow,
  jungleDefs,
  jungleSky,
  jungleTree,
  lantern,
  leafFan,
  mangoFruit,
  mist,
  mountains,
  orchid,
  papaya,
  passionFruit,
  place,
  rainbow,
  sagPoint,
  sun,
  vine,
  waterfall,
} from './props.ts';

/* ------------------------------------------------------------------ layout */

/** The sun (top centre-right). */
const SUN: [number, number, number] = [470, 66, 36];

/** Parrot flock leader (they fly to the right). */
const PARROTS: [number, number, number] = [330, 100, 0.85];
const parrotPts = (count: number): Point[] => parrotPoints(PARROTS[0], PARROTS[1], count, { s: PARROTS[2] }).map(([x, y]) => [x, y] as Point);

/** Bunting: two strings meeting at a flower pompom hung from a vine. */
const KNOT: Point = [400, 150];
const LEFT_STRING = { x0: 100, y0: 142, x1: KNOT[0] - 4, y1: KNOT[1], sag: 14, flags: 8 };
const RIGHT_STRING = { x0: KNOT[0] + 4, y0: KNOT[1], x1: 702, y1: 140, sag: 14, flags: 8 };
const FLAG_COLORS = [J.coral, J.lemon, J.teal, J.lilac, J.orchid, '#FFB347', '#8FD0FF', '#6FD6A4'];

/** The waterfall behind the stage. */
const FALL: [number, number, number, number] = [400, 360, 84, 156];

/** Snooze's flowery branch (left) and the blanket branch (right). */
const LBR: [number, number, number, number] = [40, 232, 252, 222];
const SNOOZE_T = 0.62;
const SNOOZE_S = 0.8;
const RBR: [number, number, number, number] = [764, 244, 588, 232];
const BLANKET: [number, number, number] = [664, 118, 96];

/** The big butterfly by the falls, and Zip. */
const BFLY: Point = [300, 300];
const ZIP: Point = [505, 288];

/** Stage line, Bongo's drums, the feast, Mango, Luna and Pepper. */
const BONGO: [number, number, number] = [134, 560, 0.72];
const DRUMS: Array<[number, string, string]> = [
  [100, J.coral, J.lemon],
  [162, '#FFB347', J.teal],
  [224, J.teal, J.orchid],
];
const DRUM_BASE = 566;
const DRUM_H = 74;
const drumPts = (count: number): Point[] => DRUMS.slice(0, count).map(([x]) => [x, DRUM_BASE - DRUM_H * 0.55] as Point);
const PAPAYA: Point = [352, 542];
const MANGO: [number, number, number] = [452, 562, 0.92];
const LUNA: [number, number, number] = [606, 558, 0.85];
const PEP: [number, number, number] = [722, 566, 0.7];

/* ------------------------------------------------------------------ local helpers */

/** A five-petal flower in three elements (cheaper than blossom() for garlands and crowns). */
function bloom(x: number, y: number, r: number, color: string, center: string = J.lemon): string {
  let petals = '';
  let inner = '';
  for (let i = 0; i < 5; i++) {
    const [px, py] = polar(x, y, r * 0.95, -90 + i * 72);
    const pr = r * 0.72;
    petals += `M${n(px - pr)} ${n(py)}a${n(pr)} ${n(pr)} 0 1 0 ${n(pr * 2)} 0a${n(pr)} ${n(pr)} 0 1 0 ${n(-pr * 2)} 0Z`;
    const ir = r * 0.5;
    inner += `M${n(px - ir)} ${n(py)}a${n(ir)} ${n(ir)} 0 1 0 ${n(ir * 2)} 0a${n(ir)} ${n(ir)} 0 1 0 ${n(-ir * 2)} 0Z`;
  }
  return path(petals, color, stroke(darken(color, 0.3), Math.max(1.3, r * 0.16))) + path(inner, color) + circle(x, y, r * 0.42, center, stroke(darken(center, 0.3), Math.max(1.1, r * 0.12)));
}

/** Heart-shaped party sunglasses for the sun, centred between the eyes at (x, y). */
function heartShades(x: number, y: number): string {
  const frame = '#B4467A';
  const lens = (cx: number): string => heart(cx, y, 16.5, '#FF7FAE', stroke(frame, 2.8)) + ellipse(cx - 5, y - 4, 4, 2.4, '#FFFFFF', { opacity: 0.85, transform: `rotate(-25 ${cx - 5} ${y - 4})` });
  return path(`M${x - 36} ${y - 4}L${x - 42} ${y - 9}M${x + 36} ${y - 4}L${x + 42} ${y - 9}M${x - 6} ${y - 4}Q${x} ${y - 9} ${x + 6} ${y - 4}`, 'none', stroke(frame, 3.4)) + lens(x - 19) + lens(x + 19);
}

/** A tall conga drum standing on (x, base) with a laced zigzag band. */
function conga(x: number, base: number, h: number, color: string, band: string): string {
  const ln = darken(color, 0.38);
  const top = base - h;
  let a = jshadow(x, base, 30, 6, 0.2);
  a += path(`M${x - 22} ${top + 6}C${x - 31} ${n(top + h * 0.45)} ${x - 25} ${base - 14} ${x - 17} ${base}H${x + 17}C${x + 25} ${base - 14} ${x + 31} ${n(top + h * 0.45)} ${x + 22} ${top + 6}Z`, color, stroke(ln, 3.4));
  // a broad band with zigzag lacing
  const by = top + h * 0.5;
  a += path(`M${x - 27} ${n(by - 9)}Q${x} ${n(by - 5)} ${x + 27} ${n(by - 9)}V${n(by + 9)}Q${x} ${n(by + 13)} ${x - 27} ${n(by + 9)}Z`, band, stroke(darken(band, 0.34), 2.6));
  let zz = `M${x - 24} ${n(by - 4)}`;
  for (let i = 0; i < 6; i++) zz += `L${n(x - 24 + ((i + 1) * 48) / 6)} ${n(by + (i % 2 ? -4 : 6))}`;
  a += path(zz, 'none', stroke('#FFFFFF', 2.6));
  a += path(`M${x - 14} ${top + 16}Q${x - 20} ${n(top + h * 0.3)} ${x - 18} ${n(by - 12)}`, 'none', { ...stroke('#FFFFFF', 3.4), opacity: 0.45 });
  // drum skin
  a += ellipse(x, top + 6, 23, 8, '#FFF6E6', stroke(ln, 3)) + ellipse(x - 6, top + 4, 8, 2.6, '#FFFFFF', { opacity: 0.9 });
  return a;
}

/** A little music note floating up from the drums. */
function note(x: number, y: number, color: string, double = false): string {
  const ln = darken(color, 0.35);
  let a = ellipse(x, y, 6.5, 5, color, { ...stroke(ln, 2.2), transform: `rotate(-20 ${x} ${y})` }) + path(`M${x + 5} ${y - 2}V${y - 24}`, 'none', stroke(ln, 2.6));
  if (double) a += ellipse(x + 16, y - 4, 6.5, 5, color, { ...stroke(ln, 2.2), transform: `rotate(-20 ${x + 16} ${y - 4})` }) + path(`M${x + 21} ${y - 6}V${y - 28}M${x + 5} ${y - 24}L${x + 21} ${y - 28}`, 'none', stroke(ln, 2.6));
  else a += path(`M${x + 5} ${y - 24}q8 4 8 12`, 'none', stroke(ln, 2.6));
  return a;
}

/** Big carnival flags on a cord: 'triangle' or 'leaf' shaped. */
function flagString(o: { x0: number; y0: number; x1: number; y1: number; sag: number; flags: number }, colors: string[], shape: 'triangle' | 'leaf'): string {
  const { x0, y0, x1, y1, sag, flags } = o;
  let s = path(`M${x0} ${y0}Q${n((x0 + x1) / 2)} ${n((y0 + y1) / 2 + sag * 2)} ${x1} ${y1}`, 'none', stroke(J.ropeLine, 3));
  for (let i = 0; i < flags; i++) {
    const t = (i + 0.5) / flags;
    const [px, py] = sagPoint(x0, y0, x1, y1, t, sag);
    const c = colors[i % colors.length];
    const d = shape === 'leaf' ? 'M-13 0Q-16 22 0 36Q16 22 13 0Z' : 'M-15 0L0 34L15 0Z';
    const mark = shape === 'leaf' ? path('M0 3V28', 'none', { ...stroke(lighten(c, 0.5), 2.2), opacity: 0.9 }) : circle(0, 11, 4, '#FFFFFF', { opacity: 0.75 });
    s += g(path(d, c, stroke(darken(c, 0.32), 2.6)) + mark + path('M-7 4L-3 13', 'none', { ...stroke('#FFFFFF', 2.2), opacity: 0.6 }), { transform: `translate(${n(px)} ${n(py)})` });
  }
  return s;
}

/** A pompom of flowers where the bunting strings meet, hung from a vine. */
function flowerKnot(x: number, y: number): string {
  let s = vine(x, -8, y, { seed: 4, leaves: 3, curl: false, thick: 5 });
  s += circle(x, y + 4, 17, J.leafDeep, stroke(J.leafLine, 3));
  const cols = [J.orchid, J.lemon, J.coral, J.lilac, '#FFB347'];
  for (let i = 0; i < 5; i++) {
    const [fx, fy] = polar(x, y + 4, 11, -90 + i * 72);
    s += bloom(fx, fy, 6.5, cols[i]);
  }
  return s + bloom(x, y + 4, 7, '#FFFFFF', J.coral);
}

/** Flowers twined along a branch (garland), sampled on its top surface. */
function branchGarland(b: [number, number, number, number], thick: number, colors: string[], ts: number[]): string {
  return ts.map((t, i) => {
    const [x, y] = branchPoint(b[0], b[1], b[2], b[3], t, { thick });
    return bloom(x, y + 3, 7, colors[i % colors.length]);
  }).join('');
}

/** Mango's flower necklace (Mango-local coords: neck around (2, -104)). */
function lei(color: string): string {
  let a = path('M-30 -112Q2 -84 36 -112', 'none', stroke(J.leafLine, 3));
  for (let i = 0; i < 8; i++) {
    const t = i / 7;
    const x = -30 + 66 * t;
    const y = -112 + 28 * 4 * t * (1 - t) * 0.92;
    a += bloom(x, y, 7.6, i % 2 ? color : lighten(color, 0.25), i % 2 ? J.lemon : '#FFFFFF');
  }
  return a;
}

/** A crown of flowers on Snooze's head ('hang' pose local coords: head centre (0, 56)). */
function flowerCrown(): string {
  const cols = [J.orchid, J.lemon, J.coral, J.lilac, '#8FD0FF', J.orchid, J.lemon];
  let a = path('M-36 46Q0 6 36 46', 'none', stroke(J.leafLine, 5)) + path('M-36 46Q0 6 36 46', 'none', stroke(J.leafDeep, 2.6));
  for (let i = 0; i < 7; i++) {
    const [x, y] = polar(0, 58, 36, -160 + (i * 140) / 6);
    a += bloom(x, y, 8.6, cols[i]);
  }
  return a + bigLeaf(-38, 44, 0.16, { kind: 'heart', color: J.leafDeep, rot: -70, stem: 4 }) + bigLeaf(38, 44, 0.16, { kind: 'heart', color: J.leaf, rot: 70, stem: 4 });
}

/** A flat banana-leaf platter lying on the ground, centred on (x, y). */
function leafPlatter(x: number, y: number, w: number): string {
  const hw = w / 2;
  const c = J.leafDeep;
  const ln = darken(c, 0.42);
  let a = jshadow(x, y + 6, hw + 6, 10, 0.16);
  a += path(`M${x - hw} ${y}Q${x - hw * 0.4} ${y - 26} ${x} ${y - 24}Q${x + hw * 0.6} ${y - 22} ${x + hw} ${y - 2}Q${x + hw * 0.5} ${y + 22} ${x} ${y + 20}Q${x - hw * 0.5} ${y + 22} ${x - hw} ${y}Z`, c, stroke(ln, 3.4));
  a += path(`M${x - hw + 8} ${y}Q${x} ${y - 2} ${x + hw - 8} ${y - 2}`, 'none', stroke(lighten(c, 0.45), 3));
  let veins = '';
  for (let i = 1; i < 6; i++) {
    const vx = x - hw + (i * w) / 6;
    veins += `M${n(vx)} ${y - 1}l10 -14M${n(vx)} ${y - 1}l10 14`;
  }
  return a + path(veins, 'none', { ...stroke(lighten(c, 0.3), 2), opacity: 0.8 });
}

/** Carnival confetti: little petals and dots drifting in the air at the given points. */
function confetti(pts: Point[]): string {
  return pts
    .map(([x, y], i) => {
      const col = J.brights[i % J.brights.length];
      if (i % 3 === 0) return circle(x, y, 3.6, col, stroke(darken(col, 0.25), 1.2));
      return ellipse(x, y, 6, 3.2, col, { ...stroke(darken(col, 0.25), 1.2), transform: `rotate(${(i * 47) % 180} ${n(x)} ${n(y)})` });
    })
    .join('');
}

/* ------------------------------------------------------------------ level */

export const level11: Level = {
  id: 'ra-11',
  title: 'Rainforest Carnival',
  findCount: 6,
  bigCount: 11,
  differences: [
    {
      id: 'drums',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 70, y: 476, w: 186, h: 98 },
      label: '2 drums and 3 drums',
      say: 'Two drums… and three drums! Boom, boom, boom!',
      count: { a: drumPts(2), b: drumPts(3) },
    },
    {
      id: 'pepper',
      kind: 'position',
      theme: 'position',
      hit: { type: 'rect', x: 658, y: 366, w: 126, h: 218 },
      label: 'Pepper sits or jumps?',
      say: 'Pepper sits on the ground… and jumps up high!',
    },
    {
      id: 'necklace',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'rect', x: 412, y: 440, w: 80, h: 58 },
      label: 'Pink or yellow necklace?',
      say: "Mango's flower necklace is pink… and yellow!",
    },
    {
      id: 'parrots',
      kind: 'count',
      theme: 'counting',
      hit: {
        type: 'poly',
        points: [
          [174, 18],
          [254, 18],
          [374, 74],
          [374, 128],
          [306, 156],
          [236, 156],
          [174, 70],
        ],
      },
      label: '3 parrots and 4 parrots',
      say: 'Three parrots… and four parrots flying by!',
      count: { a: parrotPts(3), b: parrotPts(4) },
    },
    {
      id: 'papaya',
      kind: 'shape',
      theme: 'shapes',
      hit: { type: 'circle', cx: PAPAYA[0], cy: PAPAYA[1], r: 34 },
      label: 'Whole or cut papaya?',
      say: 'A whole papaya… and one cut in half!',
    },
    {
      id: 'sun',
      kind: 'add',
      theme: 'memory',
      hit: { type: 'circle', cx: SUN[0], cy: SUN[1], r: 46 },
      label: 'Sunglasses or no sunglasses?',
      say: 'The sun puts on heart sunglasses for the party!',
    },
    // big-kid extras
    {
      id: 'bunting',
      kind: 'shape',
      theme: 'shapes',
      hit: { type: 'rect', x: 400, y: 132, w: 310, h: 70 },
      label: 'Triangle flags or leaf flags?',
      say: 'Triangle flags… and leaf-shaped flags!',
    },
    {
      id: 'crown',
      kind: 'remove',
      theme: 'memory',
      hit: { type: 'rect', x: 118, y: 206, w: 108, h: 84 },
      label: 'Flower crown or no crown?',
      say: 'Snooze wears a flower crown… and then no crown!',
    },
    {
      id: 'butterfly',
      kind: 'size',
      theme: 'size',
      hit: { type: 'circle', cx: BFLY[0], cy: BFLY[1], r: 54 },
      label: 'Big or small butterfly?',
      say: 'A big butterfly… and a little one!',
    },
    {
      id: 'blanket',
      kind: 'pattern',
      theme: 'patterns',
      hit: { type: 'rect', x: 612, y: 230, w: 136, h: 126 },
      label: 'Zigzags or diamonds?',
      say: 'The blanket has zigzags… and diamonds!',
    },
    {
      id: 'zip',
      kind: 'direction',
      theme: 'left-right',
      hit: { type: 'rect', x: 436, y: 244, w: 138, h: 90 },
      label: 'Zip zooms left or right?',
      say: 'Zip zooms this way… and that way!',
    },
  ],
  draw(c) {
    let s = defs(jungleDefs());

    /* ---------------- sky, sun, rainbow and the misty distance */
    s += jungleSky({});
    s += sun(SUN[0], SUN[1], SUN[2], 'joy');
    if (c.on('sun')) s += heartShades(SUN[0], SUN[1] - 4);
    s += mountains(310, { peaks: 4, height: 150, falls: 2, seed: 9 });
    s += mist(300, { h: 56 });
    s += rainbow(FALL[0], 356, 232, 13, P.rainbow, 0.75);
    s += farCanopy(336, { depth: 0, height: 44, emergents: 2, seed: 6 });
    s += mist(344, { h: 40, opacity: 0.7, seed: 3 });

    /* ---------------- the stage floor and the great waterfall */
    s += forestFloor(352, { seed: 14, wave: 10 });
    s += ellipse(420, 486, 360, 110, '#FFFFFF', { opacity: 0.18 });
    s += waterfall(FALL[0], FALL[1], FALL[2], FALL[3], { plants: false });
    s += bromeliad(262, 382, 0.42, { flower: J.coral }) + bromeliad(544, 384, 0.38, { flower: J.lilac, flip: true });
    s += vine(FALL[0] - 60, FALL[1] - FALL[3] - 18, 86, { seed: 2, leaves: 4, flowers: J.orchid, thick: 4 }) + vine(FALL[0] + 62, FALL[1] - FALL[3] - 16, 70, { seed: 5, leaves: 3, flowers: J.lemon, thick: 4 });

    /* ---------------- giant trees with flowery branches */
    s += jungleTree(40, 540, 520, { w: 250, vines: 1, seed: 3 });
    s += bloom(96, 60, 7, J.orchid) + bloom(30, 120, 6, J.orchid) + bloom(140, 112, 6, J.orchid) + bloom(70, 30, 6, J.orchid);
    s += jungleTree(762, 540, 520, { w: 250, vines: 1, seed: 8, leaf: '#6CC995', fruit: J.mango, fruits: 3 });
    s += branch(LBR[0], LBR[1], LBR[2], LBR[3], { thick: 22, leaves: 5, flowers: J.lemon });
    s += branchGarland(LBR, 22, [J.orchid, J.lemon, J.coral, J.lilac], [0.18, 0.36, 0.82]);
    s += branch(RBR[0], RBR[1], RBR[2], RBR[3], { thick: 22, leaves: 5, flowers: J.orchid });
    s += branchGarland(RBR, 22, [J.lemon, J.coral, J.lilac], [0.14, 0.3, 0.86]);
    s += lantern(RBR[0] - 150, branchPoint(RBR[0], RBR[1], RBR[2], RBR[3], 0.86, { thick: 22 })[1] + 14, 0.62, { color: J.lemon, cord: 10 });
    s += lantern(LBR[0] + 50, branchPoint(LBR[0], LBR[1], LBR[2], LBR[3], 0.24, { thick: 22 })[1] + 18, 0.62, { color: J.lilac, cord: 10 });

    /* ---------------- bunting across the top */
    s += flagString(LEFT_STRING, FLAG_COLORS, 'triangle');
    s += flagString(RIGHT_STRING, FLAG_COLORS.slice(3).concat(FLAG_COLORS.slice(0, 3)), c.pick('bunting', 'triangle', 'leaf'));
    s += flowerKnot(KNOT[0], KNOT[1]);

    /* ---------------- parrots overhead */
    s += parrotFlock(PARROTS[0], PARROTS[1], { count: c.pick('parrots', 3, 4), s: PARROTS[2], colors: ['#8FDC8A', J.coral, '#FFD66B'] });

    /* ---------------- Snooze swings from the left branch */
    const [snx, sny] = branchPoint(LBR[0], LBR[1], LBR[2], LBR[3], SNOOZE_T, { thick: 22 });
    s += snooze(snx, sny + 1, { s: SNOOZE_S, mood: 'joy', look: 0.4 });
    if (!c.on('crown')) s += place(flowerCrown(), snx, sny + 1, SNOOZE_S);

    /* ---------------- the woven blanket on the right branch, with a perched parrot */
    const [bx, by] = branchPoint(RBR[0], RBR[1], RBR[2], RBR[3], 0.48, { thick: 22 });
    s += blanket(bx, by + 4, BLANKET[1], BLANKET[2], { colors: [J.coral, '#4FB8A0', J.lemon, '#9C7EEB'], pattern: c.pick('blanket', 'zigzag', 'diamonds') });
    const [px, py] = branchPoint(RBR[0], RBR[1], RBR[2], RBR[3], 0.12, { thick: 22 });
    s += parrot(px, py + 2, 0.62, { pose: 'perch', color: J.coral, head: J.lemon, wing: '#8FDC8A', flip: true });

    /* ---------------- butterfly and Zip by the falls */
    s += butterfly(BFLY[0], BFLY[1], c.pick('butterfly', 1.45, 0.8), { color: J.orchid, color2: '#FFD0E8', pattern: 'eyes', rot: -14 });
    s += zip(ZIP[0], ZIP[1], { s: 0.74, pose: 'cheer', mood: 'joy', trail: true, flip: c.on('zip') });

    /* ---------------- the feast */
    s += leafPlatter(328, 570, 200);
    s += fruitBasket(292, 572, 0.52, { fruits: ['mango', 'banana', 'passion', 'mango', 'papaya'] });
    s += papaya(PAPAYA[0], PAPAYA[1], 0.82, { cut: c.on('papaya'), rot: c.pick('papaya', -16, 6) });
    s += mangoFruit(398, 566, 13, { rot: 10 }) + passionFruit(386, 582, 10) + mangoFruit(244, 574, 11, { rot: -20 });

    /* ---------------- Bongo on the congas */
    s += leafFan(-8, 610, 0.62, { from: 12, to: 70, count: 3, seed: 2 });
    s += heliconia(26, 560, 0.5, { bracts: 5, leaves: false });
    s += bongo(BONGO[0], BONGO[1], { s: BONGO[2], pose: 'cheer', mood: 'joy', onHead: 'flower', topper: J.coral });
    DRUMS.slice(0, c.pick('drums', 2, 3)).forEach(([x, col, band]) => (s += conga(x, DRUM_BASE, DRUM_H, col, band)));
    s += note(96, 440, J.lilac) + note(214, 420, J.coral, true) + note(274, 452, J.teal);

    /* ---------------- Mango, Luna and Pepper dance */
    s += mango(MANGO[0], MANGO[1], { s: MANGO[2], pose: 'cheer', mood: 'joy', holding: lei(c.pick('necklace', J.orchid, '#FFD45E')) });
    s += luna(LUNA[0], LUNA[1], { s: LUNA[2], pose: 'cheer', mood: 'joy', bow: J.orchid, look: -0.6 });
    s += jshadow(PEP[0], PEP[1], 40, 8, 0.2);
    s += pepper(PEP[0], c.pick('pepper', PEP[1], 466), { s: PEP[2], pose: c.pick('pepper', 'stand', 'jump'), mood: 'joy', shadow: false, bow: J.lemon });

    /* ---------------- frame: corner leaves and flowers */
    s += leafFan(808, 610, 0.6, { from: -70, to: -14, count: 3, seed: 7 });
    s += orchid(788, 602, 0.46, { blooms: 3, color: J.lilac, flip: true });
    s += bromeliad(530, 600, 0.42, { flower: J.orchid }) + grassTuft(660, 600, 0.6, { color: J.teal }) + grassTuft(440, 600, 0.5);

    /* ---------------- butterflies, confetti and sparkle */
    s += butterfly(548, 380, 0.56, { color: J.lemon, pattern: 'eyes', rot: 16 }) + butterfly(640, 412, 0.5, { color: J.lilac, pattern: 'spots', rot: -12 });
    s += butterfly(76, 330, 0.62, { color: J.lemon, pattern: 'spots', rot: 12 }) + butterfly(560, 210, 0.58, { color: J.blue, pattern: 'stripes', rot: -10 });
    s += confetti([
      [236, 216],
      [276, 236],
      [222, 330],
      [556, 250],
      [590, 300],
      [600, 180],
      [210, 90],
      [560, 34],
      [40, 400],
      [300, 410],
      [520, 440],
      [660, 450],
      [770, 330],
      [110, 300],
    ]);
    s += sparkle(236, 186, 7) + sparkle(560, 120, 6) + sparkle(372, 344, 6) + sparkle(520, 400, 5) + sparkle(64, 420, 6);
    return s;
  },
  sticker: {
    id: 'st-ra-11',
    name: 'Carnival Mango',
    draw: () =>
      defs(jungleDefs()) +
      circle(100, 104, 90, '#FFF0D6', { opacity: 0.9 }) +
      rainbow(100, 150, 84, 9, P.rainbow, 0.9) +
      mango(88, 192, { s: 0.82, pose: 'cheer', mood: 'joy', shadow: false, holding: lei(J.orchid) }) +
      note(170, 70, J.coral, true) +
      note(26, 96, J.teal) +
      sparkle(160, 120, 7) +
      sparkle(30, 150, 6) +
      blossom(176, 150, 8, J.lemon) +
      shine(64, 40, 10, 5, -30, 0.5),
  },
};
