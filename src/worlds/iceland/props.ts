/**
 * Iceland’s Northern Lights — scenery & props.
 *
 * A small famous-place world in crisp pastels: grassy sea cliffs full of puffin burrows, ribbon
 * waterfalls with rainbows in their mist, basalt sea stacks and a squat lighthouse, black-sand
 * shores, chubby fishing boats, steaming geysers (and the turquoise bubble that swells just before
 * one bursts), milky-blue hot pools, little turf-roofed houses with painted gables, fluffy-maned
 * small horses among purple lupines, stone cairns, knitted woollies on a washing line, a glacier
 * lagoon full of blue-striped icebergs, and curtains of northern lights over snowy cabins.
 *
 * Mountains here are flat-topped “table” mountains and a glacier-capped cone, ice is glassy
 * blue with grey ash stripes, and there are no castles or crystal trees (that is Frostlight) and
 * no research huts (that is Penguin Point).
 *
 * Same rules as every Little Wonder world: soft pastels, plum-tinted outlines (`darken()` of the
 * fill), light from the upper left, every function returns SVG markup drawn around an anchor
 * (usually the ground or waterline point, documented per prop) and every bit a level may want to
 * change is a parameter. Include `icelandDefs()` once per picture (scene, sticker, badge, cover):
 * gradient ids are prefixed `ic`.
 */
import { P, circle, cloud, darken, defs, ellipse, face, g, heart, lighten, linear, n, path, polar, radial, rainbow, range, rect, rng, scatter, shine, sparkle, star, stroke, url } from '../../art/kit.ts';
import type { Attrs, Mood } from '../../art/kit.ts';
import type { Point } from '../../core/types.ts';
import { place } from '../frostlight/props.ts';
import { blossom, clockFace, loaf, softGlow } from '../castle-town/props.ts';

export { place, cloud, sparkle, star, heart, P, blossom, clockFace, loaf, softGlow };

/* ------------------------------------------------------------------ palette */

/** Iceland tones: cold teal sea, black (lilac-slate) sand, mossy green, glacier blue and warm wool. */
export const IC = {
  sea: '#8FD5E6',
  seaDeep: '#5FB0D2',
  seaLine: '#3F88B0',
  foam: '#F4FFFE',
  sand: '#7A76A6',
  sandDeep: '#615C8E',
  sandLine: '#47426F',
  pebble: '#A29EC9',
  grass: '#A8E39E',
  grassDeep: '#6CC482',
  grassLine: '#3F8F63',
  moss: '#CDEFA6',
  rock: '#B7B1D8',
  rockDeep: '#918ABF',
  rockLine: '#615B93',
  snow: '#FFFFFF',
  snowShade: '#E2EBFA',
  snowLine: '#A7B9DF',
  ice: '#EFFBFF',
  iceBlue: '#A9E2F7',
  iceDeep: '#6CC0EA',
  iceLine: '#4A8DC2',
  ash: '#7C78A8',
  pool: '#94E7E4',
  poolDeep: '#5DCAD1',
  poolLine: '#3C9DAD',
  milky: '#D2F8F3',
  sinter: '#F6EBD6',
  sinterDeep: '#E7CFA8',
  sinterLine: '#B59572',
  rust: '#F2B37E',
  wood: '#E3B386',
  woodDeep: '#B9825C',
  woodLine: '#8A5638',
  turf: '#A3DD92',
  turfDeep: '#6FC07A',
  turfLine: '#4A9461',
  soil: '#CDA582',
  soilLine: '#9A7356',
  lit: '#FFE9A3',
  glow: '#FFE39A',
  lamp: '#FFF3C4',
  /** Puffin beak & feet. */
  beak: '#FF9A5C',
  feet: '#FFA05E',
  feetLine: '#D9733A',
  /** Painted gables of the little turf houses. */
  walls: ['#FF9C8C', '#FFF6EA', '#9AA2DC', '#FFE08A', '#A9E1F2'] as string[],
  /** Doors and boat trims. */
  doors: ['#7FB8F0', '#FF8FA6', '#6FCB9E', '#FFC15E', '#A98BFF'] as string[],
  /** Knitting wool. */
  wool: ['#FFF4E2', '#DCC6AA', '#A595C6', '#86ADDE', '#F08C96', '#8FD3B0'] as string[],
  /** Lupine purples. */
  lupine: ['#B79BFF', '#E2A0EC', '#8F7BE6'] as string[],
  /** Northern-lights colours. */
  aurora: ['#8DF2C9', '#C3A6FF', '#FF9FD0'] as string[],
  /** Bright pastel accents that stay distinct at a glance. */
  brights: ['#FF8FA6', '#FFC15E', '#7CC8FF', '#A98BFF', '#6FD6A4', '#FF9F7A'] as string[],
} as const;

/** Time of day for background layers. */
export type Time = 'day' | 'sunset' | 'night';

/* ------------------------------------------------------------------ gradients */

/** Shared Iceland gradients (ids prefixed `ic`). Include once per picture. */
export function icelandDefs(): string {
  return (
    linear('icSkyDay', [
      [0, '#8FCDF4'],
      [0.55, '#C4E8FB'],
      [1, '#F1FAFF'],
    ]) +
    linear('icSkySunset', [
      [0, '#9D9EE4'],
      [0.4, '#DDB2E0'],
      [0.75, '#FFC3B4'],
      [1, '#FFE2B4'],
    ]) +
    linear('icSkyNight', [
      [0, '#212C6A'],
      [0.5, '#34418A'],
      [1, '#5B66AA'],
    ]) +
    linear('icSeaDay', [
      [0, '#7FCBE2'],
      [1, '#B5EDF0'],
    ]) +
    linear('icSeaSunset', [
      [0, '#ABA7DE'],
      [1, '#F3C9D6'],
    ]) +
    linear('icSeaNight', [
      [0, '#2E4480'],
      [1, '#4E6FA8'],
    ]) +
    linear('icGrass', [
      [0, '#C2F0AE'],
      [1, '#8CD58E'],
    ]) +
    linear('icGrassSunset', [
      [0, '#E2E6A4'],
      [1, '#A8CF8E'],
    ]) +
    linear('icSnow', [
      [0, '#FFFFFF'],
      [1, '#E3EDFA'],
    ]) +
    linear('icSnowNight', [
      [0, '#CAD3F3'],
      [1, '#A0ABDD'],
    ]) +
    linear('icSand', [
      [0, '#8E8AB8'],
      [1, '#6D6999'],
    ]) +
    linear('icPool', [
      [0, '#C9F8F2'],
      [1, '#7FD9DE'],
    ]) +
    linear('icIce', [
      [0, '#F6FDFF'],
      [0.6, '#CDEFFC'],
      [1, '#9FD9F4'],
    ]) +
    linear('icIceNight', [
      [0, '#D6E3F9'],
      [1, '#95AEE3'],
    ]) +
    linear(
      'icFall',
      [
        [0, '#FFFFFF'],
        [0.55, '#DDF5FC'],
        [1, '#A9E0F2'],
      ],
      0,
      0,
      1,
      0,
    ) +
    linear('icColumn', [
      [0, '#FFFFFF'],
      [0.7, '#E2F8FB'],
      [1, '#A8E8EC'],
    ]) +
    linear('icAurGreen', [
      [0, '#8DF2C9', 0],
      [0.32, '#8DF2C9', 0],
      [0.66, '#8DF2C9', 0.42],
      [1, '#C4FFE6', 0.85],
    ]) +
    linear('icAurViolet', [
      [0, '#C3A6FF', 0],
      [0.32, '#C3A6FF', 0],
      [0.66, '#C3A6FF', 0.42],
      [1, '#E6DAFF', 0.85],
    ]) +
    linear('icAurPink', [
      [0, '#FF9FD0', 0],
      [0.32, '#FF9FD0', 0],
      [0.66, '#FF9FD0', 0.42],
      [1, '#FFD6EC', 0.85],
    ]) +
    radial('icDome', [
      [0, '#E8FFFD', 0.95],
      [0.55, '#9BEAF0', 0.9],
      [1, '#4FC2D6', 0.95],
    ], 0.38, 0.32, 0.7) +
    radial('icSun', [
      [0, '#FFF8CF'],
      [0.6, '#FFDF7C'],
      [1, '#FFC85E'],
    ], 0.4, 0.38, 0.65) +
    radial('icSunGlow', [
      [0, '#FFF8D8', 0.9],
      [0.45, '#FFF1C0', 0.4],
      [1, '#FFE9A8', 0],
    ]) +
    radial('icMoon', [
      [0, '#FFFDF0'],
      [1, '#FFE9B0'],
    ], 0.4, 0.38, 0.7) +
    radial('icGlow', [
      [0, '#FFF8D2', 0.95],
      [0.4, '#FFEFAE', 0.5],
      [1, '#FFE38A', 0],
    ]) +
    radial('icMist', [
      [0, '#FFFFFF', 0.9],
      [0.6, '#FFFFFF', 0.45],
      [1, '#FFFFFF', 0],
    ])
  );
}

/** Wrap defs for a sticker or badge that uses this world's gradients. */
export const icelandSheet = (): string => defs(icelandDefs());

/* ------------------------------------------------------------------ small helpers */

/** Soft lilac-blue ground shadow. */
export const ishadow = (cx: number, cy: number, rx: number, ry: number, opacity = 0.16): string => ellipse(cx, cy, rx, ry, '#5B5E9E', { opacity });

/** Smooth curve through points (quadratic midpoints). With `move` false it continues the current path. */
export function curveThrough(pts: ReadonlyArray<Point>, move = true): string {
  let d = move ? `M${n(pts[0][0])} ${n(pts[0][1])}` : `L${n(pts[0][0])} ${n(pts[0][1])}`;
  if (pts.length === 2) return d + `L${n(pts[1][0])} ${n(pts[1][1])}`;
  for (let i = 1; i < pts.length - 1; i++) {
    const mx = (pts[i][0] + pts[i + 1][0]) / 2;
    const my = (pts[i][1] + pts[i + 1][1]) / 2;
    d += `Q${n(pts[i][0])} ${n(pts[i][1])} ${n(mx)} ${n(my)}`;
  }
  const last = pts[pts.length - 1];
  return d + `L${n(last[0])} ${n(last[1])}`;
}

/** Linear interpolation of y along a left-to-right polyline. */
export function yAt(pts: ReadonlyArray<Point>, x: number): number {
  if (x <= pts[0][0]) return pts[0][1];
  for (let i = 1; i < pts.length; i++) {
    if (x <= pts[i][0]) {
      const [ax, ay] = pts[i - 1];
      const [bx, by] = pts[i];
      return ay + ((by - ay) * (x - ax)) / (bx - ax || 1);
    }
  }
  return pts[pts.length - 1][1];
}

/** Closed polygon path with softly rounded corners (radius r). */
export function roundPoly(pts: ReadonlyArray<Point>, r: number): string {
  const k = pts.length;
  let d = '';
  for (let i = 0; i < k; i++) {
    const p = pts[i];
    const pr = pts[(i - 1 + k) % k];
    const nx = pts[(i + 1) % k];
    const d1 = Math.hypot(p[0] - pr[0], p[1] - pr[1]) || 1;
    const d2 = Math.hypot(nx[0] - p[0], nx[1] - p[1]) || 1;
    const r1 = Math.min(r, d1 / 2);
    const r2 = Math.min(r, d2 / 2);
    const ax = p[0] + ((pr[0] - p[0]) * r1) / d1;
    const ay = p[1] + ((pr[1] - p[1]) * r1) / d1;
    const bx = p[0] + ((nx[0] - p[0]) * r2) / d2;
    const by = p[1] + ((nx[1] - p[1]) * r2) / d2;
    d += `${i === 0 ? 'M' : 'L'}${n(ax)} ${n(ay)}Q${n(p[0])} ${n(p[1])} ${n(bx)} ${n(by)}`;
  }
  return d + 'Z';
}

/** Gentle wavy edge from x0 to x1 around y. Returns path commands starting with M. */
export function wavyEdge(x0: number, x1: number, y: number, amp: number, seed: number, seg = 6): string {
  const r = rng(seed);
  const step = (x1 - x0) / seg;
  let d = `M${n(x0)} ${n(y + (r() - 0.5) * amp)}`;
  for (let i = 0; i < seg; i++) {
    const cx = x0 + step * (i + 0.5);
    const ex = x0 + step * (i + 1);
    d += `Q${n(cx)} ${n(y + (r() - 0.5) * amp * 2)} ${n(ex)} ${n(y + (r() - 0.5) * amp)}`;
  }
  return d;
}

type Pt = readonly [number, number];
/** Point at t on a cubic Bézier. */
export function cubicAt(p0: Pt, p1: Pt, p2: Pt, p3: Pt, t: number): [number, number] {
  const u = 1 - t;
  return [u * u * u * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t * t * t * p3[0], u * u * u * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t * t * t * p3[1]];
}
/** Exact piece [t0, t1] of a cubic Bézier, returned as "C…" commands (start point not included). */
export function cubicPart(p0: Pt, p1: Pt, p2: Pt, p3: Pt, t0: number, t1: number): string {
  const d = (t: number): [number, number] => {
    const u = 1 - t;
    return [3 * u * u * (p1[0] - p0[0]) + 6 * u * t * (p2[0] - p1[0]) + 3 * t * t * (p3[0] - p2[0]), 3 * u * u * (p1[1] - p0[1]) + 6 * u * t * (p2[1] - p1[1]) + 3 * t * t * (p3[1] - p2[1])];
  };
  const a = cubicAt(p0, p1, p2, p3, t0);
  const b = cubicAt(p0, p1, p2, p3, t1);
  const k = (t1 - t0) / 3;
  const da = d(t0);
  const db = d(t1);
  return `C${n(a[0] + da[0] * k)} ${n(a[1] + da[1] * k)} ${n(b[0] - db[0] * k)} ${n(b[1] - db[1] * k)} ${n(b[0])} ${n(b[1])}`;
}

/** Tiny round dots merged into one path (cheap star fields, pebbles, flower specks). */
export function dots(pts: ReadonlyArray<readonly [number, number, number]>, fill: string, a: Attrs = {}): string {
  if (!pts.length) return '';
  const d = pts.map(([x, y, r]) => `M${n(x - r)} ${n(y)}a${n(r)} ${n(r)} 0 1 0 ${n(r * 2)} 0a${n(r)} ${n(r)} 0 1 0 ${n(-r * 2)} 0`).join('');
  return path(d, fill, a);
}

/* ------------------------------------------------------------------ sky */

/** Full-picture sky for a time of day. Night adds stars over the top part. */
export function sky(time: Time = 'day', o: { w?: number; h?: number; stars?: number; seed?: number; starH?: number } = {}): string {
  const w = o.w ?? 800;
  const h = o.h ?? 600;
  let s = rect(-2, -2, w + 4, h + 4, 0, url(time === 'night' ? 'icSkyNight' : time === 'sunset' ? 'icSkySunset' : 'icSkyDay'));
  if (time === 'night') s += starField(o.seed ?? 3, o.stars ?? Math.round(w / 16), { x: 10, y: 8, w: w - 20, h: o.starH ?? h * 0.45 });
  return s;
}

/** Stars: little dots (merged) and every fifth one a twinkle. */
export function starField(seed: number, count: number, box: { x: number; y: number; w: number; h: number }, color = '#FFF6D6'): string {
  const r = rng(seed + 11);
  const pts = scatter(seed, count, box, 22);
  const bright: Array<[number, number, number]> = [];
  const dim: Array<[number, number, number]> = [];
  let tw = '';
  pts.forEach(([x, y], i) => {
    if (i % 5 === 0) tw += sparkle(x, y, 4.5 + r() * 4, color);
    else (i % 2 ? bright : dim).push([x, y, 1.3 + r() * 1.4]);
  });
  return dots(bright, color) + dots(dim, color, { opacity: 0.6 }) + tw;
}

/** Smiling sun centred on (x, y), radius r. Pass mood false for a plain sun. */
export function sun(x: number, y: number, r: number, o: { mood?: Mood | false; rays?: boolean } = {}): string {
  let s = circle(x, y, r * 2.3, url('icSunGlow'));
  if (o.rays !== false) {
    const rays = range(12)
      .map((i) => {
        const [ax, ay] = polar(x, y, r * 1.22, i * 30 + 15);
        const [bx, by] = polar(x, y, r * 1.5, i * 30 + 15);
        return `M${n(ax)} ${n(ay)}L${n(bx)} ${n(by)}`;
      })
      .join('');
    s += path(rays, 'none', stroke('#FFD27A', r * 0.14));
  }
  s += circle(x, y, r, url('icSun'), stroke('#F2B65A', Math.max(2.4, r * 0.1)));
  s += shine(x - r * 0.38, y - r * 0.4, r * 0.3, r * 0.18);
  if (o.mood !== false) s += face({ x, y: y - r * 0.08, s: r / 46, mood: o.mood ?? 'happy', blush: '#FF9F8F' });
  return s;
}

/** Moon centred on (x, y): a full moon (optionally with a face) or a crescent. */
export function moon(x: number, y: number, r: number, o: { phase?: 'full' | 'crescent'; mood?: Mood | false } = {}): string {
  let s = circle(x, y, r * 2.3, url('icGlow'), { opacity: 0.55 });
  if ((o.phase ?? 'crescent') === 'full') {
    s += circle(x, y, r, url('icMoon'), stroke('#E8C77A', Math.max(2.4, r * 0.1)));
    s += circle(x + r * 0.34, y + r * 0.3, r * 0.14, '#F6E3A6', { opacity: 0.7 }) + circle(x + r * 0.42, y - r * 0.24, r * 0.09, '#F6E3A6', { opacity: 0.7 });
    s += shine(x - r * 0.4, y - r * 0.42, r * 0.26, r * 0.14);
    if (o.mood) s += face({ x, y: y - r * 0.06, s: r / 50, mood: o.mood, blush: '#FFB3A6' });
    return s;
  }
  const d = `M${n(x)} ${n(y - r)}A${n(r)} ${n(r)} 0 1 0 ${n(x)} ${n(y + r)}A${n(r * 0.7)} ${n(r)} 0 1 1 ${n(x)} ${n(y - r)}Z`;
  s += path(d, url('icMoon'), stroke('#E8C77A', Math.max(2.4, r * 0.1)));
  s += shine(x - r * 0.62, y - r * 0.2, r * 0.12, r * 0.24, 10);
  if (o.mood) s += face({ x: x - r * 0.55, y: y - r * 0.02, s: r / 90, mood: o.mood, gap: 8, blush: '#FFB3A6' });
  return s;
}

/** A pink-and-peach sunset cloud. */
export const sunsetCloud = (x: number, y: number, s = 1, opacity = 0.95): string => cloud(x, y, s, { fill: '#FFE7EE', shade: '#F4C2D4', opacity });
/** A soft blue night cloud. */
export const nightCloud = (x: number, y: number, s = 1, opacity = 0.55): string => cloud(x, y, s, { fill: '#6E78B8', shade: '#5A63A6', opacity });

/** A seabird gliding (gull or tern), centred on (x, y), heading right (flip for left). ≈ 44 wide at s = 1. */
export function gull(x: number, y: number, s = 1, o: { flip?: boolean; color?: string; wing?: string } = {}): string {
  const c = o.color ?? '#FFFFFF';
  const w = o.wing ?? '#C9D2EC';
  const ln = '#7C86B8';
  let a = path('M-2 0Q-12 -14 -24 -10Q-14 -6 -6 4Z', w, stroke(ln, 2.2));
  a += path('M4 0Q12 -16 24 -14Q16 -6 8 4Z', w, stroke(ln, 2.2));
  a += ellipse(1, 2, 11, 5, c, stroke(ln, 2.2)) + circle(11, -1, 4.6, c, stroke(ln, 2)) + path('M15 -1l5 1.5l-5 1.2Z', '#FFC15E', stroke('#D9953A', 1)) + circle(12, -2, 1.1, P.ink);
  return place(a, x, y, s, o.flip);
}

/* ------------------------------------------------------------------ northern lights */

export type AuroraColor = 'green' | 'violet' | 'pink';

const AUR: Record<AuroraColor, { id: string; hem: string; ray: string; glow: string }> = {
  green: { id: 'icAurGreen', hem: '#C8FFE8', ray: '#DDFFF1', glow: '#8DF2C9' },
  violet: { id: 'icAurViolet', hem: '#E8DDFF', ray: '#F2ECFF', glow: '#C3A6FF' },
  pink: { id: 'icAurPink', hem: '#FFD6EC', ray: '#FFE8F4', glow: '#FF9FD0' },
};

/**
 * One curtain of northern lights from x0 to x1: a wavy bright hem near y = `hem` with rays of light
 * rising `height` above it and fading out at the top. `folds` sets how many S-folds the hem makes;
 * `tilt` raises the right end.
 */
export function auroraCurtain(x0: number, x1: number, hem: number, o: { height?: number; color?: AuroraColor; amp?: number; folds?: number; seed?: number; rays?: number; opacity?: number; tilt?: number; phase?: number } = {}): string {
  const height = o.height ?? 140;
  const c = AUR[o.color ?? 'green'];
  const amp = o.amp ?? 18;
  const folds = o.folds ?? 1.5;
  const tilt = o.tilt ?? 0;
  const ph = o.phase ?? 0;
  const r = rng(o.seed ?? 5);
  const N = 12;
  const hemPts: Point[] = range(N + 1).map((i) => {
    const t = i / N;
    return [x0 + (x1 - x0) * t, hem - tilt * t + Math.sin(ph + t * Math.PI * 2 * folds) * amp + (r() - 0.5) * 5] as Point;
  });
  const topPts: Point[] = hemPts.map(([x, y], i) => [x + 8, y - height * (0.74 + 0.26 * Math.sin(ph * 2 + i * 1.1) ** 2)] as Point);
  const back = [...hemPts].reverse();
  let s = path(`${curveThrough(topPts)}${curveThrough(back, false)}Z`, url(c.id));
  // rays
  const k = o.rays ?? Math.max(4, Math.round((x1 - x0) / 24));
  let thick = '';
  let thin = '';
  for (let i = 0; i < k; i++) {
    const x = x0 + ((x1 - x0) * (i + 0.2 + r() * 0.6)) / k;
    const yb = yAt(hemPts, x) - 3;
    const len = height * (0.35 + r() * 0.45);
    if (i % 2) thick += `M${n(x)} ${n(yb)}V${n(yb - len)}`;
    else thin += `M${n(x)} ${n(yb)}V${n(yb - len * 0.8)}`;
  }
  s += path(thick, 'none', { ...stroke(c.ray, 7), opacity: 0.22 }) + path(thin, 'none', { ...stroke(c.ray, 3), opacity: 0.4 });
  // the bright hem
  const hemD = curveThrough(hemPts);
  s += path(hemD, 'none', { ...stroke(c.glow, 12), opacity: 0.3 }) + path(hemD, 'none', { ...stroke(c.hem, 3.6), opacity: 0.85 });
  return g(s, { opacity: o.opacity });
}

/* ------------------------------------------------------------------ mountains, glacier & sea */

/** Peaks for farMountains(): [x, topY, halfWidth, kind]. */
export type Peak = [number, number, number, ('table' | 'cone')?];

const MTN: Record<Time, { far: string; near: string; shade: string; snow: string; rock: string }> = {
  day: { far: '#CCD6F4', near: '#AEBCEA', shade: '#8796D2', snow: '#FFFFFF', rock: '#9AA8E0' },
  sunset: { far: '#E8C9E2', near: '#D2AFD8', shade: '#AE8CC4', snow: '#FFF2F4', rock: '#C09DCF' },
  night: { far: '#3B4686', near: '#4D599E', shade: '#37417F', snow: '#C3CDF0', rock: '#45508F' },
};

function mountain(pk: Peak, base: number, fill: string, shade: string, snow: string, seed: number): string {
  const [x, top, hw, kind = 'table'] = pk;
  const h = base - top;
  const r = rng(seed);
  let s = '';
  if (kind === 'cone') {
    const L: [Pt, Pt, Pt, Pt] = [[x - hw, base], [x - hw * 0.55, base - h * 0.35], [x - hw * 0.25, top + 4], [x, top]];
    const R: [Pt, Pt, Pt, Pt] = [[x, top], [x + hw * 0.25, top + 4], [x + hw * 0.55, base - h * 0.35], [x + hw, base]];
    s += path(`M${n(x - hw)} ${n(base)}${cubicPart(...L, 0, 1)}${cubicPart(...R, 0, 1)}Z`, fill);
    s += path(`M${n(x + 1)} ${n(top + 1)}${cubicPart(...R, 0, 1)}H${n(x + hw * 0.2)}Q${n(x + hw * 0.16)} ${n(top + h * 0.5)} ${n(x + 1)} ${n(top + 1)}Z`, shade, { opacity: 0.35 });
    // a rounded glacier cap
    const t0 = 0.62;
    const lp = cubicAt(...L, t0);
    const rp = cubicAt(...R, 1 - t0);
    let d = `M${n(lp[0])} ${n(lp[1])}${cubicPart(...L, t0, 1)}${cubicPart(...R, 0, 1 - t0)}`;
    const drips = 5;
    for (let i = 1; i <= drips; i++) {
      const t = i / drips;
      const ex = rp[0] + (lp[0] - rp[0]) * t;
      const ey = rp[1] + (lp[1] - rp[1]) * t;
      d += `Q${n(ex + (rp[0] - lp[0]) / drips / 2)} ${n(ey + 10 + r() * 10)} ${n(ex)} ${n(ey + (i < drips ? -2 : 0))}`;
    }
    s += path(d + 'Z', snow);
    s += path(`M${n(x - 4)} ${n(top + 4)}Q${n(x - hw * 0.12)} ${n(top + h * 0.1)} ${n(x - hw * 0.2)} ${n(top + h * 0.2)}`, 'none', { ...stroke('#FFFFFF', 3), opacity: 0.7 });
    return s;
  }
  // a flat-topped table mountain
  const tl = x - hw * 0.42;
  const tr = x + hw * 0.36;
  const L: [Pt, Pt, Pt, Pt] = [[x - hw, base], [x - hw * 0.72, base - h * 0.3], [x - hw * 0.56, top + 4], [tl, top]];
  const R: [Pt, Pt, Pt, Pt] = [[tr, top], [x + hw * 0.52, top + 4], [x + hw * 0.7, base - h * 0.3], [x + hw, base]];
  const ridge = `Q${n(x)} ${n(top - 3)} ${n(tr)} ${n(top)}`;
  s += path(`M${n(x - hw)} ${n(base)}${cubicPart(...L, 0, 1)}${ridge}${cubicPart(...R, 0, 1)}Z`, fill);
  s += path(`M${n(tr)} ${n(top)}${cubicPart(...R, 0, 1)}H${n(x + hw * 0.24)}Q${n(x + hw * 0.32)} ${n(top + h * 0.5)} ${n(tr)} ${n(top)}Z`, shade, { opacity: 0.35 });
  // a snow cap along the flat top with a scalloped edge, and snowy gullies down the slopes
  const t0 = 0.86;
  const lp = cubicAt(...L, t0);
  const rp = cubicAt(...R, 0.14);
  let d = `M${n(lp[0])} ${n(lp[1])}${cubicPart(...L, t0, 1)}${ridge}${cubicPart(...R, 0, 0.14)}`;
  const k = 5;
  for (let i = 1; i <= k; i++) {
    const t = i / k;
    const ex = rp[0] + (lp[0] - rp[0]) * t;
    const ey = rp[1] + (lp[1] - rp[1]) * t;
    const mx = ex + (rp[0] - lp[0]) / k / 2;
    d += `Q${n(mx)} ${n(ey + 8 + r() * 6)} ${n(ex)} ${n(ey)}`;
  }
  let gul = '';
  for (let i = 0; i < 3; i++) {
    const gx = tl + (tr - tl) * ((i + 0.5) / 3) + (r() - 0.5) * 14;
    const len = h * (0.1 + r() * 0.14);
    const side = gx < x ? -1 : 1;
    gul += `M${n(gx)} ${n(top + 10)}q${n(side * 4)} ${n(len * 0.5)} ${n(side * 10)} ${n(len)}`;
  }
  s += path(gul, 'none', { ...stroke(snow, 2.4), opacity: 0.55 });
  s += path(d + 'Z', snow);
  return s;
}

/**
 * Distant Icelandic mountains standing on y = base: flat-topped table mountains with snowy
 * gullies and the odd glacier-capped cone. `peaks` is the near layer, `far` the paler one behind.
 */
export function farMountains(base: number, o: { w?: number; time?: Time; seed?: number; peaks?: Peak[]; far?: Peak[] | false; height?: number } = {}): string {
  const w = o.w ?? 800;
  const time = o.time ?? 'day';
  const c = MTN[time];
  const hh = o.height ?? 110;
  const r = rng(o.seed ?? 4);
  let s = '';
  if (o.far !== false) {
    const far = o.far ?? range(Math.round(w / 220) + 1).map((i) => [i * 220 + 60 + r() * 60, base - hh * (0.7 + r() * 0.3), 130 + r() * 40, i % 3 === 1 ? 'cone' : 'table'] as Peak);
    s += g(far.map((pk, i) => mountain(pk, base + 2, c.far, c.shade, c.snow, (o.seed ?? 4) + i)).join(''), { opacity: 0.85 });
  }
  const peaks = o.peaks ?? range(Math.round(w / 260) + 1).map((i) => [i * 260 + 140 + r() * 60, base - hh * (0.45 + r() * 0.25), 120 + r() * 40, 'table'] as Peak);
  s += peaks.map((pk, i) => mountain(pk, base + 2, c.near, c.shade, c.snow, (o.seed ?? 4) + 30 + i)).join('');
  return s;
}

/** Small white wavelets merged into one path. */
export function wavelets(seed: number, count: number, box: { x: number; y: number; w: number; h: number }, color = '#FFFFFF', opacity = 0.75): string {
  const r = rng(seed + 5);
  const d = scatter(seed, count, box, 30)
    .map(([x, y]) => {
      const k = 0.7 + ((y - box.y) / Math.max(1, box.h)) * 0.6;
      const w = (8 + r() * 6) * k;
      return `M${n(x - w)} ${n(y)}q${n(w / 2)} ${n(-4 * k)} ${n(w)} 0t${n(w)} 0`;
    })
    .join('');
  return path(d, 'none', { ...stroke(color, 2.6), opacity });
}

/** The open sea from the horizon down, with a bright horizon line and wavelets. */
export function sea(horizon: number, o: { w?: number; h?: number; time?: Time; seed?: number; wavelets?: number } = {}): string {
  const w = o.w ?? 800;
  const h = o.h ?? 600;
  const time = o.time ?? 'day';
  let s = rect(-2, horizon, w + 4, h - horizon + 2, 0, url(time === 'night' ? 'icSeaNight' : time === 'sunset' ? 'icSeaSunset' : 'icSeaDay'));
  s += path(`M-2 ${horizon + 1.5}H${w + 2}`, 'none', { ...stroke('#FFFFFF', 3), opacity: time === 'night' ? 0.3 : 0.7 });
  if (o.wavelets !== 0) s += wavelets(o.seed ?? 3, o.wavelets ?? 10, { x: 20, y: horizon + 14, w: w - 40, h: Math.max(10, h - horizon - 30) }, '#FFFFFF', time === 'night' ? 0.35 : 0.7);
  return s;
}

/** A glassy sparkle path on water (sun or moon glitter), centred on x from y0 down `len`. */
export function glitter(x: number, y0: number, len: number, o: { w?: number; color?: string; opacity?: number; seed?: number } = {}): string {
  const r = rng(o.seed ?? 2);
  const w = o.w ?? 40;
  let d = '';
  for (let yy = y0 + 4; yy < y0 + len; yy += 9) {
    const k = (yy - y0) / len;
    const hw = w * (0.4 + k * 0.6) * (0.5 + r() * 0.5);
    const cx = x + (r() - 0.5) * 10;
    d += `M${n(cx - hw)} ${n(yy)}H${n(cx + hw)}`;
  }
  return path(d, 'none', { ...stroke(o.color ?? '#FFF6D0', 3), opacity: o.opacity ?? 0.7 });
}

/**
 * A glacier tongue flowing down between the mountains: narrow at (cx, top), spreading to x0…x1 at
 * the lagoon edge `base`, where it ends in a blue ice cliff. Grey ash bands follow the flow.
 */
export function glacier(cx: number, top: number, x0: number, x1: number, base: number, o: { time?: Time; wtop?: number; seed?: number } = {}): string {
  const time = o.time ?? 'day';
  const wt = o.wtop ?? 60;
  const night = time === 'night';
  const body = `M${n(cx - wt)} ${n(top)}Q${n(cx - wt * 1.2)} ${n((top + base) / 2)} ${n(x0)} ${n(base - 16)}L${n(x0 + 6)} ${n(base)}H${n(x1 - 6)}L${n(x1)} ${n(base - 16)}Q${n(cx + wt * 1.3)} ${n((top + base) / 2)} ${n(cx + wt)} ${n(top)}Q${n(cx)} ${n(top - 8)} ${n(cx - wt)} ${n(top)}Z`;
  const line = night ? '#7F93CF' : '#86B8DE';
  let s = path(body, night ? '#C4D0F0' : '#F2FAFF', stroke(line, 3));
  // flow bands (ash & blue crevasses) fanning out from the top
  let ash = '';
  let blue = '';
  for (let i = 0; i < 5; i++) {
    const t = (i + 0.5) / 5;
    const tx = cx - wt * 0.8 + wt * 1.6 * t;
    const bx = x0 + 14 + (x1 - x0 - 28) * t;
    const d = `M${n(tx)} ${n(top + 6)}Q${n((tx + bx) / 2 + (t - 0.5) * 30)} ${n((top + base) / 2)} ${n(bx)} ${n(base - 20)}`;
    if (i % 2) ash += d;
    else blue += d;
  }
  s += path(ash, 'none', { ...stroke(night ? '#6E73A8' : IC.ash, 3), opacity: 0.5 }) + path(blue, 'none', { ...stroke(night ? '#9FB4EA' : IC.iceBlue, 4), opacity: 0.8 });
  // a few crevasse zigzags
  const r = rng(o.seed ?? 3);
  let cv = '';
  for (let i = 0; i < 6; i++) {
    const yy = top + (base - top) * (0.3 + r() * 0.55);
    const half = (x1 - x0) / 2;
    const wHere = wt + (half - wt) * ((yy - top) / (base - top));
    const xx = cx + (r() - 0.5) * wHere * 1.3;
    cv += `M${n(xx - 10)} ${n(yy)}l5 3l5 -3l5 3`;
  }
  s += path(cv, 'none', { ...stroke(night ? '#8EA2DA' : IC.iceDeep, 2.2), opacity: 0.7 });
  // the blue ice cliff where it meets the lagoon
  const face = `M${n(x0)} ${n(base - 16)}H${n(x1)}L${n(x1 - 6)} ${n(base)}H${n(x0 + 6)}Z`;
  s += path(face, night ? '#8FA6E0' : IC.iceBlue, stroke(line, 2.6));
  let cols = '';
  for (let x = x0 + 14; x < x1 - 8; x += 14) cols += `M${n(x)} ${n(base - 14)}V${n(base - 2)}`;
  s += path(cols, 'none', { ...stroke(night ? '#7186C6' : IC.iceDeep, 2.2), opacity: 0.6 });
  s += shine(cx - wt * 0.5, top + (base - top) * 0.3, 8, 22, 10, 0.5);
  return s;
}

/* ------------------------------------------------------------------ ground */

/** Grassy ground from a wavy top edge around y down to the bottom, with tufts and flower specks. */
export function meadow(y: number, o: { w?: number; h?: number; time?: Time; seed?: number; wave?: number; tufts?: number; flowers?: string[] | false; fill?: string; x?: number } = {}): string {
  const x0 = o.x ?? -10;
  const w = o.w ?? 820;
  const h = o.h ?? 610;
  const time = o.time ?? 'day';
  const seed = o.seed ?? 5;
  const top = wavyEdge(x0, x0 + w, y, o.wave ?? 10, seed, 6);
  const fill = o.fill ?? url(time === 'sunset' ? 'icGrassSunset' : 'icGrass');
  let s = path(`${top}V${h}H${x0}Z`, fill);
  s += path(top, 'none', stroke(IC.grassLine, 3.4));
  const r = rng(seed + 9);
  let tufts = '';
  for (const [tx, ty] of scatter(seed + 2, o.tufts ?? 14, { x: x0 + 20, y: y + 24, w: w - 40, h: h - y - 40 }, 50)) {
    tufts += `M${n(tx - 6)} ${n(ty)}l3 -8l3 8l3 -10l3 10`;
  }
  s += path(tufts, 'none', { ...stroke(IC.grassDeep, 2.4), opacity: 0.8 });
  if (o.flowers !== false) {
    const cols = o.flowers ?? ['#FFFFFF', IC.brights[1], IC.lupine[1]];
    const pts = scatter(seed + 4, 18, { x: x0 + 20, y: y + 16, w: w - 40, h: h - y - 30 }, 34);
    cols.forEach((c, ci) => (s += dots(pts.filter((_, i) => i % cols.length === ci).map(([px, py]) => [px, py, 2.6 + r()] as [number, number, number]), c)));
  }
  return s;
}

/** Snowy ground from a wavy top edge around y down to the bottom (moonlit at night). */
export function snowField(y: number, o: { w?: number; h?: number; time?: Time; seed?: number; wave?: number; x?: number; marks?: number } = {}): string {
  const x0 = o.x ?? -10;
  const w = o.w ?? 820;
  const h = o.h ?? 610;
  const night = (o.time ?? 'day') === 'night';
  const seed = o.seed ?? 5;
  const top = wavyEdge(x0, x0 + w, y, o.wave ?? 10, seed, 6);
  let s = path(top, 'none', { ...stroke(night ? '#9FB0E6' : '#FFFFFF', 10), opacity: 0.55, transform: 'translate(0 -5)' });
  s += path(`${top}V${h}H${x0}Z`, url(night ? 'icSnowNight' : 'icSnow'));
  s += path(top, 'none', stroke(night ? '#7E89C6' : IC.snowLine, 3.4));
  let d = '';
  for (const [mx, my] of scatter(seed + 3, o.marks ?? 6, { x: x0 + 40, y: y + 30, w: w - 80, h: h - y - 50 }, 90)) d += `M${n(mx - 30)} ${n(my)}q30 -10 60 0`;
  s += path(d, 'none', { ...stroke(night ? '#A9B3E3' : IC.snowShade, 4), opacity: 0.8 });
  return s;
}

/** A black-sand shore band from a wavy top edge around y down to `bottom`, with surf foam and pebbles. */
export function blackSand(y: number, o: { w?: number; bottom?: number; time?: Time; seed?: number; wave?: number; foam?: boolean; pebbles?: number; x?: number } = {}): string {
  const x0 = o.x ?? -10;
  const w = o.w ?? 820;
  const bottom = o.bottom ?? 610;
  const night = (o.time ?? 'day') === 'night';
  const seed = o.seed ?? 7;
  const top = wavyEdge(x0, x0 + w, y, o.wave ?? 8, seed, 6);
  let s = path(`${top}V${bottom}H${x0}Z`, night ? '#4C4A7E' : url('icSand'));
  if (o.foam !== false) {
    s += path(top, 'none', { ...stroke('#FFFFFF', 7), opacity: night ? 0.45 : 0.85 });
    s += path(top, 'none', { ...stroke(night ? '#8FA0D8' : '#BDE9F2', 2.6), opacity: 0.9, transform: 'translate(0 5)' });
  }
  const r = rng(seed + 3);
  const pts = scatter(seed + 1, o.pebbles ?? 18, { x: x0 + 20, y: y + 14, w: w - 40, h: Math.max(10, bottom - y - 24) }, 26);
  s += dots(pts.filter((_, i) => i % 2 === 0).map(([px, py]) => [px, py, 2 + r() * 2.2] as [number, number, number]), night ? '#6E6CA0' : IC.pebble);
  s += dots(pts.filter((_, i) => i % 2 === 1).map(([px, py]) => [px, py, 1.6 + r() * 1.6] as [number, number, number]), night ? '#3E3C6E' : IC.sandDeep);
  return s;
}

/* ------------------------------------------------------------------ cliffs, stacks & lighthouse */

const ROCK: Record<Time, { fill: string; deep: string; line: string }> = {
  day: { fill: IC.rock, deep: IC.rockDeep, line: IC.rockLine },
  sunset: { fill: '#CBB4DA', deep: '#A98EC3', line: '#715E98' },
  night: { fill: '#5D639E', deep: '#4A4F8A', line: '#323769' },
};

/**
 * A grassy sea cliff. `ridge` is its grassy skyline from left to right; at the last ridge point the
 * cliff drops (sloping `face` units outward) to the sea at y = `sea`. The top `grass` units are a
 * draped green cap; below it the rock shows basalt columns. Foam laps at the foot.
 */
export function seaCliff(ridge: ReadonlyArray<Point>, sea: number, o: { time?: Time; grass?: number; face?: number; seed?: number } = {}): string {
  const time = o.time ?? 'day';
  const c = ROCK[time];
  const gd = o.grass ?? 70;
  const fx = o.face ?? 24;
  const first = ridge[0];
  const last = ridge[ridge.length - 1];
  const r = rng(o.seed ?? 4);
  const top = curveThrough(ridge);
  const body = `${top}L${n(last[0] + fx)} ${n(sea)}H${n(first[0])}Z`;
  let s = path(body, c.fill);
  // basalt columns and joints
  let cols = '';
  let joints = '';
  for (let x = first[0] + 10; x < last[0] + fx - 4; x += 13) {
    const y0 = x < last[0] ? yAt(ridge, x) + gd * 0.75 : last[1] + gd * 0.5 + ((x - last[0]) / fx) * (sea - last[1]) * 0.1;
    if (y0 > sea - 12) continue;
    cols += `M${n(x)} ${n(y0)}V${n(sea - 4)}`;
    const jy = y0 + (sea - y0) * (0.25 + r() * 0.5);
    joints += `M${n(x)} ${n(jy)}l13 ${n((r() - 0.5) * 6)}`;
  }
  s += path(cols, 'none', { ...stroke(c.deep, 2.6), opacity: 0.5 }) + path(joints, 'none', { ...stroke(c.deep, 2), opacity: 0.4 });
  // the sea face in shade
  s += path(`M${n(last[0])} ${n(last[1] + gd * 0.4)}L${n(last[0] + fx)} ${n(sea)}H${n(last[0] - 18)}Q${n(last[0] - 10)} ${n((last[1] + sea) / 2)} ${n(last[0])} ${n(last[1] + gd * 0.4)}Z`, c.deep, { opacity: 0.35 });
  // the draped grass cap
  const lower: Point[] = [];
  const step = 26;
  for (let x = last[0] + 4; x > first[0] - 1; x -= step) lower.push([x, yAt(ridge, x) + (x > last[0] - 30 ? gd * 0.45 : gd) + (r() - 0.5) * 12]);
  lower.push([first[0], first[1] + gd]);
  let cap = `${top}L${n(last[0] + 4)} ${n(last[1] + 4)}L${n(lower[0][0])} ${n(lower[0][1])}`;
  for (let i = 1; i < lower.length; i++) {
    const [px, py] = lower[i - 1];
    const [qx, qy] = lower[i];
    cap += `Q${n((px + qx) / 2)} ${n(Math.max(py, qy) + 12)} ${n(qx)} ${n(qy)}`;
  }
  const grassFill = time === 'night' ? '#6C8FC0' : url(time === 'sunset' ? 'icGrassSunset' : 'icGrass');
  s += path(cap + 'Z', grassFill, stroke(time === 'night' ? '#465E99' : IC.grassLine, 3));
  s += path(body, 'none', stroke(c.line, 3.4));
  // tufts along the ridge
  let tufts = '';
  for (let x = first[0] + 30; x < last[0] - 10; x += 46) {
    const yy = yAt(ridge, x);
    tufts += `M${n(x - 6)} ${n(yy + 2)}l3 -9l3 9l3 -11l3 11`;
  }
  s += path(tufts, 'none', stroke(time === 'night' ? '#465E99' : IC.grassLine, 2.4));
  // foam at the foot
  s += path(`M${n(first[0])} ${n(sea)}${range(Math.ceil((last[0] + fx + 20 - first[0]) / 24))
    .map(() => 'q6 -5 12 0t12 0')
    .join('')}`, 'none', { ...stroke('#FFFFFF', 4), opacity: time === 'night' ? 0.4 : 0.85 });
  return s;
}

/** A grassy ledge on a cliff face, w wide, its flat top at y, with a few pink thrift dots. */
export function cliffLedge(x: number, y: number, w: number, o: { time?: Time; flowers?: boolean } = {}): string {
  const night = o.time === 'night';
  const fill = night ? '#6C8FC0' : url(o.time === 'sunset' ? 'icGrassSunset' : 'icGrass');
  const line = night ? '#465E99' : IC.grassLine;
  const hw = w / 2;
  let d = `M${n(x - hw)} ${n(y + 2)}Q${n(x)} ${n(y - 8)} ${n(x + hw)} ${n(y + 2)}`;
  const k = Math.max(2, Math.round(w / 22));
  for (let i = 1; i <= k; i++) {
    const ex = x + hw - (w * i) / k;
    d += `Q${n(ex + w / k / 2)} ${n(y + 16 + (i % 2) * 5)} ${n(ex)} ${n(y + 6)}`;
  }
  let s = path(d + 'Z', fill, stroke(line, 2.6));
  if (o.flowers !== false && !night) {
    s += dots(range(k).map((i) => [x - hw + 10 + ((w - 20) * (i + 0.5)) / k, y - 3 - (i % 2) * 2, 3.2] as [number, number, number]), '#FF9DBB', stroke('#D9668C', 1.2));
  }
  return s;
}

/** A puffin burrow: a dark round hole in the turf with a little earthy lip. (x, y) = hole centre. */
export function burrow(x: number, y: number, s = 1, o: { time?: Time } = {}): string {
  const night = o.time === 'night';
  return ellipse(x, y + 6 * s, 18 * s, 6 * s, night ? '#7E7BA8' : IC.soil, { opacity: 0.85 }) + ellipse(x, y, 13 * s, 9.5 * s, night ? '#2C2D5C' : '#5A4A6A', stroke(night ? '#2C2D5C' : '#4A3C5A', 2)) + ellipse(x + 2 * s, y + 3 * s, 7 * s, 4 * s, '#3A2E4A', { opacity: 0.6 });
}

/** Basalt sea stacks rising from the sea; (x, wl) = centre on the waterline. ≈ 150 tall at s = 1. */
export function seaStack(x: number, wl: number, s: number, o: { time?: Time; shape?: 'spire' | 'twin' | 'stub'; flip?: boolean } = {}): string {
  const c = ROCK[o.time ?? 'day'];
  const shape = o.shape ?? 'spire';
  const one = (dx: number, h: number, w: number): string => {
    const d = `M${dx - w} 0C${dx - w - 4} ${-h * 0.4} ${dx - w * 0.6} ${-h * 0.8} ${dx - w * 0.2} ${-h}C${dx - w * 0.05} ${-h - 8} ${dx + w * 0.25} ${-h - 6} ${dx + w * 0.35} ${-h + 4}C${dx + w * 0.7} ${-h * 0.75} ${dx + w + 4} ${-h * 0.4} ${dx + w} 0Z`;
    let a = path(d, c.fill, stroke(c.line, 3.2));
    a += path(`M${dx + w * 0.3} ${-h + 10}C${dx + w * 0.6} ${-h * 0.7} ${dx + w + 2} ${-h * 0.4} ${dx + w - 2} -2H${dx + w * 0.2}Z`, c.deep, { opacity: 0.35 });
    let cols = '';
    for (let k = -2; k <= 2; k++) cols += `M${dx + k * w * 0.3} ${-h * (0.7 - Math.abs(k) * 0.08)}V-4`;
    a += path(cols, 'none', { ...stroke(c.deep, 2.4), opacity: 0.5 });
    a += path(`M${dx - w * 0.35} ${-h + 4}q4 -6 8 -2q4 -6 8 0`, 'none', stroke(IC.grassDeep, 3));
    return a;
  };
  let a = '';
  if (shape === 'twin') a += one(-30, 120, 24) + one(26, 150, 28);
  else if (shape === 'stub') a += one(0, 80, 30);
  else a += one(0, 150, 30);
  a += path('M-64 0q8 -5 16 0t16 0t16 0t16 0t16 0t16 0t16 0t16 0', 'none', { ...stroke('#FFFFFF', 3.4), opacity: o.time === 'night' ? 0.4 : 0.85 });
  return place(a, x, wl, s, o.flip);
}

/**
 * A squat Icelandic lighthouse: a chunky tower with a white lantern room and a round cap.
 * Ground point at the base; ≈ 120 tall at s = 1.
 */
export function lighthouse(x: number, base: number, s: number, o: { color?: string; stripes?: string | false; cap?: string; lit?: boolean } = {}): string {
  const c = o.color ?? '#FFC15E';
  const cl = darken(c, 0.36);
  const cap = o.cap ?? '#FF8F7A';
  let a = ishadow(0, 0, 26, 5);
  if (o.lit) a += softGlow(0, -96, 46, IC.glow, 1.3) + path('M10 -96L80 -112L80 -84Z', IC.lamp, { opacity: 0.35 });
  a += path('M-18 0L-14 -82H14L18 0Z', c, stroke(cl, 3));
  if (o.stripes) a += path('M-17 -22L-16 -34H16L17 -22ZM-15.5 -52L-15 -64H15L15.5 -52Z', o.stripes, stroke(cl, 2));
  a += path('M8 -76L11 -4', 'none', { ...stroke(darken(c, 0.12), 6), opacity: 0.5 });
  a += rect(-6, -18, 12, 18, 4, '#FFF6EA', stroke(cl, 2.4)) + rect(-5, -60, 10, 12, 3, '#DDF4FF', stroke(cl, 2.2));
  a += rect(-21, -88, 42, 7, 3, '#FFFFFF', stroke(cl, 2.6));
  a += rect(-12, -106, 24, 18, 4, o.lit ? IC.lamp : '#DDF4FF', stroke('#8C93B9', 2.6)) + path('M-4 -106V-88M4 -106V-88', 'none', stroke('#8C93B9', 2));
  a += path('M-15 -104Q0 -122 15 -104Z', cap, stroke(darken(cap, 0.34), 2.6)) + circle(0, -117, 3.4, cap, stroke(darken(cap, 0.34), 2));
  a += shine(-9, -60, 2.4, 12, 0, 0.45);
  return place(a, x, base, s);
}

/* ------------------------------------------------------------------ waterfall */

/**
 * A ribbon waterfall pouring over a lip at (x, top) and splashing into a misty pool or the sea
 * at y = base. `w` = width at the top; it fans out a little as it falls.
 */
export function waterfall(x: number, top: number, base: number, w: number, o: { spread?: number; mist?: boolean; time?: Time; seed?: number } = {}): string {
  const sp = o.spread ?? w * 0.3;
  const night = o.time === 'night';
  const r = rng(o.seed ?? 6);
  const hw = w / 2;
  const body = `M${n(x - hw)} ${n(top)}Q${n(x - hw - sp * 0.2)} ${n((top + base) / 2)} ${n(x - hw - sp)} ${n(base)}H${n(x + hw + sp)}Q${n(x + hw + sp * 0.2)} ${n((top + base) / 2)} ${n(x + hw)} ${n(top)}Z`;
  let s = path(body, night ? '#B7C7EE' : url('icFall'), stroke(night ? '#7C8FCB' : '#7CC3E0', 3));
  let white = '';
  let blue = '';
  const k = Math.max(3, Math.round(w / 9));
  for (let i = 0; i < k; i++) {
    const t = (i + 0.5) / k;
    const xt = x - hw + w * t;
    const xb = x - hw - sp + (w + sp * 2) * t;
    const y0 = top + 6 + r() * 30;
    const y1 = base - 12 - r() * 40;
    const f0 = (y0 - top) / (base - top);
    const f1 = (y1 - top) / (base - top);
    const d = `M${n(xt + (xb - xt) * f0)} ${n(y0)}L${n(xt + (xb - xt) * f1)} ${n(y1)}`;
    if (i % 2) blue += d;
    else white += d;
  }
  s += path(white, 'none', { ...stroke('#FFFFFF', 3.4), opacity: 0.9 }) + path(blue, 'none', { ...stroke(night ? '#8FA2DA' : '#8ED2EA', 2.4), opacity: 0.8 });
  // bright foam where it pours over the edge
  s += ellipse(x, top + 3, hw + 1, 5, '#FFFFFF', { opacity: 0.95 }) + path(`M${n(x - hw + 3)} ${n(top + 10)}q${n(hw / 2)} 5 ${n(hw)} 0`, 'none', { ...stroke('#FFFFFF', 3), opacity: 0.9 });
  if (o.mist !== false) {
    s += ellipse(x, base - 4, hw + sp + 34, 26, url('icMist'));
    s += path(`M${n(x - hw - sp - 18)} ${n(base)}q8 -12 18 -6q6 -12 18 -4q8 -10 18 -2q10 -10 20 0q8 -8 16 2`, 'none', { ...stroke('#FFFFFF', 5), opacity: 0.9 });
    const puffs: Array<[number, number, number]> = [
      [x - hw - sp * 0.6, base - 10, 12],
      [x, base - 14, 15],
      [x + hw + sp * 0.6, base - 10, 12],
    ];
    s += dots(puffs, '#FFFFFF', { opacity: 0.85 });
  }
  return s;
}

/** A soft rainbow arc in waterfall mist (no outline). (cx, cy) = the arc's ground line centre. */
export function mistRainbow(cx: number, cy: number, r: number, opacity = 0.75): string {
  return rainbow(cx, cy, r, r * 0.09, P.rainbow, opacity);
}

/* ------------------------------------------------------------------ boats */

export interface BoatOpts {
  hull?: string;
  /** Band along the top of the hull. */
  stripe?: string;
  cabin?: string;
  roof?: string;
  /** Little pennant on the mast (a plain colour, never a national flag), or false. */
  pennant?: string | false;
  /** Fishing floats hung on the side (their colours; count = length). */
  floats?: string[];
  flip?: boolean;
  lit?: boolean;
  wake?: boolean;
}

/** Points of the floats hung on a fishing boat's side (for counting badges). */
export function boatFloatPoints(x: number, wl: number, s: number, count: number, flip = false): Point[] {
  return range(count).map((i) => [x + (flip ? -1 : 1) * (6 + i * 18) * s, wl - 16 * s] as Point);
}

/** A chubby fishing boat with a wheelhouse, facing right; (x, wl) = waterline centre. ≈ 200 wide × 120 tall at s = 1. */
export function fishingBoat(x: number, wl: number, s: number, o: BoatOpts = {}): string {
  const hull = o.hull ?? '#FF8F7A';
  const hl = darken(hull, 0.36);
  const stripe = o.stripe ?? '#FFFFFF';
  const cabin = o.cabin ?? '#FFFFFF';
  const cbl = cabin === '#FFFFFF' ? '#9AA4CF' : darken(cabin, 0.34);
  const roof = o.roof ?? IC.doors[0];
  let a = '';
  if (o.wake !== false) a += path('M-120 2q8 -5 16 0t16 0t16 0M-150 8q8 -5 16 0t16 0', 'none', { ...stroke('#FFFFFF', 3.4), opacity: 0.8 });
  // mast & rigging
  a += path('M30 -30V-118', 'none', stroke('#8A6E9E', 5)) + path('M30 -30V-118', 'none', stroke('#E9D9F2', 2.4));
  a += path('M30 -116L96 -44M30 -116L-84 -32', 'none', { ...stroke('#8A6E9E', 1.6), opacity: 0.8 });
  a += path('M18 -96H42', 'none', stroke('#8A6E9E', 4));
  if (o.pennant !== false) {
    const pc = o.pennant ?? IC.brights[1];
    a += path('M30 -118L54 -111L30 -104Z', pc, stroke(darken(pc, 0.34), 2));
  }
  if (o.lit) a += softGlow(30, -100, 18, IC.glow, 1.2) + circle(30, -100, 4, IC.lamp, stroke('#E2A23A', 1.6));
  // wheelhouse
  a += rect(-58, -76, 50, 50, 6, cabin, stroke(cbl, 3));
  a += path('M-64 -74Q-33 -88 -2 -74V-68H-64Z', roof, stroke(darken(roof, 0.34), 2.6));
  for (const wx of [-50, -30]) a += rect(wx - 7, -62, 14, 14, 3, o.lit ? IC.lit : '#D9F1FF', stroke(cbl, 2.4));
  a += shine(-52, -46, 3, 8, 0, 0.5);
  // net pile on the deck
  a += path('M48 -30C48 -46 82 -46 82 -30Z', IC.wool[5], stroke(darken(IC.wool[5], 0.36), 2.4)) + path('M54 -34l6 -6l6 6l6 -6l6 6', 'none', { ...stroke(darken(IC.wool[5], 0.3), 1.6), opacity: 0.8 });
  // hull
  const hd = 'M-96 -28L92 -34Q102 -36 106 -46Q104 -16 86 -2Q76 6 62 6H-74Q-92 6 -96 -8Z';
  a += path(hd, hull, stroke(hl, 3.4));
  a += path('M-94 -24L94 -30Q101 -32 104 -38', 'none', stroke(stripe, 6));
  a += path('M-90 -4H80', 'none', { ...stroke(lighten(hull, 0.45), 4), opacity: 0.9 });
  a += path(hd, 'none', stroke(hl, 3.4));
  a += shine(-70, -18, 14, 3, -4, 0.5);
  for (const [i, fc] of (o.floats ?? []).entries()) a += circle(6 + i * 18, -16, 6.5, fc, stroke(darken(fc, 0.34), 2)) + circle(4 + i * 18, -18, 1.8, '#FFFFFF', { opacity: 0.8 });
  // water lapping over the bottom
  a += path('M-100 2q8 -5 16 0t16 0t16 0t16 0t16 0t16 0t16 0t16 0t16 0t16 0t16 0t16 0t16 0', 'none', { ...stroke('#FFFFFF', 3.4), opacity: 0.85 });
  return place(a, x, wl, s, o.flip);
}

/* ------------------------------------------------------------------ geysers & hot pools */

export type GeyserState = 'erupt' | 'dome' | 'calm';

/**
 * A geyser on its pale mineral mound. 'erupt' shoots a tall column of water topped with a puffy
 * crown of steam (`height` above the vent), 'dome' shows the turquoise bubble that swells just
 * before an eruption, 'calm' just steams. Ground point = front of the mound; ≈ 230 wide at s = 1.
 */
export function geyser(x: number, base: number, s: number, o: { state?: GeyserState; height?: number; time?: Time; lean?: number; drops?: boolean } = {}): string {
  const state = o.state ?? 'erupt';
  const H = o.height ?? 230;
  const lean = o.lean ?? 0;
  const sunset = o.time === 'sunset';
  const sl = IC.sinterLine;
  let a = '';
  // the mound and its rusty terraces
  a += path('M-116 0C-108 -22 -62 -38 0 -38C62 -38 108 -22 116 0Q0 16 -116 0Z', IC.sinter, stroke(sl, 3.4));
  a += path('M-96 -8Q-50 -30 0 -30Q50 -30 96 -8', 'none', { ...stroke(IC.rust, 5), opacity: 0.55 });
  a += path('M-70 -2q10 -6 20 0t20 0M40 -2q10 -6 20 0t20 0M-20 4q10 -6 20 0t20 0', 'none', { ...stroke(IC.sinterDeep, 3), opacity: 0.8 });
  a += shine(-70, -16, 16, 4, -8, 0.6);
  // the vent pool
  a += ellipse(0, -30, 44, 10, IC.milky, stroke(sl, 2.6)) + ellipse(0, -30, 32, 7, IC.poolDeep) + ellipse(-6, -32, 14, 3, '#FFFFFF', { opacity: 0.5 });
  const steamCol = sunset ? '#FFF1F2' : '#FFFFFF';
  const steamLine = sunset ? '#E7B9CF' : '#BFD8EA';
  if (state === 'dome') {
    a += path('M-34 -30C-36 -80 36 -80 34 -30Z', url('icDome'), stroke('#3FAFC4', 3));
    a += path('M-20 -58Q-12 -68 0 -68', 'none', { ...stroke('#FFFFFF', 4), opacity: 0.9 }) + circle(16, -46, 3, '#FFFFFF', { opacity: 0.8 });
    a += path('M-48 -40q6 -8 12 -2M38 -42q6 -8 12 0', 'none', { ...stroke('#FFFFFF', 3), opacity: 0.8 });
  } else if (state === 'erupt') {
    const tx = lean;
    const col = `M-22 -32C-16 ${n(-H * 0.35)} ${n(-12 + tx * 0.5)} ${n(-H * 0.7)} ${n(-20 + tx)} ${n(-H)}H${n(20 + tx)}C${n(12 + tx * 0.5)} ${n(-H * 0.7)} 16 ${n(-H * 0.35)} 22 -32Z`;
    a += path(col, url('icColumn'), stroke('#7FC9DA', 3));
    a += path(`M-6 -40C-4 ${n(-H * 0.4)} ${n(-2 + tx * 0.5)} ${n(-H * 0.7)} ${n(-4 + tx)} ${n(-H + 10)}M8 -44C8 ${n(-H * 0.4)} ${n(6 + tx * 0.5)} ${n(-H * 0.6)} ${n(8 + tx)} ${n(-H + 20)}`, 'none', { ...stroke('#A8E8EC', 3), opacity: 0.8 });
    // the crown of steam and spray
    const crown: Array<[number, number, number]> = [
      [tx, -H - 6, 30],
      [tx - 30, -H + 8, 24],
      [tx + 30, -H + 6, 26],
      [tx - 16, -H - 30, 22],
      [tx + 18, -H - 28, 24],
      [tx + 2, -H - 46, 18],
      [tx - 44, -H + 26, 16],
      [tx + 46, -H + 24, 17],
    ];
    a += g(crown.map(([cx, cy, r]) => circle(cx, cy, r + 2, steamLine)).join('') + crown.map(([cx, cy, r]) => circle(cx, cy, r - 1.5, steamCol)).join(''));
    a += path(`M${n(tx - 18)} ${n(-H - 30)}q8 -10 18 -4`, 'none', { ...stroke(sunset ? '#FFD9E3' : '#E6F4FB', 4) }) + shine(tx - 22, -H - 34, 8, 4, -30, 0.9);
    if (o.drops !== false) {
      const drops: Array<[number, number, number]> = [];
      for (const side of [-1, 1])
        for (let i = 0; i < 5; i++) {
          const t = (i + 1) / 6;
          drops.push([tx * (1 - t) + side * (40 + t * 60), -H + 30 + t * t * H * 0.55, 4.2 - t * 1.6]);
        }
      a += dots(drops, '#C9F1F6', stroke('#7FC9DA', 1.6));
    }
    // splash ring at the vent
    a += path('M-50 -30q8 -16 18 -6q6 -14 14 -4M50 -30q-8 -16 -18 -6q-6 -14 -14 -4', 'none', { ...stroke('#FFFFFF', 4.4), opacity: 0.95 });
  } else {
    a += path('M-6 -36C-20 -56 6 -70 -6 -92C-14 -108 4 -120 -2 -136C12 -120 4 -106 12 -90C22 -70 2 -56 10 -36Z', steamCol, { opacity: 0.75 });
    a += path('M-30 -30q-4 6 4 8M30 -30q4 6 -4 8', 'none', { ...stroke('#FFFFFF', 3), opacity: 0.8 });
  }
  return place(a, x, base, s);
}

/** A soft wisp of steam rising from (x, y). ≈ 100 tall at s = 1. */
export function steam(x: number, y: number, s = 1, o: { opacity?: number; color?: string; flip?: boolean } = {}): string {
  const c = o.color ?? '#FFFFFF';
  const a = path('M-8 0C-22 -20 4 -34 -6 -54C-14 -72 6 -86 0 -104C14 -88 6 -74 12 -58C22 -36 2 -22 8 0Z', c, { opacity: o.opacity ?? 0.6 }) + path('M0 -10C-8 -24 6 -34 0 -48', 'none', { ...stroke(c, 3), opacity: 0.8 });
  return place(a, x, y, s, o.flip);
}

/** A small steaming vent in the ground (a ring of pale mineral crust). Ground point at its centre. */
export function steamVent(x: number, base: number, s: number, o: { steam?: boolean; time?: Time } = {}): string {
  let a = ellipse(0, 0, 26, 7, IC.sinter, stroke(IC.sinterLine, 2.6)) + ellipse(0, -1, 14, 3.6, IC.poolDeep) + path('M-22 2q6 -4 12 0', 'none', { ...stroke(IC.rust, 3), opacity: 0.6 });
  if (o.steam !== false) a += steam(0, -2, 0.7, { color: o.time === 'sunset' ? '#FFF1F2' : '#FFFFFF' });
  return place(a, x, base, s);
}

const RIM_STONES = ['#C9C3E2', '#B3ADD6', '#D8D3EC', '#A69FCB'];

/** Stones around an ellipse rim (outer ellipse rx, ry around x, y), optionally only the front half. */
function rimStones(x: number, y: number, rx: number, ry: number, k: number, front: boolean, night = false): string {
  let a = '';
  for (let i = 0; i < k; i++) {
    const ang = front ? 10 + (160 * i) / (k - 1) : (360 * i) / k;
    if (!front && ang > 15 && ang < 165) continue;
    const [px, py] = polar(x, y, 1, ang);
    const cx = x + (px - x) * rx;
    const cy = y + (py - y) * ry;
    const c = night ? '#7A80BC' : RIM_STONES[i % RIM_STONES.length];
    a += ellipse(cx, cy, 13 - (i % 3) * 2, 7 - (i % 2), c, stroke(night ? '#4C5190' : IC.rockLine, 2.4));
  }
  return a;
}

/**
 * A steamy milky-blue hot pool ringed with stones; (x, y) = centre of the water, rx/ry = water radii.
 * Draw a bather after this and then `poolFront()` to sink them in.
 */
export function hotPool(x: number, y: number, rx: number, ry: number, o: { time?: Time; steam?: number; seed?: number } = {}): string {
  const night = o.time === 'night';
  let s = ellipse(x, y + 4, rx + 16, ry + 11, night ? '#5A5E9A' : '#BDB7DA', stroke(night ? '#40447E' : IC.rockLine, 3));
  s += rimStones(x, y, rx + 8, ry + 6, 18, false, night);
  s += ellipse(x, y, rx, ry, night ? '#7FB8D8' : url('icPool'), stroke(IC.poolLine, 3));
  s += ellipse(x - rx * 0.1, y + ry * 0.1, rx * 0.6, ry * 0.45, IC.milky, { opacity: night ? 0.3 : 0.6 });
  s += path(`M${n(x - rx * 0.6)} ${n(y - ry * 0.2)}q${n(rx * 0.15)} -6 ${n(rx * 0.3)} 0M${n(x + rx * 0.2)} ${n(y + ry * 0.3)}q${n(rx * 0.15)} -6 ${n(rx * 0.3)} 0`, 'none', { ...stroke('#FFFFFF', 3), opacity: 0.8 });
  const k = o.steam ?? 2;
  const r = rng(o.seed ?? 4);
  for (let i = 0; i < k; i++) s += steam(x - rx * 0.6 + (rx * 1.2 * (i + 0.5)) / k + (r() - 0.5) * 20, y - ry * 0.4, 0.55 + r() * 0.25, { opacity: 0.5, flip: i % 2 === 1 });
  return s;
}

/** The front part of a hot pool's water below `waterline` (plus the front rim stones), drawn over a bather. */
export function poolFront(x: number, y: number, rx: number, ry: number, waterline: number, o: { time?: Time; x0?: number; x1?: number } = {}): string {
  const night = o.time === 'night';
  const t = Math.max(-0.98, Math.min(0.98, (waterline - y) / ry));
  const hw = rx * Math.sqrt(1 - t * t);
  const large = waterline < y ? 1 : 0;
  const d = `M${n(x - hw)} ${n(waterline)}A${n(rx)} ${n(ry)} 0 ${large} 0 ${n(x + hw)} ${n(waterline)}Z`;
  let s = path(d, night ? '#7FB8D8' : '#A9EDEA', { opacity: 0.92 });
  s += path(`M${n(x - hw)} ${n(waterline)}A${n(rx)} ${n(ry)} 0 ${large} 0 ${n(x + hw)} ${n(waterline)}`, 'none', stroke(IC.poolLine, 3));
  const x0 = o.x0 ?? x - hw * 0.6;
  const x1 = o.x1 ?? x + hw * 0.6;
  s += path(`M${n(x0)} ${n(waterline + 1)}${range(Math.max(1, Math.round((x1 - x0) / 20)))
    .map(() => 'q5 -5 10 0t10 0')
    .join('')}`, 'none', { ...stroke('#FFFFFF', 3.4), opacity: 0.9 });
  s += rimStones(x, y + 4, rx + 8, ry + 6, 9, true, night);
  return s;
}

/* ------------------------------------------------------------------ turf houses */

export interface TurfHouseOpts {
  /** Painted gable colour. */
  wall?: string;
  door?: string;
  /** Front windows (0–2). */
  windows?: number;
  lit?: boolean;
  /** Little round window up in the gable. */
  gableWindow?: boolean;
  chimney?: boolean;
  smoke?: boolean;
  /** Snow on the turf roof. */
  snow?: boolean;
  /** Tiny flowers growing on the turf (colours), or false. */
  flowers?: string[] | false;
  /** White trim (bargeboards) colour. */
  trim?: string;
  time?: Time;
  flip?: boolean;
}

/** Window centres (local, then placed) of a turf house, for counting badges. */
export function turfHouseWindows(x: number, base: number, s: number, count: number, flip = false): Point[] {
  const xs = count === 1 ? [-22] : [-22, 22];
  return xs.slice(0, count).map((wx) => [x + (flip ? -wx : wx) * s, base - 34 * s] as Point);
}

/**
 * A little turf-roofed house: a painted wooden gable set into a grassy turf mound with
 * herringbone turf walls at the sides. Ground point at the door; ≈ 140 wide × 116 tall at s = 1.
 */
export function turfHouse(x: number, base: number, s: number, o: TurfHouseOpts = {}): string {
  const wall = o.wall ?? IC.walls[0];
  const wl = wall.toUpperCase() === '#FFF6EA' ? '#C5A98E' : darken(wall, 0.36);
  const door = o.door ?? IC.doors[0];
  const night = o.time === 'night';
  const sunset = o.time === 'sunset';
  const trim = o.trim ?? '#FFFFFF';
  const turf = night ? '#7FA6C8' : sunset ? '#B9D896' : IC.turf;
  const turfLine = night ? '#4E6A9E' : IC.turfLine;
  let a = ishadow(0, 2, 76, 8, 0.18);
  if (o.lit) a += softGlow(0, -40, 90, IC.glow, 0.8);
  // chimney behind the mound
  if (o.chimney !== false) {
    a += rect(30, -112, 16, 30, 3, '#C9C3E2', stroke(IC.rockLine, 2.6)) + rect(28, -116, 20, 7, 3, '#B3ADD6', stroke(IC.rockLine, 2.4));
    if (o.smoke) a += steam(38, -118, 0.55, { opacity: 0.75, color: night ? '#DDE2F6' : '#FFFFFF' });
  }
  // the turf mound (roof)
  const mound = 'M-72 -2C-74 -44 -42 -108 0 -112C42 -108 74 -44 72 -2Z';
  a += path(mound, turf, stroke(turfLine, 3.4));
  a += path('M-52 -60Q-40 -92 -10 -104M50 -66Q40 -90 18 -102', 'none', { ...stroke(night ? '#9FC0DC' : lighten(turf, 0.35), 4), opacity: 0.8 });
  if (o.snow) a += path('M-62 -46C-58 -86 -30 -110 0 -112C30 -110 58 -86 62 -46Q52 -54 44 -44Q36 -58 24 -50Q12 -62 0 -54Q-12 -64 -24 -52Q-36 -60 -44 -48Q-54 -56 -62 -46Z', night ? '#E6EBFB' : '#FFFFFF', stroke(night ? '#9AA8DA' : IC.snowLine, 2.6));
  // grass tufts on the crest
  if (!o.snow) a += path('M-30 -104l3 -8l3 8l3 -10l3 10M14 -106l3 -8l3 8l3 -10l3 10M-58 -66l3 -8l3 8M50 -72l3 -8l3 8', 'none', stroke(turfLine, 2.4));
  if (o.flowers && !o.snow) o.flowers.forEach((fc, i) => (a += circle(-46 + i * 24 + (i % 2) * 6, -74 - (i % 2) * 14, 3.4, fc, stroke(darken(fc, 0.3), 1.4))));
  // herringbone turf walls at the sides
  const hb = (x0: number, x1: number): string => {
    let d = '';
    for (const yy of [-12, -28]) {
      d += `M${x0} ${yy}`;
      for (let xx = x0; xx < x1; xx += 8) d += `l4 -6l4 6`;
    }
    return d;
  };
  a += path(hb(-66, -40) + hb(40, 66), 'none', { ...stroke(night ? '#4E6A9E' : IC.soilLine, 2), opacity: 0.55 });
  // painted gable
  const gable = 'M-38 0V-54L0 -94L38 -54V0Z';
  a += path(gable, wall, stroke(wl, 3));
  a += path('M-26 -4V-50M-13 -4V-62M13 -4V-62M26 -4V-50', 'none', { ...stroke(wl, 1.8), opacity: 0.25 });
  a += path('M-44 -50L0 -98L44 -50', 'none', stroke(darken(trim === '#FFFFFF' ? '#C9C3E2' : trim, 0.2), 9)) + path('M-44 -50L0 -98L44 -50', 'none', stroke(trim, 5));
  if (o.gableWindow !== false) a += circle(0, -70, 7, o.lit ? IC.lit : '#D9F1FF', stroke(wl, 2.4)) + path('M-7 -70H7', 'none', stroke(wl, 1.6));
  // door
  a += path('M-11 0V-30Q-11 -40 0 -40Q11 -40 11 -30V0Z', door, stroke(darken(door, 0.36), 2.6)) + circle(6, -16, 2, IC.lit, stroke(darken(door, 0.36), 1.2));
  a += path('M0 -38V-2', 'none', { ...stroke(darken(door, 0.3), 1.6), opacity: 0.5 });
  // windows
  const k = Math.max(0, Math.min(2, o.windows ?? 2));
  for (const [wx, wy] of turfHouseWindows(0, 0, 1, k)) {
    a += rect(wx - 8, wy - 8, 16, 16, 3, o.lit ? IC.lit : '#D9F1FF', stroke(trim === '#FFFFFF' ? '#9AA4CF' : darken(trim, 0.3), 2.6));
    a += path(`M${wx} ${wy - 8}V${wy + 8}M${wx - 8} ${wy}H${wx + 8}`, 'none', stroke(trim === '#FFFFFF' ? '#9AA4CF' : darken(trim, 0.3), 1.8));
  }
  a += shine(-30, -46, 2.4, 8, 0, 0.4);
  return place(a, x, base, s, o.flip);
}

/* ------------------------------------------------------------------ horses */

export interface HorseOpts {
  coat?: string;
  mane?: string;
  flip?: boolean;
  mood?: 'happy' | 'joy' | 'sleepy' | 'love';
  /** Head down, nibbling grass. */
  graze?: boolean;
  /** A knitted blanket over the back (colour), or false. */
  blanket?: string | false;
  /** White blaze down the face. */
  blaze?: boolean;
}

/**
 * A small, chubby Icelandic horse with a big fluffy mane and forelock, side view facing right.
 * Hooves on (x, base); ≈ 140 wide × 130 tall at s = 1.
 */
export function horse(x: number, base: number, s: number, o: HorseOpts = {}): string {
  const coat = o.coat ?? '#E8B08A';
  const L = darken(coat, 0.38);
  const mane = o.mane ?? '#FFF1D6';
  const ml = mane.toUpperCase() === '#FFF1D6' ? '#C9A98C' : darken(mane, 0.34);
  const far = darken(coat, 0.1);
  const hoof = '#7C6A8E';
  let a = ishadow(0, 0, 60, 7, 0.16);
  const leg = (lx: number, c: string): string => path(`M${lx} -42V-9`, 'none', stroke(L, 19)) + path(`M${lx} -42V-9`, 'none', stroke(c, 12.5)) + rect(lx - 8.5, -11, 17, 11, 4, hoof);
  const puffs = (pts: Array<[number, number, number]>, fill: string, line: string): string => g(pts.map(([cx, cy, r]) => circle(cx, cy, r + 1.6, line)).join('') + pts.map(([cx, cy, r]) => circle(cx, cy, r - 1.4, fill)).join(''));
  a += leg(-20, far) + leg(38, far);
  // fluffy tail
  a += puffs(
    [
      [-50, -64, 10],
      [-58, -52, 12],
      [-61, -37, 12],
      [-59, -22, 11],
      [-54, -10, 8],
    ],
    mane,
    ml,
  );
  // chubby body
  const body = 'M-50 -58C-52 -82 -30 -90 2 -90C34 -90 54 -82 54 -58C54 -36 36 -30 2 -30C-32 -30 -50 -36 -50 -58Z';
  a += path(body, coat, stroke(L, 3.6));
  a += shine(-28, -78, 14, 5, -8, 0.4);
  if (o.blanket) {
    const bc = o.blanket;
    a += path('M-30 -88Q-4 -92 22 -88L26 -52Q-4 -46 -34 -52Z', bc, stroke(darken(bc, 0.34), 2.8));
    a += path('M-32 -60Q-4 -54 24 -60', 'none', stroke('#FFFFFF', 3)) + path('M-30 -70l6 -5l6 5l6 -5l6 5l6 -5l6 5l6 -5l6 5', 'none', stroke(lighten(bc, 0.55), 2.4));
  }
  a += leg(-34, coat) + leg(24, coat);
  // neck + head
  let h = '';
  h += path('M24 -80C30 -98 40 -112 54 -118L70 -100C60 -94 52 -80 48 -56L28 -52Z', coat, stroke(L, 3.6));
  h += path('M54 -124L52 -140L64 -128Z', coat, stroke(L, 2.6));
  h += ellipse(68, -101, 16, 22, coat, { ...stroke(L, 3.6), transform: 'rotate(-46 68 -101)' });
  h += ellipse(80, -90, 11, 10, lighten(coat, 0.35), { transform: 'rotate(-46 80 -90)' });
  if (o.blaze) h += path('M62 -114Q72 -106 80 -94', 'none', stroke('#FFFFFF', 5));
  h += circle(83, -89, 1.9, L) + path('M77 -82q4 3 8 0', 'none', stroke(L, 2));
  // eye + blush
  const mood = o.mood ?? 'happy';
  if (mood === 'sleepy') h += path('M58 -107q4.5 4.5 9 0', 'none', stroke(P.ink, 2.6));
  else if (mood === 'joy') h += path('M58 -105q4.5 -6 9 0', 'none', stroke(P.ink, 2.6));
  else if (mood === 'love') h += heart(62, -107, 5, '#FF6F9F');
  else h += ellipse(62, -107, 4, 4.8, P.ink) + circle(63.4, -108.8, 1.5, '#FFFFFF');
  h += ellipse(69, -96, 4.4, 2.8, P.blush, { opacity: 0.6 });
  // a big fluffy mane down the neck and a shaggy forelock
  h += puffs(
    [
      [22, -80, 11],
      [27, -93, 12],
      [34, -105, 12],
      [43, -116, 11],
      [53, -124, 10],
      [31, -84, 9],
      [37, -96, 9],
    ],
    mane,
    ml,
  );
  h += puffs(
    [
      [57, -128, 8],
      [64, -123, 7.5],
      [69, -116, 6],
    ],
    mane,
    ml,
  );
  h += path('M24 -96q4 -5 9 -3M36 -112q4 -5 9 -3M56 -128q4 -4 8 -2', 'none', { ...stroke('#FFFFFF', 2.4), opacity: 0.7 });
  a += o.graze ? g(h, { transform: 'rotate(58 32 -62)' }) : h;
  return place(a, x, base, s, o.flip);
}

/** A simple wooden paddock fence from x0 to x1 standing on y = base. */
export function fence(x0: number, x1: number, base: number, o: { h?: number; gap?: number; color?: string; time?: Time } = {}): string {
  const h = o.h ?? 40;
  const gap = o.gap ?? 56;
  const c = o.color ?? (o.time === 'night' ? '#8E88C0' : IC.wood);
  const ln = o.time === 'night' ? '#55588F' : IC.woodLine;
  const rails = `M${x0} ${base - h * 0.75}H${x1}M${x0} ${base - h * 0.35}H${x1}`;
  let s = path(rails, 'none', stroke(ln, 7)) + path(rails, 'none', stroke(c, 3.6));
  for (let x = x0; x <= x1 + 1; x += gap) s += rect(x - 4, base - h, 8, h, 3, c, stroke(ln, 2.4));
  return s;
}

/* ------------------------------------------------------------------ icebergs & seals */

export type BergShape = 'chunk' | 'peak' | 'arch' | 'slab';

const BERGS: Record<BergShape, { outer: Point[]; hole?: Point[] }> = {
  chunk: {
    outer: [
      [-62, 0],
      [-58, -30],
      [-36, -54],
      [-6, -60],
      [22, -48],
      [50, -42],
      [64, -14],
      [62, 0],
    ],
  },
  peak: {
    outer: [
      [-54, 0],
      [-42, -36],
      [-16, -96],
      [4, -102],
      [22, -62],
      [46, -34],
      [58, 0],
    ],
  },
  arch: {
    outer: [
      [-74, 0],
      [-66, -46],
      [-32, -74],
      [10, -78],
      [48, -58],
      [72, -24],
      [74, 0],
    ],
    hole: [
      [-28, 1],
      [-24, -24],
      [-6, -36],
      [12, -28],
      [20, 1],
    ],
  },
  slab: {
    outer: [
      [-82, 0],
      [-78, -24],
      [-60, -34],
      [40, -38],
      [72, -30],
      [82, 0],
    ],
  },
};

/** Top-centre resting spot of an iceberg (local), e.g. for a seal. */
export const bergTop = (shape: BergShape): Point => (shape === 'slab' ? [-10, -36] : shape === 'chunk' ? [-14, -56] : shape === 'arch' ? [-10, -76] : [0, -100]);

/**
 * A glacier-lagoon iceberg: glassy blue-white ice with deep-blue veins and grey ash stripes,
 * floating at waterline (x, wl). ≈ 150 wide at s = 1. `rider` is drawn on top at the berg's
 * top (local coordinates, e.g. a seal from `seal(…)` with x/y 0).
 */
export function iceberg(x: number, wl: number, s: number, o: { shape?: BergShape; time?: Time; ash?: boolean; flip?: boolean; reflection?: boolean } = {}): string {
  const shape = o.shape ?? 'chunk';
  const night = o.time === 'night';
  const b = BERGS[shape];
  const line = night ? '#5D6FB0' : IC.iceLine;
  const outer = roundPoly(b.outer, 9);
  const d = outer + (b.hole ? roundPoly(b.hole, 8) : '');
  let a = '';
  if (o.reflection !== false) a += g(path(d, night ? '#8FA6E0' : '#C9F0FB', { opacity: 0.45, 'fill-rule': 'evenodd' }), { transform: 'scale(1 -0.4)' });
  a += path(d, url(night ? 'icIceNight' : 'icIce'), { 'fill-rule': 'evenodd' });
  // shaded right facets
  const xs = b.outer.map((p) => p[0]);
  const xmax = Math.max(...xs);
  const facet = b.outer.filter((p) => p[0] > xmax * 0.2);
  if (facet.length >= 2) a += path(roundPoly([[xmax * 0.2, 0], [xmax * 0.2, facet[0][1] * 0.8], ...facet], 8), night ? '#7F95D4' : IC.iceBlue, { opacity: 0.7 });
  // deep blue vein & ash stripes
  const top = Math.min(...b.outer.map((p) => p[1]));
  a += path(`M${n(xs[0] * 0.7)} ${n(top * 0.45)}Q${n(0)} ${n(top * 0.62)} ${n(xmax * 0.7)} ${n(top * 0.4)}`, 'none', { ...stroke(night ? '#6F8BDA' : IC.iceDeep, 5), opacity: 0.75 });
  if (o.ash !== false) a += path(`M${n(xs[0] * 0.8)} ${n(top * 0.22)}Q${n(0)} ${n(top * 0.32)} ${n(xmax * 0.85)} ${n(top * 0.18)}M${n(xs[0] * 0.5)} ${n(top * 0.7)}Q${n(xmax * 0.1)} ${n(top * 0.8)} ${n(xmax * 0.4)} ${n(top * 0.66)}`, 'none', { ...stroke(night ? '#4E5590' : IC.ash, 3), opacity: 0.55 });
  a += path(d, 'none', { ...stroke(line, 3.4), 'fill-rule': 'evenodd' });
  a += shine(xs[0] * 0.45, top * 0.6, 5, 12, 20, 0.7);
  // foam ring at the waterline
  a += path(`M${n(xs[0] - 6)} 1q8 -5 16 0t16 0t16 0t16 0t16 0t16 0t16 0t16 0t16 0`, 'none', { ...stroke('#FFFFFF', 3), opacity: night ? 0.5 : 0.85 });
  return place(a, x, wl, s, o.flip);
}

/** A chubby harbour seal lying on its tummy with its head up; (x, y) = belly contact point. ≈ 110 wide at s = 1. */
export function seal(x: number, y: number, s: number, o: { color?: string; mood?: Mood; flip?: boolean; spots?: boolean; look?: number } = {}): string {
  const c = o.color ?? '#CFCBE4';
  const L = darken(c, 0.42);
  let a = ishadow(0, 0, 50, 5, 0.18);
  // tail flippers
  a += path('M-46 -10L-64 -20Q-66 -10 -60 -6Q-68 -2 -62 4L-44 -2Z', darken(c, 0.08), stroke(L, 2.6));
  // body
  a += path('M-50 -6C-52 -22 -28 -30 0 -30C20 -30 32 -36 38 -44L56 -30C58 -14 46 0 24 0H-40Q-50 0 -50 -6Z', c, stroke(L, 3.2));
  if (o.spots !== false) a += dots([[-28, -18, 2.6], [-14, -24, 2.2], [-4, -14, 2.4], [10, -22, 2], [-36, -10, 2]], darken(c, 0.22), { opacity: 0.8 });
  a += shine(-24, -24, 10, 3.4, -8, 0.5);
  // front flipper
  a += path('M16 -8Q22 2 34 0Q30 -10 24 -14Z', darken(c, 0.06), stroke(L, 2.4));
  // head
  a += circle(46, -44, 20, c, stroke(L, 3.2));
  a += ellipse(46, -36, 10, 6.5, lighten(c, 0.4));
  a += face({ x: 46, y: -46, s: 0.62, mood: o.mood ?? 'happy', look: o.look, gap: 11 });
  a += ellipse(46, -39, 3.4, 2.4, L);
  a += path('M38 -36l-10 -2M38 -33l-10 2M54 -36l10 -2M54 -33l10 2', 'none', { ...stroke(L, 1.4), opacity: 0.6 });
  return place(a, x, y, s, o.flip);
}

/* ------------------------------------------------------------------ plants & stones */

/** A lupine spike (Iceland's purple summer flower), stem base on (x, base); ≈ 70 tall at s = 1. */
export function lupine(x: number, base: number, s: number, color: string = IC.lupine[0], o: { lean?: number } = {}): string {
  const ln = darken(color, 0.34);
  const lean = o.lean ?? 0;
  let a = path(`M0 0Q${lean * 0.3} -20 ${lean * 0.6} -30`, 'none', stroke(IC.grassLine, 3));
  a += path('M0 -6l-10 -6M0 -6l10 -6M0 -6l-4 -12M0 -6l4 -12', 'none', stroke(IC.grassDeep, 3.4));
  let d = `M${lean * 0.6 - 8} -28`;
  for (let i = 0; i < 4; i++) d += `q-3 -4 ${1 + i * 0.4} -${9 - i}`;
  d += `Q${lean} -76 ${lean * 0.6 + 2} -66`;
  for (let i = 3; i >= 0; i--) d += `q3 4 ${1 + i * 0.4} ${9 - i}`;
  d += 'Z';
  a += path(d, color, stroke(ln, 2.2));
  a += path(`M${lean * 0.6 - 2} -34v-6M${lean * 0.6 + 2} -46v-6M${lean * 0.6 - 1} -58v-4`, 'none', { ...stroke(lighten(color, 0.55), 2.6), opacity: 0.9 });
  return place(a, x, base, s);
}

/** A clump of lupines of mixed purples. */
export function lupineClump(x: number, base: number, s: number, o: { colors?: string[]; count?: number; seed?: number; spread?: number } = {}): string {
  const k = o.count ?? 4;
  const cols = o.colors ?? IC.lupine;
  const r = rng(o.seed ?? 3);
  const sp = o.spread ?? 16;
  let a = '';
  for (let i = 0; i < k; i++) {
    const dx = (i - (k - 1) / 2) * sp + (r() - 0.5) * 6;
    a += lupine(x + dx * s, base + (i % 2) * 4 * s, s * (0.8 + r() * 0.3), cols[i % cols.length], { lean: (dx / sp) * 3 });
  }
  return a;
}

/** A cushion of sea pinks (thrift) on a cliff top; ground point at the cushion's base. */
export function thrift(x: number, base: number, s: number, color = '#FF9DBB'): string {
  const ln = darken(color, 0.32);
  let a = path('M-22 0C-24 -14 -10 -18 0 -18C10 -18 24 -14 22 0Z', IC.grassDeep, stroke(IC.grassLine, 2.4));
  a += path('M-12 -14L-16 -32M0 -16V-38M12 -14L16 -30', 'none', stroke(IC.grassLine, 2));
  a += circle(-16, -34, 6.4, color, stroke(ln, 2)) + circle(0, -40, 7, color, stroke(ln, 2)) + circle(16, -32, 6, color, stroke(ln, 2));
  a += dots([[-18, -36, 1.8], [-2, -43, 2], [14, -34, 1.6]], '#FFFFFF', { opacity: 0.8 });
  return place(a, x, base, s);
}

/** A stack of smooth stones (a cairn) standing on (x, base); ≈ 90 tall with 5 stones at s = 1. */
export function cairn(x: number, base: number, s: number, o: { stones?: number; time?: Time; moss?: boolean } = {}): string {
  const k = Math.max(2, Math.min(7, o.stones ?? 5));
  const night = o.time === 'night';
  const cols = night ? ['#7A80BC', '#6A70AE', '#8A90C8'] : ['#C9C3E2', '#B3ADD6', '#D8D3EC', '#A69FCB'];
  let a = ishadow(0, 0, 32, 5, 0.18);
  let y = 0;
  for (let i = 0; i < k; i++) {
    const w = 30 - i * 3.4;
    const h = 11 - i * 0.6;
    const c = cols[i % cols.length];
    const tilt = i % 2 ? 4 : -4;
    a += ellipse(i % 2 ? 2 : -2, y - h, w, h, c, { ...stroke(night ? '#4C5190' : IC.rockLine, 2.6), transform: `rotate(${tilt} ${i % 2 ? 2 : -2} ${n(y - h)})` });
    a += ellipse((i % 2 ? 2 : -2) - w * 0.4, y - h * 1.4, w * 0.25, h * 0.25, '#FFFFFF', { opacity: 0.55 });
    y -= h * 2 - 3;
  }
  if (o.moss !== false && !night) a += path('M-26 -8q6 -6 12 -2', 'none', stroke(IC.grassDeep, 4));
  return place(a, x, base, s);
}

/** Top centres of a cairn's stones (bottom first), for counting badges. */
export function cairnStonePoints(x: number, base: number, s: number, count: number): Point[] {
  const out: Point[] = [];
  let y = 0;
  for (let i = 0; i < count; i++) {
    const h = 11 - i * 0.6;
    out.push([x + (i % 2 ? 2 : -2) * s, base + (y - h) * s]);
    y -= h * 2 - 3;
  }
  return out;
}

/** A mossy lava boulder; ground point at its base. */
export function mossRock(x: number, base: number, w: number, h: number, o: { time?: Time; moss?: boolean; flip?: boolean } = {}): string {
  const c = ROCK[o.time ?? 'day'];
  let a = ishadow(0, 0, w * 0.55, 5, 0.14);
  a += path(`M${-w / 2} 0C${-w / 2} ${-h * 0.7} ${-w * 0.2} ${-h} ${w * 0.05} ${-h}C${w * 0.35} ${-h} ${w / 2} ${-h * 0.6} ${w / 2} 0Z`, c.fill, stroke(c.line, 3));
  a += path(`M${w * 0.12} ${-h * 0.92}C${w * 0.36} ${-h * 0.8} ${w * 0.46} ${-h * 0.4} ${w * 0.44} -2H${w * 0.2}Z`, c.deep, { opacity: 0.35 });
  if (o.moss !== false && o.time !== 'night')
    a += path(`M${-w * 0.44} ${-h * 0.45}C${-w * 0.36} ${-h * 0.95} ${w * 0.1} ${-h * 1.08} ${w * 0.32} ${-h * 0.78}Q${w * 0.12} ${-h * 0.66} ${w * 0.02} ${-h * 0.74}Q${-w * 0.14} ${-h * 0.56} ${-w * 0.26} ${-h * 0.66}Q${-w * 0.36} ${-h * 0.44} ${-w * 0.44} ${-h * 0.45}Z`, IC.moss, stroke(IC.grassLine, 2.4));
  a += shine(-w * 0.22, -h * 0.7, w * 0.08, h * 0.08, -20, 0.5);
  return place(a, x, base, 1, o.flip);
}

/* ------------------------------------------------------------------ wool & warm things */

export type HatPattern = 'zigzag' | 'dots' | 'stripe' | 'plain';

/**
 * A knitted bobble hat: (cx, y) = middle of the brim's lower edge, hw = brim half-width.
 * The dome rises ≈ 1.1·hw above the brim, the bobble sits on top.
 */
export function woolHat(cx: number, y: number, hw: number, color: string, o: { band?: string; pom?: string | false; pattern?: HatPattern; accent?: string; flaps?: boolean } = {}): string {
  const ln = darken(color, 0.34);
  const band = o.band ?? lighten(color, 0.5);
  const acc = o.accent ?? '#FFFFFF';
  const pat = o.pattern ?? 'zigzag';
  const by = y - 12;
  let a = '';
  if (o.flaps) {
    for (const sd of [-1, 1]) a += path(`M${n(cx + sd * (hw - 2))} ${n(by)}Q${n(cx + sd * (hw + 4))} ${n(y + 12)} ${n(cx + sd * (hw - 8))} ${n(y + 14)}Q${n(cx + sd * (hw - 16))} ${n(y + 6)} ${n(cx + sd * (hw - 16))} ${n(by)}Z`, color, stroke(ln, 2.6)) + path(`M${n(cx + sd * (hw - 8))} ${n(y + 14)}V${n(y + 26)}`, 'none', stroke(band, 3.4)) + circle(cx + sd * (hw - 8), y + 28, 3.4, band, stroke(ln, 1.6));
  }
  a += path(`M${n(cx - hw)} ${n(by)}C${n(cx - hw)} ${n(by - hw * 1.45)} ${n(cx + hw)} ${n(by - hw * 1.45)} ${n(cx + hw)} ${n(by)}Z`, color, stroke(ln, 3));
  if (pat === 'zigzag') {
    let d = `M${n(cx - hw * 0.86)} ${n(by - hw * 0.34)}`;
    const k = 6;
    for (let i = 0; i < k; i++) d += `l${n((hw * 1.72) / k / 2)} ${n(-hw * 0.18)}l${n((hw * 1.72) / k / 2)} ${n(hw * 0.18)}`;
    a += path(d, 'none', stroke(acc, Math.max(2.4, hw * 0.1)));
    a += dots([[cx - hw * 0.4, by - hw * 0.72, hw * 0.06], [cx, by - hw * 0.8, hw * 0.06], [cx + hw * 0.4, by - hw * 0.72, hw * 0.06]], acc);
  } else if (pat === 'dots') {
    a += dots([[cx - hw * 0.55, by - hw * 0.3, hw * 0.08], [cx - hw * 0.18, by - hw * 0.4, hw * 0.08], [cx + hw * 0.18, by - hw * 0.4, hw * 0.08], [cx + hw * 0.55, by - hw * 0.3, hw * 0.08], [cx - hw * 0.35, by - hw * 0.72, hw * 0.08], [cx + hw * 0.35, by - hw * 0.72, hw * 0.08]], acc);
  } else if (pat === 'stripe') {
    a += path(`M${n(cx - hw * 0.92)} ${n(by - hw * 0.4)}Q${n(cx)} ${n(by - hw * 0.62)} ${n(cx + hw * 0.92)} ${n(by - hw * 0.4)}`, 'none', stroke(acc, Math.max(3, hw * 0.16)));
  }
  a += rect(cx - hw - 3, by - 2, hw * 2 + 6, 14, 7, band, stroke(ln, 2.8));
  a += path(`M${n(cx - hw * 0.7)} ${n(by + 1)}V${n(by + 9)}M${n(cx - hw * 0.35)} ${n(by + 1)}V${n(by + 9)}M${n(cx)} ${n(by + 1)}V${n(by + 9)}M${n(cx + hw * 0.35)} ${n(by + 1)}V${n(by + 9)}M${n(cx + hw * 0.7)} ${n(by + 1)}V${n(by + 9)}`, 'none', { ...stroke(darken(band, 0.18), 1.8), opacity: 0.7 });
  if (o.pom !== false) {
    const pc = o.pom ?? acc;
    const pr = Math.max(6, hw * 0.3);
    const py = by - hw * 1.08 - pr * 0.6;
    const pts: Array<[number, number, number]> = range(7).map((i) => {
      const [px, qy] = polar(cx, py, pr * 0.62, i * (360 / 7) - 90);
      return [px, qy, pr * 0.48];
    });
    a += g(pts.map(([px, qy, r]) => circle(px, qy, r + 1.4, darken(pc === '#FFFFFF' ? '#D8DCF0' : pc, 0.25))).join('') + circle(cx, py, pr * 0.62, pc) + pts.map(([px, qy, r]) => circle(px, qy, r - 1.2, pc)).join(''));
  }
  a += shine(cx - hw * 0.45, by - hw * 0.75, hw * 0.12, hw * 0.07, -30, 0.6);
  return a;
}

/** The castle-town visitors whose heads can wear a woolly hat. */
export type HatWearer = 'waddles' | 'biscotti' | 'flora' | 'tock';

/** Where a hat sits on each visitor at s = 1 (local): [brim y, brim half-width]. They wear it with helmet/hat/goggles off. */
const HAT_SPOT: Record<HatWearer, [number, number]> = {
  waddles: [-128, 35],
  biscotti: [-119, 28],
  flora: [-96, 25],
  tock: [-111, 26],
};

/**
 * A woolly travel hat for a castle-town visitor drawn at (x, y, s, flip): call it right after the
 * character (Waddles with `helmet: false`, Biscotti and Flora with `hat: false`, Tock with
 * `goggles: false`).
 */
export function visitorHat(who: HatWearer, x: number, y: number, s: number, color: string, o: { band?: string; pom?: string | false; pattern?: HatPattern; accent?: string; flaps?: boolean; flip?: boolean } = {}): string {
  const [by, hw] = HAT_SPOT[who];
  return place(woolHat(0, by, hw, color, o), x, y, s, o.flip);
}

/** A knitted scarf around a neck centred on (0, y) local, half-width hw; tail hangs on `side`. */
export function knitScarf(y: number, hw: number, color: string, stripe?: string | false, side: 1 | -1 = 1): string {
  const ln = darken(color, 0.32);
  const st = stripe === false ? '' : (stripe ?? lighten(color, 0.55));
  const tx = hw * 0.42 * side;
  const tail = `M${n(tx - 8 * side)} ${n(y + 6)}L${n(tx - 3 * side)} ${n(y + 38)}L${n(tx + 14 * side)} ${n(y + 35)}L${n(tx + 10 * side)} ${n(y + 2)}Z`;
  return (
    path(tail, color, stroke(ln, 3)) +
    (st ? path(`M${n(tx - 5 * side)} ${n(y + 17)}L${n(tx + 11 * side)} ${n(y + 15)}M${n(tx - 4 * side)} ${n(y + 27)}L${n(tx + 12 * side)} ${n(y + 25)}`, 'none', stroke(st, 4)) : '') +
    path(`M${n(tx)} ${n(y + 38)}l-1 6M${n(tx + 6 * side)} ${n(y + 38)}l0 6M${n(tx + 12 * side)} ${n(y + 36)}l1 6`, 'none', stroke(ln, 2.4)) +
    path(`M${n(-hw)} ${n(y - 6)}Q0 ${n(y + 8)} ${n(hw)} ${n(y - 6)}L${n(hw + 2)} ${n(y + 6)}Q0 ${n(y + 22)} ${n(-hw - 2)} ${n(y + 6)}Z`, color, stroke(ln, 3)) +
    (st ? path(`M${n(-hw * 0.55)} ${n(y + 1)}V${n(y + 12)}M${n(-hw * 0.1)} ${n(y + 4)}V${n(y + 15)}M${n(hw * 0.35)} ${n(y + 3)}V${n(y + 14)}`, 'none', stroke(st, 4)) : '')
  );
}

export type KnitKind = 'sweater' | 'mitten' | 'sock' | 'hat';
export interface KnitItem {
  kind: KnitKind;
  color: string;
  accent?: string;
}

/** A knitted wool sweater with a patterned round yoke, hanging from its shoulders at (x, y). ≈ 64 wide. */
export function sweater(x: number, y: number, s: number, color: string, accent = '#FFFFFF'): string {
  const ln = darken(color, 0.34);
  let a = path('M-18 0L-34 6L-40 40L-30 42L-24 18V54H24V18L30 42L40 40L34 6L18 0Q0 8 -18 0Z', color, stroke(ln, 2.6));
  a += path('M-22 2Q0 30 22 2', 'none', stroke(accent, 5)) + path('M-16 12l4 -5l4 5l4 -5l4 5l4 -5l4 5l4 -5', 'none', stroke(accent, 2.4));
  a += path('M-22 50H22M-38 36l9 2M38 36l-9 2', 'none', stroke(lighten(color, 0.4), 3));
  a += ellipse(0, 1, 8, 3, darken(color, 0.2));
  return place(a, x, y, s);
}

/** A knitted mitten hanging from its cuff at (x, y). */
export function mitten(x: number, y: number, s: number, color: string, accent = '#FFFFFF'): string {
  const ln = darken(color, 0.34);
  let a = path('M-10 0V30C-10 42 12 42 12 30V8L18 16Q22 10 14 2L12 0Z', color, stroke(ln, 2.4));
  a += rect(-12, -2, 26, 9, 4, accent, stroke(ln, 2)) + path('M-6 20l4 -4l4 4l4 -4', 'none', stroke(accent, 2.2));
  return place(a, x, y, s);
}

/** A knitted sock hanging from its cuff at (x, y). */
export function sock(x: number, y: number, s: number, color: string, accent = '#FFFFFF'): string {
  const ln = darken(color, 0.34);
  let a = path('M-8 0V30Q-8 40 4 40H16Q22 40 22 33Q22 27 14 26H8V0Z', color, stroke(ln, 2.4));
  a += rect(-10, -2, 20, 8, 4, accent, stroke(ln, 2)) + path('M-8 16H8', 'none', stroke(accent, 3));
  return place(a, x, y, s);
}

/** Point on a sagging line between two posts at fraction t. */
export function linePoint(x0: number, y0: number, x1: number, y1: number, sag: number, t: number): Point {
  return [x0 + (x1 - x0) * t, y0 + (y1 - y0) * t + sag * 4 * t * (1 - t)];
}

/** Hanging points of `count` items spread along a washing line (for counting badges: their middles). */
export function knitLinePoints(x0: number, y0: number, x1: number, y1: number, sag: number, count: number, slots?: number): Point[] {
  const k = slots ?? count;
  return range(count).map((i) => {
    const [px, py] = linePoint(x0, y0, x1, y1, sag, (i + 1) / (k + 1));
    return [px, py + 22] as Point;
  });
}

/** A washing line between two posts with knitted woollies pegged on it. */
export function knitLine(x0: number, y0: number, x1: number, y1: number, sag: number, items: KnitItem[], o: { slots?: number; posts?: boolean; base?: number; time?: Time } = {}): string {
  const k = o.slots ?? items.length;
  let s = '';
  if (o.posts !== false) {
    const base = o.base ?? Math.max(y0, y1) + 70;
    const c = o.time === 'night' ? '#8E88C0' : IC.wood;
    const ln = o.time === 'night' ? '#55588F' : IC.woodLine;
    for (const [px, py] of [
      [x0, y0],
      [x1, y1],
    ])
      s += path(`M${px} ${base}V${py - 6}`, 'none', stroke(ln, 8)) + path(`M${px} ${base}V${py - 6}`, 'none', stroke(c, 4));
  }
  s += path(`M${x0} ${y0}Q${(x0 + x1) / 2} ${(y0 + y1) / 2 + sag * 2} ${x1} ${y1}`, 'none', stroke('#8E7FA8', 2));
  items.forEach((it, i) => {
    const [px, py] = linePoint(x0, y0, x1, y1, sag, (i + 1) / (k + 1));
    const acc = it.accent ?? '#FFFFFF';
    if (it.kind === 'sweater') s += sweater(px, py, 0.62, it.color, acc);
    else if (it.kind === 'mitten') s += mitten(px, py, 0.9, it.color, acc);
    else if (it.kind === 'sock') s += sock(px, py, 0.9, it.color, acc);
    else s += woolHat(px, py + 30, 16, it.color, { accent: acc });
    s += rect(px - 2.4, py - 5, 4.8, 10, 2, IC.wood, stroke(IC.woodLine, 1.4));
  });
  return s;
}

/* ------------------------------------------------------------------ food & cosy things */

/** A mug of hot cocoa (cream on top), bottom centre on (x, base); ≈ 30 tall at s = 1. */
export function cocoa(x: number, base: number, s: number, color: string = IC.brights[0], o: { steam?: boolean; cream?: boolean; pattern?: 'dots' | 'stripe' | 'plain' } = {}): string {
  const ln = darken(color, 0.36);
  let a = '';
  if (o.steam !== false) a += path('M-5 -36q-5 -6 0 -12t0 -12M5 -36q-5 -6 0 -12t0 -12', 'none', { ...stroke('#FFFFFF', 2.6), opacity: 0.85 });
  a += path('M12 -24Q24 -24 22 -14Q20 -6 10 -8', 'none', stroke(ln, 6)) + path('M12 -24Q24 -24 22 -14Q20 -6 10 -8', 'none', stroke(color, 2.6));
  a += path('M-14 -30H14L12 -2Q12 0 10 0H-10Q-12 0 -12 -2Z', color, stroke(ln, 2.6));
  const pat = o.pattern ?? 'stripe';
  if (pat === 'stripe') a += path('M-13 -18H13', 'none', stroke(lighten(color, 0.55), 4));
  else if (pat === 'dots') a += dots([[-6, -16, 2.2], [3, -12, 2.2], [7, -20, 2]], '#FFFFFF');
  a += ellipse(0, -30, 14, 4, '#9A6B5A', stroke(ln, 2));
  if (o.cream !== false) a += path('M-11 -31C-12 -38 -4 -40 0 -38C4 -42 12 -38 10 -31Z', '#FFFFFF', stroke('#D8D0EA', 1.8));
  a += shine(-8, -20, 2, 5, 0, 0.5);
  return place(a, x, base, s);
}

/** A twisted Icelandic doughnut (kleina) centred on (x, y). */
export function kleina(x: number, y: number, s: number, rot = 0): string {
  const a = path('M-16 0Q-8 -12 0 -4Q8 -12 16 0Q8 12 0 4Q-8 12 -16 0Z', '#F2C08A', stroke('#A66A3A', 2.2)) + path('M-10 -2Q-4 -6 0 -2Q4 2 10 -2', 'none', { ...stroke('#D7924F', 2), opacity: 0.8 }) + shine(-8, -4, 3, 1.6, -20, 0.6);
  return place(a, x, y, s, false, rot);
}

/** Centres of the kleinur on a plate (for counting badges). */
export function kleinurPoints(x: number, base: number, s: number, count: number): Point[] {
  const slots: Point[] = [
    [-18, -12],
    [16, -12],
    [0, -22],
    [-30, -6],
    [30, -6],
  ];
  return slots.slice(0, count).map(([px, py]) => [x + px * s, base + py * s] as Point);
}

/** A plate of kleinur (twisted doughnuts), plate bottom centre on (x, base). */
export function kleinurPlate(x: number, base: number, s: number, count: number, o: { plate?: string } = {}): string {
  const pc = o.plate ?? '#FFFFFF';
  let a = ellipse(0, -4, 42, 8, pc, stroke('#B9AED8', 2.4)) + ellipse(0, -6, 30, 4, '#F1EEFA');
  kleinurPoints(0, 0, 1, count).forEach(([px, py], i) => (a += kleina(px, py, 1, i % 2 ? 12 : -10)));
  return place(a, x, base, s);
}

/** A cast-iron pot of geyser rye bread half-buried in hot steaming sand. Ground point at its centre. */
export function breadPot(x: number, base: number, s: number, o: { open?: boolean; steam?: boolean; color?: string } = {}): string {
  const c = o.color ?? '#7E86C8';
  const ln = darken(c, 0.4);
  let a = ellipse(0, 4, 40, 10, IC.sinterDeep, stroke(IC.sinterLine, 2.4));
  if (o.steam !== false) a += steam(-14, -30, 0.45, { opacity: 0.7 }) + steam(14, -34, 0.5, { opacity: 0.7, flip: true });
  a += path('M-28 2V-20Q-28 -28 -20 -28H20Q28 -28 28 -20V2Q0 10 -28 2Z', c, stroke(ln, 2.8));
  a += path('M-28 -12Q-36 -12 -36 -18M28 -12Q36 -12 36 -18', 'none', stroke(ln, 3.4));
  if (o.open) {
    a += ellipse(0, -28, 26, 6, '#5A4A6A') + path('M-18 -28C-18 -44 18 -44 18 -28Z', '#A2705E', stroke('#6F4A45', 2.4)) + path('M-10 -36l6 -2M2 -38l6 -1', 'none', stroke('#C99A80', 2));
  } else a += path('M-30 -26Q0 -40 30 -26Z', lighten(c, 0.2), stroke(ln, 2.6)) + circle(0, -34, 4, lighten(c, 0.2), stroke(ln, 2));
  a += path('M-34 6q8 -6 16 -2t16 -2t16 2t16 -2', 'none', stroke(IC.sinterLine, 2.4));
  a += shine(-20, -14, 2.4, 6, 0, 0.5);
  return place(a, x, base, s);
}

/** A lantern on the ground (or hanging if `hang`): (x, base) = bottom centre. ≈ 40 tall. */
export function lantern(x: number, base: number, s: number, o: { lit?: boolean; color?: string } = {}): string {
  const c = o.color ?? IC.brights[0];
  const ln = darken(c, 0.36);
  let a = '';
  if (o.lit !== false) a += softGlow(0, -18, 30, IC.glow, 1.3);
  a += rect(-11, -30, 22, 26, 5, o.lit !== false ? IC.lamp : '#DDF4FF', stroke(ln, 2.6));
  a += path('M-4 -26V-8M4 -26V-8', 'none', { ...stroke(ln, 1.6), opacity: 0.6 });
  a += rect(-14, -6, 28, 6, 3, c, stroke(ln, 2.4)) + path('M-14 -30L0 -40L14 -30Z', c, stroke(ln, 2.4)) + path('M-6 -42Q0 -50 6 -42', 'none', stroke(ln, 2.4));
  if (o.lit !== false) a += ellipse(0, -16, 4, 7, '#FFC15E', { opacity: 0.8 });
  return place(a, x, base, s);
}

/** Point of bulb i (of count) on a sagging string of lights. */
export function bulbPoint(x0: number, y0: number, x1: number, y1: number, sag: number, i: number, count: number): Point {
  return linePoint(x0, y0, x1, y1, sag, (i + 0.5) / count);
}

/** A sagging string of round party lights between two points. */
export function partyLights(x0: number, y0: number, x1: number, y1: number, sag: number, colors: string[], o: { lit?: boolean; r?: number } = {}): string {
  const r = o.r ?? 6;
  let s = path(`M${x0} ${y0}Q${(x0 + x1) / 2} ${(y0 + y1) / 2 + sag * 2} ${x1} ${y1}`, 'none', stroke('#4A4F7E', 2));
  colors.forEach((c, i) => {
    const [px, py] = bulbPoint(x0, y0, x1, y1, sag, i, colors.length);
    if (o.lit !== false) s += circle(px, py + r, r * 2.2, c, { opacity: 0.25 });
    s += rect(px - 2.4, py - 2, 4.8, 5, 1.6, '#4A4F7E') + circle(px, py + r + 1, r, c, stroke(darken(c, 0.3), 1.6)) + circle(px - r * 0.3, py + r * 0.7, r * 0.28, '#FFFFFF', { opacity: 0.8 });
  });
  return s;
}
