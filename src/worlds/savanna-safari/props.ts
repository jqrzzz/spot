/**
 * Savanna Safari — scenery & props.
 *
 * A warm, pastel East-African-style savanna: golden grassland under a huge sky, flat-topped
 * acacias, a giant baobab with a little treehouse, kopje rock piles, termite mounds, a watering
 * hole full of reflections, a pink flamingo lake, a cosy lodge with woven baskets and patterned
 * textiles, a bright safari jeep and hot-air balloons — by day, at a big orange sunset, at dawn
 * and under the stars.
 *
 * Same rules as every Little Wonder world: soft pastels, plum-tinted outlines (`darken()` of the
 * fill colour), light from the upper left, every function returns SVG markup drawn around an
 * anchor (usually the ground contact point) and every bit a level may want to change is a
 * parameter. Include `savannaDefs()` once per picture (sticker, badge, cover or level).
 *
 * Times of day: most background helpers take `time: 'day' | 'sunset' | 'dawn' | 'night'`.
 * Props are drawn in daylight colours. For night pictures draw the night sky/ground layers, then
 * a light `nightVeil({ opacity: 0.15–0.2 })`, then props and the cast on top (lit windows,
 * lanterns and campfires keep their glow). A veil drawn over the cast makes it look muddy.
 * For golden-hour pictures a faint `duskVeil()` over everything is fine.
 */
import { P, circle, cloud, darken, defs, ellipse, face, g, lighten, linear, mix, n, path, polar, puff, radial, range, rect, rng, scatter, shine, sparkle, stroke, url } from '../../art/kit.ts';
import type { Mood } from '../../art/kit.ts';
import { place } from '../frostlight/props.ts';

export { place, cloud, sparkle, P };

/* ------------------------------------------------------------------ palette */

/** Savanna tones: golden grass, fresh acacia greens, red earth, lilac rock, warm wood and thatch. */
export const SV = {
  grass: '#F7DC8E',
  grassLight: '#FFEDB8',
  grassMid: '#F0C977',
  grassDeep: '#E2B05E',
  grassLine: '#B98A45',
  leaf: '#AEDB8E',
  leafLight: '#D2EFB2',
  leafDeep: '#82C27A',
  leafLine: '#4F8C5E',
  bark: '#CFA084',
  barkDeep: '#A8775E',
  barkLine: '#7A5141',
  baobab: '#E2C2B2',
  baobabLine: '#9A6A5A',
  wood: '#E6B78C',
  woodDeep: '#C08A62',
  woodLine: '#8A5A3E',
  thatch: '#F6D58C',
  thatchDeep: '#DDAA5C',
  thatchLine: '#A87838',
  wall: '#FFECD6',
  wallDeep: '#F4D2B2',
  wallLine: '#C4937A',
  earth: '#F3B99B',
  earthDeep: '#DE9577',
  earthLine: '#A9634F',
  dirt: '#F6D6AC',
  dirtDeep: '#E8B888',
  dirtLine: '#BC8A5E',
  rock: '#E6D7E6',
  rockDeep: '#C6B0CF',
  rockLine: '#8B739A',
  water: '#A6E2EC',
  waterDeep: '#72C3DB',
  waterLine: '#4F9DBB',
  sun: '#FFB760',
  sunDeep: '#F28A3E',
  flamingo: '#FFA8C5',
  flamingoDeep: '#EF7FA4',
  teal: '#6FCDBB',
  coral: '#FF8F7A',
  marigold: '#FFC35C',
  sky: '#7FC8FF',
  violet: '#A98BFF',
  mint: '#6FD6A4',
  pink: '#FF8FB8',
  night: '#5A5FB8',
  /** Bright pastel accents for textiles, baskets, balloons, bunting (distinct at a glance). */
  brights: ['#FF8F7A', '#FFC35C', '#7FC8FF', '#A98BFF', '#6FD6A4', '#FF8FB8'] as string[],
  /** Songbird body colours (roller-blue, sunbird-green, weaver-yellow, lilac, coral). */
  birds: ['#8EC5FF', '#7FD9B5', '#FFD45E', '#C3A6FF', '#FF9F86'] as string[],
} as const;

export type Time = 'day' | 'sunset' | 'dawn' | 'night';

const SKY: Record<Time, string> = { day: 'svSkyDay', sunset: 'svSkySunset', dawn: 'svSkyDawn', night: 'svSkyNight' };
const GROUND: Record<Time, string> = { day: 'svGround', sunset: 'svGroundSunset', dawn: 'svGroundDawn', night: 'svGroundNight' };
const GROUND_LINE: Record<Time, string> = { day: '#E2B05E', sunset: '#E4946E', dawn: '#DDAE7E', night: '#5E58A0' };
const WATER: Record<Time, string> = { day: 'svWater', sunset: 'svWaterSunset', dawn: 'svWaterSunset', night: 'svWaterNight' };
const MOUNTAIN: Record<Time, string> = { day: 'svMountain', sunset: 'svMountainSunset', dawn: 'svMountainSunset', night: 'svMountainNight' };

/* ------------------------------------------------------------------ gradients */

/** Shared Savanna Safari gradients (ids prefixed `sv`). Include once per picture. */
export function savannaDefs(): string {
  return (
    linear('svSkyDay', [
      [0, '#9FD6FF'],
      [0.5, '#CBEBFF'],
      [0.82, '#FFF1DC'],
      [1, '#FFE6C0'],
    ]) +
    linear('svSkySunset', [
      [0, '#A898E6'],
      [0.32, '#F59CC0'],
      [0.62, '#FFAE84'],
      [0.86, '#FFCF8E'],
      [1, '#FFE4A4'],
    ]) +
    linear('svSkyDawn', [
      [0, '#B5C4FF'],
      [0.5, '#FFCADB'],
      [1, '#FFE7BC'],
    ]) +
    linear('svSkyNight', [
      [0, '#343E90'],
      [0.6, '#5357AE'],
      [1, '#8172C2'],
    ]) +
    linear('svGround', [
      [0, '#FCE7AA'],
      [0.35, '#F7D78C'],
      [1, '#EEBF6C'],
    ]) +
    linear('svGroundSunset', [
      [0, '#FFD39C'],
      [1, '#EFA676'],
    ]) +
    linear('svGroundDawn', [
      [0, '#FBE0B0'],
      [1, '#EDC08C'],
    ]) +
    linear('svGroundNight', [
      [0, '#9089C8'],
      [1, '#6B64AC'],
    ]) +
    linear('svWater', [
      [0, '#D4F6F4'],
      [0.5, '#A8E3EC'],
      [1, '#86CDE2'],
    ]) +
    linear('svWaterSunset', [
      [0, '#FFE2C6'],
      [0.5, '#F9BDB6'],
      [1, '#D8A4CE'],
    ]) +
    linear('svWaterNight', [
      [0, '#8D96DA'],
      [1, '#5E64B6'],
    ]) +
    linear('svLake', [
      [0, '#FFE4EC'],
      [0.45, '#FAD3E2'],
      [1, '#C6EAF0'],
    ]) +
    linear('svMountain', [
      [0, '#C9C1EE'],
      [1, '#E9DFF6'],
    ]) +
    linear('svMountainSunset', [
      [0, '#C79ED6'],
      [1, '#F4B9C6'],
    ]) +
    linear('svMountainNight', [
      [0, '#5D5AAA'],
      [1, '#7B71BC'],
    ]) +
    linear(
      'svBaobab',
      [
        [0, '#F0D6C8'],
        [0.6, '#E0BDAC'],
        [1, '#CDA391'],
      ],
      0,
      0,
      1,
      0,
    ) +
    linear('svRock', [
      [0, '#F3E8F2'],
      [1, '#CEBBD6'],
    ]) +
    linear('svMound', [
      [0, '#F9CBB0'],
      [1, '#E39A7E'],
    ]) +
    linear('svThatch', [
      [0, '#FCE5A8'],
      [1, '#E2B266'],
    ]) +
    linear('svWood', [
      [0, '#EFC59C'],
      [1, '#CB9163'],
    ]) +
    linear('svHaze', [
      [0, '#FFFFFF', 0],
      [1, '#FFFFFF', 0.55],
    ]) +
    radial(
      'svSun',
      [
        [0, '#FFF7CC'],
        [0.5, '#FFD27A'],
        [1, '#FFAE5A'],
      ],
      0.4,
      0.38,
      0.7,
    ) +
    radial('svBigSun', [
      [0, '#FFE9A6'],
      [0.62, '#FFB866'],
      [1, '#FF9658'],
    ]) +
    radial('svSunGlow', [
      [0, '#FFF2B8', 0.9],
      [0.45, '#FFD28E', 0.42],
      [1, '#FFB472', 0],
    ]) +
    radial(
      'svMoon',
      [
        [0, '#FFFEF4'],
        [0.7, '#FFF3C8'],
        [1, '#F2DC9C'],
      ],
      0.4,
      0.4,
      0.7,
    ) +
    radial('svGlow', [
      [0, '#FFF8D2', 0.95],
      [0.4, '#FFE6A0', 0.5],
      [1, '#FFD27A', 0],
    ])
  );
}

/** Wrap defs for a sticker or badge that uses this world's gradients. */
export const savannaSheet = (): string => defs(savannaDefs());

/* ------------------------------------------------------------------ small helpers */

const clamp = (v: number, lo: number, hi: number): number => Math.max(lo, Math.min(hi, v));

/** Warm plum-brown ground shadow (never grey). */
export const gshadow = (cx: number, cy: number, rx: number, ry: number, opacity = 0.16): string => ellipse(cx, cy, rx, ry, '#7A4E66', { opacity });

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

/** Scene point of a local point (lx, ly) of a prop placed with place(…, x, y, s, flip). */
export const toScene = (x: number, y: number, s: number, flip: boolean | undefined, lx: number, ly: number): [number, number] => [x + (flip ? -lx : lx) * s, y + ly * s];

/* ------------------------------------------------------------------ patterns (textiles, baskets, jeep, lodge…) */

export type Pattern = 'plain' | 'stripes' | 'zigzag' | 'diamonds' | 'dots' | 'checks' | 'triangles' | 'waves';

/** All patterns, handy for "pattern" differences. */
export const PATTERNS: Pattern[] = ['stripes', 'zigzag', 'diamonds', 'dots', 'checks', 'triangles', 'waves', 'plain'];

/**
 * A rectangle (top-left x, y) filled with a bold, friendly geometric pattern. `colors` =
 * [ground, a, b]. All marks stay inside the rectangle, so it can be used on bands, panels,
 * cloths and decals. Outline defaults to a darker ground tone; pass `outline: false` for none.
 */
export function patternRect(x: number, y: number, w: number, h: number, kind: Pattern, colors: readonly string[], o: { rx?: number; outline?: string | false; width?: number } = {}): string {
  const bg = colors[0] ?? SV.wall;
  const c1 = colors[1] ?? darken(bg, 0.3);
  const c2 = colors[2] ?? c1;
  let s = rect(x, y, w, h, o.rx ?? 0, bg);
  const m = Math.min(w, h);
  switch (kind) {
    case 'stripes': {
      const k = Math.max(2, Math.round(h / Math.max(8, m * 0.22)));
      const bh = h / (k * 2 + 1);
      for (let i = 0; i < k; i++) s += rect(x, y + bh * (1 + i * 2), w, bh, 0, i % 2 ? c2 : c1);
      break;
    }
    case 'zigzag': {
      const rows = Math.max(1, Math.round(h / 30));
      const rh = h / rows;
      const sw = Math.max(2, rh * 0.17);
      const amp = rh * 0.24;
      const half = Math.max(5, rh * 0.42);
      for (let r = 0; r < rows; r++) {
        const cy = y + rh * (r + 0.5);
        let d = `M${n(x + sw / 2)} ${n(cy + amp)}`;
        let i = 1;
        for (let xx = x + sw / 2 + half; xx < x + w - sw / 2; xx += half, i++) d += `L${n(xx)} ${n(cy + (i % 2 ? -amp : amp))}`;
        s += path(d, 'none', stroke(r % 2 ? c2 : c1, sw));
        if (rh > 18) {
          for (let xx = x + sw / 2 + half, j = 1; xx < x + w - sw; xx += half * 2, j++) s += circle(xx, cy + amp + rh * 0.02, Math.max(1.2, rh * 0.06), j % 2 ? c2 : c1);
        }
      }
      break;
    }
    case 'diamonds': {
      const rows = Math.max(1, Math.round(h / 36));
      const rh = h / rows;
      const dh = rh * 0.36;
      const dw = dh * 0.78;
      const sp = dw * 2.7;
      const count = Math.max(1, Math.floor(w / sp));
      const off = x + (w - count * sp) / 2 + sp / 2;
      for (let r = 0; r < rows; r++) {
        const cy = y + rh * (r + 0.5);
        for (let i = 0; i < count; i++) {
          const cx = off + i * sp;
          s += path(`M${n(cx)} ${n(cy - dh)}L${n(cx + dw)} ${n(cy)}L${n(cx)} ${n(cy + dh)}L${n(cx - dw)} ${n(cy)}Z`, (i + r) % 2 ? c2 : c1);
          s += circle(cx, cy, dh * 0.22, bg);
          if (i < count - 1) s += circle(cx + sp / 2, cy, dh * 0.2, (i + r) % 2 ? c1 : c2);
        }
      }
      break;
    }
    case 'dots': {
      const cell = clamp(m * 0.5, 9, 22);
      const cols = Math.max(1, Math.floor(w / cell));
      const rows = Math.max(1, Math.floor(h / cell));
      const cw = w / cols;
      const ch = h / rows;
      const r = Math.min(cw, ch) * 0.24;
      for (let rr = 0; rr < rows; rr++)
        for (let c = 0; c < cols; c++) {
          const shift = rr % 2 && c === cols - 1 ? 0 : rr % 2 ? cw / 2 : 0;
          s += circle(x + cw * (c + 0.5) + shift, y + ch * (rr + 0.5), r, (rr + c) % 2 ? c2 : c1);
        }
      break;
    }
    case 'checks': {
      const rows = Math.max(2, Math.round(h / 16));
      const ch = h / rows;
      const cols = Math.max(2, Math.round(w / ch));
      const cw = w / cols;
      for (let r = 0; r < rows; r++)
        for (let c = 0; c < cols; c++) {
          if ((r + c) % 2 === 0) s += rect(x + c * cw, y + r * ch, cw, ch, 0, c1);
          else s += circle(x + (c + 0.5) * cw, y + (r + 0.5) * ch, Math.min(cw, ch) * 0.2, c2);
        }
      break;
    }
    case 'triangles': {
      const tw = clamp(h * 0.42, 7, 26);
      const count = Math.max(1, Math.floor(w / tw));
      const tw2 = w / count;
      const th = Math.min(h * 0.38, tw2 * 0.85);
      let top = '';
      let bot = '';
      for (let i = 0; i < count; i++) {
        const x0 = x + i * tw2;
        top += `M${n(x0)} ${n(y)}L${n(x0 + tw2)} ${n(y)}L${n(x0 + tw2 / 2)} ${n(y + th)}Z`;
        bot += `M${n(x0)} ${n(y + h)}L${n(x0 + tw2)} ${n(y + h)}L${n(x0 + tw2 / 2)} ${n(y + h - th)}Z`;
      }
      s += path(top, c1) + path(bot, c2);
      if (h > 30) s += rect(x, y + h / 2 - h * 0.05, w, h * 0.1, 0, c1, { opacity: 0.8 });
      break;
    }
    case 'waves': {
      const rows = Math.max(1, Math.round(h / 22));
      const rh = h / rows;
      const sw = Math.max(2, rh * 0.18);
      const amp = rh * 0.2;
      const p = Math.max(10, rh * 1.1);
      for (let r = 0; r < rows; r++) {
        const cy = y + rh * (r + 0.5);
        let d = `M${n(x + sw / 2)} ${n(cy)}`;
        let i = 0;
        for (let xx = x + sw / 2; xx + p / 2 <= x + w - sw / 2 + 0.01; xx += p / 2, i++) d += `Q${n(xx + p / 4)} ${n(cy + (i % 2 ? amp * 2 : -amp * 2))} ${n(xx + p / 2)} ${n(cy)}`;
        s += path(d, 'none', stroke(r % 2 ? c2 : c1, sw));
      }
      break;
    }
    case 'plain':
      break;
  }
  if (o.outline !== false) s += rect(x, y, w, h, o.rx ?? 0, 'none', stroke(o.outline ?? darken(bg, 0.35), o.width ?? 3));
  return s;
}

/* ------------------------------------------------------------------ sky */

/** Full-picture sky for a time of day. */
export function sky(time: Time = 'day', o: { w?: number; h?: number } = {}): string {
  return rect(0, 0, o.w ?? 800, o.h ?? 600, 0, url(SKY[time]));
}

/** Soft bright haze band just above the horizon (y = horizon line). */
export function haze(horizon: number, o: { w?: number; h?: number; color?: string; opacity?: number } = {}): string {
  const h = o.h ?? 70;
  if (o.color) return rect(0, horizon - h, o.w ?? 800, h, 0, o.color, { opacity: o.opacity ?? 0.35 });
  return rect(0, horizon - h, o.w ?? 800, h + 2, 0, url('svHaze'), { opacity: o.opacity ?? 1 });
}

/** Friendly daytime sun centred on (x, y), radius r. ≈ 3·r wide with rays. */
export function sun(x: number, y: number, r: number, o: { mood?: Mood | false; rays?: boolean; glow?: boolean } = {}): string {
  let s = o.glow === false ? '' : circle(x, y, r * 2.3, url('svSunGlow'));
  if (o.rays !== false) {
    const d = range(12)
      .map((i) => {
        const [ax, ay] = polar(x, y, r * 1.24, i * 30 + 15);
        const [bx, by] = polar(x, y, r * (i % 2 ? 1.42 : 1.58), i * 30 + 15);
        return `M${n(ax)} ${n(ay)}L${n(bx)} ${n(by)}`;
      })
      .join('');
    s += path(d, 'none', stroke('#FFC46A', Math.max(3, r * 0.14)));
  }
  s += circle(x, y, r, url('svSun'), stroke('#F29B4A', Math.max(2.5, r * 0.09)));
  s += shine(x - r * 0.4, y - r * 0.42, r * 0.28, r * 0.16, -35, 0.6);
  const mood = o.mood === undefined ? 'happy' : o.mood;
  if (mood) s += face({ x, y: y - r * 0.08, s: r / 34, mood, blush: '#FF8F7A', gap: 13 });
  return g(s);
}

/**
 * The huge orange safari sun of sunrise and sunset, centred on (x, y). Draw it BEFORE the
 * mountains/ground so the horizon hides its lower part. `bands` = thin haze lines across it.
 */
export function bigSun(x: number, y: number, r: number, o: { bands?: number; glow?: boolean; mood?: Mood | false; bandColor?: string } = {}): string {
  let s = o.glow === false ? '' : circle(x, y, r * 1.9, url('svSunGlow'));
  s += circle(x, y, r, url('svBigSun'), { ...stroke('#FF9A5E', 3), 'stroke-opacity': 0.55 });
  const k = o.bands ?? 3;
  for (let i = 0; i < k; i++) {
    const yy = y + r * (0.12 + i * 0.22);
    if (yy >= y + r * 0.95) break;
    const hw = Math.sqrt(r * r - (yy - y) ** 2) - r * 0.05;
    s += path(`M${n(x - hw)} ${n(yy)}H${n(x + hw)}`, 'none', { ...stroke(o.bandColor ?? '#FFD9B4', Math.max(2, r * (0.05 - i * 0.008))), opacity: 0.75 });
  }
  s += shine(x - r * 0.42, y - r * 0.45, r * 0.22, r * 0.12, -35, 0.45);
  if (o.mood) s += face({ x, y: y - r * 0.1, s: r / 46, mood: o.mood, blush: '#FF7F6A' });
  return g(s);
}

/** Moon centred on (x, y): crescent (default, opening to the right) or full. */
export function moon(x: number, y: number, r: number, o: { full?: boolean; mood?: Mood | false; halo?: boolean } = {}): string {
  let s = o.halo === false ? '' : circle(x, y, r * 2.2, url('svGlow'), { opacity: 0.5 });
  if (o.full) {
    s += circle(x, y, r, url('svMoon'), stroke('#E9CF8E', Math.max(2, r * 0.08)));
    s += circle(x - r * 0.32, y + r * 0.28, r * 0.15, '#F4DFA4', { opacity: 0.7 }) + circle(x + r * 0.34, y - r * 0.1, r * 0.11, '#F4DFA4', { opacity: 0.7 }) + circle(x + r * 0.08, y + r * 0.5, r * 0.08, '#F4DFA4', { opacity: 0.7 });
    s += shine(x - r * 0.4, y - r * 0.42, r * 0.26, r * 0.13);
    if (o.mood) s += face({ x, y: y - r * 0.05, s: r / 42, mood: o.mood, blush: '#FFB0A8' });
    return g(s);
  }
  const d = `M${n(x)} ${n(y - r)}A${n(r)} ${n(r)} 0 1 0 ${n(x)} ${n(y + r)}A${n(r * 0.58)} ${n(r)} 0 1 1 ${n(x)} ${n(y - r)}Z`;
  s += path(d, url('svMoon'), stroke('#E9CF8E', Math.max(2, r * 0.08)));
  s += shine(x - r * 0.62, y - r * 0.3, r * 0.12, r * 0.24, 20, 0.6);
  if (o.mood) s += face({ x: x - r * 0.62, y: y + r * 0.02, s: r / 90, mood: o.mood, gap: 9, blush: false });
  return g(s);
}

/** Twinkly stars scattered in a box (mix of four-point sparkles and dots). */
export function stars(seed: number, count: number, box: { x: number; y: number; w: number; h: number }, o: { color?: string; size?: number } = {}): string {
  const r = rng(seed + 3);
  const c = o.color ?? '#FFF6D8';
  const sz = o.size ?? 1;
  return g(
    scatter(seed, count, box, 26)
      .map(([x, y], i) => (i % 3 === 0 ? sparkle(x, y, (6 + r() * 6) * sz, c) : circle(x, y, (1.4 + r() * 1.6) * sz, c, { opacity: n(0.6 + r() * 0.4) })))
      .join(''),
  );
}

/** Long flat sunset cloud centred on (x, y), `w` wide. */
export function streakCloud(x: number, y: number, w: number, o: { color?: string; shade?: string; opacity?: number } = {}): string {
  const c = o.color ?? '#FFE1EA';
  const sh = o.shade ?? '#F7B9CF';
  const h = Math.max(10, w * 0.1);
  const body = (dy: number, fill: string) =>
    path(`M${n(x - w / 2)} ${n(y + dy)}Q${n(x - w / 2)} ${n(y - h + dy)} ${n(x - w * 0.3)} ${n(y - h + dy)}Q${n(x - w * 0.18)} ${n(y - h * 2 + dy)} ${n(x)} ${n(y - h * 1.8 + dy)}Q${n(x + w * 0.16)} ${n(y - h * 2.3 + dy)} ${n(x + w * 0.28)} ${n(y - h + dy)}Q${n(x + w / 2)} ${n(y - h + dy)} ${n(x + w / 2)} ${n(y + dy)}Z`, fill);
  return g(body(h * 0.45, sh) + body(0, c) + path(`M${n(x - w * 0.2)} ${n(y - h * 1.2)}Q${n(x - w * 0.08)} ${n(y - h * 1.6)} ${n(x + w * 0.04)} ${n(y - h * 1.5)}`, 'none', { ...stroke('#FFFFFF', Math.max(2, h * 0.3)), opacity: 0.7 }), { opacity: o.opacity });
}

/** A warm see-through wash over the whole picture (for golden-hour pictures). Draw over props. */
export const duskVeil = (o: { w?: number; h?: number; color?: string; opacity?: number } = {}): string => rect(0, 0, o.w ?? 800, o.h ?? 600, 0, o.color ?? '#FF8A6A', { opacity: o.opacity ?? 0.12 });

/** A cool indigo wash for night pictures: draw it after the background layers, before props and the cast. */
export const nightVeil = (o: { w?: number; h?: number; color?: string; opacity?: number } = {}): string => rect(0, 0, o.w ?? 800, o.h ?? 600, 0, o.color ?? '#2F2E80', { opacity: o.opacity ?? 0.34 });

/* ------------------------------------------------------------------ far landscape */

/** A soft range of distant rounded mountains whose foot is at `base`. No outlines (they are far away). */
export function mountains(base: number, o: { w?: number; time?: Time; color?: string; seed?: number; height?: number; peaks?: number; snow?: boolean } = {}): string {
  const w = o.w ?? 800;
  const hh = o.height ?? 90;
  const k = o.peaks ?? Math.max(2, Math.round(w / 220));
  const r = rng(o.seed ?? 4);
  const fill = o.color ?? url(MOUNTAIN[o.time ?? 'day']);
  const span = (w + 40) / k;
  let d = `M-20 ${n(base + 4)}L-20 ${n(base - hh * 0.3)}`;
  const tops: Array<[number, number, number]> = [];
  for (let i = 0; i < k; i++) {
    const vx = -20 + i * span;
    const nx = vx + span;
    const px = vx + span * (0.35 + r() * 0.3);
    const py = base - hh * (0.62 + r() * 0.38);
    const ny = base - hh * (0.18 + r() * 0.2);
    tops.push([px, py, span]);
    d += `C${n(vx + span * 0.2)} ${n(base - hh * 0.3)} ${n(px - span * 0.22)} ${n(py)} ${n(px)} ${n(py)}C${n(px + span * 0.22)} ${n(py)} ${n(nx - span * 0.2)} ${n(ny)} ${n(nx)} ${n(ny)}`;
  }
  d += `L${n(w + 20)} ${n(base + 4)}Z`;
  let s = path(d, fill);
  if (o.snow) {
    const hi = [...tops].sort((a, b) => a[1] - b[1]).slice(0, Math.max(1, Math.floor(k / 2)));
    for (const [px, py, sp] of hi) {
      const cw = sp * 0.14;
      const ch = hh * 0.13;
      s += path(`M${n(px - cw)} ${n(py + ch * 0.5)}Q${n(px - cw * 0.5)} ${n(py - 1)} ${n(px)} ${n(py - 0.5)}Q${n(px + cw * 0.5)} ${n(py - 1)} ${n(px + cw)} ${n(py + ch * 0.5)}L${n(px + cw * 0.5)} ${n(py + ch * 0.35)}L${n(px + cw * 0.15)} ${n(py + ch)}L${n(px - cw * 0.25)} ${n(py + ch * 0.4)}L${n(px - cw * 0.6)} ${n(py + ch * 0.75)}Z`, '#FFFFFF', { opacity: 0.9 });
    }
  }
  return s;
}

/**
 * One broad, gently flat-topped mountain (with a snow cap) whose foot centre is (x, base),
 * `w` wide and `h` tall. `clouds` adds a soft cloud ring around its waist.
 */
export function bigMountain(x: number, base: number, w: number, h: number, o: { time?: Time; color?: string; snow?: boolean; clouds?: boolean } = {}): string {
  const fill = o.color ?? url(MOUNTAIN[o.time ?? 'day']);
  const line = o.time === 'night' ? '#4D4996' : o.time === 'sunset' || o.time === 'dawn' ? '#B98AB8' : '#A99CD8';
  const hw = w / 2;
  const d = `M${n(x - hw)} ${n(base)}C${n(x - hw * 0.62)} ${n(base - h * 0.18)} ${n(x - hw * 0.34)} ${n(base - h * 0.86)} ${n(x - hw * 0.16)} ${n(base - h * 0.98)}Q${n(x)} ${n(base - h * 1.05)} ${n(x + hw * 0.2)} ${n(base - h * 0.97)}C${n(x + hw * 0.38)} ${n(base - h * 0.84)} ${n(x + hw * 0.64)} ${n(base - h * 0.2)} ${n(x + hw)} ${n(base)}Z`;
  let s = path(d, fill, { ...stroke(line, 3), 'stroke-opacity': 0.55 });
  s += path(`M${n(x + hw * 0.1)} ${n(base - h * 0.9)}Q${n(x + hw * 0.3)} ${n(base - h * 0.5)} ${n(x + hw * 0.55)} ${n(base - h * 0.15)}`, 'none', { ...stroke(line, 3), opacity: 0.25 });
  if (o.snow !== false) {
    const sy = base - h;
    s += path(
      `M${n(x - hw * 0.24)} ${n(sy + h * 0.13)}Q${n(x - hw * 0.18)} ${n(sy + h * 0.03)} ${n(x - hw * 0.1)} ${n(sy + h * 0.0)}Q${n(x)} ${n(sy - h * 0.04)} ${n(x + hw * 0.14)} ${n(sy + h * 0.01)}Q${n(x + hw * 0.22)} ${n(sy + h * 0.04)} ${n(x + hw * 0.28)} ${n(sy + h * 0.13)}` +
        `L${n(x + hw * 0.2)} ${n(sy + h * 0.1)}L${n(x + hw * 0.15)} ${n(sy + h * 0.2)}L${n(x + hw * 0.08)} ${n(sy + h * 0.11)}L${n(x)} ${n(sy + h * 0.22)}L${n(x - hw * 0.06)} ${n(sy + h * 0.1)}L${n(x - hw * 0.13)} ${n(sy + h * 0.18)}L${n(x - hw * 0.18)} ${n(sy + h * 0.1)}Z`,
      '#FFFFFF',
      stroke(o.time === 'night' ? '#B9B6E8' : '#E2DDF6', 2.5),
    );
  }
  if (o.clouds) {
    const cy = base - h * 0.5;
    s += g(
      ellipse(x - hw * 0.38, cy, hw * 0.24, h * 0.07, '#FFFFFF') + ellipse(x - hw * 0.08, cy + h * 0.04, hw * 0.3, h * 0.08, '#FFFFFF') + ellipse(x + hw * 0.32, cy - h * 0.02, hw * 0.22, h * 0.065, '#FFFFFF'),
      { opacity: 0.75 },
    );
  }
  return s;
}

/** Tiny far-away flat-topped trees standing on y = base (silhouettes, no outline). */
export function farTrees(seed: number, count: number, base: number, o: { w?: number; x?: number; time?: Time; color?: string; s?: number } = {}): string {
  const w = o.w ?? 800;
  const x0 = o.x ?? 0;
  const color = o.color ?? { day: '#C7C98F', sunset: '#C98B93', dawn: '#C9A3A0', night: '#56529A' }[o.time ?? 'day'];
  const r = rng(seed);
  let s = '';
  for (let i = 0; i < count; i++) {
    const x = x0 + (w / count) * (i + 0.2 + r() * 0.6);
    const k = (o.s ?? 1) * (0.7 + r() * 0.6);
    const top = base - 26 * k;
    s += path(`M${n(x)} ${n(base)}L${n(x)} ${n(top)}M${n(x)} ${n(base - 12 * k)}L${n(x - 7 * k)} ${n(top + 2 * k)}M${n(x)} ${n(base - 14 * k)}L${n(x + 8 * k)} ${n(top + 1 * k)}`, 'none', stroke(color, 2.6 * k));
    s += path(`M${n(x - 20 * k)} ${n(top + 2 * k)}Q${n(x - 18 * k)} ${n(top - 7 * k)} ${n(x - 4 * k)} ${n(top - 7 * k)}Q${n(x + 4 * k)} ${n(top - 11 * k)} ${n(x + 12 * k)} ${n(top - 6 * k)}Q${n(x + 22 * k)} ${n(top - 5 * k)} ${n(x + 21 * k)} ${n(top + 2 * k)}Z`, color);
  }
  return g(s);
}

/** A pale band of far plain between `top` and `base` (e.g. the strip in front of the mountains). */
export function farPlain(top: number, base: number, o: { w?: number; time?: Time; color?: string; seed?: number } = {}): string {
  const w = o.w ?? 800;
  const color = o.color ?? { day: '#F6E3AE', sunset: '#F6C39E', dawn: '#F3D3B4', night: '#8079BE' }[o.time ?? 'day'];
  return path(`${wavyEdge(-10, w + 10, top, 6, o.seed ?? 3, Math.max(4, Math.round(w / 160)))}V${n(base + 6)}H-10Z`, color);
}

/* ------------------------------------------------------------------ ground & grass */

export interface GroundOpts {
  w?: number;
  /** Bottom of the picture. */
  h?: number;
  time?: Time;
  /** How hilly the top edge is. */
  wave?: number;
  seed?: number;
  /** Number of little grass-stroke marks (default ≈ w / 34). 0 for none. */
  marks?: number;
  /** Override fill (colour or url()). */
  fill?: string;
  line?: string;
}

/** Golden grassland from a wavy top edge around y down to the bottom, with little grass marks. */
export function savannaGround(y: number, o: GroundOpts = {}): string {
  const w = o.w ?? 800;
  const h = o.h ?? 600;
  const time = o.time ?? 'day';
  const seed = o.seed ?? 7;
  const edge = wavyEdge(-10, w + 10, y, o.wave ?? 12, seed, Math.max(4, Math.round(w / 150)));
  const line = o.line ?? GROUND_LINE[time];
  let s = path(`${edge}V${h + 10}H-10Z`, o.fill ?? url(GROUND[time]));
  s += path(edge, 'none', { ...stroke(line, 3.5), opacity: 0.75 });
  const r = rng(seed + 2);
  const count = o.marks ?? Math.round(w / 34);
  const mark = time === 'night' ? '#5E58A0' : mix(line, P.ink, 0.12);
  for (let i = 0; i < count; i++) {
    const yy = y + 22 + r() * (h - y - 30);
    const k = 0.6 + ((yy - y) / Math.max(1, h - y)) * 0.8;
    const xx = r() * w;
    s += path(`M${n(xx - 7 * k)} ${n(yy)}Q${n(xx - 6 * k)} ${n(yy - 7 * k)} ${n(xx - 9 * k)} ${n(yy - 11 * k)}M${n(xx)} ${n(yy)}Q${n(xx)} ${n(yy - 9 * k)} ${n(xx + 1 * k)} ${n(yy - 14 * k)}M${n(xx + 7 * k)} ${n(yy)}Q${n(xx + 6 * k)} ${n(yy - 7 * k)} ${n(xx + 9 * k)} ${n(yy - 11 * k)}`, 'none', { ...stroke(mark, 2.4 * k), opacity: 0.55 });
  }
  for (let i = 0; i < Math.round(w / 60); i++) s += ellipse(r() * w, y + 30 + r() * (h - y - 40), 2.5 + r() * 2.5, 1.6 + r() * 1.4, time === 'night' ? '#A49CDA' : '#FFF6DE', { opacity: 0.8 });
  return s;
}

/** A tuft of golden grass on (x, base). ≈ 50 wide × 46 tall at s = 1. */
export function grassTuft(x: number, base: number, s: number, o: { color?: string; blades?: number; seeds?: boolean; flip?: boolean } = {}): string {
  const c = o.color ?? SV.grassMid;
  const ln = darken(c, 0.34);
  const k = clamp(o.blades ?? 5, 3, 9);
  let a = '';
  for (let i = 0; i < k; i++) {
    const t = i / (k - 1);
    const bx = (t - 0.5) * 30;
    const hh = 30 + Math.sin(t * Math.PI) * 16 - (i % 2) * 6;
    const lean = (t - 0.5) * 34 + 4;
    a += path(`M${n(bx - 4)} 0Q${n(bx - 3 + lean * 0.3)} ${n(-hh * 0.6)} ${n(bx + lean)} ${n(-hh)}Q${n(bx + 4 + lean * 0.35)} ${n(-hh * 0.55)} ${n(bx + 4)} 0Z`, i % 2 ? c : lighten(c, 0.3), stroke(ln, 2.6));
  }
  if (o.seeds) {
    for (const [sx, sy, rot] of [
      [-12, -40, -20],
      [10, -46, 14],
    ] as const)
      a += path(`M${sx * 0.4} 0Q${sx * 0.6} ${sy * 0.5} ${sx} ${sy}`, 'none', stroke(ln, 2)) + ellipse(sx, sy - 6, 3.4, 8, lighten(c, 0.15), { ...stroke(ln, 2), transform: `rotate(${rot} ${sx} ${sy - 6})` });
  }
  return place(a, x, base, s, !!o.flip);
}

/** A foreground row of tall golden grass from x0 to x1 standing on `base` (frames a picture). */
export function tallGrass(x0: number, x1: number, base: number, o: { color?: string; h?: number; seed?: number; step?: number; seeds?: boolean } = {}): string {
  const c = o.color ?? SV.grassMid;
  const ln = darken(c, 0.34);
  const hh = o.h ?? 80;
  const step = o.step ?? 26;
  const r = rng(o.seed ?? 5);
  let s = '';
  for (let x = x0; x <= x1; x += step) {
    for (let j = 0; j < 3; j++) {
      const bx = x + (j - 1) * step * 0.3 + (r() - 0.5) * 6;
      const bh = hh * (0.55 + r() * 0.45);
      const lean = (r() - 0.5) * 30;
      const col = [c, lighten(c, 0.28), darken(c, 0.06)][(j + Math.round(x)) % 3];
      s += path(`M${n(bx - 5)} ${n(base + 4)}Q${n(bx - 4 + lean * 0.3)} ${n(base - bh * 0.6)} ${n(bx + lean)} ${n(base - bh)}Q${n(bx + 5 + lean * 0.35)} ${n(base - bh * 0.55)} ${n(bx + 5)} ${n(base + 4)}Z`, col, stroke(ln, 2.6));
    }
    if (o.seeds !== false && r() > 0.55) {
      const sh = hh * (0.9 + r() * 0.3);
      const lean = (r() - 0.5) * 20;
      s += path(`M${n(x)} ${n(base)}Q${n(x + lean * 0.3)} ${n(base - sh * 0.6)} ${n(x + lean)} ${n(base - sh)}`, 'none', stroke(ln, 2.2));
      for (let k = 0; k < 4; k++) s += ellipse(x + lean - 3 + (k % 2) * 6, base - sh - 4 + k * 6, 2.6, 5, lighten(c, 0.1), stroke(ln, 1.6));
    }
  }
  return s;
}

/* ------------------------------------------------------------------ trees & plants */

/** One flat canopy layer (acacia style). */
function canopyTier(cx: number, cy: number, w: number, h: number, fill: string, line: string, seed: number): string {
  const k = Math.max(3, Math.round(w / 62));
  const r = rng(seed);
  const x0 = cx - w / 2;
  const yb = cy + h * 0.34;
  const weights = range(k).map(() => 0.8 + r() * 0.45);
  const total = weights.reduce((p, q) => p + q, 0);
  const xs = [x0];
  for (const wt of weights) xs.push(xs[xs.length - 1] + (w * wt) / total);
  let d = `M${n(x0)} ${n(yb)}`;
  const tops: Array<[number, number, number]> = [];
  for (let i = 0; i < k; i++) {
    const xa = xs[i];
    const xb = xs[i + 1];
    const step = xb - xa;
    const yEnd = i === k - 1 ? yb : cy - h * 0.2;
    const top = cy - h * (0.62 + r() * 0.16);
    tops.push([xa, xb, top]);
    const c1x = i === 0 ? xa - h * 0.55 : xa + step * 0.04;
    const c2x = i === k - 1 ? xb + h * 0.55 : xb - step * 0.04;
    d += `C${n(c1x)} ${n(i === 0 ? top + h * 0.1 : top)} ${n(c2x)} ${n(i === k - 1 ? top + h * 0.1 : top)} ${n(xb)} ${n(yEnd)}`;
  }
  d += `Q${n(cx)} ${n(yb + h * 0.22)} ${n(x0)} ${n(yb)}Z`;
  let s = path(d, fill, stroke(line, 4));
  s += path(`M${n(x0 + h * 0.15)} ${n(yb)}Q${n(cx)} ${n(yb + h * 0.2)} ${n(x0 + w - h * 0.15)} ${n(yb)}Q${n(cx)} ${n(yb - h * 0.3)} ${n(x0 + h * 0.15)} ${n(yb)}Z`, darken(fill, 0.12));
  tops.forEach(([xa, xb, top], i) => {
    const step = xb - xa;
    s += path(`M${n(xa + step * 0.18)} ${n(top + h * 0.3)}Q${n(xa + step * 0.3)} ${n(top + h * 0.1)} ${n(xa + step * 0.55)} ${n(top + h * 0.12)}`, 'none', { ...stroke(lighten(fill, 0.5), 3.4), opacity: 0.85 });
    const tx = xa + step * (i % 2 ? 0.62 : 0.4);
    s += path(`M${n(tx - 5)} ${n(cy + h * 0.02)}l5 4l5 -4`, 'none', { ...stroke(line, 2.2), opacity: 0.4 });
  });
  return s + path(d, 'none', stroke(line, 4));
}

export interface AcaciaOpts {
  canopy?: string;
  bark?: string;
  /** Number of flat canopy tiers, 1–3. Default 2. */
  tiers?: number;
  flip?: boolean;
  /** Weaver-bird nests hanging under the canopy (0–4). */
  nests?: number;
  /** Little songbirds perched on top (0–3); colours from `birdColors` (cycled). */
  birds?: number;
  birdColors?: string[];
  /** Round blossom puffs on the canopy (colour), or false. */
  blossoms?: string | false;
  /** Rope swing (seat colour) hanging from the right branch, or false. */
  swing?: string | false;
}

const ACACIA_TIERS: Array<[number, number, number, number]> = [
  [0, -170, 300, 52],
  [-8, -210, 200, 44],
  [6, -242, 116, 38],
];
const ACACIA_NESTS: Array<[number, number]> = [
  [-104, -134],
  [-56, -132],
  [64, -133],
  [112, -137],
];
const acaciaBirdSlots = (tiers: number): Array<[number, number]> => {
  const top = [-200, -236, -264][tiers - 1];
  return [
    [-30, top],
    [30, top + 2],
    [tiers > 1 ? -126 : 110, tiers > 1 ? -196 : -198],
  ];
};

/**
 * Flat-topped acacia tree, trunk foot at (x, base). ≈ 310 wide × 215 tall (1 tier) / 245 (2) /
 * 270 (3) at s = 1. Weaver nests, perched birds, blossoms and a swing are all optional.
 */
export function acacia(x: number, base: number, s: number, o: AcaciaOpts = {}): string {
  const c = o.canopy ?? SV.leaf;
  const cl = darken(c, 0.4);
  const bark = o.bark ?? SV.bark;
  const bl = darken(bark, 0.42);
  const tiers = clamp(o.tiers ?? 2, 1, 3);
  let a = gshadow(0, 0, 74, 9);
  const trunk = 'M0 0Q-6 -50 -4 -96';
  const limbs = 'M-4 -96Q-30 -124 -92 -160M-4 -96Q28 -128 80 -162M-6 -110Q-14 -150 6 -196';
  const twigs = 'M-52 -134Q-62 -152 -56 -170M44 -136Q54 -152 50 -172M-70 -150L-110 -164M64 -152L112 -166';
  a += path(twigs, 'none', stroke(bl, 9)) + path(limbs, 'none', stroke(bl, 17)) + path(trunk, 'none', stroke(bl, 25));
  a += path('M-16 2Q-10 -6 -8 -16L8 -16Q8 -6 16 2Z', bark, stroke(bl, 3.5));
  a += path(twigs, 'none', stroke(bark, 4)) + path(limbs, 'none', stroke(bark, 10)) + path(trunk, 'none', stroke(bark, 18));
  a += path('M-6 -10Q-9 -50 -8 -86M-30 -124Q-50 -138 -72 -150', 'none', { ...stroke(lighten(bark, 0.4), 3), opacity: 0.7 });
  for (let i = tiers - 1; i >= 0; i--) {
    const [tx, ty, tw, th] = ACACIA_TIERS[i];
    a += canopyTier(tx, ty, tw, th, i === 0 ? c : lighten(c, 0.08 * i), cl, 11 + i * 7);
  }
  if (o.blossoms) {
    const bc = o.blossoms;
    for (const [bx, by] of [
      [-120, -176],
      [-80, -190],
      [-30, -180],
      [30, -186],
      [96, -178],
      [-46, -222],
      [20, -216],
      [60, -214],
    ].slice(0, tiers > 1 ? 8 : 5))
      a += circle(bx, by, 6, bc, stroke(darken(bc, 0.3), 2)) + circle(bx - 1.6, by - 1.6, 2, '#FFFFFF', { opacity: 0.7 });
  }
  const nests = clamp(o.nests ?? 0, 0, 4);
  for (let i = 0; i < nests; i++) {
    const [nx, ny] = ACACIA_NESTS[i];
    let nest = path(`M${nx} ${ny - 26}V${ny - 14}`, 'none', stroke(SV.thatchLine, 2.4));
    nest += path(`M${nx - 12} ${ny - 4}C${nx - 14} ${ny - 18} ${nx - 6} ${ny - 16} ${nx} ${ny - 16}C${nx + 8} ${ny - 16} ${nx + 14} ${ny - 16} ${nx + 12} ${ny - 2}C${nx + 10} ${ny + 10} ${nx + 4} ${ny + 14} ${nx} ${ny + 14}C${nx - 6} ${ny + 14} ${nx - 10} ${ny + 8} ${nx - 12} ${ny - 4}Z`, SV.thatch, stroke(SV.thatchLine, 2.8));
    nest += path(`M${nx - 10} ${ny - 6}Q${nx} ${ny - 2} ${nx + 10} ${ny - 6}M${nx - 9} ${ny + 2}Q${nx} ${ny + 6} ${nx + 9} ${ny + 2}`, 'none', { ...stroke(SV.thatchLine, 1.8), opacity: 0.6 });
    nest += ellipse(nx + 1, ny + 9, 4, 3.4, '#8A5A3E');
    nest += path(`M${nx - 6} ${ny - 16}l-5 -5M${nx + 6} ${ny - 16}l4 -6`, 'none', stroke(SV.thatchLine, 2));
    a += g(nest, { transform: `translate(${nx} ${ny - 18}) scale(1.5) translate(${-nx} ${-(ny - 18)})` });
  }
  if (o.swing) {
    const sc = o.swing;
    a += path('M52 -150V-62M84 -156V-62', 'none', stroke('#B98A5E', 3)) + rect(44, -66, 48, 10, 4, sc, stroke(darken(sc, 0.34), 3));
  }
  const birds = clamp(o.birds ?? 0, 0, 3);
  const cols = o.birdColors ?? SV.birds;
  acaciaBirdSlots(tiers)
    .slice(0, birds)
    .forEach(([bx, by], i) => (a += songbird(bx, by + 5, 1.2, { color: cols[i % cols.length], flip: i === 1 })));
  return place(a, x, base, s, !!o.flip);
}

/** Scene points of an acacia's nests and perched birds (for counting badges). Same args as acacia(). */
export function acaciaPoints(x: number, base: number, s: number, o: Pick<AcaciaOpts, 'tiers' | 'nests' | 'birds' | 'flip'> = {}): { nests: Array<[number, number]>; birds: Array<[number, number]> } {
  const tiers = clamp(o.tiers ?? 2, 1, 3);
  return {
    nests: ACACIA_NESTS.slice(0, clamp(o.nests ?? 0, 0, 4)).map(([lx, ly]) => toScene(x, base, s, o.flip, lx, ly + 7)),
    birds: acaciaBirdSlots(tiers)
      .slice(0, clamp(o.birds ?? 0, 0, 3))
      .map(([lx, ly]) => toScene(x, base, s, o.flip, lx, ly - 18)),
  };
}

export interface BaobabOpts {
  /** Little treehouse in the crown (default true). */
  treehouse?: boolean;
  /** Treehouse wall colour, roof (thatch) colour and door colour. */
  house?: string;
  roof?: string;
  door?: string;
  /** Round treehouse window glowing (night) or sky-blue glass. */
  lit?: boolean;
  /** Rope ladder hanging down the trunk. */
  ladder?: boolean;
  /** Bunting under the treehouse roof (colours), or false. */
  bunting?: string[] | false;
  /** Leaf puffs on the branch tips (false = bare dry-season branches). */
  leaves?: boolean;
  leaf?: string;
  /** Hanging velvet fruit pods (0–6). */
  fruit?: number;
  /** A round hollow in the trunk. */
  hollow?: boolean;
  flip?: boolean;
}

const BAOBAB_FRUIT: Array<[number, number]> = [
  [-104, -240],
  [108, -236],
  [-138, -250],
  [142, -244],
  [-116, -286],
  [118, -282],
];

/**
 * Giant baobab, trunk foot at (x, base). Trunk ≈ 235 wide; ≈ 380 wide with the leafy crown;
 * ≈ 360 tall at s = 1 without the treehouse, ≈ 410 tall with it. The hollow (if any) is at
 * local (24, −120); the treehouse platform is at local y −246.
 */
export function baobab(x: number, base: number, s: number, o: BaobabOpts = {}): string {
  const ln = SV.baobabLine;
  const leaf = o.leaf ?? SV.leaf;
  const ll = darken(leaf, 0.4);
  const house = o.treehouse !== false;
  let a = gshadow(0, 2, 130, 12);
  // crown branches (behind the trunk dome)
  const br: Array<[string, number, number]> = [
    ['M-46 -224Q-92 -246 -136 -248', -136, -248],
    ['M-30 -232Q-64 -276 -92 -300', -92, -300],
    ['M-4 -236Q-8 -282 0 -318', 0, -318],
    ['M28 -232Q60 -274 92 -296', 92, -296],
    ['M46 -224Q94 -244 140 -242', 140, -242],
  ];
  const brD = br.map(([d]) => d).join('');
  a += path(brD, 'none', stroke(ln, 26)) + path(brD, 'none', stroke('#E6C8B8', 19));
  a += path('M-60 -236Q-100 -254 -128 -252M60 -236Q100 -252 132 -248', 'none', { ...stroke('#FFFFFF', 3), opacity: 0.4 });
  if (o.leaves !== false) {
    for (const [, ex, ey] of br) {
      if (house && ex === 0) continue;
      a += puff(
        [
          [ex - 22, ey + 4, 24],
          [ex + 2, ey - 12, 28],
          [ex + 26, ey + 2, 22],
          [ex + 2, ey + 12, 22],
        ],
        leaf,
        ll,
        4,
      );
      a += path(`M${ex - 10} ${ey - 20}Q${ex + 2} ${ey - 30} ${ex + 14} ${ey - 24}`, 'none', { ...stroke(lighten(leaf, 0.45), 3), opacity: 0.9 });
    }
  } else {
    for (const [, ex, ey] of br) a += path(`M${ex} ${ey}l-10 -14M${ex} ${ey}l12 -12`, 'none', stroke(ln, 7)) + path(`M${ex} ${ey}l-10 -14M${ex} ${ey}l12 -12`, 'none', stroke('#E6C8B8', 3));
  }
  // trunk: a fat bottle with a domed top
  const trunk = 'M-116 0C-102 -8 -96 -24 -96 -52C-96 -120 -88 -180 -76 -230C-60 -254 60 -254 76 -230C88 -180 96 -120 96 -52C96 -24 102 -8 116 0Q0 12 -116 0Z';
  a += path(trunk, url('svBaobab'), stroke(ln, 4.5));
  a += path('M-66 -16Q-76 -100 -56 -210M-28 -8Q-36 -110 -22 -228M18 -6Q28 -100 18 -214M58 -14Q70 -90 54 -200', 'none', { ...stroke(ln, 2.6), opacity: 0.3 });
  a += path('M-86 -70q12 6 24 0M40 -150q12 6 22 0M-46 -180q10 5 20 0M56 -60q12 6 24 0', 'none', { ...stroke(ln, 2.6), opacity: 0.4 });
  a += path('M-78 -170Q-86 -100 -82 -40', 'none', { ...stroke('#FFFFFF', 7), opacity: 0.35 });
  a += path('M-118 0Q-112 -14 -96 -12M118 0Q112 -14 96 -12M-30 6Q-26 -6 -12 -4', 'none', stroke(ln, 3));
  if (o.hollow) a += ellipse(24, -120, 20, 28, '#8A5A55', stroke(ln, 4)) + path('M8 -134Q24 -152 40 -134', 'none', { ...stroke('#F7E2D6', 4), opacity: 0.8 }) + ellipse(24, -110, 13, 15, '#6E4446', { opacity: 0.6 });
  // fruit pods hang from the side branches
  const fruit = clamp(o.fruit ?? 0, 0, 6);
  for (let i = 0; i < fruit; i++) {
    const [fx, fy] = BAOBAB_FRUIT[i];
    a += path(`M${fx} ${fy - 20}V${fy - 10}`, 'none', stroke('#9C8A62', 3)) + ellipse(fx, fy + 9, 14, 21, '#F2DCAA', stroke('#A88A5A', 3)) + path(`M${fx - 6} ${fy + 22}Q${fx} ${fy + 27} ${fx + 6} ${fy + 22}`, 'none', { ...stroke('#A88A5A', 2), opacity: 0.5 }) + ellipse(fx - 5, fy + 1, 3.4, 6, '#FFFFFF', { opacity: 0.6 });
  }
  if (o.ladder !== false && house) {
    a += path('M-56 -258L-60 -20M-30 -258L-34 -20', 'none', stroke('#B98A5E', 3.4));
    for (let i = 0; i < 9; i++) {
      const yy = -238 + i * 26;
      a += path(`M${-58 + i * 0.2} ${yy}H${-32 + i * 0.2}`, 'none', stroke(SV.woodLine, 7)) + path(`M${-58 + i * 0.2} ${yy}H${-32 + i * 0.2}`, 'none', stroke(SV.wood, 3.5));
    }
  }
  if (house) a += treehouse(0, -246, o);
  return place(a, x, base, s, !!o.flip);
}

/** The little treehouse that sits on the baobab crown (platform at local y). */
function treehouse(cx: number, py: number, o: BaobabOpts): string {
  const wall = o.house ?? SV.wall;
  const wl = darken(wall, 0.36);
  const roof = o.roof ?? url('svThatch');
  const rl = SV.thatchLine;
  const door = o.door ?? SV.coral;
  let a = '';
  // platform and railing
  a += rect(cx - 92, py - 12, 184, 16, 5, url('svWood'), stroke(SV.woodLine, 3.5));
  a += path(`M${cx - 92} ${py - 4}H${cx + 92}`, 'none', { ...stroke(SV.woodLine, 2), opacity: 0.45 });
  // hut walls
  a += path(`M${cx - 52} ${py - 12}V${py - 78}H${cx + 52}V${py - 12}Z`, wall, stroke(wl, 4));
  a += rect(cx + 30, py - 78, 22, 66, 0, darken(wall, 0.06));
  a += path(`M${cx - 52} ${py - 12}V${py - 78}H${cx + 52}V${py - 12}Z`, 'none', stroke(wl, 4));
  a += path(`M${cx - 52} ${py - 30}H${cx + 52}`, 'none', stroke(SV.coral, 5)) + path(`M${cx - 52} ${py - 24}H${cx + 52}`, 'none', stroke(SV.marigold, 4));
  // door + round window
  a += path(`M${cx + 6} ${py - 12}V${py - 50}Q${cx + 20} ${py - 66} ${cx + 34} ${py - 50}V${py - 12}Z`, door, stroke(darken(door, 0.34), 3.5)) + circle(cx + 28, py - 32, 2.4, darken(door, 0.4));
  a += circle(cx - 24, py - 50, 14, o.lit ? '#FFE48A' : '#CDEFFF', stroke(wl, 3.5)) + path(`M${cx - 38} ${py - 50}H${cx - 10}M${cx - 24} ${py - 64}V${py - 36}`, 'none', stroke(wl, 2.6));
  if (o.lit) a = softGlow(cx - 24, py - 50, 40, '#FFE9A0', 1.1) + a;
  else a += path(`M${cx - 31} ${py - 56}Q${cx - 28} ${py - 60} ${cx - 23} ${py - 60}`, 'none', { ...stroke('#FFFFFF', 2.6), opacity: 0.9 });
  // railing posts
  for (let i = 0; i < 7; i++) {
    const rx = cx - 86 + i * 28.7;
    if (rx > cx - 56 && rx < cx + 56) continue;
    a += path(`M${n(rx)} ${py - 12}V${py - 36}`, 'none', stroke(SV.woodLine, 6)) + path(`M${n(rx)} ${py - 12}V${py - 36}`, 'none', stroke(SV.wood, 3));
  }
  a += path(`M${cx - 90} ${py - 34}H${cx - 54}M${cx + 54} ${py - 34}H${cx + 90}`, 'none', stroke(SV.woodLine, 7)) + path(`M${cx - 90} ${py - 34}H${cx - 54}M${cx + 54} ${py - 34}H${cx + 90}`, 'none', stroke(SV.wood, 3.5));
  // thatched cone roof with a fringe
  const ry = py - 74;
  a += path(`M${cx - 74} ${ry + 6}Q${cx} ${ry + 20} ${cx + 74} ${ry + 6}L${cx + 6} ${ry - 74}Q${cx} ${ry - 80} ${cx - 6} ${ry - 74}Z`, roof, stroke(rl, 4));
  a += path(`M${cx - 30} ${ry - 18}L${cx - 4} ${ry - 66}M${cx + 2} ${ry + 10}V${ry - 60}M${cx + 34} ${ry - 18}L${cx + 8} ${ry - 64}M${cx - 54} ${ry + 2}L${cx - 22} ${ry - 40}M${cx + 56} ${ry + 2}L${cx + 26} ${ry - 40}`, 'none', { ...stroke(rl, 2.4), opacity: 0.45 });
  let fringe = `M${cx - 74} ${ry + 6}`;
  for (let i = 0; i < 10; i++) {
    const x0 = cx - 74 + i * 14.8;
    fringe += `Q${n(x0 + 7.4)} ${n(ry + 22 + (i % 2) * 3 - Math.abs(i - 4.5) * 0.6)} ${n(x0 + 14.8)} ${n(ry + 6 + 14 * (1 - ((x0 + 14.8 - cx) / 74) ** 2))}`;
  }
  a += path(`${fringe}`, 'none', stroke(rl, 3));
  a += path(`M${cx - 50} ${ry - 14}Q${cx - 34} ${ry - 40} ${cx - 16} ${ry - 58}`, 'none', { ...stroke('#FFFFFF', 4), opacity: 0.45 });
  a += circle(cx, ry - 78, 6, SV.thatchDeep, stroke(rl, 3));
  if (o.bunting) a += bunting(cx - 72, ry + 16, cx + 72, ry + 16, { colors: o.bunting, flags: 6, sag: 12, size: 13 });
  return a;
}

/** Scene points of baobab fruit pods (for counting badges). */
export function baobabFruitPoints(x: number, base: number, s: number, count: number, flip = false): Array<[number, number]> {
  return BAOBAB_FRUIT.slice(0, clamp(count, 0, 6)).map(([lx, ly]) => toScene(x, base, s, flip, lx, ly + 9));
}

const BUSH_BERRIES: Array<[number, number]> = [
  [-40, -28],
  [-16, -58],
  [16, -52],
  [42, -24],
  [-20, -24],
  [10, -26],
  [-2, -44],
  [30, -38],
];

/** Round leafy bush on (x, base). ≈ 120 wide × 75 tall at s = 1. `berries` 0–8, or `flowers` colour. */
export function bush(x: number, base: number, s: number, o: { color?: string; berries?: number; berry?: string; flowers?: string | false; flip?: boolean } = {}): string {
  const c = o.color ?? SV.leafDeep;
  const ln = darken(c, 0.38);
  let a = gshadow(0, 0, 58, 7);
  a += puff(
    [
      [-38, -22, 22],
      [-14, -42, 30],
      [20, -38, 28],
      [44, -18, 18],
      [2, -20, 22],
    ],
    c,
    ln,
    4,
  );
  a += path('M-30 -38Q-22 -52 -8 -58M8 -54Q20 -62 32 -54', 'none', { ...stroke(lighten(c, 0.45), 3.4), opacity: 0.85 });
  a += path('M-28 -14q5 -5 10 0M12 -22q5 -5 10 0M-8 -36q5 -5 10 0', 'none', { ...stroke(ln, 2.2), opacity: 0.5 });
  const k = clamp(o.berries ?? 0, 0, 8);
  const bc = o.berry ?? SV.coral;
  for (let i = 0; i < k; i++) {
    const [bx, by] = BUSH_BERRIES[i];
    a += circle(bx, by, 8, bc, stroke(darken(bc, 0.35), 2.4)) + circle(bx - 2.4, by - 2.6, 2.4, '#FFFFFF', { opacity: 0.85 });
  }
  if (o.flowers) for (const [bx, by] of BUSH_BERRIES.slice(0, 6)) a += bloomHead(bx, by, 7, o.flowers);
  return place(a, x, base, s, !!o.flip);
}

/** Scene points of a bush's berries. */
export const bushBerryPoints = (x: number, base: number, s: number, count: number, flip = false): Array<[number, number]> => BUSH_BERRIES.slice(0, clamp(count, 0, 8)).map(([lx, ly]) => toScene(x, base, s, flip, lx, ly));

/** Small five-petal flower head centred on (x, y). */
function bloomHead(x: number, y: number, r: number, color: string, center: string = SV.marigold): string {
  const ln = darken(color, 0.32);
  let a = '';
  for (let i = 0; i < 5; i++) {
    const [px, py] = polar(x, y, r * 0.95, -90 + i * 72);
    a += circle(px, py, r * 0.7, color, stroke(ln, Math.max(1.2, r * 0.18)));
  }
  for (let i = 0; i < 5; i++) {
    const [px, py] = polar(x, y, r * 0.95, -90 + i * 72);
    a += circle(px, py, r * 0.5, color);
  }
  return a + circle(x, y, r * 0.45, center, stroke(darken(center, 0.3), Math.max(1, r * 0.14)));
}

export type BloomKind = 'daisy' | 'star' | 'cup';

/** A little wildflower on a stem standing on (x, base). ≈ 40 tall at s = 1. */
export function bloom(x: number, base: number, s: number, color: string = SV.pink, o: { kind?: BloomKind; stem?: number; lean?: number } = {}): string {
  const hh = o.stem ?? 30;
  const lean = o.lean ?? 0;
  const top: [number, number] = [lean, -hh];
  let a = path(`M0 0Q${n(lean * 0.2)} ${n(-hh * 0.5)} ${n(top[0])} ${n(top[1])}`, 'none', stroke(SV.leafLine, 5)) + path(`M0 0Q${n(lean * 0.2)} ${n(-hh * 0.5)} ${n(top[0])} ${n(top[1])}`, 'none', stroke(SV.leafDeep, 2.6));
  a += path(`M${n(lean * 0.1)} -8Q-12 -16 -14 -8Q-8 -4 ${n(lean * 0.1)} -8Z`, SV.leafDeep, stroke(SV.leafLine, 2));
  const kind = o.kind ?? 'daisy';
  const ln = darken(color, 0.32);
  if (kind === 'daisy') a += bloomHead(top[0], top[1], 9, color);
  else if (kind === 'star') {
    let d = '';
    for (let i = 0; i < 10; i++) {
      const [px, py] = polar(top[0], top[1], i % 2 ? 5 : 13, -90 + i * 36);
      d += `${i ? 'L' : 'M'}${n(px)} ${n(py)}`;
    }
    a += path(d + 'Z', color, stroke(ln, 2.4)) + circle(top[0], top[1], 4, SV.marigold, stroke(darken(SV.marigold, 0.3), 1.6));
  } else {
    a += path(`M${n(top[0] - 11)} ${n(top[1] - 12)}L${n(top[0] - 5)} ${n(top[1] - 6)}L${n(top[0])} ${n(top[1] - 14)}L${n(top[0] + 5)} ${n(top[1] - 6)}L${n(top[0] + 11)} ${n(top[1] - 12)}Q${n(top[0] + 12)} ${n(top[1] + 6)} ${n(top[0])} ${n(top[1] + 6)}Q${n(top[0] - 12)} ${n(top[1] + 6)} ${n(top[0] - 11)} ${n(top[1] - 12)}Z`, color, stroke(ln, 2.4));
  }
  return place(a, x, base, s);
}

/** Deterministic patch of wildflowers in a box. `colors` cycle. */
export function flowerPatch(seed: number, count: number, box: { x: number; y: number; w: number; h: number }, colors: string[] = [SV.pink, SV.marigold, '#FFFFFF', SV.violet], o: { s?: number; kinds?: BloomKind[] } = {}): string {
  const r = rng(seed + 9);
  const kinds = o.kinds ?? ['daisy', 'star', 'cup'];
  return scatter(seed, count, box, 26)
    .sort((p, q) => p[1] - q[1])
    .map(([x, y], i) => bloom(x, y, (o.s ?? 1) * (0.7 + r() * 0.4), colors[i % colors.length], { kind: kinds[i % kinds.length], lean: (r() - 0.5) * 12 }))
    .join('');
}

/** Aloe rosette on (x, base) with up to 3 flower spikes. ≈ 90 wide × 70 tall (+ spikes ≈ 130). */
export function aloe(x: number, base: number, s: number, o: { color?: string; spikes?: number; flower?: string; flip?: boolean } = {}): string {
  const c = o.color ?? '#9FD6B8';
  const ln = darken(c, 0.4);
  const fl = o.flower ?? SV.coral;
  let a = gshadow(0, 0, 44, 6);
  const k = clamp(o.spikes ?? 2, 0, 3);
  const spikes: Array<[number, number]> = [
    [4, -128],
    [-26, -110],
    [30, -104],
  ];
  for (let i = 0; i < k; i++) {
    const [sx, sy] = spikes[i];
    a += path(`M${sx * 0.3} -30Q${sx * 0.6} ${sy * 0.6} ${sx} ${sy + 28}`, 'none', stroke(darken('#C9B37A', 0.3), 6)) + path(`M${sx * 0.3} -30Q${sx * 0.6} ${sy * 0.6} ${sx} ${sy + 28}`, 'none', stroke('#D9C690', 3));
    for (let j = 5; j >= 0; j--) {
      const fy = sy + j * 6;
      const col = mix(fl, SV.marigold, j / 6);
      for (const side of [-1, 1]) {
        const fx = sx + side * (3 + j * 0.9);
        a += ellipse(fx, fy + 3, 3.2, 6, col, { ...stroke(darken(fl, 0.36), 1.8), transform: `rotate(${side * 24} ${n(fx)} ${n(fy + 3)})` });
      }
    }
    a += ellipse(sx, sy - 2, 3.4, 6, fl, stroke(darken(fl, 0.36), 1.8));
  }
  const leaves: Array<[number, number, number]> = [
    [-44, -34, -1],
    [44, -36, 1],
    [-26, -58, -1],
    [24, -60, 1],
    [-2, -70, 0],
    [-36, -16, -1],
    [38, -16, 1],
  ];
  for (const [lx, ly, side] of leaves) {
    const d = `M${n(-8 + side * 2)} 0Q${n(lx * 0.4 - side * 6)} ${n(ly * 0.6)} ${n(lx)} ${n(ly)}Q${n(lx * 0.5 + side * 10)} ${n(ly * 0.3)} ${n(8 + side * 2)} 0Z`;
    a += path(d, side === 0 ? lighten(c, 0.15) : c, stroke(ln, 3));
    a += path(`M${n(lx * 0.3)} ${n(ly * 0.3)}l${side * 4 || 3} -2M${n(lx * 0.55)} ${n(ly * 0.55)}l${side * 4 || 3} -2`, 'none', { ...stroke('#FFFFFF', 2.4), opacity: 0.7 });
  }
  return place(a, x, base, s, !!o.flip);
}

/** Water reeds with optional cattail heads on (x, base). `count` 2–7 blades. ≈ 60 wide × 90 tall. */
export function reeds(x: number, base: number, s: number, o: { count?: number; color?: string; cattails?: boolean; flip?: boolean } = {}): string {
  const c = o.color ?? '#9BD69A';
  const ln = darken(c, 0.4);
  const k = clamp(o.count ?? 5, 2, 7);
  let a = '';
  for (let i = 0; i < k; i++) {
    const t = i / (k - 1);
    const bx = (t - 0.5) * 34;
    const hh = 60 + Math.sin(t * Math.PI) * 30 - (i % 2) * 12;
    const lean = (t - 0.5) * 26;
    a += path(`M${n(bx - 3.5)} 0Q${n(bx - 2 + lean * 0.4)} ${n(-hh * 0.6)} ${n(bx + lean)} ${n(-hh)}Q${n(bx + 3.5 + lean * 0.4)} ${n(-hh * 0.6)} ${n(bx + 3.5)} 0Z`, i % 2 ? c : lighten(c, 0.2), stroke(ln, 2.4));
    if (o.cattails !== false && i % 2 === 1) a += rect(bx + lean * 0.62 - 4.5, -hh * 0.82 - 12, 9, 22, 4.5, '#C9906A', stroke('#8A5A3E', 2.2));
  }
  return place(a, x, base, s, !!o.flip);
}

/** Lily pad floating at (x, y) with an optional flower (colour) or false. ≈ 50 wide at s = 1. */
export function waterLily(x: number, y: number, s: number, o: { flower?: string | false; pad?: string; rot?: number } = {}): string {
  const pad = o.pad ?? '#8FD69A';
  const pl = darken(pad, 0.38);
  let a = path('M0 0L22.6 -3.8A24 11 0 1 0 22.6 3.8Z', pad, stroke(pl, 2.8)) + path('M-14 -2Q-4 -6 6 -4', 'none', { ...stroke(lighten(pad, 0.45), 2.4), opacity: 0.85 });
  if (o.flower !== false) {
    const fc = o.flower ?? '#FFB8D6';
    const fl = darken(fc, 0.3);
    a += path('M-12 -4Q-14 -16 -6 -14L-2 -24L4 -14Q12 -16 10 -4Z', fc, stroke(fl, 2.4)) + path('M-6 -4Q-6 -12 -2 -16Q2 -12 4 -4', 'none', stroke(fl, 1.8)) + circle(-1, -6, 2.6, SV.marigold);
  }
  return place(a, x, y, s, false, o.rot ?? 0);
}

/* ------------------------------------------------------------------ rocks & earth */

/** One rounded boulder standing on (x, base), `w` wide × `h` tall. */
export function boulder(x: number, base: number, w: number, h: number, o: { color?: string; line?: string; lichen?: string | false; crack?: boolean; shadow?: boolean } = {}): string {
  const fill = o.color ?? url('svRock');
  const ln = o.line ?? SV.rockLine;
  const hw = w / 2;
  const d = `M${n(x - hw)} ${n(base)}C${n(x - hw - 2)} ${n(base - h * 0.7)} ${n(x - hw * 0.55)} ${n(base - h)} ${n(x - hw * 0.05)} ${n(base - h)}C${n(x + hw * 0.6)} ${n(base - h * 1.01)} ${n(x + hw + 3)} ${n(base - h * 0.62)} ${n(x + hw)} ${n(base)}Q${n(x)} ${n(base + Math.min(8, h * 0.08))} ${n(x - hw)} ${n(base)}Z`;
  let s = o.shadow === false ? '' : gshadow(x, base, hw * 1.05, Math.max(4, h * 0.08), 0.14);
  s += path(d, fill, stroke(ln, 4));
  s += path(`M${n(x + hw * 0.3)} ${n(base - h * 0.08)}Q${n(x + hw * 0.75)} ${n(base - h * 0.3)} ${n(x + hw * 0.8)} ${n(base - h * 0.62)}`, 'none', { ...stroke(ln, 3), opacity: 0.25 });
  if (o.crack !== false && w > 40) s += path(`M${n(x + hw * 0.1)} ${n(base - h * 0.95)}l${n(-w * 0.04)} ${n(h * 0.16)}l${n(w * 0.05)} ${n(h * 0.1)}`, 'none', { ...stroke(ln, 2.4), opacity: 0.5 });
  if (o.lichen !== false) {
    const lc = o.lichen ?? '#B8E2B0';
    s += ellipse(x - hw * 0.3, base - h * 0.35, w * 0.06, h * 0.045, lc, { opacity: 0.9 }) + ellipse(x + hw * 0.35, base - h * 0.55, w * 0.04, h * 0.03, lc, { opacity: 0.9 });
  }
  s += shine(x - hw * 0.42, base - h * 0.72, w * 0.12, h * 0.08, -30, 0.55);
  return s;
}

/** Boulder slots of a kopje in units of (w, h): [cx, bottom, halfW, height]. Order = how many show. */
const KOPJE_SLOTS: Array<[number, number, number, number]> = [
  [-0.22, 0, 0.3, 0.5],
  [0.2, 0, 0.28, 0.44],
  [-0.02, 0.4, 0.24, 0.48],
  [-0.42, 0, 0.13, 0.22],
  [0.42, 0, 0.12, 0.2],
  [0.06, 0.84, 0.12, 0.16],
  [0.3, 0.38, 0.15, 0.24],
];
const KOPJE_Z = [5, 2, 6, 0, 1, 3, 4];

/**
 * A kopje: a friendly pile of rounded granite boulders on (x, base), `w` wide and `h` tall.
 * `boulders` 3–7 (count differences!). Use kopjeTop() to stand someone on the summit.
 */
export function kopje(x: number, base: number, w: number, h: number, o: { color?: string; boulders?: number; grass?: boolean; bush?: string | false; lichen?: string | false; flip?: boolean } = {}): string {
  const k = clamp(o.boulders ?? 5, 3, 7);
  const f = o.flip ? -1 : 1;
  let s = gshadow(x, base, w * 0.55, Math.max(6, h * 0.06), 0.16);
  if (o.bush) s += bush(x - f * w * 0.36, base - h * 0.16, w / 380, { color: o.bush });
  for (const i of KOPJE_Z) {
    if (i >= k) continue;
    const [cx, bottom, hw, hh] = KOPJE_SLOTS[i];
    s += boulder(x + f * cx * w, base - bottom * h, hw * 2 * w, hh * h, { color: o.color, lichen: o.lichen, shadow: false, crack: i < 3 });
  }
  if (o.grass !== false) s += grassTuft(x - w * 0.5, base + 2, w / 300) + grassTuft(x + w * 0.52, base + 2, w / 340, { flip: true }) + grassTuft(x + w * 0.04, base + 4, w / 420);
  return s;
}

/** Where a character can stand on top of a kopje (same args as kopje()). */
export function kopjeTop(x: number, base: number, w: number, h: number, boulders = 5, flip = false): [number, number] {
  const k = clamp(boulders, 3, 7);
  const f = flip ? -1 : 1;
  if (k >= 6) return [x + f * 0.06 * w, base - h * 0.99];
  return [x - f * 0.02 * w, base - h * 0.86];
}

/** Scene centres of a kopje's boulders (for counting badges), in slot order. */
export function kopjeBoulderPoints(x: number, base: number, w: number, h: number, boulders = 5, flip = false): Array<[number, number]> {
  const f = flip ? -1 : 1;
  return KOPJE_SLOTS.slice(0, clamp(boulders, 3, 7)).map(([cx, bottom, , hh]) => [x + f * cx * w, base - (bottom + hh * 0.5) * h] as [number, number]);
}

const MOUND_HOLES: Array<[number, number, number]> = [
  [-12, -38, 12],
  [15, -76, 11],
  [18, -20, 10],
  [-4, -114, 8.5],
];

/** A tall knobbly termite mound on (x, base). ≈ 125 wide × 165 tall at s = 1 (3 spires). */
export function termiteMound(x: number, base: number, s: number, o: { color?: string; spires?: number; holes?: number; bird?: string | false; grass?: boolean; flip?: boolean } = {}): string {
  const fill = o.color ?? url('svMound');
  const ln = o.color ? darken(o.color, 0.4) : SV.earthLine;
  const lt = o.color ? lighten(o.color, 0.4) : '#FFE4D4';
  const k = clamp(o.spires ?? 3, 1, 3);
  let a = gshadow(0, 0, 60, 8);
  if (k >= 2) a += path('M-60 0C-62 -34 -54 -82 -44 -104Q-34 -118 -24 -104C-16 -80 -12 -40 -10 0Z', fill, stroke(ln, 4));
  if (k >= 3) a += path('M12 0C14 -34 24 -74 34 -90Q44 -104 54 -90C62 -66 62 -32 60 0Z', fill, stroke(ln, 4));
  a += path('M-38 0C-40 -40 -28 -96 -18 -132C-12 -152 -2 -162 6 -160C16 -158 20 -142 22 -120C26 -82 34 -36 34 0Q0 8 -38 0Z', fill, stroke(ln, 4));
  a += path('M-26 -40Q-6 -34 22 -42M-22 -84Q-2 -78 22 -86M-14 -124Q0 -120 16 -126', 'none', { ...stroke(ln, 2.4), opacity: 0.35 });
  a += path('M-14 -120Q-22 -80 -26 -30', 'none', { ...stroke(lt, 5), opacity: 0.6 });
  if (k >= 2) a += path('M-44 -76Q-50 -46 -52 -16', 'none', { ...stroke(lt, 4), opacity: 0.5 });
  const holes = clamp(o.holes ?? 2, 0, 4);
  for (let i = 0; i < holes; i++) {
    const [hx, hy, hr] = MOUND_HOLES[i];
    a += ellipse(hx, hy, hr, hr * 1.25, darken(o.color ?? SV.earth, 0.42), stroke(ln, 2.4));
  }
  if (o.grass !== false) a += grassTuft(-44, 2, 0.6) + grassTuft(46, 2, 0.55, { flip: true });
  if (o.bird) a += songbird(4, -158, 0.85, { color: o.bird });
  return place(a, x, base, s, !!o.flip);
}

/** Scene centres of the holes in a termite mound. */
export const moundHolePoints = (x: number, base: number, s: number, holes: number, flip = false): Array<[number, number]> => MOUND_HOLES.slice(0, clamp(holes, 0, 4)).map(([lx, ly]) => toScene(x, base, s, flip, lx, ly));

/* ------------------------------------------------------------------ water */

export interface PondOpts {
  time?: Time;
  /** Override water fill (colour or url()). */
  water?: string;
  /** Muddy rim (default) — or `shore` for a pale sandy beach edge. */
  rim?: 'mud' | 'shore' | false;
  /**
   * Markup to mirror in the water (e.g. the animals and trees standing on the far bank).
   * It is flipped around `mirrorY` (default: the pond's far edge) and clipped to the water.
   */
  reflect?: string;
  mirrorY?: number;
  /** Unique clip id when a picture has more than one pond with reflections. */
  clipId?: string;
  /** Lily pads (0–5). */
  lilies?: number;
  lilyFlower?: string | false;
  /** Ripple rings (0–3). */
  ripples?: number;
  /** Sparkly light streaks on the water. */
  glints?: boolean;
}

const POND_LILIES: Array<[number, number, number]> = [
  [-0.3, 0.18, 0.9],
  [0.28, 0.24, 1],
  [0.05, 0.34, 0.8],
  [-0.12, -0.05, 0.75],
  [0.36, -0.02, 0.7],
];
const POND_RIPPLES: Array<[number, number]> = [
  [-0.16, 0.08],
  [0.18, -0.1],
  [0.06, 0.2],
];

/**
 * A watering hole centred on (x, y), `w` × `h` (the water ellipse), with a muddy rim,
 * reflections, lily pads, ripples and glints. Use `lake()` for the wide pink flamingo lake.
 */
export function wateringHole(x: number, y: number, w: number, h: number, o: PondOpts = {}): string {
  const time = o.time ?? 'day';
  const rx = w / 2;
  const ry = h / 2;
  const fill = o.water ?? url(WATER[time]);
  let s = '';
  const rim = o.rim ?? 'mud';
  if (rim === 'mud') s += ellipse(x, y + ry * 0.06, rx + 16, ry + 10, time === 'night' ? '#8079BE' : SV.dirtDeep, stroke(time === 'night' ? '#5E58A0' : SV.dirtLine, 3.5)) + ellipse(x - rx * 0.1, y + ry + 2, rx * 0.5, 4, '#FFFFFF', { opacity: 0.25 });
  else if (rim === 'shore') s += ellipse(x, y + ry * 0.04, rx + 22, ry + 12, time === 'night' ? '#9A92D0' : '#FFF0CF', stroke(time === 'night' ? '#6F68B0' : '#E9C995', 3));
  s += ellipse(x, y, rx, ry, fill, stroke(time === 'night' ? '#4C4C9E' : SV.waterLine, 3.5));
  s += path(`M${n(x - rx * 0.92)} ${n(y - ry * 0.2)}Q${n(x)} ${n(y - ry * 1.12)} ${n(x + rx * 0.92)} ${n(y - ry * 0.2)}Q${n(x)} ${n(y - ry * 0.78)} ${n(x - rx * 0.92)} ${n(y - ry * 0.2)}Z`, time === 'night' ? '#4C4C9E' : SV.waterDeep, { opacity: 0.35 });
  if (o.reflect) {
    const id = o.clipId ?? 'svPond';
    const my = o.mirrorY ?? y - ry;
    s += `<clipPath id="${id}"><ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(rx - 2)}" ry="${n(ry - 2)}"/></clipPath>`;
    s += g(g(o.reflect, { transform: `translate(0 ${n(my * 2)}) scale(1 -1)` }), { 'clip-path': `url(#${id})`, opacity: 0.38 });
  }
  if (o.glints !== false) {
    const gc = time === 'sunset' || time === 'dawn' ? '#FFE9C8' : '#FFFFFF';
    s += path(`M${n(x - rx * 0.55)} ${n(y + ry * 0.12)}H${n(x - rx * 0.2)}M${n(x + rx * 0.1)} ${n(y + ry * 0.45)}H${n(x + rx * 0.42)}M${n(x - rx * 0.1)} ${n(y - ry * 0.25)}H${n(x + rx * 0.08)}`, 'none', { ...stroke(gc, Math.max(3, h * 0.04)), opacity: 0.75 });
  }
  const rp = clamp(o.ripples ?? 0, 0, 3);
  for (let i = 0; i < rp; i++) {
    const [px, py] = POND_RIPPLES[i];
    const cx = x + px * w;
    const cy = y + py * h;
    s += ellipse(cx, cy, w * 0.07, h * 0.06, 'none', { ...stroke('#FFFFFF', 2.6), opacity: 0.8 }) + ellipse(cx, cy, w * 0.12, h * 0.1, 'none', { ...stroke('#FFFFFF', 2), opacity: 0.45 });
  }
  const lil = clamp(o.lilies ?? 0, 0, 5);
  for (let i = 0; i < lil; i++) {
    const [lx, ly, k] = POND_LILIES[i];
    s += waterLily(x + lx * w, y + ly * h, k * Math.min(1.5, w / 230, h / 70), { flower: i % 2 === 0 ? (o.lilyFlower ?? '#FFB8D6') : false, rot: i * 23 });
  }
  return s;
}

/** Scene points of a watering hole's lily pads. */
export const lilyPoints = (x: number, y: number, w: number, h: number, count: number): Array<[number, number]> => POND_LILIES.slice(0, clamp(count, 0, 5)).map(([lx, ly]) => [x + lx * w, y + ly * h - 2] as [number, number]);

/** The wide, shallow pink-and-blue flamingo lake (a watering hole with a sandy shore). */
export const lake = (x: number, y: number, w: number, h: number, o: PondOpts = {}): string => wateringHole(x, y, w, h, { rim: 'shore', water: o.time === 'night' ? undefined : url('svLake'), glints: true, ...o });

/** A winding dirt track from a far point (x0, y0, width w0) to a near point (x1, y1, width w1). */
export function dirtRoad(o: { x0: number; y0: number; x1: number; y1: number; w0?: number; w1?: number; bend?: number; time?: Time; tracks?: boolean; pebbles?: number; seed?: number }): string {
  const w0 = o.w0 ?? 30;
  const w1 = o.w1 ?? 200;
  const bend = o.bend ?? 80;
  const night = o.time === 'night';
  const fill = night ? '#9A90CC' : SV.dirt;
  const ln = night ? '#6E66AE' : SV.dirtDeep;
  const my = (o.y0 + o.y1) / 2;
  const mx = (o.x0 + o.x1) / 2 + bend;
  const mw = (w0 + w1) / 2;
  const edge = (side: number) => `${n(o.x0 + (side * w0) / 2)} ${n(o.y0)}Q${n(mx + (side * mw) / 2)} ${n(my)} ${n(o.x1 + (side * w1) / 2)} ${n(o.y1)}`;
  const back = `${n(o.x1 - w1 / 2)} ${n(o.y1)}Q${n(mx - mw / 2)} ${n(my)} ${n(o.x0 - w0 / 2)} ${n(o.y0)}`;
  let s = path(`M${edge(1)}L${back}Z`, fill);
  s += path(`M${edge(1)}`, 'none', { ...stroke(ln, 3.5), opacity: 0.8 }) + path(`M${back}`, 'none', { ...stroke(ln, 3.5), opacity: 0.8 });
  if (o.tracks !== false) {
    for (const side of [-0.24, 0.24]) {
      s += path(`M${n(o.x0 + side * w0)} ${n(o.y0 + 4)}Q${n(mx + side * mw)} ${n(my)} ${n(o.x1 + side * w1)} ${n(o.y1)}`, 'none', { ...stroke(ln, Math.max(2, w1 * 0.035)), 'stroke-dasharray': '10 9', opacity: 0.6 });
    }
  }
  const r = rng(o.seed ?? 6);
  for (let i = 0; i < (o.pebbles ?? 6); i++) {
    const t = 0.15 + r() * 0.8;
    const cx = (1 - t) * (1 - t) * o.x0 + 2 * t * (1 - t) * mx + t * t * o.x1 + (r() - 0.5) * (w0 + (w1 - w0) * t) * 0.7;
    const cy = (1 - t) * (1 - t) * o.y0 + 2 * t * (1 - t) * my + t * t * o.y1;
    const k = 0.4 + t;
    s += ellipse(cx, cy, 4 * k, 2.6 * k, night ? '#B8B0E6' : '#FFF4DE', stroke(ln, 1.6));
  }
  return s;
}

/* ------------------------------------------------------------------ lodge, huts & crafts */

export interface LodgeOpts {
  wall?: string;
  /** Thatch colour (default thatch gradient). */
  roof?: string;
  door?: string;
  /** Pattern of the painted wall band, colours [ground, a, b]. */
  band?: Pattern;
  bandColors?: string[];
  /** Pattern and colours of the doorway curtain. */
  curtain?: Pattern;
  curtainColors?: string[];
  /** Windows (0–2) and whether they glow. */
  windows?: number;
  lit?: boolean;
  /** Woven baskets on the veranda (0–3), colours cycled. */
  baskets?: number;
  basketColors?: string[];
  /** Hanging lantern under the eaves (lit at night). */
  lantern?: boolean;
  /** Bunting along the roof edge (colours) or false. */
  bunting?: string[] | false;
  flip?: boolean;
}

const LODGE_BASKETS: Array<[number, number, number]> = [
  [-112, -20, 0.62],
  [-72, -20, 0.5],
  [112, -20, 0.6],
];

/**
 * Cosy safari lodge with a big thatched roof, a veranda, a patterned wall band and a
 * doorway curtain. Ground centre (x, base). ≈ 375 wide × 275 tall at s = 1.
 */
export function lodge(x: number, base: number, s: number, o: LodgeOpts = {}): string {
  const wall = o.wall ?? SV.wall;
  const wl = darken(wall, 0.36);
  const roof = o.roof ?? url('svThatch');
  const rl = o.roof ? darken(o.roof, 0.4) : SV.thatchLine;
  let a = gshadow(0, 0, 186, 12);
  // back wall
  a += rect(-132, -156, 264, 140, 6, wall, stroke(wl, 4));
  a += rect(80, -156, 52, 140, 0, darken(wall, 0.05));
  a += patternRect(-132, -66, 264, 26, o.band ?? 'zigzag', o.bandColors ?? [SV.wallDeep, SV.coral, SV.teal], { outline: false });
  a += rect(-132, -156, 264, 140, 6, 'none', stroke(wl, 4));
  // windows
  const wins = clamp(o.windows ?? 2, 0, 2);
  for (const wx of [-96, 96].slice(0, wins)) {
    if (o.lit) a += softGlow(wx, -112, 46, '#FFE9A0', 1.1);
    a += rect(wx - 24, -136, 48, 44, 8, o.lit ? '#FFE48A' : '#CDEFFF', stroke(wl, 4)) + path(`M${wx} -136V-92M${wx - 24} -114H${wx + 24}`, 'none', stroke(wl, 3));
    a += rect(wx - 34, -140, 10, 52, 3, SV.teal, stroke(darken(SV.teal, 0.34), 2.6)) + rect(wx + 24, -140, 10, 52, 3, SV.teal, stroke(darken(SV.teal, 0.34), 2.6));
    if (!o.lit) a += path(`M${wx - 16} -126Q${wx - 12} -131 ${wx - 6} -131`, 'none', { ...stroke('#FFFFFF', 3), opacity: 0.9 });
  }
  // doorway with patterned curtain
  a += path('M-34 -16V-112Q0 -142 34 -112V-16Z', o.door ?? '#9A6A58', stroke(SV.woodLine, 4));
  a += patternRect(-28, -114, 56, 92, o.curtain ?? 'stripes', o.curtainColors ?? ['#FFE3B8', SV.coral, SV.marigold], { outline: darken(o.curtainColors?.[0] ?? '#FFE3B8', 0.35), width: 2.6 });
  a += path('M-28 -114Q-14 -100 0 -114Q14 -100 28 -114', 'none', stroke(SV.woodLine, 3));
  a += path('M-34 -116H34', 'none', stroke(SV.woodLine, 5));
  // deck and steps
  a += rect(-160, -24, 320, 18, 5, url('svWood'), stroke(SV.woodLine, 3.5));
  a += path('M-150 -15H150', 'none', { ...stroke(SV.woodLine, 2), opacity: 0.4 });
  a += rect(-42, -8, 84, 10, 3, SV.wood, stroke(SV.woodLine, 3));
  // posts
  for (const px of [-150, 150]) a += rect(px - 7, -170, 14, 148, 4, url('svWood'), stroke(SV.woodLine, 3));
  // baskets on the deck
  const bk = clamp(o.baskets ?? 2, 0, 3);
  const bcols = o.basketColors ?? [SV.coral, SV.teal, SV.violet];
  for (let i = 0; i < bk; i++) {
    const [bx, by, bs] = LODGE_BASKETS[i];
    a += basket(bx, by, bs, { band: bcols[i % bcols.length], shape: i === 1 ? 'tall' : 'bowl', fill: i === 0 ? 'mangoes' : 'none' });
  }
  // big thatched hip roof with fringe
  const roofD = 'M-186 -150Q0 -132 186 -150L96 -262Q0 -276 -96 -262Z';
  a += path(roofD, roof, stroke(rl, 4.5));
  a += path('M-120 -160L-60 -258M-60 -150L-26 -262M0 -146V-266M60 -150L26 -262M120 -160L60 -258M-160 -152L-90 -240M160 -152L90 -240', 'none', { ...stroke(rl, 2.4), opacity: 0.4 });
  let fringe = 'M-186 -150';
  for (let i = 0; i < 20; i++) {
    const x0 = -186 + i * 18.6;
    const yy = (xx: number) => -150 + 18 * (1 - (xx / 186) ** 2);
    fringe += `Q${n(x0 + 9.3)} ${n(yy(x0 + 9.3) + 14 + (i % 2) * 3)} ${n(x0 + 18.6)} ${n(yy(x0 + 18.6))}`;
  }
  a += path(fringe + 'Q0 -132 -186 -150Z', darken(SV.thatch, 0.06), stroke(rl, 3.5));
  a += path('M-140 -170Q-110 -220 -80 -250', 'none', { ...stroke('#FFFFFF', 6), opacity: 0.4 });
  a += path('M-96 -262Q0 -276 96 -262', 'none', stroke(rl, 6)) + circle(-96, -264, 7, SV.thatchDeep, stroke(rl, 3)) + circle(96, -264, 7, SV.thatchDeep, stroke(rl, 3));
  if (o.bunting) a += bunting(-176, -142, 176, -142, { colors: o.bunting, flags: 11, sag: 16, size: 16 });
  if (o.lantern !== false) a += lantern(118, -136, 0.62, { lit: o.lit });
  return place(a, x, base, s, !!o.flip);
}

/** Scene points of the lodge's veranda baskets. */
export const lodgeBasketPoints = (x: number, base: number, s: number, count: number, flip = false): Array<[number, number]> => LODGE_BASKETS.slice(0, clamp(count, 0, 3)).map(([lx, ly, k]) => toScene(x, base, s, flip, lx, ly - 22 * k));

/** Small round thatched hut (rondavel) on (x, base). ≈ 160 wide × 200 tall at s = 1. */
export function hut(x: number, base: number, s: number, o: { wall?: string; roof?: string; door?: string; band?: Pattern | false; bandColors?: string[]; window?: boolean; lit?: boolean; flip?: boolean } = {}): string {
  const wall = o.wall ?? SV.wall;
  const wl = darken(wall, 0.36);
  const roof = o.roof ?? url('svThatch');
  const rl = o.roof ? darken(o.roof, 0.4) : SV.thatchLine;
  let a = gshadow(0, 0, 80, 9);
  const walls = 'M-60 -96V-6Q0 8 60 -6V-96Z';
  a += path(walls, wall, stroke(wl, 4));
  a += path('M30 -96V0Q48 -2 60 -6V-96Z', darken(wall, 0.06));
  if (o.band !== false) {
    a += patternRect(-60, -56, 120, 18, o.band ?? 'triangles', o.bandColors ?? [SV.wallDeep, SV.coral, SV.teal], { outline: false });
  }
  a += path(walls, 'none', stroke(wl, 4));
  const door = o.door ?? '#9A6A58';
  if (o.lit) a += softGlow(0, -34, 40, '#FFE9A0', 1);
  a += path('M-18 0V-46Q0 -64 18 -46V0Z', o.lit ? '#FFD978' : door, stroke(darken(door, 0.3), 3.5));
  if (o.window !== false) a += circle(40, -74, 9, o.lit ? '#FFE48A' : '#CDEFFF', stroke(wl, 3)) + path('M31 -74H49', 'none', stroke(wl, 2.2));
  a += path('M-80 -86Q0 -66 80 -86L6 -178Q0 -182 -6 -178Z', roof, stroke(rl, 4));
  a += path('M-40 -82L-4 -170M0 -74V-172M40 -82L4 -170M-64 -84L-16 -150M64 -84L16 -150', 'none', { ...stroke(rl, 2.4), opacity: 0.4 });
  let fringe = 'M-80 -86';
  for (let i = 0; i < 10; i++) {
    const x0 = -80 + i * 16;
    const yy = (xx: number) => -86 + 20 * (1 - (xx / 80) ** 2);
    fringe += `Q${n(x0 + 8)} ${n(yy(x0 + 8) + 12)} ${n(x0 + 16)} ${n(yy(x0 + 16))}`;
  }
  a += path(fringe, 'none', stroke(rl, 3.5));
  a += path('M-52 -96Q-34 -126 -16 -150', 'none', { ...stroke('#FFFFFF', 5), opacity: 0.4 });
  a += path('M0 -178Q-4 -192 6 -198', 'none', stroke(rl, 7)) + path('M0 -178Q-4 -192 6 -198', 'none', stroke(SV.thatchDeep, 3.5));
  return place(a, x, base, s, !!o.flip);
}

export type BasketShape = 'bowl' | 'tall' | 'handle';
export type BasketFill = 'none' | 'mangoes' | 'oranges' | 'bananas' | 'flowers' | 'eggs';

/** Woven basket on (x, base) with a patterned band. ≈ 100 wide × 50 tall (bowl) at s = 1. */
export function basket(x: number, base: number, s: number, o: { color?: string; band?: string; band2?: string; pattern?: Pattern; shape?: BasketShape; fill?: BasketFill; count?: number; lid?: boolean } = {}): string {
  const c = o.color ?? '#F4D493';
  const ln = darken(c, 0.42);
  const band = o.band ?? SV.coral;
  const band2 = o.band2 ?? SV.teal;
  const shape = o.shape ?? 'bowl';
  let a = gshadow(0, 0, shape === 'tall' ? 34 : 50, 6);
  const [tw, bw, hh] = shape === 'tall' ? [34, 26, 80] : [50, 34, 46];
  const body = `M${-tw} ${-hh}Q${-tw - 2} ${-hh * 0.3} ${-bw} -2Q0 4 ${bw} -2Q${tw + 2} ${-hh * 0.3} ${tw} ${-hh}Z`;
  // contents behind the rim
  const k = clamp(o.count ?? 3, 1, 5);
  const fillKind = o.fill ?? 'none';
  if (fillKind !== 'none' && !o.lid) a += basketContents(fillKind, k, tw, hh);
  if (shape === 'handle') a += path(`M${-tw + 6} ${-hh}C${-tw + 6} ${-hh - 70} ${tw - 6} ${-hh - 70} ${tw - 6} ${-hh}`, 'none', stroke(ln, 10)) + path(`M${-tw + 6} ${-hh}C${-tw + 6} ${-hh - 70} ${tw - 6} ${-hh - 70} ${tw - 6} ${-hh}`, 'none', stroke(c, 5));
  a += path(body, c, stroke(ln, 3.5));
  // weave: rows + stitches
  for (let r = 1; r < Math.round(hh / 10); r++) {
    const yy = -hh + r * 10;
    const t = (yy + hh) / hh;
    const hw = tw + (bw - tw) * t;
    a += path(`M${n(-hw + 2)} ${n(yy)}Q0 ${n(yy + 4)} ${n(hw - 2)} ${n(yy)}`, 'none', { ...stroke(ln, 1.8), opacity: 0.4 });
    for (let xx = -hw + 8 + (r % 2) * 5; xx < hw - 6; xx += 10) a += path(`M${n(xx)} ${n(yy - 3)}l2 5`, 'none', { ...stroke(ln, 1.6), opacity: 0.35 });
  }
  // patterned band
  const by = -hh * 0.68;
  const bh = Math.min(22, hh * 0.42);
  const t = (by + hh) / hh;
  const hw = tw + (bw - tw) * t;
  a += patternRect(-hw + 2, by, hw * 2 - 4, bh, o.pattern ?? 'zigzag', [lighten(c, 0.3), band, band2], { outline: false });
  a += path(`M${n(-hw + 2)} ${n(by)}H${n(hw - 2)}M${n(-hw + 2)} ${n(by + bh)}H${n(hw - 2)}`, 'none', { ...stroke(ln, 2), opacity: 0.6 });
  a += path(`M${-tw} ${-hh}Q0 ${-hh + 6} ${tw} ${-hh}`, 'none', stroke(ln, 7)) + path(`M${-tw} ${-hh}Q0 ${-hh + 6} ${tw} ${-hh}`, 'none', stroke(lighten(c, 0.2), 3.5));
  if (o.lid) a += path(`M${-tw - 2} ${-hh}Q0 ${-hh - 30} ${tw + 2} ${-hh}Z`, c, stroke(ln, 3.5)) + patternRect(-tw * 0.4, -hh - 20, tw * 0.8, 8, 'stripes', [band, band2, band], { outline: false }) + circle(0, -hh - 24, 5, band, stroke(darken(band, 0.3), 2.4));
  a += shine(-tw * 0.6, -hh * 0.5, 4, 8, -10, 0.4);
  return place(a, x, base, s);
}

function basketContents(kind: BasketFill, count: number, tw: number, hh: number): string {
  let a = '';
  const slots = range(count).map((i) => (count === 1 ? 0 : -tw * 0.62 + (tw * 1.24 * i) / (count - 1)));
  slots.forEach((sx, i) => {
    const sy = -hh - 6 - (i % 2) * 6;
    if (kind === 'mangoes') a += fruit(sx, sy, 11, 'mango');
    else if (kind === 'oranges') a += fruit(sx, sy, 10, 'orange');
    else if (kind === 'bananas') a += fruit(sx, sy - 2, 12, 'banana');
    else if (kind === 'eggs') a += ellipse(sx, sy, 8, 10, '#FFF8EC', stroke('#D9BFA0', 2.4)) + circle(sx - 3, sy - 4, 2, '#FFFFFF');
    else if (kind === 'flowers') a += path(`M${sx * 0.5} ${-hh}L${sx} ${sy - 4}`, 'none', stroke(SV.leafLine, 3)) + bloomHead(sx, sy - 8, 8, SV.brights[(i * 2) % 6]);
  });
  return a;
}

/** Scene points of the fruit/eggs/flowers in a basket (same args as basket()). */
export function basketPoints(x: number, base: number, s: number, o: { shape?: BasketShape; count?: number } = {}): Array<[number, number]> {
  const [tw, hh] = o.shape === 'tall' ? [34, 80] : [50, 46];
  const k = clamp(o.count ?? 3, 1, 5);
  return range(k).map((i) => [x + (k === 1 ? 0 : -tw * 0.62 + (tw * 1.24 * i) / (k - 1)) * s, base + (-hh - 6 - (i % 2) * 6) * s] as [number, number]);
}

/**
 * A patterned cloth hanging from a rod: top-centre at (x, y), `w` × `h`. Good for washing
 * lines, wall hangings and market stalls. colours = [ground, a, b].
 */
export function textile(x: number, y: number, w: number, h: number, o: { pattern?: Pattern; colors?: string[]; fringe?: boolean; rod?: boolean; rot?: number } = {}): string {
  const colors = o.colors ?? ['#FFE3B8', SV.coral, SV.teal];
  const ln = darken(colors[0], 0.38);
  let a = patternRect(-w / 2, 0, w, h, o.pattern ?? 'diamonds', colors, { rx: 4, outline: ln, width: 3 });
  a += path(`M${n(-w / 2 + 6)} 6V${n(h - 6)}`, 'none', { ...stroke('#FFFFFF', 3), opacity: 0.35 });
  if (o.fringe !== false) {
    let d = '';
    for (let xx = -w / 2 + 5; xx <= w / 2 - 4; xx += 7) d += `M${n(xx)} ${n(h)}v8`;
    a += path(d, 'none', stroke(colors[1] ?? ln, 3));
  }
  if (o.rod !== false) a += path(`M${n(-w / 2 - 8)} 0H${n(w / 2 + 8)}`, 'none', stroke(SV.woodLine, 7)) + path(`M${n(-w / 2 - 8)} 0H${n(w / 2 + 8)}`, 'none', stroke(SV.wood, 3.5));
  return place(a, x, y, 1, false, o.rot ?? 0);
}

/** Pennant bunting from (x0, y0) to (x1, y1) with a gentle sag. Not flags of any country. */
export function bunting(x0: number, y0: number, x1: number, y1: number, o: { colors?: string[]; flags?: number; sag?: number; size?: number; string?: string } = {}): string {
  const colors = o.colors ?? SV.brights;
  const k = clamp(o.flags ?? 7, 1, 20);
  const sag = o.sag ?? 20;
  const size = o.size ?? 18;
  const mx = (x0 + x1) / 2;
  const my = (y0 + y1) / 2 + sag * 2;
  let s = path(`M${n(x0)} ${n(y0)}Q${n(mx)} ${n(my)} ${n(x1)} ${n(y1)}`, 'none', stroke(o.string ?? '#B98A5E', 2.6));
  for (const [i, [fx, fy]] of buntingPoints(x0, y0, x1, y1, { flags: k, sag }).entries()) {
    const c = colors[i % colors.length];
    s += path(`M${n(fx - size * 0.5)} ${n(fy)}L${n(fx + size * 0.5)} ${n(fy)}L${n(fx)} ${n(fy + size * 1.05)}Z`, c, stroke(darken(c, 0.32), 2.4));
  }
  return s;
}

/** Top-centre points of the pennants on a bunting line (for counting badges use y + size/2). */
export function buntingPoints(x0: number, y0: number, x1: number, y1: number, o: { flags?: number; sag?: number } = {}): Array<[number, number]> {
  const k = clamp(o.flags ?? 7, 1, 20);
  const sag = o.sag ?? 20;
  const mx = (x0 + x1) / 2;
  const my = (y0 + y1) / 2 + sag * 2;
  return range(k).map((i) => {
    const t = (i + 0.5) / k;
    return [(1 - t) * (1 - t) * x0 + 2 * t * (1 - t) * mx + t * t * x1, (1 - t) * (1 - t) * y0 + 2 * t * (1 - t) * my + t * t * y1] as [number, number];
  });
}

/** Hanging lantern; (x, y) = the hook at the top. ≈ 40 wide × 70 tall at s = 1. */
export function lantern(x: number, y: number, s: number, o: { lit?: boolean; color?: string } = {}): string {
  const c = o.color ?? SV.marigold;
  const ln = darken(c, 0.4);
  let a = '';
  if (o.lit) a += softGlow(0, 40, 54, '#FFE7A0', 1.2);
  a += path('M0 0V12', 'none', stroke(ln, 3)) + circle(0, 0, 4, 'none', stroke(ln, 2.6));
  a += path('M-14 18H14L10 12H-10Z', c, stroke(ln, 3));
  a += path('M-14 18Q-20 40 -12 60H12Q20 40 14 18Z', o.lit ? '#FFE992' : '#E9F6FF', stroke(ln, 3.5));
  a += path('M0 18V60M-8 20Q-12 40 -6 58M8 20Q12 40 6 58', 'none', { ...stroke(ln, 2), opacity: 0.5 });
  if (o.lit) a += ellipse(0, 42, 5, 8, '#FFB45E') + ellipse(0, 44, 2.4, 4, '#FFF6D0');
  a += rect(-14, 58, 28, 8, 3, c, stroke(ln, 3));
  return place(a, x, y, s);
}

/** Round clay water pot on (x, base) with a patterned band. ≈ 80 wide × 80 tall at s = 1. */
export function pot(x: number, base: number, s: number, o: { color?: string; pattern?: Pattern; bandColors?: string[]; plant?: string | false } = {}): string {
  const c = o.color ?? '#F2A98A';
  const ln = darken(c, 0.4);
  let a = gshadow(0, 0, 36, 6);
  if (o.plant) {
    const pc = o.plant;
    a += path('M0 -64Q-14 -96 -30 -100M0 -64Q4 -100 10 -110M0 -64Q18 -92 32 -94', 'none', stroke(darken(pc, 0.4), 6)) + path('M0 -64Q-14 -96 -30 -100M0 -64Q4 -100 10 -110M0 -64Q18 -92 32 -94', 'none', stroke(pc, 3));
    for (const [lx, ly, rot] of [
      [-28, -100, -30],
      [10, -112, 0],
      [32, -94, 30],
      [-14, -86, -50],
      [18, -84, 50],
    ] as const)
      a += ellipse(lx, ly, 6, 11, pc, { ...stroke(darken(pc, 0.4), 2.2), transform: `rotate(${rot} ${lx} ${ly})` });
  }
  a += path('M-18 -64Q-16 -56 -26 -50C-50 -38 -46 -4 -18 0H18C46 -4 50 -38 26 -50Q16 -56 18 -64Z', c, stroke(ln, 3.5));
  a += patternRect(-36, -38, 72, 14, o.pattern ?? 'triangles', o.bandColors ?? [lighten(c, 0.35), '#FFFFFF', SV.teal], { outline: false });
  a += path('M-38 -38H38M-37 -24H37', 'none', { ...stroke(ln, 2), opacity: 0.55 });
  a += path('M-18 -64Q-16 -56 -26 -50C-50 -38 -46 -4 -18 0H18C46 -4 50 -38 26 -50Q16 -56 18 -64Z', 'none', stroke(ln, 3.5));
  a += rect(-22, -68, 44, 8, 4, lighten(c, 0.15), stroke(ln, 3));
  a += shine(-26, -40, 5, 9, -10, 0.45);
  return place(a, x, base, s);
}

/** Campfire on (x, base): log stack, a ring of stones and (when lit) flames + sparks. ≈ 110 wide. */
export function campfire(x: number, base: number, s: number, o: { lit?: boolean; stones?: number; flame?: string } = {}): string {
  const k = clamp(o.stones ?? 7, 4, 10);
  let a = '';
  if (o.lit !== false) a += softGlow(0, -40, 90, '#FFD27A', 1.1);
  const stonesBack: string[] = [];
  const stonesFront: string[] = [];
  for (let i = 0; i < k; i++) {
    const ang = 180 + (360 * i) / k;
    const [sx, sy] = polar(0, -6, 50, ang);
    const yy = -6 + (sy + 6) * 0.32;
    const st = ellipse(sx, yy, 12, 8, i % 2 ? '#D9CCE2' : '#E8DEEC', stroke(SV.rockLine, 2.6));
    (yy < -6 ? stonesBack : stonesFront).push(st);
  }
  a += stonesBack.join('');
  a += path('M-34 -4L30 -20M-30 -20L34 -4', 'none', stroke(SV.woodLine, 14)) + path('M-34 -4L30 -20M-30 -20L34 -4', 'none', stroke(SV.wood, 9));
  a += circle(-34, -4, 6, '#F3D2AE', stroke(SV.woodLine, 2.4)) + circle(34, -4, 6, '#F3D2AE', stroke(SV.woodLine, 2.4));
  if (o.lit !== false) {
    const fc = o.flame ?? '#FF9E5E';
    a += path('M-24 -12C-30 -40 -12 -54 -10 -80C2 -64 4 -60 6 -72C20 -56 30 -36 22 -12Z', fc, stroke(darken(fc, 0.3), 3));
    a += path('M-12 -14C-16 -32 -4 -40 -2 -56C6 -44 12 -34 10 -14Z', '#FFD66B');
    a += path('M-4 -16C-6 -26 0 -30 1 -38C6 -30 6 -24 4 -16Z', '#FFF6C8');
    a += circle(-16, -96, 2.6, '#FFD66B') + circle(14, -104, 2, '#FFB45E') + circle(2, -118, 1.8, '#FFD66B');
  }
  a += stonesFront.join('');
  return place(a, x, base, s);
}

/** Canvas safari tent on (x, base), door facing us. ≈ 230 wide × 150 tall at s = 1. */
export function tent(x: number, base: number, s: number, o: { color?: string; trim?: string; open?: boolean; lit?: boolean; flip?: boolean } = {}): string {
  const c = o.color ?? '#F4E2C2';
  const ln = darken(c, 0.42);
  const trim = o.trim ?? SV.teal;
  let a = gshadow(0, 0, 120, 10);
  // side walls + roof seen at an angle
  a += path('M-100 0V-60L-60 -128H80L118 -60V0Z', darken(c, 0.06), stroke(ln, 4));
  a += path('M-60 -128H80L118 -60H-22Z', c, stroke(ln, 4));
  a += path('M-22 -60L-60 -128L-100 -60V0H-22Z', lighten(c, 0.2), stroke(ln, 4));
  // door
  if (o.lit) a += softGlow(-60, -40, 50, '#FFE9A0', 1.1);
  a += path('M-60 -112L-86 -56V0H-34V-56Z', o.open || o.lit ? (o.lit ? '#FFD978' : '#8E6E6A') : lighten(c, 0.1), stroke(ln, 3.5));
  if (o.open) a += path('M-60 -112L-84 -56L-70 -40Z', lighten(c, 0.35), stroke(ln, 3)) + path('M-60 -112L-36 -56L-50 -40Z', lighten(c, 0.35), stroke(ln, 3));
  else a += path('M-60 -112V0', 'none', stroke(ln, 2.6));
  // trim + awning
  a += path('M-100 -60L-60 -128L-22 -60', 'none', stroke(trim, 6));
  a += path('M-22 -60H118', 'none', stroke(trim, 6));
  let scal = 'M-22 -60';
  for (let i = 0; i < 7; i++) scal += `q10 12 20 0`;
  a += path(scal, trim, stroke(darken(trim, 0.34), 2.6));
  for (const px of [-22, 118]) a += path(`M${px} -60V0`, 'none', stroke(SV.woodLine, 6)) + path(`M${px} -60V0`, 'none', stroke(SV.wood, 3));
  a += path('M-100 -60L-120 0M118 -60L136 0', 'none', { ...stroke(ln, 2), opacity: 0.6 });
  a += path('M-40 -120H60', 'none', { ...stroke('#FFFFFF', 4), opacity: 0.5 });
  return place(a, x, base, s, !!o.flip);
}

export type SignIcon = 'drop' | 'paw' | 'tree' | 'house' | 'sun' | 'star' | 'heart' | 'binoculars';

/** Wooden signpost with arrow boards showing little pictures (no words). ≈ 140 wide × 170 tall. */
export function signpost(x: number, base: number, s: number, o: { boards?: number; colors?: string[]; icons?: SignIcon[]; flip?: boolean } = {}): string {
  const k = clamp(o.boards ?? 2, 1, 4);
  const colors = o.colors ?? [SV.wood, '#F7D8A8', SV.wood, '#F7D8A8'];
  const icons = o.icons ?? ['drop', 'house', 'paw', 'tree'];
  let a = gshadow(0, 0, 26, 5) + rect(-7, -170, 14, 170, 4, url('svWood'), stroke(SV.woodLine, 3.5));
  for (let i = 0; i < k; i++) {
    const y = -158 + i * 38;
    const dir = i % 2 ? -1 : 1;
    const c = colors[i % colors.length];
    const d = dir > 0 ? `M-14 ${y}H44L58 ${y + 14}L44 ${y + 28}H-14Z` : `M14 ${y}H-44L-58 ${y + 14}L-44 ${y + 28}H14Z`;
    a += path(d, c, stroke(darken(c, 0.4), 3.4));
    a += signIcon(icons[i % icons.length], dir * 20, y + 14, 9);
  }
  a += circle(0, -172, 6, SV.woodDeep, stroke(SV.woodLine, 2.6));
  return place(a, x, base, s, !!o.flip);
}

function signIcon(kind: SignIcon, x: number, y: number, r: number): string {
  const ink = '#7A5141';
  switch (kind) {
    case 'drop':
      return path(`M${x} ${y - r}C${x + r * 0.9} ${y} ${x + r * 0.8} ${y + r} ${x} ${y + r}C${x - r * 0.8} ${y + r} ${x - r * 0.9} ${y} ${x} ${y - r}Z`, '#7FC8FF', stroke('#4F8CC9', 2));
    case 'paw':
      return ellipse(x, y + r * 0.35, r * 0.55, r * 0.45, ink) + circle(x - r * 0.6, y - r * 0.25, r * 0.22, ink) + circle(x - r * 0.2, y - r * 0.6, r * 0.22, ink) + circle(x + r * 0.25, y - r * 0.6, r * 0.22, ink) + circle(x + r * 0.62, y - r * 0.22, r * 0.22, ink);
    case 'tree':
      return path(`M${x} ${y + r}V${y - r * 0.2}`, 'none', stroke(ink, 2.4)) + ellipse(x, y - r * 0.4, r, r * 0.4, '#82C27A', stroke(SV.leafLine, 1.8));
    case 'house':
      return path(`M${x - r * 0.8} ${y + r * 0.8}V${y - r * 0.1}L${x} ${y - r * 0.9}L${x + r * 0.8} ${y - r * 0.1}V${y + r * 0.8}Z`, SV.coral, stroke(darken(SV.coral, 0.35), 1.8));
    case 'sun':
      return circle(x, y, r * 0.6, SV.marigold, stroke(SV.sunDeep, 1.8)) + path(range(8).map((i) => { const [ax, ay] = polar(x, y, r * 0.8, i * 45); const [bx, by] = polar(x, y, r * 1.05, i * 45); return `M${n(ax)} ${n(ay)}L${n(bx)} ${n(by)}`; }).join(''), 'none', stroke(SV.sunDeep, 1.8));
    case 'star':
      return path(range(10).map((i) => { const [px, py] = polar(x, y, i % 2 ? r * 0.45 : r, -90 + i * 36); return `${i ? 'L' : 'M'}${n(px)} ${n(py)}`; }).join('') + 'Z', SV.marigold, stroke(SV.sunDeep, 1.8));
    case 'heart':
      return path(`M${x} ${y + r * 0.8}C${x - r * 1.2} ${y} ${x - r * 0.8} ${y - r} ${x} ${y - r * 0.35}C${x + r * 0.8} ${y - r} ${x + r * 1.2} ${y} ${x} ${y + r * 0.8}Z`, SV.pink, stroke(darken(SV.pink, 0.35), 1.8));
    case 'binoculars':
      return circle(x - r * 0.5, y + r * 0.2, r * 0.45, ink) + circle(x + r * 0.5, y + r * 0.2, r * 0.45, ink) + rect(x - r * 0.7, y - r * 0.7, r * 1.4, r * 0.7, 2, ink);
  }
}

/* ------------------------------------------------------------------ jeep & balloons */

export interface JeepOpts {
  /** Body colour (default teal). */
  color?: string;
  /** Canopy colour and its stripe colour (false = open top with a roll bar). */
  roof?: string | false;
  roofStripe?: string;
  /** Side decal pattern along the doors, colours [ground, a, b] (ground defaults to the body). */
  decal?: Pattern;
  decalColors?: string[];
  /** Spare wheel on the back (cover colour) or false. */
  spare?: string | false;
  /** Headlights on (beam). */
  lights?: boolean;
  /** Wheel hub colour. */
  hub?: string;
  /** Luggage bundles on the roof (0–3). */
  luggage?: number;
  /** Markup for who sits in front / in the back: drawn around their ground point at the seat. */
  driver?: string;
  passenger?: string;
  flip?: boolean;
}

/** Seat points (local) for jeep riders: the rider's ground point sits below the door top so only the upper body shows. Riders around s 0.45–0.55 fit under the canopy (Zuri needs `roof: false`). */
export const JEEP_SEATS = { driver: [30, -66] as [number, number], passenger: [-58, -66] as [number, number] };

/** Bright safari jeep, side view facing right, wheels on y = base. ≈ 290 wide × 195 tall at s = 1 (≈ 225 with luggage). */
export function jeep(x: number, base: number, s: number, o: JeepOpts = {}): string {
  const c = o.color ?? SV.teal;
  const ln = darken(c, 0.42);
  const hub = o.hub ?? SV.marigold;
  let a = gshadow(0, 0, 150, 10);
  if (o.lights) a += path('M134 -70L300 -116V-24Z', '#FFFCE6', { opacity: 0.8 }) + path('M134 -70L250 -100V-40Z', '#FFFFFF', { opacity: 0.6 });
  // spare wheel on the back
  if (o.spare !== false) {
    const sc = o.spare ?? SV.coral;
    a += circle(-138, -80, 30, '#6E5B7E', stroke('#4D3F5E', 3.5)) + circle(-138, -80, 22, sc, stroke(darken(sc, 0.34), 3)) + circle(-138, -80, 7, lighten(sc, 0.4));
  }
  // roof posts (behind riders)
  const posts = 'M-112 -94V-178M74 -94L90 -174';
  a += path(posts, 'none', stroke(darken(c, 0.5), 9)) + path(posts, 'none', stroke('#8E8AA8', 4.5));
  // seats backs
  a += rect(-82, -128, 18, 40, 6, '#B97A6A', stroke('#7A4E48', 3)) + rect(8, -128, 18, 40, 6, '#B97A6A', stroke('#7A4E48', 3));
  // riders
  if (o.passenger) a += place(o.passenger, JEEP_SEATS.passenger[0], JEEP_SEATS.passenger[1]);
  if (o.driver) a += place(o.driver, JEEP_SEATS.driver[0], JEEP_SEATS.driver[1]);
  // steering wheel
  a += path('M52 -96L44 -118', 'none', stroke('#5E4A6E', 4)) + ellipse(42, -122, 4, 10, 'none', { ...stroke('#5E4A6E', 4), transform: 'rotate(-20 42 -122)' });
  // body
  const body = 'M-130 -40Q-132 -98 -110 -100H70Q86 -100 96 -86H124Q138 -84 138 -66V-40Q138 -30 126 -30H-118Q-130 -30 -130 -40Z';
  a += path(body, c, stroke(ln, 4));
  const decal = o.decal ?? 'zigzag';
  if (decal !== 'plain') a += patternRect(-112, -80, 186, 26, decal, o.decalColors ?? [c, '#FFFFFF', SV.marigold], { outline: false });
  a += path('M-24 -96V-36M-104 -60H-90M-14 -60H0', 'none', { ...stroke(ln, 2.8), opacity: 0.6 });
  a += path(body, 'none', stroke(ln, 4));
  a += path('M-116 -88Q-40 -94 60 -90', 'none', { ...stroke('#FFFFFF', 4), opacity: 0.45 });
  // windscreen
  a += path('M70 -100L90 -170H100L84 -100Z', '#D9F3FF', stroke(ln, 3.4)) + path('M80 -112L90 -152', 'none', { ...stroke('#FFFFFF', 2.6), opacity: 0.9 });
  // bonnet details, lights, bumper
  a += path('M100 -84H130', 'none', { ...stroke(ln, 2.4), opacity: 0.5 });
  a += circle(132, -72, 8, o.lights ? '#FFF2A8' : '#FFFBE6', stroke(ln, 3));
  a += rect(116, -42, 30, 10, 4, '#8E8AA8', stroke('#5E5A7E', 2.6)) + rect(-142, -44, 20, 10, 4, '#8E8AA8', stroke('#5E5A7E', 2.6));
  a += rect(-128, -70, 10, 14, 3, SV.coral, stroke(darken(SV.coral, 0.34), 2.4));
  // canopy roof
  if (o.roof !== false) {
    const rc = o.roof ?? '#FFF4E0';
    const st = o.roofStripe ?? SV.coral;
    a += rect(-124, -192, 226, 18, 7, rc, stroke(darken(rc === '#FFF4E0' ? '#E8CFA8' : rc, 0.35), 3.5));
    let sc = 'M-124 -176';
    for (let i = 0; i < 11; i++) sc += `q10.3 14 20.6 0`;
    a += path(sc, st, stroke(darken(st, 0.34), 2.6));
    for (let i = 0; i < 5; i++) a += rect(-112 + i * 45, -190, 18, 14, 0, st, { opacity: 0.85 });
    a += rect(-124, -192, 226, 18, 7, 'none', stroke(darken(rc === '#FFF4E0' ? '#E8CFA8' : rc, 0.35), 3.5));
    const bags = clamp(o.luggage ?? 0, 0, 3);
    const bagCols = [SV.marigold, SV.violet, SV.coral];
    for (let i = 0; i < bags; i++) {
      const bx = -94 + i * 54;
      const bc = bagCols[i];
      a += rect(bx - 22, -220, 44, 28, 10, bc, stroke(darken(bc, 0.34), 3)) + path(`M${bx - 22} -206H${bx + 22}M${bx} -220V-192`, 'none', { ...stroke(darken(bc, 0.34), 2.4), opacity: 0.6 });
    }
  } else {
    a += path('M-112 -94V-166Q-110 -174 -100 -174H80', 'none', stroke(darken(c, 0.5), 9)) + path('M-112 -94V-166Q-110 -174 -100 -174H80', 'none', stroke('#8E8AA8', 4.5));
  }
  // wheels
  for (const wx of [-80, 84]) {
    a += path(`M${wx - 42} -30A42 42 0 0 1 ${wx + 42} -30Z`, darken(c, 0.35));
    a += circle(wx, -30, 30, '#6E5B7E', stroke('#4D3F5E', 4)) + circle(wx, -30, 15, hub, stroke(darken(hub, 0.34), 3)) + circle(wx, -30, 4, darken(hub, 0.3));
    a += path(`M${wx - 22} -44Q${wx - 18} -52 ${wx - 8} -56`, 'none', { ...stroke('#FFFFFF', 3), opacity: 0.5 });
  }
  return place(a, x, base, s, !!o.flip);
}

export type BalloonPattern = 'gores' | 'rings' | 'zigzag' | 'dots' | 'hearts';

export interface BalloonOpts {
  /** Panel colours, cycled. */
  colors?: string[];
  /** Number of vertical panels (gores), 4–10. Default 6. */
  panels?: number;
  pattern?: BalloonPattern;
  /** Colour of the zigzag/dots/hearts decoration. */
  accent?: string;
  basket?: string;
  /** Burner flame on. */
  flame?: boolean;
  /** Sandbags hanging off the basket (0–4). */
  sandbags?: number;
  /** Someone in the basket: markup around their ground point (local 0, 0 = basket floor). */
  rider?: string;
}

/** Envelope half-width at local y (top −78 … mouth 92). */
function balloonHalfWidth(y: number): number {
  if (y <= -6) return 72 * Math.sqrt(Math.max(0, 1 - ((y + 6) / 72) ** 2));
  const t = (y + 6) / 98;
  return 72 - (72 - 22) * t * t;
}

/** Hot-air balloon; (x, y) = centre of the envelope. ≈ 150 wide × 235 tall at s = 1. */
export function hotAirBalloon(x: number, y: number, s: number, o: BalloonOpts = {}): string {
  const colors = o.colors ?? [SV.coral, SV.marigold, SV.sky, SV.mint];
  const k = clamp(o.panels ?? 6, 4, 10);
  const pattern = o.pattern ?? 'gores';
  const accent = o.accent ?? '#FFFFFF';
  const outline = '#7A5A86';
  const env = 'M-22 92C-56 70 -74 34 -72 -6C-70 -54 -38 -78 0 -78C38 -78 70 -54 72 -6C74 34 56 70 22 92Z';
  let a = '';
  // ropes + basket
  a += path('M-20 92L-18 124M20 92L18 124M-8 94L-8 124M8 94L8 124', 'none', stroke('#8A6E5A', 2.4));
  const bc = o.basket ?? SV.wood;
  if (o.rider) a += place(o.rider, 0, 146);
  a += path('M-24 120H24L20 148H-20Z', bc, stroke(darken(bc, 0.4), 3.5)) + path('M-23 128H23M-22 138H22M-8 120V148M8 120V148', 'none', { ...stroke(darken(bc, 0.4), 2), opacity: 0.45 });
  a += rect(-27, 116, 54, 8, 4, lighten(bc, 0.2), stroke(darken(bc, 0.4), 3));
  const bags = clamp(o.sandbags ?? 0, 0, 4);
  for (let i = 0; i < bags; i++) {
    const side = i % 2 ? 1 : -1;
    const bx = side * (26 + Math.floor(i / 2) * 0);
    const by = 132 + Math.floor(i / 2) * 22;
    a += path(`M${side * 22} ${by - 10}L${bx + side * 6} ${by - 4}`, 'none', stroke('#8A6E5A', 2.4)) + ellipse(bx + side * 9, by + 6, 10, 12, '#EBD3AE', stroke('#A98A62', 2.8)) + path(`M${bx + side * 9 - 6} ${by}h12`, 'none', stroke('#A98A62', 2.2));
  }
  // flame
  if (o.flame) a += softGlow(0, 100, 30, '#FFD27A', 1.2) + path('M-7 112Q-10 98 0 86Q10 98 7 112Z', '#FFB45E', stroke('#E8843E', 2)) + path('M-3 110Q-4 102 0 96Q4 102 3 110Z', '#FFF2B0');
  // envelope gores
  const mer = (i: number): [number, number] => [-72 + (144 * i) / k, -22 + (44 * i) / k];
  for (let i = 0; i < k; i++) {
    const [e0, m0] = mer(i);
    const [e1, m1] = mer(i + 1);
    const c = pattern === 'rings' ? colors[0] : colors[i % colors.length];
    const d = `M0 -78C${n(e0 * 0.55)} -78 ${n(e0)} -50 ${n(e0)} -6C${n(e0)} 40 ${n(m0 + (e0 - m0) * 0.35)} 70 ${n(m0)} 92L${n(m1)} 92C${n(m1 + (e1 - m1) * 0.35)} 70 ${n(e1)} 40 ${n(e1)} -6C${n(e1)} -50 ${n(e1 * 0.55)} -78 0 -78Z`;
    a += path(d, c);
  }
  if (pattern === 'rings') {
    for (const [y0, y1, ci] of [
      [-50, -30, 1],
      [-6, 18, 2],
      [48, 66, 1],
    ] as const) {
      const c = colors[ci % colors.length];
      let d = '';
      for (let yy = y0; yy <= y1; yy += 4) d += `${yy === y0 ? 'M' : 'L'}${n(-balloonHalfWidth(yy))} ${yy}`;
      for (let yy = y1; yy >= y0; yy -= 4) d += `L${n(balloonHalfWidth(yy))} ${yy}`;
      a += path(d + 'Z', c);
    }
  }
  // seams
  for (let i = 1; i < k; i++) {
    const [e, m] = mer(i);
    a += path(`M0 -78C${n(e * 0.55)} -78 ${n(e)} -50 ${n(e)} -6C${n(e)} 40 ${n(m + (e - m) * 0.35)} 70 ${n(m)} 92`, 'none', { ...stroke(outline, 2.2), opacity: 0.45 });
  }
  if (pattern === 'zigzag') {
    let d = '';
    const ys = [-14, 2];
    for (const yy of ys) {
      const hw = balloonHalfWidth(yy) - 6;
      d += `M${n(-hw)} ${yy}`;
      for (let i = 1; i <= 12; i++) d += `L${n(-hw + (2 * hw * i) / 12)} ${yy + (i % 2 ? -8 : 0)}`;
    }
    a += path(d, 'none', stroke(accent, 5));
  } else if (pattern === 'dots') {
    for (const [dx, dy] of [
      [-44, -30],
      [-14, -48],
      [18, -40],
      [46, -20],
      [-50, 10],
      [-20, 0],
      [12, 8],
      [42, 22],
      [-28, 40],
      [6, 50],
      [-4, -18],
    ])
      a += circle(dx, dy, 6, accent, { opacity: 0.95 });
  } else if (pattern === 'hearts') {
    for (const [dx, dy] of [
      [-36, -22],
      [0, -40],
      [36, -22],
      [-20, 22],
      [22, 22],
    ])
      a += path(`M${dx} ${dy + 9}C${dx - 13} ${dy} ${dx - 9} ${dy - 10} ${dx} ${dy - 4}C${dx + 9} ${dy - 10} ${dx + 13} ${dy} ${dx} ${dy + 9}Z`, accent, stroke(darken(accent === '#FFFFFF' ? '#F2C6D6' : accent, 0.3), 2));
  }
  a += path(env, 'none', stroke(outline, 4));
  a += path('M-50 -40Q-40 -62 -16 -70', 'none', { ...stroke('#FFFFFF', 6), opacity: 0.5 });
  a += rect(-24, 88, 48, 8, 4, darken(colors[0], 0.15), stroke(outline, 2.6));
  return place(a, x, y, s);
}

/* ------------------------------------------------------------------ small things (good for `holding`) */

/** Binoculars centred on (x, y). ≈ 44 wide × 30 tall at s = 1. */
export function binoculars(x: number, y: number, s: number, color = '#7A6A9E'): string {
  const ln = darken(color, 0.4);
  let a = '';
  for (const sx of [-1, 1]) a += rect(sx * 12 - 9, -12, 18, 26, 6, color, stroke(ln, 3)) + circle(sx * 12, 14, 8, '#BFE8FF', stroke(ln, 3)) + circle(sx * 12 - 2, 12, 2.4, '#FFFFFF');
  a += rect(-4, -6, 8, 12, 2, lighten(color, 0.3), stroke(ln, 2.4));
  return place(a, x, y, s);
}

/** Little camera centred on (x, y). ≈ 46 wide × 34 tall. */
export function camera(x: number, y: number, s: number, color = SV.coral): string {
  const ln = darken(color, 0.4);
  const a = rect(-22, -12, 44, 28, 7, color, stroke(ln, 3)) + rect(-14, -18, 14, 8, 3, color, stroke(ln, 2.6)) + circle(4, 2, 10, '#5E4A6E', stroke(ln, 3)) + circle(4, 2, 5, '#9FD8FF') + circle(2, 0, 1.8, '#FFFFFF') + circle(15, -6, 2.6, SV.marigold);
  return place(a, x, y, s);
}

export type FruitKind = 'mango' | 'orange' | 'banana' | 'melon' | 'pineapple';

/** A piece of fruit centred on (x, y), size r (≈ radius). */
export function fruit(x: number, y: number, r: number, kind: FruitKind = 'mango'): string {
  const k = r / 10;
  let a = '';
  switch (kind) {
    case 'mango':
      a = path('M-8 -6C-4 -12 8 -11 10 -2C12 8 4 12 -4 10C-12 8 -12 0 -8 -6Z', '#FFC05C', stroke('#D9893E', 2.2)) + path('M-6 4C-2 8 4 8 8 4', 'none', { ...stroke('#FF9B6B', 3), opacity: 0.7 }) + path('M-4 -9Q-2 -14 2 -14', 'none', stroke(SV.leafLine, 2)) + ellipse(5, -12, 5, 2.6, SV.leafDeep, { ...stroke(SV.leafLine, 1.6), transform: 'rotate(-20 5 -12)' }) + circle(-4, -4, 2, '#FFFFFF', { opacity: 0.7 });
      break;
    case 'orange':
      a = circle(0, 0, 10, '#FFB45E', stroke('#D98636', 2.2)) + circle(-1, -10, 1.6, SV.leafLine) + ellipse(4, -10, 4, 2.2, SV.leafDeep, stroke(SV.leafLine, 1.4)) + circle(-4, -4, 2.2, '#FFFFFF', { opacity: 0.7 });
      break;
    case 'banana':
      a = path('M-12 -4C-8 8 8 8 12 -6C8 2 -6 2 -12 -4Z', '#FFE48A', stroke('#C9A23E', 2.2)) + path('M-12 -4L-14 -7M12 -6L13 -9', 'none', stroke('#8A6A3E', 2.4)) + path('M-6 4C-2 12 10 8 13 0', 'none', stroke('#C9A23E', 2)) + path('M-6 6C-2 14 12 10 14 2C10 8 0 10 -6 6Z', '#FFDD70', stroke('#C9A23E', 2));
      break;
    case 'melon':
      a = path('M-12 -4A12 12 0 0 0 12 -4Z', '#FF8F8F', stroke('#C95B6A', 2.2)) + path('M-12 -4A12 12 0 0 0 12 -4', 'none', stroke('#8FD69A', 3.4)) + circle(-4, 0, 1.3, '#5E4A6E') + circle(3, 1, 1.3, '#5E4A6E') + circle(0, 4, 1.3, '#5E4A6E');
      break;
    case 'pineapple':
      a = path('M-6 -10L-10 -20L-3 -14L0 -24L3 -14L10 -20L6 -10Z', SV.leafDeep, stroke(SV.leafLine, 1.8)) + ellipse(0, 2, 9, 12, '#FFD45E', stroke('#C9963E', 2.2)) + path('M-7 -4L6 8M-8 4L2 12M-3 -8L8 2M6 -4L-6 8M8 4L-2 12M3 -8L-8 2', 'none', { ...stroke('#C9963E', 1.4), opacity: 0.6 });
      break;
  }
  return place(a, x, y, k);
}

/** Water canteen (bottle with a strap) centred on (x, y). */
export function canteen(x: number, y: number, s: number, color = SV.teal): string {
  const ln = darken(color, 0.4);
  return place(circle(0, 4, 16, color, stroke(ln, 3)) + circle(0, 4, 10, 'none', { ...stroke(lighten(color, 0.4), 2.4), opacity: 0.7 }) + rect(-5, -18, 10, 8, 2, SV.woodDeep, stroke(SV.woodLine, 2.2)) + circle(-6, -2, 3, '#FFFFFF', { opacity: 0.6 }), x, y, s);
}

export type TrackKind = 'elephant' | 'paw' | 'hoof' | 'bird';

/** One footprint centred on (x, y). */
function footprint(kind: TrackKind, x: number, y: number, r: number, color: string, rot: number): string {
  let a = '';
  if (kind === 'elephant') a = ellipse(0, 0, r, r * 0.86, color) + [-0.6, -0.2, 0.2, 0.6].map((t) => ellipse(t * r, -r * 0.82, r * 0.18, r * 0.14, color)).join('');
  else if (kind === 'paw') a = ellipse(0, r * 0.25, r * 0.55, r * 0.45, color) + [-0.62, -0.22, 0.22, 0.62].map((t, i) => circle(t * r, -r * (i === 0 || i === 3 ? 0.3 : 0.62), r * 0.22, color)).join('');
  else if (kind === 'hoof') a = path(`M${-r * 0.1} ${-r * 0.9}C${-r * 0.8} ${-r * 0.7} ${-r * 0.8} ${r * 0.8} ${-r * 0.1} ${r * 0.85}ZM${r * 0.1} ${-r * 0.9}C${r * 0.8} ${-r * 0.7} ${r * 0.8} ${r * 0.8} ${r * 0.1} ${r * 0.85}Z`, color);
  else a = path(`M0 ${r * 0.6}V${-r * 0.2}M0 ${-r * 0.2}L${-r * 0.6} ${-r * 0.8}M0 ${-r * 0.2}V${-r * 0.95}M0 ${-r * 0.2}L${r * 0.6} ${-r * 0.8}`, 'none', stroke(color, r * 0.22));
  return place(a, x, y, 1, false, rot);
}

/** Positions of a trail of footprints (for counting badges and hit areas). */
export function footprintPoints(x: number, y: number, o: { count?: number; dx?: number; dy?: number; s?: number } = {}): Array<[number, number]> {
  const k = clamp(o.count ?? 4, 1, 12);
  const sc = o.s ?? 1;
  const dx = (o.dx ?? 40) * sc;
  const dy = (o.dy ?? 0) * sc;
  return range(k).map((i) => [x + dx * i + (i % 2 ? -dy * 0.3 : 0), y + dy * i + (i % 2 ? 10 * sc : -10 * sc)] as [number, number]);
}

/** A trail of footprints starting at (x, y), stepping by (dx, dy) in units of s. */
export function footprints(x: number, y: number, o: { kind?: TrackKind; count?: number; dx?: number; dy?: number; s?: number; color?: string } = {}): string {
  const kind = o.kind ?? 'paw';
  const sc = o.s ?? 1;
  const r = { elephant: 16, paw: 11, hoof: 10, bird: 11 }[kind] * sc;
  const ang = (Math.atan2(o.dy ?? 0, o.dx ?? 40) * 180) / Math.PI + 90;
  return g(
    footprintPoints(x, y, o)
      .map(([px, py]) => footprint(kind, px, py, r, o.color ?? '#B5765A', ang))
      .join(''),
    { opacity: 0.8 },
  );
}

/* ------------------------------------------------------------------ a little songbird (used on trees & mounds) */

export interface BirdOpts {
  color?: string;
  belly?: string;
  wing?: string;
  flip?: boolean;
  /** 'perch' (anchor = feet) or 'fly' (anchor = body centre, wings up). */
  pose?: 'perch' | 'fly';
  /** Closed happy eye instead of a round one. */
  sleepy?: boolean;
}

/** Round little songbird facing right. Perched: (x, y) = feet; flying: body centre. ≈ 46 wide. */
export function songbird(x: number, y: number, s: number, o: BirdOpts = {}): string {
  const c = o.color ?? SV.birds[0];
  const ln = darken(c, 0.42);
  const belly = o.belly ?? lighten(c, 0.55);
  const wing = o.wing ?? darken(c, 0.12);
  const fly = o.pose === 'fly';
  let a = '';
  const cy = fly ? 0 : -20;
  if (!fly) a += path('M-3 -6L-5 0M5 -6L6 0', 'none', stroke('#B98A5E', 2.4));
  a += path(`M-12 ${cy + 2}L-28 ${cy + 6}L-24 ${cy - 4}Z`, wing, stroke(ln, 2.4));
  if (fly) a += path(`M-8 ${cy - 8}C-22 ${cy - 16} -32 ${cy - 28} -30 ${cy - 36}C-18 ${cy - 34} -4 ${cy - 22} 2 ${cy - 10}Z`, darken(wing, 0.08), stroke(ln, 2.4));
  a += path(`M-15 ${cy}C-15 ${cy - 14} -4 ${cy - 17} 4 ${cy - 16}C14 ${cy - 15} 18 ${cy - 7} 17 ${cy}C16 ${cy + 10} 6 ${cy + 14} -2 ${cy + 13}C-10 ${cy + 12} -15 ${cy + 8} -15 ${cy}Z`, c, stroke(ln, 2.6));
  a += path(`M-6 ${cy + 4}C-2 ${cy + 12} 10 ${cy + 12} 14 ${cy + 3}C12 ${cy + 2} 0 ${cy + 1} -6 ${cy + 4}Z`, belly);
  if (!fly) a += path(`M-10 ${cy - 4}Q-2 ${cy + 4} 6 ${cy - 2}Q-2 ${cy - 10} -10 ${cy - 4}Z`, wing, stroke(ln, 2));
  else a += path(`M-6 ${cy - 4}C-16 ${cy - 18} -20 ${cy - 34} -14 ${cy - 42}C0 ${cy - 36} 8 ${cy - 18} 6 ${cy - 4}Z`, lighten(wing, 0.15), stroke(ln, 2.4)) + path(`M-3 ${cy - 12}Q-8 ${cy - 26} -10 ${cy - 34}`, 'none', { ...stroke(ln, 1.8), opacity: 0.5 });
  a += path(`M16 ${cy - 6}L24 ${cy - 3}L16 ${cy}Z`, SV.marigold, stroke(darken(SV.marigold, 0.4), 1.8));
  if (o.sleepy) a += path(`M6 ${cy - 7}q3 3 6 0`, 'none', stroke(P.ink, 2));
  else a += circle(9, cy - 7, 2.8, P.ink) + circle(10, cy - 8, 1, '#FFFFFF');
  a += ellipse(8, cy + 1, 3, 2, P.blush, { opacity: 0.6 });
  a += shine(-4, cy - 10, 4, 2, -20, 0.6);
  return place(a, x, y, s, !!o.flip);
}
