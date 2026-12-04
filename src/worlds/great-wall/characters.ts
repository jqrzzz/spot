/**
 * Great Wall of China — the local cast.
 *
 *  - Jinjin — a golden pheasant chick: round coral body, golden head with a bright swoopy crest,
 *             an orange barred cape, little blue wings and a long, stripy, flowing tail.
 *             Options: crest colour, tail stripes (count), tail colour, a little scarf.
 *             Poses: 'stand' | 'wave' | 'hold' | 'cheer' | 'hop' (bouncing up, wings flapping).
 *  - Swallows — a little crowd of barn swallows darting over the wall, with a `count` option and
 *             `swallowPoints()` for counting badges.
 *
 * The visiting cast (Dumpling, Ren, Kumo, Suki, Goldie) comes from `../lantern-valley/characters.ts`.
 * Jinjin is drawn around her ground point (0,0) and placed with `place()`; her face is the shared
 * `face()` so she belongs to the Little Wonder family.
 */
import { P, circle, darken, ellipse, face, g, lighten, n, path, range, rng, shine, stroke } from '../../art/kit.ts';
import type { Mood } from '../../art/kit.ts';
import { scarfWrap } from '../lantern-valley/characters.ts';
import { cubicFrame, featherBand, place, vshadow } from './props.ts';
import type { Pt } from './props.ts';

/* ------------------------------------------------------------------ Jinjin the golden pheasant chick */

const PHEASANT = {
  body: '#FF9F8E',
  belly: '#FFD8C4',
  head: '#FFE6A2',
  crest: '#FFC83F',
  cape: '#FFB066',
  capeBar: '#D9784F',
  wing: '#8EC6F2',
  tail: '#F6C47E',
  tailBar: '#B9785E',
  beak: '#FFB65C',
  leg: '#F29A72',
};

export type JinjinPose = 'stand' | 'wave' | 'hold' | 'cheer' | 'hop';

export interface JinjinOpts {
  s?: number;
  mood?: Mood;
  /** Pupils: -1 looks left, 1 looks right. */
  look?: number;
  /** Mirror: tail on the right. */
  flip?: boolean;
  pose?: JinjinPose;
  /** Something held in front (local coords, drawn over the body and under the wings); paws meet near JINJIN_HOLD. */
  holding?: string;
  shadow?: boolean;
  /** Crest colour (bright gold by default). */
  crest?: string;
  /** Dark stripes across the long tail feather (0–7). Default 4. */
  stripes?: number;
  /** Tail colour. */
  tail?: string;
  /** Little knitted scarf (colour), or false. */
  scarf?: string | false;
  /** Cape (neck ruff) colour. */
  cape?: string;
  /** Wing colour. */
  wing?: string;
}

/** Where Jinjin's wing tips meet in the 'hold' pose (local, s = 1). */
export const JINJIN_HOLD: Pt = [0, -30];
/** Tip of the raised right wing in 'wave' (local, s = 1) — kite strings tie on here. */
export const JINJIN_WAVE_TIP: Pt = [52, -98];

/** The long striped tail feather (local cubic, s = 1). */
const TAIL_MAIN: [Pt, Pt, Pt, Pt] = [
  [-18, -42],
  [-66, -38],
  [-96, -72],
  [-116, -124],
];

/** Where along the tail feather (0–1) the i-th of k stripes sits. */
const stripeT = (i: number, k: number): number => 0.24 + ((i + 0.5) * 0.7) / k;

/** Scene centres of the dark stripes on Jinjin's tail, for `jinjin(x, y, { s, stripes, flip, pose })`. */
export function jinjinStripePoints(x: number, y: number, o: { s?: number; stripes?: number; flip?: boolean; pose?: JinjinPose } = {}): Pt[] {
  const s = o.s ?? 1;
  const k = Math.max(0, Math.min(7, o.stripes ?? 4));
  const lift = o.pose === 'hop' ? 18 : 0;
  return range(k).map((i) => {
    const [lx, ly] = cubicFrame(TAIL_MAIN, stripeT(i, k));
    return [n(x + (o.flip ? -lx : lx) * s), n(y + (ly - lift) * s)] as Pt;
  });
}

/** Wing rotations [left, right] for a pose (0 = hanging straight down). */
function wingRot(pose: JinjinPose): [number, number] {
  switch (pose) {
    case 'wave':
      return [16, -150];
    case 'cheer':
      return [150, -150];
    case 'hop':
      return [128, -128];
    case 'hold':
      return [-40, 40];
    default:
      return [16, -16];
  }
}

/** A little rounded wing; shoulder at (x, y), pointing down before rotation. ≈ 44 long. */
function wing(x: number, y: number, rot: number, color: string): string {
  const ln = darken(color, 0.38);
  const d = 'M-10 0C-18 14 -16 32 -6 42C0 47 9 44 11 34C13 20 11 8 8 0Z';
  const a =
    path(d, color, stroke(ln, 3.2)) +
    path('M-12 28C-6 40 4 44 10 34', 'none', stroke(darken(color, 0.16), 5)) +
    path('M-8 18Q0 22 8 18M-10 28Q-2 32 8 28', 'none', { ...stroke('#FFFFFF', 2), opacity: 0.6 }) +
    path(d, 'none', stroke(ln, 3.2));
  return g(a, { transform: `translate(${n(x)} ${n(y)}) rotate(${n(rot)})` });
}

/**
 * Jinjin, a golden pheasant chick (≈ 185 tall to the crest tip and ≈ 170 wide with her tail at
 * s = 1; ground point between her feet). She faces the viewer; her tail sweeps up behind her on
 * the left (on the right when `flip`).
 */
export function jinjin(x: number, y: number, o: JinjinOpts = {}): string {
  const s = o.s ?? 1;
  const pose = o.pose ?? 'stand';
  const lift = pose === 'hop' ? 18 : 0;
  const crest = o.crest ?? PHEASANT.crest;
  const tailC = o.tail ?? PHEASANT.tail;
  const capeC = o.cape ?? PHEASANT.cape;
  const wingC = o.wing ?? PHEASANT.wing;
  const bodyL = darken(PHEASANT.body, 0.36);
  const headL = darken(PHEASANT.head, 0.42);
  let a = o.shadow === false ? '' : vshadow(-14, 0, lift ? 44 : 56, lift ? 7 : 9, 0.22);
  if (lift) a += path('M-34 -6q-6 -8 -2 -16M34 -6q6 -8 2 -16', 'none', { ...stroke('#FFFFFF', 3.4), opacity: 0.9 }) + path('M-34 -6q-6 -8 -2 -16M34 -6q6 -8 2 -16', 'none', { ...stroke(P.inkSoft, 1.6), opacity: 0.5 });
  let b = '';
  // tail: a shorter under-feather, then the long striped feather
  const under: [Pt, Pt, Pt, Pt] = [
    [-16, -32],
    [-54, -16],
    [-88, -30],
    [-104, -66],
  ];
  const main = TAIL_MAIN;
  const ul = darken(tailC, 0.4);
  const uc = lighten(tailC, 0.3);
  b += path(featherBand(under, 24, 9, 0, 1, { tip: true }), uc, stroke(ul, 3));
  b += path(featherBand(under, 24, 9, 0.78, 1, { tip: true }), darken(tailC, 0.08));
  b += path(featherBand(under, 24, 9, 0, 1, { tip: true }), 'none', stroke(ul, 3));
  b += path(featherBand(main, 32, 11, 0, 1, { tip: true }), tailC, stroke(ul, 3.2));
  b += path(featherBand(main, 6, 2, 0.1, 0.95), lighten(tailC, 0.45), { opacity: 0.8 });
  const k = Math.max(0, Math.min(7, o.stripes ?? 4));
  for (let i = 0; i < k; i++) {
    const t = stripeT(i, k);
    b += path(featherBand(main, 32, 11, t - 0.05, t + 0.05, { steps: 3 }), PHEASANT.tailBar);
  }
  b += path(featherBand(main, 32, 11, 0, 1, { tip: true }), 'none', stroke(ul, 3.2));
  // raised wings go behind the body
  const [rl, rr] = wingRot(pose);
  const up = (r: number) => Math.abs(r) > 90;
  if (up(rl)) b += wing(-30, -62, rl, wingC);
  if (up(rr)) b += wing(30, -62, rr, wingC);
  // legs and three-toed feet
  if (!lift) {
    const legs = 'M-11 -14L-13 -1M11 -14L13 -1';
    const toes = 'M-13 -1l-9 2M-13 -1l1 4M-13 -1l8 1M13 -1l9 2M13 -1l-1 4M13 -1l-8 1';
    b += path(legs + toes, 'none', stroke(darken(PHEASANT.leg, 0.36), 6.4)) + path(legs + toes, 'none', stroke(PHEASANT.leg, 3));
  } else {
    const legs = 'M-11 -14L-14 -4M11 -14L14 -4';
    b += path(legs, 'none', stroke(darken(PHEASANT.leg, 0.36), 6.4)) + path(legs, 'none', stroke(PHEASANT.leg, 3));
  }
  // body
  const body = 'M-37 -44C-39 -72 -20 -86 0 -86C22 -86 39 -72 37 -44C35 -18 19 -8 0 -8C-19 -8 -35 -18 -37 -44Z';
  b += path(body, PHEASANT.body, stroke(bodyL, 3.8));
  b += ellipse(1, -36, 22, 20, PHEASANT.belly);
  b += path('M-8 -26q4 4 8 0M4 -36q4 4 8 0M-12 -42q4 4 8 0', 'none', { ...stroke(darken(PHEASANT.belly, 0.14), 2.2), opacity: 0.8 });
  b += shine(-22, -66, 8, 5, -30, 0.5);
  if (o.holding) b += o.holding;
  if (!up(rl)) b += wing(-30, -62, rl, wingC);
  if (!up(rr)) b += wing(30, -62, rr, wingC);
  // orange barred cape (neck ruff)
  const cl = darken(capeC, 0.36);
  b += path('M-33 -82Q0 -70 33 -82L34 -72Q28 -60 17 -64Q8 -55 0 -62Q-8 -55 -17 -64Q-28 -60 -34 -72Z', capeC, stroke(cl, 3));
  b += path('M-28 -70Q-22 -64 -16 -68Q-8 -61 0 -68Q8 -61 16 -68Q22 -64 28 -70', 'none', { ...stroke(PHEASANT.capeBar, 2.6), opacity: 0.85 });
  if (o.scarf) b += scarfWrap(0, -80, 32, o.scarf);
  // crest plumes, sweeping back
  const plumes: Array<[Pt, Pt, Pt, Pt]> = [
    [
      [2, -136],
      [-8, -150],
      [-24, -158],
      [-44, -156],
    ],
    [
      [4, -138],
      [-2, -158],
      [-14, -172],
      [-30, -180],
    ],
    [
      [6, -138],
      [8, -160],
      [2, -176],
      [-8, -188],
    ],
  ];
  const crL = darken(crest, 0.38);
  for (const c of plumes) b += path(featherBand(c, 19, 6, 0, 1, { tip: true }), crest, stroke(crL, 2.8));
  for (const c of plumes) b += path(featherBand(c, 4, 1.4, 0.18, 0.86), lighten(crest, 0.55), { opacity: 0.85 });
  // head and face
  b += circle(0, -108, 34, PHEASANT.head, stroke(headL, 3.8));
  b += path('M-24 -128Q-6 -142 14 -136', 'none', { ...stroke(crest, 6), opacity: 0.6 });
  b += shine(-18, -126, 8, 4.5, -30, 0.55);
  b += face({ x: 0, y: -106, s: 0.86, mood: o.mood ?? 'happy', look: o.look, gap: 14, blush: '#FF9C8A' });
  b += path('M-6 -103Q0 -106 6 -103L0 -94Z', PHEASANT.beak, stroke(darken(PHEASANT.beak, 0.4), 2));
  a += lift ? g(b, { transform: `translate(0 ${-lift})` }) : b;
  return place(a, x, y, s, o.flip);
}

/* ------------------------------------------------------------------ swallows (crowd) */

const SWALLOW = { back: '#7A8DD3', throat: '#F7A08E', belly: '#FFFFFF' };

/** A flying barn swallow centred on its body at (x, y), heading right. ≈ 80 wide at s = 1. */
export function swallow(x: number, y: number, s = 1, o: { flip?: boolean; back?: string; wings?: 'up' | 'down'; mood?: Mood; rot?: number } = {}): string {
  const back = o.back ?? SWALLOW.back;
  const L = darken(back, 0.36);
  const wingsUp = (o.wings ?? 'up') === 'up';
  let a = '';
  // far wing
  a += wingsUp ? path('M2 -6C0 -26 10 -40 20 -46C18 -32 14 -18 10 -6Z', darken(back, 0.12), stroke(L, 2.4)) : path('M2 4C2 20 12 30 22 34C18 22 14 12 10 4Z', darken(back, 0.12), stroke(L, 2.4));
  // forked tail
  a += path('M-16 0L-46 -12L-32 2L-48 12L-14 6Z', back, stroke(L, 2.4));
  // body, belly, head
  a += path('M-20 2C-16 -10 6 -14 20 -8C26 -4 26 6 18 9C6 13 -12 10 -20 2Z', back, stroke(L, 2.6));
  a += path('M-16 4C-6 11 8 11 18 6C12 2 -2 1 -16 4Z', SWALLOW.belly);
  a += circle(20, -4, 11, back, stroke(L, 2.6));
  a += ellipse(25, 3, 7, 4.6, SWALLOW.throat);
  a += path('M30 -6L38 -3L30 0Z', '#5E5274', stroke('#3D2C52', 1.4));
  a += face({ x: 22, y: -6, s: 0.3, mood: o.mood ?? 'happy', gap: 7, blush: false });
  a += ellipse(12, -10, 5, 2.4, '#FFFFFF', { opacity: 0.5, transform: 'rotate(-14 12 -10)' });
  // near wing
  a += wingsUp ? path('M-4 -4C-10 -30 4 -48 18 -54C14 -36 10 -18 6 -4Z', back, stroke(L, 2.6)) : path('M-4 4C-8 26 4 38 18 44C14 28 10 14 6 4Z', back, stroke(L, 2.6));
  return place(a, x, y, s, !!o.flip, o.rot ?? 0);
}

/** Scene centres of `swallowFlock(x, y, o)`: a loose swooping line from (x, y) to the right. */
export function swallowPoints(x: number, y: number, o: { count?: number; gap?: number; s?: number; seed?: number } = {}): Pt[] {
  const s = o.s ?? 1;
  const gap = o.gap ?? 70 * s;
  const r = rng(o.seed ?? 3);
  return range(Math.max(0, o.count ?? 3)).map((i) => [n(x + i * gap + (r() - 0.5) * 10 * s), n(y + Math.sin(i * 1.4) * 18 * s + (r() - 0.5) * 8 * s)] as Pt);
}

/** `count` swallows darting in a loose line (wings alternating up and down). */
export function swallowFlock(x: number, y: number, o: { count?: number; gap?: number; s?: number; seed?: number; flip?: boolean; back?: string } = {}): string {
  return swallowPoints(x, y, o)
    .map(([px, py], i) => swallow(px, py, o.s ?? 1, { flip: o.flip, back: o.back, wings: i % 2 ? 'down' : 'up', rot: (i % 3) * 6 - 6 }))
    .join('');
}
