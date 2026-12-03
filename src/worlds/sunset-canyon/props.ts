/**
 * Sunset Canyon — desert canyon national park scenery & props.
 *
 * A warm pastel canyon park in North America: red-rock mesas, buttes, hoodoos and arches glowing
 * at sunrise and sunset; saguaros, prickly pears and desert flowers on the sandy floor; a winding
 * river for rafting; geysers and rainbow hot springs; pine woods, a log cabin, a lookout tower and
 * a campfire at the canyon rim; hot-air balloons drifting overhead and starry desert nights.
 *
 * Same rules as every Little Wonder world: soft pastels, plum-tinted outlines (`darken()` of the
 * fill colour), light from the upper left, every function returns SVG markup drawn around an
 * anchor (usually the ground contact point, "base") and everything a level may want to change is
 * a parameter. Include `canyonDefs()` once per picture (cover, level, sticker or badge): every
 * gradient below is prefixed `sn`.
 *
 * Time of day: background helpers take `time: 'day' | 'sunset' | 'night'`. Foreground props keep
 * their colours; for a night scene draw `nightVeil()` over the background layers before the props
 * and characters, and switch on `lit` windows, lanterns and campfires.
 */
import { circle, cloud, darken, defs, ellipse, face, g, heart, lighten, linear, mix, n, path, polar, radial, range, rect, rng, scatter, shine, sparkle, star, stroke, url } from '../../art/kit.ts';
import type { Mood } from '../../art/kit.ts';
import { place } from '../frostlight/props.ts';

export { place, cloud, sparkle, star, heart };

/* ------------------------------------------------------------------ palette */

/** Sunset Canyon tones: pastel red rock, warm sand, sage-green cacti, sky-blue water, cabin wood. */
export const S = {
  rock: '#F6AE8C',
  rockLight: '#FFCDA9',
  rockDeep: '#E58C72',
  rockLine: '#B5635C',
  rockCream: '#FFE2C4',
  sand: '#FFE6C4',
  sandMid: '#FBD4A2',
  sandDeep: '#F0BD86',
  sandLine: '#C98F66',
  cactus: '#9ED8A6',
  cactusDeep: '#6CBF88',
  cactusLine: '#3F8C6A',
  sage: '#BFDDB0',
  pine: '#7CC79B',
  pineDeep: '#56A982',
  pineLine: '#2F7A62',
  river: '#97D9EF',
  riverDeep: '#6BBFE3',
  riverLine: '#4A93BC',
  foam: '#F4FFFF',
  wood: '#E6B183',
  woodDeep: '#BF8459',
  woodLine: '#8E5A3C',
  log: '#DDA073',
  canvas: '#FFF6E6',
  canvasLine: '#CDAE8C',
  stone: '#D3CBE3',
  stoneLine: '#8F84AE',
  fire: '#FFAA5C',
  fireCore: '#FFE68F',
  ember: '#FF8A70',
  gold: '#FFD66B',
  goldDeep: '#E2A23A',
  /** Desert flower colours that stay distinct at a glance. */
  flowers: ['#FF8FB1', '#FFD45C', '#B79BFF', '#FF9F7A', '#FFFFFF', '#7FC8FF'] as string[],
  /** Bright pastel accents (hats, bandanas, balloons, packs). */
  brights: ['#FF7F9E', '#FFC35C', '#7FC8FF', '#A98BFF', '#6FD6A4', '#FF9F7A'] as string[],
} as const;

export type TimeOfDay = 'day' | 'sunset' | 'night';

/** Rock colours per time of day: fill gradient id, outline, strata bands, cap and talus tint. */
const ROCK: Record<TimeOfDay, { fill: string; line: string; bands: string[]; cap: string; skirt: string }> = {
  day: { fill: 'snRock', line: S.rockLine, bands: ['#FFD6B4', '#EE9886', '#FFC3A2'], cap: '#FFE3C6', skirt: '#FFDCBE' },
  sunset: { fill: 'snRockSunset', line: '#A5566E', bands: ['#FFC6AA', '#E57F90', '#FFB2A2'], cap: '#FFD8BE', skirt: '#FFC9B4' },
  night: { fill: 'snRockNight', line: '#4E3F86', bands: ['#AE9BDA', '#7461AE', '#9C88CF'], cap: '#BFB0E2', skirt: '#9F8CCB' },
};
const FAR: Record<TimeOfDay, [string, string]> = {
  day: ['#F7C3B4', '#FADACB'],
  sunset: ['#E3A0B8', '#F2BDB6'],
  night: ['#6A5DAE', '#7B6CB8'],
};
const GROUND: Record<TimeOfDay, { fill: string; line: string; dots: string }> = {
  day: { fill: 'snSand', line: S.sandDeep, dots: S.sandLine },
  sunset: { fill: 'snSandSunset', line: '#E8A48E', dots: '#C98078' },
  night: { fill: 'snSandNight', line: '#8676BC', dots: '#6E60A8' },
};

/* ------------------------------------------------------------------ gradients */

/** Shared Sunset Canyon gradients (ids prefixed `sn`). Include once per picture. */
export function canyonDefs(): string {
  return (
    linear('snSkyDay', [
      [0, '#8ECFF2'],
      [0.55, '#C9ECFB'],
      [1, '#FFEBD8'],
    ]) +
    linear('snSkySunset', [
      [0, '#A79BE4'],
      [0.32, '#E3A6D4'],
      [0.6, '#FFB3A6'],
      [0.84, '#FFD39C'],
      [1, '#FFE9B4'],
    ]) +
    linear('snSkyNight', [
      [0, '#3D3D8F'],
      [0.5, '#5A56AE'],
      [0.82, '#8C76C2'],
      [1, '#C499C4'],
    ]) +
    linear('snSand', [
      [0, '#FFEBCD'],
      [0.5, '#FFE0B6'],
      [1, '#F7CC9A'],
    ]) +
    linear('snSandSunset', [
      [0, '#FFDABB'],
      [1, '#F4B49E'],
    ]) +
    linear('snSandNight', [
      [0, '#B4A3D6'],
      [1, '#8C7DBE'],
    ]) +
    linear('snRock', [
      [0, '#FFC8A4'],
      [0.5, '#F7AD8C'],
      [1, '#EF9A82'],
    ]) +
    linear('snRockSunset', [
      [0, '#FFB79C'],
      [1, '#E88C90'],
    ]) +
    linear('snRockNight', [
      [0, '#A48BCB'],
      [1, '#7B68AE'],
    ]) +
    linear('snHaze', [
      [0, '#FFFFFF', 0],
      [1, '#FFFFFF', 0.55],
    ]) +
    linear('snRiver', [
      [0, '#C4EEF8'],
      [1, '#7DCBEA'],
    ]) +
    linear('snRiverNight', [
      [0, '#8790D6'],
      [1, '#5F69B9'],
    ]) +
    linear('snFall', [
      [0, '#E9FBFF'],
      [1, '#A6E0F2'],
    ], 0, 0, 1, 0) +
    linear('snWood', [
      [0, '#EDBC8E'],
      [1, '#CC8F62'],
    ]) +
    linear('snCanvas', [
      [0, '#FFFCF4'],
      [1, '#F2DFC4'],
    ]) +
    radial('snSun', [
      [0, '#FFFBE0'],
      [0.6, '#FFE68F'],
      [1, '#FFC860'],
    ], 0.4, 0.38, 0.7) +
    radial('snSunset', [
      [0, '#FFF2CC'],
      [0.55, '#FFC789'],
      [1, '#FF9F86'],
    ], 0.42, 0.4, 0.7) +
    radial('snGlow', [
      [0, '#FFF6CF', 0.95],
      [0.35, '#FFE39A', 0.55],
      [1, '#FFD27A', 0],
    ]) +
    radial('snGlowPink', [
      [0, '#FFF1DE', 0.95],
      [0.4, '#FFC9B0', 0.5],
      [1, '#FFAFA6', 0],
    ]) +
    radial('snGlowMoon', [
      [0, '#FFFBEA', 0.7],
      [0.45, '#E9DDFF', 0.3],
      [1, '#C9B8F2', 0],
    ]) +
    radial('snMoon', [
      [0, '#FFFDF1'],
      [0.7, '#FFF2C6'],
      [1, '#FFE29A'],
    ]) +
    radial('snFireGlow', [
      [0, '#FFEBB0', 0.9],
      [0.4, '#FFC27E', 0.45],
      [1, '#FF9F6B', 0],
    ])
  );
}

/** Wrap defs for a sticker or badge that uses this world's gradients. */
export const canyonSheet = (): string => defs(canyonDefs());

/* ------------------------------------------------------------------ small helpers */

/** Soft desert shadow (warm plum, never grey). */
export const dshadow = (cx: number, cy: number, rx: number, ry: number, opacity = 0.18): string => ellipse(cx, cy, rx, ry, '#8C5A7A', { opacity });

/** Soft round glow of any colour from stacked translucent circles (no gradient id needed). */
export function softGlow(x: number, y: number, r: number, color = '#FFF3B0', strength = 1): string {
  return g([1, 0.78, 0.56, 0.36].map((k, i) => circle(x, y, r * k, color, { opacity: n((0.12 + i * 0.07) * strength) })).join(''));
}

/** Indigo wash for night scenes: draw over the background layers, before props and characters. */
export const nightVeil = (opacity = 0.28, w = 800, h = 600): string => rect(0, 0, w, h, 0, '#3B3684', { opacity });

/** Clip-path id that is unique per call site geometry. */
const cid = (tag: string, ...v: number[]): string => `sn${tag}${v.map((k) => Math.round(k)).join('_')}`.replace(/-/g, 'm');

/** Smooth curve through points (Catmull-Rom → cubic Béziers). `cmd` starts the path ('M' or 'L'). */
export function smoothPath(pts: ReadonlyArray<readonly [number, number]>, cmd = 'M'): string {
  let d = `${cmd}${n(pts[0][0])} ${n(pts[0][1])}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] ?? p2;
    d += `C${n(p1[0] + (p2[0] - p0[0]) / 6)} ${n(p1[1] + (p2[1] - p0[1]) / 6)} ${n(p2[0] - (p3[0] - p1[0]) / 6)} ${n(p2[1] - (p3[1] - p1[1]) / 6)} ${n(p2[0])} ${n(p2[1])}`;
  }
  return d;
}

/** Gentle wavy line from x0 to x1 around y (path commands starting with M). */
function wavyEdge(x0: number, x1: number, y: number, amp: number, seed: number, seg = 6): string {
  const r = rng(seed);
  const step = (x1 - x0) / seg;
  let d = `M${n(x0)} ${n(y + (r() - 0.5) * amp)}`;
  for (let i = 0; i < seg; i++) d += `Q${n(x0 + step * (i + 0.5))} ${n(y + (r() - 0.5) * amp * 2)} ${n(x0 + step * (i + 1))} ${n(y + (r() - 0.5) * amp)}`;
  return d;
}

/** Five-petal blossom centred on (x, y), petal radius r (hat flowers, cactus flowers, decorations). */
export function blossom(x: number, y: number, r: number, color: string = S.flowers[0], center: string = '#FFE07A'): string {
  const ln = darken(color === '#FFFFFF' ? '#E6DDF2' : color, 0.3);
  let a = '';
  for (let i = 0; i < 5; i++) {
    const [px, py] = polar(x, y, r * 0.95, -90 + i * 72);
    a += circle(px, py, r * 0.72, color, stroke(ln, Math.max(1.3, r * 0.16)));
  }
  for (let i = 0; i < 5; i++) {
    const [px, py] = polar(x, y, r * 0.95, -90 + i * 72);
    a += circle(px, py, r * 0.5, color);
  }
  return a + circle(x, y, r * 0.42, center, stroke(darken(center, 0.3), Math.max(1.2, r * 0.12)));
}

/* ------------------------------------------------------------------ sky */

export interface SkyOpts {
  w?: number;
  h?: number;
  /** Soft radial glow [x, y, r] (behind a setting sun or the moon). */
  glow?: [number, number, number];
  /** Night only: number of stars (default 46, 0 for none). */
  stars?: number;
  seed?: number;
}

/** Full-picture sky gradient for 'day', 'sunset' (lilac → pink → peach → gold) or 'night' (with stars). */
export function sky(time: TimeOfDay = 'day', o: SkyOpts = {}): string {
  const w = o.w ?? 800;
  const h = o.h ?? 600;
  let s = rect(0, 0, w, h, 0, url(time === 'day' ? 'snSkyDay' : time === 'sunset' ? 'snSkySunset' : 'snSkyNight'));
  if (o.glow) s += circle(o.glow[0], o.glow[1], o.glow[2], url(time === 'night' ? 'snGlowMoon' : 'snGlowPink'));
  const stars = time === 'night' ? (o.stars ?? 46) : 0;
  if (stars > 0) s += starField(o.seed ?? 3, stars, { x: 8, y: 8, w: w - 16, h: h * 0.5 });
  return s;
}

/** Big friendly sun. `setting` draws a warm peach sunset sun (no rays, bigger pink glow). */
export function sun(x: number, y: number, r: number, o: { mood?: Mood | false; setting?: boolean; rays?: boolean; glow?: number } = {}): string {
  const set = !!o.setting;
  let s = circle(x, y, r * (o.glow ?? (set ? 2.7 : 2.1)), url(set ? 'snGlowPink' : 'snGlow'), { opacity: 0.85 });
  if (!set && o.rays !== false) {
    const rays = range(12)
      .map((i) => {
        const [ax, ay] = polar(x, y, r * 1.24, i * 30);
        const [bx, by] = polar(x, y, r * 1.5, i * 30);
        return `M${n(ax)} ${n(ay)}L${n(bx)} ${n(by)}`;
      })
      .join('');
    s += path(rays, 'none', stroke('#FFD27A', r * 0.14));
  }
  s += circle(x, y, r, url(set ? 'snSunset' : 'snSun'), stroke(set ? '#EE8C7E' : '#F2B65A', 4));
  s += shine(x - r * 0.38, y - r * 0.4, r * 0.3, r * 0.18);
  if (o.mood !== false) s += face({ x, y: y - r * 0.08, s: r / 46, mood: o.mood ?? (set ? 'calm' : 'happy'), blush: set ? '#FF8F8F' : '#FF9F8F' });
  return s;
}

/** Crescent or full moon with a soft lilac halo. */
export function moon(x: number, y: number, r: number, o: { full?: boolean; mood?: Mood | false } = {}): string {
  const halo = circle(x, y, r * 2.4, url('snGlowMoon'));
  if (o.full) {
    return g(
      halo +
        circle(x, y, r, url('snMoon'), stroke('#EBC77A', 3.5)) +
        circle(x - r * 0.34, y + r * 0.3, r * 0.15, '#F5DFA0', { opacity: 0.7 }) +
        circle(x + r * 0.4, y + r * 0.1, r * 0.1, '#F5DFA0', { opacity: 0.7 }) +
        shine(x - r * 0.4, y - r * 0.42, r * 0.28, r * 0.14) +
        (o.mood ? face({ x, y: y - r * 0.05, s: r / 50, mood: o.mood, blush: '#FFB0A0' }) : ''),
    );
  }
  const ri = r * 0.86;
  const cx2 = x + r * 0.62;
  const cy2 = y - r * 0.22;
  const dx = cx2 - x;
  const dy = cy2 - y;
  const d = Math.hypot(dx, dy);
  const a = (r * r - ri * ri + d * d) / (2 * d);
  const h = Math.sqrt(Math.max(0, r * r - a * a));
  const px = x + (a * dx) / d;
  const py = y + (a * dy) / d;
  const d1 = `M${n(px + (h * dy) / d)} ${n(py - (h * dx) / d)}A${n(r)} ${n(r)} 0 1 0 ${n(px - (h * dy) / d)} ${n(py + (h * dx) / d)}A${n(ri)} ${n(ri)} 0 0 1 ${n(px + (h * dy) / d)} ${n(py - (h * dx) / d)}Z`;
  return g(halo + path(d1, url('snMoon'), stroke('#EBC77A', 3.5)) + shine(x - r * 0.55, y - r * 0.2, r * 0.18, r * 0.1, -60));
}

/** Night sky stars: tiny dots, twinkles and a few soft golden five-point stars. */
export function starField(seed: number, count: number, box: { x: number; y: number; w: number; h: number }, o: { color?: string } = {}): string {
  const r = rng(seed + 11);
  const c = o.color ?? '#FFF6D8';
  return g(
    scatter(seed, count, box, 20)
      .map(([x, y]) => {
        const k = r();
        if (k < 0.6) return circle(x, y, 1.4 + r() * 1.6, '#FFFFFF', { opacity: n(0.6 + r() * 0.4) });
        if (k < 0.88) return sparkle(x, y, 5 + r() * 5, c);
        return star(x, y, 5 + r() * 3, '#FFE9A8', { outline: '#F2C96A', width: 1.6 });
      })
      .join(''),
  );
}

/** Shooting star heading down-left from its head at (x, y). `angle` = trail direction in degrees (0 = right). */
export function shootingStar(x: number, y: number, len: number, o: { angle?: number; color?: string } = {}): string {
  const ang = o.angle ?? -28;
  const [tx, ty] = polar(x, y, len, ang);
  const c = o.color ?? '#FFF3C4';
  return (
    path(`M${n(x)} ${n(y)}L${n(tx)} ${n(ty)}`, 'none', { ...stroke(c, 7), opacity: 0.25 }) +
    path(`M${n(x)} ${n(y)}L${n((x + tx) / 2)} ${n((y + ty) / 2)}`, 'none', { ...stroke(c, 5), opacity: 0.55 }) +
    star(x, y, 9, '#FFE9A8', { outline: '#F2C96A', width: 2.2 }) +
    sparkle(x, y, 14, '#FFFFFF', 0.8)
  );
}

/** Long, thin lens cloud (typical desert sunset streak). (x, y) = centre, `w` = length. */
export function streakCloud(x: number, y: number, w: number, o: { color?: string; opacity?: number; shade?: string } = {}): string {
  const c = o.color ?? '#FFFFFF';
  const sh = o.shade ?? mix(c, '#E7B7D6', 0.35);
  const hw = w / 2;
  const t = Math.max(8, w * 0.07);
  const body = (dy: number) =>
    `M${n(x - hw)} ${n(y + dy)}C${n(x - hw * 0.7)} ${n(y - t * 0.9 + dy)} ${n(x - hw * 0.3)} ${n(y - t * 1.2 + dy)} ${n(x - hw * 0.05)} ${n(y - t + dy)}C${n(x + hw * 0.15)} ${n(y - t * 1.6 + dy)} ${n(x + hw * 0.55)} ${n(y - t * 1.1 + dy)} ${n(x + hw)} ${n(y + dy)}C${n(x + hw * 0.5)} ${n(y + t * 0.45 + dy)} ${n(x - hw * 0.5)} ${n(y + t * 0.45 + dy)} ${n(x - hw)} ${n(y + dy)}Z`;
  return g(path(body(t * 0.35), sh) + path(body(0), c) + ellipse(x - hw * 0.15, y - t * 0.55, hw * 0.25, t * 0.2, '#FFFFFF', { opacity: 0.8 }), { opacity: o.opacity });
}

/* ------------------------------------------------------------------ distant land */

/** Far-away mesas and buttes along `base` (pale, no outlines, with haze at their feet). */
export function farMesas(base: number, o: { w?: number; time?: TimeOfDay; seed?: number; height?: number; color?: string; haze?: boolean } = {}): string {
  const w = o.w ?? 800;
  const hh = o.height ?? 90;
  const r = rng(o.seed ?? 4);
  const [c0, c1] = o.color ? [o.color, lighten(o.color, 0.25)] : FAR[o.time ?? 'day'];
  let s = rect(-20, base - 4, w + 40, 74, 0, c0);
  let x = -30 + r() * 30;
  while (x < w + 20) {
    if (r() < 0.16) {
      x += 30 + r() * 50;
      continue;
    }
    const butte = r() > 0.7;
    const top = base - hh * (butte ? 0.78 + r() * 0.4 : 0.48 + r() * 0.5);
    const slope = 12 + r() * 18;
    const width = butte ? 24 + r() * 30 : 70 + r() * 130;
    const tx0 = x + slope;
    const tx1 = tx0 + width;
    const mid = base - (base - top) * 0.45;
    const d =
      `M${n(x)} ${n(base + 2)}Q${n(x + slope * 0.25)} ${n(base - (base - top) * 0.32)} ${n(tx0 - 3)} ${n(mid)}L${n(tx0 + 2)} ${n(top + 4)}L${n(tx0)} ${n(top)}` +
      `L${n((tx0 + tx1) / 2)} ${n(top + (r() - 0.5) * 4)}L${n(tx1)} ${n(top)}L${n(tx1 - 2)} ${n(top + 4)}L${n(tx1 + 3)} ${n(mid)}Q${n(tx1 + slope * 0.75)} ${n(base - (base - top) * 0.32)} ${n(tx1 + slope)} ${n(base + 2)}Z`;
    s += path(d, c0, { stroke: c0, 'stroke-width': 1, 'stroke-linejoin': 'round' });
    // soft strata stripe under the flat top
    s += path(`M${n(tx0 + 6)} ${n(top + (base - top) * 0.22)}L${n(tx1 - 6)} ${n(top + (base - top) * 0.22)}`, 'none', { ...stroke(c1, Math.max(3, (base - top) * 0.08)), opacity: 0.9 });
    x = tx1 + slope - (r() < 0.35 ? slope * 1.6 + width * 0.3 : 0);
  }
  if (o.haze !== false) s += rect(-10, base - hh * 0.35, w + 20, hh * 0.35 + 70, 0, url('snHaze'));
  return g(s);
}

/** A soft rounded sand rise (mid-ground layering) on (x, base). Outline on the top edge only. */
export function sandHill(x: number, base: number, w: number, h: number, o: { time?: TimeOfDay; fill?: string; line?: string | false } = {}): string {
  const gnd = GROUND[o.time ?? 'day'];
  const hw = w / 2;
  const top = `M${n(x - hw)} ${n(base)}C${n(x - hw * 0.55)} ${n(base - h * 0.9)} ${n(x - hw * 0.25)} ${n(base - h)} ${n(x)} ${n(base - h)}C${n(x + hw * 0.3)} ${n(base - h)} ${n(x + hw * 0.6)} ${n(base - h * 0.85)} ${n(x + hw)} ${n(base)}`;
  let s = path(`${top}Z`, o.fill ?? url(gnd.fill));
  if (o.line !== false) s += path(top, 'none', { ...stroke(o.line ?? gnd.line, 4), opacity: 0.85 });
  return s + shine(x - hw * 0.45, base - h * 0.72, hw * 0.16, h * 0.08, -25, 0.45);
}

/* ------------------------------------------------------------------ red rock */

export interface MesaOpts {
  /** Top width as a fraction of the base width (0.25 = narrow butte, 0.8 = wide table). Default 0.6. */
  top?: number;
  /** Number of strata stripes (0–6, default 3). */
  bands?: number;
  /** Stripe colours (cycled). */
  colors?: string[];
  time?: TimeOfDay;
  /** Override fill / outline colours. */
  fill?: string;
  line?: string;
  /** Little pines standing on the flat top (0–6). */
  pines?: number;
  seed?: number;
  flip?: boolean;
  /** Contact shadow (default true). */
  shadow?: boolean;
}

/** Shared rock decoration: strata, cap, shade and streaks clipped to the rock outline `d`. */
function rockSkin(id: string, d: string, o: { w: number; h: number; time: TimeOfDay; bands: number; colors?: string[]; top: number; seed: number; capY?: number; capH?: number; fill: string; line: string; evenodd?: boolean }): string {
  const R = ROCK[o.time];
  const cols = o.colors ?? R.bands;
  const hw = o.w / 2;
  const r = rng(o.seed + 3);
  const fr = o.evenodd ? { 'fill-rule': 'evenodd', 'clip-rule': 'evenodd' } : {};
  let inner = '';
  // talus skirt tint
  inner += path(`${wavyEdge(-hw - 30, hw + 30, -o.h * 0.4, 8, o.seed, 6)}V20H${n(-hw - 30)}Z`, R.skirt, { opacity: 0.55 });
  // strata bands between the cap and the skirt
  const top = (o.capY ?? -o.h) + (o.capH ?? 12) + 4;
  const bottom = -o.h * 0.44;
  const nb = Math.max(0, Math.min(6, o.bands));
  for (let i = 0; i < nb; i++) {
    const y = top + ((i + 0.55) * (bottom - top)) / nb;
    const th = Math.max(4, ((bottom - top) / nb) * 0.42);
    inner += path(wavyEdge(-hw - 30, hw + 30, y, 5, o.seed + i * 7, 5), 'none', { ...stroke(cols[i % cols.length], th), opacity: 0.85 });
  }
  // the cap layer (harder, paler rock)
  if (o.capY !== undefined) {
    inner += rect(-hw - 30, o.capY - 10, o.w + 60, (o.capH ?? 12) + 10, 0, R.cap);
    inner += path(`M${n(-hw - 30)} ${n(o.capY + (o.capH ?? 12))}H${n(hw + 30)}`, 'none', { ...stroke(o.line, 3), opacity: 0.35 });
  }
  // shade on the right (light comes from the upper left)
  inner += path(`M${n(hw * 0.28)} ${n(-o.h - 20)}L${n(hw + 40)} ${n(-o.h - 20)}L${n(hw + 40)} 20L${n(hw * 0.5)} 20Z`, darken(R.skirt, 0.35), { opacity: 0.16 });
  // desert-varnish streaks
  for (let i = 0; i < Math.round(o.w / 60); i++) {
    const sx = -hw * o.top * 0.9 + r() * hw * o.top * 1.8;
    const sy = top + r() * 8;
    inner += path(`M${n(sx)} ${n(sy)}q${n((r() - 0.5) * 6)} ${n(o.h * 0.12)} 0 ${n(o.h * (0.14 + r() * 0.16))}`, 'none', { ...stroke(o.line, 3), opacity: 0.18 });
  }
  return (
    path(d, o.fill, fr) +
    `<clipPath id="${id}"><path d="${d}"${o.evenodd ? ' clip-rule="evenodd"' : ''}/></clipPath>` +
    g(inner, { 'clip-path': url(id) }) +
    path(d, 'none', { ...stroke(o.line, 4), ...fr })
  );
}

/**
 * Flat-topped red-rock mesa (or a butte with a small `top`) standing on (x, base): a pale cap,
 * steep cliffs with a ledge, a sloping talus skirt and strata stripes. `w` × `h` is its size.
 */
export function mesa(x: number, base: number, w: number, h: number, o: MesaOpts = {}): string {
  const time = o.time ?? 'day';
  const R = ROCK[time];
  const line = o.line ?? R.line;
  const fill = o.fill ?? url(R.fill);
  const hw = w / 2;
  const topK = Math.max(0.2, Math.min(0.95, o.top ?? 0.6));
  const tw = hw * topK;
  const r = rng(o.seed ?? 2);
  const j = () => (r() - 0.5) * Math.min(10, h * 0.06);
  const lip = Math.max(7, Math.min(14, h * 0.07));
  const capB = -h + lip;
  const step = Math.max(6, Math.min(16, w * 0.05));
  const d =
    `M${n(-hw)} 0C${n(-hw + w * 0.07)} ${n(-h * 0.06)} ${n(-tw - step * 2.4)} ${n(-h * 0.3)} ${n(-tw - step)} ${n(-h * 0.46 + j())}` +
    `L${n(-tw - step * 0.55)} ${n(-h * 0.6 + j())}L${n(-tw - step)} ${n(-h * 0.64)}L${n(-tw - 4)} ${n(capB + 2)}` +
    `L${n(-tw - 8)} ${n(capB)}Q${n(-tw - 10)} ${n(-h)} ${n(-tw + 2)} ${n(-h)}` +
    `L${n(-tw * 0.3)} ${n(-h)}Q0 ${n(-h - 3)} ${n(tw * 0.3)} ${n(-h)}L${n(tw - 2)} ${n(-h)}` +
    `Q${n(tw + 10)} ${n(-h)} ${n(tw + 8)} ${n(capB)}L${n(tw + 4)} ${n(capB + 2)}L${n(tw + step)} ${n(-h * 0.66 + j())}` +
    `L${n(tw + step * 0.5)} ${n(-h * 0.58)}L${n(tw + step)} ${n(-h * 0.46 + j())}C${n(tw + step * 2.4)} ${n(-h * 0.3)} ${n(hw - w * 0.07)} ${n(-h * 0.06)} ${n(hw)} 0Z`;
  let a = o.shadow === false ? '' : dshadow(0, 0, hw * 1.02, Math.max(6, h * 0.05), 0.16);
  a += rockSkin(cid('M', x, base, w, h), d, { w, h, time, bands: o.bands ?? 3, colors: o.colors, top: topK, seed: o.seed ?? 2, capY: -h, capH: lip, fill, line });
  // sunlit left cliff edge
  a += path(`M${n(-tw - 1)} ${n(capB + 6)}L${n(-tw - step * 0.6 + 4)} ${n(-h * 0.62)}`, 'none', { ...stroke('#FFFFFF', 3.5), opacity: time === 'night' ? 0.18 : 0.45 });
  a += shine(-tw * 0.5, -h + lip * 0.45, Math.max(6, tw * 0.18), 2.6, 0, 0.55);
  // talus pebbles
  for (let i = 0; i < 3; i++) {
    const px = -hw * 0.6 + r() * hw * 1.2;
    a += ellipse(px, -4 - r() * h * 0.08, 5 + r() * 4, 3.5 + r() * 2, R.skirt, stroke(line, 2.4));
  }
  const pines = Math.max(0, Math.min(6, o.pines ?? 0));
  for (let i = 0; i < pines; i++) {
    const px = -tw * 0.8 + ((i + 0.5) * tw * 1.6) / pines;
    a += pine(px, -h + 2, Math.min(46, h * 0.28) * (0.8 + ((i * 37) % 5) * 0.08), { shadow: false, tiers: 3 });
  }
  return place(a, x, base, 1, !!o.flip);
}

/** Stacked hoodoo (rock pillar of `stack` bulges with a flat cap stone) on (x, base), `h` tall. */
export function hoodoo(x: number, base: number, h: number, o: { stack?: number; w?: number; time?: TimeOfDay; colors?: string[]; cap?: string; flip?: boolean; lean?: number } = {}): string {
  const time = o.time ?? 'day';
  const R = ROCK[time];
  const stack = Math.max(2, Math.min(5, o.stack ?? 3));
  const w = o.w ?? h * 0.36;
  const capH = h * 0.12;
  const segH = (h - capH) / stack;
  const cols = o.colors ?? [lighten(S.rock, time === 'day' ? 0.15 : 0), ...R.bands];
  const lean = o.lean ?? 0;
  let a = dshadow(0, 0, w * 0.7, 7, 0.16);
  for (let i = 0; i < stack; i++) {
    const cy = -segH * (i + 0.5);
    const k = 1 - (i / stack) * 0.28;
    const rx = (w / 2) * k * (i % 2 ? 0.82 : 1);
    const ry = segH * 0.62;
    const c = time === 'day' ? cols[i % cols.length] : mix(cols[i % cols.length], R.skirt, 0.3);
    const cx = lean * (i / stack) * segH * 0.3;
    a += path(`M${n(cx - rx)} ${n(cy + ry * 0.75)}C${n(cx - rx * 1.12)} ${n(cy - ry * 0.5)} ${n(cx - rx * 0.6)} ${n(cy - ry)} ${n(cx)} ${n(cy - ry)}C${n(cx + rx * 0.6)} ${n(cy - ry)} ${n(cx + rx * 1.12)} ${n(cy - ry * 0.5)} ${n(cx + rx)} ${n(cy + ry * 0.75)}Z`, c, stroke(R.line, 3.5));
    a += path(`M${n(cx + rx * 0.35)} ${n(cy - ry * 0.7)}Q${n(cx + rx * 0.95)} ${n(cy - ry * 0.1)} ${n(cx + rx * 0.7)} ${n(cy + ry * 0.6)}`, 'none', { ...stroke(R.line, 3), opacity: 0.18 });
    a += shine(cx - rx * 0.5, cy - ry * 0.4, rx * 0.16, ry * 0.22, -20, 0.4);
  }
  const capX = lean * segH * 0.3;
  const cap = o.cap ?? R.cap;
  a += path(`M${n(capX - w * 0.62)} ${n(-h + capH * 0.9)}Q${n(capX - w * 0.68)} ${n(-h)} ${n(capX - w * 0.4)} ${n(-h)}L${n(capX + w * 0.45)} ${n(-h - capH * 0.15)}Q${n(capX + w * 0.7)} ${n(-h)} ${n(capX + w * 0.62)} ${n(-h + capH * 0.9)}Q${n(capX)} ${n(-h + capH * 1.25)} ${n(capX - w * 0.62)} ${n(-h + capH * 0.9)}Z`, cap, stroke(R.line, 3.5));
  a += shine(capX - w * 0.3, -h + capH * 0.35, w * 0.16, capH * 0.16, -6, 0.6);
  return place(a, x, base, 1, !!o.flip);
}

/** Natural stone arch on (x, base): `w` wide, `h` tall; `thick` = thickness of the span. */
export function rockArch(x: number, base: number, w: number, h: number, o: { thick?: number; legs?: number; time?: TimeOfDay; bands?: number; colors?: string[]; flip?: boolean; seed?: number } = {}): string {
  const time = o.time ?? 'day';
  const R = ROCK[time];
  const hw = w / 2;
  const th = o.thick ?? h * 0.24;
  const leg = o.legs ?? w * 0.2;
  const outer =
    `M${n(-hw - leg * 0.3)} 0C${n(-hw + 4)} ${n(-h * 0.12)} ${n(-hw - 4)} ${n(-h * 0.5)} ${n(-hw * 0.86)} ${n(-h * 0.74)}` +
    `C${n(-hw * 0.7)} ${n(-h * 0.98)} ${n(-hw * 0.4)} ${n(-h)} ${n(-hw * 0.1)} ${n(-h)}L${n(hw * 0.25)} ${n(-h - 3)}` +
    `C${n(hw * 0.6)} ${n(-h)} ${n(hw * 0.8)} ${n(-h * 0.9)} ${n(hw * 0.88)} ${n(-h * 0.72)}C${n(hw + 4)} ${n(-h * 0.5)} ${n(hw - 4)} ${n(-h * 0.12)} ${n(hw + leg * 0.3)} 0Z`;
  const ih = h - th;
  const inner =
    `M${n(-hw + leg * 1.25)} 0C${n(-hw + leg - 2)} ${n(-ih * 0.15)} ${n(-hw + leg + 2)} ${n(-ih * 0.6)} ${n(-hw * 0.45)} ${n(-ih * 0.92)}` +
    `Q0 ${n(-ih * 1.06)} ${n(hw * 0.45)} ${n(-ih * 0.92)}C${n(hw - leg - 2)} ${n(-ih * 0.6)} ${n(hw - leg + 2)} ${n(-ih * 0.15)} ${n(hw - leg * 1.25)} 0Z`;
  const d = outer + inner;
  let a = dshadow(-hw + leg / 2, 0, leg * 0.8, 7, 0.16) + dshadow(hw - leg / 2, 0, leg * 0.8, 7, 0.16);
  a += rockSkin(cid('A', x, base, w, h), d, { w, h, time, bands: o.bands ?? 3, colors: o.colors, top: 0.9, seed: o.seed ?? 5, fill: url(R.fill), line: R.line, evenodd: true });
  a += path(`M${n(-hw * 0.7)} ${n(-h + th * 0.3)}Q${n(-hw * 0.3)} ${n(-h - 2)} ${n(hw * 0.1)} ${n(-h + 3)}`, 'none', { ...stroke('#FFFFFF', 4), opacity: time === 'night' ? 0.15 : 0.45 });
  for (const sx of [-1, 1]) a += ellipse(sx * (hw - leg * 0.5) + sx * leg * 0.7, -4, 7, 4.5, R.skirt, stroke(R.line, 2.4));
  return place(a, x, base, 1, !!o.flip);
}

/**
 * Stepped canyon wall rising from the picture edge on `side`, its foot reaching x at `base`.
 * `h` = height, `w` = how far it reaches in from its outer edge (defaults to the picture edge).
 */
export function canyonWall(side: 'left' | 'right', x: number, base: number, h: number, o: { w?: number; time?: TimeOfDay; bands?: number; colors?: string[]; pines?: number; seed?: number; picW?: number } = {}): string {
  const time = o.time ?? 'day';
  const R = ROCK[time];
  const W = o.w ?? (side === 'left' ? x + 30 : (o.picW ?? 800) - x + 30);
  // local: foot at 0, outer edge at -W (left wall); mirrored for the right wall
  const d =
    `M${n(-W)} 30L${n(-W)} ${n(-h)}L${n(-W * 0.42)} ${n(-h)}Q${n(-W * 0.36)} ${n(-h)} ${n(-W * 0.37)} ${n(-h + 12)}` +
    `L${n(-W * 0.35)} ${n(-h * 0.68)}L${n(-W * 0.22)} ${n(-h * 0.66)}Q${n(-W * 0.18)} ${n(-h * 0.66)} ${n(-W * 0.19)} ${n(-h * 0.62)}` +
    `L${n(-W * 0.17)} ${n(-h * 0.34)}L${n(-W * 0.08)} ${n(-h * 0.31)}C${n(-W * 0.02)} ${n(-h * 0.2)} ${n(-6)} ${n(-h * 0.06)} 0 0L0 30Z`;
  let a = rockSkin(cid('W', x, base, W, h), d, { w: W * 2, h, time, bands: o.bands ?? 4, colors: o.colors, top: 0.5, seed: o.seed ?? 8, capY: -h, capH: 12, fill: url(R.fill), line: R.line });
  // ledge highlights
  a += path(`M${n(-W * 0.36)} ${n(-h * 0.66)}L${n(-W * 0.21)} ${n(-h * 0.645)}M${n(-W * 0.17)} ${n(-h * 0.32)}L${n(-W * 0.09)} ${n(-h * 0.3)}`, 'none', { ...stroke('#FFFFFF', 3.5), opacity: time === 'night' ? 0.15 : 0.5 });
  const pines = Math.max(0, Math.min(5, o.pines ?? 0));
  for (let i = 0; i < pines; i++) a += pine(-W * 0.46 - i * 34, -h + 2, 40 - (i % 2) * 8, { shadow: false, tiers: 3 });
  return place(a, x, base, 1, side === 'right');
}

/* ------------------------------------------------------------------ ground */

export interface GroundOpts {
  w?: number;
  /** Bottom of the picture. */
  h?: number;
  time?: TimeOfDay;
  /** How hilly the top edge is (default 14). */
  wave?: number;
  seed?: number;
  /** Little wind ripples in the sand (default true). */
  ripples?: boolean;
  /** Speckles (default true). */
  dots?: boolean;
  /** Number of small pebbles (default w/60). */
  pebbles?: number;
  /** Number of dry grass tufts (default w/110). */
  tufts?: number;
}

/** Sandy desert floor from a wavy top edge around y down to the bottom of the picture. */
export function desertGround(y: number, o: GroundOpts = {}): string {
  const w = o.w ?? 800;
  const h = o.h ?? 600;
  const time = o.time ?? 'day';
  const G = GROUND[time];
  const seed = o.seed ?? 9;
  const edge = wavyEdge(-10, w + 10, y, o.wave ?? 14, seed, Math.max(4, Math.round(w / 150)));
  let s = path(`${edge}V${h + 10}H-10Z`, url(G.fill));
  s += path(edge, 'none', { ...stroke(G.line, 4), opacity: 0.85 });
  const r = rng(seed + 2);
  if (o.ripples !== false) {
    for (let i = 0; i < Math.round(w / 80); i++) {
      const x = r() * w;
      const yy = y + 26 + r() * (h - y - 36);
      const len = 26 + r() * 40;
      s += path(`M${n(x)} ${n(yy)}q${n(len / 2)} -6 ${n(len)} 0`, 'none', { ...stroke(G.line, 3), opacity: 0.6 });
    }
  }
  if (o.dots !== false) for (let i = 0; i < Math.round(w / 24); i++) s += circle(r() * w, y + 16 + r() * (h - y - 18), 1.4 + r() * 1.6, i % 3 ? G.dots : '#FFFFFF', { opacity: 0.55 });
  const peb = o.pebbles ?? Math.round(w / 60);
  for (let i = 0; i < peb; i++) {
    const px = 10 + r() * (w - 20);
    const py = y + 20 + r() * (h - y - 26);
    const c = time === 'night' ? '#9F90CF' : [S.stone, '#FFD3B8', '#F7C2B4'][i % 3];
    s += ellipse(px, py, 4 + r() * 4, 2.6 + r() * 2, c, stroke(darken(c, 0.32), 2));
  }
  const tufts = o.tufts ?? Math.round(w / 110);
  for (let i = 0; i < tufts; i++) s += grassTuft(10 + r() * (w - 20), y + 24 + r() * (h - y - 30), 0.6 + r() * 0.4, time === 'night' ? '#8E9CC8' : S.sage);
  return s;
}

/** A dry desert grass tuft on (x, base). ≈ 34 wide × 26 tall at s = 1. */
export function grassTuft(x: number, base: number, s = 1, color: string = S.sage): string {
  const ln = darken(color, 0.4);
  const d = 'M-14 0Q-12 -12 -18 -20M-6 0Q-6 -16 -8 -26M2 0Q4 -16 8 -24M10 0Q14 -10 18 -16';
  return place(path(d, 'none', stroke(ln, 5.5)) + path(d, 'none', stroke(color, 2.6)), x, base, s);
}

/** A cluster of `count` small pebbles scattered inside a box. */
export function pebbles(seed: number, count: number, box: { x: number; y: number; w: number; h: number }, colors: string[] = [S.stone, '#FFD3B8', '#F7C2B4']): string {
  const r = rng(seed + 3);
  return g(
    scatter(seed, count, box, 14)
      .map(([x, y], i) => {
        const c = colors[i % colors.length];
        return ellipse(x, y, 5 + r() * 5, 3.4 + r() * 2.6, c, stroke(darken(c, 0.32), 2.2)) + circle(x - 2, y - 1.5, 1.4, '#FFFFFF', { opacity: 0.7 });
      })
      .join(''),
  );
}

/** Round sandstone boulder on (x, base), `w` × `h`. Optional desert flower tucked at its foot. */
export function boulder(x: number, base: number, w: number, h: number, o: { color?: string; line?: string; flower?: string | false; crack?: boolean; flip?: boolean } = {}): string {
  const c = o.color ?? '#F8BE9E';
  const ln = o.line ?? darken(c, 0.36);
  const hw = w / 2;
  let a = dshadow(0, 0, hw * 1.05, Math.max(5, h * 0.1), 0.18);
  a += path(`M${n(-hw)} 0C${n(-hw - 4)} ${n(-h * 0.7)} ${n(-hw * 0.5)} ${n(-h)} ${n(-hw * 0.05)} ${n(-h)}C${n(hw * 0.5)} ${n(-h * 1.02)} ${n(hw + 6)} ${n(-h * 0.6)} ${n(hw)} 0Z`, c, stroke(ln, 4));
  a += path(`M${n(hw * 0.3)} ${n(-h * 0.92)}C${n(hw * 0.85)} ${n(-h * 0.7)} ${n(hw * 0.9)} ${n(-h * 0.3)} ${n(hw * 0.8)} ${n(-4)}`, 'none', { ...stroke(darken(c, 0.15), Math.max(4, w * 0.06)), opacity: 0.35 });
  if (o.crack !== false) a += path(`M${n(hw * 0.05)} ${n(-h * 0.55)}l${n(w * 0.06)} ${n(h * 0.12)}l${n(-w * 0.03)} ${n(h * 0.12)}`, 'none', { ...stroke(ln, 2.4), opacity: 0.55 });
  a += shine(-hw * 0.4, -h * 0.68, Math.max(5, w * 0.12), Math.max(3, h * 0.08), -30, 0.55);
  if (o.flower) a += desertFlower(hw * 0.75, 2, 0.7, { color: o.flower, kind: 'daisy' });
  return place(a, x, base, 1, !!o.flip);
}

/* ------------------------------------------------------------------ water */

export interface RiverOpts {
  time?: TimeOfDay;
  /** 'down': spine runs top → bottom, widths are horizontal (river coming toward you).
   *  'across': spine runs left → right, widths are vertical. */
  dir?: 'down' | 'across';
  /** White ripple marks (default true). */
  ripples?: boolean;
  seed?: number;
  /** Bank colour (outline). */
  bank?: string;
}

/** Points of the river edges for a spine of [x, y, halfWidth]. */
function ribbonEdges(spine: ReadonlyArray<readonly [number, number, number]>, dir: 'down' | 'across'): [Array<[number, number]>, Array<[number, number]>] {
  const a = spine.map(([x, y, w]) => (dir === 'down' ? [x - w, y] : [x, y - w]) as [number, number]);
  const b = spine.map(([x, y, w]) => (dir === 'down' ? [x + w, y] : [x, y + w]) as [number, number]);
  return [a, b];
}

/**
 * Winding river (or any water ribbon) along a spine of [x, y, halfWidth] points. Draw it on the
 * ground, then put raft, rocks and banks on top.
 */
export function river(spine: ReadonlyArray<readonly [number, number, number]>, o: RiverOpts = {}): string {
  const dir = o.dir ?? 'down';
  const night = o.time === 'night';
  const [ea, eb] = ribbonEdges(spine, dir);
  const d = `${smoothPath(ea)}${smoothPath([...eb].reverse(), 'L')}Z`;
  const bank = o.bank ?? (night ? '#7A6CB8' : S.sandLine);
  let s = path(d, url(night ? 'snRiverNight' : 'snRiver'));
  // soft light shore lines inside each bank
  const inset = (pts: Array<[number, number]>, k: number) => pts.map(([x, y], i) => (dir === 'down' ? [x + k * Math.min(6, spine[i][2] * 0.2), y] : [x, y + k * Math.min(6, spine[i][2] * 0.2)]) as [number, number]);
  s += path(smoothPath(inset(ea, 1)), 'none', { ...stroke('#FFFFFF', 3.5), opacity: night ? 0.3 : 0.75 });
  s += path(smoothPath(inset(eb, -1)), 'none', { ...stroke('#FFFFFF', 3.5), opacity: night ? 0.3 : 0.75 });
  s += path(smoothPath(ea), 'none', stroke(bank, 4)) + path(smoothPath(eb), 'none', stroke(bank, 4));
  if (o.ripples !== false) {
    const r = rng(o.seed ?? 6);
    for (let i = 0; i < spine.length - 1; i++) {
      const [x0, y0, w0] = spine[i];
      const [x1, y1, w1] = spine[i + 1];
      for (let k = 0; k < 2; k++) {
        const t = 0.25 + k * 0.45 + r() * 0.15;
        const cx = x0 + (x1 - x0) * t;
        const cy = y0 + (y1 - y0) * t;
        const ww = (w0 + (w1 - w0) * t) * (0.25 + r() * 0.2);
        const off = (r() - 0.5) * (w0 + w1) * 0.5;
        const px = dir === 'down' ? cx + off : cx;
        const py = dir === 'down' ? cy : cy + off;
        s += path(`M${n(px - ww)} ${n(py)}q${n(ww / 2)} ${n(-Math.max(3, ww * 0.18))} ${n(ww)} 0t${n(ww)} 0`, 'none', { ...stroke('#FFFFFF', Math.max(2.2, Math.min(4, ww * 0.12))), opacity: night ? 0.45 : 0.85 });
      }
    }
  }
  return s;
}

/** A sandy footpath ribbon along a spine of [x, y, halfWidth] (same spine rules as `river`). */
export function trail(spine: ReadonlyArray<readonly [number, number, number]>, o: { dir?: 'down' | 'across'; color?: string; line?: string; dashes?: boolean } = {}): string {
  const dir = o.dir ?? 'down';
  const c = o.color ?? '#FFF1DA';
  const ln = o.line ?? S.sandDeep;
  const [ea, eb] = ribbonEdges(spine, dir);
  let s = path(`${smoothPath(ea)}${smoothPath([...eb].reverse(), 'L')}Z`, c);
  s += path(smoothPath(ea), 'none', { ...stroke(ln, 3.5), 'stroke-dasharray': o.dashes === false ? undefined : '16 10' });
  s += path(smoothPath(eb), 'none', { ...stroke(ln, 3.5), 'stroke-dasharray': o.dashes === false ? undefined : '16 10' });
  return s;
}

/** Waterfall pouring over a cliff lip at y = top down to `base`, centred on x, `w` wide, with a foamy splash. */
export function waterfall(x: number, top: number, base: number, w: number, o: { time?: TimeOfDay; mist?: boolean } = {}): string {
  const hw = w / 2;
  const night = o.time === 'night';
  const fill = night ? '#A9B2E6' : url('snFall');
  const h = base - top;
  let s = path(`M${n(x - hw)} ${n(top)}Q${n(x)} ${n(top - 8)} ${n(x + hw)} ${n(top)}L${n(x + hw * 1.25)} ${n(base)}L${n(x - hw * 1.25)} ${n(base)}Z`, fill, stroke(night ? '#6F78BE' : S.riverLine, 3.5));
  const r = rng(Math.round(x + top));
  for (let i = 0; i < Math.max(3, Math.round(w / 12)); i++) {
    const t = (i + 0.5) / Math.max(3, Math.round(w / 12));
    const x0 = x - hw + w * t;
    const x1 = x - hw * 1.25 + w * 1.25 * t;
    const y0 = top + 8 + r() * h * 0.3;
    s += path(`M${n(x0 + (x1 - x0) * ((y0 - top) / h))} ${n(y0)}L${n(x1)} ${n(base - 10)}`, 'none', { ...stroke(i % 2 ? '#FFFFFF' : S.riverDeep, i % 2 ? 4 : 2.6), opacity: i % 2 ? 0.85 : 0.45, 'stroke-dasharray': `${n(18 + r() * 20)} ${n(8 + r() * 10)}` });
  }
  s += path(`M${n(x - hw + 4)} ${n(top + 3)}Q${n(x)} ${n(top - 3)} ${n(x + hw - 4)} ${n(top + 3)}`, 'none', { ...stroke('#FFFFFF', 4), opacity: 0.9 });
  const foam: Array<[number, number, number]> = [
    [-1.2, 0, 0.36],
    [-0.6, -6, 0.46],
    [0, -10, 0.52],
    [0.6, -6, 0.46],
    [1.2, 0, 0.36],
  ];
  const puffs = foam.map(([fx, fy, fr]) => [x + fx * hw, base + fy, fr * hw + 6] as [number, number, number]);
  s += g(puffs.map(([px, py, pr]) => circle(px, py, pr + 2, night ? '#8D97D8' : '#BFE9F5')).join('') + puffs.map(([px, py, pr]) => circle(px, py, pr - 1, '#FFFFFF')).join(''));
  if (o.mist !== false) s += softGlow(x, base - 6, hw * 1.8, '#FFFFFF', 0.8);
  return s;
}

/** Seat points (local, before placing) for riders in the raft: left, middle, right. */
export const RAFT_SEATS: Array<[number, number]> = [
  [-66, -18],
  [0, -18],
  [66, -18],
];

export interface RaftOpts {
  color?: string;
  /** Stripe along the tube (colour), or false. */
  stripe?: string | false;
  /** Riders: markup in raft-local coordinates (place characters at RAFT_SEATS; their legs hide behind the front tube). */
  riders?: string;
  /** Paddles dipping into the water at the seats (0–3). */
  paddles?: number;
  paddleColor?: string;
  /** Rope handles along the tube (default true). */
  handles?: boolean;
  /** White splashes at both ends (default true). */
  splash?: boolean;
  flip?: boolean;
}

/** Inflatable rafting boat floating with its waterline centre at (x, y). ≈ 260 wide × 60 tall (tube) at s = 1. */
export function raft(x: number, y: number, s: number, o: RaftOpts = {}): string {
  const c = o.color ?? '#FFC35C';
  const ln = darken(c, 0.38);
  let a = ellipse(0, 6, 136, 12, S.riverLine, { opacity: 0.2 });
  // far tube and floor
  a += rect(-114, -58, 228, 24, 12, darken(c, 0.08), stroke(ln, 3.5));
  a += rect(-104, -44, 208, 20, 6, darken(c, 0.32));
  if (o.riders) a += o.riders;
  // paddles (behind the near tube, blades in the water)
  const pc = o.paddleColor ?? '#7FC8FF';
  const pk = Math.max(0, Math.min(3, o.paddles ?? 0));
  RAFT_SEATS.slice(0, pk).forEach(([sx]) => (a += paddle(sx + 22, -22, 0.9, pc, -24)));
  // near tube
  a += rect(-126, -40, 252, 42, 21, c, stroke(ln, 4));
  const st = o.stripe === undefined ? '#FFFFFF' : o.stripe;
  if (st) a += path('M-110 -12H110', 'none', { ...stroke(st, 7), opacity: 0.9 });
  if (o.handles !== false) {
    let h = '';
    for (let i = 0; i < 6; i++) h += `M${-100 + i * 40} -30q10 12 20 0`;
    a += path(h, 'none', stroke(darken(c, 0.5), 3));
  }
  a += path('M-100 -32H40', 'none', { ...stroke('#FFFFFF', 5), opacity: 0.55 });
  a += ellipse(-112, -20, 6, 10, '#FFFFFF', { opacity: 0.4 });
  if (o.splash !== false) {
    const sp = (sx: number, d: number) =>
      path(`M${sx} 0q${d * 10} -16 ${d * 24} -6q${d * 6} -10 ${d * 14} 0`, 'none', { ...stroke('#FFFFFF', 5) }) + circle(sx + d * 30, -16, 3.4, '#FFFFFF') + circle(sx + d * 38, -6, 2.6, '#FFFFFF');
    a += sp(126, 1) + sp(-126, -1);
    a += path('M-140 4q20 -8 40 0t40 0t40 0t40 0t40 0t40 0t40 0', 'none', { ...stroke('#FFFFFF', 4), opacity: 0.9 });
  }
  return place(a, x, y, s, !!o.flip);
}

/* ------------------------------------------------------------------ geysers & hot springs */

/** Little rising steam puffs from (x, y). `count` puffs, each smaller and fainter. */
export function steam(x: number, y: number, s = 1, count = 3, opacity = 0.75): string {
  let out = '';
  for (let i = 0; i < count; i++) {
    const k = 1 - i * 0.16;
    const px = x + Math.sin(i * 1.7) * 10 * s;
    const py = y - i * 22 * s;
    const puffs = (dy: number, c: string) => circle(px - 7 * s * k, py + dy, 9 * s * k, c) + circle(px + 6 * s * k, py - 4 * s * k + dy, 11 * s * k, c) + circle(px, py - 10 * s * k + dy, 8 * s * k, c);
    out += g(puffs(2.5 * s, '#D9CDEB') + puffs(0, '#FFFFFF'), { opacity: n(opacity * (1 - i * 0.2)) });
  }
  return out;
}

export interface GeyserOpts {
  /** Height of the water column above the mound (0 = resting, just steam). Default 200. */
  height?: number;
  /** Steam puffs (default true). */
  steam?: boolean;
  /** Mineral mound colour. */
  mound?: string;
  /** Water colour. */
  water?: string;
  /** Falling droplets on each side (0–6, default 4). */
  drops?: number;
}

/** Geyser on (x, base): a pale mineral mound with an erupting column of water. ≈ 160 wide at s = 1. */
export function geyser(x: number, base: number, s: number, o: GeyserOpts = {}): string {
  const mound = o.mound ?? '#FFEAD6';
  const ml = darken(mound, 0.36);
  const water = o.water ?? '#CFF1FA';
  const wl = darken(water, 0.36);
  const H = Math.max(0, o.height ?? 200);
  let a = dshadow(0, 0, 84, 9, 0.16);
  // terraced sinter mound
  a += path('M-82 0C-74 -14 -50 -30 -20 -34H20C50 -30 74 -14 82 0Z', mound, stroke(ml, 4));
  a += path('M-62 -12Q-40 -6 -20 -14Q0 -6 20 -14Q40 -6 62 -12M-40 -24Q-20 -18 0 -24Q20 -18 40 -24', 'none', { ...stroke(ml, 2.4), opacity: 0.45 });
  a += shine(-46, -18, 12, 4, -10, 0.55);
  if (H > 0) {
    const top = -34 - H;
    a += path(`M-14 -32C-18 ${n(-34 - H * 0.4)} -26 ${n(top + 30)} -22 ${n(top + 18)}L22 ${n(top + 18)}C26 ${n(top + 30)} 18 ${n(-34 - H * 0.4)} 14 -32Z`, water, stroke(wl, 3.5));
    a += path(`M-6 -36L-8 ${n(top + 30)}M6 -40L8 ${n(top + 36)}`, 'none', { ...stroke('#FFFFFF', 4), opacity: 0.8, 'stroke-dasharray': '22 12' });
    const cap: Array<[number, number, number]> = [
      [-30, top + 18, 18],
      [-12, top + 4, 22],
      [12, top + 2, 22],
      [30, top + 16, 18],
      [0, top - 12, 18],
      [-42, top + 32, 12],
      [42, top + 32, 12],
    ];
    a += cap.map(([cx, cy, cr]) => circle(cx, cy, cr + 2, wl)).join('') + cap.map(([cx, cy, cr]) => circle(cx, cy, cr - 1.5, '#FFFFFF')).join('');
    a += ellipse(-12, top - 4, 9, 5, water, { opacity: 0.6 });
    const drops = Math.max(0, Math.min(6, o.drops ?? 4));
    for (let i = 0; i < drops; i++) {
      const side = i % 2 ? 1 : -1;
      const k = Math.floor(i / 2);
      const dx = side * (48 + k * 12);
      const dy = top + 50 + k * 30;
      a += path(`M${dx} ${n(dy - 9)}Q${dx + side * 7} ${n(dy + 2)} ${dx} ${n(dy + 6)}Q${dx - side * 7} ${n(dy + 2)} ${dx} ${n(dy - 9)}Z`, water, stroke(wl, 2.4));
    }
  } else {
    a += ellipse(0, -34, 14, 4, darken(mound, 0.3));
  }
  if (o.steam !== false) a += steam(-30, -50 - (H > 0 ? H * 0.3 : 0), 1, 3, 0.7) + steam(32, -44 - (H > 0 ? H * 0.2 : 0), 0.8, 2, 0.6);
  return place(a, x, base, s);
}

/** Default rainbow hot-spring rings, outer → inner. */
export const SPRING_RINGS = ['#F7A07E', '#FFC77E', '#FFEB92', '#B6EBC4', '#8FDDEA', '#5CB9E6'];

/** Colourful hot spring (flat pool seen at an angle) centred on (x, y), `rx` × `ry`. */
export function hotSpring(x: number, y: number, rx: number, ry: number, o: { colors?: string[]; steam?: number; rim?: string } = {}): string {
  const cols = o.colors ?? SPRING_RINGS;
  const rim = o.rim ?? '#FFF0DE';
  const rl = darken(rim, 0.34);
  let s = '';
  // crinkly mineral rim
  const pts = range(28).map((i) => polar(0, 0, 1 + (i % 2 ? 0.04 : 0), (i * 360) / 28));
  const rimD = pts.map(([px, py], i) => `${i ? 'L' : 'M'}${n(x + px * (rx + 14))} ${n(y + py * (ry + 8))}`).join('') + 'Z';
  s += path(rimD, rim, stroke(rl, 3.5));
  cols.forEach((c, i) => {
    const k = 1 - i / (cols.length + 0.6);
    s += ellipse(x, y, rx * k, ry * k, c, i === 0 ? stroke(darken(c, 0.25), 2.4) : {});
  });
  s += ellipse(x - rx * 0.25, y - ry * 0.3, rx * 0.22, ry * 0.12, '#FFFFFF', { opacity: 0.55 });
  s += path(`M${n(x + rx * 0.1)} ${n(y + ry * 0.2)}q${n(rx * 0.12)} ${n(-ry * 0.12)} ${n(rx * 0.24)} 0`, 'none', { ...stroke('#FFFFFF', 3), opacity: 0.7 });
  const st = Math.max(0, Math.min(5, o.steam ?? 2));
  for (let i = 0; i < st; i++) s += steam(x - rx * 0.5 + (i * rx) / Math.max(1, st - 1 || 1), y - ry * 0.4 - (i % 2) * 10, 0.9, 3, 0.6);
  return s;
}

/* ------------------------------------------------------------------ cacti & desert plants */

export interface SaguaroOpts {
  /** Number of arms (0–4). Arms fill these slots in order: left-middle, right-high, right-low, left-high. */
  arms?: number;
  color?: string;
  /** White blossoms on the trunk top, then the arm tips (0–6). */
  flowers?: number;
  flowerColor?: string;
  /** A cute face on the trunk, or false (default). */
  mood?: Mood | false;
  look?: number;
  flip?: boolean;
  /** Little spine ticks (default true). */
  spines?: boolean;
  shadow?: boolean;
}

/** Arm slot data: side, attach height (fraction of h), reach out (× trunk width), rise (fraction of h). */
const SAGUARO_ARMS: Array<[number, number, number, number]> = [
  [-1, 0.42, 1.0, 0.3],
  [1, 0.56, 0.95, 0.26],
  [1, 0.3, 1.15, 0.22],
  [-1, 0.66, 0.8, 0.17],
];

/** Scene points of the tips (top of trunk first, then each arm tip) — for flowers, birds or count badges. */
export function saguaroTips(x: number, base: number, h: number, arms = 2, flip = false): Array<[number, number]> {
  const tw = Math.max(24, h * 0.19);
  const out: Array<[number, number]> = [[x, base - h]];
  SAGUARO_ARMS.slice(0, Math.max(0, Math.min(4, arms))).forEach(([side, at, out_, up]) => {
    const sd = flip ? -side : side;
    out.push([x + sd * (tw / 2 + tw * out_), base - h * at - h * up]);
  });
  return out;
}

/** Tall saguaro cactus on (x, base), `h` tall, with 0–4 arms (a counting parameter). Trunk ≈ 0.19·h wide. */
export function saguaro(x: number, base: number, h: number, o: SaguaroOpts = {}): string {
  const c = o.color ?? S.cactus;
  const ln = darken(c, 0.42);
  const rib = lighten(c, 0.35);
  const tw = Math.max(24, h * 0.19);
  const aw = tw * 0.74;
  const arms = Math.max(0, Math.min(4, o.arms ?? 2));
  let a = o.shadow === false ? '' : dshadow(0, 0, tw * 1.4, Math.max(5, tw * 0.22), 0.18);
  const armD: string[] = [];
  SAGUARO_ARMS.slice(0, arms).forEach(([side, at, out, up]) => {
    const y0 = -h * at;
    const ex = side * (tw / 2 + tw * out);
    const rr = Math.min(tw * out * 0.8, h * up * 0.6);
    armD.push(`M${n(side * tw * 0.1)} ${n(y0)}L${n(ex - side * rr)} ${n(y0)}Q${n(ex)} ${n(y0)} ${n(ex)} ${n(y0 - rr)}L${n(ex)} ${n(y0 - h * up)}`);
  });
  for (const d of armD) a += path(d, 'none', stroke(ln, aw + 8));
  for (const d of armD) a += path(d, 'none', stroke(c, aw)) + path(d, 'none', { ...stroke(rib, 3), opacity: 0.8 });
  // trunk
  const r = tw / 2;
  const trunk = `M${n(-r)} 2V${n(-h + r)}A${n(r)} ${n(r)} 0 0 1 ${n(r)} ${n(-h + r)}V2Z`;
  a += path(trunk, c, stroke(ln, 4));
  a += path(`M${n(-r * 0.4)} -2V${n(-h + r * 0.9)}M${n(r * 0.4)} -2V${n(-h + r * 0.9)}`, 'none', { ...stroke(rib, 3), opacity: 0.85 });
  a += path(`M0 -2V${n(-h + r * 0.6)}`, 'none', { ...stroke(darken(c, 0.12), 3), opacity: 0.55 });
  a += path(`M${n(-r * 0.72)} ${n(-h * 0.12)}V${n(-h + r * 1.2)}`, 'none', { ...stroke('#FFFFFF', 3.5), opacity: 0.45 });
  if (o.spines !== false) {
    let sp = '';
    for (let yy = -h + r * 1.6; yy < -10; yy += 22) for (const sx of [-r * 0.4, r * 0.4]) sp += `M${n(sx - 3)} ${n(yy)}l3 -3l3 3`;
    a += path(sp, 'none', { ...stroke(ln, 1.6), opacity: 0.55 });
  }
  if (o.mood) a += face({ x: 0, y: -h * 0.58, s: Math.min(0.9, tw / 44), mood: o.mood, look: o.look, gap: Math.min(15, r * 0.6), blush: '#FF9FB0' });
  const tips = saguaroTips(0, 0, h, arms);
  const fl = Math.max(0, Math.min(6, o.flowers ?? 0));
  const fc = o.flowerColor ?? '#FFFFFF';
  // trunk top gets up to 3 blossoms, then the arm tips
  const slots: Array<[number, number]> = [[0, -h - 2], [-r * 0.62, -h + r * 0.4], [r * 0.62, -h + r * 0.4], ...tips.slice(1).map(([tx, ty]) => [tx, ty - 2] as [number, number])];
  slots.slice(0, fl).forEach(([fx, fy]) => (a += blossom(fx, fy, Math.max(5, tw * 0.2), fc)));
  return place(a, x, base, 1, !!o.flip);
}

/** Pad slots for the prickly pear (cx, cy, rx, ry, rot), filled in order. */
const PEAR_PADS: Array<[number, number, number, number, number]> = [
  [0, -40, 30, 40, 0],
  [20, -104, 24, 32, 16],
  [-42, -58, 22, 30, -42],
  [-34, -112, 19, 26, -20],
  [56, -64, 19, 27, 50],
  [38, -158, 17, 23, 10],
  [-6, -156, 17, 23, -14],
  [-74, -96, 16, 22, -54],
  [76, -112, 16, 22, 36],
];

/** Tip point of a prickly-pear pad (local). */
function padTip(i: number): [number, number] {
  const [cx, cy, , ry, rot] = PEAR_PADS[i];
  return polar(cx, cy, ry * 0.98, rot - 90);
}

/** Scene points of the prickly pear's blossoms then fruit (in the order they are drawn), for count badges. */
export function pricklyPearTips(x: number, base: number, s: number, pads = 6): Array<[number, number]> {
  const k = Math.max(1, Math.min(9, pads));
  return range(k)
    .reverse()
    .map((i) => padTip(i))
    .map(([px, py]) => [x + px * s, base + py * s] as [number, number]);
}

/** Prickly-pear cactus on (x, base) of 1–9 oval pads with blossoms and fruit on the top pads. ≈ 150 × 160 at s = 1 (9 pads). */
export function pricklyPear(x: number, base: number, s: number, o: { pads?: number; flowers?: number; fruit?: number; color?: string; flower?: string; fruitColor?: string; flip?: boolean } = {}): string {
  const c = o.color ?? '#A9DDA0';
  const ln = darken(c, 0.42);
  const k = Math.max(1, Math.min(9, o.pads ?? 6));
  let a = dshadow(0, 0, 56, 8, 0.18);
  for (let i = k - 1; i >= 0; i--) {
    const [cx, cy, rx, ry, rot] = PEAR_PADS[i];
    let pad = ellipse(0, 0, rx, ry, i % 2 ? c : lighten(c, 0.08), stroke(ln, 3.5));
    pad += path(`M${n(-rx * 0.15)} ${n(ry * 0.8)}Q${n(-rx * 0.25)} 0 0 ${n(-ry * 0.8)}`, 'none', { ...stroke(darken(c, 0.1), 2.4), opacity: 0.5 });
    for (const [dx, dy] of [
      [-0.45, -0.35],
      [0.4, -0.1],
      [-0.2, 0.35],
      [0.35, 0.5],
      [0.05, -0.62],
    ] as const)
      pad += circle(dx * rx, dy * ry, 2.2, '#FFF6D6', stroke(ln, 1.2)) + path(`M${n(dx * rx - 3)} ${n(dy * ry - 3)}l-2 -2M${n(dx * rx + 3)} ${n(dy * ry - 3)}l2 -2`, 'none', { ...stroke(ln, 1.2), opacity: 0.6 });
    pad += shine(-rx * 0.4, -ry * 0.4, rx * 0.18, ry * 0.12, -30, 0.5);
    a += g(pad, { transform: `translate(${cx} ${cy}) rotate(${rot})` });
  }
  const tips = range(k)
    .reverse()
    .map((i) => [padTip(i), PEAR_PADS[i][4]] as const);
  const fl = Math.max(0, o.flowers ?? 2);
  const fr = Math.max(0, o.fruit ?? 1);
  tips.slice(0, fl + fr).forEach(([[tx, ty], rot], i) => {
    if (i < fl) a += g(cactusBloom(0, 0, 1, o.flower ?? '#FFD45C'), { transform: `translate(${n(tx)} ${n(ty)}) rotate(${rot})` });
    else {
      const fc = o.fruitColor ?? '#F27BA6';
      a += g(path('M-7 2C-9 -8 -6 -16 0 -16C6 -16 9 -8 7 2Z', fc, stroke(darken(fc, 0.34), 2.6)) + circle(-2.6, -10, 1.8, '#FFFFFF', { opacity: 0.7 }) + path('M-4 -16l1 -4M0 -16v-5M4 -16l-1 -4', 'none', stroke(darken(fc, 0.34), 1.8)), { transform: `translate(${n(tx)} ${n(ty + 3)}) rotate(${rot})` });
    }
  });
  return place(a, x, base, s, !!o.flip);
}

/** A cup-shaped cactus blossom whose base sits on (x, y). ≈ 26 wide at s = 1. */
export function cactusBloom(x: number, y: number, s: number, color: string = '#FFD45C'): string {
  const ln = darken(color, 0.32);
  const a =
    path('M-12 -8C-16 -18 -10 -24 -6 -22C-4 -28 4 -28 6 -22C10 -24 16 -18 12 -8Q0 2 -12 -8Z', color, stroke(ln, 2.6)) +
    path('M-6 -22Q-4 -12 0 -8Q4 -12 6 -22', 'none', { ...stroke(ln, 1.8), opacity: 0.55 }) +
    ellipse(0, -16, 4, 2.4, lighten(color, 0.55)) +
    path('M-4 -2Q0 2 4 -2L3 2Q0 4 -3 2Z', '#9ED8A6', stroke(S.cactusLine, 1.6));
  return place(a, x, y, s);
}

/** Round barrel cactus on (x, base) with ribs, hooked spines and a crown of blossoms. ≈ 70 × 64 at s = 1. */
export function barrelCactus(x: number, base: number, s: number, o: { color?: string; crown?: string | false; blooms?: number } = {}): string {
  const c = o.color ?? '#B4E39E';
  const ln = darken(c, 0.42);
  let a = dshadow(0, 0, 40, 6, 0.18);
  const body = 'M-34 0C-42 -30 -28 -60 0 -60C28 -60 42 -30 34 0Q0 6 -34 0Z';
  a += path(body, c, stroke(ln, 4));
  a += path('M-18 -2C-26 -24 -20 -48 -8 -58M0 0V-60M18 -2C26 -24 20 -48 8 -58M-30 -6C-38 -26 -30 -48 -18 -56M30 -6C38 -26 30 -48 18 -56', 'none', { ...stroke(darken(c, 0.14), 2.6), opacity: 0.6 });
  let sp = '';
  for (const [sx, sy] of [
    [-24, -40],
    [-10, -28],
    [10, -30],
    [24, -42],
    [-26, -16],
    [26, -18],
    [0, -14],
  ])
    sp += `M${sx} ${sy}l-3 -4M${sx} ${sy}l3 -4M${sx} ${sy}v4`;
  a += path(sp, 'none', { ...stroke(ln, 1.6), opacity: 0.6 });
  a += shine(-18, -42, 6, 10, 20, 0.45);
  if (o.crown !== false) {
    const fc = o.crown ?? S.flowers[0];
    const k = Math.max(1, Math.min(5, o.blooms ?? 3));
    range(k).forEach((i) => (a += cactusBloom(-((k - 1) * 9) + i * 18, -54 - (i % 2 ? 0 : 3), 0.72, fc)));
  }
  return place(a, x, base, s);
}

/** Rolling tumbleweed centred on (x, y), radius r. `motion` adds speed lines and a dust puff. */
export function tumbleweed(x: number, y: number, r: number, o: { rot?: number; color?: string; motion?: boolean; flip?: boolean; seed?: number } = {}): string {
  const c = o.color ?? '#D9B27E';
  const ln = darken(c, 0.32);
  const rnd = rng(o.seed ?? 5);
  let a = '';
  if (o.motion) {
    a += path(`M${n(-r * 1.3)} ${n(-r * 0.4)}H${n(-r * 2.2)}M${n(-r * 1.2)} ${n(r * 0.1)}H${n(-r * 2.6)}M${n(-r * 1.3)} ${n(r * 0.55)}H${n(-r * 2)}`, 'none', { ...stroke('#FFFFFF', 4), opacity: 0.8 });
    a += steam(-r * 1.1, r * 0.9, r / 40, 1, 0.6);
  }
  a += circle(0, 0, r, lighten(c, 0.55), { opacity: 0.45 });
  let tw = '';
  for (let i = 0; i < 16; i++) {
    const a0 = rnd() * 360;
    const a1 = a0 + 90 + rnd() * 150;
    const [x0, y0] = polar(0, 0, r * (0.75 + rnd() * 0.25), a0);
    const [x1, y1] = polar(0, 0, r * (0.75 + rnd() * 0.25), a1);
    const [mx, my] = polar(0, 0, r * rnd() * 0.5, rnd() * 360);
    tw += `M${n(x0)} ${n(y0)}Q${n(mx)} ${n(my)} ${n(x1)} ${n(y1)}`;
  }
  a += path(tw, 'none', stroke(ln, 2.6)) + path(tw, 'none', { ...stroke(lighten(c, 0.3), 1.2), opacity: 0.8 });
  const rim = range(20)
    .map((i) => {
      const [px, py] = polar(0, 0, r * (i % 2 ? 0.94 : 1.04), i * 18);
      return `${i ? 'L' : 'M'}${n(px)} ${n(py)}`;
    })
    .join('');
  a += path(`${rim}Z`, 'none', stroke(ln, 3));
  return place(a, x, y, 1, !!o.flip, o.rot ?? 0);
}

export type FlowerKind = 'poppy' | 'daisy' | 'lupine' | 'bell';

/** A single desert wildflower on (x, base). poppy = cup, daisy = ring, lupine = tall spike, bell = little bells. ≈ 50 tall at s = 1. */
export function desertFlower(x: number, base: number, s: number, o: { color?: string; kind?: FlowerKind; center?: string; leaves?: boolean; lean?: number } = {}): string {
  const kind = o.kind ?? 'poppy';
  const c = o.color ?? (kind === 'lupine' ? '#B79BFF' : kind === 'bell' ? '#FF9F7A' : '#FFB45C');
  const ln = darken(c === '#FFFFFF' ? '#E0D6EE' : c, 0.34);
  const stemC = '#8CCB8E';
  const sl = darken(stemC, 0.4);
  const lean = o.lean ?? 0;
  const topY = kind === 'lupine' ? -30 : -42;
  const stem = `M0 0Q${n(lean * 0.4)} ${n(topY * 0.5)} ${n(lean)} ${n(topY)}`;
  let a = path(stem, 'none', stroke(sl, 5.5)) + path(stem, 'none', stroke(stemC, 2.6));
  if (o.leaves !== false) a += path('M0 -10Q-14 -14 -16 -24Q-4 -22 0 -12ZM0 -16Q12 -20 16 -30Q4 -28 0 -18Z', stemC, stroke(sl, 2));
  const hx = lean;
  const hy = topY;
  if (kind === 'poppy') {
    a += path(`M${hx - 12} ${hy - 4}C${hx - 16} ${hy - 18} ${hx - 6} ${hy - 22} ${hx} ${hy - 16}C${hx + 6} ${hy - 22} ${hx + 16} ${hy - 18} ${hx + 12} ${hy - 4}Q${hx} ${hy + 6} ${hx - 12} ${hy - 4}Z`, c, stroke(ln, 2.6));
    a += path(`M${hx - 5} ${hy - 6}Q${hx} ${hy - 16} ${hx + 5} ${hy - 6}`, 'none', { ...stroke(lighten(c, 0.5), 3), opacity: 0.9 });
    a += circle(hx, hy - 4, 3, o.center ?? '#FFE07A', stroke(ln, 1.4));
  } else if (kind === 'daisy') {
    let pet = '';
    for (let i = 0; i < 10; i++) {
      const [px, py] = polar(hx, hy - 8, 9, i * 36);
      pet += ellipse(px, py, 6, 3.4, c, { ...stroke(ln, 1.8), transform: `rotate(${i * 36} ${n(px)} ${n(py)})` });
    }
    a += pet + circle(hx, hy - 8, 5.5, o.center ?? '#FFB347', stroke(darken(o.center ?? '#FFB347', 0.3), 1.8));
  } else if (kind === 'lupine') {
    for (let i = 0; i < 7; i++) {
      const yy = hy - i * 6;
      const k = 1 - i * 0.1;
      a += circle(hx - 4.5 * k, yy, 4.2 * k, c, stroke(ln, 1.6)) + circle(hx + 4.5 * k, yy - 2, 4.2 * k, i % 2 ? lighten(c, 0.3) : c, stroke(ln, 1.6));
    }
    a += circle(hx, hy - 44, 3, lighten(c, 0.4), stroke(ln, 1.4));
  } else {
    for (const [bx, by, rot] of [
      [hx - 9, hy + 2, -30],
      [hx + 9, hy - 2, 30],
      [hx, hy - 10, 0],
    ] as const)
      a += g(path('M-5 -6Q-6 4 0 5Q6 4 5 -6Q0 -9 -5 -6Z', c, stroke(ln, 1.8)) + circle(0, -5, 2, lighten(c, 0.5)), { transform: `translate(${bx} ${by}) rotate(${rot})` });
  }
  return place(a, x, base, s);
}

/** A scatter of wildflowers inside a box (sorted back to front). */
export function flowerPatch(seed: number, count: number, box: { x: number; y: number; w: number; h: number }, o: { colors?: string[]; kinds?: FlowerKind[]; s?: number } = {}): string {
  const cols = o.colors ?? S.flowers;
  const kinds = o.kinds ?? ['poppy', 'daisy', 'lupine', 'bell'];
  const r = rng(seed + 9);
  return scatter(seed, count, box, 24)
    .sort((p, q) => p[1] - q[1])
    .map(([x, y], i) => desertFlower(x, y, (o.s ?? 0.8) * (0.8 + r() * 0.35), { color: cols[i % cols.length], kind: kinds[(i * 3 + 1) % kinds.length], lean: (r() - 0.5) * 10 }))
    .join('');
}

/* ------------------------------------------------------------------ pines at the rim */

/** Rounded tiered pine on (x, base), `h` tall. `cones` hang under the tiers. */
export function pine(x: number, base: number, h: number, o: { color?: string; line?: string; tiers?: number; cones?: number; shadow?: boolean; flip?: boolean } = {}): string {
  const c = o.color ?? S.pine;
  const ln = o.line ?? darken(c, 0.42);
  const tiers = Math.max(2, Math.min(5, o.tiers ?? 3));
  const w = h * 0.6;
  const trunkH = h * 0.13;
  let a = o.shadow === false ? '' : dshadow(0, 0, w * 0.5, Math.max(4, h * 0.04), 0.18);
  a += rect(-h * 0.05, -trunkH - 4, h * 0.1, trunkH + 6, 3, S.wood, stroke(S.woodLine, Math.max(2, h * 0.02)));
  const lw = Math.max(2.2, Math.min(3.5, h * 0.03));
  const span = h - trunkH;
  for (let i = 0; i < tiers; i++) {
    const tb = -trunkH - (i * span * 0.62) / tiers;
    const tt = tb - span * 0.5;
    const hw = (w / 2) * (1 - (i / tiers) * 0.62);
    const hem = range(4)
      .map((k) => {
        const x0 = hw - (k * 2 * hw) / 4;
        const x1 = hw - ((k + 1) * 2 * hw) / 4;
        return `Q${n((x0 + x1) / 2)} ${n(tb + 7)} ${n(x1)} ${n(tb)}`;
      })
      .join('');
    const d = `M0 ${n(tt)}Q${n(hw * 0.3)} ${n(tt + (tb - tt) * 0.3)} ${n(hw)} ${n(tb)}${hem}Q${n(-hw * 0.3)} ${n(tt + (tb - tt) * 0.3)} 0 ${n(tt)}Z`;
    a += path(d, i % 2 ? c : lighten(c, 0.06), stroke(ln, lw));
    a += path(`M${n(-hw * 0.15)} ${n(tt + (tb - tt) * 0.3)}Q${n(-hw * 0.45)} ${n(tt + (tb - tt) * 0.6)} ${n(-hw * 0.7)} ${n(tb - 4)}`, 'none', { ...stroke('#FFFFFF', lw), opacity: 0.35 });
  }
  const cones = Math.max(0, Math.min(6, o.cones ?? 0));
  for (let i = 0; i < cones; i++) {
    const tier = i % tiers;
    const tb = -trunkH - (tier * span * 0.62) / tiers;
    const hw = (w / 2) * (1 - (tier / tiers) * 0.62);
    const cx = (i % 2 ? 1 : -1) * hw * (0.3 + (i % 3) * 0.18);
    a += ellipse(cx, tb + 5, Math.max(3, h * 0.03), Math.max(4, h * 0.045), '#C98E62', stroke(S.woodLine, 1.8));
  }
  return place(a, x, base, 1, !!o.flip);
}

/** A row of simple pine silhouettes (no outline) between x0 and x1 on `base`, for the far canyon rim. */
export function pineRow(x0: number, x1: number, base: number, o: { seed?: number; h?: number; color?: string; time?: TimeOfDay; gap?: number } = {}): string {
  const r = rng(o.seed ?? 3);
  const H = o.h ?? 60;
  const color = o.color ?? (o.time === 'night' ? '#5E6AAE' : o.time === 'sunset' ? '#A9A2C8' : '#9CCFB0');
  let s = '';
  for (let x = x0; x <= x1; x += (o.gap ?? H * 0.3) * (0.7 + r() * 0.6)) {
    const h = H * (0.65 + r() * 0.5);
    const w = h * 0.42;
    s += path(`M${n(x)} ${n(base - h)}L${n(x + w * 0.3)} ${n(base - h * 0.62)}L${n(x + w * 0.2)} ${n(base - h * 0.6)}L${n(x + w * 0.5)} ${n(base - h * 0.14)}L${n(x - w * 0.5)} ${n(base - h * 0.14)}L${n(x - w * 0.2)} ${n(base - h * 0.6)}L${n(x - w * 0.3)} ${n(base - h * 0.62)}Z`, color, { stroke: color, 'stroke-width': 3, 'stroke-linejoin': 'round' });
    s += rect(x - 2, base - h * 0.16, 4, h * 0.16 + 4, 1, color);
  }
  return g(s);
}

/* ------------------------------------------------------------------ camp & cabin */

export interface CabinOpts {
  roof?: string;
  door?: string;
  /** Warm lit windows (night). */
  lit?: boolean;
  /** Chimney smoke puffs (default true). */
  smoke?: boolean;
  /** Window flower box blossom colour, or false. */
  flowers?: string | false;
  shutters?: string;
  /** 1 or 2 front windows (default 1, right of the door). */
  windows?: number;
  /** Little round gable window (default true). */
  gableWindow?: boolean;
  flip?: boolean;
}

/** Log cabin on (x, base). ≈ 250 wide × 210 tall (chimney top) at s = 1. */
export function logCabin(x: number, base: number, s: number, o: CabinOpts = {}): string {
  const roof = o.roof ?? '#7FB5D9';
  const rl = darken(roof, 0.36);
  const L = S.woodLine;
  const lit = !!o.lit;
  const glass = lit ? '#FFE69A' : '#CDEBFA';
  let a = dshadow(0, 0, 124, 10, 0.2);
  // chimney (behind the roof)
  a += rect(58, -206, 30, 96, 5, '#D9CDE6', stroke(S.stoneLine, 3.5));
  for (const [cx, cy] of [
    [66, -192],
    [80, -178],
    [66, -164],
    [80, -150],
    [66, -136],
  ])
    a += ellipse(cx, cy, 7, 5, '#EAE2F4', stroke(S.stoneLine, 1.8));
  a += rect(54, -212, 38, 10, 4, '#C9BCDD', stroke(S.stoneLine, 3));
  if (o.smoke !== false) a += steam(72, -228, 1, 3, 0.8);
  // gable (short logs)
  a += path('M-92 -108L0 -168L92 -108Z', S.log, stroke(L, 3.5));
  for (const yy of [-122, -136, -150]) {
    const hw = ((yy + 168) / 60) * 92;
    a += path(`M${n(-hw + 6)} ${yy}H${n(hw - 6)}`, 'none', { ...stroke(L, 2.4), opacity: 0.6 });
  }
  if (o.gableWindow !== false) a += circle(0, -128, 12, glass, stroke(L, 3.5)) + path('M-12 -128H12M0 -140V-116', 'none', stroke(L, 2.4)) + (lit ? softGlow(0, -128, 26, '#FFE69A', 0.8) : '');
  // log walls
  for (let i = 0; i < 7; i++) {
    const y = -16 - i * 14.5;
    const tone = i % 2 ? S.log : lighten(S.log, 0.12);
    a += rect(-92, y, 184, 15, 7, tone, stroke(L, 3));
    a += path(`M-80 ${n(y + 5)}H${-40 + (i % 3) * 10}M${10 + (i % 2) * 20} ${n(y + 9)}H76`, 'none', { ...stroke(L, 1.6), opacity: 0.35 });
    for (const ex of [-96, 96]) a += circle(ex, y + 7.5, 8, '#F2C9A0', stroke(L, 2.6)) + circle(ex, y + 7.5, 3.4, 'none', { ...stroke(L, 1.4), opacity: 0.6 });
  }
  // door + step
  const door = o.door ?? '#E58C72';
  const dl = darken(door, 0.36);
  a += rect(-30, -4, 60, 8, 3, S.wood, stroke(L, 3));
  a += path('M-22 -4V-62Q-22 -76 0 -76Q22 -76 22 -62V-4Z', door, stroke(dl, 3.5));
  a += path('M-8 -70V-6M8 -70V-6', 'none', { ...stroke(dl, 2), opacity: 0.6 });
  a += circle(14, -36, 3.2, S.gold, stroke(S.goldDeep, 1.6));
  // windows
  const shutters = o.shutters ?? '#9ED8A6';
  const win = (cx: number) => {
    let w = '';
    if (lit) w += softGlow(cx, -66, 44, '#FFE69A', 0.9);
    w += rect(cx - 30, -86, 14, 40, 4, shutters, stroke(darken(shutters, 0.38), 2.6)) + rect(cx + 16, -86, 14, 40, 4, shutters, stroke(darken(shutters, 0.38), 2.6));
    w += rect(cx - 18, -86, 36, 40, 4, glass, stroke(L, 3.5)) + path(`M${cx} -86V-46M${cx - 18} -66H${cx + 18}`, 'none', stroke(L, 2.6));
    if (!lit) w += path(`M${cx - 12} -80l8 -0M${cx - 12} -74l4 0`, 'none', { ...stroke('#FFFFFF', 3), opacity: 0.8 });
    if (o.flowers !== false) {
      const fc = o.flowers ?? S.flowers[0];
      w += rect(cx - 24, -46, 48, 12, 4, '#C98E62', stroke(L, 2.6));
      w += blossom(cx - 12, -50, 5, fc) + blossom(cx + 2, -52, 5, S.flowers[1]) + blossom(cx + 14, -50, 5, fc);
    }
    return w;
  };
  a += win(58);
  if ((o.windows ?? 1) > 1) a += win(-58);
  // roof
  a += path('M-126 -98L0 -186L126 -98L112 -88L0 -166L-112 -88Z', roof, stroke(rl, 4));
  a += path('M-104 -102L0 -175L104 -102', 'none', { ...stroke(rl, 2.4), opacity: 0.45, 'stroke-dasharray': '10 8' });
  a += path('M-112 -98L-40 -148', 'none', { ...stroke('#FFFFFF', 3.5), opacity: 0.5 });
  return place(a, x, base, s, !!o.flip);
}

export interface CampfireOpts {
  lit?: boolean;
  /** Number of flames (1–5, default 3). */
  flames?: number;
  /** Number of ring stones (0–12, default 9). */
  stones?: number;
  /** Number of logs (2–4, default 3). */
  logs?: number;
  /** Warm glow behind (default on when lit). */
  glow?: boolean;
  /** Little rising sparks (default true when lit). */
  sparks?: boolean;
  /** Flame colour (outer). */
  color?: string;
}

/** Campfire on (x, base): a ring of stones, crossed logs and flames. ≈ 130 wide × 120 tall at s = 1. */
export function campfire(x: number, base: number, s: number, o: CampfireOpts = {}): string {
  const lit = o.lit !== false;
  const stones = Math.max(0, Math.min(12, o.stones ?? 9));
  const logs = Math.max(2, Math.min(4, o.logs ?? 3));
  const fc = o.color ?? S.fire;
  let a = '';
  if (lit && o.glow !== false) a += circle(0, -40, 110, url('snFireGlow'));
  a += dshadow(0, 0, 64, 9, 0.2);
  const stone = (i: number) => {
    const ang = (i * 360) / stones + 200;
    const [sx, sy] = polar(0, 0, 1, ang);
    const c = i % 2 ? S.stone : '#E6DEF0';
    return ellipse(sx * 56, -8 + sy * 14, 13, 9, c, stroke(S.stoneLine, 3)) + shine(sx * 56 - 4, -11 + sy * 14, 4, 2, -20, 0.6);
  };
  const order = range(stones).sort((p, q) => Math.sin(((p * 360) / stones + 200) * (Math.PI / 180)) - Math.sin(((q * 360) / stones + 200) * (Math.PI / 180)));
  const back = order.filter((i) => Math.sin(((i * 360) / stones + 200) * (Math.PI / 180)) < 0);
  const front = order.filter((i) => Math.sin(((i * 360) / stones + 200) * (Math.PI / 180)) >= 0);
  a += back.map(stone).join('');
  // logs
  const logAng = [-22, 22, -6, 8].slice(0, logs);
  logAng.forEach((ang, i) => {
    const len = i < 2 ? 76 : 60;
    const yy = -12 - (i < 2 ? 0 : 6);
    a += g(rect(-len / 2, -8, len, 16, 8, i % 2 ? S.log : '#CF9268', stroke(S.woodLine, 3)) + ellipse(len / 2 - 2, 0, 6, 7.5, '#F2C9A0', stroke(S.woodLine, 2.2)) + circle(len / 2 - 2, 0, 2.4, 'none', stroke(S.woodLine, 1.2)), { transform: `translate(0 ${yy}) rotate(${ang})` });
  });
  if (lit) {
    const fl = Math.max(1, Math.min(5, o.flames ?? 3));
    const slots: Array<[number, number, number]> = [
      [0, 1, 0],
      [-18, 0.72, -10],
      [18, 0.76, 10],
      [-32, 0.5, -16],
      [32, 0.52, 16],
    ];
    const flame = (fx: number, k: number, rot: number) => {
      const H = 74 * k;
      const W = 22 * Math.max(0.7, k);
      const d = `M0 0C${n(-W)} ${n(-H * 0.12)} ${n(-W * 0.9)} ${n(-H * 0.5)} ${n(-W * 0.2)} ${n(-H * 0.7)}C${n(-W * 0.1)} ${n(-H * 0.82)} ${n(-W * 0.3)} ${n(-H * 0.9)} 0 ${n(-H)}C${n(W * 0.5)} ${n(-H * 0.8)} ${n(W)} ${n(-H * 0.5)} ${n(W * 0.8)} ${n(-H * 0.2)}C${n(W * 0.7)} ${n(-H * 0.05)} ${n(W * 0.3)} 0 0 0Z`;
      const inner = `M0 0C${n(-W * 0.5)} ${n(-H * 0.1)} ${n(-W * 0.5)} ${n(-H * 0.36)} 0 ${n(-H * 0.56)}C${n(W * 0.45)} ${n(-H * 0.36)} ${n(W * 0.5)} ${n(-H * 0.1)} 0 0Z`;
      return g(path(d, fc, stroke(darken(fc, 0.3), 3)) + path(inner, S.fireCore) + ellipse(-W * 0.2, -H * 0.3, W * 0.12, H * 0.08, '#FFFFFF', { opacity: 0.6 }), { transform: `translate(${fx} -14) rotate(${rot})` });
    };
    const slotsUsed = slots.slice(0, fl);
    a += [...slotsUsed].reverse().map(([fx, k, rot]) => flame(fx, k, rot)).join('');
    if (o.sparks !== false) for (const [sx, sy, sr] of [[-26, -96, 3], [20, -110, 2.6], [4, -124, 2.2], [-10, -138, 1.8]] as const) a += circle(sx, sy, sr, S.fireCore, stroke(S.ember, 1.2));
  } else {
    a += path('M0 -20Q-10 -40 0 -56Q10 -72 0 -88', 'none', { ...stroke('#FFFFFF', 6), opacity: 0.6 }) + ellipse(0, -12, 24, 6, '#9F8CB4', { opacity: 0.5 });
  }
  a += front.map(stone).join('');
  return place(a, x, base, s);
}

export type Toast = 'raw' | 'golden' | 'toasty';

/**
 * A toasting stick with 1–3 marshmallows. (x, y) = the held end; the stick points along `rot`
 * degrees (default -35, up and to the right), `len` long. Pass it as `holding` markup in local
 * coordinates, or draw it in the scene.
 */
export function marshmallowStick(x: number, y: number, s: number, o: { count?: number; toast?: Toast; rot?: number; len?: number } = {}): string {
  const len = o.len ?? 110;
  const count = Math.max(1, Math.min(3, o.count ?? 1));
  const toast = o.toast ?? 'golden';
  const [fill, patch, ln] = toast === 'raw' ? ['#FFFFFF', '#F3ECFA', '#C9BCDD'] : toast === 'golden' ? ['#FFE7B0', '#F5B86A', '#C9925E'] : ['#E9A870', '#A86C4C', '#8E5A3C'];
  let a = path(`M0 0L${len} 0`, 'none', stroke(S.woodLine, 7)) + path(`M0 0L${len} 0`, 'none', stroke('#D9A06E', 3.6));
  a += path(`M${len} 0l10 -4M${len} 0l10 4`, 'none', stroke(S.woodLine, 2.6));
  for (let i = 0; i < count; i++) {
    const mx = len - 12 - i * 22;
    a += rect(mx - 10, -12, 20, 24, 8, fill, stroke(ln, 2.6));
    if (toast !== 'raw') a += path(`M${mx - 9} -4Q${mx - 2} -10 ${mx + 6} -6M${mx - 6} 6Q${mx} 2 ${mx + 8} 6`, 'none', { ...stroke(patch, 4), opacity: 0.9 });
    a += ellipse(mx - 4, -6, 3, 2, '#FFFFFF', { opacity: 0.8 });
  }
  return place(a, x, y, s, false, o.rot ?? -35);
}

export interface TentOpts {
  color?: string;
  /** Bottom stripe colour, or false. */
  stripe?: string | false;
  /** Door flap rolled open (default true). */
  open?: boolean;
  /** Warm light inside (night). */
  glow?: boolean;
  /** Pennant on the pole (colour), or false. */
  flag?: string | false;
  flip?: boolean;
}

/** A-frame camping tent on (x, base), door facing us, side panel to the right. ≈ 190 wide × 130 tall at s = 1. */
export function tent(x: number, base: number, s: number, o: TentOpts = {}): string {
  const c = o.color ?? '#FFB0A0';
  const ln = darken(c, 0.36);
  const side = darken(c, 0.12);
  let a = dshadow(10, 0, 100, 9, 0.2);
  // guy lines + pegs
  a += path('M-60 -84L-92 0M84 -88L104 0', 'none', { ...stroke('#B9A7CC', 2) }) + path('M-94 0V-8M102 0V-8', 'none', stroke(S.woodLine, 4));
  // side panel (to the right, receding)
  a += path('M0 -112L70 -104L92 0L56 0Z', side, stroke(ln, 3.5));
  // front triangle
  a += path('M-62 0L0 -112L56 0Z', c, stroke(ln, 4));
  const st = o.stripe === undefined ? '#FFFFFF' : o.stripe;
  if (st) a += path('M-54 -14L49 -14', 'none', { ...stroke(st, 7), opacity: 0.85 }) + path('M58 -14L88 -14', 'none', { ...stroke(st, 6), opacity: 0.7 });
  // door
  const inside = o.glow ? '#FFE69A' : darken(c, 0.45);
  if (o.open !== false) {
    if (o.glow) a += softGlow(-2, -34, 60, '#FFE69A', 0.9);
    a += path('M-30 0L-2 -74L26 0Z', inside, stroke(ln, 3));
    a += path('M-2 -74Q-24 -40 -38 0L-30 0Q-16 -36 -2 -74Z', lighten(c, 0.25), stroke(ln, 2.6)) + path('M-2 -74Q20 -40 34 0L26 0Q12 -36 -2 -74Z', lighten(c, 0.25), stroke(ln, 2.6));
  } else {
    a += path('M-2 -74V0', 'none', stroke(ln, 3)) + path('M-8 -30h12', 'none', stroke(S.gold, 4));
  }
  a += path('M-40 -36L-6 -100', 'none', { ...stroke('#FFFFFF', 4), opacity: 0.5 });
  // pole + pennant
  a += path('M0 -112V-130', 'none', stroke(S.woodLine, 4));
  if (o.flag !== false) {
    const f = o.flag ?? S.brights[1];
    a += path('M0 -130L24 -124L0 -117Z', f, stroke(darken(f, 0.32), 2.4));
  }
  return place(a, x, base, s, !!o.flip);
}

/** Camping lantern standing on (x, base). ≈ 40 wide × 66 tall at s = 1. */
export function campLantern(x: number, base: number, s: number, o: { lit?: boolean; color?: string; glow?: boolean } = {}): string {
  const c = o.color ?? '#7FC8FF';
  const ln = darken(c, 0.38);
  const lit = o.lit !== false;
  let a = '';
  if (lit && o.glow !== false) a += softGlow(0, -30, 54, '#FFE69A', 1);
  a += dshadow(0, 0, 20, 4, 0.2);
  a += path('M-10 -56Q0 -76 10 -56', 'none', stroke(ln, 3.5));
  a += rect(-18, -8, 36, 8, 3, c, stroke(ln, 3));
  a += path('M-14 -8V-46Q-14 -50 -10 -50H10Q14 -50 14 -46V-8Z', lit ? '#FFF1B0' : '#E3F4FB', stroke(ln, 3));
  if (lit) a += path('M0 -18C-6 -24 -4 -32 0 -38C4 -32 6 -24 0 -18Z', S.fire, stroke(darken(S.fire, 0.3), 1.8));
  a += path('M-14 -28H14', 'none', { ...stroke(ln, 2), opacity: 0.4 });
  a += path('M-18 -50L-14 -58H14L18 -50Z', c, stroke(ln, 3));
  a += path('M-9 -44V-14', 'none', { ...stroke('#FFFFFF', 3), opacity: 0.7 });
  return place(a, x, base, s);
}

/* ------------------------------------------------------------------ hats & bandanas (also used by the cast) */

export type HatStyle = 'cowboy' | 'ranger' | 'sun';

/**
 * A hat whose brim centre sits on (cx, y), sized for a head of half-width `hw`
 * (the brim spans ≈ ±1.45·hw). 'cowboy' = dented crown + curled brim, 'ranger' = peaked
 * campaign hat with a flat brim, 'sun' = floppy straw hat with a blossom.
 */
export function hatArt(style: HatStyle, cx: number, y: number, hw: number, color: string, band: string = '#FFFFFF'): string {
  const k = hw / 50;
  const ln = darken(color, 0.36);
  const sw = 3.4 / k;
  let a = '';
  if (style === 'cowboy') {
    a += path('M-33 0C-35 -18 -31 -40 -25 -49Q-14 -55 -6 -53Q0 -48 6 -53Q14 -55 25 -49C31 -40 35 -18 33 0Z', color, stroke(ln, sw));
    a += path('M-14 -50Q-18 -42 -16 -34M14 -50Q18 -42 16 -34', 'none', { ...stroke(ln, sw * 0.7), opacity: 0.4 });
    a += path('M-37 -8Q0 -2 37 -8', 'none', stroke(band, 8)) + path('M-37 -8Q0 -2 37 -8', 'none', { ...stroke(darken(band, 0.3), sw * 0.6), opacity: 0.4, 'stroke-dasharray': '0.1 7' });
    a += path('M-80 -26C-80 -12 -62 4 -32 9Q0 13 32 9C62 4 80 -12 80 -26C70 -12 52 -5 30 -4Q0 -2 -30 -4C-52 -5 -70 -12 -80 -26Z', color, stroke(ln, sw));
    a += path('M-24 -46Q-30 -30 -26 -14', 'none', { ...stroke('#FFFFFF', 5), opacity: 0.5 });
  } else if (style === 'ranger') {
    a += ellipse(0, 2, 78, 14, color, stroke(ln, sw));
    a += path('M-32 0C-33 -24 -24 -46 -10 -56Q0 -60 10 -56C24 -46 33 -24 32 0Z', color, stroke(ln, sw));
    a += path('M0 -58L-6 -34M0 -58L6 -34M-18 -42Q-12 -32 -14 -20M18 -42Q12 -32 14 -20', 'none', { ...stroke(ln, sw * 0.7), opacity: 0.5 });
    a += path('M-34 -6Q0 2 34 -6', 'none', stroke(band, 8));
    a += path('M-60 6Q-30 14 0 14', 'none', { ...stroke('#FFFFFF', 4), opacity: 0.4 });
  } else {
    a += path('M-84 4Q-70 -14 -40 -14H40Q70 -14 84 4Q60 18 30 12Q0 20 -30 12Q-60 18 -84 4Z', color, stroke(ln, sw));
    a += path('M-38 -10C-40 -46 40 -46 38 -10Z', color, stroke(ln, sw));
    a += path('M-38 -14Q0 -6 38 -14', 'none', stroke(band, 9));
    a += blossom(26, -16, 10, S.flowers[0]);
    a += path('M-24 -32Q-12 -40 4 -40', 'none', { ...stroke('#FFFFFF', 5), opacity: 0.5 });
  }
  return g(a, { transform: `translate(${n(cx)} ${n(y)}) scale(${n(k)})` });
}

/** A hat lying or hanging on its own, brim centre at (x, y). ≈ 150 wide × 60 tall at s = 1. */
export function hat(x: number, y: number, s: number, color: string, o: { style?: HatStyle; band?: string; rot?: number; flip?: boolean } = {}): string {
  return place(hatArt(o.style ?? 'cowboy', 0, 0, 50, color, o.band ?? '#FFFFFF'), x, y, s, !!o.flip, o.rot ?? 0);
}

/** Neck bandana for a neck centred on (cx, y) of half-width hw: a band with a knot and a triangle tip, white dots. */
export function bandanaArt(cx: number, y: number, hw: number, color: string, o: { dots?: boolean } = {}): string {
  const ln = darken(color, 0.34);
  const tip = `M${n(cx - hw * 0.62)} ${n(y + 2)}L${n(cx)} ${n(y + hw * 0.95)}L${n(cx + hw * 0.62)} ${n(y + 2)}Z`;
  let a = path(tip, color, stroke(ln, 3));
  a += path(`M${n(cx - hw)} ${n(y - 4)}Q${n(cx)} ${n(y + 10)} ${n(cx + hw)} ${n(y - 4)}L${n(cx + hw)} ${n(y + 5)}Q${n(cx)} ${n(y + 18)} ${n(cx - hw)} ${n(y + 5)}Z`, color, stroke(ln, 3));
  if (o.dots !== false) for (const [dx, dy] of [[-0.3, 0.36], [0.22, 0.42], [0, 0.66], [-0.6, 0.12], [0.6, 0.12]] as const) a += circle(cx + dx * hw, y + dy * hw, Math.max(1.6, hw * 0.06), '#FFFFFF', { opacity: 0.9 });
  a += circle(cx + hw * 0.92, y + 1, Math.max(3, hw * 0.14), color, stroke(ln, 2.4)) + path(`M${n(cx + hw * 0.95)} ${n(y + 3)}l${n(hw * 0.16)} ${n(hw * 0.32)}M${n(cx + hw * 0.98)} ${n(y + 2)}l${n(hw * 0.3)} ${n(hw * 0.16)}`, 'none', stroke(ln, 3)) ;
  return a;
}

/* ------------------------------------------------------------------ sky rides & park structures */

export type BalloonPattern = 'gores' | 'bands' | 'zigzag' | 'dots' | 'hearts';

export interface BalloonOpts {
  color?: string;
  /** Pattern colour. */
  stripe?: string;
  /** How many pattern marks: gores = coloured vertical panels, bands = horizontal bands, zigzag = rows, dots/hearts = count. Default 3. */
  stripes?: number;
  pattern?: BalloonPattern;
  basket?: string;
  /** Who rides in the basket: markup in balloon-local coords, drawn before the basket front. Put a character's ground point at about (0, 100) with s ≈ 0.36 so its head and waving arms show above the rim (y = 80). */
  passenger?: string;
  /** Burner flame under the envelope (default true). */
  flame?: boolean;
  /** Little sandbags hanging off the basket (0–4). */
  sandbags?: number;
  flip?: boolean;
}

/** Envelope meridian at u ∈ [-1, 1] (u = ±1 is the outline). */
function meridian(u: number, rev = false): string {
  const p: Array<[number, number]> = [
    [0, -72],
    [44 * u, -72],
    [66 * u, -40],
    [64 * u, -6],
    [62 * u, 22],
    [40 * u, 42],
    [18 * u, 58],
  ];
  if (rev) {
    const q = [...p].reverse();
    return `L${n(q[0][0])} ${n(q[0][1])}C${n(q[1][0])} ${n(q[1][1])} ${n(q[2][0])} ${n(q[2][1])} ${n(q[3][0])} ${n(q[3][1])}C${n(q[4][0])} ${n(q[4][1])} ${n(q[5][0])} ${n(q[5][1])} ${n(q[6][0])} ${n(q[6][1])}`;
  }
  return `M${n(p[0][0])} ${n(p[0][1])}C${n(p[1][0])} ${n(p[1][1])} ${n(p[2][0])} ${n(p[2][1])} ${n(p[3][0])} ${n(p[3][1])}C${n(p[4][0])} ${n(p[4][1])} ${n(p[5][0])} ${n(p[5][1])} ${n(p[6][0])} ${n(p[6][1])}`;
}

/** Slots for dot/heart balloon patterns (local). */
const BALLOON_MARKS: Array<[number, number]> = [
  [0, -36],
  [-34, -16],
  [34, -16],
  [0, 4],
  [-28, 24],
  [28, 24],
  [-44, -40],
  [44, -40],
  [0, 32],
];

/**
 * Hot-air balloon centred on its envelope at (x, y). Envelope ≈ 130 wide × 130 tall, basket below;
 * total ≈ 130 × 190 (y − 72 … y + 118) at s = 1.
 */
export function hotAirBalloon(x: number, y: number, s: number, o: BalloonOpts = {}): string {
  const c = o.color ?? '#FF9FB4';
  const ln = darken(c, 0.36);
  const st = o.stripe ?? '#FFE38A';
  const k = Math.max(0, Math.min(9, o.stripes ?? 3));
  const pattern = o.pattern ?? 'gores';
  const outline = `M0 -72C44 -72 66 -40 64 -6C62 22 40 42 18 58L-18 58C-40 42 -62 22 -64 -6C-66 -40 -44 -72 0 -72Z`;
  const id = cid('B', x, y, s * 100);
  let marks = '';
  if (pattern === 'gores' && k > 0) {
    const total = 2 * k + 1;
    for (let i = 1; i < total; i += 2) {
      const u0 = Math.sin(-Math.PI / 2 + (i / total) * Math.PI);
      const u1 = Math.sin(-Math.PI / 2 + ((i + 1) / total) * Math.PI);
      marks += path(`${meridian(u0)}${meridian(u1, true)}Z`, st);
    }
  } else if (pattern === 'bands') {
    for (let i = 0; i < k; i++) {
      const yy = -54 + ((i + 0.5) * 108) / k;
      marks += path(`M-80 ${n(yy)}Q0 ${n(yy + 10)} 80 ${n(yy)}`, 'none', stroke(st, Math.max(7, 40 / Math.max(1, k))));
    }
  } else if (pattern === 'zigzag') {
    for (let i = 0; i < k; i++) {
      const yy = -30 + i * 26 - (k - 1) * 8;
      let d = `M-70 ${n(yy)}`;
      for (let j = 0; j < 9; j++) d += `L${n(-70 + (j + 0.5) * 15.5)} ${n(yy + (j % 2 ? -10 : 10))}`;
      marks += path(d, 'none', stroke(st, 7));
    }
  } else if (pattern === 'dots') {
    BALLOON_MARKS.slice(0, k).forEach(([mx, my]) => (marks += circle(mx, my, 9, st, stroke(darken(st, 0.25), 2))));
  } else if (pattern === 'hearts') {
    BALLOON_MARKS.slice(0, k).forEach(([mx, my]) => (marks += heart(mx, my, 11, st, stroke(darken(st, 0.25), 2))));
  }
  let a = '';
  // ropes
  a += path('M-18 58L-24 86M18 58L24 86M-6 58L-8 86M6 58L8 86', 'none', stroke(S.woodLine, 2.2));
  if (o.flame !== false) a += path('M0 76C-6 70 -5 62 0 56C5 62 6 70 0 76Z', S.fire, stroke(darken(S.fire, 0.3), 1.6)) + circle(0, 70, 2.4, S.fireCore);
  if (o.passenger) a += o.passenger;
  // basket
  const bc = o.basket ?? S.wood;
  const bl = darken(bc, 0.4);
  a += path('M-28 84H28L24 114Q0 119 -24 114Z', bc, stroke(bl, 3));
  a += path('M-27 95H27M-25 105H25M-13 84L-12 116M0 84V117M13 84L12 116', 'none', { ...stroke(bl, 1.6), opacity: 0.55 });
  a += rect(-31, 79, 62, 9, 4.5, lighten(bc, 0.1), stroke(bl, 3));
  const bags = Math.max(0, Math.min(4, o.sandbags ?? 0));
  for (let i = 0; i < bags; i++) {
    const bx = (i % 2 ? 1 : -1) * (33 + Math.floor(i / 2) * 7);
    a += path(`M${bx} 86V${92 + Math.floor(i / 2) * 6}`, 'none', stroke(bl, 1.6)) + ellipse(bx, 98 + Math.floor(i / 2) * 6, 5, 6.5, '#F0D9B5', stroke(darken('#F0D9B5', 0.36), 2));
  }
  // envelope
  a += path(outline, c);
  a += `<clipPath id="${id}"><path d="${outline}"/></clipPath>` + g(marks, { 'clip-path': url(id) });
  a += path('M-58 18Q0 34 58 18', 'none', { ...stroke(ln, 2.4), opacity: 0.35 });
  a += path(outline, 'none', stroke(ln, 4));
  a += rect(-20, 54, 40, 9, 4, darken(c, 0.12), stroke(ln, 3));
  a += shine(-30, -40, 10, 20, 30, 0.5);
  return place(a, x, y, s, !!o.flip);
}

/** Fire-lookout tower on (x, base): timber legs with cross braces, a glass cabin and a peaked roof. ≈ 160 wide × 310 tall at s = 1. */
export function lookoutTower(x: number, base: number, s: number, o: { roof?: string; cabin?: string; lit?: boolean; flag?: string | false; stairs?: boolean; flip?: boolean } = {}): string {
  const W = S.wood;
  const L = S.woodLine;
  const roof = o.roof ?? '#E58C72';
  const cabin = o.cabin ?? '#FFE2C4';
  let a = dshadow(0, 0, 78, 9, 0.2);
  // back legs
  a += path('M-38 0L-24 -196M38 0L24 -196', 'none', stroke(darken(W, 0.25), 9));
  // braces
  const lvl = [-48, -100, -150];
  for (const yy of lvl) {
    const hw = 58 - ((-yy) / 196) * 24;
    const hw2 = 58 - ((-yy + 48) / 196) * 24;
    a += path(`M${n(-hw)} ${yy}L${n(hw2)} ${yy - 48}M${n(hw)} ${yy}L${n(-hw2)} ${yy - 48}`, 'none', stroke(L, 7)) + path(`M${n(-hw)} ${yy}L${n(hw2)} ${yy - 48}M${n(hw)} ${yy}L${n(-hw2)} ${yy - 48}`, 'none', stroke(lighten(W, 0.1), 3.5));
    a += path(`M${n(-hw)} ${yy}H${n(hw)}`, 'none', stroke(L, 8)) + path(`M${n(-hw)} ${yy}H${n(hw)}`, 'none', stroke(W, 4));
  }
  if (o.stairs) {
    let st = '';
    for (let i = 0; i < 8; i++) st += `M${i % 2 ? -12 : 12} ${-10 - i * 24}L${i % 2 ? 12 : -12} ${-30 - i * 24}`;
    a += path(st, 'none', stroke(L, 6)) + path(st, 'none', stroke('#F2C9A0', 2.6));
  }
  // front legs
  a += path('M-58 0L-34 -200M58 0L34 -200', 'none', stroke(L, 13)) + path('M-58 0L-34 -200M58 0L34 -200', 'none', stroke(W, 8));
  a += rect(-66, -6, 16, 8, 3, S.stone, stroke(S.stoneLine, 2.4)) + rect(50, -6, 16, 8, 3, S.stone, stroke(S.stoneLine, 2.4));
  // deck + railing
  a += rect(-70, -206, 140, 12, 4, W, stroke(L, 3.5));
  // cabin
  a += rect(-54, -262, 108, 58, 4, cabin, stroke(darken(cabin, 0.4), 3.5));
  const glass = o.lit ? '#FFE69A' : '#CDEBFA';
  if (o.lit) a += softGlow(0, -238, 70, '#FFE69A', 0.9);
  a += rect(-46, -256, 92, 30, 3, glass, stroke(L, 3));
  a += path('M-23 -256V-226M0 -256V-226M23 -256V-226', 'none', stroke(L, 2.6));
  if (!o.lit) a += path('M-40 -250l10 -0M-40 -244l5 0', 'none', { ...stroke('#FFFFFF', 3), opacity: 0.8 });
  a += path('M-70 -222H70M-70 -206V-230M-35 -206V-230M0 -206V-230M35 -206V-230M70 -206V-230', 'none', stroke(L, 6)) + path('M-70 -222H70M-70 -206V-230M-35 -206V-230M0 -206V-230M35 -206V-230M70 -206V-230', 'none', stroke(W, 2.6));
  // roof + flag
  if (o.flag !== false) {
    const f = o.flag ?? S.brights[4];
    a += path('M0 -300V-332', 'none', stroke(L, 3.5)) + path('M0 -332L28 -324L0 -315Z', f, stroke(darken(f, 0.32), 2.4));
  }
  a += path('M-76 -258L0 -302L76 -258Q70 -252 64 -256L0 -290L-64 -256Q-70 -252 -76 -258Z', roof, stroke(darken(roof, 0.36), 3.5));
  a += path('M-64 -256L0 -290L64 -256Z', roof, stroke(darken(roof, 0.36), 3)) + path('M-46 -262L-4 -286', 'none', { ...stroke('#FFFFFF', 3.5), opacity: 0.5 });
  return place(a, x, base, s, !!o.flip);
}

/** A point on a rope bridge's plank walk at t ∈ [0, 1] (to stand characters on it). */
export function bridgePoint(x0: number, y0: number, x1: number, y1: number, sag: number, t: number): [number, number] {
  return [x0 + (x1 - x0) * t, y0 + (y1 - y0) * t + sag * 4 * t * (1 - t)];
}

/** Rope bridge from (x0, y0) to (x1, y1) (walkway ends), sagging by `sag`, with `planks` planks and post at each end. */
export function ropeBridge(x0: number, y0: number, x1: number, y1: number, o: { sag?: number; planks?: number; rope?: string; plank?: string; posts?: boolean; rail?: number } = {}): string {
  const sag = o.sag ?? 40;
  const k = Math.max(4, Math.min(30, o.planks ?? 12));
  const rope = o.rope ?? '#E9CFA4';
  const rl = darken(rope, 0.42);
  const plank = o.plank ?? S.wood;
  const pl = darken(plank, 0.42);
  const rail = o.rail ?? 46;
  const pt = (t: number, dy = 0) => {
    const [px, py] = bridgePoint(x0, y0, x1, y1, sag, t);
    return [px, py + dy] as [number, number];
  };
  const curve = (dy: number) => {
    const [mx, my] = [(x0 + x1) / 2, (y0 + y1) / 2 + sag * 2 + dy];
    return `M${n(x0)} ${n(y0 + dy)}Q${n(mx)} ${n(my)} ${n(x1)} ${n(y1 + dy)}`;
  };
  let s = '';
  // back handrail + verticals
  const railC = (dy: number) => {
    const [mx, my] = [(x0 + x1) / 2, (y0 + y1) / 2 + sag * 1.2 + dy];
    return `M${n(x0)} ${n(y0 + dy)}Q${n(mx)} ${n(my)} ${n(x1)} ${n(y1 + dy)}`;
  };
  s += path(railC(-rail - 6), 'none', stroke(rl, 5)) + path(railC(-rail - 6), 'none', stroke(rope, 2.4));
  s += path(curve(0), 'none', stroke(rl, 5));
  // planks
  for (let i = 0; i < k; i++) {
    const t = (i + 0.5) / k;
    const [px, py] = pt(t);
    const [qx, qy] = pt(t + 0.01);
    const ang = (Math.atan2(qy - py, qx - px) * 180) / Math.PI;
    const pw = (Math.hypot(x1 - x0, y1 - y0) / k) * 0.78;
    s += g(rect(-pw / 2, -5, pw, 12, 3, i % 2 ? plank : lighten(plank, 0.1), stroke(pl, 2.6)), { transform: `translate(${n(px)} ${n(py)}) rotate(${n(ang)})` });
  }
  s += path(curve(8), 'none', stroke(rl, 4)) + path(curve(8), 'none', stroke(rope, 1.8));
  // front handrail with hangers
  let hang = '';
  for (let i = 1; i < k; i += 2) {
    const t = i / k;
    const [px, py] = pt(t);
    const ry = y0 + (y1 - y0) * t + 2.4 * sag * t * (1 - t) - rail;
    hang += `M${n(px)} ${n(py)}L${n(px)} ${n(ry)}`;
  }
  s += path(hang, 'none', stroke(rl, 3.2)) + path(hang, 'none', stroke(rope, 1.4));
  s += path(railC(-rail), 'none', stroke(rl, 6)) + path(railC(-rail), 'none', stroke(rope, 3));
  if (o.posts !== false) {
    for (const [px, py] of [
      [x0, y0],
      [x1, y1],
    ])
      s += rect(px - 7, py - rail - 16, 14, rail + 34, 5, S.wood, stroke(S.woodLine, 3)) + ellipse(px, py - rail - 16, 7, 3, '#F2C9A0', stroke(S.woodLine, 2)) + circle(px, py - rail, 5, rope, stroke(rl, 2));
  }
  return s;
}

export interface WagonOpts {
  /** Canvas bonnet colour. */
  cover?: string;
  /** Wagon box colour. */
  wood?: string;
  wheel?: string;
  /** Spokes per wheel (4–12, default 8). */
  spokes?: number;
  /** Colours of square patches sewn on the canvas (count = length, max 4). */
  patches?: string[];
  /** Hanging lantern at the back (lit colour), or false. */
  lantern?: boolean;
  flip?: boolean;
}

/** Covered wagon on (x, base), facing right (shaft out front). ≈ 290 wide × 175 tall at s = 1. */
export function coveredWagon(x: number, base: number, s: number, o: WagonOpts = {}): string {
  const cover = o.cover ?? S.canvas;
  const cl = darken(cover === S.canvas ? '#E9D3B6' : cover, 0.36);
  const wood = o.wood ?? '#7FB5D9';
  const wl = darken(wood, 0.4);
  const wheel = o.wheel ?? '#E58C72';
  const whl = darken(wheel, 0.38);
  const spokes = Math.max(4, Math.min(12, o.spokes ?? 8));
  let a = dshadow(10, 0, 140, 10, 0.2);
  // shaft
  a += path('M96 -48L168 -36', 'none', stroke(S.woodLine, 9)) + path('M96 -48L168 -36', 'none', stroke(S.wood, 4.5)) + circle(170, -36, 5, S.wood, stroke(S.woodLine, 2.4));
  // bonnet
  const bon = 'M-108 -86C-120 -110 -110 -152 -86 -162C-40 -176 40 -176 86 -162C110 -152 120 -110 108 -86Z';
  a += path(bon, cover === S.canvas ? url('snCanvas') : cover, stroke(cl, 4));
  a += path('M-60 -168Q-66 -128 -62 -90M0 -174V-90M60 -168Q66 -128 62 -90', 'none', { ...stroke(cl, 2.6), opacity: 0.45 });
  a += ellipse(106, -122, 10, 34, darken(cover, 0.45), stroke(cl, 3));
  a += path('M-92 -150Q-60 -166 -20 -168', 'none', { ...stroke('#FFFFFF', 5), opacity: 0.6 });
  (o.patches ?? []).slice(0, 4).forEach((pc, i) => {
    const [px, py] = [[-34, -130], [36, -142], [-76, -112], [70, -110]][i];
    a += g(rect(-10, -10, 20, 20, 3, pc, stroke(darken(pc, 0.34), 2.4)) + rect(-6, -6, 12, 12, 2, 'none', { ...stroke('#FFFFFF', 1.4), 'stroke-dasharray': '2 2.4' }), { transform: `translate(${px} ${py}) rotate(${i % 2 ? 8 : -6})` });
  });
  // box
  a += path('M-112 -90H112L104 -46H-104Z', wood, stroke(wl, 4));
  a += path('M-108 -74H108M-106 -60H106', 'none', { ...stroke(wl, 2.2), opacity: 0.5 });
  a += path('M-100 -86H60', 'none', { ...stroke('#FFFFFF', 3), opacity: 0.4 });
  if (o.lantern) a += path('M-112 -84V-70', 'none', stroke(S.woodLine, 2.4)) + campLantern(-112, -42, 0.42, { lit: true });
  // wheels
  const wheelArt = (cx: number, cy: number, r: number) => {
    let w = circle(cx, cy, r, 'none', stroke(whl, 11)) + circle(cx, cy, r, 'none', stroke(wheel, 6));
    let sp = '';
    for (let i = 0; i < spokes; i++) {
      const [ex, ey] = polar(cx, cy, r - 3, (i * 360) / spokes + 8);
      sp += `M${n(cx)} ${n(cy)}L${n(ex)} ${n(ey)}`;
    }
    w += path(sp, 'none', stroke(whl, 5.5)) + path(sp, 'none', stroke(lighten(wheel, 0.25), 2.4));
    w += circle(cx, cy, r * 0.2, wheel, stroke(whl, 3)) + circle(cx - r * 0.06, cy - r * 0.06, r * 0.06, '#FFFFFF', { opacity: 0.8 });
    return w;
  };
  a += wheelArt(-66, -40, 40) + wheelArt(70, -32, 32);
  return place(a, x, base, s, !!o.flip);
}

export type SignSymbol = 'tent' | 'fish' | 'mountain' | 'paw' | 'fire' | 'drop' | 'tree' | 'cactus' | 'sun' | 'star' | 'heart' | 'balloon' | 'cabin';

/** A small picture symbol (no text) centred on (x, y), about 2·r wide. Used on trail signs, maps and badges. */
export function signSymbol(kind: SignSymbol, x: number, y: number, r: number, color = '#6E4A4E'): string {
  const k = r / 14;
  const st = { ...stroke(color, 2.6 / k) };
  let a = '';
  switch (kind) {
    case 'tent':
      a = path('M-13 10L0 -12L13 10Z', color) + path('M-3 10L0 2L3 10Z', '#FFF6E6');
      break;
    case 'fish':
      a = path('M-12 0C-6 -9 6 -9 10 0C6 9 -6 9 -12 0ZM8 0L15 -7V7Z', color) + circle(-5, -2, 1.8, '#FFF6E6');
      break;
    case 'mountain':
      a = path('M-14 10L-4 -8L2 2L6 -4L14 10Z', color) + path('M-4 -8L-7 -2H-1Z', '#FFF6E6');
      break;
    case 'paw':
      a = ellipse(0, 4, 6.5, 5.5, color) + circle(-8, -3, 3, color) + circle(-3, -8, 3, color) + circle(3, -8, 3, color) + circle(8, -3, 3, color);
      break;
    case 'fire':
      a = path('M0 11C-9 9 -10 0 -5 -5C-4 0 -2 1 -1 -2C-2 -7 1 -11 4 -13C3 -7 10 -4 9 4C8 8 4 11 0 11Z', color);
      break;
    case 'drop':
      a = path('M0 -13C5 -5 10 0 10 5C10 10 5 13 0 13C-5 13 -10 10 -10 5C-10 0 -5 -5 0 -13Z', color) + circle(-4, 4, 2, '#FFF6E6');
      break;
    case 'tree':
      a = path('M0 -13L10 4H-10Z', color) + rect(-2, 3, 4, 9, 1, color);
      break;
    case 'cactus':
      a = path('M0 12V-10M0 2H-7V-6M0 -2H7V-9', 'none', { ...stroke(color, 5.5 / k) });
      break;
    case 'sun':
      a = circle(0, 0, 6, color) + path(range(8).map((i) => { const [ax, ay] = polar(0, 0, 9, i * 45); const [bx, by] = polar(0, 0, 13, i * 45); return `M${n(ax)} ${n(ay)}L${n(bx)} ${n(by)}`; }).join(''), 'none', st);
      break;
    case 'star':
      a = star(0, 0, 13, color, { outline: color, width: 2 / k });
      break;
    case 'heart':
      a = heart(0, 1, 12, color);
      break;
    case 'balloon':
      a = ellipse(0, -4, 8, 9, color) + path('M-3 6H3L2 12H-2Z', color) + path('M-4 4L-2 8M4 4L2 8', 'none', { ...stroke(color, 1.4 / k) });
      break;
    case 'cabin':
      a = path('M-12 0L0 -11L12 0Z', color) + rect(-9, -1, 18, 12, 1, color) + rect(-2.5, 4, 5, 7, 1, '#FFF6E6');
      break;
  }
  return g(a, { transform: `translate(${n(x)} ${n(y)}) scale(${n(k)})` });
}

export interface SignBoard {
  symbol: SignSymbol;
  /** 1 = arrow points right, -1 = left. */
  dir?: 1 | -1;
  color?: string;
  /** Symbol colour. */
  ink?: string;
}

/** Wooden trail sign on (x, base) with 1–3 arrow boards, each showing a picture symbol (no words). ≈ 150 wide × 170 tall at s = 1. */
export function trailSign(x: number, base: number, s: number, o: { boards?: SignBoard[]; post?: string } = {}): string {
  const post = o.post ?? S.wood;
  const pl = darken(post, 0.42);
  const boards = (o.boards ?? [{ symbol: 'tent', dir: 1 }, { symbol: 'fish', dir: -1 }]).slice(0, 3);
  let a = dshadow(0, 0, 26, 5, 0.2);
  a += rect(-8, -164, 16, 168, 5, post, stroke(pl, 3.5)) + path('M-3 -150V-10', 'none', { ...stroke('#FFFFFF', 2.6), opacity: 0.45 });
  a += ellipse(0, -164, 8, 3.5, lighten(post, 0.3), stroke(pl, 2.4));
  a += grassTuft(-14, 2, 0.7) + grassTuft(16, 2, 0.6);
  boards.forEach((b, i) => {
    const dir = b.dir ?? (i % 2 ? -1 : 1);
    const c = b.color ?? ['#F2C08E', '#EDB384', '#F6CB9C'][i % 3];
    const cl = darken(c, 0.42);
    const yy = -140 + i * 40;
    const d = 'M-58 -15H44L62 0L44 15H-58Q-62 15 -62 11V-11Q-62 -15 -58 -15Z';
    let board = path(d, c, stroke(cl, 3.5)) + path('M-52 -6H36M-52 6H30', 'none', { ...stroke(cl, 1.6), opacity: 0.3 }) + circle(-50, 0, 2.4, cl) + circle(36, 0, 2.4, cl);
    board += g(signSymbol(b.symbol, 0, 0, 11, b.ink ?? '#7A4E50'), { transform: dir === -1 ? 'scale(-1 1)' : '' });
    a += g(board, { transform: `translate(${dir * 4} ${yy}) scale(${dir} 1)` });
  });
  return place(a, x, base, s);
}

/** Split-rail ranch fence from x0 to x1 on `base`, with `posts` posts and 2–3 rails. */
export function railFence(x0: number, x1: number, base: number, o: { posts?: number; rails?: number; h?: number; color?: string } = {}): string {
  const c = o.color ?? S.wood;
  const ln = darken(c, 0.42);
  const k = Math.max(2, o.posts ?? 4);
  const h = o.h ?? 60;
  const rails = Math.max(1, Math.min(3, o.rails ?? 2));
  let s = '';
  const xs = range(k).map((i) => x0 + ((x1 - x0) * i) / (k - 1));
  for (let r = 0; r < rails; r++) {
    const yy = base - h * (0.3 + r * (0.5 / Math.max(1, rails - 1 || 1)));
    s += path(`M${n(x0 - 10)} ${n(yy)}L${n(x1 + 10)} ${n(yy + 2)}`, 'none', stroke(ln, 12)) + path(`M${n(x0 - 10)} ${n(yy)}L${n(x1 + 10)} ${n(yy + 2)}`, 'none', stroke(r % 2 ? c : lighten(c, 0.1), 7));
  }
  for (const px of xs) s += dshadow(px, base, 12, 3, 0.18) + rect(px - 7, base - h - 4, 14, h + 6, 5, c, stroke(ln, 3)) + ellipse(px, base - h - 3, 6, 2.6, lighten(c, 0.3), stroke(ln, 1.8));
  return s;
}

/** Ranch wind pump on (x, base): lattice tower `h` tall with a wheel of `blades` blades and a tail vane. */
export function windPump(x: number, base: number, h: number, o: { blades?: number; color?: string; tail?: string; tower?: string; flip?: boolean } = {}): string {
  const c = o.color ?? '#FFFFFF';
  const cl = darken(c === '#FFFFFF' ? '#D8D0EA' : c, 0.38);
  const tw = o.tower ?? '#C9BCDD';
  const tl = darken(tw, 0.38);
  const tail = o.tail ?? S.brights[0];
  const k = Math.max(6, Math.min(18, o.blades ?? 12));
  const top = -h;
  let a = dshadow(0, 0, h * 0.2, 6, 0.18);
  const lat = `M${n(-h * 0.16)} 0L-6 ${n(top + 10)}M${n(h * 0.16)} 0L6 ${n(top + 10)}`;
  let cross = '';
  for (let i = 0; i < 4; i++) {
    const y0 = (top * i) / 4;
    const y1 = (top * (i + 1)) / 4;
    const w0 = h * 0.16 - (h * 0.16 - 6) * (i / 4);
    const w1 = h * 0.16 - (h * 0.16 - 6) * ((i + 1) / 4);
    cross += `M${n(-w0)} ${n(y0)}L${n(w1)} ${n(y1)}M${n(w0)} ${n(y0)}L${n(-w1)} ${n(y1)}M${n(-w1)} ${n(y1)}H${n(w1)}`;
  }
  a += path(cross, 'none', stroke(tl, 4)) + path(cross, 'none', stroke(tw, 1.8));
  a += path(lat, 'none', stroke(tl, 7)) + path(lat, 'none', stroke(tw, 3.5));
  // tail vane
  a += path(`M0 ${n(top)}L-62 ${n(top)}`, 'none', stroke(tl, 4)) + path(`M-46 ${n(top - 5)}Q-62 ${n(top - 8)} -70 ${n(top - 24)}Q-88 ${n(top - 26)} -90 ${n(top - 12)}V${n(top + 12)}Q-88 ${n(top + 24)} -70 ${n(top + 20)}Q-62 ${n(top + 6)} -46 ${n(top + 5)}Z`, tail, stroke(darken(tail, 0.34), 3)) + path(`M-84 ${n(top - 10)}V${n(top + 10)}`, 'none', { ...stroke('#FFFFFF', 3), opacity: 0.6 });
  // wheel
  const R = Math.max(30, h * 0.26);
  let bl = '';
  for (let i = 0; i < k; i++) {
    const ang = (i * 360) / k;
    const [ax, ay] = polar(0, top, R * 0.3, ang - 7);
    const [bx, by] = polar(0, top, R, ang - 9);
    const [cx, cy] = polar(0, top, R, ang + 9);
    const [dx, dy] = polar(0, top, R * 0.3, ang + 7);
    bl += path(`M${n(ax)} ${n(ay)}L${n(bx)} ${n(by)}L${n(cx)} ${n(cy)}L${n(dx)} ${n(dy)}Z`, i % 2 ? c : lighten(tail, 0.6), stroke(cl, 2.2));
  }
  a += bl + circle(0, top, R, 'none', stroke(cl, 2.4)) + circle(0, top, R * 0.62, 'none', { ...stroke(cl, 1.8), opacity: 0.6 });
  a += circle(0, top, R * 0.16, tail, stroke(darken(tail, 0.34), 2.6));
  return place(a, x, base, 1, !!o.flip);
}

/* ------------------------------------------------------------------ small held things */

/** Hiking backpack centred on (x, y). ≈ 50 × 60 at s = 1. */
export function backpack(x: number, y: number, s: number, color: string = S.brights[2], o: { pocket?: string; roll?: string | false } = {}): string {
  const ln = darken(color, 0.38);
  const pocket = o.pocket ?? lighten(color, 0.3);
  let a = path('M-14 -30Q-14 -38 0 -38Q14 -38 14 -30', 'none', stroke(ln, 4));
  a += path('M-22 -24Q-24 -32 -14 -32H14Q24 -32 22 -24L24 24Q24 30 18 30H-18Q-24 30 -24 24Z', color, stroke(ln, 3.5));
  a += path('M-22 -14Q0 -4 22 -14V-24Q0 -14 -22 -24Z', darken(color, 0.1), stroke(ln, 2.6));
  a += rect(-14, 2, 28, 20, 6, pocket, stroke(ln, 2.6)) + rect(-2, -10, 4, 10, 2, S.gold, stroke(S.goldDeep, 1.4));
  if (o.roll !== false) a += rect(-20, 28, 40, 12, 6, o.roll ?? '#B79BFF', stroke(darken(o.roll ?? '#B79BFF', 0.36), 2.6));
  a += shine(-14, -18, 3, 6, 10, 0.5);
  return place(a, x, y, s);
}

/** Water canteen with a strap, centred on (x, y). ≈ 40 wide at s = 1. */
export function canteen(x: number, y: number, s: number, color: string = '#7FC8FF'): string {
  const ln = darken(color, 0.38);
  const a =
    path('M-18 -8Q-30 -40 0 -40Q30 -40 18 -8', 'none', stroke('#C98E62', 3.5)) +
    circle(0, 0, 18, color, stroke(ln, 3.5)) +
    circle(0, 0, 11, 'none', { ...stroke(lighten(color, 0.4), 3), opacity: 0.8 }) +
    rect(-5, -24, 10, 8, 2, S.wood, stroke(S.woodLine, 2.4)) +
    shine(-7, -7, 4, 3, -30, 0.6);
  return place(a, x, y, s);
}

/** Binoculars centred on (x, y). ≈ 46 wide at s = 1. */
export function binoculars(x: number, y: number, s: number, color: string = '#8C7FB8'): string {
  const ln = darken(color, 0.4);
  let a = rect(-6, -10, 12, 12, 3, color, stroke(ln, 2.6));
  for (const sx of [-1, 1]) a += rect(sx * 13 - 9, -14, 18, 28, 6, color, stroke(ln, 3)) + ellipse(sx * 13, 14, 9, 4, '#CDEBFA', stroke(ln, 2.4)) + path(`M${sx * 13 - 5} -8V6`, 'none', { ...stroke('#FFFFFF', 2.4), opacity: 0.5 });
  return place(a, x, y, s);
}

/** Rafting paddle, centred on its shaft middle (x, y), rotated `rot` degrees (0 = blade down). ≈ 110 long at s = 1. */
export function paddle(x: number, y: number, s: number, color: string = S.brights[1], rot = 0): string {
  const ln = darken(color, 0.38);
  const a =
    path('M0 -52V30', 'none', stroke(S.woodLine, 7)) +
    path('M0 -52V30', 'none', stroke(S.wood, 3.6)) +
    rect(-9, -58, 18, 7, 3.5, color, stroke(ln, 2.4)) +
    path('M-10 28Q-12 48 0 56Q12 48 10 28Z', color, stroke(ln, 3)) +
    path('M-4 34V48', 'none', { ...stroke('#FFFFFF', 2.4), opacity: 0.6 });
  return place(a, x, y, s, false, rot);
}

/** Folded trail map centred on (x, y) with a dotted route, a tent and a star (no words). ≈ 70 × 50 at s = 1. */
export function trailMap(x: number, y: number, s: number, o: { color?: string; route?: string } = {}): string {
  const c = o.color ?? '#FFF6DE';
  const ln = darken('#F0D9B5', 0.36);
  let a = path('M-34 -22L-12 -26L12 -22L34 -26V22L12 26L-12 22L-34 26Z', c, stroke(ln, 3));
  a += path('M-12 -26V22M12 -22V26', 'none', { ...stroke(ln, 1.8), opacity: 0.5 });
  a += path('M-28 14Q-14 -4 -2 6T26 -14', 'none', { ...stroke(o.route ?? '#E86F7E', 2.6), 'stroke-dasharray': '3 4' });
  a += path('M-6 -16Q4 -10 2 0', 'none', { ...stroke('#7FC8FF', 4), opacity: 0.8 });
  a += signSymbol('tent', -26, 10, 5, '#7FB5D9') + star(26, -14, 6, S.gold, { outline: S.goldDeep, width: 1.6 });
  return place(a, x, y, s);
}
