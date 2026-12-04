/**
 * Venice Canals — scenery & props.
 *
 * A famous-place mini-world (Europe on the travel globe) in the Little Wonder pastel style:
 * tall pastel palazzi with pointed Venetian windows, green shutters, flower boxes, funnel
 * chimneys and rooftop terraces; stepped footbridges over green-teal canals; sleek gondolas
 * with a silver prow comb; spiral-striped mooring poles; washing lines across the canals; a
 * stone well-head in the campo; carnival masks, capes and confetti; round paper lanterns, lantern
 * boats and fireworks over the lagoon; and a soft domed skyline far away (plain domes and a bell
 * tower with ball finials only — never any religious symbols).
 *
 * Same rules as every Little Wonder world: soft pastels, plum-tinted outlines (`darken()` of the
 * fill), light from the upper left, every function returns SVG markup drawn around an anchor
 * (usually the ground or waterline point, documented per prop) and every bit a level may want to
 * change is a parameter. Include `veniceDefs()` once per picture (scene, sticker, badge, cover):
 * gradient ids are prefixed `ve`; it also includes `castleTownDefs()` (ids `ct…`) because the
 * visiting cast and some reused props come from Storybook Castle Town.
 */
import { P, circle, cloud, darken, defs, ellipse, g, heart, lighten, linear, mix, n, path, polar, radial, range, rect, rng, scatter, shine, sparkle, star, stroke, url } from '../../art/kit.ts';
import { blossom, castleTownDefs, place, softGlow, tshadow } from '../castle-town/props.ts';

export { P, blossom, cloud, heart, place, softGlow, sparkle, star, tshadow };
export { cafeChair, cafeTable, flowerPot, garland, garlandPoints, moon, streetLamp, sun } from '../castle-town/props.ts';

/* ------------------------------------------------------------------ palette */

/** Venice tones: green-teal canals, Istrian stone, sunny plaster, terracotta roofs and carnival brights. */
export const VE = {
  water: '#A3E2D8',
  waterDeep: '#72C6C3',
  waterLine: '#3F9C9C',
  foam: '#F2FFFB',
  stone: '#FFF6EA',
  stoneMid: '#EDDFCC',
  stoneLine: '#B39A86',
  brick: '#F4AE92',
  brickDeep: '#DE8A70',
  brickLine: '#B86A58',
  roof: '#EE9478',
  roofLine: '#B9614E',
  wood: '#E3AE7E',
  woodLine: '#8A5638',
  hull: '#5E5296',
  hullLine: '#3E3570',
  gold: '#FFD66B',
  goldDeep: '#E2A23A',
  silver: '#EEF1FA',
  silverLine: '#8D93B9',
  iron: '#5E5383',
  leaf: '#86D39A',
  leafLine: '#3F8E68',
  lit: '#FFE9A3',
  glow: '#FFE39A',
  night: '#3F4498',
  /** Pastel plaster walls that stay distinct from each other at a glance. */
  walls: ['#FFC9B4', '#FFE3A3', '#FBC6DA', '#CDEBD8', '#DCCFFF', '#FFD9BC', '#C3E4F6'] as string[],
  /** Shutters (Venetian green first). */
  shutters: ['#69C59E', '#7FB8F0', '#E98BA8', '#A98BFF', '#F7A85C', '#E86F7E'] as string[],
  /** Bright pastel accents for small things (flowers, masks, lanterns, ribbons). */
  brights: ['#FF7F9E', '#FFC35C', '#7FC8FF', '#A98BFF', '#6FD6A4', '#FF9F7A'] as string[],
  /** Carnival colours. */
  carnival: ['#FF6F9F', '#FFC93C', '#56C8F0', '#9C7EEB', '#4FD1A0', '#FF8F5A'] as string[],
} as const;

/** Time of day for skies, water and lit windows. */
export type Mode = 'morning' | 'day' | 'sunset' | 'night';

/* ------------------------------------------------------------------ gradients */

/** Shared Venice gradients (ids prefixed `ve`) plus Castle Town's (`ct`). Include once per picture. */
export function veniceDefs(): string {
  return (
    castleTownDefs() +
    linear('veSkyMorning', [
      [0, '#A6D0F2'],
      [0.48, '#EED7EC'],
      [0.82, '#FFE0C6'],
      [1, '#FFEFD2'],
    ]) +
    linear('veSkyDay', [
      [0, '#90CEF6'],
      [0.6, '#CDEDFB'],
      [1, '#FFF3E2'],
    ]) +
    linear('veSkySunset', [
      [0, '#A79BE6'],
      [0.45, '#F2AFCB'],
      [0.8, '#FFCBA4'],
      [1, '#FFE2B8'],
    ]) +
    linear('veSkyNight', [
      [0, '#28316F'],
      [0.55, '#3E4497'],
      [1, '#7462B6'],
    ]) +
    linear('veWater', [
      [0, '#CDF4EA'],
      [0.45, '#A3E2D8'],
      [1, '#70C4C2'],
    ]) +
    linear('veWaterMorning', [
      [0, '#F8E8DA'],
      [0.22, '#CBEFE3'],
      [1, '#79C8C5'],
    ]) +
    linear('veWaterSunset', [
      [0, '#F9D3D8'],
      [0.3, '#CFD9EC'],
      [1, '#8DB8D9'],
    ]) +
    linear('veWaterNight', [
      [0, '#5D61B6'],
      [0.5, '#454C9F'],
      [1, '#333C87'],
    ]) +
    linear('veStone', [
      [0, '#FFF9F0'],
      [1, '#ECDDCB'],
    ]) +
    linear('veStoneNight', [
      [0, '#B9B3E2'],
      [1, '#928CCB'],
    ]) +
    linear('veHull', [
      [0, '#7568B2'],
      [1, '#4E4488'],
    ]) +
    linear('veGold', [
      [0, '#FFF0A8'],
      [0.5, '#FFD66B'],
      [1, '#EBAE45'],
    ]) +
    linear('veSilver', [
      [0, '#FFFFFF'],
      [1, '#D7DCF0'],
    ]) +
    linear('veLit', [
      [0, '#FFF8D6'],
      [1, '#FFD27E'],
    ]) +
    radial('veGlow', [
      [0, '#FFF6C8', 0.95],
      [0.45, '#FFE9A0', 0.45],
      [1, '#FFE08A', 0],
    ]) +
    radial('veMoonGlow', [
      [0, '#FFFBE6', 0.75],
      [0.5, '#E9E4FF', 0.22],
      [1, '#D9D2FF', 0],
    ]) +
    radial('veSunrise', [
      [0, '#FFF6D8', 0.95],
      [0.4, '#FFE2B0', 0.55],
      [1, '#FFD1A0', 0],
    ])
  );
}

/** Wrap defs for a sticker or badge that uses this world's gradients. */
export const veniceSheet = (): string => defs(veniceDefs());

/* ------------------------------------------------------------------ small helpers */

export type Pt = [number, number];

/** Outline colour for a fill (white/very light fills get a lilac line). */
export const lineOf = (c: string, t = 0.34): string => (['#FFFFFF', '#FFF6EA', '#FFF8EE', '#FFFDF6'].includes(c.toUpperCase()) ? '#B9AED8' : darken(c, t));

/** Circle as path commands, so many dots can share one <path>. */
export const dot = (x: number, y: number, r: number): string => `M${n(x - r)} ${n(y)}a${n(r)} ${n(r)} 0 1 0 ${n(r * 2)} 0a${n(r)} ${n(r)} 0 1 0 ${n(-r * 2)} 0Z`;

/** Point on a quadratic curve. */
export function qpt(p0: Pt, p1: Pt, p2: Pt, t: number): Pt {
  const u = 1 - t;
  return [u * u * p0[0] + 2 * u * t * p1[0] + t * t * p2[0], u * u * p0[1] + 2 * u * t * p1[1] + t * t * p2[1]];
}

/** Point t (0–1) along a sagging string from (x0, y0) to (x1, y1). */
export const sagPoint = (x0: number, y0: number, x1: number, y1: number, sag: number, t: number): Pt => qpt([x0, y0], [(x0 + x1) / 2, (y0 + y1) / 2 + sag], [x1, y1], t);

/** Path for a sagging string. */
export const sagPath = (x0: number, y0: number, x1: number, y1: number, sag: number): string => `M${n(x0)} ${n(y0)}Q${n((x0 + x1) / 2)} ${n((y0 + y1) / 2 + sag)} ${n(x1)} ${n(y1)}`;

/** Gentle wavy edge from x0 to x1 around y. Returns path commands starting with M. */
export function wavyEdge(x0: number, x1: number, y: number, amp: number, seed: number, seg = 6): string {
  const r = rng(seed);
  const step = (x1 - x0) / seg;
  let d = `M${n(x0)} ${n(y + (r() - 0.5) * amp)}`;
  for (let i = 0; i < seg; i++) d += `Q${n(x0 + step * (i + 0.5))} ${n(y + (r() - 0.5) * amp * 2)} ${n(x0 + step * (i + 1))} ${n(y + (r() - 0.5) * amp)}`;
  return d;
}

/* ------------------------------------------------------------------ skies */

const SKY_ID: Record<Mode, string> = { morning: 'veSkyMorning', day: 'veSkyDay', sunset: 'veSkySunset', night: 'veSkyNight' };
const WATER_ID: Record<Mode, string> = { morning: 'veWaterMorning', day: 'veWater', sunset: 'veWaterSunset', night: 'veWaterNight' };

/** Scatter of little stars and twinkles (night skies), dots merged into one path. */
export function starField(seed: number, count: number, box: { x: number; y: number; w: number; h: number }, color = '#FFF6D0'): string {
  const r = rng(seed + 17);
  let dots = '';
  let twinkles = '';
  scatter(seed, count, box, 24).forEach(([x, y], i) => {
    if (i % 5 === 0) twinkles += sparkle(x, y, 4.5 + r() * 4, color);
    else dots += dot(x, y, 1.3 + r() * 1.5);
  });
  return path(dots, color, { opacity: 0.85 }) + twinkles;
}

/** Full-picture sky for a time of day. Night adds stars. */
export function veniceSky(mode: Mode = 'day', o: { w?: number; h?: number; stars?: number; seed?: number } = {}): string {
  const w = o.w ?? 800;
  const h = o.h ?? 600;
  let s = rect(-2, -2, w + 4, h + 4, 0, url(SKY_ID[mode]));
  if (mode === 'night') s += starField(o.seed ?? 5, o.stars ?? Math.round(w / 18), { x: 10, y: 8, w: w - 20, h: h * 0.42 });
  return s;
}

/** A low morning sun with a big soft glow (no face), centred on (x, y). */
export function morningSun(x: number, y: number, r: number): string {
  return circle(x, y, r * 3.4, url('veSunrise')) + circle(x, y, r, '#FFF1C4', stroke('#FFD08A', Math.max(2.4, r * 0.1))) + shine(x - r * 0.36, y - r * 0.38, r * 0.28, r * 0.16, -30, 0.7);
}

/** A soft horizontal haze band (morning mist over water). */
export function mistBand(x: number, y: number, w: number, h: number, opacity = 0.55, color = '#FFFFFF'): string {
  return path(`M${n(x)} ${n(y)}q${n(w * 0.12)} ${n(-h)} ${n(w * 0.3)} ${n(-h * 0.4)}q${n(w * 0.2)} ${n(-h * 0.9)} ${n(w * 0.4)} ${n(-h * 0.2)}q${n(w * 0.18)} ${n(-h * 0.5)} ${n(w * 0.3)} ${n(h * 0.6)}Z`, color, { opacity });
}

/* ------------------------------------------------------------------ skyline */

export interface SkylineOpts {
  x?: number;
  w?: number;
  mode?: Mode;
  /** Silhouette colour (defaults to a soft haze for the mode). */
  color?: string;
  seed?: number;
  /** Rooftop height (default 46). */
  height?: number;
  /** Domes as [x, width, height]. Default: one big dome and two small ones near the middle. */
  domes?: Array<[number, number, number]>;
  /** Bell tower [x, width, height], or false. */
  tower?: [number, number, number] | false;
  /** Little lit windows (night). */
  lit?: boolean;
}

/** Haze colour of the far skyline for a time of day. */
export const skylineColor = (mode: Mode): string => (mode === 'night' ? '#5B5DAC' : mode === 'sunset' ? '#E6B0CD' : mode === 'morning' ? '#EEC3D3' : '#C7D5F0');

/** One plain dome on a drum, with a little lantern and ball finial, standing on base. */
function domeShape(x: number, base: number, w: number, h: number, fill: string): string {
  const hw = w / 2;
  const drumH = h * 0.26;
  const domeH = h * 0.42;
  const dy = base - drumH;
  let s = rect(x - hw * 0.78, dy, hw * 1.56, drumH + 2, 2, fill);
  s += path(`M${n(x - hw)} ${n(dy + 2)}C${n(x - hw)} ${n(dy - domeH * 0.9)} ${n(x - hw * 0.4)} ${n(dy - domeH)} ${n(x)} ${n(dy - domeH)}C${n(x + hw * 0.4)} ${n(dy - domeH)} ${n(x + hw)} ${n(dy - domeH * 0.9)} ${n(x + hw)} ${n(dy + 2)}Z`, fill);
  const ly = dy - domeH;
  const lw = Math.max(5, w * 0.12);
  s += rect(x - lw / 2, ly - h * 0.16, lw, h * 0.18, 1, fill) + path(`M${n(x - lw * 0.7)} ${n(ly - h * 0.15)}Q${n(x)} ${n(ly - h * 0.27)} ${n(x + lw * 0.7)} ${n(ly - h * 0.15)}Z`, fill);
  s += circle(x, ly - h * 0.29, Math.max(2.4, w * 0.045), fill);
  return s;
}

/** A tall plain bell tower (square shaft, open belfry, pyramid roof, ball finial). */
function towerShape(x: number, base: number, w: number, h: number, fill: string, hole: string): string {
  const hw = w / 2;
  const shaft = h * 0.68;
  const top = base - shaft;
  let s = rect(x - hw, top, w, shaft + 2, 1, fill);
  s += rect(x - hw * 1.12, top - h * 0.03, w * 1.12, h * 0.04, 1, fill);
  const bel = h * 0.12;
  s += rect(x - hw * 0.92, top - h * 0.03 - bel, w * 0.92, bel, 0, fill);
  s += path(`M${n(x - hw * 0.5)} ${n(top - h * 0.04)}V${n(top - h * 0.03 - bel * 0.6)}Q${n(x - hw * 0.25)} ${n(top - h * 0.03 - bel * 0.95)} ${n(x)} ${n(top - h * 0.03 - bel * 0.6)}V${n(top - h * 0.04)}ZM${n(x + hw * 0.1)} ${n(top - h * 0.04)}V${n(top - h * 0.03 - bel * 0.6)}Q${n(x + hw * 0.32)} ${n(top - h * 0.03 - bel * 0.95)} ${n(x + hw * 0.55)} ${n(top - h * 0.03 - bel * 0.6)}V${n(top - h * 0.04)}Z`, hole);
  const roofB = top - h * 0.03 - bel;
  s += rect(x - hw * 1.06, roofB - h * 0.02, w * 1.06, h * 0.025, 1, fill);
  s += path(`M${n(x - hw * 0.95)} ${n(roofB - h * 0.01)}L${n(x)} ${n(base - h * 0.97)}L${n(x + hw * 0.95)} ${n(roofB - h * 0.01)}Z`, fill);
  s += circle(x, base - h, Math.max(2.4, w * 0.12), fill);
  return s;
}

/** Funnel chimney silhouette standing on y. */
function funnelShape(x: number, y: number, k: number): string {
  return `M${n(x - 3 * k)} ${n(y)}V${n(y - 14 * k)}L${n(x - 8 * k)} ${n(y - 22 * k)}H${n(x + 8 * k)}L${n(x + 3 * k)} ${n(y - 14 * k)}V${n(y)}Z`;
}

/**
 * A soft far skyline standing on y = base: flat rooftops with funnel chimneys, plain domes and a
 * bell tower, no outlines (it is meant to be hazy). Night adds a few lit windows.
 */
export function skyline(base: number, o: SkylineOpts = {}): string {
  const x0 = o.x ?? 0;
  const w = o.w ?? 800;
  const mode = o.mode ?? 'day';
  const fill = o.color ?? skylineColor(mode);
  const back = mix(fill, mode === 'night' ? '#7C77C6' : '#FFFFFF', 0.35);
  const hh = o.height ?? 46;
  const r = rng(o.seed ?? 4);
  let s = '';
  // back layer of rooftops
  let d = '';
  let x = x0 - 10;
  while (x < x0 + w + 10) {
    const bw = 26 + r() * 30;
    const bh = hh * (0.6 + r() * 0.5);
    d += `M${n(x)} ${n(base + 2)}V${n(base - bh)}H${n(x + bw + 1)}V${n(base + 2)}Z`;
    if (r() > 0.55) d += funnelShape(x + bw * 0.6, base - bh, 0.6);
    x += bw;
  }
  s += path(d, back);
  const domes = o.domes ?? [
    [x0 + w * 0.5, hh * 1.5, hh * 2.4],
    [x0 + w * 0.5 - hh * 1.3, hh * 0.9, hh * 1.6],
    [x0 + w * 0.5 + hh * 1.3, hh * 0.9, hh * 1.6],
  ];
  if (o.tower !== false) {
    const [tx, tw, th] = o.tower ?? [x0 + w * 0.5 - hh * 3.4, hh * 0.5, hh * 3.6];
    s += towerShape(tx, base, tw, th, fill, back);
  }
  for (const [dx, dw, dh] of domes) s += domeShape(dx, base - hh * 0.3, dw, dh, fill);
  // front layer of rooftops
  d = '';
  let lit = '';
  x = x0 - 6;
  while (x < x0 + w + 10) {
    const bw = 30 + r() * 34;
    const bh = hh * (0.35 + r() * 0.45);
    d += `M${n(x)} ${n(base + 2)}V${n(base - bh)}H${n(x + bw + 1)}V${n(base + 2)}Z`;
    if (r() > 0.45) d += funnelShape(x + bw * (0.2 + r() * 0.6), base - bh, 0.7);
    if (o.lit && r() > 0.35) lit += `M${n(x + bw * 0.3)} ${n(base - bh + 7)}h4v5h-4ZM${n(x + bw * 0.65)} ${n(base - bh + 9)}h4v5h-4Z`;
    x += bw;
  }
  s += path(d, fill);
  if (lit) s += path(lit, '#FFE79A', { opacity: 0.9 });
  return g(s);
}

/* ------------------------------------------------------------------ water */

/** Little shimmer strokes on water inside a box (merged into one path). */
export function shimmer(seed: number, count: number, box: { x: number; y: number; w: number; h: number }, color = '#FFFFFF', opacity = 0.75, width = 3): string {
  const r = rng(seed);
  let d = '';
  for (let i = 0; i < count; i++) {
    const x = box.x + r() * box.w;
    const y = box.y + r() * box.h;
    const k = 0.6 + ((y - box.y) / Math.max(1, box.h)) * 0.8;
    const len = (14 + r() * 26) * k;
    d += `M${n(x)} ${n(y)}q${n(len / 4)} ${n(-3.5 * k)} ${n(len / 2)} 0t${n(len / 2)} 0`;
  }
  return path(d, 'none', { ...stroke(color, width), opacity });
}

/** Water filling a polygon (or a band from top to bottom) with the mode's gradient and shimmer. */
export function water(top: number, bottom: number, o: { x?: number; w?: number; mode?: Mode; seed?: number; ripples?: number; shape?: string } = {}): string {
  const x0 = o.x ?? 0;
  const w = o.w ?? 800;
  const mode = o.mode ?? 'day';
  const night = mode === 'night';
  const shape = o.shape ?? `M${n(x0 - 10)} ${n(top)}H${n(x0 + w + 10)}V${n(bottom + 10)}H${n(x0 - 10)}Z`;
  let s = path(shape, url(WATER_ID[mode]));
  const count = o.ripples ?? Math.round(w / 50);
  if (count > 0) s += shimmer(o.seed ?? 9, count, { x: x0, y: top + 10, w, h: Math.max(10, bottom - top - 18) }, night ? '#B9C2F5' : '#FFFFFF', night ? 0.45 : 0.75);
  return s;
}

/** A sparkly reflection path on water: short horizontal dashes below (x, top) widening downwards. */
export function glitter(x: number, top: number, bottom: number, o: { w?: number; color?: string; seed?: number; opacity?: number } = {}): string {
  const r = rng(o.seed ?? 3);
  const w = o.w ?? 60;
  let d = '';
  for (let y = top + 4; y < bottom; y += 7 + (y - top) * 0.05) {
    const t = (y - top) / Math.max(1, bottom - top);
    const half = (w * (0.35 + t * 0.65)) / 2;
    const len = half * (0.4 + r() * 0.6);
    const cx = x + (r() - 0.5) * half * 0.8;
    d += `M${n(cx - len / 2)} ${n(y)}H${n(cx + len / 2)}`;
  }
  return path(d, 'none', { ...stroke(o.color ?? '#FFF3C4', 3), opacity: o.opacity ?? 0.85 });
}

/** Concentric ripple rings on water around (x, y). */
export function ripples(x: number, y: number, rx: number, o: { rings?: number; color?: string; opacity?: number } = {}): string {
  let d = '';
  for (let i = 0; i < (o.rings ?? 2); i++) {
    const k = 1 - i * 0.32;
    d += `M${n(x - rx * k)} ${n(y)}A${n(rx * k)} ${n(rx * k * 0.22)} 0 0 0 ${n(x + rx * k)} ${n(y)}`;
  }
  return path(d, 'none', { ...stroke(o.color ?? '#FFFFFF', 2.6), opacity: o.opacity ?? 0.8 });
}

/* ------------------------------------------------------------------ quays & paving */

/**
 * A stone quay (fondamenta) from x0 to x1: a paved top from y = top to y = edge, then a stone
 * front wall from edge down to the water line. Optional mooring rings and steps into the water.
 */
export function quay(x0: number, x1: number, top: number, edge: number, wl: number, o: { mode?: Mode; rings?: number[]; steps?: number | false; paving?: boolean } = {}): string {
  const night = o.mode === 'night';
  const pave = night ? '#ADA7DA' : '#F3E6D6';
  const pl = night ? '#7E77BA' : VE.stoneLine;
  const wall = night ? '#9993CF' : '#E9D6C2';
  let s = rect(x0, top, x1 - x0, edge - top + 2, 0, pave);
  if (o.paving !== false) {
    let d = '';
    const rows = Math.max(1, Math.round((edge - top) / 12));
    for (let i = 1; i < rows; i++) d += `M${n(x0)} ${n(top + ((edge - top) * i) / rows)}H${n(x1)}`;
    for (let i = 0; i < rows; i++) {
      const yy = top + ((edge - top) * i) / rows;
      const hh = (edge - top) / rows;
      for (let xx = x0 + (i % 2 ? 14 : 0) + 22; xx < x1; xx += 30 + i * 4) d += `M${n(xx)} ${n(yy + 1.5)}V${n(yy + hh - 1.5)}`;
    }
    s += path(d, 'none', { ...stroke(pl, 1.6), opacity: 0.35 });
  }
  s += rect(x0, edge, x1 - x0, wl - edge + 2, 0, wall, stroke(pl, 2.6));
  s += rect(x0 - 2, edge - 3, x1 - x0 + 4, 8, 3, night ? '#C7C2EC' : VE.stone, stroke(pl, 2.4));
  let j = '';
  for (let xx = x0 + 18; xx < x1 - 6; xx += 36) j += `M${n(xx)} ${n(edge + 6)}V${n(wl - 2)}`;
  s += path(j, 'none', { ...stroke(pl, 1.6), opacity: 0.35 });
  s += path(`M${n(x0)} ${n(wl - 4)}H${n(x1)}`, 'none', { ...stroke(night ? '#6D74B8' : '#9BCFB8', 4), opacity: 0.55 });
  for (const rx of o.rings ?? []) s += circle(rx, edge + (wl - edge) * 0.45, 4.6, 'none', stroke(VE.iron, 2.2));
  if (o.steps !== undefined && o.steps !== false) {
    const sx = o.steps;
    const sh = (wl - edge) / 3;
    for (let i = 0; i < 3; i++) s += rect(sx - 26 + i * 4, edge + i * sh, 52 - i * 8, sh + 1, 2, night ? '#C7C2EC' : VE.stone, stroke(pl, 2));
  }
  return s;
}

/** Stone paving for a campo (square) from y down to h: big flagstones growing toward the viewer. */
export function campoPaving(y: number, o: { w?: number; h?: number; mode?: Mode; seed?: number; tone?: string } = {}): string {
  const w = o.w ?? 800;
  const h = o.h ?? 600;
  const night = o.mode === 'night';
  const base = o.tone ?? (night ? '#ABA5D8' : '#F1E2D2');
  const ln = night ? '#7E77BA' : darken(base, 0.28);
  let s = rect(-10, y, w + 20, h - y + 10, 0, base);
  const r = rng(o.seed ?? 4);
  let d = '';
  let light = '';
  let yy = y;
  let row = 0;
  while (yy < h + 4) {
    const t = Math.min(1, Math.max(0, (yy - y) / Math.max(1, h - y)));
    const rh = 14 + t * 30;
    d += `M-10 ${n(yy)}H${n(w + 10)}`;
    let xx = -10 - (row % 2 ? rh * 0.9 : 0) - r() * 10;
    while (xx < w + 10) {
      const ww = rh * (1.6 + r() * 0.8);
      d += `M${n(xx)} ${n(yy + 1)}V${n(yy + rh - 1)}`;
      if (r() > 0.86) light += `M${n(xx + 4)} ${n(yy + 3)}h${n(ww - 8)}v${n(rh - 6)}h${n(-(ww - 8))}Z`;
      xx += ww;
    }
    yy += rh;
    row++;
  }
  s += path(light, '#FFFFFF', { opacity: 0.28 });
  s += path(d, 'none', { ...stroke(ln, 1.6), opacity: 0.4 });
  // a pale stone pattern band (Venetian campi have white stone lines)
  return s;
}

/* ------------------------------------------------------------------ windows */

export type WinShape = 'ogee' | 'round' | 'square';

export interface VeWindowOpts {
  shape?: WinShape;
  /** Warm lit glass. */
  lit?: boolean;
  /** Stone frame colour (default Istrian stone). */
  frame?: string;
  /** Shutter colour, or false. */
  shutters?: string | false;
  /** Shutters closed over the glass. */
  closed?: boolean;
  /** Flower box under the window (blossom colours) or false. */
  box?: string[] | false;
  curtain?: string | false;
  /** Glazing bars (default true). */
  panes?: boolean;
  /** Low-detail window for far houses: glass + frame only. */
  simple?: boolean;
}

/** Window outline path for a shape. */
function winPath(shape: WinShape, cx: number, cy: number, w: number, h: number): string {
  const x0 = cx - w / 2;
  const x1 = cx + w / 2;
  const y0 = cy - h / 2;
  const y1 = cy + h / 2;
  if (shape === 'round') return `M${n(x0)} ${n(y1)}V${n(y0 + w / 2)}A${n(w / 2)} ${n(w / 2)} 0 0 1 ${n(x1)} ${n(y0 + w / 2)}V${n(y1)}Z`;
  if (shape === 'ogee') {
    const k = w * 0.66;
    return `M${n(x0)} ${n(y1)}V${n(y0 + k)}C${n(x0)} ${n(y0 + k * 0.42)} ${n(cx - w * 0.08)} ${n(y0 + k * 0.5)} ${n(cx)} ${n(y0)}C${n(cx + w * 0.08)} ${n(y0 + k * 0.5)} ${n(x1)} ${n(y0 + k * 0.42)} ${n(x1)} ${n(y0 + k)}V${n(y1)}Z`;
  }
  return `M${n(x0 + 3)} ${n(y0)}H${n(x1 - 3)}Q${n(x1)} ${n(y0)} ${n(x1)} ${n(y0 + 3)}V${n(y1)}H${n(x0)}V${n(y0 + 3)}Q${n(x0)} ${n(y0)} ${n(x0 + 3)} ${n(y0)}Z`;
}

/** A light window flower box (few elements): top edge centred on (cx, top), w wide. */
export function windowBox(cx: number, top: number, w: number, colors: string[], k = 1, boxColor: string = VE.wood): string {
  const count = Math.max(3, Math.round(w / (9 * k)));
  const xs = range(count).map((i) => cx - w / 2 + 4 * k + (i * (w - 8 * k)) / (count - 1));
  let leaves = '';
  let trail = '';
  xs.forEach((x, i) => {
    leaves += dot(x, top - 2 * k, 5 * k);
    if (i % 2 === 0) trail += `M${n(x)} ${n(top + 4 * k)}q${n(-3 * k)} ${n(8 * k)} ${n(1 * k)} ${n(14 * k)}`;
  });
  let a = path(trail, 'none', stroke(VE.leafLine, 3.4 * k)) + path(leaves, VE.leaf, stroke(VE.leafLine, 1.8 * k));
  const byColor: Record<string, string> = {};
  xs.forEach((x, i) => {
    const c = colors[i % colors.length];
    byColor[c] = (byColor[c] ?? '') + dot(x, top - 5 * k - (i % 2) * 3 * k, 4.4 * k);
  });
  for (const c in byColor) a += path(byColor[c], c, stroke(lineOf(c, 0.3), 1.6 * k));
  a += path(xs.map((x, i) => dot(x, top - 5 * k - (i % 2) * 3 * k, 1.6 * k)).join(''), VE.gold);
  a += rect(cx - w / 2, top, w, 10 * k, 3 * k, boxColor, stroke(darken(boxColor, 0.36), 2.2 * k));
  return a;
}

/** A Venetian window centred on (cx, cy), w × h: pointed (ogee), round-topped or square, with stone frame. */
export function veWindow(cx: number, cy: number, w: number, h: number, o: VeWindowOpts = {}): string {
  const shape = o.shape ?? 'ogee';
  const frame = o.frame ?? VE.stone;
  const fl = darken(frame === VE.stone ? '#E3CDB4' : frame, 0.3);
  const glass = o.lit ? url('veLit') : url('ctGlass');
  const d = winPath(shape, cx, cy, w, h);
  const x0 = cx - w / 2;
  const y0 = cy - h / 2;
  const y1 = cy + h / 2;
  if (o.simple) return path(d, glass, stroke(fl, 3.6)) + rect(x0 - 3, y1 - 1, w + 6, 4, 2, frame);
  let s = '';
  if (o.lit) s += softGlow(cx, cy, Math.max(w, h) * 0.8, '#FFF0B0', 0.8);
  const shut = o.shutters;
  const spring = shape === 'square' ? y0 : y0 + w * 0.42;
  if (shut && !o.closed) {
    const sw = w * 0.5;
    const sl = darken(shut, 0.34);
    let slats = '';
    for (const sx of [x0 - sw - 3, x0 + w + 3]) {
      s += rect(sx, spring, sw, y1 - spring, 2.5, shut, stroke(sl, 2.4));
      for (let yy = spring + 6; yy < y1 - 3; yy += 6) slats += `M${n(sx + 2.5)} ${n(yy)}H${n(sx + sw - 2.5)}`;
    }
    s += path(slats, 'none', { ...stroke(darken(shut, 0.18), 1.6), opacity: 0.85 });
  }
  s += path(d, glass, stroke(fl, 7)) + path(d, 'none', stroke(frame, 3.6));
  if (!o.lit) s += path(`M${n(x0 + w * 0.26)} ${n(y0 + h * 0.72)}L${n(x0 + w * 0.6)} ${n(y0 + h * 0.3)}`, 'none', { ...stroke('#FFFFFF', Math.max(2, w * 0.09)), opacity: 0.7 });
  if (o.curtain) {
    const c = o.curtain;
    const ct = spring + 2;
    s += path(`M${n(x0 + 2)} ${n(ct)}H${n(x0 + w * 0.36)}Q${n(x0 + w * 0.18)} ${n(ct + h * 0.3)} ${n(x0 + 2)} ${n(ct + h * 0.5)}ZM${n(x0 + w - 2)} ${n(ct)}H${n(x0 + w * 0.64)}Q${n(x0 + w * 0.82)} ${n(ct + h * 0.3)} ${n(x0 + w - 2)} ${n(ct + h * 0.5)}Z`, c, stroke(darken(c, 0.3), 1.6));
  }
  if (o.panes !== false) s += path(`M${n(cx)} ${n(y0 + (shape === 'square' ? 2 : w * 0.2))}V${n(y1 - 2)}M${n(x0 + 2)} ${n(spring + (y1 - spring) * 0.45)}H${n(x0 + w - 2)}`, 'none', stroke(frame, 2.6));
  if (shut && o.closed) {
    const sl = darken(shut, 0.34);
    let slats = '';
    for (let yy = y0 + 8; yy < y1 - 3; yy += 6) slats += `M${n(x0 + 3)} ${n(yy)}H${n(cx - 2)}M${n(cx + 2)} ${n(yy)}H${n(x0 + w - 3)}`;
    s += path(d, shut, stroke(sl, 2.6)) + path(slats, 'none', { ...stroke(darken(shut, 0.18), 1.6), opacity: 0.85 }) + path(`M${n(cx)} ${n(y0 + 4)}V${n(y1)}`, 'none', stroke(sl, 2.2));
  }
  s += rect(x0 - 5, y1 - 1, w + 10, 6, 2.5, frame, stroke(fl, 2.2));
  if (o.box) s += windowBox(cx, y1 + 5, w + 8, o.box, Math.min(1, w / 28));
  return s;
}

/* ------------------------------------------------------------------ palazzi */

export interface PalazzoOpts {
  /** Facade width (default 150). */
  w?: number;
  /** Floors including the ground floor, 2–5 (default 3). */
  floors?: number;
  wall?: string;
  /** Stone trim colour (window frames, bands, cornice). */
  trim?: string;
  /** Windows per upper floor, 1–4 (default 3). */
  windows?: number;
  shape?: WinShape;
  shutters?: string | false;
  /** Closed shutters: [floor, index] pairs (floor 1 = first floor above the ground floor). */
  closed?: Array<[number, number]>;
  /** Flower boxes under the first-floor windows (blossom colours), or false. */
  boxes?: string[] | false;
  /** Stone balcony across the first floor. */
  balcony?: boolean;
  /** Roof: low tiled eave, or a wooden rooftop terrace (altana). */
  roof?: 'tiles' | 'altana';
  /** Funnel chimneys on the roof (0–3, default 2). */
  chimneys?: number;
  /** Ground floor: an arched water door with steps into the canal, a street door, or a pointed-arch arcade. */
  ground?: 'water' | 'door' | 'arcade';
  door?: string;
  lit?: boolean;
  curtain?: string | false;
  /** A cute patch of brick showing through the plaster. */
  patch?: boolean;
  /** Low-detail windows (far houses). */
  simple?: boolean;
  /** Mirror the facade (door side, patch). */
  flip?: boolean;
  /** Night tint for the walls. */
  mode?: Mode;
}

const GF = 84;
const FH = 72;

/** Facade layout: the top of the wall (local y) and each upper window [floor, index, x, y, w, h]. */
function palazzoLayout(o: PalazzoOpts) {
  const W = o.w ?? 150;
  const floors = Math.max(2, Math.min(5, o.floors ?? 3));
  const k = Math.max(1, Math.min(4, o.windows ?? 3));
  const top = -(GF + (floors - 1) * FH);
  const wins: Array<[number, number, number, number, number, number]> = [];
  for (let f = 1; f < floors; f++) {
    const cy = -GF - (f - 1) * FH - FH / 2 + 3;
    for (let i = 0; i < k; i++) {
      const bw = W / k;
      const ww = Math.min(30, bw * 0.42);
      wins.push([f, i, -W / 2 + bw * (i + 0.5), cy, ww, (o.shape ?? 'ogee') === 'square' ? 36 : 42]);
    }
  }
  return { W, floors, k, top, wins };
}

/** Scene centres of a palazzo's upper windows (first floor first), for hit areas and counting. */
export function palazzoWindows(x: number, base: number, s: number, o: PalazzoOpts = {}): Pt[] {
  return palazzoLayout(o).wins.map(([, , wx, wy]) => [x + (o.flip ? -wx : wx) * s, base + wy * s]);
}

/** Local height of a palazzo to the cornice top (before scaling). */
export const palazzoHeight = (o: PalazzoOpts = {}): number => -palazzoLayout(o).top + 14;

/** One funnel chimney standing on (x, y) in local units: brick shaft, flared stone pot. */
function funnelChimney(x: number, y: number, k = 1, mode?: Mode): string {
  const c = mode === 'night' ? '#9C8CC8' : VE.brick;
  const cl = darken(c, 0.34);
  const cap = mode === 'night' ? '#C9C2EC' : VE.stone;
  return (
    rect(x - 6 * k, y - 26 * k, 12 * k, 28 * k, 2, c, stroke(cl, 2.4)) +
    path(`M${n(x - 7 * k)} ${n(y - 24 * k)}L${n(x - 15 * k)} ${n(y - 42 * k)}H${n(x + 15 * k)}L${n(x + 7 * k)} ${n(y - 24 * k)}Z`, c, stroke(cl, 2.4)) +
    rect(x - 17 * k, y - 47 * k, 34 * k, 6 * k, 3 * k, cap, stroke(lineOf(cap, 0.3), 2.2)) +
    path(`M${n(x - 10 * k)} ${n(y - 38 * k)}L${n(x - 4 * k)} ${n(y - 26 * k)}`, 'none', { ...stroke('#FFFFFF', 2), opacity: 0.4 })
  );
}

/**
 * A tall pastel Venetian house on (x, base) — base is the water line (ground 'water') or the
 * pavement. ≈ 150 wide × 250 tall at s = 1 with 3 floors (each extra floor +72), plus chimneys.
 */
export function palazzo(x: number, base: number, s: number, o: PalazzoOpts = {}): string {
  const L = palazzoLayout(o);
  const { W, floors, top } = L;
  const hw = W / 2;
  const night = o.mode === 'night';
  const wall0 = o.wall ?? VE.walls[0];
  const wall = night ? mix(wall0, '#6A63B4', 0.45) : wall0;
  const wl = darken(wall, 0.32);
  const trim = o.trim ?? (night ? '#D6D0F2' : VE.stone);
  const tl = darken(trim === VE.stone ? '#E3CDB4' : trim, 0.32);
  const ground = o.ground ?? 'water';
  const fl = o.flip ? -1 : 1;
  let a = '';
  if (ground === 'water') a += path(`M${-hw} 2H${hw}V22Q${hw * 0.5} 26 0 20T${-hw} 24Z`, wall, { opacity: 0.28 });
  else a += tshadow(0, 0, hw + 14, 7);
  // roof
  if ((o.roof ?? 'tiles') === 'tiles') {
    a += path(`M${-hw - 6} ${top - 10}L${-hw + 8} ${top - 24}H${hw - 8}L${hw + 6} ${top - 10}Z`, night ? '#B27C9E' : VE.roof, stroke(night ? '#7E5880' : VE.roofLine, 3));
    let tiles = '';
    for (let xx = -hw; xx < hw - 4; xx += 12) tiles += `M${n(xx)} ${top - 12}q6 -6 12 0`;
    a += path(tiles, 'none', { ...stroke(night ? '#7E5880' : VE.roofLine, 1.8), opacity: 0.55 });
  }
  const ch = Math.max(0, Math.min(3, o.chimneys ?? 2));
  const chX = [-hw * 0.58 * fl, hw * 0.5 * fl, -hw * 0.05 * fl];
  for (let i = 0; i < ch; i++) a += funnelChimney(chX[i], top - 16, 0.85, o.mode);
  if (o.roof === 'altana') {
    const ax = hw * 0.3 * fl;
    const aw = W * 0.46;
    let posts = '';
    for (let i = 0; i <= 4; i++) posts += `M${n(ax - aw / 2 + (aw * i) / 4)} ${top - 10}V${top - 46}`;
    a += path(posts, 'none', stroke(VE.woodLine, 5)) + path(posts, 'none', stroke(VE.wood, 2.6));
    a += rect(ax - aw / 2 - 4, top - 34, aw + 8, 7, 2, VE.wood, stroke(VE.woodLine, 2.2));
    let rail = '';
    for (let xx = ax - aw / 2 + 6; xx < ax + aw / 2 - 2; xx += 7) rail += `M${n(xx)} ${top - 34}V${top - 50}`;
    a += path(rail, 'none', stroke(VE.woodLine, 1.8)) + rect(ax - aw / 2 - 4, top - 54, aw + 8, 5, 2, VE.wood, stroke(VE.woodLine, 2));
  }
  // wall
  a += rect(-hw, top, W, -top, 0, wall, stroke(wl, 3.5));
  a += path(`M${hw - 12} ${top + 2}H${hw - 1.5}V-2H${hw - 12}Z`, darken(wall, 0.1), { opacity: 0.45 });
  a += path(`M${-hw + 6} ${top + 10}V${-GF - 8}`, 'none', { ...stroke('#FFFFFF', 4), opacity: 0.35 });
  if (o.patch) {
    const px = -hw * 0.55 * fl;
    const py = top + 30;
    a += path(`M${px - 16} ${py}Q${px - 18} ${py - 12} ${px - 4} ${py - 12}Q${px + 6} ${py - 18} ${px + 16} ${py - 8}Q${px + 22} ${py + 4} ${px + 8} ${py + 10}Q${px - 10} ${py + 14} ${px - 16} ${py}Z`, VE.brick, stroke(VE.brickLine, 2));
    a += path(`M${px - 12} ${py - 4}H${px + 14}M${px - 10} ${py + 4}H${px + 10}M${px - 2} ${py - 10}V${py - 4}M${px + 6} ${py - 4}V${py + 4}M${px - 4} ${py + 4}V${py + 10}`, 'none', { ...stroke(VE.brickLine, 1.4), opacity: 0.7 });
  }
  // cornice + string courses
  a += rect(-hw - 8, top - 12, W + 16, 13, 4, trim, stroke(tl, 2.6));
  let dent = '';
  for (let xx = -hw + 2; xx < hw - 4; xx += 10) dent += `M${xx} ${top + 1}h5v6h-5Z`;
  a += path(dent, trim, stroke(tl, 1.4));
  for (let f = 1; f < floors; f++) a += rect(-hw - 3, -GF - (f - 1) * FH - 3, W + 6, 6, 3, trim, stroke(tl, 2));
  // balcony
  const bal = !!o.balcony && L.k >= 2;
  // upper windows
  const closed = new Set((o.closed ?? []).map(([f, i]) => `${f}:${i}`));
  for (const [f, i, wx, wy, ww, wh] of L.wins) {
    const xx = wx * fl;
    a += veWindow(xx, wy, ww, wh, {
      shape: o.shape ?? 'ogee',
      lit: o.lit,
      frame: trim,
      shutters: o.simple ? false : (o.shutters ?? VE.shutters[0]),
      closed: closed.has(`${f}:${i}`),
      box: f === 1 && !bal ? (o.boxes ?? false) : false,
      curtain: o.curtain ?? false,
      simple: o.simple,
    });
  }
  if (bal) {
    const by = -GF - 6;
    const bw = W * 0.72;
    a += rect(-bw / 2, by - 4, bw, 8, 3, trim, stroke(tl, 2.4));
    let bars = '';
    for (let xx = -bw / 2 + 6; xx <= bw / 2 - 5; xx += 8) bars += dot(xx, by - 13, 2.6) + `M${xx - 1.6} ${by - 10}h3.2v6h-3.2Z`;
    a += path(bars, trim, stroke(tl, 1.4));
    a += rect(-bw / 2 - 2, by - 22, bw + 4, 6, 3, trim, stroke(tl, 2.2));
    if (o.boxes) a += windowBox(0, by - 22, bw * 0.8, o.boxes, 1);
  }
  // ground floor
  const dc = o.door ?? (night ? '#8C7AB8' : '#B98AE0');
  if (ground === 'arcade') {
    const k = 3;
    const aw = (W - 24) / k;
    let arches = '';
    for (let i = 0; i < k; i++) {
      const ax = -hw + 12 + aw * (i + 0.5);
      arches += winPath('ogee', ax, -GF / 2 + 4, aw * 0.74, GF - 14);
    }
    a += path(arches, night ? '#4E4A90' : '#9A8CC8', stroke(tl, 3)) + path(arches, 'none', { ...stroke(trim, 2.4), opacity: 0.9 });
    if (o.lit) a += path(arches, url('veLit'), { opacity: 0.75 });
  } else {
    const dx = ground === 'water' ? 0 : -hw * 0.42 * fl;
    const dw = ground === 'water' ? 48 : 34;
    const dh = ground === 'water' ? 62 : 56;
    const dd = winPath('round', dx, -dh / 2 - (ground === 'water' ? 4 : 2), dw, dh);
    a += path(dd, trim, stroke(tl, 9)) + path(dd, trim);
    a += path(dd, dc, stroke(darken(dc, 0.35), 2.6));
    a += path(`M${dx} ${-dh + dw / 2 - 2}V-6M${dx - dw / 2} ${-dh * 0.62}H${dx + dw / 2}`, 'none', { ...stroke(darken(dc, 0.35), 2), opacity: 0.55 });
    a += circle(dx + dw * 0.3 * fl, -dh * 0.4, 2.6, VE.gold, stroke(VE.goldDeep, 1.4));
    if (ground === 'water') {
      a += rect(-dw / 2 - 10, -6, dw + 20, 7, 2, trim, stroke(tl, 2.2)) + rect(-dw / 2 - 16, 0, dw + 32, 6, 2, trim, stroke(tl, 2));
      // little barred windows beside the water door
      for (const sx of [-hw * 0.68, hw * 0.68]) {
        a += rect(sx - 10, -GF + 18, 20, 24, 3, o.lit ? url('veLit') : url('ctGlass'), stroke(tl, 3));
        a += path(`M${sx - 3.5} ${-GF + 19}V${-GF + 41}M${sx + 3.5} ${-GF + 19}V${-GF + 41}`, 'none', stroke(VE.iron, 1.8));
      }
    } else {
      a += rect(dx - dw / 2 - 6, -5, dw + 12, 6, 2, trim, stroke(tl, 2.2));
      const wx = hw * 0.36 * fl;
      a += veWindow(wx, -GF / 2 + 2, 30, 34, { shape: 'square', lit: o.lit, frame: trim, shutters: false, box: o.boxes ?? false, simple: o.simple });
    }
  }
  return place(a, x, base, s);
}

/* ------------------------------------------------------------------ bridges */

export interface PonteOpts {
  /** Total width (default 300). */
  span?: number;
  /** Height the crown rises above the landings (default 50). */
  rise?: number;
  /** Steps on each side (default 6). */
  steps?: number;
  /** Brick body colour. */
  body?: string;
  /** Stone trim colour (arch ring, step edges). */
  stone?: string;
  /** Railing: iron bars, a solid stone parapet, or none. */
  rail?: 'iron' | 'stone' | 'none';
  railColor?: string;
  /** Flower pots on the end posts (colours), or false. */
  flowers?: string[] | false;
  /** Draw only the body ('back') or only the railing ('front'), to stand characters on the steps in between. */
  part?: 'all' | 'back' | 'front';
  mode?: Mode;
  /** Soft reflection of the arch in the water (default true). */
  reflection?: boolean;
}

const LANDING = 22;

function ponteGeo(o: PonteOpts) {
  const span = o.span ?? 300;
  const hs = span / 2;
  const rise = o.rise ?? 50;
  const N = Math.max(3, o.steps ?? 6);
  const top = hs * 0.16;
  const sw = (hs - top) / N;
  /** Local deck y at offset dx (stepped). */
  const deck = (dx: number): number => {
    const ax = Math.abs(dx);
    if (ax <= top) return -(LANDING + rise);
    const i = Math.min(N - 1, Math.floor((hs - ax) / sw));
    return -(LANDING + (rise * (i + 1)) / N);
  };
  /** Smooth deck line (for the railing). */
  const smooth = (dx: number): number => {
    const t = Math.max(0, Math.min(1, (hs - Math.abs(dx)) / (hs - top)));
    return -(LANDING + rise * (1 - (1 - t) * (1 - t)));
  };
  return { span, hs, rise, N, top, sw, deck, smooth };
}

/** Scene y of a footbridge's step at horizontal offset dx (scene units) from its centre. */
export function ponteDeckY(base: number, s: number, dx: number, o: PonteOpts = {}): number {
  return base + ponteGeo(o).deck(dx / s) * s;
}

/**
 * A Venetian stepped footbridge, seen from the front; (x, base) is the centre at the water line.
 * Brick body with a stone arch ring and stone step edges. ≈ 300 wide × 110 tall at s = 1.
 * The arch opening is left see-through so the canal beyond shows.
 */
export function ponte(x: number, base: number, s: number, o: PonteOpts = {}): string {
  const G = ponteGeo(o);
  const { hs, N, top, sw, rise } = G;
  const night = o.mode === 'night';
  const body = o.body ?? (night ? '#B48EB4' : VE.brick);
  const bl = darken(body, 0.36);
  const stoneC = o.stone ?? (night ? '#D3CDF0' : VE.stone);
  const sl = darken(stoneC === VE.stone ? '#E3CDB4' : stoneC, 0.34);
  const part = o.part ?? 'all';
  const ah = hs * 0.56;
  const ar = LANDING + rise - 26;
  // stepped profile from the left end to the right end
  const prof: Pt[] = [[-hs, -LANDING]];
  for (let i = 0; i < N; i++) {
    const xl = -hs + sw * i;
    const y = -(LANDING + (rise * (i + 1)) / N);
    prof.push([xl, y], [xl + sw, y]);
  }
  prof.push([-top, -(LANDING + rise)], [top, -(LANDING + rise)]);
  for (let i = N - 1; i >= 0; i--) {
    const xr = hs - sw * i;
    const y = -(LANDING + (rise * (i + 1)) / N);
    prof.push([xr - sw, y], [xr, y]);
  }
  prof.push([hs, -LANDING]);
  const profD = prof.map(([px, py], i) => `${i ? 'L' : 'M'}${n(px)} ${n(py)}`).join('');
  const arch = `M${n(-ah)} 0C${n(-ah)} ${n(-ar * 1.32)} ${n(ah)} ${n(-ar * 1.32)} ${n(ah)} 0Z`;
  let a = '';
  if (part !== 'front') {
    if (o.reflection !== false) a += path(`M${n(-ah)} 4C${n(-ah)} ${n(ar * 0.8)} ${n(ah)} ${n(ar * 0.8)} ${n(ah)} 4`, 'none', { ...stroke(night ? '#9AA2E6' : '#FFFFFF', 5), opacity: 0.35 }) + rect(-hs, 2, hs * 2, 12, 6, body, { opacity: 0.2 });
    // body with the arch cut out
    a += path(`${profD}L${n(hs)} 0H${n(-hs)}Z${arch}`, body, { ...stroke(bl, 3.4), 'fill-rule': 'evenodd' });
    // brick hints
    const r = rng(Math.round(hs));
    let bricks = '';
    for (let i = 0; i < Math.round(hs / 9); i++) {
      const bx = -hs + 10 + r() * (hs * 2 - 30);
      const by = -6 - r() * (LANDING + rise - 16);
      if (by < G.deck(bx) + 8) continue;
      const inArch = Math.abs(bx) < ah + 18 && by > -ar - 16;
      if (inArch) continue;
      bricks += `M${n(bx)} ${n(by)}h${n(10 + r() * 6)}`;
    }
    a += path(bricks, 'none', { ...stroke(bl, 2), opacity: 0.35 });
    // shaded underside of the arch (gives depth)
    a += path(`${arch.replace(/Z$/, '')}C${n(ah * 0.86)} ${n(-ar * 0.9)} ${n(-ah * 0.86)} ${n(-ar * 0.9)} ${n(-ah)} 0Z`, darken(body, 0.22), { opacity: 0.85 });
    // stone arch ring + keystone
    a += path(`M${n(-ah - 10)} 0C${n(-ah - 10)} ${n(-ar * 1.32 - 13)} ${n(ah + 10)} ${n(-ar * 1.32 - 13)} ${n(ah + 10)} 0`, 'none', stroke(sl, 14)) + path(`M${n(-ah - 10)} 0C${n(-ah - 10)} ${n(-ar * 1.32 - 13)} ${n(ah + 10)} ${n(-ar * 1.32 - 13)} ${n(ah + 10)} 0`, 'none', stroke(stoneC, 9));
    a += path(`M-8 ${n(-ar - 14)}L-6 ${n(-ar + 2)}H6L8 ${n(-ar - 14)}Z`, stoneC, stroke(sl, 2.4));
    a += path(arch.replace(/Z$/, ''), 'none', stroke(bl, 3));
    // stone step edges
    let edges = '';
    for (let i = 0; i < prof.length - 1; i++) if (prof[i][1] === prof[i + 1][1]) edges += `M${n(prof[i][0])} ${n(prof[i][1] + 2)}H${n(prof[i + 1][0])}`;
    a += path(edges, 'none', stroke(sl, 7)) + path(edges, 'none', stroke(stoneC, 4));
    // end posts
    for (const ex of [-hs, hs]) a += rect(ex - 8, -LANDING - 10, 16, LANDING + 10, 3, stoneC, stroke(sl, 2.4));
  }
  if (part !== 'back') {
    const rail = o.rail ?? 'iron';
    const pts = range(25).map((i) => -hs + 4 + ((hs * 2 - 8) * i) / 24);
    const railD = (off: number) => pts.map((px, i) => `${i ? 'L' : 'M'}${n(px)} ${n(G.smooth(px) - off)}`).join('');
    if (rail === 'iron') {
      const ic = o.railColor ?? (night ? '#3E3A78' : VE.iron);
      let bars = '';
      for (let i = 0; i <= 30; i++) {
        const bx = -hs + 8 + ((hs * 2 - 16) * i) / 30;
        bars += `M${n(bx)} ${n(G.deck(bx) - 1)}V${n(G.smooth(bx) - 30)}`;
      }
      a += path(bars, 'none', stroke(ic, 2.2)) + path(railD(30), 'none', stroke(ic, 4.4)) + path(railD(10), 'none', stroke(ic, 2.2));
      let rings = '';
      for (let i = 1; i < 6; i++) {
        const bx = -hs + (hs * 2 * i) / 6;
        rings += dot(bx, G.smooth(bx) - 20, 4.4);
      }
      a += path(rings, 'none', stroke(ic, 2));
    } else if (rail === 'stone') {
      a += path(railD(14), 'none', stroke(sl, 24)) + path(railD(14), 'none', stroke(lighten(body, 0.15), 18));
      a += path(railD(25), 'none', stroke(sl, 9)) + path(railD(25), 'none', stroke(stoneC, 5));
    }
    for (const ex of [-hs, hs]) {
      a += rect(ex - 9, G.smooth(ex) - 40, 18, 40, 3, stoneC, stroke(sl, 2.4));
      a += circle(ex, G.smooth(ex) - 44, 6, stoneC, stroke(sl, 2.2));
    }
    if (o.flowers) {
      o.flowers.slice(0, 2).forEach((fc, i) => {
        const ex = i ? hs : -hs;
        a += windowBox(ex, G.smooth(ex) - 50, 24, [fc, '#FFFFFF'], 0.8, VE.brick);
      });
    }
  }
  return place(a, x, base, s);
}

/* ------------------------------------------------------------------ boats */

export interface GondolaOpts {
  hull?: string;
  trim?: string;
  /** Seat cushion colour, or false. */
  cushion?: string | false;
  /** A tarp over the middle (moored gondola), colour, or false. */
  cover?: string | false;
  /** Lantern on a post near the prow. */
  lantern?: boolean;
  lit?: boolean;
  /** Markup sitting in the seat (local, around (0, -14)); the side hides its bottom. */
  passenger?: string;
  /** Markup standing on the stern (local ground point (-112, -24)). */
  rower?: string;
  /** Flowers along the side (colours) or false. */
  flowers?: string[] | false;
  /** Silver prow comb (default true). */
  ferro?: boolean;
  flip?: boolean;
  mode?: Mode;
}

/** Local stern standing point of a gondola (where a rower's feet go). */
export const GONDOLA_STERN: Pt = [-112, -24];

/** Scene point of the gondola's rower spot (ground point) for a gondola at (x, y, s). */
export const gondolaStern = (x: number, y: number, s: number, flip = false): Pt => [x + (flip ? -GONDOLA_STERN[0] : GONDOLA_STERN[0]) * s, y + GONDOLA_STERN[1] * s];

/**
 * A sleek Venetian gondola floating at the water line (x, y), prow (with its silver comb) to
 * the right. ≈ 320 wide × 110 tall at s = 1 (comb top ≈ y − 108).
 */
export function gondola(x: number, y: number, s: number, o: GondolaOpts = {}): string {
  const hull = o.hull ?? VE.hull;
  const hl = darken(hull, 0.4);
  const trim = o.trim ?? VE.gold;
  const tl = darken(trim, 0.34);
  const night = o.mode === 'night';
  let a = ellipse(0, 6, 140, 9, hull, { opacity: 0.2 });
  a += path('M-140 10Q-60 18 0 16Q70 18 140 8', 'none', { ...stroke(night ? '#AEB6F0' : '#FFFFFF', 3), opacity: 0.6 });
  // lantern post near the prow
  if (o.lantern) {
    if (o.lit) a += softGlow(104, -78, 40, '#FFF0B0', 1.1);
    a += path('M104 -24V-66', 'none', stroke(VE.woodLine, 4)) + path('M104 -24V-66', 'none', stroke(VE.wood, 2));
    a += path('M96 -68H112L109 -86H99Z', o.lit ? url('veLit') : '#EAF6FF', stroke(VE.iron, 2.4)) + path('M94 -86L104 -95L114 -86Z', VE.gold, stroke(VE.goldDeep, 2)) + circle(104, -97, 2.6, VE.gold);
  }
  // stern and prow necks (behind the side)
  a += path('M-118 -24C-132 -36 -146 -50 -150 -66C-152 -74 -144 -78 -140 -72C-138 -62 -128 -46 -110 -32Z', hull, stroke(hl, 3.4));
  a += path('M-146 -70q-6 -6 -2 -12', 'none', stroke(trim, 3));
  a += path('M118 -24C128 -32 136 -40 140 -50L148 -48C146 -36 138 -24 126 -16Z', hull, stroke(hl, 3.4));
  if (o.ferro !== false) {
    const fd = 'M136 -42C142 -58 146 -78 142 -98C150 -108 166 -106 170 -96C162 -95 158 -91 158 -87L170 -85L158 -79L170 -75L158 -69L170 -65L158 -59L168 -55L152 -46L146 -38Z';
    a += path(fd, url('veSilver'), stroke(VE.silverLine, 2.6)) + path('M141 -74L133 -70L141 -66', 'none', stroke(VE.silverLine, 2.4)) + path('M146 -92Q150 -100 160 -100', 'none', { ...stroke('#FFFFFF', 2), opacity: 0.8 });
  }
  // seat / passengers / rower
  if (o.cover) {
    const c = o.cover;
    const cl = darken(c, 0.34);
    a += path('M-96 -22C-92 -46 -62 -54 -2 -54C60 -54 92 -46 100 -24Z', c, stroke(cl, 3.2));
    a += path('M-56 -50Q-54 -36 -58 -22M0 -54V-22M54 -50Q56 -36 52 -22', 'none', { ...stroke(cl, 2.2), opacity: 0.6 });
    a += path('M-70 -42Q-40 -52 -8 -50', 'none', { ...stroke('#FFFFFF', 3), opacity: 0.5 });
  } else if (o.cushion !== false) {
    const cc = o.cushion ?? '#E86F7E';
    const cl = darken(cc, 0.32);
    const seat = 'M-50 -18C-52 -36 -46 -50 -32 -52Q-2 -58 28 -52C42 -50 48 -36 44 -18Z';
    a += path(seat, cc, stroke(cl, 2.8));
    a += path('M-40 -40Q-34 -46 -22 -46', 'none', { ...stroke(lighten(cc, 0.45), 2.6), opacity: 0.8 });
    a += path('M-32 -52Q-2 -58 28 -52', 'none', stroke(tl, 4.6)) + path('M-32 -52Q-2 -58 28 -52', 'none', stroke(trim, 2.4));
    a += circle(-32, -52, 3.4, trim, stroke(tl, 1.4)) + circle(28, -52, 3.4, trim, stroke(tl, 1.4));
  }
  if (o.rower) a += place(o.rower, GONDOLA_STERN[0], GONDOLA_STERN[1], 1);
  if (o.passenger) a += place(o.passenger, 0, -14, 1);
  // hull side
  const hullD = 'M-134 -30C-116 0 -64 12 0 12C64 12 118 0 136 -32C114 -22 62 -20 0 -20C-62 -20 -114 -22 -134 -30Z';
  a += path(hullD, o.hull ? hull : url('veHull'), stroke(hl, 4));
  a += path('M-126 -25C-86 -17 82 -16 130 -27', 'none', stroke(tl, 6)) + path('M-126 -25C-86 -17 82 -16 130 -27', 'none', stroke(trim, 3));
  a += path('M-104 -4Q0 12 108 -6', 'none', { ...stroke(lighten(hull, 0.3), 2.6), opacity: 0.55 });
  // little gold scroll ornaments
  a += path('M-76 -10q-6 -6 0 -9q6 -1 4 5M66 -10q6 -6 0 -9q-6 -1 -4 5', 'none', stroke(trim, 2.6));
  if (o.flowers) o.flowers.forEach((c, i, arr) => {
    const fx = -60 + (120 * i) / Math.max(1, arr.length - 1);
    a += blossom(fx, -15 + Math.abs(fx) * 0.02, 5, c);
  });
  a += path('M-96 -14Q-60 -8 -26 -8', 'none', { ...stroke('#FFFFFF', 3), opacity: 0.35 });
  a += path('M-128 2Q-114 -2 -100 2T-72 2T-44 2T-16 2T12 2T40 2T68 2T96 2T124 0', 'none', { ...stroke(night ? '#C2C8F5' : '#FFFFFF', 3), opacity: 0.85 });
  return place(a, x, y, s, !!o.flip);
}

export interface LanternBoatOpts {
  hull?: string;
  trim?: string;
  /** Lantern colours along the arch (count = length). */
  lanterns?: string[];
  lit?: boolean;
  /** Markup sitting in the boat (local, around (0, -12)). */
  passenger?: string;
  /** Height of the two lantern poles (default 90; raise it to hang the lanterns above passengers; 0 for none). */
  pole?: number;
  flip?: boolean;
  mode?: Mode;
}

/** Local centres of a lantern boat's lanterns (left to right) for `count` lanterns. */
function lanternBoatSlots(count: number, pole = 90): Pt[] {
  return range(count).map((i) => {
    const t = (i + 0.5) / count;
    const [px, py] = sagPoint(-76, 6 - pole, 76, 6 - pole, 26, t);
    return [px, py + 14];
  });
}

/** Scene centres of a lantern boat's lanterns (for counting badges). */
export function lanternBoatPoints(x: number, y: number, s: number, count: number, flip = false, pole = 90): Pt[] {
  return lanternBoatSlots(count, pole).map(([px, py]) => [x + (flip ? -px : px) * s, y + py * s]);
}

/**
 * A little rowing boat dressed for the lantern festival: two poles with a sagging string of round
 * paper lanterns, floating at the water line (x, y). ≈ 200 wide × 110 tall at s = 1.
 */
export function lanternBoat(x: number, y: number, s: number, o: LanternBoatOpts = {}): string {
  const hull = o.hull ?? '#F2A48A';
  const hl = darken(hull, 0.38);
  const trim = o.trim ?? '#FFF1D6';
  const cols = o.lanterns ?? [VE.brights[0], VE.brights[1], VE.brights[2], VE.brights[4]];
  const night = o.mode === 'night' || !!o.lit;
  const ph = o.pole ?? 90;
  let a = ellipse(0, 6, 92, 7, hull, { opacity: 0.25 });
  // poles + lantern string (pole 0: a plain little boat)
  if (ph > 0) {
    const poles = `M-80 -20V${-ph}M80 -20V${-ph}`;
    a += path(poles, 'none', stroke(VE.woodLine, 5)) + path(poles, 'none', stroke(VE.wood, 2.6));
    a += circle(-80, -ph - 2, 4, VE.gold, stroke(VE.goldDeep, 1.6)) + circle(80, -ph - 2, 4, VE.gold, stroke(VE.goldDeep, 1.6));
    a += path(sagPath(-80, 6 - ph, 80, 6 - ph, 26), 'none', stroke('#6E64A6', 2));
    for (const [i, [px, py]] of lanternBoatSlots(cols.length, ph).entries()) a += lantern(px, py, 10, { color: cols[i], lit: o.lit });
  }
  if (o.passenger) a += place(o.passenger, 0, -12, 1);
  // hull
  const hd = 'M-96 -26C-84 -4 -50 6 0 6C50 6 86 -4 98 -28C80 -20 40 -18 0 -18C-40 -18 -80 -20 -96 -26Z';
  a += path(hd, hull, stroke(hl, 3.6));
  a += path('M-90 -21C-60 -14 60 -14 92 -23', 'none', stroke(darken(trim, 0.3), 5.6)) + path('M-90 -21C-60 -14 60 -14 92 -23', 'none', stroke(trim, 2.8));
  a += path('M-70 -6Q0 6 72 -8', 'none', { ...stroke(lighten(hull, 0.35), 2.4), opacity: 0.6 });
  a += path('M-92 2Q-80 -2 -68 2T-44 2T-20 2T4 2T28 2T52 2T76 2T94 0', 'none', { ...stroke(night ? '#C2C8F5' : '#FFFFFF', 2.8), opacity: 0.85 });
  return place(a, x, y, s, !!o.flip);
}

/** A striped mooring pole standing in the water; (x, wl) is the water line. ≈ 16 wide × 150 tall at s = 1. */
export function mooringPole(x: number, wl: number, s: number, o: { h?: number; a?: string; b?: string; cap?: string; top?: 'ball' | 'cone' | 'flat'; stripes?: 'spiral' | 'rings' | 'plain'; tilt?: number; mode?: Mode } = {}): string {
  const h = o.h ?? 150;
  const ca = o.a ?? '#FFFFFF';
  const cb = o.b ?? VE.shutters[1];
  const cl = lineOf(ca, 0.36);
  const night = o.mode === 'night';
  let a = ellipse(0, 2, 18, 4.5, night ? '#A9B2F0' : '#FFFFFF', { opacity: 0.55 }) + rect(-5, 4, 10, 18, 4, cb, { opacity: 0.22 });
  a += rect(-7, -h, 14, h + 4, 5, ca, stroke(cl, 2.6));
  const st = o.stripes ?? 'spiral';
  if (st !== 'plain') {
    let d = '';
    for (let yy = -h + 12; yy < -4; yy += 24) d += st === 'spiral' ? `M-7 ${yy + 9}L7 ${yy}V${yy + 11}L-7 ${yy + 20}Z` : `M-7 ${yy}H7V${yy + 11}H-7Z`;
    a += path(d, cb);
  }
  a += rect(-7, -h, 14, h + 4, 5, 'none', stroke(cl, 2.6));
  a += path(`M-3 ${-h + 8}V-8`, 'none', { ...stroke('#FFFFFF', 2), opacity: 0.45 });
  const cap = o.cap ?? cb;
  const capL = darken(cap, 0.34);
  const top = o.top ?? 'ball';
  if (top === 'ball') a += rect(-9, -h - 4, 18, 6, 3, cap, stroke(capL, 2.2)) + circle(0, -h - 12, 8, cap, stroke(capL, 2.4)) + circle(-2.6, -h - 15, 2.4, '#FFFFFF', { opacity: 0.7 });
  else if (top === 'cone') a += path(`M-10 ${-h + 1}L0 ${-h - 22}L10 ${-h + 1}Z`, cap, stroke(capL, 2.4));
  else a += rect(-10, -h - 6, 20, 8, 3, cap, stroke(capL, 2.4));
  return place(a, x, wl, s, false, o.tilt ?? 0);
}

/* ------------------------------------------------------------------ washing lines */

export type WashKind = 'shirt' | 'towel' | 'sock' | 'dress' | 'shorts';

export interface WashItem {
  kind: WashKind;
  color: string;
  /** Stripe/dot accent colour, or omit for plain. */
  accent?: string;
}

/** One washing item hanging from (x, y) (its top centre). */
export function washItem(x: number, y: number, item: WashItem, k = 1): string {
  const c = item.color;
  const cl = lineOf(c, 0.32);
  const ac = item.accent;
  let d: string;
  let deco = '';
  switch (item.kind) {
    case 'shirt':
      d = 'M-15 0H-6Q0 5 6 0H15L24 10L17 17L13 13V34H-13V13L-17 17L-24 10Z';
      if (ac) deco = path('M-13 20H13M-13 27H13', 'none', stroke(ac, 3.4));
      break;
    case 'towel':
      d = 'M-14 0H14V38Q0 41 -14 38Z';
      if (ac) deco = path('M-14 8H14M-14 30H14', 'none', stroke(ac, 4));
      break;
    case 'sock':
      d = 'M-6 0H6V18Q6 23 12 25Q17 29 11 33H0Q-7 33 -7 25V0Z';
      if (ac) deco = path('M-6 5H6', 'none', stroke(ac, 3.4));
      break;
    case 'dress':
      d = 'M-9 0H9L11 10L22 40Q0 45 -22 40L-11 10Z';
      if (ac) deco = path(dot(-8, 26, 2.4) + dot(6, 22, 2.4) + dot(0, 34, 2.4) + dot(12, 34, 2.4) + dot(-2, 14, 2), ac);
      break;
    default:
      d = 'M-15 0H15L17 26H4L0 13L-4 26H-17Z';
      if (ac) deco = path('M-15 5H15', 'none', stroke(ac, 3.4));
  }
  let a = path(d, c, stroke(cl, 2.4)) + deco;
  a += path('M-6 0L-6 6M6 0L6 6', 'none', stroke(VE.wood, 3.4));
  return place(a, x, y, k);
}

/** Scene points (item centres) of a washing line's items. */
export function washingPoints(x0: number, y0: number, x1: number, y1: number, sag: number, count: number, k = 1): Pt[] {
  return range(count).map((i) => {
    const [px, py] = sagPoint(x0, y0, x1, y1, sag, (i + 0.5) / count);
    return [px, py + 16 * k];
  });
}

/** A sagging washing line from (x0, y0) to (x1, y1) with items evenly spaced along it. */
export function washingLine(x0: number, y0: number, x1: number, y1: number, sag: number, items: WashItem[], o: { k?: number; line?: string } = {}): string {
  const k = o.k ?? 1;
  let s = path(sagPath(x0, y0, x1, y1, sag), 'none', stroke(o.line ?? '#8E7BC9', 2));
  items.forEach((it, i) => {
    const [px, py] = sagPoint(x0, y0, x1, y1, sag, (i + 0.5) / items.length);
    s += washItem(px, py - 1, it, k);
  });
  return s;
}

/* ------------------------------------------------------------------ the campo */

/** A round stone well-head (vera da pozzo) standing on (x, base), with a carved band and an iron arch. ≈ 130 wide × 140 tall at s = 1. */
export function wellHead(x: number, base: number, s: number, o: { stone?: string; band?: 'arches' | 'leaves' | 'plain'; flowers?: string[] | false; ribbon?: string | false; mode?: Mode } = {}): string {
  const night = o.mode === 'night';
  const st = o.stone ?? (night ? '#C9C2EC' : VE.stone);
  const sl = darken(st === VE.stone ? '#E3CDB4' : st, 0.36);
  let a = tshadow(0, 2, 76, 10);
  a += ellipse(0, -6, 74, 13, mix(st, '#D9C6B0', 0.4), stroke(sl, 3)) + ellipse(0, -10, 66, 10, st, stroke(sl, 2.4));
  // iron arch with a little pulley
  a += path('M-46 -84V-120Q-46 -146 0 -146Q46 -146 46 -120V-84', 'none', stroke(VE.iron, 5)) + circle(0, -138, 8, 'none', stroke(VE.iron, 3)) + path('M0 -130V-96', 'none', stroke('#B39A86', 2));
  // body
  a += path('M-58 -84V-14Q0 2 58 -14V-84Z', url(night ? 'veStoneNight' : 'veStone'), stroke(sl, 3.4));
  const band = o.band ?? 'arches';
  if (band === 'arches') {
    let d = '';
    for (let i = 0; i < 5; i++) {
      const bx = -46 + i * 23;
      d += `M${bx - 8} -24V-50Q${bx - 8} -62 ${bx} -62Q${bx + 8} -62 ${bx + 8} -50V-24`;
    }
    a += path(d, 'none', { ...stroke(sl, 2.4), opacity: 0.6 });
  } else if (band === 'leaves') {
    let d = '';
    for (let i = 0; i < 6; i++) {
      const bx = -48 + i * 19;
      d += `M${bx} -30Q${bx + 9} -52 ${bx + 2} -62Q${bx - 8} -48 ${bx} -30Z`;
    }
    a += path(d, mix(st, VE.leaf, 0.35), { ...stroke(sl, 1.8), opacity: 0.8 });
  }
  a += path('M-48 -76V-24', 'none', { ...stroke('#FFFFFF', 4), opacity: 0.45 });
  // rim
  a += ellipse(0, -84, 64, 13, st, stroke(sl, 3)) + ellipse(0, -84, 50, 8, night ? '#4A4590' : '#8E86B8', stroke(sl, 2));
  if (o.ribbon) {
    const rc = o.ribbon;
    a += path('M-58 -70Q-30 -50 0 -58Q30 -50 58 -70', 'none', stroke(darken(rc, 0.3), 6.4)) + path('M-58 -70Q-30 -50 0 -58Q30 -50 58 -70', 'none', stroke(rc, 3.6));
    a += path('M0 -58l-8 18M0 -58l8 18', 'none', stroke(rc, 3.4)) + circle(0, -58, 5, rc, stroke(darken(rc, 0.3), 2));
  }
  if (o.flowers) o.flowers.forEach((c, i, arr) => {
    const fx = -40 + (80 * i) / Math.max(1, arr.length - 1);
    a += blossom(fx, -90 - (i % 2) * 3, 6, c);
  });
  return place(a, x, base, s);
}

/* ------------------------------------------------------------------ carnival */

export type MaskPattern = 'plain' | 'dots' | 'diamonds' | 'stars' | 'half';

export interface MaskOpts {
  color?: string;
  /** Second colour for patterns. */
  accent?: string;
  pattern?: MaskPattern;
  trim?: string;
  /** Feather plume on the left side (colour), or false. */
  feather?: string | false;
  /** A jewel in the middle (colour), or false. */
  gem?: string | false;
  /** Half-distance between the eye holes (absolute units, default 15·s). */
  gap?: number;
  /** A handle stick from the right tip (hand-held mask). */
  stick?: boolean;
  /** Little sparkles at the tips. */
  sparkle?: boolean;
  flip?: boolean;
}

/** Outer outline of a carnival eye mask between eye holes at ±G (scaled by s). */
function maskOuter(G: number, s: number): string {
  const p = (x: number, y: number) => `${n(x)} ${n(y)}`;
  return (
    `M${p(-(G + 31 * s), -16 * s)}` +
    `C${p(-(G + 21 * s), -18 * s)} ${p(-(G + 11 * s), -16 * s)} ${p(-(G - 1 * s), -13 * s)}` +
    `C${p(-(G - 9 * s), -11 * s)} ${p(-3 * s, -8 * s)} ${p(0, -8 * s)}` +
    `C${p(3 * s, -8 * s)} ${p(G - 9 * s, -11 * s)} ${p(G - 1 * s, -13 * s)}` +
    `C${p(G + 11 * s, -16 * s)} ${p(G + 21 * s, -18 * s)} ${p(G + 31 * s, -16 * s)}` +
    `C${p(G + 27 * s, -4 * s)} ${p(G + 21 * s, 8 * s)} ${p(G + 7 * s, 11 * s)}` +
    `C${p(G - 3 * s, 13 * s)} ${p(6 * s, 9 * s)} ${p(0, 4 * s)}` +
    `C${p(-6 * s, 9 * s)} ${p(-(G - 3 * s), 13 * s)} ${p(-(G + 7 * s), 11 * s)}` +
    `C${p(-(G + 21 * s), 8 * s)} ${p(-(G + 27 * s), -4 * s)} ${p(-(G + 31 * s), -16 * s)}Z`
  );
}

/**
 * A sparkly carnival eye mask centred between its eye holes (x, y). The holes are left open, so
 * laid over a character's face its eyes still show. ≈ 92 wide × 30 tall at s = 1.
 */
export function carnivalMask(x: number, y: number, s: number, o: MaskOpts = {}): string {
  const G = o.gap ?? 15 * s;
  const c = o.color ?? VE.carnival[0];
  const cl = darken(c, 0.38);
  const ac = o.accent ?? VE.gold;
  const trim = o.trim ?? VE.gold;
  const hole = (hx: number) => `M${n(hx - 10 * s)} 0a${n(10 * s)} ${n(9.5 * s)} 0 1 0 ${n(20 * s)} 0a${n(10 * s)} ${n(9.5 * s)} 0 1 0 ${n(-20 * s)} 0Z`;
  const holes = hole(-G) + hole(G);
  const outer = maskOuter(G, s);
  const tipX = G + 31 * s;
  let a = '';
  if (o.feather) {
    const f = o.feather;
    const fl = darken(f, 0.34);
    const fx = -tipX + 6 * s;
    const fy = -14 * s;
    const feather = (rot: number, len: number) => g(path(`M0 0C${n(-10 * s)} ${n(-len * 0.4)} ${n(-6 * s)} ${n(-len * 0.85)} ${n(2 * s)} ${n(-len)}C${n(8 * s)} ${n(-len * 0.8)} ${n(8 * s)} ${n(-len * 0.35)} 0 0Z`, f, stroke(fl, 2 * s)) + path(`M0 0Q${n(-1 * s)} ${n(-len * 0.5)} ${n(2 * s)} ${n(-len * 0.95)}`, 'none', stroke(fl, 1.4 * s)), { transform: `translate(${n(fx)} ${n(fy)}) rotate(${rot})` });
    a += feather(-34, 40 * s) + feather(-12, 46 * s);
  }
  if (o.stick) a += path(`M${n(tipX - 6 * s)} ${n(-6 * s)}L${n(tipX + 12 * s)} ${n(46 * s)}`, 'none', stroke(darken(trim, 0.35), 6 * s)) + path(`M${n(tipX - 6 * s)} ${n(-6 * s)}L${n(tipX + 12 * s)} ${n(46 * s)}`, 'none', stroke(trim, 3 * s));
  a += path(outer + holes, c, { 'fill-rule': 'evenodd' });
  const pat = o.pattern ?? 'dots';
  const spots: Pt[] = [
    [-(G + 20 * s), -8 * s],
    [-(G + 8 * s), 7 * s],
    [0, -2 * s],
    [G + 8 * s, 7 * s],
    [G + 20 * s, -8 * s],
  ];
  if (pat === 'dots') a += path(spots.map(([px, py]) => dot(px, py, 2.6 * s)).join(''), ac);
  else if (pat === 'diamonds') a += path(spots.map(([px, py]) => `M${n(px)} ${n(py - 4 * s)}L${n(px + 3 * s)} ${n(py)}L${n(px)} ${n(py + 4 * s)}L${n(px - 3 * s)} ${n(py)}Z`).join(''), ac);
  else if (pat === 'stars') a += spots.filter((_, i) => i !== 2).map(([px, py]) => star(px, py, 3.6 * s, ac, { width: 1 })).join('');
  else if (pat === 'half') {
    const right = `M0 ${n(-8 * s)}C${n(3 * s)} ${n(-8 * s)} ${n(G - 9 * s)} ${n(-11 * s)} ${n(G - 1 * s)} ${n(-13 * s)}C${n(G + 11 * s)} ${n(-16 * s)} ${n(G + 21 * s)} ${n(-18 * s)} ${n(tipX)} ${n(-16 * s)}C${n(G + 27 * s)} ${n(-4 * s)} ${n(G + 21 * s)} ${n(8 * s)} ${n(G + 7 * s)} ${n(11 * s)}C${n(G - 3 * s)} ${n(13 * s)} ${n(6 * s)} ${n(9 * s)} 0 ${n(4 * s)}Z`;
    a += path(right + hole(G), ac, { 'fill-rule': 'evenodd' });
  }
  a += path(outer + holes, 'none', stroke(cl, 2.4 * s));
  a += path(outer, 'none', { ...stroke(trim, 1.4 * s), opacity: 0.9 });
  a += path(`M${n(-(G + 22 * s))} ${n(-13 * s)}Q${n(-(G + 8 * s))} ${n(-15 * s)} ${n(-(G - 2 * s))} ${n(-11 * s)}`, 'none', { ...stroke('#FFFFFF', 2 * s), opacity: 0.6 });
  if (o.gem !== false) a += circle(0, -11 * s, 3.6 * s, o.gem ?? VE.carnival[2], stroke(darken(o.gem ?? VE.carnival[2], 0.35), 1.4 * s)) + circle(-1 * s, -12 * s, 1.2 * s, '#FFFFFF');
  if (o.sparkle) a += sparkle(-tipX - 2 * s, -22 * s, 6 * s, '#FFF3C8') + sparkle(tipX + 4 * s, -24 * s, 5 * s, '#FFF3C8');
  return place(a, x, y, 1, !!o.flip);
}

/** Confetti pieces (little rectangles, dots and curls) scattered in a box, merged by colour. */
export function confetti(seed: number, count: number, box: { x: number; y: number; w: number; h: number }, colors: string[] = VE.carnival, o: { size?: number; opacity?: number } = {}): string {
  const r = rng(seed);
  const k = o.size ?? 1;
  const by: Record<string, string> = {};
  const curls: Record<string, string> = {};
  for (let i = 0; i < count; i++) {
    const x = box.x + r() * box.w;
    const y = box.y + r() * box.h;
    const c = colors[i % colors.length];
    const kind = i % 3;
    if (kind === 0) {
      const ang = r() * Math.PI;
      const ux = Math.cos(ang) * 5 * k;
      const uy = Math.sin(ang) * 5 * k;
      const vx = -Math.sin(ang) * 2.6 * k;
      const vy = Math.cos(ang) * 2.6 * k;
      by[c] = (by[c] ?? '') + `M${n(x - ux - vx)} ${n(y - uy - vy)}L${n(x + ux - vx)} ${n(y + uy - vy)}L${n(x + ux + vx)} ${n(y + uy + vy)}L${n(x - ux + vx)} ${n(y - uy + vy)}Z`;
    } else if (kind === 1) by[c] = (by[c] ?? '') + dot(x, y, 2.8 * k);
    else curls[c] = (curls[c] ?? '') + `M${n(x - 7 * k)} ${n(y)}q${n(3.5 * k)} ${n(-6 * k)} ${n(7 * k)} 0t${n(7 * k)} 0`;
  }
  let s = '';
  for (const c in by) s += path(by[c], c, { opacity: o.opacity });
  for (const c in curls) s += path(curls[c], 'none', { ...stroke(c, 2.4 * k), opacity: o.opacity });
  return s;
}

/** A wooden mask stall standing on (x, base): striped awning, a pegboard of masks and a counter. ≈ 200 wide × 220 tall at s = 1. */
export function maskStall(x: number, base: number, s: number, o: { awning?: [string, string]; masks?: string[]; wood?: string; goods?: 'glass' | 'none' } = {}): string {
  const wood = o.wood ?? VE.wood;
  const wl = darken(wood, 0.4);
  const [ca, cb] = o.awning ?? [VE.carnival[3], '#FFFFFF'];
  let a = tshadow(0, 0, 104, 9);
  // posts
  a += path('M-88 0V-196M88 0V-196', 'none', stroke(wl, 9)) + path('M-88 0V-196M88 0V-196', 'none', stroke(wood, 5));
  // pegboard
  a += rect(-80, -166, 160, 98, 6, '#FFF1E0', stroke(wl, 3));
  let pegs = '';
  for (let yy = -156; yy < -74; yy += 14) for (let xx = -70; xx < 74; xx += 14) pegs += dot(xx, yy, 1.4);
  a += path(pegs, darken('#FFF1E0', 0.2));
  for (const [i, c] of (o.masks ?? []).entries()) {
    const [mx, my] = MASK_SLOTS[i % MASK_SLOTS.length];
    a += carnivalMask(mx, my, 0.5, { color: c, pattern: (['dots', 'diamonds', 'stars', 'half', 'plain'] as MaskPattern[])[i % 5], accent: i % 2 ? '#FFFFFF' : VE.gold, gem: VE.carnival[(i + 2) % 6], feather: i % 3 === 0 ? VE.carnival[(i + 1) % 6] : false });
  }
  // counter
  a += rect(-98, -66, 196, 16, 5, lighten(wood, 0.15), stroke(wl, 3));
  a += rect(-90, -50, 180, 50, 4, wood, stroke(wl, 3));
  a += path('M-90 -34H90M-90 -18H90', 'none', { ...stroke(wl, 2), opacity: 0.5 });
  a += path('M-80 -60H-30', 'none', { ...stroke('#FFFFFF', 3), opacity: 0.5 });
  if (o.goods === 'glass') {
    a += glassVase(-62, -66, 0.5, { color: VE.carnival[2], accent: '#FFFFFF' }) + glassVase(-36, -66, 0.44, { color: VE.carnival[0], accent: VE.gold, shape: 'bottle' }) + glassVase(62, -66, 0.5, { color: VE.carnival[4], accent: '#FFFFFF', shape: 'bowl' });
  }
  // scalloped striped awning
  const k = 8;
  let stripes = '';
  for (let i = 0; i < k; i++) {
    const x0 = -106 + (212 * i) / k;
    const x1 = -106 + (212 * (i + 1)) / k;
    if (i % 2) stripes += `M${n(x0 + 4)} -226L${n(x0)} -180Q${n((x0 + x1) / 2)} -166 ${n(x1)} -180L${n(x1 - 4)} -226Z`;
  }
  a += path('M-102 -226H102L106 -180Q93 -166 79 -180Q66 -166 53 -180Q40 -166 26 -180Q13 -166 0 -180Q-13 -166 -26 -180Q-40 -166 -53 -180Q-66 -166 -79 -180Q-93 -166 -106 -180Z', cb, stroke(lineOf(cb, 0.3), 3));
  a += path(stripes, ca);
  a += path('M-102 -226H102L106 -180Q93 -166 79 -180Q66 -166 53 -180Q40 -166 26 -180Q13 -166 0 -180Q-13 -166 -26 -180Q-40 -166 -53 -180Q-66 -166 -79 -180Q-93 -166 -106 -180Z', 'none', stroke(lineOf(ca, 0.3), 3));
  a += rect(-108, -232, 216, 10, 5, ca, stroke(lineOf(ca, 0.3), 2.6));
  return place(a, x, base, s);
}

/** Local pegboard spots for the stall's masks (two rows of three). */
const MASK_SLOTS: Pt[] = [
  [-48, -140],
  [0, -144],
  [48, -140],
  [-48, -98],
  [0, -102],
  [48, -98],
];

/** Scene centres of the masks on a mask stall (for counting badges). */
export const maskStallPoints = (x: number, base: number, s: number, count: number): Pt[] => MASK_SLOTS.slice(0, count).map(([mx, my]) => [x + mx * s, base + my * s]);

/** A piece of Murano glass standing on (x, base): a vase, bottle or bowl with twisted stripes. ≈ 40 wide × 60 tall at s = 1. */
export function glassVase(x: number, base: number, s: number, o: { color?: string; accent?: string; shape?: 'vase' | 'bottle' | 'bowl' } = {}): string {
  const c = o.color ?? VE.carnival[2];
  const cl = darken(c, 0.36);
  const ac = o.accent ?? '#FFFFFF';
  const shape = o.shape ?? 'vase';
  let d: string;
  let st: string;
  if (shape === 'bottle') {
    d = 'M-6 -64H6V-46Q20 -40 20 -22Q20 0 0 0Q-20 0 -20 -22Q-20 -40 -6 -46Z';
    st = 'M-14 -36Q0 -28 14 -36M-18 -22Q0 -12 18 -22M-14 -8Q0 0 14 -8';
  } else if (shape === 'bowl') {
    d = 'M-26 -30Q-24 0 0 0Q24 0 26 -30Q0 -24 -26 -30Z';
    st = 'M-18 -22Q-10 -6 0 -4M-4 -26Q2 -8 12 -6M10 -28Q16 -14 22 -16';
  } else {
    d = 'M-12 -60Q-8 -52 -12 -44Q-22 -30 -18 -14Q-14 0 0 0Q14 0 18 -14Q22 -30 12 -44Q8 -52 12 -60Z';
    st = 'M-15 -38Q0 -30 15 -38M-19 -24Q0 -16 19 -24M-16 -10Q0 -2 16 -10';
  }
  let a = tshadow(0, 0, 18, 3);
  a += path(d, c, stroke(cl, 2.6)) + path(st, 'none', stroke(ac, 3)) + path(d, 'none', stroke(cl, 2.6));
  a += path(shape === 'bowl' ? 'M-18 -22Q-16 -10 -10 -6' : 'M-10 -36Q-13 -24 -10 -12', 'none', { ...stroke('#FFFFFF', 3), opacity: 0.7 });
  if (shape !== 'bowl') a += ellipse(0, shape === 'bottle' ? -64 : -60, shape === 'bottle' ? 7 : 13, 3, lighten(c, 0.3), stroke(cl, 2));
  return place(a, x, base, s);
}

/** A plate of frittelle (sugary carnival doughnuts) standing on (x, base). ≈ 70 wide at s = 1. */
export function frittelle(x: number, base: number, s: number, o: { count?: number; plate?: string } = {}): string {
  const k = Math.max(1, Math.min(6, o.count ?? 5));
  const plate = o.plate ?? '#FFFFFF';
  let a = ellipse(0, -4, 38, 8, plate, stroke(lineOf(plate, 0.3), 2.4)) + ellipse(0, -5, 26, 4.6, darken(plate, 0.05), { opacity: 0.6 });
  let sugar = '';
  for (const [fx, fy] of FRITTELLE.slice(0, k)) {
    a += circle(fx, fy, 10, '#F2C08A', stroke('#C98A52', 2.2));
    a += circle(fx - 3, fy - 3, 3, '#FFFFFF', { opacity: 0.4 });
    sugar += dot(fx - 4, fy - 4, 1.3) + dot(fx + 3, fy - 5, 1.2) + dot(fx + 1, fy + 2, 1.3) + dot(fx - 5, fy + 3, 1.1) + dot(fx + 5, fy, 1.1);
  }
  a += path(sugar, '#FFFFFF');
  return place(a, x, base, s);
}

const FRITTELLE: Pt[] = [
  [-18, -12],
  [0, -13],
  [18, -12],
  [-9, -26],
  [9, -26],
  [0, -38],
];

/** Scene centres of the frittelle on a plate (for counting badges). */
export const frittellePoints = (x: number, base: number, s: number, count: number): Pt[] => FRITTELLE.slice(0, count).map(([fx, fy]) => [x + fx * s, base + fy * s]);

/** A gelato cone whose tip is at (x, y), pointing down, with stacked scoops (colours, bottom first). ≈ 30 wide at s = 1. */
export function gelato(x: number, y: number, s: number, scoops: string[] = ['#FFB8D6', '#B3EECB']): string {
  let a = path('M0 0L-13 -30H13Z', '#F2C08A', stroke('#C98A52', 2.2)) + path('M-8 -20L4 -30M-4 -10L10 -24M-10 -26L-2 -16', 'none', { ...stroke('#C98A52', 1.4), opacity: 0.6 });
  scoops.forEach((c, i) => {
    const sy = -36 - i * 15;
    a += circle(0, sy, 12, c, stroke(darken(c, 0.3), 2.2)) + path(`M-12 ${sy + 4}q4 5 8 0q4 5 8 0q4 5 8 0`, 'none', stroke(darken(c, 0.3), 2)) + circle(-4, sy - 4, 3, '#FFFFFF', { opacity: 0.55 });
  });
  return place(a, x, y, s);
}

/* ------------------------------------------------------------------ lanterns & fireworks */

/** A round paper lantern centred on (x, y), radius r, with ribs, caps and a little tassel. */
export function lantern(x: number, y: number, r: number, o: { color?: string; lit?: boolean; stripe?: string | false } = {}): string {
  const c = o.color ?? VE.brights[0];
  const fill = o.lit ? lighten(c, 0.35) : c;
  const cl = darken(c, 0.36);
  let a = '';
  if (o.lit) a += circle(x, y, r * 2.4, c, { opacity: 0.16 }) + circle(x, y, r * 1.6, '#FFF3C0', { opacity: 0.22 });
  a += ellipse(x, y, r, r * 0.92, fill, stroke(cl, Math.max(1.6, r * 0.16)));
  a += path(`M${n(x - r * 0.98)} ${n(y)}H${n(x + r * 0.98)}M${n(x - r * 0.8)} ${n(y - r * 0.5)}Q${n(x)} ${n(y - r * 0.3)} ${n(x + r * 0.8)} ${n(y - r * 0.5)}M${n(x - r * 0.8)} ${n(y + r * 0.5)}Q${n(x)} ${n(y + r * 0.7)} ${n(x + r * 0.8)} ${n(y + r * 0.5)}`, 'none', { ...stroke(o.stripe === false ? cl : (o.stripe ?? cl), Math.max(1.2, r * 0.12)), opacity: 0.6 });
  a += rect(x - r * 0.4, y - r * 1.08, r * 0.8, r * 0.26, r * 0.1, VE.gold, stroke(VE.goldDeep, 1.2)) + rect(x - r * 0.4, y + r * 0.84, r * 0.8, r * 0.24, r * 0.1, VE.gold, stroke(VE.goldDeep, 1.2));
  a += path(`M${n(x)} ${n(y + r * 1.08)}V${n(y + r * 1.5)}`, 'none', stroke(VE.goldDeep, Math.max(1.4, r * 0.14)));
  a += ellipse(x - r * 0.38, y - r * 0.3, r * 0.2, r * 0.32, '#FFFFFF', { opacity: o.lit ? 0.7 : 0.5, transform: `rotate(20 ${n(x - r * 0.38)} ${n(y - r * 0.3)})` });
  return a;
}

/** Scene centres of the lanterns on a lantern string. */
export function lanternStringPoints(x0: number, y0: number, x1: number, y1: number, sag: number, count: number, r = 10): Pt[] {
  return range(count).map((i) => {
    const [px, py] = sagPoint(x0, y0, x1, y1, sag, (i + 0.5) / count);
    return [px, py + r * 1.3];
  });
}

/** A string of round paper lanterns (one per colour) on a sagging cord. */
export function lanternString(x0: number, y0: number, x1: number, y1: number, sag: number, colors: string[], o: { r?: number; lit?: boolean; cord?: string } = {}): string {
  const r = o.r ?? 10;
  let s = path(sagPath(x0, y0, x1, y1, sag), 'none', stroke(o.cord ?? '#6E64A6', 2));
  lanternStringPoints(x0, y0, x1, y1, sag, colors.length, r).forEach(([px, py], i) => (s += path(`M${n(px)} ${n(py - r * 1.3)}V${n(py - r)}`, 'none', stroke(o.cord ?? '#6E64A6', 1.6)) + lantern(px, py, r, { color: colors[i], lit: o.lit })));
  return s;
}

export type BurstStyle = 'peony' | 'ring' | 'willow' | 'star';

/** A firework burst centred on (x, y), radius r. */
export function burst(x: number, y: number, r: number, o: { color?: string; color2?: string; style?: BurstStyle; rays?: number; trail?: boolean } = {}): string {
  const c = o.color ?? VE.carnival[0];
  const c2 = o.color2 ?? '#FFFFFF';
  const style = o.style ?? 'peony';
  const k = o.rays ?? (style === 'ring' ? 16 : 12);
  let s = circle(x, y, r * 1.15, c, { opacity: 0.12 }) + circle(x, y, r * 0.55, c2, { opacity: 0.12 });
  if (o.trail) s += path(`M${n(x)} ${n(y + r * 0.2)}Q${n(x - r * 0.15)} ${n(y + r * 1.4)} ${n(x + r * 0.08)} ${n(y + r * 2.6)}`, 'none', { ...stroke('#FFF3C8', 2.4), opacity: 0.55, 'stroke-dasharray': '4 7' });
  let lines = '';
  let tips = '';
  for (let i = 0; i < k; i++) {
    const ang = (360 / k) * i;
    if (style === 'ring') {
      const [px, py] = polar(x, y, r * 0.86, ang);
      tips += dot(px, py, Math.max(2.2, r * 0.08));
      continue;
    }
    const [ax, ay] = polar(x, y, r * 0.25, ang);
    const [bx, by] = polar(x, y, style === 'star' && i % 2 ? r * 0.6 : r * 0.88, ang);
    if (style === 'willow') {
      const [mx, my] = polar(x, y, r * 0.7, ang);
      lines += `M${n(ax)} ${n(ay)}Q${n(mx)} ${n(my)} ${n(bx)} ${n(by + r * 0.35)}`;
      tips += dot(bx, by + r * 0.35, Math.max(1.8, r * 0.06));
    } else {
      lines += `M${n(ax)} ${n(ay)}L${n(bx)} ${n(by)}`;
      const [dx, dy] = polar(x, y, (style === 'star' && i % 2 ? r * 0.6 : r * 0.88) + r * 0.12, ang);
      tips += dot(dx, dy, Math.max(2, r * 0.075));
    }
  }
  if (lines) s += path(lines, 'none', stroke(c, Math.max(2, r * 0.075)));
  s += path(tips, style === 'ring' ? c : c2);
  if (style === 'ring') s += path(range(8).map((i) => { const [px, py] = polar(x, y, r * 0.45, i * 45 + 22.5); return dot(px, py, Math.max(1.6, r * 0.05)); }).join(''), c2);
  return s + sparkle(x, y, r * 0.24, c2);
}

/** A wall lantern on an iron bracket fixed at (x, y); the lantern hangs to the right (flip: left). */
export function wallLantern(x: number, y: number, s: number, o: { lit?: boolean; flip?: boolean } = {}): string {
  let a = path('M0 0H26Q32 0 32 6M0 -10Q14 -10 22 0', 'none', stroke(VE.iron, 3.4)) + rect(-4, -14, 6, 20, 2, VE.iron);
  if (o.lit) a += softGlow(32, 26, 34, '#FFF0B0', 1.1);
  a += path('M24 12H40L37 34H27Z', o.lit ? url('veLit') : '#EAF6FF', stroke(VE.iron, 2.4)) + path('M22 12L32 4L42 12Z', VE.iron) + rect(26, 33, 12, 4, 2, VE.iron) + path('M32 12V34', 'none', stroke(VE.iron, 1.4));
  return place(a, x, y, s, !!o.flip);
}
