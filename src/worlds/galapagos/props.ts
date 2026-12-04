/**
 * Galápagos Islands — island scenery & props.
 *
 * Volcanic islands in a turquoise Pacific: broad shield volcanoes with misty green highlands and a
 * cloud cap, dark lava shores, a split sea stack, tree cacti with flat pads and yellow flowers,
 * little lava cacti, daisy trees (scalesia) hung with moss, highland meadows with muddy tortoise
 * ponds, white coral-sand beaches, guava fruit, snorkel gear and a clear lagoon to dive into.
 *
 * Same rules as every Little Wonder world: soft pastels, plum-tinted outlines (`darken()` of the
 * fill colour), light from the upper left, every function returns SVG markup drawn around an
 * anchor (usually the ground contact point) and every bit a level may want to change is a
 * parameter. Include `galapagosDefs()` once per picture (sticker, badge, cover or level): it
 * already includes the Rainforest Canopy and Coral Cove gradients these props borrow.
 */
import { P, circle, darken, defs, ellipse, face, g, lighten, linear, mix, n, path, polar, radial, range, rect, rng, scatter, shine, sparkle, stroke, url } from '../../art/kit.ts';
import type { Mood } from '../../art/kit.ts';
import { jungleDefs, place, puffOutline, smooth } from '../rainforest-canopy/props.ts';
import { reefDefs, wavelets } from '../coral-cove/props.ts';

export { place, smooth, sparkle, P };

type Pt = [number, number];
const pt = (x: number, y: number): string => `${n(x)} ${n(y)}`;

/* ------------------------------------------------------------------ palette */

/** Island tones: turquoise bays, white sand, dark lava, cactus greens and bright wildlife accents. */
export const GA = {
  sea: '#8FE3DC',
  seaDeep: '#5CC3D4',
  seaLine: '#3D97B2',
  foam: '#F6FFFD',
  sand: '#FFF2DA',
  sandDeep: '#F1D6AA',
  sandLine: '#CDA676',
  lava: '#6F6585',
  lavaDeep: '#564C6E',
  lavaLine: '#3E3553',
  lavaHi: '#9D93B5',
  highland: '#A6DB96',
  highlandDeep: '#6EBF7D',
  highlandLine: '#3F8A62',
  moss: '#C6EBA4',
  cactus: '#94D49A',
  cactusDeep: '#5FB27E',
  cactusLine: '#3A7D5C',
  bark: '#DDA88A',
  barkLine: '#9A644C',
  flower: '#FFE070',
  flowerDeep: '#F0B43C',
  guava: '#D7EB8C',
  guavaFlesh: '#FF9FAE',
  mud: '#C9B79A',
  wood: '#E6B98E',
  woodLine: '#8A5A3C',
  /** The famous bright blue feet. */
  blue: '#4FB4FF',
  blueDeep: '#2C86D6',
  red: '#FF6B61',
  redDeep: '#D9474A',
  coral: '#FF9DB4',
  lilac: '#CDB0FF',
  lemon: '#FFE58A',
  mint: '#A6EBCB',
  peach: '#FFC2A0',
  /** Bright pastel accents for small things (flags, masks, towels). */
  brights: ['#FF7FAE', '#FFB347', '#4FB4FF', '#A98BFF', '#6FD6A4', '#FF8F7A'] as string[],
  /** Flower colours that stay distinct from each other at a glance. */
  flowers: ['#FF9FD0', '#FFC15E', '#CDB0FF', '#FF9E9E', '#FFE58A', '#9FD3FF'] as string[],
} as const;

/** Time of day for backgrounds. */
export type Time = 'dawn' | 'day' | 'sunset' | 'night';

/* ------------------------------------------------------------------ gradients */

/**
 * Galápagos gradients (ids prefixed `ga`), plus the Rainforest Canopy (`rn…`) and Coral Cove
 * (`rf…`, which brings Frostlight's `fk…`) gradients the borrowed props and visitors use.
 * Include once per picture.
 */
export function galapagosDefs(): string {
  return (
    jungleDefs() +
    reefDefs() +
    linear('gaSkyDawn', [
      [0, '#B9CFF0'],
      [0.5, '#F3D3E4'],
      [1, '#FFEBD2'],
    ]) +
    linear('gaSkyDay', [
      [0, '#8CD5F5'],
      [0.6, '#C6EFF5'],
      [1, '#EEFCF2'],
    ]) +
    linear('gaSkySunset', [
      [0, '#A8B2EE'],
      [0.45, '#FFB9C0'],
      [1, '#FFE0A6'],
    ]) +
    linear('gaSkyNight', [
      [0, '#3A4590'],
      [0.6, '#4F63AA'],
      [1, '#7494C2'],
    ]) +
    linear('gaSeaDawn', [
      [0, '#A9C9E6'],
      [1, '#C4EEE6'],
    ]) +
    linear('gaSeaDay', [
      [0, '#69CFDC'],
      [0.5, '#8EE3DC'],
      [1, '#BDF4E9'],
    ]) +
    linear('gaSeaSunset', [
      [0, '#C9B4D9'],
      [0.5, '#A9D9DE'],
      [1, '#C9F0E2'],
    ]) +
    linear('gaSeaNight', [
      [0, '#4D62A6'],
      [1, '#6F8DC2'],
    ]) +
    linear('gaSand', [
      [0, '#FFF7E6'],
      [0.6, '#FCE8C6'],
      [1, '#F6D9AE'],
    ]) +
    linear('gaSandSunset', [
      [0, '#FFEBD6'],
      [1, '#F7CDA6'],
    ]) +
    linear('gaSandNight', [
      [0, '#B9B4D9'],
      [1, '#9C96C9'],
    ]) +
    linear('gaMeadow', [
      [0, '#CDEDA4'],
      [0.55, '#AEDF95'],
      [1, '#93D18B'],
    ]) +
    linear('gaMeadowDawn', [
      [0, '#D3E9B4'],
      [1, '#A0D19B'],
    ]) +
    linear('gaMeadowNight', [
      [0, '#7E97BE'],
      [1, '#5C72A2'],
    ]) +
    linear('gaLava', [
      [0, '#887DA0'],
      [0.5, '#6F6585'],
      [1, '#5A5072'],
    ]) +
    linear('gaLavaSunset', [
      [0, '#A08AA8'],
      [1, '#6E5D80'],
    ]) +
    linear('gaPond', [
      [0, '#CFE6C8'],
      [1, '#9CC9AE'],
    ]) +
    linear('gaLagoon', [
      [0, '#C8F7EF'],
      [0.35, '#93E4E0'],
      [0.75, '#6ECBDC'],
      [1, '#5FB4D8'],
    ]) +
    linear('gaBark', [
      [0, '#C98E72'],
      [0.4, '#EDBB9C'],
      [1, '#C08268'],
    ], 0, 0, 1, 0) +
    radial('gaHaze', [
      [0, '#FFFFFF', 0.75],
      [0.55, '#FFFDF4', 0.3],
      [1, '#FFFFFF', 0],
    ]) +
    radial('gaGlow', [
      [0, '#FFF8D8', 0.95],
      [0.45, '#FFE6A8', 0.45],
      [1, '#FFD98A', 0],
    ])
  );
}

/** Wrap defs for a sticker or badge that uses this world's gradients. */
export const galapagosSheet = (): string => defs(galapagosDefs());

/* ------------------------------------------------------------------ small helpers */

/** Soft sandy/grassy contact shadow (warm plum, never grey). */
export const gshadow = (cx: number, cy: number, rx: number, ry: number, opacity = 0.16): string => ellipse(cx, cy, rx, ry, '#5B4E78', { opacity });

/** Soft round glow of any colour, built from stacked translucent circles (no gradient id needed). */
export function softGlow(x: number, y: number, r: number, color = '#FFF3B0', strength = 1): string {
  return g([1, 0.78, 0.56, 0.36].map((k, i) => circle(x, y, r * k, color, { opacity: n((0.12 + i * 0.07) * strength) })).join(''));
}

/** Gentle wavy edge from x0 to x1 around y. Returns path commands starting with M. */
function wavyEdge(x0: number, x1: number, y: number, amp: number, seed: number, seg = 6): string {
  const r = rng(seed);
  const step = (x1 - x0) / seg;
  let d = `M${pt(x0, y + (r() - 0.5) * amp)}`;
  for (let i = 0; i < seg; i++) d += `Q${pt(x0 + step * (i + 0.5), y + (r() - 0.5) * amp * 2)} ${pt(x0 + step * (i + 1), y + (r() - 0.5) * amp)}`;
  return d;
}

/** Five-petal flower centred on (x, y), petal radius r (same family look as the jungle blossom). */
export function islandFlower(x: number, y: number, r: number, color: string = GA.flowers[0], center: string = GA.lemon): string {
  const ln = darken(color, 0.3);
  let a = '';
  for (let i = 0; i < 5; i++) {
    const [px, py] = polar(x, y, r * 0.95, -90 + i * 72);
    a += circle(px, py, r * 0.72, color, stroke(ln, Math.max(1.3, r * 0.16)));
  }
  for (let i = 0; i < 5; i++) {
    const [px, py] = polar(x, y, r * 0.95, -90 + i * 72);
    a += circle(px, py, r * 0.5, color);
  }
  return a + circle(x, y, r * 0.42, center, stroke(darken(center, 0.3), Math.max(1.1, r * 0.12)));
}

/* ------------------------------------------------------------------ sky, sun glitter */

const SKY: Record<Time, string> = { dawn: 'gaSkyDawn', day: 'gaSkyDay', sunset: 'gaSkySunset', night: 'gaSkyNight' };

/** Full-picture sky for the time of day (night adds twinkling stars). */
export function islandSky(o: { w?: number; h?: number; time?: Time; stars?: number; seed?: number } = {}): string {
  const w = o.w ?? 800;
  const h = o.h ?? 600;
  const time = o.time ?? 'day';
  let s = rect(-2, -2, w + 4, h + 4, 0, url(SKY[time]));
  if (time === 'night') {
    const r = rng((o.seed ?? 3) + 3);
    s += scatter(o.seed ?? 3, o.stars ?? 26, { x: 10, y: 10, w: w - 20, h: h * 0.4 }, 30)
      .map(([x, y], i) => (i % 3 === 0 ? sparkle(x, y, 5 + r() * 5, '#FFF6C8') : circle(x, y, 1.6 + r() * 1.6, '#FFF6C8', { opacity: 0.85 })))
      .join('');
  }
  return s;
}

/**
 * A round island sun centred on (x, y) with short rounded rays and a compact glow (≈ 1.6 r), so it
 * can move or change without lighting up the whole sky. `color` tints a low dawn / sunset sun.
 */
export function islandSun(x: number, y: number, r: number, o: { mood?: Mood | false; color?: string; rays?: boolean } = {}): string {
  const c = o.color ?? '#FFE27A';
  const ln = darken(c, 0.3);
  let a = softGlow(x, y, r * 1.6, lighten(c, 0.4), 1.1);
  if (o.rays !== false) {
    let d = '';
    for (let i = 0; i < 12; i++) {
      const [ax, ay] = polar(x, y, r * 1.2, i * 30 + 15);
      const [bx, by] = polar(x, y, r * (i % 2 ? 1.36 : 1.46), i * 30 + 15);
      d += `M${pt(ax, ay)}L${pt(bx, by)}`;
    }
    a += path(d, 'none', stroke(c, r * 0.13));
  }
  a += circle(x, y, r, c, stroke(ln, Math.max(2.5, r * 0.08)));
  a += circle(x + r * 0.12, y + r * 0.14, r * 0.8, lighten(c, 0.25), { opacity: 0.6 });
  a += shine(x - r * 0.4, y - r * 0.42, r * 0.28, r * 0.16);
  if (o.mood) a += face({ x, y: y - r * 0.06, s: r / 46, mood: o.mood, blush: '#FF9F8F' });
  return a;
}

/** Long flat streak cloud (calm island skies). */
export function streakCloud(x: number, y: number, w: number, o: { color?: string; opacity?: number } = {}): string {
  const c = o.color ?? '#FFFFFF';
  return g(
    path(`M${pt(x - w / 2, y + 6)}Q${pt(x - w * 0.36, y - 10)} ${pt(x - w * 0.14, y - 6)}Q${pt(x, y - 20)} ${pt(x + w * 0.16, y - 8)}Q${pt(x + w * 0.38, y - 12)} ${pt(x + w / 2, y + 6)}Z`, c) +
      path(`M${pt(x - w * 0.3, y + 1)}H${n(x + w * 0.24)}`, 'none', { ...stroke(lighten(c, 0.6), 3), opacity: 0.6 }),
    { opacity: o.opacity ?? 0.9 },
  );
}

/** Shimmering stripes of light on the water under a low sun / moon. */
export function sunGlitter(x: number, horizon: number, o: { len?: number; w?: number; color?: string; opacity?: number } = {}): string {
  const len = o.len ?? 110;
  const w = o.w ?? 50;
  const c = o.color ?? '#FFF4C8';
  let s = '';
  for (let i = 0; i < 7; i++) {
    const y = horizon + 6 + (i / 6) * len;
    const k = 1 - i / 9;
    const ww = w * (0.5 + 0.5 * k) * (i % 2 ? 0.7 : 1);
    s += path(`M${pt(x - ww / 2 + (i % 2 ? 8 : -6), y)}h${n(ww)}`, 'none', { ...stroke(c, 4 - i * 0.3), opacity: 0.85 - i * 0.07 });
  }
  return g(s, { opacity: o.opacity });
}

/* ------------------------------------------------------------------ sea, beach, highlands */

const SEA: Record<Time, string> = { dawn: 'gaSeaDawn', day: 'gaSeaDay', sunset: 'gaSeaSunset', night: 'gaSeaNight' };

/** Open turquoise sea from the horizon down to h, with a bright horizon line and wavelets. */
export function sea(horizon: number, o: { w?: number; h?: number; time?: Time; seed?: number; wavelets?: number } = {}): string {
  const w = o.w ?? 800;
  const h = o.h ?? 600;
  const time = o.time ?? 'day';
  let s = rect(-2, horizon, w + 4, h - horizon + 2, 0, url(SEA[time]));
  s += path(`M-2 ${n(horizon)}H${n(w + 2)}`, 'none', { ...stroke('#FFFFFF', 3), opacity: time === 'night' ? 0.4 : 0.85 });
  const k = o.wavelets ?? Math.round(w / 70);
  if (k > 0) s += wavelets(o.seed ?? 4, k, { x: 10, y: horizon + 14, w: w - 20, h: Math.max(20, h - horizon - 24) }, time === 'night' ? '#C9D4FF' : '#FFFFFF');
  return s;
}

const SAND: Record<Time, string> = { dawn: 'gaSand', day: 'gaSand', sunset: 'gaSandSunset', night: 'gaSandNight' };

/** A white coral-sand beach from a wavy top edge around y (where the sea laps) down to h. */
export function beach(y: number, o: { w?: number; h?: number; time?: Time; seed?: number; wave?: number; foam?: boolean; dots?: boolean } = {}): string {
  const w = o.w ?? 800;
  const h = o.h ?? 600;
  const time = o.time ?? 'day';
  const seed = o.seed ?? 7;
  const edge = wavyEdge(-10, w + 10, y, o.wave ?? 12, seed, Math.max(4, Math.round(w / 140)));
  let s = '';
  // wet sand band just under the foam
  if (o.foam !== false) s += path(`${edge}V${h + 10}H-10Z`, time === 'night' ? '#8E8CC2' : '#EAD9C0', { transform: 'translate(0 -7)', opacity: 0.7 });
  s += path(`${edge}V${h + 10}H-10Z`, url(SAND[time]));
  if (o.foam !== false) {
    s += path(edge, 'none', { ...stroke(GA.foam, 9), opacity: 0.95, transform: 'translate(0 -4)' });
    s += path(edge, 'none', { ...stroke('#FFFFFF', 3), opacity: 0.9, transform: 'translate(0 -11)' });
  }
  s += path(edge, 'none', { ...stroke(time === 'night' ? '#8D86BE' : GA.sandDeep, 3), opacity: 0.8 });
  if (o.dots !== false) {
    const r = rng(seed + 3);
    const line = time === 'night' ? '#8D86BE' : GA.sandLine;
    for (let i = 0; i < Math.round(w / 24); i++) s += circle(r() * w, y + 20 + r() * (h - y - 24), 1.4 + r() * 1.8, i % 3 ? line : '#FFFFFF', { opacity: 0.5 });
  }
  return s;
}

const MEADOW: Record<Time, string> = { dawn: 'gaMeadowDawn', day: 'gaMeadow', sunset: 'gaMeadowDawn', night: 'gaMeadowNight' };
const MEADOW_LINE: Record<Time, string> = { dawn: '#7DB27F', day: '#6FB87C', sunset: '#93A777', night: '#4A5F92' };

/** Grass tuft on (x, base). ≈ 52 wide × 36 tall at s = 1. */
export function tuft(x: number, base: number, s: number, o: { color?: string; flip?: boolean; blades?: number } = {}): string {
  const color = o.color ?? GA.highlandDeep;
  const ln = darken(color, 0.36);
  const k = Math.max(2, o.blades ?? 5);
  let a = '';
  for (let i = 0; i < k; i++) {
    const t = i / (k - 1);
    const bx = (t - 0.5) * 26;
    const hh = 22 + Math.sin(t * Math.PI) * 14;
    const lean = (t - 0.5) * 26;
    a += path(`M${pt(bx - 4, 0)}Q${pt(bx - 2 + lean * 0.3, -hh * 0.6)} ${pt(bx + lean, -hh)}Q${pt(bx + 3 + lean * 0.4, -hh * 0.5)} ${pt(bx + 4, 0)}Z`, i % 2 ? color : lighten(color, 0.2), stroke(ln, 2.4));
  }
  return place(a, x, base, s, !!o.flip);
}

/** Green highland meadow from a wavy top edge around y down to h, with tufts and tiny flowers. */
export function meadow(y: number, o: { w?: number; h?: number; time?: Time; seed?: number; wave?: number; tufts?: boolean; dots?: boolean } = {}): string {
  const w = o.w ?? 800;
  const h = o.h ?? 600;
  const time = o.time ?? 'day';
  const seed = o.seed ?? 9;
  const edge = wavyEdge(-10, w + 10, y, o.wave ?? 14, seed, Math.max(4, Math.round(w / 150)));
  let s = path(`${edge}V${h + 10}H-10Z`, url(MEADOW[time]));
  s += path(edge, 'none', { ...stroke(MEADOW_LINE[time], 4), opacity: 0.85 });
  const r = rng(seed + 2);
  if (o.dots !== false) {
    for (let i = 0; i < Math.round(w / 30); i++) {
      const x = r() * w;
      const yy = y + 24 + r() * (h - y - 30);
      if (i % 3 === 0) s += circle(x, yy, 2.6, ['#FFFFFF', GA.lemon, GA.flowers[0]][i % 3 === 0 ? (i / 3) % 3 : 0], { opacity: 0.9 });
      else s += circle(x, yy, 1.5 + r() * 1.5, MEADOW_LINE[time], { opacity: 0.45 });
    }
  }
  if (o.tufts !== false) {
    const tc = time === 'night' ? '#6A83B6' : GA.highlandDeep;
    for (let i = 0; i < Math.round(w / 120); i++) s += tuft(40 + r() * (w - 80), y + 10 + r() * 8, 0.55 + r() * 0.3, { color: tc, flip: r() > 0.5 });
  }
  return s;
}

/** Hill layer colours by time: [far, mid, near]. */
export const HILLS: Record<Time, [string, string, string]> = {
  dawn: ['#C9DCD9', '#B3D8B5', '#9FD0A0'],
  day: ['#BFE3CB', '#A2D9A6', '#8BCF94'],
  sunset: ['#E0C6CF', '#C9C2A8', '#B1BD94'],
  night: ['#5A75AE', '#4C68A2', '#425D96'],
};

/** A band of soft rolling hills (no outlines) whose tops sit around `base - height`. Fills down to `bottom`. */
export function hills(base: number, o: { w?: number; time?: Time; depth?: 0 | 1 | 2; color?: string; seed?: number; height?: number; size?: number; bottom?: number } = {}): string {
  const w = o.w ?? 800;
  const time = o.time ?? 'day';
  const color = o.color ?? HILLS[time][o.depth ?? 0];
  const hh = o.height ?? 50;
  const size = o.size ?? 120;
  const r = rng(o.seed ?? 5);
  const pts: Pt[] = [[-60, base]];
  let x = -60;
  while (x < w + 60) {
    x += size * (0.7 + r() * 0.6);
    pts.push([x, base - hh * (0.45 + r() * 0.55)]);
  }
  pts.push([w + 80, base]);
  let s = path(smooth(pts, false) + `V${n(o.bottom ?? 640)}H-60Z`, color);
  const hi = lighten(color, time === 'night' ? 0.12 : 0.3);
  for (let i = 1; i < pts.length - 1; i++) s += ellipse(pts[i][0] - size * 0.18, pts[i][1] + 8, size * 0.22, 6, hi, { opacity: 0.55, transform: `rotate(-8 ${n(pts[i][0] - size * 0.18)} ${n(pts[i][1] + 8)})` });
  return s;
}

/** A soft horizontal band of highland mist centred on y. */
export function mistBand(y: number, o: { w?: number; h?: number; opacity?: number; seed?: number } = {}): string {
  const w = o.w ?? 800;
  const hh = o.h ?? 60;
  const r = rng(o.seed ?? 2);
  let s = rect(-10, y - hh / 2, w + 20, hh, 0, url('rnMist'));
  for (let i = 0; i < Math.round(w / 150); i++) s += ellipse(r() * w, y + (r() - 0.5) * hh * 0.3, 70 + r() * 60, hh * 0.24, '#FFFFFF', { opacity: 0.4 });
  return g(s, { opacity: o.opacity });
}

/** The underwater lagoon below a sea line: gradient water, the wavy surface seen from the side and sunbeams. */
export function lagoon(line: number, o: { w?: number; h?: number; seed?: number; rays?: number } = {}): string {
  const w = o.w ?? 800;
  const h = o.h ?? 600;
  const k = Math.round(w / 50);
  let d = `M-10 ${n(line)}`;
  for (let i = 0; i < k; i++) d += `q${n((w + 20) / k / 2)} ${i % 2 ? 6 : -6} ${n((w + 20) / k)} 0`;
  let s = path(`${d}V${n(h + 10)}H-10Z`, url('gaLagoon'));
  s += path(`M-10 ${n(line - 2)}H${n(w + 10)}V${n(line + 16)}H-10Z`, '#E6FFFB', { opacity: 0.5 });
  const r = rng(o.seed ?? 5);
  const rays = o.rays ?? Math.round(w / 160);
  for (let i = 0; i < rays; i++) {
    const x = (w / rays) * (i + 0.2 + r() * 0.6);
    const tw = 26 + r() * 36;
    const bw = tw * (2.2 + r() * 1.2);
    const slant = 50 + r() * 60;
    s += path(`M${pt(x - tw / 2, line + 4)}L${pt(x + tw / 2, line + 4)}L${pt(x + slant + bw / 2, h)}L${pt(x + slant - bw / 2, h)}Z`, url('rfRay'), { opacity: n(0.5 + r() * 0.3) });
  }
  s += path(d, 'none', stroke('#FFFFFF', 5));
  return s;
}

/* ------------------------------------------------------------------ the volcanic islands (landmark) */

const FLANK: Record<Time, string> = { dawn: '#D9C3CB', day: '#DCC6B2', sunset: '#E4B8AA', night: '#6E73A8' };
const GREEN: Record<Time, string> = { dawn: '#B1D9A7', day: '#A8DB96', sunset: '#BCC894', night: '#5F86A0' };
const LAVA_FLOW: Record<Time, string> = { dawn: '#857796', day: '#7B6F92', sunset: '#86688A', night: '#454C83' };

export interface VolcanoOpts {
  time?: Time;
  /** Green highland colour, or false for a bare young island. */
  green?: string | false;
  /** Fluffy cloud cap over the summit. */
  cap?: boolean;
  /** A dark lava field on the lower right flank (default off). */
  lava?: boolean;
  /** Little spatter cones on the flanks (0–3). */
  cones?: number;
  /** 0 … 1: fade towards the sky haze for far islands. */
  fade?: number;
  /** Haze colour used by `fade`. */
  haze?: string;
  flip?: boolean;
  /** White foam where the island meets the sea. */
  foam?: boolean;
}

/**
 * A broad shield volcano rising from the sea: arid taupe lower slopes, green misty highlands,
 * a summit crater (with an optional cloud cap), a dark lava flow and little spatter cones.
 * (x, base) is the middle of its waterline; ≈ 520 wide × 190 tall at s = 1 (cap ≈ +30).
 */
export function volcanoIsland(x: number, base: number, s: number, o: VolcanoOpts = {}): string {
  const time = o.time ?? 'day';
  const fade = o.fade ?? 0;
  const haze = o.haze ?? (time === 'sunset' ? '#F6C9C6' : time === 'dawn' ? '#EAD9E8' : time === 'night' ? '#6F87BD' : '#D6F1F4');
  const tint = (c: string): string => (fade ? mix(c, haze, fade) : c);
  const flank = tint(FLANK[time]);
  const ln = tint(darken(FLANK[time], 0.4));
  const outlineW = fade > 0.5 ? 0 : 4 / s;
  const top: Pt[] = [
    [-262, 0],
    [-210, -36],
    [-140, -100],
    [-78, -160],
    [-30, -184],
    [-6, -178],
    [14, -178],
    [36, -186],
    [84, -160],
    [150, -98],
    [214, -38],
    [262, 0],
  ];
  const body = smooth(top, false) + 'Z';
  let a = path(body, flank, outlineW ? stroke(ln, outlineW) : {});
  // sunny left flank
  a += path('M-30 -182C-70 -160 -128 -108 -176 -56C-150 -60 -120 -90 -90 -120C-66 -146 -44 -164 -30 -182Z', lighten(flank, 0.35), { opacity: 0.6 });
  if (o.green !== false) {
    const gc = tint(o.green ?? GREEN[time]);
    // the humid highlands: a green band over the upper slopes with a soft scalloped lower edge
    const band: Pt[] = [
      [-164, -78],
      [-140, -100],
      [-78, -160],
      [-30, -184],
      [-6, -178],
      [14, -178],
      [36, -186],
      [84, -160],
      [150, -98],
      [168, -80],
    ];
    let d = smooth(band, false);
    const lower = [168, 132, 96, 60, 24, -12, -48, -84, -120, -164];
    lower.forEach((lx, i) => {
      const ly = -82 + Math.sin(i * 1.7) * 6 + (Math.abs(lx) > 120 ? 6 : 0);
      d += i === 0 ? `L${pt(lx, ly)}` : `Q${pt(lx + 18, ly + 14)} ${pt(lx, ly)}`;
    });
    a += path(d + 'Z', gc);
    // soft clumps of trees in the highlands
    for (const [cx, cy, r] of [
      [-118, -94, 15],
      [-64, -108, 18],
      [8, -112, 16],
      [70, -110, 18],
      [118, -96, 13],
      [-36, -146, 12],
      [44, -148, 11],
    ] as const)
      a += ellipse(cx, cy, r * 1.3, r * 0.8, darken(gc, 0.07)) + ellipse(cx - r * 0.35, cy - r * 0.3, r * 0.6, r * 0.3, lighten(gc, 0.3), { opacity: 0.75 });
    a += path('M-160 -80Q-120 -70 -84 -84M90 -86Q126 -72 164 -82', 'none', { ...stroke(lighten(gc, 0.3), 3), opacity: 0.6 });
  }
  // the summit crater
  a += path('M-24 -182Q4 -168 30 -184Q6 -178 -24 -182Z', tint(darken(FLANK[time], 0.22)));
  if (o.lava) {
    // an old dark lava field fanning out to the sea on the lower right flank
    const lv = tint(LAVA_FLOW[time]);
    a += path('M150 -46C160 -36 172 -26 184 -18C196 -10 210 -4 230 0H130C134 -10 138 -20 140 -30C142 -38 146 -44 150 -46Z', lv);
    a += path('M146 -24Q160 -14 178 -8M140 -10Q150 -4 162 -2', 'none', { ...stroke(lighten(lv, 0.3), 2.6), opacity: 0.7 });
  }
  const cones = Math.max(0, Math.min(3, o.cones ?? 2));
  const conePos: Array<[number, number, number]> = [
    [-170, -34, 1],
    [-108, -14, 0.75],
    [70, -24, 0.7],
  ];
  for (const [cx, cy, k] of conePos.slice(0, cones)) {
    // little rusty cinder cones
    const cc = tint(mix(FLANK[time], '#E09A84', 0.4));
    a += path(`M${pt(cx - 30 * k, cy + 10 * k)}C${pt(cx - 22 * k, cy - 10 * k)} ${pt(cx - 14 * k, cy - 18 * k)} ${pt(cx - 6 * k, cy - 18 * k)}H${n(cx + 6 * k)}C${pt(cx + 14 * k, cy - 18 * k)} ${pt(cx + 22 * k, cy - 10 * k)} ${pt(cx + 30 * k, cy + 10 * k)}Z`, cc, outlineW ? stroke(ln, outlineW * 0.8) : {});
    a += ellipse(cx, cy - 17 * k, 7 * k, 2.4 * k, tint(darken(cc, 0.25)));
    a += path(`M${pt(cx - 16 * k, cy - 4 * k)}Q${pt(cx - 10 * k, cy - 12 * k)} ${pt(cx - 6 * k, cy - 14 * k)}`, 'none', { ...stroke(lighten(cc, 0.4), 2.4), opacity: 0.7 });
  }
  if (outlineW) a += path(body, 'none', stroke(ln, outlineW));
  if (o.foam !== false) a += path('M-258 2Q-130 -6 0 2T258 2', 'none', { ...stroke('#FFFFFF', 5 / s), opacity: 0.85 });
  if (o.cap) {
    const cap = tint('#FFFFFF');
    a += puffOutline(
      [
        [-70, -186, 22],
        [-36, -204, 28],
        [6, -210, 30],
        [46, -200, 26],
        [80, -184, 20],
        [10, -186, 30],
      ],
      cap,
      tint(time === 'night' ? '#9FB2E0' : '#DCE6F6'),
      3,
    );
    a += ellipse(-20, -218, 16, 6, '#FFFFFF', { opacity: 0.9, transform: 'rotate(-14 -20 -218)' });
  }
  return place(a, x, base, s, !!o.flip);
}

/** A row of pale, low island silhouettes along the horizon (no outlines). */
export function farIslands(horizon: number, o: { w?: number; time?: Time; seed?: number; count?: number; color?: string; height?: number } = {}): string {
  const w = o.w ?? 800;
  const time = o.time ?? 'day';
  const color = o.color ?? { dawn: '#C9C9E4', day: '#B5D9DE', sunset: '#D9B4C6', night: '#5E73AE' }[time];
  const k = Math.max(1, o.count ?? 3);
  const r = rng(o.seed ?? 3);
  let s = '';
  for (let i = 0; i < k; i++) {
    const cx = ((i + 0.5) / k) * w + (r() - 0.5) * (w / k) * 0.6;
    const hw = 50 + r() * 70;
    const hh = 14 + r() * 22;
    s += path(`M${pt(cx - hw, horizon + 1)}Q${pt(cx - hw * 0.55, horizon - hh * 0.9)} ${pt(cx - hw * 0.1, horizon - hh)}Q${pt(cx + hw * 0.4, horizon - hh * 1.05)} ${pt(cx + hw, horizon + 1)}Z`, color);
    s += path(`M${pt(cx - hw * 0.7, horizon - hh * 0.4)}Q${pt(cx - hw * 0.4, horizon - hh * 0.9)} ${pt(cx - hw * 0.1, horizon - hh * 0.95)}`, 'none', { ...stroke(lighten(color, 0.4), 3), opacity: 0.6 });
  }
  return s;
}

const STACK: Record<Time, string> = { dawn: '#A79CB8', day: '#9E95B8', sunset: '#A88AA6', night: '#545E98' };

/**
 * A tall sea stack split down the middle (a sleeping-lion shaped rock off the coast). (x, base) is
 * the middle of its waterline; ≈ 190 wide × 196 tall at s = 1. `split: false` closes the gap.
 */
export function seaStack(x: number, base: number, s: number, o: { time?: Time; split?: boolean; flip?: boolean; birds?: boolean } = {}): string {
  const time = o.time ?? 'day';
  const c = STACK[time];
  const ln = darken(c, 0.42);
  const hi = lighten(c, 0.35);
  const split = o.split !== false;
  let a = '';
  const left = split ? 'M-96 0C-98 -60 -92 -120 -78 -170C-66 -188 -30 -196 -12 -188C-8 -140 -8 -70 -12 0Z' : 'M-96 0C-98 -60 -92 -120 -78 -170C-66 -188 -30 -196 -4 -190C12 -190 22 -176 26 -168H26V0Z';
  const right = 'M14 0C12 -60 12 -110 16 -150C22 -170 52 -172 74 -162C86 -150 92 -120 96 -80C98 -50 98 -20 96 0Z';
  a += path(right, c, stroke(ln, 4));
  a += path('M22 -150C40 -164 60 -164 72 -158', 'none', { ...stroke('#FFFFFF', 7), opacity: 0.75 });
  a += path('M30 -120V-20M58 -130V-30', 'none', { ...stroke(ln, 2.4), opacity: 0.35 });
  a += path(left, c, stroke(ln, 4));
  a += path('M-86 -60C-88 -100 -84 -140 -74 -166', 'none', { ...stroke(hi, 7), opacity: 0.6 });
  a += path('M-74 -174C-60 -186 -34 -192 -16 -186', 'none', { ...stroke('#FFFFFF', 7), opacity: 0.75 });
  a += path('M-60 -150V-30M-34 -160V-24', 'none', { ...stroke(ln, 2.4), opacity: 0.35 });
  if (!split) a += path('M2 -186Q0 -100 4 -20', 'none', { ...stroke(ln, 2.6), opacity: 0.5 });
  if (o.birds !== false) a += path('M-48 -214q6 -6 12 0q6 -6 12 0M30 -196q5 -5 10 0q5 -5 10 0', 'none', stroke(P.ink, 2.6));
  a += path('M-108 2Q-60 -8 -12 2M8 2Q56 -8 108 2', 'none', { ...stroke('#FFFFFF', 6), opacity: 0.9 });
  return place(a, x, base, s, !!o.flip);
}

/* ------------------------------------------------------------------ lava rocks (landmark) */

const LAVA_FILL: Record<Time, string> = { dawn: 'gaLava', day: 'gaLava', sunset: 'gaLavaSunset', night: 'gaLava' };

/**
 * A flat-topped outcrop of dark lava rock centred on x, its lumpy top around y = top and its foot
 * at top + h. Characters sit on y ≈ top. Ropey ripples, pits and optional little tide pools.
 */
export function lavaRocks(x: number, top: number, w: number, h: number, o: { seed?: number; time?: Time; pools?: number; flip?: boolean; wet?: boolean } = {}): string {
  const time = o.time ?? 'day';
  const r = rng(o.seed ?? 4);
  const hw = w / 2;
  const pts: Pt[] = [[-hw, h]];
  pts.push([-hw + w * 0.07, Math.min(h * 0.5, 34)]);
  const steps = Math.max(4, Math.round(w / 46));
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const px = -hw + w * 0.15 + t * w * 0.7;
    const edge = Math.min(t, 1 - t) < 0.12 ? 6 : 0;
    pts.push([px, -4 + (i % 2 ? -5 : 3) + (r() - 0.5) * 8 + edge]);
  }
  pts.push([hw - w * 0.06, Math.min(h * 0.5, 34)]);
  pts.push([hw, h]);
  const body = smooth(pts, false) + 'Z';
  let a = path(body, url(LAVA_FILL[time]), stroke(GA.lavaLine, 4));
  // lit top edge
  a += path(smooth(pts.slice(2, pts.length - 2).map(([px, py]) => [px, py + 6] as Pt), false), 'none', { ...stroke(GA.lavaHi, 5), opacity: 0.7 });
  // ropey pahoehoe ripples and pits
  for (let i = 0; i < Math.round(w / 40); i++) {
    const px = -hw * 0.8 + r() * w * 0.8;
    const py = 16 + r() * (h - 30);
    const len = 14 + r() * 18;
    a += path(`M${pt(px, py)}q${n(len / 2)} -6 ${n(len)} 0q${n(len / 2)} 6 ${n(len)} 0`, 'none', { ...stroke(GA.lavaHi, 2.4), opacity: 0.55 });
    if (i % 2) a += circle(px + len, py + 12, 2.2 + r() * 1.6, GA.lavaDeep, { opacity: 0.8 });
  }
  const pools = Math.max(0, o.pools ?? 0);
  for (let i = 0; i < pools; i++) {
    const px = -hw * 0.5 + ((i + 0.5) / pools) * hw;
    a += ellipse(px, 4 + (i % 2) * 4, 22, 5, '#A9EDE6', stroke(GA.lavaLine, 2.4)) + path(`M${pt(px - 12, 3)}h10`, 'none', { ...stroke('#FFFFFF', 2), opacity: 0.8 });
  }
  if (o.wet) a += path(`M${pt(-hw + 6, h - 6)}H${n(hw - 6)}`, 'none', { ...stroke('#FFFFFF', 4), opacity: 0.55 });
  return place(a, x, top, 1, !!o.flip);
}

/** One rounded lava boulder standing on (x, base), w × h. */
export function lavaBoulder(x: number, base: number, w: number, h: number, o: { time?: Time; flip?: boolean } = {}): string {
  const time = o.time ?? 'day';
  let a = gshadow(0, 0, w * 0.55, 6);
  a += path(`M${pt(-w / 2, 0)}C${pt(-w / 2 - 4, -h * 0.7)} ${pt(-w * 0.2, -h)} ${pt(w * 0.04, -h)}C${pt(w * 0.36, -h)} ${pt(w / 2 + 2, -h * 0.6)} ${pt(w / 2, 0)}Z`, url(LAVA_FILL[time]), stroke(GA.lavaLine, 3.4));
  a += path(`M${pt(-w * 0.34, -h * 0.5)}Q${pt(-w * 0.26, -h * 0.86)} ${pt(0, -h * 0.9)}`, 'none', { ...stroke(GA.lavaHi, 4), opacity: 0.7 });
  a += circle(w * 0.16, -h * 0.4, 2.4, GA.lavaDeep) + circle(-w * 0.06, -h * 0.24, 1.8, GA.lavaDeep);
  return place(a, x, base, 1, !!o.flip);
}

/* ------------------------------------------------------------------ cacti (landmark) */

/** Local pad slots of a cactusTree: [x, y, rot, size]. Higher pads first (they are drawn behind). */
const PAD_SLOTS: Array<[number, number, number, number]> = [
  [-44, -236, -22, 0.78],
  [46, -238, 24, 0.78],
  [2, -248, 0, 0.8],
  [-24, -206, -14, 0.9],
  [26, -208, 16, 0.9],
  [-60, -184, -42, 0.86],
  [62, -186, 40, 0.86],
  [-32, -160, -30, 0.92],
  [34, -162, 30, 0.92],
  [0, -176, 0, 1],
];
/** Pads drawn for a given pad count (always keeps the central trunk pads). */
const padSet = (k: number): number[] => {
  const order = [9, 7, 8, 3, 4, 5, 6, 2, 0, 1];
  return order.slice(0, Math.max(3, Math.min(10, k))).sort((a, b) => a - b);
};

/** Scene centres of the flowers on a cactusTree (count badges). Flowers sit on the tips of the highest pads. */
export function cactusFlowerPoints(x: number, base: number, s: number, count: number, o: { pads?: number; flip?: boolean } = {}): Pt[] {
  return flowerSlots(o.pads ?? 8)
    .slice(0, count)
    .map(([fx, fy]) => [x + (o.flip ? -fx : fx) * s, base + fy * s] as Pt);
}

function flowerSlots(pads: number): Pt[] {
  return padSet(pads).map((i) => {
    const [px, py, rot, k] = PAD_SLOTS[i];
    const [tx, ty] = polar(px, py, 30 * k, rot - 90);
    return [tx, ty] as Pt;
  });
}

/**
 * A Galápagos tree cactus on (x, base): a tall trunk of flaky reddish bark and a crown of flat
 * oval pads with spines, yellow flowers on the pad tips. `pads` 3–10, `flowers` 0–pads.
 * ≈ 170 wide × 280 tall at s = 1 (8 pads).
 */
export function cactusTree(x: number, base: number, s: number, o: { pads?: number; flowers?: number; color?: string; flower?: string; flip?: boolean; fruit?: boolean } = {}): string {
  const color = o.color ?? GA.cactus;
  const ln = darken(color, 0.45);
  const pads = o.pads ?? 8;
  const set = padSet(pads);
  let a = gshadow(0, 0, 46, 7, 0.2);
  // trunk with scaly bark plates
  a += path('M-15 0C-14 -50 -12 -100 -9 -150H9C12 -100 14 -50 15 0Z', url('gaBark'), stroke(GA.barkLine, 3.4));
  for (let i = 0; i < 6; i++) {
    const y = -14 - i * 22;
    a += path(`M${-10 + (i % 2) * 4} ${y}q6 -6 12 0M${-2 + (i % 2) * 4} ${y - 11}q5 -5 10 0`, 'none', { ...stroke(GA.barkLine, 2), opacity: 0.45 });
  }
  a += path('M-6 -146Q-20 -158 -30 -158M6 -146Q20 -160 32 -160', 'none', stroke(GA.barkLine, 9)) + path('M-6 -146Q-20 -158 -30 -158M6 -146Q20 -160 32 -160', 'none', stroke(GA.bark, 5));
  // pads, back (higher) first
  for (const i of set) {
    const [px, py, rot, k] = PAD_SLOTS[i];
    const pad = ellipse(0, 0, 21 * k, 30 * k, i % 3 === 0 ? lighten(color, 0.08) : color, stroke(ln, 3));
    const spines = [
      [-8, -12],
      [7, -16],
      [-10, 6],
      [9, 2],
      [0, -2],
      [-2, 16],
      [8, 16],
    ]
      .map(([sx, sy]) => circle(sx * k, sy * k, 1.6, '#FFFDF0', { opacity: 0.95 }))
      .join('');
    a += g(pad + ellipse(-6 * k, -10 * k, 7 * k, 12 * k, '#FFFFFF', { opacity: 0.28 }) + spines, { transform: `translate(${px} ${py}) rotate(${rot})` });
  }
  // flowers on the tips of the pads
  const fc = o.flower ?? GA.flower;
  const fl = darken(fc, 0.32);
  const slots = flowerSlots(pads);
  for (const [fx, fy] of slots.slice(0, Math.max(0, Math.min(slots.length, o.flowers ?? 3)))) {
    a += path(`M${pt(fx - 9, fy + 2)}Q${pt(fx - 11, fy - 10)} ${pt(fx - 4, fy - 12)}L${pt(fx, fy - 5)}L${pt(fx + 4, fy - 12)}Q${pt(fx + 11, fy - 10)} ${pt(fx + 9, fy + 2)}Q${pt(fx, fy + 8)} ${pt(fx - 9, fy + 2)}Z`, fc, stroke(fl, 2.4));
    a += circle(fx, fy - 2, 3, lighten(fc, 0.5));
  }
  if (o.fruit) for (const [fx, fy] of [[-60, -150], [64, -152]] as const) a += ellipse(fx, fy, 6, 8, GA.red, stroke(GA.redDeep, 2));
  return place(a, x, base, s, !!o.flip);
}

/** A little clump of spiny lava cacti growing out of the rock on (x, base). `count` 1–5 stems. ≈ 70 wide × 60 tall at s = 1. */
export function lavaCactus(x: number, base: number, s: number, o: { count?: number; color?: string; tips?: string; flip?: boolean } = {}): string {
  const color = o.color ?? '#B9DC8E';
  const ln = darken(color, 0.45);
  const tips = o.tips ?? '#FFE9A8';
  const stems: Array<[number, number, number]> = [
    [0, 58, 0],
    [-18, 42, -12],
    [18, 46, 14],
    [-32, 28, -22],
    [32, 30, 24],
  ];
  let a = gshadow(0, 0, 34, 5, 0.18);
  const k = Math.max(1, Math.min(5, o.count ?? 3));
  for (const [sx, hh, rot] of stems.slice(0, k).reverse()) {
    const art =
      path(`M-8 0V${-hh + 8}Q-8 ${-hh} 0 ${-hh}Q8 ${-hh} 8 ${-hh + 8}V0Z`, color, stroke(ln, 2.8)) +
      path(`M-2 -4V${-hh + 10}`, 'none', { ...stroke(lighten(color, 0.4), 2.4), opacity: 0.8 }) +
      ellipse(0, -hh + 3, 6, 4, tips, stroke(darken(tips, 0.3), 1.6)) +
      range(Math.round(hh / 12))
        .map((j) => circle(j % 2 ? 6 : -6, -8 - j * 11, 1.4, '#FFFDF0'))
        .join('');
    a += g(art, { transform: `translate(${sx} 0) rotate(${rot})` });
  }
  return place(a, x, base, s, !!o.flip);
}

/* ------------------------------------------------------------------ highlands */

/** Grip point (top of the long side branch) of a scalesiaTree with the same arguments: a sloth can hang here. */
export function scalesiaBranch(x: number, base: number, h: number, flip = false): Pt {
  return [x + (flip ? -1 : 1) * h * 0.42, base - h * 0.56];
}

/**
 * A scalesia "daisy tree" of the misty highlands on (x, base), `h` tall: a slim mossy trunk,
 * a long side branch (see scalesiaBranch) and flat umbrella crowns, with lichen hanging down.
 */
export function scalesiaTree(x: number, base: number, h: number, o: { color?: string; flip?: boolean; moss?: boolean; time?: Time } = {}): string {
  const time = o.time ?? 'day';
  const color = o.color ?? (time === 'night' ? '#5E86A8' : time === 'dawn' ? '#9CD3A0' : '#8FD39A');
  const ln = darken(color, 0.45);
  const bark = time === 'night' ? '#8A88B8' : '#C8A88E';
  const bl = darken(bark, 0.42);
  const k = h / 300;
  let a = gshadow(0, 0, 60 * k, 8 * k, 0.18);
  // trunk + forks
  const trunk = `M0 0C${n(-6 * k)} ${n(-80 * k)} ${n(6 * k)} ${n(-150 * k)} ${n(-4 * k)} ${n(-220 * k)}`;
  const fork = `M${n(-2 * k)} ${n(-150 * k)}C${n(-30 * k)} ${n(-190 * k)} ${n(-70 * k)} ${n(-210 * k)} ${n(-96 * k)} ${n(-236 * k)}`;
  const side = `M${n(2 * k)} ${n(-130 * k)}C${n(40 * k)} ${n(-150 * k)} ${n(90 * k)} ${n(-164 * k)} ${n(h * 0.42 + 4)} ${n(-h * 0.56 + 6)}`;
  for (const [d, wdt] of [
    [trunk, 20],
    [fork, 13],
    [side, 14],
  ] as const)
    a += path(d, 'none', stroke(bl, (wdt + 6) * k)) + path(d, 'none', stroke(bark, wdt * k));
  a += path(`M${n(-6 * k)} ${n(-30 * k)}C${n(-8 * k)} ${n(-90 * k)} ${n(0)} ${n(-140 * k)} ${n(-6 * k)} ${n(-200 * k)}`, 'none', { ...stroke(lighten(bark, 0.4), 4 * k), opacity: 0.6 });
  // mossy patches
  if (o.moss !== false) for (const [mx, my] of [[-2, -60], [2, -118], [50, -150]] as const) a += ellipse(mx * k, my * k, 10 * k, 6 * k, GA.moss, stroke(darken(GA.moss, 0.35), 2));
  // umbrella crowns
  const crowns: Array<[number, number, number]> = [
    [-6, -236, 1],
    [-100, -252, 0.8],
    [h * 0.42 / k + 18, -h * 0.56 / k - 34, 0.62],
  ];
  for (const [cx, cy, c] of crowns) {
    const r = 30 * k * c;
    const X = cx * k;
    const Y = cy * k;
    a += puffOutline(
      [
        [X - r * 1.6, Y + r * 0.2, r * 0.9],
        [X - r * 0.7, Y - r * 0.35, r * 1.1],
        [X + r * 0.5, Y - r * 0.4, r * 1.15],
        [X + r * 1.6, Y + r * 0.1, r * 0.95],
        [X, Y + r * 0.25, r * 1.1],
      ],
      color,
      ln,
      3.4,
    );
    a += ellipse(X - r * 0.8, Y - r * 0.8, r * 0.6, r * 0.24, '#FFFFFF', { opacity: 0.35, transform: `rotate(-12 ${n(X - r * 0.8)} ${n(Y - r * 0.8)})` });
    // tiny white daisies
    a += circle(X - r * 0.2, Y - r * 0.2, 2.6 * k + 1, '#FFFFFF') + circle(X + r * 1.1, Y, 2.4 * k + 1, '#FFFFFF') + circle(X - r * 1.3, Y + r * 0.1, 2.4 * k + 1, '#FFFFFF');
    // lichen strands
    if (o.moss !== false) a += path(`M${pt(X - r * 0.9, Y + r * 0.9)}q-3 ${n(r * 0.5)} 2 ${n(r * 0.9)}M${pt(X + r * 0.8, Y + r * 1)}q3 ${n(r * 0.5)} -1 ${n(r * 0.8)}`, 'none', { ...stroke(GA.moss, 3), opacity: 0.9 });
  }
  return place(a, x, base, 1, !!o.flip);
}

/** A muddy highland pond centred on (x, y), floating green duckweed and a rim of grass. */
export function mudPool(x: number, y: number, rx: number, ry: number, o: { time?: Time; weed?: number; seed?: number } = {}): string {
  const time = o.time ?? 'day';
  let s = ellipse(x, y + 4, rx + 12, ry + 8, time === 'night' ? '#5C72A2' : GA.highlandDeep, { opacity: 0.55 });
  s += ellipse(x, y, rx + 4, ry + 3, GA.mud, stroke(darken(GA.mud, 0.38), 3.4));
  s += ellipse(x, y + 2, rx - 4, ry - 4, url('gaPond'));
  s += path(`M${pt(x - rx * 0.55, y - ry * 0.25)}q${n(rx * 0.2)} -5 ${n(rx * 0.4)} 0M${pt(x + rx * 0.1, y + ry * 0.35)}q${n(rx * 0.15)} -4 ${n(rx * 0.3)} 0`, 'none', { ...stroke('#FFFFFF', 3), opacity: 0.7 });
  const r = rng(o.seed ?? 6);
  for (let i = 0; i < (o.weed ?? 14); i++) {
    const a = r() * Math.PI * 2;
    const d = 0.35 + r() * 0.55;
    s += circle(x + Math.cos(a) * rx * d * 0.92, y + 2 + Math.sin(a) * ry * d * 0.8, 2.4 + r() * 1.8, '#9FD58A', { opacity: 0.95 });
  }
  return s;
}

/* ------------------------------------------------------------------ food & small things */

/** A round guava centred on (x, y), radius r: whole (lime-gold skin) or cut (pink flesh with seeds). */
export function guava(x: number, y: number, r: number, o: { cut?: boolean; color?: string; rot?: number } = {}): string {
  const c = o.color ?? GA.guava;
  const ln = darken(c, 0.48);
  let a = '';
  if (o.cut) {
    a += circle(0, 0, r, c, stroke(ln, Math.max(2, r * 0.12)));
    a += circle(0, 0, r * 0.78, GA.guavaFlesh);
    a += circle(0, 0, r * 0.42, lighten(GA.guavaFlesh, 0.3));
    for (const [sx, sy] of [[-0.2, -0.12], [0.18, -0.16], [0, 0.2], [-0.2, 0.18], [0.22, 0.14]] as const) a += circle(sx * r, sy * r, r * 0.07, '#FFF4D8');
  } else {
    a += path(`M0 ${n(-r)}C${n(r * 0.95)} ${n(-r)} ${n(r * 1.05)} ${n(r * 0.6)} 0 ${n(r)}C${n(-r * 1.05)} ${n(r * 0.6)} ${n(-r * 0.95)} ${n(-r)} 0 ${n(-r)}Z`, c, stroke(ln, Math.max(2, r * 0.12)));
    a += path(`M${n(r * 0.15)} ${n(r * 0.6)}Q${n(r * 0.4)} ${n(r * 0.3)} ${n(r * 0.5)} ${n(-r * 0.1)}`, 'none', { ...stroke(lighten(GA.guavaFlesh, 0.1), r * 0.22), opacity: 0.55 });
    a += shine(-r * 0.35, -r * 0.35, r * 0.24, r * 0.14);
    a += path(`M0 ${n(-r)}l${n(r * 0.12)} ${n(-r * 0.3)}`, 'none', stroke(ln, Math.max(2, r * 0.12)));
    a += path(`M${n(r * 0.1)} ${n(-r * 1.2)}q${n(r * 0.5)} ${n(-r * 0.5)} ${n(r * 0.9)} ${n(-r * 0.1)}q${n(-r * 0.5)} ${n(r * 0.3)} ${n(-r * 0.9)} ${n(r * 0.1)}Z`, GA.highland, stroke(GA.highlandLine, 1.8));
  }
  return g(a, { transform: `translate(${n(x)} ${n(y)})${o.rot ? ` rotate(${n(o.rot)})` : ''}` });
}

/** Local guava slots on a guavaLeaf (front row last). */
const GUAVA_SLOTS: Array<[number, number]> = [
  [-24, -26],
  [4, -30],
  [30, -24],
  [-12, -12],
  [18, -10],
];

/** Scene centres of the guavas on a guavaLeaf (count badges). */
export const guavaPoints = (x: number, base: number, s: number, count: number): Pt[] => GUAVA_SLOTS.slice(0, count).map(([gx, gy]) => [x + gx * s, base + gy * s] as Pt);

/** A big leaf on the ground piled with 1–5 guavas (one cut open). ≈ 120 wide × 60 tall at s = 1. */
export function guavaLeaf(x: number, base: number, s: number, o: { count?: number; leaf?: string } = {}): string {
  const lc = o.leaf ?? GA.highlandDeep;
  let a = gshadow(0, 0, 64, 7, 0.18);
  a += path('M-62 -4C-40 -22 30 -26 64 -8C40 6 -30 8 -62 -4Z', lc, stroke(darken(lc, 0.42), 3));
  a += path('M-56 -4Q0 -12 58 -8', 'none', { ...stroke(lighten(lc, 0.4), 2.4), opacity: 0.8 });
  const k = Math.max(0, Math.min(5, o.count ?? 3));
  GUAVA_SLOTS.slice(0, k).forEach(([gx, gy], i) => (a += guava(gx, gy, 13, { cut: i === 4, rot: (i % 2 ? 1 : -1) * 12 })));
  return place(a, x, base, s);
}

/** A friendly slate-pencil sea urchin on (x, base): a round body with chunky rounded spines. */
export function pencilUrchin(x: number, base: number, s: number, o: { color?: string; spines?: number } = {}): string {
  const c = o.color ?? '#FF9F8A';
  const ln = darken(c, 0.4);
  const k = Math.max(4, o.spines ?? 7);
  let a = gshadow(0, 0, 30, 5, 0.2);
  for (let i = 0; i < k; i++) {
    const ang = -170 + (i / (k - 1)) * 160;
    const [ex, ey] = polar(0, -16, 34, ang);
    a += path(`M0 -16L${pt(ex, ey)}`, 'none', stroke(ln, 11)) + path(`M0 -16L${pt(ex, ey)}`, 'none', stroke(lighten(c, 0.2), 6)) + circle(ex, ey, 3.2, lighten(c, 0.5));
  }
  a += ellipse(0, -14, 18, 14, c, stroke(ln, 3)) + shine(-6, -20, 5, 3);
  return place(a, x, base, s);
}

/** A tuft of sea lettuce (marine iguana food) on (x, base). */
export function seaLettuce(x: number, base: number, s: number, o: { color?: string; flip?: boolean } = {}): string {
  const c = o.color ?? '#9FE39A';
  const ln = darken(c, 0.45);
  let a = '';
  for (const [dx, hh, rot] of [
    [-10, 30, -20],
    [10, 34, 18],
    [0, 42, 0],
  ] as const)
    a += g(path(`M0 0C-14 ${-hh * 0.4} -12 ${-hh * 0.9} 0 ${-hh}C12 ${-hh * 0.9} 14 ${-hh * 0.4} 0 0Z`, c, stroke(ln, 2.6)) + path(`M0 -4V${-hh + 8}`, 'none', { ...stroke(lighten(c, 0.4), 2), opacity: 0.8 }), { transform: `translate(${dx} 0) rotate(${rot})` });
  return place(a, x, base, s, !!o.flip);
}

/**
 * A snorkel mask (strap colour) + snorkel tube + a pair of fins resting on (x, base). ≈ 120 wide at
 * s = 1. `fins2` gives the second fin its own colour (a matching / odd-one-out pair).
 */
export function snorkelGear(x: number, base: number, s: number, o: { mask?: string; fins?: string; fins2?: string; flip?: boolean } = {}): string {
  const m = o.mask ?? GA.brights[0];
  const ml = darken(m, 0.38);
  let a = gshadow(0, 0, 64, 6, 0.18);
  // fins
  for (const [fx, rot, f] of [
    [20, -8, o.fins ?? GA.brights[2]],
    [46, 6, o.fins2 ?? o.fins ?? GA.brights[2]],
  ] as const) {
    const fl = darken(f, 0.38);
    a += g(path('M-8 0C-10 -14 -6 -30 0 -36C6 -30 10 -14 8 0Z', lighten(f, 0.1), stroke(fl, 2.6)) + path('M-24 -4C-20 -26 -10 -44 0 -60C10 -44 20 -26 24 -4C10 0 -10 0 -24 -4Z', f, stroke(fl, 2.8)) + path('M-10 -10L-4 -44M10 -10L4 -44', 'none', { ...stroke(lighten(f, 0.4), 2.4), opacity: 0.7 }), {
      transform: `translate(${fx} 0) rotate(${80 + rot})`,
    });
  }
  // mask
  a += path('M-58 -20Q-62 -38 -40 -36Q-30 -32 -24 -36Q-6 -38 -8 -20Q-10 -6 -26 -8Q-32 -14 -38 -8Q-56 -6 -58 -20Z', '#DFF8FF', stroke(ml, 3.4));
  a += path('M-58 -22Q-70 -24 -72 -14M-8 -22Q4 -22 6 -14', 'none', stroke(m, 5));
  a += path('M-50 -28Q-46 -32 -40 -30', 'none', { ...stroke('#FFFFFF', 2.6), opacity: 0.9 });
  // snorkel tube
  a += path('M-4 -14Q8 -12 10 -30V-62', 'none', stroke(ml, 8)) + path('M-4 -14Q8 -12 10 -30V-62', 'none', stroke(m, 4)) + rect(4, -68, 12, 8, 3, lighten(m, 0.3), stroke(ml, 2));
  return place(a, x, base, s, !!o.flip);
}

/** A beach towel spread on the sand, centred on (x, y): w × h, two-colour stripes. */
export function beachTowel(x: number, y: number, w: number, h: number, o: { a?: string; b?: string; stripes?: number } = {}): string {
  const ca = o.a ?? GA.brights[2];
  const cb = o.b ?? '#FFFFFF';
  const k = Math.max(3, o.stripes ?? 5);
  const skew = h * 0.35;
  const quad = (x0: number, x1: number): string => `M${pt(x + x0 + skew, y - h / 2)}H${n(x + x1 + skew)}L${pt(x + x1 - skew, y + h / 2)}H${n(x + x0 - skew)}Z`;
  let s = gshadow(x, y + h / 2 + 2, w * 0.55, 5, 0.12);
  for (let i = 0; i < k; i++) s += path(quad(-w / 2 + (w / k) * i, -w / 2 + (w / k) * (i + 1)), i % 2 ? cb : ca);
  s += path(quad(-w / 2, w / 2), 'none', stroke(darken(ca, 0.38), 3));
  for (const sx of [-1, 1]) s += path(`M${pt(x + sx * (w / 2 + 2), y - h / 2 + 4)}l${sx * 6} 0M${pt(x + sx * (w / 2 - 4), y + h / 2 - 4)}l${sx * 6} 0`, 'none', stroke(darken(ca, 0.3), 2.4));
  return s;
}

/** A floating wooden raft at its waterline (x, y), w wide, with an optional stack of things on top (local markup on the deck at (0, -10)). */
export function raft(x: number, y: number, w: number, o: { color?: string; top?: string } = {}): string {
  const c = o.color ?? GA.wood;
  const ln = darken(c, 0.42);
  const k = Math.max(3, Math.round(w / 26));
  let a = ellipse(0, 6, w * 0.56, 6, '#FFFFFF', { opacity: 0.5 });
  for (let i = 0; i < k; i++) {
    const x0 = -w / 2 + (w / k) * i;
    a += rect(x0, -10, w / k - 2, 16, 5, i % 2 ? c : lighten(c, 0.12), stroke(ln, 2.6));
  }
  a += path(`M${n(-w / 2 + 8)} -4H${n(w / 2 - 8)}`, 'none', stroke(GA.woodLine, 3));
  a += path(`M${n(-w / 2 - 6)} 6q8 -6 16 0t16 0M${n(w / 2 - 26)} 6q8 -6 16 0t16 0`, 'none', { ...stroke('#FFFFFF', 3), opacity: 0.9 });
  if (o.top) a += o.top;
  return place(a, x, y);
}

/** A tall cup of fruit juice with a straw, standing on (x, base). ≈ 22 wide × 46 tall at s = 1. */
export function juice(x: number, base: number, s: number, color: string = GA.peach): string {
  const ln = darken(color, 0.4);
  let a = path('M-11 -36L-8 0H8L11 -36Z', '#FFFFFF', stroke('#9FB6C9', 2.4));
  a += path('M-10 -26L-7.6 -2H7.6L10 -26Z', color);
  a += path('M3 -36L10 -52', 'none', stroke(ln, 4)) + path('M3 -36L10 -52', 'none', stroke(GA.brights[0], 2));
  a += circle(-7, -36, 5, GA.lemon, stroke(GA.flowerDeep, 1.8));
  a += path('M-7 -22V-6', 'none', { ...stroke('#FFFFFF', 2.4), opacity: 0.7 });
  return place(a, x, base, s);
}
