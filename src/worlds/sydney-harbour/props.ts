/**
 * Sydney Harbour — scenery & props.
 *
 * A sunny harbour city in soft pastels: the big steel arch bridge with its sandstone pylons,
 * the white sail-shaped roofs of the concert house on its point, green-and-cream ferries,
 * sailboats, a skyline of pastel blocks with a needle tower, gum trees and jacarandas on the
 * headlands, a harbour beach with surf, rock pools and sandcastles, and a New Year fireworks
 * night with a sparkling waterfall off the bridge.
 *
 * Same rules as every Little Wonder world: plum-tinted outlines (`darken()` of the fill),
 * light from the upper left, each function returns SVG markup drawn around an anchor (usually
 * the ground or waterline point) and every bit a level may want to change is a parameter.
 * Include `harbourDefs()` once per picture (it already includes Coral Cove's `reefDefs()`).
 */
import { P, circle, darken, defs, ellipse, g, heart, lighten, linear, n, path, polar, radial, range, rect, rng, scatter, shine, sparkle, star, stroke, url } from '../../art/kit.ts';
import type { Mood } from '../../art/kit.ts';
import { face } from '../../art/kit.ts';
import { R, place, reefDefs, softGlow, sshadow, wavelets } from '../coral-cove/props.ts';

export { place, softGlow, sshadow, R };
export { sun, moon, softCloud } from '../coral-cove/props.ts';

/* ------------------------------------------------------------------ palette */

/** Harbour tones. */
export const H = {
  steel: '#C7C3EC',
  steelLine: '#6F69AE',
  stone: '#F7E6C6',
  stoneDeep: '#EACB9C',
  stoneLine: '#C29A6B',
  sail: '#FFFFFF',
  sailLine: '#98A2CC',
  tile: '#D9E0F3',
  glass: '#BFE6F4',
  podium: '#F8DCC6',
  podiumLine: '#C99A82',
  ferry: '#7FD18D',
  ferryDeep: '#57B577',
  ferryLine: '#3C8A5C',
  cream: '#FFF4D6',
  creamLine: '#C9AE84',
  trim: '#FFE38A',
  grass: '#A8E2A0',
  grassDeep: '#6FC38A',
  gum: '#A9DDB3',
  gumDeep: '#6FBE8E',
  bark: '#F6E6DE',
  barkLine: '#B5968B',
  jacaranda: '#C9AEFF',
  sand: '#FFE7C2',
  sandDeep: '#EFC18C',
  sandLine: '#CF9C6C',
  rock: '#F4D6A8',
  rockLine: '#C09264',
  wood: '#E3AE7E',
  woodLine: '#8A5638',
  lamp: '#FFF1B0',
  night: '#4D58B4',
  /** Pastel city blocks. */
  city: ['#FFD3C4', '#D9CCFF', '#C6EBD9', '#C9E4FF', '#FFE9A8', '#FFC9DE', '#E6DCF8', '#BFEDE8'] as string[],
  /** Bright pastel accents for small things. */
  brights: ['#FF7F9E', '#FFC35C', '#7FC8FF', '#A98BFF', '#6FD6A4', '#FF9F7A'] as string[],
  /** Firework colours. */
  fire: ['#FF8FC0', '#FFD66B', '#8FE0FF', '#C3A6FF', '#9EF0C0', '#FFB08A'] as string[],
} as const;

export type Time = 'morning' | 'day' | 'sunset' | 'night';

/* ------------------------------------------------------------------ gradients */

type Stop = [number, string] | [number, string, number];
/** Vertical gradient in scene units, so a patch drawn later matches the background exactly. */
const ulinear = (id: string, s: Stop[], y1: number, y2: number): string =>
  `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="0" y1="${y1}" x2="0" y2="${y2}">${s
    .map(([o, c, op]) => `<stop offset="${o}" stop-color="${c}"${op === undefined ? '' : ` stop-opacity="${op}"`}/>`)
    .join('')}</linearGradient>`;

/** Shared Sydney Harbour gradients (ids prefixed `sy`), plus Coral Cove's. Include once per picture. */
export function harbourDefs(): string {
  return (
    reefDefs() +
    linear('sySkyMorning', [
      [0, '#A7D7FA'],
      [0.5, '#D3EDFF'],
      [0.82, '#FFEAE4'],
      [1, '#FFDCCD'],
    ]) +
    linear('sySkyDay', [
      [0, '#86CDF8'],
      [0.6, '#C4E9FF'],
      [1, '#EAF8FF'],
    ]) +
    linear('sySkySunset', [
      [0, '#9C9AE2'],
      [0.36, '#D9A9E2'],
      [0.7, '#FFBBAE'],
      [1, '#FFDDA0'],
    ]) +
    linear('sySkyNight', [
      [0, '#2C3176'],
      [0.55, '#434C9C'],
      [1, '#6668B6'],
    ]) +
    ulinear(
      'syWaterMorning',
      [
        [0, '#BDE8F2'],
        [0.35, '#97D8EB'],
        [1, '#70BCE0'],
      ],
      180,
      600,
    ) +
    ulinear(
      'syWaterDay',
      [
        [0, '#A6E9EF'],
        [0.35, '#80D6E6'],
        [1, '#5CBADF'],
      ],
      180,
      600,
    ) +
    ulinear(
      'syWaterSunset',
      [
        [0, '#F6C9CC'],
        [0.3, '#BDB8E6'],
        [1, '#7F98D8'],
      ],
      180,
      600,
    ) +
    ulinear(
      'syWaterNight',
      [
        [0, '#5A62AA'],
        [0.4, '#444D98'],
        [1, '#353C82'],
      ],
      180,
      600,
    ) +
    linear(
      'sySail',
      [
        [0, '#FFFFFF'],
        [0.55, '#F6F8FE'],
        [1, '#DCE3F6'],
      ],
      0,
      0,
      1,
      0,
    ) +
    linear('syStone', [
      [0, '#FCEED6'],
      [1, '#EDCFA2'],
    ]) +
    linear('syStoneNight', [
      [0, '#C9BCE2'],
      [1, '#A497CF'],
    ]) +
    linear('sySand', [
      [0, '#FFF1D8'],
      [0.5, '#FFE5BD'],
      [1, '#F7CF9C'],
    ]) +
    linear('syGrass', [
      [0, '#BDEDAE'],
      [1, '#8CD298'],
    ]) +
    linear('syGrassNight', [
      [0, '#7E8FD0'],
      [1, '#6573BE'],
    ]) +
    linear('syHull', [
      [0, '#9BE0A4'],
      [1, '#5DBC79'],
    ]) +
    linear('syPod', [
      [0, '#FFF0B0'],
      [0.5, '#FFD970'],
      [1, '#E9B04A'],
    ]) +
    linear('syPool', [
      [0, '#C9F6F4'],
      [1, '#86D8E6'],
    ]) +
    radial('syGlow', [
      [0, '#FFF6CC', 0.95],
      [0.45, '#FFE9A0', 0.45],
      [1, '#FFE08A', 0],
    ])
  );
}

/** Wrap defs for a sticker or badge that uses this world's gradients. */
export const harbourSheet = (): string => defs(harbourDefs());

/* ------------------------------------------------------------------ small helpers */

/** Many round dots in ONE element (zero-length segments with round caps). */
export function dots(pts: ReadonlyArray<readonly [number, number]>, r: number, color: string, opacity?: number): string {
  if (!pts.length) return '';
  return path(pts.map(([x, y]) => `M${n(x)} ${n(y)}h0.01`).join(''), 'none', { stroke: color, 'stroke-width': n(r * 2), 'stroke-linecap': 'round', opacity });
}

/** Smooth curve through points (quadratic midpoints), starting with M. */
export function smooth(pts: ReadonlyArray<readonly [number, number]>): string {
  let d = `M${n(pts[0][0])} ${n(pts[0][1])}`;
  for (let i = 1; i < pts.length - 1; i++) {
    const mx = (pts[i][0] + pts[i + 1][0]) / 2;
    const my = (pts[i][1] + pts[i + 1][1]) / 2;
    d += `Q${n(pts[i][0])} ${n(pts[i][1])} ${n(mx)} ${n(my)}`;
  }
  const last = pts[pts.length - 1];
  return d + `L${n(last[0])} ${n(last[1])}`;
}

const SKY: Record<Time, string> = { morning: 'sySkyMorning', day: 'sySkyDay', sunset: 'sySkySunset', night: 'sySkyNight' };
const WATER: Record<Time, string> = { morning: 'syWaterMorning', day: 'syWaterDay', sunset: 'syWaterSunset', night: 'syWaterNight' };
/** Fill for a water patch (matches the harbour water behind it exactly). */
export const waterFill = (time: Time = 'day'): string => url(WATER[time]);

/* ------------------------------------------------------------------ sky & water */

/** Twinkly stars: soft dots plus a few four-point twinkles. */
export function skyStars(seed: number, count: number, box: { x: number; y: number; w: number; h: number }, color = '#FFF8DC'): string {
  const r = rng(seed + 17);
  const pts = scatter(seed, count, box, 26);
  let s = '';
  const small: Array<[number, number]> = [];
  pts.forEach(([x, y], i) => {
    if (i % 6 === 0) s += sparkle(x, y, 5 + r() * 4, color, 0.95);
    else small.push([x, y]);
  });
  return s + dots(small, 1.7, color, 0.8);
}

/** Sky from the top of the picture down to just below `horizon`. Night skies get stars. */
export function harbourSky(horizon: number, o: { w?: number; time?: Time; stars?: number; seed?: number } = {}): string {
  const w = o.w ?? 800;
  const t = o.time ?? 'day';
  let s = rect(-10, -10, w + 20, horizon + 20, 0, url(SKY[t]));
  const count = o.stars ?? (t === 'night' ? Math.round(w / 16) : 0);
  if (count > 0) s += skyStars(o.seed ?? 3, count, { x: 10, y: 8, w: w - 20, h: horizon * 0.8 });
  return s;
}

/** The harbour water from the horizon down, with a bright horizon line and little wave marks. */
export function harbourWater(horizon: number, o: { w?: number; h?: number; time?: Time; seed?: number; wavelets?: number } = {}): string {
  const w = o.w ?? 800;
  const h = o.h ?? 600;
  const t = o.time ?? 'day';
  const night = t === 'night';
  let s = rect(-10, horizon, w + 20, h - horizon + 10, 0, url(WATER[t]));
  s += path(`M-10 ${n(horizon)}H${w + 10}`, 'none', { ...stroke(night ? '#8E96DC' : '#FFFFFF', 3), opacity: 0.75 });
  const count = o.wavelets ?? Math.round(w / 70);
  if (count > 0) s += g(wavelets(o.seed ?? 4, count, { x: 10, y: horizon + 16, w: w - 20, h: h - horizon - 26 }, night ? '#8E98E0' : '#FFFFFF'), { opacity: night ? 0.7 : 0.85 });
  return s;
}

/** Glittering light path on the water below a low sun, the moon or a bright light. */
export function glitter(x: number, top: number, o: { len?: number; w?: number; color?: string; seed?: number; opacity?: number } = {}): string {
  const len = o.len ?? 120;
  const w = o.w ?? 50;
  const color = o.color ?? '#FFFBEE';
  const r = rng(o.seed ?? 5);
  let d = '';
  for (let i = 0; i < 12; i++) {
    const t = (i + 0.5) / 12;
    const yy = top + 4 + t * (len - 6);
    const half = w * (0.35 + t * 0.45);
    const dash = (5 + r() * 9) * (0.6 + t * 0.8);
    const xx = x + (r() - 0.5) * 2 * Math.max(0, half - dash);
    d += `M${n(xx - dash)} ${n(yy)}H${n(xx + dash)}`;
  }
  return path(d, 'none', { ...stroke(color, 3), opacity: o.opacity ?? 0.8 });
}

/** A long wobbly reflection of a coloured light on night water. */
export function reflection(x: number, top: number, len: number, color: string, w = 10, opacity = 0.6): string {
  let d = '';
  for (let i = 0; i < 5; i++) {
    const yy = top + 4 + (i * len) / 5;
    const ww = w * (1 - i * 0.12);
    d += `M${n(x - ww + (i % 2 ? 3 : -3))} ${n(yy)}H${n(x + ww + (i % 2 ? 3 : -3))}`;
  }
  return path(d, 'none', { ...stroke(color, 3.2), opacity });
}

/** Ripple rings on the water around (x, y). */
export function ripples(x: number, y: number, rx: number, o: { rings?: number; color?: string; opacity?: number } = {}): string {
  let d = '';
  for (let i = 0; i < (o.rings ?? 2); i++) {
    const k = 1 + i * 0.45;
    d += `M${n(x - rx * k)} ${n(y + i * 3)}A${n(rx * k)} ${n(rx * 0.24 * k)} 0 0 0 ${n(x + rx * k)} ${n(y + i * 3)}`;
  }
  return path(d, 'none', { ...stroke(o.color ?? '#FFFFFF', 3), opacity: o.opacity ?? 0.8 });
}

/** A splash of water drops (local anchor at the water surface). */
export function splashDrops(x: number, y: number, s: number, o: { color?: string; flip?: boolean } = {}): string {
  const c = o.color ?? '#F4FFFD';
  const ln = '#8CC9E0';
  let a = path('M-34 0Q-30 -20 -22 -26Q-20 -12 -12 -4Q-6 -30 4 -36Q6 -14 12 -4Q20 -24 30 -22Q28 -8 36 0Z', c, stroke(ln, 3));
  for (const [dx, dy, r] of [
    [-40, -34, 4.5],
    [-18, -46, 3.6],
    [16, -50, 4.2],
    [40, -36, 3.4],
  ] as const)
    a += circle(dx, dy, r, c, stroke(ln, 2.2));
  return place(a, x, y, s, !!o.flip);
}

/* ------------------------------------------------------------------ headlands & city */

const LAND: Record<Time, [string, string]> = {
  morning: ['#BFE6BE', '#8FC9A0'],
  day: ['#B3E3AE', '#7CC497'],
  sunset: ['#D4B9DE', '#A68BC4'],
  night: ['#5059A2', '#3E4689'],
};

/** Far green headland hills between x0 and x1 on the horizon, dotted with little houses and gum trees. */
export function headland(x0: number, x1: number, horizon: number, o: { time?: Time; seed?: number; height?: number; houses?: number; trees?: number } = {}): string {
  const t = o.time ?? 'day';
  const [fill, line] = LAND[t];
  const hh = o.height ?? 50;
  const r = rng(o.seed ?? 4);
  const segs = Math.max(2, Math.round((x1 - x0) / 120));
  const pts: Array<[number, number]> = [[x0, horizon + 2]];
  for (let i = 0; i <= segs; i++) {
    const x = x0 + ((x1 - x0) * i) / segs;
    const edge = i === 0 || i === segs ? 0.35 : 1;
    pts.push([x, horizon - hh * edge * (0.55 + r() * 0.45)]);
  }
  pts.push([x1, horizon + 2]);
  const top = smooth(pts);
  let s = path(`${top}Z`, fill, { ...stroke(line, 3), opacity: 1 });
  const night = t === 'night';
  // little houses along the slope
  const k = o.houses ?? Math.round((x1 - x0) / 60);
  let walls = '';
  let roofs = '';
  const lit: Array<[number, number]> = [];
  for (let i = 0; i < k; i++) {
    const x = x0 + 24 + r() * (x1 - x0 - 48);
    const yy = horizon - hh * (0.2 + r() * 0.35);
    const w = 10 + r() * 6;
    const c = H.city[i % H.city.length];
    walls += `<rect x="${n(x - w / 2)}" y="${n(yy - 8)}" width="${n(w)}" height="10" rx="2" fill="${night ? '#7B83C8' : lighten(c, 0.2)}"/>`;
    roofs += `M${n(x - w / 2 - 2)} ${n(yy - 7)}L${n(x)} ${n(yy - 14)}L${n(x + w / 2 + 2)} ${n(yy - 7)}Z`;
    if (night && i % 2 === 0) lit.push([x, yy - 3]);
  }
  s += walls + path(roofs, night ? '#6870B8' : '#FF9F9F', { opacity: night ? 1 : 0.75 });
  if (lit.length) s += dots(lit, 2, '#FFE9A0');
  // round gum-tree puffs on the ridge
  const tk = o.trees ?? Math.round((x1 - x0) / 80);
  const puffs: Array<[number, number, number]> = [];
  for (let i = 0; i < tk; i++) {
    const x = x0 + 20 + r() * (x1 - x0 - 40);
    const yy = horizon - hh * (0.25 + r() * 0.4);
    puffs.push([x, yy, 7 + r() * 6]);
  }
  s += puffs.map(([x, y, rr]) => circle(x, y, rr, night ? '#424A8E' : darken(fill, 0.12), { opacity: 0.85 })).join('');
  return g(s);
}

export interface SkylineOpts {
  time?: Time;
  seed?: number;
  /** Tallest block height. */
  maxH?: number;
  /** x of the needle tower with its golden turret, or false. */
  tower?: number | false;
  towerH?: number;
  /** Scale of window marks / block widths (for far views). */
  k?: number;
}

/** A skyline of soft pastel blocks between x0 and x1 standing on `base`. */
export function skyline(x0: number, x1: number, base: number, o: SkylineOpts = {}): string {
  const t = o.time ?? 'day';
  const night = t === 'night';
  const sunset = t === 'sunset';
  const k = o.k ?? 1;
  const maxH = o.maxH ?? 140;
  const r = rng(o.seed ?? 11);
  let back = '';
  let front = '';
  const row = (y0: number, hk: number, pale: number, isBack: boolean): string => {
    let out = '';
    let win = '';
    let litWin = '';
    let x = x0 - 6;
    let i = isBack ? 3 : 0;
    while (x < x1) {
      const w = (24 + r() * 30) * k;
      const h = (maxH * (0.35 + r() * 0.65)) * hk;
      const base0 = y0;
      let c = H.city[i % H.city.length];
      if (night) c = mix2(c, '#5A60AE', 0.62);
      else if (sunset) c = mix2(c, '#E7B3CF', 0.28);
      c = lighten(c, pale);
      const ln = night ? '#3C428A' : darken(c, 0.3);
      const top = base0 - h;
      const shape = r();
      if (shape < 0.18) out += path(`M${n(x)} ${n(base0)}V${n(top + 10 * k)}Q${n(x + w / 2)} ${n(top - 10 * k)} ${n(x + w)} ${n(top + 10 * k)}V${n(base0)}Z`, c, stroke(ln, 2.4));
      else if (shape < 0.36) out += path(`M${n(x)} ${n(base0)}V${n(top + 14 * k)}H${n(x + w * 0.25)}V${n(top)}H${n(x + w * 0.75)}V${n(top + 14 * k)}H${n(x + w)}V${n(base0)}Z`, c, stroke(ln, 2.4));
      else out += rect(x, top, w, base0 - top + 4, 3 * k, c, stroke(ln, 2.4));
      // window columns as dashed strokes (one path per row of blocks)
      const cols = Math.max(1, Math.floor(w / (11 * k)));
      for (let j = 0; j < cols; j++) {
        const cx = x + (w / (cols + 1)) * (j + 1);
        const seg = `M${n(cx)} ${n(top + 12 * k)}V${n(base0 - 6 * k)}`;
        if (night && r() > 0.45) litWin += seg;
        else win += seg;
      }
      x += w + (r() * 4 - 1) * k;
      i++;
    }
    const dash = `${n(5 * k)} ${n(6 * k)}`;
    out += path(win, 'none', { stroke: night ? '#4B529C' : '#FFFFFF', 'stroke-width': n(4 * k), 'stroke-dasharray': dash, opacity: night ? 0.8 : 0.65 });
    if (litWin) out += path(litWin, 'none', { stroke: '#FFE9A0', 'stroke-width': n(4 * k), 'stroke-dasharray': dash, opacity: 0.95 });
    return out;
  };
  back = row(base, 1, night ? 0 : 0.35, true);
  if (o.tower !== false && o.tower !== undefined) back += needleTower(o.tower, base, o.towerH ?? maxH * 1.6, t);
  front = row(base + 2, 0.55, 0, false);
  return g(back + front);
}

/** Mix two hex colours without importing kit `mix` into every caller. */
function mix2(a: string, b: string, t: number): string {
  const p = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const ca = p(a);
  const cb = p(b);
  return '#' + ca.map((v, i) => Math.round(v + (cb[i] - v) * t).toString(16).padStart(2, '0')).join('');
}

/** The city's needle tower with a golden turret, standing on `base`. */
export function needleTower(x: number, base: number, h: number, time: Time = 'day'): string {
  const night = time === 'night';
  const shaft = night ? '#8A8FD0' : '#E8E4FA';
  const ln = night ? '#3E4389' : '#8A84C2';
  const k = h / 230;
  const podY = base - h * 0.78;
  let s = path(`M${n(x - 5 * k)} ${n(base)}L${n(x - 4 * k)} ${n(podY)}H${n(x + 4 * k)}L${n(x + 5 * k)} ${n(base)}Z`, shaft, stroke(ln, 2.4));
  // cables down the shaft
  s += path(`M${n(x - 3 * k)} ${n(podY)}L${n(x - 14 * k)} ${n(base)}M${n(x + 3 * k)} ${n(podY)}L${n(x + 14 * k)} ${n(base)}`, 'none', { ...stroke(ln, 1.6), opacity: 0.5 });
  // the turret: a golden drum with a band of windows
  const pw = 22 * k;
  const ph = 20 * k;
  if (night) s += softGlow(x, podY - ph / 2, 30 * k, '#FFE9A0', 1);
  s += path(`M${n(x - pw * 0.7)} ${n(podY)}L${n(x - pw)} ${n(podY - ph * 0.4)}V${n(podY - ph * 0.8)}Q${n(x)} ${n(podY - ph * 1.2)} ${n(x + pw)} ${n(podY - ph * 0.8)}V${n(podY - ph * 0.4)}L${n(x + pw * 0.7)} ${n(podY)}Z`, url('syPod'), stroke(night ? '#B5893A' : '#C9953F', 2.6));
  s += path(`M${n(x - pw + 2)} ${n(podY - ph * 0.55)}H${n(x + pw - 2)}`, 'none', { stroke: night ? '#FFF3C4' : '#FFFFFF', 'stroke-width': n(4 * k), 'stroke-dasharray': `${n(4 * k)} ${n(3 * k)}`, opacity: 0.9 });
  // spire
  s += path(`M${n(x)} ${n(podY - ph * 1.05)}V${n(base - h)}`, 'none', stroke(ln, 2.6));
  s += circle(x, base - h, 3 * k, night ? '#FF9FB8' : '#FF9F9F');
  return s;
}

/* ------------------------------------------------------------------ THE BRIDGE */

export interface BridgeOpts {
  time?: Time;
  /** Carriages of a little train crossing the deck (0 for none). */
  train?: number;
  trainColor?: string;
  /** Strings of light bulbs along the arch and deck (night). */
  lights?: boolean;
  lightColors?: string[];
  /** A sparkling firework waterfall pouring from the deck (0 = none, 1 = all the way down). */
  waterfall?: number;
  /** How far the deck runs on past each pylon (local units). */
  approach?: number;
  /** Draw the right pylon (false when it is cropped or hidden). */
  pylons?: 'both' | 'left' | 'right' | 'none';
}

const SPAN = 272;
const yb = (x: number): number => -214 + 204 * (x / SPAN) ** 2; // lower chord
const yt = (x: number): number => -250 + 78 * (x / SPAN) ** 2; // upper chord
const DECK = -150;

/** Local position of the train carriage i (for count badges): centre point. */
export const bridgeCarPoint = (i: number): [number, number] => [-112 + i * 50 + 23, DECK - 12];

/**
 * The big steel arch bridge: a deep lattice arch springing from sandstone pylons, with the deck
 * hanging below its crown. Local anchor (0, 0) is the waterline below the middle; it is ≈ 660
 * wide (pylon to pylon) and 250 tall at s = 1, plus `approach` on each side.
 */
export function harbourBridge(x: number, base: number, s: number, o: BridgeOpts = {}): string {
  const t = o.time ?? 'day';
  const night = t === 'night';
  const sunset = t === 'sunset';
  const steel = night ? '#8C8FD6' : sunset ? '#D2C2EC' : H.steel;
  const band = night ? '#6E73BE' : sunset ? '#E6DAF4' : '#E1DEF8';
  const truss = night ? '#9EA2E2' : sunset ? '#B9A6DC' : '#A9A4DA';
  const ln = night ? '#363A80' : sunset ? '#7462A8' : H.steelLine;
  const stoneFill = night ? url('syStoneNight') : url('syStone');
  const stoneLn = night ? '#6C63A6' : sunset ? '#C08A78' : H.stoneLine;
  const approach = o.approach ?? 110;
  let a = '';

  // approach spans: sandstone piers and little arches under the deck beyond the pylons
  for (const side of [-1, 1]) {
    for (let i = 0; i < 3; i++) {
      const px = side * (SPAN + 70 + i * 40);
      if (Math.abs(px) > SPAN + approach) continue;
      a += rect(px - 7, DECK + 10, 14, -DECK - 6, 3, stoneFill, stroke(stoneLn, 2.6));
    }
  }

  // the arch: a soft lattice band between the chords
  const cB = 2 * -214 - yb(SPAN);
  const cT = 2 * -250 - yt(SPAN);
  const bandD = `M${-SPAN} ${n(yt(-SPAN))}Q0 ${n(cT)} ${SPAN} ${n(yt(SPAN))}L${SPAN} ${n(yb(SPAN))}Q0 ${n(cB)} ${-SPAN} ${n(yb(-SPAN))}Z`;
  a += path(bandD, band, { opacity: night ? 0.85 : 0.9 });
  // lattice: verticals and diagonals leaning towards the crown
  const N = 16;
  const step = (2 * SPAN) / N;
  let lat = '';
  for (let i = 0; i <= N; i++) {
    const xx = -SPAN + i * step;
    lat += `M${n(xx)} ${n(yt(xx) + 2)}L${n(xx)} ${n(yb(xx) - 2)}`;
    if (i < N) {
      const x2 = xx + step;
      lat += xx < 0 ? `M${n(xx)} ${n(yb(xx) - 2)}L${n(x2)} ${n(yt(x2) + 2)}` : `M${n(xx)} ${n(yt(xx) + 2)}L${n(x2)} ${n(yb(x2) - 2)}`;
    }
  }
  a += path(lat, 'none', stroke(truss, 3.2));
  // hangers from the lower chord down to the deck
  let hang = '';
  for (let i = 0; i <= N; i++) {
    const xx = -SPAN + i * step;
    if (yb(xx) < DECK - 4) hang += `M${n(xx)} ${n(yb(xx))}V${DECK}`;
  }
  a += path(hang, 'none', stroke(ln, 2.6));
  // the two chords as chunky tubes
  const chordT = `M${-SPAN} ${n(yt(-SPAN))}Q0 ${n(cT)} ${SPAN} ${n(yt(SPAN))}`;
  const chordB = `M${-SPAN} ${n(yb(-SPAN))}Q0 ${n(cB)} ${SPAN} ${n(yb(SPAN))}`;
  a += path(chordT + chordB, 'none', stroke(ln, 13)) + path(chordT + chordB, 'none', stroke(steel, 7.5));
  a += path(`M${-SPAN + 40} ${n(yt(-SPAN + 40) - 1)}Q${-SPAN / 2} ${n(yt(-SPAN / 2) - 9)} -40 ${n(yt(-40) - 1.5)}`, 'none', { ...stroke('#FFFFFF', 2.6), opacity: night ? 0.35 : 0.7 });

  // the deck with its railing
  const dx0 = -SPAN - approach;
  const dx1 = SPAN + approach;
  a += rect(dx0, DECK, dx1 - dx0, 16, 4, steel, stroke(ln, 3.4));
  a += path(`M${dx0 + 4} ${DECK + 5}H${dx1 - 4}`, 'none', { ...stroke('#FFFFFF', 2.4), opacity: night ? 0.3 : 0.7 });
  a += path(`M${dx0 + 2} ${DECK - 9}H${dx1 - 2}`, 'none', stroke(ln, 2.4));
  a += path(`M${dx0 + 6} ${DECK - 9}H${dx1 - 6}`, 'none', { stroke: ln, 'stroke-width': 2, 'stroke-dasharray': '2 9' });
  a += path(`M${dx0 + 6} ${DECK - 4.5}H${dx1 - 6}`, 'none', { stroke: ln, 'stroke-width': 9, 'stroke-dasharray': '2 9', opacity: 0.55 });

  // a little train crossing the deck
  const cars = Math.max(0, o.train ?? 0);
  const tc = o.trainColor ?? '#FFE08A';
  const tl = darken(tc, 0.36);
  for (let i = 0; i < cars; i++) {
    const cx = -112 + i * 50;
    const last = i === cars - 1;
    const d = last
      ? `M${cx} ${DECK - 2}V${DECK - 18}Q${cx} ${DECK - 24} ${cx + 6} ${DECK - 24}H${cx + 30}Q${cx + 46} ${DECK - 24} ${cx + 46} ${DECK - 10}V${DECK - 2}Z`
      : `M${cx} ${DECK - 2}V${DECK - 18}Q${cx} ${DECK - 24} ${cx + 6} ${DECK - 24}H${cx + 40}Q${cx + 46} ${DECK - 24} ${cx + 46} ${DECK - 18}V${DECK - 2}Z`;
    a += path(d, tc, stroke(tl, 2.6));
    a += path(`M${cx + 8} ${DECK - 15}h6M${cx + 20} ${DECK - 15}h6${last ? '' : `M${cx + 32} ${DECK - 15}h6`}`, 'none', { ...stroke(night ? '#FFF6CF' : '#BFE6F4', 6), 'stroke-linecap': 'butt' });
    a += path(`M${cx + 2} ${DECK - 6}H${cx + 44}`, 'none', { ...stroke(lighten(tc, 0.5), 2.2), opacity: 0.9 });
    if (i > 0) a += path(`M${cx - 4} ${DECK - 10}h4`, 'none', stroke(tl, 2.4));
  }

  // sandstone pylons in front of the arch ends
  const pyl = o.pylons ?? 'both';
  for (const side of [-1, 1]) {
    if (pyl === 'none' || (pyl === 'left' && side === 1) || (pyl === 'right' && side === -1)) continue;
    const px = side * (SPAN + 26);
    let p = path(`M${px - 34} 6L${px - 27} -194H${px + 27}L${px + 34} 6Z`, stoneFill, stroke(stoneLn, 3.4));
    p += rect(px - 32, -206, 64, 14, 4, stoneFill, stroke(stoneLn, 3.2));
    p += path(`M${px - 31} -60H${px + 31}M${px - 30} -112H${px + 30}M${px - 29} -160H${px + 29}`, 'none', { ...stroke(stoneLn, 2.2), opacity: 0.55 });
    p += path(`M${px - 15} -166V-178Q${px - 9} -188 ${px - 3} -178V-166ZM${px + 3} -166V-178Q${px + 9} -188 ${px + 15} -178V-166Z`, night ? '#FFE9A0' : '#D6CDEB', stroke(stoneLn, 2));
    p += path(`M${px - 16} -88V-104Q${px} -122 ${px + 16} -104V-88Z`, night ? '#7E76B6' : '#E9D6B4', stroke(stoneLn, 2.4));
    p += path(`M${px - 20} -188L${px - 26} 0`, 'none', { ...stroke('#FFFFFF', 3), opacity: night ? 0.25 : 0.55 });
    a += p;
  }

  // night lights along the upper chord and the deck
  if (o.lights) {
    const cols = o.lightColors ?? ['#FFE9A0', '#FFB8D6', '#A8F0FF', '#D3BDFF'];
    const pts: Array<[number, number]> = [];
    for (let i = 0; i <= 24; i++) {
      const xx = -SPAN + 8 + i * ((2 * SPAN - 16) / 24);
      pts.push([xx, yt(xx) - 1]);
    }
    a += dots(pts, 9, '#FFF3C4', 0.25);
    cols.forEach((c, ci) => (a += dots(pts.filter((_, i) => i % cols.length === ci), 3.6, c)));
    const dp: Array<[number, number]> = [];
    for (let xx = dx0 + 12; xx < dx1 - 6; xx += 26) dp.push([xx, DECK + 8]);
    a += dots(dp, 3, '#FFF3C4', 0.95);
  }

  // the firework waterfall pouring off the deck
  const wf = o.waterfall ?? 0;
  if (wf > 0) {
    const len = 26 + wf * (-DECK - 30);
    let d1 = '';
    let d2 = '';
    let i = 0;
    for (let xx = -150; xx <= 150; xx += 12, i++) {
      const l = len * (0.82 + ((i * 37) % 5) * 0.05);
      const seg = `M${xx} ${DECK + 18}V${n(DECK + 18 + l)}`;
      if (i % 2) d1 += seg;
      else d2 += seg;
    }
    a += path(`M-156 ${DECK + 16}H156V${n(DECK + 16 + len * 0.8)}Q0 ${n(DECK + 30 + len)} -156 ${n(DECK + 16 + len * 0.8)}Z`, '#FFF1B0', { opacity: 0.14 });
    a += path(d1, 'none', { stroke: '#FFE58A', 'stroke-width': 3.4, 'stroke-dasharray': '7 5', 'stroke-linecap': 'round', opacity: 0.95 });
    a += path(d2, 'none', { stroke: '#FFFFFF', 'stroke-width': 2.6, 'stroke-dasharray': '3 8', 'stroke-linecap': 'round', opacity: 0.9 });
    const tips: Array<[number, number]> = [];
    i = 0;
    for (let xx = -144; xx <= 144; xx += 24, i++) tips.push([xx, DECK + 18 + len * (0.9 + (i % 3) * 0.05)]);
    a += dots(tips, 3.4, '#FFF6D0');
  }
  return place(a, x, base, s);
}

/* ------------------------------------------------------------------ THE SAIL ROOFS */

export interface SailHouseOpts {
  time?: Time;
  /** How many of the shells to draw (removing from the end of the list). Default all 9. */
  sails?: number;
  /** Night light projected onto the shells (one colour per shell, cycling), or false. */
  glow?: string[] | false;
  /** Draw the sandstone point and sea wall under the podium. */
  point?: boolean;
}

/** Shells: [left x, width, height, points left (1) or right (-1)]; drawn back to front. */
const SHELLS: Array<[number, number, number, 1 | -1]> = [
  [-104, 92, 150, -1],
  [-150, 92, 128, 1],
  [-118, 104, 168, 1],
  [-58, 90, 120, 1],
  [36, 76, 104, -1],
  [8, 76, 92, 1],
  [34, 82, 124, 1],
  [88, 62, 76, 1],
  [130, 44, 52, 1],
];
/** Local centre of shell i (for hit areas). */
export const sailCenter = (i: number): [number, number] => {
  const [bx, w, h] = SHELLS[i];
  return [bx + w * 0.5, -54 - h * 0.45];
};

function shellPath(bx: number, w: number, h: number, dir: 1 | -1, base: number): string {
  // pointing left: a steep front edge up to the tip, a round back down to the base
  const ax = dir === 1 ? bx + w * 0.16 : bx + w * 0.84;
  const x0 = dir === 1 ? bx : bx + w;
  const x1 = dir === 1 ? bx + w : bx;
  const k = dir;
  return (
    `M${n(x0)} ${n(base)}` +
    `C${n(x0 + k * w * 0.02)} ${n(base - h * 0.5)} ${n(ax - k * w * 0.06)} ${n(base - h * 0.86)} ${n(ax)} ${n(base - h)}` +
    `C${n(ax + k * w * 0.5)} ${n(base - h * 0.97)} ${n(x1 + k * w * 0.02)} ${n(base - h * 0.5)} ${n(x1)} ${n(base)}Z`
  );
}

/**
 * The concert house on its point: a sandstone podium with broad steps, crowned by nested white
 * shell roofs like billowing sails. Local anchor (0, 0) is the waterline under the middle of the
 * point; ≈ 400 wide × 230 tall at s = 1.
 */
export function sailHouse(x: number, base: number, s: number, o: SailHouseOpts = {}): string {
  const t = o.time ?? 'day';
  const night = t === 'night';
  const sunset = t === 'sunset';
  const podium = night ? '#B7A6D8' : sunset ? '#FAD0C0' : H.podium;
  const pl = night ? '#6A5FA6' : H.podiumLine;
  const sailLn = night ? '#7480C4' : sunset ? '#B49AC8' : H.sailLine;
  const tile = night ? '#C8CEF0' : sunset ? '#F1D6E6' : H.tile;
  const glass = night ? '#FFE6A0' : sunset ? '#FFD2B8' : H.glass;
  const P0 = -54; // top of the podium
  let a = '';
  if (o.point !== false) {
    // the low sandstone point with its sea wall
    const stoneFill = night ? url('syStoneNight') : url('syStone');
    const sl = night ? '#6C63A6' : H.stoneLine;
    a += path('M-206 4L-194 -20H196L210 4Z', stoneFill, stroke(sl, 3.4));
    a += path('M-196 -10H200', 'none', { stroke: sl, 'stroke-width': 2, 'stroke-dasharray': '18 6', opacity: 0.5 });
  }
  // glow halo at night
  if (o.glow) a += softGlow(-10, -120, 190, '#E6DAFF', 0.6);
  // podium with its broad steps on the right
  a += path(`M-176 -18L-170 ${P0}H118L132 -18Z`, podium, stroke(pl, 3.4));
  a += path(`M118 ${P0}L190 -18H132Z`, lighten(podium, 0.25), stroke(pl, 3));
  a += path('M128 -46L178 -22M124 -38L166 -20M136 -52L190 -24', 'none', { ...stroke(pl, 2), opacity: 0.5 });
  a += path(`M-166 ${P0 + 12}H112`, 'none', { ...stroke(lighten(podium, 0.5), 3), opacity: 0.8 });
  a += path(`M-150 -26V${P0 + 20}M-120 -26V${P0 + 20}M-90 -26V${P0 + 20}M-60 -26V${P0 + 20}M-30 -26V${P0 + 20}M0 -26V${P0 + 20}M30 -26V${P0 + 20}M60 -26V${P0 + 20}M90 -26V${P0 + 20}`, 'none', { ...stroke(pl, 2.2), opacity: 0.35 });
  // the shells, back to front
  const count = Math.max(0, Math.min(SHELLS.length, o.sails ?? SHELLS.length));
  SHELLS.slice(0, count).forEach(([bx, w, h, dir], i) => {
    const d = shellPath(bx, w, h, dir, P0);
    // glass wall under the open mouth
    const gx = dir === 1 ? bx : bx + w;
    a += path(`M${n(gx)} ${P0}L${n(gx + dir * w * 0.1)} ${n(P0 - h * 0.42)}L${n(gx + dir * w * 0.42)} ${P0}Z`, glass, stroke(sailLn, 2.4));
    a += path(d, night ? '#E9ECFF' : url('sySail'), stroke(sailLn, 3.2));
    // tile ribs fanning from the tip
    const ax = dir === 1 ? bx + w * 0.16 : bx + w * 0.84;
    let ribs = '';
    for (const f of [0.42, 0.64, 0.84]) {
      const ex = dir === 1 ? bx + w * f : bx + w * (1 - f);
      const cx = dir === 1 ? bx + w * (f * 0.9 + 0.1) : bx + w * (1 - f * 0.9 - 0.1);
      ribs += `M${n(ax + dir * 2)} ${n(P0 - h + 6)}Q${n(cx)} ${n(P0 - h * 0.62)} ${n(ex)} ${P0 - 2}`;
    }
    a += path(ribs, 'none', { ...stroke(tile, 2.4), opacity: 0.9 });
    if (o.glow) a += path(d, o.glow[i % o.glow.length], { opacity: 0.45 });
    a += path(`M${n(ax + dir * 3)} ${n(P0 - h + 10)}Q${n(ax - dir * w * 0.02)} ${n(P0 - h * 0.6)} ${n(ax - dir * w * 0.08)} ${n(P0 - h * 0.3)}`, 'none', { ...stroke('#FFFFFF', 3), opacity: night ? 0.5 : 0.9 });
  });
  return place(a, x, base, s);
}

/* ------------------------------------------------------------------ boats */

export interface FerryOpts {
  hull?: string;
  /** Window shape on the lower cabin. */
  windows?: 'round' | 'square';
  windowCount?: number;
  funnel?: string;
  /** Lit windows (night). */
  lit?: boolean;
  /** White wake behind (to the left, or right when flipped). */
  wake?: boolean;
  /** Art standing on the upper deck (local coords: deck floor y = -74, x within ±120). */
  riders?: string;
  /** Art standing on the open front deck (local coords: floor y = -30, x ≈ 128). */
  foredeck?: string;
  flip?: boolean;
  time?: Time;
}

/** Local deck heights of the ferry (for placing riders). */
export const FERRY_DECK = { upper: -74, fore: -32 } as const;

/**
 * A green-and-cream harbour ferry with two decks, a wheelhouse and a funnel. Local anchor (0, 0)
 * is the waterline under the middle; ≈ 300 wide × 150 tall at s = 1, bow to the right.
 */
export function ferry(x: number, wl: number, s: number, o: FerryOpts = {}): string {
  const night = o.time === 'night';
  const hull = o.hull ?? (night ? '#6FBF8E' : H.ferry);
  const hl = o.hull ? darken(hull, 0.36) : H.ferryLine;
  const cream = night ? '#E9E2F4' : H.cream;
  const cl = night ? '#8A80B6' : H.creamLine;
  const winFill = o.lit ? '#FFE9A0' : H.glass;
  const funnel = o.funnel ?? H.cream;
  let a = '';
  if (o.wake !== false) a += path('M-150 2Q-190 -2 -232 8Q-196 10 -150 10Z', '#FFFFFF', { opacity: 0.8 }) + path('M-170 14q14 -6 28 0t28 0M-214 18q12 -5 24 0', 'none', { ...stroke('#FFFFFF', 3), opacity: 0.85 });
  if (o.lit) a += softGlow(0, -56, 120, '#FFE9A0', 0.32);
  // funnel behind the wheelhouse
  a += path('M-11 -104L-13 -142Q0 -148 13 -142L11 -104Z', funnel, stroke(darken(funnel, 0.34), 3));
  a += path('M-13 -136Q0 -142 13 -136L13 -128Q0 -134 -13 -128Z', hull, stroke(hl, 2.4));
  // upper wheelhouse cabin
  a += rect(-54, -108, 108, 36, 8, cream, stroke(cl, 3));
  a += path('M-44 -94h12M-24 -94h12M-4 -94h12M16 -94h12M36 -94h8', 'none', { ...stroke(winFill, 10), 'stroke-linecap': 'round' });
  a += path('M-44 -94h12M-24 -94h12M-4 -94h12M16 -94h12M36 -94h8', 'none', { ...stroke(cl, 1.6), opacity: 0.5, transform: 'translate(0 5.5)' });
  a += rect(-60, -114, 120, 10, 5, hull, stroke(hl, 2.8));
  // riders on the upper deck
  if (o.riders) a += o.riders;
  // upper railing
  a += path('M-126 -74V-92H126V-74', 'none', stroke(cl, 3));
  a += path('M-118 -76V-90M-102 -76V-90M-86 -76V-90M-70 -76V-90M70 -76V-90M86 -76V-90M102 -76V-90M118 -76V-90', 'none', { ...stroke(cl, 2.2), opacity: 0.8 });
  a += path('M-126 -84H-58M58 -84H126', 'none', { ...stroke(cl, 2), opacity: 0.7 });
  // lower cabin
  a += rect(-116, -72, 232, 44, 6, cream, stroke(cl, 3.2));
  a += rect(-132, -76, 264, 8, 4, hull, stroke(hl, 2.8));
  const wc = o.windowCount ?? 8;
  const shape = o.windows ?? 'round';
  let wins = '';
  for (let i = 0; i < wc; i++) {
    const wx = -96 + (192 * i) / (wc - 1);
    wins += shape === 'round' ? circle(wx, -50, 8, winFill, stroke(cl, 2.4)) + circle(wx - 2.6, -52.6, 2.2, '#FFFFFF', { opacity: 0.9 }) : rect(wx - 8, -58, 16, 16, 3, winFill, stroke(cl, 2.4)) + rect(wx - 5.6, -55.6, 4.4, 4.4, 1, '#FFFFFF', { opacity: 0.9 });
  }
  a += wins;
  // open fore and aft decks with railings
  a += path('M116 -30H142M-142 -30H-116', 'none', stroke(cl, 3));
  if (o.foredeck) a += o.foredeck;
  a += path('M120 -30V-46H140V-30M-140 -30V-46H-120V-30', 'none', stroke(cl, 2.6));
  // hull
  a += path('M-150 -34H150Q148 -12 132 6Q0 14 -132 6Q-148 -12 -150 -34Z', o.hull || night ? hull : url('syHull'), stroke(hl, 4));
  a += path('M-140 -6Q0 4 140 -6', 'none', { ...stroke(darken(hull, 0.12), 6), opacity: 0.5 });
  a += path('M-146 -22H146', 'none', stroke(darken(H.trim, 0.3), 7)) + path('M-146 -22H146', 'none', stroke(H.trim, 4));
  a += path('M-120 -30Q0 -27 120 -30', 'none', { ...stroke('#FFFFFF', 2.6), opacity: 0.6 });
  // life rings on the rail
  for (const lx of [-92, 92]) a += circle(lx, -83, 6, 'none', stroke('#FF9DBB', 4)) + circle(lx, -83, 6, 'none', { ...stroke('#FFFFFF', 4), 'stroke-dasharray': '4 5' });
  // foam along the waterline
  a += path('M-138 4q10 -6 20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0', 'none', { ...stroke('#FFFFFF', 4), opacity: 0.9 });
  a += path('M142 0Q160 -6 168 4Q156 4 150 8Z', '#FFFFFF', { opacity: 0.85 });
  return place(a, x, wl, s, !!o.flip);
}

export interface YachtOpts {
  hull?: string;
  sail?: string;
  jib?: string;
  /** A stripe across the mainsail (colour), or none. */
  stripe?: string | false;
  /** A round puffy spinnaker at the front (colour), or none. */
  spinnaker?: string | false;
  /** Strings of little lights from the mast top (night). */
  lights?: boolean;
  flip?: boolean;
  /** Sails lit softly (night). */
  time?: Time;
}

/** A little harbour yacht floating on a waterline at (x, y). ≈ 130 wide × 160 tall at s = 1, bow right. */
export function yacht(x: number, y: number, s: number, o: YachtOpts = {}): string {
  const hull = o.hull ?? '#FFFFFF';
  const hl = darken(hull === '#FFFFFF' ? '#C9C3E6' : hull, 0.34);
  const night = o.time === 'night';
  const sail = o.sail ?? (night ? '#E6E6FA' : '#FFFFFF');
  const sl = darken(sail === '#FFFFFF' ? '#D9D2F0' : sail, 0.32);
  const jib = o.jib ?? sail;
  const jl = darken(jib === '#FFFFFF' ? '#D9D2F0' : jib, 0.32);
  let a = '';
  if (o.lights) a += softGlow(0, -70, 80, '#FFE9A0', 0.5);
  a += path('M0 -20V-156', 'none', stroke(H.woodLine, 5));
  a += path('M6 -150Q52 -96 60 -28H6Z', sail, stroke(sl, 3.4));
  if (o.stripe) a += path('M6 -84H48', 'none', stroke(o.stripe, 9)) + path('M6 -84H48', 'none', { ...stroke(darken(o.stripe, 0.3), 1.6), opacity: 0.5, transform: 'translate(0 5)' });
  a += path('M8 -136Q30 -96 40 -40', 'none', { ...stroke('#FFFFFF', 3), opacity: 0.55 });
  if (o.spinnaker) {
    const sp = o.spinnaker;
    a += path('M-4 -142C-70 -136 -84 -62 -48 -28H-4Z', sp, stroke(darken(sp, 0.32), 3.4)) + path('M-4 -142Q-40 -100 -48 -28M-4 -142Q-24 -90 -26 -28', 'none', { ...stroke(lighten(sp, 0.5), 3), opacity: 0.85 });
  } else {
    a += path('M-6 -138Q-40 -84 -50 -28H-6Z', jib, stroke(jl, 3.4));
  }
  a += path('M-62 -26H64L50 4Q0 12 -48 4Z', hull, stroke(hl, 4)) + path('M-54 -16H56', 'none', { ...stroke(hull === '#FFFFFF' ? '#9FD3FF' : '#FFFFFF', 4), opacity: 0.8 });
  if (o.lights) {
    a += path('M0 -156L-62 -26M0 -156L64 -26', 'none', { ...stroke('#FFF3C4', 1.4), opacity: 0.8 });
    const pts: Array<[number, number]> = [];
    for (let i = 1; i <= 6; i++) {
      const t = i / 7;
      pts.push([-62 * t, -156 + 130 * t], [64 * t, -156 + 130 * t]);
    }
    a += dots(pts, 7, '#FFE9A0', 0.3) + dots(pts.filter((_, i) => i % 2 === 0), 3.2, '#FFE9A0') + dots(pts.filter((_, i) => i % 2 === 1), 3.2, '#FFB8D6');
  }
  a += path('M-54 6q8 -5 16 0t16 0t16 0t16 0t16 0t16 0t16 0', 'none', { ...stroke('#FFFFFF', 3), opacity: 0.85 });
  return place(a, x, y, s, !!o.flip);
}

/** A cheeky little tugboat / water taxi (≈ 120 wide at s = 1, waterline anchor, bow right). */
export function waterTaxi(x: number, y: number, s: number, o: { color?: string; roof?: string; lit?: boolean; flip?: boolean } = {}): string {
  const c = o.color ?? '#FFE08A';
  const ln = darken(c, 0.36);
  const roof = o.roof ?? '#FF9DBB';
  let a = o.lit ? softGlow(0, -30, 60, '#FFE9A0', 0.7) : '';
  a += path('M-50 -26H6Q14 -50 30 -50H40Q50 -50 50 -40V-26Z', '#FFFFFF', stroke('#9C96C8', 3));
  a += path('M14 -42h10M30 -42h10', 'none', { ...stroke(o.lit ? '#FFE9A0' : H.glass, 8), 'stroke-linecap': 'round' });
  a += path('M8 -52Q14 -58 30 -58H44Q52 -58 52 -50Z', roof, stroke(darken(roof, 0.34), 2.8));
  a += path('M-58 -28H62Q60 -6 46 4Q0 10 -48 4Q-58 -10 -58 -28Z', c, stroke(ln, 3.6));
  a += path('M-52 -18H58', 'none', { ...stroke('#FFFFFF', 3.4), opacity: 0.8 });
  a += path('M-44 6q8 -5 16 0t16 0t16 0t16 0t16 0t16 0', 'none', { ...stroke('#FFFFFF', 3), opacity: 0.85 });
  return place(a, x, y, s, !!o.flip);
}

/** A seagull: flying (wings as a soft M) or standing. Centred on its body, facing right. */
export function gull(x: number, y: number, s: number, o: { flip?: boolean; wingsUp?: boolean; stand?: boolean } = {}): string {
  const ln = '#8A86B8';
  let a = '';
  if (o.stand) {
    a += path('M-4 10V20M4 10V20', 'none', stroke('#FFA98A', 3)) + ellipse(0, 0, 16, 12, '#FFFFFF', stroke(ln, 2.6));
    a += path('M-14 -2Q-4 -10 10 -2Q0 6 -14 -2Z', '#C9C7E6', stroke(ln, 2.2));
    a += circle(12, -10, 8, '#FFFFFF', stroke(ln, 2.6)) + path('M18 -10L28 -8L18 -6Z', '#FFD66B', stroke('#D9A13A', 1.6)) + circle(14, -12, 1.8, P.ink);
    return place(a, x, y, s, !!o.flip);
  }
  const up = o.wingsUp !== false;
  const wing = up ? 'M-2 -2Q-14 -20 -32 -14Q-18 -10 -6 2ZM6 -2Q16 -22 34 -16Q20 -10 10 2Z' : 'M-2 0Q-16 8 -32 4Q-18 -6 -4 -4ZM6 0Q18 10 34 6Q22 -6 8 -4Z';
  a += path(wing, '#E3E1F6', stroke(ln, 2.4));
  a += ellipse(2, 0, 13, 7, '#FFFFFF', stroke(ln, 2.4)) + circle(14, -3, 5.5, '#FFFFFF', stroke(ln, 2.2)) + path('M18 -3L25 -1.5L18 0Z', '#FFD66B') + circle(15.5, -4, 1.4, P.ink);
  return place(a, x, y, s, !!o.flip);
}

/** Scene points of a little gull flock (for count badges). */
export function gullPoints(x: number, y: number, count: number, o: { spread?: number; seed?: number } = {}): Array<[number, number]> {
  const r = rng(o.seed ?? 3);
  const sp = o.spread ?? 1;
  return range(count).map((i) => [x + i * 52 * sp + (r() - 0.5) * 10, y + (i % 2 ? 18 : -4) * sp + (r() - 0.5) * 8] as [number, number]);
}

/** A little flock of flying gulls. */
export function gulls(x: number, y: number, count: number, o: { s?: number; spread?: number; seed?: number; flip?: boolean } = {}): string {
  return gullPoints(x, y, count, o)
    .map(([px, py], i) => gull(px, py, (o.s ?? 1) * (i % 2 ? 0.9 : 1), { flip: o.flip, wingsUp: i % 2 === 0 }))
    .join('');
}

/* ------------------------------------------------------------------ waterfront */

/** A sandstone sea wall from x0 to x1, top edge at `top`, down to `bottom`, with an iron railing. */
export function seaWall(x0: number, x1: number, top: number, bottom: number, o: { time?: Time; railing?: boolean; seed?: number } = {}): string {
  const night = o.time === 'night';
  const fill = night ? url('syStoneNight') : url('syStone');
  const ln = night ? '#6C63A6' : H.stoneLine;
  let s = rect(x0, top, x1 - x0, bottom - top, 4, fill, stroke(ln, 3.4));
  s += rect(x0 - 4, top - 8, x1 - x0 + 8, 12, 5, night ? '#D6CCEB' : '#FFF3DC', stroke(ln, 3));
  let d = '';
  let v = '';
  for (let y = top + 16, row = 0; y < bottom - 4; y += 16, row++) {
    d += `M${x0 + 3} ${y}H${x1 - 3}`;
    for (let x = x0 + (row % 2 ? 18 : 38); x < x1 - 8; x += 40) v += `M${x} ${y - 14}v12`;
  }
  s += path(d + v, 'none', { ...stroke(ln, 2), opacity: 0.4 });
  if (o.railing !== false) {
    const rc = night ? '#7E84C8' : '#9A94C8';
    const rl = night ? '#3E4389' : '#5F5A92';
    s += path(`M${x0} ${top - 34}H${x1}`, 'none', stroke(rl, 6)) + path(`M${x0} ${top - 34}H${x1}`, 'none', stroke(rc, 3));
    let posts = '';
    for (let x = x0 + 6; x < x1; x += 14) posts += `M${x} ${top - 32}V${top - 8}`;
    s += path(posts, 'none', stroke(rl, 2.4));
    s += path(`M${x0} ${top - 16}H${x1}`, 'none', stroke(rl, 2.4));
  }
  return s;
}

/** A heritage lamp post on (x, base), `h` tall. */
export function lampPost(x: number, base: number, h: number, o: { lit?: boolean; time?: Time; color?: string } = {}): string {
  const night = o.time === 'night';
  const c = o.color ?? (night ? '#7E84C8' : '#8F89C6');
  const ln = darken(c, 0.4);
  let s = '';
  if (o.lit) s += softGlow(x, base - h - 10, 46, '#FFE9A0', 1.2);
  s += path(`M${x - 10} ${base}Q${x - 6} ${base - 14} ${x - 3} ${base - 20}V${base - h + 6}H${x + 3}V${base - 20}Q${x + 6} ${base - 14} ${x + 10} ${base}Z`, c, stroke(ln, 2.6));
  s += path(`M${x - 12} ${base - h + 4}H${x + 12}L${x + 8} ${base - h - 18}H${x - 8}Z`, o.lit ? '#FFF1B0' : '#EAF6FF', stroke(ln, 2.6));
  s += path(`M${x - 11} ${base - h - 18}Q${x} ${base - h - 32} ${x + 11} ${base - h - 18}Z`, c, stroke(ln, 2.6)) + circle(x, base - h - 30, 3, c, stroke(ln, 2));
  return s;
}

/** A wooden mooring post standing in the water (top at y - h). Pelicans love sitting on these. */
export function piling(x: number, wl: number, h: number, o: { color?: string; time?: Time } = {}): string {
  const c = o.color ?? (o.time === 'night' ? '#A98FB6' : H.wood);
  const ln = darken(c, 0.4);
  return (
    rect(x - 11, wl - h, 22, h + 4, 6, c, stroke(ln, 3)) +
    ellipse(x, wl - h, 11, 4, lighten(c, 0.3), stroke(ln, 2.4)) +
    path(`M${x - 11} ${wl - h * 0.45}h22M${x - 11} ${wl - h * 0.4}h22`, 'none', { ...stroke(ln, 2), opacity: 0.5 }) +
    path(`M${x - 22} ${wl + 2}q11 -6 22 0t22 0`, 'none', { ...stroke('#FFFFFF', 3), opacity: 0.85 })
  );
}

/** A bobbing channel buoy (≈ 50 tall at s = 1, waterline anchor). */
export function marker(x: number, wl: number, s: number, o: { color?: string; light?: boolean } = {}): string {
  const c = o.color ?? '#FF9DB4';
  const ln = darken(c, 0.34);
  let a = o.light ? softGlow(0, -58, 26, '#FFF3B0') : '';
  a += path('M-20 0L-12 -40H12L20 0Z', c, stroke(ln, 3.2)) + path('M-16 -18H16', 'none', stroke('#FFFFFF', 6));
  a += path('M0 -40V-52', 'none', stroke(ln, 3.4)) + circle(0, -56, 6, o.light ? '#FFF6B8' : lighten(c, 0.4), stroke(ln, 2.4));
  a += path('M-28 2Q-14 -4 0 2T28 2', 'none', stroke('#FFFFFF', 3));
  return place(a, x, wl, s);
}

/* ------------------------------------------------------------------ trees */

/** A smooth-barked gum tree on (x, base), `h` tall, with puffy grey-green leaf clusters. */
export function gumTree(x: number, base: number, h: number, o: { time?: Time; leaf?: string; flip?: boolean; blossom?: string | false } = {}): string {
  const night = o.time === 'night';
  const leaf = o.leaf ?? (night ? '#5E6AB4' : H.gum);
  const ll = darken(leaf, 0.34);
  const bark = night ? '#B9B0DA' : H.bark;
  const bl = night ? '#6C63A6' : H.barkLine;
  const k = h / 200;
  const trunk = `M-10 0C-8 -60 -14 -100 -4 -140M-6 -104Q-34 -126 -50 -150M-4 -140Q10 -160 30 -168M-2 -120Q24 -122 44 -136`;
  let a = sshadow(0, 0, 40, 7, 0.16);
  a += path(trunk, 'none', stroke(bl, 17)) + path(trunk, 'none', stroke(bark, 11));
  a += path('M-9 -20Q-6 -40 -10 -60M-6 -76Q-4 -90 -8 -104', 'none', { ...stroke('#E7C9BE', 3), opacity: 0.9 });
  const clusters: Array<Array<[number, number, number]>> = [
    [
      [-62, -158, 22],
      [-44, -170, 24],
      [-28, -156, 18],
    ],
    [
      [-12, -190, 26],
      [12, -198, 28],
      [34, -186, 22],
      [0, -172, 20],
    ],
    [
      [34, -146, 18],
      [52, -152, 20],
      [62, -138, 16],
    ],
  ];
  for (const c of clusters) a += puffy(c, leaf, ll);
  a += shine(-14, -200, 10, 5, -25, 0.45) + shine(-50, -176, 7, 4, -25, 0.45);
  if (o.blossom) a += dots([[-40, -160], [-20, -168], [6, -190], [24, -180], [48, -146], [-58, -150], [14, -200], [40, -192]], 3.4, o.blossom);
  return place(a, x, base, k, !!o.flip);
}

/** Puffy cluster with one clean outline (like kit puff but local). */
function puffy(c: Array<[number, number, number]>, fill: string, line: string, w = 3.4): string {
  return c.map(([cx, cy, r]) => circle(cx, cy, r + w / 2, line)).join('') + c.map(([cx, cy, r]) => circle(cx, cy, r - w / 2, fill)).join('') + c.map(([cx, cy, r]) => circle(cx - r * 0.2, cy - r * 0.2, r * 0.55, lighten(fill, 0.18))).join('');
}

/** A jacaranda: a gum-like tree with a big lilac blossom crown and petals drifting down. */
export function jacaranda(x: number, base: number, h: number, o: { time?: Time; color?: string; flip?: boolean; petals?: boolean } = {}): string {
  const color = o.color ?? (o.time === 'night' ? '#8E7FD6' : H.jacaranda);
  let s = gumTree(x, base, h, { time: o.time, leaf: color, flip: o.flip, blossom: lighten(color, 0.45) });
  if (o.petals !== false) {
    const k = h / 200;
    s += dots(
      [
        [x - 50 * k, base - 70 * k],
        [x - 70 * k, base - 30 * k],
        [x + 40 * k, base - 60 * k],
        [x + 64 * k, base - 20 * k],
        [x - 24 * k, base - 12 * k],
      ],
      3,
      color,
      0.9,
    );
  }
  return s;
}

/* ------------------------------------------------------------------ beach & rocks */

/** Sandy shore below a wavy top edge through `pts`, with a foam line and speckles. */
export function beachSand(pts: ReadonlyArray<readonly [number, number]>, o: { w?: number; h?: number; seed?: number; foam?: boolean } = {}): string {
  const w = o.w ?? 800;
  const h = o.h ?? 600;
  const top = smooth(pts);
  let s = path(`${top}V${h + 10}H-10Z`, url('sySand'));
  if (o.foam !== false) {
    s += path(top, 'none', { ...stroke('#FFFFFF', 12), opacity: 0.7, transform: 'translate(0 -6)' });
    s += path(top, 'none', { ...stroke('#E9C996', 3.4), opacity: 0.9 });
  }
  const r = rng(o.seed ?? 6);
  const minY = Math.min(...pts.map((p) => p[1]));
  const speck: Array<[number, number]> = [];
  const white: Array<[number, number]> = [];
  for (let i = 0; i < Math.round(w / 18); i++) {
    const p: [number, number] = [r() * w, minY + 30 + r() * (h - minY - 34)];
    (i % 3 ? speck : white).push(p);
  }
  s += dots(speck, 1.8, H.sandLine, 0.5) + dots(white, 1.8, '#FFFFFF', 0.8);
  let rip = '';
  for (let i = 0; i < Math.round(w / 110); i++) {
    const x = r() * w;
    const yy = minY + 40 + r() * (h - minY - 50);
    rip += `M${n(x)} ${n(yy)}q16 -6 32 0`;
  }
  s += path(rip, 'none', { ...stroke(H.sandDeep, 3), opacity: 0.6 });
  return s;
}

/** A rolling surf wave: a curling crest with a frothy white top. Local anchor at the waterline; ≈ w wide. */
export function surfWave(x: number, wl: number, w: number, h: number, o: { color?: string; flip?: boolean } = {}): string {
  const c = o.color ?? '#9FE3EE';
  const ln = darken(c, 0.32);
  const hw = w / 2;
  let a = path(`M${-hw} 0C${-hw * 0.6} ${-h * 0.1} ${-hw * 0.1} ${-h * 0.9} ${hw * 0.35} ${-h}C${hw * 0.7} ${-h * 1.02} ${hw * 0.82} ${-h * 0.76} ${hw * 0.62} ${-h * 0.58}C${hw * 0.5} ${-h * 0.48} ${hw * 0.36} ${-h * 0.62} ${hw * 0.42} ${-h * 0.4}C${hw * 0.6} ${-h * 0.1} ${hw * 0.8} 0 ${hw} 0Z`, c, stroke(ln, 3.4));
  a += path(`M${-hw * 0.2} ${-h * 0.7}C${hw * 0.05} ${-h * 1.02} ${hw * 0.5} ${-h * 1.1} ${hw * 0.68} ${-h * 0.82}C${hw * 0.7} ${-h * 0.66} ${hw * 0.56} ${-h * 0.58} ${hw * 0.5} ${-h * 0.66}C${hw * 0.42} ${-h * 0.82} ${hw * 0.1} ${-h * 0.8} ${-hw * 0.2} ${-h * 0.7}Z`, '#FFFFFF', stroke('#B6DDEA', 2.6));
  a += path(`M${-hw * 0.6} ${-h * 0.18}Q${-hw * 0.2} ${-h * 0.42} ${hw * 0.1} ${-h * 0.5}`, 'none', { ...stroke('#FFFFFF', 3.4), opacity: 0.7 });
  a += dots(
    [
      [hw * 0.78, -h * 1.02],
      [hw * 0.92, -h * 0.84],
      [hw * 0.56, -h * 1.12],
    ],
    3.6,
    '#FFFFFF',
  );
  a += path(`M${-hw} 2Q${-hw / 2} -6 0 2T${hw} 2`, 'none', { ...stroke('#FFFFFF', 4), opacity: 0.9 });
  return place(a, x, wl, 1, !!o.flip);
}

/** A honey-coloured sandstone rock shelf with layered stripes on (x, base). */
export function rockShelf(x: number, base: number, w: number, h: number, o: { time?: Time; flip?: boolean } = {}): string {
  const night = o.time === 'night';
  const fill = night ? '#B3A3D6' : H.rock;
  const ln = night ? '#6C63A6' : H.rockLine;
  const hw = w / 2;
  const d = `M${-hw} 0C${-hw - 6} ${-h * 0.5} ${-hw * 0.8} ${-h} ${-hw * 0.3} ${-h}C${hw * 0.1} ${-h * 1.04} ${hw * 0.4} ${-h * 0.8} ${hw * 0.7} ${-h * 0.76}C${hw + 6} ${-h * 0.7} ${hw + 4} ${-h * 0.3} ${hw} 0Z`;
  let a = sshadow(0, 2, hw * 1.04, 8, 0.15) + path(d, fill, stroke(ln, 3.6));
  a += path(`M${-hw * 0.92} ${-h * 0.34}Q0 ${-h * 0.42} ${hw * 0.94} ${-h * 0.3}M${-hw * 0.8} ${-h * 0.66}Q0 ${-h * 0.76} ${hw * 0.6} ${-h * 0.66}`, 'none', { ...stroke(darken(fill, 0.12), 3), opacity: 0.7 });
  a += path(`M${-hw * 0.5} ${-h * 0.88}Q${-hw * 0.2} ${-h * 0.96} ${hw * 0.1} ${-h * 0.9}`, 'none', { ...stroke('#FFFFFF', 3), opacity: 0.55 });
  return place(a, x, base, 1, !!o.flip);
}

/** The back of a rock pool (rim + water), centred on (x, y). Draw creatures, then rockPoolFront(). */
export function rockPool(x: number, y: number, rx: number, ry: number, o: { time?: Time } = {}): string {
  const rim = o.time === 'night' ? '#B3A3D6' : '#F1CB98';
  const ln = H.rockLine;
  return ellipse(x, y, rx + 12, ry + 9, rim, stroke(ln, 3.4)) + ellipse(x, y + 1, rx, ry, url('syPool'), stroke(darken(rim, 0.22), 3)) + path(`M${n(x - rx * 0.8)} ${n(y - ry * 0.2)}Q${x} ${n(y - ry * 0.9)} ${n(x + rx * 0.8)} ${n(y - ry * 0.2)}`, 'none', { ...stroke('#FFFFFF', 3), opacity: 0.5 });
}

/** The glassy water surface over a rock pool's contents. */
export function rockPoolFront(x: number, y: number, rx: number, ry: number): string {
  return ellipse(x, y + 1, rx, ry, '#BFF1F2', { opacity: 0.28 }) + path(`M${n(x - rx * 0.6)} ${n(y + ry * 0.3)}q${n(rx * 0.15)} -5 ${n(rx * 0.3)} 0M${n(x + rx * 0.1)} ${n(y - ry * 0.4)}q${n(rx * 0.15)} -5 ${n(rx * 0.3)} 0`, 'none', { ...stroke('#FFFFFF', 3), opacity: 0.8 });
}

export type BoardPattern = 'stripe' | 'dots' | 'zigzag' | 'plain';

/** A surfboard standing up in the sand on (x, base). ≈ 46 wide × 150 tall at s = 1. */
export function surfboard(x: number, base: number, s: number, o: { color?: string; trim?: string; pattern?: BoardPattern; rot?: number } = {}): string {
  const c = o.color ?? '#9FD3FF';
  const ln = darken(c, 0.34);
  const tr = o.trim ?? '#FFFFFF';
  const d = 'M0 -150C18 -150 24 -100 24 -60C24 -24 14 0 0 0C-14 0 -24 -24 -24 -60C-24 -100 -18 -150 0 -150Z';
  let a = sshadow(0, 0, 22, 5, 0.18) + path(d, c, stroke(ln, 3.4));
  const pat = o.pattern ?? 'stripe';
  if (pat === 'stripe') a += path('M0 -146V-4', 'none', stroke(tr, 6));
  else if (pat === 'dots') a += dots([[-8, -110], [8, -92], [-8, -74], [8, -56], [-8, -38], [8, -20], [0, -128]], 4.4, tr);
  else if (pat === 'zigzag') a += path('M-16 -110L0 -96L16 -110M-18 -80L0 -66L18 -80M-18 -50L0 -36L18 -50', 'none', stroke(tr, 5));
  a += path(d, 'none', stroke(ln, 3.4));
  a += path('M-14 -120Q-18 -90 -16 -60', 'none', { ...stroke('#FFFFFF', 3.4), opacity: 0.6 });
  return place(a, x, base, s, false, o.rot ?? 0);
}

export type TowelPattern = 'stripes' | 'dots' | 'checks';

/** A beach towel lying on the sand, centred on (x, y), seen at a low angle. */
export function towel(x: number, y: number, w: number, h: number, o: { color?: string; color2?: string; pattern?: TowelPattern; rot?: number } = {}): string {
  const c = o.color ?? '#FFB8D6';
  const c2 = o.color2 ?? '#FFFFFF';
  const ln = darken(c, 0.32);
  const hw = w / 2;
  const hh = h / 2;
  const d = `M${-hw + 8} ${-hh}H${hw - 4}L${hw + 6} ${hh}H${-hw - 6}Z`;
  let a = path(d, c, stroke(ln, 3));
  const pat = o.pattern ?? 'stripes';
  if (pat === 'stripes') {
    let st = '';
    for (let i = 1; i < 6; i += 2) {
      const t0 = i / 6;
      const t1 = (i + 1) / 6;
      const xa = (t: number, yy: number) => -hw + 8 + (yy > 0 ? -14 : 0) + t * (w - 12 + (yy > 0 ? 24 : 0));
      st += `M${n(xa(t0, -1))} ${-hh}H${n(xa(t1, -1))}L${n(xa(t1, 1))} ${hh}H${n(xa(t0, 1))}Z`;
    }
    a += path(st, c2, { opacity: 0.95 });
  } else if (pat === 'dots') {
    const pts: Array<[number, number]> = [];
    for (let i = 0; i < 5; i++) for (let j = 0; j < 2; j++) pts.push([-hw + 16 + i * ((w - 32) / 4) + (j ? 6 : -2), -hh * 0.45 + j * hh * 0.9]);
    a += dots(pts, Math.min(5, h * 0.14), c2);
  } else {
    let ch = '';
    for (let i = 0; i < 6; i++) ch += `M${n(-hw + 4 + i * (w / 6) + 4)} ${-hh}l-4 ${h}`;
    ch += `M${-hw + 4} 0H${hw}`;
    a += path(ch, 'none', { ...stroke(c2, 5), opacity: 0.9 });
  }
  a += path(d, 'none', stroke(ln, 3));
  a += path(`M${-hw - 6} ${hh}v4M${-hw + 4} ${hh}v4M${hw - 4} ${hh}v4M${hw + 6} ${hh}v4`, 'none', stroke(ln, 2.4));
  return place(a, x, y, 1, false, o.rot ?? 0);
}

/** An ice-cream cone: centred on the top of the cone at (x, y); scoops stack upward. */
export function iceCream(x: number, y: number, s: number, o: { scoops?: number; colors?: string[]; rot?: number; cherry?: boolean } = {}): string {
  const cols = o.colors ?? ['#FFB8D6', '#FFF0B8', '#B8EBD0'];
  const k = Math.max(1, Math.min(4, o.scoops ?? 2));
  let a = path('M-14 0L0 34L14 0Z', '#F6CB8C', stroke('#C08A4E', 2.6)) + path('M-8 4L4 24M2 2L10 14M-4 12L6 2', 'none', { ...stroke('#C08A4E', 1.8), opacity: 0.6 });
  for (let i = 0; i < k; i++) {
    const c = cols[i % cols.length];
    const cy = -6 - i * 18;
    a += path(`M-17 ${cy + 6}C-20 ${cy - 10} -10 ${cy - 18} 0 ${cy - 18}C10 ${cy - 18} 20 ${cy - 10} 17 ${cy + 6}Q12 ${cy + 2} 8 ${cy + 7}Q2 ${cy + 3} -3 ${cy + 7}Q-9 ${cy + 3} -17 ${cy + 6}Z`, c, stroke(darken(c, 0.3), 2.6)) + shine(-7, cy - 9, 4, 2.2, -30, 0.7);
  }
  if (o.cherry) a += circle(0, -6 - k * 18 - 2, 5, '#FF7F9E', stroke('#C8506F', 2)) + path(`M0 ${-6 - k * 18 - 6}q2 -8 8 -10`, 'none', stroke('#5FA77A', 2));
  return place(a, x, y, s, false, o.rot ?? 0);
}

/** A little beach kiosk with a striped awning and a big cone on the roof (no words). */
export function kiosk(x: number, base: number, s: number, o: { awning?: string; awning2?: string; wall?: string; scoops?: number } = {}): string {
  const aw = o.awning ?? '#FF9DBB';
  const aw2 = o.awning2 ?? '#FFFFFF';
  const wall = o.wall ?? '#BFEDE8';
  const wl = darken(wall, 0.36);
  let a = sshadow(0, 0, 80, 9, 0.16);
  a += rect(-66, -96, 132, 96, 8, wall, stroke(wl, 3.4));
  a += rect(-50, -70, 100, 40, 6, '#FFF8E6', stroke(wl, 3)) + rect(-56, -34, 112, 10, 4, '#FFFFFF', stroke(wl, 2.6));
  a += iceCream(-26, -40, 0.42, { scoops: 1, colors: ['#FFB8D6'] }) + iceCream(0, -40, 0.42, { scoops: 1, colors: ['#B8EBD0'] }) + iceCream(26, -40, 0.42, { scoops: 1, colors: ['#FFF0B8'] });
  let stripes = '';
  for (let i = 0; i < 6; i++) {
    const x0 = -76 + i * 25.33;
    stripes += path(`M${n(x0)} -96H${n(x0 + 25.33)}L${n(x0 + 25.33)} -78Q${n(x0 + 12.66)} -68 ${n(x0)} -78Z`, i % 2 ? aw2 : aw, stroke(darken(aw, 0.3), 2.6));
  }
  a += path('M-76 -96L-64 -116H64L76 -96Z', aw, stroke(darken(aw, 0.3), 3)) + stripes;
  a += iceCream(0, -128, 0.9, { scoops: o.scoops ?? 2, cherry: true });
  return place(a, x, base, s);
}

/** A kite flying at (x, y) with a ribbon tail of bows. ≈ 60 wide at s = 1. */
export function kite(x: number, y: number, s: number, o: { color?: string; color2?: string; bows?: number; string?: [number, number] | false; rot?: number } = {}): string {
  const c = o.color ?? '#FFB8D6';
  const c2 = o.color2 ?? '#FFE38A';
  const ln = darken(c, 0.34);
  let a = path('M0 -40L28 -4L0 44L-28 -4Z', c, stroke(ln, 3.2));
  a += path('M0 -40L28 -4L0 2ZM0 2L-28 -4L0 44Z', c2, stroke(ln, 2.4));
  a += path('M0 -40V44M-28 -4H28', 'none', { ...stroke(ln, 2), opacity: 0.6 });
  a += path('M0 44Q-10 64 4 80T0 116', 'none', stroke(ln, 2));
  const k = o.bows ?? 3;
  for (let i = 0; i < k; i++) {
    const by = 58 + i * 20;
    const bx = i % 2 ? 4 : -4;
    a += path(`M${bx} ${by}l-8 -5v10ZM${bx} ${by}l8 -5v10Z`, i % 2 ? c2 : c, stroke(ln, 1.8));
  }
  let out = place(a, x, y, s, false, o.rot ?? -12);
  if (o.string) out = path(`M${n(x)} ${n(y + 44 * s)}Q${n((x + o.string[0]) / 2 + 30)} ${n((y + o.string[1]) / 2)} ${n(o.string[0])} ${n(o.string[1])}`, 'none', { ...stroke('#8E86C2', 1.6), opacity: 0.8 }) + out;
  return out;
}

/* ------------------------------------------------------------------ food & party */

/** A lamington: a sponge cube rolled in soft cocoa and coconut. Centred on its base (x, y). */
export function lamington(x: number, y: number, s: number, o: { cream?: boolean } = {}): string {
  const c = '#C99A86';
  const ln = '#8F6253';
  let a = path('M-18 0V-26L-10 -34H22V-8L14 0Z', c, stroke(ln, 2.6));
  a += path('M-18 -26H14V0M14 -26L22 -34', 'none', stroke(ln, 2.2));
  a += path('M-18 -26L-10 -34H22L14 -26Z', lighten(c, 0.15), stroke(ln, 2.2));
  if (o.cream) a += path('M-18 -14H14L22 -22', 'none', stroke('#FFF4F6', 4));
  a += dots(
    [
      [-12, -20],
      [-4, -10],
      [6, -18],
      [-8, -6],
      [8, -6],
      [-2, -29],
      [10, -30],
      [17, -14],
    ],
    1.6,
    '#FFFFFF',
    0.95,
  );
  return place(a, x, y, s);
}

/** Scene points of lamingtons on a plate (for count badges). */
export const lamingtonPoints = (x: number, y: number, s: number, count: number): Array<[number, number]> => range(count).map((i) => [x + (i - (count - 1) / 2) * 40 * s, y - 16 * s] as [number, number]);

/** A plate of `count` lamingtons centred on (x, y) (plate rim). */
export function lamingtonPlate(x: number, y: number, s: number, count: number, o: { plate?: string } = {}): string {
  const pc = o.plate ?? '#FFFFFF';
  let a = ellipse(x, y, 30 + count * 21 * s, 11 * s, pc, stroke('#B9B2DE', 2.6)) + ellipse(x, y - 1, 22 + count * 19 * s, 7 * s, '#F1EEFB');
  lamingtonPoints(x, y, s, count).forEach(([px], i) => (a += lamington(px, y + 2 * s, s, { cream: i % 2 === 0 })));
  return a;
}

/** A pavlova: a tall soft meringue with whipped cream, berries and fruit slices. Base (x, base). */
export function pavlova(x: number, base: number, s: number, o: { berries?: number; plate?: string } = {}): string {
  const pc = o.plate ?? '#C9E4FF';
  let a = ellipse(0, 0, 58, 12, pc, stroke(darken(pc, 0.3), 2.6));
  a += path('M-44 -4C-48 -30 -40 -44 -30 -46H30C40 -44 48 -30 44 -4Q0 6 -44 -4Z', '#FFF9F2', stroke('#D9C7B8', 3));
  a += path('M-36 -10Q-32 -28 -30 -40M-16 -6V-40M4 -6V-40M22 -8Q24 -26 26 -40', 'none', { ...stroke('#EADDD0', 2.4), opacity: 0.8 });
  a += path('M-38 -44Q-40 -58 -26 -60Q-20 -70 -6 -64Q4 -74 16 -64Q30 -68 34 -56Q44 -52 38 -44Q0 -36 -38 -44Z', '#FFFFFF', stroke('#D9C7B8', 2.6));
  const k = o.berries ?? 3;
  const berrySlots: Array<[number, number]> = [
    [-20, -62],
    [6, -68],
    [26, -58],
    [-6, -56],
  ];
  for (let i = 0; i < Math.min(k, 4); i++) {
    const [bx, by] = berrySlots[i];
    a += path(`M${bx - 7} ${by - 3}Q${bx} ${by - 10} ${bx + 7} ${by - 3}Q${bx + 5} ${by + 8} ${bx} ${by + 9}Q${bx - 5} ${by + 8} ${bx - 7} ${by - 3}Z`, '#FF7F9E', stroke('#C8506F', 2)) + path(`M${bx - 4} ${by - 6}l4 -4l4 4`, 'none', stroke('#5FA77A', 2.4));
  }
  a += circle(-30, -50, 7, '#B8E6A0', stroke('#6FAE6A', 2)) + circle(-30, -50, 2.4, '#FFF6D6') + circle(34, -48, 6, '#FFE08A', stroke('#D9A13A', 2));
  return place(a, x, base, s);
}

export type BlanketPattern = 'checks' | 'stripes';

/** A picnic blanket seen at a low angle, centred on (x, y). */
export function picnicBlanket(x: number, y: number, w: number, h: number, o: { color?: string; color2?: string; pattern?: BlanketPattern; time?: Time } = {}): string {
  const c = o.color ?? '#FFB8D6';
  const c2 = o.color2 ?? '#FFFFFF';
  const ln = darken(c, 0.34);
  const hw = w / 2;
  const hh = h / 2;
  const d = `M${-hw + 18} ${-hh}H${hw - 18}L${hw} ${hh}H${-hw}Z`;
  let a = path(d, c2, stroke(ln, 3));
  let st = '';
  const cols = 6;
  for (let i = 0; i < cols; i += 2) {
    const xa = (t: number, top: boolean) => (top ? -hw + 18 + t * (w - 36) : -hw + t * w);
    st += `M${n(xa(i / cols, true))} ${-hh}H${n(xa((i + 1) / cols, true))}L${n(xa((i + 1) / cols, false))} ${hh}H${n(xa(i / cols, false))}Z`;
  }
  a += path(st, c, { opacity: 0.85 });
  if ((o.pattern ?? 'checks') === 'checks') a += path(`M${-hw + 9} ${-hh * 0.33}H${hw - 9}M${-hw + 3} ${hh * 0.33}H${hw - 3}`, 'none', { ...stroke(c, h * 0.2), opacity: 0.55 });
  a += path(d, 'none', stroke(ln, 3));
  return place(a, x, y, 1);
}

/** A hand-held sparkler: a stick with a fizzing star of sparks at the top (local: tip at 0,0). */
export function sparkler(x: number, y: number, s: number, o: { color?: string; rot?: number } = {}): string {
  const c = o.color ?? '#FFE58A';
  let a = path('M0 4L0 54', 'none', stroke('#A69CC8', 3.4));
  a += softGlow(0, 0, 22, '#FFF3B0', 1.2);
  let rays = '';
  for (let i = 0; i < 10; i++) {
    const [ex, ey] = polar(0, 0, i % 2 ? 12 : 18, i * 36 - 90);
    rays += `M0 0L${n(ex)} ${n(ey)}`;
  }
  a += path(rays, 'none', stroke(c, 2.6)) + circle(0, 0, 4.5, '#FFFFFF') + sparkle(14, -14, 4, '#FFFFFF') + sparkle(-14, 10, 3.4, '#FFFFFF');
  return place(a, x, y, s, false, o.rot ?? 0);
}

/* ------------------------------------------------------------------ fireworks */

export type FireShape = 'burst' | 'ring' | 'heart' | 'star' | 'willow' | 'palm';

export interface FireworkOpts {
  color?: string;
  color2?: string;
  shape?: FireShape;
  rays?: number;
  glow?: boolean;
}

/** A firework burst centred on (x, y), radius r. Shapes: burst, ring, heart, star, willow, palm. */
export function firework(x: number, y: number, r: number, o: FireworkOpts = {}): string {
  const c = o.color ?? H.fire[0];
  const c2 = o.color2 ?? lighten(c, 0.55);
  const shape = o.shape ?? 'burst';
  let s = o.glow === false ? '' : softGlow(x, y, r * 1.1, lighten(c, 0.2), 0.9);
  if (shape === 'heart') {
    const pts: Array<[number, number]> = [];
    for (let i = 0; i < 24; i++) {
      const t = (i / 24) * Math.PI * 2;
      const hx = 16 * Math.sin(t) ** 3;
      const hy = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
      pts.push([x + (hx / 17) * r, y + (hy / 17) * r - r * 0.05]);
    }
    let rays = '';
    for (const [px, py] of pts.filter((_, i) => i % 2 === 0)) rays += `M${n(x + (px - x) * 0.45)} ${n(y + (py - y) * 0.45)}L${n(x + (px - x) * 0.8)} ${n(y + (py - y) * 0.8)}`;
    s += path(rays, 'none', { ...stroke(c2, 2.6), opacity: 0.9 });
    s += dots(pts, r * 0.07 + 2, c) + dots(pts.filter((_, i) => i % 3 === 0), r * 0.035 + 1, '#FFFFFF');
    return s + sparkle(x, y, r * 0.16, '#FFFFFF');
  }
  if (shape === 'ring') {
    const k = o.rays ?? 18;
    const pts = range(k).map((i) => polar(x, y, r * 0.9, (360 / k) * i));
    const inner = range(k).map((i) => polar(x, y, r * 0.5, (360 / k) * i + 10));
    s += dots(pts, r * 0.07 + 1.6, c) + dots(inner, r * 0.05 + 1.2, c2);
    return s + sparkle(x, y, r * 0.16, '#FFFFFF');
  }
  if (shape === 'willow' || shape === 'palm') {
    const k = o.rays ?? (shape === 'palm' ? 7 : 12);
    let d = '';
    const tips: Array<[number, number]> = [];
    for (let i = 0; i < k; i++) {
      const ang = shape === 'palm' ? -170 + (160 * i) / (k - 1) : (360 / k) * i;
      const [ex, ey] = polar(x, y, r * 0.85, ang);
      const droop = r * (shape === 'palm' ? 0.55 : 0.4);
      const tx = ex + (ex - x) * 0.15;
      const ty = ey + droop;
      d += `M${n(x)} ${n(y)}Q${n(ex)} ${n(ey - r * 0.1)} ${n(tx)} ${n(ty)}`;
      tips.push([tx, ty]);
    }
    s += path(d, 'none', { ...stroke(c, 3.4), opacity: 0.95 }) + path(d, 'none', { ...stroke('#FFFFFF', 1.2), opacity: 0.7 });
    s += dots(tips, 3.4, c2);
    return s + circle(x, y, r * 0.1, '#FFFFFF');
  }
  // burst / star
  const k = o.rays ?? (shape === 'star' ? 10 : 16);
  let d1 = '';
  let d2 = '';
  const tips1: Array<[number, number]> = [];
  const tips2: Array<[number, number]> = [];
  for (let i = 0; i < k; i++) {
    const ang = (360 / k) * i - 90;
    const long = shape === 'star' ? i % 2 === 0 : true;
    const len = long ? r : r * 0.55;
    const [ax, ay] = polar(x, y, r * 0.22, ang);
    const [ex, ey] = polar(x, y, len * 0.86, ang);
    const [tx, ty] = polar(x, y, len, ang);
    const seg = `M${n(ax)} ${n(ay)}L${n(ex)} ${n(ey)}`;
    if (i % 2 === 0) {
      d1 += seg;
      tips1.push([tx, ty]);
    } else {
      d2 += seg;
      tips2.push([tx, ty]);
    }
  }
  s += path(d1, 'none', stroke(c, 3.6)) + path(d2, 'none', stroke(c2, 3.2));
  s += dots(tips1, r * 0.06 + 1.8, c) + dots(tips2, r * 0.05 + 1.6, c2);
  s += dots(
    range(8).map((i) => polar(x, y, r * 0.42, i * 45 + 22)),
    2.2,
    '#FFFFFF',
    0.9,
  );
  return s + sparkle(x, y, r * 0.14, '#FFFFFF');
}

/** A rising rocket: a wiggly sparkly trail from (x0, y0) up to a bright head at (x1, y1). */
export function rocket(x0: number, y0: number, x1: number, y1: number, color = '#FFE58A'): string {
  const mx = (x0 + x1) / 2 + (x1 - x0) * 0.2;
  const my = (y0 + y1) / 2;
  const d = `M${n(x0)} ${n(y0)}Q${n(mx)} ${n(my)} ${n(x1)} ${n(y1)}`;
  return (
    path(d, 'none', { stroke: color, 'stroke-width': 3.4, 'stroke-dasharray': '3 7', 'stroke-linecap': 'round', opacity: 0.9 }) +
    softGlow(x1, y1, 16, '#FFF3B0', 1.2) +
    star(x1, y1, 8, '#FFFFFF', { outline: color, width: 2.4 }) +
    sparkle(x1 - 10, y1 + 22, 4, color)
  );
}

/** Bunting with triangle pennants along a sagging string (no flags of any country). */
export function bunting(x0: number, y0: number, x1: number, y1: number, sag: number, colors: string[], size = 22, line = '#8E7BC9'): string {
  const mx = (x0 + x1) / 2;
  const my = (y0 + y1) / 2 + sag;
  const pt = (t: number): [number, number] => {
    const u = 1 - t;
    return [u * u * x0 + 2 * u * t * mx + t * t * x1, u * u * y0 + 2 * u * t * my + t * t * y1];
  };
  let out = path(`M${n(x0)} ${n(y0)}Q${n(mx)} ${n(my)} ${n(x1)} ${n(y1)}`, 'none', stroke(line, 2.6));
  colors.forEach((c, i) => {
    const t = (i + 0.5) / colors.length;
    const [px, py] = pt(t);
    out += path(`M${n(px - size / 2)} ${n(py)}L${n(px + size / 2)} ${n(py)}L${n(px)} ${n(py + size * 1.15)}Z`, c, stroke(darken(c, 0.3), 2.4));
  });
  return out;
}

/* ------------------------------------------------------------------ misc little things */

/** A tiny face for props that want one. */
export const propFace = (x: number, y: number, s: number, mood: Mood = 'happy'): string => face({ x, y, s, mood });

export { heart, sparkle, P };
