/**
 * Mount Kilimanjaro — scenery & props.
 *
 * Stepping into the postcard: the broad, snow-capped mountain rising above the clouds, with a
 * green forest belt round its foot, a pale heath band, lilac alpine rock and a wide white cap
 * with glacier tongues; its jagged little sister peak beside it. Down below, golden savanna with
 * acacias (borrowed from Savanna Safari), banana plants and coffee bushes at the trailhead. Up
 * the trail, a misty cloud forest with mossy trees, tree ferns, a waterfall and a camp of little
 * dome tents. At the top: a sea of clouds, striped glacier ice cliffs, giant groundsels and
 * fuzzy giant lobelias, a stone cairn and plain patterned pennants for the summit party.
 *
 * Same rules as every Little Wonder world: soft pastels, plum-tinted outlines, light from the
 * upper left, every function returns SVG markup drawn around an anchor (usually the ground
 * contact point) and every bit a level may want to change is a parameter. Include `kiliDefs()`
 * once per picture (it already includes `savannaDefs()`).
 *
 * Times of day: `time: 'day' | 'sunset' | 'dawn' | 'night'` (the same names as Savanna Safari).
 */
import { P, circle, cloud, darken, defs, ellipse, g, lighten, linear, mix, n, path, polar, puff, radial, range, rainbow, rect, rng, shine, sparkle, stroke, url } from '../../art/kit.ts';
import type { Mood } from '../../art/kit.ts';
import {
  SV,
  acacia,
  aloe,
  basket,
  bigSun,
  bloom,
  boulder,
  bunting,
  bush,
  campfire,
  farPlain,
  farTrees,
  flowerPatch,
  footprints,
  fruit,
  grassTuft,
  gshadow,
  haze,
  kopje,
  lantern,
  moon,
  patternRect,
  place,
  savannaDefs,
  savannaGround,
  softGlow,
  songbird,
  stars,
  streakCloud,
  sun,
  tallGrass,
  toScene,
} from '../savanna-safari/props.ts';
import type { Pattern, Time } from '../savanna-safari/props.ts';

export {
  SV,
  acacia,
  aloe,
  basket,
  bigSun,
  bloom,
  boulder,
  bunting,
  bush,
  campfire,
  cloud,
  farPlain,
  farTrees,
  flowerPatch,
  footprints,
  fruit,
  grassTuft,
  gshadow,
  haze,
  kopje,
  lantern,
  moon,
  patternRect,
  place,
  savannaGround,
  softGlow,
  songbird,
  sparkle,
  stars,
  streakCloud,
  sun,
  tallGrass,
  toScene,
  P,
};
export type { Pattern, Time };

/* ------------------------------------------------------------------ palette */

/** Mountain tones: lilac rock, snow and glacier ice, forest and moss greens, groundsel sage, warm bark and straw. */
export const KI = {
  rock: '#CFC5EE',
  rockDeep: '#ADA0DA',
  rockLine: '#8274B6',
  snow: '#FFFFFF',
  snowShade: '#E3E8FA',
  snowLine: '#A9B3DE',
  ice: '#D9F3FC',
  iceDeep: '#A6DAF0',
  iceLine: '#62A8CC',
  forest: '#86C79A',
  forestDeep: '#62AE80',
  forestLine: '#3F7E62',
  moss: '#B2DE8E',
  mossDeep: '#86C576',
  mossLine: '#4F8C5E',
  lichen: '#DDEDC0',
  heath: '#D6DDA8',
  bark: '#C59C86',
  barkDeep: '#A27764',
  barkLine: '#734F42',
  straw: '#EED7A2',
  strawDeep: '#D4B072',
  strawLine: '#9A7544',
  sage: '#A9D3A0',
  sageDeep: '#7FB98A',
  sageLine: '#4D8466',
  stone: '#D8CDE6',
  stoneDeep: '#B7A7CF',
  stoneLine: '#7F6C9E',
  water: '#ACE6F0',
  waterDeep: '#78C8DF',
  waterLine: '#4D9DBE',
  wood: '#E6B78C',
  woodLine: '#8A5A3E',
  coral: '#FF8F7A',
  marigold: '#FFC35C',
  sky: '#7FC8FF',
  violet: '#A98BFF',
  mint: '#6FD6A4',
  pink: '#FF8FB8',
  lemon: '#FFE27A',
  glow: '#FFE7A0',
  /** Bright pastel accents for tents, pennants, hats and backpacks (distinct at a glance). */
  brights: ['#FF8F7A', '#FFC35C', '#7FC8FF', '#A98BFF', '#6FD6A4', '#FF8FB8'] as string[],
} as const;

const ROCK: Record<Time, string> = { day: 'kiRockDay', sunset: 'kiRockSunset', dawn: 'kiRockDawn', night: 'kiRockNight' };
const ROCK_LINE: Record<Time, string> = { day: '#8D80C6', sunset: '#B585B4', dawn: '#9682C4', night: '#4D4996' };
const SKY: Record<Time, string> = { day: 'kiSkyDay', sunset: 'kiSkySunset', dawn: 'kiSkyDawn', night: 'kiSkyNight' };
const TINT: Record<Time, string> = { day: '#FFFFFF', sunset: '#FFB3A8', dawn: '#F7B2D0', night: '#5A5FB8' };

/* ------------------------------------------------------------------ gradients */

/** Mount Kilimanjaro gradients (ids prefixed `ki`) plus the Savanna Safari ones. Include once per picture. */
export function kiliDefs(): string {
  return (
    savannaDefs() +
    linear('kiSkyDay', [
      [0, '#86CBFF'],
      [0.45, '#BDE6FF'],
      [0.8, '#E9F6FF'],
      [1, '#FFF3DE'],
    ]) +
    linear('kiSkySunset', [
      [0, '#A99BE8'],
      [0.35, '#E6A4D4'],
      [0.65, '#FFB7A0'],
      [0.88, '#FFD49A'],
      [1, '#FFE9B4'],
    ]) +
    linear('kiSkyDawn', [
      [0, '#8593E2'],
      [0.3, '#B79DE6'],
      [0.55, '#F2A9CF'],
      [0.78, '#FFC3A8'],
      [1, '#FFE8BA'],
    ]) +
    linear('kiSkyNight', [
      [0, '#2F3888'],
      [0.6, '#4E52A8'],
      [1, '#7B6CBE'],
    ]) +
    linear('kiRockDay', [
      [0, '#B9AEE8'],
      [0.6, '#D0C7F3'],
      [1, '#E4DDF8'],
    ]) +
    linear('kiRockSunset', [
      [0, '#C49CD9'],
      [1, '#F2BED2'],
    ]) +
    linear('kiRockDawn', [
      [0, '#A898DC'],
      [1, '#E9BAD6'],
    ]) +
    linear('kiRockNight', [
      [0, '#5D5AAA'],
      [1, '#7B71BC'],
    ]) +
    linear('kiSnow', [
      [0, '#FFFFFF'],
      [1, '#E9EEFF'],
    ]) +
    linear('kiSnowGlow', [
      [0, '#FFF7F4'],
      [1, '#FFD6E2'],
    ]) +
    linear('kiSnowGround', [
      [0, '#FFFFFF'],
      [0.5, '#F4F6FF'],
      [1, '#E2E7FA'],
    ]) +
    linear('kiSnowGroundDawn', [
      [0, '#FFF6F6'],
      [0.5, '#FBEFF7'],
      [1, '#E9E0F6'],
    ]) +
    linear('kiIce', [
      [0, '#F4FDFF'],
      [0.5, '#D3F0FB'],
      [1, '#ACDDF2'],
    ]) +
    linear('kiFall', [
      [0, '#F7FEFF'],
      [0.6, '#D4F3FA'],
      [1, '#B3E6F3'],
    ]) +
    linear('kiWater', [
      [0, '#DDF8FB'],
      [1, '#97D7EA'],
    ]) +
    linear('kiForestFloor', [
      [0, '#C9E6A6'],
      [0.5, '#B3DB98'],
      [1, '#98CB8A'],
    ]) +
    linear('kiMeadow', [
      [0, '#E9F0B4'],
      [0.45, '#D5E8A4'],
      [1, '#BBDC96'],
    ]) +
    linear('kiForestFloorDusk', [
      [0, '#E8D9A8'],
      [0.45, '#CFD79C'],
      [1, '#A9C893'],
    ]) +
    linear('kiMist', [
      [0, '#FFFFFF', 0],
      [0.5, '#FFFFFF', 0.7],
      [1, '#FFFFFF', 0],
    ]) +
    linear('kiBark', [
      [0, '#D9B29C'],
      [1, '#B5876F'],
    ], 0, 0, 1, 0) +
    radial('kiGlow', [
      [0, '#FFF6C8', 0.95],
      [0.45, '#FFE39A', 0.45],
      [1, '#FFD27A', 0],
    ])
  );
}

/** Wrap defs for a sticker or badge that uses this world's gradients. */
export const kiliSheet = (): string => defs(kiliDefs());

/* ------------------------------------------------------------------ small helpers */

const clamp = (v: number, lo: number, hi: number): number => Math.max(lo, Math.min(hi, v));

/** Smooth path through points (quadratic midpoints). Starts with M. */
export function smooth(pts: Array<readonly [number, number]>): string {
  let d = `M${n(pts[0][0])} ${n(pts[0][1])}`;
  for (let i = 1; i < pts.length - 1; i++) {
    const mx = (pts[i][0] + pts[i + 1][0]) / 2;
    const my = (pts[i][1] + pts[i + 1][1]) / 2;
    d += `Q${n(pts[i][0])} ${n(pts[i][1])} ${n(mx)} ${n(my)}`;
  }
  const last = pts[pts.length - 1];
  return d + `L${n(last[0])} ${n(last[1])}`;
}

/** Continue a path smoothly through points (no leading M). */
function smoothOn(pts: Array<readonly [number, number]>): string {
  let d = '';
  for (let i = 0; i < pts.length - 1; i++) {
    const mx = (pts[i][0] + pts[i + 1][0]) / 2;
    const my = (pts[i][1] + pts[i + 1][1]) / 2;
    d += `Q${n(pts[i][0])} ${n(pts[i][1])} ${n(mx)} ${n(my)}`;
  }
  const last = pts[pts.length - 1];
  return d + `L${n(last[0])} ${n(last[1])}`;
}

/** Gentle wavy line from x0 to x1 around y. Returns path commands starting with M. */
function wavy(x0: number, x1: number, y: number, amp: number, seed: number, seg = 6): string {
  const r = rng(seed);
  const step = (x1 - x0) / seg;
  let d = `M${n(x0)} ${n(y + (r() - 0.5) * amp)}`;
  for (let i = 0; i < seg; i++) d += `Q${n(x0 + step * (i + 0.5))} ${n(y + (r() - 0.5) * amp * 2)} ${n(x0 + step * (i + 1))} ${n(y + (r() - 0.5) * amp)}`;
  return d;
}

/* ------------------------------------------------------------------ sky & clouds */

/** Full-picture sky for a time of day (Kilimanjaro's own, a touch cooler and higher than the savanna's). */
export function kiliSky(time: Time = 'day', o: { w?: number; h?: number } = {}): string {
  return rect(0, 0, o.w ?? 800, o.h ?? 600, 0, url(SKY[time]));
}

/**
 * A long bumpy cloud band from x0 to x1 sitting on y (its flat underside), `h` tall. Used for
 * the cloud ring round the mountain's waist and for the rows of the sea of clouds.
 */
export function cloudBand(x0: number, x1: number, y: number, h: number, o: { color?: string; shade?: string; seed?: number; opacity?: number; bumps?: number } = {}): string {
  const w = x1 - x0;
  const k = o.bumps ?? Math.max(3, Math.round(w / (h * 1.5)));
  const step = w / k;
  // the same seed for both copies, so the shade has exactly the bumps of the front body
  const body = (dy: number) => {
    const r = rng(o.seed ?? 3);
    let d = `M${n(x0)} ${n(y + dy)}Q${n(x0 - h * 0.5)} ${n(y - h * 0.3 + dy)} ${n(x0 + step * 0.2)} ${n(y - h * 0.42 + dy)}`;
    for (let i = 0; i < k; i++) {
      const xa = x0 + step * (i + 0.2);
      const xb = Math.min(x1 - step * 0.2, x0 + step * (i + 1.2));
      const top = y - h * (0.75 + r() * 0.35) + dy;
      d += `C${n(xa + step * 0.05)} ${n(top)} ${n(xb - step * 0.05)} ${n(top)} ${n(xb)} ${n(y - h * (0.36 + r() * 0.12) + dy)}`;
    }
    d += `Q${n(x1 + h * 0.5)} ${n(y - h * 0.3 + dy)} ${n(x1)} ${n(y + dy)}Q${n((x0 + x1) / 2)} ${n(y + h * 0.18 + dy)} ${n(x0)} ${n(y + dy)}Z`;
    return d;
  };
  const fill = o.color ?? '#FFFFFF';
  const shade = o.shade ?? '#E6E4FA';
  const hl = path(`M${n(x0 + step * 0.4)} ${n(y - h * 0.62)}Q${n(x0 + step * 0.7)} ${n(y - h * 0.95)} ${n(x0 + step * 1.05)} ${n(y - h * 0.82)}`, 'none', { ...stroke('#FFFFFF', Math.max(2, h * 0.12)), opacity: 0.9 });
  return g(path(body(h * 0.16), shade) + path(body(0), fill) + hl, { opacity: o.opacity });
}

/** A whole sea of clouds below the summit: `rows` bumpy bands from y (top of the first row) to the bottom. */
export function cloudSea(y: number, o: { w?: number; h?: number; time?: Time; rows?: number; seed?: number } = {}): string {
  const w = o.w ?? 800;
  const bottom = o.h ?? y + 120;
  const time = o.time ?? 'day';
  const rows = o.rows ?? 4;
  const tint = TINT[time];
  let s = rect(-10, y + 10, w + 20, bottom - y, 0, mix('#FFFFFF', tint, 0.22));
  for (let i = 0; i < rows; i++) {
    const t = rows === 1 ? 1 : i / (rows - 1);
    const yy = y + ((bottom - y) * (i + 0.6)) / rows;
    const hh = 26 + t * 34;
    const col = mix('#FFFFFF', tint, 0.3 * (1 - t));
    const sh = mix('#E4E2F8', tint, 0.35 * (1 - t) + 0.1);
    s += cloudBand(-40 - (i % 2) * 30, w + 40, yy, hh, { color: col, shade: sh, seed: (o.seed ?? 2) + i * 7 });
  }
  return s;
}

/** A soft horizontal band of mist centred on y, `h` tall (see-through at both edges). */
export function mist(y: number, h: number, o: { w?: number; x?: number; opacity?: number } = {}): string {
  return rect(o.x ?? -10, y - h / 2, (o.w ?? 800) + 20, h, 0, url('kiMist'), { opacity: o.opacity ?? 1 });
}

/** A little wisp of mist (a long soft ellipse stack) centred on (x, y). */
export function wisp(x: number, y: number, w: number, o: { opacity?: number; color?: string } = {}): string {
  const c = o.color ?? '#FFFFFF';
  return g(ellipse(x, y, w / 2, w * 0.06, c, { opacity: 0.45 }) + ellipse(x - w * 0.08, y - w * 0.02, w * 0.34, w * 0.05, c, { opacity: 0.6 }) + ellipse(x + w * 0.12, y + w * 0.015, w * 0.22, w * 0.035, c, { opacity: 0.7 }), { opacity: o.opacity });
}

/* ------------------------------------------------------------------ the mountain */

const K_TOP = 0.93;
/** Height fraction of the side profile at s (0 = foot, 1 = shoulder). */
const kRise = (s: number): number => K_TOP * Math.pow(s * s * (3 - 2 * s), 1.18);

/** Local half-width of the mountain at height fraction t (0 base … K_TOP shoulder) for half-width hw and top half-width th. */
function kHalf(t: number, hw: number, th: number): number {
  if (t >= K_TOP) return th;
  let lo = 0;
  let hi = 1;
  for (let i = 0; i < 24; i++) {
    const mid = (lo + hi) / 2;
    if (kRise(mid) < t) lo = mid;
    else hi = mid;
  }
  const s = (lo + hi) / 2;
  return hw - s * (hw - th);
}

export interface KiliOpts {
  time?: Time;
  /** Snow cap size: 1 = the full cap (default), smaller values give a smaller cap. */
  snow?: number;
  /** Number of glacier tongues hanging from the snow cap (2–8). Default 5. */
  glaciers?: number;
  /** Green forest belt round the foot (default true). */
  forest?: boolean;
  /** Pale heath band above the forest (default true). */
  heath?: boolean;
  /** A ring of white cloud round the mountain's waist. */
  clouds?: boolean;
  /** Draw the jagged little sister peak to the right (default true). */
  mawenzi?: boolean;
  /** Tint the snow cap pink (alpenglow) — default on at sunset and dawn. */
  glow?: boolean;
  /** Outline opacity (far mountains look softer). Default 0.6. */
  line?: number;
  seed?: number;
}

/** Scene points along the top edge of the summit (for placing things on the cap). */
export function kiliSummit(x: number, base: number, w: number, h: number): [number, number] {
  return [x - w * 0.02, base - h];
}

/**
 * Mount Kilimanjaro: a very broad mountain with gently curving sides and a long, flat-topped
 * summit under a big snow cap with glacier tongues. Foot centre (x, base), `w` wide, `h` tall.
 * A dark green forest belt circles the foot, a pale heath band sits above it, and the jagged
 * little sister peak (Mawenzi) peeks out on the right.
 */
export function kiliMountain(x: number, base: number, w: number, h: number, o: KiliOpts = {}): string {
  const time = o.time ?? 'day';
  const hw = w / 2;
  const th = hw * 0.3;
  const line = ROCK_LINE[time];
  const lineOp = o.line ?? 0.6;
  const seed = o.seed ?? 5;
  const r = rng(seed);
  let s = '';

  if (o.mawenzi !== false) s += mawenzi(x + w * 0.31, base, w * 0.36, h * 0.6, { time, line: lineOp });

  // silhouette: left foot → shoulder → gentle domed plateau → right shoulder → right foot
  const N = 14;
  const left: Array<[number, number]> = range(N + 1).map((i) => {
    const sv = i / N;
    return [x - hw + sv * (hw - th), base - kRise(sv) * h];
  });
  const top: Array<[number, number]> = range(9).map((i) => {
    const u = (i + 1) / 10;
    const dome = Math.pow(Math.sin(Math.PI * u), 0.7) * (1 - 0.25 * u);
    return [x - th + 2 * th * u, base - h * (K_TOP + (1 - K_TOP) * dome)];
  });
  const right: Array<[number, number]> = left.map(([lx, ly]) => [2 * x - lx, ly] as [number, number]).reverse();
  const outline = [...left, ...top, ...right];
  const sil = smooth(outline) + 'Z';
  s += path(sil, url(ROCK[time]));

  // the shaded east side
  const shadeTop = top[4];
  s += path(`M${n(shadeTop[0])} ${n(shadeTop[1])}${smoothOn([...top.slice(5), ...right])}L${n(x + hw * 0.28)} ${n(base)}Q${n(x + hw * 0.12)} ${n(base - h * 0.55)} ${n(shadeTop[0])} ${n(shadeTop[1])}Z`, darken(time === 'night' ? '#7B71BC' : '#C9BEEE', 0.18), { opacity: 0.38 });

  // soft gullies down the slopes
  let gul = '';
  for (const [fx, len] of [
    [-0.55, 0.42],
    [-0.3, 0.5],
    [-0.08, 0.36],
    [0.18, 0.46],
    [0.44, 0.4],
  ] as const) {
    const t0 = 0.74;
    const half = kHalf(t0, hw, th);
    const sx = x + fx * half;
    const ex = x + fx * kHalf(t0 - len, hw, th) * 0.96;
    gul += `M${n(sx)} ${n(base - h * t0)}Q${n((sx + ex) / 2 + fx * 8)} ${n(base - h * (t0 - len / 2))} ${n(ex)} ${n(base - h * (t0 - len))}`;
  }
  s += path(gul, 'none', { ...stroke(line, 2.6), opacity: 0.22 });

  // heath band (pale sage, soft wavy top)
  const tf = 0.22;
  if (o.heath !== false) {
    const th2 = 0.44;
    const hwH = kHalf(th2, hw, th);
    const hwF = kHalf(tf - 0.02, hw, th);
    const tint = { day: '#D5E3AE', sunset: '#F0CDB0', dawn: '#DCC8DC', night: '#6E6AB0' }[time];
    s += path(`${wavy(x - hwH, x + hwH, base - h * th2, h * 0.03, seed + 1, 5)}L${n(x + hwF)} ${n(base - h * (tf - 0.02))}L${n(x - hwF)} ${n(base - h * (tf - 0.02))}Z`, tint, { opacity: 0.85 });
  }

  // forest belt round the foot: a bumpy band of tree crowns
  if (o.forest !== false) {
    const col = { day: KI.forest, sunset: '#B6AE9E', dawn: '#A9A8C4', night: '#55599E' }[time];
    const deep = { day: KI.forestDeep, sunset: '#9C9484', dawn: '#9090B4', night: '#474B8E' }[time];
    const hwF = kHalf(tf, hw, th);
    const br = Math.max(6, w * 0.017);
    const k = Math.max(6, Math.round((hwF * 2) / (br * 2)));
    const step = (hwF * 2) / k;
    let d = `M${n(x - hwF)} ${n(base - h * tf)}`;
    for (let i = 0; i < k; i++) {
      const xb = x - hwF + step * (i + 1);
      const lift = (r() - 0.3) * br * 0.8;
      d += `Q${n(xb - step / 2)} ${n(base - h * tf - br * 1.5 - lift)} ${n(xb)} ${n(base - h * tf + (i === k - 1 ? 0 : br * 0.1))}`;
    }
    d += smoothOn(right.filter(([, ly]) => ly > base - h * tf + 1)) + `L${n(x - hw)} ${n(base)}` + smoothOn(left.filter(([, ly]) => ly > base - h * tf + 1)) + 'Z';
    s += path(d, col);
    // a second, deeper row of crowns for texture
    let d2 = '';
    const hw2 = kHalf(tf * 0.55, hw, th) * 0.94;
    const k2 = Math.max(5, Math.round((hw2 * 2) / (br * 2.6)));
    const st2 = (hw2 * 2) / k2;
    for (let i = 0; i < k2; i++) {
      const cx = x - hw2 + st2 * (i + 0.5);
      const yb = base - h * tf * (0.5 + (i % 3) * 0.06) + br * 0.6;
      d2 += `M${n(cx - st2 * 0.48)} ${n(yb)}Q${n(cx)} ${n(yb - br * 2.1)} ${n(cx + st2 * 0.48)} ${n(yb)}Z`;
    }
    s += path(d2, deep, { opacity: 0.55 });
  }

  // the snow cap with glacier tongues
  const snow = clamp(o.snow ?? 1, 0.4, 1.4);
  const tc = 1 - 0.22 * snow;
  const capHalf = kHalf(tc, hw, th);
  const capSide = (side: Array<[number, number]>) => side.filter(([, ly]) => ly <= base - h * tc);
  const capL = capSide(left);
  const capR = capSide(right);
  const xL = x - capHalf;
  const xR = x + capHalf;
  const yC = base - h * tc;
  const gk = clamp(Math.round(o.glaciers ?? 5), 2, 8);
  const span = xR - xL;
  const rr = rng(seed + 4);
  // alternate gaps and tongues of uneven widths, right to left
  const wts = range(gk * 2 + 1).map((i) => (i % 2 ? 0.9 + rr() * 1.1 : 0.45 + rr() * 0.9));
  const wsum = wts.reduce((p, q) => p + q, 0);
  const tips: Array<[number, number, number]> = [];
  let edge = '';
  let cur = xR;
  let cy0 = yC;
  for (let i = 0; i < wts.length; i++) {
    const wd = (wts[i] / wsum) * span;
    const b = cur - wd;
    const yb = i === wts.length - 1 ? yC : yC + (rr() - 0.5) * h * 0.03;
    if (i % 2 === 0) {
      // a gap: a little scalloped bump between two tongues
      const bump = h * (0.006 + rr() * 0.02);
      edge += `Q${n(cur - wd * 0.5)} ${n(Math.min(cy0, yb) - bump)} ${n(b)} ${n(yb)}`;
    } else {
      // a rounded glacier tongue licking down the rock, its tip pushed left or right
      const dep = h * (0.035 + rr() * 0.085) * snow;
      const tx = cur - wd * (0.38 + rr() * 0.24);
      const ty = Math.max(cy0, yb) + dep;
      edge += `C${n(cur - wd * 0.04)} ${n(cy0 + dep * 0.75)} ${n(tx + wd * 0.26)} ${n(ty)} ${n(tx)} ${n(ty)}`;
      edge += `C${n(tx - wd * 0.26)} ${n(ty)} ${n(b + wd * 0.04)} ${n(yb + dep * 0.75)} ${n(b)} ${n(yb)}`;
      tips.push([tx, ty, wd]);
    }
    cur = b;
    cy0 = yb;
  }
  const capPts: Array<[number, number]> = [[xL, yC], ...capL, ...top, ...capR, [xR, yC]];
  const cap = smooth(capPts) + edge + 'Z';
  const glow = o.glow ?? (time === 'sunset' || time === 'dawn');
  s += path(cap, url(glow ? 'kiSnowGlow' : 'kiSnow'), { ...stroke(time === 'night' ? '#B9B6E8' : glow ? '#E3B6CF' : KI.snowLine, 2.6) });
  // cap shading on the east, ice-cliff stripes and a shine
  s += path(`M${n(top[5][0])} ${n(top[5][1] + 2)}${smoothOn([...top.slice(6), ...capR, [xR, yC]])}L${n(xR - span * 0.3)} ${n(yC + 2)}Q${n(x + th * 0.25)} ${n(yC - h * 0.06)} ${n(top[5][0])} ${n(top[5][1] + 2)}Z`, glow ? '#F7C6D8' : KI.snowShade, { opacity: 0.8 });
  // blue ice-cliff lines in each tongue
  let stripes = '';
  tips.forEach(([tx, ty, wd]) => {
    stripes += `M${n(tx - wd * 0.14)} ${n(ty - h * 0.07)}v${n(h * 0.045)}M${n(tx + wd * 0.12)} ${n(ty - h * 0.065)}v${n(h * 0.035)}`;
  });
  s += path(stripes, 'none', { ...stroke(glow ? '#E3A9C6' : KI.iceDeep, Math.max(1.8, w * 0.003)), opacity: 0.32 });
  s += path(`M${n(x - th * 0.9)} ${n(base - h * 0.955)}Q${n(x - th * 0.5)} ${n(base - h * 0.995)} ${n(x - th * 0.1)} ${n(base - h * 0.99)}`, 'none', { ...stroke('#FFFFFF', Math.max(2.5, w * 0.006)), opacity: 0.95 });

  // outline last so every band sits inside it
  s += path(sil, 'none', { ...stroke(line, Math.max(2.4, w * 0.0035)), opacity: lineOp });

  if (o.clouds) {
    const tcl = 0.44;
    const half = kHalf(tcl, hw, th);
    s += cloudBand(x - half * 1.1, x - half * 0.02, base - h * tcl, h * 0.15, { seed: seed + 11, shade: mix('#E6E4FA', TINT[time], 0.25), color: mix('#FFFFFF', TINT[time], 0.12) });
    s += cloudBand(x + half * 0.12, x + half * 1.14, base - h * (tcl - 0.04), h * 0.13, { seed: seed + 3, shade: mix('#E6E4FA', TINT[time], 0.25), color: mix('#FFFFFF', TINT[time], 0.12) });
  }
  return s;
}

/** The jagged little sister peak (Mawenzi): foot centre (x, base), `w` wide, `h` tall. */
export function mawenzi(x: number, base: number, w: number, h: number, o: { time?: Time; line?: number; snow?: boolean } = {}): string {
  const time = o.time ?? 'day';
  const fill = { day: '#BDB1E4', sunset: '#C99BCB', dawn: '#AE97D6', night: '#57549E' }[time];
  const line = ROCK_LINE[time];
  const hw = w / 2;
  const pk = (fx: number, fy: number): string => `${n(x + fx * hw)} ${n(base - fy * h)}`;
  const d =
    `M${pk(-1, 0)}C${pk(-0.7, 0.12)} ${pk(-0.5, 0.6)} ${pk(-0.36, 0.8)}` +
    `L${pk(-0.3, 0.92)}L${pk(-0.2, 0.84)}L${pk(-0.1, 1)}L${pk(0.02, 0.86)}L${pk(0.12, 0.95)}L${pk(0.22, 0.8)}L${pk(0.3, 0.86)}` +
    `C${pk(0.48, 0.6)} ${pk(0.7, 0.14)} ${pk(1, 0)}Z`;
  let s = path(d, fill);
  s += path(`M${pk(-0.1, 1)}L${pk(0.02, 0.86)}L${pk(0.12, 0.95)}L${pk(0.22, 0.8)}L${pk(0.3, 0.86)}C${pk(0.48, 0.6)} ${pk(0.7, 0.14)} ${pk(1, 0)}L${pk(0.1, 0)}Q${pk(0.05, 0.5)} ${pk(-0.1, 1)}Z`, darken(fill, 0.14), { opacity: 0.5 });
  if (o.snow !== false) {
    const dab = (fx: number, fy: number, k: number) => path(`M${pk(fx - 0.07 * k, fy - 0.04 * k)}Q${pk(fx, fy + 0.03 * k)} ${pk(fx + 0.07 * k, fy - 0.05 * k)}L${pk(fx + 0.03 * k, fy - 0.12 * k)}L${pk(fx - 0.02 * k, fy - 0.07 * k)}Z`, '#FFFFFF', { opacity: 0.92 });
    s += dab(-0.1, 0.97, 1) + dab(0.12, 0.92, 0.8) + dab(-0.3, 0.88, 0.7) + dab(0.3, 0.82, 0.6);
  }
  s += path(d, 'none', { ...stroke(line, Math.max(2.2, w * 0.008)), opacity: o.line ?? 0.6 });
  return s;
}

/* ------------------------------------------------------------------ glaciers, snow & summit */

/**
 * A summit glacier: a wide block of striped blue ice with a puffy snow top, icicles under the
 * overhang and a soft blue shadow at its foot. Foot centre (x, base), `w` × `h`.
 */
export function glacier(x: number, base: number, w: number, h: number, o: { icicles?: number; flip?: boolean; seed?: number; time?: Time; cave?: boolean } = {}): string {
  const hw = w / 2;
  const r = rng(o.seed ?? 6);
  const top: Array<[number, number]> = range(7).map((i) => {
    const t = i / 6;
    return [-hw + w * 0.04 + t * (w * 0.92), -h * (0.86 + (r() - 0.5) * 0.12 - (t > 0.6 ? 0.08 : 0))] as [number, number];
  });
  const face = `M${n(-hw)} 0L${n(top[0][0])} ${n(top[0][1])}` + smoothOn(top.slice(1)) + `L${n(hw)} 0Z`;
  let a = ellipse(0, 2, hw * 1.02, h * 0.07, '#9FB4E6', { opacity: 0.35 });
  a += path(face, url('kiIce'), stroke(KI.iceLine, 3.4));
  // vertical ice stripes
  let st = '';
  let st2 = '';
  for (let i = 0; i < 11; i++) {
    const t = (i + 0.5) / 11;
    const xx = -hw + w * 0.06 + t * w * 0.88;
    const len = h * (0.35 + r() * 0.4);
    const y0 = -h * 0.7;
    const seg = `M${n(xx)} ${n(y0 + r() * 8)}V${n(y0 + len)}`;
    if (i % 2) st += seg;
    else st2 += seg;
  }
  a += path(st, 'none', { ...stroke(KI.iceDeep, Math.max(3, w * 0.012)), opacity: 0.6 }) + path(st2, 'none', { ...stroke('#FFFFFF', Math.max(3, w * 0.01)), opacity: 0.75 });
  // a darker band at the foot
  a += path(`M${n(-hw + 4)} ${n(-h * 0.12)}Q0 ${n(-h * 0.18)} ${n(hw - 4)} ${n(-h * 0.1)}L${n(hw)} 0H${n(-hw)}Z`, KI.iceDeep, { opacity: 0.45 });
  if (o.cave) {
    a += path(`M${n(-w * 0.14)} 0C${n(-w * 0.14)} ${n(-h * 0.42)} ${n(w * 0.14)} ${n(-h * 0.42)} ${n(w * 0.14)} 0Z`, '#8CC4E6', stroke(KI.iceLine, 3));
    a += path(`M${n(-w * 0.09)} 0C${n(-w * 0.09)} ${n(-h * 0.28)} ${n(w * 0.09)} ${n(-h * 0.28)} ${n(w * 0.09)} 0Z`, '#6FAED8');
  }
  // snow on top, overhanging a little
  const snowTop: Array<[number, number]> = top.map(([tx, ty], i) => [tx, ty - h * 0.08 - (i % 2 ? 4 : 0)] as [number, number]);
  let sd = `M${n(-hw - 6)} ${n(top[0][1] + h * 0.06)}L${n(snowTop[0][0])} ${n(snowTop[0][1])}` + smoothOn(snowTop.slice(1)) + `L${n(hw + 6)} ${n(top[6][1] + h * 0.06)}`;
  for (let i = 6; i >= 0; i--) {
    const [tx, ty] = top[i];
    sd += `Q${n(tx + (i === 6 ? 0 : w * 0.077))} ${n(ty + h * 0.1)} ${n(tx)} ${n(ty + h * 0.04)}`;
  }
  sd += 'Z';
  a += path(sd, url('kiSnow'), stroke(KI.snowLine, 3));
  a += path(`M${n(snowTop[1][0])} ${n(snowTop[1][1] + 5)}Q${n(snowTop[2][0])} ${n(snowTop[2][1] - 3)} ${n(snowTop[3][0])} ${n(snowTop[3][1] + 4)}`, 'none', { ...stroke('#FFFFFF', 4), opacity: 0.9 });
  // icicles
  const k = clamp(o.icicles ?? 5, 0, 9);
  let ic = '';
  for (let i = 0; i < k; i++) {
    const t = (i + 0.5) / k;
    const ix = -hw + w * 0.1 + t * w * 0.8;
    const seg = Math.min(5, Math.floor(t * 6));
    const iy = top[seg][1] + (top[seg + 1][1] - top[seg][1]) * (t * 6 - seg) + h * 0.05;
    const len = 12 + (i % 3) * 6;
    ic += `M${n(ix - 4.5)} ${n(iy)}L${n(ix)} ${n(iy + len)}L${n(ix + 4.5)} ${n(iy)}Z`;
  }
  if (ic) a += path(ic, '#F2FBFF', stroke(KI.iceLine, 2));
  a += sparkle(-hw * 0.5, -h * 0.5, 7) + sparkle(hw * 0.4, -h * 0.35, 5);
  return place(a, x, base, 1, !!o.flip);
}

/** Snowy summit ground from a wavy top edge around y down to the bottom, with soft blue drifts. */
export function snowField(y: number, o: { w?: number; h?: number; seed?: number; wave?: number; time?: Time; marks?: number } = {}): string {
  const w = o.w ?? 800;
  const h = o.h ?? 600;
  const seed = o.seed ?? 7;
  const dawn = o.time === 'dawn' || o.time === 'sunset';
  const edge = wavy(-10, w + 10, y, o.wave ?? 10, seed, Math.max(4, Math.round(w / 160)));
  let s = path(`${edge}V${h + 10}H-10Z`, url(dawn ? 'kiSnowGroundDawn' : 'kiSnowGround'));
  s += path(edge, 'none', { ...stroke(dawn ? '#D9B9D8' : KI.snowLine, 3.4), opacity: 0.9 });
  const r = rng(seed + 3);
  const count = o.marks ?? Math.round(w / 110);
  let d = '';
  for (let i = 0; i < count; i++) {
    const yy = y + 30 + r() * (h - y - 50);
    const k = 0.6 + ((yy - y) / Math.max(1, h - y)) * 0.9;
    const xx = r() * w;
    d += `M${n(xx - 34 * k)} ${n(yy)}q${n(34 * k)} ${n(-10 * k)} ${n(68 * k)} 0`;
  }
  s += path(d, 'none', { ...stroke(dawn ? '#E4C8E4' : '#CDD6F4', 4), opacity: 0.8 });
  for (let i = 0; i < Math.round(w / 70); i++) s += circle(r() * w, y + 20 + r() * (h - y - 30), 1.6 + r() * 1.8, '#FFFFFF', { opacity: 0.95 });
  return s;
}

/** A rounded snow drift on (x, base), `w` × `h`. */
export function snowDrift(x: number, base: number, w: number, h: number, o: { dawn?: boolean } = {}): string {
  const d = `M${n(x - w / 2)} ${n(base)}Q${n(x - w * 0.4)} ${n(base - h)} ${n(x - w * 0.05)} ${n(base - h)}Q${n(x + w * 0.35)} ${n(base - h * 1.05)} ${n(x + w / 2)} ${n(base)}Z`;
  return path(d, url(o.dawn ? 'kiSnowGroundDawn' : 'kiSnow'), stroke(o.dawn ? '#D9B9D8' : KI.snowLine, 3)) + path(`M${n(x - w * 0.3)} ${n(base - h * 0.62)}Q${n(x - w * 0.12)} ${n(base - h * 0.92)} ${n(x + w * 0.08)} ${n(base - h * 0.88)}`, 'none', { ...stroke('#FFFFFF', 3.4), opacity: 0.9 });
}

/** A scatter of small lilac stones (scree) round (x, base) in a band `w` wide. */
export function scree(x: number, base: number, w: number, o: { count?: number; seed?: number; s?: number } = {}): string {
  const r = rng(o.seed ?? 4);
  const k = o.count ?? 6;
  const sc = o.s ?? 1;
  let a = '';
  for (let i = 0; i < k; i++) {
    const xx = x - w / 2 + (w * (i + 0.5)) / k + (r() - 0.5) * 10;
    const yy = base + (r() - 0.5) * 10;
    const rw = (7 + r() * 8) * sc;
    const c = i % 2 ? KI.stone : KI.stoneDeep;
    a += ellipse(xx, yy - rw * 0.4, rw, rw * 0.62, c, stroke(KI.stoneLine, 2.2));
  }
  return a;
}

/** A summit cairn: a neat stack of `stones` rounded stones on (x, base). ≈ 70 wide × 100 tall (6 stones) at s = 1. */
const CAIRN: Array<[number, number, number, number]> = [
  [-20, -12, 20, 12],
  [18, -12, 22, 12],
  [-2, -34, 24, 12],
  [-6, -56, 19, 11],
  [4, -76, 15, 10],
  [-2, -93, 11, 8],
  [1, -106, 7, 6],
];
export function cairn(x: number, base: number, s: number, o: { stones?: number; colors?: string[] } = {}): string {
  const k = clamp(o.stones ?? 6, 2, 7);
  const cols = o.colors ?? [KI.stone, KI.stoneDeep, '#E6DDF0'];
  let a = gshadow(0, 0, 44, 6);
  for (let i = 0; i < k; i++) {
    const [cx, cy, rx, ry] = CAIRN[i];
    const c = cols[i % cols.length];
    a += ellipse(cx, cy, rx, ry, c, stroke(KI.stoneLine, 3)) + path(`M${cx - rx * 0.5} ${cy - ry * 0.45}Q${cx - rx * 0.1} ${cy - ry * 0.85} ${cx + rx * 0.3} ${cy - ry * 0.6}`, 'none', { ...stroke('#FFFFFF', 2.6), opacity: 0.7 });
  }
  // a cap of snow on the top stone
  const [cx, cy, rx, ry] = CAIRN[k - 1];
  a += path(`M${cx - rx * 0.9} ${cy - ry * 0.3}Q${cx} ${cy - ry * 1.5} ${cx + rx * 0.9} ${cy - ry * 0.3}Q${cx} ${cy - ry * 0.6} ${cx - rx * 0.9} ${cy - ry * 0.3}Z`, '#FFFFFF', stroke(KI.snowLine, 2));
  return place(a, x, base, s);
}

/** Scene centres of a cairn's stones (for counting badges). */
export const cairnPoints = (x: number, base: number, s: number, stones: number): Array<[number, number]> => CAIRN.slice(0, clamp(stones, 2, 7)).map(([cx, cy]) => [x + cx * s, base + cy * s] as [number, number]);

/** Where the top of a cairn is (for standing someone on it). */
export const cairnTop = (x: number, base: number, s: number, stones: number): [number, number] => {
  const [cx, cy, , ry] = CAIRN[clamp(stones, 2, 7) - 1];
  return [x + cx * s, base + (cy - ry) * s];
};

/** A pile of snowballs on (x, base): rows of 3, 2, 1 … `count` 1–7. */
const SNOWBALLS: Array<[number, number]> = [
  [-24, -12],
  [0, -12],
  [24, -12],
  [-12, -32],
  [12, -32],
  [0, -52],
  [36, -10],
];
export function snowballs(x: number, base: number, s: number, o: { count?: number; dawn?: boolean } = {}): string {
  const k = clamp(o.count ?? 6, 1, 7);
  let a = gshadow(0, 2, 44, 6, 0.12);
  const order = [6, 0, 1, 2, 3, 4, 5].filter((i) => i < k || (i === 6 && k === 7));
  for (const i of order) {
    if (i >= k && i !== 6) continue;
    if (i === 6 && k < 7) continue;
    const [bx, by] = SNOWBALLS[i];
    a += circle(bx, by, 12.5, o.dawn ? '#FFF6F8' : '#FFFFFF', stroke(KI.snowLine, 2.8)) + path(`M${bx - 6} ${by + 8}Q${bx + 6} ${by + 10} ${bx + 10} ${by + 2}`, 'none', { ...stroke('#D6DDF6', 3), opacity: 0.9 }) + circle(bx - 4, by - 5, 2.8, '#FFFFFF');
  }
  return place(a, x, base, s);
}

/** Scene centres of the snowballs in a pile (for counting badges). */
export const snowballPoints = (x: number, base: number, s: number, count: number): Array<[number, number]> => SNOWBALLS.slice(0, clamp(count, 1, 7)).map(([bx, by]) => [x + bx * s, base + by * s] as [number, number]);

/** A single snowball (good for `holding`) centred on (x, y). */
export const snowball = (x: number, y: number, r = 11): string => circle(x, y, r, '#FFFFFF', stroke(KI.snowLine, 2.6)) + path(`M${n(x - r * 0.5)} ${n(y + r * 0.6)}Q${n(x + r * 0.5)} ${n(y + r * 0.8)} ${n(x + r * 0.8)} ${n(y + r * 0.1)}`, 'none', { ...stroke('#D6DDF6', 2.6), opacity: 0.9 }) + circle(x - r * 0.35, y - r * 0.4, r * 0.22, '#FFFFFF');

/* ------------------------------------------------------------------ alpine plants */

export interface GroundselOpts {
  /** Number of leafy rosette heads, 1–4. Default 2. */
  heads?: number;
  /** Tall yellow flower spikes rising from the first heads (0–heads). */
  spikes?: number;
  /** Rosette leaf colour. */
  color?: string;
  /** Shaggy skirt colour. */
  skirt?: string;
  flip?: boolean;
  /** A dusting of snow on the rosettes. */
  snowy?: boolean;
}

const GROUNDSEL_ARMS: Record<number, Array<[number, number]>> = {
  1: [[0, -200]],
  2: [
    [-40, -178],
    [38, -206],
  ],
  3: [
    [-52, -170],
    [4, -214],
    [54, -184],
  ],
  4: [
    [-62, -160],
    [-20, -206],
    [26, -222],
    [66, -172],
  ],
};

/** One cabbage-like rosette of broad leaves centred on (x, y), radius r. */
function rosette(x: number, y: number, r: number, c: string, snowy = false): string {
  const ln = darken(c, 0.42);
  const deep = darken(c, 0.14);
  const leaf = (ang: number, len: number, wid: number) => {
    const [tx, ty] = polar(x, y, len, ang);
    const [ax, ay] = polar(x, y, len * 0.62, ang - wid);
    const [bx, by] = polar(x, y, len * 1.04, ang - wid * 0.42);
    const [cx, cy] = polar(x, y, len * 1.04, ang + wid * 0.42);
    const [dx, dy] = polar(x, y, len * 0.62, ang + wid);
    return `M${n(x)} ${n(y)}C${n(ax)} ${n(ay)} ${n(bx)} ${n(by)} ${n(tx)} ${n(ty)}C${n(cx)} ${n(cy)} ${n(dx)} ${n(dy)} ${n(x)} ${n(y)}Z`;
  };
  let back = '';
  for (const ang of [-168, -128, -52, -12]) back += leaf(ang, r * 1.06, 30);
  let mid = '';
  for (const ang of [-148, -90, -32]) mid += leaf(ang, r * 0.94, 32);
  let front = '';
  for (const ang of [-122, -58, 172, 8]) front += leaf(ang, r * 0.62, 34);
  let a = path(back, deep, stroke(ln, 2.6)) + path(mid, c, stroke(ln, 2.6)) + path(front, lighten(c, 0.18), stroke(ln, 2.4));
  a += path(`M${n(x - r * 0.5)} ${n(y - r * 0.55)}Q${n(x - r * 0.3)} ${n(y - r * 0.85)} ${n(x)} ${n(y - r * 0.85)}`, 'none', { ...stroke('#FFFFFF', 2.6), opacity: 0.55 });
  a += ellipse(x, y - r * 0.12, r * 0.3, r * 0.22, lighten(c, 0.4), stroke(ln, 2));
  if (snowy) a += path(`M${n(x - r * 0.8)} ${n(y - r * 0.4)}Q${n(x - r * 0.3)} ${n(y - r * 0.95)} ${n(x + r * 0.2)} ${n(y - r * 0.8)}Q${n(x - r * 0.2)} ${n(y - r * 0.55)} ${n(x - r * 0.8)} ${n(y - r * 0.4)}Z`, '#FFFFFF', { opacity: 0.95 });
  return a;
}

/**
 * Giant groundsel: a shaggy straw-skirted trunk that branches like a candelabra into leafy
 * cabbage-like rosettes, sometimes with a tall yellow flower spike. Trunk foot (x, base).
 * ≈ 230 tall (2 heads) and ≈ 170 wide at s = 1.
 */
export function groundsel(x: number, base: number, s: number, o: GroundselOpts = {}): string {
  const heads = clamp(o.heads ?? 2, 1, 4);
  const c = o.color ?? '#A3D69A';
  const sk = o.skirt ?? KI.straw;
  const sl = darken(sk, 0.42);
  const arms = GROUNDSEL_ARMS[heads];
  let a = gshadow(0, 0, 40, 7);
  // arms (shaggy branches) from the fork
  const fork: [number, number] = [0, -112];
  let armD = '';
  for (const [ax, ay] of arms) armD += `M${fork[0]} ${fork[1] + 10}Q${n(ax * 0.9)} ${n(fork[1] - 6)} ${ax} ${ay + 16}`;
  a += path(armD, 'none', stroke(sl, 26)) + path(armD, 'none', stroke(sk, 19));
  // the trunk with its skirt of dry leaves
  const trunk = 'M-24 0C-20 -40 -22 -80 -18 -118Q0 -128 18 -118C22 -80 20 -40 24 0Q0 6 -24 0Z';
  a += path(trunk, sk, stroke(sl, 3.4));
  let chev = '';
  for (let row = 0; row < 6; row++) {
    const yy = -14 - row * 18;
    for (const xx of [-10, 6]) chev += `M${xx + (row % 2) * 4 - 6} ${yy - 6}L${xx + (row % 2) * 4} ${yy}L${xx + (row % 2) * 4 + 6} ${yy - 6}`;
  }
  for (const [ax, ay] of arms) {
    for (let k = 1; k <= 2; k++) {
      const t = k / 3;
      const px = ax * t * 0.95;
      const py = fork[1] + (ay + 16 - fork[1]) * t;
      chev += `M${n(px - 5)} ${n(py - 4)}L${n(px)} ${n(py + 2)}L${n(px + 5)} ${n(py - 4)}`;
    }
  }
  a += path(chev, 'none', { ...stroke(darken(sk, 0.2), 2.4), opacity: 0.75 });
  a += path('M-14 -10C-12 -40 -14 -80 -10 -110', 'none', { ...stroke('#FFFFFF', 3), opacity: 0.45 });
  // flower spikes behind the rosettes
  const spikes = clamp(o.spikes ?? 0, 0, heads);
  for (let i = 0; i < spikes; i++) {
    const [ax, ay] = arms[i];
    const tx = ax + (ax < 0 ? -6 : 6);
    const ty = ay - 96;
    a += path(`M${ax} ${ay - 10}Q${n(ax + (tx - ax) * 0.3)} ${n(ay - 50)} ${tx} ${ty + 10}`, 'none', stroke(darken(c, 0.4), 8)) + path(`M${ax} ${ay - 10}Q${n(ax + (tx - ax) * 0.3)} ${n(ay - 50)} ${tx} ${ty + 10}`, 'none', stroke(lighten(c, 0.1), 4));
    for (const [fx, fy, fr] of [
      [0, 2, 8.5],
      [-11, 14, 8],
      [11, 16, 8],
      [-7, 30, 7.5],
      [8, 34, 7.5],
      [-12, -10, 7],
      [10, -8, 7],
      [-4, -22, 6.5],
      [7, -26, 6],
      [0, 44, 6.5],
      [0, -36, 5.5],
    ] as const)
      a += circle(tx + fx, ty + fy, fr, '#FFD45E', stroke('#D6A23E', 2));
    a += circle(tx - 3, ty - 4, 3, '#FFF3B8');
  }
  for (const [ax, ay] of arms) a += rosette(ax, ay, 36, c, o.snowy);
  return place(a, x, base, s, !!o.flip);
}

/** Scene centres of a groundsel's rosette heads (for counting badges). */
export const groundselHeadPoints = (x: number, base: number, s: number, heads: number, flip = false): Array<[number, number]> => GROUNDSEL_ARMS[clamp(heads, 1, 4)].map(([ax, ay]) => toScene(x, base, s, flip, ax, ay - 12));

/**
 * Giant lobelia: a leafy rosette at the foot with a tall, fuzzy, candle-like spike of tiny
 * bracts and hidden blue flowers. Foot (x, base). ≈ 70 wide × 160 tall at s = 1.
 */
export function lobelia(x: number, base: number, s: number, o: { color?: string; tall?: number; flower?: string } = {}): string {
  const c = o.color ?? '#A6D6C6';
  const ln = darken(c, 0.42);
  const hh = 120 * (o.tall ?? 1);
  let a = gshadow(0, 0, 34, 6);
  // the fuzzy spike
  const sp = `M-16 -36C-20 ${n(-36 - hh * 0.5)} -12 ${n(-36 - hh)} 0 ${n(-40 - hh)}C12 ${n(-36 - hh)} 20 ${n(-36 - hh * 0.5)} 16 -36Z`;
  a += path(sp, c, stroke(ln, 3.2));
  let fz = '';
  const rows = Math.round(hh / 13);
  for (let i = 0; i < rows; i++) {
    const yy = -44 - i * 13;
    const half = 14 * Math.sqrt(Math.max(0.1, 1 - (i / rows) ** 2.2));
    for (let j = -1; j <= 1; j++) {
      const xx = j * half * 0.62 + (i % 2) * 3;
      fz += `M${n(xx - 5)} ${n(yy)}Q${n(xx)} ${n(yy - 9)} ${n(xx + 5)} ${n(yy)}`;
    }
  }
  a += path(fz, 'none', { ...stroke(lighten(c, 0.4), 2.6), opacity: 0.95 });
  const fl = o.flower ?? '#8E9BEA';
  for (const [fx, fy] of [
    [-6, -0.3],
    [7, -0.45],
    [-4, -0.62],
    [5, -0.78],
    [0, -0.52],
  ] as const)
    a += circle(fx, -40 + fy * hh, 3.2, fl, stroke(darken(fl, 0.3), 1.4));
  a += path('M-8 -46C-10 -70 -8 -100 -4 -120', 'none', { ...stroke('#FFFFFF', 3), opacity: 0.5 });
  // leafy rosette round the foot
  let lv = '';
  for (const [ang, len] of [
    [-168, 34],
    [-145, 38],
    [-120, 32],
    [-60, 32],
    [-35, 38],
    [-12, 34],
  ] as const) {
    const [tx, ty] = polar(0, -14, len, ang);
    const [lx, ly] = polar(0, -14, len * 0.55, ang - 24);
    const [rx, ry] = polar(0, -14, len * 0.55, ang + 24);
    lv += `M0 -14Q${n(lx)} ${n(ly)} ${n(tx)} ${n(ty)}Q${n(rx)} ${n(ry)} 0 -14Z`;
  }
  a += path(lv, darken(c, 0.06), stroke(ln, 2.6));
  a += path('M-22 0Q-26 -22 -12 -34Q0 -40 12 -34Q26 -22 22 0Z', lighten(c, 0.12), stroke(ln, 2.8));
  a += path('M-12 -4Q-14 -20 -4 -28M12 -4Q14 -20 4 -28', 'none', { ...stroke(ln, 2), opacity: 0.5 });
  return place(a, x, base, s);
}

/* ------------------------------------------------------------------ cloud forest */

export interface ForestTreeOpts {
  canopy?: string;
  flip?: boolean;
  /** Length of the long side branch (0 = none). Monkeys sit on it. */
  branch?: number;
  /** Number of hanging lichen beards (0–8). Default 5. */
  beards?: number;
  /** Little epiphyte flowers on the branch (colour), or false. */
  flowers?: string | false;
  /** Canopy size multiplier. */
  crown?: number;
}

/** Local point on a forest tree's side branch at fraction t (0 trunk … 1 tip). */
function branchPt(len: number, t: number): [number, number] {
  return [18 + len * t, -176 - 18 * t + 10 * t * t];
}

/**
 * A big mossy cloud-forest tree: a broad trunk with moss patches, flared roots, a wide puffy
 * crown, hanging lichen beards and (optionally) a long side branch to the right for monkeys.
 * Trunk foot (x, base). ≈ 330 wide × 380 tall at s = 1.
 */
export function forestTree(x: number, base: number, s: number, o: ForestTreeOpts = {}): string {
  return forestTreeArt(x, base, s, o);
}

/** A soft, scalloped clump of moss centred on (cx, cy), half-size w × h. */
export function mossBlob(cx: number, cy: number, w: number, h: number, seed = 1, fill: string = KI.moss): string {
  const r = rng(seed);
  const k = 7;
  const ang = (i: number) => (i / k) * Math.PI * 2 + 0.3;
  const pts = range(k).map((i) => {
    const rad = 0.82 + r() * 0.3;
    return [cx + Math.cos(ang(i)) * w * rad, cy + Math.sin(ang(i)) * h * rad] as const;
  });
  let d = `M${n(pts[0][0])} ${n(pts[0][1])}`;
  for (let i = 1; i <= k; i++) {
    const [px, py] = pts[i % k];
    const bump = 1.32 + r() * 0.28;
    d += `Q${n(cx + Math.cos(ang(i - 0.5)) * w * bump)} ${n(cy + Math.sin(ang(i - 0.5)) * h * bump)} ${n(px)} ${n(py)}`;
  }
  return path(d + 'Z', fill, stroke(KI.mossLine, 2.4)) + ellipse(cx - w * 0.3, cy - h * 0.32, w * 0.32, h * 0.22, lighten(fill, 0.45), { opacity: 0.9 });
}

function forestTreeArt(x: number, base: number, s: number, o: ForestTreeOpts): string {
  const c = o.canopy ?? KI.forest;
  const cl = darken(c, 0.42);
  const len = o.branch ?? 0;
  const k = o.crown ?? 1;
  let a = gshadow(0, 0, 80, 10);
  // crown (back)
  a += puff(
    [
      [-120 * k, -290, 62 * k],
      [-40 * k, -336, 76 * k],
      [60 * k, -326, 70 * k],
      [130 * k, -284, 54 * k],
      [0, -262, 70 * k],
    ],
    darken(c, 0.1),
    cl,
    4,
  );
  // side branch
  if (len > 0) {
    const [ex, ey] = branchPt(len, 1);
    const [mx, my] = branchPt(len, 0.5);
    const d = `M6 -168Q${n(mx)} ${n(my - 6)} ${n(ex)} ${n(ey)}`;
    a += path(d, 'none', stroke(KI.barkLine, 24)) + path(d, 'none', stroke(KI.bark, 17));
    a += path(`M12 -178Q${n(mx)} ${n(my - 14)} ${n(ex - 6)} ${n(ey - 8)}`, 'none', { ...stroke(KI.moss, 7), opacity: 0.95 });
    a += circle(ex + 2, ey, 9, KI.bark, stroke(KI.barkLine, 3)) + circle(ex + 2, ey, 4, darken(KI.bark, 0.15));
    // a twig with leaves near the tip
    a += path(`M${n(ex - 30)} ${n(ey - 6)}Q${n(ex - 20)} ${n(ey - 34)} ${n(ex - 2)} ${n(ey - 44)}`, 'none', stroke(KI.barkLine, 5));
    for (const [lx, ly, rot] of [
      [ex - 4, ey - 46, -30],
      [ex - 18, ey - 30, -70],
      [ex + 6, ey - 36, 20],
    ] as const)
      a += ellipse(lx, ly, 6, 12, KI.moss, { ...stroke(KI.mossLine, 2.2), transform: `rotate(${rot} ${n(lx)} ${n(ly)})` });
    if (o.flowers) {
      for (const t of [0.3, 0.62]) {
        const [fx, fy] = branchPt(len, t);
        a += impatiensHead(fx, fy - 12, 7, o.flowers);
      }
    }
  }
  // trunk with flared roots
  const trunk = 'M-46 0C-30 -6 -26 -20 -26 -40C-24 -110 -22 -170 -16 -236L16 -236C22 -170 24 -110 26 -40C26 -20 32 -6 48 0C20 4 -20 4 -46 0Z';
  a += path(trunk, url('kiBark'), stroke(KI.barkLine, 4));
  a += path('M-10 -20C-8 -80 -10 -150 -6 -220M8 -30C10 -90 8 -140 10 -200', 'none', { ...stroke(KI.barkDeep, 3), opacity: 0.5 });
  a += path('M-18 -30C-16 -90 -16 -150 -12 -210', 'none', { ...stroke('#FFFFFF', 3), opacity: 0.35 });
  // moss patches
  for (const [mx, my, mw, mh, sd] of [
    [-12, -72, 12, 15, 3],
    [11, -142, 10, 12, 7],
    [-30, -9, 15, 8, 11],
    [32, -7, 13, 7, 5],
  ] as const)
    a += mossBlob(mx, my, mw, mh, sd);
  // crown (front)
  a += puff(
    [
      [-96 * k, -250, 50 * k],
      [-30 * k, -282, 58 * k],
      [44 * k, -270, 56 * k],
      [104 * k, -244, 46 * k],
    ],
    c,
    cl,
    4,
  );
  a += path(`M${n(-120 * k)} ${n(-270)}Q${n(-100 * k)} ${n(-300)} ${n(-70 * k)} ${n(-304)}M${n(-30 * k)} ${n(-320)}Q${n(-6 * k)} ${n(-344)} ${n(24 * k)} ${n(-340)}`, 'none', { ...stroke(lighten(c, 0.45), 5), opacity: 0.8 });
  a += path(`M${n(-60 * k)} -236q6 -6 12 0M${n(20 * k)} -232q6 -6 12 0M${n(80 * k)} -226q6 -6 12 0`, 'none', { ...stroke(cl, 2.4), opacity: 0.45 });
  // hanging lichen beards
  const beards = clamp(o.beards ?? 5, 0, 8);
  const slots: Array<[number, number, number]> = [
    [-110 * k, -214, 54],
    [-52 * k, -228, 70],
    [60 * k, -224, 62],
    [112 * k, -210, 48],
    [-8, -228, 40],
    [len ? branchPt(len, 0.35)[0] : -140 * k, len ? branchPt(len, 0.35)[1] + 8 : -230, 46],
    [len ? branchPt(len, 0.75)[0] : 140 * k, len ? branchPt(len, 0.75)[1] + 8 : -226, 38],
    [-80 * k, -232, 36],
  ];
  let bd = '';
  for (const [bx, by, bl] of slots.slice(0, beards)) {
    bd += `M${n(bx)} ${n(by)}q-5 ${n(bl * 0.25)} 0 ${n(bl * 0.5)}t0 ${n(bl * 0.5)}M${n(bx + 7)} ${n(by)}q5 ${n(bl * 0.2)} 0 ${n(bl * 0.4)}t0 ${n(bl * 0.4)}M${n(bx - 7)} ${n(by)}q4 ${n(bl * 0.18)} 0 ${n(bl * 0.34)}`;
  }
  if (bd) a += path(bd, 'none', stroke(darken(KI.lichen, 0.2), 5.5)) + path(bd, 'none', stroke(KI.lichen, 3));
  return place(a, x, base, s, !!o.flip);
}

/** Scene point where a monkey can sit on a forest tree's side branch (t 0 trunk … 1 tip). */
export const branchSeat = (x: number, base: number, s: number, len: number, t: number, flip = false): [number, number] => {
  const [lx, ly] = branchPt(len, t);
  return toScene(x, base, s, flip, lx, ly - 9);
};

/** A curved leaf/frond from (x0, y0) to (x1, y1) arching by `lift`, half-width ≈ wid. Returns [outline, midrib, notches]. */
function frond(x0: number, y0: number, x1: number, y1: number, lift: number, wid: number, notches = 4): [string, string, string] {
  const cx = (x0 + x1) / 2;
  const cy = (y0 + y1) / 2 - lift;
  const dx = x1 - x0;
  const dy = y1 - y0;
  const L = Math.hypot(dx, dy) || 1;
  const nx = -dy / L;
  const ny = dx / L;
  const w2 = wid * 2;
  const leaf = `M${n(x0)} ${n(y0)}Q${n(cx + nx * w2)} ${n(cy + ny * w2)} ${n(x1)} ${n(y1)}Q${n(cx - nx * w2)} ${n(cy - ny * w2)} ${n(x0)} ${n(y0)}Z`;
  const mid = `M${n(x0)} ${n(y0)}Q${n(cx)} ${n(cy)} ${n(x1)} ${n(y1)}`;
  let marks = '';
  for (let k = 1; k <= notches; k++) {
    const t = k / (notches + 1);
    const bx = (1 - t) * (1 - t) * x0 + 2 * t * (1 - t) * cx + t * t * x1;
    const by = (1 - t) * (1 - t) * y0 + 2 * t * (1 - t) * cy + t * t * y1;
    const ww = wid * 0.8 * Math.sin(t * Math.PI);
    marks += `M${n(bx + nx * ww)} ${n(by + ny * ww)}L${n(bx + (dx / L) * 4)} ${n(by + (dy / L) * 4)}L${n(bx - nx * ww)} ${n(by - ny * ww)}`;
  }
  return [leaf, mid, marks];
}

/** A slender tree fern: a fibrous trunk topped with arching feathery fronds. Foot (x, base). ≈ 200 wide × 200 tall at s = 1. */
export function treeFern(x: number, base: number, s: number, o: { color?: string; flip?: boolean; tall?: number } = {}): string {
  const c = o.color ?? '#9FD88E';
  const ln = darken(c, 0.42);
  const th = 150 * (o.tall ?? 1);
  let a = gshadow(0, 0, 24, 5);
  a += path(`M-9 0C-8 ${n(-th * 0.5)} -6 ${n(-th * 0.9)} -4 ${n(-th)}H4C6 ${n(-th * 0.9)} 8 ${n(-th * 0.5)} 9 0Z`, KI.barkDeep, stroke(KI.barkLine, 3));
  let marks = '';
  for (let i = 1; i < 7; i++) marks += `M-6 ${n((-th * i) / 7)}l6 4l6 -4`;
  a += path(marks, 'none', { ...stroke(KI.barkLine, 2), opacity: 0.6 });
  const fronds: Array<[number, number, number]> = [
    [-168, 92, 0],
    [-12, 92, 0],
    [-140, 100, 1],
    [-40, 100, 1],
    [-112, 92, 0],
    [-68, 92, 0],
    [-90, 70, 1],
  ];
  let notch = '';
  let mids = '';
  for (const [ang, len, light] of fronds) {
    const [tx, ty0] = polar(0, -th, len, ang);
    const ty = ty0 + Math.abs(Math.cos((ang * Math.PI) / 180)) * len * 0.55;
    const [leaf, mid, nt] = frond(0, -th, tx, ty, len * 0.3, 11, 4);
    a += path(leaf, light ? lighten(c, 0.15) : c, stroke(ln, 2.6));
    mids += mid;
    notch += nt;
  }
  a += path(mids + notch, 'none', { ...stroke(ln, 1.8), opacity: 0.5 });
  a += circle(0, -th, 7, darken(c, 0.2), stroke(ln, 2.4));
  return place(a, x, base, s, !!o.flip);
}

/** A ground fern clump on (x, base). ≈ 110 wide × 60 tall at s = 1. */
export function fern(x: number, base: number, s: number, o: { color?: string; flip?: boolean } = {}): string {
  const c = o.color ?? '#8FD08A';
  const ln = darken(c, 0.42);
  let a = '';
  let lines = '';
  for (const [ang, len, light] of [
    [-165, 56, 0],
    [-15, 56, 0],
    [-130, 62, 1],
    [-50, 62, 1],
    [-90, 58, 0],
  ] as const) {
    const [tx, ty0] = polar(0, 0, len, ang);
    const ty = ty0 + Math.abs(Math.cos((ang * Math.PI) / 180)) * len * 0.5;
    const [leaf, mid, nt] = frond(0, 0, tx, ty, len * 0.3, 8, 3);
    a += path(leaf, light ? lighten(c, 0.15) : c, stroke(ln, 2.4));
    lines += mid + nt;
  }
  a += path(lines, 'none', { ...stroke(ln, 1.6), opacity: 0.45 });
  return place(a, x, base, s, !!o.flip);
}

/** The red-and-yellow Kilimanjaro busy-lizzie flower head centred on (x, y). */
function impatiensHead(x: number, y: number, r: number, color: string): string {
  const ln = darken(color, 0.36);
  return (
    path(`M${n(x - r)} ${n(y)}Q${n(x - r * 1.1)} ${n(y - r * 1.2)} ${n(x)} ${n(y - r * 0.9)}Q${n(x + r * 1.1)} ${n(y - r * 1.2)} ${n(x + r)} ${n(y)}Q${n(x)} ${n(y + r * 0.6)} ${n(x - r)} ${n(y)}Z`, color, stroke(ln, 1.8)) +
    path(`M${n(x + r * 0.3)} ${n(y + r * 0.2)}Q${n(x + r * 1.3)} ${n(y + r * 0.6)} ${n(x + r * 1.1)} ${n(y + r * 1.4)}`, 'none', stroke('#FFD45E', Math.max(2, r * 0.35))) +
    circle(x, y - r * 0.2, r * 0.25, '#FFE7A0')
  );
}

/** A little Kilimanjaro busy-lizzie plant on (x, base): leaves and 2–3 red-yellow flowers. ≈ 50 tall. */
export function impatiens(x: number, base: number, s: number, o: { color?: string; flowers?: number } = {}): string {
  const c = o.color ?? '#FF7F86';
  let a = path('M0 0Q-4 -20 -12 -34M0 0Q2 -24 8 -40M0 0Q8 -14 18 -24', 'none', stroke(KI.mossLine, 3.4));
  for (const [lx, ly, rot] of [
    [-10, -14, -40],
    [10, -12, 40],
    [-2, -22, 0],
  ] as const)
    a += ellipse(lx, ly, 6, 11, KI.mossDeep, { ...stroke(KI.mossLine, 2), transform: `rotate(${rot} ${lx} ${ly})` });
  const k = clamp(o.flowers ?? 3, 1, 3);
  for (const [fx, fy] of [
    [-12, -36],
    [8, -42],
    [18, -26],
  ].slice(0, k) as Array<[number, number]>)
    a += impatiensHead(fx, fy, 8, c);
  return place(a, x, base, s);
}

/** A toadstool on (x, base). */
export function mushroom(x: number, base: number, s: number, color = '#FF9F9A', o: { dots?: boolean } = {}): string {
  const ln = darken(color, 0.4);
  let a = gshadow(0, 0, 14, 3);
  a += path('M-6 0Q-7 -12 -5 -18H5Q7 -12 6 0Z', '#FFF6EA', stroke('#B9A08A', 2.2));
  a += path('M-17 -16C-16 -32 16 -32 17 -16Q0 -12 -17 -16Z', color, stroke(ln, 2.6));
  if (o.dots !== false) a += circle(-7, -23, 2.6, '#FFFFFF') + circle(5, -26, 2.2, '#FFFFFF') + circle(10, -19, 1.8, '#FFFFFF');
  return place(a, x, base, s);
}

/**
 * A far wall of cloud-forest treetops: overlapping soft crowns along y, filled down to `bottom`.
 * Used in misty layers (pale, no outline) behind the big trees.
 */
export function canopyWall(y: number, bottom: number, o: { color?: string; line?: string | false; seed?: number; r?: number; w?: number; x?: number; opacity?: number } = {}): string {
  const r = rng(o.seed ?? 4);
  const rad = o.r ?? 34;
  const x0 = (o.x ?? 0) - rad;
  const x1 = (o.x ?? 0) + (o.w ?? 800) + rad;
  const c = o.color ?? '#B9D6B0';
  let d = `M${n(x0)} ${n(bottom)}L${n(x0)} ${n(y)}`;
  let xx = x0;
  while (xx < x1) {
    const step = rad * (1.1 + r() * 0.8);
    const lift = rad * (0.7 + r() * 0.9);
    const yy = y + (r() - 0.5) * rad * 0.6;
    d += `C${n(xx + step * 0.05)} ${n(yy - lift)} ${n(xx + step * 0.95)} ${n(yy - lift)} ${n(xx + step)} ${n(yy)}`;
    xx += step;
  }
  d += `L${n(xx)} ${n(bottom)}Z`;
  return path(d, c, o.line ? { ...stroke(o.line, 2.4), opacity: o.opacity } : { opacity: o.opacity });
}

/** A hanging vine from (x, y0), `len` long, swaying `sway` sideways, with little leaves. */
export function liana(x: number, y0: number, len: number, o: { sway?: number; leaves?: number; color?: string; seed?: number } = {}): string {
  const sway = o.sway ?? 14;
  const c = o.color ?? KI.moss;
  const r = rng(o.seed ?? 2);
  const d = `M${n(x)} ${n(y0)}C${n(x + sway)} ${n(y0 + len * 0.35)} ${n(x - sway)} ${n(y0 + len * 0.65)} ${n(x + sway * 0.4)} ${n(y0 + len)}`;
  let s = path(d, 'none', stroke(KI.mossLine, 5)) + path(d, 'none', stroke(lighten(c, 0.1), 2.4));
  const k = o.leaves ?? Math.max(2, Math.round(len / 34));
  for (let i = 0; i < k; i++) {
    const t = (i + 0.6) / (k + 0.2);
    const u = 1 - t;
    // point on the cubic
    const px = u * u * u * x + 3 * u * u * t * (x + sway) + 3 * u * t * t * (x - sway) + t * t * t * (x + sway * 0.4);
    const py = u * u * u * y0 + 3 * u * u * t * (y0 + len * 0.35) + 3 * u * t * t * (y0 + len * 0.65) + t * t * t * (y0 + len);
    const side = i % 2 ? 1 : -1;
    const rot = side * (40 + r() * 20);
    s += ellipse(px + side * 6, py, 4.5, 8.5, c, { ...stroke(KI.mossLine, 1.8), transform: `rotate(${n(rot)} ${n(px + side * 6)} ${n(py)})` });
  }
  s += ellipse(x + sway * 0.4, y0 + len + 4, 5, 9, c, stroke(KI.mossLine, 1.8));
  return s;
}

/** A mossy rock on (x, base), `w` × `h`, with a cap of moss. */
export function mossRock(x: number, base: number, w: number, h: number, o: { moss?: string | false; color?: string; seed?: number } = {}): string {
  const c = o.color ?? KI.stone;
  let s = gshadow(x, base, w * 0.55, h * 0.12);
  s += path(`M${n(x - w / 2)} ${n(base)}C${n(x - w / 2)} ${n(base - h * 0.9)} ${n(x - w * 0.2)} ${n(base - h)} ${n(x)} ${n(base - h)}C${n(x + w * 0.3)} ${n(base - h)} ${n(x + w / 2)} ${n(base - h * 0.7)} ${n(x + w / 2)} ${n(base)}Z`, c, stroke(KI.stoneLine, 3.2));
  s += path(`M${n(x + w * 0.1)} ${n(base - h * 0.9)}C${n(x + w * 0.35)} ${n(base - h * 0.85)} ${n(x + w * 0.45)} ${n(base - h * 0.5)} ${n(x + w * 0.45)} ${n(base - 2)}`, 'none', { ...stroke(darken(c, 0.12), 6), opacity: 0.5 });
  if (o.moss !== false) {
    const m = o.moss ?? KI.moss;
    s += path(`M${n(x - w * 0.42)} ${n(base - h * 0.6)}C${n(x - w * 0.36)} ${n(base - h * 1.08)} ${n(x + w * 0.3)} ${n(base - h * 1.1)} ${n(x + w * 0.36)} ${n(base - h * 0.66)}Q${n(x + w * 0.2)} ${n(base - h * 0.54)} ${n(x + w * 0.05)} ${n(base - h * 0.66)}Q${n(x - w * 0.15)} ${n(base - h * 0.5)} ${n(x - w * 0.42)} ${n(base - h * 0.6)}Z`, m, stroke(darken(m, 0.4), 2.6));
  }
  s += shine(x - w * 0.22, base - h * 0.62, w * 0.08, h * 0.08, -30, 0.5);
  return s;
}

/* ------------------------------------------------------------------ water */

/**
 * A waterfall tumbling over a mossy cliff: the falling ribbon's top centre is (x, top), `w`
 * wide, falling `h` into a little round pool. Optional rainbow in the spray.
 */
export function waterfall(x: number, top: number, w: number, h: number, o: { rainbow?: boolean; cliff?: string; pool?: number } = {}): string {
  const rock = o.cliff ?? mix(KI.stone, KI.moss, 0.42);
  const rl = KI.stoneLine;
  const by = top + h;
  const pw = o.pool ?? w * 2.2;
  let s = '';
  // the cliff: a stepped, mossy rock face with ledges
  const cl: Array<[number, number]> = [
    [x - w * 2.2, by + 10],
    [x - w * 2.12, top + h * 0.66],
    [x - w * 1.82, top + h * 0.6],
    [x - w * 1.76, top + h * 0.3],
    [x - w * 1.46, top + h * 0.22],
    [x - w * 1.36, top - 4],
    [x - w * 0.7, top - 14],
    [x + w * 0.7, top - 16],
    [x + w * 1.3, top - 8],
    [x + w * 1.42, top + h * 0.36],
    [x + w * 1.78, top + h * 0.42],
    [x + w * 1.9, top + h * 0.72],
    [x + w * 2.2, by + 10],
  ];
  const cliff = smooth(cl) + 'Z';
  s += path(cliff, rock, stroke(rl, 3.4));
  // shade on the right and soft rock layers
  s += path(`M${n(x + w * 0.75)} ${n(top - 6)}C${n(x + w * 1.2)} ${n(top + 10)} ${n(x + w * 1.3)} ${n(top + h * 0.5)} ${n(x + w * 1.5)} ${n(by + 8)}L${n(x + w * 2.05)} ${n(by + 8)}C${n(x + w * 1.9)} ${n(top + h * 0.6)} ${n(x + w * 1.5)} ${n(top + h * 0.3)} ${n(x + w * 1.3)} ${n(top - 2)}Z`, darken(rock, 0.1), { opacity: 0.5 });
  s += path(`M${n(x - w * 1.9)} ${n(top + h * 0.82)}q${n(w * 0.4)} -8 ${n(w * 0.8)} -2M${n(x - w * 1.5)} ${n(top + h * 0.45)}q${n(w * 0.3)} -6 ${n(w * 0.6)} 0M${n(x + w * 1.0)} ${n(top + h * 0.2)}q${n(w * 0.3)} -6 ${n(w * 0.55)} 2M${n(x + w * 1.2)} ${n(top + h * 0.66)}q${n(w * 0.3)} -6 ${n(w * 0.6)} 0`, 'none', { ...stroke(rl, 2.4), opacity: 0.35 });
  // moss hanging down from the cliff top in soft drips, and mossy ledges
  const drape = (x0: number, x1: number, y0: number, seed: number) => {
    const r = rng(seed);
    const k = Math.max(3, Math.round((x1 - x0) / 15));
    const st = (x1 - x0) / k;
    let d = `M${n(x0)} ${n(y0 - 8)}Q${n((x0 + x1) / 2)} ${n(y0 - 18)} ${n(x1)} ${n(y0 - 8)}L${n(x1)} ${n(y0)}`;
    for (let i = k; i > 0; i--) {
      const xa = x0 + st * i;
      const xb = x0 + st * (i - 1);
      const dep = 22 + r() * 46;
      d += `C${n(xa)} ${n(y0 + dep)} ${n(xb)} ${n(y0 + dep)} ${n(xb)} ${n(y0)}`;
    }
    return path(d + 'Z', mix(KI.moss, KI.forest, 0.35), stroke(KI.mossLine, 2.4));
  };
  s += drape(x - w * 1.4, x - w * 0.55, top - 2, 3) + drape(x + w * 0.55, x + w * 1.3, top - 4, 8);
  for (const [lx, ly, lw, sd] of [
    [x - w * 1.8, top + h * 0.6, w * 0.34, 4],
    [x - w * 1.5, top + h * 0.24, w * 0.3, 6],
    [x + w * 1.78, top + h * 0.42, w * 0.32, 9],
  ] as const)
    s += mossBlob(lx, ly - 4, lw, lw * 0.5, sd);

  // moss on the cliff top
  s += puff(
    [
      [x - w * 1.5, top - 10, w * 0.45],
      [x - w * 0.9, top - 18, w * 0.5],
      [x + w * 0.95, top - 18, w * 0.5],
      [x + w * 1.55, top - 8, w * 0.42],
    ],
    KI.moss,
    KI.mossLine,
    3,
  );
  // the falling water
  const fall = `M${n(x - w / 2)} ${n(top - 6)}C${n(x - w * 0.55)} ${n(top + h * 0.4)} ${n(x - w * 0.62)} ${n(top + h * 0.7)} ${n(x - w * 0.66)} ${n(by)}H${n(x + w * 0.66)}C${n(x + w * 0.62)} ${n(top + h * 0.7)} ${n(x + w * 0.55)} ${n(top + h * 0.4)} ${n(x + w / 2)} ${n(top - 6)}Z`;
  s += path(fall, url('kiFall'), stroke(KI.waterLine, 3));
  let streaks = '';
  for (const fx of [-0.3, -0.08, 0.14, 0.34]) streaks += `M${n(x + fx * w)} ${n(top + 4)}C${n(x + fx * w * 1.1)} ${n(top + h * 0.4)} ${n(x + fx * w * 1.2)} ${n(top + h * 0.7)} ${n(x + fx * w * 1.3)} ${n(by - 8)}`;
  s += path(streaks, 'none', { ...stroke('#FFFFFF', 4), opacity: 0.9 }) + path(`M${n(x - w * 0.2)} ${n(top + 10)}V${n(top + h * 0.5)}M${n(x + w * 0.25)} ${n(top + h * 0.3)}V${n(top + h * 0.8)}`, 'none', { ...stroke(KI.waterDeep, 3), opacity: 0.45 });
  s += path(`M${n(x - w * 0.52)} ${n(top - 4)}Q${n(x)} ${n(top - 14)} ${n(x + w * 0.52)} ${n(top - 4)}`, 'none', stroke('#FFFFFF', 6));
  // pool
  s += ellipse(x, by + 6, pw / 2, h * 0.13 + 6, url('kiWater'), stroke(KI.waterLine, 3));
  s += path(`M${n(x - pw * 0.32)} ${n(by + 10)}q${n(pw * 0.08)} -5 ${n(pw * 0.16)} 0M${n(x + pw * 0.12)} ${n(by + 14)}q${n(pw * 0.08)} -5 ${n(pw * 0.16)} 0`, 'none', { ...stroke('#FFFFFF', 3), opacity: 0.85 });
  // splash foam
  s += puff(
    [
      [x - w * 0.55, by, w * 0.26],
      [x - w * 0.15, by - 6, w * 0.32],
      [x + w * 0.25, by - 4, w * 0.3],
      [x + w * 0.6, by + 2, w * 0.24],
    ],
    '#FFFFFF',
    '#B9DDEE',
    2.6,
  );
  for (const [dx, dy, rr] of [
    [-0.9, -0.12, 3],
    [-0.7, -0.22, 2.4],
    [0.85, -0.16, 3],
    [0.7, -0.26, 2.2],
    [1.05, -0.06, 2.4],
  ] as const)
    s += circle(x + dx * w, by + dy * h, rr, '#FFFFFF', { opacity: 0.9 });
  if (o.rainbow) s += rainbow(x + w * 0.1, by - 4, w * 1.25, w * 0.13, P.rainbow, 0.7);
  return s;
}

/** Top-centre of a waterfall's pool (for placing a stream or a friend). */
export const poolCentre = (x: number, top: number, h: number): [number, number] => [x, top + h + 6];

/** A gently winding stream through points (narrow → wide), with a bright highlight. */
export function stream(pts: Array<readonly [number, number]>, w0: number, w1: number): string {
  // build a ribbon around the centre line
  const L: Array<[number, number]> = [];
  const R: Array<[number, number]> = [];
  pts.forEach(([px, py], i) => {
    const t = i / (pts.length - 1);
    const hw = (w0 + (w1 - w0) * t) / 2;
    const [qx, qy] = pts[Math.min(pts.length - 1, i + 1)];
    const [ox, oy] = pts[Math.max(0, i - 1)];
    const dx = qx - ox;
    const dy = qy - oy;
    const len = Math.hypot(dx, dy) || 1;
    L.push([px + (dy / len) * hw, py - (dx / len) * hw]);
    R.push([px - (dy / len) * hw, py + (dx / len) * hw]);
  });
  const d = smooth(L) + `L${n(R[R.length - 1][0])} ${n(R[R.length - 1][1])}` + smoothOn([...R].reverse()) + 'Z';
  let s = path(d, url('kiWater'), stroke(KI.waterLine, 3));
  const mid = smooth(pts.map(([px, py], i) => [px - 3 + i, py - 1] as [number, number]));
  s += path(mid, 'none', { ...stroke('#FFFFFF', 3), opacity: 0.75, 'stroke-dasharray': '18 16' });
  return s;
}

/** Flat stepping stones at the given points. */
export function steppingStones(pts: Array<readonly [number, number]>, o: { s?: number } = {}): string {
  const sc = o.s ?? 1;
  return pts.map(([px, py], i) => ellipse(px, py, 15 * sc, 8 * sc, i % 2 ? KI.stone : '#E6DDF0', stroke(KI.stoneLine, 2.6)) + ellipse(px - 4 * sc, py - 2.5 * sc, 6 * sc, 2.4 * sc, '#FFFFFF', { opacity: 0.6 })).join('');
}

/* ------------------------------------------------------------------ the camp */

export interface TentOpts {
  color?: string;
  /** Fly-sheet trim colour. */
  trim?: string;
  /** 'closed' (default), 'open' (dark inside) or 'lit' (glowing inside). */
  door?: 'closed' | 'open' | 'lit';
  flip?: boolean;
  /** Polka dots on the fly sheet in this colour. */
  dots?: string | false;
}

/** A little dome tent on (x, base), door facing us. ≈ 150 wide × 95 tall at s = 1. */
export function domeTent(x: number, base: number, s: number, o: TentOpts = {}): string {
  const c = o.color ?? KI.coral;
  const ln = darken(c, 0.4);
  const trim = o.trim ?? KI.lemon;
  const door = o.door ?? 'closed';
  let a = gshadow(0, 0, 82, 9);
  // guy lines + pegs
  a += path('M-60 -40L-84 0M60 -40L84 0', 'none', { ...stroke(darken(trim, 0.3), 2), opacity: 0.8 }) + path('M-86 2l-2 -8M86 2l2 -8', 'none', stroke(KI.woodLine, 3));
  if (door === 'lit') a += softGlow(0, -30, 70, KI.glow, 1);
  const dome = 'M-72 0C-72 -64 -38 -96 0 -96C38 -96 72 -64 72 0Z';
  a += path(dome, c, stroke(ln, 3.6));
  // side panels in a lighter tone
  a += path('M-72 0C-72 -64 -38 -96 0 -96C-20 -80 -34 -44 -34 0Z', lighten(c, 0.3));
  a += path('M72 0C72 -64 38 -96 0 -96C20 -80 34 -44 34 0Z', darken(c, 0.08));
  if (o.dots) {
    for (const [dx, dy, r] of [
      [-56, -32, 9],
      [-36, -42, 7.5],
      [-46, -62, 8],
      [-22, -80, 7.5],
      [0, -82, 7],
      [22, -80, 7.5],
      [46, -62, 8],
      [36, -42, 7.5],
      [56, -32, 9],
    ] as const)
      a += circle(dx, dy, r, o.dots, stroke(darken(o.dots, 0.3), 1.6));
  }
  // poles
  a += path('M-72 0C-60 -70 -20 -96 0 -96M72 0C60 -70 20 -96 0 -96', 'none', { ...stroke(ln, 2.4), opacity: 0.55 });
  // door
  const dd = 'M-26 0C-26 -40 -14 -62 0 -62C14 -62 26 -40 26 0Z';
  if (door === 'closed') a += path(dd, lighten(c, 0.15), stroke(ln, 3)) + path('M0 -62V0', 'none', stroke(ln, 2.2)) + circle(0, -34, 2.6, trim, stroke(darken(trim, 0.4), 1.4));
  else {
    a += path(dd, door === 'lit' ? '#FFE48E' : '#7E6688', stroke(ln, 3));
    a += path('M0 -62C-12 -50 -18 -30 -22 -6L-10 -6C-8 -30 -4 -48 0 -62Z', lighten(c, 0.2), stroke(ln, 2.4));
    if (door === 'lit') a += ellipse(8, -20, 5, 8, '#FFB45E') + ellipse(8, -18, 2.4, 4, '#FFF6D0') + softGlow(0, -26, 50, KI.glow, 0.75) + ellipse(0, 6, 46, 8, KI.glow, { opacity: 0.75 });
  }
  // trim band along the bottom
  a += path('M-72 0Q-70 -12 -66 -18H66Q70 -12 72 0Z', trim, stroke(darken(trim, 0.38), 2.6));
  a += path(dome, 'none', stroke(ln, 3.6));
  a += path('M-44 -70Q-30 -86 -10 -90', 'none', { ...stroke('#FFFFFF', 4), opacity: 0.6 });
  return place(a, x, base, s, !!o.flip);
}

/** A little kettle on (x, base), optionally steaming. */
export function kettle(x: number, base: number, s: number, color = KI.sky, o: { steam?: boolean } = {}): string {
  const ln = darken(color, 0.4);
  let a = path('M-18 0C-24 -14 -18 -28 0 -28C18 -28 24 -14 18 0Z', color, stroke(ln, 3)) + path('M16 -14Q30 -20 32 -32', 'none', stroke(ln, 6)) + path('M16 -14Q30 -20 32 -32', 'none', stroke(color, 2.6));
  a += path('M-12 -28Q0 -46 12 -28', 'none', stroke(ln, 3)) + ellipse(0, -29, 8, 3, lighten(color, 0.3), stroke(ln, 2)) + circle(0, -33, 3, KI.lemon, stroke(darken(KI.lemon, 0.4), 1.6));
  a += shine(-9, -16, 3, 6, 10, 0.6);
  if (o.steam !== false) a += path('M30 -40q-6 -8 0 -14t0 -14M38 -44q-6 -8 0 -12', 'none', { ...stroke('#FFFFFF', 3), opacity: 0.85 });
  return place(a, x, base, s);
}

/** A camping mug centred on (x, y) (good for `holding`), with optional steam. */
export function mug(x: number, y: number, s: number, color: string = KI.coral, o: { steam?: boolean } = {}): string {
  const ln = darken(color, 0.4);
  let a = path('M-10 -10H10V8Q10 12 6 12H-6Q-10 12 -10 8Z', color, stroke(ln, 2.6)) + path('M10 -6Q17 -6 17 1Q17 7 10 6', 'none', stroke(ln, 2.6)) + ellipse(0, -10, 10, 3, '#B9825C', stroke(ln, 2));
  a += path('M-6 -2V6', 'none', { ...stroke('#FFFFFF', 2.4), opacity: 0.6 });
  if (o.steam) a += path('M-3 -16q-4 -6 0 -10t0 -10M5 -16q-4 -6 0 -9', 'none', { ...stroke('#FFFFFF', 2.4), opacity: 0.85 });
  return place(a, x, y, s);
}

/** A flask of hot cocoa on (x, base). */
export function thermos(x: number, base: number, s: number, color: string = KI.violet): string {
  const ln = darken(color, 0.4);
  const a =
    gshadow(0, 0, 14, 3) +
    rect(-11, -46, 22, 46, 7, color, stroke(ln, 2.8)) +
    rect(-12, -56, 24, 12, 5, lighten(color, 0.3), stroke(ln, 2.6)) +
    rect(-11, -30, 22, 8, 0, lighten(color, 0.45)) +
    path('M-6 -40V-10', 'none', { ...stroke('#FFFFFF', 2.6), opacity: 0.55 });
  return place(a, x, base, s);
}

/* ------------------------------------------------------------------ trail & trailhead */

export type TrailIcon = 'peak' | 'tent' | 'drop' | 'tree' | 'paw' | 'sun' | 'star' | 'flower';

function trailIcon(kind: TrailIcon, x: number, y: number, r: number): string {
  const ink = '#7A5141';
  switch (kind) {
    case 'peak':
      return path(`M${n(x - r * 1.2)} ${n(y + r * 0.7)}L${n(x - r * 0.3)} ${n(y - r * 0.6)}Q${n(x)} ${n(y - r * 0.85)} ${n(x + r * 0.3)} ${n(y - r * 0.6)}L${n(x + r * 1.2)} ${n(y + r * 0.7)}Z`, '#B9AEE8', stroke('#7E70B4', 1.8)) + path(`M${n(x - r * 0.5)} ${n(y - r * 0.32)}L${n(x - r * 0.3)} ${n(y - r * 0.6)}Q${n(x)} ${n(y - r * 0.85)} ${n(x + r * 0.3)} ${n(y - r * 0.6)}L${n(x + r * 0.5)} ${n(y - r * 0.32)}L${n(x + r * 0.2)} ${n(y - r * 0.15)}L${n(x)} ${n(y - r * 0.35)}L${n(x - r * 0.2)} ${n(y - r * 0.15)}Z`, '#FFFFFF', stroke('#7E70B4', 1.4));
    case 'tent':
      return path(`M${n(x - r)} ${n(y + r * 0.7)}C${n(x - r)} ${n(y - r * 0.4)} ${n(x - r * 0.5)} ${n(y - r * 0.8)} ${n(x)} ${n(y - r * 0.8)}C${n(x + r * 0.5)} ${n(y - r * 0.8)} ${n(x + r)} ${n(y - r * 0.4)} ${n(x + r)} ${n(y + r * 0.7)}Z`, KI.coral, stroke(darken(KI.coral, 0.4), 1.6)) + path(`M${n(x - r * 0.35)} ${n(y + r * 0.7)}C${n(x - r * 0.35)} ${n(y)} ${n(x + r * 0.35)} ${n(y)} ${n(x + r * 0.35)} ${n(y + r * 0.7)}Z`, '#7E6688');
    case 'drop':
      return path(`M${n(x)} ${n(y - r)}C${n(x + r * 0.9)} ${n(y)} ${n(x + r * 0.8)} ${n(y + r)} ${n(x)} ${n(y + r)}C${n(x - r * 0.8)} ${n(y + r)} ${n(x - r * 0.9)} ${n(y)} ${n(x)} ${n(y - r)}Z`, '#7FC8FF', stroke('#4F8CC9', 1.8));
    case 'tree':
      return path(`M${n(x)} ${n(y + r)}V${n(y - r * 0.1)}`, 'none', stroke(ink, 2.4)) + circle(x, y - r * 0.35, r * 0.62, KI.forest, stroke(KI.forestLine, 1.6));
    case 'paw':
      return ellipse(x, y + r * 0.35, r * 0.55, r * 0.45, ink) + circle(x - r * 0.6, y - r * 0.25, r * 0.22, ink) + circle(x - r * 0.2, y - r * 0.6, r * 0.22, ink) + circle(x + r * 0.25, y - r * 0.6, r * 0.22, ink) + circle(x + r * 0.62, y - r * 0.22, r * 0.22, ink);
    case 'sun':
      return circle(x, y, r * 0.55, KI.marigold, stroke(SV.sunDeep, 1.8)) + path(range(8).map((i) => { const [ax, ay] = polar(x, y, r * 0.78, i * 45); const [bx, by] = polar(x, y, r * 1.05, i * 45); return `M${n(ax)} ${n(ay)}L${n(bx)} ${n(by)}`; }).join(''), 'none', stroke(SV.sunDeep, 1.8));
    case 'star':
      return path(range(10).map((i) => { const [px, py] = polar(x, y, i % 2 ? r * 0.45 : r, -90 + i * 36); return `${i ? 'L' : 'M'}${n(px)} ${n(py)}`; }).join('') + 'Z', KI.marigold, stroke(SV.sunDeep, 1.8));
    case 'flower':
      return range(5).map((i) => { const [px, py] = polar(x, y, r * 0.5, -90 + i * 72); return circle(px, py, r * 0.36, KI.pink, stroke(darken(KI.pink, 0.35), 1.2)); }).join('') + circle(x, y, r * 0.3, KI.marigold);
  }
}

/**
 * Wooden trail sign with arrow boards showing little pictures (no words). Post foot (x, base).
 * `dirs` = arrow direction per board (1 right, -1 left). ≈ 130 wide × 190 tall (3 boards) at s = 1.
 */
export function trailSign(x: number, base: number, s: number, o: { icons?: TrailIcon[]; dirs?: number[]; colors?: string[]; flip?: boolean } = {}): string {
  const icons = o.icons ?? ['peak', 'tent', 'drop'];
  const k = clamp(icons.length, 1, 4);
  const dirs = o.dirs ?? [1, -1, 1, -1];
  const colors = o.colors ?? [SV.wood, '#F7D8A8', SV.wood, '#F7D8A8'];
  let a = gshadow(0, 0, 26, 5) + rect(-7, -190, 14, 190, 4, url('svWood'), stroke(SV.woodLine, 3.5));
  a += path('M-2 -180V-14', 'none', { ...stroke('#FFFFFF', 2.4), opacity: 0.35 });
  for (let i = 0; i < k; i++) {
    const y = -178 + i * 40;
    const dir = dirs[i % dirs.length] >= 0 ? 1 : -1;
    const c = colors[i % colors.length];
    const d = dir > 0 ? `M-16 ${y}H46L62 ${y + 15}L46 ${y + 30}H-16Z` : `M16 ${y}H-46L-62 ${y + 15}L-46 ${y + 30}H16Z`;
    a += path(d, c, stroke(darken(c, 0.4), 3.4));
    a += circle(dir * -9, y + 15, 2.4, darken(c, 0.4));
    a += trailIcon(icons[i], dir * 24, y + 15, 10);
  }
  a += path('M-9 -192Q0 -202 9 -192Z', '#FFFFFF', stroke(KI.snowLine, 2)) ;
  a += grassTuftSmall(0, 0);
  return place(a, x, base, s, !!o.flip);
}

function grassTuftSmall(x: number, y: number): string {
  return path(`M${x - 16} ${y}Q${x - 18} ${y - 14} ${x - 22} ${y - 20}M${x - 10} ${y}Q${x - 10} ${y - 16} ${x - 8} ${y - 24}M${x + 10} ${y}Q${x + 12} ${y - 14} ${x + 18} ${y - 20}M${x + 16} ${y}Q${x + 18} ${y - 10} ${x + 24} ${y - 14}`, 'none', stroke(SV.grassLine, 3));
}

/** A winding dirt trail from a far narrow end (x0, y0, w0) to a near wide end (x1, y1, w1). */
export function trail(o: { x0: number; y0: number; x1: number; y1: number; w0?: number; w1?: number; bend?: number; color?: string; seed?: number; pebbles?: number }): string {
  const { x0, y0, x1, y1 } = o;
  const w0 = o.w0 ?? 20;
  const w1 = o.w1 ?? 140;
  const bend = o.bend ?? 80;
  const c = o.color ?? SV.dirt;
  const ln = darken(c, 0.28);
  const pts: Array<[number, number]> = range(9).map((i) => {
    const t = i / 8;
    const xx = x0 + (x1 - x0) * t + Math.sin(t * Math.PI * 1.6) * bend * (1 - t * 0.3);
    return [xx, y0 + (y1 - y0) * t];
  });
  const L: Array<[number, number]> = pts.map(([px, py], i) => [px - (w0 + (w1 - w0) * (i / 8) ** 1.3) / 2, py]);
  const R: Array<[number, number]> = pts.map(([px, py], i) => [px + (w0 + (w1 - w0) * (i / 8) ** 1.3) / 2, py]);
  const d = smooth(L) + `L${n(R[8][0])} ${n(R[8][1])}` + smoothOn([...R].reverse()) + 'Z';
  let s = path(d, c, stroke(ln, 3));
  s += path(smooth(pts.map(([px, py], i) => [px - (w0 + (w1 - w0) * (i / 8) ** 1.3) * 0.18, py] as [number, number])), 'none', { ...stroke(lighten(c, 0.4), 4), opacity: 0.8 });
  const r = rng(o.seed ?? 9);
  const k = o.pebbles ?? 8;
  for (let i = 0; i < k; i++) {
    const t = 0.15 + (0.8 * (i + r() * 0.6)) / k;
    const idx = Math.min(7, Math.floor(t * 8));
    const f = t * 8 - idx;
    const px = pts[idx][0] + (pts[idx + 1][0] - pts[idx][0]) * f;
    const py = pts[idx][1] + (pts[idx + 1][1] - pts[idx][1]) * f;
    const ww = w0 + (w1 - w0) * t ** 1.3;
    const rr = 2.5 + t * 4;
    s += ellipse(px + (r() - 0.5) * ww * 0.6, py, rr * 1.3, rr * 0.8, i % 2 ? KI.stone : '#EADFF0', stroke(KI.stoneLine, 1.6));
  }
  return s;
}

/* ------------------------------------------------------------------ farm & food at the foot */

/** A banana plant on (x, base): a green stem with big paddle leaves and (optionally) a bunch. ≈ 170 wide × 200 tall. */
export function bananaPlant(x: number, base: number, s: number, o: { bunch?: boolean; flip?: boolean; color?: string } = {}): string {
  const c = o.color ?? '#9EDB8A';
  const ln = darken(c, 0.42);
  let a = gshadow(0, 0, 34, 6);
  a += path('M-10 0C-10 -50 -8 -100 -6 -130H6C8 -100 10 -50 10 0Z', '#B9D98E', stroke(ln, 3.2));
  a += path('M-4 -10V-120', 'none', { ...stroke('#FFFFFF', 2.6), opacity: 0.45 });
  const leaves: Array<[number, number, number]> = [
    [-152, 112, 0],
    [-116, 106, 1],
    [-66, 114, 0],
    [-28, 108, 1],
    [-92, 88, 1],
  ];
  let veins = '';
  for (const [ang, len, light] of leaves) {
    const [tx, ty0] = polar(0, -130, len, ang);
    const ty = ty0 + Math.abs(Math.cos((ang * Math.PI) / 180)) * 34;
    const [leaf, mid, nt] = frond(0, -130, tx, ty, len * 0.24, 26, 3);
    a += path(leaf, light ? lighten(c, 0.15) : c, stroke(ln, 2.8));
    veins += mid + nt;
  }
  a += path(veins, 'none', { ...stroke(ln, 2), opacity: 0.45 });
  if (o.bunch !== false) {
    // a big hanging bunch of bananas with the purple flower bud at the end
    let b = path('M4 -128Q30 -122 32 -96', 'none', stroke(ln, 5));
    for (const [bx, by] of [
      [20, -108],
      [32, -106],
      [44, -102],
      [16, -94],
      [28, -92],
      [40, -88],
      [22, -80],
      [34, -76],
    ] as const)
      b += path(`M${bx - 7} ${by}C${bx - 10} ${by + 13} ${bx + 2} ${by + 18} ${bx + 9} ${by + 10}C${bx + 2} ${by + 10} ${bx - 2} ${by + 5} ${bx - 2} ${by - 2}Z`, '#F2E77E', stroke('#A3A04A', 2.2));
    b += path('M30 -66Q24 -50 33 -40Q42 -50 36 -66Z', '#C58AC9', stroke('#8A5A92', 2.2)) + path('M30 -62q2 8 3 18', 'none', { ...stroke('#E7C1EA', 2), opacity: 0.8 });
    a += b;
  }
  return place(a, x, base, s, !!o.flip);
}

const COFFEE_CHERRIES: Array<[number, number]> = [
  [-30, -40],
  [-6, -56],
  [22, -44],
  [36, -26],
  [-38, -20],
  [6, -30],
  [-18, -34],
  [18, -62],
];

/** A glossy coffee bush on (x, base) with clusters of red coffee cherries. ≈ 110 wide × 85 tall. */
export function coffeeBush(x: number, base: number, s: number, o: { cherries?: number; color?: string; flip?: boolean } = {}): string {
  const c = o.color ?? '#79C08E';
  const ln = darken(c, 0.42);
  let a = gshadow(0, 0, 54, 7);
  a += puff(
    [
      [-36, -26, 24],
      [-12, -50, 30],
      [20, -46, 28],
      [42, -24, 20],
      [4, -22, 26],
    ],
    c,
    ln,
    4,
  );
  let lv = '';
  for (const [lx, ly, rot] of [
    [-40, -40, -30],
    [-20, -66, -10],
    [12, -70, 20],
    [40, -44, 40],
    [-46, -18, -60],
  ] as const) {
    const [ex, ey] = polar(lx, ly, 14, rot - 90);
    lv += `M${lx} ${ly}Q${n((lx + ex) / 2 - 6)} ${n((ly + ey) / 2)} ${n(ex)} ${n(ey)}Q${n((lx + ex) / 2 + 6)} ${n((ly + ey) / 2)} ${lx} ${ly}Z`;
  }
  a += path(lv, lighten(c, 0.2), stroke(ln, 2));
  a += path('M-30 -44Q-20 -58 -4 -62M10 -58Q24 -62 32 -52', 'none', { ...stroke(lighten(c, 0.5), 3.2), opacity: 0.8 });
  const k = clamp(o.cherries ?? 5, 0, 8);
  for (let i = 0; i < k; i++) {
    const [bx, by] = COFFEE_CHERRIES[i];
    a += circle(bx - 4, by, 5.5, '#FF6F7E', stroke('#B8465A', 2)) + circle(bx + 4, by + 1, 5.5, '#FF8A8A', stroke('#B8465A', 2)) + circle(bx - 5.5, by - 2, 1.6, '#FFFFFF', { opacity: 0.8 });
  }
  return place(a, x, base, s, !!o.flip);
}

/** Scene centres of a coffee bush's cherry clusters (for counting badges). */
export const coffeeCherryPoints = (x: number, base: number, s: number, count: number, flip = false): Array<[number, number]> => COFFEE_CHERRIES.slice(0, clamp(count, 0, 8)).map(([lx, ly]) => toScene(x, base, s, flip, lx, ly));

/* ------------------------------------------------------------------ party */

export type PennantPattern = 'plain' | 'dot' | 'stripe' | 'half';

/** Pennant string from (x0, y0) to (x1, y1) with a gentle sag. Plain, patterned triangles — never flags of any country. */
export function pennants(x0: number, y0: number, x1: number, y1: number, o: { count?: number; colors?: string[]; patterns?: PennantPattern[]; sag?: number; size?: number; string?: string } = {}): string {
  const k = clamp(o.count ?? 7, 1, 20);
  const colors = o.colors ?? KI.brights;
  const pats = o.patterns ?? ['plain'];
  const size = o.size ?? 22;
  const sag = o.sag ?? 18;
  const mx = (x0 + x1) / 2;
  const my = (y0 + y1) / 2 + sag * 2;
  let s = path(`M${n(x0)} ${n(y0)}Q${n(mx)} ${n(my)} ${n(x1)} ${n(y1)}`, 'none', stroke(o.string ?? '#B98A5E', 2.6));
  pennantPoints(x0, y0, x1, y1, { count: k, sag }).forEach(([fx, fy], i) => {
    const c = colors[i % colors.length];
    const ln = darken(c, 0.34);
    const hw = size * 0.5;
    const h = size * 1.1;
    const tri = `M${n(fx - hw)} ${n(fy)}L${n(fx + hw)} ${n(fy)}L${n(fx)} ${n(fy + h)}Z`;
    s += path(tri, c, stroke(ln, 2.4));
    const pat = pats[i % pats.length];
    if (pat === 'dot') s += circle(fx, fy + h * 0.32, size * 0.16, '#FFFFFF');
    else if (pat === 'stripe') s += path(`M${n(fx - hw * 0.72)} ${n(fy + h * 0.2)}H${n(fx + hw * 0.72)}`, 'none', stroke('#FFFFFF', size * 0.16));
    else if (pat === 'half') s += path(`M${n(fx)} ${n(fy + 1.5)}L${n(fx + hw - 2)} ${n(fy + 1.5)}L${n(fx)} ${n(fy + h - 3)}Z`, lighten(c, 0.45));
  });
  return s;
}

/** Top-centre points of the pennants (for counting badges use y + size/2). */
export function pennantPoints(x0: number, y0: number, x1: number, y1: number, o: { count?: number; sag?: number } = {}): Array<[number, number]> {
  const k = clamp(o.count ?? 7, 1, 20);
  const sag = o.sag ?? 18;
  const mx = (x0 + x1) / 2;
  const my = (y0 + y1) / 2 + sag * 2;
  return range(k).map((i) => {
    const t = (i + 0.5) / k;
    return [(1 - t) * (1 - t) * x0 + 2 * t * (1 - t) * mx + t * t * x1, (1 - t) * (1 - t) * y0 + 2 * t * (1 - t) * my + t * t * y1] as [number, number];
  });
}

/** A tall pennant pole on (x, base) with a round knob. */
export function pole(x: number, base: number, top: number, color: string = KI.lemon): string {
  return path(`M${x} ${base}V${top}`, 'none', stroke(SV.woodLine, 8)) + path(`M${x} ${base}V${top}`, 'none', stroke(SV.wood, 4)) + circle(x, top - 4, 7, color, stroke(darken(color, 0.4), 2.4)) + gshadow(x, base, 12, 3);
}

/** A woven picnic mat (top-centre x, y), `w` × `h`, patterned. */
export function picnicMat(x: number, y: number, w: number, h: number, o: { pattern?: Pattern; colors?: string[] } = {}): string {
  const cols = o.colors ?? ['#FFE2B8', KI.coral, KI.sky];
  if (o.pattern) {
    // a flat woven blanket with a bold pattern and little tassels at the short ends
    let t = '';
    for (let i = 0; i < 4; i++) {
      const yy = y + h * (0.2 + i * 0.2);
      t += `M${n(x - w / 2 - 2)} ${n(yy)}h-7M${n(x + w / 2 + 2)} ${n(yy)}h7`;
    }
    return path(t, 'none', stroke(darken(cols[0], 0.3), 3)) + patternRect(x - w / 2, y, w, h, o.pattern, cols, { rx: 4, width: 3 });
  }
  const skew = w * 0.12;
  let s = path(`M${n(x - w / 2 + skew)} ${n(y)}H${n(x + w / 2 - skew)}L${n(x + w / 2)} ${n(y + h)}H${n(x - w / 2)}Z`, cols[0], stroke(darken(cols[0], 0.35), 3));
  s += path(`M${n(x - w / 2 + skew * 0.6)} ${n(y + h * 0.4)}H${n(x + w / 2 - skew * 0.6)}M${n(x - w / 2 + skew * 0.3)} ${n(y + h * 0.7)}H${n(x + w / 2 - skew * 0.3)}`, 'none', stroke(cols[1], 5));
  s += path(`M${n(x - w * 0.2)} ${n(y + 2)}L${n(x - w * 0.24)} ${n(y + h - 2)}M${n(x + w * 0.2)} ${n(y + 2)}L${n(x + w * 0.24)} ${n(y + h - 2)}`, 'none', stroke(cols[2], 5));
  return s;
}

/* ------------------------------------------------------------------ the sky friends */

/**
 * A paper kite centred on (x, y) with a ribbon tail of little bows trailing down-left.
 * 'diamond' or 'star' shape, two-tone. ≈ 70 wide × 100 tall (plus tail) at s = 1.
 */
export function kite(x: number, y: number, s: number, o: { shape?: 'diamond' | 'star'; color?: string; color2?: string; rot?: number } = {}): string {
  const c1 = o.color ?? KI.coral;
  const c2 = o.color2 ?? KI.lemon;
  const ln = darken(c1, 0.42);
  let a = '';
  // ribbon tail with bows
  const tail = 'M0 40C-14 62 -4 84 -22 104C-38 122 -30 144 -46 160';
  a += path(tail, 'none', stroke(ln, 2.6));
  for (const [bx, by, c] of [
    [-8, 70, KI.sky],
    [-26, 106, KI.pink],
    [-36, 140, KI.mint],
  ] as const)
    a += path(`M${bx} ${by}l-11 -7v14Z M${bx} ${by}l11 -7v14Z`, c, stroke(darken(c, 0.4), 1.8)) + circle(bx, by, 3, c, stroke(darken(c, 0.4), 1.6));
  if ((o.shape ?? 'diamond') === 'star') {
    const pts = range(10).map((i) => polar(0, 0, i % 2 ? 19 : 46, -90 + i * 36));
    const star = pts.map(([px, py], i) => `${i ? 'L' : 'M'}${n(px)} ${n(py)}`).join('') + 'Z';
    a += path(star, c1, { ...stroke(ln, 3.2), 'stroke-linejoin': 'round' });
    a += path(range(5).map((i) => { const [px, py] = pts[i * 2]; return `M0 0L${n(px)} ${n(py)}`; }).join(''), 'none', { ...stroke(ln, 1.8), opacity: 0.5 });
    a += circle(0, 0, 12, c2, stroke(ln, 2.4));
  } else {
    a += path('M0 -50L36 -4L0 44L-36 -4Z', c1, { ...stroke(ln, 3.2), 'stroke-linejoin': 'round' });
    a += path('M0 -50L36 -4H0Z', c2) + path('M0 44L-36 -4H0Z', c2);
    a += path('M0 -50L36 -4L0 44L-36 -4Z', 'none', { ...stroke(ln, 3.2), 'stroke-linejoin': 'round' }) + path('M0 -50V44M-36 -4H36', 'none', { ...stroke(ln, 2), opacity: 0.6 });
  }
  a += shine(-12, -20, 6, 3, -40, 0.6);
  return place(a, x, y, s, false, o.rot ?? 0);
}

/** A little hand drum on (x, base): a goblet body with a zigzag rope band and a pale skin top. ≈ 56 wide × 70 tall at s = 1. */
export function handDrum(x: number, base: number, s: number, color: string = KI.coral): string {
  const ln = darken(color, 0.42);
  let a = gshadow(0, 0, 30, 5);
  a += path('M-26 -62C-26 -40 -12 -30 -12 -18L-16 0H16L12 -18C12 -30 26 -40 26 -62Z', color, stroke(ln, 3.2));
  a += path('M-12 -18H12', 'none', stroke(ln, 2.6));
  let zz = 'M-24 -50';
  for (let i = 1; i <= 8; i++) zz += `L${n(-24 + i * 6)} ${i % 2 ? -38 : -50}`;
  a += path(zz, 'none', stroke(KI.lemon, 3)) + path('M-24 -52H24', 'none', stroke(ln, 2));
  a += ellipse(0, -62, 26, 8, '#FFF1DA', stroke(ln, 3)) + ellipse(-8, -64, 8, 2.4, '#FFFFFF', { opacity: 0.8 });
  a += path('M-20 -46Q-22 -36 -16 -26', 'none', { ...stroke('#FFFFFF', 3), opacity: 0.5 });
  return place(a, x, base, s);
}

/** A faraway soaring bird ('m' silhouette) centred on (x, y). */
export function farBird(x: number, y: number, s: number, color = '#8A6E9E'): string {
  const w = 14 * s;
  return path(`M${n(x - w)} ${n(y)}Q${n(x - w * 0.5)} ${n(y - w * 0.7)} ${n(x)} ${n(y)}Q${n(x + w * 0.5)} ${n(y - w * 0.7)} ${n(x + w)} ${n(y)}`, 'none', stroke(color, 3.2 * s));
}

/** Friendly sun with an optional face (re-exported style, with Kilimanjaro's softer rays). */
export function kiliSun(x: number, y: number, r: number, o: { mood?: Mood | false; rays?: boolean } = {}): string {
  return sun(x, y, r, { mood: o.mood === undefined ? 'happy' : o.mood, rays: o.rays });
}

/** Re-export a puffy cloud tinted for a time of day. */
export function tintedCloud(x: number, y: number, scale: number, time: Time = 'day', opacity?: number): string {
  return cloud(x, y, scale, { fill: mix('#FFFFFF', TINT[time], 0.18), shade: mix('#E4ECFF', TINT[time], 0.3), opacity });
}

export { shine };
