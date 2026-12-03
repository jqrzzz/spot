/**
 * Level 11 — Grand Ocean Parade.
 * The grand finale of Coral Cove: a parade rolls along the reef avenue. Splash leads the way
 * with a long banner of bubbles, then come Marina pulling Coral in a seahorse carriage, Shelby
 * waving from the top of a giant turtle-shell float, Inky the one-octopus drum band and a float
 * of glowing jellyfish lanterns. Crowds of fish cheer from every side, and Pinch has the best
 * seat in the front row.
 * Practises colours, counting (jellyfish, fans), shapes, sizes, patterns, position and left & right.
 */
import type { Level, Point } from '../../core/types.ts';
import { P, circle, darken, defs, ellipse, lighten, n, path, rect, rng, scatter, shine, sparkle, star, stroke, url } from '../../art/kit.ts';
import { coralFish, fishSchool, inky, marina, pinch, shelby, splash, sunHat, tinyFish } from './characters.ts';
import {
  R,
  anemone,
  branchCoral,
  brainCoral,
  bubble,
  bubbles,
  fanCoral,
  farReef,
  jellyfish,
  pearl,
  place,
  reefDefs,
  sand,
  scallop,
  seaGrass,
  softGlow,
  sshadow,
  starfish,
  tubeCoral,
  urchin,
  water,
} from './props.ts';

/* ------------------------------------------------------------------ layout */

/** Where every float's wheels touch the reef avenue. */
const ROAD = 453;

/** Splash leads the parade (body centre). */
const SPL: [number, number, number] = [652, 112, 0.62];

/** The bubble banner: ribbon points from Splash's tail back along the parade, and the hanging balls. */
const RIBBON: Point[] = [
  [578, 104],
  [530, 118],
  [480, 104],
  [430, 120],
  [380, 106],
  [330, 122],
  [280, 108],
  [238, 120],
];
const BALL_X = [548, 504, 458, 412, 366, 320, 274];
const BALL_R = 14;

/** Spectator fish near the surface (top left); the second one turns round. */
const WATCHERS: Array<[number, number, string]> = [
  [44, 94, R.peach],
  [100, 74, R.lemon],
  [156, 94, '#FFB8D6'],
  [208, 66, '#C9AEFF'],
];
const WATCH_S = 1.4;

/** Jellyfish lanterns (bell centres); the fourth only floats in the changed picture. */
const JELLIES: Array<[number, number, string]> = [
  [46, 238, '#FFB8D6'],
  [94, 186, '#C9AEFF'],
  [150, 184, '#FFE38A'],
  [178, 240, '#FFB89A'],
];
const JELLY_S = 0.7;
const KNOT: Point = [110, 322];

/** Inky's drum float. */
const INKY: [number, number, number] = [246, 416, 0.62];
const DRUM_X = 326;

/** The turtle-shell float with Shelby on top. */
const SHELL_X = 478;
const SHELBY: [number, number, number] = [478, 358, 0.64];

/** Seahorse carriage: wheel centres, and Marina pulling it. */
const WHEELS: Point[] = [
  [618, 436],
  [678, 436],
];
const MAR: [number, number, number] = [744, ROAD, 0.56];

/** Front-row crowd of fish fans (the fourth joins in the changed picture). */
const FANS: Array<[number, number, string, string]> = [
  [66, 528, '#FF9DC4', '#E9DEFF'],
  [134, 504, '#FFD27A', '#FFF3C8'],
  [200, 532, '#B8A2FF', '#FFE3F0'],
  [128, 560, '#8FDDB8', '#FFFBE0'],
];
const FAN_S = 0.5;

const PINCH: [number, number, number] = [400, 588, 0.64];
const STAR: [number, number, number] = [642, 548, 26];

const jellyPts = (count: number): Point[] => JELLIES.slice(0, count).map(([x, y]) => [x, y - 4] as Point);
const fanPts = (count: number): Point[] => FANS.slice(0, count).map(([x, y]) => [x + 4, y] as Point);

/* ------------------------------------------------------------------ local helpers */

/** Smooth wavy line through points (quadratic midpoints). */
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

/** y of the ribbon at x (piecewise linear is close enough for hanging the balls). */
function ribbonY(x: number): number {
  for (let i = 0; i < RIBBON.length - 1; i++) {
    const [x0, y0] = RIBBON[i];
    const [x1, y1] = RIBBON[i + 1];
    if (x <= x0 && x >= x1) {
      const t = (x0 - x) / (x0 - x1);
      // the smooth curve passes through midpoints, so blend towards them
      return y0 + (y1 - y0) * t;
    }
  }
  return RIBBON[RIBBON.length - 1][1];
}

/** A glossy pastel party bubble. */
function partyBall(x: number, y: number, r: number, color: string): string {
  const ln = darken(color, 0.3);
  return (
    circle(x, y, r, color, stroke(ln, 2.6)) +
    path(`M${n(x - r * 0.6)} ${n(y - r * 0.05)}A${n(r * 0.6)} ${n(r * 0.6)} 0 0 1 ${n(x - r * 0.05)} ${n(y - r * 0.62)}`, 'none', { ...stroke('#FFFFFF', 2.6), opacity: 0.9 }) +
    circle(x + r * 0.38, y + r * 0.36, r * 0.13, '#FFFFFF', { opacity: 0.8 })
  );
}

/** The banner of bubbles trailing from Splash: a two-tone ribbon with party bubbles hanging below. */
function banner(colors: string[]): string {
  const d = smooth(RIBBON);
  let s = path(d, 'none', stroke(darken('#FF9DB4', 0.3), 12)) + path(d, 'none', stroke('#FFB8D6', 7)) + path(d, 'none', { ...stroke('#FFFFFF', 2), opacity: 0.8, 'stroke-dasharray': '6 8' });
  BALL_X.forEach((x, i) => {
    const y0 = ribbonY(x) + 3;
    const y = y0 + 22;
    s += path(`M${x} ${n(y0)}L${x} ${n(y - BALL_R)}`, 'none', stroke(P.inkSoft, 1.8));
    s += partyBall(x, y, BALL_R, colors[i]);
  });
  // a little bow where it ties on to Splash's tail
  const [kx, ky] = RIBBON[0];
  s += path(`M${kx} ${ky}l-12 -9v18Z`, '#FF9DB4', stroke(darken('#FF9DB4', 0.3), 2.4)) + path(`M${kx} ${ky}l10 -10v20Z`, '#FF9DB4', stroke(darken('#FF9DB4', 0.3), 2.4)) + circle(kx, ky, 4, '#FFE38A', stroke(darken('#FFE38A', 0.3), 2));
  return s;
}

/** A wheel: round (with spokes) or a silly triangle, centred on (x, y). */
function wheel(x: number, y: number, r: number, shape: 'round' | 'triangle', rim: string, hub: string): string {
  const ln = darken(rim, 0.34);
  if (shape === 'round') {
    let spokes = '';
    for (let i = 0; i < 6; i++) {
      const a = (i * Math.PI) / 3 + 0.3;
      spokes += `M${n(x)} ${n(y)}L${n(x + Math.cos(a) * r * 0.78)} ${n(y + Math.sin(a) * r * 0.78)}`;
    }
    return circle(x, y, r, rim, stroke(ln, 3)) + circle(x, y, r * 0.74, lighten(rim, 0.5), stroke(ln, 2)) + path(spokes, 'none', stroke(ln, 2.4)) + circle(x, y, r * 0.26, hub, stroke(darken(hub, 0.3), 2)) + shine(x - r * 0.4, y - r * 0.45, r * 0.2, r * 0.1, -35, 0.6);
  }
  const R2 = r * 1.3;
  const pts = [0, 1, 2].map((i) => [x + Math.cos(-Math.PI / 2 + (i * 2 * Math.PI) / 3) * R2, y + 4 + Math.sin(-Math.PI / 2 + (i * 2 * Math.PI) / 3) * R2]);
  const d = `M${n(pts[0][0])} ${n(pts[0][1])}L${n(pts[1][0])} ${n(pts[1][1])}L${n(pts[2][0])} ${n(pts[2][1])}Z`;
  return path(d, rim, stroke(ln, 3)) + circle(x, y + 4, r * 0.3, hub, stroke(darken(hub, 0.3), 2)) + shine(pts[0][0] - 4, pts[0][1] + 12, 3, 6, 20, 0.6);
}

/** A low wagon platform from x0 to x1 with its top at `top` and two wheels. */
function platform(x0: number, x1: number, top: number, color: string, wheelsAt: number[], wheelColor: string): string {
  const ln = darken(color, 0.34);
  let s = sshadow((x0 + x1) / 2, ROAD, (x1 - x0) / 2 + 6, 7, 0.2);
  s += rect(x0, top, x1 - x0, 18, 8, color, stroke(ln, 3.4));
  s += path(`M${x0 + 8} ${top + 5}H${x1 - 8}`, 'none', { ...stroke('#FFFFFF', 2.6), opacity: 0.6 });
  for (let x = x0 + 14; x < x1 - 8; x += 18) s += circle(x, top + 12, 2.6, lighten(color, 0.55));
  for (const wx of wheelsAt) s += wheel(wx, top + 22, 14, 'round', wheelColor, R.coral);
  return s;
}

/** Bass drum seen face-on, standing with its bottom on `base`. */
function bassDrum(x: number, base: number, r: number): string {
  const y = base - r;
  const rim = '#FF9DB4';
  const ln = darken(rim, 0.34);
  let s = circle(x, y, r, rim, stroke(ln, 3.4));
  s += circle(x, y, r * 0.8, '#FFF8EE', stroke(ln, 2.6));
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4 + Math.PI / 8;
    s += circle(x + Math.cos(a) * r * 0.9, y + Math.sin(a) * r * 0.9, Math.max(2, r * 0.06), '#FFE38A', stroke(darken('#FFE38A', 0.35), 1.4));
  }
  s += star(x, y, r * 0.4, '#FFE38A', { outline: darken('#FFE38A', 0.3), width: 2.4 });
  s += shine(x - r * 0.45, y - r * 0.5, r * 0.22, r * 0.1, -35, 0.6);
  return s;
}

/** Mallet held from (x0, y0) with its head at (x1, y1). */
const mallet = (x0: number, y0: number, x1: number, y1: number): string =>
  path(`M${x0} ${y0}L${x1} ${y1}`, 'none', stroke(R.woodLine, 6)) + path(`M${x0} ${y0}L${x1} ${y1}`, 'none', stroke(R.wood, 3)) + circle(x1, y1, 7, '#FFFFFF', stroke('#B79BFF', 2.6));

/** Golden shell cymbal held up at (x, y). */
const cymbal = (x: number, y: number): string =>
  ellipse(x, y, 17, 6, url('rfGold'), { ...stroke(R.goldDeep, 2.6), transform: `rotate(-18 ${x} ${y})` }) + circle(x, y - 1, 3, R.goldDeep) + sparkle(x - 18, y - 12, 6, '#FFFFFF');

/** The turtle-shell float: a giant patterned shell dome riding on a wagon. */
function turtleFloat(x: number, top: number, color: string): string {
  const ln = darken(color, 0.36);
  let s = platform(x - 84, x + 84, top, R.lilac, [x - 54, x + 54], R.lemon);
  const base = top + 2;
  const dome = `M${x - 80} ${base}C${x - 78} ${base - 48} ${x - 40} ${base - 68} ${x} ${base - 68}C${x + 40} ${base - 68} ${x + 78} ${base - 48} ${x + 80} ${base}Z`;
  s += path(dome, color, stroke(ln, 4));
  // scutes
  s += path(
    `M${x - 26} ${base - 60}L${x - 16} ${base - 34}L${x + 16} ${base - 34}L${x + 26} ${base - 60}M${x - 16} ${base - 34}L${x - 22} ${base - 4}M${x + 16} ${base - 34}L${x + 22} ${base - 4}M${x - 16} ${base - 34}L${x - 50} ${base - 30}M${x + 16} ${base - 34}L${x + 50} ${base - 30}M${x - 50} ${base - 30}L${x - 70} ${base - 14}M${x + 50} ${base - 30}L${x + 70} ${base - 14}M${x - 50} ${base - 30}L${x - 56} ${base - 2}M${x + 50} ${base - 30}L${x + 56} ${base - 2}`,
    'none',
    { ...stroke(ln, 3), opacity: 0.7 },
  );
  s += path(`M${x - 78} ${base - 6}Q${x} ${base + 4} ${x + 78} ${base - 6}`, 'none', stroke(lighten(color, 0.35), 5));
  s += shine(x - 36, base - 52, 16, 6, -18, 0.5);
  return s;
}

/** Flower garland along the front of the turtle float (drawn over Shelby's feet). */
function garland(x: number, y: number): string {
  let s = path(`M${x - 74} ${y}Q${x} ${y + 14} ${x + 74} ${y}`, 'none', stroke(R.kelpDeep, 3));
  const cols = ['#FF9DB4', '#FFE38A', '#C9AEFF', '#FFB89A', '#9FD3FF'];
  for (let i = 0; i < 9; i++) {
    const t = i / 8;
    const fx = x - 74 + 148 * t;
    const fy = y + 14 * 2 * t * (1 - t) * 1;
    s += flowerDot(fx, fy + 1, 5.5, cols[i % cols.length]);
  }
  return s;
}

/** Small five-dot blossom. */
function flowerDot(x: number, y: number, r: number, color: string): string {
  let s = '';
  for (let i = 0; i < 5; i++) {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / 5;
    s += circle(x + Math.cos(a) * r * 0.75, y + Math.sin(a) * r * 0.75, r * 0.55, color, stroke(darken(color, 0.3), 1.2));
  }
  return s + circle(x, y, r * 0.38, '#FFF3C8');
}

/** Jellyfish lantern cart: a clam-shell wagon with a pole the lanterns are tied to. */
function lanternCart(): string {
  const x = 110;
  const top = 404;
  let s = sshadow(x, ROAD, 76, 7, 0.2);
  s += path(`M${x} ${top}V${KNOT[1]}`, 'none', stroke(R.woodLine, 7)) + path(`M${x} ${top}V${KNOT[1]}`, 'none', stroke(R.wood, 3.5));
  s += pearl(KNOT[0], KNOT[1] - 2, 7);
  // clam-shell wagon body
  s += path(`M${x - 66} ${top}C${x - 64} ${top + 30} ${x - 40} ${top + 36} ${x} ${top + 36}C${x + 40} ${top + 36} ${x + 64} ${top + 30} ${x + 66} ${top}Z`, '#C9E8FF', stroke(darken('#C9E8FF', 0.4), 3.4));
  s += path(`M${x - 56} ${top + 8}Q${x} ${top + 18} ${x + 56} ${top + 8}M${x - 44} ${top + 20}Q${x} ${top + 30} ${x + 44} ${top + 20}`, 'none', { ...stroke(darken('#C9E8FF', 0.25), 2.4), opacity: 0.7 });
  s += rect(x - 70, top - 6, 140, 10, 5, '#FFB8D6', stroke(darken('#FFB8D6', 0.32), 2.8));
  for (let i = 0; i < 6; i++) s += pearl(x - 50 + i * 20, top - 1, 3.6);
  s += wheel(x - 40, top + 32, 14, 'round', R.lemon, R.coral) + wheel(x + 40, top + 32, 14, 'round', R.lemon, R.coral);
  return s;
}

/** Seahorse carriage: a lemon tub with a scallop-shell back, rolling on two wheels. */
function carriage(shape: 'round' | 'triangle'): string {
  let s = sshadow(648, ROAD, 62, 7, 0.2);
  s += scallop(640, 384, 1.7, '#C9AEFF', { ridges: 7 });
  s += coralFish(650, 378, { s: 0.48, mood: 'joy', color: '#FF9DC4', stripe: '#E9DEFF', bow: R.lemon });
  const ln = darken(R.lemon, 0.34);
  s += path('M598 394H700Q704 394 702 402L694 426Q692 432 684 432H612Q604 432 602 426L594 402Q592 394 598 394Z', R.lemon, stroke(ln, 3.4));
  s += path('M604 402H694', 'none', { ...stroke('#FFFFFF', 3), opacity: 0.6 });
  for (let i = 0; i < 5; i++) s += pearl(614 + i * 17, 416, 4);
  // reins to Marina
  s += path('M700 404Q718 398 736 404', 'none', stroke(darken('#C9AEFF', 0.3), 4)) + path('M700 404Q718 398 736 404', 'none', stroke('#C9AEFF', 2));
  for (const [wx, wy] of WHEELS) s += wheel(wx, wy, 16, shape, '#9FD3FF', R.coral);
  return s;
}

/** Confetti: little pastel dots and squiggles in the water. */
function confetti(seed: number, count: number, box: { x: number; y: number; w: number; h: number }): string {
  const r = rng(seed + 3);
  const cols = ['#FF9DB4', '#FFE38A', '#C9AEFF', '#A6EBCB', '#FFB89A', '#9FD3FF'];
  return scatter(seed, count, box, 26)
    .map(([x, y], i) => {
      const c = cols[i % cols.length];
      const k = r();
      if (k < 0.4) return circle(x, y, 3.2, c, stroke(darken(c, 0.25), 1.2));
      if (k < 0.75) return rect(x - 3.5, y - 2, 7, 4, 1.5, c, { transform: `rotate(${n(r() * 180)} ${n(x)} ${n(y)})` });
      return path(`M${n(x - 5)} ${n(y)}q2.5 -4 5 0t5 0`, 'none', stroke(c, 2.4));
    })
    .join('');
}

/** Tall kelp "lamp post" with a glowing pearl lamp, for the reef avenue. */
function lampPost(x: number, base: number, h: number, shade: string): string {
  const ln = R.kelpLine;
  const top = base - h;
  const d = `M${x} ${base}Q${x - 6} ${base - h * 0.5} ${x} ${top}`;
  let s = path(d, 'none', stroke(ln, 8)) + path(d, 'none', stroke(R.kelp, 4));
  for (const [ly, side] of [
    [base - h * 0.3, -1],
    [base - h * 0.55, 1],
  ] as const)
    s += path(`M${x - 2} ${n(ly)}q${side * 10} -4 ${side * 16} -16q${side * -10} 2 ${side * -16} 10Z`, R.kelp, stroke(ln, 2.2));
  s += scallop(x, top - 4, 0.62, shade, { ridges: 5 });
  s += softGlow(x, top - 2, 22, '#FFF3B0', 1.1) + circle(x, top - 2, 6.5, '#FFF6C8', stroke(R.lemonDeep, 2.2)) + circle(x - 2, top - 4, 2, '#FFFFFF');
  return s;
}

/* ------------------------------------------------------------------ level */

const PINK = '#FFB8D6';
const YELLOW = '#FFE38A';

export const level11: Level = {
  id: 'cc-11',
  title: 'Grand Ocean Parade',
  findCount: 6,
  bigCount: 11,
  differences: [
    {
      id: 'float',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'rect', x: 390, y: 344, w: 176, h: 80 },
      label: 'Peach or mint turtle float?',
      say: 'The turtle-shell float is peach… and mint green!',
    },
    {
      id: 'jellies',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 20, y: 146, w: 196, h: 172 },
      label: '3 jellyfish and 4 jellyfish',
      say: 'Three jellyfish lanterns… and four!',
      count: { a: jellyPts(3), b: jellyPts(4) },
    },
    {
      id: 'splash',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'ellipse', cx: 650, cy: 106, rx: 94, ry: 54 },
      label: 'Blue or pink Splash?',
      say: 'Splash is blue… and pink!',
    },
    {
      id: 'wheels',
      kind: 'shape',
      theme: 'shapes',
      hit: { type: 'rect', x: 592, y: 410, w: 112, h: 60 },
      label: 'Round or triangle wheels?',
      say: 'Round wheels… and wobbly triangle wheels!',
    },
    {
      id: 'fans',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 22, y: 474, w: 214, h: 110 },
      label: '3 fish fans and 4 fish fans',
      say: 'Three cheering fish… and four!',
      count: { a: fanPts(3), b: fanPts(4) },
    },
    {
      id: 'pinch',
      kind: 'position',
      theme: 'position',
      hit: { type: 'rect', x: 336, y: 494, w: 128, h: 84 },
      label: 'Claws up or claws down?',
      say: "Pinch's claws are down… and up high!",
    },
    // big-kid extras
    {
      id: 'drum',
      kind: 'size',
      theme: 'size',
      hit: { type: 'rect', x: 280, y: 334, w: 94, h: 90 },
      label: 'Big drum or small drum?',
      say: 'A big bass drum… and a little one!',
    },
    {
      id: 'hat',
      kind: 'remove',
      theme: 'memory',
      hit: { type: 'circle', cx: SHELBY[0], cy: 258, r: 46 },
      label: 'Sun hat or no sun hat?',
      say: 'Shelby has a sun hat… and now she does not!',
    },
    {
      id: 'banner',
      kind: 'pattern',
      theme: 'patterns',
      hit: { type: 'rect', x: 344, y: 108, w: 90, h: 62 },
      label: 'Banner pattern mix-up',
      say: 'Pink, yellow, pink, yellow… oops, the pattern is mixed up!',
    },
    {
      id: 'watcher',
      kind: 'direction',
      theme: 'left-right',
      hit: { type: 'circle', cx: WATCHERS[1][0], cy: WATCHERS[1][1], r: 38 },
      label: 'Fish faces left or right?',
      say: 'This little fish looks this way… and that way!',
    },
    {
      id: 'star',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'circle', cx: STAR[0], cy: STAR[1], r: 36 },
      label: 'Yellow or purple starfish?',
      say: 'The starfish is yellow… and purple!',
    },
  ],
  draw(c) {
    let s = defs(reefDefs());

    /* ---------------- the reef avenue */
    s += water({ surface: 34, rays: 6, seed: 9 });
    s += farReef(318, { color: '#A6D9E4', seed: 11, height: 78 });
    // distant crowds of fish along the far reef
    s += g0(fishSchool(300, 272, { count: 5, color: '#CDEFF4', s: 0.8, seed: 3, stripe: false }), 0.85);
    s += g0(fishSchool(560, 270, { count: 5, color: '#CDEFF4', s: 0.8, seed: 8, stripe: false, flip: true }), 0.85);
    s += lampPost(384, 324, 124, R.peach) + lampPost(574, 330, 112, '#FFB8D6') + lampPost(772, 330, 128, R.lilac);
    s += sand(436, { seed: 21, wave: 8 });
    s += confetti(5, 26, { x: 230, y: 160, w: 540, h: 110 });
    s += confetti(9, 10, { x: 20, y: 40, w: 200, h: 30 });

    /* ---------------- top left: little watchers near the surface */
    WATCHERS.forEach(([x, y, col], i) => (s += tinyFish(x, y, WATCH_S, col, { flip: i === 1 && c.on('watcher') })));

    /* ---------------- Splash leads with the banner of bubbles */
    const balls: string[] = BALL_X.map((_, i) => (i % 2 ? YELLOW : PINK));
    if (c.on('banner')) [balls[3], balls[4]] = [balls[4], balls[3]];
    s += banner(balls);
    s += bubbles(14, 8, { x: 250, y: 140, w: 320, h: 26 }, { min: 3, max: 6, opacity: 0.85 });
    s += splash(SPL[0], SPL[1], { s: SPL[2], mood: 'joy', pose: 'wave', color: c.pick('splash', '#9CC9FF', '#FFB8D6'), belly: c.pick('splash', '#EAF5FF', '#FFF0F6') });
    s += bubble(748, 70, 6) + bubble(762, 52, 4) + bubble(740, 140, 5);

    /* ---------------- the jellyfish lantern float */
    const jellies = JELLIES.slice(0, c.pick('jellies', 3, 4));
    for (const [x, y] of jellies) s += path(`M${KNOT[0]} ${KNOT[1] - 4}Q${n((x + KNOT[0]) / 2)} ${n(y + 70)} ${x} ${y + 6}`, 'none', stroke(P.inkSoft, 1.6));
    jellies.forEach(([x, y, col], i) => (s += softGlow(x, y + 4, 36, lighten(col, 0.3), 1.3) + jellyfish(x, y, JELLY_S, col, { tentacles: 4, mood: i % 2 ? 'joy' : 'happy', spots: true })));
    s += lanternCart();

    /* ---------------- Inky, the one-octopus drum band */
    s += platform(202, 380, 414, R.peach, [232, 350], R.lilac);
    s += inky(INKY[0], INKY[1], { s: INKY[2], pose: 'cheer', mood: 'joy', bow: R.brights[0], shadow: false });
    const drumR = c.pick('drum', 38, 26);
    s += bassDrum(DRUM_X, 416, drumR);
    s += mallet(292, 352, 312, 382) + cymbal(194, 338);
    s += sparkle(370, 330, 7, '#FFF3C8') + sparkle(352, 312, 4, '#FFF3C8');

    /* ---------------- the turtle-shell float with Shelby on top */
    s += turtleFloat(SHELL_X, 414, c.pick('float', '#F6B783', '#8FDDB8'));
    s += shelby(SHELBY[0], SHELBY[1], { s: SHELBY[2], pose: 'wave', mood: 'joy', shadow: false });
    if (!c.on('hat')) s += place(sunHat(0, -158, 44, '#FFB8D6'), SHELBY[0], SHELBY[1], SHELBY[2]);
    s += garland(SHELL_X, 362);

    /* ---------------- Marina pulls Coral in the seahorse carriage */
    s += carriage(c.pick('wheels', 'round', 'triangle'));
    s += marina(MAR[0], MAR[1], { s: MAR[2], mood: 'joy', flower: R.lemon, look: 0.6 });

    /* ---------------- the front-row crowd */
    s += path('M-10 520C80 498 160 512 250 506C360 498 460 520 560 508C660 498 740 512 810 504V610H-10Z', url('rfSand'));
    s += path('M-10 520C80 498 160 512 250 506C360 498 460 520 560 508C660 498 740 512 810 504', 'none', { ...stroke(R.sandDeep, 4), opacity: 0.8 });
    s += anemone(30, 600, 0.7, R.coral) + fanCoral(258, 560, 0.55, R.lilac) + branchCoral(302, 596, 0.5, R.peach);
    s += brainCoral(520, 596, 0.6, R.mint) + tubeCoral(574, 590, 0.5, R.lemon, { tubes: 4 });
    s += urchin(718, 596, 0.6, R.lilacDeep) + seaGrass(770, 600, 0.8, R.kelp, 5) + seaGrass(470, 600, 0.6, R.mint, 4, { flip: true });
    s += scallop(236, 590, 0.6, R.peach, { rot: -12 }) + scallop(700, 548, 0.5, '#FFB8D6', { rot: 10 });

    // fish fans cheering
    FANS.slice(0, c.pick('fans', 3, 4)).forEach(([x, y, col, st], i) => (s += coralFish(x, y, { s: FAN_S, mood: 'joy', color: col, stripe: st, flip: i === 2, look: i === 2 ? -0.6 : 0.6 })));
    s += tinyFish(748, 520, 1.1, R.peach) + tinyFish(712, 488, 1, '#FFB8D6') + tinyFish(770, 470, 0.9, R.lemon, { flip: true });

    // Pinch in the front row
    s += pinch(PINCH[0], PINCH[1], { s: PINCH[2], pose: c.pick('pinch', 'stand', 'cheer'), mood: 'joy' });
    s += starfish(STAR[0], STAR[1], STAR[2], c.pick('star', '#FFE38A', '#C9AEFF'), { rot: 10, mood: 'happy' });

    s += sparkle(230, 60, 7) + sparkle(470, 52, 6) + sparkle(30, 460, 6) + sparkle(770, 410, 7) + sparkle(540, 470, 5);
    return s;
  },
  sticker: {
    id: 'st-cc-11',
    name: 'Drummer Inky',
    draw: () =>
      defs(reefDefs()) +
      circle(100, 104, 86, '#FFE9F2', { opacity: 0.85 }) +
      inky(78, 176, { s: 0.9, pose: 'cheer', mood: 'joy', bow: R.brights[0] }) +
      bassDrum(136, 184, 40) +
      mallet(144, 76, 132, 140) +
      partyBall(34, 54, 11, '#FFE38A') +
      partyBall(172, 44, 9, '#FFB8D6') +
      sparkle(176, 96, 8) +
      sparkle(24, 112, 6),
  },
};

/** Group with an opacity. */
function g0(art: string, opacity: number): string {
  return `<g opacity="${opacity}">${art}</g>`;
}

