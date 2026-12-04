/**
 * Mount Fuji — scenery & props.
 *
 * Stepping into the Mount Fuji postcard: the perfect periwinkle cone with its snowy cap (snow
 * tongues running down the gullies, an optional fluffy "cloud hat"), its mirror image in a
 * calm lake, a five-storey pagoda-style tower in soft silhouette, cherry blossom branches,
 * rowing boats, stripy pink moss-phlox flower fields, a sleek generic fast train gliding along
 * an embankment, carp streamers, a hot-air balloon, pinwheels, heart- or star-shaped flower beds,
 * and a summer night festival with snack stalls (shaved ice, candy floss,
 * candy apples, fish-shaped cakes, dango), round fans, glass wind chimes, lanterns and fireworks
 * mirrored in the lake.
 *
 * Same rules as every Little Wonder world: soft pastels, plum-tinted outlines (`darken()` of
 * the fill), light from the upper left, every function returns SVG markup drawn around an anchor
 * (usually the ground or waterline point) and every bit a level may want to change is a
 * parameter. Include `fujiDefs()` once per picture (it already includes Lantern Valley's
 * `valleyDefs()`, so the valley's blossom trees, lanterns, fireworks and cast can be used too).
 * No text, no torii gates, no shrines and no religious symbols: the tower is plain architecture.
 */
import { P, circle, darken, defs, ellipse, g, lighten, linear, mix, n, path, polar, radial, range, rect, rng, scatter, shine, sparkle, stroke, url } from '../../art/kit.ts';
import { V, blossom, firework, petal, place, softGlow, valleyDefs, vshadow } from '../lantern-valley/props.ts';
import type { Box, FireworkStyle, Pt, Time } from '../lantern-valley/props.ts';

export { place, softGlow, vshadow, sparkle, P };
export type { Box, Pt, Time };

/* ------------------------------------------------------------------ palette */

/** Mount Fuji tones: periwinkle mountain, blue lake, phlox pinks and warm festival colours. */
export const F = {
  fuji: '#9DB6F2',
  fujiDeep: '#7F98E0',
  fujiLine: '#6177C2',
  snow: '#FFFFFF',
  snowLine: '#AEB9E8',
  lake: '#AEE0F7',
  lakeDeep: '#86C6EC',
  lakeLine: '#5BA3D6',
  forest: '#8FCFA8',
  forestDeep: '#6DB78F',
  forestLine: '#4C9473',
  /** The tower: soft vermilion walls, slate-lilac roofs. */
  tower: '#F6A193',
  towerLine: '#C46F6C',
  towerRoof: '#8A8FCB',
  towerRoofLine: '#5A5E9C',
  wood: '#E6B98E',
  woodDeep: '#BF875F',
  woodLine: '#8E5D45',
  straw: '#F4D9A0',
  strawLine: '#C49A5E',
  train: '#FFFFFF',
  trainShade: '#E3E7F5',
  trainLine: '#8189B8',
  glass: '#6F80C4',
  rail: '#A9A3C9',
  /** Moss-phlox field colours: pink, magenta, lilac, white, blush. */
  phlox: ['#FF9EC8', '#EE7DB6', '#C9A6FF', '#FFFFFF', '#FFC6DF'] as string[],
  /** Bright pastel accents that stay distinct at a glance (boats, carp, stalls…). */
  brights: ['#FF8FA6', '#FFB35C', '#7FC8FF', '#A98BFF', '#6FD6A4', '#FFD45C'] as string[],
  red: '#F47C86',
  redDeep: '#D65E6E',
  gold: '#FFD66B',
  goldDeep: '#E2A23A',
  lamp: '#FFF1B8',
} as const;

/* ------------------------------------------------------------------ gradients */

/** Mount Fuji gradients (ids prefixed `mf`) plus Lantern Valley's. Include once per picture. */
export function fujiDefs(): string {
  return (
    valleyDefs() +
    linear('mfSky', [
      [0, '#9DD2F6'],
      [0.5, '#CCEAFF'],
      [0.85, '#FFE9F2'],
      [1, '#FFF2EA'],
    ]) +
    linear('mfSkySet', [
      [0, '#A9A3E8'],
      [0.4, '#E1B4E0'],
      [0.75, '#FFC8C6'],
      [1, '#FFE3B8'],
    ]) +
    linear('mfSkyNight', [
      [0, '#2C3178'],
      [0.55, '#46479C'],
      [1, '#7861AE'],
    ]) +
    linear('mfFuji', [
      [0, '#86A1EC'],
      [1, '#C3D3FA'],
    ]) +
    linear('mfFujiSet', [
      [0, '#A792DC'],
      [1, '#EDC3DE'],
    ]) +
    linear('mfFujiNight', [
      [0, '#4B4C9C'],
      [1, '#6E67B4'],
    ]) +
    linear('mfLake', [
      [0, '#C9F0FB'],
      [0.45, '#A9DDF6'],
      [1, '#8CCBEE'],
    ]) +
    linear('mfLakeSet', [
      [0, '#F7D6E6'],
      [0.5, '#D3D2F2'],
      [1, '#ABC6EC'],
    ]) +
    linear('mfLakeNight', [
      [0, '#575AAE'],
      [0.5, '#3F4392'],
      [1, '#30347A'],
    ]) +
    linear('mfHills', [
      [0, '#9AD6B2'],
      [1, '#CDEEDC'],
    ]) +
    linear('mfHillsSet', [
      [0, '#AFC6B4'],
      [1, '#EBD9D4'],
    ]) +
    linear('mfHillsNight', [
      [0, '#45568F'],
      [1, '#5A66A8'],
    ]) +
    linear('mfTrain', [
      [0, '#FFFFFF'],
      [0.6, '#F7F8FD'],
      [1, '#DDE2F3'],
    ]) +
    linear('mfIce', [
      [0, '#FFFFFF'],
      [1, '#EAF4FF'],
    ]) +
    linear('mfWood', [
      [0, '#F0C9A0'],
      [1, '#CE9468'],
    ]) +
    radial('mfLampGlow', [
      [0, '#FFF6CC', 0.9],
      [0.45, '#FFD9A0', 0.38],
      [1, '#FFC48F', 0],
    ])
  );
}

/** Wrap defs for a sticker or badge that uses this world's gradients. */
export const fujiSheet = (): string => defs(fujiDefs());

const SKY: Record<Time, string> = { day: 'mfSky', sunset: 'mfSkySet', night: 'mfSkyNight' };
const LAKE: Record<Time, string> = { day: 'mfLake', sunset: 'mfLakeSet', night: 'mfLakeNight' };
const HILLS: Record<Time, string> = { day: 'mfHills', sunset: 'mfHillsSet', night: 'mfHillsNight' };

/* ------------------------------------------------------------------ small helpers */

type C4 = [Pt, Pt, Pt, Pt];
function cub(c: C4, t: number): Pt {
  const u = 1 - t;
  const a = u * u * u;
  const b = 3 * u * u * t;
  const d = 3 * u * t * t;
  const e = t * t * t;
  return [a * c[0][0] + b * c[1][0] + d * c[2][0] + e * c[3][0], a * c[0][1] + b * c[1][1] + d * c[2][1] + e * c[3][1]];
}

/** Smooth curve through points (quadratic midpoints), starting with M. */
export function smooth(pts: readonly Pt[]): string {
  let d = `M${n(pts[0][0])} ${n(pts[0][1])}`;
  for (let i = 1; i < pts.length - 1; i++) {
    const mx = (pts[i][0] + pts[i + 1][0]) / 2;
    const my = (pts[i][1] + pts[i + 1][1]) / 2;
    d += `Q${n(pts[i][0])} ${n(pts[i][1])} ${n(mx)} ${n(my)}`;
  }
  const last = pts[pts.length - 1];
  return d + `L${n(last[0])} ${n(last[1])}`;
}

/** Thick rounded tube with an outline (branches, poles, handles). */
const tube = (d: string, color: string, w: number, line: string, ink = 5): string => path(d, 'none', stroke(line, w + ink)) + path(d, 'none', stroke(color, w));

/* ------------------------------------------------------------------ sky */

/** Full-picture sky gradient for the time of day. */
export function fujiSky(o: { time?: Time; w?: number; h?: number } = {}): string {
  return rect(0, 0, o.w ?? 800, o.h ?? 600, 0, url(SKY[o.time ?? 'day']));
}

/** Twinkling stars (sparkles + dots) in a box. */
export function stars(seed: number, count: number, box: Box, color = '#FFF6D6'): string {
  const r = rng(seed + 3);
  return g(
    scatter(seed, count, box, 26)
      .map(([x, y], i) => (i % 4 === 0 ? sparkle(x, y, 5 + r() * 4, color, 0.95) : circle(x, y, 1.3 + r() * 1.3, color, { opacity: n(0.5 + r() * 0.45) })))
      .join(''),
  );
}

/** A soft streak of cloud (long rounded lozenge), `w` wide, centred on (x, y). */
export function streakCloud(x: number, y: number, w: number, o: { opacity?: number; color?: string } = {}): string {
  const c = o.color ?? '#FFFFFF';
  const h = Math.max(10, w * 0.09);
  return g(
    path(`M${n(x - w / 2)} ${n(y)}Q${n(x - w * 0.36)} ${n(y - h * 1.4)} ${n(x - w * 0.1)} ${n(y - h)}Q${n(x + w * 0.12)} ${n(y - h * 2)} ${n(x + w * 0.3)} ${n(y - h * 0.9)}Q${n(x + w / 2)} ${n(y - h * 0.8)} ${n(x + w / 2)} ${n(y)}Z`, c, { opacity: 0.85 }) +
      path(`M${n(x - w * 0.42)} ${n(y + 2)}H${n(x + w * 0.46)}`, 'none', { ...stroke(c, 4), opacity: 0.7 }),
    { opacity: o.opacity },
  );
}

/* ------------------------------------------------------------------ the mountain */

const FUJI_TONES: Record<Time, { fill: string; line: string; snow: string; snowLine: string; snowShade: string; gully: string }> = {
  day: { fill: 'mfFuji', line: '#6479C4', snow: '#FFFFFF', snowLine: '#AEB9E8', snowShade: '#DCE3FA', gully: '#7A93DD' },
  sunset: { fill: 'mfFujiSet', line: '#8A6CB2', snow: '#FFF7F6', snowLine: '#D6B2D6', snowShade: '#F4D6E6', gully: '#9C82CE' },
  night: { fill: 'mfFujiNight', line: '#2F3172', snow: '#DADDF7', snowLine: '#8D92CC', snowShade: '#B9BEE8', gully: '#3E3F88' },
};

export interface FujiOpts {
  time?: Time;
  /** Snow cap as a fraction of the height (0.1–0.6). Default 0.34. */
  snow?: number;
  /** Snow tongues running down the gullies (3–11). Default 7. */
  drips?: number;
  /** A fluffy "cloud hat" resting on the summit. */
  cloudCap?: boolean;
  /** Override the mountain fill / outline. */
  fill?: string;
  line?: string;
  /** Faint gully lines on the rocky slopes. Default true. */
  gullies?: boolean;
}

/** Left flank of the cone (base → summit edge): concave like the real mountain. */
function fujiFlank(w: number, h: number): C4 {
  return [
    [-w / 2, 0],
    [-w * 0.3, -h * 0.1],
    [-w * 0.13, -h * 0.66],
    [-w * 0.075, -h],
  ];
}

/** Silhouette path of the cone, base centre (0, 0). */
function fujiShape(w: number, h: number): string {
  const c = fujiFlank(w, h);
  const tw = w * 0.075;
  return `M${n(-w / 2)} 0C${n(c[1][0])} ${n(c[1][1])} ${n(c[2][0])} ${n(c[2][1])} ${n(-tw)} ${n(-h)}Q${n(-tw * 0.5)} ${n(-h - h * 0.018)} 0 ${n(-h - h * 0.004)}Q${n(tw * 0.5)} ${n(-h - h * 0.018)} ${n(tw)} ${n(-h)}C${n(-c[2][0])} ${n(c[2][1])} ${n(-c[1][0])} ${n(c[1][1])} ${n(w / 2)} 0Z`;
}

/** The mountain art in local coords (base centre at 0, 0). */
function fujiArt(w: number, h: number, o: FujiOpts, reflection = false): string {
  const T = FUJI_TONES[o.time ?? 'day'];
  const fill = o.fill ?? url(T.fill);
  const line = o.line ?? T.line;
  const shape = fujiShape(w, h);
  const flank = fujiFlank(w, h);
  const tw = w * 0.075;
  let a = path(shape, fill, reflection ? {} : stroke(line, Math.max(2.5, w * 0.0065)));
  // right flank shade (light from the upper left)
  a += path(`M${n(tw * 0.4)} ${n(-h)}L${n(tw)} ${n(-h)}C${n(-flank[2][0])} ${n(flank[2][1])} ${n(-flank[1][0])} ${n(flank[1][1])} ${n(w / 2)} 0L${n(w * 0.09)} 0Q${n(w * 0.05)} ${n(-h * 0.55)} ${n(tw * 0.4)} ${n(-h)}Z`, P.ink, { opacity: 0.07 });
  const k = Math.max(0.1, Math.min(0.6, o.snow ?? 0.34));
  const capY = -h * (1 + 0.004) + h * k;
  if (o.gullies !== false && !reflection) {
    // gullies start under the default cap whatever the snow, so a snowier cap simply covers their tops
    const gy = -h * (1 + 0.004) + h * 0.34;
    let d = '';
    for (const f of [-0.34, -0.18, -0.04, 0.12, 0.27, 0.4]) {
      const x0 = f * w * 0.12;
      const x1 = f * w * 0.62;
      d += `M${n(x0)} ${n(gy + h * 0.05)}Q${n((x0 + x1) / 2 + f * 10)} ${n(gy + h * 0.3)} ${n(x1)} ${n(-h * 0.14 + Math.abs(f) * h * 0.1)}`;
    }
    a += path(d, 'none', { ...stroke(T.gully, Math.max(2, w * 0.004)), opacity: 0.45 });
  }
  // snow cap: follow both flanks down to capY, then a row of rounded tongues back across
  const left: Pt[] = [];
  for (let i = 40; i >= 0; i--) {
    const p = cub(flank, i / 40);
    if (p[1] <= capY) left.push(p);
    else {
      // interpolate the exact crossing
      const q = cub(flank, (i + 1) / 40);
      const t = (capY - q[1]) / (p[1] - q[1]);
      left.push([q[0] + (p[0] - q[0]) * t, capY]);
      break;
    }
  }
  // left is now summit → down to the cap line; build the outline
  const xl = left[left.length - 1][0];
  const xr = -xl;
  const m = Math.max(3, Math.min(11, o.drips ?? 7));
  const span = xr - xl;
  const capH = h * k;
  let cap = `M${n(-tw)} ${n(-h)}`;
  for (const [px, py] of left.slice(1)) cap += `L${n(px)} ${n(py)}`;
  for (let j = 0; j < m; j++) {
    const x0 = xl + (span * j) / m;
    const x1 = xl + (span * (j + 1)) / m;
    const mid = Math.abs((x0 + x1) / 2) / (span / 2);
    const depth = capH * (j % 2 === 0 ? 0.36 : 0.16) * (1.15 - mid * 0.55);
    const y1 = j === m - 1 ? capY : capY - capH * 0.05;
    cap += `C${n(x0 + (x1 - x0) * 0.08)} ${n(capY + depth * 1.3)} ${n(x1 - (x1 - x0) * 0.08)} ${n(capY + depth * 1.3)} ${n(x1)} ${n(y1)}`;
  }
  for (const [px, py] of [...left].reverse().slice(0, -1)) cap += `L${n(-px)} ${n(py)}`;
  cap += `L${n(tw)} ${n(-h)}Q${n(tw * 0.5)} ${n(-h - h * 0.018)} 0 ${n(-h - h * 0.004)}Q${n(-tw * 0.5)} ${n(-h - h * 0.018)} ${n(-tw)} ${n(-h)}Z`;
  a += path(cap, T.snow, reflection ? {} : stroke(T.snowLine, Math.max(2, w * 0.005)));
  // shaded right side of the cap
  const rightDown = left.map(([px, py]) => `L${n(-px)} ${n(py)}`).join('');
  a += path(`M${n(tw * 0.3)} ${n(-h)}${rightDown}L${n(xr * 0.3)} ${n(capY + capH * 0.04)}Z`, T.snowShade, { opacity: 0.75 });
  if (!reflection) {
    // snow streaks and a highlight
    a += path(`M${n(-tw * 0.6)} ${n(-h + capH * 0.18)}Q${n(-tw * 1.2)} ${n(-h + capH * 0.6)} ${n(xl * 0.5)} ${n(capY + capH * 0.08)}M${n(tw * 0.2)} ${n(-h + capH * 0.2)}Q${n(tw * 0.1)} ${n(-h + capH * 0.6)} ${n(xr * 0.12)} ${n(capY + capH * 0.12)}`, 'none', { ...stroke(T.snowLine, Math.max(1.6, w * 0.0035)), opacity: 0.6 });
    a += path(`M${n(-tw * 1.05)} ${n(-h + capH * 0.1)}Q${n(xl * 0.62)} ${n(-h + capH * 0.5)} ${n(xl * 0.78)} ${n(capY - capH * 0.04)}`, 'none', { ...stroke('#FFFFFF', Math.max(2.4, w * 0.006)), opacity: 0.9 });
    a += path(shape, 'none', stroke(line, Math.max(2.5, w * 0.0065)));
  }
  if (o.cloudCap && !reflection) a += cloudCap(0, -h + h * 0.03, w * 0.27);
  return a;
}

/**
 * Mount Fuji standing on (x, base): a concave cone `w` wide and `h` tall with a flat summit and a
 * snow cap with rounded tongues. Draw the lake / hills over its foot.
 */
export function fuji(x: number, base: number, w: number, h: number, o: FujiOpts = {}): string {
  return place(fujiArt(w, h, o), x, base, 1);
}

/** Scene point of the summit of `fuji(x, base, w, h)` (top centre of the flat crater). */
export const fujiSummit = (x: number, base: number, h: number): Pt => [x, base - h];

/**
 * The mountain mirrored in still water: (x, waterline) is where the mountain's base meets the
 * water. `squash` < 1 shortens the reflection; ripple streaks break it up.
 */
export function fujiReflection(x: number, wl: number, w: number, h: number, o: FujiOpts & { squash?: number; opacity?: number; ripples?: number } = {}): string {
  const k = o.squash ?? 0.7;
  let s = g(fujiArt(w, h, o, true), { transform: `translate(${n(x)} ${n(wl)}) scale(1 ${n(-k)})`, opacity: n(o.opacity ?? 0.6) });
  const rc = o.time === 'night' ? '#9FA4E6' : '#FFFFFF';
  const count = o.ripples ?? 5;
  for (let i = 0; i < count; i++) {
    const t = (i + 0.6) / count;
    const yy = wl + h * k * t * 0.95;
    const half = w * (0.5 - t * 0.38) * 0.8;
    const off = (i % 2 ? 1 : -1) * w * 0.04;
    s += path(`M${n(x - half + off)} ${n(yy)}H${n(x - half * 0.2 + off)}M${n(x + half * 0.1 + off)} ${n(yy)}H${n(x + half * 0.7 + off)}`, 'none', { ...stroke(rc, 3), opacity: 0.6 });
  }
  return s;
}

/** A puffy "cloud hat" sitting on the summit (y = the summit top), `w` wide (≈ 0.3 w tall). */
export function cloudCap(x: number, y: number, w: number): string {
  const line = '#C4BEEC';
  const puffs: Array<[number, number, number]> = [
    [-0.33, 0.04, 0.12],
    [-0.15, -0.02, 0.17],
    [0.08, -0.04, 0.18],
    [0.28, 0.02, 0.14],
    [0.42, 0.07, 0.08],
    [-0.45, 0.07, 0.07],
  ];
  const lw = Math.max(2.4, w * 0.014);
  const base = `M${n(x - w * 0.5)} ${n(y + w * 0.09)}Q${n(x - w * 0.5)} ${n(y + w * 0.02)} ${n(x - w * 0.4)} ${n(y + w * 0.02)}H${n(x + w * 0.42)}Q${n(x + w * 0.52)} ${n(y + w * 0.02)} ${n(x + w * 0.5)} ${n(y + w * 0.09)}Q${n(x + w * 0.5)} ${n(y + w * 0.13)} ${n(x + w * 0.42)} ${n(y + w * 0.13)}H${n(x - w * 0.42)}Q${n(x - w * 0.5)} ${n(y + w * 0.13)} ${n(x - w * 0.5)} ${n(y + w * 0.09)}Z`;
  let a = path(base, line, stroke(line, lw * 2));
  a += puffs.map(([fx, fy, fr]) => circle(x + fx * w, y + fy * w, fr * w + lw, line)).join('');
  a += path(base, '#ECE8FF');
  a += puffs.map(([fx, fy, fr]) => circle(x + fx * w, y + fy * w, fr * w - lw * 0.2, '#FFFFFF')).join('');
  a += path(`M${n(x - w * 0.44)} ${n(y + w * 0.1)}H${n(x + w * 0.44)}`, 'none', { ...stroke('#E1DCFA', w * 0.04), opacity: 0.9 });
  a += ellipse(x - w * 0.18, y - w * 0.1, w * 0.06, w * 0.025, '#FFFFFF', { opacity: 0.9, transform: `rotate(-18 ${n(x - w * 0.18)} ${n(y - w * 0.1)})` });
  a += path(`M${n(x - w * 0.3)} ${n(y + w * 0.06)}q${n(w * 0.04)} ${n(-w * 0.05)} ${n(w * 0.09)} ${n(-w * 0.01)}M${n(x + w * 0.1)} ${n(y + w * 0.05)}q${n(w * 0.04)} ${n(-w * 0.05)} ${n(w * 0.09)} ${n(-w * 0.01)}`, 'none', { ...stroke(line, 2.2), opacity: 0.8 });
  return a;
}

/* ------------------------------------------------------------------ the five-storey tower */

export interface TowerOpts {
  /** Storeys (3–5). Default 5. */
  storeys?: number;
  color?: string;
  roof?: string;
  /** Pale, low-detail silhouette for far away (blend colour, e.g. the sky or mist tone). */
  soft?: string | false;
  /** Warm light in the windows. */
  lit?: boolean;
}

/** Scene centres of each storey's wall of `tower(x, base, s)` (bottom first). */
export function towerStoreyPoints(x: number, base: number, s: number, storeys = 5): Pt[] {
  return towerGeometry(storeys).map((t) => [n(x), n(base + (t.yWall + t.wh / 2) * s)] as Pt);
}

function towerGeometry(storeys: number): Array<{ ww: number; wh: number; rw: number; yWall: number; yRoof: number; yTop: number }> {
  const k = Math.max(3, Math.min(5, storeys));
  const out: Array<{ ww: number; wh: number; rw: number; yWall: number; yRoof: number; yTop: number }> = [];
  let y = -16;
  for (let i = 0; i < k; i++) {
    const ww = 32 - i * 4;
    const wh = 30 - i * 1.6;
    const rw = ww + 26 - i * 1.4;
    const yWall = y - wh;
    const yRoof = yWall + 3;
    const yTop = yRoof - 15;
    out.push({ ww, wh, rw, yWall, yRoof, yTop });
    y = yTop + 3;
  }
  return out;
}

/**
 * A five-storey pagoda-style tower on (x, base): stacked walls with wide upturned roofs and a plain
 * slim spire (no symbols). ≈ 116 wide × 270 tall at s = 1. Use `soft` for a misty silhouette.
 */
export function tower(x: number, base: number, s: number, o: TowerOpts = {}): string {
  const soft = o.soft || false;
  const wall = soft ? mix(o.color ?? F.tower, soft, 0.45) : (o.color ?? F.tower);
  const roof = soft ? mix(o.roof ?? F.towerRoof, soft, 0.45) : (o.roof ?? F.towerRoof);
  const wl = darken(wall, soft ? 0.18 : 0.34);
  const rl = darken(roof, soft ? 0.2 : 0.36);
  const geo = towerGeometry(o.storeys ?? 5);
  let a = soft ? '' : vshadow(0, 0, 70, 8);
  // stone base
  a += rect(-46, -16, 92, 16, 4, soft ? mix(V.stone, soft, 0.4) : V.stone, stroke(soft ? darken(mix(V.stone, soft, 0.4), 0.16) : V.stoneLine, 2.6));
  for (const t of geo) {
    // wall
    a += rect(-t.ww, t.yWall, t.ww * 2, t.wh + 4, 2, wall, stroke(wl, 2.6));
    if (!soft) {
      const pane = o.lit ? '#FFE7A0' : darken(wall, 0.2);
      if (o.lit) a += softGlow(0, t.yWall + t.wh / 2, t.ww * 0.9, '#FFE7A0', 0.8);
      a += rect(-t.ww * 0.36, t.yWall + 6, t.ww * 0.72, t.wh - 6, 2, pane, stroke(wl, 2));
      a += path(`M0 ${n(t.yWall + 6)}V${n(t.yWall + t.wh)}M${n(-t.ww * 0.78)} ${n(t.yWall + 4)}V${n(t.yWall + t.wh + 2)}M${n(t.ww * 0.78)} ${n(t.yWall + 4)}V${n(t.yWall + t.wh + 2)}`, 'none', { ...stroke(wl, 2), opacity: 0.55 });
      a += rect(-t.ww - 3, t.yWall + t.wh - 2, t.ww * 2 + 6, 5, 2, lighten(wall, 0.3), stroke(wl, 1.8));
    }
    // roof with upturned eaves
    const yb = t.yRoof;
    const yt = t.yTop;
    const rw = t.rw;
    const top = t.ww * 0.82;
    const roofD = `M${n(-top)} ${n(yt)}Q${n(-rw * 0.62)} ${n(yb - 1)} ${n(-rw)} ${n(yb - 8)}Q${n(-rw + 3)} ${n(yb + 2)} ${n(-rw + 14)} ${n(yb + 2)}H${n(rw - 14)}Q${n(rw - 3)} ${n(yb + 2)} ${n(rw)} ${n(yb - 8)}Q${n(rw * 0.62)} ${n(yb - 1)} ${n(top)} ${n(yt)}Z`;
    a += path(roofD, roof, stroke(rl, 2.8));
    if (!soft) {
      a += path(`M${n(-rw + 12)} ${n(yb - 1)}H${n(rw - 12)}`, 'none', { ...stroke(lighten(roof, 0.45), 2.6), opacity: 0.8 });
      a += path(`M${n(-top * 0.9)} ${n(yt + 3)}Q${n(-rw * 0.5)} ${n(yb - 4)} ${n(-rw + 10)} ${n(yb - 6)}`, 'none', { ...stroke('#FFFFFF', 2.2), opacity: 0.4 });
      a += circle(-rw + 1, yb - 7, 2.6, F.gold, stroke(F.goldDeep, 1.2)) + circle(rw - 1, yb - 7, 2.6, F.gold, stroke(F.goldDeep, 1.2));
    }
  }
  // slim plain spire with a little bead on top
  const last = geo[geo.length - 1];
  const sp = last.yTop;
  a += tube(`M0 ${n(sp + 2)}V${n(sp - 44)}`, soft ? roof : '#C9B07E', 3.6, soft ? rl : '#8E7448', 3);
  a += circle(0, sp - 48, 5, soft ? roof : F.gold, stroke(soft ? rl : F.goldDeep, 2));
  return place(a, x, base, s);
}

/* ------------------------------------------------------------------ lake, hills, shore */

/** Calm lake from y0 down to y1 (full width), with a bright far-shore line. */
export function lake(y0: number, y1: number, o: { time?: Time; w?: number } = {}): string {
  const w = o.w ?? 800;
  const night = o.time === 'night';
  return rect(-10, y0, w + 20, y1 - y0, 0, url(LAKE[o.time ?? 'day'])) + path(`M-10 ${n(y0 + 1)}H${n(w + 10)}`, 'none', { ...stroke(night ? '#8E92D8' : '#FFFFFF', 4), opacity: 0.8 });
}

/** Little white ripple marks on calm water. */
export function ripples(seed: number, count: number, box: Box, color = '#FFFFFF', opacity = 0.7): string {
  const r = rng(seed + 5);
  return g(
    scatter(seed, count, box, 34)
      .map(([x, y]) => {
        const k = 0.6 + ((y - box.y) / Math.max(1, box.h)) * 0.6;
        const w = (12 + r() * 10) * k;
        return path(`M${n(x - w)} ${n(y)}q${n(w / 2)} ${n(-5 * k)} ${n(w)} 0t${n(w)} 0`, 'none', { ...stroke(color, 2.6 * k), opacity });
      })
      .join(''),
  );
}

/**
 * Forested foothills along the far shore: a soft band of rounded tree tops from x0 to x1 standing
 * on `base`, `h` tall (no outlines, they sit far away).
 */
export function foothills(base: number, o: { x0?: number; x1?: number; h?: number; time?: Time; seed?: number } = {}): string {
  const x0 = o.x0 ?? -20;
  const x1 = o.x1 ?? 820;
  const h = o.h ?? 34;
  const r = rng(o.seed ?? 3);
  const time = o.time ?? 'day';
  const top = time === 'night' ? '#55649E' : time === 'sunset' ? '#B7C6AE' : '#A6DDBA';
  const deep = time === 'night' ? '#46548E' : time === 'sunset' ? '#9DB29E' : '#86CBA2';
  let back = '';
  let front = '';
  for (let x = x0; x < x1; x += 22 + r() * 16) {
    const rr = h * (0.45 + r() * 0.35);
    back += circle(x, base - h * 0.45 - r() * h * 0.3, rr, deep);
  }
  for (let x = x0 + 12; x < x1; x += 26 + r() * 18) {
    const rr = h * (0.4 + r() * 0.3);
    front += circle(x, base - rr * 0.5, rr, top);
  }
  return g(back + front + rect(x0, base - h * 0.35, x1 - x0, h * 0.35 + 2, 0, top));
}

/** Rolling green hills standing on `base` (left and right of the mountain's foot). */
export function rollingHills(base: number, o: { w?: number; time?: Time; seed?: number; height?: number } = {}): string {
  const w = o.w ?? 800;
  const h = o.height ?? 60;
  const r = rng(o.seed ?? 9);
  const fill = url(HILLS[o.time ?? 'day']);
  let s = '';
  const k = Math.max(3, Math.round(w / 220));
  for (let i = 0; i < k; i++) {
    const cx = (w / k) * (i + 0.5) + (r() - 0.5) * 80;
    const hw = 160 + r() * 90;
    const hh = h * (0.6 + r() * 0.5);
    s += path(`M${n(cx - hw)} ${n(base)}C${n(cx - hw * 0.5)} ${n(base - hh)} ${n(cx + hw * 0.5)} ${n(base - hh)} ${n(cx + hw)} ${n(base)}Z`, fill);
  }
  return g(s);
}

/** Grassy shore from a wavy top edge around y down to the bottom of the picture. */
export function shore(y: number, o: { w?: number; h?: number; time?: Time; seed?: number; wave?: number; edge?: string } = {}): string {
  const w = o.w ?? 800;
  const h = o.h ?? 600;
  const time = o.time ?? 'day';
  const r = rng(o.seed ?? 4);
  const amp = o.wave ?? 10;
  const pts: Pt[] = [];
  const seg = Math.max(5, Math.round(w / 120));
  for (let i = 0; i <= seg; i++) pts.push([-10 + ((w + 20) * i) / seg, y + (r() - 0.5) * amp * 2]);
  const top = smooth(pts);
  const fill = time === 'night' ? url('lvGrassN') : time === 'sunset' ? url('lvGrassSet') : url('lvGrass');
  let s = path(`${top}V${n(h + 10)}H-10Z`, fill);
  s += path(top, 'none', { ...stroke(o.edge ?? (time === 'night' ? '#9EA8E0' : '#E5F8D2'), 5), opacity: 0.9 });
  return s;
}

/** Little grass tufts and dot flowers scattered in a box (deterministic). */
export function meadowBits(seed: number, box: Box, o: { tufts?: number; flowers?: number; colors?: string[]; time?: Time } = {}): string {
  const r = rng(seed + 2);
  const night = o.time === 'night';
  const tuftC = night ? '#4F5C9E' : o.time === 'sunset' ? '#86AE7E' : V.grassDeep;
  let s = '';
  for (const [x, y] of scatter(seed, o.tufts ?? 8, box, 40)) {
    const k = 0.7 + ((y - box.y) / Math.max(1, box.h)) * 0.6;
    s += path(`M${n(x - 6 * k)} ${n(y)}l${n(-3 * k)} ${n(-9 * k)}M${n(x)} ${n(y)}l0 ${n(-12 * k)}M${n(x + 6 * k)} ${n(y)}l${n(3 * k)} ${n(-9 * k)}`, 'none', { ...stroke(tuftC, 2.6 * k), opacity: 0.65 });
  }
  const cols = o.colors ?? ['#FFFFFF', '#FFC4D8', '#FFE38A', '#D8C6FF'];
  scatter(seed + 7, o.flowers ?? 8, box, 30).forEach(([x, y], i) => {
    const k = 0.7 + ((y - box.y) / Math.max(1, box.h)) * 0.5 + r() * 0.1;
    s += circle(x, y, 4.6 * k, cols[i % cols.length], { opacity: night ? 0.55 : 0.95 }) + circle(x, y, 1.7 * k, '#FFD66B', { opacity: night ? 0.5 : 1 });
  });
  return s;
}

/* ------------------------------------------------------------------ blossoms */

/** Flower slots on `blossomBranch` (local, s = 1, before flip), in the order they are added. */
const BRANCH_FLOWERS: Pt[] = [
  [96, 40],
  [150, 60],
  [44, 22],
  [196, 96],
  [124, 92],
  [70, 70],
  [176, 30],
  [228, 70],
];

/** Scene centres of the first `count` flowers of `blossomBranch(x, y, s, { flip })`. */
export function branchFlowerPoints(x: number, y: number, s: number, count: number, flip = false): Pt[] {
  return BRANCH_FLOWERS.slice(0, Math.max(0, Math.min(BRANCH_FLOWERS.length, count))).map(([fx, fy]) => [n(x + (flip ? -fx : fx) * s), n(y + fy * s)] as Pt);
}

/**
 * A cherry blossom branch reaching in from a corner: (x, y) is where it enters the picture and it
 * grows right and down (flip to grow left). ≈ 250 wide × 120 tall at s = 1.
 */
export function blossomBranch(x: number, y: number, s = 1, o: { flowers?: number; color?: string; flip?: boolean; buds?: boolean } = {}): string {
  const col = o.color ?? '#FFC4D8';
  const limbs = 'M-20 -6C40 6 90 26 150 60C180 78 206 90 236 74M80 26C100 10 130 4 172 22M120 46C118 70 126 90 130 100M40 12C50 30 62 56 70 72';
  let a = tube(limbs, V.bark, 9, V.barkLine, 6);
  a += path('M-14 -6C36 4 84 22 140 52', 'none', { ...stroke('#FFFFFF', 2.4), opacity: 0.35 });
  const fl = branchFlowerPoints(0, 0, 1, o.flowers ?? 7);
  // soft puffy blossom clusters behind the main flowers (one clean outline)
  const puffs: Array<[number, number, number]> = [];
  for (const [fx, fy] of [
    [62, 18],
    [112, 36],
    [166, 70],
    [214, 82],
    [148, 18],
    [92, 66],
  ] as const)
    puffs.push([fx - 10, fy + 2, 13], [fx + 6, fy - 6, 15], [fx + 12, fy + 8, 11]);
  a += puffs.map(([cx, cy, r]) => circle(cx, cy, r + 2.2, darken(col, 0.2))).join('') + puffs.map(([cx, cy, r]) => circle(cx, cy, r - 1, lighten(col, 0.3))).join('');
  a += puffs.filter((_, i) => i % 3 === 1).map(([cx, cy, r]) => circle(cx - r * 0.3, cy - r * 0.3, r * 0.45, '#FFFFFF', { opacity: 0.55 })).join('');
  fl.forEach(([fx, fy], i) => (a += blossom(fx, fy, 15, i % 3 === 1 ? lighten(col, 0.45) : col, { rot: i * 21, center: '#FF8FB1' })));
  if (o.buds !== false) for (const [bx, by] of [[30, 2], [240, 78], [130, 104], [74, 78]] as const) a += circle(bx, by, 5, V.blossomDeep, stroke(darken(V.blossomDeep, 0.3), 1.6));
  return place(a, x, y, s, !!o.flip);
}

/** Pink petals drifting over the water (identical in both pictures). */
export function petalDrift(seed: number, count: number, box: Box, colors: string[] = [V.blossom, V.blossomLight, V.blossomDeep]): string {
  const r = rng(seed + 11);
  return g(
    scatter(seed, count, box, 28)
      .map(([x, y], i) => petal(x, y, 0.9 + r() * 0.6, colors[i % colors.length], r() * 360))
      .join(''),
  );
}

/* ------------------------------------------------------------------ rowing boat */

export interface BoatOpts {
  color?: string;
  /** Rim / stripe colour. */
  rim?: string;
  /** Oars dipping into the water (default) or none. */
  oars?: boolean;
  /** Someone sitting in the boat (local coords: seat at (0, -14)), drawn between the hull halves. */
  rider?: string;
  /** Bow (pointy end) to the right by default. */
  flip?: boolean;
  /** Little lantern on a pole at the bow (colour) — for festival nights. */
  lantern?: string | false;
  time?: Time;
}

/** Wooden rowing boat sitting on the water line (x, y), bow to the right. ≈ 170 wide × 50 tall at s = 1. */
export function rowBoat(x: number, y: number, s = 1, o: BoatOpts = {}): string {
  const color = o.color ?? F.brights[2];
  const ln = darken(color, 0.38);
  const rim = o.rim ?? '#FFF6E6';
  const night = o.time === 'night';
  let a = ellipse(0, 4, 96, 9, night ? '#20245E' : '#5AA0CF', { opacity: 0.25 });
  // inside of the boat (back wall)
  a += path('M-74 -30Q0 -24 78 -32L70 -20H-68Z', darken(color, 0.22), stroke(ln, 2.6));
  a += rect(-14, -26, 30, 7, 3, F.wood, stroke(F.woodLine, 2));
  if (o.rider) a += o.rider;
  // oars
  if (o.oars !== false) {
    for (const [x0, x1] of [
      [-22, -64],
      [22, 66],
    ] as const) {
      a += tube(`M${x0} -40L${x1} 6`, F.wood, 3.4, F.woodLine, 3);
      a += ellipse(x1 + (x1 > 0 ? 4 : -4), 10, 6, 11, F.wood, { ...stroke(F.woodLine, 2), transform: `rotate(${x1 > 0 ? -40 : 40} ${x1 + (x1 > 0 ? 4 : -4)} 10)` });
    }
  }
  // hull
  const hull = 'M-80 -32Q0 -24 84 -34Q92 -34 88 -26Q76 -2 50 4H-58Q-76 2 -82 -14Q-86 -30 -80 -32Z';
  a += path(hull, color, stroke(ln, 3.2));
  a += path('M-80 -28Q0 -20 86 -30', 'none', stroke(rim, 4.5));
  a += path('M-70 -10Q0 -4 74 -12', 'none', { ...stroke(lighten(color, 0.4), 3), opacity: 0.8 });
  a += shine(-46, -18, 12, 3, -4, 0.6);
  if (o.lantern) {
    a += tube('M70 -30V-74Q70 -80 78 -82', F.woodDeep, 3, F.woodLine, 3);
    a += softGlow(80, -66, 18, '#FFE7A0', 1.1) + ellipse(80, -66, 8, 11, o.lantern, stroke(darken(o.lantern, 0.36), 2)) + ellipse(80, -66, 4, 6, '#FFF6D6', { opacity: 0.8 });
  }
  // little water line in front
  a += path('M-92 4Q-76 0 -60 4T-28 4M40 4Q56 0 72 4T104 4', 'none', { ...stroke(night ? '#9FA4E6' : '#FFFFFF', 3), opacity: 0.85 });
  return place(a, x, y, s, !!o.flip);
}

/* ------------------------------------------------------------------ moss-phlox flower field */

export interface FieldOpts {
  w?: number;
  /** Colour of each band, far to near (cycles if shorter than `bands`). */
  colors?: string[];
  /** Number of bands. Default 7. */
  bands?: number;
  /** How much the stripes swing (0 = straight). Default 1. */
  swing?: number;
  /** Little flower dots on the bands. Default true. */
  dots?: boolean;
  seed?: number;
}

/** Top edge of band `i` of `flowerField(y0, y1, …)` at x (scene units). */
export function fieldEdge(y0: number, y1: number, i: number, x: number, o: Pick<FieldOpts, 'bands' | 'swing' | 'w'> = {}): number {
  const k = o.bands ?? 7;
  const t = i / k;
  const ease = t * t * 0.55 + t * 0.45;
  const w = o.w ?? 800;
  const amp = (6 + 26 * t) * (o.swing ?? 1);
  return y0 + (y1 - y0) * ease + Math.sin((x / w) * Math.PI * 2.1 + i * 0.7) * amp;
}

/**
 * Stripy moss-phlox flower field from y0 (far, thin stripes) to y1 (near, wide stripes), swinging
 * gently across the picture. Each band has its own colour (a pattern to break for a difference).
 */
export function flowerField(y0: number, y1: number, o: FieldOpts = {}): string {
  const w = o.w ?? 800;
  const k = o.bands ?? 7;
  const cols = o.colors ?? F.phlox;
  const r = rng(o.seed ?? 5);
  let s = '';
  const xs = range(13).map((i) => -20 + ((w + 40) * i) / 12);
  for (let i = 0; i < k; i++) {
    const top: Pt[] = xs.map((x) => [x, fieldEdge(y0, y1, i, x, o)]);
    const bottom: Pt[] = xs.map((x) => [x, i === k - 1 ? y1 + 40 : fieldEdge(y0, y1, i + 1, x, o) + 2] as Pt).reverse();
    const c = cols[i % cols.length];
    const d = `${smooth(top)}L${n(bottom[0][0])} ${n(bottom[0][1])}${smooth(bottom).replace(/^M[^QL]*/, '')}Z`;
    s += path(d, c, stroke(darken(c === '#FFFFFF' ? '#F3C6DA' : c, 0.18), 2));
    // light rim along the top of each band
    s += path(smooth(top), 'none', { ...stroke(lighten(c, 0.5), 3), opacity: 0.8 });
    if (o.dots !== false) {
      const depth = (i + 1) / k;
      const count = 6 + Math.round(depth * 6);
      for (let j = 0; j < count; j++) {
        const x = -10 + ((w + 20) * (j + r() * 0.8)) / count;
        const yt = fieldEdge(y0, y1, i, x, o);
        const yb = i === k - 1 ? y1 + 20 : fieldEdge(y0, y1, i + 1, x, o);
        const y = yt + (yb - yt) * (0.3 + r() * 0.45);
        const rr = 2 + depth * 3.4;
        s += circle(x, y, rr, c === '#FFFFFF' ? '#FFD9EA' : lighten(c, 0.55), { opacity: 0.9 });
      }
    }
  }
  return s;
}

/* ------------------------------------------------------------------ the fast train */

export interface TrainOpts {
  /** Middle cars between the two noses (0–4). Default 2. */
  cars?: number;
  /** Long stripe along the windows. */
  stripe?: string;
  /** Thin second stripe under it. */
  stripe2?: string;
  body?: string;
  /** Lit windows (evenings). */
  lit?: boolean;
  /** Speed lines streaming behind. Default true. */
  speed?: boolean;
  /** The lead nose points left by default; true points it right. */
  flip?: boolean;
}

const CAR = 150;
const NOSE = 176;

/** Total length of `fastTrain()` with `cars` middle cars, at s = 1. */
export const trainLength = (cars: number): number => NOSE * 2 + Math.max(0, Math.min(4, cars)) * CAR;

/** Scene centres of each car of `fastTrain(x, y, s, { cars, flip })` (lead nose first). */
export function trainCarPoints(x: number, y: number, s: number, cars: number, flip = false): Pt[] {
  const k = Math.max(0, Math.min(4, cars));
  const xs = [NOSE * 0.62, ...range(k).map((i) => NOSE + CAR * i + CAR / 2), NOSE + CAR * k + NOSE * 0.38];
  return xs.map((lx) => [n(x + (flip ? -lx : lx) * s), n(y - 34 * s)] as Pt);
}

/**
 * A sleek, generic fast train on its rails at (x, y): the lead nose tip is at x and the train runs
 * to the right of it (flip for the other way). ≈ 50 tall; length = `trainLength(cars)`.
 */
export function fastTrain(x: number, y: number, s = 1, o: TrainOpts = {}): string {
  const k = Math.max(0, Math.min(4, o.cars ?? 2));
  const body = o.body ?? url('mfTrain');
  const ln = F.trainLine;
  const st = o.stripe ?? F.brights[2];
  const st2 = o.stripe2 ?? F.gold;
  const glass = o.lit ? '#FFE9A8' : F.glass;
  const L = trainLength(k);
  let a = '';
  if (o.speed !== false)
    a += path(`M${L + 20} -40H${L + 90}M${L + 34} -26H${L + 120}M${L + 14} -14H${L + 70}`, 'none', { ...stroke('#FFFFFF', 4), opacity: 0.75 });
  a += ellipse(L / 2, 2, L / 2 + 10, 5, P.ink, { opacity: 0.12 });
  // bogies and wheels
  const wheelXs: number[] = [40, NOSE - 30];
  for (let i = 0; i < k; i++) wheelXs.push(NOSE + CAR * i + 26, NOSE + CAR * i + CAR - 26);
  wheelXs.push(L - NOSE + 30, L - 40);
  for (const wx of wheelXs) a += rect(wx - 16, -12, 32, 9, 4, '#7E7AA8', stroke('#55507E', 2)) + circle(wx - 8, -3, 5, '#5F5A8C') + circle(wx + 8, -3, 5, '#5F5A8C');
  // the nose shapes (lead at 0, tail mirrored at L)
  const nose = (flipX: boolean): string => {
    const d = 'M10 -9L176 -9L176 -58L120 -58C82 -58 44 -48 14 -30C2 -23 -2 -13 10 -9Z';
    let n0 = path(d, body, stroke(ln, 3));
    n0 += path('M8 -18C30 -20 120 -20 176 -20', 'none', stroke(st2, 3));
    n0 += path('M24 -27C48 -31 120 -31 176 -31', 'none', stroke(st, 7));
    n0 += path('M86 -52C66 -50 50 -44 40 -38L62 -38C70 -42 80 -46 96 -48Z', glass, stroke(darken(F.glass, 0.25), 2));
    n0 += shine(70, -50, 10, 2.4, -14, 0.8);
    for (let i = 0; i < 2; i++) n0 += rect(124 + i * 24, -50, 15, 11, 4, glass, stroke(darken(F.glass, 0.25), 1.8));
    n0 += circle(16, -18, 3, '#FFF6C8', stroke(ln, 1.4));
    return flipX ? g(n0, { transform: `translate(${L} 0) scale(-1 1)` }) : n0;
  };
  // middle cars
  for (let i = 0; i < k; i++) {
    const x0 = NOSE + CAR * i;
    a += rect(x0, -58, CAR, 49, 3, body, stroke(ln, 3));
    a += path(`M${x0} -20H${x0 + CAR}`, 'none', stroke(st2, 3)) + path(`M${x0} -31H${x0 + CAR}`, 'none', stroke(st, 7));
    for (let w = 0; w < 5; w++) a += rect(x0 + 14 + w * 26, -50, 15, 11, 4, glass, stroke(darken(F.glass, 0.25), 1.8));
    a += rect(x0 + CAR - 14, -52, 9, 38, 3, 'none', { ...stroke(ln, 1.8), opacity: 0.6 });
    if (i === 0) a += path(`M${x0 + 60} -58L${x0 + 72} -70L${x0 + 86} -58M${x0 + 66} -70H${x0 + 96}`, 'none', stroke('#8C88B4', 2.4));
  }
  a += nose(false) + nose(true);
  // dark gaps between cars
  for (let i = 0; i <= k; i++) a += rect(NOSE + CAR * i - 3, -56, 6, 46, 2, '#9C9CC4', stroke(ln, 1.6));
  a += path(`M30 -54H${L - 30}`, 'none', { ...stroke('#FFFFFF', 2.4), opacity: 0.7 });
  return place(a, x, y, s, !!o.flip);
}

/** Railway embankment with ballast, sleepers and two rails along y (rail top), full width. */
export function railTrack(y: number, o: { w?: number; time?: Time; bank?: number } = {}): string {
  const w = o.w ?? 800;
  const night = o.time === 'night';
  const bank = o.bank ?? 26;
  const grass = night ? '#4F5E9E' : o.time === 'sunset' ? '#B6CC9E' : '#9ED69E';
  let s = path(`M-10 ${y + 4}H${w + 10}V${y + bank + 8}H-10Z`, grass);
  s += path(`M-10 ${y + bank + 6}H${w + 10}`, 'none', { ...stroke(darken(grass, 0.2), 3), opacity: 0.5 });
  s += rect(-10, y - 2, w + 20, 10, 0, night ? '#7E7EB6' : '#CFC8E2');
  let sl = '';
  for (let x = -6; x < w + 10; x += 18) sl += `M${x} ${y + 1}h10`;
  s += path(sl, 'none', { ...stroke(night ? '#5E5E94' : '#A79FC6', 3) });
  s += path(`M-10 ${y}H${w + 10}`, 'none', stroke(night ? '#B8B8E6' : '#8F88B8', 2.6));
  return s;
}

/* ------------------------------------------------------------------ carp streamers */

/** Scene centres of the carp of `carpStreamers(x, base, s, { count, flip })`, top first. */
export function carpPoints(x: number, base: number, s: number, count: number, flip = false): Pt[] {
  return range(Math.max(1, Math.min(5, count))).map((i) => {
    const len = 118 - i * 14;
    return [n(x + (flip ? -1 : 1) * (12 + len * 0.48) * s), n(base + (-226 + i * 46) * s)] as Pt;
  });
}

/**
 * A pole of carp streamers fluttering in the breeze, on (x, base). The carp (top first) stream to
 * the right (flip for left). ≈ 140 wide × 270 tall at s = 1.
 */
export function carpStreamers(x: number, base: number, s = 1, o: { count?: number; colors?: string[]; flip?: boolean; pole?: string } = {}): string {
  const k = Math.max(1, Math.min(5, o.count ?? 3));
  const cols = o.colors ?? [F.brights[2], F.brights[0], F.brights[4], F.brights[1], F.brights[3]];
  const pole = o.pole ?? '#F2E2C4';
  let a = vshadow(0, 0, 16, 4);
  a += tube('M0 0V-262', pole, 6, darken(pole, 0.4), 4);
  a += path('M-2 -250V-12', 'none', { ...stroke('#FFFFFF', 2), opacity: 0.5 });
  // little arrow wheel and ball on top
  for (let i = 0; i < 6; i++) {
    const [px, py] = polar(0, -262, 12, i * 60);
    a += path(`M0 -262L${n(px)} ${n(py)}`, 'none', stroke(F.goldDeep, 2.2));
  }
  a += circle(0, -262, 5, F.gold, stroke(F.goldDeep, 2)) + circle(0, -276, 6, F.gold, stroke(F.goldDeep, 2));
  for (let i = 0; i < k; i++) {
    const c = cols[i % cols.length];
    const cl = darken(c, 0.38);
    const len = 118 - i * 14;
    const hh = 34 - i * 3;
    const y = -226 + i * 46;
    const x0 = 6;
    const fish = `M${x0} ${y - hh / 2}C${x0 + len * 0.3} ${y - hh / 2 - 6} ${x0 + len * 0.62} ${y - hh / 2 + 8} ${x0 + len * 0.86} ${y - hh * 0.3}L${x0 + len} ${y - hh * 0.62}Q${x0 + len * 0.9} ${y} ${x0 + len} ${y + hh * 0.46}L${x0 + len * 0.86} ${y + hh * 0.3}C${x0 + len * 0.62} ${y + hh / 2 + 4} ${x0 + len * 0.3} ${y + hh / 2 - 4} ${x0} ${y + hh / 2}Z`;
    a += path(fish, c, stroke(cl, 2.6));
    let sc = '';
    for (let col = 0; col < 4; col++) for (const row of [-0.18, 0.14]) sc += `M${n(x0 + 34 + col * len * 0.13 + (row > 0 ? len * 0.06 : 0))} ${n(y + row * hh)}a${n(hh * 0.16)} ${n(hh * 0.16)} 0 0 0 ${n(hh * 0.32)} 0`;
    a += path(sc, 'none', { ...stroke(lighten(c, 0.55), 2.4) });
    a += path(`M${x0 + len * 0.9} ${n(y - hh * 0.3)}L${x0 + len * 0.95} ${n(y + hh * 0.2)}`, 'none', { ...stroke(lighten(c, 0.5), 2), opacity: 0.7 });
    a += ellipse(x0 + 2, y, 5, hh / 2, '#FFF6E6', stroke(cl, 2.2));
    a += circle(x0 + 18, y - hh * 0.12, hh * 0.24, '#FFFFFF', stroke(cl, 2)) + circle(x0 + 19, y - hh * 0.12, hh * 0.12, P.ink) + circle(x0 + 17, y - hh * 0.2, hh * 0.05, '#FFFFFF');
  }
  return place(a, x, base, s, !!o.flip);
}

/* ------------------------------------------------------------------ festival food & crafts */

/** Shaved ice in a striped paper cup on (x, base), syrup colour on the snowy heap. ≈ 44 wide × 64 tall at s = 1. */
export function shavedIce(x: number, base: number, s = 1, o: { syrup?: string; cup?: string; spoon?: boolean } = {}): string {
  const syrup = o.syrup ?? '#FF8FB1';
  const cup = o.cup ?? '#8EC8FF';
  const cl = darken(cup, 0.36);
  let a = vshadow(0, 0, 20, 3.5);
  a += path('M-20 -32L-14 0H14L20 -32Z', '#FFFFFF', stroke(cl, 2.6));
  a += path('M-17 -24H17M-15 -12H15', 'none', stroke(cup, 4));
  a += path('M-24 -32C-26 -50 -10 -64 0 -64C10 -64 26 -50 24 -32Z', url('mfIce'), stroke('#B9C6E6', 2.6));
  a += path('M-22 -40C-14 -58 12 -62 22 -40C14 -46 -12 -48 -22 -40Z', syrup, { opacity: 0.85 });
  a += path('M-24 -32C-26 -50 -10 -64 0 -64C10 -64 26 -50 24 -32Z', 'none', stroke(darken(syrup, 0.2), 2.4));
  a += ellipse(-8, -54, 5, 3, '#FFFFFF', { opacity: 0.9 });
  if (o.spoon !== false) a += tube('M8 -52L22 -76', '#FFFFFF', 3, '#C2B8DE', 2.6);
  return place(a, x, base, s);
}

/** Glossy candy apple on a stick, standing on (x, base). ≈ 30 wide × 70 tall at s = 1. */
export function candyApple(x: number, base: number, s = 1, o: { color?: string } = {}): string {
  const c = o.color ?? '#F26A7E';
  const cl = darken(c, 0.36);
  let a = tube('M0 0V-34', '#F4E0BE', 3, '#B99B72', 2.4);
  a += path('M0 -36C-10 -30 -16 -42 -15 -50C-14 -60 -6 -64 0 -60C6 -64 14 -60 15 -50C16 -42 10 -30 0 -36Z', c, stroke(cl, 2.4));
  a += path('M-11 -50Q-10 -56 -5 -58', 'none', { ...stroke('#FFFFFF', 3), opacity: 0.8 }) + circle(-4, -44, 2, '#FFFFFF', { opacity: 0.6 });
  a += path('M0 -60Q2 -68 6 -70', 'none', stroke(V.woodLine, 2.2)) + path('M4 -66Q12 -72 14 -64Q8 -62 4 -66Z', '#8FD69A', stroke(darken('#8FD69A', 0.4), 1.4));
  return place(a, x, base, s);
}

/** Golden fish-shaped cake centred on (x, y), head to the right. ≈ 64 wide × 34 tall at s = 1. */
export function fishCake(x: number, y: number, s = 1, o: { flip?: boolean; color?: string } = {}): string {
  const c = o.color ?? '#F4C27E';
  const cl = darken(c, 0.4);
  const body = 'M30 0C30 -12 16 -17 0 -16C-12 -15 -20 -8 -24 -3L-34 -13Q-30 0 -34 13L-24 3C-20 8 -12 15 0 16C16 17 30 12 30 0Z';
  let a = path(body, c, stroke(cl, 2.4));
  let sc = '';
  for (let col = 0; col < 3; col++) for (const row of [-5, 4]) sc += `M${-10 + col * 9 + (row > 0 ? 4 : 0)} ${row}a4 4 0 0 0 8 0`;
  a += path(sc, 'none', { ...stroke(darken(c, 0.18), 1.8) });
  a += path('M-30 -8L-26 -2M-30 8L-26 2', 'none', stroke(darken(c, 0.2), 1.6));
  a += circle(20, -4, 3.2, '#FFFFFF', stroke(cl, 1.4)) + circle(20.6, -4, 1.6, P.ink);
  a += path('M26 4Q23 6 21 4', 'none', stroke(cl, 1.6));
  a += shine(4, -10, 8, 2.6, -8, 0.6);
  return place(a, x, y, s, !!o.flip);
}

/** Three round dango on a skewer, centred on (x, y); colours top to bottom. ≈ 26 wide × 92 tall at s = 1. */
export function dango(x: number, y: number, s = 1, o: { colors?: string[]; rot?: number } = {}): string {
  const cols = o.colors ?? ['#FFB8CE', '#FFFDF6', '#A9E0A6'];
  let a = tube('M0 -44V46', '#F4E0BE', 3, '#B99B72', 2.4);
  cols.slice(0, 4).forEach((c, i) => {
    const cy = -28 + i * 24;
    a += circle(0, cy, 12.5, c, stroke(darken(c === '#FFFDF6' ? '#E8D8C4' : c, 0.3), 2.4)) + circle(-4, cy - 5, 3.2, '#FFFFFF', { opacity: 0.85 });
  });
  return place(a, x, y, s, false, o.rot ?? 0);
}

/** A plate of dango skewers on (x, base). ≈ 90 wide at s = 1. */
export function dangoPlate(x: number, base: number, s = 1, o: { skewers?: Array<string[]>; plate?: string } = {}): string {
  const plate = o.plate ?? '#FFFFFF';
  const sk = o.skewers ?? [['#FFB8CE', '#FFFDF6', '#A9E0A6']];
  let a = vshadow(0, 0, 46, 6);
  a += ellipse(0, -6, 46, 11, plate, stroke('#B9B0DA', 2.6)) + ellipse(0, -8, 34, 7, '#F1EEFB');
  sk.forEach((cols, i) => (a += dango(sk.length === 1 ? 0 : -14 + (28 * i) / (sk.length - 1), -14 - i * 8, 0.6, { colors: cols, rot: 78 - i * 6 })));
  return place(a, x, base, s);
}

/** Glass wind chime hanging from (x, y) (the top of its cord). ≈ 40 wide × 120 tall at s = 1. */
export function windChime(x: number, y: number, s = 1, o: { color?: string; strip?: string; pattern?: 'dots' | 'waves' | 'fish' | 'plain' } = {}): string {
  const c = o.color ?? F.brights[2];
  const cl = darken(c, 0.34);
  const strip = o.strip ?? F.brights[0];
  let a = path('M0 0V14', 'none', stroke('#9A7AA0', 2));
  a += path('M-20 46C-22 20 -12 14 0 14C12 14 22 20 20 46Z', '#EAF6FF', { ...stroke('#9DB7DE', 2.4), opacity: 0.95 });
  switch (o.pattern ?? 'dots') {
    case 'dots':
      a += circle(-8, 32, 3.4, c) + circle(6, 26, 3.4, c) + circle(10, 38, 3, c);
      break;
    case 'waves':
      a += path('M-18 36q4.5 -5 9 0t9 0t9 0t9 0', 'none', stroke(c, 2.6));
      break;
    case 'fish':
      a += path('M-10 32q6 -6 12 0q-6 6 -12 0ZM2 32l5 -4v8Z', c, stroke(cl, 1.2));
      break;
  }
  a += path('M-20 46C-22 20 -12 14 0 14C12 14 22 20 20 46', 'none', stroke('#9DB7DE', 2.4));
  a += path('M-21 46H21', 'none', stroke(c, 3));
  a += path('M-12 22Q-14 30 -12 38', 'none', { ...stroke('#FFFFFF', 3), opacity: 0.9 });
  a += path('M0 22V60', 'none', stroke('#9A7AA0', 1.6)) + circle(0, 54, 3, F.gold, stroke(F.goldDeep, 1.2));
  a += rect(-7, 60, 14, 40, 3, strip, stroke(darken(strip, 0.34), 1.8));
  a += path('M-3 70V92', 'none', { ...stroke(lighten(strip, 0.6), 2.4), opacity: 0.8 });
  return place(a, x, y, s);
}

/** Round paper fan on a handle centred on its paper (x, y). ≈ 70 wide × 100 tall at s = 1. */
export function roundFan(x: number, y: number, s = 1, o: { color?: string; accent?: string; pattern?: 'plain' | 'dots' | 'waves' | 'blossom' | 'stripes'; rot?: number } = {}): string {
  const c = o.color ?? '#9FD3FF';
  const acc = o.accent ?? '#FFFFFF';
  const cl = darken(c, 0.36);
  let a = tube('M0 18V58', F.wood, 5, F.woodLine, 3.4);
  a += path('M0 32C-34 32 -38 -4 -36 -12C-34 -32 -16 -40 0 -40C16 -40 34 -32 36 -12C38 -4 34 32 0 32Z', c, stroke(cl, 2.8));
  switch (o.pattern ?? 'plain') {
    case 'dots':
      for (const [dx, dy] of [[-16, -16], [12, -22], [-20, 10], [18, 4], [-2, -2], [2, 22]] as const) a += circle(dx, dy, 5, acc, { opacity: 0.95 });
      break;
    case 'waves':
      for (const yy of [-14, 4, 20]) a += path(`M-30 ${yy}q7.5 -8 15 0t15 0t15 0t15 0`, 'none', stroke(acc, 3.6));
      break;
    case 'blossom':
      a += blossom(-8, -8, 13, acc, { center: F.gold }) + blossom(16, 12, 8, acc, { rot: 30, center: F.gold });
      break;
    case 'stripes':
      for (const xx of [-24, -8, 8, 24]) a += path(`M${xx} -30V24`, 'none', stroke(acc, 5));
      break;
  }
  a += path('M0 32V-36M-24 26L-30 -20M24 26L30 -20', 'none', { ...stroke(cl, 1.4), opacity: 0.3 });
  a += path('M0 32C-34 32 -38 -4 -36 -12C-34 -32 -16 -40 0 -40C16 -40 34 -32 36 -12C38 -4 34 32 0 32Z', 'none', stroke(cl, 2.8));
  a += shine(-16, -24, 8, 4, -35, 0.55);
  return place(a, x, y, s, false, o.rot ?? 0);
}

/**
 * Fluffy candy floss on a paper stick standing on (x, base): a 'big' or 'small' cloud of spun
 * sugar. ≈ 72 wide × 116 tall (big) at s = 1.
 */
export function candyFloss(x: number, base: number, s = 1, o: { color?: string; size?: 'big' | 'small' } = {}): string {
  const c = o.color ?? '#FFB8D9';
  const cl = darken(c, 0.3);
  const R = (o.size ?? 'big') === 'big' ? 36 : 20;
  const cy = -40 - R * 0.9;
  const puffs: Array<[number, number, number]> = [[0, cy, R * 0.72]];
  for (let i = 0; i < 7; i++) {
    const [px, py] = polar(0, cy, R * 0.5, i * (360 / 7) + 10);
    puffs.push([px, py, R * 0.5]);
  }
  let a = tube('M0 0V-44', '#FFF6E6', 4, '#C9B49A', 2.6);
  for (const [px, py, r] of puffs) a += circle(px, py, r, cl);
  for (const [px, py, r] of puffs) a += circle(px, py, r - 2.4, c);
  a += path(`M${n(-R * 0.5)} ${n(cy - R * 0.1)}q${n(R * 0.2)} ${n(-R * 0.3)} ${n(R * 0.5)} ${n(-R * 0.36)}M${n(R * 0.05)} ${n(cy + R * 0.32)}q${n(R * 0.2)} ${n(-R * 0.1)} ${n(R * 0.4)} ${n(-R * 0.34)}`, 'none', { ...stroke(lighten(c, 0.6), 3), opacity: 0.9 });
  a += circle(-R * 0.3, cy - R * 0.4, R * 0.12, '#FFFFFF', { opacity: 0.8 });
  return place(a, x, base, s);
}

/* ------------------------------------------------------------------ festival stall */

export type Goods = 'ice' | 'apples' | 'fishcakes' | 'chimes' | 'fans';

export interface StallOpts {
  /** Curtain / awning stripe colours. */
  awning?: string;
  stripe?: string;
  roof?: string;
  goods?: Goods;
  /** How many goods are on show (1–6, depends on goods). */
  count?: number;
  /** Colours of the goods (syrups, apples, chimes, fans), cycling. */
  colors?: string[];
  /** Lantern colour at the front corner, or false. */
  lantern?: string | false;
  lit?: boolean;
  /** Colour of the round knobs on the counter (defaults to the awning colour). */
  trim?: string;
}

const GOODS_X: Record<Goods, number[]> = {
  ice: [-60, -20, 20, 60],
  apples: [-70, -42, -14, 14, 42, 70],
  fishcakes: [-58, -18, 22, 62, 0],
  chimes: [-66, -22, 22, 66],
  fans: [-60, -20, 20, 60],
};

/** Scene centres of the goods on `festivalStall(x, base, s, { goods, count })`. */
export function stallGoodsPoints(x: number, base: number, s: number, goods: Goods, count: number): Pt[] {
  const xs = GOODS_X[goods].slice(0, Math.max(0, Math.min(GOODS_X[goods].length, count)));
  const y = goods === 'chimes' ? -126 : goods === 'apples' ? -122 : goods === 'ice' ? -98 : goods === 'fishcakes' ? -92 : -112;
  return xs.map((gx, i) => [n(x + gx * s), n(base + (goods === 'fishcakes' && i === 4 ? y - 20 : y) * s)] as Pt);
}

/** Tiny picture of the goods for the stall's round emblem, centred on (x, y). */
function goodsIcon(goods: Goods, x: number, y: number, color: string): string {
  switch (goods) {
    case 'ice':
      return path(`M${x - 6} ${y - 1}L${x - 4} ${y + 7}H${x + 4}L${x + 6} ${y - 1}Z`, '#8EC8FF', stroke('#5B8FCB', 1.4)) + path(`M${x - 7} ${y - 1}C${x - 7} ${y - 9} ${x + 7} ${y - 9} ${x + 7} ${y - 1}Z`, color, stroke(darken(color, 0.3), 1.4));
    case 'apples':
      return path(`M${x} ${y + 3}V${y + 9}`, 'none', stroke('#B99B72', 2)) + circle(x, y - 1, 6, '#F26A7E', stroke('#B4485A', 1.4));
    case 'fishcakes':
      return fishCake(x, y, 0.3);
    case 'chimes':
      return path(`M${x - 6} ${y + 2}C${x - 6} ${y - 7} ${x + 6} ${y - 7} ${x + 6} ${y + 2}Z`, '#EAF6FF', stroke('#7F9BCB', 1.4)) + rect(x - 2, y + 3, 4, 7, 1, color);
    case 'fans':
      return path(`M${x} ${y + 4}V${y + 9}`, 'none', stroke(F.woodLine, 2)) + circle(x, y - 2, 7, color, stroke(darken(color, 0.3), 1.4));
  }
}

/**
 * A wooden summer-festival stall on (x, base): a little gabled roof, a striped curtain (no
 * writing), a counter with goods and a lantern. ≈ 240 wide × 250 tall at s = 1.
 */
export function festivalStall(x: number, base: number, s = 1, o: StallOpts = {}): string {
  const aw = o.awning ?? F.red;
  const st = o.stripe ?? '#FFF6E6';
  const al = darken(aw, 0.36);
  const roof = o.roof ?? '#8FA8E0';
  const rl = darken(roof, 0.36);
  const goods = o.goods ?? 'ice';
  const count = o.count ?? 3;
  const cols = o.colors ?? [F.brights[0], F.brights[4], F.brights[5], F.brights[2], F.brights[3], F.brights[1]];
  let a = vshadow(0, 0, 126, 9, 0.18);
  // posts
  for (const px of [-104, 104]) a += tube(`M${px} 0V-196`, F.wood, 8, F.woodLine, 5);
  // back wall
  a += rect(-98, -176, 196, 110, 2, '#F6E6D6', stroke(F.woodLine, 2.2)) + rect(-98, -176, 196, 110, 2, P.ink, { opacity: 0.07 });
  if (o.lit) a += softGlow(0, -120, 96, '#FFE7A0', 0.9);
  // roof
  a += path('M-126 -184L0 -232L126 -184L118 -174L0 -218L-118 -174Z', roof, stroke(rl, 3));
  a += path('M-112 -184L0 -226L112 -184', 'none', { ...stroke(lighten(roof, 0.45), 2.6), opacity: 0.8 });
  a += circle(0, -226, 5, F.gold, stroke(F.goldDeep, 2));
  // striped curtain (scalloped)
  const k = 8;
  const sw = 232 / k;
  for (let i = 0; i < k; i++) {
    const sx = -116 + i * sw;
    a += path(`M${n(sx)} -184H${n(sx + sw)}V-158Q${n(sx + sw / 2)} -146 ${n(sx)} -158Z`, i % 2 ? st : aw, stroke(al, 2.2));
  }
  a += path('M-118 -184H118', 'none', stroke(al, 3));
  // gable board with a round emblem showing what is sold (a picture, no writing)
  a += path('M-112 -183L0 -217L112 -183Z', lighten(F.wood, 0.35), stroke(F.woodLine, 2.2));
  a += circle(0, -197, 12, '#FFFFFF', stroke(al, 2.4)) + goodsIcon(goods, 0, -197, cols[0]);
  // counter
  a += rect(-112, -70, 224, 10, 4, lighten(F.wood, 0.25), stroke(F.woodLine, 2.8));
  a += rect(-104, -60, 208, 60, 4, url('mfWood'), stroke(F.woodLine, 3));
  for (const px of [-94, -30, 34]) a += rect(px, -52, 60, 44, 5, lighten(F.wood, 0.3), stroke(F.woodLine, 2.2));
  const tr = o.trim ?? aw;
  const tl = darken(tr, 0.36);
  a += circle(-64, -30, 10, tr, stroke(tl, 2)) + circle(64, -30, 10, tr, stroke(tl, 2)) + circle(0, -30, 10, tr, stroke(tl, 2));
  // goods
  const pts = stallGoodsPoints(0, 0, 1, goods, count);
  if (goods === 'ice') pts.forEach(([gx], i) => (a += shavedIce(gx, -70, 0.86, { syrup: cols[i % cols.length], cup: i % 2 ? F.brights[0] : F.brights[2] })));
  if (goods === 'apples') {
    a += rect(-88, -84, 176, 14, 5, F.woodDeep, stroke(F.woodLine, 2.4));
    const apples = o.colors ?? ['#F26A7E'];
    pts.forEach(([gx], i) => (a += candyApple(gx, -80, 0.86, { color: apples[i % apples.length] })));
  }
  if (goods === 'fishcakes') {
    a += ellipse(0, -76, 96, 10, '#FFFFFF', stroke('#B9B0DA', 2.4));
    pts.forEach(([gx, gy], i) => (a += fishCake(gx, gy, 0.8, { flip: i === 4 })));
  }
  if (goods === 'chimes') {
    a += tube('M-98 -150H98', F.woodDeep, 4, F.woodLine, 3);
    pts.forEach(([gx], i) => (a += windChime(gx, -150, 0.62, { color: cols[i % cols.length], strip: cols[(i + 2) % cols.length], pattern: (['dots', 'waves', 'fish', 'dots'] as const)[i % 4] })));
  }
  if (goods === 'fans') {
    a += rect(-84, -84, 168, 14, 5, F.woodDeep, stroke(F.woodLine, 2.4));
    pts.forEach(([gx], i) => (a += roundFan(gx, -112, 0.56, { color: cols[i % cols.length], pattern: (['dots', 'waves', 'stripes', 'blossom'] as const)[i % 4] })));
  }
  if (o.lantern) {
    a += path('M118 -176V-168', 'none', stroke('#9A7AA0', 2));
    if (o.lit) a += circle(118, -142, 40, url('mfLampGlow'));
    a += rect(110, -170, 16, 5, 2, F.gold, stroke(F.goldDeep, 1.6));
    a += ellipse(118, -146, 14, 22, o.lit ? mix(o.lantern, '#FFF4D0', 0.3) : o.lantern, stroke(darken(o.lantern, 0.36), 2.4));
    a += path('M106 -154Q118 -150 130 -154M104 -140Q118 -136 132 -140', 'none', { ...stroke(darken(o.lantern, 0.3), 1.6), opacity: 0.5 });
    a += rect(111, -126, 14, 5, 2, F.gold, stroke(F.goldDeep, 1.6));
    a += ellipse(114, -152, 4, 6, '#FFFFFF', { opacity: 0.5 });
  }
  return place(a, x, base, s);
}

/* ------------------------------------------------------------------ fireworks on the water */

/** A heart-shaped firework (local, centred on 0, 0): two hearts of glowing stars round a bright centre. */
function heartArt(r: number, c1: string, c2: string): string {
  const k = r / 50;
  const heart = 'M0 34C-40 6 -54 -20 -36 -36C-22 -48 -6 -40 0 -26C6 -40 22 -48 36 -36C54 -20 40 6 0 34Z';
  let a = circle(0, 0, r * 1.05, c1, { opacity: 0.1 });
  a += path(heart, c1, { opacity: 0.16, transform: `scale(${n(k)})` });
  // stars all round the heart (round-capped zero-length dashes), then a smaller heart inside
  a += path(heart, 'none', { stroke: c1, 'stroke-width': 7.5, 'stroke-linecap': 'round', 'stroke-dasharray': '0 4', pathLength: 100, transform: `scale(${n(k)})` });
  a += path(heart, 'none', { stroke: c2, 'stroke-width': 5, 'stroke-linecap': 'round', 'stroke-dasharray': '0 6.25', pathLength: 100, transform: `scale(${n(k * 0.62)})` });
  return a + sparkle(0, -2 * k, Math.max(5, r * 0.16), '#FFFFFF');
}

/**
 * A firework in the sky (Lantern Valley's, or a heart with `heart: true`) with its squashed,
 * faded reflection in the water below `wl`.
 */
export function lakeFirework(x: number, y: number, r: number, wl: number, o: { color?: string; color2?: string; rays?: number; style?: FireworkStyle; trail?: boolean; reflect?: boolean; opacity?: number; heart?: boolean } = {}): string {
  const c1 = o.color ?? '#FF9EC4';
  const c2 = o.color2 ?? '#FFE38A';
  let s = o.heart ? place(heartArt(r, c1, c2), x, y, 1) : firework(x, y, r, o);
  if (o.reflect !== false) {
    const ry = wl + (wl - y) * 0.45;
    s += g(o.heart ? heartArt(r, c1, c2) : firework(0, 0, r, { ...o, trail: false }), { transform: `translate(${n(x)} ${n(ry)}) scale(1 -0.45)`, opacity: n(o.opacity ?? 0.35) });
  }
  return s;
}

/** Glimmering streaks of reflected light on dark water, centred on x from y0 to y1. */
export function lightStreak(x: number, y0: number, y1: number, color: string, w = 20, opacity = 0.45): string {
  let d = '';
  const k = Math.max(3, Math.round((y1 - y0) / 12));
  for (let i = 0; i < k; i++) {
    const yy = y0 + ((y1 - y0) * i) / (k - 1);
    const hw = w * (1 - (i / k) * 0.6) * (i % 2 ? 0.6 : 1);
    d += `M${n(x - hw)} ${n(yy)}H${n(x + hw)}`;
  }
  return path(d, 'none', { ...stroke(color, 3.4), opacity });
}

/* ------------------------------------------------------------------ sky & field extras */

/**
 * Hot-air balloon with its envelope centred on (x, y) (≈ 92 wide × 132 tall at s = 1 with the
 * basket). 'stripes' colours every other gore; 'dots' is one colour with big round spots.
 */
export function hotAirBalloon(x: number, y: number, s = 1, o: { color?: string; color2?: string; pattern?: 'stripes' | 'dots'; rider?: string } = {}): string {
  const c = o.color ?? F.brights[1];
  const c2 = o.color2 ?? '#FFF3D6';
  const ln = darken(c, 0.36);
  const env = 'M0 -52C30 -52 46 -30 46 -8C46 16 26 30 14 42H-14C-26 30 -46 16 -46 -8C-46 -30 -30 -52 0 -52Z';
  let a = '';
  // ropes and basket
  a += path('M-13 42L-9 60M13 42L9 60M0 42V60', 'none', stroke(F.woodLine, 2));
  if (o.rider) a += o.rider;
  a += rect(-12, 58, 24, 18, 4, url('mfWood'), stroke(F.woodLine, 2.6)) + path('M-12 64H12', 'none', stroke(F.woodDeep, 2));
  a += path(env, c);
  if ((o.pattern ?? 'stripes') === 'stripes') {
    const us = [-1, -0.866, -0.5, 0, 0.5, 0.866, 1];
    for (let i = 0; i < us.length - 1; i += 2) {
      const u0 = us[i];
      const u1 = us[i + 1];
      a += path(
        `M0 -52C${n(30 * u0)} -52 ${n(46 * u0)} -30 ${n(46 * u0)} -8C${n(46 * u0)} 16 ${n(26 * u0)} 30 ${n(14 * u0)} 42L${n(14 * u1)} 42C${n(26 * u1)} 30 ${n(46 * u1)} 16 ${n(46 * u1)} -8C${n(46 * u1)} -30 ${n(30 * u1)} -52 0 -52Z`,
        c2,
      );
    }
  } else {
    for (const [dx, dy, r] of [
      [-22, -24, 8],
      [10, -34, 7],
      [26, -6, 8],
      [-4, -4, 9],
      [-30, 6, 6],
      [12, 22, 7],
      [-14, 24, 6],
    ] as Array<[number, number, number]>)
      a += circle(dx, dy, r, c2);
  }
  a += path('M-14 42H14', 'none', stroke(ln, 5));
  a += path(env, 'none', stroke(ln, 3));
  a += shine(-26, -26, 8, 14, 20, 0.55);
  return place(a, x, y, s);
}

/**
 * A paper pinwheel on a stick: the hub at (x, y), the stick hanging 62 below it. Four blades in
 * `colors` (cycled). ≈ 60 across at s = 1.
 */
export function pinwheel(x: number, y: number, s = 1, o: { colors?: string[]; rot?: number } = {}): string {
  const cols = o.colors ?? [F.brights[0], F.brights[5], F.brights[2], F.brights[4]];
  let a = path('M0 0V62', 'none', stroke(F.woodLine, 6)) + path('M0 0V62', 'none', stroke(F.wood, 3.4));
  for (let i = 0; i < 4; i++) {
    const c = cols[i % cols.length];
    a += g(path('M0 0L-3 -29C10 -32 26 -22 24 -6Z', c, stroke(darken(c, 0.34), 2.4)) + path('M0 0L24 -6C18 -2 10 0 0 0Z', darken(c, 0.12)), { transform: `rotate(${i * 90})` });
  }
  a += circle(0, 0, 4.5, F.gold, stroke(F.goldDeep, 2));
  return place(a, x, y, s, false, o.rot ?? 0);
}

/**
 * A flat flower bed in the field (seen at a slant), centred on (x, y): a heart or star of
 * magenta phlox with a white phlox rim, ≈ 1.04·w wide.
 */
export function phloxBed(x: number, y: number, w: number, o: { shape?: 'heart' | 'star'; color?: string; rim?: string } = {}): string {
  const c = o.color ?? F.phlox[1];
  const rim = o.rim ?? '#FFFFFF';
  let d: string;
  if ((o.shape ?? 'heart') === 'heart') d = 'M0 34C-40 6 -54 -20 -36 -36C-22 -48 -6 -40 0 -26C6 -40 22 -48 36 -36C54 -20 40 6 0 34Z';
  else {
    d = '';
    for (let i = 0; i < 10; i++) {
      const [px, py] = polar(0, 2, i % 2 ? 23 : 54, i * 36);
      d += `${i ? 'L' : 'M'}${n(px)} ${n(py)}`;
    }
    d += 'Z';
  }
  const k = w / 100;
  let a = path(d, rim, { ...stroke(rim, 16), 'stroke-linejoin': 'round' });
  a += path(d, 'none', { ...stroke(darken(c, 0.2), 2.2), opacity: 0.5, transform: 'translate(0 7)' });
  a += path(d, c, { ...stroke(darken(c, 0.26), 2.6), 'stroke-linejoin': 'round' });
  for (const [dx, dy] of [
    [0, -6],
    [-14, 2],
    [14, 2],
    [-8, 14],
    [8, 14],
    [0, 6],
  ] as Pt[])
    a += circle(dx, dy, 3.4, lighten(c, 0.55));
  return g(a, { transform: `translate(${n(x)} ${n(y)}) scale(${n(k)} ${n(k * 0.58)})` });
}

/* ------------------------------------------------------------------ picnic mat */

/** A picnic mat seen from the front, centred on (x, y) and `w` wide: 'stripes' or 'checks'. */
export function picnicMat(x: number, y: number, w: number, o: { color?: string; color2?: string; pattern?: 'stripes' | 'checks' } = {}): string {
  const c = o.color ?? '#FFC4D8';
  const c2 = o.color2 ?? '#FFFFFF';
  const h = w * 0.26;
  const hw = w / 2;
  const top = hw * 0.82;
  const shape = `M${n(x - top)} ${n(y - h / 2)}H${n(x + top)}L${n(x + hw)} ${n(y + h / 2)}H${n(x - hw)}Z`;
  let s = path(shape, c2, stroke(darken(c, 0.3), 2.8));
  const k = 8;
  const rows = 4;
  const checks = o.pattern === 'checks';
  // a grid of cells in perspective: stripes colour every other column, checks every other cell
  for (let j = 0; j < rows; j++) {
    const y0 = y - h / 2 + (h * j) / rows;
    const y1 = y - h / 2 + (h * (j + 1)) / rows;
    const w0 = top + (hw - top) * (j / rows);
    const w1 = top + (hw - top) * ((j + 1) / rows);
    for (let i = 0; i < k; i++) {
      if (checks ? (i + j) % 2 === 1 : i % 2 === 1) continue;
      const a0 = x - w0 + (2 * w0 * i) / k;
      const a1 = x - w0 + (2 * w0 * (i + 1)) / k;
      const b0 = x - w1 + (2 * w1 * i) / k;
      const b1 = x - w1 + (2 * w1 * (i + 1)) / k;
      s += path(`M${n(a0)} ${n(y0)}H${n(a1)}L${n(b1)} ${n(y1)}H${n(b0)}Z`, c);
    }
  }
  s += path(shape, 'none', stroke(darken(c, 0.3), 2.8));
  return s;
}

export { mix, lighten, darken };
