/**
 * Machu Picchu — the local cast.
 *
 *  - Lulu   — a fluffy baby llama (the local mascot) with a woolly topknot, long banana ears and a
 *             woven blanket over her shoulders. Blanket colours and pattern, ear tassels, a pom-pom
 *             necklace, the topknot colour and a flower are all options for making differences.
 *  - Grazing llamas — the grown-up herd seen side-on on the terraces (head up or grazing), with
 *             `llamaHerd()` + `herdPoints()` for counting badges.
 *  - Condor — a big, gentle Andean condor soaring on wide fingered wings.
 * The visiting jungle friends (Mango, Snooze, Pepper, Bongo, Luna and Zip) come from
 * `../rainforest-canopy/characters.ts`.
 *
 * Every character is drawn around a local anchor and placed with `place()`: Lulu and the grazers on
 * their ground point, the condor on its body centre. Faces come from the shared `face()`.
 */
import { P, circle, darken, ellipse, face, g, lighten, n, path, range, rect, rng, shine, stroke } from '../../art/kit.ts';
import type { Mood } from '../../art/kit.ts';
import { MC, mshadow, place, tinyFlower } from './props.ts';
import type { Weave } from './props.ts';

type Pt = [number, number];
type Blob = [number, number, number, number];

/** One path of ellipses [cx, cy, rx, ry] grown by `grow` (two of these give a fluffy shape with ONE clean outline). */
function blobD(shapes: Blob[], grow = 0): string {
  return shapes
    .map(([cx, cy, rx, ry]) => {
      const a = rx + grow;
      const b = ry + grow;
      return `M${n(cx - a)} ${n(cy)}a${n(a)} ${n(b)} 0 1 0 ${n(a * 2)} 0a${n(a)} ${n(b)} 0 1 0 ${n(-a * 2)} 0`;
    })
    .join('');
}

/** Fluffy silhouette: the outline layer and the fill layer (2 elements). */
function fluff(shapes: Blob[], fill: string, line: string, w = 4): string {
  return path(blobD(shapes, w / 2), line) + path(blobD(shapes, -w / 2), fill);
}

/** Ring of wool bumps around an ellipse, from angle a0 to a1 (degrees, 0 = right, 90 = down). */
function woolRing(cx: number, cy: number, rx: number, ry: number, bump: number, a0: number, a1: number, step = 26): Blob[] {
  const out: Blob[] = [[cx, cy, rx, ry]];
  const k = Math.max(2, Math.round((a1 - a0) / step));
  for (let i = 0; i <= k; i++) {
    const a = ((a0 + ((a1 - a0) * i) / k) * Math.PI) / 180;
    out.push([cx + Math.cos(a) * rx * 0.92, cy + Math.sin(a) * ry * 0.92, bump, bump]);
  }
  return out;
}

/* ------------------------------------------------------------------ Lulu the baby llama */

const LLAMA = { wool: '#FFF6E8', line: '#A98C86', muzzle: '#FFE6DA', ear: '#FFC2CC', hoof: '#9C7C7C', belly: '#FFFFFF' };

export type LuluPose = 'stand' | 'wave' | 'hold' | 'cheer' | 'hop';

export interface LuluOpts {
  s?: number;
  mood?: Mood;
  /** Pupils: -1 looks left, 1 looks right. */
  look?: number;
  /** Mirror (her tail and the tilt of her head swap sides). */
  flip?: boolean;
  /** 'hop' is a bouncy baby-llama jump: she floats above her ground point with her legs tucked. */
  pose?: LuluPose;
  /** Something held in front (local coords, drawn over the blanket, under the front legs). */
  holding?: string;
  shadow?: boolean;
  /** Wool colour. */
  wool?: string;
  /** Woven blanket colours [field, border, pattern], or false for none. */
  blanket?: [string, string, string] | false;
  /** Pattern woven across the blanket. */
  pattern?: Weave;
  /** Yarn tassels hanging from her ears [left, right], or false. */
  tassels?: [string, string] | false;
  /** Pom-pom necklace colours (one pom each, 1–5), or false. */
  necklace?: string[] | false;
  /** Topknot colour (defaults to the wool). */
  topknot?: string;
  /** A little flower tucked into the topknot (colour), or false. */
  flower?: string | false;
}

/** Local front-leg end points [left, right] as [x0, y0, x1, y1, bend] for a pose. */
function luluArms(pose: LuluPose): Array<[number, number, number, number, number]> {
  const sy = -96;
  const sx = 34;
  switch (pose) {
    case 'wave':
      return [
        [-sx, sy, -sx - 12, sy + 34, -6],
        [sx, sy, sx + 40, sy - 40, 12],
      ];
    case 'cheer':
    case 'hop':
      return [
        [-sx, sy, -sx - 38, sy - 42, -12],
        [sx, sy, sx + 38, sy - 42, 12],
      ];
    case 'hold':
      return [
        [-sx, sy, -14, sy + 26, -10],
        [sx, sy, 14, sy + 26, 10],
      ];
    default:
      return [
        [-sx, sy, -sx - 10, sy + 34, -6],
        [sx, sy, sx + 10, sy + 34, 6],
      ];
  }
}

/** A yarn tassel hanging from (x, y): a knot and a little brush of strands. */
function tassel(x: number, y: number, color: string): string {
  const ln = darken(color, 0.38);
  const d = `M${n(x)} ${n(y + 4)}l-4 15M${n(x)} ${n(y + 4)}l0 17M${n(x)} ${n(y + 4)}l4 15`;
  return path(d, 'none', stroke(ln, 5.4)) + path(d, 'none', stroke(color, 3)) + circle(x, y, 5.4, color, stroke(ln, 2.2)) + circle(x - 1.8, y - 1.8, 1.6, '#FFFFFF', { opacity: 0.8 });
}

/** One long banana ear (local base at 0,0 pointing up, ≈ 18 × 50), rotated by `rot`. */
function ear(x: number, y: number, rot: number, wool: string, line: string): string {
  const d = 'M-9 0C-13 -18 -10 -38 1 -50C11 -38 12 -18 9 0Z';
  const inner = 'M-4 -4C-7 -18 -5 -32 1 -41C6 -32 7 -18 4 -4Z';
  return g(path(d, wool, stroke(line, 3.6)) + path(inner, LLAMA.ear), { transform: `translate(${n(x)} ${n(y)}) rotate(${n(rot)})` });
}

/** The woven blanket draped over Lulu's shoulders (front view), local coords. */
function shawl(colors: [string, string, string], pattern: Weave): string {
  const [field, border, mark] = colors;
  const ln = darken(field, 0.42);
  const outline = 'M-24 -116Q0 -106 24 -116L50 -88Q55 -74 46 -66Q0 -52 -46 -66Q-55 -74 -50 -88Z';
  let a = path(outline, field, stroke(ln, 3.4));
  // border band along the hem
  a += path('M-46 -72Q0 -58 46 -72', 'none', stroke(border, 7));
  // the patterned band across the middle
  const y0 = -90;
  if (pattern === 'zigzag') {
    let d = `M-42 ${y0 + 3}`;
    for (let i = 0; i < 9; i++) d += `L${n(-42 + (i + 0.5) * 9.4)} ${y0 - 5}L${n(-42 + (i + 1) * 9.4)} ${y0 + 3}`;
    a += path(d, 'none', stroke(mark, 3.6));
  } else if (pattern === 'diamonds') {
    let d = '';
    for (let i = 0; i < 5; i++) {
      const cx = -32 + i * 16;
      d += `M${cx} ${y0 - 8}L${cx + 6} ${y0}L${cx} ${y0 + 8}L${cx - 6} ${y0}Z`;
    }
    a += path(d, mark, stroke(darken(mark, 0.3), 1.4));
  } else if (pattern === 'dots') {
    let d = '';
    for (let i = 0; i < 6; i++) {
      const cx = -34 + i * 13.6;
      d += `M${n(cx - 3.4)} ${y0}a3.4 3.4 0 1 0 6.8 0a3.4 3.4 0 1 0 -6.8 0`;
    }
    a += path(d, mark);
  } else {
    a += path(`M-44 ${y0 - 4}Q0 ${y0 + 4} 44 ${y0 - 4}`, 'none', stroke(mark, 4)) + path(`M-46 ${y0 + 6}Q0 ${y0 + 14} 46 ${y0 + 6}`, 'none', stroke(border, 3));
  }
  // thin stripe near the neck and fringe on the hem
  a += path('M-26 -108Q0 -100 26 -108', 'none', stroke(border, 3.2));
  let f = '';
  for (let i = 0; i < 10; i++) {
    const t = (i + 0.5) / 10;
    const x = -44 + 88 * t;
    const y = -68 + 12 * Math.sin(Math.PI * t) * 1.05;
    f += `M${n(x)} ${n(y)}l${n((t - 0.5) * 4)} 8`;
  }
  a += path(f, 'none', stroke(darken(border, 0.25), 2.6));
  a += path(outline, 'none', stroke(ln, 3.4));
  a += path('M-40 -86Q-34 -100 -22 -108', 'none', { ...stroke('#FFFFFF', 3), opacity: 0.45 });
  return a;
}

/**
 * Lulu the baby llama (main character). ≈ 230 tall (ear tips) × 120 wide at s = 1, standing on her
 * ground point; arms up adds ≈ 40 each side. 'hop' floats her ≈ 26 above the ground point.
 */
export function lulu(x: number, y: number, o: LuluOpts = {}): string {
  const s = o.s ?? 1;
  const wool = o.wool ?? LLAMA.wool;
  const L = o.wool ? darken(wool, 0.4) : LLAMA.line;
  const pose = o.pose ?? 'stand';
  const hop = pose === 'hop';
  const lift = hop ? -26 : 0;
  let base = '';
  if (o.shadow !== false) base += mshadow(0, 0, hop ? 38 : 50, hop ? 7 : 9, hop ? 0.14 : 0.2);
  if (hop) base += path('M-34 -10q-6 -8 -2 -16M34 -10q6 -8 2 -16M-12 -6q-2 -6 0 -12M12 -6q2 -6 0 -12', 'none', { ...stroke('#FFFFFF', 3), opacity: 0.85 });
  let a = '';
  // hind legs with little hooves
  for (const sx of [-1, 1]) {
    const lx = sx * 18;
    const leg = hop ? `M${lx - 10} -44V-22Q${lx - 10} -14 ${lx - 2 + sx * 6} -14H${lx + 2 + sx * 6}Q${lx + 10} -14 ${lx + 10} -22V-44Z` : `M${lx - 11} -44V-10H${lx + 11}V-44Z`;
    a += path(leg, wool, stroke(L, 3.6));
    if (!hop) a += path(`M${lx - 12} -12H${lx + 12}V-2Q${lx + 12} 2 ${lx + 8} 2H${lx - 8}Q${lx - 12} 2 ${lx - 12} -2Z`, LLAMA.hoof, stroke(darken(LLAMA.hoof, 0.3), 2.6)) + path(`M${lx} -11V1`, 'none', stroke(darken(LLAMA.hoof, 0.35), 2.2));
    else a += ellipse(lx + sx * 4, -14, 10, 6, LLAMA.hoof, stroke(darken(LLAMA.hoof, 0.3), 2.4));
  }
  // fluffy tail
  a += fluff(
    [
      [-46, -70, 9, 9],
      [-52, -62, 8, 8],
      [-44, -58, 8, 8],
    ],
    wool,
    L,
    3.4,
  );
  // body
  a += fluff(woolRing(0, -74, 44, 38, 11, -30, 210, 24), wool, L, 4);
  a += ellipse(0, -60, 24, 20, LLAMA.belly, { opacity: 0.55 });
  a += path('M-30 -46q4 4 8 0q4 4 8 0M10 -42q4 4 8 0q4 4 8 0', 'none', { ...stroke(L, 2), opacity: 0.4 });
  // neck
  a += fluff(
    [
      [0, -122, 17, 22],
      [-15, -116, 6, 6],
      [15, -118, 6, 6],
      [-15, -130, 6, 6],
      [15, -132, 6, 6],
    ],
    wool,
    L,
    3.6,
  );
  // blanket
  if (o.blanket !== false) a += shawl(o.blanket ?? [MC.pink, MC.lemon, '#FFFFFF'], o.pattern ?? 'zigzag');
  else a += path('M-20 -108q8 4 16 0M4 -108q8 4 16 0', 'none', { ...stroke(L, 2), opacity: 0.4 });
  // pom-pom necklace
  if (o.necklace) {
    const poms = o.necklace.slice(0, 5);
    a += path('M-28 -126Q0 -106 28 -126', 'none', stroke(MC.ropeLine, 2.6));
    poms.forEach((c, i) => {
      const t = poms.length === 1 ? 0.5 : 0.06 + (0.88 * i) / (poms.length - 1);
      const px = -28 + 56 * t;
      const py = -126 + 40 * t * (1 - t) + 5;
      a += circle(px, py, 9, c, stroke(darken(c, 0.36), 2.2)) + circle(px - 2.6, py - 2.8, 2.4, '#FFFFFF', { opacity: 0.8 });
    });
  }
  if (o.holding) a += o.holding;
  // front legs
  for (const [x0, y0, x1, y1, b] of luluArms(pose)) {
    const d = `M${x0} ${y0}Q${n((x0 + x1) / 2 + b)} ${n((y0 + y1) / 2)} ${x1} ${y1}`;
    a += path(d, 'none', stroke(L, 19)) + path(d, 'none', stroke(wool, 12));
    a += circle(x1, y1, 7.4, LLAMA.hoof, stroke(darken(LLAMA.hoof, 0.3), 2.4)) + path(`M${x1} ${n(y1 - 5)}V${n(y1 + 5)}`, 'none', stroke(darken(LLAMA.hoof, 0.35), 1.8));
  }
  // ears (behind the head)
  a += ear(-20, -174, -16, wool, L) + ear(20, -174, 16, wool, L);
  // head
  a += fluff(
    [
      [0, -152, 33, 29],
      [-28, -164, 7, 7],
      [28, -164, 7, 7],
    ],
    wool,
    L,
    4,
  );
  a += shine(-18, -170, 8, 4.5, -25, 0.5);
  a += ellipse(0, -138, 20, 14, LLAMA.muzzle, stroke(darken(LLAMA.muzzle, 0.18), 2));
  a += face({ x: 0, y: -157, s: 0.9, mood: o.mood ?? 'happy', look: o.look ?? 0, gap: 15, blush: '#FF9FB6' });
  a += ellipse(-5, -148, 1.9, 1.3, P.ink, { opacity: 0.6 }) + ellipse(5, -148, 1.9, 1.3, P.ink, { opacity: 0.6 });
  // woolly topknot
  const tk = o.topknot ?? wool;
  a += fluff(
    [
      [-11, -181, 9, 9],
      [0, -189, 10, 10],
      [11, -181, 9, 9],
      [-4, -178, 8, 7],
      [5, -178, 8, 7],
    ],
    tk,
    o.topknot ? darken(tk, 0.38) : L,
    3.4,
  );
  a += path('M-8 -188q4 -4 8 -2M3 -184q4 -3 7 0', 'none', { ...stroke(o.topknot ? darken(tk, 0.2) : L, 1.8), opacity: 0.5 });
  if (o.flower) a += tinyFlower(12, -190, 7, o.flower);
  // ear tassels
  if (o.tassels) a += tassel(-35, -194, o.tassels[0]) + tassel(35, -194, o.tassels[1]);
  return place(base + (lift ? g(a, { transform: `translate(0 ${lift})` }) : a), x, y, s, !!o.flip);
}

/* ------------------------------------------------------------------ grazing llamas (the herd) */

/** Coat colours for the herd. */
export const COATS = ['#FFF6E8', '#EBC59C', '#F7E3CF', '#C99B7A', '#E7DDF0'] as string[];

export interface GrazerOpts {
  color?: string;
  /** Head up (looking around) or down (nibbling grass). */
  head?: 'up' | 'down';
  /** Faces left instead of right. */
  flip?: boolean;
  mood?: Mood;
  /** A little saddle blanket on the back (colour), or false. */
  blanket?: string | false;
  /** Tassel colour on the ears, or false. */
  tassel?: string | false;
}

/** A grown-up llama seen side-on, facing right, on its ground point. ≈ 120 long × 124 tall (head up) at s = 1. */
export function grazer(x: number, y: number, s: number, o: GrazerOpts = {}): string {
  const color = o.color ?? COATS[0];
  const L = darken(color, 0.42);
  const far = darken(color, 0.1);
  const down = o.head === 'down';
  let a = mshadow(0, 0, 50, 6);
  // legs (far pair darker)
  const leg = (lx: number, c: string): string => rect(lx - 5, -34, 10, 32, 4, c, stroke(L, 2.6)) + rect(lx - 6, -6, 12, 7, 3, LLAMA.hoof, stroke(darken(LLAMA.hoof, 0.3), 2));
  a += leg(-24, far) + leg(26, far) + leg(-34, color) + leg(16, color);
  // tail and body
  a += fluff(
    [
      [-46, -56, 7, 8],
      [-50, -48, 6, 6],
    ],
    color,
    L,
    3,
  );
  a += fluff(woolRing(-6, -46, 40, 19, 8, -10, 190, 26), color, L, 3.4);
  if (o.blanket) {
    const bl = darken(o.blanket, 0.38);
    a += path('M-26 -66Q-6 -72 14 -66L18 -44Q-6 -40 -30 -44Z', o.blanket, stroke(bl, 2.6)) + path('M-28 -52Q-6 -48 16 -52', 'none', stroke('#FFFFFF', 3)) + path('M-28 -46l-1 5M-20 -45l0 5M-12 -44l0 5M-4 -44l0 5M4 -44l0 5M12 -45l1 5', 'none', stroke(bl, 2));
  }
  a += shine(-24, -60, 10, 4, -10, 0.45);
  // neck + head
  const neck: Blob[] = down
    ? [
        [26, -54, 12, 13],
        [38, -42, 10, 11],
        [48, -32, 9, 10],
      ]
    : [
        [24, -60, 12, 13],
        [29, -76, 10, 12],
        [32, -92, 9, 11],
      ];
  a += fluff(neck, color, L, 3.2);
  const [hx, hy, rot] = down ? [58, -24, 30] : [38, -106, 0];
  let head = '';
  // ears
  const earRot = down ? -50 : 0;
  head += g(path('M-5 0C-7 -9 -5 -18 1 -24C6 -18 7 -9 5 0Z', color, stroke(L, 2.6)), { transform: `translate(-8 -9) rotate(${-12 + earRot})` });
  head += g(path('M-5 0C-7 -9 -5 -18 1 -24C6 -18 7 -9 5 0Z', far, stroke(L, 2.6)), { transform: `translate(2 -10) rotate(${10 + earRot})` });
  head += ellipse(0, 0, 14, 11, color, stroke(L, 3));
  head += ellipse(13, 3, 10, 8, lighten(color, 0.35), stroke(L, 2.6));
  head += face({ x: 1, y: -2, s: 0.4, mood: o.mood ?? (down ? 'calm' : 'happy'), look: 0.6, gap: 6, blush: false });
  head += circle(19, 1, 1.4, P.ink, { opacity: 0.6 });
  if (o.tassel) head += circle(-10, -15, 3.6, o.tassel, stroke(darken(o.tassel, 0.36), 1.6)) + path('M-10 -12l-1 7M-10 -12l2 6', 'none', stroke(o.tassel, 2));
  a += g(head, { transform: `translate(${hx} ${hy}) rotate(${rot})` });
  if (down) a += path('M64 -2q4 -8 2 -14M70 -2q2 -6 6 -10', 'none', stroke('#6DC184', 3));
  return place(a, x, y, s, !!o.flip);
}

/** Scene centre (body) of a grazer on (x, y) at scale s, for count badges. */
export const grazerPoint = (x: number, y: number, s: number): Pt => [x - 6 * s, y - 50 * s];

/** Ground points of a herd strung loosely along a line from (x, y): every other llama stands a little higher (further back). */
export function herdSpots(x: number, y: number, count: number, o: { s?: number; spread?: number; flip?: boolean; seed?: number } = {}): Array<[number, number, number]> {
  const s = o.s ?? 1;
  const sp = (o.spread ?? 1) * s;
  const dir = o.flip ? -1 : 1;
  const r = rng(o.seed ?? 4);
  return range(count).map((i) => {
    const back = i % 2 === 1;
    return [x + dir * i * 96 * sp + (r() - 0.5) * 10 * sp, y - (back ? 16 * s : 0) + (r() - 0.5) * 6 * s, back ? s * 0.9 : s] as [number, number, number];
  });
}

/** Count-badge points of a llamaHerd with the same arguments. */
export const herdPoints = (x: number, y: number, count: number, o: { s?: number; spread?: number; flip?: boolean; seed?: number } = {}): Pt[] => herdSpots(x, y, count, o).map(([hx, hy, hs]) => grazerPoint(hx, hy, hs));

/** A loose herd of `count` grazing llamas (back ones drawn first), coats cycling through `colors`. */
export function llamaHerd(x: number, y: number, o: { count?: number; s?: number; spread?: number; flip?: boolean; seed?: number; colors?: string[]; blankets?: Array<string | false> } = {}): string {
  const colors = o.colors ?? COATS;
  const spots = herdSpots(x, y, o.count ?? 3, o).map((p, i) => [...p, i] as [number, number, number, number]);
  return spots
    .sort((p, q) => p[1] - q[1])
    .map(([hx, hy, hs, i]) => grazer(hx, hy, hs, { color: colors[i % colors.length], head: i % 2 ? 'up' : 'down', flip: o.flip, blanket: o.blankets ? o.blankets[i % o.blankets.length] : false }))
    .join('');
}

/* ------------------------------------------------------------------ the condor */

export interface CondorOpts {
  /** Faces left instead of right. */
  flip?: boolean;
  mood?: Mood;
  /** Wing colour. */
  wing?: string;
  /** Tilt of the whole bird (degrees). */
  tilt?: number;
}

/**
 * An Andean condor soaring on wide, fingered wings, centred on its body, head turned to the right
 * (flip for left). ≈ 320 wide × 100 tall at s = 1.
 */
export function condor(x: number, y: number, s: number, o: CondorOpts = {}): string {
  const wing = o.wing ?? '#7C77A6';
  const wl = darken(wing, 0.42);
  const band = '#F1EEFA';
  const skin = '#F4C9C2';
  const sl = darken(skin, 0.4);
  const wingD =
    'M-10 -12C-30 -26 -50 -34 -72 -34C-96 -34 -116 -32 -130 -30Q-150 -42 -154 -34Q-152 -28 -136 -24Q-158 -26 -158 -18Q-154 -13 -137 -16Q-158 -12 -155 -4Q-150 0 -134 -8Q-152 2 -147 8Q-141 11 -128 0Q-140 14 -133 18Q-126 19 -118 6Q-110 18 -100 12Q-92 20 -82 13Q-74 20 -64 13Q-56 20 -46 13Q-38 18 -28 12Q-20 16 -10 10Z';
  const bandD = 'M-14 0C-50 -6 -90 -8 -116 -2L-118 6Q-110 18 -100 12Q-92 20 -82 13Q-74 20 -64 13Q-56 20 -46 13Q-38 18 -28 12Q-20 16 -10 10Z';
  let a = '';
  for (const sx of [-1, 1]) {
    const tr = sx === 1 ? 'scale(-1 1)' : undefined;
    a += g(path(wingD, wing, stroke(wl, 3.4)) + path(bandD, band, { opacity: 0.9 }) + path('M-26 -20Q-64 -30 -110 -26M-30 -10Q-70 -16 -106 -12M-132 -26L-146 -32M-134 -19L-150 -19M-133 -10L-148 -6M-128 -2L-140 6', 'none', { ...stroke(lighten(wing, 0.35), 2.4), opacity: 0.7 }) + path(wingD, 'none', stroke(wl, 3.4)), { transform: tr });
  }
  // tail fan and body
  a += path('M-14 14L-18 34Q0 40 18 34L14 14Z', darken(wing, 0.1), stroke(wl, 3));
  a += ellipse(0, 4, 21, 22, wing, stroke(wl, 3.4));
  a += shine(-8, -4, 6, 3.4, -20, 0.4);
  // white ruff
  a += fluff(
    [
      [-12, -14, 8, 7],
      [0, -10, 9, 7],
      [12, -14, 8, 7],
      [-6, -20, 8, 6],
      [6, -20, 8, 6],
    ],
    '#FFFFFF',
    '#B9B3D2',
    3,
  );
  // head, turned to the right
  let h = circle(0, 0, 14, skin, stroke(sl, 3));
  h += path('M-6 -12Q-2 -22 4 -16Q8 -22 10 -12Z', '#E79AA6', stroke(darken('#E79AA6', 0.35), 2));
  h += path('M10 -2C18 -4 24 0 22 6C20 10 16 8 14 6C12 4 10 4 10 2Z', '#FFF1D8', stroke('#B39A80', 2.2));
  h += face({ x: 1, y: -1, s: 0.5, mood: o.mood ?? 'happy', look: 0.7, gap: 7, blush: '#FF9FB0' });
  a += g(h, { transform: 'translate(2 -28)' });
  return place(a, x, y, s, !!o.flip, o.tilt ?? 0);
}
