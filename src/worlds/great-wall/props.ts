/**
 * Great Wall of China — scenery & props.
 *
 * The long stone wall snaking over green mountain ridges, drawn cute and pastel: warm sandstone
 * ribbons with crenellated walkways, square watchtowers (with an optional little tiled pavilion on
 * top), a near wall walk seen in perspective, straight battlements, rolling ridges and far lilac
 * mountains for day, golden afternoon and moonlit night. Around it: round trees and autumn maples,
 * falling maple leaves, wildflowers, a flower pot, a gingham picnic blanket, a centipede dragon
 * kite, a star / heart kite, a kite reel, wind streaks, a pinwheel, a shooting star, a rabbit
 * lantern on wheels, a plate of mooncakes and a low wooden table.
 *
 * Reuses Lantern Festival Valley helpers (sun, moon, lanterns, kites, food) — `wallDefs()` already
 * includes `valleyDefs()`, so include `wallDefs()` exactly once per picture. All our gradient ids
 * start with `gw`. Same house rules as every Little Wonder world: soft pastels, plum-tinted
 * outlines, light from the upper left, everything drawn around an anchor and placed with `place()`.
 * No text, no flags, no religious symbols: walls, towers, landscape, food, crafts and festivals.
 */
import { circle, darken, defs, ellipse, face, g, heart, lighten, linear, mix, n, path, polar, radial, range, rect, rng, scatter, shine, sparkle, star, stroke, url } from '../../art/kit.ts';
import type { Mood } from '../../art/kit.ts';
import { V, blossom, mist, mooncake, mountain, place, valleyDefs, vshadow } from '../lantern-valley/props.ts';
import type { Box, Pt, Time } from '../lantern-valley/props.ts';

export type { Box, Pt, Time };
export { place, vshadow };

/* ------------------------------------------------------------------ palette */

/** Great Wall tones. */
export const GW = {
  // ground & plants
  grass: '#B5E3A6',
  grassDeep: '#86CC8E',
  grassLine: '#529E74',
  tree: '#8AD39A',
  treeLine: '#4E9A6E',
  trunk: '#C9A08A',
  trunkLine: '#80596A',
  // autumn
  maple: '#F4867A',
  mapleDeep: '#DB6474',
  amber: '#FFAE63',
  gold: '#FFD36A',
  // festival & crafts
  red: '#F47C86',
  roof: '#86A9E0',
  pillar: '#F47C86',
  paper: '#FFF9EE',
  wood: '#E6B98E',
  woodLine: '#8E5D45',
  /** Gingham / kite / craft colours that stay distinct at a glance. */
  brights: ['#FF8FB0', '#FFB35C', '#7FC8FF', '#A98BFF', '#6FD6A4', '#FFD45C'] as string[],
  lanterns: V.lanterns,
} as const;

/** Stone tones for one time of day. */
export interface StoneTones {
  face: string;
  light: string;
  shade: string;
  line: string;
  mortar: string;
  deck: string;
  deckLine: string;
  door: string;
}

const STONE: Record<Time, StoneTones> = {
  day: { face: '#F7DDB2', light: '#FFF0D6', shade: '#EAC494', line: '#A88068', mortar: '#DDB383', deck: '#F3E2C4', deckLine: '#D3B38C', door: '#9C7486' },
  sunset: { face: '#FAD3B2', light: '#FFE7D0', shade: '#EDB898', line: '#A9786C', mortar: '#E0AA8E', deck: '#F8DDC6', deckLine: '#D9AD92', door: '#94697F' },
  night: { face: '#C2B6DE', light: '#D8D0EE', shade: '#A497CC', line: '#5E5594', mortar: '#9F93C9', deck: '#B4AAD8', deckLine: '#8D82BE', door: '#4E4A86' },
};

/** Stone colours for the time of day (for levels that draw their own little stone bits). */
export const stoneTones = (time: Time = 'day'): StoneTones => STONE[time];

/* ------------------------------------------------------------------ gradients */

/** Great Wall gradients (ids prefixed `gw`) plus the Lantern Valley ones. Include once per picture. */
export function wallDefs(): string {
  return (
    valleyDefs() +
    linear('gwSky', [
      [0, '#9ED3F6'],
      [0.55, '#CBEBFF'],
      [0.85, '#E7F7F1'],
      [1, '#F3FCEA'],
    ]) +
    linear('gwSkySet', [
      [0, '#A9B6EC'],
      [0.38, '#E0BADB'],
      [0.72, '#FFCDB6'],
      [1, '#FFE7B4'],
    ]) +
    linear('gwSkyNight', [
      [0, '#2E3580'],
      [0.5, '#4A4BA2'],
      [0.82, '#7563B4'],
      [1, '#9C7EC0'],
    ]) +
    linear('gwFar', [
      [0, '#CCD0F3'],
      [1, '#EBEEFB'],
    ]) +
    linear('gwFarSet', [
      [0, '#CBB0E0'],
      [1, '#F6D9E2'],
    ]) +
    linear('gwFarN', [
      [0, '#6E6DBE'],
      [1, '#8C84CC'],
    ]) +
    linear('gwBack', [
      [0, '#D0EDD2'],
      [1, '#B6DFC2'],
    ]) +
    linear('gwBackSet', [
      [0, '#EBD5C8'],
      [1, '#D9C3B2'],
    ]) +
    linear('gwBackN', [
      [0, '#6C72B8'],
      [1, '#5B62A9'],
    ]) +
    linear('gwMid', [
      [0, '#C2E8B5'],
      [1, '#A0D8A2'],
    ]) +
    linear('gwMidSet', [
      [0, '#E6D9A8'],
      [1, '#C7C896'],
    ]) +
    linear('gwMidN', [
      [0, '#6070B2'],
      [1, '#4D5B9D'],
    ]) +
    linear('gwNear', [
      [0, '#AEE1A2'],
      [1, '#84CC88'],
    ]) +
    linear('gwNearSet', [
      [0, '#D2D49C'],
      [1, '#AABF88'],
    ]) +
    linear('gwNearN', [
      [0, '#55649F'],
      [1, '#434E88'],
    ]) +
    linear(
      'gwStone',
      [
        [0, '#FFEBCB'],
        [0.6, '#F7DDB2'],
        [1, '#EDCA98'],
      ],
      0,
      0,
      1,
      0,
    ) +
    linear(
      'gwStoneSet',
      [
        [0, '#FFE2CA'],
        [0.6, '#FAD3B2'],
        [1, '#EFBF9C'],
      ],
      0,
      0,
      1,
      0,
    ) +
    linear(
      'gwStoneN',
      [
        [0, '#D2C9EA'],
        [0.6, '#C2B6DE'],
        [1, '#AA9DCF'],
      ],
      0,
      0,
      1,
      0,
    ) +
    linear('gwDeck', [
      [0, '#F5E7CD'],
      [1, '#EBD3AE'],
    ]) +
    linear('gwDeckSet', [
      [0, '#F9E2CC'],
      [1, '#EECBAA'],
    ]) +
    linear('gwDeckN', [
      [0, '#B2A8D6'],
      [1, '#958AC2'],
    ]) +
    radial('gwWarm', [
      [0, '#FFF6CF', 0.95],
      [0.45, '#FFE19A', 0.45],
      [1, '#FFC87E', 0],
    ])
  );
}

/** Wrap defs for a sticker or badge that uses this world's gradients. */
export const wallSheet = (): string => defs(wallDefs());

const SKY: Record<Time, string> = { day: 'gwSky', sunset: 'gwSkySet', night: 'gwSkyNight' };
const FAR: Record<Time, string> = { day: 'gwFar', sunset: 'gwFarSet', night: 'gwFarN' };
const DECK: Record<Time, string> = { day: 'gwDeck', sunset: 'gwDeckSet', night: 'gwDeckN' };
const STONE_G: Record<Time, string> = { day: 'gwStone', sunset: 'gwStoneSet', night: 'gwStoneN' };
export type HillLayer = 'back' | 'mid' | 'near';
const HILL: Record<HillLayer, Record<Time, string>> = {
  back: { day: 'gwBack', sunset: 'gwBackSet', night: 'gwBackN' },
  mid: { day: 'gwMid', sunset: 'gwMidSet', night: 'gwMidN' },
  near: { day: 'gwNear', sunset: 'gwNearSet', night: 'gwNearN' },
};
const RIM: Record<Time, string> = { day: '#EDFADF', sunset: '#FFF1D6', night: '#8E9AD8' };

/* ------------------------------------------------------------------ curve helpers */

type C4 = [Pt, Pt, Pt, Pt];
/** A point that may be readonly (level layouts use `Point`). */
export type RPt = readonly [number, number];

function cub(c: C4, t: number): Pt {
  const u = 1 - t;
  const a = u * u * u;
  const b = 3 * u * u * t;
  const d = 3 * u * t * t;
  const e = t * t * t;
  return [a * c[0][0] + b * c[1][0] + d * c[2][0] + e * c[3][0], a * c[0][1] + b * c[1][1] + d * c[2][1] + e * c[3][1]];
}

/** Point and unit normal on a cubic: [x, y, nx, ny]. */
export function cubicFrame(c: C4, t: number): [number, number, number, number] {
  const [x, y] = cub(c, t);
  const u = 1 - t;
  const dx = 3 * u * u * (c[1][0] - c[0][0]) + 6 * u * t * (c[2][0] - c[1][0]) + 3 * t * t * (c[3][0] - c[2][0]);
  const dy = 3 * u * u * (c[1][1] - c[0][1]) + 6 * u * t * (c[2][1] - c[1][1]) + 3 * t * t * (c[3][1] - c[2][1]);
  const L = Math.hypot(dx, dy) || 1;
  return [x, y, -dy / L, dx / L];
}

/**
 * Outline of a tapering band along a cubic between t0 and t1 (width w0 at t = 0 → w1 at t = 1),
 * optionally with a rounded tip at t1. Used for feathers, plumes and kite tails.
 */
export function featherBand(c: C4, w0: number, w1: number, t0: number, t1: number, o: { steps?: number; tip?: boolean } = {}): string {
  const steps = o.steps ?? 8;
  const side = (sgn: number): Pt[] =>
    range(steps + 1).map((i) => {
      const t = t0 + ((t1 - t0) * i) / steps;
      const [x, y, nx, ny] = cubicFrame(c, t);
      const w = (w0 + (w1 - w0) * t) / 2;
      return [x + nx * w * sgn, y + ny * w * sgn] as Pt;
    });
  const L = side(1);
  const R = side(-1).reverse();
  let d = `M${polyPts(L)}`;
  if (o.tip) {
    const [x, y, nx, ny] = cubicFrame(c, t1);
    const w = (w0 + (w1 - w0) * t1) / 2;
    d += `Q${n(x + ny * w * 2.2)} ${n(y - nx * w * 2.2)} ${n(R[0][0])} ${n(R[0][1])}`;
  }
  return `${d}L${polyPts(R)}Z`;
}

const polyPts = (p: Pt[]): string => p.map(([x, y]) => `${n(x)} ${n(y)}`).join('L');

function crSegs(p: readonly RPt[]): C4[] {
  const out: C4[] = [];
  for (let i = 0; i < p.length - 1; i++) {
    const p0 = p[Math.max(0, i - 1)];
    const p1 = p[i];
    const p2 = p[i + 1];
    const p3 = p[Math.min(p.length - 1, i + 2)];
    out.push([[p1[0], p1[1]], [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6], [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6], [p2[0], p2[1]]]);
  }
  return out;
}

/** Smooth path commands through the points (Catmull-Rom). `cont` continues a path with L instead of M. */
export function smoothD(p: readonly RPt[], cont = false): string {
  let d = `${cont ? 'L' : 'M'}${n(p[0][0])} ${n(p[0][1])}`;
  for (const [, c1, c2, e] of crSegs(p)) d += `C${n(c1[0])} ${n(c1[1])} ${n(c2[0])} ${n(c2[1])} ${n(e[0])} ${n(e[1])}`;
  return d;
}

/** Dense points along the smooth curve through `p`. */
export function sampleSmooth(p: readonly RPt[], per = 10): Pt[] {
  if (p.length < 2) return p.map(([x, y]) => [x, y] as Pt);
  const out: Pt[] = [[p[0][0], p[0][1]]];
  for (const c of crSegs(p)) for (let i = 1; i <= per; i++) out.push(cub(c, i / per));
  return out;
}

/** Points every `gap` units of length along a polyline, starting `start` units in. */
function alongPoly(pts: readonly RPt[], gap: number, start: number): Pt[] {
  const out: Pt[] = [];
  let acc = 0;
  let next = start;
  for (let i = 1; i < pts.length; i++) {
    const [x0, y0] = pts[i - 1];
    const [x1, y1] = pts[i];
    const L = Math.hypot(x1 - x0, y1 - y0);
    while (L > 0 && next <= acc + L) {
      const t = (next - acc) / L;
      out.push([x0 + (x1 - x0) * t, y0 + (y1 - y0) * t]);
      next += gap;
    }
    acc += L;
  }
  return out;
}

/** Height of the smooth curve through `p` (sorted left → right) at x. */
export function curveY(p: readonly RPt[], x: number): number {
  const s = sampleSmooth(p, 12);
  for (let i = 1; i < s.length; i++) {
    const [x0, y0] = s[i - 1];
    const [x1, y1] = s[i];
    if ((x >= x0 && x <= x1) || (x <= x0 && x >= x1)) return x1 === x0 ? y0 : y0 + ((y1 - y0) * (x - x0)) / (x1 - x0);
  }
  return x < s[0][0] ? s[0][1] : s[s.length - 1][1];
}

/* ------------------------------------------------------------------ sky & land */

/** Full-picture sky for the time of day. */
export function wallSky(o: { time?: Time; w?: number; h?: number } = {}): string {
  return rect(0, 0, o.w ?? 800, o.h ?? 600, 0, url(SKY[o.time ?? 'day']));
}

/** Soft distant mountains standing on `base` (≈ 110 tall at height 1), with a mist band at their feet. */
export function farRange(base: number, o: { w?: number; time?: Time; seed?: number; height?: number; peaks?: number } = {}): string {
  const w = o.w ?? 800;
  const time = o.time ?? 'day';
  const k = o.height ?? 1;
  const r = rng(o.seed ?? 3);
  const count = o.peaks ?? Math.max(4, Math.round(w / 150));
  let s = '';
  for (let i = 0; i < count; i++) {
    const x = (w / count) * (i + 0.5) + (r() - 0.5) * 60;
    s += mountain(x, base, (200 + r() * 120) * Math.max(0.8, k), (70 + r() * 60) * k, { shape: i % 2 ? 'round' : 'peak', fill: url(FAR[time]) });
  }
  s += mist(base - 14, { w, h: 40, time, opacity: time === 'night' ? 0.6 : 0.85 });
  return s;
}

/**
 * A rolling ridge: a hill whose top edge is the smooth curve through `pts` (left → right), filled
 * down to `bottom`. Layers 'back' (palest), 'mid' (where the wall runs) and 'near'.
 */
export function hill(pts: readonly RPt[], o: { bottom?: number; layer?: HillLayer; time?: Time; rim?: boolean } = {}): string {
  const time = o.time ?? 'day';
  const bottom = o.bottom ?? 610;
  const d = `${smoothD(pts)}L${n(pts[pts.length - 1][0])} ${bottom}L${n(pts[0][0])} ${bottom}Z`;
  let s = path(d, url(HILL[o.layer ?? 'mid'][time]));
  if (o.rim !== false) s += path(smoothD(pts), 'none', { ...stroke(RIM[time], 4), opacity: 0.85 });
  return s;
}

/* ------------------------------------------------------------------ the wall: ribbons over the ridges */

export interface RibbonOpts {
  /** Height of the front face seen below the walkway (sets the whole scale). Default 22. */
  h?: number;
  /** Depth of the walkway seen from above. Default 0.42 · h. */
  deck?: number;
  /** Merlon (battlement block) size. Default 0.46 · h. */
  merlon?: number;
  time?: Time;
  /** Skip merlons where the wall passes behind a watchtower: list of [x0, x1] gaps. */
  gaps?: Array<[number, number]>;
}

/**
 * A stretch of the Great Wall seen from the side and a little above, following the smooth curve
 * through `pts` (the front edge of the walkway): battlements on the far edge, the walkway, then
 * the front face with brick courses. Put the points on a ridge line and watchtowers on top.
 */
export function wallRibbon(pts: readonly RPt[], o: RibbonOpts = {}): string {
  const T = STONE[o.time ?? 'day'];
  const h = o.h ?? 22;
  const dk = o.deck ?? h * 0.42;
  const m = o.merlon ?? Math.max(3, h * 0.46);
  const lw = Math.max(1.4, Math.min(3.4, h * 0.13));
  const back = pts.map(([x, y]) => [x, y - dk] as Pt);
  const foot = pts.map(([x, y]) => [x, y + h] as Pt);
  // battlements along the far edge
  const gaps = o.gaps ?? [];
  let md = '';
  for (const [x, y] of alongPoly(sampleSmooth(back, 12), m * 1.9, m * 0.6)) {
    if (gaps.some(([a, b]) => x > a && x < b)) continue;
    md += `M${n(x - m / 2)} ${n(y + lw)}V${n(y - m * 0.92)}H${n(x + m / 2)}V${n(y + lw)}Z`;
  }
  let s = md ? path(md, T.face, stroke(T.line, lw)) : '';
  // walkway (seen from above) and the front face
  s += path(`${smoothD(back)}${smoothD([...pts].reverse(), true)}Z`, T.deck, stroke(T.line, lw));
  s += path(`${smoothD(pts)}${smoothD([...foot].reverse(), true)}Z`, T.face, stroke(T.line, lw));
  // brick courses and a light lip along the front edge
  if (h >= 40) {
    // big stretches: three solid courses of staggered stone blocks
    const rows = [0, 1 / 3, 2 / 3, 1];
    let joints = '';
    const front = sampleSmooth(pts, 12);
    for (let r = 0; r < 3; r++)
      for (const [x, y] of alongPoly(front, h * 0.9, r % 2 ? h * 0.45 : h * 0.12)) joints += `M${n(x)} ${n(y + h * rows[r] + lw)}V${n(y + h * rows[r + 1] - lw)}`;
    s += path(smoothD(pts.map(([x, y]) => [x, y + h / 3] as Pt)) + smoothD(pts.map(([x, y]) => [x, y + (2 * h) / 3] as Pt)), 'none', { ...stroke(T.mortar, lw * 0.8), opacity: 0.85 });
    s += path(joints, 'none', { ...stroke(T.mortar, lw * 0.7), opacity: 0.7 });
  } else if (h >= 12) {
    const course = (f: number, off: number) => path(smoothD(pts.map(([x, y]) => [x, y + h * f] as Pt)), 'none', { ...stroke(T.mortar, lw * 0.7), 'stroke-dasharray': `${n(h * 0.9)} ${n(h * 0.22)}`, 'stroke-dashoffset': n(off), opacity: 0.85 });
    s += course(0.36, 0) + course(0.68, h * 0.5);
  }
  s += path(smoothD(pts.map(([x, y]) => [x, y + lw * 0.7] as Pt)), 'none', { ...stroke(T.light, lw * 0.9), opacity: 0.9 });
  return s;
}

/* ------------------------------------------------------------------ watchtowers */

export interface TowerOpts {
  time?: Time;
  /** Arched windows in a row on the upper storey (0–3). Default 2. */
  windows?: number;
  /** Windows (and pavilion lattice) glow warm yellow, for night. */
  lit?: boolean;
  /** Arched doorway at the foot (where the walkway passes through). Default true. */
  door?: boolean;
  /** A little pavilion with a curved tiled roof on top (roof colour), or false for battlements only. */
  roof?: string | false;
  /** Lanterns hanging from the pavilion eaves (colours, up to 4: outer left, outer right, inner left, inner right). */
  lanterns?: readonly string[];
  /** Merlons along the top edge (3–7). Default 5. */
  merlons?: number;
  /** Shaded right-hand side face for a 3-D look. Default true. */
  side?: boolean;
  shadow?: boolean;
}

/** Scene points of the lanterns hung on `watchtower(x, base, s, { roof, lanterns })` (paper body centres). */
export function towerLanternPoints(x: number, base: number, s: number, count: number): Pt[] {
  return TOWER_LANTERNS.slice(0, Math.max(0, Math.min(4, count))).map(([lx, ly]) => [n(x + lx * s), n(base + (ly + 36) * s)] as Pt);
}
const TOWER_LANTERNS: Pt[] = [
  [-62, -212],
  [62, -212],
  [-26, -204],
  [26, -204],
];

/**
 * Square watchtower standing on (x, base): tapered stone block, ledge, battlements, an arched
 * doorway and arched windows; optionally a tiled pavilion on top with hanging lanterns.
 * ≈ 120 wide × 180 tall at s = 1 (≈ 250 tall with the pavilion).
 */
export function watchtower(x: number, base: number, s = 1, o: TowerOpts = {}): string {
  const time = o.time ?? 'day';
  const T = STONE[time];
  const lw = 3.2;
  const glow = '#FFE7A0';
  let a = o.shadow === false ? '' : vshadow(8, 0, 74, 8, 0.16);
  // shaded side face and side ledge
  if (o.side !== false) {
    a += path('M54 0L74 -9L70 -151L52 -150Z', T.shade, stroke(T.line, lw));
    a += path('M60 -150L78 -158V-168L60 -160Z', mix(T.shade, T.light, 0.3), stroke(T.line, lw));
  }
  // front face with brick courses and a few block joints
  a += path('M-56 0L-52 -150H52L56 0Z', url(STONE_G[time]), stroke(T.line, lw));
  a += path('M-55 -38H55M-54 -76H54M-53 -114H53', 'none', { ...stroke(T.mortar, 2.2), opacity: 0.8 });
  a += path('M-36 0V-38M36 0V-38M-44 -38V-76M0 -76V-114M44 -38V-76M-26 -114V-150M26 -114V-150', 'none', { ...stroke(T.mortar, 2), opacity: 0.7 });
  a += path('M-44 -142Q-46 -96 -48 -50', 'none', { ...stroke('#FFFFFF', 3), opacity: 0.35 });
  // ledge
  a += rect(-60, -160, 120, 10, 3, T.light, stroke(T.line, lw));
  // doorway with a stone arch rim
  if (o.door !== false) {
    a += path('M-23 0V-31A23 23 0 0 1 23 -31V0Z', T.light, stroke(T.line, lw));
    a += path('M-16 0V-31A16 16 0 0 1 16 -31V0Z', T.door, stroke(T.line, 2.6));
    a += path('M-12 -30A12 12 0 0 1 2 -42', 'none', { ...stroke('#FFFFFF', 2.2), opacity: 0.3 });
  }
  // arched windows on the upper storey
  const wk = Math.max(0, Math.min(3, o.windows ?? 2));
  const wx = wk === 1 ? [0] : wk === 2 ? [-20, 20] : [-30, 0, 30];
  for (const cx of wx.slice(0, wk)) {
    if (o.lit) a += circle(cx, -94, 20, glow, { opacity: 0.35 });
    a += path(`M${cx - 9} -82V-100A9 9 0 0 1 ${cx + 9} -100V-82Z`, o.lit ? glow : T.door, stroke(T.line, 2.6));
    if (!o.lit) a += path(`M${cx - 5} -98A5 5 0 0 1 ${cx + 1} -104`, 'none', { ...stroke('#FFFFFF', 1.8), opacity: 0.3 });
  }
  // little tiled pavilion on top (behind the front battlements)
  if (o.roof) a += pavilion(o.roof, T, !!o.lit);
  // battlements
  const k = Math.max(3, Math.min(7, o.merlons ?? 5));
  const mw = k <= 4 ? 20 : 15;
  const gap = (120 - k * mw) / (k - 1);
  let md = '';
  for (let i = 0; i < k; i++) {
    const mx = -60 + i * (mw + gap);
    md += `M${n(mx)} -158V-178H${n(mx + mw)}V-158Z`;
  }
  a += path(md, T.face, stroke(T.line, lw));
  if (o.side !== false) a += path('M64 -160L64 -180L72 -184V-164ZM74 -164V-182L78 -184V-166Z', T.shade, stroke(T.line, 2.4));
  a += path(`M-58 -174H${n(-60 + mw - 2)}`, 'none', { ...stroke('#FFFFFF', 2.2), opacity: 0.5 });
  // lanterns under the eaves
  if (o.roof && o.lanterns) o.lanterns.slice(0, 4).forEach((c, i) => (a += hangLantern(TOWER_LANTERNS[i][0], TOWER_LANTERNS[i][1], 0.46, c, !!o.lit)));
  return place(a, x, base, s);
}

/** A small round paper lantern hanging from (x, y) (local helper; ≈ 60 tall at k = 1). */
function hangLantern(x: number, y: number, k: number, color: string, lit: boolean): string {
  const ln = darken(color, 0.36);
  let a = '';
  if (lit) a += circle(0, 40, 46, url('lvLanternGlow'));
  a += path('M0 0V14', 'none', stroke('#9A7AA0', 2.4));
  a += rect(-12, 12, 24, 6, 2, V.gold, stroke(V.goldDeep, 2));
  a += ellipse(0, 36, 26, 20, lit ? mix(color, '#FFF4D0', 0.3) : color, stroke(ln, 3));
  a += path('M-8 18Q-24 36 -8 54M8 18Q24 36 8 54M0 17V55', 'none', { ...stroke(ln, 1.8), opacity: 0.45 });
  a += ellipse(-9, 28, 6, 4, '#FFFFFF', { opacity: 0.55, transform: 'rotate(-30 -9 28)' });
  a += rect(-10, 54, 20, 6, 2, V.gold, stroke(V.goldDeep, 2)) + path('M-3 61L-5 76H5L3 61Z', color, stroke(ln, 1.8));
  return place(a, x, y, k);
}

/** The little pavilion that crowns a watchtower (local tower coords; top ledge at y = -160). */
function pavilion(roof: string, T: StoneTones, lit: boolean): string {
  const rl = darken(roof, 0.38);
  const pl = darken(GW.pillar, 0.36);
  let a = rect(-40, -206, 80, 48, 3, lit ? '#FFE7A0' : T.light, stroke(T.line, 3));
  // lattice window
  a += rect(-22, -198, 44, 30, 4, lit ? '#FFF3C4' : mix(T.door, '#FFFFFF', 0.35), stroke(T.line, 2.4));
  a += path('M-11 -198V-168M0 -198V-168M11 -198V-168M-22 -183H22', 'none', { ...stroke(T.line, 1.8), opacity: 0.6 });
  // red pillars
  a += rect(-38, -206, 9, 48, 3, GW.pillar, stroke(pl, 2.4)) + rect(29, -206, 9, 48, 3, GW.pillar, stroke(pl, 2.4));
  // beam under the eaves
  a += rect(-48, -212, 96, 8, 3, GW.pillar, stroke(pl, 2.4));
  // curved roof with upturned eaves
  const d = 'M-74 -218Q-62 -206 -48 -207H48Q62 -206 74 -218Q56 -220 46 -230Q40 -236 36 -240H-36Q-40 -236 -46 -230Q-56 -220 -74 -218Z';
  a += path(d, roof, stroke(rl, 3));
  a += path('M-24 -239L-32 -209M-8 -239L-10 -208M8 -239L10 -208M24 -239L32 -209', 'none', { ...stroke(rl, 1.8), opacity: 0.45 });
  a += path('M-62 -214Q-50 -210 -40 -211H40', 'none', { ...stroke(lighten(roof, 0.5), 2.4), opacity: 0.8 });
  // ridge with curled ends
  a += rect(-40, -247, 80, 8, 4, darken(roof, 0.08), stroke(rl, 2.6));
  a += path('M-40 -243q-10 -2 -8 -12q6 0 6 6M40 -243q10 -2 8 -12q-6 0 -6 6', 'none', stroke(rl, 2.6));
  a += path('M-30 -244H18', 'none', { ...stroke('#FFFFFF', 2), opacity: 0.45 });
  return a;
}

/* ------------------------------------------------------------------ the near wall walk (perspective) */

export interface WalkwayOpts {
  /** Centre of the near end (usually below the picture) and its width. */
  near: Pt;
  nearW: number;
  /** Centre of the far end (at a tower door) and its width. */
  far: Pt;
  farW: number;
  /** Sideways bow of the walk (positive bends to the right). */
  bend?: number;
  /** Parapet height at the near end. Default 0.15 · nearW. */
  wallH?: number;
  /** Merlons along each parapet. Default 9. */
  merlons?: number;
  /** Paving courses from near to far. Default 18. */
  courses?: number;
  time?: Time;
}

/**
 * Scene point on the wall walk: `f` runs 0 (near end) → 1 (far end) up the picture and `u` from
 * -1 (left parapet) to 1 (right parapet). Returns [x, y, k] where k is the perspective scale
 * (1 at the near end) — scale anything standing there by k.
 */
export function walkwayAt(o: WalkwayOpts, f: number, u = 0): [number, number, number] {
  const k = 1 - f * (1 - o.farW / o.nearW);
  const [x0, y0] = o.near;
  const [x1, y1] = o.far;
  const mx = (x0 + x1) / 2 + (o.bend ?? 0);
  const my = (y0 + y1) / 2;
  const q = 1 - f;
  const x = q * q * x0 + 2 * q * f * mx + f * f * x1;
  const y = q * q * y0 + 2 * q * f * my + f * f * y1;
  return [x + (u * o.nearW * k) / 2, y, k];
}

/** `f` for a ground distance `d` (0 near … 1 far) along the walk, so equal steps foreshorten. */
const depthF = (o: WalkwayOpts, d: number): number => {
  const R = o.nearW / o.farW;
  const k = 1 / (1 + d * (R - 1));
  return (1 - k) / (1 - 1 / R);
};

/**
 * The wall walk seen from on top of the wall: paved walkway narrowing into the distance between
 * two crenellated parapets (inner faces visible). Characters stand on it; place them with
 * `walkwayAt()` and scale them by its k.
 */
export function walkway(o: WalkwayOpts): string {
  const time = o.time ?? 'day';
  const T = STONE[time];
  const N = 28;
  const fs = range(N + 1).map((i) => i / N);
  const edge = (u: number): Pt[] => fs.map((f) => walkwayAt(o, f, u).slice(0, 2) as Pt);
  const L = edge(-1);
  const R = edge(1);
  const H = o.wallH ?? o.nearW * 0.15;
  let s = path(`M${polyPts(L)}L${polyPts([...R].reverse())}Z`, url(DECK[time]), stroke(T.line, 3));
  // paving courses and staggered joints (equal ground steps → foreshortened)
  const C = o.courses ?? 18;
  let pave = '';
  let joints = '';
  let prev: number | null = null;
  for (let j = 1; j < C; j++) {
    const f = depthF(o, j / C);
    const [ax, ay, k] = walkwayAt(o, f, -1);
    const [bx] = walkwayAt(o, f, 1);
    if (prev !== null && Math.abs(prev - ay) < 5) break;
    pave += `M${n(ax)} ${n(ay)}H${n(bx)}`;
    if (prev !== null && Math.abs(prev - ay) > 9) {
      const f0 = depthF(o, (j - 1) / C);
      for (const u of j % 2 ? [-0.66, -0.2, 0.26, 0.72] : [-0.43, 0.03, 0.49]) {
        const [x0, y0] = walkwayAt(o, f0, u);
        const [x1, y1] = walkwayAt(o, f, u);
        joints += `M${n(x0)} ${n(y0)}L${n(x1)} ${n(y1)}`;
      }
    }
    prev = ay;
    void k;
  }
  s += path(pave, 'none', { ...stroke(T.deckLine, 2.4), opacity: 0.75 }) + path(joints, 'none', { ...stroke(T.deckLine, 2), opacity: 0.6 });
  // parapets: inner faces, a light cap, then merlons
  const M = o.merlons ?? 16;
  const side = (sgn: number): string => {
    const base = sgn < 0 ? L : R;
    const top = fs.map((f, i) => [base[i][0], base[i][1] - H * walkwayAt(o, f)[2]] as Pt);
    const fill = sgn < 0 ? T.shade : T.face;
    let a = path(`M${polyPts(base)}L${polyPts([...top].reverse())}Z`, fill, stroke(T.line, 3));
    const course = (fr: number) => `M${polyPts(fs.map((f, i) => [base[i][0], base[i][1] - H * fr * walkwayAt(o, f)[2]] as Pt))}`;
    a += path(course(0.36) + course(0.7), 'none', { ...stroke(T.mortar, 2.2), 'stroke-dasharray': '30 7', opacity: 0.8 });
    // merlons: far → near so near ones overlap
    let md = '';
    let holes = '';
    let tops = '';
    for (let j = M - 1; j >= 0; j--) {
      const fa = depthF(o, (j + 0.22) / M);
      const fb = depthF(o, (j + 0.7) / M);
      const [ax, ay, ka] = walkwayAt(o, fa, sgn);
      const [bx, by, kb] = walkwayAt(o, fb, sgn);
      if (ka < 0.12) continue;
      const ya = ay - H * ka;
      const yb = by - H * kb;
      const ha = H * 0.5 * ka;
      const hb = H * 0.5 * kb;
      md += `M${n(ax)} ${n(ya + 2)}V${n(ya - ha)}L${n(bx)} ${n(yb - hb)}V${n(yb + 2)}Z`;
      tops += `M${n(ax + (bx - ax) * 0.12)} ${n(ya - ha * 0.86 + (yb - hb - ya + ha) * 0.12)}L${n(ax + (bx - ax) * 0.7)} ${n(ya - ha * 0.86 + (yb - hb - ya + ha) * 0.7)}`;
      if (ka > 0.36) {
        const cx = (ax + bx) / 2;
        const cy = (ya + yb) / 2 - ((ha + hb) / 2) * 0.4;
        const hw = Math.abs(bx - ax) * 0.13;
        const hh = ((ha + hb) / 2) * 0.2;
        holes += `M${n(cx - hw)} ${n(cy + hh)}V${n(cy - hh * 0.3)}A${n(hw)} ${n(hw)} 0 0 1 ${n(cx + hw)} ${n(cy - hh * 0.3)}V${n(cy + hh)}Z`;
      }
    }
    a += path(`M${polyPts(top)}`, 'none', { ...stroke(T.light, 5), opacity: 0.9 });
    a += path(md, fill, stroke(T.line, 3));
    if (tops) a += path(tops, 'none', { ...stroke('#FFFFFF', 2.4), opacity: 0.45 });
    if (holes) a += path(holes, T.door, { opacity: 0.85 });
    return a;
  };
  s += side(-1) + side(1);
  return s;
}

/* ------------------------------------------------------------------ straight battlements & the wall walk floor */

export interface BattlementOpts {
  time?: Time;
  /** Height of the solid parapet face. Default 40. */
  h?: number;
  /** Merlon width / height / gap. Defaults 30 / 26 / 22. */
  mw?: number;
  mh?: number;
  gap?: number;
  /** x offset of the first merlon from x0. Default 6. */
  offset?: number;
  /** Little arched shooting holes in the merlons. Default true. */
  holes?: boolean;
}

/** Scene x centres of the merlons of `battlement(x0, x1, base, o)`. */
export function merlonXs(x0: number, x1: number, o: BattlementOpts = {}): number[] {
  const mw = o.mw ?? 30;
  const gap = o.gap ?? 22;
  const out: number[] = [];
  for (let x = x0 + (o.offset ?? 6); x + mw <= x1 + 0.1; x += mw + gap) out.push(x + mw / 2);
  return out;
}

/** A straight crenellated parapet seen face-on, its foot on y = base, from x0 to x1. */
export function battlement(x0: number, x1: number, base: number, o: BattlementOpts = {}): string {
  const T = STONE[o.time ?? 'day'];
  const h = o.h ?? 40;
  const mw = o.mw ?? 30;
  const mh = o.mh ?? 26;
  const cap = 7;
  const top = base - h;
  let s = rect(x0, top, x1 - x0, h, 0, T.face, stroke(T.line, 3));
  // brick courses and staggered joints
  let joints = '';
  const rows = [top, top + h / 3, top + (2 * h) / 3, base];
  for (let r = 0; r < 3; r++) for (let x = x0 + (r % 2 ? 18 : 0); x < x1; x += 46) joints += `M${n(x)} ${n(rows[r] + 2)}V${n(rows[r + 1] - 2)}`;
  s += path(`M${x0} ${n(top + h / 3)}H${x1}M${x0} ${n(top + (2 * h) / 3)}H${x1}`, 'none', { ...stroke(T.mortar, 2.2), opacity: 0.85 }) + path(joints, 'none', { ...stroke(T.mortar, 2), opacity: 0.6 });
  // cap and merlons
  let md = '';
  let holes = '';
  for (const cx of merlonXs(x0, x1, o)) {
    md += `M${n(cx - mw / 2)} ${n(top - cap + 2)}V${n(top - cap - mh)}H${n(cx + mw / 2)}V${n(top - cap + 2)}Z`;
    if (o.holes !== false) holes += `M${n(cx - 4.5)} ${n(top - cap - mh * 0.22)}V${n(top - cap - mh * 0.56)}A4.5 4.5 0 0 1 ${n(cx + 4.5)} ${n(top - cap - mh * 0.56)}V${n(top - cap - mh * 0.22)}Z`;
  }
  s += path(md, T.face, stroke(T.line, 3));
  if (holes) s += path(holes, T.door, { opacity: 0.85 });
  s += rect(x0, top - cap, x1 - x0, cap, 0, T.light, stroke(T.line, 3));
  s += path(`M${x0} ${n(top + 2.5)}H${x1}`, 'none', { ...stroke('#FFFFFF', 2), opacity: 0.4 });
  // soft shadow at the foot
  s += rect(x0, base, x1 - x0, 10, 0, '#6F64B0', { opacity: 0.1 });
  return s;
}

/**
 * The wall walk seen from above, straight across the picture: paving from the back parapet foot
 * (y0) to the front edge (y1), with joints converging on a vanishing point above (vx).
 */
export function deckFloor(y0: number, y1: number, o: { time?: Time; w?: number; vx?: number; rows?: number } = {}): string {
  const time = o.time ?? 'day';
  const T = STONE[time];
  const w = o.w ?? 800;
  const vx = o.vx ?? w / 2;
  const vy = y0 - 420;
  const rows = o.rows ?? 5;
  let s = rect(-10, y0, w + 20, y1 - y0 + 12, 0, url(DECK[time]));
  const ys = [y0, ...range(rows).map((i) => y0 + (y1 - y0) * ((i + 1) / (rows + 0.4)) ** 1.3)];
  let lines = '';
  let joints = '';
  ys.slice(1).forEach((yb, i) => {
    const yt = ys[i];
    lines += `M-10 ${n(yb)}H${w + 10}`;
    const scale = (yt - vy) / (y1 - vy);
    const step = 92 * scale;
    for (let x = -60 + (i % 2 ? step / 2 : 0); x < w + 60; x += step) {
      const xb = vx + ((x - vx) * (yb - vy)) / (yt - vy);
      joints += `M${n(x)} ${n(yt + 2)}L${n(xb)} ${n(yb - 2)}`;
    }
  });
  s += path(lines, 'none', { ...stroke(T.deckLine, 2.6), opacity: 0.75 }) + path(joints, 'none', { ...stroke(T.deckLine, 2.2), opacity: 0.55 });
  return s;
}

/* ------------------------------------------------------------------ trees, leaves & flowers */

/** Round lollipop tree on (x, base). ≈ 100 wide × 120 tall at s = 1. Optional round fruits. */
export function roundTree(x: number, base: number, s = 1, o: { color?: string; flip?: boolean; shadow?: boolean; fruit?: string | false; fruits?: number } = {}): string {
  const c = o.color ?? GW.tree;
  const ln = darken(c, 0.4);
  let a = o.shadow === false ? '' : vshadow(0, 0, 40, 7);
  a += path('M-8 0C-5 -18 -7 -34 -3 -50H4C7 -34 5 -18 8 0Z', GW.trunk, stroke(GW.trunkLine, 3));
  const pc: Array<[number, number, number]> = [
    [-26, -70, 26],
    [2, -92, 32],
    [28, -70, 26],
    [0, -58, 28],
  ];
  a += pc.map(([px, py, pr]) => circle(px, py, pr + 2, ln)).join('') + pc.map(([px, py, pr]) => circle(px, py, pr - 1.6, c)).join('');
  a += circle(-12, -96, 9, lighten(c, 0.45), { opacity: 0.85 }) + circle(-30, -78, 5, lighten(c, 0.45), { opacity: 0.7 });
  a += path('M-28 -64q6 -5 12 0M12 -96q6 -5 12 0M10 -62q6 -5 12 0', 'none', { ...stroke(darken(c, 0.16), 2.4), opacity: 0.7 });
  if (o.fruit) for (const [fx, fy] of ([[-20, -62], [18, -80], [4, -54], [-6, -88]] as const).slice(0, o.fruits ?? 3)) a += circle(fx, fy, 5, o.fruit, stroke(darken(o.fruit, 0.32), 1.8)) + circle(fx - 1.6, fy - 1.6, 1.4, '#FFFFFF', { opacity: 0.8 });
  return place(a, x, base, s, !!o.flip);
}

/** Puffy autumn maple on (x, base) in red, amber or gold. ≈ 150 wide × 150 tall at s = 1. */
export function mapleTree(x: number, base: number, s = 1, o: { color?: string; flip?: boolean; shadow?: boolean } = {}): string {
  const c = o.color ?? GW.maple;
  const ln = darken(c, 0.38);
  const light = lighten(c, 0.35);
  let a = o.shadow === false ? '' : vshadow(0, 0, 50, 8);
  const trunk = 'M-9 0C-6 -26 -8 -44 -2 -64M-4 -40C-18 -52 -30 -58 -40 -74M0 -50C12 -62 24 -70 34 -88';
  a += path(trunk, 'none', stroke(GW.trunkLine, 14)) + path(trunk, 'none', stroke(GW.trunk, 8));
  const pc: Array<[number, number, number]> = [
    [-46, -86, 26],
    [-18, -112, 32],
    [20, -118, 30],
    [48, -90, 26],
    [10, -84, 28],
    [-22, -80, 24],
    [-2, -136, 22],
  ];
  a += pc.map(([px, py, pr]) => circle(px, py, pr + 2, ln)).join('') + pc.map(([px, py, pr]) => circle(px, py, pr - 1.6, c)).join('');
  a += circle(-20, -122, 12, light, { opacity: 0.8 }) + circle(-46, -96, 8, light, { opacity: 0.7 }) + circle(18, -128, 7, light, { opacity: 0.7 });
  a += path('M-34 -88q6 -5 12 0M6 -106q6 -5 12 0M30 -92q6 -5 12 0M-12 -74q6 -5 12 0', 'none', { ...stroke(darken(c, 0.16), 2.4), opacity: 0.7 });
  return place(a, x, base, s, !!o.flip);
}

/** A five-lobed maple leaf centred on (x, y), stem down. ≈ 24 wide at s = 1. */
export function mapleLeaf(x: number, y: number, s = 1, color: string = GW.maple, rot = 0): string {
  const lobes: Array<[number, number]> = [
    [-90, 13],
    [-66, 5.6],
    [-34, 12],
    [-8, 5.8],
    [16, 8.4],
    [50, 4.6],
    [90, 2.6],
    [130, 4.6],
    [164, 8.4],
    [188, 5.8],
    [214, 12],
    [246, 5.6],
  ];
  const d = 'M' + lobes.map(([a, r]) => polar(0, 0, r, a).map(n).join(' ')).join('L') + 'Z';
  const ln = darken(color, 0.36);
  return place(path(d, color, stroke(ln, 1.8)) + path('M0 2V10M0 2L0 -9M0 -1L-6 -7M0 -1L6 -7', 'none', { ...stroke(ln, 1.3), opacity: 0.7 }), x, y, s, false, rot);
}

/**
 * A friendly shooting star at (x, y) with a soft tapering trail streaming up-left behind it
 * (up-right with `flip`). ≈ 160 long × 80 tall at s = 1.
 */
export function shootingStar(x: number, y: number, s = 1, o: { color?: string; flip?: boolean; mood?: Mood | false } = {}): string {
  const c = o.color ?? '#FFE58A';
  let a = path('M6 -14L-150 -70Q-156 -66 -150 -60L-6 14Z', c, { opacity: 0.32 });
  a += path('M4 -8L-118 -56Q-122 -52 -118 -49L-4 8Z', '#FFF6D2', { opacity: 0.6 });
  for (const [dx, dy, r] of [
    [-60, -14, 3.2],
    [-96, -50, 2.4],
    [-128, -42, 2],
  ] as const)
    a += circle(dx, dy, r, '#FFFDE8', { opacity: 0.9 });
  a += star(0, 0, 22, c, { outline: '#E0A84E', width: 3, inner: 0.52, rot: 14 });
  a += path('M-8 -12L-3 -16', 'none', { ...stroke('#FFFFFF', 2.6), opacity: 0.7 });
  if (o.mood !== false) a += face({ x: 0, y: 1, s: 0.34, mood: o.mood ?? 'joy', gap: 11, blush: '#FFB3A7' });
  return place(a, x, y, s, !!o.flip);
}

/** Scene centres of `fallingLeaves(seed, count, box)`. */
export function leafPoints(seed: number, count: number, box: Box): Pt[] {
  return scatter(seed, count, box, 30).map(([px, py]) => [n(px), n(py)] as Pt);
}

/** Drifting autumn leaves scattered (deterministically) in a box. */
export function fallingLeaves(seed: number, count: number, box: Box, o: { colors?: string[]; s?: number } = {}): string {
  const cols = o.colors ?? [GW.maple, GW.amber, GW.gold];
  const r = rng(seed + 13);
  return g(
    leafPoints(seed, count, box)
      .map(([px, py], i) => mapleLeaf(px, py, (o.s ?? 1) * (0.8 + r() * 0.4), cols[i % cols.length], r() * 360))
      .join(''),
  );
}

/** Clump of mountain wildflowers on (x, base). ≈ 60 wide × 50 tall at s = 1. */
export function wildflowers(x: number, base: number, s = 1, o: { colors?: string[]; count?: number; flip?: boolean } = {}): string {
  const cols = o.colors ?? ['#FFFFFF', '#FFC4D8', '#FFE38A'];
  const k = Math.max(1, Math.min(5, o.count ?? 3));
  const heads: Pt[] = [
    [-16, -34],
    [6, -46],
    [22, -30],
    [-4, -24],
    [-26, -20],
  ];
  let stems = '';
  let a = '';
  heads.slice(0, k).forEach(([hx, hy]) => (stems += `M${hx * 0.3} 0Q${hx * 0.5} ${hy * 0.5} ${hx} ${hy}`));
  a += path(stems, 'none', stroke(GW.grassLine, 4.6)) + path(stems, 'none', stroke(GW.grassDeep, 2.4));
  a += path('M-4 0Q-16 -8 -20 -16Q-8 -14 -2 -4ZM4 0Q14 -10 22 -12Q16 -2 6 0Z', GW.grassDeep, stroke(GW.grassLine, 1.8));
  heads.slice(0, k).forEach(([hx, hy], i) => (a += blossom(hx, hy, 8, cols[i % cols.length], { rot: i * 17 })));
  return place(a, x, base, s, !!o.flip);
}

/** Round green bush on (x, base). ≈ 90 wide × 50 tall at s = 1. */
export function bush(x: number, base: number, s = 1, color: string = GW.grassDeep): string {
  const ln = darken(color, 0.38);
  const pc: Array<[number, number, number]> = [
    [-26, -18, 20],
    [0, -30, 26],
    [26, -18, 20],
  ];
  const a = vshadow(0, 0, 44, 5) + pc.map(([px, py, pr]) => circle(px, py, pr + 2, ln)).join('') + pc.map(([px, py, pr]) => circle(px, py, pr - 1.5, color)).join('') + circle(-8, -40, 7, lighten(color, 0.45), { opacity: 0.8 }) + path('M-40 -4Q0 6 40 -4', 'none', { ...stroke(ln, 2), opacity: 0.35 });
  return place(a, x, base, s);
}

/** Little grass tuft on (x, base). */
export function tuft(x: number, base: number, s = 1, color: string = GW.grassDeep): string {
  const d = 'M-8 0Q-12 -10 -16 -14M-2 0Q-3 -14 -5 -20M4 0Q6 -12 10 -16';
  return place(path(d, 'none', stroke(darken(color, 0.3), 5.4)) + path(d, 'none', stroke(color, 2.6)), x, base, s);
}

/* ------------------------------------------------------------------ picnic */

/**
 * A gingham picnic blanket lying on the ground in perspective: near edge centred on (x, y),
 * `wn` wide, far edge `wf` wide and `depth` up the picture.
 */
export function picnicBlanket(x: number, y: number, wn: number, wf: number, depth: number, o: { color?: string; base?: string } = {}): string {
  const c = o.color ?? GW.brights[0];
  const base = o.base ?? '#FFFFFF';
  const ln = darken(c, 0.36);
  const at = (u: number, v: number): Pt => {
    const w = wn + (wf - wn) * v;
    return [x + (u * w) / 2, y - depth * v];
  };
  const quad = (u0: number, u1: number, v0: number, v1: number): string => `M${polyPts([at(u0, v0), at(u1, v0), at(u1, v1), at(u0, v1)])}Z`;
  let s = path(quad(-1.04, 1.04, -0.06, 1.04), '#6F64B0', { opacity: 0.12, transform: 'translate(4 6)' });
  s += path(quad(-1, 1, 0, 1), base, stroke(ln, 3));
  let bands = '';
  for (let i = 0; i < 9; i += 2) bands += quad(-1 + (i * 2) / 9, -1 + ((i + 1) * 2) / 9, 0, 1);
  let rows = '';
  for (let j = 0; j < 7; j += 2) rows += quad(-1, 1, j / 7, (j + 1) / 7);
  s += path(bands, c, { opacity: 0.5 }) + path(rows, c, { opacity: 0.5 });
  s += path(quad(-1, 1, 0, 1), 'none', stroke(ln, 3));
  // fringe along the near edge
  let fr = '';
  for (let i = 0; i <= 12; i++) {
    const [fx, fy] = at(-1 + i / 6, 0);
    fr += `M${n(fx)} ${n(fy + 1)}v6`;
  }
  s += path(fr, 'none', stroke(ln, 2.2));
  return s;
}

/* ------------------------------------------------------------------ kites & wind */

export interface DragonKiteOpts {
  /** Body discs after the head (3–12). Default 8. */
  segments?: number;
  color?: string;
  accent?: string;
  /** Head colour. */
  head?: string;
  /** Up-and-down wave of the body. Default 22. */
  wave?: number;
  /** Disc spacing. Default 34. */
  gap?: number;
  /** Head on the right, body trailing left. */
  flip?: boolean;
  mood?: Mood;
  /** Kite string from the head to this scene point. */
  line?: Pt | false;
}

/** Scene centres of the body discs of `dragonKite(x, y, s, o)`. */
export function dragonKitePoints(x: number, y: number, s: number, o: DragonKiteOpts = {}): Pt[] {
  const k = Math.max(3, Math.min(12, o.segments ?? 8));
  const dir = o.flip ? -1 : 1;
  const gap = o.gap ?? 34;
  const wave = o.wave ?? 22;
  return range(k).map((i) => [n(x + dir * (44 + i * gap) * s), n(y + Math.sin(i * 0.85 + 0.6) * wave * s + i * 2 * s)] as Pt);
}

/**
 * Centipede dragon kite: a round friendly dragon head at (x, y) and a chain of disc segments
 * (each with a little rod and feather tufts) trailing behind in a wave, ending in a forked tail.
 * ≈ (80 + segments · 34) wide at s = 1.
 */
export function dragonKite(x: number, y: number, s = 1, o: DragonKiteOpts = {}): string {
  const color = o.color ?? GW.brights[0];
  const accent = o.accent ?? GW.gold;
  const head = o.head ?? '#8FDDB4';
  const pts = dragonKitePoints(x, y, s, o);
  const dir = o.flip ? -1 : 1;
  let out = '';
  if (o.line) out += path(`M${n(x)} ${n(y + 20 * s)}Q${n((x + o.line[0]) / 2 - 30 * dir)} ${n((y + o.line[1]) / 2 + 30)} ${n(o.line[0])} ${n(o.line[1])}`, 'none', { ...stroke('#FFFFFF', 1.8), opacity: 0.95 });
  // connecting cord
  out += path(`M${n(x)} ${n(y)}L${polyPts(pts)}`, 'none', stroke('#9A7AA0', 2.2 * s));
  // tail fins after the last disc
  const [lx, ly] = pts[pts.length - 1];
  const [px, py] = pts[pts.length - 2];
  const ang = (Math.atan2(ly - py, lx - px) * 180) / Math.PI;
  const tail = path('M10 0C24 -10 34 -24 46 -24C40 -12 40 -6 30 0C40 6 40 12 46 24C34 24 24 10 10 0Z', accent, stroke(darken(accent, 0.36), 2.6)) + path('M14 0H36', 'none', { ...stroke(darken(accent, 0.36), 1.8), opacity: 0.5 });
  out += place(tail, lx, ly, s, false, ang);
  // discs, back to front
  for (let i = pts.length - 1; i >= 0; i--) {
    const [cx, cy] = pts[i];
    const r = Math.max(11, 19 - i * 0.7) * s;
    const c = i % 2 ? accent : color;
    const cl = darken(c, 0.36);
    out += path(`M${n(cx)} ${n(cy - r - 12 * s)}V${n(cy + r + 12 * s)}`, 'none', stroke(GW.woodLine, 2.4 * s));
    for (const sy of [-1, 1]) out += ellipse(cx, cy + sy * (r + 14 * s), 5 * s, 8 * s, i % 2 ? color : accent, stroke(darken(i % 2 ? color : accent, 0.36), 1.8 * s));
    out += circle(cx, cy, r, c, stroke(cl, 2.6 * s)) + circle(cx, cy, r * 0.55, lighten(c, 0.45), stroke(cl, 1.6 * s)) + circle(cx - r * 0.35, cy - r * 0.38, r * 0.2, '#FFFFFF', { opacity: 0.7 });
  }
  // the head
  const hl = darken(head, 0.38);
  let h = '';
  h += path('M-20 -24C-30 -40 -26 -54 -16 -58C-14 -48 -12 -40 -8 -30ZM14 -28C14 -44 22 -54 32 -54C30 -44 26 -34 20 -26Z', accent, stroke(darken(accent, 0.36), 2.4));
  for (let i = 0; i < 7; i++) {
    const [mx, my] = polar(10, 0, 30, 60 + i * 34);
    h += circle(mx, my, 9, color, stroke(darken(color, 0.36), 2.4));
  }
  h += circle(0, 0, 30, head, stroke(hl, 3));
  h += ellipse(-24, 10, 14, 11, lighten(head, 0.4), stroke(hl, 2.4));
  h += circle(-30, 7, 2.4, hl) + circle(-22, 6, 2.4, hl);
  h += path('M-34 16C-48 20 -54 10 -60 18M-30 20C-40 30 -50 26 -54 34', 'none', stroke(hl, 2.2));
  h += shine(-10, -16, 8, 4.5, -30, 0.6);
  h += face({ x: 2, y: -6, s: 0.62, mood: o.mood ?? 'joy', gap: 11, look: -0.6 });
  out += place(h, x, y, s, !!o.flip);
  return out;
}

/** A gust of wind: a long wavy streak ending in a curl, from (x, y) to the right. */
export function windStreak(x: number, y: number, len = 120, o: { color?: string; opacity?: number; flip?: boolean; width?: number } = {}): string {
  const q = len / 4;
  const d = `M0 0q${n(q)} ${n(-q * 0.28)} ${n(q * 2)} 0t${n(q * 2)} 0c${n(q * 0.6)} ${n(q * 0.18)} ${n(q * 0.7)} ${n(-q * 0.44)} ${n(q * 0.28)} ${n(-q * 0.5)}c${n(-q * 0.34)} ${n(-q * 0.04)} ${n(-q * 0.42)} ${n(q * 0.24)} ${n(-q * 0.16)} ${n(q * 0.32)}`;
  return g(place(path(d, 'none', stroke(o.color ?? '#FFFFFF', o.width ?? 4)), x, y, 1, !!o.flip), { opacity: n(o.opacity ?? 0.85) });
}

/** Paper pinwheel on a stick: the wheel centred on (x, y), stick down to y + 70·s. ≈ 64 wide at s = 1. */
export function pinwheel(x: number, y: number, s = 1, o: { color?: string; accent?: string; stick?: boolean; rot?: number } = {}): string {
  const c = o.color ?? GW.brights[2];
  const ac = o.accent ?? GW.brights[5];
  let a = '';
  if (o.stick !== false) a += path('M0 0V70', 'none', stroke(GW.woodLine, 6)) + path('M0 0V70', 'none', stroke(GW.wood, 3));
  let w = '';
  for (let i = 0; i < 4; i++) {
    const col = i % 2 ? ac : c;
    w += path('M0 0L0 -30Q20 -30 22 -10Z', col, { ...stroke(darken(col, 0.36), 2.4), transform: `rotate(${i * 90})` });
    w += path('M0 -4L2 -26', 'none', { ...stroke('#FFFFFF', 2), opacity: 0.6, transform: `rotate(${i * 90})` });
  }
  a += g(w, { transform: `rotate(${n(o.rot ?? 0)})` });
  a += circle(0, 0, 4.6, V.gold, stroke(V.goldDeep, 1.8));
  return place(a, x, y, s);
}

/**
 * Little star- or heart-shaped kite centred on (x, y) with a smiley face and a bow tail.
 * ≈ 90 wide × 90 tall at s = 1 (+ 110 of tail). Both shapes share the same tail and centre.
 */
export function shapeKite(x: number, y: number, s = 1, o: { shape?: 'star' | 'heart'; color?: string; accent?: string; bows?: number; mood?: Mood | false; rot?: number } = {}): string {
  const color = o.color ?? GW.brights[5];
  const accent = o.accent ?? GW.brights[0];
  const ln = darken(color, 0.38);
  const bows = Math.max(0, Math.min(5, o.bows ?? 3));
  let a = path('M0 20V40q-14 18 0 36t0 36t0 36', 'none', stroke('#9A7AA0', 2.2));
  for (let i = 0; i < bows; i++) {
    const f = (i + 1) / (bows + 1);
    const by = 40 + 108 * f;
    const bx = Math.sin(f * Math.PI * 3) * -7;
    const c = i % 2 ? color : accent;
    a += path(`M${n(bx)} ${n(by)}l-10 -6v12ZM${n(bx)} ${n(by)}l10 -6v12Z`, c, stroke(darken(c, 0.34), 1.8)) + circle(bx, by, 2.6, c, stroke(darken(c, 0.34), 1.4));
  }
  if (o.shape === 'heart') {
    a += heart(0, 2, 50, color, stroke(ln, 3.4));
    a += heart(0, 6, 30, lighten(color, 0.45), { opacity: 0.9 });
    a += path('M-22 -30Q-34 -20 -34 -6', 'none', { ...stroke('#FFFFFF', 3.4), opacity: 0.6 });
  } else {
    a += star(0, 4, 50, color, { outline: ln, width: 3.4, inner: 0.54 });
    a += star(0, 6, 28, lighten(color, 0.45), { width: 0.1, inner: 0.54 });
    a += path('M-6 -34L-14 -16', 'none', { ...stroke('#FFFFFF', 3.4), opacity: 0.6 });
  }
  a += path('M0 -30V28M-28 -2H28', 'none', { ...stroke(GW.woodLine, 1.8), opacity: 0.3 });
  if (o.mood !== false) a += face({ x: 0, y: 2, s: 0.56, mood: o.mood ?? 'happy', gap: 10, blush: accent });
  return place(a, x, y, s, false, o.rot ?? 0);
}

/** Wooden kite reel (two handles and a drum wound with string), centred on (x, y). ≈ 50 wide at s = 1. */
export function kiteReel(x: number, y: number, s = 1, o: { color?: string; string?: string } = {}): string {
  const c = o.color ?? GW.wood;
  const ln = GW.woodLine;
  const sc = o.string ?? '#FFFFFF';
  let a = path('M-30 0H30', 'none', stroke(ln, 8)) + path('M-30 0H30', 'none', stroke(c, 4.4));
  for (const sx of [-1, 1]) a += rect(sx * 30 - 5, -6, 10, 12, 4, darken(c, 0.12), stroke(ln, 2.2));
  a += rect(-18, -16, 36, 32, 6, c, stroke(ln, 2.6));
  a += rect(-13, -12, 26, 24, 5, sc, stroke('#B9AFD6', 1.8));
  a += path('M-13 -6H13M-13 0H13M-13 6H13', 'none', { ...stroke('#D9D0EE', 1.6), opacity: 0.9 });
  a += path('M-14 -13H-6', 'none', { ...stroke('#FFFFFF', 2), opacity: 0.6 });
  return place(a, x, y, s);
}

/** Round glazed flower pot with a few blooms, standing on (x, base). ≈ 46 wide × 40 tall (pot) at s = 1. */
export function flowerPot(x: number, base: number, s = 1, o: { color?: string; flowers?: string[] } = {}): string {
  const c = o.color ?? '#9FD3E8';
  const ln = darken(c, 0.4);
  let a = vshadow(0, 0, 26, 4);
  const blooms = o.flowers ?? [GW.brights[0], GW.brights[5], '#FFFFFF'];
  const spots: Pt[] = [
    [-14, -46],
    [12, -50],
    [0, -58],
  ];
  a += path('M-14 -30Q-14 -40 -14 -46M12 -30Q14 -42 12 -50M0 -30V-58', 'none', stroke(GW.grassLine, 3));
  a += ellipse(-8, -38, 8, 4, GW.grassDeep, { ...stroke(GW.grassLine, 1.6), transform: 'rotate(-30 -8 -38)' }) + ellipse(8, -40, 8, 4, GW.grassDeep, { ...stroke(GW.grassLine, 1.6), transform: 'rotate(30 8 -40)' });
  spots.forEach(([fx, fy], i) => (a += blossom(fx, fy, 8, blooms[i % blooms.length], { center: GW.gold })));
  a += path('M-22 -32H22L17 -4Q16 0 12 0H-12Q-16 0 -17 -4Z', c, stroke(ln, 2.8));
  a += rect(-25, -36, 50, 9, 4, lighten(c, 0.3), stroke(ln, 2.6));
  a += path('M-12 -20Q0 -14 12 -20', 'none', { ...stroke('#FFFFFF', 2.6), opacity: 0.7 });
  return place(a, x, base, s);
}

/* ------------------------------------------------------------------ moon festival */

/**
 * Rabbit lantern on little wheels (a Mid-Autumn toy) standing on (x, base), facing right.
 * ≈ 100 wide × 90 tall at s = 1. Pull cord leaves from local (44, -24).
 */
export function bunnyLantern(x: number, base: number, s = 1, o: { color?: string; accent?: string; lit?: boolean; flip?: boolean; mood?: Mood } = {}): string {
  const c = o.color ?? '#FFFFFF';
  const ac = o.accent ?? GW.red;
  const ln = c === '#FFFFFF' ? '#C6A9C2' : darken(c, 0.34);
  const lit = o.lit ?? true;
  const paper = lit ? mix(c, '#FFF3C8', 0.35) : c;
  let a = vshadow(0, 0, 44, 6);
  if (lit) a += circle(0, -42, 66, url('lvLanternGlow'));
  // wheels and axle
  a += path('M-26 -12H26', 'none', stroke(GW.woodLine, 3));
  for (const wx of [-24, 24]) a += circle(wx, -10, 10, '#FFD66B', stroke(V.goldDeep, 2.6)) + circle(wx, -10, 3, V.goldDeep);
  // ears (behind the head)
  a += path('M18 -60C12 -86 18 -104 26 -104C34 -102 32 -84 28 -60Z', paper, stroke(ln, 2.8)) + path('M22 -64C20 -82 24 -96 27 -96C29 -90 28 -78 26 -64Z', GW.brights[0], { opacity: 0.55 });
  a += path('M32 -58C34 -84 44 -98 51 -94C56 -88 48 -74 40 -56Z', paper, stroke(ln, 2.8)) + path('M36 -60C39 -80 45 -90 49 -88C51 -82 46 -72 40 -60Z', GW.brights[0], { opacity: 0.55 });
  // tail puff, body, head
  a += circle(-44, -46, 10, paper, stroke(ln, 2.6));
  a += ellipse(-4, -40, 42, 26, paper, stroke(ln, 3));
  a += circle(30, -50, 20, paper, stroke(ln, 3));
  // red pattern on the body: a band of petal scallops
  a += path('M-38 -36Q-30 -26 -22 -36Q-14 -26 -6 -36Q2 -26 10 -36Q18 -26 24 -34', 'none', stroke(ac, 3.4));
  a += path('M-34 -48H18', 'none', { ...stroke(ac, 2.6), opacity: 0.6 });
  a += path('M-38 -26Q-6 -16 30 -28', 'none', { ...stroke(ln, 1.8), opacity: 0.4 });
  a += ellipse(-18, -56, 10, 5, '#FFFFFF', { opacity: 0.6, transform: 'rotate(-12 -18 -56)' });
  a += face({ x: 33, y: -52, s: 0.42, mood: o.mood ?? 'happy', gap: 9, blush: GW.brights[0] });
  a += circle(46, -46, 2.6, GW.brights[0]);
  // cord ring at the front
  a += circle(44, -24, 3.4, V.gold, stroke(V.goldDeep, 1.4));
  return place(a, x, base, s, !!o.flip);
}

/**
 * Mooncake slots on `mooncakePlate` (local, s = 1, base of each cake): three along the back, then
 * two in front (so every cake that is added stays in view).
 */
const PLATE_SLOTS: Pt[] = [
  [-38, -16],
  [0, -19],
  [38, -16],
  [-20, -3],
  [20, -3],
];
/** Drawing order, back to front. */
const PLATE_ORDER = [1, 0, 2, 3, 4];

/** Scene centres (tops) of the first `count` mooncakes on `mooncakePlate(x, base, s, { count })`. */
export function mooncakePoints(x: number, base: number, s: number, count: number): Pt[] {
  return PLATE_SLOTS.slice(0, Math.max(0, Math.min(5, count))).map(([px, py]) => [n(x + px * s), n(base + (py - 8) * s)] as Pt);
}

/** A round plate of mooncakes (0–5) standing on (x, base). ≈ 140 wide at s = 1. */
export function mooncakePlate(x: number, base: number, s = 1, o: { count?: number; plate?: string; color?: string } = {}): string {
  const plate = o.plate ?? '#FFFFFF';
  const pl = plate === '#FFFFFF' ? '#B9AFD6' : darken(plate, 0.36);
  let a = vshadow(0, 0, 66, 7);
  a += ellipse(0, -8, 70, 18, plate, stroke(pl, 2.8)) + ellipse(0, -10, 54, 11, darken(plate, 0.05), { opacity: 0.8 });
  a += path('M-62 -2Q0 14 62 -2', 'none', { ...stroke(GW.brights[2], 2.4), opacity: 0.6 });
  const k = Math.max(0, Math.min(5, o.count ?? 3));
  for (const i of PLATE_ORDER) if (i < k) a += mooncake(PLATE_SLOTS[i][0], PLATE_SLOTS[i][1] + 6, 20, { color: o.color, pattern: i % 2 ? 'petals' : 'flower' });
  return place(a, x, base, s);
}

/** Low wooden table on (x, base), `w` wide, with curly legs. Its top surface is at base - 44·s. */
export function lowTable(x: number, base: number, w = 220, o: { color?: string; s?: number; cloth?: string | false } = {}): string {
  const s = o.s ?? 1;
  const c = o.color ?? '#E7A07E';
  const ln = darken(c, 0.4);
  const hw = w / 2 / s;
  let a = vshadow(0, 0, hw + 10, 9);
  for (const sx of [-1, 1]) a += path(`M${n(sx * (hw - 18))} -34C${n(sx * (hw - 16))} -14 ${n(sx * (hw - 2))} -8 ${n(sx * (hw - 4))} 0`, 'none', stroke(ln, 12)) + path(`M${n(sx * (hw - 18))} -34C${n(sx * (hw - 16))} -14 ${n(sx * (hw - 2))} -8 ${n(sx * (hw - 4))} 0`, 'none', stroke(c, 6.5));
  a += rect(-hw + 6, -38, hw * 2 - 12, 12, 4, darken(c, 0.1), stroke(ln, 2.8));
  if (o.cloth) {
    a += path(`M${n(-hw * 0.5)} -38H${n(hw * 0.5)}L${n(hw * 0.42)} -18L${n(hw * 0.2)} -24L0 -16L${n(-hw * 0.2)} -24L${n(-hw * 0.42)} -18Z`, o.cloth, stroke(darken(o.cloth, 0.34), 2.4));
  }
  a += rect(-hw, -48, hw * 2, 12, 5, c, stroke(ln, 3));
  a += path(`M${n(-hw + 10)} -44H${n(hw - 30)}`, 'none', { ...stroke('#FFFFFF', 2.4), opacity: 0.5 });
  return place(a, x, base, s);
}

export { sparkle };
