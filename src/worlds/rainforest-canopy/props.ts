/**
 * Rainforest Canopy — jungle scenery & props.
 *
 * A lush, gentle pastel rainforest in South America: misty mountains with waterfalls, a layered
 * canopy of giant leaves, hanging vines and lianas, treehouses joined by rope bridges, a misty
 * river with a little wooden boat, giant lily pads, orchids and bromeliads, tropical fruit and
 * cacao, mossy stone steps, rain showers, rainbows and fireflies at night.
 *
 * Same rules as every Little Wonder world: soft pastels, plum-tinted outlines (`darken()` of the
 * fill colour), light from the upper left, every function returns SVG markup drawn around an
 * anchor (usually the ground contact point) and every bit a level may want to change is a
 * parameter. Include `jungleDefs()` once per picture (sticker, badge, cover or level).
 */
import { P, circle, darken, defs, ellipse, face, g, lighten, linear, n, path, polar, radial, rainbow, range, rect, rng, scatter, shine, sparkle, stroke, url } from '../../art/kit.ts';
import type { Mood } from '../../art/kit.ts';
import { place } from '../frostlight/props.ts';

export { place, rainbow, sparkle, P };

/* ------------------------------------------------------------------ palette */

/** Rainforest tones: leafy greens, misty teal water, warm wood and bright fruit & flowers. */
export const J = {
  leaf: '#8EDB9E',
  leafDeep: '#5DBF86',
  leafLine: '#2F8466',
  leafLight: '#C8F2C9',
  teal: '#7FD8C4',
  tealDeep: '#4DB5A3',
  lime: '#C9EE8C',
  limeDeep: '#94CF5C',
  moss: '#A8E39A',
  mossDeep: '#6FC07A',
  vine: '#86CF8E',
  vineLine: '#3F8A62',
  bark: '#D6A27C',
  barkDeep: '#AF7955',
  barkLine: '#7D4E36',
  wood: '#E8B88C',
  woodDeep: '#BD875E',
  woodLine: '#86573B',
  rope: '#F0D6A6',
  ropeLine: '#B08A5A',
  straw: '#F4D98E',
  strawLine: '#C29A4C',
  stone: '#DDD7F0',
  stoneDeep: '#B9AFDD',
  stoneLine: '#7D72AF',
  water: '#A6E8E8',
  waterDeep: '#79CBDD',
  waterLine: '#3F94B3',
  foam: '#F4FFFE',
  mist: '#F2FFFA',
  soil: '#E7C69B',
  soilLine: '#B88B5E',
  mango: '#FFC15E',
  mangoDeep: '#F29A4A',
  papaya: '#FFA27A',
  banana: '#FFE27A',
  passion: '#B48BE8',
  cacao: '#F2A65E',
  orchid: '#FF9FD0',
  orchidDeep: '#E070AE',
  lilac: '#CDB0FF',
  coral: '#FF9E9E',
  coralDeep: '#E8707E',
  lemon: '#FFE58A',
  sky: '#BDEBFF',
  blue: '#9FD3FF',
  night: '#4A58A3',
  firefly: '#FFF6A8',
  /** Flower colours that stay distinct from each other at a glance. */
  flowers: ['#FF9FD0', '#FFC15E', '#CDB0FF', '#FF9E9E', '#FFE58A', '#9FD3FF'] as string[],
  /** Bright pastel accents for small things (flags, butterflies, beads). */
  brights: ['#FF7FAE', '#FFB347', '#8FD0FF', '#A98BFF', '#6FD6A4', '#FF8F7A'] as string[],
  /** Leaf greens for variety in one picture. */
  leaves: ['#8EDB9E', '#7FD8C4', '#B5E88E', '#5DBF86'] as string[],
} as const;

/** Time of day for backgrounds. */
export type Time = 'day' | 'sunset' | 'night';

/* ------------------------------------------------------------------ gradients */

/** Shared Rainforest Canopy gradients (ids prefixed `rn`). Include once per picture. */
export function jungleDefs(): string {
  return (
    linear('rnSky', [
      [0, '#9FE0F7'],
      [0.55, '#CDF3F0'],
      [1, '#EFFFE6'],
    ]) +
    linear('rnSunset', [
      [0, '#B9A6EE'],
      [0.45, '#FFB6BE'],
      [1, '#FFE3A8'],
    ]) +
    linear('rnNight', [
      [0, '#3A4590'],
      [0.55, '#4C61A6'],
      [1, '#7092BE'],
    ]) +
    linear('rnMist', [
      [0, '#FFFFFF', 0],
      [0.5, '#FFFFFF', 0.78],
      [1, '#FFFFFF', 0],
    ]) +
    linear('rnRiver', [
      [0, '#C9F6EF'],
      [0.5, '#9CDFE5'],
      [1, '#80C9DE'],
    ]) +
    linear('rnRiverDusk', [
      [0, '#F2D3E6'],
      [0.5, '#C9C3EC'],
      [1, '#A9B6E4'],
    ]) +
    linear('rnRiverNight', [
      [0, '#7D93CC'],
      [1, '#5267A8'],
    ]) +
    linear(
      'rnFall',
      [
        [0, '#B6E8F0'],
        [0.35, '#F2FFFF'],
        [0.65, '#E4FBFD'],
        [1, '#B0E3EE'],
      ],
      0,
      0,
      1,
      0,
    ) +
    linear('rnLeaf', [
      [0, '#B7EDB2'],
      [1, '#6FC88E'],
    ]) +
    linear(
      'rnBark',
      [
        [0, '#BE8A64'],
        [0.35, '#E4BA95'],
        [1, '#B07A55'],
      ],
      0,
      0,
      1,
      0,
    ) +
    linear('rnWood', [
      [0, '#F2CBA0'],
      [1, '#CC945F'],
    ]) +
    linear('rnStone', [
      [0, '#F0ECFA'],
      [1, '#C6BDE6'],
    ]) +
    linear('rnGround', [
      [0, '#CDEFA8'],
      [0.6, '#A9DF94'],
      [1, '#92D18B'],
    ]) +
    linear('rnGroundDusk', [
      [0, '#D9E2A6'],
      [1, '#ADC791'],
    ]) +
    linear('rnGroundNight', [
      [0, '#7E97BE'],
      [1, '#5C72A2'],
    ]) +
    linear(
      'rnMango',
      [
        [0, '#FFEA8E'],
        [0.5, '#FFC15E'],
        [1, '#FF9266'],
      ],
      0,
      0,
      1,
      1,
    ) +
    linear(
      'rnPapaya',
      [
        [0, '#C9E88C'],
        [0.45, '#FFD36E'],
        [1, '#FFA066'],
      ],
      0,
      0,
      0,
      1,
    ) +
    radial('rnGlow', [
      [0, '#FFFBE0', 0.95],
      [0.4, '#FFF1B0', 0.5],
      [1, '#FFE38A', 0],
    ]) +
    radial('rnSunGlow', [
      [0, '#FFFDE8', 0.9],
      [0.5, '#FFF4C4', 0.35],
      [1, '#FFF0B0', 0],
    ]) +
    radial(
      'rnSun',
      [
        [0, '#FFF7CC'],
        [0.6, '#FFE48A'],
        [1, '#FFCC66'],
      ],
      0.4,
      0.4,
      0.7,
    ) +
    radial(
      'rnMoon',
      [
        [0, '#FFFDF0'],
        [1, '#FFE6A3'],
      ],
      0.4,
      0.4,
      0.7,
    ) +
    radial('rnPool', [
      [0, '#DDFCF6'],
      [0.7, '#A6E4E8'],
      [1, '#86CFE0'],
    ]) +
    radial('rnLight', [
      [0, '#FFFFFF', 0.6],
      [0.5, '#FFFDE8', 0.25],
      [1, '#FFFFFF', 0],
    ])
  );
}

/** Wrap defs for a sticker or badge that uses this world's gradients. */
export const jungleSheet = (): string => defs(jungleDefs());

/* ------------------------------------------------------------------ small helpers */

type Pt = [number, number];
const pt = (x: number, y: number): string => `${n(x)} ${n(y)}`;

/** Smooth path through points (Catmull-Rom → cubic Bézier). Closed by default. */
export function smooth(pts: Pt[], closed = true): string {
  const m = pts.length;
  const get = (i: number): Pt => (closed ? pts[(i + m) % m] : pts[Math.max(0, Math.min(m - 1, i))]);
  let d = `M${pt(pts[0][0], pts[0][1])}`;
  const segs = closed ? m : m - 1;
  for (let i = 0; i < segs; i++) {
    const p0 = get(i - 1);
    const p1 = get(i);
    const p2 = get(i + 1);
    const p3 = get(i + 2);
    d += `C${pt(p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6)} ${pt(p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6)} ${pt(p2[0], p2[1])}`;
  }
  return closed ? d + 'Z' : d;
}

/** Overlapping circles with ONE clean outer outline (canopies, bushes, cloud-like fur). */
export function puffOutline(circles: Array<[number, number, number]>, fill: string, outline: string, width = 4): string {
  return circles.map(([cx, cy, r]) => circle(cx, cy, r + width / 2, outline)).join('') + circles.map(([cx, cy, r]) => circle(cx, cy, r - width / 2, fill)).join('');
}

/** Soft forest-floor shadow (deep green-teal, never grey). */
export const jshadow = (cx: number, cy: number, rx: number, ry: number, opacity = 0.18): string => ellipse(cx, cy, rx, ry, '#2F6B5E', { opacity });

/** Soft round glow of any colour, built from stacked translucent circles (no gradient id needed). */
export function softGlow(x: number, y: number, r: number, color = '#FFF3B0', strength = 1): string {
  return g([1, 0.78, 0.56, 0.36].map((k, i) => circle(x, y, r * k, color, { opacity: n((0.12 + i * 0.07) * strength) })).join(''));
}

/** Gentle wavy edge from x0 to x1 around y. Returns path commands starting with M. */
function wavyEdge(x0: number, x1: number, y: number, amp: number, seed: number, seg = 6): string {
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

/** Point on a quadratic curve from (x0,y0) to (x1,y1) whose middle dips by `sag`. */
export function sagPoint(x0: number, y0: number, x1: number, y1: number, t: number, sag: number): Pt {
  const cx = (x0 + x1) / 2;
  const cy = (y0 + y1) / 2 + sag * 2;
  const u = 1 - t;
  return [u * u * x0 + 2 * u * t * cx + t * t * x1, u * u * y0 + 2 * u * t * cy + t * t * y1];
}

/** Tangent angle (degrees) of the same curve at t. */
function sagAngle(x0: number, y0: number, x1: number, y1: number, t: number, sag: number): number {
  const cx = (x0 + x1) / 2;
  const cy = (y0 + y1) / 2 + sag * 2;
  const dx = 2 * (1 - t) * (cx - x0) + 2 * t * (x1 - cx);
  const dy = 2 * (1 - t) * (cy - y0) + 2 * t * (y1 - cy);
  return (Math.atan2(dy, dx) * 180) / Math.PI;
}

/** Five-petal tropical flower centred on (x, y), petal radius r. */
export function blossom(x: number, y: number, r: number, color: string = J.orchid, center: string = J.lemon): string {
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

/** A small heart-shaped leaflet growing from (x, y), pointing at `rot` degrees (0 = up), length ≈ 1.8·r. */
export function leaflet(x: number, y: number, r: number, rot = 0, color: string = J.vine): string {
  const ln = darken(color, 0.42);
  const d = `M0 0C${n(-r * 0.95)} ${n(-r * 0.2)} ${n(-r * 0.85)} ${n(-r * 1.45)} 0 ${n(-r * 1.85)}C${n(r * 0.85)} ${n(-r * 1.45)} ${n(r * 0.95)} ${n(-r * 0.2)} 0 0Z`;
  return g(path(d, color, stroke(ln, Math.max(1.4, r * 0.18))) + path(`M0 ${n(-r * 0.2)}L0 ${n(-r * 1.45)}`, 'none', { ...stroke(lighten(color, 0.45), Math.max(1, r * 0.14)), opacity: 0.85 }), {
    transform: `translate(${n(x)} ${n(y)}) rotate(${n(rot)})`,
  });
}

/* ------------------------------------------------------------------ sky, sun, moon, stars */

const SKY: Record<Time, string> = { day: 'rnSky', sunset: 'rnSunset', night: 'rnNight' };

/** Full-picture sky for the time of day (night adds twinkling stars). */
export function jungleSky(o: { w?: number; h?: number; time?: Time; stars?: number; seed?: number } = {}): string {
  const w = o.w ?? 800;
  const h = o.h ?? 600;
  const time = o.time ?? 'day';
  let s = rect(-2, -2, w + 4, h + 4, 0, url(SKY[time]));
  if (time === 'night' && (o.stars ?? 26) > 0) s += stars(o.seed ?? 3, o.stars ?? 26, { x: 10, y: 10, w: w - 20, h: h * 0.42 });
  return s;
}

/** Scattered stars: a mix of twinkles and dots. */
export function stars(seed: number, count: number, box: { x: number; y: number; w: number; h: number }, color = '#FFF6C8'): string {
  const r = rng(seed + 3);
  return g(
    scatter(seed, count, box, 30)
      .map(([x, y], i) => (i % 3 === 0 ? sparkle(x, y, 5 + r() * 5, color) : circle(x, y, 1.6 + r() * 1.6, color, { opacity: 0.85 })))
      .join(''),
  );
}

/** Smiling sun centred on (x, y) with radius r (glow reaches ≈ 2.2·r). */
export function sun(x: number, y: number, r: number, mood: Mood | false = 'happy'): string {
  const rays = range(12)
    .map((i) => {
      const [ax, ay] = polar(x, y, r * 1.22, i * 30);
      const [bx, by] = polar(x, y, r * 1.48, i * 30);
      return `M${pt(ax, ay)}L${pt(bx, by)}`;
    })
    .join('');
  return g(
    circle(x, y, r * 2.2, url('rnSunGlow'), { opacity: 0.85 }) +
      path(rays, 'none', stroke('#FFD27A', r * 0.13)) +
      circle(x, y, r, url('rnSun'), stroke('#F2B65A', Math.max(2.5, r * 0.1))) +
      shine(x - r * 0.38, y - r * 0.4, r * 0.3, r * 0.18) +
      (mood ? face({ x, y: y - r * 0.08, s: r / 46, mood, blush: '#FF9F8F' }) : ''),
  );
}

/** Moon centred on (x, y): full (optionally with a sleepy face) or a crescent. */
export function moon(x: number, y: number, r: number, o: { full?: boolean; mood?: Mood | false } = {}): string {
  const halo = circle(x, y, r * 2.2, url('rnGlow'), { opacity: 0.5 });
  if (o.full) {
    return g(
      halo +
        circle(x, y, r, url('rnMoon'), stroke('#EBC77A', 3.5)) +
        circle(x - r * 0.34, y + r * 0.3, r * 0.14, '#F5DFA0', { opacity: 0.7 }) +
        circle(x + r * 0.36, y - r * 0.18, r * 0.1, '#F5DFA0', { opacity: 0.7 }) +
        shine(x - r * 0.4, y - r * 0.42, r * 0.28, r * 0.14) +
        (o.mood ? face({ x, y: y - r * 0.05, s: r / 48, mood: o.mood, blush: '#FFB0A0' }) : ''),
    );
  }
  const off = r * 0.62;
  const ri = r * 0.86;
  const cx2 = x + off;
  const cy2 = y - off * 0.35;
  const dx = cx2 - x;
  const dy = cy2 - y;
  const d = Math.hypot(dx, dy);
  const a = (r * r - ri * ri + d * d) / (2 * d);
  const h = Math.sqrt(Math.max(0, r * r - a * a));
  const px = x + (a * dx) / d;
  const py = y + (a * dy) / d;
  const ix1 = px + (h * dy) / d;
  const iy1 = py - (h * dx) / d;
  const ix2 = px - (h * dy) / d;
  const iy2 = py + (h * dx) / d;
  const dPath = `M${pt(ix1, iy1)}A${n(r)} ${n(r)} 0 1 0 ${pt(ix2, iy2)}A${n(ri)} ${n(ri)} 0 0 1 ${pt(ix1, iy1)}Z`;
  return g(halo + path(dPath, url('rnMoon'), stroke('#EBC77A', 3.5)) + shine(x - r * 0.5, y - r * 0.2, r * 0.12, r * 0.3, 20));
}

/* ------------------------------------------------------------------ layered backgrounds */

/** Layer colours for distant scenery: index 0 = farthest, 2 = nearest. */
export const LAYERS: Record<Time, { mountain: string; canopy: [string, string, string] }> = {
  day: { mountain: '#BCDCEB', canopy: ['#B5E2CB', '#97D6AE', '#7CC99A'] },
  sunset: { mountain: '#D8B8DA', canopy: ['#E0BFD6', '#C9B2D6', '#ADA9CF'] },
  night: { mountain: '#5D70B0', canopy: ['#5A75AE', '#4C68A2', '#425D96'] },
};

/** Misty distant mountains with soft rounded peaks and optional thread waterfalls. */
export function mountains(base: number, o: { w?: number; color?: string; seed?: number; height?: number; peaks?: number; time?: Time; falls?: number } = {}): string {
  const w = o.w ?? 800;
  const time = o.time ?? 'day';
  const color = o.color ?? LAYERS[time].mountain;
  const hh = o.height ?? 170;
  const k = Math.max(2, o.peaks ?? 4);
  const r = rng(o.seed ?? 4);
  const pts: Pt[] = [[-40, base + 10]];
  const peaks: Pt[] = [];
  for (let i = 0; i < k; i++) {
    const cx = ((i + 0.5) / k) * w + (r() - 0.5) * (w / k) * 0.4;
    const ph = hh * (0.62 + r() * 0.38);
    pts.push([cx - (w / k) * 0.42, base - ph * 0.42 + r() * 10]);
    pts.push([cx - (w / k) * 0.12, base - ph * 0.96]);
    pts.push([cx + (w / k) * 0.12, base - ph]);
    peaks.push([cx, base - ph]);
  }
  pts.push([w + 40, base - hh * 0.3]);
  pts.push([w + 40, base + 10]);
  let s = path(smooth(pts, false) + `L${w + 40} ${base + 400}H-40Z`, color);
  // soft light on the left flank of each peak
  for (const [cx, cy] of peaks) s += path(`M${pt(cx - 6, cy + 6)}Q${pt(cx - 40, cy + 50)} ${pt(cx - 70, cy + 120)}L${pt(cx - 30, cy + 120)}Q${pt(cx - 18, cy + 50)} ${pt(cx - 6, cy + 6)}Z`, lighten(color, 0.35), { opacity: 0.55 });
  const falls = Math.max(0, Math.min(k, o.falls ?? 0));
  for (let i = 0; i < falls; i++) {
    const [cx, cy] = peaks[i];
    const fx = cx + 14;
    s += path(`M${pt(fx, cy + 30)}Q${pt(fx + 4, cy + 80)} ${pt(fx - 2, base + 20)}`, 'none', { ...stroke(lighten(color, 0.75), 5), opacity: 0.95 });
  }
  return s;
}

/** A band of distant puffy treetops (no outlines), optionally with tall emergent trees. Fills down to `bottom`. */
export function farCanopy(
  base: number,
  o: { w?: number; color?: string; seed?: number; height?: number; size?: number; time?: Time; depth?: 0 | 1 | 2; emergents?: number; bottom?: number } = {},
): string {
  const w = o.w ?? 800;
  const time = o.time ?? 'day';
  const color = o.color ?? LAYERS[time].canopy[o.depth ?? 0];
  const hh = o.height ?? 60;
  const size = o.size ?? 40;
  const r = rng(o.seed ?? 6);
  const hi = lighten(color, time === 'night' ? 0.12 : 0.28);
  let s = '';
  // emergents behind the band
  const em = Math.max(0, o.emergents ?? 0);
  for (let i = 0; i < em; i++) {
    const ex = ((i + 0.5) / em) * w + (r() - 0.5) * (w / em) * 0.5;
    const eh = hh + size * (1.3 + r() * 0.9);
    const tw = Math.max(5, size * 0.16);
    s += path(`M${pt(ex - tw, base)}Q${pt(ex - tw * 0.4, base - eh * 0.5)} ${pt(ex - tw * 0.5, base - eh + 6)}L${pt(ex + tw * 0.5, base - eh + 6)}Q${pt(ex + tw * 0.4, base - eh * 0.5)} ${pt(ex + tw, base)}Z`, color);
    // a broad umbrella crown of soft puffs
    for (const [dx, dy, k] of [
      [-0.9, 0.12, 0.5],
      [0.9, 0.14, 0.48],
      [-0.4, -0.12, 0.62],
      [0.42, -0.1, 0.6],
      [0, -0.24, 0.6],
    ] as const)
      s += circle(ex + dx * size, base - eh + dy * size, k * size, color);
    s += ellipse(ex - size * 0.45, base - eh - size * 0.42, size * 0.38, size * 0.16, hi, { opacity: 0.6 });
  }
  let x = -size;
  const puffs: Array<[number, number, number]> = [];
  while (x < w + size) {
    const rr = size * (0.75 + r() * 0.5);
    puffs.push([x, base - hh + (r() - 0.5) * hh * 0.7 + rr * 0.3, rr]);
    x += rr * (1.05 + r() * 0.35);
  }
  s += rect(-10, base - hh + size * 0.3, w + 20, (o.bottom ?? 640) - (base - hh + size * 0.3), 0, color);
  s += puffs.map(([cx, cy, rr]) => circle(cx, cy, rr, color)).join('');
  s += puffs.map(([cx, cy, rr]) => ellipse(cx - rr * 0.3, cy - rr * 0.45, rr * 0.42, rr * 0.22, hi, { opacity: 0.55, transform: `rotate(-20 ${n(cx - rr * 0.3)} ${n(cy - rr * 0.45)})` })).join('');
  return s;
}

/** A soft horizontal band of mist centred on y. */
export function mist(y: number, o: { w?: number; h?: number; opacity?: number; seed?: number } = {}): string {
  const w = o.w ?? 800;
  const hh = o.h ?? 70;
  const r = rng(o.seed ?? 2);
  let s = rect(-10, y - hh / 2, w + 20, hh, 0, url('rnMist'));
  for (let i = 0; i < Math.round(w / 160); i++) s += ellipse(r() * w, y + (r() - 0.5) * hh * 0.3, 70 + r() * 60, hh * 0.22, '#FFFFFF', { opacity: 0.35 });
  return g(s, { opacity: o.opacity });
}

const GROUND: Record<Time, string> = { day: 'rnGround', sunset: 'rnGroundDusk', night: 'rnGroundNight' };
const GROUND_LINE: Record<Time, string> = { day: '#6FB87C', sunset: '#93A777', night: '#4A5F92' };

/** Grass tuft on (x, base). ≈ 52 wide × 36 tall at s = 1. */
export function grassTuft(x: number, base: number, s: number, o: { blades?: number; color?: string; flip?: boolean } = {}): string {
  const color = o.color ?? J.leafDeep;
  const ln = darken(color, 0.36);
  const k = Math.max(2, o.blades ?? 5);
  let a = '';
  for (let i = 0; i < k; i++) {
    const t = k === 1 ? 0.5 : i / (k - 1);
    const bx = (t - 0.5) * 26;
    const hh = 22 + Math.sin(t * Math.PI) * 14;
    const lean = (t - 0.5) * 26;
    a += path(`M${pt(bx - 4, 0)}Q${pt(bx - 2 + lean * 0.3, -hh * 0.6)} ${pt(bx + lean, -hh)}Q${pt(bx + 3 + lean * 0.4, -hh * 0.5)} ${pt(bx + 4, 0)}Z`, i % 2 ? color : lighten(color, 0.2), stroke(ln, 2.4));
  }
  return place(a, x, base, s, !!o.flip);
}

/** Forest floor from a wavy top edge around y down to the bottom, with grass tufts and leaf litter. */
export function forestFloor(
  y: number,
  o: { w?: number; h?: number; wave?: number; seed?: number; time?: Time; tufts?: boolean; dots?: boolean; trail?: { from: number; to: number } | false } = {},
): string {
  const w = o.w ?? 800;
  const h = o.h ?? 600;
  const seed = o.seed ?? 9;
  const time = o.time ?? 'day';
  const edge = wavyEdge(-10, w + 10, y, o.wave ?? 14, seed, Math.max(4, Math.round(w / 140)));
  let s = path(`${edge}V${h + 10}H-10Z`, url(GROUND[time]));
  if (o.trail) {
    const { from, to } = o.trail;
    const soil = time === 'night' ? '#8C93BE' : time === 'sunset' ? '#EBCB9E' : J.soil;
    s += path(`M${pt(from - 90, h + 10)}C${pt(from - 60, y + (h - y) * 0.5)} ${pt(to - 30, y + 30)} ${pt(to - 14, y + 4)}L${pt(to + 14, y + 4)}C${pt(to + 30, y + 30)} ${pt(from + 60, y + (h - y) * 0.5)} ${pt(from + 90, h + 10)}Z`, soil, { opacity: 0.9 });
    s += path(`M${pt(from - 40, h - 20)}q12 -4 24 0M${pt((from + to) / 2, y + (h - y) * 0.45)}q10 -4 20 0`, 'none', { ...stroke(darken(soil, 0.2), 3), opacity: 0.5 });
  }
  s += path(edge, 'none', { ...stroke(GROUND_LINE[time], 4), opacity: 0.85 });
  const r = rng(seed + 2);
  const line = GROUND_LINE[time];
  if (o.dots !== false) {
    for (let i = 0; i < Math.round(w / 26); i++) {
      const x = r() * w;
      const yy = y + 22 + r() * (h - y - 26);
      if (i % 4 === 0) s += leaflet(x, yy, 4 + r() * 2, -60 + r() * 120, time === 'night' ? '#7189B8' : lighten(J.leafDeep, 0.1));
      else s += circle(x, yy, 1.6 + r() * 1.6, i % 3 ? line : '#FFFFFF', { opacity: 0.55 });
    }
  }
  if (o.tufts !== false) {
    const tc = time === 'night' ? '#6A83B6' : time === 'sunset' ? '#9DBB84' : J.leafDeep;
    for (let i = 0; i < Math.round(w / 110); i++) s += grassTuft(40 + r() * (w - 80), y + 8 + r() * 6, 0.6 + r() * 0.3, { color: tc, flip: r() > 0.5 });
  }
  return s;
}

const RIVER: Record<Time, string> = { day: 'rnRiver', sunset: 'rnRiverDusk', night: 'rnRiverNight' };

/** A misty river band from y (top bank) to y + h, wavy banks, ripples and glints. */
export function river(y: number, h: number, o: { w?: number; seed?: number; time?: Time; ripples?: boolean; banks?: boolean } = {}): string {
  const w = o.w ?? 800;
  const seed = o.seed ?? 5;
  const time = o.time ?? 'day';
  const top = wavyEdge(-10, w + 10, y, 8, seed, Math.max(4, Math.round(w / 120)));
  const bottom = wavyEdge(w + 10, -10, y + h, 10, seed + 1, Math.max(4, Math.round(w / 120)));
  let s = path(`${top}L${pt(w + 10, y + h)}${bottom.replace(/^M[^Q]+/, '')}Z`, url(RIVER[time]));
  const bank = time === 'night' ? '#6F7FB4' : time === 'sunset' ? '#E2C29C' : J.soil;
  if (o.banks !== false) s += path(top, 'none', stroke(bank, 9)) + path(top, 'none', { ...stroke(darken(bank, 0.25), 3), opacity: 0.8 }) + path(bottom, 'none', { ...stroke('#FFFFFF', 4), opacity: 0.7 });
  if (o.ripples !== false) {
    const r = rng(seed + 9);
    for (let i = 0; i < Math.round(w / 70); i++) {
      const x = 10 + r() * (w - 20);
      const yy = y + 12 + r() * (h - 22);
      const len = 22 + r() * 30;
      s += path(`M${pt(x, yy)}q${n(len / 2)} -6 ${n(len)} 0`, 'none', { ...stroke('#FFFFFF', 3), opacity: time === 'night' ? 0.3 : 0.65 });
    }
  }
  return s;
}

/** An oval pond centred on (x, y) with an optional rim of stones or grass. */
export function pool(x: number, y: number, rx: number, ry: number, o: { time?: Time; rim?: 'stones' | 'grass' | false } = {}): string {
  const time = o.time ?? 'day';
  const fill = time === 'day' ? url('rnPool') : url(RIVER[time]);
  let s = '';
  if (o.rim === 'stones') {
    for (let i = 0; i < 16; i++) {
      const [sx, sy] = [x + Math.cos((i / 16) * Math.PI * 2) * rx * 1.02, y + Math.sin((i / 16) * Math.PI * 2) * ry * 1.05];
      s += ellipse(sx, sy, 15, 10, J.stone, stroke(J.stoneLine, 2.6));
    }
  }
  if (o.rim === 'grass') s += ellipse(x, y + 3, rx + 10, ry + 7, J.leafDeep, stroke(J.leafLine, 3));
  s += ellipse(x, y, rx, ry, fill, stroke(time === 'night' ? '#3E5290' : J.waterLine, 3.5));
  s += path(`M${pt(x - rx * 0.6, y - ry * 0.3)}q${n(rx * 0.25)} -6 ${n(rx * 0.5)} 0M${pt(x + rx * 0.05, y + ry * 0.35)}q${n(rx * 0.2)} -5 ${n(rx * 0.4)} 0`, 'none', { ...stroke('#FFFFFF', 3), opacity: 0.7 });
  return s;
}

/* ------------------------------------------------------------------ leaves */

export type LeafKind = 'heart' | 'monstera' | 'long';

export interface LeafOpts {
  /** 'heart' (philodendron), 'monstera' (slits + holes) or 'long' (banana-like paddle). */
  kind?: LeafKind;
  color?: string;
  /** Degrees clockwise; 0 points straight up. */
  rot?: number;
  flip?: boolean;
  /** Stem length before the blade starts. */
  stem?: number;
  /** Monstera: slits per side (1–4, default 3). */
  slits?: number;
  /** Monstera: little holes near the midrib (default true). */
  holes?: boolean;
  /** Long leaf: wind tears along the edges. */
  tears?: boolean;
}

/**
 * One giant jungle leaf growing from its stem base (x, y), pointing up (`rot` turns it).
 * heart/monstera ≈ 100 wide × 137 tall at s = 1 (with the default stem 26); long ≈ 68 wide × 196 tall.
 */
export function bigLeaf(x: number, y: number, s: number, o: LeafOpts = {}): string {
  const kind = o.kind ?? 'heart';
  const color = o.color ?? J.leaf;
  const ln = darken(color, 0.42);
  const light = lighten(color, 0.2);
  const vein = darken(color, 0.16);
  const sl = o.stem ?? 26;
  let a = path(`M0 0L0 ${-sl - 4}`, 'none', stroke(ln, 7)) + path(`M0 0L0 ${-sl - 4}`, 'none', stroke(darken(color, 0.06), 3.5));
  if (kind === 'long') {
    const H = 170 + sl;
    const W = 38;
    const outline = `M0 ${-sl}C${-W * 1.25} ${-sl - 26} ${-W * 1.15} ${-H + 50} 0 ${-H}C${W * 1.15} ${-H + 50} ${W * 1.25} ${-sl - 26} 0 ${-sl}Z`;
    // the left edge as a function of u (0 = base, 1 = tip); the right edge mirrors it
    const edge = (u: number): Pt => {
      const v = 1 - u;
      return [3 * v * v * u * (-W * 1.25) + 3 * v * u * u * (-W * 1.15), v * v * v * -sl + 3 * v * v * u * (-sl - 26) + 3 * v * u * u * (-H + 50) + u * u * u * -H];
    };
    a += path(outline, color);
    a += path(`M0 ${-sl}C${-W * 1.25} ${-sl - 26} ${-W * 1.15} ${-H + 50} 0 ${-H}Z`, light);
    let veins = '';
    for (let i = 1; i <= 7; i++) {
      const [ex, ey] = edge(0.1 + i * 0.11);
      const my = ey + 14;
      veins += `M0 ${n(my)}Q${pt(ex * 0.5, my - 2)} ${pt(ex * 0.9, ey + 1)}M0 ${n(my)}Q${pt(-ex * 0.5, my - 2)} ${pt(-ex * 0.9, ey + 1)}`;
    }
    a += path(veins, 'none', { ...stroke(vein, 2.2), opacity: 0.7 });
    if (o.tears) {
      let tears = '';
      for (const [u, sd] of [
        [0.38, -1],
        [0.55, 1],
        [0.7, -1],
      ] as Array<[number, number]>) {
        const [ex, ey] = edge(u);
        tears += `M${pt(sd * -ex * 1.0, ey)}L${pt(sd * -ex * 0.35, ey + 8)}`;
      }
      a += path(tears, 'none', stroke(ln, 2.6));
    }
    a += path(outline, 'none', stroke(ln, 3.4));
    a += path(`M0 ${-sl}Q-3 ${-H * 0.55} 0 ${-H + 8}`, 'none', stroke(lighten(color, 0.5), 3.2));
    a += path(`M${-W * 0.55} ${-sl - 40}Q${-W * 0.75} ${-H * 0.5} ${-W * 0.4} ${-H + 60}`, 'none', { ...stroke('#FFFFFF', 3), opacity: 0.45 });
    return place(a, x, y, s, !!o.flip, o.rot ?? 0);
  }
  // heart & monstera share a polar outline around the leaf centre C
  const R = 62;
  const cy = -sl - R * 0.55;
  const rad = (t: number): number => R * (0.82 + 0.42 * Math.exp(-((t / 26) ** 2)) - 0.12 * (Math.abs(t) / 180) ** 2);
  const at = (t: number, rr = rad(t)): Pt => [Math.sin((t * Math.PI) / 180) * rr, cy - Math.cos((t * Math.PI) / 180) * rr];
  const mono = kind === 'monstera';
  const k = Math.max(1, Math.min(4, o.slits ?? 3));
  const slitAngles: number[] = [];
  if (mono) for (let i = 0; i < k; i++) slitAngles.push(k === 1 ? 90 : 38 + (i * 100) / (k - 1));
  const gap = 6;
  const side = (sign: 1 | -1): Pt[] => {
    // from the base lobe (|t| = 165) up to the tip (t = 0), cutting a V-slit at each slit angle
    const out: Pt[] = [];
    const qs = [...slitAngles].sort((p, q) => q - p);
    let qi = 0;
    for (let t = 165; t >= 0; t -= 5) {
      while (qi < qs.length && t <= qs[qi] + gap) {
        const q = qs[qi];
        out.push(at(sign * (q + gap)), at(sign * q, rad(q) * 0.48), at(sign * (q - gap)));
        qi++;
      }
      if (qs.some((q) => Math.abs(t - q) <= gap)) continue;
      out.push(at(sign * t));
    }
    return out;
  };
  const left = side(-1);
  const right = side(1);
  const notch: Pt = [0, -sl];
  const poly = (pts: Pt[]): string => pts.map((p, i) => `${i ? 'L' : 'M'}${pt(p[0], p[1])}`).join('');
  const outline = poly([notch, ...left, ...right.slice().reverse()]) + 'Z';
  let holesL = '';
  let holesR = '';
  const lobes = [0, ...slitAngles, 165];
  if (mono && o.holes !== false) {
    // one slot-shaped hole in each middle lobe, pointing outwards along the lobe
    for (let i = 1; i < lobes.length - 2; i++) {
      const mid = (lobes[i] + lobes[i + 1]) / 2;
      for (const sign of [-1, 1]) {
        const [x0, y0] = at(sign * mid, rad(mid) * 0.3);
        const [x1, y1] = at(sign * mid, rad(mid) * 0.52);
        const rot = (Math.atan2(y1 - y0, x1 - x0) * 180) / Math.PI;
        const hole = `M${pt(x0, y0)}A${n(Math.hypot(x1 - x0, y1 - y0) / 2)} 3.6 ${n(rot)} 1 0 ${pt(x1, y1)}A${n(Math.hypot(x1 - x0, y1 - y0) / 2)} 3.6 ${n(rot)} 1 0 ${pt(x0, y0)}Z`;
        if (sign < 0) holesL += hole;
        else holesR += hole;
      }
    }
  }
  const holes = holesL + holesR;
  a += path(outline + holes, color, { 'fill-rule': 'evenodd' });
  a += path(poly([notch, ...left, at(0)]) + 'Z' + holesL, light, { 'fill-rule': 'evenodd' });
  // veins
  const tip = at(0);
  let veins = '';
  const vs = mono ? lobes.slice(0, -1).map((q, i) => (q + lobes[i + 1]) / 2).filter((q) => q > 20) : [40, 80, 120, 150];
  for (const q of vs) {
    for (const sign of [-1, 1]) {
      const [ex, ey] = at(sign * q, rad(q) * 0.85);
      const my = cy + (ey - cy) * 0.15 - 10;
      veins += `M0 ${n(my)}Q${pt(ex * 0.45, (my + ey) / 2 - 6)} ${pt(ex, ey)}`;
    }
  }
  a += path(veins, 'none', { ...stroke(vein, 2.2), opacity: 0.75 });
  a += path(outline + holes, 'none', stroke(ln, 3.4));
  a += path(`M0 ${-sl}Q-4 ${n((cy - sl) / 2 - R * 0.3)} ${pt(tip[0], tip[1] + 10)}`, 'none', stroke(lighten(color, 0.5), 3.2));
  a += path(`M${pt(-R * 0.5, cy - R * 0.1)}Q${pt(-R * 0.55, cy - R * 0.7)} ${pt(-R * 0.14, cy - R * 1.02)}`, 'none', { ...stroke('#FFFFFF', 3), opacity: 0.4 });
  return place(a, x, y, s, !!o.flip, o.rot ?? 0);
}

/** A potted or wild monstera clump on (x, base). `leaves` 1–7. ≈ 265 wide × 180 tall at s = 1 (5 leaves; the side leaves droop ≈ 35 below the ground point). With a pot ≈ 225 tall. */
export function monstera(x: number, base: number, s: number, o: { leaves?: number; color?: string; holes?: boolean; flip?: boolean; pot?: string | false } = {}): string {
  const color = o.color ?? J.leafDeep;
  const k = Math.max(1, Math.min(7, o.leaves ?? 5));
  const slots: Array<[number, number, number]> = [
    [-6, 1, 64],
    [-46, 0.88, 46],
    [42, 0.9, 50],
    [-78, 0.74, 26],
    [74, 0.76, 30],
    [18, 0.7, 22],
    [-26, 0.66, 16],
  ];
  const y0 = o.pot ? -44 : 0;
  let a = jshadow(0, 0, o.pot ? 44 : 70, 8);
  for (const [rot, k2, stem] of slots.slice(0, k)) a += g(bigLeaf(0, y0, k2, { kind: 'monstera', color: k2 < 0.8 ? lighten(color, 0.1) : color, rot, stem: stem / k2, holes: o.holes, slits: 3 }));
  if (o.pot) {
    const pc = o.pot;
    const pl = darken(pc, 0.34);
    a += path('M-40 -48L-32 0H32L40 -48Z', pc, stroke(pl, 4)) + rect(-46, -56, 92, 14, 6, lighten(pc, 0.2), stroke(pl, 3.5));
    a += path('M-30 -30H30', 'none', { ...stroke(lighten(pc, 0.4), 4), opacity: 0.8 }) + shine(-24, -40, 5, 9, 10, 0.4);
  }
  return place(a, x, base, s, !!o.flip);
}

/** A leafy fern on (x, base). `fronds` 3–9. ≈ 160 wide × 105 tall at s = 1. */
export function fern(x: number, base: number, s: number, o: { fronds?: number; color?: string; flip?: boolean } = {}): string {
  const color = o.color ?? J.leaf;
  const ln = darken(color, 0.4);
  const k = Math.max(3, Math.min(9, o.fronds ?? 7));
  let a = jshadow(0, 0, 60, 7);
  const order = range(k).sort((i, j) => Math.abs(j - (k - 1) / 2) - Math.abs(i - (k - 1) / 2));
  for (const i of order) {
    const t = k === 1 ? 0.5 : i / (k - 1);
    const ang = -72 + t * 144;
    const len = 104 - Math.abs(t - 0.5) * 44;
    const pts: Pt[] = [];
    // each frond arcs out and droops a little at the tip (never below the ground)
    let px0 = 0;
    let py0 = 0;
    pts.push([0, 0]);
    for (let j = 1; j <= 8; j++) {
      const u = j / 8;
      const a2 = ((ang + Math.sign(ang) * 34 * u * u) * Math.PI) / 180;
      px0 += Math.sin(a2) * (len / 8);
      py0 = Math.min(-4, py0 - Math.cos(a2) * (len / 8));
      pts.push([px0, py0]);
    }
    const fc = Math.abs(t - 0.5) < 0.2 ? color : darken(color, 0.06);
    let leaves = '';
    for (let j = 1; j < 8; j++) {
      const [px, py] = pts[j];
      const [nx, ny] = pts[j + 1];
      const dir = (Math.atan2(ny - py, nx - px) * 180) / Math.PI;
      const ls = 15 * (1 - j / 11);
      for (const sd of [-1, 1]) {
        const la = dir + sd * 58;
        const [lx, ly] = polar(px, py, ls * 0.75, la);
        leaves += ellipse(lx, ly, ls, ls * 0.5, j % 2 ? fc : lighten(fc, 0.12), { ...stroke(ln, 2), transform: `rotate(${n(la)} ${n(lx)} ${n(ly)})` });
      }
    }
    a += leaves + path(smooth(pts, false), 'none', stroke(ln, 4.5)) + path(smooth(pts, false), 'none', stroke(lighten(color, 0.3), 2));
  }
  return place(a, x, base, s, !!o.flip);
}

/** A fan of big leaves from one point (great for framing corners). Angles in degrees, 0 = up. */
export function leafFan(x: number, y: number, s: number, o: { from?: number; to?: number; count?: number; colors?: string[]; kinds?: LeafKind[]; seed?: number } = {}): string {
  const k = Math.max(1, o.count ?? 5);
  const from = o.from ?? -60;
  const to = o.to ?? 60;
  const colors = o.colors ?? [J.leafDeep, J.leaf, J.teal];
  const kinds = o.kinds ?? ['monstera', 'long', 'heart'];
  const r = rng(o.seed ?? 3);
  let a = '';
  for (let i = 0; i < k; i++) {
    const t = k === 1 ? 0.5 : i / (k - 1);
    const kk = 0.85 + r() * 0.3;
    a += bigLeaf(0, 0, kk, { kind: kinds[i % kinds.length], color: colors[i % colors.length], rot: from + (to - from) * t, stem: 34, tears: i % 2 === 0, flip: i % 2 === 1 });
  }
  return place(a, x, y, s);
}

/** A band of big leaves hanging down from the top edge, with a few vines. */
export function leafCanopy(o: { w?: number; depth?: number; seed?: number; colors?: string[]; vines?: number; time?: Time } = {}): string {
  const w = o.w ?? 800;
  const r = rng(o.seed ?? 7);
  const night = o.time === 'night';
  const colors = o.colors ?? (night ? ['#4E73A6', '#5B86AE', '#44659A'] : [J.leafDeep, J.leaf, J.teal, '#6FCB8C']);
  const depth = o.depth ?? 90;
  let s = '';
  const vines = Math.max(0, o.vines ?? 3);
  for (let i = 0; i < vines; i++) {
    const vx = ((i + 0.5) / vines) * w + (r() - 0.5) * 60;
    s += vine(vx, -6, depth + 60 + r() * 120, { seed: i + 3, color: night ? '#5D88B0' : J.vine, flowers: night ? false : J.flowers[i % J.flowers.length] });
  }
  let x = -20;
  let i = 0;
  while (x < w + 40) {
    const kind: LeafKind = i % 3 === 0 ? 'monstera' : i % 3 === 1 ? 'long' : 'heart';
    const sc = (depth / 150) * (0.8 + r() * 0.45) * (kind === 'long' ? 0.85 : 1);
    s += bigLeaf(x, -30, sc, { kind, color: colors[i % colors.length], rot: 180 + (r() - 0.5) * 70, stem: 30, flip: r() > 0.5 });
    x += 46 + r() * 40;
    i++;
  }
  return s;
}

/* ------------------------------------------------------------------ trees, vines, branches */

/** A hanging vine from (x, y) down `len`, with heart leaflets, optional flowers and a curly end. */
export function vine(x: number, y: number, len: number, o: { color?: string; leaves?: number; flowers?: string | false; sway?: number; seed?: number; curl?: boolean; thick?: number } = {}): string {
  const color = o.color ?? J.vine;
  const ln = darken(color, 0.42);
  const sway = o.sway ?? 10;
  const seed = o.seed ?? 1;
  const steps = 6;
  const pts: Pt[] = [];
  for (let i = 0; i <= steps; i++) pts.push([x + Math.sin(i * 1.1 + seed) * sway * (i / steps), y + (len * i) / steps]);
  const d = smooth(pts, false);
  const th = o.thick ?? 6;
  let s = path(d, 'none', stroke(ln, th + 4)) + path(d, 'none', stroke(color, th));
  const [ex, ey] = pts[steps];
  if (o.curl !== false) {
    const c = `M${pt(ex, ey)}c0 10 10 14 14 6c3 -6 -4 -10 -7 -5`;
    s += path(c, 'none', stroke(ln, th + 2)) + path(c, 'none', stroke(color, th - 2));
  }
  const count = o.leaves ?? Math.max(2, Math.round(len / 30));
  const r = rng(seed + 5);
  for (let i = 0; i < count; i++) {
    const t = (i + 0.6) / (count + 0.3);
    const idx = Math.min(steps - 1, Math.floor(t * steps));
    const f = t * steps - idx;
    const ax = pts[idx][0] + (pts[idx + 1][0] - pts[idx][0]) * f;
    const ay = pts[idx][1] + (pts[idx + 1][1] - pts[idx][1]) * f;
    const sd = i % 2 ? 1 : -1;
    s += leaflet(ax, ay, 8 + r() * 3, sd * (100 + r() * 30), i % 3 === 2 ? lighten(color, 0.15) : color);
    if (o.flowers && i % 3 === 1) s += blossom(ax - sd * 6, ay + 4, 5, o.flowers);
  }
  return s;
}

/** A drooping liana between two points; `sag` dips the middle. Use `sagPoint()` to hang things from it. */
export function liana(x0: number, y0: number, x1: number, y1: number, o: { sag?: number; color?: string; leaves?: number; thick?: number; flowers?: string | false } = {}): string {
  const color = o.color ?? '#B9CF7E';
  const ln = darken(color, 0.45);
  const sag = o.sag ?? 50;
  const th = o.thick ?? 9;
  const d = `M${pt(x0, y0)}Q${pt((x0 + x1) / 2, (y0 + y1) / 2 + sag * 2)} ${pt(x1, y1)}`;
  let s = path(d, 'none', stroke(ln, th + 5)) + path(d, 'none', stroke(color, th)) + path(d, 'none', { ...stroke(lighten(color, 0.4), th * 0.35), 'stroke-dasharray': `${n(th * 1.2)} ${n(th * 1.6)}`, opacity: 0.8 });
  const k = Math.max(0, o.leaves ?? 5);
  for (let i = 0; i < k; i++) {
    const t = (i + 0.5) / k;
    const [px, py] = sagPoint(x0, y0, x1, y1, t, sag);
    s += leaflet(px, py + 2, 9, 180 + (i % 2 ? 28 : -28), i % 2 ? J.vine : J.leafDeep);
    if (o.flowers && i % 2 === 0) s += blossom(px + 8, py + 10, 5, o.flowers);
  }
  return s;
}

/** Top-surface point of a `branch()` with the same arguments, at t (0 = thick end, 1 = thin end). */
export function branchPoint(x0: number, y0: number, x1: number, y1: number, t: number, o: { sag?: number; thick?: number } = {}): Pt {
  const th = o.thick ?? 26;
  const [px, py] = sagPoint(x0, y0, x1, y1, t, o.sag ?? 8);
  return [px, py - (th * (1 - t * 0.55)) / 2];
}

/** A thick tapered tree branch from (x0, y0) (thick end) to (x1, y1), with moss and a leafy tip. */
export function branch(x0: number, y0: number, x1: number, y1: number, o: { thick?: number; color?: string; leaves?: number; moss?: boolean; sag?: number; flowers?: string | false } = {}): string {
  const color = o.color ?? J.bark;
  const ln = J.barkLine;
  const th = o.thick ?? 26;
  const sag = o.sag ?? 8;
  const top: Pt[] = [];
  const bot: Pt[] = [];
  for (let i = 0; i <= 10; i++) {
    const t = i / 10;
    const [px, py] = sagPoint(x0, y0, x1, y1, t, sag);
    const ang = (sagAngle(x0, y0, x1, y1, t, sag) * Math.PI) / 180;
    const hw = (th * (1 - t * 0.55)) / 2;
    top.push([px + Math.sin(ang) * hw, py - Math.cos(ang) * hw]);
    bot.push([px - Math.sin(ang) * hw, py + Math.cos(ang) * hw]);
  }
  const d = smooth(top, false) + `L${pt(bot[10][0], bot[10][1])}` + smooth(bot.slice().reverse(), false).replace(/^M/, 'L') + 'Z';
  let s = path(d, color, stroke(ln, 4));
  s += path(smooth(bot.map(([bx, by]) => [bx, by - th * 0.18] as Pt), false), 'none', { ...stroke(darken(color, 0.2), th * 0.18), opacity: 0.5 });
  let bark = '';
  for (let i = 1; i < 9; i += 2) {
    const [px, py] = sagPoint(x0, y0, x1, y1, i / 10, sag);
    bark += `M${pt(px - 10, py - 2)}q8 -4 16 0`;
  }
  s += path(bark, 'none', { ...stroke(ln, 2.4), opacity: 0.55 });
  s += path(smooth(top.slice(0, 8).map(([tx, ty]) => [tx, ty + 4] as Pt), false), 'none', { ...stroke('#FFFFFF', 3), opacity: 0.35 });
  if (o.moss !== false) {
    for (const t of [0.12, 0.42]) {
      const [mx, my] = branchPoint(x0, y0, x1, y1, t, { sag, thick: th });
      s += path(`M${pt(mx - 22, my + 3)}Q${pt(mx - 18, my - 8)} ${pt(mx - 6, my - 6)}Q${pt(mx + 4, my - 12)} ${pt(mx + 14, my - 5)}Q${pt(mx + 24, my - 4)} ${pt(mx + 24, my + 3)}Q${pt(mx, my + 8)} ${pt(mx - 22, my + 3)}Z`, J.moss, stroke(J.mossDeep, 2.4));
    }
  }
  // leafy tip
  const k = Math.max(0, o.leaves ?? 5);
  const ang = sagAngle(x0, y0, x1, y1, 1, sag);
  for (let i = 0; i < k; i++) s += leaflet(x1, y1, 11 + (i % 2) * 3, ang + 90 - 70 + (i * 140) / Math.max(1, k - 1), i % 2 ? J.leafDeep : J.leaf);
  if (o.flowers) s += blossom(x1 + Math.cos((ang * Math.PI) / 180) * 6, y1 - 6, 7, o.flowers);
  return s;
}

export interface TreeOpts {
  /** Canopy width (default 0.7·h). */
  w?: number;
  trunk?: string;
  leaf?: string;
  /** Flared buttress roots. */
  buttress?: boolean;
  /** Number of vines hanging from the canopy. */
  vines?: number;
  /** Flower colour dotted over the canopy, or false. */
  flowers?: string | false;
  /** Fruit colour hanging under the canopy, or false. */
  fruit?: string | false;
  /** How many fruits (0–6). */
  fruits?: number;
  /** A round knot hole in the trunk. */
  hole?: boolean;
  seed?: number;
  flip?: boolean;
}

/** Centres (scene) of the fruits a jungleTree hangs, for count badges. Same arguments as jungleTree. */
export function treeFruitPoints(x: number, base: number, h: number, o: TreeOpts = {}): Pt[] {
  const w = o.w ?? h * 0.7;
  const count = Math.max(0, Math.min(6, o.fruits ?? 0));
  const slots: Pt[] = [
    [-0.3, 0.02],
    [0.22, 0.05],
    [-0.08, 0.08],
    [0.36, -0.02],
    [-0.42, -0.04],
    [0.06, 0.03],
  ];
  const fl = o.flip ? -1 : 1;
  const cyc = -h + w * 0.3 + w * 0.28;
  return slots.slice(0, count).map(([fx, fy]) => [x + fl * fx * w, base + cyc + fy * w + 14] as Pt);
}

/** A big rainforest tree on (x, base), `h` tall to the top of its canopy. */
export function jungleTree(x: number, base: number, h: number, o: TreeOpts = {}): string {
  const w = o.w ?? h * 0.7;
  const trunk = o.trunk ?? J.bark;
  const tl = J.barkLine;
  const leaf = o.leaf ?? J.leafDeep;
  const ll = darken(leaf, 0.42);
  const r = rng(o.seed ?? 4);
  const tw = Math.max(26, h * 0.09);
  const cyc = -h + w * 0.3;
  let a = jshadow(0, 0, w * 0.45, 10);
  // trunk with buttress roots
  const fl = o.buttress === false ? tw * 0.2 : tw * 1.1;
  const trunkD = `M${n(-tw / 2 - fl)} 0C${n(-tw / 2 - fl * 0.2)} -8 ${n(-tw / 2)} ${n(-h * 0.12)} ${n(-tw / 2)} ${n(-h * 0.3)}L${n(-tw * 0.4)} ${n(cyc + w * 0.2)}H${n(tw * 0.4)}L${n(tw / 2)} ${n(-h * 0.3)}C${n(tw / 2)} ${n(-h * 0.12)} ${n(tw / 2 + fl * 0.2)} -8 ${n(tw / 2 + fl)} 0Z`;
  a += path(trunkD, url('rnBark'), stroke(tl, 4));
  if (o.trunk) a += path(trunkD, trunk, { opacity: 0.6 });
  if (o.buttress !== false) a += path(`M${n(-tw * 0.2)} -2Q${n(-tw * 0.3)} ${n(-h * 0.08)} ${n(-tw * 0.22)} ${n(-h * 0.16)}M${n(tw * 0.25)} -2Q${n(tw * 0.32)} ${n(-h * 0.08)} ${n(tw * 0.2)} ${n(-h * 0.14)}`, 'none', { ...stroke(tl, 3), opacity: 0.6 });
  let bark = '';
  for (let i = 0; i < 6; i++) {
    const by = -h * 0.2 - r() * h * 0.45;
    const bx = (r() - 0.5) * tw * 0.6;
    bark += `M${pt(bx, by)}q-3 10 0 20`;
  }
  a += path(bark, 'none', { ...stroke(tl, 2.4), opacity: 0.5 });
  a += path(`M${n(-tw * 0.3)} ${n(-h * 0.1)}V${n(cyc + w * 0.3)}`, 'none', { ...stroke('#FFFFFF', 4), opacity: 0.3 });
  if (o.hole) a += ellipse(tw * 0.05, -h * 0.4, tw * 0.26, tw * 0.34, '#6E4A3A', stroke(tl, 3)) + path(`M${n(-tw * 0.2)} ${n(-h * 0.4 - tw * 0.2)}Q${n(tw * 0.05)} ${n(-h * 0.4 - tw * 0.48)} ${n(tw * 0.3)} ${n(-h * 0.4 - tw * 0.2)}`, 'none', { ...stroke(lighten(J.bark, 0.3), 3) });
  // canopy
  const circles: Array<[number, number, number]> = [];
  const cy = cyc + w * 0.06;
  const k = 8;
  for (let i = 0; i < k; i++) {
    const ang = (i / k) * Math.PI * 2 + r() * 0.3;
    const rr = w * (0.17 + r() * 0.06);
    circles.push([Math.cos(ang) * w * 0.32, cy + Math.sin(ang) * w * 0.17, rr]);
  }
  circles.push([0, cy - w * 0.05, w * 0.26]);
  const back = circles.map(([cx, cy2, rr]) => [cx * 1.04, cy2 + 10, rr] as [number, number, number]);
  a += back.map(([cx, cy2, rr]) => circle(cx, cy2, rr + 2, ll)).join('') + back.map(([cx, cy2, rr]) => circle(cx, cy2, rr - 2, darken(leaf, 0.12))).join('');
  const front = circles.map(([cx, cy2, rr]) => [cx * 0.92, cy2 - 4, rr * 0.92] as [number, number, number]);
  a += front.map(([cx, cy2, rr]) => circle(cx, cy2, rr + 2, ll)).join('') + front.map(([cx, cy2, rr]) => circle(cx, cy2, rr - 2, leaf)).join('');
  a += front.map(([cx, cy2, rr]) => ellipse(cx - rr * 0.3, cy2 - rr * 0.38, rr * 0.45, rr * 0.25, lighten(leaf, 0.3), { opacity: 0.7, transform: `rotate(-20 ${n(cx - rr * 0.3)} ${n(cy2 - rr * 0.38)})` })).join('');
  let marks = '';
  for (const [cx, cy2, rr] of front) marks += `M${pt(cx + rr * 0.1, cy2 + rr * 0.2)}q6 6 12 0`;
  a += path(marks, 'none', { ...stroke(ll, 2.4), opacity: 0.5 });
  if (o.flowers) {
    for (const [cx, cy2, rr] of front.slice(0, 7)) a += blossom(cx + rr * 0.25, cy2 + rr * 0.05, Math.max(5, w * 0.022), o.flowers);
  }
  const vines = Math.max(0, o.vines ?? 2);
  for (let i = 0; i < vines; i++) {
    const vx = (-0.36 + (0.72 * (i + 0.5)) / vines) * w;
    a += vine(vx, cy + w * 0.14, h * (0.22 + r() * 0.16), { seed: i + (o.seed ?? 4), leaves: 4 });
  }
  if (o.fruit) {
    const pts = treeFruitPoints(0, 0, h, { ...o, flip: false });
    for (const [fx, fy] of pts) a += path(`M${pt(fx, fy - 18)}V${n(fy - 8)}`, 'none', stroke(ll, 3)) + circle(fx, fy, Math.max(9, w * 0.035), o.fruit, stroke(darken(o.fruit, 0.32), 3)) + circle(fx - 3, fy - 3, 2.6, '#FFFFFF', { opacity: 0.8 });
  }
  return place(a, x, base, 1, !!o.flip);
}

/** A banana plant on (x, base) with paddle leaves and (optionally) a hanging bunch. ≈ 270 wide × 295 tall at s = 1. */
export function bananaPlant(x: number, base: number, s: number, o: { leaves?: number; bunch?: boolean; bananas?: number; banana?: string; bud?: boolean; color?: string; flip?: boolean } = {}): string {
  const color = o.color ?? J.leaf;
  const k = Math.max(2, Math.min(7, o.leaves ?? 5));
  let a = jshadow(0, 0, 40, 7);
  const angs = [-58, 48, -24, 22, -84, 78, 0];
  for (let i = 0; i < k; i++) a += bigLeaf(0, -150, 0.78, { kind: 'long', color: i % 2 ? color : darken(color, 0.06), rot: angs[i], stem: 16, tears: true, flip: i % 2 === 1 });
  // pseudostem
  const st = '#D3EBA6';
  a += path('M-16 0C-14 -60 -12 -110 -9 -156H9C12 -110 14 -60 16 0Z', st, stroke(darken(st, 0.42), 4));
  a += path('M-8 -10Q-6 -80 -4 -150M6 -20Q6 -90 4 -140', 'none', { ...stroke(darken(st, 0.25), 2.6), opacity: 0.6 });
  a += path('M-10 -40Q-9 -90 -7 -140', 'none', { ...stroke('#FFFFFF', 3), opacity: 0.4 });
  if (o.bunch !== false) {
    a += path('M6 -150Q40 -150 48 -110', 'none', stroke(darken(st, 0.42), 8)) + path('M6 -150Q40 -150 48 -110', 'none', stroke(st, 4));
    a += bananaBunch(48, -112, 0.8, { count: o.bananas ?? 5, color: o.banana });
    if (o.bud !== false) a += path('M48 -70V-58', 'none', stroke(darken(st, 0.42), 4)) + path('M48 -58C36 -50 38 -30 48 -24C58 -30 60 -50 48 -58Z', '#C98FD8', stroke(darken('#C98FD8', 0.36), 3)) + path('M44 -50Q46 -38 48 -30', 'none', { ...stroke('#FFFFFF', 2.4), opacity: 0.5 });
  }
  return place(a, x, base, s, !!o.flip);
}

/** A cacao tree on (x, base) with pods growing straight from the trunk. ≈ 270 wide × 285 tall at s = 1. */
export function cacaoTree(x: number, base: number, s: number, o: { pods?: number; podColors?: string[]; leaf?: string; flip?: boolean } = {}): string {
  const leaf = o.leaf ?? J.leafDeep;
  const ll = darken(leaf, 0.42);
  let a = jshadow(0, 0, 50, 8);
  // long leaves poking out of the crown, then the crown itself
  for (const [lx, ly, rot] of [
    [-70, -150, -100],
    [72, -156, 100],
    [-56, -196, -50],
    [58, -200, 48],
    [0, -222, 4],
  ] as Array<[number, number, number]>)
    a += bigLeaf(lx, ly, 0.36, { kind: 'long', color: J.leaf, rot, stem: 4 });
  const crown: Array<[number, number, number]> = [
    [-48, -160, 34],
    [48, -162, 34],
    [-22, -188, 38],
    [24, -190, 36],
    [0, -160, 40],
  ];
  a += puffOutline(crown, leaf, ll);
  a += crown.map(([cx, cy, r]) => ellipse(cx - r * 0.3, cy - r * 0.38, r * 0.42, r * 0.24, lighten(leaf, 0.3), { opacity: 0.7, transform: `rotate(-20 ${n(cx - r * 0.3)} ${n(cy - r * 0.38)})` })).join('');
  a += path('M-30 -150q6 6 12 0M14 -178q6 6 12 0M-8 -196q6 6 12 0', 'none', { ...stroke(ll, 2.4), opacity: 0.5 });
  a += path('M-16 0C-14 -40 -12 -100 -10 -150H10C12 -100 14 -40 16 0Z', url('rnBark'), stroke(J.barkLine, 4));
  a += path('M-4 -128Q-24 -138 -38 -148M4 -118Q24 -130 40 -146', 'none', stroke(J.barkLine, 12)) + path('M-4 -128Q-24 -138 -38 -148M4 -118Q24 -130 40 -146', 'none', stroke(J.bark, 6));
  a += path('M-6 -20Q-4 -70 -6 -120', 'none', { ...stroke('#FFFFFF', 3), opacity: 0.35 });
  const pods = Math.max(0, Math.min(6, o.pods ?? 4));
  const colors = o.podColors ?? [J.cacao, '#FFD27A', J.coral, '#C9E88C'];
  CACAO_POD_SLOTS.slice(0, pods).forEach(([px, py, rot], i) => (a += cacaoPod(px, py, 0.62, { color: colors[i % colors.length], rot })));
  return place(a, x, base, s, !!o.flip);
}

/** Local pod centres + tilt on a cacaoTree (before placing). */
export const CACAO_POD_SLOTS: Array<[number, number, number]> = [
  [-24, -60, -20],
  [24, -84, 16],
  [-22, -112, -14],
  [26, -36, 22],
  [-40, -142, -40],
  [44, -134, 36],
];

/** Scene centres of the pods on a cacaoTree, for count badges. */
export const cacaoPodPoints = (x: number, base: number, s: number, pods: number, flip = false): Pt[] =>
  CACAO_POD_SLOTS.slice(0, pods).map(([px, py]) => [x + (flip ? -px : px) * s, base + py * s] as Pt);

/* ------------------------------------------------------------------ flowers & small plants */

/** An orchid spray on (x, base): broad leaves and an arching stem of blooms (1–5), arching to the right. ≈ 140 wide (x −56…+85) × 156 tall at s = 1. */
export function orchid(x: number, base: number, s: number, o: { color?: string; lip?: string; blooms?: number; flip?: boolean; leaves?: boolean } = {}): string {
  const color = o.color ?? J.orchid;
  const lip = o.lip ?? darken(color, 0.18);
  const ln = darken(color, 0.34);
  const k = Math.max(1, Math.min(5, o.blooms ?? 3));
  let a = '';
  if (o.leaves !== false) {
    a += path('M0 0C-30 -6 -54 -20 -56 -36C-36 -34 -12 -20 0 0Z', J.leafDeep, stroke(J.leafLine, 3)) + path('M0 0C26 -10 46 -30 44 -48C26 -40 6 -22 0 0Z', J.leaf, stroke(J.leafLine, 3));
    a += path('M-6 -4Q-30 -16 -48 -32M6 -6Q28 -24 40 -42', 'none', { ...stroke(lighten(J.leaf, 0.4), 2), opacity: 0.8 });
  }
  const stem: Pt[] = [
    [0, -4],
    [-6, -60],
    [10, -112],
    [44, -138],
    [70, -130],
  ];
  a += path(smooth(stem, false), 'none', stroke(J.leafLine, 4.5)) + path(smooth(stem, false), 'none', stroke('#9ACF7E', 2));
  const spots: Pt[] = [
    [8, -112],
    [34, -134],
    [62, -132],
    [-4, -86],
    [74, -118],
  ];
  const bloom = (bx: number, by: number, sc: number): string => {
    let b = '';
    for (const ang of [-90, 150, 30]) {
      const [px, py] = polar(bx, by, 11 * sc, ang);
      b += ellipse(px, py, 11 * sc, 5.5 * sc, lighten(color, 0.25), { ...stroke(ln, 2), transform: `rotate(${ang} ${n(px)} ${n(py)})` });
    }
    for (const ang of [-155, -25]) {
      const [px, py] = polar(bx, by, 10 * sc, ang);
      b += ellipse(px, py, 11 * sc, 8.5 * sc, color, { ...stroke(ln, 2), transform: `rotate(${ang} ${n(px)} ${n(py)})` });
    }
    b += path(`M${pt(bx - 7 * sc, by + 2 * sc)}Q${pt(bx, by + 16 * sc)} ${pt(bx + 7 * sc, by + 2 * sc)}Q${pt(bx, by + 6 * sc)} ${pt(bx - 7 * sc, by + 2 * sc)}Z`, lip, stroke(darken(lip, 0.3), 2));
    b += circle(bx, by, 3.2 * sc, J.lemon, stroke(darken(J.lemon, 0.3), 1.4));
    return b;
  };
  spots.slice(0, k).forEach(([bx, by], i) => (a += bloom(bx, by, i === 0 ? 1.1 : 1)));
  if (k < 5) a += circle(stem[4][0], stem[4][1], 4.4, lighten(color, 0.3), stroke(ln, 1.8));
  return place(a, x, base, s, !!o.flip);
}

/** A bromeliad rosette on (x, base) with a bright centre and a flower spike. ≈ 110 wide × 108 tall at s = 1. */
export function bromeliad(x: number, base: number, s: number, o: { color?: string; flower?: string; spike?: boolean; stripes?: boolean; flip?: boolean } = {}): string {
  const color = o.color ?? '#9EDB8E';
  const ln = darken(color, 0.42);
  const fl = o.flower ?? J.coral;
  const fln = darken(fl, 0.32);
  let a = jshadow(0, 0, 48, 7);
  const leafD = (ang: number, len: number): string => {
    const [ex, ey] = polar(0, -6, len, ang);
    const [c1x, c1y] = polar(0, -6, len * 0.6, ang - 18);
    const [c2x, c2y] = polar(0, -6, len * 0.6, ang + 18);
    return `M-6 -4Q${pt(c1x, c1y)} ${pt(ex, ey + 6)}Q${pt(c2x, c2y)} 6 -4Z`;
  };
  const back = [-150, -120, -60, -30];
  const front = [-170, -10, -140, -40];
  for (const ang of back) a += path(leafD(ang, 64), darken(color, 0.06), stroke(ln, 3));
  if (o.spike !== false) {
    a += path('M0 -40V-96', 'none', stroke(fln, 8)) + path('M0 -40V-96', 'none', stroke(fl, 4));
    for (let i = 0; i < 4; i++) {
      const yy = -60 - i * 12;
      const sd = i % 2 ? 1 : -1;
      a += path(`M0 ${yy + 4}Q${sd * 18} ${yy} ${sd * 16} ${yy - 12}Q${sd * 6} ${yy - 6} 0 ${yy + 4}Z`, i === 3 ? J.lemon : fl, stroke(fln, 2.4));
    }
  }
  for (const ang of [-110, -70]) a += path(leafD(ang, 46), fl, stroke(fln, 3));
  for (const ang of front) a += path(leafD(ang, 56), color, stroke(ln, 3));
  if (o.stripes) for (const ang of front) {
    const [mx, my] = polar(0, -6, 34, ang);
    const [m2x, m2y] = polar(0, -6, 22, ang);
    a += path(`M${pt(m2x - 4, m2y)}L${pt(m2x + 4, m2y)}M${pt(mx - 3, my)}L${pt(mx + 3, my)}`, 'none', { ...stroke(lighten(color, 0.55), 3) });
  }
  a += shine(-26, -24, 8, 3, -20, 0.4);
  return place(a, x, base, s, !!o.flip);
}

/** Heliconia ("lobster claw") on (x, base): zig-zag bracts up a stem with paddle leaves. `bracts` 1–8. ≈ 195 wide × 170 tall at s = 1 with 5 bracts (+20 tall per extra bract). */
export function heliconia(x: number, base: number, s: number, o: { bracts?: number; color?: string; tip?: string; leaves?: boolean; flip?: boolean } = {}): string {
  const color = o.color ?? J.coral;
  const tip = o.tip ?? J.lemon;
  const ln = darken(color, 0.34);
  const k = Math.max(1, Math.min(8, o.bracts ?? 5));
  let a = jshadow(0, 0, 36, 6);
  if (o.leaves !== false) a += bigLeaf(-6, 0, 0.82, { kind: 'long', color: J.leafDeep, rot: -26, stem: 40, tears: true }) + bigLeaf(6, 0, 0.74, { kind: 'long', color: J.leaf, rot: 24, stem: 30, flip: true });
  const top = -64 - k * 20;
  a += path(`M0 0V${top}`, 'none', stroke(J.leafLine, 8)) + path(`M0 0V${top}`, 'none', stroke('#A6D88A', 4));
  for (let i = 0; i < k; i++) {
    const yy = -64 - i * 20;
    const sd = i % 2 ? 1 : -1;
    const len = 40 - i * 2.4;
    const d = `M0 ${yy}C${sd * 10} ${yy + 12} ${sd * len * 0.8} ${yy + 6} ${sd * len} ${yy - 18}C${sd * len * 0.6} ${yy - 8} ${sd * 10} ${yy - 8} 0 ${yy - 6}Z`;
    a += path(d, color, stroke(ln, 3));
    a += path(`M${sd * len * 0.72} ${yy - 6}L${sd * len} ${yy - 18}L${sd * len * 0.8} ${yy - 4}`, tip, stroke(darken(tip, 0.3), 2));
    a += path(`M${sd * 6} ${yy + 2}Q${sd * len * 0.5} ${yy + 4} ${sd * len * 0.82} ${yy - 10}`, 'none', { ...stroke(lighten(color, 0.4), 2.4), opacity: 0.8 });
  }
  return place(a, x, base, s, !!o.flip);
}

/** Water lily flower centred on (x, y). ≈ 50 wide at s = 1. */
export function waterLily(x: number, y: number, s: number, color: string = J.orchid): string {
  const ln = darken(color, 0.3);
  let a = '';
  for (const ang of [-160, -20, -130, -50, -90]) {
    const [px, py] = polar(0, 0, 12, ang);
    a += path(`M0 2Q${pt(px * 1.6 - 6, py * 1.4)} ${pt(px * 2, py * 1.6)}Q${pt(px * 1.6 + 6, py * 1.4)} 0 2Z`, ang === -90 ? lighten(color, 0.3) : color, stroke(ln, 2.2));
  }
  a += ellipse(0, -2, 7, 4, J.lemon, stroke(darken(J.lemon, 0.3), 1.8));
  return place(a, x, y, s);
}

/** Giant lily pad centred on (x, y) floating on water; r = half-width. `rim` gives the upturned edge of a giant water lily. */
export function lilyPad(x: number, y: number, r: number, o: { color?: string; rim?: boolean; flower?: string | false; notch?: number } = {}): string {
  const color = o.color ?? '#8FD89A';
  const ln = darken(color, 0.42);
  const ry = r * 0.38;
  const notchA = o.notch ?? 70;
  const [nx, ny] = [Math.cos((notchA * Math.PI) / 180) * r, Math.sin((notchA * Math.PI) / 180) * ry];
  const [nx2, ny2] = [Math.cos(((notchA + 22) * Math.PI) / 180) * r, Math.sin(((notchA + 22) * Math.PI) / 180) * ry];
  let a = ellipse(0, 4, r * 1.04, ry * 1.1, '#FFFFFF', { opacity: 0.35 });
  if (o.rim) {
    a += ellipse(0, 0, r, ry, darken(color, 0.12), stroke(ln, 3.5));
    a += ellipse(0, -ry * 0.18, r * 0.9, ry * 0.8, color, stroke(ln, 2.4));
    a += ellipse(0, -ry * 0.18, r * 0.9, ry * 0.8, 'none', { ...stroke(lighten(color, 0.4), 2), 'stroke-dasharray': '2 10', opacity: 0.8 });
  } else {
    a += path(`M0 0L${pt(nx, ny)}A${n(r)} ${n(ry)} 0 1 0 ${pt(nx2, ny2)}Z`, color, stroke(ln, 3.4));
  }
  let veins = '';
  for (let i = 0; i < 8; i++) {
    const ang = notchA + 40 + i * 37;
    const k = o.rim ? 0.82 : 0.9;
    veins += `M0 0L${pt(Math.cos((ang * Math.PI) / 180) * r * k, Math.sin((ang * Math.PI) / 180) * ry * k - (o.rim ? ry * 0.18 : 0))}`;
  }
  a += path(veins, 'none', { ...stroke(lighten(color, 0.35), 2), opacity: 0.8 });
  a += ellipse(-r * 0.4, -ry * 0.35, r * 0.22, ry * 0.18, '#FFFFFF', { opacity: 0.35 });
  if (o.flower) a += waterLily(r * 0.3, -ry * 0.2, Math.max(0.5, r / 70), o.flower);
  return place(a, x, y, 1);
}

/** A cluster of 1–3 toadstool mushrooms on (x, base). ≈ 60 wide × 50 tall at s = 1. */
export function mushrooms(x: number, base: number, s: number, o: { count?: number; color?: string; spots?: boolean; flip?: boolean } = {}): string {
  const color = o.color ?? J.coral;
  const ln = darken(color, 0.34);
  const k = Math.max(1, Math.min(3, o.count ?? 2));
  const slots: Array<[number, number]> = [
    [0, 1],
    [22, 0.7],
    [-20, 0.6],
  ];
  let a = jshadow(0, 0, 32, 5);
  for (const [mx, sc] of slots.slice(0, k).reverse()) {
    const hh = 34 * sc;
    const cw = 22 * sc;
    a += path(`M${mx - 5 * sc} 0Q${mx - 6 * sc} ${-hh * 0.5} ${mx - 4 * sc} ${-hh}H${mx + 4 * sc}Q${mx + 6 * sc} ${-hh * 0.5} ${mx + 5 * sc} 0Z`, '#FFF6E8', stroke('#C9B39A', 2.4));
    a += path(`M${mx - cw} ${-hh + 4}C${mx - cw} ${-hh - cw * 1.1} ${mx + cw} ${-hh - cw * 1.1} ${mx + cw} ${-hh + 4}Q${mx} ${-hh + 10} ${mx - cw} ${-hh + 4}Z`, color, stroke(ln, 2.8));
    if (o.spots !== false) a += circle(mx - cw * 0.4, -hh - cw * 0.35, cw * 0.16, '#FFFFFF') + circle(mx + cw * 0.3, -hh - cw * 0.5, cw * 0.13, '#FFFFFF') + circle(mx + cw * 0.55, -hh - cw * 0.05, cw * 0.1, '#FFFFFF');
  }
  return place(a, x, base, s, !!o.flip);
}

/* ------------------------------------------------------------------ water features */

/** A waterfall pouring off a mossy cliff into a pool; (x, base) is the foot of the fall, w its width, h its drop. Cliff reaches ≈ 1.5·w each side. */
export function waterfall(x: number, base: number, w: number, h: number, o: { time?: Time; mist?: boolean; pool?: boolean; rainbow?: boolean; twin?: boolean; cliff?: string; plants?: boolean } = {}): string {
  const time = o.time ?? 'day';
  const rock = o.cliff ?? (time === 'night' ? '#7C86C2' : time === 'sunset' ? '#E0C6E2' : J.stone);
  const rl = darken(rock, 0.42);
  const top = base - h;
  const hw = w / 2;
  let s = '';
  // cliff
  const cw = Math.max(w * 1.5, 90);
  s += path(smooth([
    [x - cw - 30, base + 10],
    [x - cw - 10, top + h * 0.35],
    [x - cw * 0.6, top - 16],
    [x, top - 26],
    [x + cw * 0.6, top - 14],
    [x + cw + 12, top + h * 0.3],
    [x + cw + 30, base + 10],
  ], false) + 'Z', rock, stroke(rl, 4));
  s += path(`M${pt(x - cw * 0.9, top + h * 0.3)}Q${pt(x - cw * 0.7, top + h * 0.5)} ${pt(x - cw * 0.85, top + h * 0.75)}M${pt(x + cw * 0.8, top + h * 0.2)}Q${pt(x + cw * 0.7, top + h * 0.45)} ${pt(x + cw * 0.9, top + h * 0.7)}M${pt(x - cw * 0.5, top + h * 0.6)}h-24M${pt(x + cw * 0.55, top + h * 0.55)}h22`, 'none', { ...stroke(rl, 3), opacity: 0.45 });
  s += path(`M${pt(x - cw * 0.85, top + 20)}Q${pt(x - cw * 0.9, top + h * 0.3)} ${pt(x - cw * 0.98, top + h * 0.55)}`, 'none', { ...stroke('#FFFFFF', 4), opacity: 0.35 });
  // moss cap
  const moss = time === 'night' ? '#5E86A8' : J.moss;
  s += path(`M${pt(x - cw * 0.66, top - 14)}Q${pt(x - cw * 0.3, top - 34)} ${pt(x, top - 28)}Q${pt(x + cw * 0.36, top - 34)} ${pt(x + cw * 0.66, top - 12)}Q${pt(x + cw * 0.5, top + 2)} ${pt(x + cw * 0.34, top - 4)}Q${pt(x + cw * 0.2, top + 10)} ${pt(x, top - 2)}Q${pt(x - cw * 0.25, top + 8)} ${pt(x - cw * 0.4, top - 2)}Q${pt(x - cw * 0.56, top + 4)} ${pt(x - cw * 0.66, top - 14)}Z`, moss, stroke(darken(moss, 0.36), 3));
  // falling water
  const fall = (fx: number, fw: number): string => {
    const fh = fw / 2;
    let f = path(`M${pt(fx - fh, top - 8)}Q${pt(fx - fh - 4, base - h * 0.5)} ${pt(fx - fh - 10, base)}H${n(fx + fh + 10)}Q${pt(fx + fh + 4, base - h * 0.5)} ${pt(fx + fh, top - 8)}Z`, time === 'night' ? '#BCD0F2' : url('rnFall'), stroke(time === 'night' ? '#7F96CC' : '#8FCBDC', 3));
    let streaks = '';
    for (let i = 0; i < 5; i++) {
      const sx = fx - fh * 0.75 + (i * fw * 0.75) / 4;
      streaks += `M${pt(sx, top + 6 + (i % 2) * 18)}V${n(base - 20 - (i % 3) * 16)}`;
    }
    f += path(streaks, 'none', { ...stroke('#FFFFFF', 3.4), 'stroke-dasharray': '26 12', opacity: 0.85 });
    f += path(`M${pt(fx - fh, top - 8)}Q${pt(fx, top - 16)} ${pt(fx + fh, top - 8)}`, 'none', stroke('#FFFFFF', 5));
    return f;
  };
  if (o.twin) s += fall(x - w * 0.34, w * 0.42) + fall(x + w * 0.34, w * 0.42);
  else s += fall(x, w);
  if (o.plants !== false && time !== 'night') {
    s += fern(x - cw * 0.62, top + 4, 0.42, { fronds: 5 }) + fern(x + cw * 0.66, top + 6, 0.38, { fronds: 5, color: J.leafDeep });
    s += vine(x - hw - 16, top - 6, h * 0.45, { seed: 2, leaves: 4, flowers: J.orchid, thick: 4 }) + vine(x + hw + 18, top - 6, h * 0.35, { seed: 5, leaves: 3, thick: 4 });
  }
  if (o.pool !== false) {
    const pr = Math.max(w * 1.25, 60);
    s += ellipse(x, base + 10, pr, 22, time === 'day' ? url('rnPool') : url(RIVER[time]), stroke(time === 'night' ? '#3E5290' : J.waterLine, 3.5));
    s += path(`M${pt(x - pr * 0.75, base + 12)}q14 -5 28 0M${pt(x + pr * 0.45, base + 16)}q12 -5 24 0`, 'none', { ...stroke('#FFFFFF', 3), opacity: 0.8 });
  }
  // foam at the foot
  for (const [fx, fy, fr] of [
    [-0.55, 0, 12],
    [-0.2, -4, 15],
    [0.2, -3, 14],
    [0.55, 1, 11],
    [0, 4, 12],
  ] as Array<[number, number, number]>)
    s += circle(x + fx * w, base + fy, fr * Math.max(0.7, w / 70), '#FFFFFF', stroke('#BFE6EE', 2.4));
  if (o.mist !== false) s += ellipse(x, base - 6, w * 1.1, 18, '#FFFFFF', { opacity: 0.45 }) + ellipse(x - w * 0.3, base - 20, w * 0.6, 12, '#FFFFFF', { opacity: 0.35 });
  if (o.rainbow) s += rainbow(x + w * 0.9, base + 4, Math.max(40, w * 0.9), Math.max(4, w * 0.07), P.rainbow, 0.7);
  return s;
}

/** A rounded river stone on (x, base), optional moss cap and flowers. */
export function rock(x: number, base: number, w: number, h: number, o: { color?: string; moss?: string | false; flowers?: string | false; flip?: boolean } = {}): string {
  const fill = o.color ?? url('rnStone');
  const ln = o.color ? darken(o.color, 0.42) : J.stoneLine;
  const hw = w / 2;
  const d = `M${n(-hw)} 0C${n(-hw - 4)} ${n(-h * 0.7)} ${n(-hw * 0.5)} ${n(-h)} ${n(-hw * 0.05)} ${n(-h)}C${n(hw * 0.45)} ${n(-h * 1.02)} ${n(hw + 4)} ${n(-h * 0.62)} ${n(hw)} 0Z`;
  let a = jshadow(0, 0, hw * 1.05, 7) + path(d, fill, stroke(ln, 4));
  if (o.moss !== false) {
    const m = o.moss ?? J.moss;
    a += path(`M${n(-hw * 0.72)} ${n(-h * 0.76)}C${n(-hw * 0.4)} ${n(-h * 1.06)} ${n(hw * 0.4)} ${n(-h * 1.06)} ${n(hw * 0.7)} ${n(-h * 0.74)}Q${n(hw * 0.4)} ${n(-h * 0.62)} ${n(hw * 0.15)} ${n(-h * 0.72)}Q${n(-hw * 0.1)} ${n(-h * 0.6)} ${n(-hw * 0.3)} ${n(-h * 0.72)}Q${n(-hw * 0.55)} ${n(-h * 0.64)} ${n(-hw * 0.72)} ${n(-h * 0.76)}Z`, m, stroke(darken(m, 0.34), 3));
  }
  if (o.flowers) a += blossom(-hw * 0.25, -h * 0.92, Math.max(5, w * 0.06), o.flowers) + blossom(hw * 0.3, -h * 0.88, Math.max(4, w * 0.05), o.flowers);
  a += shine(-hw * 0.45, -h * 0.55, w * 0.1, h * 0.08, -30, 0.5);
  return place(a, x, base, 1, !!o.flip);
}

/** Rings of ripples centred on (x, y) (e.g. where something splashes). */
export function ripples(x: number, y: number, s: number, rings = 2): string {
  let a = '';
  for (let i = 0; i < rings; i++) a += ellipse(0, 0, 26 + i * 18, 7 + i * 5, 'none', { ...stroke('#FFFFFF', 3), opacity: 0.85 - i * 0.2 });
  return place(a, x, y, s);
}

export interface BoatOpts {
  hull?: string;
  /** Painted band along the hull. */
  stripe?: string;
  /** Arched leaf/straw roof (colour) or false for an open boat. */
  roof?: string | false;
  /** Little pile of cargo at the bow. */
  cargo?: 'fruit' | 'flowers' | 'none';
  /** Pennant on a pole at the stern (colour) or false. */
  flag?: string | false;
  /** Lantern hanging under the roof: 'lit', 'unlit' or false. */
  lantern?: 'lit' | 'unlit' | false;
  /** A paddle resting over the side. */
  paddle?: boolean;
  flip?: boolean;
  /** Who rides in it: markup drawn with its ground point at local (0, -16) (e.g. a character placed there). */
  passenger?: string;
}

/** Little wooden river boat floating at its waterline (x, y), bow to the right. ≈ 245 wide × 132 tall above the waterline (with roof; 48 without) at s = 1. */
export function riverBoat(x: number, y: number, s: number, o: BoatOpts = {}): string {
  const hull = o.hull ?? J.wood;
  const hl = darken(hull, 0.4);
  const stripe = o.stripe ?? J.coral;
  const roof = o.roof === undefined ? J.straw : o.roof;
  let a = '';
  if (o.flag) a += path('M-96 -30V-106', 'none', stroke(J.woodLine, 5)) + path('M-96 -104L-62 -96L-96 -86Z', o.flag, stroke(darken(o.flag, 0.32), 2.6));
  if (roof) a += path('M-52 -26V-104M52 -26V-104', 'none', stroke(J.woodLine, 7)) + path('M-52 -26V-104M52 -26V-104', 'none', stroke(J.wood, 3));
  if (o.passenger) a += o.passenger;
  // hull
  const hullD = 'M-116 -46Q-104 -24 -70 -22H74Q106 -24 118 -48Q116 -14 84 8Q0 18 -82 8Q-114 -12 -116 -46Z';
  a += path(hullD, hull, stroke(hl, 4));
  a += path('M-104 -24Q-90 -10 -70 -8H74Q96 -10 108 -26', 'none', stroke(stripe, 7));
  a += path('M-96 -6Q-60 4 0 4Q60 4 96 -8', 'none', { ...stroke(hl, 2.4), opacity: 0.5 });
  a += path('M-70 -22H74', 'none', stroke(lighten(hull, 0.3), 5)) + path('M-116 -46Q-104 -24 -70 -22H74Q106 -24 118 -48', 'none', stroke(hl, 4));
  a += shine(-60, -14, 18, 4, -4, 0.45);
  if (roof) {
    const rl = darken(roof, 0.36);
    a += path('M52 -26V-104', 'none', stroke(J.woodLine, 7)) + path('M52 -26V-104', 'none', stroke(J.wood, 3));
    a += path('M-74 -96Q0 -146 74 -96Q70 -88 60 -92Q50 -84 40 -90Q30 -82 20 -88Q10 -80 0 -88Q-10 -80 -20 -88Q-30 -82 -40 -90Q-50 -84 -60 -92Q-70 -88 -74 -96Z', roof, stroke(rl, 3.6));
    a += path('M-56 -106Q0 -136 56 -106M-36 -122Q0 -138 36 -122', 'none', { ...stroke(rl, 2.4), opacity: 0.5 });
    a += path('M-50 -112Q-30 -128 -6 -132', 'none', { ...stroke('#FFFFFF', 3), opacity: 0.5 });
  }
  if (o.lantern) a += lantern(38, -92, 0.42, { lit: o.lantern === 'lit', cord: 12 });
  if (o.cargo === 'fruit') a += mangoFruit(84, -36, 11, { rot: -20 }) + passionFruit(100, -40, 9) + bananaBunch(70, -46, 0.38, { count: 3 });
  if (o.cargo === 'flowers') a += blossom(80, -36, 9, J.orchid) + blossom(98, -40, 8, J.lemon) + blossom(88, -48, 7, J.lilac);
  if (o.paddle) a += path('M-30 -60L-80 10', 'none', stroke(J.woodLine, 7)) + path('M-30 -60L-80 10', 'none', stroke(J.wood, 3.5)) + ellipse(-84, 16, 8, 18, J.wood, { ...stroke(J.woodLine, 3), transform: 'rotate(34 -84 16)' });
  // water lapping at the hull
  a += path('M-122 2Q-100 -4 -80 2T-40 2T0 2T40 2T80 2T122 2', 'none', stroke('#FFFFFF', 4)) + path('M-110 10H110', 'none', { ...stroke('#BFEFF0', 8), opacity: 0.6 });
  return place(a, x, y, s, !!o.flip);
}

/* ------------------------------------------------------------------ canopy village */

export interface TreehouseOpts {
  walls?: string;
  /** Thatched leafy roof colour. */
  roof?: string;
  /** Number of windows (0–3). */
  windows?: number;
  /** Warm light in the windows. */
  lit?: boolean;
  door?: string;
  /** Flag bunting along the roof edge (colours, one per flag) or false. */
  bunting?: string[] | false;
  /** Rope ladder hanging from the deck. */
  ladder?: boolean;
  /** Lantern hanging from the roof corner: 'lit', 'unlit' or false. */
  lantern?: 'lit' | 'unlit' | false;
  /** Pennant on the roof top (colour) or false. */
  flag?: string | false;
  /** Flower box under the first window (colour) or false. */
  flowerBox?: string | false;
  flip?: boolean;
}

/**
 * A treehouse hut on a wooden deck. (x, y) is the centre of the deck floor (characters stand there).
 * ≈ 228 wide; hut + roof ≈ 200 above the deck (flag ≈ 222), beams ≈ 70 below (ladder ≈ 158 below) at s = 1.
 */
export function treehouse(x: number, y: number, s: number, o: TreehouseOpts = {}): string {
  const walls = o.walls ?? '#F6D7A8';
  const wl = darken(walls, 0.42);
  const roof = o.roof ?? J.leafDeep;
  const rl = darken(roof, 0.4);
  let a = '';
  // beams under the deck
  a += path('M-80 8L-24 64M80 8L24 64M0 10V70', 'none', stroke(J.woodLine, 12)) + path('M-80 8L-24 64M80 8L24 64M0 10V70', 'none', stroke(J.woodDeep, 6));
  if (o.ladder) a += ropeLadder(-84, 8, 150, { rungs: 6 });
  // hut walls (vertical planks)
  a += rect(-66, -112, 132, 110, 6, walls, stroke(wl, 4));
  let planks = '';
  for (let i = 1; i < 6; i++) planks += `M${-66 + i * 22} -108V-4`;
  a += path(planks, 'none', { ...stroke(darken(walls, 0.2), 2.4), opacity: 0.6 });
  a += path('M-58 -100V-14', 'none', { ...stroke('#FFFFFF', 4), opacity: 0.35 });
  // door
  a += path('M-18 -2V-56Q0 -74 18 -56V-2Z', o.door ?? J.coral, stroke(darken(o.door ?? J.coral, 0.38), 3.5)) + circle(10, -30, 3, darken(o.door ?? J.coral, 0.4));
  // windows
  const win = (wx: number, wy: number, round = false): string => {
    const glass = o.lit ? '#FFF0A8' : '#CFE9F2';
    let w = '';
    if (o.lit) w += softGlow(wx, wy, 34, '#FFF3B0', 0.9);
    if (round) w += circle(wx, wy, 14, glass, stroke(wl, 3.5)) + path(`M${wx - 14} ${wy}H${wx + 14}M${wx} ${wy - 14}V${wy + 14}`, 'none', stroke(wl, 2.6));
    else w += rect(wx - 16, wy - 16, 32, 32, 6, glass, stroke(wl, 3.5)) + path(`M${wx - 16} ${wy}H${wx + 16}M${wx} ${wy - 16}V${wy + 16}`, 'none', stroke(wl, 2.6));
    if (!o.lit) w += path(`M${wx - 10} ${wy - 6}L${wx - 4} ${wy - 12}`, 'none', { ...stroke('#FFFFFF', 3), opacity: 0.8 });
    return w;
  };
  const wk = Math.max(0, Math.min(3, o.windows ?? 2));
  if (wk >= 1) a += win(-42, -62);
  if (wk >= 2) a += win(42, -62);
  if (o.flowerBox && wk >= 1) a += rect(-62, -44, 40, 12, 4, J.woodDeep, stroke(J.woodLine, 3)) + blossom(-54, -48, 5, o.flowerBox) + blossom(-42, -50, 5, o.flowerBox) + blossom(-30, -48, 5, o.flowerBox);
  // thatched roof
  const roofD = 'M-98 -96Q-60 -136 0 -186Q60 -136 98 -96Q92 -84 80 -90Q70 -80 58 -88Q46 -78 34 -86Q22 -76 10 -84Q0 -76 -10 -84Q-22 -76 -34 -86Q-46 -78 -58 -88Q-70 -80 -80 -90Q-92 -84 -98 -96Z';
  a += path(roofD, roof, stroke(rl, 4));
  let rows = '';
  for (const [yy, hw] of [
    [-112, 72],
    [-132, 50],
    [-152, 28],
  ]) {
    const k = Math.round(hw / 12);
    for (let i = 0; i < k; i++) {
      const x0 = -hw + (2 * hw * i) / k;
      const x1 = -hw + (2 * hw * (i + 1)) / k;
      rows += `M${n(x0)} ${yy}Q${n((x0 + x1) / 2)} ${yy + 10} ${n(x1)} ${yy}`;
    }
  }
  a += path(rows, 'none', { ...stroke(rl, 2.4), opacity: 0.55 });
  a += path('M-70 -110Q-40 -146 -8 -172', 'none', { ...stroke('#FFFFFF', 4), opacity: 0.35 });
  if (wk >= 3) a += win(0, -134, true);
  if (o.flag) a += path('M0 -184V-222', 'none', stroke(J.woodLine, 4)) + path('M0 -222L28 -214L0 -204Z', o.flag, stroke(darken(o.flag, 0.32), 2.4));
  else a += leaflet(0, -184, 9, -20, J.leaf) + leaflet(0, -184, 8, 30, J.leafDeep);
  if (o.bunting) a += bunting(-96, -96, 96, -96, { colors: o.bunting, flags: o.bunting.length, sag: 10 });
  if (o.lantern) a += lantern(84, -92, 0.55, { lit: o.lantern === 'lit', cord: 18 });
  // deck with railing
  a += rect(-114, -6, 228, 18, 6, url('rnWood'), stroke(J.woodLine, 4));
  a += path('M-90 -4V10M-60 -4V10M-30 -4V10M30 -4V10M60 -4V10M90 -4V10', 'none', { ...stroke(J.woodLine, 2.2), opacity: 0.5 });
  a += path('M-108 -6V-44M-84 -6V-40M84 -6V-40M108 -6V-44', 'none', stroke(J.woodLine, 7)) + path('M-108 -6V-44M-84 -6V-40M84 -6V-40M108 -6V-44', 'none', stroke(J.wood, 3));
  a += path('M-110 -40Q-96 -34 -82 -38M82 -38Q96 -34 110 -40', 'none', stroke(J.ropeLine, 6)) + path('M-110 -40Q-96 -34 -82 -38M82 -38Q96 -34 110 -40', 'none', stroke(J.rope, 3));
  return place(a, x, y, s, !!o.flip);
}

/** A small wooden lookout deck; (x, y) is the centre of its floor (characters stand there). w wide (default 120). */
export function deck(x: number, y: number, s: number, o: { w?: number; rails?: boolean; beams?: boolean; color?: string } = {}): string {
  const w = o.w ?? 120;
  const hw = w / 2;
  const fill = o.color ?? url('rnWood');
  let a = '';
  if (o.beams !== false) a += path(`M${n(-hw * 0.7)} 8L-8 ${n(hw * 0.6)}M${n(hw * 0.7)} 8L8 ${n(hw * 0.6)}`, 'none', stroke(J.woodLine, 11)) + path(`M${n(-hw * 0.7)} 8L-8 ${n(hw * 0.6)}M${n(hw * 0.7)} 8L8 ${n(hw * 0.6)}`, 'none', stroke(J.woodDeep, 5));
  a += rect(-hw, -6, w, 16, 6, fill, stroke(J.woodLine, 4));
  let planks = '';
  for (let i = 1; i < Math.round(w / 26); i++) planks += `M${n(-hw + (i * w) / Math.round(w / 26))} -4V8`;
  a += path(planks, 'none', { ...stroke(J.woodLine, 2.2), opacity: 0.5 });
  if (o.rails !== false) {
    const posts = `M${n(-hw + 6)} -6V-40M${n(hw - 6)} -6V-40`;
    a += path(posts, 'none', stroke(J.woodLine, 7)) + path(posts, 'none', stroke(J.wood, 3));
    a += path(`M${n(-hw + 4)} -36Q0 -28 ${n(hw - 4)} -36`, 'none', stroke(J.ropeLine, 6)) + path(`M${n(-hw + 4)} -36Q0 -28 ${n(hw - 4)} -36`, 'none', stroke(J.rope, 3));
  }
  return place(a, x, y, s);
}

/** A rope ladder hanging from (x, top) down `h`. */
export function ropeLadder(x: number, top: number, h: number, o: { rungs?: number; rope?: string; rung?: string } = {}): string {
  const rope = o.rope ?? J.rope;
  const rln = darken(rope, 0.4);
  const k = Math.max(2, o.rungs ?? 6);
  const sides = `M${x - 14} ${top}Q${x - 16} ${top + h / 2} ${x - 14} ${top + h}M${x + 14} ${top}Q${x + 12} ${top + h / 2} ${x + 14} ${top + h}`;
  let s = path(sides, 'none', stroke(rln, 6)) + path(sides, 'none', stroke(rope, 3));
  for (let i = 0; i < k; i++) {
    const yy = top + ((i + 0.7) * h) / k;
    s += rect(x - 17, yy - 3.5, 34, 7, 3.5, o.rung ?? J.wood, stroke(J.woodLine, 2.4));
  }
  return s;
}

/** Plank positions (scene) of a ropeBridge, for count badges / placing characters. */
export function bridgePoints(x0: number, y0: number, x1: number, y1: number, planks = 9, sag = 34): Pt[] {
  return range(planks).map((i) => sagPoint(x0, y0, x1, y1, (i + 0.5) / planks, sag));
}

/** A swaying rope bridge between two deck edges (x0, y0) and (x1, y1). Characters stand on `sagPoint(…, sag)`. */
export function ropeBridge(x0: number, y0: number, x1: number, y1: number, o: { planks?: number; sag?: number; rope?: string; plank?: string; rails?: boolean } = {}): string {
  const rope = o.rope ?? J.rope;
  const rln = darken(rope, 0.4);
  const sag = o.sag ?? 34;
  const k = Math.max(2, o.planks ?? 9);
  const plank = o.plank ?? J.wood;
  const rail = (dy: number, sg: number): string => `M${pt(x0, y0 + dy)}Q${pt((x0 + x1) / 2, (y0 + y1) / 2 + dy + sg * 2)} ${pt(x1, y1 + dy)}`;
  let s = '';
  if (o.rails !== false) s += path(rail(-56, sag * 0.55), 'none', { ...stroke(rln, 5), opacity: 0.6 });
  const pts = bridgePoints(x0, y0, x1, y1, k, sag);
  if (o.rails !== false) {
    let ties = '';
    for (const [px] of pts) {
      const t = (px - x0) / (x1 - x0);
      const [, ry] = sagPoint(x0, y0 - 56, x1, y1 - 56, t, sag * 0.55);
      const [, dy] = sagPoint(x0, y0, x1, y1, t, sag);
      ties += `M${pt(px, ry)}L${pt(px, dy)}`;
    }
    s += path(ties, 'none', stroke(rln, 2.6));
  }
  s += path(rail(2, sag), 'none', stroke(rln, 6)) + path(rail(2, sag), 'none', stroke(rope, 3));
  const pw = Math.max(16, (Math.abs(x1 - x0) / k) * 0.78);
  pts.forEach(([px, py], i) => {
    const ang = sagAngle(x0, y0, x1, y1, (i + 0.5) / k, sag);
    s += g(rect(-pw / 2, -6, pw, 14, 4, i % 2 ? plank : lighten(plank, 0.12), stroke(J.woodLine, 3)), { transform: `translate(${n(px)} ${n(py)}) rotate(${n(ang)})` });
  });
  if (o.rails !== false) s += path(rail(-50, sag * 0.55), 'none', stroke(rln, 6)) + path(rail(-50, sag * 0.55), 'none', stroke(rope, 3));
  return s;
}

/** A round woven lantern hanging from (x, y) on a cord. Lit lanterns glow. ≈ 40 wide × 82 tall at s = 1 (with the default cord 24). */
export function lantern(x: number, y: number, s: number, o: { color?: string; lit?: boolean; cord?: number } = {}): string {
  const color = o.color ?? J.coral;
  const ln = darken(color, 0.36);
  const cord = o.cord ?? 24;
  let a = path(`M0 0V${cord}`, 'none', stroke(J.ropeLine, 2.6));
  const cy = cord + 24;
  if (o.lit) a += softGlow(0, cy, 46, '#FFF1A8', 1.1);
  a += rect(-8, cord - 2, 16, 7, 3, J.woodDeep, stroke(J.woodLine, 2));
  a += ellipse(0, cy, 20, 20, o.lit ? lighten(color, 0.35) : color, stroke(ln, 3));
  a += path(`M-10 ${cy - 17}Q-16 ${cy} -10 ${cy + 17}M0 ${cy - 20}V${cy + 20}M10 ${cy - 17}Q16 ${cy} 10 ${cy + 17}`, 'none', { ...stroke(ln, 2), opacity: 0.55 });
  if (o.lit) a += ellipse(0, cy + 2, 8, 10, '#FFF6C4', { opacity: 0.85 });
  a += rect(-7, cy + 18, 14, 6, 3, J.woodDeep, stroke(J.woodLine, 2)) + path(`M0 ${cy + 24}V${cy + 34}`, 'none', stroke(color, 3));
  a += shine(-8, cy - 9, 4, 6, 20, 0.55);
  return place(a, x, y, s);
}

/** A glass jar of fireflies on (x, base). Jar ≈ 52 wide × 76 tall at s = 1 (glow ≈ 92 wide). */
export function fireflyJar(x: number, base: number, s: number, o: { fireflies?: number; lit?: boolean; lid?: string } = {}): string {
  const k = Math.max(0, Math.min(6, o.fireflies ?? 3));
  const lid = o.lid ?? J.woodDeep;
  let a = jshadow(0, 0, 26, 5);
  if (o.lit !== false && k > 0) a += softGlow(0, -30, 46, '#FFF6A8', 0.6 + k * 0.12);
  a += path('M-20 -48Q-26 -46 -26 -36V-8Q-26 0 -18 0H18Q26 0 26 -8V-36Q26 -46 20 -48Z', '#E6FBFF', { ...stroke('#8FBFD6', 3.4), opacity: 0.9 });
  JAR_SLOTS.slice(0, k).forEach(([fx, fy]) => (a += firefly(fx, fy, 0.75, '#FFF39A', o.lit !== false)));
  a += rect(-20, -58, 40, 12, 4, lid, stroke(darken(lid, 0.34), 3)) + path('M-14 -58Q0 -76 14 -58', 'none', stroke(J.ropeLine, 3));
  a += path('M-18 -38V-12', 'none', { ...stroke('#FFFFFF', 4), opacity: 0.6 });
  return place(a, x, base, s);
}

const JAR_SLOTS: Pt[] = [
  [-8, -30],
  [9, -18],
  [6, -38],
  [-10, -14],
  [12, -30],
  [-2, -22],
];

/** Scene centres of the fireflies inside a fireflyJar. */
export const jarFireflyPoints = (x: number, base: number, s: number, count: number): Pt[] => JAR_SLOTS.slice(0, count).map(([fx, fy]) => [x + fx * s, base + fy * s] as Pt);

/** Scene centres of the flags of a bunting with the same arguments. */
export function buntingPoints(x0: number, y0: number, x1: number, y1: number, flags = 7, sag = 20): Pt[] {
  return range(flags).map((i) => {
    const [px, py] = sagPoint(x0, y0, x1, y1, (i + 0.5) / flags, sag);
    return [px, py + 12] as Pt;
  });
}

/** Flag bunting on a cord between two points. `shape` 'triangle' or 'leaf'. */
export function bunting(x0: number, y0: number, x1: number, y1: number, o: { flags?: number; colors?: string[]; sag?: number; shape?: 'triangle' | 'leaf' } = {}): string {
  const k = Math.max(1, o.flags ?? 7);
  const sag = o.sag ?? 20;
  const colors = o.colors ?? J.brights;
  let s = path(`M${pt(x0, y0)}Q${pt((x0 + x1) / 2, (y0 + y1) / 2 + sag * 2)} ${pt(x1, y1)}`, 'none', stroke(J.ropeLine, 2.6));
  for (let i = 0; i < k; i++) {
    const t = (i + 0.5) / k;
    const [px, py] = sagPoint(x0, y0, x1, y1, t, sag);
    const c = colors[i % colors.length];
    const ang = sagAngle(x0, y0, x1, y1, t, sag);
    const shapeD = o.shape === 'leaf' ? 'M-9 0Q-10 16 0 26Q10 16 9 0Z' : 'M-10 0L0 24L10 0Z';
    s += g(path(shapeD, c, stroke(darken(c, 0.32), 2.4)) + path('M-5 3L-2 10', 'none', { ...stroke('#FFFFFF', 2), opacity: 0.6 }), { transform: `translate(${n(px)} ${n(py)}) rotate(${n(ang)})` });
  }
  return s;
}

/* ------------------------------------------------------------------ stone & wood */

/** Mossy stone steps (a generic garden terrace) on (x, base). `steps` 1–6. Bottom step `w` wide (default 200), ≈ 24 tall per step (+6 for the top slab) at s = 1. */
export function stoneSteps(x: number, base: number, s: number, o: { steps?: number; color?: string; moss?: boolean; flowers?: string | false; w?: number } = {}): string {
  const color = o.color ?? J.stone;
  const ln = darken(color, 0.45);
  const k = Math.max(1, Math.min(6, o.steps ?? 4));
  const W = o.w ?? 200;
  const sh = 24;
  const inset = Math.min(18, (W * 0.35) / k);
  let a = jshadow(0, 0, W * 0.56, 8);
  for (let i = 0; i < k; i++) {
    const hw = W / 2 - i * inset;
    const y0 = -i * sh;
    a += rect(-hw, y0 - sh - 6, hw * 2, 10, 5, lighten(color, 0.35), stroke(ln, 3));
    a += rect(-hw, y0 - sh, hw * 2, sh, 5, color, stroke(ln, 3.5));
    let joints = '';
    const blocks = Math.max(2, Math.round((hw * 2) / 46));
    for (let j = 1; j < blocks; j++) {
      const jx = -hw + (hw * 2 * j) / blocks + (i % 2 ? 12 : 0);
      if (jx < hw - 6) joints += `M${n(jx)} ${y0 - sh + 3}V${y0 - 3}`;
    }
    a += path(joints, 'none', { ...stroke(ln, 2.4), opacity: 0.5 });
    if (o.moss !== false) a += path(`M${n(-hw + 4)} ${y0 - sh - 4}q8 10 18 2q8 6 14 0`, J.moss, stroke(J.mossDeep, 2.4)) + path(`M${n(hw - 34)} ${y0 - sh - 4}q8 8 16 2q6 4 14 -2`, J.moss, stroke(J.mossDeep, 2.4));
  }
  a += path(`M${n(-W / 2 + 8)} ${-sh + 4}V-6`, 'none', { ...stroke('#FFFFFF', 3), opacity: 0.4 });
  if (o.flowers) a += blossom(-W / 2 + 10, -sh - 8, 6, o.flowers) + blossom(W / 2 - inset * (k - 1) - 12, -k * sh - 8, 6, o.flowers) + grassTuft(W / 2 - 10, 0, 0.5);
  return place(a, x, base, s);
}

/** An old mossy stone pillar of stacked blocks on (x, base). `blocks` 1–5. ≈ 76 wide × 40 per block at s = 1. */
export function ruinPillar(x: number, base: number, s: number, o: { blocks?: number; color?: string; moss?: boolean; vine?: boolean; broken?: boolean; flower?: string | false } = {}): string {
  const color = o.color ?? J.stone;
  const ln = darken(color, 0.45);
  const k = Math.max(1, Math.min(5, o.blocks ?? 3));
  let a = jshadow(0, 0, 46, 7);
  for (let i = 0; i < k; i++) {
    const off = i % 2 ? 3 : -3;
    const yy = -40 * (i + 1);
    const last = i === k - 1;
    if (last && o.broken) a += path(`M${-36 + off} ${yy + 40}V${yy + 10}L${-20 + off} ${yy}L${-6 + off} ${yy + 12}L${10 + off} ${yy - 2}L${22 + off} ${yy + 10}L${36 + off} ${yy + 4}V${yy + 40}Z`, color, stroke(ln, 3.5));
    else a += rect(-38 + off, yy, 76, 40, 9, color, stroke(ln, 3.5));
    a += path(`M${-28 + off} ${yy + 30}h20M${8 + off} ${yy + 12}h18`, 'none', { ...stroke(ln, 2.2), opacity: 0.45 });
    a += path(`M${-30 + off} ${yy + 8}V${yy + 28}`, 'none', { ...stroke('#FFFFFF', 3), opacity: 0.35 });
  }
  const topY = -40 * k;
  if (o.moss !== false) a += path(`M-38 ${topY + 6}Q-30 ${topY - 6} -14 ${topY - 2}Q0 ${topY - 8} 14 ${topY - 2}Q30 ${topY - 6} 38 ${topY + 6}Q30 ${topY + 14} 22 ${topY + 8}Q12 ${topY + 16} 0 ${topY + 8}Q-14 ${topY + 16} -24 ${topY + 8}Q-32 ${topY + 14} -38 ${topY + 6}Z`, J.moss, stroke(J.mossDeep, 2.6));
  if (o.vine) a += path(`M-30 ${topY + 6}C-50 ${topY + 40} 30 ${topY + 60} 20 ${topY + 100}C14 ${topY + 130} -30 ${topY + 140} -26 ${Math.min(-10, topY + 180)}`, 'none', stroke(J.vineLine, 7)) + path(`M-30 ${topY + 6}C-50 ${topY + 40} 30 ${topY + 60} 20 ${topY + 100}C14 ${topY + 130} -30 ${topY + 140} -26 ${Math.min(-10, topY + 180)}`, 'none', stroke(J.vine, 3.5)) + leaflet(-28, topY + 34, 9, -110) + leaflet(24, topY + 80, 9, 100) + leaflet(-8, topY + 130, 8, -100);
  if (o.flower) a += blossom(16, topY - 2, 8, o.flower) + blossom(-6, topY, 6, o.flower);
  return place(a, x, base, s);
}

/** A dry-stone garden wall of fitted rounded stones on (x, base), w wide and h tall, mossy on top. */
export function stoneWall(x: number, base: number, w: number, h: number, o: { color?: string; moss?: boolean; seed?: number; flowers?: string | false } = {}): string {
  const color = o.color ?? J.stone;
  const ln = darken(color, 0.45);
  const r = rng(o.seed ?? 8);
  const rows = Math.max(1, Math.round(h / 30));
  const rh = h / rows;
  let a = jshadow(0, 0, w * 0.52, 7);
  for (let i = 0; i < rows; i++) {
    let xx = -w / 2;
    const y0 = -h + i * rh;
    while (xx < w / 2 - 4) {
      const sw = Math.min(w / 2 - xx, 30 + r() * 36);
      a += rect(xx + 1.5, y0 + 1.5, sw - 3, rh - 3, 9, i % 2 ? color : lighten(color, 0.12), stroke(ln, 3));
      a += path(`M${n(xx + 8)} ${n(y0 + 8)}h${n(Math.min(14, sw * 0.3))}`, 'none', { ...stroke('#FFFFFF', 2.6), opacity: 0.5 });
      xx += sw;
    }
  }
  if (o.moss !== false) {
    let d = `M${n(-w / 2)} ${n(-h + 4)}`;
    for (let i = 0; i < Math.round(w / 24); i++) d += `q6 ${n(-8 - r() * 4)} 12 0q6 ${n(8 + r() * 6)} 12 0`;
    a += path(d + 'Z', J.moss, stroke(J.mossDeep, 2.4));
  }
  if (o.flowers) for (let i = 0; i < 3; i++) a += blossom(-w / 2 + (w * (i + 0.5)) / 3, -h - 2, 6, o.flowers);
  return place(a, x, base, 1);
}

/** A fallen mossy log on (x, base), `w` long. `mushrooms` 0–3 sprout on top. */
export function log(x: number, base: number, w: number, o: { color?: string; moss?: boolean; mushrooms?: number; hole?: boolean; flip?: boolean } = {}): string {
  const color = o.color ?? J.bark;
  const ln = J.barkLine;
  const hw = w / 2;
  const hh = 26;
  let a = jshadow(0, 0, hw + 10, 7);
  a += path(`M${n(-hw)} -4Q${n(-hw - 6)} ${-hh * 2} ${n(-hw + 8)} ${-hh * 2}H${n(hw)}V-4Z`, color, stroke(ln, 4));
  a += path(`M${n(-hw + 20)} ${-hh * 1.3}h${n(w * 0.3)}M${n(-hw + w * 0.45)} ${-hh * 0.7}h${n(w * 0.32)}`, 'none', { ...stroke(ln, 2.4), opacity: 0.55 });
  a += ellipse(hw, -hh, 14, hh, lighten(color, 0.35), stroke(ln, 4));
  a += ellipse(hw, -hh, 7, hh * 0.55, 'none', { ...stroke(darken(color, 0.15), 2.4) }) + circle(hw, -hh, 2, darken(color, 0.2));
  if (o.hole) a += ellipse(-hw * 0.4, -hh, 12, 14, '#6E4A3A', stroke(ln, 3));
  if (o.moss !== false) a += path(`M${n(-hw + 8)} ${-hh * 2 + 2}q14 -10 30 -2q14 -8 26 2q-26 10 -56 0Z`, J.moss, stroke(J.mossDeep, 2.4));
  a += path(`M${n(-hw + 6)} ${-hh * 2 + 10}H${n(hw - 18)}`, 'none', { ...stroke('#FFFFFF', 3), opacity: 0.3 });
  const k = Math.max(0, Math.min(3, o.mushrooms ?? 2));
  for (let i = 0; i < k; i++) a += mushrooms(hw * 0.1 + i * 26, -hh * 2 + 2, 0.55, { count: 1, color: J.brights[(i * 2) % 6] });
  return place(a, x, base, 1, !!o.flip);
}

/** A woven bird nest centred on (x, y) with 0–4 eggs. ≈ 70 wide at s = 1. */
export function nest(x: number, y: number, s: number, o: { eggs?: number; egg?: string; color?: string } = {}): string {
  const color = o.color ?? '#E3B98C';
  const ln = darken(color, 0.42);
  const k = Math.max(0, Math.min(4, o.eggs ?? 3));
  const egg = o.egg ?? '#BDE7F2';
  let a = '';
  const eggs: Pt[] = [
    [-14, -10],
    [12, -11],
    [0, -14],
    [-24, -6],
  ];
  for (const [ex, ey] of eggs.slice(0, k).reverse()) a += ellipse(ex, ey, 9, 12, egg, stroke(darken(egg, 0.36), 2.4)) + circle(ex - 3, ey - 4, 2, '#FFFFFF', { opacity: 0.8 });
  a += path('M-36 -6Q-34 14 0 16Q34 14 36 -6Q0 4 -36 -6Z', color, stroke(ln, 3.4));
  a += path('M-30 0Q-10 8 10 2M-26 8Q0 14 24 6M-8 -2Q12 4 30 -2', 'none', { ...stroke(ln, 2), opacity: 0.6 });
  return place(a, x, y, s);
}

/** A string hammock between (x0, y0) and (x1, y1). Draw `part: 'back'`, a character, then `part: 'front'`. */
export function hammock(x0: number, y0: number, x1: number, y1: number, o: { color?: string; stripe?: string; sag?: number; part?: 'back' | 'front' | 'both' } = {}): string {
  const color = o.color ?? J.lemon;
  const stripe = o.stripe ?? J.coral;
  const ln = darken(color, 0.38);
  const sag = o.sag ?? 46;
  const part = o.part ?? 'both';
  const ex0 = x0 + (x1 - x0) * 0.14;
  const ex1 = x1 - (x1 - x0) * 0.14;
  const [ey0, ey1] = [y0 + sag * 0.5, y1 + sag * 0.5];
  let s = '';
  if (part !== 'front') {
    s += path(`M${pt(x0, y0)}L${pt(ex0, ey0)}M${pt(x0, y0)}L${pt(ex0, ey0 + 12)}M${pt(x1, y1)}L${pt(ex1, ey1)}M${pt(x1, y1)}L${pt(ex1, ey1 + 12)}`, 'none', stroke(J.ropeLine, 2.6));
    s += path(`M${pt(ex0, ey0)}Q${pt((ex0 + ex1) / 2, (ey0 + ey1) / 2 + sag * 1.6)} ${pt(ex1, ey1)}Q${pt((ex0 + ex1) / 2, (ey0 + ey1) / 2 + sag * 0.9)} ${pt(ex0, ey0)}Z`, darken(color, 0.12), stroke(ln, 3));
  }
  if (part !== 'back') {
    const front = `M${pt(ex0, ey0)}Q${pt((ex0 + ex1) / 2, (ey0 + ey1) / 2 + sag * 1.6)} ${pt(ex1, ey1)}Q${pt((ex0 + ex1) / 2, (ey0 + ey1) / 2 + sag * 2.4)} ${pt(ex0, ey0 + 4)}Z`;
    s += path(front, color, stroke(ln, 3.4));
    s += path(`M${pt(ex0 + 10, ey0 + 8)}Q${pt((ex0 + ex1) / 2, (ey0 + ey1) / 2 + sag * 1.95)} ${pt(ex1 - 10, ey1 + 8)}`, 'none', stroke(stripe, 7));
    let fringe = '';
    for (let i = 1; i < 10; i++) {
      const [fx, fy] = sagPoint(ex0, ey0 + 4, ex1, ey1 + 4, i / 10, sag * 1.1);
      fringe += `M${pt(fx, fy + 4)}v10`;
    }
    s += path(fringe, 'none', stroke(stripe, 3));
  }
  return s;
}

/** Point where a character sits/lies in a hammock with the same arguments (t 0..1 along it). */
export const hammockPoint = (x0: number, y0: number, x1: number, y1: number, t = 0.5, sag = 46): Pt => {
  const ex0 = x0 + (x1 - x0) * 0.14;
  const ex1 = x1 - (x1 - x0) * 0.14;
  return sagPoint(ex0, y0 + sag * 0.5, ex1, y1 + sag * 0.5, t, sag * 0.85);
};

export type WeavePattern = 'stripes' | 'zigzag' | 'diamonds';

/** A colourful woven blanket hanging from its top-centre (x, y). w × h, pattern bands from `colors`. */
export function blanket(x: number, y: number, w: number, h: number, o: { colors?: string[]; pattern?: WeavePattern; fringe?: boolean; rot?: number } = {}): string {
  const colors = o.colors ?? [J.coral, J.lemon, J.teal, J.lilac];
  const base = '#FFF4E0';
  const ln = '#C9A27A';
  const hw = w / 2;
  let a = rect(-hw, 0, w, h, 6, base, stroke(ln, 3.4));
  const bands = 5;
  const bh = h / bands;
  for (let i = 0; i < bands; i++) {
    const c = colors[i % colors.length];
    const yy = i * bh;
    if (i % 2 === 0) a += rect(-hw + 3, yy + bh * 0.2, w - 6, bh * 0.6, 2, c);
    else if (o.pattern === 'zigzag') {
      let d = `M${-hw + 4} ${n(yy + bh * 0.65)}`;
      const k = Math.round(w / 16);
      for (let j = 0; j < k; j++) d += `L${n(-hw + 4 + ((j + 0.5) * (w - 8)) / k)} ${n(yy + bh * 0.3)}L${n(-hw + 4 + ((j + 1) * (w - 8)) / k)} ${n(yy + bh * 0.65)}`;
      a += path(d, 'none', stroke(c, 4));
    } else if (o.pattern === 'diamonds') {
      const k = Math.round(w / 22);
      for (let j = 0; j < k; j++) {
        const cx = -hw + ((j + 0.5) * w) / k;
        a += path(`M${n(cx)} ${n(yy + bh * 0.12)}L${n(cx + bh * 0.4)} ${n(yy + bh * 0.5)}L${n(cx)} ${n(yy + bh * 0.88)}L${n(cx - bh * 0.4)} ${n(yy + bh * 0.5)}Z`, c);
      }
    } else a += rect(-hw + 3, yy + bh * 0.42, w - 6, bh * 0.16, 1, c);
  }
  a += rect(-hw, 0, w, h, 6, 'none', stroke(ln, 3.4));
  if (o.fringe !== false) {
    let f = '';
    for (let i = 0; i < Math.round(w / 9); i++) f += `M${n(-hw + 5 + i * 9)} ${n(h)}v10`;
    a += path(f, 'none', stroke(ln, 2.6));
  }
  return place(a, x, y, 1, false, o.rot ?? 0);
}

export type SignIcon = 'leaf' | 'drop' | 'fruit' | 'flower' | 'none';

/** A wooden signpost on (x, base) with 1–3 arrow boards; each points 'left' or 'right' and shows an icon. ≈ 150 tall at s = 1. */
export function signpost(x: number, base: number, s: number, o: { boards?: number; dirs?: Array<'left' | 'right'>; icons?: SignIcon[]; color?: string } = {}): string {
  const color = o.color ?? J.wood;
  const ln = J.woodLine;
  const k = Math.max(1, Math.min(3, o.boards ?? 2));
  let a = jshadow(0, 0, 26, 5) + rect(-7, -150, 14, 150, 4, url('rnWood'), stroke(ln, 3.5));
  for (let i = 0; i < k; i++) {
    const dir = (o.dirs ?? ['right', 'left', 'right'])[i] === 'left' ? -1 : 1;
    const yy = -136 + i * 40;
    const d = `M${-44 * dir} ${yy}H${36 * dir}L${52 * dir} ${yy + 14}L${36 * dir} ${yy + 28}H${-44 * dir}Z`;
    a += path(d, i % 2 ? lighten(color, 0.12) : color, stroke(ln, 3.4));
    a += path(`M${-36 * dir} ${yy + 8}H${-12 * dir}`, 'none', { ...stroke('#FFFFFF', 2.6), opacity: 0.5 });
    const icon = (o.icons ?? ['leaf', 'drop', 'fruit'])[i] ?? 'none';
    const ix = 8 * dir;
    const iy = yy + 14;
    if (icon === 'leaf') a += leaflet(ix, iy + 8, 8, 0, J.leafDeep);
    else if (icon === 'drop') a += raindrop(ix, iy, 9, J.blue);
    else if (icon === 'fruit') a += mangoFruit(ix, iy, 9);
    else if (icon === 'flower') a += blossom(ix, iy, 6, J.orchid);
  }
  return place(a, x, base, s);
}

/* ------------------------------------------------------------------ fruit */

/** A ripe mango centred on (x, y), r ≈ half its length. */
export function mangoFruit(x: number, y: number, r: number, o: { color?: string; blush?: string | false; leaf?: boolean; rot?: number } = {}): string {
  const fill = o.color ?? url('rnMango');
  const ln = darken(o.color ?? J.mangoDeep, 0.34);
  let a = path(`M${n(-r)} ${n(r * 0.1)}C${n(-r)} ${n(-r * 0.75)} ${n(r * 0.2)} ${n(-r * 0.95)} ${n(r * 0.75)} ${n(-r * 0.5)}C${n(r * 1.1)} ${n(-r * 0.2)} ${n(r * 1.05)} ${n(r * 0.55)} ${n(r * 0.4)} ${n(r * 0.75)}C${n(-r * 0.3)} ${n(r * 0.95)} ${n(-r)} ${n(r * 0.75)} ${n(-r)} ${n(r * 0.1)}Z`, fill, stroke(ln, Math.max(1.6, r * 0.14)));
  if (o.blush !== false) a += ellipse(r * 0.35, r * 0.2, r * 0.42, r * 0.3, o.blush ?? '#FF8F7A', { opacity: 0.5 });
  a += path(`M${n(r * 0.6)} ${n(-r * 0.62)}q${n(r * 0.1)} ${n(-r * 0.3)} ${n(r * 0.3)} ${n(-r * 0.4)}`, 'none', stroke(J.woodLine, Math.max(1.4, r * 0.12)));
  if (o.leaf !== false) a += g(leaflet(0, 0, r * 0.45, 0, J.leafDeep), { transform: `translate(${n(r * 0.85)} ${n(-r * 0.95)}) rotate(70)` });
  a += shine(-r * 0.45, -r * 0.35, r * 0.24, r * 0.14, -30, 0.6);
  return place(a, x, y, 1, false, o.rot ?? 0);
}

/** A papaya centred on (x, y): whole (green-gold) or cut in half (coral flesh, seeds). ≈ 44 × 70 at s = 1. */
export function papaya(x: number, y: number, s: number, o: { color?: string; cut?: boolean; rot?: number } = {}): string {
  const ln = darken(o.color ?? '#E09A5A', 0.34);
  const shape = 'M0 -36C14 -36 18 -22 20 -8C24 14 18 34 0 34C-18 34 -24 14 -20 -8C-18 -22 -14 -36 0 -36Z';
  let a = '';
  if (o.cut) {
    a += path(shape, '#C9E88C', stroke(ln, 3));
    a += path('M0 -30C10 -30 14 -20 15 -8C18 12 13 28 0 28C-13 28 -18 12 -15 -8C-14 -20 -10 -30 0 -30Z', o.color ?? J.papaya);
    a += path('M0 -12C6 -12 8 -4 8 4C8 14 5 20 0 20C-5 20 -8 14 -8 4C-8 -4 -6 -12 0 -12Z', '#FFD7B8');
    for (const [sx, sy] of [
      [-3, -4],
      [3, -2],
      [-3, 6],
      [3, 8],
      [0, 14],
      [0, 1],
    ])
      a += circle(sx, sy, 2.3, P.ink);
  } else {
    a += path(shape, o.color ?? url('rnPapaya'), stroke(ln, 3));
    a += path('M-6 -30Q-12 0 -8 26M6 -30Q10 0 8 26', 'none', { ...stroke(ln, 1.8), opacity: 0.35 });
    a += path('M0 -36V-42', 'none', stroke(J.leafLine, 4));
  }
  a += shine(-9, -16, 4, 8, 15, 0.55);
  return place(a, x, y, s, false, o.rot ?? 0);
}

/** A hand of 1–7 bananas hanging from its crown at (x, y), fingers curving out and up. ≈ 105 wide × 74 tall (below the crown) at s = 1 (5). */
export function bananaBunch(x: number, y: number, s: number, o: { count?: number; color?: string; spots?: boolean } = {}): string {
  const color = o.color ?? J.banana;
  const ln = darken(color, 0.42);
  const k = Math.max(1, Math.min(7, o.count ?? 5));
  let a = '';
  const order = range(k).sort((i, j) => Math.abs(j - (k - 1) / 2) - Math.abs(i - (k - 1) / 2));
  for (const i of order) {
    const t = k === 1 ? 0.5 : i / (k - 1);
    const ang = -60 + t * 120;
    const fing = 'M-5 4C-12 26 -6 50 14 60C20 62 22 58 18 54C4 44 2 26 6 6Z';
    a += g(path(fing, color, stroke(ln, 2.6)) + path('M-1 10C-4 28 0 44 12 54', 'none', { ...stroke('#FFFFFF', 2.2), opacity: 0.55 }) + circle(16, 58, 2.4, '#8C6A4E') + (o.spots ? circle(2, 30, 1.6, '#8C6A4E') + circle(6, 40, 1.4, '#8C6A4E') : ''), {
      transform: `rotate(${n(ang * 0.9)}) translate(${n(t * 4 - 2)} 0) scale(${t < 0.5 ? -1 : 1} 1)`,
    });
  }
  a += rect(-7, -10, 14, 14, 4, '#A6D88A', stroke(J.leafLine, 2.6));
  return place(a, x, y, s);
}

/** A passion fruit centred on (x, y), radius r: whole (purple, speckled) or cut (golden pulp with seeds). */
export function passionFruit(x: number, y: number, r: number, o: { color?: string; cut?: boolean } = {}): string {
  const color = o.color ?? J.passion;
  const ln = darken(color, 0.34);
  let a = circle(0, 0, r, color, stroke(ln, Math.max(1.6, r * 0.14)));
  if (o.cut) {
    a += circle(0, 0, r * 0.82, '#FFF6E6') + circle(0, 0, r * 0.66, '#FFD84A', stroke('#E8B23A', Math.max(1, r * 0.06)));
    for (let i = 0; i < 7; i++) {
      const [sx, sy] = polar(0, 0, i === 6 ? 0 : r * 0.38, i * 60);
      a += circle(sx, sy, Math.max(1.2, r * 0.1), P.ink);
    }
  } else {
    for (const [sx, sy] of [
      [0.3, 0.2],
      [-0.2, 0.45],
      [0.5, -0.25],
      [-0.4, -0.05],
    ])
      a += circle(sx * r, sy * r, Math.max(0.9, r * 0.07), lighten(color, 0.55));
    a += path(`M0 ${n(-r)}q2 ${n(-r * 0.35)} ${n(r * 0.3)} ${n(-r * 0.4)}`, 'none', stroke(J.leafLine, Math.max(1.4, r * 0.12)));
    a += shine(-r * 0.4, -r * 0.4, r * 0.24, r * 0.14, -30, 0.6);
  }
  return place(a, x, y, 1);
}

/** A ribbed cacao pod centred on (x, y); `open` shows the creamy beans. ≈ 40 × 70 at s = 1. */
export function cacaoPod(x: number, y: number, s: number, o: { color?: string; open?: boolean; rot?: number } = {}): string {
  const color = o.color ?? J.cacao;
  const ln = darken(color, 0.38);
  const pod = 'M0 -36C14 -34 22 -16 22 0C22 18 12 34 0 36C-12 34 -22 18 -22 0C-22 -16 -14 -34 0 -36Z';
  let a = '';
  if (o.open) {
    a += path(pod, color, stroke(ln, 3)) + path('M0 -28C10 -26 15 -12 15 0C15 14 8 26 0 28C-8 26 -15 14 -15 0C-15 -12 -10 -26 0 -28Z', '#FFF3E2', stroke(darken('#FFF3E2', 0.2), 2));
    for (const [bx, by] of [
      [-5, -16],
      [5, -12],
      [-6, -2],
      [5, 2],
      [-5, 12],
      [5, 16],
    ])
      a += ellipse(bx, by, 5, 6, '#F6E2CC', stroke('#C9A27A', 1.8));
  } else {
    a += path(pod, color, stroke(ln, 3));
    a += path('M-12 -28Q-18 0 -12 28M0 -34V34M12 -28Q18 0 12 28', 'none', { ...stroke(ln, 2.2), opacity: 0.55 });
    a += path('M0 -36V-46', 'none', stroke(J.woodLine, 4));
    a += shine(-10, -14, 4, 9, 10, 0.5);
  }
  return place(a, x, y, s, false, o.rot ?? 0);
}

export type FruitKind = 'mango' | 'papaya' | 'banana' | 'passion' | 'cacao';

/** Any fruit by kind, centred on (x, y), at scale s (≈ 40 px tall at s = 1). */
export function fruit(kind: FruitKind, x: number, y: number, s = 1, rot = 0): string {
  switch (kind) {
    case 'mango':
      return mangoFruit(x, y, 20 * s, { rot });
    case 'papaya':
      return papaya(x, y, 0.62 * s, { rot: rot + 70 });
    case 'banana':
      return bananaBunch(x, y - 16 * s, 0.6 * s, { count: 3 });
    case 'passion':
      return passionFruit(x, y, 16 * s);
    case 'cacao':
      return cacaoPod(x, y, 0.6 * s, { rot: rot + 70 });
  }
}

/** Local fruit slots of a fruitBasket (before placing), back row first. */
export const BASKET_SLOTS: Pt[] = [
  [-26, -62],
  [2, -68],
  [28, -60],
  [-38, -50],
  [-12, -52],
  [16, -50],
  [40, -46],
];

/** Scene centres of the fruits in a fruitBasket. */
export const basketFruitPoints = (x: number, base: number, s: number, count: number): Pt[] => BASKET_SLOTS.slice(0, count).map(([fx, fy]) => [x + fx * s, base + fy * s] as Pt);

/** A woven basket of fruit on (x, base). `fruits` fill the slots in order (up to 7). ≈ 120 wide × 100 tall at s = 1. */
export function fruitBasket(x: number, base: number, s: number, o: { fruits?: FruitKind[]; color?: string; handle?: boolean } = {}): string {
  const color = o.color ?? J.straw;
  const ln = darken(color, 0.42);
  const fruits = (o.fruits ?? ['mango', 'banana', 'passion', 'papaya', 'mango']).slice(0, BASKET_SLOTS.length);
  let a = jshadow(0, 0, 60, 8);
  if (o.handle) a += path('M-50 -44C-50 -110 50 -110 50 -44', 'none', stroke(ln, 9)) + path('M-50 -44C-50 -110 50 -110 50 -44', 'none', stroke(color, 5));
  fruits.forEach((k, i) => (a += fruit(k, BASKET_SLOTS[i][0], BASKET_SLOTS[i][1], 0.78, (i % 3) * 15 - 15)));
  a += path('M-56 -44L-44 -4Q0 6 44 -4L56 -44Z', color, stroke(ln, 4));
  let weave = '';
  for (let i = 0; i < 7; i++) weave += `M${-48 + i * 16} -40L${-40 + i * 13} -4`;
  weave += 'M-52 -30Q0 -24 52 -30M-48 -16Q0 -10 48 -16';
  a += path(weave, 'none', { ...stroke(ln, 2.2), opacity: 0.5 });
  a += rect(-60, -50, 120, 12, 6, lighten(color, 0.2), stroke(ln, 3.5));
  a += shine(-40, -30, 5, 9, 15, 0.45);
  return place(a, x, base, s);
}

/* ------------------------------------------------------------------ weather & night */

/** A teardrop raindrop centred on (x, y), radius r. */
export function raindrop(x: number, y: number, r: number, color: string = J.blue): string {
  return path(`M${pt(x, y - r * 1.6)}C${pt(x + r * 0.4, y - r * 0.8)} ${pt(x + r, y - r * 0.2)} ${pt(x + r, y + r * 0.25)}A${n(r)} ${n(r)} 0 0 1 ${pt(x - r, y + r * 0.25)}C${pt(x - r, y - r * 0.2)} ${pt(x - r * 0.4, y - r * 0.8)} ${pt(x, y - r * 1.6)}Z`, color, stroke(darken(color, 0.3), Math.max(1.4, r * 0.2))) + circle(x - r * 0.35, y, r * 0.22, '#FFFFFF', { opacity: 0.85 });
}

/** Scene centres of the drops under a rainCloud with the same arguments. */
export function rainDropPoints(x: number, y: number, s: number, drops = 5): Pt[] {
  return range(drops).map((i) => {
    const t = drops === 1 ? 0.5 : i / (drops - 1);
    return [x + (-58 + t * 116) * s, y + (48 + (i % 2) * 26) * s] as Pt;
  });
}

/** A puffy rain cloud centred on (x, y) (≈ 170 wide at s = 1) with `drops` big raindrops below and an optional face. */
export function rainCloud(x: number, y: number, s: number, o: { drops?: number; mood?: Mood | false; fill?: string; shade?: string; drop?: string } = {}): string {
  const fill = o.fill ?? '#F4F2FF';
  const shade = o.shade ?? '#CFC8F0';
  const ln = darken(shade, 0.3);
  const circles: Array<[number, number, number]> = [
    [-56, 8, 26],
    [-22, -14, 36],
    [22, -8, 32],
    [58, 8, 24],
    [0, 12, 30],
    [-34, 16, 22],
    [36, 16, 22],
  ];
  let a = circles.map(([cx, cy, r]) => circle(cx, cy + 6, r + 2, ln)).join('') + circles.map(([cx, cy, r]) => circle(cx, cy + 6, r - 2, shade)).join('');
  a += circles.map(([cx, cy, r]) => circle(cx, cy, r - 2, fill)).join('');
  a += ellipse(-30, -30, 14, 7, '#FFFFFF', { opacity: 0.9, transform: 'rotate(-20 -30 -30)' });
  if (o.mood) a += face({ x: 0, y: 4, s: 0.8, mood: o.mood, gap: 16 });
  let drops = '';
  for (const [dx, dy] of rainDropPoints(0, 0, 1, Math.max(0, o.drops ?? 5))) drops += raindrop(dx, dy, 10, o.drop ?? J.blue);
  return place(drops + a, x, y, s);
}

/** Light rain: slanted streaks scattered in a box. */
export function rainShower(seed: number, count: number, box: { x: number; y: number; w: number; h: number }, o: { color?: string; len?: number; slant?: number; opacity?: number } = {}): string {
  const color = o.color ?? '#FFFFFF';
  const len = o.len ?? 20;
  const sl = o.slant ?? 6;
  let d = '';
  for (const [x, y] of scatter(seed, count, box, 14)) d += `M${pt(x, y)}l${n(-sl)} ${n(len)}`;
  return path(d, 'none', { ...stroke(color, 3), opacity: o.opacity ?? 0.7 });
}

/** One glowing firefly centred on (x, y). Glow ≈ 40 wide at s = 1. */
export function firefly(x: number, y: number, s: number, color: string = J.firefly, glow = true): string {
  let a = glow ? circle(0, 0, 20, color, { opacity: 0.2 }) + circle(0, 0, 13, color, { opacity: 0.35 }) + circle(0, 0, 8, color, { opacity: 0.6 }) : '';
  a += ellipse(-5, -6, 5, 3, '#FFFFFF', { opacity: 0.85, transform: 'rotate(-30 -5 -6)' }) + ellipse(5, -6, 5, 3, '#FFFFFF', { opacity: 0.85, transform: 'rotate(30 5 -6)' });
  a += circle(0, 0, 5.4, glow ? '#FFF27A' : '#E8E0B8', stroke(glow ? '#E8B84A' : darken(color, 0.4), 1.8)) + circle(-1.5, -1.5, 1.8, '#FFFFFF', { opacity: 0.9 });
  return place(a, x, y, s);
}

/** Scene centres of fireflies scattered with the same arguments as fireflies(). */
export const fireflyPoints = (seed: number, count: number, box: { x: number; y: number; w: number; h: number }): Pt[] => scatter(seed, count, box, 40);

/** Glowing fireflies scattered in a box (night scenes). */
export function fireflies(seed: number, count: number, box: { x: number; y: number; w: number; h: number }, o: { color?: string; s?: number } = {}): string {
  return g(
    fireflyPoints(seed, count, box)
      .map(([x, y]) => firefly(x, y, o.s ?? 1, o.color ?? J.firefly))
      .join(''),
  );
}
