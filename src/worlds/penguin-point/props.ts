/**
 * Penguin Point — polar bay scenery & props.
 *
 * The ocean edge of a polar continent in crisp pastels: a turquoise iceberg bay with ice floes,
 * arched icebergs and ice caves, snowy shores with pebbly rocks, a cosy research station (huts
 * with portholes, antennas, a weather vane, a snow tractor, solar panels, a greenhouse dome),
 * whales, an icebreaker ship, kayaks, fishing holes, snow flags, the midnight sun and the
 * southern lights. Ice is shaded with turquoise (never lilac) so it reads differently from the
 * Frostlight Kingdom; the station adds warm coral, lemon and mint.
 *
 * Same rules as every Little Wonder world: soft pastels, plum-tinted outlines (`darken()` of
 * the fill), light from the upper left, every function returns SVG markup drawn around an
 * anchor (usually the ground or waterline point) and every bit a level may want to change is a
 * parameter. Include `polarDefs()` once per picture (scene, sticker, badge, cover).
 */
import { P, circle, cloud, darken, defs, ellipse, face, g, heart, lighten, linear, n, path, polar, radial, range, rect, rng, scatter, shine, sparkle, star, stroke, url } from '../../art/kit.ts';
import type { Mood } from '../../art/kit.ts';
import { place } from '../frostlight/props.ts';

export { place, cloud, sparkle, P };

/* ------------------------------------------------------------------ palette */

/** Penguin Point tones: turquoise sea and ice, crisp snow, slate rocks and a warm pastel station. */
export const PN = {
  sea: '#86DCE4',
  seaTop: '#C4F4F1',
  seaDeep: '#55B6D2',
  seaLine: '#3B8DB0',
  foam: '#F2FFFE',
  /** Ice: white tops, turquoise shading (not lilac like Frostlight). */
  ice: '#EAFBFD',
  iceMid: '#D2F3F7',
  iceShade: '#A6E2EC',
  iceDeep: '#74CADC',
  iceLine: '#4FA0BF',
  snow: '#FFFFFF',
  snowShade: '#E1F0F9',
  snowLine: '#A5C6DE',
  rock: '#BDB7D8',
  rockDeep: '#9790BF',
  rockLine: '#6C6599',
  /** Station colours. */
  hut: '#FF9C86',
  hutDeep: '#E5745F',
  lemon: '#FFE08A',
  lemonDeep: '#E9B949',
  mint: '#A9E9CC',
  mintDeep: '#5DBF98',
  blue: '#9FD0FF',
  blueDeep: '#5E9FE0',
  lilac: '#CDB8FF',
  lilacDeep: '#9A80E6',
  pink: '#FFB5CF',
  pinkDeep: '#EC84A8',
  peach: '#FFC6A6',
  metal: '#D3DCEC',
  metalLine: '#7F8CAE',
  wood: '#E6B78C',
  woodLine: '#A0704C',
  glass: '#D8F6FA',
  lamp: '#FFF1B8',
  glow: '#FFE39A',
  slate: '#5F6590',
  /** Southern-lights colours. */
  aurora: ['#8DF2C9', '#B99CFF', '#FF9FD0'] as string[],
  /** Bright pastel accents that stay distinct at a glance (flags, crates, kayaks…). */
  brights: ['#FF8FA6', '#FFC15E', '#7CC8FF', '#A98BFF', '#6FD6A4', '#FF9F7A'] as string[],
} as const;

/** Time of day for background layers and ice tones. */
export type Time = 'day' | 'sunset' | 'night';

/* ------------------------------------------------------------------ gradients */

/** Shared Penguin Point gradients (ids prefixed `pp`). Include once per picture. */
export function polarDefs(): string {
  return (
    linear('ppSkyDay', [
      [0, '#8CD2F5'],
      [0.55, '#C2EBFB'],
      [1, '#EAFBFF'],
    ]) +
    linear('ppSkySunset', [
      [0, '#A9B0EE'],
      [0.38, '#DDBBEA'],
      [0.72, '#FFC8C8'],
      [1, '#FFE6BE'],
    ]) +
    linear('ppSkyNight', [
      [0, '#2C3780'],
      [0.55, '#45529C'],
      [1, '#6A72B8'],
    ]) +
    linear('ppSeaDay', [
      [0, '#6FCBDF'],
      [0.45, '#86DCE4'],
      [1, '#B6F0EC'],
    ]) +
    linear('ppSeaSunset', [
      [0, '#9EAEE2'],
      [0.5, '#A9D2E6'],
      [1, '#C9EEE8'],
    ]) +
    linear('ppSeaNight', [
      [0, '#34508F'],
      [1, '#5584B4'],
    ]) +
    linear('ppSnow', [
      [0, '#FFFFFF'],
      [0.6, '#F3FAFD'],
      [1, '#DDEEF8'],
    ]) +
    linear('ppSnowSunset', [
      [0, '#FFF6F3'],
      [0.6, '#FBEAF0'],
      [1, '#EBDDF3'],
    ]) +
    linear('ppSnowNight', [
      [0, '#C6CEF0'],
      [1, '#A3ADDF'],
    ]) +
    linear('ppUnder', [
      [0, '#E9FFFF', 0.55],
      [1, '#E9FFFF', 0],
    ]) +
    linear('ppGlitter', [
      [0, '#FFF6D8', 0.9],
      [1, '#FFF6D8', 0],
    ]) +
    linear('ppAuroraGreen', [
      [0, '#8DF2C9', 0],
      [0.3, '#8DF2C9', 0.6],
      [1, '#8DF2C9', 0],
    ]) +
    linear('ppAuroraViolet', [
      [0, '#B99CFF', 0],
      [0.3, '#B99CFF', 0.5],
      [1, '#B99CFF', 0],
    ]) +
    linear('ppAuroraPink', [
      [0, '#FF9FD0', 0],
      [0.3, '#FF9FD0', 0.45],
      [1, '#FF9FD0', 0],
    ]) +
    linear(
      'ppGlass',
      [
        [0, '#F6FFFF', 0.6],
        [1, '#B6ECF3', 0.4],
      ],
      0,
      0,
      1,
      1,
    ) +
    linear(
      'ppPanel',
      [
        [0, '#A9D2FF'],
        [0.5, '#77A6EE'],
        [1, '#5F82D8'],
      ],
      0,
      0,
      1,
      1,
    ) +
    linear('ppMetal', [
      [0, '#F1F5FC'],
      [1, '#C2CCE2'],
    ]) +
    radial('ppCave', [
      [0, '#6CC2D8'],
      [0.6, '#4796BC'],
      [1, '#33729F'],
    ], 0.5, 0.85, 0.85) +
    radial('ppHole', [
      [0, '#62BCD6'],
      [0.7, '#3F90BA'],
      [1, '#2F6F9C'],
    ], 0.5, 0.35, 0.65) +
    radial('ppSun', [
      [0, '#FFFBE0'],
      [0.6, '#FFE590'],
      [1, '#FFC871'],
    ], 0.42, 0.4, 0.7) +
    radial('ppMidSun', [
      [0, '#FFF8DE'],
      [0.55, '#FFD9A2'],
      [1, '#FFB28E'],
    ], 0.42, 0.4, 0.7) +
    radial('ppMoon', [
      [0, '#FFFDF1'],
      [0.7, '#FFF2C6'],
      [1, '#FFE29A'],
    ]) +
    radial('ppGlow', [
      [0, '#FFF6CF', 0.95],
      [0.35, '#FFE39A', 0.55],
      [1, '#FFD27A', 0],
    ]) +
    radial('ppGlowSun', [
      [0, '#FFF1D6', 0.95],
      [0.4, '#FFD9B8', 0.5],
      [1, '#FFC2B0', 0],
    ]) +
    radial('ppGlowAqua', [
      [0, '#F0FFFF', 0.9],
      [0.4, '#BDF3F6', 0.45],
      [1, '#9EE6F0', 0],
    ]) +
    linear('ppDeep', [
      [0, '#A9EAEC'],
      [0.45, '#7CCFE0'],
      [1, '#5A9FD0'],
    ]) +
    linear('ppDeepNight', [
      [0, '#5A78B8'],
      [1, '#33478C'],
    ]) +
    linear('ppRay', [
      [0, '#FFFFFF', 0.5],
      [0.6, '#FFFFFF', 0.14],
      [1, '#FFFFFF', 0],
    ]) +
    radial(
      'ppBubble',
      [
        [0, '#FFFFFF', 0.08],
        [0.7, '#FFFFFF', 0.22],
        [1, '#FFFFFF', 0.6],
      ],
      0.5,
      0.5,
      0.5,
    )
  );
}

/** Wrap defs for a sticker or badge that uses this world's gradients. */
export const polarSheet = (): string => defs(polarDefs());

/* ------------------------------------------------------------------ small helpers */

/** Soft blue snow shadow (shadows on snow look blue, never grey). */
export const pshadow = (cx: number, cy: number, rx: number, ry: number, opacity = 0.2): string => ellipse(cx, cy, rx, ry, '#5F86C4', { opacity });

/** Soft round glow of any colour from stacked translucent circles (no gradient id needed). */
export function softGlow(x: number, y: number, r: number, color = '#FFF3B0', strength = 1): string {
  return g([1, 0.78, 0.56, 0.36].map((k, i) => circle(x, y, r * k, color, { opacity: n((0.1 + i * 0.07) * strength) })).join(''));
}

/** Closed polygon path with softly rounded corners (radius r). */
export function roundPoly(pts: ReadonlyArray<readonly [number, number]>, r: number): string {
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

/** Leftmost and rightmost x where a closed polygon crosses the horizontal line y. */
function spanAt(poly: ReadonlyArray<readonly [number, number]>, y: number): [number, number] {
  let lo = Infinity;
  let hi = -Infinity;
  for (let i = 0; i < poly.length; i++) {
    const [ax, ay] = poly[i];
    const [bx, by] = poly[(i + 1) % poly.length];
    if ((ay - y) * (by - y) > 0 || ay === by) continue;
    const x = ax + ((bx - ax) * (y - ay)) / (by - ay);
    lo = Math.min(lo, x);
    hi = Math.max(hi, x);
  }
  return [lo, hi];
}

/** Ice colours for a time of day, or derived from a tint (e.g. a mint or lilac iceberg). */
export function iceTone(time: Time = 'day', tint?: string): { snow: string; body: string; shade: string; deep: string; line: string } {
  if (tint) return { snow: '#FFFFFF', body: lighten(tint, 0.55), shade: tint, deep: darken(tint, 0.12), line: darken(tint, 0.42) };
  if (time === 'night') return { snow: '#E6EAFB', body: '#C3CDF0', shade: '#97A6DB', deep: '#7E8DCC', line: '#55609F' };
  if (time === 'sunset') return { snow: '#FFF7F5', body: '#FBE8EF', shade: '#C4DAF0', deep: '#A6C2E8', line: '#7F94C6' };
  return { snow: '#FFFFFF', body: PN.iceMid, shade: PN.iceShade, deep: PN.iceDeep, line: PN.iceLine };
}

type Pt = readonly [number, number];
/** Exact piece [t0, t1] of a cubic Bézier, returned as "C…" commands (start point not included). */
export function cubicPart(p0: Pt, p1: Pt, p2: Pt, p3: Pt, t0: number, t1: number): string {
  const at = (t: number): [number, number] => {
    const u = 1 - t;
    return [u * u * u * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t * t * t * p3[0], u * u * u * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t * t * t * p3[1]];
  };
  const d = (t: number): [number, number] => {
    const u = 1 - t;
    return [3 * u * u * (p1[0] - p0[0]) + 6 * u * t * (p2[0] - p1[0]) + 3 * t * t * (p3[0] - p2[0]), 3 * u * u * (p1[1] - p0[1]) + 6 * u * t * (p2[1] - p1[1]) + 3 * t * t * (p3[1] - p2[1])];
  };
  const a = at(t0);
  const b = at(t1);
  const k = (t1 - t0) / 3;
  const da = d(t0);
  const db = d(t1);
  return `C${n(a[0] + da[0] * k)} ${n(a[1] + da[1] * k)} ${n(b[0] - db[0] * k)} ${n(b[1] - db[1] * k)} ${n(b[0])} ${n(b[1])}`;
}

/** Point at t on a cubic Bézier. */
export function cubicAt(p0: Pt, p1: Pt, p2: Pt, p3: Pt, t: number): [number, number] {
  const u = 1 - t;
  return [u * u * u * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t * t * t * p3[0], u * u * u * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t * t * t * p3[1]];
}

const snowFill = (time: Time = 'day'): string => url(time === 'night' ? 'ppSnowNight' : time === 'sunset' ? 'ppSnowSunset' : 'ppSnow');
const snowLineFor = (time: Time = 'day'): string => (time === 'night' ? '#7E89C6' : time === 'sunset' ? '#C2AED6' : PN.snowLine);

/* ------------------------------------------------------------------ simple icons (flags, crates, signs) */

export type Icon = 'fish' | 'heart' | 'star' | 'snowflake' | 'sun' | 'moon' | 'home' | 'whale' | 'drop' | 'dots' | 'none';

/** Small flat icon centred on (x, y), about 2r wide, in one colour. */
export function icon(kind: Icon, x: number, y: number, r: number, color = '#FFFFFF'): string {
  switch (kind) {
    case 'fish':
      return path(`M${n(x - r)} ${n(y)}C${n(x - r * 0.4)} ${n(y - r * 0.75)} ${n(x + r * 0.5)} ${n(y - r * 0.7)} ${n(x + r * 0.55)} ${n(y)}C${n(x + r * 0.5)} ${n(y + r * 0.7)} ${n(x - r * 0.4)} ${n(y + r * 0.75)} ${n(x - r)} ${n(y)}ZM${n(x + r * 0.45)} ${n(y)}L${n(x + r)} ${n(y - r * 0.55)}V${n(y + r * 0.55)}Z`, color);
    case 'heart':
      return heart(x, y, r * 0.95, color);
    case 'star':
      return star(x, y, r, color, { inner: 0.48, width: r * 0.2 });
    case 'snowflake': {
      let d = '';
      for (let i = 0; i < 3; i++) {
        const [ax, ay] = polar(x, y, r, i * 60 - 90);
        const [bx, by] = polar(x, y, r, i * 60 + 90);
        d += `M${n(ax)} ${n(ay)}L${n(bx)} ${n(by)}`;
      }
      return path(d, 'none', stroke(color, Math.max(1.6, r * 0.26))) + circle(x, y, r * 0.24, color);
    }
    case 'sun':
      return (
        circle(x, y, r * 0.5, color) +
        path(
          range(8)
            .map((i) => {
              const [ax, ay] = polar(x, y, r * 0.7, i * 45);
              const [bx, by] = polar(x, y, r, i * 45);
              return `M${n(ax)} ${n(ay)}L${n(bx)} ${n(by)}`;
            })
            .join(''),
          'none',
          stroke(color, Math.max(1.4, r * 0.18)),
        )
      );
    case 'moon':
      return path(`M${n(x + r * 0.2)} ${n(y - r)}A${n(r)} ${n(r)} 0 1 0 ${n(x + r * 0.9)} ${n(y + r * 0.45)}A${n(r * 0.8)} ${n(r * 0.8)} 0 0 1 ${n(x + r * 0.2)} ${n(y - r)}Z`, color);
    case 'home':
      return path(`M${n(x - r * 0.8)} ${n(y + r * 0.8)}V${n(y - r * 0.1)}L${n(x)} ${n(y - r * 0.85)}L${n(x + r * 0.8)} ${n(y - r * 0.1)}V${n(y + r * 0.8)}Z`, color, stroke(color, r * 0.2));
    case 'whale':
      return path(`M${n(x - r)} ${n(y + r * 0.1)}C${n(x - r)} ${n(y - r * 0.6)} ${n(x + r * 0.2)} ${n(y - r * 0.7)} ${n(x + r * 0.6)} ${n(y - r * 0.2)}L${n(x + r)} ${n(y - r * 0.6)}L${n(x + r * 0.9)} ${n(y + r * 0.1)}C${n(x + r * 0.3)} ${n(y + r * 0.6)} ${n(x - r * 0.6)} ${n(y + r * 0.6)} ${n(x - r)} ${n(y + r * 0.1)}Z`, color);
    case 'drop':
      return path(`M${n(x)} ${n(y - r)}C${n(x + r * 0.3)} ${n(y - r * 0.4)} ${n(x + r * 0.75)} ${n(y)} ${n(x + r * 0.75)} ${n(y + r * 0.3)}A${n(r * 0.75)} ${n(r * 0.75)} 0 0 1 ${n(x - r * 0.75)} ${n(y + r * 0.3)}C${n(x - r * 0.75)} ${n(y)} ${n(x - r * 0.3)} ${n(y - r * 0.4)} ${n(x)} ${n(y - r)}Z`, color);
    case 'dots':
      return circle(x - r * 0.6, y, r * 0.3, color) + circle(x, y, r * 0.3, color) + circle(x + r * 0.6, y, r * 0.3, color);
    default:
      return '';
  }
}

/* ------------------------------------------------------------------ sky */

/** Sky from the top of the picture down to just below `horizon`. Night skies get stars. */
export function polarSky(horizon: number, o: { w?: number; time?: Time; stars?: number; seed?: number } = {}): string {
  const w = o.w ?? 800;
  const t = o.time ?? 'day';
  let s = rect(-10, -10, w + 20, horizon + 16, 0, url(t === 'night' ? 'ppSkyNight' : t === 'sunset' ? 'ppSkySunset' : 'ppSkyDay'));
  const stars = o.stars ?? (t === 'night' ? Math.round(w / 18) : 0);
  if (stars > 0) s += skyStars(o.seed ?? 3, stars, { x: 10, y: 8, w: w - 20, h: horizon * 0.75 });
  return s;
}

/** Twinkly stars: soft dots plus a few four-point twinkles. */
export function skyStars(seed: number, count: number, box: { x: number; y: number; w: number; h: number }, color = '#FFF8DC'): string {
  const r = rng(seed + 17);
  return g(
    scatter(seed, count, box, 24)
      .map(([x, y], i) => (i % 6 === 0 ? sparkle(x, y, 5 + r() * 4, color, 0.95) : circle(x, y, 1.3 + r() * 1.6, color, { opacity: n(0.55 + r() * 0.45) })))
      .join(''),
  );
}

/** Friendly day sun with soft rays and an optional face. */
export function sun(x: number, y: number, r: number, o: { mood?: Mood | false; rays?: boolean } = {}): string {
  const rays =
    o.rays === false
      ? ''
      : path(
          range(12)
            .map((i) => {
              const [ax, ay] = polar(x, y, r * 1.24, i * 30);
              const [bx, by] = polar(x, y, r * 1.5, i * 30);
              return `M${n(ax)} ${n(ay)}L${n(bx)} ${n(by)}`;
            })
            .join(''),
          'none',
          stroke('#FFD27A', r * 0.13),
        );
  const mood = o.mood === undefined ? 'happy' : o.mood;
  return g(circle(x, y, r * 2.1, url('ppGlow'), { opacity: 0.8 }) + rays + circle(x, y, r, url('ppSun'), stroke('#F2B65A', 4)) + shine(x - r * 0.38, y - r * 0.4, r * 0.3, r * 0.18) + (mood ? face({ x, y: y - r * 0.08, s: r / 46, mood, blush: '#FF9F8F' }) : ''));
}

/**
 * The midnight sun: a big peachy-gold sun skimming the horizon with a wide warm halo. Pass
 * `horizon` to add its glittering path on the sea below.
 */
export function midnightSun(x: number, y: number, r: number, o: { mood?: Mood | false; horizon?: number; glitter?: number } = {}): string {
  let s = ellipse(x, y + r * 0.4, r * 5, r * 1.6, url('ppGlowSun'), { opacity: 0.85 }) + circle(x, y, r * 2.4, url('ppGlowSun'));
  s += circle(x, y, r, url('ppMidSun'), stroke('#F2A77A', 4)) + shine(x - r * 0.36, y - r * 0.4, r * 0.3, r * 0.17, -30, 0.6);
  if (o.mood) s += face({ x, y: y - r * 0.06, s: r / 48, mood: o.mood, blush: '#FF9F8F' });
  if (o.horizon !== undefined) s += sunGlitter(x, o.horizon, { len: o.glitter ?? 160, w: r * 1.6 });
  return g(s);
}

/** Glittering light path on the water below a low sun or moon, starting at the horizon. */
export function sunGlitter(x: number, horizon: number, o: { len?: number; w?: number; color?: string; seed?: number } = {}): string {
  const len = o.len ?? 160;
  const w = o.w ?? 50;
  const color = o.color ?? '#FFFBEE';
  const r = rng(o.seed ?? 5);
  let s = path(`M${n(x - w * 0.4)} ${n(horizon)}L${n(x + w * 0.4)} ${n(horizon)}L${n(x + w * 0.8)} ${n(horizon + len)}L${n(x - w * 0.8)} ${n(horizon + len)}Z`, url('ppGlitter'), { opacity: 0.4 });
  for (let i = 0; i < 16; i++) {
    const t = (i + 0.5) / 16;
    const yy = horizon + 5 + t * (len - 8);
    const half = w * (0.4 + t * 0.4);
    const dash = (5 + r() * 9) * (0.6 + t * 0.8);
    const xx = x + (r() - 0.5) * 2 * (half - dash);
    s += path(`M${n(xx - dash)} ${n(yy)}H${n(xx + dash)}`, 'none', { ...stroke(color, 2.4 + t * 1.6), opacity: n(0.95 - t * 0.55) });
  }
  return g(s);
}

/** Moon: full or crescent, with an optional sleepy face. */
export function moon(x: number, y: number, r: number, o: { phase?: 'full' | 'crescent'; mood?: Mood | false } = {}): string {
  const halo = circle(x, y, r * 2.2, url('ppGlow'), { opacity: 0.5 });
  if ((o.phase ?? 'crescent') === 'full') {
    return g(
      halo +
        circle(x, y, r, url('ppMoon'), stroke('#EBC77A', 3.5)) +
        circle(x + r * 0.34, y - r * 0.3, r * 0.14, '#F5DFA0', { opacity: 0.7 }) +
        circle(x + r * 0.45, y + r * 0.2, r * 0.1, '#F5DFA0', { opacity: 0.7 }) +
        shine(x - r * 0.4, y - r * 0.42, r * 0.28, r * 0.14) +
        (o.mood ? face({ x, y, s: r / 46, mood: o.mood, blush: '#FFB0A0' }) : ''),
    );
  }
  const off = r * 0.62;
  const ri = r * 0.86;
  const cx2 = x + off;
  const cy2 = y - off * 0.35;
  const dx = cx2 - x;
  const dy = cy2 - y;
  const dd = Math.hypot(dx, dy);
  const a = (r * r - ri * ri + dd * dd) / (2 * dd);
  const h = Math.sqrt(Math.max(0, r * r - a * a));
  const px = x + (a * dx) / dd;
  const py = y + (a * dy) / dd;
  const d = `M${n(px + (h * dy) / dd)} ${n(py - (h * dx) / dd)}A${n(r)} ${n(r)} 0 1 0 ${n(px - (h * dy) / dd)} ${n(py + (h * dx) / dd)}A${n(ri)} ${n(ri)} 0 0 1 ${n(px + (h * dy) / dd)} ${n(py - (h * dx) / dd)}Z`;
  return g(halo + path(d, url('ppMoon'), stroke('#EBC77A', 3.5)) + shine(x - r * 0.55, y - r * 0.2, r * 0.18, r * 0.1, -60) + (o.mood ? face({ x: x - r * 0.42, y: y + r * 0.05, s: r / 80, mood: o.mood, gap: 10, blush: false }) : ''));
}

export type AuroraColor = 'green' | 'violet' | 'pink';

/**
 * Southern lights: soft curtains of light with fine vertical streaks. One band per colour
 * (order back → front). `top` is the upper edge, `height` how far the curtains hang.
 */
export function aurora(o: { w?: number; top?: number; height?: number; colors?: AuroraColor[]; seed?: number; streaks?: boolean } = {}): string {
  const w = o.w ?? 800;
  const top = o.top ?? 40;
  const height = o.height ?? 100;
  const colors = o.colors ?? ['violet', 'green', 'pink'];
  const r = rng(o.seed ?? 4);
  const ids: Record<AuroraColor, string> = { green: 'ppAuroraGreen', violet: 'ppAuroraViolet', pink: 'ppAuroraPink' };
  const tones: Record<AuroraColor, string> = { green: '#C8FFE8', violet: '#E4D8FF', pink: '#FFD8EC' };
  let s = '';
  colors.forEach((c, bi) => {
    const k = 6;
    const pts: Array<[number, number]> = range(k + 1).map((i) => [-20 + ((w + 40) * i) / k, top + bi * 30 + (r() - 0.5) * 36 + Math.sin(i * 1.3 + bi * 2) * 22]);
    const hh = height * (0.55 + r() * 0.35);
    const curve = (dy: number, rev: boolean): string => {
      const p = rev ? [...pts].reverse() : pts;
      let d = `${n(p[0][0])} ${n(p[0][1] + dy)}`;
      for (let i = 1; i < p.length; i++) {
        const mx = (p[i - 1][0] + p[i][0]) / 2;
        d += `C${n(mx)} ${n(p[i - 1][1] + dy)} ${n(mx)} ${n(p[i][1] + dy)} ${n(p[i][0])} ${n(p[i][1] + dy)}`;
      }
      return d;
    };
    s += path(`M${curve(0, false)}L${curve(hh, true)}Z`, url(ids[c]));
    if (o.streaks !== false) {
      let d = '';
      for (let x = 20 + r() * 40; x < w; x += 40 + r() * 46) {
        const seg = Math.min(k - 1, Math.floor(((x + 20) / (w + 40)) * k));
        const t = ((x + 20) / (w + 40)) * k - seg;
        const yy = pts[seg][1] + (pts[seg + 1][1] - pts[seg][1]) * (t * t * (3 - 2 * t));
        d += `M${n(x)} ${n(yy + 10)}V${n(yy + hh * (0.3 + r() * 0.25))}`;
      }
      s += path(d, 'none', { ...stroke(tones[c], 3), opacity: 0.22 });
    }
  });
  return g(s);
}

/** Long flat polar cloud (a soft lens shape), centred on (x, y), `w` wide. */
export function streakCloud(x: number, y: number, w: number, o: { color?: string; opacity?: number; shade?: string } = {}): string {
  const hw = w / 2;
  const hh = Math.max(8, w * 0.07);
  const color = o.color ?? '#FFFFFF';
  return g(
    path(`M${n(x - hw)} ${n(y + 2)}C${n(x - hw * 0.6)} ${n(y - hh)} ${n(x + hw * 0.5)} ${n(y - hh * 1.2)} ${n(x + hw)} ${n(y + 1)}C${n(x + hw * 0.4)} ${n(y + hh * 0.9)} ${n(x - hw * 0.5)} ${n(y + hh * 0.8)} ${n(x - hw)} ${n(y + 2)}Z`, o.shade ?? '#DCEAF8') +
      path(`M${n(x - hw * 0.9)} ${n(y)}C${n(x - hw * 0.55)} ${n(y - hh * 1.1)} ${n(x + hw * 0.45)} ${n(y - hh * 1.25)} ${n(x + hw * 0.92)} ${n(y - 1)}C${n(x + hw * 0.4)} ${n(y + hh * 0.4)} ${n(x - hw * 0.5)} ${n(y + hh * 0.35)} ${n(x - hw * 0.9)} ${n(y)}Z`, color),
    { opacity: o.opacity ?? 0.92 },
  );
}

/** Deterministic falling snow (dots and a few tiny flakes). */
export function snowfall(seed: number, count: number, box: { x: number; y: number; w: number; h: number }, o: { color?: string; opacity?: number } = {}): string {
  const r = rng(seed + 3);
  const color = o.color ?? '#FFFFFF';
  return g(
    scatter(seed, count, box, 22)
      .map(([x, y], i) => (i % 7 === 0 ? icon('snowflake', x, y, 4.5 + r() * 2, color) : circle(x, y, 1.8 + r() * 2.4, color, { opacity: n((o.opacity ?? 0.9) - r() * 0.3) })))
      .join(''),
  );
}

/* ------------------------------------------------------------------ distant land & sea */

/** Distant snowy mountains of the polar continent (no outlines), standing on `base`. */
export function farRange(base: number, o: { w?: number; seed?: number; time?: Time; height?: number; peaks?: number } = {}): string {
  const w = o.w ?? 800;
  const t = o.time ?? 'day';
  const hh = o.height ?? 90;
  const r = rng(o.seed ?? 6);
  const rockC = t === 'night' ? '#5A66A8' : t === 'sunset' ? '#C7B4DE' : '#B6CDEB';
  const shadeC = t === 'night' ? '#4C5896' : t === 'sunset' ? '#B19FD2' : '#9DBCE2';
  const snowC = t === 'night' ? '#AEB8E6' : t === 'sunset' ? '#FFEFF0' : '#FFFFFF';
  const snowShadeC = t === 'night' ? '#94A0D6' : t === 'sunset' ? '#EBD5EA' : '#DDEBF8';
  const count = o.peaks ?? Math.max(3, Math.round(w / 150));
  const peaks = range(count).map((i) => {
    const x = (w / count) * (i + 0.2 + r() * 0.6);
    return [x, hh * (0.55 + r() * 0.45), 60 + r() * 50] as [number, number, number];
  });
  let s = '';
  for (const [x, h, hw] of peaks) {
    const top = base - h;
    s += path(`M${n(x - hw * 1.6)} ${n(base + 2)}Q${n(x - hw * 0.6)} ${n(top + h * 0.3)} ${n(x - 6)} ${n(top + 3)}Q${n(x)} ${n(top - 3)} ${n(x + 6)} ${n(top + 3)}Q${n(x + hw * 0.7)} ${n(top + h * 0.35)} ${n(x + hw * 1.6)} ${n(base + 2)}Z`, rockC);
    s += path(`M${n(x + 4)} ${n(top + 3)}Q${n(x + hw * 0.7)} ${n(top + h * 0.35)} ${n(x + hw * 1.6)} ${n(base + 2)}H${n(x + hw * 0.3)}Q${n(x + hw * 0.2)} ${n(top + h * 0.5)} ${n(x + 4)} ${n(top + 3)}Z`, shadeC);
    // snow cap with a soft zig-zag lower edge
    const cy = top + h * 0.5;
    s += path(`M${n(x - 6)} ${n(top + 3)}Q${n(x)} ${n(top - 3)} ${n(x + 6)} ${n(top + 3)}Q${n(x + hw * 0.4)} ${n(top + h * 0.22)} ${n(x + hw * 0.62)} ${n(cy - 4)}L${n(x + hw * 0.35)} ${n(cy - 12)}L${n(x + hw * 0.12)} ${n(cy)}L${n(x - hw * 0.14)} ${n(cy - 14)}L${n(x - hw * 0.38)} ${n(cy - 2)}L${n(x - hw * 0.5)} ${n(cy - 10)}Q${n(x - hw * 0.3)} ${n(top + h * 0.2)} ${n(x - 6)} ${n(top + 3)}Z`, snowC);
    s += path(`M${n(x + 5)} ${n(top + 4)}Q${n(x + hw * 0.4)} ${n(top + h * 0.22)} ${n(x + hw * 0.62)} ${n(cy - 4)}L${n(x + hw * 0.35)} ${n(cy - 12)}L${n(x + hw * 0.2)} ${n(cy - 6)}Q${n(x + hw * 0.16)} ${n(top + h * 0.3)} ${n(x + 5)} ${n(top + 4)}Z`, snowShadeC);
  }
  // snowy foothill band along the base
  s += path(`${wavyEdge(-10, w + 10, base - 10, 8, (o.seed ?? 6) + 2, Math.max(4, Math.round(w / 120)))}V${n(base + 4)}H-10Z`, snowC);
  return g(s);
}

/** Tiny flat-topped icebergs sitting on the horizon line (no outlines). */
export function farBergs(horizon: number, o: { w?: number; seed?: number; count?: number; time?: Time } = {}): string {
  const w = o.w ?? 800;
  const tone = iceTone(o.time);
  const r = rng(o.seed ?? 8);
  const count = o.count ?? Math.round(w / 200);
  let s = '';
  for (let i = 0; i < count; i++) {
    const x = (w / count) * (i + 0.15 + r() * 0.7);
    const bw = 30 + r() * 46;
    const bh = 8 + r() * 10;
    s += path(`M${n(x - bw / 2)} ${n(horizon + 1)}L${n(x - bw / 2 + 3)} ${n(horizon - bh)}H${n(x + bw / 2 - 4)}L${n(x + bw / 2)} ${n(horizon + 1)}Z`, tone.snow, { ...stroke(tone.shade, 2), opacity: 0.95 });
    s += path(`M${n(x + bw * 0.25)} ${n(horizon - bh)}H${n(x + bw / 2 - 4)}L${n(x + bw / 2)} ${n(horizon + 1)}H${n(x + bw * 0.22)}Z`, tone.shade, { opacity: 0.7 });
  }
  return g(s);
}

/** Little white wave marks scattered on open water. */
export function wavelets(seed: number, count: number, box: { x: number; y: number; w: number; h: number }, color = '#FFFFFF', opacity = 0.75): string {
  const r = rng(seed + 5);
  return g(
    scatter(seed, count, box, 40)
      .map(([x, y]) => {
        const k = 0.55 + ((y - box.y) / Math.max(1, box.h)) * 0.8;
        const w = (12 + r() * 10) * k;
        return path(`M${n(x - w)} ${n(y)}q${n(w / 2)} ${n(-6 * k)} ${n(w)} 0t${n(w)} 0`, 'none', { ...stroke(color, 3 * k), opacity });
      })
      .join(''),
  );
}

/** Open sea from `horizon` down to the bottom: gradient water, a bright horizon line and wavelets. */
export function bay(horizon: number, o: { w?: number; h?: number; time?: Time; seed?: number; wavelets?: number } = {}): string {
  const w = o.w ?? 800;
  const h = o.h ?? 600;
  const t = o.time ?? 'day';
  let s = rect(-10, horizon, w + 20, h - horizon + 10, 0, url(t === 'night' ? 'ppSeaNight' : t === 'sunset' ? 'ppSeaSunset' : 'ppSeaDay'));
  s += path(`M-10 ${n(horizon)}H${w + 10}`, 'none', { ...stroke(t === 'night' ? '#8FA4DA' : '#FFFFFF', 3), opacity: 0.8 });
  const count = o.wavelets ?? Math.round(w / 55);
  if (count > 0) s += wavelets(o.seed ?? 4, count, { x: 10, y: horizon + 14, w: w - 20, h: h - horizon - 24 }, t === 'night' ? '#A9B8EA' : '#FFFFFF', t === 'night' ? 0.5 : 0.75);
  return s;
}

/** Soft concentric ripple rings on water around (x, y). */
export function ripples(x: number, y: number, rx: number, o: { rings?: number; color?: string; opacity?: number } = {}): string {
  const count = o.rings ?? 2;
  return g(
    range(count)
      .map((i) => {
        const k = 1 + i * 0.45;
        return path(`M${n(x - rx * k)} ${n(y)}A${n(rx * k)} ${n(rx * k * 0.28)} 0 0 0 ${n(x + rx * k)} ${n(y)}`, 'none', { ...stroke(o.color ?? '#FFFFFF', 3), opacity: n((o.opacity ?? 0.8) * (1 - i * 0.3)) });
      })
      .join(''),
  );
}

/**
 * Under the sea ice: deep turquoise water, the bumpy underside of the ice as a ceiling down to
 * `ceiling` (or false for open water), optional holes of light and slanted light rays.
 */
export function underwater(o: { w?: number; h?: number; ceiling?: number | false; time?: Time; rays?: number; seed?: number; holes?: number } = {}): string {
  const w = o.w ?? 800;
  const h = o.h ?? 600;
  const t = o.time ?? 'day';
  const seed = o.seed ?? 6;
  const tone = iceTone(t === 'night' ? 'night' : 'day');
  let s = rect(-10, -10, w + 20, h + 20, 0, url(t === 'night' ? 'ppDeepNight' : 'ppDeep'));
  const top = o.ceiling === false ? 0 : (o.ceiling ?? 70);
  const rays = o.rays ?? (t === 'night' ? 0 : 5);
  const r = rng(seed + 9);
  for (let i = 0; i < rays; i++) {
    const x = (w / rays) * (i + 0.2 + r() * 0.6);
    const tw = 24 + r() * 34;
    const bw = tw * (2 + r());
    const sl = 50 + r() * 60;
    s += path(`M${n(x - tw / 2)} ${n(top)}H${n(x + tw / 2)}L${n(x + sl + bw / 2)} ${n(h * 0.85)}H${n(x + sl - bw / 2)}Z`, url('ppRay'), { opacity: n(0.5 + r() * 0.3) });
  }
  if (o.ceiling !== false) {
    // bumpy underside of the ice with hanging lumps
    let d = `M-10 -10H${w + 10}V${n(top - 8)}`;
    const k = Math.max(6, Math.round(w / 70));
    for (let i = k; i >= 0; i--) {
      const x = (w * i) / k;
      const dip = (i % 3 === 1 ? 18 : i % 2 ? 6 : 12) * (0.7 + r() * 0.6);
      d += `Q${n(x + w / k / 2)} ${n(top + dip)} ${n(x)} ${n(top - 4 + r() * 6)}`;
    }
    d += 'L-10 -10Z';
    s += path(d, tone.body) + path(d, 'none', stroke(tone.line, 3.5));
    s += path(`M-10 ${n(top * 0.35)}H${w + 10}`, 'none', { ...stroke('#FFFFFF', top * 0.3), opacity: 0.55 });
    const holes = o.holes ?? 0;
    for (let i = 0; i < holes; i++) {
      const hx = (w / holes) * (i + 0.5);
      s += ellipse(hx, top * 0.55, 34, top * 0.3, '#EFFFFF', stroke(tone.line, 3)) + ellipse(hx, top * 0.55, 22, top * 0.18, '#FFFFFF', { opacity: 0.9 });
    }
  }
  return s;
}

/** One shiny bubble. */
export function bubble(x: number, y: number, r: number, opacity = 1): string {
  return g(
    circle(x, y, r, url('ppBubble'), stroke('#FFFFFF', Math.max(1.4, r * 0.14))) + path(`M${n(x - r * 0.55)} ${n(y - r * 0.1)}A${n(r * 0.58)} ${n(r * 0.58)} 0 0 1 ${n(x - r * 0.05)} ${n(y - r * 0.6)}`, 'none', { ...stroke('#FFFFFF', Math.max(1.2, r * 0.16)), opacity: 0.9 }),
    { opacity: opacity === 1 ? undefined : opacity },
  );
}

/** Deterministic scatter of bubbles in a box. */
export function bubbles(seed: number, count: number, box: { x: number; y: number; w: number; h: number }, o: { min?: number; max?: number; opacity?: number } = {}): string {
  const r = rng(seed + 11);
  const min = o.min ?? 4;
  const max = o.max ?? 10;
  return g(
    scatter(seed, count, box, max * 2.2)
      .map(([x, y]) => bubble(x, y, min + r() * (max - min), o.opacity ?? 0.9))
      .join(''),
  );
}

/* ------------------------------------------------------------------ snow ground & ice shelves */

export interface GroundOpts {
  w?: number;
  /** Bottom of the picture. */
  h?: number;
  /** How hilly the top edge is. */
  wave?: number;
  seed?: number;
  time?: Time;
  /** Foam line along the edge (where the snow meets the sea). Default true. */
  foam?: boolean;
  /** Soft blue drifts and sparkles on the surface. Default true. */
  texture?: boolean;
}

/** Snowy foreground shore from a wavy top edge around y down to the bottom. */
export function snowGround(y: number, o: GroundOpts = {}): string {
  const w = o.w ?? 800;
  const h = o.h ?? 600;
  const seed = o.seed ?? 9;
  const t = o.time ?? 'day';
  const ln = snowLineFor(t);
  const edge = wavyEdge(-10, w + 10, y, o.wave ?? 14, seed, Math.max(4, Math.round(w / 130)));
  let s = '';
  if (o.foam !== false) s += path(edge, 'none', { ...stroke(t === 'night' ? '#9FB0E6' : '#FFFFFF', 10), opacity: 0.55, transform: 'translate(0 -5)' });
  s += path(`${edge}V${h + 10}H-10Z`, snowFill(t));
  s += path(edge, 'none', { ...stroke(ln, 4), opacity: 0.9 });
  if (o.texture !== false) {
    const r = rng(seed + 2);
    const shade = t === 'night' ? '#8E99D2' : t === 'sunset' ? '#E2D0EA' : '#D3E7F5';
    for (let i = 0; i < Math.round(w / 120); i++) {
      const x = 40 + r() * (w - 80);
      const yy = y + 34 + r() * (h - y - 50);
      const len = 50 + r() * 60;
      s += path(`M${n(x - len / 2)} ${n(yy)}q${n(len / 2)} -12 ${n(len)} 0`, 'none', { ...stroke(shade, 4), opacity: 0.7 });
    }
    s += groundSparkles(seed + 4, Math.round(w / 70), { x: 20, y: y + 20, w: w - 40, h: h - y - 30 }, t === 'night' ? '#E3E8FF' : '#FFFFFF');
  }
  return s;
}

/** Twinkles and tiny blue dashes on snow (identical in both pictures). */
export function groundSparkles(seed: number, count: number, box: { x: number; y: number; w: number; h: number }, color = '#FFFFFF'): string {
  const r = rng(seed);
  return scatter(seed, count, box, 40)
    .map(([x, y]) => (r() > 0.45 ? sparkle(x, y, 4 + r() * 4, color, 0.95) : path(`M${n(x - 7)} ${n(y)}q7 -4 14 0`, 'none', { ...stroke('#B7D3EA', 2.4), opacity: 0.8 })))
    .join('');
}

/**
 * An ice-shelf cliff in the middle distance: a flat snowy top at `top` from x0 to x1 and a
 * turquoise-striped ice face down to the water at `water`. Rounded ends.
 */
export function iceShelf(x0: number, x1: number, top: number, water: number, o: { time?: Time; seed?: number; tint?: string; cracks?: number } = {}): string {
  const tone = iceTone(o.time, o.tint);
  const r = rng(o.seed ?? 12);
  const hgt = water - top;
  const face = `M${n(x0)} ${n(water)}L${n(x0 + 6)} ${n(top + 10)}Q${n(x0 + 8)} ${n(top)} ${n(x0 + 20)} ${n(top)}H${n(x1 - 20)}Q${n(x1 - 8)} ${n(top)} ${n(x1 - 6)} ${n(top + 10)}L${n(x1)} ${n(water)}Z`;
  let s = path(face, tone.body);
  // vertical striations + shaded right end
  const count = o.cracks ?? Math.max(3, Math.round((x1 - x0) / 46));
  let d = '';
  for (let i = 0; i < count; i++) {
    const x = x0 + 24 + ((x1 - x0 - 48) * (i + r() * 0.6)) / count;
    d += `M${n(x)} ${n(top + 16 + r() * 8)}V${n(water - 4 - r() * hgt * 0.3)}`;
  }
  s += path(d, 'none', { ...stroke(tone.shade, 4), opacity: 0.8 });
  s += path(`M${n(x1 - 34)} ${n(top + 12)}H${n(x1 - 6)}L${n(x1)} ${n(water)}H${n(x1 - 30)}Z`, tone.shade, { opacity: 0.9 });
  s += path(`M${n(x0)} ${n(water)}H${n(x1)}`, 'none', stroke(tone.deep, 5));
  s += path(face, 'none', stroke(tone.line, 3.5));
  // snow lip with drips
  let lip = `M${n(x0 + 2)} ${n(top + 12)}Q${n(x0 + 4)} ${n(top - 6)} ${n(x0 + 22)} ${n(top - 6)}H${n(x1 - 22)}Q${n(x1 - 4)} ${n(top - 6)} ${n(x1 - 2)} ${n(top + 12)}`;
  const drips = Math.max(2, Math.round((x1 - x0) / 60));
  for (let i = drips; i >= 0; i--) {
    const xx = x0 + 4 + ((x1 - x0 - 8) * i) / drips;
    lip += `Q${n(xx + (x1 - x0) / drips / 2)} ${n(top + 6)} ${n(xx)} ${n(top + 12 + (i % 2) * 6)}`;
  }
  s += path(lip + 'Z', tone.snow, stroke(tone.line, 3));
  s += path(`M${n(x0)} ${n(water + 4)}H${n(x1)}`, 'none', { ...stroke('#FFFFFF', 4), opacity: 0.8 });
  return g(s);
}

/* ------------------------------------------------------------------ icebergs */

export type BergShape = 'peak' | 'twin' | 'table' | 'arch' | 'dome';

export interface BergOpts {
  shape?: BergShape;
  time?: Time;
  /** Body tint (e.g. a mint or lilac berg); default turquoise-white ice. */
  tint?: string;
  /** Snow cap on top. Default true. */
  snow?: boolean;
  /** Dark cave mouth at the waterline. */
  cave?: boolean;
  /** A band of deep blue ice across the berg (colour), or false. */
  stripe?: string | false;
  /** Pale submerged part under the water. Default true. */
  under?: boolean;
  /** Foam line at the waterline. Default true. */
  foam?: boolean;
  flip?: boolean;
  /** A little twinkle on the top-left. Default true. */
  glint?: boolean;
}

type BergDef = {
  out: Array<[number, number]>;
  shade: Array<[number, number]>;
  snowTop: Array<[number, number]>;
  snowLow: Array<[number, number]>;
  /** y range [top, bottom] of the band of blue ice (`stripe`). */
  stripe: [number, number];
  cave: [number, number, number];
  hw: number;
};

const BERGS: Record<Exclude<BergShape, 'dome'>, BergDef> = {
  peak: {
    out: [[-104, 0], [-92, -34], [-70, -58], [-52, -104], [-30, -126], [-14, -116], [4, -166], [26, -132], [44, -112], [62, -70], [84, -44], [104, 0]],
    shade: [[4, -166], [26, -132], [44, -112], [62, -70], [84, -44], [104, 0], [34, 0], [40, -44], [22, -96]],
    snowTop: [[-59, -86], [-52, -104], [-30, -126], [-14, -116], [4, -166], [26, -132], [44, -112], [52, -92]],
    snowLow: [[42, -94], [30, -104], [16, -94], [4, -118], [-8, -96], [-20, -92], [-32, -104], [-46, -86]],
    stripe: [-64, -42],
    cave: [-38, 60, 60],
    hw: 104,
  },
  twin: {
    out: [[-120, 0], [-104, -50], [-74, -112], [-52, -146], [-30, -120], [-6, -92], [18, -118], [44, -136], [72, -96], [96, -56], [120, 0]],
    shade: [[44, -136], [72, -96], [96, -56], [120, 0], [50, 0], [56, -50], [40, -100]],
    snowTop: [[-86, -88], [-74, -112], [-52, -146], [-30, -120], [-6, -92], [18, -118], [44, -136], [72, -96], [82, -80]],
    snowLow: [[70, -76], [56, -88], [42, -102], [28, -86], [16, -94], [2, -74], [-14, -80], [-30, -96], [-44, -108], [-58, -88], [-74, -84]],
    stripe: [-64, -42],
    cave: [-18, 64, 62],
    hw: 120,
  },
  table: {
    out: [[-140, 0], [-134, -70], [-122, -86], [110, -90], [132, -76], [140, 0]],
    shade: [[110, -90], [132, -76], [140, 0], [106, 0], [104, -72]],
    snowTop: [[-136, -62], [-134, -70], [-122, -86], [110, -90], [132, -76], [134, -68]],
    snowLow: [[124, -66], [104, -72], [80, -66], [52, -74], [22, -68], [-10, -76], [-44, -68], [-76, -76], [-106, -68], [-126, -72]],
    stripe: [-50, -28],
    cave: [-56, 70, 62],
    hw: 140,
  },
  arch: {
    out: [[-128, 0], [-118, -62], [-96, -104], [-60, -130], [-10, -146], [40, -136], [86, -112], [112, -76], [126, -30], [130, 0]],
    shade: [[40, -136], [86, -112], [112, -76], [126, -30], [130, 0], [74, 0], [80, -56], [64, -108]],
    snowTop: [[-106, -84], [-96, -104], [-60, -130], [-10, -146], [40, -136], [86, -112], [98, -96]],
    snowLow: [[84, -92], [64, -102], [40, -112], [20, -106], [-10, -122], [-30, -106], [-58, -106], [-80, -86], [-98, -80]],
    stripe: [-92, -72],
    cave: [98, 36, 44],
    hw: 130,
  },
};

/** Arch hole of the 'arch' berg (local coords). */
const ARCH_HOLE = 'M-46 0C-50 -78 44 -98 52 0Z';

/**
 * A floating iceberg; (x, base) is the middle of its waterline. Sizes at s = 1:
 * peak ≈ 210 wide × 166 tall, twin ≈ 240 × 146, table ≈ 280 × 90, arch ≈ 260 × 146 (with a
 * see-through arch), dome ≈ 150 × 78. Only the part above the waterline counts for the height.
 */
export function iceberg(x: number, base: number, s: number, o: BergOpts = {}): string {
  const shape = o.shape ?? 'peak';
  const tone = iceTone(o.time, o.tint);
  let a = '';
  const hw = shape === 'dome' ? 76 : BERGS[shape].hw;
  if (o.under !== false) a += path(`M${-hw + 6} 2C${-hw - 8} ${hw * 0.45} ${-hw * 0.4} ${hw * 0.62} 0 ${hw * 0.6}C${hw * 0.5} ${hw * 0.6} ${hw + 6} ${hw * 0.4} ${hw - 4} 2Z`, url('ppUnder'));
  if (shape === 'dome') {
    const body = 'M-74 0C-80 -40 -40 -78 0 -78C44 -78 78 -44 76 0Z';
    a += path(body, tone.body);
    a += path('M28 -72C60 -60 80 -40 76 0L36 0C44 -24 42 -50 28 -72Z', tone.shade);
    if (o.stripe) a += path('M-77 -26C-30 -42 30 -46 78 -28L77 -8C30 -26 -30 -20 -76 -6Z', o.stripe, { opacity: 0.85 });
    if (o.snow !== false) a += path('M-62 -44C-46 -76 40 -84 60 -50Q46 -44 32 -54Q16 -44 2 -56Q-14 -44 -30 -54Q-46 -42 -62 -44Z', tone.snow, stroke(tone.line, 3));
    if (o.cave) a += path('M-44 0C-46 -50 10 -52 12 0Z', url('ppCave'), stroke(tone.line, 3.5));
    a += path(body, 'none', stroke(tone.line, 4));
    a += shine(-42, -40, 10, 5, -40, 0.6);
    if (o.glint !== false) a += sparkle(-30, -60, 7);
  } else {
    const def = BERGS[shape];
    const outline = roundPoly(def.out, 8);
    const hole = shape === 'arch' ? ARCH_HOLE : '';
    a += path(outline + hole, tone.body, { 'fill-rule': 'evenodd' });
    a += path(roundPoly(def.shade, 6), tone.shade);
    if (shape === 'arch') a += path('M-46 0C-50 -78 44 -98 52 0L40 0C34 -72 -26 -64 -34 0Z', tone.deep, { opacity: 0.8 });
    if (o.stripe) {
      const [y0, y1] = def.stripe;
      const tl = spanAt(def.out, y0 + 4);
      const tr = spanAt(def.out, y0 - 4);
      const bl = spanAt(def.out, y1 + 4);
      const br = spanAt(def.out, y1 - 4);
      a += path(`M${n(tl[0] + 2)} ${n(y0 + 4)}Q0 ${n(y0 - 4)} ${n(tr[1] - 2)} ${n(y0 - 4)}L${n(br[1] - 2)} ${n(y1 - 4)}Q0 ${n(y1 + 2)} ${n(bl[0] + 2)} ${n(y1 + 4)}Z`, o.stripe, { opacity: 0.85 });
    }
    // crack lines on the lit side
    if (shape !== 'arch') a += path(`M${-hw * 0.55} ${-hw * 0.18}l12 -14M${-hw * 0.3} ${-hw * 0.5}l10 -10`, 'none', { ...stroke(tone.shade, 3), opacity: 0.9 });
    else a += path('M-100 -30l12 -14M-74 -76l10 -10', 'none', { ...stroke(tone.shade, 3), opacity: 0.9 });
    if (o.snow !== false) a += path(roundPoly([...def.snowTop, ...def.snowLow], 6), tone.snow, stroke(tone.line, 3));
    if (o.cave) {
      const [cx, cw, ch] = def.cave;
      a += path(`M${cx - cw / 2} 0C${cx - cw / 2 - 2} ${-ch} ${cx + cw / 2 + 2} ${-ch} ${cx + cw / 2} 0Z`, url('ppCave'), stroke(tone.line, 3.5));
      a += path(`M${cx - cw / 2 + 8} -6Q${cx} ${-ch * 0.62} ${cx + cw / 2 - 8} -6`, 'none', { ...stroke('#9FE3EE', 2.6), opacity: 0.6 });
    }
    if (shape === 'arch') a += path(ARCH_HOLE, 'none', stroke(tone.line, 4));
    a += path(outline, 'none', stroke(tone.line, 4));
    const tl = def.snowTop[1];
    a += shine(tl[0] + 18, tl[1] + 28, 9, 4.5, -50, 0.7);
    if (o.glint !== false) a += sparkle(tl[0] + 6, tl[1] + 10, 7);
  }
  if (o.foam !== false) {
    let d = `M${-hw - 14} 1`;
    const k = Math.round((hw * 2 + 28) / 22);
    for (let i = 0; i < k; i++) d += `q${n((hw * 2 + 28) / k / 2)} ${i % 2 ? 4 : -4} ${n((hw * 2 + 28) / k)} 0`;
    a += path(d, 'none', { ...stroke('#FFFFFF', 4), opacity: 0.9 });
  }
  return place(a, x, base, s, !!o.flip);
}

/** Flat ice floe; (x, y) is the middle of its top surface where characters stand. ≈ w wide, w·0.34 deep. */
export function iceFloe(x: number, y: number, w: number, o: { time?: Time; tint?: string; seed?: number; lumps?: number; cracks?: boolean; ripples?: boolean } = {}): string {
  const tone = iceTone(o.time, o.tint);
  const r = rng(o.seed ?? 3);
  const rx = w / 2;
  const ry = w * 0.17;
  const t = Math.max(8, w * 0.07);
  const pts: Array<[number, number]> = range(12).map((i) => {
    const ang = (i / 12) * Math.PI * 2;
    const k = 0.9 + r() * 0.16;
    return [Math.cos(ang) * rx * k, Math.sin(ang) * ry * k];
  });
  const top = roundPoly(pts, 10);
  let a = '';
  if (o.ripples !== false) a += ellipse(0, t + 3, rx + 10, ry + 8, '#FFFFFF', { opacity: 0.35 });
  a += ellipse(0, t * 1.6, rx * 0.95, ry * 0.9, url('ppUnder'));
  a += g(path(top, tone.shade, stroke(tone.line, 3.5)), { transform: `translate(0 ${n(t)})` });
  a += path(top, tone.snow, stroke(tone.line, 3.5));
  a += path(`M${n(-rx * 0.6)} ${n(ry * 0.35)}Q0 ${n(ry * 0.75)} ${n(rx * 0.6)} ${n(ry * 0.35)}`, 'none', { ...stroke(tone.body, 5), opacity: 0.9 });
  if (o.cracks) a += path(`M${n(-rx * 0.3)} ${n(-ry * 0.2)}l14 6l8 -6l14 8M${n(rx * 0.25)} ${n(ry * 0.1)}l10 -8l12 4`, 'none', { ...stroke(tone.shade, 2.4), opacity: 0.9 });
  const lumps = Math.max(0, Math.min(3, o.lumps ?? 1));
  const lumpAt: Array<[number, number, number]> = [[0.42, -0.45, 1], [-0.5, -0.3, 0.75], [0.05, -0.62, 0.6]];
  for (const [fx, fy, k] of lumpAt.slice(0, lumps)) {
    const lx = rx * fx;
    const ly = ry * fy;
    const lw = rx * 0.26 * k;
    const lh = lw * 0.5;
    a += ellipse(lx + lw * 0.2, ly + 1, lw * 1.05, lh * 0.28, tone.shade, { opacity: 0.55 });
    a += path(`M${n(lx - lw)} ${n(ly)}C${n(lx - lw * 0.8)} ${n(ly - lh * 1.2)} ${n(lx + lw * 0.3)} ${n(ly - lh * 1.5)} ${n(lx + lw)} ${n(ly)}Q${n(lx)} ${n(ly + lh * 0.25)} ${n(lx - lw)} ${n(ly)}Z`, tone.snow);
    a += path(`M${n(lx - lw)} ${n(ly)}C${n(lx - lw * 0.8)} ${n(ly - lh * 1.2)} ${n(lx + lw * 0.3)} ${n(ly - lh * 1.5)} ${n(lx + lw)} ${n(ly)}`, 'none', { ...stroke(tone.line, 2.4), opacity: 0.55 });
  }
  a += shine(-rx * 0.45, -ry * 0.35, rx * 0.14, ry * 0.16, -10, 0.7);
  return place(a, x, y, 1);
}

/** A big icy mound with a cave mouth on (x, base); the mouth is w × h. Draw things "inside" after it. */
export function iceCave(x: number, base: number, w: number, h: number, o: { time?: Time; tint?: string; glow?: string | false; icicles?: number; snow?: boolean } = {}): string {
  const tone = iceTone(o.time, o.tint);
  const hw = w / 2;
  // mound = two cubic curves; the snow cap reuses exact pieces of them so it sits flush
  const A0: Pt = [-hw - 70, 0];
  const A1: Pt = [-hw - 84, -h * 1.1];
  const A2: Pt = [-hw * 0.4, -h * 1.5];
  const A3: Pt = [hw * 0.3, -h * 1.42];
  const B1: Pt = [hw + 50, -h * 1.36];
  const B2: Pt = [hw + 90, -h * 0.7];
  const B3: Pt = [hw + 64, 0];
  const mound = `M${n(A0[0])} 0C${n(A1[0])} ${n(A1[1])} ${n(A2[0])} ${n(A2[1])} ${n(A3[0])} ${n(A3[1])}C${n(B1[0])} ${n(B1[1])} ${n(B2[0])} ${n(B2[1])} ${n(B3[0])} 0Z`;
  let a = path(mound, tone.body);
  a += path(`M${n(A3[0])} ${n(A3[1])}C${n(B1[0])} ${n(B1[1])} ${n(B2[0])} ${n(B2[1])} ${n(B3[0])} 0H${n(hw + 14)}C${n(hw + 34)} ${n(-h * 0.6)} ${n(hw + 14)} ${n(-h * 1.1)} ${n(A3[0])} ${n(A3[1])}Z`, tone.shade);
  if (o.snow !== false) {
    const s0 = cubicAt(A0, A1, A2, A3, 0.5);
    const s1 = cubicAt(A3, B1, B2, B3, 0.3);
    let cap = `M${n(s0[0])} ${n(s0[1])}${cubicPart(A0, A1, A2, A3, 0.5, 1)}${cubicPart(A3, B1, B2, B3, 0, 0.3)}`;
    const k = 7;
    for (let i = 1; i <= k; i++) {
      const xx = s1[0] + ((s0[0] - s1[0]) * i) / k;
      const yy = s1[1] + ((s0[1] - s1[1]) * i) / k + (i % 2 ? 12 : 4) + Math.sin((i / k) * Math.PI) * h * 0.12;
      cap += `Q${n(xx + (s0[0] - s1[0]) / k / 2)} ${n(yy - 10)} ${n(xx)} ${n(i === k ? s0[1] : yy)}`;
    }
    a += path(cap + 'Z', tone.snow, stroke(tone.line, 3));
  }
  const mouth = `M${n(-hw)} 0C${n(-hw)} ${n(-h * 1.33)} ${n(hw)} ${n(-h * 1.33)} ${n(hw)} 0Z`;
  a += path(mouth, url('ppCave'));
  if (o.glow) a += softGlow(0, -h * 0.4, Math.min(w, h) * 0.5, o.glow, 1.2);
  // icy lip around the mouth, with icicles hanging from its top
  a += path(`M${n(-hw)} 0C${n(-hw)} ${n(-h * 1.33)} ${n(hw)} ${n(-h * 1.33)} ${n(hw)} 0`, 'none', stroke(tone.line, 12)) + path(`M${n(-hw)} 0C${n(-hw)} ${n(-h * 1.33)} ${n(hw)} ${n(-h * 1.33)} ${n(hw)} 0`, 'none', stroke(tone.snow, 6));
  for (const [ix, iy, len] of caveIcicles(w, h, o.icicles ?? 3)) a += icicle(ix, iy, len, Math.max(9, w * 0.075), { line: tone.shade, fill: '#E3FAFF' });
  a += path(mound, 'none', stroke(tone.line, 4));
  a += shine(-hw - 30, -h * 0.75, 12, 6, -50, 0.6);
  return place(a, x, base, 1);
}

/** Icicles along the top of an iceCave mouth (local): [x, top, length]. */
function caveIcicles(w: number, h: number, count: number): Array<[number, number, number]> {
  const hw = w / 2;
  return range(Math.max(0, count)).map((i) => {
    const t = count === 1 ? 0.5 : 0.3 + (0.4 * i) / (count - 1);
    const [xx, yy] = cubicAt([-hw, 0], [-hw, -h * 1.33], [hw, -h * 1.33], [hw, 0], t);
    return [xx, yy + 2, Math.max(14, h * 0.2) * (1 + ((i * 7) % 3) * 0.3)] as [number, number, number];
  });
}

/** Points (scene) of the icicles of iceCave(), for counting badges. */
export function iceCaveIciclePoints(x: number, base: number, w: number, h: number, count = 3): Array<[number, number]> {
  return caveIcicles(w, h, count).map(([ix, iy, len]) => [x + ix, base + iy + len / 2] as [number, number]);
}

/** One icicle hanging from (x, top). */
export function icicle(x: number, top: number, len: number, w: number, o: { line?: string; fill?: string } = {}): string {
  const hw = w / 2;
  const tipY = top + len;
  const d = `M${n(x - hw)} ${n(top)}C${n(x - hw)} ${n(top + len * 0.35)} ${n(x - hw * 0.35)} ${n(top + len * 0.62)} ${n(x - hw * 0.12)} ${n(tipY - 3)}Q${n(x)} ${n(tipY + 2)} ${n(x + hw * 0.12)} ${n(tipY - 3)}C${n(x + hw * 0.4)} ${n(top + len * 0.55)} ${n(x + hw)} ${n(top + len * 0.3)} ${n(x + hw)} ${n(top)}Z`;
  return path(d, o.fill ?? '#F2FDFF', stroke(o.line ?? PN.iceLine, 2.4)) + path(`M${n(x - hw * 0.4)} ${n(top + 3)}Q${n(x - hw * 0.3)} ${n(top + len * 0.4)} ${n(x - hw * 0.05)} ${n(top + len * 0.68)}`, 'none', { ...stroke('#FFFFFF', Math.max(1.4, w * 0.16)), opacity: 0.9 });
}

/** A row of `count` icicles along an edge from x0 to x1 at y = top (lengths vary gently). */
export function icicleRow(x0: number, x1: number, top: number, count: number, o: { len?: number; w?: number; line?: string } = {}): string {
  const len = o.len ?? 22;
  const step = count > 1 ? (x1 - x0) / (count - 1) : 0;
  return range(count)
    .map((i) => icicle(count > 1 ? x0 + i * step : (x0 + x1) / 2, top, len * (i % 3 === 1 ? 1.35 : i % 3 === 2 ? 0.8 : 1), o.w ?? 10, { line: o.line }))
    .join('');
}

/** A soft snow drift / mound on (x, base). */
export function snowDrift(x: number, base: number, w: number, h: number, o: { time?: Time; sparkle?: boolean } = {}): string {
  const t = o.time ?? 'day';
  const hw = w / 2;
  const ln = snowLineFor(t);
  const shade = t === 'night' ? '#8E99D2' : t === 'sunset' ? '#E2D0EA' : '#D7EAF6';
  let a = pshadow(0, 0, hw * 1.02, 6, 0.14);
  a += path(`M${-hw} 0C${-hw * 0.9} ${-h * 0.8} ${-hw * 0.3} ${-h} ${hw * 0.1} ${-h}C${hw * 0.6} ${-h} ${hw * 0.95} ${-h * 0.6} ${hw} 0Z`, snowFill(t));
  a += path(`M${hw * 0.15} ${-h * 0.98}C${hw * 0.62} ${-h * 0.96} ${hw * 0.95} ${-h * 0.6} ${hw} 0H${hw * 0.3}C${hw * 0.55} ${-h * 0.4} ${hw * 0.5} ${-h * 0.75} ${hw * 0.15} ${-h * 0.98}Z`, shade, { opacity: 0.8 });
  a += path(`M${-hw} 0C${-hw * 0.9} ${-h * 0.8} ${-hw * 0.3} ${-h} ${hw * 0.1} ${-h}C${hw * 0.6} ${-h} ${hw * 0.95} ${-h * 0.6} ${hw} 0`, 'none', stroke(ln, 3.5));
  if (o.sparkle !== false) a += sparkle(-hw * 0.35, -h * 0.6, Math.max(4, h * 0.14));
  return place(a, x, base, 1);
}

/** A rocky outcrop with a snow cap on (x, base). Pebbly polar shore rocks in soft slate-lilac. */
export function shoreRock(x: number, base: number, w: number, h: number, o: { fill?: string; snow?: boolean; time?: Time; flip?: boolean } = {}): string {
  const fill = o.fill ?? (o.time === 'night' ? '#7D80B8' : PN.rock);
  const ln = darken(fill, 0.4);
  const hw = w / 2;
  const d = `M${-hw} 0C${-hw - 4} ${-h * 0.5} ${-hw * 0.7} ${-h * 0.95} ${-hw * 0.2} ${-h}L${hw * 0.1} ${-h * 0.92}C${hw * 0.5} ${-h * 0.98} ${hw * 0.9} ${-h * 0.7} ${hw} ${-h * 0.4}C${hw + 4} ${-h * 0.2} ${hw + 2} ${-h * 0.05} ${hw} 0Z`;
  let a = pshadow(0, 0, hw * 1.05, 7);
  a += path(d, fill);
  a += path(`M${hw * 0.15} ${-h * 0.9}C${hw * 0.5} ${-h * 0.96} ${hw * 0.9} ${-h * 0.7} ${hw} ${-h * 0.4}C${hw + 4} ${-h * 0.2} ${hw + 2} ${-h * 0.05} ${hw} 0H${hw * 0.25}C${hw * 0.4} ${-h * 0.3} ${hw * 0.36} ${-h * 0.6} ${hw * 0.15} ${-h * 0.9}Z`, darken(fill, 0.12));
  a += path(`M${-hw * 0.5} ${-h * 0.4}l${hw * 0.2} ${h * 0.12}M${hw * 0.2} ${-h * 0.5}l${hw * 0.14} ${h * 0.18}`, 'none', { ...stroke(ln, 2.6), opacity: 0.5 });
  if (o.snow !== false) a += path(`M${-hw * 0.82} ${-h * 0.72}C${-hw * 0.6} ${-h * 1.06} ${hw * 0.5} ${-h * 1.1} ${hw * 0.84} ${-h * 0.66}Q${hw * 0.6} ${-h * 0.62} ${hw * 0.44} ${-h * 0.74}Q${hw * 0.2} ${-h * 0.62} ${0} ${-h * 0.76}Q${-hw * 0.3} ${-h * 0.6} ${-hw * 0.5} ${-h * 0.74}Q${-hw * 0.7} ${-h * 0.64} ${-hw * 0.82} ${-h * 0.72}Z`, o.time === 'night' ? '#D9DFF7' : '#FFFFFF', stroke(snowLineFor(o.time), 3));
  a += path(d, 'none', stroke(ln, 4));
  a += shine(-hw * 0.5, -h * 0.55, w * 0.08, h * 0.06, -30, 0.4);
  return place(a, x, base, 1, !!o.flip);
}

/** Stable stacking order for little piles (pebbles, snowballs): any prefix is a balanced pile. */
const PILE: Array<[number, number]> = [[-1, 0], [1, 0], [0, 1], [-3, 0], [3, 0], [-2, 1], [2, 1], [-1, 2], [1, 2], [0, 3]];

/** Centres (scene) of a pile of `count` round things with radius r, sitting on (x, base). */
export function pilePoints(x: number, base: number, r: number, count: number): Array<[number, number]> {
  return PILE.slice(0, Math.max(0, Math.min(PILE.length, count))).map(([cx, row]) => [x + cx * r, base - r - row * r * 1.62] as [number, number]);
}

/** A pile of `count` (1–10) smooth pebbles on (x, base); colours cycle. ≈ 22·s per pebble. */
export function pebbles(x: number, base: number, s: number, o: { count?: number; colors?: string[] } = {}): string {
  const colors = o.colors ?? ['#C9C3E2', '#B6C9E6', '#E2C8D8', '#D2D0E8'];
  const pts = pilePoints(0, 0, 11, o.count ?? 5);
  let a = pshadow(0, 0, 40, 5, 0.16);
  pts.forEach(([px, py], i) => {
    const c = colors[i % colors.length];
    a += ellipse(px, py, 11.5, 10.5, c, stroke(darken(c, 0.38), 2.6)) + ellipse(px - 3.5, py - 4, 3.4, 2, '#FFFFFF', { opacity: 0.7 });
  });
  return place(a, x, base, s);
}

/** Centres of the pebbles in pebbles() (for counting badges). */
export const pebblePoints = (x: number, base: number, s: number, count: number): Array<[number, number]> => pilePoints(0, 0, 11, count).map(([px, py]) => [x + px * s, base + py * s]);

/** A pile of `count` (1–10) snowballs on (x, base). ≈ 30·s per ball. */
export function snowballs(x: number, base: number, s: number, o: { count?: number; time?: Time } = {}): string {
  const pts = pilePoints(0, 0, 15, o.count ?? 6);
  let a = pshadow(0, 0, 52, 6, 0.16);
  for (const [px, py] of pts) a += circle(px, py, 15, o.time === 'night' ? '#DCE2F8' : '#FFFFFF', stroke(snowLineFor(o.time), 3)) + path(`M${px + 2} ${py + 12}A12 12 0 0 0 ${px + 13} ${py + 1}`, 'none', { ...stroke('#D5E6F4', 3), opacity: 0.9 }) + ellipse(px - 5, py - 6, 4, 2.4, '#FFFFFF');
  return place(a, x, base, s);
}

/** Centres of the snowballs in snowballs() (for counting badges). */
export const snowballPoints = (x: number, base: number, s: number, count: number): Array<[number, number]> => pilePoints(0, 0, 15, count).map(([px, py]) => [x + px * s, base + py * s]);

/** Little trail of footprints from (x0, y0) to (x1, y1). Penguin prints are arrows, boots are ovals. */
export function footprints(x0: number, y0: number, x1: number, y1: number, count: number, o: { kind?: 'penguin' | 'boot' | 'seal'; color?: string } = {}): string {
  const color = o.color ?? '#B5D0E6';
  const ang = (Math.atan2(y1 - y0, x1 - x0) * 180) / Math.PI;
  let s = '';
  for (let i = 0; i < count; i++) {
    const t = count === 1 ? 0 : i / (count - 1);
    const side = i % 2 ? 1 : -1;
    const [px, py] = [x0 + (x1 - x0) * t, y0 + (y1 - y0) * t];
    const [ox, oy] = polar(0, 0, 6 * side, ang + 90);
    const tr = `translate(${n(px + ox)} ${n(py + oy * 0.5)}) rotate(${n(ang)})`;
    if ((o.kind ?? 'penguin') === 'penguin') s += g(path('M-5 0L5 0M5 0L-2 -6M5 0L-2 6', 'none', stroke(color, 3)), { transform: tr });
    else if (o.kind === 'seal') s += g(ellipse(0, 0, 9, 4, color, { opacity: 0.8 }), { transform: tr });
    else s += g(ellipse(0, 0, 7, 4, color) + ellipse(-8, 0, 3.4, 3, color), { transform: tr });
  }
  return g(s);
}

/* ------------------------------------------------------------------ flags */

export type FlagPattern = 'plain' | 'dots' | 'star' | 'heart' | 'fish' | 'snowflake' | 'wave' | 'chevron' | 'half';
export type FlagShape = 'pennant' | 'banner' | 'swallow';

export interface SnowFlagOpts {
  color?: string;
  /** Pattern colour. Default white. */
  accent?: string;
  pattern?: FlagPattern;
  shape?: FlagShape;
  /** Flag flies to the left instead of the right. */
  flip?: boolean;
  pole?: string;
  /** Little snow mound at the foot of the pole. Default true. */
  mound?: boolean;
  /** Pole height (default 130). */
  h?: number;
}

/**
 * A snow flag (expedition marker, never a national flag) planted at (x, base). Pennant ≈ 70 ×
 * 46, banner ≈ 66 × 46 at the top of a 130 tall pole at s = 1.
 */
export function snowFlag(x: number, base: number, s: number, o: SnowFlagOpts = {}): string {
  const color = o.color ?? PN.brights[0];
  const ln = darken(color, 0.36);
  const acc = o.accent ?? '#FFFFFF';
  const hgt = o.h ?? 130;
  const pole = o.pole ?? '#D9CBB8';
  const top = -hgt;
  const shape = o.shape ?? 'pennant';
  const fy = top + 6;
  let flag = '';
  let cx = 30;
  if (shape === 'pennant') {
    flag = `M2 ${fy}Q36 ${fy + 12} 72 ${fy + 22}Q36 ${fy + 32} 2 ${fy + 46}Z`;
    cx = 24;
  } else if (shape === 'swallow') flag = `M2 ${fy}Q34 ${fy - 4} 68 ${fy + 2}L52 ${fy + 23}L68 ${fy + 44}Q34 ${fy + 50} 2 ${fy + 46}Z`;
  else flag = `M2 ${fy}Q34 ${fy - 6} 66 ${fy + 2}Q62 ${fy + 23} 66 ${fy + 44}Q34 ${fy + 52} 2 ${fy + 46}Z`;
  const cy = fy + 23;
  let pat = '';
  switch (o.pattern ?? 'plain') {
    case 'dots':
      pat = circle(cx - 13, cy - 10, 6.5, acc) + circle(cx + 7, cy + 1, 6.5, acc) + circle(cx - 13, cy + 12, 6.5, acc);
      break;
    case 'star':
    case 'heart':
    case 'fish':
    case 'snowflake':
      pat = icon(o.pattern as Icon, cx, cy, shape === 'pennant' ? 13 : 17, acc);
      break;
    case 'wave':
      pat = path(`M4 ${cy + 2}q${(cx * 2 - 4) / 4} -9 ${(cx * 2 - 4) / 2} 0t${(cx * 2 - 4) / 2} 0`, 'none', stroke(acc, 7));
      break;
    case 'chevron':
      pat = path(`M8 ${fy + 10}L${cx + 4} ${cy}L8 ${fy + 36}`, 'none', stroke(acc, 7));
      break;
    case 'half':
      pat = path(shape === 'pennant' ? `M2 ${cy}H72Q36 ${fy + 32} 2 ${fy + 46}Z` : `M2 ${cy}H${shape === 'swallow' ? 52 : 63}L${shape === 'swallow' ? 68 : 66} ${fy + 44}Q34 ${fy + 52} 2 ${fy + 46}Z`, acc);
      break;
    default:
      pat = '';
  }
  let a = '';
  if (o.mound !== false) a += snowDrift(0, 0, 46, 14, { sparkle: false });
  a += path(`M0 2V${top}`, 'none', stroke(darken(pole, 0.4), 7)) + path(`M0 2V${top}`, 'none', stroke(pole, 3.5));
  a += path(flag, color) + pat + path(flag, 'none', stroke(ln, 3.4));
  a += path(`M8 ${fy + 6}Q20 ${fy + 8} 30 ${fy + 12}`, 'none', { ...stroke('#FFFFFF', 2.6), opacity: 0.5 });
  a += circle(0, top - 3, 5, PN.lemon, stroke(PN.lemonDeep, 2.4));
  return place(a, x, base, s, !!o.flip);
}

/** String of little triangle flags sagging between two points. */
export function bunting(x0: number, y0: number, x1: number, y1: number, sag: number, colors: string[], size = 20): string {
  const count = colors.length;
  let s = path(`M${n(x0)} ${n(y0)}Q${n((x0 + x1) / 2)} ${n((y0 + y1) / 2 + sag * 2)} ${n(x1)} ${n(y1)}`, 'none', stroke('#8A86AE', 2.4));
  colors.forEach((c, i) => {
    const [px, py] = buntingPoint(x0, y0, x1, y1, sag, (i + 0.5) / count);
    s += path(`M${n(px - size * 0.5)} ${n(py)}L${n(px + size * 0.5)} ${n(py)}L${n(px)} ${n(py + size * 1.1)}Z`, c, stroke(darken(c, 0.32), 2.2));
  });
  return g(s);
}

/** Point on a bunting string at t (0–1), e.g. the centre of a flag for count badges: t = (i + 0.5) / count. */
export function buntingPoint(x0: number, y0: number, x1: number, y1: number, sag: number, t: number): [number, number] {
  const cx = (x0 + x1) / 2;
  const cy = (y0 + y1) / 2 + sag * 2;
  const u = 1 - t;
  return [u * u * x0 + 2 * u * t * cx + t * t * x1, u * u * y0 + 2 * u * t * cy + t * t * y1];
}

/* ------------------------------------------------------------------ research station */

export interface HutOpts {
  /** Wall colour. Default coral. */
  wall?: string;
  /** Band along the walls (colour) or false. */
  stripe?: string | false;
  /** Number of round porthole windows (0–4). */
  portholes?: number;
  door?: string;
  /** Warm lit windows (night). */
  lit?: boolean;
  /** Whip antenna on the roof. Default true. */
  antenna?: boolean;
  /** Little satellite dish on the roof. */
  dish?: boolean;
  /** Stove pipe with steam puffs (number of puffs 0–3), or false. */
  chimney?: number | false;
  /** Plaque over the door with an icon, or 'none'. */
  sign?: Icon;
  signColor?: string;
  /** Snow on the roof. Default true. */
  snowRoof?: boolean;
  /** Icicles along the roof edge (count). */
  icicles?: number;
  /** Porch lamp by the door, lit or not, or false for none. */
  lamp?: 'on' | 'off' | false;
  /** Markup drawn inside the first porthole (local coords centred on the porthole, radius ≈ 15). */
  inside?: string;
  flip?: boolean;
}

/** Porthole centres in local hut coords (for count differences use researchHutPortholes()). */
const HUT_PORTS: Array<[number, number]> = [[-48, -86], [0, -86], [48, -86], [96, -86]];

/**
 * A cosy research hut on short ski-legs, standing on (x, base): rounded walls, big round porthole
 * windows (r ≈ 20, ≈ 1250 px each at s = 1), a door with steps on the left, snow on the roof and
 * an optional sign board on the roof. ≈ 280 wide × 160 tall at s = 1 (antenna / sign / chimney
 * puffs add ≈ 60 above).
 */
export function researchHut(x: number, base: number, s: number, o: HutOpts = {}): string {
  const wall = o.wall ?? PN.hut;
  const wl = darken(wall, 0.36);
  const door = o.door ?? PN.lemon;
  const dl = darken(door, 0.36);
  let a = pshadow(0, 0, 146, 10);
  // ski legs
  for (const lx of [-92, 0, 92]) a += path(`M${lx} -22V-4`, 'none', stroke(PN.metalLine, 9)) + path(`M${lx} -22V-4`, 'none', stroke(PN.metal, 4.5)) + rect(lx - 16, -6, 32, 7, 3.5, PN.metal, stroke(PN.metalLine, 2.6));
  // chimney (behind roof snow)
  if (o.chimney !== false && o.chimney !== undefined) {
    a += rect(14, -170, 16, 40, 3, PN.metal, stroke(PN.metalLine, 3)) + rect(10, -174, 24, 8, 3, PN.metalLine);
    const puffs = Math.max(0, Math.min(3, o.chimney));
    for (let i = 0; i < puffs; i++) a += circle(22 + i * 10, -188 - i * 18, 9 + i * 3, '#FFFFFF', { ...stroke('#D3E2F2', 2.4), opacity: 0.95 });
  }
  if (o.antenna !== false) a += path('M108 -134V-198M100 -182H116M102 -168H114', 'none', stroke(PN.metalLine, 3.4)) + circle(108, -201, 5, PN.brights[0], stroke(darken(PN.brights[0], 0.34), 2.2));
  if (o.dish) a += path('M66 -136L72 -152', 'none', stroke(PN.metalLine, 4)) + path('M56 -152Q72 -178 90 -160Z', '#FFFFFF', stroke(PN.metalLine, 3)) + path('M73 -162L82 -172', 'none', stroke(PN.metalLine, 2.4));
  if (o.sign && o.sign !== 'none') {
    const sc = o.signColor ?? '#FFFFFF';
    a += path('M-120 -140V-160M-88 -140V-160', 'none', stroke(PN.woodLine, 4));
    a += rect(-130, -184, 52, 28, 8, sc, stroke(darken(sc === '#FFFFFF' ? PN.snowLine : sc, 0.3), 3)) + icon(o.sign, -104, -170, 9, sc === '#FFFFFF' ? wall : '#FFFFFF');
  }
  // body
  a += rect(-136, -136, 272, 116, 30, wall, stroke(wl, 4));
  if (o.stripe !== false) a += rect(-134, -52, 268, 12, 0, o.stripe ?? lighten(wall, 0.55));
  a += rect(-136, -136, 272, 116, 30, 'none', stroke(wl, 4));
  a += shine(-104, -114, 12, 5, -20, 0.45);
  // door + steps
  a += rect(-128, -18, 44, 7, 2, PN.metal, stroke(PN.metalLine, 2.4)) + rect(-136, -8, 56, 8, 2, PN.metal, stroke(PN.metalLine, 2.4));
  a += path('M-124 -24V-98Q-124 -110 -112 -110H-98Q-86 -110 -86 -98V-24Z', door, stroke(dl, 3.5));
  a += circle(-105, -88, 8, o.lit ? PN.lamp : PN.glass, stroke(dl, 2.6)) + circle(-92, -60, 3, dl);
  if (o.lamp) {
    if (o.lamp === 'on') a += softGlow(-77, -98, 26, PN.glow, 1.3);
    a += rect(-81, -106, 8, 14, 3, o.lamp === 'on' ? PN.lamp : '#FFFFFF', stroke(PN.metalLine, 2.4)) + path('M-77 -106V-112', 'none', stroke(PN.metalLine, 2.4));
  }
  // portholes
  const count = Math.max(0, Math.min(4, o.portholes ?? 3));
  HUT_PORTS.slice(0, count).forEach(([px, py], i) => {
    if (o.lit) a += softGlow(px, py, 32, PN.glow, 1.1);
    a += circle(px, py, 20, PN.metal, stroke(PN.metalLine, 3)) + circle(px, py, 14.5, o.lit ? PN.lamp : PN.glass, stroke(PN.metalLine, 2.4));
    if (i === 0 && o.inside) a += place(o.inside, px, py, 1);
    a += path(`M${px - 9} ${py - 4}Q${px - 7} ${py - 10} ${px} ${py - 11}`, 'none', { ...stroke('#FFFFFF', 2.8), opacity: 0.85 });
    for (const [bx, by] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) a += circle(px + bx * 12.5, py + by * 12.5, 1.6, PN.metalLine);
  });
  // roof snow
  if (o.snowRoof !== false) {
    a += path('M-140 -118C-146 -136 -132 -148 -112 -146H112C132 -148 146 -136 140 -118Q130 -112 122 -122Q108 -110 94 -122Q80 -110 64 -124Q44 -112 24 -124Q4 -112 -16 -124Q-36 -112 -56 -124Q-72 -112 -86 -124Q-100 -110 -112 -122Q-126 -112 -140 -118Z', '#FFFFFF', stroke(PN.snowLine, 3.2));
    a += path('M-118 -140H60', 'none', { ...stroke('#E5F1FA', 4), opacity: 0.9 });
  }
  if (o.icicles) a += icicleRow(-74, 126, -118, o.icicles, { len: 14, w: 8 });
  return place(a, x, base, s, !!o.flip);
}

/** Scene centres of the first `count` portholes of researchHut(). */
export const researchHutPortholes = (x: number, base: number, s: number, count: number, flip = false): Array<[number, number]> =>
  HUT_PORTS.slice(0, count).map(([px, py]) => [x + (flip ? -px : px) * s, base + py * s]);

/** A round "apple" field hut (fibreglass dome) on (x, base). ≈ 130 wide × 120 tall at s = 1. */
export function podHut(x: number, base: number, s: number, o: { color?: string; windows?: number; door?: string; lit?: boolean; snow?: boolean; flip?: boolean } = {}): string {
  const color = o.color ?? PN.lemon;
  const ln = darken(color, 0.38);
  const body = 'M-62 -10C-70 -76 -38 -116 0 -116C38 -116 70 -76 62 -10Z';
  let a = pshadow(0, 0, 70, 8);
  a += rect(-58, -14, 116, 14, 4, PN.metal, stroke(PN.metalLine, 3));
  a += path(body, color, stroke(ln, 4));
  a += path('M-64 -44Q0 -36 64 -44M-50 -82Q0 -74 50 -82M0 -116V-12', 'none', { ...stroke(ln, 2.4), opacity: 0.35 });
  a += path('M22 -112C46 -100 62 -70 60 -14L44 -14C48 -60 40 -90 22 -112Z', darken(color, 0.08), { opacity: 0.6 });
  a += shine(-30, -90, 12, 7, -35, 0.5);
  const win = Math.max(0, Math.min(3, o.windows ?? 2));
  const ws: Array<[number, number]> = [[-34, -62], [34, -62], [0, -92]];
  ws.slice(0, win).forEach(([wx, wy]) => {
    if (o.lit) a += softGlow(wx, wy, 22, PN.glow);
    a += circle(wx, wy, 11, o.lit ? PN.lamp : PN.glass, stroke(ln, 3)) + path(`M${wx - 5} ${wy - 3}Q${wx - 3} ${wy - 7} ${wx + 1} ${wy - 7}`, 'none', { ...stroke('#FFFFFF', 2.2), opacity: 0.85 });
  });
  const door = o.door ?? PN.hut;
  a += path('M-16 -14V-40Q-16 -54 0 -54Q16 -54 16 -40V-14Z', door, stroke(darken(door, 0.36), 3)) + circle(9, -30, 2.4, darken(door, 0.36));
  if (o.snow !== false) a += path('M-44 -96C-30 -122 30 -122 44 -96Q34 -92 26 -100Q14 -90 2 -100Q-12 -90 -24 -100Q-36 -90 -44 -96Z', '#FFFFFF', stroke(PN.snowLine, 3));
  return place(a, x, base, s, !!o.flip);
}

/** Lattice radio mast standing on (x, base), h tall, with optional dish and a beacon light. */
export function antennaMast(x: number, base: number, h: number, o: { color?: string; stripes?: number; dish?: boolean; dishColor?: string; lit?: boolean; guy?: boolean } = {}): string {
  const color = o.color ?? PN.hut;
  const ln = PN.metalLine;
  const bw = 20;
  const tw = 5;
  const wAt = (t: number) => bw + (tw - bw) * t;
  let a = '';
  if (o.guy !== false) a += path(`M${-bw * 3.2} 0L0 ${-h * 0.62}L${bw * 3.2} 0`, 'none', { ...stroke(ln, 1.6), opacity: 0.6 });
  a += pshadow(0, 0, 30, 5);
  // striped legs: alternate colour bands near the top
  const bands = Math.max(0, o.stripes ?? 4);
  for (let i = 0; i < bands; i++) {
    const t0 = 1 - (i + 1) / (bands + 2);
    const t1 = 1 - (i + 0.5) / (bands + 2);
    const y0 = -h * t0;
    const y1 = -h * t1;
    a += path(`M${n(-wAt(t0))} ${n(y0)}L${n(-wAt(t1))} ${n(y1)}H${n(wAt(t1))}L${n(wAt(t0))} ${n(y0)}Z`, color);
  }
  let lattice = `M${-bw} 0L${-tw} ${-h}M${bw} 0L${tw} ${-h}`;
  const steps = Math.max(4, Math.round(h / 26));
  for (let i = 0; i < steps; i++) {
    const t0 = i / steps;
    const t1 = (i + 1) / steps;
    lattice += `M${n(-wAt(t0))} ${n(-h * t0)}L${n(wAt(t1))} ${n(-h * t1)}M${n(wAt(t0))} ${n(-h * t0)}L${n(-wAt(t1))} ${n(-h * t1)}M${n(-wAt(t1))} ${n(-h * t1)}H${n(wAt(t1))}`;
  }
  a += path(lattice, 'none', stroke(ln, 3.2));
  if (o.dish !== false) {
    const dc = o.dishColor ?? '#FFFFFF';
    const dy = -h * 0.55;
    a += path(`M${wAt(0.55)} ${dy}L${wAt(0.55) + 12} ${dy - 6}`, 'none', stroke(ln, 4)) + path(`M${wAt(0.55) + 6} ${dy - 30}Q${wAt(0.55) + 40} ${dy - 22} ${wAt(0.55) + 22} ${dy + 14}Z`, dc, stroke(darken(dc === '#FFFFFF' ? PN.metal : dc, 0.4), 3)) + path(`M${wAt(0.55) + 16} ${dy - 8}L${wAt(0.55) + 30} ${dy - 14}`, 'none', stroke(ln, 2.4));
  }
  if (o.lit) a += softGlow(0, -h - 6, 26, '#FFB0B0', 1.4);
  a += circle(0, -h - 6, 7, o.lit ? '#FFC9C9' : PN.brights[0], stroke(darken(PN.brights[0], 0.34), 2.4));
  return place(a, x, base, 1);
}

export type VaneFigure = 'arrow' | 'whale' | 'penguin' | 'fish';

/**
 * Weather vane on (x, base): a pole with compass arms, a figure-arrow pointing `dir` and a little
 * spinning cup anemometer on top. ≈ 110 wide × 175 tall at s = 1.
 */
export function weatherVane(x: number, base: number, s: number, o: { dir?: 'left' | 'right'; color?: string; figure?: VaneFigure; cups?: boolean; cupColor?: string } = {}): string {
  const color = o.color ?? PN.lemon;
  const ln = darken(color, 0.4);
  const dir = o.dir === 'left' ? -1 : 1;
  let a = snowDrift(0, 0, 50, 14, { sparkle: false });
  a += path('M0 0V-150', 'none', stroke(PN.metalLine, 8)) + path('M0 0V-150', 'none', stroke(PN.metal, 4));
  // compass arms (in perspective) with ball ends
  a += path('M-34 -80H34M-16 -72L16 -88', 'none', stroke(PN.metalLine, 3.4));
  for (const [bx, by] of [[-34, -80], [34, -80], [-16, -72], [16, -88]]) a += circle(bx, by, 4.5, color, stroke(ln, 2.2));
  // figure (drawn pointing right, then mirrored for left)
  let fig = path('M-48 -120H40', 'none', stroke(ln, 6)) + path('M-48 -120H40', 'none', stroke(color, 3));
  const figure = o.figure ?? 'arrow';
  if (figure === 'arrow') fig += path('M36 -132L58 -120L36 -108Z', color, stroke(ln, 3)) + path('M-52 -132L-36 -120L-52 -108L-60 -108L-46 -120L-60 -132Z', color, stroke(ln, 3));
  else if (figure === 'fish') fig += path('M10 -120C14 -134 44 -136 56 -120C44 -104 14 -106 10 -120ZM10 -120L-4 -132V-108Z', color, stroke(ln, 3)) + circle(46, -122, 2.4, ln);
  else if (figure === 'whale') fig += path('M2 -116C4 -136 44 -140 58 -122C60 -116 54 -110 44 -110H8C4 -110 2 -112 2 -116ZM4 -118L-10 -134L-8 -118L-14 -106Z', color, stroke(ln, 3)) + circle(46, -124, 2.4, ln);
  else fig += path('M26 -121C16 -122 14 -134 18 -146C20 -156 26 -162 32 -162C40 -162 44 -154 44 -146C46 -134 40 -121 26 -121Z', color, stroke(ln, 3)) + path('M24 -126C20 -134 22 -146 30 -148C36 -146 38 -136 34 -126Z', '#FFFFFF') + path('M42 -152L52 -149L42 -145Z', PN.lemonDeep, stroke(ln, 2)) + circle(36, -154, 2.2, ln) + path('M18 -142Q8 -134 12 -126', 'none', stroke(ln, 3)) + path('M-46 -128L-60 -120L-46 -112Z', color, stroke(ln, 3));
  fig = g(fig, { transform: 'translate(0 -120) scale(1.3) translate(0 120)' });
  a += dir === 1 ? fig : g(fig, { transform: 'scale(-1 1)' });
  if (o.cups !== false) {
    const cc = o.cupColor ?? PN.brights[0];
    a += path('M0 -150V-166M-22 -164H22M-10 -172L10 -158', 'none', stroke(PN.metalLine, 3));
    for (const [cx, cy] of [[-24, -164], [24, -164], [-11, -173], [11, -157]]) a += circle(cx, cy, 6, cc, stroke(darken(cc, 0.36), 2.2)) + circle(cx - 1.5, cy - 1.5, 2, '#FFFFFF', { opacity: 0.7 });
  }
  a += circle(0, -150, 5, color, stroke(ln, 2.4));
  return place(a, x, base, s);
}

/** Striped windsock on a pole at (x, base). `droop` 0 = full wind … 1 = hanging limp. ≈ 100 × 130. */
export function windsock(x: number, base: number, s: number, o: { color?: string; stripe?: string; bands?: number; dir?: 'left' | 'right'; droop?: number } = {}): string {
  const color = o.color ?? PN.hut;
  const st = o.stripe ?? '#FFFFFF';
  const bands = Math.max(2, Math.min(6, o.bands ?? 5));
  const ang = 8 + (o.droop ?? 0) * 70;
  let sock = '';
  for (let i = 0; i < bands; i++) {
    const x0 = (70 / bands) * i;
    const x1 = (70 / bands) * (i + 1);
    const h0 = 14 - (6 * i) / bands;
    const h1 = 14 - (6 * (i + 1)) / bands;
    const c = i % 2 ? st : color;
    sock += path(`M${n(x0)} ${n(-h0)}L${n(x1)} ${n(-h1)}V${n(h1)}L${n(x0)} ${n(h0)}Z`, c, stroke(darken(color, 0.34), 2.6));
  }
  sock += ellipse(0, 0, 4, 14, darken(color, 0.2), stroke(darken(color, 0.34), 2.4));
  let a = snowDrift(0, 0, 40, 12, { sparkle: false });
  a += path('M0 0V-126', 'none', stroke(PN.metalLine, 7)) + path('M0 0V-126', 'none', stroke(PN.metal, 3.5)) + circle(0, -128, 4, PN.lemon, stroke(PN.lemonDeep, 2));
  a += g(sock, { transform: `translate(4 -116) rotate(${n(ang)})` });
  return place(a, x, base, s, o.dir === 'left');
}

export interface TractorOpts {
  color?: string;
  /** Cab colour (defaults to a lighter body colour). */
  cab?: string;
  tracks?: string;
  /** Headlights on. */
  lights?: boolean;
  /** Little pennant on the whip antenna (colour) or false. */
  flag?: string | false;
  /** Who sits in the cab: markup in local coords centred on the side window (≈ 44 × 30 visible). */
  driver?: string;
  /** Cargo sled hitched behind with this many crates (0–3), or false. */
  sled?: number | false;
  /** Exhaust puffs (0–3). */
  puffs?: number;
  /** Roof beacon colour. */
  beacon?: string;
  flip?: boolean;
}

/**
 * A little snow tractor (snowcat) on (x, base), facing right. ≈ 200 wide × 160 tall at s = 1;
 * a cargo sled adds ≈ 130 on the left.
 */
export function snowTractor(x: number, base: number, s: number, o: TractorOpts = {}): string {
  const color = o.color ?? PN.hut;
  const ln = darken(color, 0.38);
  const cab = o.cab ?? lighten(color, 0.3);
  const tracks = o.tracks ?? '#8E8AB8';
  const tl = darken(tracks, 0.38);
  let a = pshadow(o.sled !== false && o.sled !== undefined ? -60 : 0, 0, o.sled !== false && o.sled !== undefined ? 170 : 104, 9);
  if (o.sled !== false && o.sled !== undefined) {
    a += path('M-96 -24H-120', 'none', stroke(PN.metalLine, 5));
    a += path('M-236 -6H-124Q-112 -6 -110 -22', 'none', stroke(PN.woodLine, 6)) + path('M-236 -6H-124Q-112 -6 -110 -22', 'none', stroke(PN.wood, 2.5));
    a += rect(-232, -30, 116, 16, 5, PN.wood, stroke(PN.woodLine, 3));
    const load = Math.max(0, Math.min(3, o.sled));
    for (let i = 0; i < load; i++) a += crate(-206 + i * 40, -30, 0.62, PN.brights[(i + 1) % PN.brights.length], 'none');
  }
  // tracks
  a += rect(-96, -46, 192, 46, 23, tracks, stroke(tl, 4));
  for (let i = 0; i < 9; i++) a += path(`M${-78 + i * 19.5} -44V-40M${-78 + i * 19.5} -2V-6`, 'none', stroke(tl, 3));
  for (const wx of [-68, -24, 22, 68]) a += circle(wx, -23, 15, '#D6D4EE', stroke(tl, 3)) + circle(wx, -23, 5, tl);
  // chassis + hood
  a += path('M-92 -50V-86Q-92 -92 -86 -92H34L84 -80Q96 -76 96 -66V-50Z', color, stroke(ln, 4));
  a += path('M86 -76V-54M78 -78V-54', 'none', { ...stroke(ln, 2.6), opacity: 0.6 });
  if (o.lights) a += path('M96 -70L150 -88V-40Z', '#FFF6C8', { opacity: 0.5 });
  a += circle(92, -64, 6, o.lights ? PN.lamp : '#FFFFFF', stroke(ln, 2.6));
  a += path('M-90 -60H94', 'none', { ...stroke(lighten(color, 0.45), 4), opacity: 0.9 });
  // exhaust
  a += path('M58 -84V-110', 'none', stroke(PN.metalLine, 8)) + path('M58 -84V-110', 'none', stroke(PN.metal, 4));
  const puffs = Math.max(0, Math.min(3, o.puffs ?? 2));
  for (let i = 0; i < puffs; i++) a += circle(64 + i * 10, -124 - i * 20, 10 + i * 4, '#FFFFFF', { ...stroke('#D3E2F2', 2.4), opacity: 0.95 });
  // cab
  a += path('M-80 -92V-150Q-80 -160 -70 -160H20Q32 -160 36 -150L48 -92Z', cab, stroke(ln, 4));
  a += path('M-68 -100V-140Q-68 -146 -62 -146H-10Q-4 -146 -4 -140V-100Z', PN.glass, stroke(ln, 3));
  if (o.driver) a += place(o.driver, -36, -118, 1);
  a += path('M-68 -100V-140Q-68 -146 -62 -146H-10Q-4 -146 -4 -140V-100Z', 'none', stroke(ln, 3));
  a += path('M6 -100V-146H22Q28 -146 30 -140L38 -100Z', PN.glass, stroke(ln, 3));
  a += path('M-60 -138L-50 -128M12 -138L18 -130', 'none', { ...stroke('#FFFFFF', 3), opacity: 0.85 });
  a += shine(-60, -152, 14, 3.5, -4, 0.5);
  // roof beacon + antenna
  const bc = o.beacon ?? PN.lemon;
  a += rect(-22, -170, 22, 11, 5, bc, stroke(darken(bc, 0.36), 2.6));
  a += path('M-70 -160L-80 -214', 'none', stroke(PN.metalLine, 3));
  if (o.flag) a += path('M-80 -214Q-60 -212 -44 -204Q-60 -196 -78 -192Z', o.flag, stroke(darken(o.flag, 0.34), 2.6));
  return place(a, x, base, s, !!o.flip);
}

/** Row of tilted solar panels on legs, on (x, base). Each panel ≈ 58 wide; spacing 66. */
export function solarPanels(x: number, base: number, s: number, o: { panels?: number; frame?: string; snow?: boolean; glint?: boolean } = {}): string {
  const count = Math.max(1, Math.min(5, o.panels ?? 3));
  const frame = o.frame ?? PN.metalLine;
  let a = pshadow(0, 0, count * 36, 7);
  for (let i = 0; i < count; i++) {
    const px = (i - (count - 1) / 2) * 66;
    a += path(`M${px - 18} 0V-34M${px + 18} 0V-50`, 'none', stroke(frame, 4));
    const panel = `M${px - 30} -28L${px + 26} -64L${px + 34} -52L${px - 22} -16Z`;
    a += path(panel, url('ppPanel'), stroke(frame, 3.4));
    a += path(`M${px - 12} -40L${px - 4} -28M${px + 4} -50L${px + 12} -38M${px - 26} -22L${px + 30} -58`, 'none', { ...stroke('#DDEBFF', 1.6), opacity: 0.8 });
    if (o.snow) a += path(`M${px - 30} -28L${px + 26} -64L${px + 28} -60Q${px} -46 ${px - 26} -24Z`, '#FFFFFF', stroke(PN.snowLine, 2));
    if (o.glint !== false) a += sparkle(px + 10, -48, 6);
  }
  return place(a, x, base, s);
}

/** Centres (scene) of the panels of solarPanels() — handy for count badges. */
export const solarPanelPoints = (x: number, base: number, s: number, count: number): Array<[number, number]> => range(count).map((i) => [x + (i - (count - 1) / 2) * 66 * s, base - 40 * s]);

/**
 * Geodesic greenhouse dome on (x, base) with plants inside: one pot per colour in `plants`
 * (up to 5; the colour is the flower/fruit). ≈ 190 wide × 115 tall at s = 1.
 */
export function greenhouse(x: number, base: number, s: number, o: { plants?: string[]; frame?: string; glow?: boolean; door?: string } = {}): string {
  const frame = o.frame ?? '#FFFFFF';
  const fl = PN.metalLine;
  const rx = 92;
  const ry = 112;
  let a = pshadow(0, 0, 100, 9);
  if (o.glow) a += softGlow(0, -50, 110, PN.glow, 1.1);
  a += path(`M${-rx} 0A${rx} ${ry} 0 0 1 ${rx} 0Z`, '#E9FBF7');
  // plants
  const plants = (o.plants ?? [PN.brights[0], PN.brights[1], PN.brights[4]]).slice(0, 5);
  const xs = greenhousePlantX(plants.length);
  plants.forEach((c, i) => {
    const px = xs[i];
    a += path(`M${px - 12} -4L${px - 14} -22H${px + 14}L${px + 12} -4Z`, '#F2B08E', stroke('#C47F62', 2.4));
    a += ellipse(px, -38, 16, 18, '#8DD9A0', stroke('#4E9F72', 2.4)) + ellipse(px - 8, -46, 8, 10, '#A6E6B2', stroke('#4E9F72', 2)) + ellipse(px + 8, -48, 8, 10, '#A6E6B2', stroke('#4E9F72', 2));
    a += circle(px - 6, -36, 4.6, c, stroke(darken(c, 0.35), 1.8)) + circle(px + 6, -42, 4.6, c, stroke(darken(c, 0.35), 1.8)) + circle(px + 1, -54, 4.2, c, stroke(darken(c, 0.35), 1.8));
  });
  // glass
  a += path(`M${-rx} 0A${rx} ${ry} 0 0 1 ${rx} 0Z`, url('ppGlass'));
  // geodesic frame
  const rings = [0, 0.36, 0.66, 0.88, 1];
  const counts = [7, 6, 5, 3, 1];
  const nodes = rings.map((t, k) => {
    const th = (t * Math.PI) / 2;
    const yy = -ry * Math.sin(th);
    const ww = rx * Math.cos(th);
    const c = counts[k];
    return range(c).map((i) => [c === 1 ? 0 : ww * Math.sin(-Math.PI / 2 + (Math.PI * i) / (c - 1)), yy] as [number, number]);
  });
  let d = '';
  for (let k = 0; k < nodes.length - 1; k++) {
    const row = nodes[k];
    const up = nodes[k + 1];
    for (let i = 0; i < row.length - 1; i++) d += `M${n(row[i][0])} ${n(row[i][1])}L${n(row[i + 1][0])} ${n(row[i + 1][1])}`;
    for (let i = 0; i < row.length; i++) {
      const j = Math.min(up.length - 1, Math.round((i / Math.max(1, row.length - 1)) * (up.length - 1)));
      d += `M${n(row[i][0])} ${n(row[i][1])}L${n(up[j][0])} ${n(up[j][1])}`;
      if (i < row.length - 1) {
        const j2 = Math.min(up.length - 1, Math.round(((i + 0.5) / Math.max(1, row.length - 1)) * (up.length - 1)));
        d += `M${n(row[i + 1][0])} ${n(row[i + 1][1])}L${n(up[j2][0])} ${n(up[j2][1])}`;
      }
    }
  }
  a += path(d, 'none', stroke(fl, 5)) + path(d, 'none', stroke(frame, 2.4));
  a += path(`M${-rx} 0A${rx} ${ry} 0 0 1 ${rx} 0`, 'none', stroke(fl, 4));
  a += path(`M${-rx * 0.7} ${-ry * 0.55}A${rx * 0.8} ${ry * 0.8} 0 0 1 ${-rx * 0.2} ${-ry * 0.92}`, 'none', { ...stroke('#FFFFFF', 5), opacity: 0.7 });
  // little door frame + base ring
  const door = o.door ?? PN.mint;
  a += rect(-96, -6, 192, 8, 4, PN.metal, stroke(fl, 2.6));
  a += path('M52 -4V-40Q52 -50 62 -50Q72 -50 72 -40V-4Z', door, { ...stroke(darken(door, 0.36), 3), opacity: 0.9 });
  return place(a, x, base, s);
}

const greenhousePlantX = (count: number): number[] => range(count).map((i) => (count === 1 ? -10 : -64 + (96 * i) / (count - 1)));

/** Scene centres of the plants in greenhouse() (for counting badges). */
export const greenhousePlantPoints = (x: number, base: number, s: number, count: number): Array<[number, number]> => greenhousePlantX(count).map((px) => [x + px * s, base - 40 * s]);

/* ------------------------------------------------------------------ boats & whales */

export interface ShipOpts {
  hull?: string;
  /** Superstructure colour. */
  cabin?: string;
  funnel?: string;
  /** Band on the funnel. */
  band?: string;
  funnels?: 1 | 2;
  /** Round portholes along the hull (0–8). */
  portholes?: number;
  /** Warm lit windows (night). */
  lit?: boolean;
  /** Smoke puffs above the funnel (0–3). */
  smoke?: number;
  /** Pennant on the mast (colour) or false. */
  pennant?: string | false;
  /** Little lifeboat on deck (colour) or false. */
  lifeboat?: string | false;
  /** Broken ice chunks at the bow. Default true. */
  ice?: boolean;
  flip?: boolean;
}

/** Hull porthole centres (local) of icebreaker(). */
const SHIP_PORTS = range(8).map((i) => [-152 + i * 40, -30] as [number, number]);

/**
 * A chunky little icebreaker ship floating at the waterline (x, wl), bow to the right.
 * ≈ 400 wide × 250 tall (to the mast top) at s = 1.
 */
export function icebreaker(x: number, wl: number, s: number, o: ShipOpts = {}): string {
  const hull = o.hull ?? PN.hut;
  const hl = darken(hull, 0.38);
  const cabin = o.cabin ?? '#FFFFFF';
  const cl = darken(cabin === '#FFFFFF' ? '#D3DCEC' : cabin, 0.4);
  const funnel = o.funnel ?? PN.lemon;
  const fl = darken(funnel, 0.38);
  const band = o.band ?? PN.blue;
  const lit = o.lit ? PN.lamp : PN.glass;
  let a = '';
  // wake + submerged hull
  a += path('M-182 4Q0 30 178 4Z', url('ppUnder'));
  // mast
  a += path('M-20 -168V-238M-38 -214H-2', 'none', stroke(PN.metalLine, 4));
  a += rect(-44, -224, 48, 8, 4, PN.metal, stroke(PN.metalLine, 2.6));
  a += circle(-20, -242, 5, o.lit ? '#FFC9C9' : PN.brights[0], stroke(darken(PN.brights[0], 0.34), 2));
  if (o.pennant !== false) {
    const pc = o.pennant ?? PN.brights[2];
    a += path('M-20 -236L10 -228L-20 -220Z', pc, stroke(darken(pc, 0.34), 2.4));
  }
  // funnels + smoke
  const fx = o.funnels === 2 ? [-118, -84] : [-96];
  const puffs = Math.max(0, Math.min(3, o.smoke ?? 2));
  for (let i = 0; i < puffs; i++) a += circle(fx[fx.length - 1] - 4 - i * 16, -196 - i * 20, 11 + i * 4, '#FFFFFF', { ...stroke('#D3E2F2', 2.6), opacity: 0.95 });
  for (const f of fx) {
    a += path(`M${f - 16} -110L${f - 12} -180H${f + 14}L${f + 18} -110Z`, funnel, stroke(fl, 3.5));
    a += path(`M${f - 14} -150H${f + 15}V-136H${f - 14}Z`, band, stroke(darken(band, 0.36), 2.6));
    a += rect(f - 15, -186, 32, 8, 3, darken(funnel, 0.2), stroke(fl, 2.6));
  }
  // superstructure
  a += path('M-140 -58V-112Q-140 -120 -132 -120H34Q44 -120 48 -112L64 -58Z', cabin, stroke(cl, 4));
  a += path('M-70 -120V-162Q-70 -170 -62 -170H22Q32 -170 36 -162L46 -120Z', cabin, stroke(cl, 4));
  a += path('M-60 -134V-154H32L36 -134Z', lit, stroke(cl, 3));
  a += path('M-38 -154V-134M-14 -154V-134M10 -154V-134', 'none', stroke(cl, 2.4));
  for (let i = 0; i < 6; i++) a += rect(-128 + i * 28, -100, 16, 14, 5, lit, stroke(cl, 2.4));
  if (o.lifeboat !== false) {
    const lb = o.lifeboat ?? PN.lemon;
    a += path('M-6 -78Q-6 -90 6 -90H44Q56 -90 56 -78Q56 -66 44 -66H6Q-6 -66 -6 -78Z', lb, stroke(darken(lb, 0.36), 3)) + path('M2 -80H48', 'none', { ...stroke('#FFFFFF', 3), opacity: 0.7 });
  }
  // crane
  a += path('M-170 -58V-96L-120 -128', 'none', stroke(darken(PN.lemon, 0.38), 8)) + path('M-170 -58V-96L-120 -128', 'none', stroke(PN.lemon, 4)) + path('M-120 -128V-96', 'none', stroke(PN.metalLine, 2)) + rect(-126, -98, 12, 8, 2, PN.metalLine);
  // hull
  const hullD = 'M-188 -60H162L200 -74Q186 -28 154 2H-174Q-186 -24 -188 -60Z';
  a += path(hullD, hull, stroke(hl, 4));
  a += path('M-180 -12H168Q162 -4 154 2H-174Q-178 -6 -180 -12Z', darken(hull, 0.2));
  a += path('M-186 -50H170', 'none', { ...stroke('#FFFFFF', 5), opacity: 0.85 });
  const pc = Math.max(0, Math.min(8, o.portholes ?? 6));
  SHIP_PORTS.slice(0, pc).forEach(([px, py]) => (a += circle(px, py, 10.5, lit, stroke(hl, 3.2)) + circle(px - 3, py - 3, 2.6, '#FFFFFF', { opacity: 0.8 })));
  a += path(hullD, 'none', stroke(hl, 4));
  a += path('M-186 -64H164', 'none', stroke(PN.metalLine, 2.6)) + path(range(18).map((i) => `M${-180 + i * 20} -64V-56`).join(''), 'none', stroke(PN.metalLine, 2));
  // bow ice
  if (o.ice !== false) {
    for (const [ix, iy, iw] of [[196, 2, 26], [228, 6, 18], [176, 8, 16]] as const) a += path(`M${ix - iw / 2} ${iy}L${ix - iw / 3} ${iy - iw * 0.45}L${ix + iw / 3} ${iy - iw * 0.5}L${ix + iw / 2} ${iy}Z`, '#FFFFFF', stroke(PN.iceLine, 2.6));
  }
  a += path('M-196 6Q-150 0 -110 6T-30 6T50 6T130 6T200 6', 'none', { ...stroke('#FFFFFF', 4), opacity: 0.9 });
  return place(a, x, wl, s, !!o.flip);
}

/** Scene centres of the first `count` hull portholes of icebreaker(). */
export const icebreakerPortholes = (x: number, wl: number, s: number, count: number, flip = false): Array<[number, number]> => SHIP_PORTS.slice(0, count).map(([px, py]) => [x + (flip ? -px : px) * s, wl + py * s]);

/**
 * A sea kayak floating at (x, wl). `rider` markup is drawn in local coords with its sitting
 * point at (0, 0) (the waterline under the cockpit): the kayak's side covers everything below
 * y ≈ -6, so e.g. flip(0, 0, { s: 0.42, shadow: false }) shows head and shoulders. The paddle is held up when
 * there is a rider, else it rests on the deck. ≈ 190 wide × 30 tall (hull) at s = 1.
 */
export function kayak(x: number, wl: number, s: number, o: { color?: string; stripe?: string | false; paddle?: string; rider?: string; paddleUp?: boolean; flip?: boolean } = {}): string {
  const color = o.color ?? PN.brights[1];
  const ln = darken(color, 0.38);
  const pc = o.paddle ?? PN.brights[2];
  const up = o.paddleUp ?? !!o.rider;
  const hull = 'M-92 -4C-64 -20 -28 -22 0 -22C34 -22 66 -18 94 -8C70 10 34 14 0 14C-38 14 -68 10 -92 -4Z';
  const side = 'M-92 -4C-60 -8 40 -10 94 -8C70 10 34 14 0 14C-38 14 -68 10 -92 -4Z';
  let a = ripples(0, 8, 84, { rings: 1, opacity: 0.6 });
  a += path(hull, color, stroke(ln, 3.6));
  a += path('M-70 -14Q-40 -20 -20 -20M24 -20Q50 -18 74 -12', 'none', { ...stroke('#FFFFFF', 3), opacity: 0.6 });
  a += ellipse(0, -16, 25, 7, darken(color, 0.5));
  if (o.rider) a += o.rider;
  a += path(side, darken(color, 0.06), stroke(ln, 3.6));
  if (o.stripe !== false) a += path('M-80 0Q0 4 82 -2', 'none', stroke(o.stripe ?? '#FFFFFF', 4));
  a += path(hull, 'none', stroke(ln, 3.6));
  a += path('M-25 -16A25 7 0 0 0 25 -16', 'none', stroke(ln, 5)) + path('M-25 -16A25 7 0 0 0 25 -16', 'none', stroke(lighten(color, 0.3), 2.4));
  const paddle = up ? 'M-62 -42L62 -20' : 'M-70 -22L70 -16';
  const blades: Array<[number, number, number]> = up ? [[-68, -43, 10], [68, -19, 10]] : [[-76, -22, 2], [76, -16, 2]];
  a += path(paddle, 'none', stroke(darken(pc, 0.38), 6)) + path(paddle, 'none', stroke(PN.wood, 3));
  for (const [bx, by, rot] of blades) a += ellipse(bx, by, 14, 6.5, pc, { ...stroke(darken(pc, 0.38), 2.6), transform: `rotate(${rot} ${bx} ${by})` });
  return place(a, x, wl, s, !!o.flip);
}

/**
 * A humpback whale's tail fluke rising out of the water at (x, wl), with pale underside patches
 * (`pattern`) and water drips (`drops`). ≈ 180 wide × 125 tall at s = 1.
 */
export function whaleTail(x: number, wl: number, s: number, o: { color?: string; under?: string; pattern?: 'spots' | 'stripes' | 'plain'; drops?: number; splash?: boolean; flip?: boolean } = {}): string {
  const color = o.color ?? '#8EA6DA';
  const ln = darken(color, 0.4);
  const under = o.under ?? '#F1F5FF';
  let a = '';
  if (o.splash !== false) a += splash(0, 2, 0.8, {});
  a += path('M-22 4C-20 -26 -14 -56 -8 -74H8C14 -56 20 -26 22 4Z', color, stroke(ln, 3.6));
  a += path('M-12 -8C-10 -30 -8 -50 -4 -66', 'none', { ...stroke(lighten(color, 0.4), 3), opacity: 0.7 });
  const fluke = 'M0 -70C-26 -66 -62 -82 -90 -118Q-76 -110 -66 -118Q-56 -110 -46 -118Q-34 -110 -24 -116Q-12 -106 0 -108Q12 -106 24 -116Q34 -110 46 -118Q56 -110 66 -118Q76 -110 90 -118C62 -82 26 -66 0 -70Z';
  a += path(fluke, color);
  const pat = o.pattern ?? 'spots';
  if (pat === 'spots') a += ellipse(-52, -102, 14, 7, under, { transform: 'rotate(28 -52 -102)' }) + ellipse(50, -100, 12, 6, under, { transform: 'rotate(-28 50 -100)' }) + circle(-22, -92, 6, under) + circle(24, -94, 5, under) + circle(-36, -84, 3.6, under);
  else if (pat === 'stripes') a += path('M-78 -110Q-48 -92 -14 -100M14 -100Q48 -92 78 -110', 'none', stroke(under, 7));
  a += path(fluke, 'none', stroke(ln, 3.6));
  a += path('M-70 -104Q-40 -90 -10 -88', 'none', { ...stroke('#FFFFFF', 2.6), opacity: 0.5 });
  const drops = Math.max(0, Math.min(6, o.drops ?? 3));
  for (let i = 0; i < drops; i++) {
    const side = i % 2 ? 1 : -1;
    const row = Math.floor(i / 2);
    const dx = side * (84 - row * 18);
    const dy = -96 + row * 26;
    a += icon('drop', dx, dy, 6, '#E8FBFF') + path(`M${dx - 3} ${dy + 2}a4 4 0 0 0 6 0`, 'none', { ...stroke('#7FC6DE', 1.6), opacity: 0.7 });
  }
  return place(a, x, wl, s, !!o.flip);
}

/** A whale's misty V-shaped spout rising from a blowhole at (x, y). ≈ 100 wide × 110 tall at s = 1. */
export function spout(x: number, y: number, s: number, o: { color?: string; drops?: boolean } = {}): string {
  const c = o.color ?? '#FFFFFF';
  const puffs: Array<[number, number, number]> = [];
  for (const side of [-1, 1]) for (let k = 0; k < 6; k++) {
    const t = k / 5;
    puffs.push([side * (4 + t * t * 40), -8 - t * 88, 5 + t * 12]);
  }
  puffs.push([0, -84, 13], [-14, -98, 13], [14, -98, 13], [0, -104, 14], [0, -60, 8]);
  let a = puffs.map(([px, py, r]) => circle(px, py, r + 2.5, '#B5E3F0')).join('') + puffs.map(([px, py, r]) => circle(px, py, r, c)).join('');
  a += shine(-26, -88, 8, 4, -30, 0.9) + shine(-8, -40, 3, 6, 0, 0.7);
  if (o.drops !== false) for (const [dx, dy] of [[-56, -70], [56, -66], [-50, -44], [52, -40], [-30, -112], [32, -114]]) a += circle(dx, dy, 3.4, c, stroke('#B5E3F0', 1.6));
  return place(a, x, y, s);
}

/** A water splash crown with droplets at the waterline (x, y). ≈ 110 wide × 60 tall at s = 1. */
export function splash(x: number, y: number, s: number, o: { color?: string } = {}): string {
  const c = o.color ?? '#FFFFFF';
  let a = ellipse(0, 2, 56, 10, c, { opacity: 0.55 });
  a += path('M-48 2Q-44 -18 -34 -26Q-34 -10 -22 2ZM48 2Q44 -18 34 -26Q34 -10 22 2ZM-22 2Q-20 -30 -12 -40Q-8 -18 0 2ZM22 2Q20 -30 12 -40Q8 -18 0 2Z', c, stroke('#9FD8EA', 2.6));
  for (const [dx, dy, r] of [[-40, -38, 4], [-18, -54, 3.6], [16, -56, 3.4], [40, -40, 4], [0, -48, 3]] as const) a += circle(dx, dy, r, c, stroke('#9FD8EA', 1.6));
  return place(a, x, y, s);
}

/* ------------------------------------------------------------------ fishing & food */

/** Small Antarctic silverfish centred on (x, y), facing right. ≈ 46 wide at s = 1. */
export function fish(x: number, y: number, s: number, color = '#BFD3F2', o: { flip?: boolean; rot?: number; mood?: Mood | false; stripe?: string | false } = {}): string {
  const ln = darken(color, 0.42);
  let a = path('M-14 0L-26 -11Q-23 0 -26 11Z', color, stroke(ln, 2.6));
  a += path('M-16 0C-16 -10 -4 -13 6 -13C16 -13 22 -6 22 0C22 6 16 13 6 13C-4 13 -16 10 -16 0Z', color, stroke(ln, 2.8));
  if (o.stripe !== false) a += path('M-12 2Q4 6 18 2', 'none', stroke(o.stripe ?? lighten(color, 0.6), 3.4));
  a += shine(0, -7, 6, 2.2, -8, 0.7);
  if (o.mood) a += face({ x: 9, y: -2, s: 0.34, mood: o.mood, gap: 12, blush: false });
  else a += circle(12, -3, 3, ln) + circle(13, -4, 1, '#FFFFFF');
  return place(a, x, y, s, !!o.flip, o.rot ?? 0);
}

/**
 * A hole in the sea ice centred on (x, y): rx = r, ry ≈ 0.42 r. `fish` little fish heads peek
 * out (0–3); `rod` plants a little fishing rod with its line and bobber in the hole.
 */
export function fishingHole(x: number, y: number, r: number, o: { fish?: number; fishColor?: string; rod?: boolean; bobber?: string; time?: Time; rim?: boolean } = {}): string {
  const ry = r * 0.42;
  let a = '';
  if (o.rim !== false) a += ellipse(0, 2, r + 12, ry + 9, o.time === 'night' ? '#D6DCF6' : '#FFFFFF', stroke(snowLineFor(o.time), 3));
  a += ellipse(0, 0, r, ry, url('ppHole'), stroke(PN.iceLine, 3));
  a += path(`M${-r + 2} ${-1}A${r - 2} ${ry - 1} 0 0 1 ${r - 2} -1L${r - 6} 3A${r - 6} ${ry - 5} 0 0 0 ${-r + 6} 3Z`, PN.iceShade, { opacity: 0.9 });
  a += path(`M${-r * 0.5} ${ry * 0.3}q${r * 0.25} -4 ${r * 0.5} 0`, 'none', { ...stroke('#FFFFFF', 2.4), opacity: 0.55 });
  const count = Math.max(0, Math.min(3, o.fish ?? 0));
  const fc = o.fishColor ?? '#BFD3F2';
  const fk = Math.max(0.8, r / 45);
  for (const [fx, fy, rot] of holeFish(r, count)) a += fish(fx, fy, fk, fc, { rot, mood: 'joy' }) + circle(fx - 16 * fk, fy + 16 * fk, 2.6 * fk, '#E8FBFF', stroke('#7FC6DE', 1.4));
  if (o.rod) {
    const bc = o.bobber ?? PN.brights[0];
    a += path(`M${r + 14} ${ry + 6}L${r * 0.3} ${-ry - 70}`, 'none', stroke(PN.woodLine, 6)) + path(`M${r + 14} ${ry + 6}L${r * 0.3} ${-ry - 70}`, 'none', stroke(PN.wood, 3));
    a += path(`M${r * 0.3} ${-ry - 70}Q${r * 0.1} ${-ry - 30} 0 -4`, 'none', stroke('#8F8AB8', 1.6));
    a += circle(0, -4, 5, bc, stroke(darken(bc, 0.36), 2)) + path('M-5 -4H5', 'none', stroke('#FFFFFF', 2));
  }
  return place(a, x, y, 1);
}

/** Leaping fish above a fishing hole (local): [x, y, rotation]. */
function holeFish(r: number, count: number): Array<[number, number, number]> {
  const ry = r * 0.42;
  return range(count).map((i) => {
    const t = count === 1 ? 0.5 : i / (count - 1);
    const fk = Math.max(0.8, r / 45);
    return [-r * 0.6 + r * 1.2 * t, -ry - 20 * fk - Math.sin(t * Math.PI) * 14 * fk, -40 + 80 * t] as [number, number, number];
  });
}

/** Scene centres of the leaping fish of fishingHole() (for counting badges). */
export const fishingHoleFishPoints = (x: number, y: number, r: number, count: number): Array<[number, number]> => holeFish(r, Math.max(0, Math.min(3, count))).map(([fx, fy]) => [x + fx, y + fy]);

/** Bucket of fish on (x, base); `fish` 0–4 tails poke out. ≈ 60 wide × 60 tall at s = 1. */
export function fishBucket(x: number, base: number, s: number, o: { color?: string; fish?: number; fishColor?: string } = {}): string {
  const color = o.color ?? PN.blue;
  const ln = darken(color, 0.38);
  const fc = o.fishColor ?? '#BFD3F2';
  let a = pshadow(0, 0, 32, 5);
  const count = Math.max(0, Math.min(4, o.fish ?? 3));
  const fs: Array<[number, number]> = [[-12, -10], [10, 6], [-2, -2], [16, -14]];
  fs.slice(0, count).forEach(([fx, rot]) => (a += g(fish(0, 0, 0.62, fc, { rot: -90 + rot }), { transform: `translate(${fx} -60)` })));
  a += path('M-28 -48L-22 0H22L28 -48Z', color, stroke(ln, 3.5)) + path('M-30 -50H30', 'none', stroke(ln, 7)) + path('M-30 -50H30', 'none', stroke(lighten(color, 0.35), 3));
  a += path('M-26 -46Q0 -84 26 -46', 'none', stroke(PN.metalLine, 2.6));
  a += icon('fish', 0, -24, 10, lighten(color, 0.5));
  return place(a, x, base, s);
}

/** A mug of cocoa centred on (x, y). */
export function mug(x: number, y: number, s: number, color: string = PN.hut, o: { steam?: boolean; marsh?: number } = {}): string {
  const ln = darken(color, 0.36);
  let a = '';
  if (o.steam !== false) a += path('M-6 -22q-6 -8 0 -14t0 -14M6 -22q-6 -8 0 -14t0 -14', 'none', { ...stroke('#FFFFFF', 3), opacity: 0.9 });
  a += path('M14 -10q12 0 12 9t-12 9', 'none', stroke(ln, 7)) + path('M14 -10q12 0 12 9t-12 9', 'none', stroke(color, 3));
  a += path('M-16 -16H16V10Q16 18 8 18H-8Q-16 18 -16 10Z', color, stroke(ln, 3));
  a += ellipse(0, -16, 16, 4.5, '#B98563', stroke(ln, 2.4));
  for (let i = 0; i < Math.max(0, Math.min(3, o.marsh ?? 2)); i++) a += rect(-10 + i * 7, -21, 7, 6, 2, '#FFFFFF', stroke('#E6D8EC', 1.4));
  a += shine(-9, -4, 3, 6, 0, 0.5);
  return place(a, x, y, s);
}

/* ------------------------------------------------------------------ station stuff */

/** One supply crate (local helper): bottom-centre at (x, base). 64 × 50 at s = 1. */
function crate(x: number, base: number, s: number, color: string, ic: Icon): string {
  const ln = darken(color, 0.38);
  let a = rect(-32, -50, 64, 50, 6, color, stroke(ln, 3.4));
  a += path('M-26 -36H26M-26 -14H26', 'none', { ...stroke(ln, 2), opacity: 0.35 });
  a += rect(-32, -50, 10, 50, 4, darken(color, 0.12), stroke(ln, 2.6)) + rect(22, -50, 10, 50, 4, darken(color, 0.12), stroke(ln, 2.6));
  if (ic !== 'none') a += icon(ic, 0, -25, 10, lighten(color, 0.6));
  a += path('M-18 -44H8', 'none', { ...stroke('#FFFFFF', 2.6), opacity: 0.5 });
  return place(a, x, base, s);
}

/** Crate slots (bottom-centre, local) — any prefix is a stable stack. */
const CRATE_SLOTS: Array<[number, number]> = [[-33, 0], [33, 0], [0, -50], [-99, 0], [99, 0], [-66, -50]];

/** Stack of `count` (1–6) supply crates on (x, base). Colours and icons cycle. Each crate 64 × 50. */
export function crates(x: number, base: number, s: number, o: { count?: number; colors?: string[]; icons?: Icon[] } = {}): string {
  const count = Math.max(1, Math.min(6, o.count ?? 3));
  const colors = o.colors ?? [PN.wood, PN.mint, PN.blue, PN.lemon, PN.pink, PN.lilac];
  const icons = o.icons ?? ['fish', 'snowflake', 'heart', 'star', 'sun', 'drop'];
  const used = CRATE_SLOTS.slice(0, count);
  const minX = Math.min(...used.map(([cx]) => cx)) - 34;
  const maxX = Math.max(...used.map(([cx]) => cx)) + 34;
  let a = pshadow((minX + maxX) / 2, 0, (maxX - minX) / 2 + 6, 7);
  used.forEach(([cx, cy], i) => (a += crate(cx, cy, 1, colors[i % colors.length], icons[i % icons.length])));
  return place(a, x, base, s);
}

/** Scene centres of the crates in crates() (for counting badges). */
export const cratePoints = (x: number, base: number, s: number, count: number): Array<[number, number]> => CRATE_SLOTS.slice(0, count).map(([cx, cy]) => [x + cx * s, base + (cy - 25) * s]);

/** Fuel/supply drums on (x, base): `count` (1–5) upright drums in a row, colours cycle. ≈ 40 wide each. */
export function drums(x: number, base: number, s: number, o: { count?: number; colors?: string[] } = {}): string {
  const count = Math.max(1, Math.min(5, o.count ?? 3));
  const colors = o.colors ?? [PN.blue, PN.hut, PN.mint];
  let a = pshadow(0, 0, count * 24, 6);
  for (let i = 0; i < count; i++) {
    const dx = (i - (count - 1) / 2) * 42;
    const c = colors[i % colors.length];
    const ln = darken(c, 0.38);
    a += rect(dx - 19, -56, 38, 56, 6, c, stroke(ln, 3.2)) + path(`M${dx - 19} -40H${dx + 19}M${dx - 19} -16H${dx + 19}`, 'none', stroke(ln, 2.6)) + ellipse(dx, -56, 19, 5, lighten(c, 0.3), stroke(ln, 2.6)) + rect(dx - 14, -50, 5, 42, 2.5, '#FFFFFF', { opacity: 0.4 });
  }
  return place(a, x, base, s);
}

export interface SignBoard {
  color: string;
  dir?: 'left' | 'right';
  icon?: Icon;
}

/** A polar signpost on (x, base) with arrow boards (top first) showing icons. ≈ 120 × 190 at s = 1. */
export function signpost(x: number, base: number, s: number, o: { boards?: SignBoard[]; top?: 'ball' | 'star' | 'none'; post?: string } = {}): string {
  const post = o.post ?? PN.wood;
  const pl = darken(post, 0.4);
  const boards = (o.boards ?? [
    { color: PN.blue, dir: 'right', icon: 'fish' },
    { color: PN.pink, dir: 'left', icon: 'heart' },
    { color: PN.mint, dir: 'right', icon: 'snowflake' },
  ]).slice(0, 5);
  let a = snowDrift(0, 0, 54, 16, { sparkle: false });
  a += rect(-7, -176, 14, 178, 5, post, stroke(pl, 3.4));
  boards.forEach((b, i) => {
    const y = -160 + i * 34;
    const ln = darken(b.color, 0.38);
    const d = b.dir === 'left' ? `M42 ${y - 12}H-36L-52 ${y}L-36 ${y + 12}H42Z` : `M-42 ${y - 12}H36L52 ${y}L36 ${y + 12}H-42Z`;
    a += path(d, b.color, stroke(ln, 3)) + icon(b.icon ?? 'none', b.dir === 'left' ? 2 : -2, y, 8, '#FFFFFF') + circle(0, y, 2.4, ln, { opacity: b.icon && b.icon !== 'none' ? 0 : 0.6 });
  });
  if (o.top === 'star') a += star(0, -186, 13, PN.lemon, { outline: PN.lemonDeep, width: 3 });
  else if (o.top !== 'none') a += circle(0, -182, 9, PN.lemon, stroke(PN.lemonDeep, 3));
  return place(a, x, base, s);
}

/** Telescope on a tripod at (x, base), pointing up-right by `angle` degrees. ≈ 120 × 120 at s = 1. */
export function telescope(x: number, base: number, s: number, o: { color?: string; angle?: number; flip?: boolean } = {}): string {
  const color = o.color ?? PN.lilac;
  const ln = darken(color, 0.4);
  let a = pshadow(0, 0, 40, 6);
  a += path('M0 -64L-32 0M0 -64L32 0M0 -64L6 0', 'none', stroke(PN.metalLine, 5));
  const tube = rect(-44, -12, 92, 24, 10, color, stroke(ln, 3.4)) + rect(36, -15, 22, 30, 7, lighten(color, 0.3), stroke(ln, 3.4)) + rect(-56, -8, 14, 16, 5, darken(color, 0.15), stroke(ln, 3)) + ellipse(58, 0, 4, 12, PN.glass, stroke(ln, 2.4)) + path('M-30 -6H26', 'none', { ...stroke('#FFFFFF', 3), opacity: 0.5 });
  a += g(tube, { transform: `translate(0 -68) rotate(${n(-(o.angle ?? 30))})` });
  a += circle(0, -66, 6, PN.metal, stroke(PN.metalLine, 2.6));
  return place(a, x, base, s, !!o.flip);
}

/**
 * Weather balloon centred on the balloon at (x, y), with a string down to a little instrument box.
 * ≈ 90 wide; string length adds to the height (default 80).
 */
export function weatherBalloon(x: number, y: number, s: number, o: { color?: string; string?: number; box?: string | false; mood?: Mood | false } = {}): string {
  const color = o.color ?? '#FFFFFF';
  const ln = darken(color === '#FFFFFF' ? '#C9D7EC' : color, 0.4);
  const len = o.string ?? 80;
  let a = path(`M0 44Q8 ${44 + len * 0.4} -4 ${44 + len * 0.7}T0 ${44 + len}`, 'none', stroke('#8F8AB8', 2));
  if (o.box !== false) {
    const bc = o.box ?? PN.hut;
    a += rect(-12, 44 + len, 24, 20, 4, bc, stroke(darken(bc, 0.38), 2.6)) + circle(0, 54 + len, 4, PN.glass, stroke(darken(bc, 0.38), 1.6));
  }
  a += path('M-5 42L0 50L5 42Z', color, stroke(ln, 2.4));
  a += path('M0 -46C26 -46 44 -26 44 -2C44 22 22 42 0 42C-22 42 -44 22 -44 -2C-44 -26 -26 -46 0 -46Z', color, stroke(ln, 3.4));
  a += shine(-18, -24, 10, 6, -35, 0.8);
  if (o.mood) a += face({ x: 0, y: 0, s: 0.7, mood: o.mood, gap: 14 });
  return place(a, x, y, s);
}

/** Big outdoor thermometer on (x, base). `level` 0–1 sets how high the liquid reaches. ≈ 50 × 160. */
export function thermometer(x: number, base: number, s: number, o: { level?: number; color?: string; frame?: string; mood?: Mood | false } = {}): string {
  const color = o.color ?? PN.brights[0];
  const frame = o.frame ?? '#FFFFFF';
  const fl = PN.metalLine;
  const lv = Math.max(0, Math.min(1, o.level ?? 0.35));
  const top = -150;
  const bot = -36;
  let a = snowDrift(0, 0, 60, 16, { sparkle: false });
  a += rect(-27, -160, 54, 140, 24, frame, stroke(fl, 3.4));
  a += rect(-12, top, 24, bot - top + 6, 12, '#EAF4FB', stroke(fl, 2.4));
  const ly = bot - (bot - top - 8) * lv;
  a += rect(-9, ly, 18, bot - ly + 6, 9, color);
  a += circle(0, -30, 17, color, stroke(darken(color, 0.38), 3));
  a += path(range(7).map((i) => `M15 ${-50 - i * 15}H20`).join(''), 'none', stroke(fl, 2.4));
  a += circle(-4, -34, 3.4, '#FFFFFF', { opacity: 0.8 });
  if (o.mood) a += face({ x: 0, y: -30, s: 0.36, mood: o.mood, gap: 12, blush: false, ink: '#FFFFFF' });
  return place(a, x, base, s);
}

/** A pair of skis (and poles) stuck upright in a snow mound at (x, base). ≈ 70 × 150 at s = 1. */
export function skis(x: number, base: number, s: number, o: { color?: string; poles?: boolean; poleColor?: string; flip?: boolean } = {}): string {
  const color = o.color ?? PN.brights[3];
  const ln = darken(color, 0.38);
  let a = '';
  if (o.poles !== false) {
    const pc = o.poleColor ?? PN.metal;
    a += path('M-26 0L-34 -130M24 0L34 -126', 'none', stroke(PN.metalLine, 5)) + path('M-26 0L-34 -130M24 0L34 -126', 'none', stroke(pc, 2.4));
    a += ellipse(-27, -12, 9, 3, 'none', stroke(PN.metalLine, 2.4)) + ellipse(25, -12, 9, 3, 'none', stroke(PN.metalLine, 2.4));
    a += circle(-34, -132, 4, PN.hut) + circle(34, -128, 4, PN.hut);
  }
  for (const [sx, rot] of [[-8, -6], [8, 6]] as const) {
    a += g(path('M-7 0V-136Q-7 -152 4 -158Q7 -150 7 -136V0Z', color, stroke(ln, 3)) + path('M-2 -20V-128', 'none', { ...stroke('#FFFFFF', 2.6), opacity: 0.6 }) + rect(-8, -62, 16, 10, 3, PN.metal, stroke(PN.metalLine, 2)), { transform: `translate(${sx} 0) rotate(${rot})` });
  }
  a += snowDrift(0, 4, 70, 20, { sparkle: false });
  return place(a, x, base, s, !!o.flip);
}

/** A wooden polar sledge on (x, base) carrying `load` (0–3) bundles. ≈ 170 × 60 at s = 1. */
export function sledge(x: number, base: number, s: number, o: { color?: string; load?: number; loadColors?: string[]; rope?: boolean; flip?: boolean } = {}): string {
  const color = o.color ?? PN.wood;
  const ln = darken(color, 0.4);
  let a = pshadow(0, 0, 90, 7);
  a += path('M-84 -4H62Q86 -4 88 -26', 'none', stroke(ln, 8)) + path('M-84 -4H62Q86 -4 88 -26', 'none', stroke(color, 4));
  for (const px of [-64, -20, 24, 60]) a += path(`M${px} -4V-24`, 'none', stroke(ln, 5));
  a += rect(-80, -32, 148, 12, 5, color, stroke(ln, 3));
  const load = Math.max(0, Math.min(3, o.load ?? 2));
  const lc = o.loadColors ?? [PN.blue, PN.hut, PN.mint];
  for (let i = 0; i < load; i++) {
    const c = lc[i % lc.length];
    a += rect(-70 + i * 46, -66, 40, 34, 10, c, stroke(darken(c, 0.38), 3)) + path(`M${-50 + i * 46} -66V-32`, 'none', stroke(darken(c, 0.38), 2.4));
  }
  if (o.rope !== false) a += path('M88 -26Q110 -16 124 -30', 'none', stroke('#C9A27C', 3));
  return place(a, x, base, s, !!o.flip);
}

/** Polar post box on a post at (x, base): `letters` peek from the slot (0–3), flag up or down. ≈ 70 × 130. */
export function mailbox(x: number, base: number, s: number, o: { color?: string; flag?: 'up' | 'down'; letters?: number } = {}): string {
  const color = o.color ?? PN.blue;
  const ln = darken(color, 0.38);
  let a = snowDrift(0, 0, 46, 14, { sparkle: false });
  a += rect(-6, -80, 12, 82, 4, PN.wood, stroke(PN.woodLine, 3));
  const letters = Math.max(0, Math.min(3, o.letters ?? 1));
  const lc = ['#FFF6E6', '#FFE3EC', '#E6F4FF'];
  a += path('M-32 -78V-114Q-32 -134 0 -134Q32 -134 32 -114V-78Z', color, stroke(ln, 3.6));
  a += rect(-16, -112, 32, 6, 3, darken(color, 0.35));
  for (let i = 0; i < letters; i++) a += g(rect(-14, -24, 28, 20, 2.5, lc[i], stroke('#C9B6A6', 2.2)) + path('M-14 -24L0 -14L14 -24', 'none', stroke('#C9B6A6', 1.8)), { transform: `translate(${-12 + i * 12} -106) rotate(${-16 + i * 16})` });
  a += path('M-24 -92H24', 'none', { ...stroke(lighten(color, 0.4), 3), opacity: 0.8 });
  a += icon('heart', 0, -84, 6, '#FFFFFF');
  a += path('M-30 -122Q-26 -136 0 -136Q26 -136 30 -122Q22 -116 14 -124Q4 -116 -6 -124Q-16 -116 -30 -122Z', '#FFFFFF', stroke(PN.snowLine, 2.6));
  if (o.flag === 'down') a += path('M34 -100V-78', 'none', stroke(PN.metalLine, 3.4)) + path('M34 -78H58V-92H34Z', PN.brights[0], stroke(darken(PN.brights[0], 0.34), 2.4));
  else a += path('M34 -86V-138', 'none', stroke(PN.metalLine, 3.4)) + path('M34 -138H58V-124H34Z', PN.brights[0], stroke(darken(PN.brights[0], 0.34), 2.4));
  return place(a, x, base, s);
}

/** Striped marker beacon with a lamp on top, planted at (x, base). ≈ 30 × 140 at s = 1. */
export function beacon(x: number, base: number, s: number, o: { color?: string; stripes?: number; lit?: boolean } = {}): string {
  const color = o.color ?? PN.hut;
  const ln = darken(color, 0.38);
  const k = Math.max(1, Math.min(5, o.stripes ?? 3));
  let a = snowDrift(0, 0, 40, 12, { sparkle: false });
  a += rect(-7, -120, 14, 122, 6, '#FFFFFF', stroke(ln, 3));
  for (let i = 0; i < k; i++) a += rect(-5.5, -112 + i * 26, 11, 12, 2, color);
  a += rect(-7, -120, 14, 122, 6, 'none', stroke(ln, 3));
  if (o.lit) a += softGlow(0, -132, 30, PN.glow, 1.4);
  a += rect(-11, -142, 22, 22, 7, o.lit ? PN.lamp : '#EAF4FB', stroke(PN.metalLine, 3)) + path('M-12 -142H12', 'none', stroke(PN.metalLine, 5));
  return place(a, x, base, s);
}

/* ------------------------------------------------------------------ handheld things (for `holding`) */

/** Clipboard centred on (x, y): paper with `marks` ticked lines (0–4). ≈ 46 × 60 at s = 1. */
export function clipboard(x: number, y: number, s: number, o: { color?: string; paper?: string; marks?: number; rot?: number } = {}): string {
  const color = o.color ?? PN.wood;
  const ln = darken(color, 0.4);
  let a = rect(-23, -30, 46, 60, 6, color, stroke(ln, 3));
  a += rect(-17, -22, 34, 46, 3, o.paper ?? '#FFFFFF', stroke('#C9C3E2', 1.6));
  a += rect(-10, -34, 20, 10, 3, PN.metal, stroke(PN.metalLine, 2.4));
  const marks = Math.max(0, Math.min(4, o.marks ?? 3));
  for (let i = 0; i < 4; i++) {
    const yy = -12 + i * 10;
    a += path(`M-4 ${yy}H12`, 'none', stroke('#C9C3E2', 2.4));
    if (i < marks) a += path(`M-13 ${yy}l3 3l5 -6`, 'none', stroke(PN.mintDeep, 2.4));
    else a += rect(-13, yy - 3, 6, 6, 1.5, 'none', stroke('#C9C3E2', 1.6));
  }
  return place(a, x, y, s, false, o.rot ?? 0);
}

/** Magnifying glass centred on its lens at (x, y). ≈ 60 wide at s = 1. */
export function magnifier(x: number, y: number, s: number, o: { color?: string; rot?: number } = {}): string {
  const color = o.color ?? PN.brights[1];
  const ln = darken(color, 0.4);
  const a =
    path('M14 14L34 34', 'none', stroke(ln, 11)) +
    path('M14 14L34 34', 'none', stroke(color, 6)) +
    circle(0, 0, 18, PN.glass, { opacity: 0.85 }) +
    circle(0, 0, 18, 'none', stroke(PN.metalLine, 5)) +
    circle(0, 0, 18, 'none', stroke(PN.metal, 2.4)) +
    path('M-10 -4Q-8 -10 -2 -12', 'none', { ...stroke('#FFFFFF', 3), opacity: 0.9 });
  return place(a, x, y, s, false, o.rot ?? 0);
}

/** Round compass centred on (x, y), radius r, needle pointing `needle` degrees (0 = up). */
export function compass(x: number, y: number, r: number, o: { color?: string; needle?: number } = {}): string {
  const color = o.color ?? PN.lemon;
  const ln = darken(color, 0.4);
  const ang = o.needle ?? 20;
  const needle = g(path(`M0 ${-r * 0.7}L${r * 0.18} 0H${-r * 0.18}Z`, PN.brights[0]) + path(`M0 ${r * 0.7}L${r * 0.18} 0H${-r * 0.18}Z`, '#FFFFFF', stroke('#C9C3E2', 1)), { transform: `rotate(${n(ang)})` });
  const a = circle(0, 0, r, color, stroke(ln, Math.max(2, r * 0.14))) + circle(0, 0, r * 0.78, '#FFFFFF', stroke(ln, 1.6)) + path(`M0 ${-r * 0.78}V${-r * 0.6}M0 ${r * 0.78}V${r * 0.6}M${-r * 0.78} 0H${-r * 0.6}M${r * 0.78} 0H${r * 0.6}`, 'none', stroke(ln, 1.6)) + needle + circle(0, 0, r * 0.1, ln) + circle(0, -r - 3, r * 0.2, 'none', stroke(ln, 2));
  return place(a, x, y, 1);
}

/** Binoculars centred on (x, y). ≈ 50 wide at s = 1. */
export function binoculars(x: number, y: number, s: number, o: { color?: string } = {}): string {
  const color = o.color ?? PN.slate;
  const ln = darken(color, 0.35);
  const a = rect(-24, -14, 20, 28, 8, color, stroke(ln, 2.6)) + rect(4, -14, 20, 28, 8, color, stroke(ln, 2.6)) + rect(-6, -8, 12, 10, 3, lighten(color, 0.3), stroke(ln, 2)) + circle(-14, 12, 7, PN.glass, stroke(ln, 2.4)) + circle(14, 12, 7, PN.glass, stroke(ln, 2.4)) + circle(-16, 10, 2, '#FFFFFF') + circle(12, 10, 2, '#FFFFFF');
  return place(a, x, y, s);
}
