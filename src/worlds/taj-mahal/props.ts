/**
 * Taj Mahal — scenery & props.
 *
 * A cute pastel take on the white marble garden tomb by the river: the big onion dome on its
 * drum, four slim minarets, arched niches, the long reflecting pool with fountains, rows of
 * cypress trees and flower beds, the red sandstone gateway, little domed pavilions, the river
 * with painted boats, marigold garlands, flower-petal floor patterns, fighter kites, sweets
 * and dome-shaped lanterns for a moonlit garden party.
 *
 * Same rules as every Little Wonder world: soft pastels, plum-tinted outlines (`darken()` of the
 * fill colour), light from the upper left, every function returns SVG markup drawn around an
 * anchor (usually the ground contact point) and every bit a level may want to change is a
 * parameter. The dome tip is always a plain round finial: no crescents, no calligraphy, no
 * symbols, no people. Include `tajDefs()` once per picture (it also carries `valleyDefs()` so the
 * Lantern Valley props and cast work here).
 */
import { P, circle, darken, defs, ellipse, g, lighten, linear, mix, n, path, polar, puff, radial, range, rect, rng, scatter, shine, sparkle, stroke, url } from '../../art/kit.ts';
import { place, valleyDefs, vshadow } from '../lantern-valley/props.ts';
import type { Box, Pt } from '../lantern-valley/props.ts';

export { place, vshadow };
export type { Box, Pt };
export { firework, fireflies, fireflyPoints, lilyPad, moon, skyStars, softGlow, sun, steamCurl } from '../lantern-valley/props.ts';

/** Time of day: pink dawn, bright day, golden sunset or a lilac moonlit night. */
export type Time = 'dawn' | 'day' | 'sunset' | 'night';

/** The matching Lantern Valley time (for its props that only know day / sunset / night). */
export const lvTime = (t: Time): 'day' | 'sunset' | 'night' => (t === 'dawn' ? 'sunset' : t);

/* ------------------------------------------------------------------ palette */

/** Taj Mahal tones. */
export const T = {
  // marble
  marble: '#FFFDFB',
  marbleLine: '#A99CCB',
  inlay: '#F4B3CB',
  jade: '#9FD8C4',
  gold: '#FFD66B',
  goldDeep: '#E2A23A',
  // red sandstone
  sand: '#F4AE9C',
  sandDeep: '#E2907F',
  sandLine: '#B0646A',
  // garden
  grass: '#B9E6A2',
  grassDeep: '#86CF8E',
  grassLine: '#4FA57A',
  hedge: '#93D49A',
  cypress: '#7CC99A',
  cypressLine: '#3F8A67',
  walk: '#FBEFE6',
  walkLine: '#D8BFAE',
  // water
  water: '#A9E4F0',
  waterDeep: '#7CCDE4',
  waterLine: '#5AA8C8',
  // festival
  marigold: '#FFA94D',
  marigoldDeep: '#EE8A30',
  marigoldYellow: '#FFD45C',
  leaf: '#7FD18D',
  leafLine: '#46956A',
  wood: '#E6B98E',
  woodDeep: '#BF875F',
  woodLine: '#8E5D45',
  brass: '#F7CB62',
  brassLine: '#BE8C38',
  /** Bright pastel accents for kites, boats and cushions. */
  brights: ['#FF7F9E', '#FFB35C', '#7FC8FF', '#A98BFF', '#6FD6A4', '#FFD45C'] as string[],
  /** Flower-bed and petal colours. */
  flowers: ['#FF9EC4', '#FFD45C', '#FFFFFF', '#FFA94D', '#C9B3FF', '#FF7F9E'] as string[],
} as const;

/** Marble tones per time of day: [fill gradient id, flat fill, shade, outline, recess]. */
const MARBLE: Record<Time, { grad: string; dome: string; fill: string; shade: string; line: string; recess: string }> = {
  dawn: { grad: 'tmMarbleDawn', dome: 'tmDomeDawn', fill: '#FFF7F5', shade: '#F1D3E2', line: '#B196C2', recess: '#F7E1EE' },
  day: { grad: 'tmMarbleDay', dome: 'tmDomeDay', fill: '#FFFFFF', shade: '#E4E0F6', line: '#A69CCB', recess: '#ECE7FA' },
  sunset: { grad: 'tmMarbleSet', dome: 'tmDomeSet', fill: '#FFF3EC', shade: '#F0CDD8', line: '#AF8CB4', recess: '#F8DEE6' },
  night: { grad: 'tmMarbleN', dome: 'tmDomeN', fill: '#FBEAF7', shade: '#D5BFE8', line: '#8F7BBE', recess: '#E9D6F2' },
};
const SKY: Record<Time, string> = { dawn: 'tmSkyDawn', day: 'tmSkyDay', sunset: 'tmSkySet', night: 'tmSkyNight' };
const LAWN: Record<Time, string> = { dawn: 'tmLawnDawn', day: 'tmLawnDay', sunset: 'tmLawnSet', night: 'tmLawnN' };
const POOL: Record<Time, string> = { dawn: 'tmPoolDawn', day: 'tmPoolDay', sunset: 'tmPoolSet', night: 'tmPoolN' };

/* ------------------------------------------------------------------ gradients */

/** Taj Mahal gradients (ids prefixed `tm`) plus the Lantern Valley set. Include once per picture. */
export function tajDefs(): string {
  const dome = (id: string, a: string, b: string, c: string) =>
    radial(
      id,
      [
        [0, a],
        [0.6, b],
        [1, c],
      ],
      0.36,
      0.3,
      0.78,
    );
  return (
    valleyDefs() +
    linear('tmSkyDawn', [
      [0, '#A9B2EE'],
      [0.42, '#E6C2E9'],
      [0.74, '#FFC8D6'],
      [1, '#FFE7C8'],
    ]) +
    linear('tmSkyDay', [
      [0, '#93CFF7'],
      [0.55, '#C9E9FF'],
      [0.85, '#EAF6FF'],
      [1, '#FFF2DE'],
    ]) +
    linear('tmSkySet', [
      [0, '#A59AE4'],
      [0.4, '#DDB0E2'],
      [0.72, '#FFBDC6'],
      [1, '#FFDDB2'],
    ]) +
    linear('tmSkyNight', [
      [0, '#33378A'],
      [0.5, '#524FA2'],
      [0.82, '#8A6CB9'],
      [1, '#C08EC6'],
    ]) +
    linear('tmLawnDawn', [
      [0, '#D6ECB4'],
      [1, '#A3D69B'],
    ]) +
    linear('tmLawnDay', [
      [0, '#CBF0AF'],
      [0.5, '#B3E5A2'],
      [1, '#92D594'],
    ]) +
    linear('tmLawnSet', [
      [0, '#E0E4B2'],
      [1, '#B2D0A1'],
    ]) +
    linear('tmLawnN', [
      [0, '#7387C6'],
      [1, '#56619F'],
    ]) +
    linear('tmPoolDawn', [
      [0, '#F8DCEA'],
      [0.5, '#C4DDF2'],
      [1, '#9ECDE9'],
    ]) +
    linear('tmPoolDay', [
      [0, '#D5F5F7'],
      [0.5, '#A8E2EF'],
      [1, '#80CCE3'],
    ]) +
    linear('tmPoolSet', [
      [0, '#F8DAE4'],
      [0.5, '#CDD5F0'],
      [1, '#A4C6E8'],
    ]) +
    linear('tmPoolN', [
      [0, '#A495DC'],
      [0.5, '#7474C4'],
      [1, '#5258A8'],
    ]) +
    linear('tmMarbleDawn', [
      [0, '#FFFDFB'],
      [1, '#FBE6EE'],
    ]) +
    linear('tmMarbleDay', [
      [0, '#FFFFFF'],
      [1, '#EEEBFA'],
    ]) +
    linear('tmMarbleSet', [
      [0, '#FFF9F3'],
      [1, '#F8DDE3'],
    ]) +
    linear('tmMarbleN', [
      [0, '#FFF3FC'],
      [1, '#E8D3F1'],
    ]) +
    dome('tmDomeDawn', '#FFFFFF', '#FFF1F3', '#EFC9DD') +
    dome('tmDomeDay', '#FFFFFF', '#F8F6FF', '#D9D3F1') +
    dome('tmDomeSet', '#FFFDF8', '#FFEDE6', '#EEC6D4') +
    dome('tmDomeN', '#FFFAFE', '#FBE5F4', '#D8B6E6') +
    radial('tmTajGlow', [
      [0, '#FFEAF6', 0.85],
      [0.45, '#FFCBE6', 0.38],
      [1, '#FFB8DC', 0],
    ]) +
    linear('tmSand', [
      [0, '#F9C0AF'],
      [1, '#E99B89'],
    ]) +
    linear('tmStone', [
      [0, '#FFF3E9'],
      [1, '#F3DCCC'],
    ]) +
    linear('tmHaze', [
      [0, '#FFFFFF', 0],
      [0.55, '#FFFFFF', 0.55],
      [1, '#FFFFFF', 0],
    ]) +
    linear('tmHazeN', [
      [0, '#D9C9F2', 0],
      [0.55, '#D9C9F2', 0.32],
      [1, '#D9C9F2', 0],
    ]) +
    radial('tmLampGlow', [
      [0, '#FFF6CF', 0.9],
      [0.45, '#FFD9A0', 0.4],
      [1, '#FFC48A', 0],
    ])
  );
}

/** Wrap defs for a sticker or badge that uses this world's gradients. */
export const tajSheet = (): string => defs(tajDefs());

/* ------------------------------------------------------------------ small helpers */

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

/** Point on a rope hung from (x0,y0) to (x1,y1) that sags `sag` at the middle; t in 0..1. */
export function ropePoint(x0: number, y0: number, x1: number, y1: number, sag: number, t: number): Pt {
  const cx = (x0 + x1) / 2;
  const cy = (y0 + y1) / 2 + sag * 2;
  const u = 1 - t;
  return [u * u * x0 + 2 * u * t * cx + t * t * x1, u * u * y0 + 2 * u * t * cy + t * t * y1];
}
const ropeD = (x0: number, y0: number, x1: number, y1: number, sag: number): string => `M${n(x0)} ${n(y0)}Q${n((x0 + x1) / 2)} ${n((y0 + y1) / 2 + sag * 2)} ${n(x1)} ${n(y1)}`;

/**
 * Pointed arch outline: straight sides from `bottom` up to the spring line, then two curves
 * meeting in a soft point at (cx, apex). Returns a closed path.
 */
export function archD(cx: number, hw: number, bottom: number, spring: number, apex: number): string {
  const rise = spring - apex;
  return (
    `M${n(cx - hw)} ${n(bottom)}V${n(spring)}` +
    `C${n(cx - hw)} ${n(spring - rise * 0.56)} ${n(cx - hw * 0.36)} ${n(apex + rise * 0.16)} ${n(cx)} ${n(apex)}` +
    `C${n(cx + hw * 0.36)} ${n(apex + rise * 0.16)} ${n(cx + hw)} ${n(spring - rise * 0.56)} ${n(cx + hw)} ${n(spring)}` +
    `V${n(bottom)}Z`
  );
}

/** Onion dome path sitting on (cx, by): base half-width hw, height h to the tip. */
function onionD(cx: number, by: number, hw: number, h: number): string {
  const side = (k: number) =>
    `C${n(cx + k * hw * 1.4)} ${n(by - h * 0.1)} ${n(cx + k * hw * 1.46)} ${n(by - h * 0.5)} ${n(cx + k * hw * 0.98)} ${n(by - h * 0.7)}` +
    `C${n(cx + k * hw * 0.64)} ${n(by - h * 0.83)} ${n(cx + k * hw * 0.14)} ${n(by - h * 0.86)} ${n(cx)} ${n(by - h)}`;
  const right =
    `C${n(cx + hw * 0.14)} ${n(by - h * 0.86)} ${n(cx + hw * 0.64)} ${n(by - h * 0.83)} ${n(cx + hw * 0.98)} ${n(by - h * 0.7)}` +
    `C${n(cx + hw * 1.46)} ${n(by - h * 0.5)} ${n(cx + hw * 1.4)} ${n(by - h * 0.1)} ${n(cx + hw)} ${n(by)}`;
  return `M${n(cx - hw)} ${n(by)}${side(-1)}${right}Z`;
}

/** A plain round finial: a short rod with two beads and a round knob, from (cx, y) up `len`. */
function finial(cx: number, y: number, len: number, color: string = T.gold): string {
  const ln = darken(color, 0.36);
  const w = Math.max(1.6, len * 0.12);
  return (
    path(`M${n(cx)} ${n(y + 2)}V${n(y - len * 0.78)}`, 'none', stroke(ln, w + 2.4)) +
    path(`M${n(cx)} ${n(y + 2)}V${n(y - len * 0.78)}`, 'none', stroke(color, w)) +
    circle(cx, y - len * 0.26, len * 0.15, color, stroke(ln, Math.max(1, len * 0.05))) +
    circle(cx, y - len * 0.54, len * 0.12, color, stroke(ln, Math.max(1, len * 0.05))) +
    circle(cx, y - len * 0.86, len * 0.14, color, stroke(ln, Math.max(1, len * 0.05)))
  );
}

/**
 * Onion dome with its round finial, sitting on (cx, by). `fill` may be a gradient url; `shade`
 * darkens the right-hand flank (light from the upper left).
 */
export function onionDome(cx: number, by: number, hw: number, h: number, o: { fill?: string; line?: string; shade?: string; finial?: string | false; sw?: number } = {}): string {
  const line = o.line ?? T.marbleLine;
  const d = onionD(cx, by, hw, h);
  let a = path(d, o.fill ?? '#FFFFFF', stroke(line, o.sw ?? Math.max(1.6, hw * 0.06)));
  if (o.shade) a += path(`M${n(cx)} ${n(by - h)}C${n(cx + hw * 0.14)} ${n(by - h * 0.86)} ${n(cx + hw * 0.64)} ${n(by - h * 0.83)} ${n(cx + hw * 0.98)} ${n(by - h * 0.7)}C${n(cx + hw * 1.46)} ${n(by - h * 0.5)} ${n(cx + hw * 1.4)} ${n(by - h * 0.1)} ${n(cx + hw)} ${n(by)}L${n(cx + hw * 0.5)} ${n(by)}C${n(cx + hw * 0.95)} ${n(by - h * 0.3)} ${n(cx + hw * 0.7)} ${n(by - h * 0.66)} ${n(cx)} ${n(by - h)}Z`, o.shade, { opacity: 0.5 });
  a += shine(cx - hw * 0.62, by - h * 0.5, hw * 0.24, h * 0.12, 20, 0.75);
  a += path(d, 'none', stroke(line, o.sw ?? Math.max(1.6, hw * 0.06)));
  if (o.finial !== false) a += finial(cx, by - h + 1, h * 0.34, o.finial ?? T.gold);
  return a;
}

/* ------------------------------------------------------------------ sky & far garden */

/** Full-picture sky gradient for the time of day. */
export function tajSky(o: { time?: Time; w?: number; h?: number } = {}): string {
  return rect(0, 0, o.w ?? 800, o.h ?? 600, 0, url(SKY[o.time ?? 'day']));
}

/** A soft horizon haze band centred on y. */
export function haze(y: number, o: { w?: number; h?: number; time?: Time; opacity?: number } = {}): string {
  return rect(-10, y - (o.h ?? 60) / 2, (o.w ?? 800) + 20, o.h ?? 60, 0, url(o.time === 'night' ? 'tmHazeN' : 'tmHaze'), { opacity: o.opacity });
}

/** Little distant birds (plain ticks) in a box. */
export function farBirds(seed: number, count: number, box: Box, color: string = P.inkSoft): string {
  const r = rng(seed + 2);
  return g(
    scatter(seed, count, box, 40)
      .map(([x, y]) => {
        const k = 0.7 + r() * 0.5;
        return path(`M${n(x - 9 * k)} ${n(y)}q${n(4.5 * k)} ${n(-5 * k)} ${n(9 * k)} 0q${n(4.5 * k)} ${n(-5 * k)} ${n(9 * k)} 0`, 'none', { ...stroke(color, 2.2), opacity: 0.7 });
      })
      .join(''),
  );
}

const TREE_TONES: Record<Time, [string, string]> = {
  dawn: ['#A9D8B4', '#C6E7C3'],
  day: ['#9ED9AC', '#C2EBC0'],
  sunset: ['#B4CDA8', '#D3DDB8'],
  night: ['#5E72B0', '#7586C2'],
};

/**
 * A soft line of round garden trees standing on y across the picture (far background),
 * with a low sandstone wall in front when `wall`.
 */
export function treeLine(y: number, o: { w?: number; time?: Time; seed?: number; height?: number; wall?: boolean; gap?: [number, number] } = {}): string {
  const w = o.w ?? 800;
  const time = o.time ?? 'day';
  const [c1, c2] = TREE_TONES[time];
  const r = rng(o.seed ?? 3);
  const k = o.height ?? 1;
  let back = '';
  let front = '';
  for (let x = -20; x < w + 30; x += 34 + r() * 18) {
    if (o.gap && x > o.gap[0] && x < o.gap[1]) continue;
    const rr = (18 + r() * 14) * k;
    back += circle(x, y - rr * 0.6 - r() * 10 * k, rr, c1);
  }
  for (let x = 0; x < w + 20; x += 40 + r() * 20) {
    if (o.gap && x > o.gap[0] - 10 && x < o.gap[1] + 10) continue;
    const rr = (14 + r() * 10) * k;
    front += circle(x, y - rr * 0.35, rr, c2);
  }
  let s = back + front;
  if (o.wall) {
    const wc = time === 'night' ? '#8A79B8' : time === 'dawn' ? '#F3BCB0' : '#F2B4A4';
    const wl = darken(wc, 0.3);
    const segs: Array<[number, number]> = o.gap ? [[-10, o.gap[0]], [o.gap[1], w + 10]] : [[-10, w + 10]];
    for (const [x0, x1] of segs) {
      if (x1 - x0 < 4) continue;
      s += rect(x0, y - 14 * k, x1 - x0, 16 * k, 2, wc, stroke(wl, 2));
      let crest = '';
      for (let x = x0 + 6; x < x1 - 4; x += 14) crest += `M${n(x)} ${n(y - 14 * k)}v${n(-5 * k)}h8v${n(5 * k)}`;
      s += path(crest, wc, stroke(wl, 1.6));
    }
  }
  return s;
}

/* ------------------------------------------------------------------ ground */

/** Garden lawn from a gently wavy top edge around y down to the bottom, with tufts and dot flowers. */
export function lawn(y: number, o: { w?: number; h?: number; time?: Time; seed?: number; wave?: number; tufts?: number; flowers?: number; flowerColors?: string[] } = {}): string {
  const w = o.w ?? 800;
  const h = o.h ?? 600;
  const time = o.time ?? 'day';
  const seed = o.seed ?? 6;
  const edge = wavyEdge(-10, w + 10, y, o.wave ?? 4, seed, Math.max(4, Math.round(w / 160)));
  let s = path(`${edge}V${h + 10}H-10Z`, url(LAWN[time]));
  s += path(edge, 'none', { ...stroke(time === 'night' ? '#A3AEE0' : '#EAF8D8', 3), opacity: 0.9 });
  const r = rng(seed + 4);
  const tuftC = time === 'night' ? '#4F5C9E' : time === 'sunset' ? '#86AE7E' : T.grassDeep;
  for (let i = 0; i < (o.tufts ?? Math.round(w / 50)); i++) {
    const x = 10 + r() * (w - 20);
    const yy = y + 20 + r() * Math.max(10, h - y - 30);
    const k = 0.6 + ((yy - y) / Math.max(1, h - y)) * 0.7;
    s += path(`M${n(x - 6 * k)} ${n(yy)}l${n(-3 * k)} ${n(-9 * k)}M${n(x)} ${n(yy)}l0 ${n(-12 * k)}M${n(x + 6 * k)} ${n(yy)}l${n(3 * k)} ${n(-9 * k)}`, 'none', { ...stroke(tuftC, 2.6 * k), opacity: 0.55 });
  }
  const cols = o.flowerColors ?? ['#FFFFFF', '#FFC4D8', '#FFE38A'];
  for (let i = 0; i < (o.flowers ?? Math.round(w / 70)); i++) {
    const x = 10 + r() * (w - 20);
    const yy = y + 16 + r() * Math.max(10, h - y - 26);
    const k = 0.7 + ((yy - y) / Math.max(1, h - y)) * 0.6;
    const c = cols[i % cols.length];
    for (let p = 0; p < 4; p++) {
      const [px, py] = polar(x, yy, 3 * k, p * 90 + 45);
      s += circle(px, py, 2.4 * k, c, { opacity: time === 'night' ? 0.55 : 0.95 });
    }
    s += circle(x, yy, 1.6 * k, '#FFD66B', { opacity: time === 'night' ? 0.55 : 1 });
  }
  return s;
}

/** A flat stone walkway (any four-cornered patch, e.g. in perspective) with soft joint lines. */
export function walkway(pts: readonly Pt[], o: { time?: Time; joints?: number; color?: string } = {}): string {
  const night = o.time === 'night';
  const c = o.color ?? (night ? '#B7A8DA' : T.walk);
  const ln = night ? '#8676B4' : T.walkLine;
  const [p0, p1, p2, p3] = pts;
  let s = path(`M${pts.map(([x, y]) => `${n(x)} ${n(y)}`).join('L')}Z`, c, stroke(ln, 2.4));
  const k = o.joints ?? 6;
  let d = '';
  for (let i = 1; i < k; i++) {
    const t = (i / k) ** 1.6;
    d += `M${n(p0[0] + (p3[0] - p0[0]) * t)} ${n(p0[1] + (p3[1] - p0[1]) * t)}L${n(p1[0] + (p2[0] - p1[0]) * t)} ${n(p1[1] + (p2[1] - p1[1]) * t)}`;
  }
  s += path(d, 'none', { ...stroke(ln, 1.6), opacity: 0.45 });
  return s;
}

/* ------------------------------------------------------------------ the landmark */

export interface MinaretOpts {
  time?: Time;
  /** Balcony rings (1–4). Default 3. */
  rings?: number;
  /** Colour of the thin bands between the balconies. */
  band?: string;
  /** Little lit windows (night). */
  lit?: boolean;
  /** Finial colour. */
  finial?: string;
  /** Plain flat colour instead of the marble gradient. */
  fill?: string;
}

/** Scene centres of a minaret's balconies (bottom first), for `minaret(x, base, h, { rings })`. */
export function minaretRingPoints(x: number, base: number, h: number, rings = 3): Pt[] {
  const k = h / 260;
  const r = Math.max(1, Math.min(4, rings));
  return range(r).map((i) => [n(x), n(base - 14 * k - (172 * k * (i + 1)) / r)] as Pt);
}

/** A slim tapering minaret on (x, base), `h` tall to the finial tip, with balcony rings and a domed kiosk on top. */
export function minaret(x: number, base: number, h: number, o: MinaretOpts = {}): string {
  const time = o.time ?? 'day';
  const M = MARBLE[time];
  const k = h / 260;
  const fill = o.fill ?? url(M.grad);
  const L = M.line;
  const rings = Math.max(1, Math.min(4, o.rings ?? 3));
  let a = vshadow(0, 0, 24 * k, 4 * k, 0.12);
  // octagonal foot
  a += rect(-19 * k, -15 * k, 38 * k, 15 * k, 2, fill, stroke(L, 2.4));
  a += path(`M${n(-10 * k)} ${n(-15 * k)}V0M${n(10 * k)} ${n(-15 * k)}V0`, 'none', { ...stroke(L, 1.4), opacity: 0.45 });
  // shaft
  const top = -186 * k;
  const shaft = `M${n(-13 * k)} ${n(-15 * k)}L${n(-10 * k)} ${n(top)}H${n(10 * k)}L${n(13 * k)} ${n(-15 * k)}Z`;
  a += path(shaft, fill, stroke(L, 2.4));
  a += path(`M${n(4 * k)} ${n(-15 * k)}L${n(3 * k)} ${n(top)}H${n(10 * k)}L${n(13 * k)} ${n(-15 * k)}Z`, M.shade, { opacity: 0.55 });
  let bands = '';
  for (let yy = -38 * k; yy > top + 10 * k; yy -= 22 * k) {
    const hw = 13 * k - ((-15 * k - yy) / (top + 15 * k)) * -3 * k;
    bands += `M${n(-hw + 1)} ${n(yy)}H${n(hw - 1)}`;
  }
  a += path(bands, 'none', { ...stroke(o.band ?? M.shade, 1.6), opacity: 0.9 });
  a += path(`M${n(-7 * k)} ${n(-20 * k)}L${n(-5.5 * k)} ${n(top + 6 * k)}`, 'none', { ...stroke('#FFFFFF', 2.2 * k), opacity: 0.6 });
  if (o.lit) for (const fy of [0.3, 0.62]) a += rect(-3 * k, -15 * k + (top + 15 * k) * fy, 6 * k, 9 * k, 3 * k, '#FFE7A0', stroke(L, 1.2));
  // balconies
  for (let i = 0; i < rings; i++) {
    const yy = -15 * k + ((top + 15 * k) * (i + 1)) / rings;
    a += path(`M${n(-14 * k)} ${n(yy + 1)}L${n(-11 * k)} ${n(yy + 7 * k)}H${n(11 * k)}L${n(14 * k)} ${n(yy + 1)}Z`, M.shade, stroke(L, 1.8));
    a += rect(-17 * k, yy - 6 * k, 34 * k, 7 * k, 2 * k, fill, stroke(L, 2));
  }
  // the kiosk on top: pillars, eave, little onion dome
  a += rect(-11 * k, top - 22 * k, 22 * k, 22 * k, 1, fill, stroke(L, 2));
  a += path(archD(-4.6 * k, 3.4 * k, top, top - 12 * k, top - 18 * k) + archD(4.6 * k, 3.4 * k, top, top - 12 * k, top - 18 * k), M.recess, stroke(L, 1.4));
  a += rect(-15 * k, top - 26 * k, 30 * k, 5 * k, 2 * k, fill, stroke(L, 2));
  a += onionDome(0, top - 26 * k, 10 * k, 30 * k, { fill: url(M.dome), line: L, shade: M.shade, finial: o.finial, sw: 2 });
  return place(a, x, base, 1);
}

/** A little domed roof kiosk (chhatri) on (cx, base) in local coordinates, `k` ≈ 1 → 46 wide × 80 tall. */
function roofKiosk(cx: number, base: number, k: number, M: (typeof MARBLE)[Time], fin?: string): string {
  const fill = url(M.grad);
  const L = M.line;
  let a = rect(cx - 22 * k, base - 6 * k, 44 * k, 6 * k, 2, fill, stroke(L, 2));
  a += rect(cx - 18 * k, base - 30 * k, 36 * k, 24 * k, 1, fill, stroke(L, 2));
  a += path(archD(cx - 8.5 * k, 5 * k, base - 6 * k, base - 18 * k, base - 25 * k) + archD(cx + 8.5 * k, 5 * k, base - 6 * k, base - 18 * k, base - 25 * k), M.recess, stroke(L, 1.6));
  a += path(`M${n(cx - 24 * k)} ${n(base - 30 * k)}H${n(cx + 24 * k)}L${n(cx + 20 * k)} ${n(base - 36 * k)}H${n(cx - 20 * k)}Z`, fill, stroke(L, 2));
  a += onionDome(cx, base - 36 * k, 14 * k, 38 * k, { fill: url(M.dome), line: L, shade: M.shade, finial: fin, sw: 2 });
  return a;
}

export interface TajOpts {
  time?: Time;
  /** Flat dome colour (e.g. a rosy glow at night) instead of the marble gradient. */
  dome?: string;
  /** Soft halo behind the building (night glow). */
  glow?: boolean;
  /** Inlay colour of the frames around the big arch. */
  inlay?: string;
  /** Colour inside the big central arch. */
  arch?: string;
  /** Door colour. */
  door?: string;
  /** Finial colour. */
  finial?: string;
  /** Warm light in the doorway and windows. */
  lit?: boolean;
  /** Little domed kiosks on the roof (0–4, front pair first). Default 4. */
  kiosks?: number;
  /** Minarets: 4 (default), 2 (front pair only) or 0. */
  minarets?: 0 | 2 | 4;
  /** Balcony rings on each minaret. */
  minaretRings?: number;
  /** Flower dots inlaid along the big arch frame (colour) or false. */
  flowers?: string | false;
}

/** Scene point of the dome's belly centre and the finial tip for `tajMahal(x, base, s)` (hit areas). */
export function tajDomeCenter(x: number, base: number, s: number): Pt {
  return [n(x), n(base - 318 * s)];
}

/**
 * The Taj Mahal on (x, base): marble plinth, the main hall with its big pointed arch and stacked
 * niches, roof kiosks, the drum and big onion dome with a plain round finial, and four slim
 * minarets on the plinth corners. ≈ 520 wide × 445 tall at s = 1 (the hall alone ≈ 270 wide).
 */
export function tajMahal(x: number, base: number, s: number, o: TajOpts = {}): string {
  const time = o.time ?? 'day';
  const M = MARBLE[time];
  const fill = url(M.grad);
  const L = M.line;
  const inlay = o.inlay ?? (time === 'night' ? '#E9A6CF' : T.inlay);
  const rc = o.arch ?? M.recess;
  const lit = !!o.lit;
  const mins = o.minarets ?? 4;
  const rings = o.minaretRings ?? 3;
  let a = '';
  if (o.glow) a += circle(0, -230, 330, url('tmTajGlow'));
  // back minarets stand further back on the plinth (higher base, a little smaller)
  if (mins === 4) for (const sx of [-1, 1]) a += minaret(sx * 182, -52, 236, { time, rings, lit, finial: o.finial });
  // plinth with a row of little blind arches
  a += rect(-252, -40, 504, 40, 4, fill, stroke(L, 3));
  a += rect(-252, -40, 504, 8, 3, M.shade, { opacity: 0.6 });
  let pa = '';
  for (let i = 0; i < 16; i++) {
    const cx = -232 + i * 30.9;
    pa += archD(cx, 9, -4, -18, -26);
  }
  a += path(pa, M.recess, stroke(L, 1.6));
  a += path('M-250 -40H250', 'none', stroke(L, 3));
  // back kiosks peek out behind the drum
  const kk = Math.max(0, Math.min(4, o.kiosks ?? 4));
  if (kk > 2) a += roofKiosk(-88, -224, 0.8, M, o.finial);
  if (kk > 3) a += roofKiosk(88, -224, 0.8, M, o.finial);
  // drum + main dome
  a += rect(-70, -258, 140, 50, 6, fill, stroke(L, 3));
  a += rect(20, -256, 48, 46, 4, M.shade, { opacity: 0.5 });
  a += path('M-66 -236H66', 'none', { ...stroke(M.shade, 3), opacity: 0.9 });
  a += rect(-78, -266, 156, 10, 5, fill, stroke(L, 3));
  a += onionDome(0, -266, 74, 156, { fill: o.dome ?? url(M.dome), line: L, shade: M.shade, finial: o.finial, sw: 3.2 });
  // main hall: central face plus chamfered corners
  a += rect(-132, -214, 264, 176, 3, fill, stroke(L, 3));
  a += rect(100, -214, 32, 176, 2, M.shade, { opacity: 0.55 });
  a += rect(-132, -214, 32, 176, 2, M.shade, { opacity: 0.28 });
  a += path('M-100 -214V-38M100 -214V-38', 'none', stroke(L, 2.4));
  // parapet
  a += rect(-136, -222, 272, 10, 3, fill, stroke(L, 2.6));
  // stacked niches on the side bays and corners
  let niches = '';
  for (const sx of [-1, 1]) {
    niches += archD(sx * 71, 21, -46, -100, -122) + archD(sx * 71, 21, -132, -176, -198);
    niches += archD(sx * 116, 11, -48, -100, -114) + archD(sx * 116, 11, -132, -170, -184);
  }
  a += path(niches, M.recess, stroke(L, 2));
  let inner = '';
  for (const sx of [-1, 1]) inner += archD(sx * 71, 13, -46, -96, -110) + archD(sx * 71, 13, -132, -172, -186);
  a += path(inner, M.shade, { opacity: 0.6 });
  if (lit) for (const sx of [-1, 1]) a += path(archD(sx * 71, 9, -46, -84, -96), '#FFE6A6', stroke(L, 1.4));
  // the big central arch (pishtaq) with inlay frame
  a += rect(-46, -232, 92, 194, 3, fill, stroke(L, 3));
  a += rect(-38, -224, 76, 178, 2, 'none', stroke(inlay, 3));
  a += path(archD(0, 30, -38, -150, -200), rc, stroke(L, 2.6));
  a += path(archD(0, 30, -38, -150, -200), 'none', { ...stroke(inlay, 2), opacity: 0.8, transform: 'translate(0 0) scale(1.16 1.03)' });
  a += path('M-30 -150C-30 -178 -12 -190 0 -196V-38H-30Z', M.shade, { opacity: 0.45 });
  // jali window and door inside the arch
  a += path(archD(0, 13, -112, -132, -146), lit ? '#FFE9AE' : '#FFFFFF', stroke(L, 2));
  a += path('M-13 -118H13M-13 -126H13M-6 -112V-142M0 -112V-146M6 -112V-142', 'none', { ...stroke(L, 1.2), opacity: 0.55 });
  const door = o.door ?? (lit ? '#FFDB8E' : '#E7D9F7');
  if (lit) a += circle(0, -64, 34, url('tmLampGlow'));
  a += path(archD(0, 15, -38, -78, -98), door, stroke(L, 2.4));
  a += path('M0 -38V-94', 'none', { ...stroke(darken(door, 0.28), 1.6), opacity: 0.6 });
  if (o.flowers) {
    for (const [fx, fy] of [
      [-42, -210],
      [-42, -170],
      [-42, -130],
      [-42, -90],
      [42, -210],
      [42, -170],
      [42, -130],
      [42, -90],
      [-20, -228],
      [0, -228],
      [20, -228],
    ] as const)
      a += circle(fx, fy, 3.4, o.flowers, stroke(darken(o.flowers, 0.3), 1.2));
  }
  a += path('M-128 -206H-104M-128 -46H-104', 'none', { ...stroke('#FFFFFF', 2.4), opacity: 0.6 });
  // front roof kiosks
  if (kk > 0) a += roofKiosk(-112, -222, 1, M, o.finial);
  if (kk > 1) a += roofKiosk(112, -222, 1, M, o.finial);
  // front minarets on the plinth corners
  if (mins > 0) for (const sx of [-1, 1]) a += minaret(sx * 236, -36, 262, { time, rings, lit, finial: o.finial });
  return place(a, x, base, s);
}

/**
 * A flat pale silhouette of the Taj Mahal on (x, base) (same scale as `tajMahal`): used for
 * reflections in the pool and for far-away views. One colour, a handful of shapes.
 */
export function tajSilhouette(x: number, base: number, s: number, color: string, o: { minarets?: boolean; opacity?: number } = {}): string {
  let d = 'M-252 0V-40H252V0Z';
  d += 'M-132 -40V-222H132V-40Z';
  d += 'M-46 -222V-232H46V-222Z';
  d += 'M-70 -222V-266H70V-222Z';
  d += onionD(0, -266, 74, 156);
  d += onionD(-112, -258, 14, 38) + onionD(112, -258, 14, 38);
  d += 'M-2 -420V-470H2V-420Z';
  if (o.minarets !== false)
    for (const [mx, mb, mh] of [
      [-236, -36, 262],
      [236, -36, 262],
    ] as const) {
      const k = mh / 260;
      d += `M${n(mx - 13 * k)} ${mb}L${n(mx - 10 * k)} ${n(mb - 212 * k)}H${n(mx + 10 * k)}L${n(mx + 13 * k)} ${mb}Z`;
      d += onionD(mx, mb - 212 * k, 10 * k, 30 * k);
    }
  return place(path(d, color, { opacity: o.opacity }), x, base, s);
}

/**
 * The Taj's upside-down reflection for water whose far edge is at `base`: a `tajSilhouette`
 * mirrored about `base` and squashed by `squash` (pool perspective). Pass it as a pool's `reflection`.
 */
export function tajReflection(x: number, base: number, s: number, color: string, o: { opacity?: number; squash?: number; minarets?: boolean } = {}): string {
  const k = o.squash ?? 0.66;
  return g(tajSilhouette(x, base, s, color, { opacity: o.opacity, minarets: o.minarets }), { transform: `matrix(1 0 0 ${-k} 0 ${n(base * (1 + k))})` });
}

/* ------------------------------------------------------------------ reflecting pool & fountains */

export interface PoolOpts {
  time?: Time;
  /** Half-widths of the water at the far (top) and near (bottom) ends. */
  wTop?: number;
  wBot?: number;
  /** Width of the marble rim at the near end (scaled down towards the far end). */
  rim?: number;
  /** Markup drawn inside the water, clipped to it (e.g. a mirrored `tajSilhouette`). */
  reflection?: string;
  /** Clip-path id (must be unique in the picture). */
  id?: string;
  seed?: number;
}

/** Scene point on the pool's centre line at t (0 = far end, 1 = near end) and the perspective scale there. */
export function poolPoint(cx: number, top: number, bottom: number, t: number, o: Pick<PoolOpts, 'wTop' | 'wBot'> = {}): [number, number, number] {
  const wTop = o.wTop ?? 20;
  const wBot = o.wBot ?? 110;
  const tt = Math.max(0, Math.min(1, t));
  return [n(cx), n(top + (bottom - top) * tt), n((wTop + (wBot - wTop) * tt) / wBot)];
}

/** The long reflecting pool running from the far end (top) towards the viewer (bottom), in perspective. */
export function reflectingPool(cx: number, top: number, bottom: number, o: PoolOpts = {}): string {
  const time = o.time ?? 'day';
  const wTop = o.wTop ?? 20;
  const wBot = o.wBot ?? 110;
  const rim = o.rim ?? 16;
  const rt = (rim * wTop) / wBot;
  const night = time === 'night';
  const rimC = night ? '#E6D3F2' : '#FFFDFB';
  const rimL = night ? '#8F7BBE' : T.marbleLine;
  const id = o.id ?? 'tmPool';
  const water = `M${n(cx - wTop)} ${n(top)}H${n(cx + wTop)}L${n(cx + wBot)} ${n(bottom)}H${n(cx - wBot)}Z`;
  let s = path(`M${n(cx - wTop - rt)} ${n(top - rt * 0.6)}H${n(cx + wTop + rt)}L${n(cx + wBot + rim)} ${n(bottom)}H${n(cx - wBot - rim)}Z`, rimC, stroke(rimL, 2.4));
  s += path(`M${n(cx + wTop)} ${n(top)}L${n(cx + wBot)} ${n(bottom)}H${n(cx + wBot + rim)}L${n(cx + wTop + rt)} ${n(top - rt * 0.6)}Z`, rimL, { opacity: 0.16 });
  s += path(water, url(POOL[time]), stroke(night ? '#6E62A8' : T.waterLine, 2.2));
  if (o.reflection) s += `<clipPath id="${id}"><path d="${water}"/></clipPath>` + g(o.reflection, { 'clip-path': url(id) });
  // soft sky glints on the water
  const r = rng(o.seed ?? 4);
  let gl = '';
  for (let i = 0; i < 9; i++) {
    const t = (i + 0.5) / 9;
    const y = top + (bottom - top) * t;
    const hw = wTop + (wBot - wTop) * t;
    const side = i % 2 ? 1 : -1;
    const x0 = cx + side * hw * (0.3 + r() * 0.35);
    const len = hw * (0.18 + r() * 0.16);
    gl += `M${n(x0 - len)} ${n(y)}q${n(len / 2)} ${n(-3 - t * 3)} ${n(len)} 0t${n(len)} 0`;
  }
  s += path(gl, 'none', { ...stroke(night ? '#CFC6F4' : '#FFFFFF', 2.4), opacity: 0.75 });
  s += path(`M${n(cx - wTop + 2)} ${n(top + 3)}L${n(cx - wBot + 8)} ${n(bottom)}`, 'none', { ...stroke('#FFFFFF', 3), opacity: 0.35 });
  return s;
}

/** Little lotus-shaped stone fountain nozzle with an optional jet of water, on the water at (x, y). ≈ 90 tall at s = 1. */
export function fountain(x: number, y: number, s = 1, o: { on?: boolean; h?: number; time?: Time } = {}): string {
  const night = o.time === 'night';
  const jet = night ? '#EAF2FF' : '#FFFFFF';
  const jl = night ? '#9FA8E6' : '#9AD7EA';
  const h = o.h ?? 78;
  let a = ellipse(0, 2, 16, 5, '#FFFFFF', { opacity: 0.55 });
  a += path('M-11 0C-12 -6 -6 -9 0 -9C6 -9 12 -6 11 0Z', night ? '#E6D3F2' : '#FFFDFB', stroke(T.marbleLine, 2));
  a += path('M-5 -8Q0 -14 5 -8', 'none', stroke(T.marbleLine, 1.6));
  if (o.on !== false) {
    a += ellipse(0, 1, 26, 7, 'none', { ...stroke(jl, 2.2), opacity: 0.9 });
    const top = -h;
    const d = `M-5 -9C-6 ${n(top * 0.5)} -3 ${n(top * 0.9)} 0 ${n(top)}C3 ${n(top * 0.9)} 6 ${n(top * 0.5)} 5 -9Z`;
    a += path(d, jet, stroke(jl, 2));
    // spray falling both ways
    const fall = `M0 ${n(top + 2)}C-14 ${n(top - 8)} -26 ${n(top + 10)} -28 ${n(top * 0.42)}M0 ${n(top + 2)}C14 ${n(top - 8)} 26 ${n(top + 10)} 28 ${n(top * 0.42)}`;
    a += path(fall, 'none', stroke(jl, 8)) + path(fall, 'none', stroke(jet, 4.4));
    for (const [dx, dy, r] of [
      [-30, 0.34, 2.8],
      [30, 0.34, 2.8],
      [-24, 0.22, 2.2],
      [24, 0.22, 2.2],
      [-34, 0.18, 2],
      [34, 0.18, 2],
    ] as const)
      a += circle(dx, top * dy, r * 1.3, jet, stroke(jl, 1.3));
    a += circle(0, top - 3, 5.4, jet, stroke(jl, 1.5));
  }
  return place(a, x, y, s);
}

/* ------------------------------------------------------------------ garden plants */

/** Slim cypress tree on (x, base) (a soft flame shape). ≈ 50 wide × 160 tall at s = 1. */
export function cypress(x: number, base: number, s = 1, o: { color?: string; time?: Time; shadow?: boolean; tall?: number } = {}): string {
  const night = o.time === 'night';
  const color = o.color ?? (night ? '#5E86B6' : o.time === 'sunset' ? '#8DBF96' : T.cypress);
  const ln = darken(color, 0.42);
  const h = 160 * (o.tall ?? 1);
  let a = o.shadow === false ? '' : vshadow(0, 0, 26, 5, 0.18);
  a += path('M-4 0V-16M4 0V-16', 'none', stroke(night ? '#6A5A8E' : '#A9786A', 5));
  const d = `M0 ${n(-h)}C10 ${n(-h * 0.84)} 25 ${n(-h * 0.55)} 24 ${n(-h * 0.3)}C23 ${n(-h * 0.14)} 14 -12 0 -12C-14 -12 -23 ${n(-h * 0.14)} -24 ${n(-h * 0.3)}C-25 ${n(-h * 0.55)} -10 ${n(-h * 0.84)} 0 ${n(-h)}Z`;
  a += path(d, color, stroke(ln, 3));
  a += path(`M2 ${n(-h + 8)}C10 ${n(-h * 0.8)} 22 ${n(-h * 0.55)} 21 ${n(-h * 0.3)}C20 ${n(-h * 0.16)} 12 -14 2 -14Z`, darken(color, 0.12), { opacity: 0.6 });
  let ticks = '';
  for (let i = 1; i < 6; i++) {
    const yy = -h * (0.18 + i * 0.12);
    const hw = 20 * Math.sin(Math.min(1, (i * 0.12 + 0.16) * 1.6) * Math.PI * 0.62);
    ticks += `M${n(-hw * 0.6)} ${n(yy)}q${n(hw * 0.3)} -5 ${n(hw * 0.6)} 0`;
  }
  a += path(ticks, 'none', { ...stroke(lighten(color, 0.4), 2.2), opacity: 0.8 });
  a += shine(-9, -h * 0.62, 4, h * 0.12, 8, 0.4);
  return place(a, x, base, s);
}

/** Flower slots in a `flowerBed` (fractions of half-width / half-height), in the order they are added. */
const BED_SLOTS: Pt[] = [
  [-0.6, -0.1],
  [0, -0.2],
  [0.6, -0.1],
  [-0.3, 0.3],
  [0.3, 0.3],
  [-0.82, 0.3],
  [0.82, 0.3],
  [-0.3, -0.48],
  [0.3, -0.48],
];

/** Scene centres of the first `count` flowers of `flowerBed(x, y, w, h)`. */
export function flowerBedPoints(x: number, y: number, w: number, h: number, count: number): Pt[] {
  return BED_SLOTS.slice(0, Math.max(0, Math.min(BED_SLOTS.length, count))).map(([fx, fy]) => [n(x + (fx * w) / 2), n(y + (fy * h) / 2)] as Pt);
}

/** Round little garden bloom centred on (x, y): five round petals and a golden middle. */
export function bloom(x: number, y: number, r: number, color: string): string {
  const ln = darken(color === '#FFFFFF' ? '#F2C8DA' : color, 0.3);
  let back = '';
  let front = '';
  for (let p = 0; p < 5; p++) {
    const [px, py] = polar(x, y, r * 0.6, p * 72 - 90);
    back += circle(px, py, r * 0.56, ln);
    front += circle(px, py, r * 0.46, color);
  }
  return back + front + circle(x, y, r * 0.34, '#FFE38A', stroke('#E2A23A', Math.max(0.8, r * 0.1)));
}

/** A raised garden flower bed centred on (x, y), `w` × `h` (an oval in perspective), hedge rim and blooms. */
export function flowerBed(x: number, y: number, w: number, h: number, o: { flower?: string; flower2?: string; flowers?: number; time?: Time; r?: number } = {}): string {
  const night = o.time === 'night';
  const hedge = night ? '#6A86B8' : T.hedge;
  const hl = darken(hedge, 0.42);
  const soil = night ? '#7C6CA8' : '#D9B796';
  let s = ellipse(x, y + h * 0.18, w / 2 + 6, h / 2 + 6, '#6F64B0', { opacity: 0.14 });
  s += ellipse(x, y + 4, w / 2, h / 2, darken(hedge, 0.14), stroke(hl, 2.6));
  s += ellipse(x, y, w / 2, h / 2, hedge, stroke(hl, 2.6));
  s += ellipse(x, y - 1, w / 2 - 8, h / 2 - 6, soil);
  s += ellipse(x - w * 0.2, y - h * 0.28, w * 0.18, h * 0.1, '#FFFFFF', { opacity: 0.4 });
  const fc = o.flower ?? T.flowers[0];
  const fc2 = o.flower2 ?? fc;
  const r = o.r ?? Math.max(5, Math.min(12, h * 0.2));
  flowerBedPoints(x, y, w - 16, h - 10, o.flowers ?? 7).forEach(([fx, fy], i) => {
    s += path(`M${n(fx)} ${n(fy + r * 0.4)}l${n(-r * 0.5)} ${n(r * 0.5)}M${n(fx)} ${n(fy + r * 0.4)}l${n(r * 0.5)} ${n(r * 0.5)}`, 'none', stroke(T.leafLine, 1.8));
    s += bloom(fx, fy, r, i % 2 ? fc2 : fc);
  });
  return s;
}

/** Low clipped hedge from x0 to x1 standing on `base`, `h` tall. */
export function hedge(x0: number, x1: number, base: number, h = 22, o: { time?: Time; color?: string } = {}): string {
  const color = o.color ?? (o.time === 'night' ? '#6A86B8' : T.hedge);
  const ln = darken(color, 0.42);
  const d = `M${n(x0)} ${n(base)}V${n(base - h + 6)}Q${n(x0)} ${n(base - h)} ${n(x0 + 6)} ${n(base - h)}H${n(x1 - 6)}Q${n(x1)} ${n(base - h)} ${n(x1)} ${n(base - h + 6)}V${n(base)}Z`;
  let s = vshadow((x0 + x1) / 2, base, (x1 - x0) / 2 + 6, 4, 0.16) + path(d, color, stroke(ln, 2.6));
  s += path(`M${n(x0 + 6)} ${n(base - h + 5)}H${n(x1 - 6)}`, 'none', { ...stroke(lighten(color, 0.4), 3), opacity: 0.8 });
  return s;
}

/** Marble planter urn on (x, base) with a round flowering shrub. ≈ 60 wide × 90 tall at s = 1. */
export function planter(x: number, base: number, s = 1, o: { flower?: string; time?: Time; flowers?: number } = {}): string {
  const M = MARBLE[o.time ?? 'day'];
  const fc = o.flower ?? T.flowers[0];
  let a = vshadow(0, 0, 26, 4, 0.16);
  a += path('M-18 0L-14 -10H14L18 0Z', url(M.grad), stroke(M.line, 2.2));
  a += path('M-24 -36C-24 -18 -14 -10 0 -10C14 -10 24 -18 24 -36Z', url(M.grad), stroke(M.line, 2.4));
  a += rect(-27, -42, 54, 7, 3.5, url(M.grad), stroke(M.line, 2.2));
  a += path('M-14 -26q7 6 14 0t14 0', 'none', { ...stroke(T.inlay, 2.2) });
  a += puff(
    [
      [-14, -54, 15],
      [6, -64, 18],
      [18, -50, 13],
      [-2, -48, 14],
    ],
    T.hedge,
    darken(T.hedge, 0.42),
    2.6,
  );
  [
    [-12, -58],
    [6, -70],
    [16, -52],
    [-2, -50],
    [-20, -48],
  ]
    .slice(0, o.flowers ?? 4)
    .forEach(([fx, fy]) => (a += bloom(fx, fy, 5.5, fc)));
  return place(a, x, base, s);
}

/* ------------------------------------------------------------------ the red sandstone gateway */

/** The great red sandstone gateway on (x, base): a tall arch, little kiosks on top. ≈ 300 wide × 250 tall at s = 1. */
export function greatGate(x: number, base: number, s: number, o: { time?: Time; kiosks?: number; arch?: string } = {}): string {
  const night = o.time === 'night';
  const fill = night ? '#B58AB4' : url('tmSand');
  const sl = night ? '#7A5E92' : T.sandLine;
  const inlay = night ? '#F2D9F0' : '#FFF3E8';
  let a = vshadow(0, 0, 160, 8, 0.16);
  a += rect(-140, -180, 280, 180, 3, fill, stroke(sl, 3));
  a += rect(96, -180, 44, 180, 2, P.ink, { opacity: 0.07 });
  a += rect(-58, -200, 116, 200, 3, fill, stroke(sl, 3));
  a += rect(-50, -192, 100, 192, 2, 'none', stroke(inlay, 3));
  a += path(archD(0, 38, 0, -110, -170), o.arch ?? (night ? '#E7C7E6' : '#FBE4DA'), stroke(sl, 2.6));
  a += path(archD(0, 20, 0, -58, -86), night ? '#FFE3A8' : '#F4C7B8', stroke(sl, 2.2));
  let nd = '';
  for (const sx of [-1, 1]) nd += archD(sx * 98, 22, -14, -66, -88) + archD(sx * 98, 22, -102, -146, -166);
  a += path(nd, night ? '#C9A4CC' : '#F8D2C4', stroke(sl, 2.2));
  a += path(`M-140 -180H140`, 'none', stroke(inlay, 3));
  // little kiosk tops along the parapet
  const k = Math.max(0, Math.min(11, o.kiosks ?? 9));
  for (let i = 0; i < k; i++) {
    const kx = -112 + (224 * i) / Math.max(1, k - 1);
    const by = Math.abs(kx) < 58 ? -200 : -180;
    a += onionDome(kx, by, 8, 22, { fill: '#FFFDFB', line: sl, finial: T.gold, sw: 1.8 });
  }
  for (const sx of [-1, 1]) a += rect(sx * 140 - 9, -214, 18, 214, 4, fill, stroke(sl, 2.6)) + onionDome(sx * 140, -214, 11, 30, { fill: '#FFFDFB', line: sl, finial: T.gold, sw: 2 });
  return place(a, x, base, s);
}

/* ------------------------------------------------------------------ pavilion */

/**
 * An open garden pavilion (chhatri) on (x, base): a little platform, four slim pillars with
 * arches, a wide eave and an onion dome. ≈ 170 wide × 250 tall at s = 1.
 */
export function pavilion(x: number, base: number, s: number, o: { time?: Time; dome?: string; arch?: string; garland?: string | false; flip?: boolean } = {}): string {
  const time = o.time ?? 'day';
  const M = MARBLE[time];
  const fill = url(M.grad);
  const L = M.line;
  let a = vshadow(0, 0, 92, 8, 0.16);
  a += rect(-84, -18, 168, 18, 4, fill, stroke(L, 2.6));
  a += rect(-84, -18, 168, 6, 3, M.shade, { opacity: 0.55 });
  a += rect(-90, -26, 180, 9, 4, fill, stroke(L, 2.6));
  // back pillars (paler) then the arch openings
  for (const px of [-40, 40]) a += rect(px - 5, -132, 10, 106, 3, M.shade, stroke(L, 2));
  for (const px of [-72, 72]) a += rect(px - 7, -136, 14, 110, 3, fill, stroke(L, 2.4));
  a += path(`M-65 -136H65V-112C40 -112 30 -128 0 -132C-30 -128 -40 -112 -65 -112Z`, fill, stroke(L, 2.2));
  a += path('M-60 -118C-36 -118 -24 -126 0 -128C24 -126 36 -118 60 -118', 'none', { ...stroke(o.arch ?? T.inlay, 2.6) });
  // eave + dome
  a += path('M-96 -136H96L84 -150H-84Z', fill, stroke(L, 2.6));
  a += rect(-70, -164, 140, 15, 4, fill, stroke(L, 2.6));
  a += path('M-62 -158h124', 'none', { ...stroke(o.arch ?? T.inlay, 2.4), 'stroke-dasharray': '6 6' });
  a += onionDome(0, -164, 56, 92, { fill: o.dome ?? url(M.dome), line: L, shade: M.shade, sw: 2.6 });
  for (const sx of [-1, 1]) a += onionDome(sx * 82, -150, 9, 24, { fill: url(M.dome), line: L, sw: 1.8 });
  if (o.garland) a += garlandSwag(-80, -134, 80, -134, 10, { colors: [o.garland, T.marigoldYellow], s: 0.8 });
  return place(a, x, base, s, !!o.flip);
}

/**
 * A low marble balustrade with its top rail at y from x0 to x1: little vase-shaped balusters
 * and square posts with tiny domed caps at the `posts` x positions. ≈ 46 tall.
 */
export function balustrade(x0: number, x1: number, y: number, posts: readonly number[], o: { time?: Time } = {}): string {
  const M = MARBLE[o.time ?? 'day'];
  const fill = url(M.grad);
  const L = M.line;
  let a = rect(x0, y + 28, x1 - x0, 9, 2, fill, stroke(L, 2.2));
  let bal = '';
  for (let x = x0 + 9; x < x1 - 4; x += 15) bal += `M${n(x - 3)} ${n(y + 28)}C${n(x - 7)} ${n(y + 21)} ${n(x - 2)} ${n(y + 16)} ${n(x - 3)} ${n(y + 8)}H${n(x + 3)}C${n(x + 2)} ${n(y + 16)} ${n(x + 7)} ${n(y + 21)} ${n(x + 3)} ${n(y + 28)}Z`;
  a += path(bal, fill, stroke(L, 1.6));
  a += rect(x0, y, x1 - x0, 9, 3, fill, stroke(L, 2.4));
  a += path(`M${n(x0 + 4)} ${n(y + 3)}H${n(x1 - 4)}`, 'none', { ...stroke('#FFFFFF', 2), opacity: 0.7 });
  for (const px of posts) a += rect(px - 8, y - 8, 16, 45, 3, fill, stroke(L, 2.4)) + onionDome(px, y - 8, 8, 16, { fill: url(M.dome), line: L, sw: 1.8, finial: false });
  return a;
}

/* ------------------------------------------------------------------ river & boats */

/** The river across the picture, centred on y and `width` tall, with banks and ripples. */
export function riverBand(y: number, o: { w?: number; width?: number; time?: Time; seed?: number } = {}): string {
  const w = o.w ?? 800;
  const width = o.width ?? 80;
  const time = o.time ?? 'day';
  const seed = o.seed ?? 5;
  const top = wavyEdge(-10, w + 10, y - width / 2, 4, seed, 6);
  const bottom = wavyEdge(w + 10, -10, y + width / 2, 6, seed + 3, 6);
  let s = path(`${top}${bottom.replace(/^M/, 'L')}Z`, url(POOL[time]));
  s += path(top, 'none', stroke(time === 'night' ? '#B8B6EA' : '#FFFFFF', 3.4));
  const r = rng(seed + 9);
  let d = '';
  scatter(seed + 2, Math.round(w / 55), { x: 10, y: y - width / 2 + 10, w: w - 20, h: width - 20 }, 40).forEach(([px, py]) => {
    const k = 0.6 + ((py - (y - width / 2)) / width) * 0.7;
    const len = (12 + r() * 10) * k;
    d += `M${n(px - len)} ${n(py)}q${n(len / 2)} ${n(-5 * k)} ${n(len)} 0t${n(len)} 0`;
  });
  s += path(d, 'none', { ...stroke(time === 'night' ? '#C9C6F2' : '#FFFFFF', 2.4), opacity: 0.75 });
  return s;
}

export interface BoatOpts {
  /** Hull colour. */
  color?: string;
  /** Painted stripe colour along the hull. */
  stripe?: string;
  /** Cloth canopy colour, or false. */
  canopy?: string | false;
  /** Canopy scallop colour. */
  trim?: string;
  /** Bow faces right by default; flip to face left. */
  flip?: boolean;
  /** Someone sitting in the boat (markup in local coords, seat at (-6, -20)), drawn under the canopy. */
  rider?: string;
  /** A little oar dipping into the water. */
  oar?: boolean;
  /** Water band hiding the bottom of the hull (colour), or false. */
  water?: string | false;
  /** Little hanging lantern at the canopy front (colour), or false. */
  lantern?: string | false;
}

/** Painted wooden river boat on the water line (x, y), bow to the right. ≈ 200 wide × 110 tall at s = 1. */
export function riverBoat(x: number, y: number, s = 1, o: BoatOpts = {}): string {
  const color = o.color ?? T.brights[2];
  const ln = darken(color, 0.38);
  const st = o.stripe ?? '#FFFFFF';
  let a = '';
  if (o.canopy) {
    const c = o.canopy;
    const cl = darken(c, 0.34);
    a += path('M-54 -16V-64M40 -16V-64', 'none', stroke(T.woodLine, 6)) + path('M-54 -16V-64M40 -16V-64', 'none', stroke(T.wood, 3));
    a += path('M-64 -62C-50 -86 26 -86 50 -62Z', c, stroke(cl, 2.6));
    const trim = o.trim ?? lighten(c, 0.6);
    let sc = '';
    for (let i = 0; i < 6; i++) sc += `M${n(-64 + i * 19)} -62q9.5 10 19 0`;
    a += path(sc, trim, stroke(cl, 2));
    a += path('M-40 -76Q-12 -86 20 -78', 'none', { ...stroke('#FFFFFF', 2.6), opacity: 0.55 });
    if (o.lantern) a += path('M44 -64V-56', 'none', stroke(T.woodLine, 1.8)) + circle(44, -48, 7, o.lantern, stroke(darken(o.lantern, 0.36), 2)) + circle(42, -50, 2.2, '#FFFFFF', { opacity: 0.7 });
  }
  if (o.rider) a += o.rider;
  const hull = 'M-96 -30C-84 -24 -70 -20 -54 -20H62C76 -20 90 -26 100 -34C100 -16 86 6 60 8H-60C-82 6 -98 -10 -96 -30Z';
  a += path(hull, color, stroke(ln, 3));
  a += path('M-86 -12C-70 -4 -40 -2 0 -2C40 -2 70 -4 92 -16', 'none', stroke(st, 4.5));
  a += path('M-84 -24Q-70 -16 -50 -16', 'none', { ...stroke('#FFFFFF', 2.4), opacity: 0.6 });
  for (const dx of [-36, 0, 36]) a += circle(dx, -10, 3.4, T.gold, stroke(T.goldDeep, 1.2));
  if (o.oar) a += path('M24 -28L56 22', 'none', stroke(T.woodLine, 6)) + path('M24 -28L56 22', 'none', stroke(T.wood, 3)) + ellipse(58, 24, 5, 11, T.wood, { ...stroke(T.woodLine, 2), transform: 'rotate(-30 58 24)' });
  if (o.water !== false) {
    const wc = o.water ?? T.water;
    a += path('M-110 4Q-90 -2 -70 4T-30 4T10 4T50 4T90 4T120 4V18H-110Z', wc) + path('M-110 4Q-90 -2 -70 4T-30 4T10 4T50 4T90 4T120 4', 'none', stroke('#FFFFFF', 2.6));
  }
  return place(a, x, y, s, !!o.flip);
}

/* ------------------------------------------------------------------ marigolds & petal patterns */

/** A round ruffled marigold centred on (x, y), radius r. */
export function marigold(x: number, y: number, r: number, color: string = T.marigold): string {
  const ln = darken(color, 0.3);
  const hi = lighten(color, 0.35);
  let a = circle(x, y, r, color, stroke(ln, Math.max(1, r * 0.16)));
  let d = '';
  for (let i = 0; i < 6; i++) {
    const [px, py] = polar(x, y, r * 0.56, i * 60 + 15);
    d += `M${n(px - r * 0.18)} ${n(py)}a${n(r * 0.18)} ${n(r * 0.18)} 0 0 1 ${n(r * 0.36)} 0`;
  }
  a += path(d, 'none', { ...stroke(ln, Math.max(0.8, r * 0.1)), opacity: 0.55 });
  a += circle(x - r * 0.3, y - r * 0.32, r * 0.24, hi, { opacity: 0.8 });
  return a;
}

/** Scene centres of the marigolds hung by `garlandSwag(x0, y0, x1, y1, sag, o)` with the same arguments. */
export function garlandPoints(x0: number, y0: number, x1: number, y1: number, sag: number, o: { count?: number } = {}): Pt[] {
  const k = Math.max(2, o.count ?? Math.max(4, Math.round(Math.hypot(x1 - x0, y1 - y0) / 16)));
  return range(k).map((i) => {
    const [px, py] = ropePoint(x0, y0, x1, y1, sag, (i + 0.5) / k);
    return [n(px), n(py)] as Pt;
  });
}

/**
 * A swag of marigolds strung from (x0, y0) to (x1, y1), sagging `sag`. Colours cycle through
 * `colors` (default orange, yellow); `pattern` overrides single flowers by index.
 */
export function garlandSwag(x0: number, y0: number, x1: number, y1: number, sag: number, o: { count?: number; colors?: string[]; pattern?: Record<number, string>; s?: number; tassel?: boolean } = {}): string {
  const cols = o.colors ?? [T.marigold, T.marigoldYellow];
  const r = 7.5 * (o.s ?? 1);
  const pts = garlandPoints(x0, y0, x1, y1, sag, o);
  let a = path(ropeD(x0, y0, x1, y1, sag), 'none', stroke(T.leafLine, 2));
  pts.forEach(([px, py], i) => (a += marigold(px, py, r, o.pattern?.[i] ?? cols[i % cols.length])));
  if (o.tassel)
    for (const [tx, ty] of [
      [x0, y0],
      [x1, y1],
    ] as const)
      a += path(`M${n(tx)} ${n(ty)}v${n(r * 3)}`, 'none', stroke(T.leafLine, 1.8)) + marigold(tx, ty + r * 3.4, r * 0.9, cols[0]) + path(`M${n(tx - 3)} ${n(ty + r * 4.4)}l3 ${n(r * 1.6)}l3 ${n(-r * 1.6)}`, T.leaf, stroke(T.leafLine, 1.4));
  return a;
}

/** A hanging marigold strand (a vertical string of flowers) from (x, top), `count` flowers long. */
export function marigoldStrand(x: number, top: number, count: number, o: { r?: number; colors?: string[] } = {}): string {
  const r = o.r ?? 7;
  const cols = o.colors ?? [T.marigold, T.marigoldYellow];
  let a = path(`M${n(x)} ${n(top)}V${n(top + count * r * 1.8 + r)}`, 'none', stroke(T.leafLine, 1.8));
  for (let i = 0; i < count; i++) a += marigold(x, top + r + i * r * 1.8, r, cols[i % cols.length]);
  a += path(`M${n(x - 3)} ${n(top + count * r * 1.8 + r * 0.4)}l3 ${n(r * 1.4)}l3 ${n(-r * 1.4)}`, T.leaf, stroke(T.leafLine, 1.4));
  return a;
}

/** Woven basket heaped with marigolds on (x, base). ≈ 80 wide × 60 tall at s = 1. */
export function marigoldBasket(x: number, base: number, s = 1, o: { colors?: string[]; basket?: string } = {}): string {
  const bc = o.basket ?? '#F4D9A0';
  const bl = darken(bc, 0.4);
  const cols = o.colors ?? [T.marigold, T.marigoldYellow];
  let a = vshadow(0, 0, 40, 5);
  const heap: Pt[] = [
    [-24, -36],
    [-8, -40],
    [8, -40],
    [24, -36],
    [-16, -48],
    [0, -50],
    [16, -48],
    [-6, -58],
    [8, -58],
  ];
  heap.forEach(([fx, fy], i) => (a += marigold(fx, fy, 9, cols[i % cols.length])));
  a += path('M-38 -34L-30 0H30L38 -34Z', bc, stroke(bl, 2.6));
  a += path('M-35 -22H35M-33 -11H33', 'none', { ...stroke(bl, 1.6), opacity: 0.45 }) + path('M-20 -34V0M0 -34V0M20 -34V0', 'none', { ...stroke(bl, 1.4), opacity: 0.3 });
  a += rect(-40, -38, 80, 7, 3.5, lighten(bc, 0.2), stroke(bl, 2.2));
  return place(a, x, base, s);
}

export type RangoliShape = 'flower' | 'star' | 'rings';

/**
 * A floor pattern made of flower petals centred on (cx, cy), radius r, squashed to `squash`
 * (perspective, default 0.4). Shapes: 'flower' (big petals), 'star' (pointed rays) or 'rings'.
 */
export function petalRangoli(cx: number, cy: number, r: number, o: { shape?: RangoliShape; colors?: string[]; petals?: number; squash?: number; dots?: boolean } = {}): string {
  const cols = o.colors ?? [T.marigold, T.flowers[0], T.marigoldYellow, '#FFFFFF'];
  const k = Math.max(4, Math.min(12, o.petals ?? 8));
  const shape = o.shape ?? 'flower';
  let a = ellipse(0, 4, r * 1.06, r * 1.06, '#6F64B0', { opacity: 0.08 });
  // outer ring of little petals
  let ring = '';
  const outer = 36;
  for (let i = 0; i < outer; i++) {
    const [px, py] = polar(0, 0, r * 0.96, (i * 360) / outer);
    ring += `M${n(px)} ${n(py)}m-4 0a4 4 0 1 0 8 0a4 4 0 1 0 -8 0`;
  }
  a += path(ring, cols[2], stroke(darken(cols[2], 0.28), 1.2));
  a += circle(0, 0, r * 0.86, cols[3] === '#FFFFFF' ? '#FFF7EC' : lighten(cols[3], 0.6), stroke(darken(cols[0], 0.2), 1.6));
  if (shape === 'flower') {
    for (let i = 0; i < k; i++) {
      const ang = (i * 360) / k;
      a += g(path(`M0 0C${n(-r * 0.3)} ${n(-r * 0.2)} ${n(-r * 0.26)} ${n(-r * 0.7)} 0 ${n(-r * 0.8)}C${n(r * 0.26)} ${n(-r * 0.7)} ${n(r * 0.3)} ${n(-r * 0.2)} 0 0Z`, cols[i % 2 ? 1 : 0], stroke(darken(cols[i % 2 ? 1 : 0], 0.28), 1.6)), { transform: `rotate(${n(ang)})` });
    }
  } else if (shape === 'star') {
    let d = '';
    for (let i = 0; i < k * 2; i++) {
      const rr = i % 2 ? r * 0.36 : r * 0.82;
      const [px, py] = polar(0, 0, rr, (i * 180) / k - 90);
      d += `${i ? 'L' : 'M'}${n(px)} ${n(py)}`;
    }
    a += path(d + 'Z', cols[0], stroke(darken(cols[0], 0.28), 1.8));
    let d2 = '';
    for (let i = 0; i < k * 2; i++) {
      const rr = i % 2 ? r * 0.22 : r * 0.52;
      const [px, py] = polar(0, 0, rr, (i * 180) / k - 90 + 180 / k);
      d2 += `${i ? 'L' : 'M'}${n(px)} ${n(py)}`;
    }
    a += path(d2 + 'Z', cols[1], stroke(darken(cols[1], 0.28), 1.6));
  } else {
    for (const [rr, c] of [
      [0.72, cols[0]],
      [0.52, cols[1]],
      [0.34, cols[2]],
    ] as const)
      a += circle(0, 0, r * rr, c, stroke(darken(c, 0.28), 1.6));
  }
  a += circle(0, 0, r * 0.18, cols[2], stroke(darken(cols[2], 0.3), 1.6)) + circle(0, 0, r * 0.08, cols[1]);
  if (o.dots !== false)
    for (let i = 0; i < k; i++) {
      const [px, py] = polar(0, 0, r * 0.66, (i * 360) / k + 180 / k);
      a += circle(px, py, Math.max(2.2, r * 0.05), '#FFFFFF', stroke(darken(cols[0], 0.2), 1));
    }
  return g(a, { transform: `translate(${n(cx)} ${n(cy)}) scale(1 ${n(o.squash ?? 0.4)})` });
}

/* ------------------------------------------------------------------ kites */

export type KitePattern = 'half' | 'band' | 'dot' | 'plain' | 'eye';

export interface PatangOpts {
  color?: string;
  accent?: string;
  pattern?: KitePattern;
  /** Little tail triangle (colour), or false. */
  tail?: string | false;
  /** Kite string to this scene point, or false. */
  line?: Pt | false;
  rot?: number;
}

/** Square fighter kite (patang) centred on (x, y), corner up, with a bamboo spine and bow. ≈ 90 wide × 110 tall at s = 1. */
export function patang(x: number, y: number, s = 1, o: PatangOpts = {}): string {
  const color = o.color ?? T.brights[0];
  const accent = o.accent ?? '#FFFFFF';
  const ln = darken(color, 0.36);
  const pat = o.pattern ?? 'half';
  const R = 44;
  const kite = `M0 ${-R}L${R} 0L0 ${R}L${-R} 0Z`;
  let a = '';
  if (o.tail !== false) {
    const tc = o.tail ?? accent;
    a += path(`M0 ${R - 4}L-14 ${R + 22}H14Z`, tc, stroke(darken(tc, 0.34), 2.2));
  }
  a += path(kite, color, stroke(ln, 3));
  if (pat === 'half') a += path(`M0 ${-R}L${R} 0L0 ${R}Z`, accent, stroke(ln, 1.4));
  else if (pat === 'band') a += path(`M${-R * 0.5} ${-R * 0.5}L${R * 0.5} ${-R * 0.5}L${R * 0.7} ${-R * 0.3}H${-R * 0.7}Z`, accent) + path(`M${-R * 0.5} ${R * 0.5}L${R * 0.5} ${R * 0.5}L${R * 0.7} ${R * 0.3}H${-R * 0.7}Z`, accent);
  else if (pat === 'dot') a += circle(0, 4, R * 0.34, accent, stroke(darken(accent, 0.3), 1.6));
  else if (pat === 'eye') a += path(`M${-R * 0.6} 0Q0 ${-R * 0.5} ${R * 0.6} 0Q0 ${R * 0.5} ${-R * 0.6} 0Z`, accent, stroke(darken(accent, 0.3), 1.6)) + circle(0, 0, R * 0.16, color);
  a += path(kite, 'none', stroke(ln, 3));
  a += path(`M0 ${-R}V${R}`, 'none', stroke(T.woodLine, 2.4));
  a += path(`M${-R + 2} 2Q0 ${-R * 0.7} ${R - 2} 2`, 'none', stroke(T.woodLine, 2.4));
  a += path(`M${-R * 0.5} ${-R * 0.3}L-8 ${-R * 0.76}`, 'none', { ...stroke('#FFFFFF', 3), opacity: 0.5 });
  let str = '';
  if (o.line) {
    const [lx, ly] = o.line;
    str = path(ropeD(x, y + 8 * s, lx, ly, Math.abs(lx - x) * 0.06 + 8), 'none', { ...stroke('#FFFFFF', 1.8), opacity: 0.9 });
  }
  return str + place(a, x, y, s, false, o.rot ?? 0);
}

/** Wooden kite-string reel (charkhi) held at (x, y). ≈ 40 wide at s = 1. */
export function kiteReel(x: number, y: number, s = 1, color: string = T.brights[3]): string {
  const ln = darken(color, 0.36);
  let a = path('M0 18V34', 'none', stroke(T.woodLine, 6)) + path('M0 18V34', 'none', stroke(T.wood, 3));
  a += rect(-16, -18, 32, 36, 6, '#FFFFFF', stroke(ln, 2.4));
  a += path('M-16 -10H16M-16 -4H16M-16 2H16M-16 8H16', 'none', { ...stroke(color, 3) });
  a += path('M-20 -20H20M-20 20H20', 'none', stroke(T.woodLine, 5)) + path('M-20 -20H20M-20 20H20', 'none', stroke(T.wood, 2.6));
  return place(a, x, y, s);
}

/* ------------------------------------------------------------------ food */

/** Ladoo positions on a `sweetsPlate` (local, s = 1), in the order they are added. */
const LADOO_SLOTS: Pt[] = [
  [-22, -10],
  [0, -11],
  [22, -10],
  [-11, -24],
  [11, -24],
  [0, -37],
];

/** Scene centres of the sweets in `sweetsPlate(x, base, s, { count })`. */
export function sweetsPoints(x: number, base: number, s: number, count: number): Pt[] {
  return LADOO_SLOTS.slice(0, Math.max(0, Math.min(6, count))).map(([px, py]) => [n(x + px * s), n(base + py * s)] as Pt);
}

/** A shiny brass plate heaped with round sweets (0–6) on (x, base). ≈ 84 wide × 52 tall at s = 1. */
export function sweetsPlate(x: number, base: number, s = 1, o: { count?: number; color?: string; plate?: string } = {}): string {
  const c = o.color ?? '#FFC05C';
  const cl = darken(c, 0.32);
  const plate = o.plate ?? T.brass;
  const pl = darken(plate, 0.38);
  let a = vshadow(0, 0, 42, 5);
  a += ellipse(0, -3, 42, 10, plate, stroke(pl, 2.4)) + ellipse(0, -5, 32, 6.5, lighten(plate, 0.3)) + path('M-34 -8Q-20 -12 -6 -12', 'none', { ...stroke('#FFFFFF', 2), opacity: 0.6 });
  sweetsPoints(0, 0, 1, o.count ?? 4).forEach(([px, py]) => {
    a += circle(px, py, 11, c, stroke(cl, 2.2));
    a += path(`M${n(px - 5)} ${n(py - 2)}h0.1M${n(px + 3)} ${n(py + 3)}h0.1M${n(px + 4)} ${n(py - 4)}h0.1M${n(px - 2)} ${n(py + 5)}h0.1`, 'none', stroke(cl, 2.2));
    a += circle(px - 4, py - 4, 2.8, '#FFFFFF', { opacity: 0.7 });
  });
  return place(a, x, base, s);
}

/** A little clay cup (of mango lassi by default) on (x, base). ≈ 30 wide × 34 tall at s = 1. */
export function clayCup(x: number, base: number, s = 1, o: { drink?: string; clay?: string; steam?: boolean } = {}): string {
  const clay = o.clay ?? '#E9A07E';
  const cl = darken(clay, 0.36);
  let a = vshadow(0, 0, 14, 3);
  a += path('M-14 -30L-10 0H10L14 -30Z', clay, stroke(cl, 2.2));
  a += ellipse(0, -30, 14, 4, lighten(clay, 0.2), stroke(cl, 2)) + ellipse(0, -29.5, 11, 2.6, o.drink ?? '#FFD45C');
  a += path('M-9 -24L-7 -6', 'none', { ...stroke('#FFFFFF', 2), opacity: 0.5 });
  if (o.steam) a += path('M-3 -36q-5 -6 0 -12t0 -12M5 -36q-5 -6 0 -12', 'none', { ...stroke('#FFFFFF', 2.6), opacity: 0.8 });
  return place(a, x, base, s);
}

/** Round woven basket of mangoes on (x, base). ≈ 80 wide × 54 tall at s = 1. */
export function mangoBasket(x: number, base: number, s = 1, o: { count?: number; basket?: string } = {}): string {
  const bc = o.basket ?? '#F4D9A0';
  const bl = darken(bc, 0.4);
  let a = vshadow(0, 0, 40, 5);
  (
    [
      [-20, -28, -20],
      [2, -32, 10],
      [22, -27, 30],
      [-8, -42, -6],
      [12, -42, 20],
    ] as const
  )
    .slice(0, o.count ?? 5)
    .forEach(([mx, my, rot]) => {
      a += ellipse(mx, my, 13, 10, '#FFC45C', { ...stroke('#D9963A', 2.2), transform: `rotate(${rot} ${mx} ${my})` });
      a += ellipse(mx + 5, my + 3, 6, 4.5, '#FF9F6B', { opacity: 0.55 }) + circle(mx - 4, my - 4, 2.6, '#FFFFFF', { opacity: 0.7 });
      a += path(`M${mx + 2} ${my - 10}q4 -6 10 -4q-4 6 -10 4Z`, T.leaf, stroke(T.leafLine, 1.4));
    });
  a += path('M-38 -26C-36 -6 -22 0 0 0C22 0 36 -6 38 -26Z', bc, stroke(bl, 2.6));
  a += path('M-34 -16Q0 -8 34 -16M-28 -7Q0 0 28 -7', 'none', { ...stroke(bl, 1.6), opacity: 0.45 });
  a += ellipse(0, -26, 39, 5, lighten(bc, 0.2), stroke(bl, 2.2));
  return place(a, x, base, s);
}

/* ------------------------------------------------------------------ party things */

/** Scene centre of the lantern body for `domeLantern(x, y, s, { cord })`. */
export function domeLanternCenter(x: number, y: number, s = 1, cord = 14): Pt {
  return [n(x), n(y + (cord + 30) * s)];
}

/**
 * A hanging lantern shaped like a little domed pavilion, from (x, y) (top of its cord). Glows
 * when `lit`. ≈ 40 wide × 80 tall (with cord 14) at s = 1.
 */
export function domeLantern(x: number, y: number, s = 1, o: { color?: string; lit?: boolean; glow?: boolean; cord?: number; panes?: string } = {}): string {
  const color = o.color ?? T.brass;
  const ln = darken(color, 0.4);
  const cord = o.cord ?? 14;
  const lit = !!o.lit;
  const cy = cord + 30;
  let a = '';
  if (o.glow ?? lit) a += circle(0, cy, 46, url('tmLampGlow'));
  if (cord > 0) a += path(`M0 0V${cord + 2}`, 'none', stroke('#9A7AA0', 2));
  a += circle(0, cord + 2, 3, color, stroke(ln, 1.4));
  a += path(onionD(0, cord + 20, 13, 16), color, stroke(ln, 2));
  a += rect(-17, cord + 18, 34, 5, 2.5, color, stroke(ln, 1.8));
  a += rect(-14, cord + 22, 28, 22, 3, lit ? (o.panes ?? '#FFE9A8') : lighten(color, 0.55), stroke(ln, 2));
  a += path(archD(-6, 4, cord + 41, cord + 30, cord + 25) + archD(6, 4, cord + 41, cord + 30, cord + 25), lit ? '#FFF6D2' : lighten(color, 0.3), stroke(ln, 1.2));
  a += path(`M-17 ${cord + 44}H17L10 ${cord + 50}H-10Z`, color, stroke(ln, 1.8));
  a += path(`M0 ${cord + 50}V${cord + 58}`, 'none', stroke(ln, 2)) + circle(0, cord + 60, 3, color, stroke(ln, 1.4));
  a += path(`M-9 ${cord + 12}Q-6 ${cord + 6} -2 ${cord + 5}`, 'none', { ...stroke('#FFFFFF', 1.8), opacity: 0.7 });
  return place(a, x, y, s);
}

/** Scene centres of the lanterns on `lanternChain(x0, y0, x1, y1, sag, colors, o)`. */
export function lanternChainPoints(x0: number, y0: number, x1: number, y1: number, sag: number, count: number, o: { s?: number; cord?: number } = {}): Pt[] {
  return range(Math.max(0, count)).map((i) => {
    const [px, py] = ropePoint(x0, y0, x1, y1, sag, (i + 1) / (count + 1));
    return domeLanternCenter(px, py, o.s ?? 0.8, o.cord ?? 10);
  });
}

/** A rope from (x0, y0) to (x1, y1) with one dome lantern per colour, evenly spaced. */
export function lanternChain(x0: number, y0: number, x1: number, y1: number, sag: number, colors: readonly string[], o: { s?: number; cord?: number; lit?: boolean; rope?: string; glow?: boolean } = {}): string {
  let a = path(ropeD(x0, y0, x1, y1, sag), 'none', stroke(o.rope ?? '#A98BB0', 2.4));
  colors.forEach((c, i) => {
    const [px, py] = ropePoint(x0, y0, x1, y1, sag, (i + 1) / (colors.length + 1));
    a += domeLantern(px, py, o.s ?? 0.8, { color: c, lit: o.lit ?? true, cord: o.cord ?? 10, glow: o.glow });
  });
  return a;
}

/** Lantern post on (x, base), `h` tall, with a dome lantern hanging from its curved arm (`lantern: false` for a plain post). */
export function lampPost(x: number, base: number, h: number, o: { color?: string; lit?: boolean; side?: 1 | -1; s?: number; time?: Time; lantern?: boolean } = {}): string {
  const side = o.side ?? 1;
  const post = o.time === 'night' ? '#9C82B8' : T.woodDeep;
  const pl = darken(post, 0.4);
  const arm = `M0 ${n(-h + 4)}Q${side * 10} ${n(-h - 14)} ${side * 40} ${n(-h - 8)}`;
  const hang = o.lantern !== false;
  let a = vshadow(0, 0, 20, 4) + rect(-12, -12, 24, 12, 4, '#FFFDFB', stroke(T.marbleLine, 2.2));
  a += path(`M0 -10V${n(-h)}`, 'none', stroke(pl, 10)) + (hang ? path(arm, 'none', stroke(pl, 8)) : '');
  a += path(`M0 -10V${n(-h)}`, 'none', stroke(post, 5.5)) + (hang ? path(arm, 'none', stroke(post, 4)) : '');
  a += onionDome(0, -h - 2, 5, 14, { fill: T.brass, line: T.brassLine, sw: 1.4 });
  if (hang) a += domeLantern(side * 38, -h - 8, o.s ?? 0.8, { color: o.color, lit: o.lit, cord: 6 });
  return place(a, x, base, 1);
}

export type RugPattern = 'diamonds' | 'stripes' | 'flowers' | 'dots';

/** A woven picnic rug lying on the ground, centred on (cx, cy), `w` wide and `h` deep (in perspective). */
export function rug(cx: number, cy: number, w: number, h: number, o: { color?: string; border?: string; accent?: string; pattern?: RugPattern; tassels?: boolean } = {}): string {
  const color = o.color ?? '#F49AB0';
  const border = o.border ?? '#FFD45C';
  const accent = o.accent ?? '#FFFFFF';
  const ln = darken(color, 0.36);
  const sk = w * 0.08;
  const quad = (inset: number) => `M${n(cx - w / 2 + sk + inset)} ${n(cy - h / 2 + inset * 0.5)}H${n(cx + w / 2 - sk - inset)}L${n(cx + w / 2 - inset)} ${n(cy + h / 2 - inset * 0.5)}H${n(cx - w / 2 + inset)}Z`;
  let a = ellipse(cx, cy + h * 0.1, w * 0.54, h * 0.62, '#6F64B0', { opacity: 0.1 });
  if (o.tassels !== false) {
    let t = '';
    for (let i = 0; i <= 10; i++) {
      const x = cx - w / 2 + (w * i) / 10;
      t += `M${n(x)} ${n(cy + h / 2)}v7`;
    }
    a += path(t, 'none', stroke(border, 2.6));
  }
  a += path(quad(0), border, stroke(ln, 2.6));
  a += path(quad(10), color, stroke(darken(color, 0.2), 1.6));
  const pat = o.pattern ?? 'diamonds';
  const cols = 5;
  if (pat === 'diamonds' || pat === 'flowers' || pat === 'dots') {
    for (let i = 0; i < cols; i++) {
      const t = (i + 0.5) / cols;
      const px = cx - w / 2 + 16 + (w - 32) * t + sk * 0;
      const py = cy;
      if (pat === 'diamonds') a += path(`M${n(px)} ${n(py - h * 0.26)}L${n(px + w * 0.06)} ${n(py)}L${n(px)} ${n(py + h * 0.26)}L${n(px - w * 0.06)} ${n(py)}Z`, accent, stroke(darken(color, 0.2), 1.4));
      else if (pat === 'flowers') a += bloom(px, py, Math.min(12, h * 0.2), accent);
      else a += ellipse(px, py, w * 0.04, h * 0.14, accent);
    }
  } else {
    for (const f of [-0.22, 0, 0.22]) a += path(`M${n(cx - w / 2 + 14 + sk * (0.5 - f))} ${n(cy + h * f)}H${n(cx + w / 2 - 14 - sk * (0.5 - f))}`, 'none', stroke(accent, h * 0.08));
  }
  return a;
}

/** Round bolster cushion on (x, base). ≈ 50 wide × 34 tall at s = 1. */
export function cushion(x: number, base: number, s = 1, o: { color?: string; trim?: string } = {}): string {
  const c = o.color ?? T.brights[3];
  const ln = darken(c, 0.36);
  const trim = o.trim ?? T.gold;
  let a = vshadow(0, 0, 26, 4);
  a += path('M-24 -2C-30 -14 -26 -30 -12 -32H12C26 -30 30 -14 24 -2Q0 4 -24 -2Z', c, stroke(ln, 2.4));
  a += path('M-26 -16H26', 'none', stroke(trim, 3)) + circle(-26, -16, 3, trim) + circle(26, -16, 3, trim);
  a += ellipse(-10, -24, 8, 4, '#FFFFFF', { opacity: 0.5 });
  return place(a, x, base, s);
}

/** Fanned peacock feather centred on its eye at (x, y), quill pointing down-left by `rot`. ≈ 40 wide × 100 long at s = 1. */
export function peacockFeather(x: number, y: number, s = 1, o: { rot?: number; vane?: string; eye?: string } = {}): string {
  const vane = o.vane ?? '#9FDDB6';
  const vl = darken(vane, 0.4);
  let a = path('M0 8L0 74', 'none', stroke('#C9A57E', 3));
  a += path('M0 -30C-22 -26 -24 4 -8 26C-4 34 4 34 8 26C24 4 22 -26 0 -30Z', vane, stroke(vl, 2.2));
  a += path('M0 -24V30M0 -10L-14 -2M0 2L-14 12M0 -10L14 -2M0 2L14 12', 'none', { ...stroke(vl, 1.2), opacity: 0.5 });
  a += ellipse(0, -6, 11, 13, T.gold, stroke(darken(T.gold, 0.32), 1.4)) + ellipse(0, -5, 7.5, 9, '#58C6C0') + ellipse(0, -4, 4.4, 5.4, o.eye ?? '#4E62C2') + circle(-1.6, -7, 1.6, '#FFFFFF', { opacity: 0.85 });
  return place(a, x, y, s, false, o.rot ?? 0);
}

/** A slanting beam of bright little sparkles (garden glitter). */
export function twinkles(seed: number, count: number, box: Box, color = '#FFFFFF'): string {
  const r = rng(seed + 3);
  return g(scatter(seed, count, box, 30).map(([x, y]) => sparkle(x, y, 4 + r() * 4, color, 0.9)).join(''));
}

export { P, mix };
