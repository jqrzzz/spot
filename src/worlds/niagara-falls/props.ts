/**
 * Niagara Falls — falls, gorge & parkland scenery and props.
 *
 * A famous place on the North American continent, drawn in Little Wonder pastels: the wide
 * horseshoe-shaped falls thundering into a misty gorge (a glassy green lip, white water and huge
 * puffs of spray with rainbows in them), a straight curtain falls with a rocky foot, layered
 * limestone gorge walls topped with green parkland, a little viewing boat, a tall viewing tower
 * and an arch bridge in soft silhouette, a giant flower clock, picnics with peaches and grapes,
 * coin viewers, benches, lamp posts, railings, kites, fireworks and twinkly string lights.
 *
 * Same rules as every Little Wonder world: soft pastels, plum-tinted outlines (`darken()` of the
 * fill), light from the upper left, every function returns SVG markup drawn around an anchor
 * (usually the ground or waterline point) and every bit a level may want to change is a
 * parameter. Include `niagaraDefs()` once per picture (scene, sticker, badge, cover): every
 * gradient here is prefixed `nf`, and it also brings in Sunset Canyon's `canyonDefs()` (the
 * visiting cast and a few reused helpers need those).
 *
 * Time of day: background helpers take `time: 'day' | 'sunset' | 'night'`.
 */
import { P, circle, cloud, darken, defs, ellipse, g, heart, lighten, linear, n, path, polar, radial, rainbow, range, rect, rng, scatter, shine, sparkle, star, stroke, url } from '../../art/kit.ts';
import type { Point } from '../../core/types.ts';
import { blossom, canyonDefs, desertFlower, dshadow, flowerPatch, moon, nightVeil, place, smoothPath, softGlow, starField, streakCloud, sun } from '../sunset-canyon/props.ts';
import type { TimeOfDay } from '../sunset-canyon/props.ts';

export { P, blossom, cloud, desertFlower, dshadow, flowerPatch, heart, moon, nightVeil, place, rainbow, smoothPath, softGlow, sparkle, star, starField, streakCloud, sun };
export type { TimeOfDay };

/* ------------------------------------------------------------------ palette */

/** Niagara tones: green-glass and white water, lilac limestone, fresh park greens and bright raincoats. */
export const N = {
  river: '#93D8EC',
  riverDeep: '#62BBDD',
  riverLine: '#3F8DB8',
  fall: '#E2F8F4',
  fallGreen: '#86D9C4',
  fallLine: '#5AA9BE',
  foam: '#FFFFFF',
  rock: '#DCD1E4',
  rockMid: '#C7B8D8',
  rockLine: '#7A6A9E',
  grass: '#AEE6A4',
  grassDeep: '#7CCB8A',
  grassLine: '#4F9C70',
  leaf: '#94D9A0',
  leafDeep: '#62BA82',
  trunk: '#C99A78',
  trunkLine: '#8A5E48',
  stone: '#EDE4F2',
  stoneLine: '#9A8CB8',
  iron: '#8C86BE',
  wood: '#E6B183',
  woodLine: '#8E5A3C',
  gold: '#FFD66B',
  goldDeep: '#E2A23A',
  /** Raincoat / poncho colours. */
  coats: ['#FFE07A', '#8FD0FF', '#FFA9C9', '#9EE6C4', '#C9B0FF', '#FFB78A'] as string[],
  /** Bright pastel accents (flags, kites, cups, rings). */
  brights: ['#FF8FB1', '#FFC35C', '#7FC8FF', '#A98BFF', '#6FD6A4', '#FF9F7A'] as string[],
  /** Garden flower colours that stay distinct at a glance. */
  flowers: ['#FF8FB1', '#FFD45C', '#B79BFF', '#FF9F7A', '#FFFFFF', '#7FC8FF'] as string[],
  /** Night illumination colours for the falls (pastel rainbow, left to right). */
  lights: ['#FF8FB8', '#FFB27A', '#FFE680', '#94EBA6', '#86CCFF', '#B99BFF'] as string[],
};

const ROCK: Record<TimeOfDay, { fill: string; mid: string; deep: string; line: string; grass: string; grassLine: string }> = {
  day: { fill: 'nfRock', mid: '#C9BBD9', deep: '#AE9FC8', line: '#7A6A9E', grass: '#A9E3A0', grassLine: '#4F9C70' },
  sunset: { fill: 'nfRockSunset', mid: '#E0B6C6', deep: '#C79AB6', line: '#8A5E86', grass: '#C6DF9E', grassLine: '#6E9A66' },
  night: { fill: 'nfRockNight', mid: '#6C62A8', deep: '#574E92', line: '#3C3578', grass: '#6079B2', grassLine: '#3E4F88' },
};
const GRASS: Record<TimeOfDay, { fill: string; line: string; blade: string }> = {
  day: { fill: 'nfGrass', line: N.grassLine, blade: '#6CBF80' },
  sunset: { fill: 'nfGrassSunset', line: '#6E9A66', blade: '#8DB878' },
  night: { fill: 'nfGrassNight', line: '#3E4F88', blade: '#7F94C8' },
};
const FAR_TREES: Record<TimeOfDay, [string, string]> = {
  day: ['#B4DDC6', '#D2EDDC'],
  sunset: ['#D8B6C6', '#EBD0D6'],
  night: ['#565AA4', '#6A6CB4'],
};
const RIVER: Record<TimeOfDay, string> = { day: 'nfRiver', sunset: 'nfRiverSunset', night: 'nfRiverNight' };

/* ------------------------------------------------------------------ gradients */

/** Shared Niagara Falls gradients (ids prefixed `nf`) plus Sunset Canyon's. Include once per picture. */
export function niagaraDefs(): string {
  return (
    canyonDefs() +
    linear('nfSkyDay', [
      [0, '#8CD0F4'],
      [0.55, '#C8ECFB'],
      [1, '#F0FAFF'],
    ]) +
    linear('nfSkySunset', [
      [0, '#ABA2E8'],
      [0.32, '#E9B0D8'],
      [0.62, '#FFC2AA'],
      [0.86, '#FFDDA6'],
      [1, '#FFEDC0'],
    ]) +
    linear('nfSkyNight', [
      [0, '#2C3080'],
      [0.5, '#4646A2'],
      [0.85, '#6A5AB0'],
      [1, '#8A6CBC'],
    ]) +
    linear('nfRiver', [
      [0, '#C2EFF5'],
      [0.4, '#9ADCEE'],
      [1, '#6FC3E4'],
    ]) +
    linear('nfRiverSunset', [
      [0, '#FFDCCB'],
      [0.35, '#C4E2EE'],
      [1, '#86C3E2'],
    ]) +
    linear('nfRiverNight', [
      [0, '#6C72C4'],
      [1, '#3A4092'],
    ]) +
    linear('nfFall', [
      [0, '#8ADBC6'],
      [0.2, '#C6F3E8'],
      [0.5, '#EEFCFA'],
      [1, '#FFFFFF'],
    ]) +
    linear('nfFallSunset', [
      [0, '#A2D8C6'],
      [0.25, '#EDEFE6'],
      [0.6, '#FFF3EE'],
      [1, '#FFFFFF'],
    ]) +
    linear('nfFallNight', [
      [0, '#8590D6'],
      [0.5, '#BEC2EE'],
      [1, '#E2E0FF'],
    ]) +
    linear('nfRock', [
      [0, '#E8DFF0'],
      [1, '#CDBFDD'],
    ]) +
    linear('nfRockSunset', [
      [0, '#F4D6DA'],
      [1, '#D8B4C8'],
    ]) +
    linear('nfRockNight', [
      [0, '#7F73BA'],
      [1, '#5C5199'],
    ]) +
    linear('nfGrass', [
      [0, '#BDEDB0'],
      [1, '#8AD292'],
    ]) +
    linear('nfGrassSunset', [
      [0, '#DCEBA8'],
      [1, '#A9CF8E'],
    ]) +
    linear('nfGrassNight', [
      [0, '#6A86BE'],
      [1, '#4B5E9C'],
    ]) +
    linear('nfStone', [
      [0, '#F3ECF6'],
      [1, '#DCD0E8'],
    ]) +
    linear('nfStoneNight', [
      [0, '#9187C8'],
      [1, '#6F66AC'],
    ]) +
    radial('nfPeach', [
      [0, '#FFE6C6'],
      [0.6, '#FFC59E'],
      [1, '#F79C8C'],
    ], 0.38, 0.35, 0.7)
  );
}

/** Wrap defs for a sticker or badge that uses this world's gradients. */
export const niagaraSheet = (): string => defs(niagaraDefs());

/* ------------------------------------------------------------------ small helpers */

const lerp = (a: number, b: number, t: number): number => a + (b - a) * t;

/** Polygon path through points. */
const poly = (pts: ReadonlyArray<readonly [number, number]>): string => 'M' + pts.map(([x, y]) => `${n(x)} ${n(y)}`).join('L') + 'Z';

/** Gentle wavy line from x0 to x1 around y (path commands starting with `cmd`). */
function wavy(x0: number, x1: number, y: number, amp: number, seed: number, seg = 6, cmd = 'M'): string {
  const r = rng(seed);
  const step = (x1 - x0) / seg;
  let d = `${cmd}${n(x0)} ${n(y + (r() - 0.5) * amp)}`;
  for (let i = 0; i < seg; i++) d += `Q${n(x0 + step * (i + 0.5))} ${n(y + (r() - 0.5) * amp * 2)} ${n(x0 + step * (i + 1))} ${n(y + (r() - 0.5) * amp)}`;
  return d;
}

/* ------------------------------------------------------------------ sky & far land */

/** Full-picture sky: 'day' (fresh blue), 'sunset' (lilac → pink → peach → gold) or 'night' (with stars). */
export function nfSky(time: TimeOfDay = 'day', o: { w?: number; h?: number; glow?: [number, number, number]; stars?: number; starH?: number; seed?: number } = {}): string {
  const w = o.w ?? 800;
  const h = o.h ?? 600;
  let s = rect(0, 0, w, h, 0, url(time === 'day' ? 'nfSkyDay' : time === 'sunset' ? 'nfSkySunset' : 'nfSkyNight'));
  if (o.glow) s += circle(o.glow[0], o.glow[1], o.glow[2], url(time === 'night' ? 'snGlowMoon' : 'snGlowPink'));
  const stars = time === 'night' ? (o.stars ?? 40) : 0;
  if (stars > 0) s += starField(o.seed ?? 5, stars, { x: 8, y: 8, w: w - 16, h: h * (o.starH ?? 0.4) });
  return s;
}

/** Far-away tree line along `base`: soft round tops, no outlines (distant parkland). */
export function farTrees(base: number, o: { w?: number; h?: number; time?: TimeOfDay; seed?: number; color?: string; depth?: number; x0?: number } = {}): string {
  const w = o.w ?? 800;
  const H = o.h ?? 34;
  const r = rng(o.seed ?? 4);
  const [c0, c1] = o.color ? [o.color, lighten(o.color, 0.2)] : FAR_TREES[o.time ?? 'day'];
  let back = '';
  let hi = '';
  let x = (o.x0 ?? 0) - 24;
  while (x < w + 24) {
    const rr = H * (0.42 + r() * 0.42);
    const yy = base - rr * (0.45 + r() * 0.4);
    back += circle(x, yy, rr, c0);
    hi += circle(x - rr * 0.28, yy - rr * 0.32, rr * 0.42, c1);
    x += rr * (1.05 + r() * 0.5);
  }
  return g(back + rect((o.x0 ?? 0) - 20, base - 4, w - (o.x0 ?? 0) + 40, o.depth ?? 40, 0, c0) + g(hi, { opacity: 0.55 }));
}

/**
 * Tall viewing tower on (x, base), `h` tall: a slender shaft, a round saucer pod with a band of
 * windows, a little cap and mast, and a lemon elevator capsule. `soft` draws it as a pale
 * low-contrast silhouette for the background.
 */
export function viewingTower(x: number, base: number, h: number, o: { soft?: boolean; color?: string; pod?: string; lit?: boolean; window?: string; elevator?: string | false; time?: TimeOfDay; beacon?: string | false } = {}): string {
  const soft = !!o.soft;
  const night = o.time === 'night';
  const c = o.color ?? (soft ? (night ? '#625CAE' : '#D8D2F0') : '#F0EAF8');
  const ln = soft ? darken(c, night ? 0.25 : 0.14) : darken(c, 0.45);
  const k = h / 300;
  const lw = (soft ? 2.6 : 3.4) / k;
  const pod = o.pod ?? (soft ? lighten(c, 0.12) : '#FFF6FF');
  const win = o.window ?? (o.lit ? '#FFE69A' : soft ? lighten(c, 0.4) : '#BFE3F7');
  let a = '';
  if (o.lit) a += softGlow(0, -260, 64, '#FFE69A', 0.8);
  a += path('M-14 0L-9 -232H9L14 0Z', c, stroke(ln, lw));
  a += path('M-3 -8V-226', 'none', { ...stroke(lighten(c, 0.35), 3 / k), opacity: 0.8 });
  if (o.elevator !== false) a += rect(7, -158, 13, 22, 5, o.elevator ?? (soft ? lighten(c, 0.35) : '#FFE07A'), stroke(ln, lw * 0.75));
  a += path('M-46 -236Q-48 -248 -32 -252H32Q48 -248 46 -236Q0 -224 -46 -236Z', pod, stroke(ln, lw));
  a += rect(-40, -274, 80, 24, 9, c, stroke(ln, lw));
  for (let i = 0; i < 6; i++) a += rect(-34 + i * 12, -268, 8, 12, 3, win);
  a += path('M-32 -274Q-30 -287 0 -289Q30 -287 32 -274Z', pod, stroke(ln, lw));
  a += path('M0 -289V-304', 'none', stroke(ln, 3 / k));
  if (o.beacon !== false) a += circle(0, -306, 5, o.beacon ?? (o.lit ? '#FF8FB1' : pod), stroke(ln, 2 / k));
  return place(a, x, base, k);
}

/**
 * Steel arch bridge across the gorge: a deck from x0 to x1 at `deck`, carried by an arch below it
 * that springs from the gorge walls (`rise` below the deck). `lights` puts little bulbs along it.
 */
export function archBridge(x0: number, x1: number, deck: number, o: { rise?: number; color?: string; soft?: boolean; lights?: string[] | false; posts?: number } = {}): string {
  const rise = o.rise ?? 60;
  const c = o.color ?? '#D8D2EE';
  const ln = o.soft ? darken(c, 0.16) : darken(c, 0.42);
  const w = x1 - x0;
  const ax0 = x0 + w * 0.06;
  const ax1 = x1 - w * 0.06;
  const cx = (x0 + x1) / 2;
  const spring = deck + rise;
  const crown = deck + 6;
  const cy = 2 * crown - spring;
  const at = (t: number): [number, number] => [(1 - t) * (1 - t) * ax0 + 2 * t * (1 - t) * cx + t * t * ax1, (1 - t) * (1 - t) * spring + 2 * t * (1 - t) * cy + t * t * spring];
  let s = '';
  const k = o.posts ?? 9;
  let posts = '';
  for (let i = 1; i < k; i++) {
    const [px, py] = at(i / k);
    if (py - deck > 5) posts += `M${n(px)} ${n(py)}V${n(deck)}`;
  }
  s += path(posts, 'none', stroke(ln, 5)) + path(posts, 'none', stroke(c, 2.2));
  const arch = `M${n(ax0)} ${n(spring)}Q${n(cx)} ${n(cy)} ${n(ax1)} ${n(spring)}`;
  s += path(arch, 'none', stroke(ln, 11)) + path(arch, 'none', stroke(c, 6));
  s += rect(x0, deck - 7, w, 10, 3, c, stroke(ln, 2.6));
  if (o.lights) {
    const m = Math.max(4, Math.round(w / 26));
    for (let i = 0; i <= m; i++) {
      const lx = x0 + 8 + ((w - 16) * i) / m;
      s += circle(lx, deck - 9, 4.4, o.lights[i % o.lights.length], { opacity: 0.35 }) + circle(lx, deck - 9, 2.4, o.lights[i % o.lights.length]);
    }
  }
  return s;
}

/* ------------------------------------------------------------------ the falls */

/** Three y values (left end, middle, right end) of a curve across the falls. */
export type Tri = readonly [number, number, number];

/** Point on the quadratic through (x0, y[0]), (mid, y[1]), (x1, y[2]) at t ∈ [0, 1]. */
function triPt(x0: number, x1: number, y: Tri, t: number): [number, number] {
  const cx = (x0 + x1) / 2;
  const cy = 2 * y[1] - (y[0] + y[2]) / 2;
  const u = 1 - t;
  return [u * u * x0 + 2 * u * t * cx + t * t * x1, u * u * y[0] + 2 * u * t * cy + t * t * y[2]];
}

const triCurve = (x0: number, x1: number, y: Tri): string => `M${n(x0)} ${n(y[0])}Q${n((x0 + x1) / 2)} ${n(2 * y[1] - (y[0] + y[2]) / 2)} ${n(x1)} ${n(y[2])}`;

/** A point on the falling curtain: t runs across (0 = left end, 1 = right end), v runs down (0 = brink, 1 = base). */
export function fallsPoint(x0: number, x1: number, brink: Tri, base: Tri, t: number, v: number): [number, number] {
  const [bx, by] = triPt(x0, x1, brink, t);
  const [fx, fy] = triPt(x0, x1, base, t);
  return [lerp(bx, fx, v), lerp(by, fy, v)];
}

/** A slice of the curtain from t0 to t1 (and v0 to v1) as a path. */
export function fallsSlice(x0: number, x1: number, brink: Tri, base: Tri, t0: number, t1: number, v0 = 0, v1 = 1, steps = 6): string {
  const top: Point[] = [];
  const bot: Point[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = t0 + ((t1 - t0) * i) / steps;
    top.push(fallsPoint(x0, x1, brink, base, t, v0));
    bot.push(fallsPoint(x0, x1, brink, base, t, v1));
  }
  return poly([...top, ...bot.reverse()]);
}

export interface FallsOpts {
  time?: TimeOfDay;
  /** Coloured night illumination: one band per colour across the curtain, left to right. */
  lights?: string[] | false;
  lightOpacity?: number;
  /** Height of the upper river visible above the brink (0 = none). */
  river?: number;
  /** Number of white streaks (default 20). */
  streaks?: number;
  seed?: number;
  /** Outline the two side edges (default true). */
  edges?: boolean;
}

/**
 * The great horseshoe falls: a wide curtain of water pouring from a curved brink (`brink` = y at
 * the left end, middle and right end) down to its foot (`base`). A brink that is higher in the
 * middle (∩) is the classic view of the horseshoe from downstream; the upper river can show above
 * it. Draw `mist()` over the foot afterwards.
 */
export function horseshoeFalls(x0: number, x1: number, brink: Tri, base: Tri, o: FallsOpts = {}): string {
  const time = o.time ?? 'day';
  const night = time === 'night';
  const r = rng(o.seed ?? 7);
  let s = '';
  if (o.river) {
    const top = Math.min(brink[0], brink[1], brink[2]) - o.river;
    s += path(`${triCurve(x0, x1, brink)}L${n(x1)} ${n(top)}L${n(x0)} ${n(top)}Z`, url(RIVER[time]));
    // rapids racing to the edge: little white wave ticks
    let ticks = '';
    const m = Math.round((x1 - x0) / 34);
    for (let i = 0; i < m; i++) {
      const t = (i + 0.2 + r() * 0.6) / m;
      const f = 0.2 + r() * 0.6;
      const [bx, by] = triPt(x0, x1, brink, t);
      const yy = lerp(by, top, f);
      const w = 7 + (1 - f) * 9;
      ticks += `M${n(bx - w)} ${n(yy)}q${n(w / 2)} ${n(-3.4)} ${n(w)} 0t${n(w)} 0`;
    }
    s += path(ticks, 'none', { ...stroke('#FFFFFF', 2.8), opacity: night ? 0.35 : 0.85 });
  }
  s += path(fallsSlice(x0, x1, brink, base, 0, 1, 0, 1, 24), url(night ? 'nfFallNight' : time === 'sunset' ? 'nfFallSunset' : 'nfFall'));
  // fluted bands of water
  const flutes = Math.round((x1 - x0) / 46);
  for (let i = 0; i < flutes; i++) s += path(fallsSlice(x0, x1, brink, base, i / flutes, (i + 0.45) / flutes, 0, 1, 3), night ? '#7680CC' : '#55BFAE', { opacity: 0.13 });
  if (o.lights) {
    const m = o.lights.length;
    o.lights.forEach((c, j) => (s += path(fallsSlice(x0, x1, brink, base, j / m, (j + 1) / m, 0, 1, 6), c, { opacity: o.lightOpacity ?? 0.62 })));
  }
  // the arms turn away from us: a little shade at both ends
  s += path(fallsSlice(x0, x1, brink, base, 0, 0.07), N.fallLine, { opacity: 0.2 }) + path(fallsSlice(x0, x1, brink, base, 0.93, 1), N.fallLine, { opacity: 0.2 });
  const k = o.streaks ?? Math.round((x1 - x0) / 22);
  let white = '';
  let aqua = '';
  for (let i = 0; i < k; i++) {
    const t = (i + 0.25 + r() * 0.5) / k;
    const [ax, ay] = fallsPoint(x0, x1, brink, base, t, 0.08 + r() * 0.12);
    const [bx, by] = fallsPoint(x0, x1, brink, base, t, 0.98);
    const d = `M${n(ax)} ${n(ay)}L${n(bx)} ${n(by)}`;
    if (i % 2) white += d;
    else aqua += d;
  }
  s += path(aqua, 'none', { ...stroke(night ? '#8E98DC' : '#7FD2C2', 3.4), opacity: 0.75, 'stroke-dasharray': '26 12' });
  s += path(white, 'none', { ...stroke('#FFFFFF', 5), opacity: night ? 0.6 : 0.95, 'stroke-dasharray': '34 9 14 9' });
  // glassy green lip along the brink, with a row of white curls where the water tips over
  const lip = triCurve(x0, x1, brink);
  s += path(lip, 'none', stroke(night ? '#7E88D0' : time === 'sunset' ? '#9CCFB8' : N.fallGreen, 10));
  const curls = Math.round((x1 - x0) / 26);
  let cd = '';
  for (let i = 0; i <= curls; i++) {
    const [px, py] = fallsPoint(x0, x1, brink, base, i / curls, 0.05);
    if (i === 0) cd += `M${n(px)} ${n(py)}`;
    else {
      const [qx, qy] = fallsPoint(x0, x1, brink, base, (i - 0.5) / curls, 0.11);
      cd += `Q${n(qx)} ${n(qy)} ${n(px)} ${n(py)}`;
    }
  }
  s += path(cd, 'none', { ...stroke('#FFFFFF', 4), opacity: night ? 0.55 : 0.95 });
  s += path(lip, 'none', { ...stroke(night ? '#4E5AA6' : N.fallLine, 2.6), opacity: 0.8, transform: 'translate(0 -5)' });
  if (o.edges !== false) {
    const [lx, ly] = triPt(x0, x1, base, 0);
    const [rx, ry] = triPt(x0, x1, base, 1);
    s += path(`M${n(x0)} ${n(brink[0])}L${n(lx)} ${n(ly)}M${n(x1)} ${n(brink[2])}L${n(rx)} ${n(ry)}`, 'none', { ...stroke(night ? '#4E5AA6' : N.fallLine, 3), opacity: 0.8 });
  }
  return s;
}

/** A pile of rounded boulders along `base` from x0 to x1 (the rocky foot of a straight falls). */
export function talus(x0: number, x1: number, base: number, o: { h?: number; seed?: number; time?: TimeOfDay } = {}): string {
  const r = rng(o.seed ?? 3);
  const R = ROCK[o.time ?? 'day'];
  const h = o.h ?? 30;
  let s = '';
  let x = x0;
  while (x < x1) {
    const w = h * (0.9 + r() * 0.8);
    const hh = h * (0.55 + r() * 0.45);
    s += path(`M${n(x - w / 2)} ${n(base)}C${n(x - w / 2)} ${n(base - hh)} ${n(x + w / 2)} ${n(base - hh)} ${n(x + w / 2)} ${n(base)}Z`, R.mid, stroke(R.line, 3));
    s += shine(x - w * 0.15, base - hh * 0.6, w * 0.12, hh * 0.1, -20, 0.5);
    x += w * 0.75;
  }
  return s;
}

/** Puffy rolling spray along y from x0 to x1, `h` tall (draw over the foot of the falls). */
export function mist(x0: number, x1: number, y: number, o: { h?: number; seed?: number; opacity?: number; time?: TimeOfDay; tint?: string } = {}): string {
  const h = o.h ?? 70;
  const r = rng(o.seed ?? 5);
  const night = o.time === 'night';
  const front = night ? '#D9D6FF' : '#FFFFFF';
  const back = o.tint ?? (night ? '#A7AAE6' : '#DDF3F8');
  const pts: Array<[number, number, number]> = [];
  let x = x0;
  while (x <= x1 + h * 0.3) {
    const rr = h * (0.34 + r() * 0.3);
    pts.push([x, y - rr * (0.5 + r() * 0.5), rr]);
    x += rr * (0.9 + r() * 0.5);
  }
  const b = pts.map(([px, py, pr]) => circle(px, py - 6, pr + 4, back)).join('');
  const f = pts.map(([px, py, pr]) => circle(px, py, pr, front)).join('');
  return g(g(b, { opacity: 0.8 }) + f + rect(x0 - 10, y - h * 0.25, x1 - x0 + 20, h * 0.4, h * 0.2, front), { opacity: o.opacity ?? 0.92 });
}

/** A rising billow of spray from (x, y) (its foot), `w` wide and `h` tall, fading as it climbs. */
export function sprayPlume(x: number, y: number, w: number, h: number, o: { time?: TimeOfDay; opacity?: number } = {}): string {
  const c = o.time === 'night' ? '#D2D0FA' : '#FFFFFF';
  let s = '';
  for (let i = 0; i < 3; i++) {
    const k = i / 2;
    const cy = y - h * (0.18 + k * 0.62);
    const hw = (w / 2) * (1 - k * 0.3);
    const blob = circle(x - hw * 0.5, cy + hw * 0.12, hw * 0.52, c) + circle(x + hw * 0.08, cy - hw * 0.12, hw * 0.62, c) + circle(x + hw * 0.55, cy + hw * 0.1, hw * 0.46, c) + rect(x - hw * 0.9, cy + hw * 0.05, hw * 1.75, hw * 0.4, hw * 0.2, c);
    s += g(blob, { opacity: n((1 - k * 0.6) * (o.opacity ?? 0.55)) });
  }
  return s;
}

/* ------------------------------------------------------------------ the gorge */

/**
 * A layered limestone gorge wall with a green grassy cap. `side` = which side the rock mass is on;
 * its open face runs from (edgeX, top) down to (edgeX ± slope, base) on the other side.
 */
export function gorgeWall(side: 'left' | 'right', edgeX: number, top: number, base: number, o: { w?: number; slope?: number; time?: TimeOfDay; strata?: number; seed?: number; grass?: boolean } = {}): string {
  const R = ROCK[o.time ?? 'day'];
  const W = o.w ?? 800;
  const dir = side === 'left' ? 1 : -1;
  const outer = side === 'left' ? -12 : W + 12;
  const slope = o.slope ?? 30;
  const r = rng(o.seed ?? 6);
  const H = base - top;
  const face: Point[] = [
    [edgeX, top],
    [edgeX + dir * (slope * 0.25 + r() * 8), top + H * 0.28],
    [edgeX + dir * (slope * 0.45 - r() * 6), top + H * 0.52],
    [edgeX + dir * (slope * 0.75 + r() * 8), top + H * 0.78],
    [edgeX + dir * slope, base],
  ];
  const faceX = (y: number): number => {
    for (let i = 0; i < face.length - 1; i++) if (y <= face[i + 1][1]) return lerp(face[i][0], face[i + 1][0], (y - face[i][1]) / (face[i + 1][1] - face[i][1]));
    return face[face.length - 1][0];
  };
  const topEdge = `M${n(outer)} ${n(top + 4)}Q${n((outer + edgeX) / 2)} ${n(top - 6)} ${n(edgeX)} ${n(top)}`;
  const faceD = face.map(([x, y], i) => `${i ? 'L' : 'M'}${n(x)} ${n(y)}`).join('');
  let s = path(`${topEdge}${faceD.replace('M', 'L')}L${n(outer)} ${n(base + 10)}Z`, url(R.fill));
  // strata bands ending at the face
  const k = o.strata ?? 4;
  for (let i = 1; i <= k; i++) {
    const y = top + (H * i) / (k + 1) + (r() - 0.5) * 8;
    const ex = faceX(y) - dir * 4;
    const d = `M${n(outer)} ${n(y + (r() - 0.5) * 6)}Q${n((outer + ex) / 2)} ${n(y + (r() - 0.5) * 10)} ${n(ex)} ${n(y)}`;
    s += path(d, 'none', { ...stroke(R.mid, 7), opacity: 0.9 }) + path(d, 'none', { ...stroke('#FFFFFF', 2.4), opacity: 0.35, transform: 'translate(0 -5)' });
  }
  // shade along the open face
  const inner = face.map(([x, y]) => [x - dir * 20, y] as Point);
  s += path(poly([...face, ...inner.reverse()]), R.deep, { opacity: 0.35 });
  s += path(faceD, 'none', stroke(R.line, 4));
  if (o.grass !== false) {
    const lip = `M${n(outer)} ${n(top - 2)}Q${n((outer + edgeX) / 2)} ${n(top - 14)} ${n(edgeX + dir * 8)} ${n(top - 6)}`;
    let drips = '';
    const m = Math.max(3, Math.round(Math.abs(edgeX - outer) / 34));
    for (let i = 0; i <= m; i++) {
      const x = lerp(edgeX + dir * 6, outer, i / m);
      const yy = top + 2 + (i === 0 ? 4 : 0);
      drips += circle(x, yy, 9 + (i % 2) * 3, R.grass);
    }
    s += path(`${lip}L${n(edgeX + dir * 6)} ${n(top + 6)}L${n(outer)} ${n(top + 8)}Z`, R.grass, stroke(R.grassLine, 3.5));
    s += drips;
    s += path(lip, 'none', { ...stroke('#FFFFFF', 3), opacity: 0.4, transform: 'translate(0 4)' });
  }
  return s;
}

/** Gorge river from y = `top` down to the bottom: soft gradient, a foam line and wavelets. */
export function gorgeRiver(top: number, o: { w?: number; h?: number; time?: TimeOfDay; seed?: number; wavelets?: number; foam?: boolean } = {}): string {
  const w = o.w ?? 800;
  const h = o.h ?? 600;
  const time = o.time ?? 'day';
  const night = time === 'night';
  let s = rect(-10, top, w + 20, h - top + 10, 0, url(RIVER[time]));
  if (o.foam !== false) s += path(wavy(-10, w + 10, top + 2, 5, (o.seed ?? 3) + 1, Math.round(w / 70)), 'none', { ...stroke('#FFFFFF', 5), opacity: night ? 0.4 : 0.85 });
  const r = rng((o.seed ?? 3) + 5);
  const cnt = o.wavelets ?? Math.round(w / 40);
  let d = '';
  for (const [x, y] of scatter(o.seed ?? 3, cnt, { x: 10, y: top + 18, w: w - 20, h: h - top - 26 }, 46)) {
    const k = 0.6 + ((y - top) / (h - top)) * 0.9;
    const ww = (12 + r() * 10) * k;
    d += `M${n(x - ww)} ${n(y)}q${n(ww / 2)} ${n(-4 * k)} ${n(ww)} 0t${n(ww)} 0`;
  }
  s += path(d, 'none', { ...stroke('#FFFFFF', 3.2), opacity: night ? 0.35 : 0.75 });
  return s;
}

/** Concentric water rings around (x, y). */
export function ripples(x: number, y: number, rx: number, o: { rings?: number; color?: string; opacity?: number } = {}): string {
  let s = '';
  for (let i = 0; i < (o.rings ?? 2); i++) s += ellipse(x, y, rx * (1 - i * 0.32), rx * 0.22 * (1 - i * 0.32), 'none', { ...stroke(o.color ?? '#FFFFFF', 3), opacity: o.opacity ?? 0.8 });
  return s;
}

/** Bright little splash crown at (x, y). */
export function splash(x: number, y: number, s = 1, color = '#FFFFFF'): string {
  const a = path('M-26 0Q-22 -18 -12 -10Q-8 -28 0 -14Q6 -30 12 -10Q22 -20 26 0Z', color, { ...stroke('#BFE9F5', 3) }) + circle(-30, -18, 3.4, color) + circle(30, -22, 3, color) + circle(4, -34, 2.6, color);
  return place(a, x, y, s);
}

/* ------------------------------------------------------------------ boats */

/** Life ring centred on (x, y): white with four coloured bands. */
export function lifeRing(x: number, y: number, r: number, color: string = N.brights[0]): string {
  const ln = darken(color, 0.35);
  let a = circle(0, 0, r, '#FFFFFF', stroke(ln, Math.max(2, r * 0.16)));
  const band = (deg: number) => {
    const [ax, ay] = polar(0, 0, r, deg - 20);
    const [bx, by] = polar(0, 0, r, deg + 20);
    const [cx, cy] = polar(0, 0, r * 0.45, deg + 20);
    const [dx, dy] = polar(0, 0, r * 0.45, deg - 20);
    return path(`M${n(ax)} ${n(ay)}A${n(r)} ${n(r)} 0 0 1 ${n(bx)} ${n(by)}L${n(cx)} ${n(cy)}A${n(r * 0.45)} ${n(r * 0.45)} 0 0 0 ${n(dx)} ${n(dy)}Z`, color);
  };
  a += band(-45) + band(45) + band(135) + band(225);
  a += circle(0, 0, r * 0.45, 'none', stroke(ln, Math.max(1.6, r * 0.12))) + circle(0, 0, r, 'none', stroke(ln, Math.max(2, r * 0.14)));
  a += shine(-r * 0.4, -r * 0.5, r * 0.25, r * 0.12, -40, 0.6);
  return place(a, x, y, 1);
}

/** Seat points (deck spots, local) for riders on the viewing boat, stern to bow. */
export const BOAT_DECK: Array<[number, number]> = [
  [-28, -40],
  [42, -40],
  [112, -40],
];

export interface BoatOpts {
  hull?: string;
  trim?: string;
  cabin?: string;
  roof?: string;
  /** Riders: markup in boat-local coordinates (stand them at BOAT_DECK; their legs hide behind the hull). */
  riders?: string;
  /** Markup drawn on the cabin roof (local coordinates, roof top at y = -146). */
  roofRider?: string;
  /** Pennant on the mast: colour, or false. */
  flag?: string | false;
  /** Which way the pennant blows: 1 = towards the bow (right), -1 = towards the stern. */
  flagDir?: 1 | -1;
  /** Life ring colour on the cabin wall, or false. */
  ring?: string | false;
  /** Portholes along the hull (default 4). */
  portholes?: number;
  /** Bow wave and wake (default true). */
  wake?: boolean;
  lit?: boolean;
  flip?: boolean;
}

/**
 * A little viewing boat with its waterline centre at (x, y), bow to the right: a white hull with
 * a coloured stripe and portholes, a cabin with big windows at the stern, a mast with a pennant
 * and an open railed deck where the riders stand. ≈ 380 wide × 210 tall at s = 1.
 */
export function tourBoat(x: number, y: number, s: number, o: BoatOpts = {}): string {
  const hull = o.hull ?? '#FFFFFF';
  const hl = darken(hull === '#FFFFFF' ? '#DCD6EE' : hull, 0.42);
  const trim = o.trim ?? N.brights[2];
  const cabin = o.cabin ?? '#FFF6E6';
  const roof = o.roof ?? N.brights[2];
  let a = ellipse(4, 6, 196, 13, N.riverLine, { opacity: 0.2 });
  // mast and pennant behind the cabin
  const mx = -140;
  if (o.flag !== false) {
    const f = o.flag ?? N.brights[0];
    const d = o.flagDir ?? 1;
    a += path(`M${mx} -140V-252`, 'none', stroke(hl, 5)) + path(`M${mx} -140V-252`, 'none', stroke('#FFFFFF', 2));
    a += path(`M${mx} -250Q${mx + d * 26} -252 ${mx + d * 56} -238Q${mx + d * 26} -234 ${mx} -220Z`, f, stroke(darken(f, 0.34), 3));
    a += path(`M${mx + d * 8} -242Q${mx + d * 22} -244 ${mx + d * 38} -238`, 'none', { ...stroke('#FFFFFF', 3), opacity: 0.6 });
    a += circle(mx, -254, 4.5, N.gold, stroke(N.goldDeep, 2));
  }
  // cabin
  a += rect(-158, -134, 98, 96, 10, cabin, stroke(darken(cabin, 0.42), 3.5));
  const glass = o.lit ? '#FFE69A' : '#BFE6F7';
  if (o.lit) a += softGlow(-108, -100, 60, '#FFE69A', 0.8);
  a += rect(-148, -122, 36, 30, 7, glass, stroke(hl, 3)) + rect(-104, -122, 36, 30, 7, glass, stroke(hl, 3));
  if (!o.lit) a += path('M-142 -114l10 -0M-98 -114l10 0', 'none', { ...stroke('#FFFFFF', 3.4), opacity: 0.85 });
  if (o.ring !== false) a += lifeRing(-109, -66, 15, o.ring ?? N.brights[0]);
  a += path('M-166 -134Q-168 -150 -150 -150H-68Q-50 -150 -52 -134Z', roof, stroke(darken(roof, 0.36), 3.5));
  a += path('M-150 -144H-80', 'none', { ...stroke('#FFFFFF', 3), opacity: 0.5 });
  if (o.roofRider) a += o.roofRider;
  // riders stand on the open deck
  if (o.riders) a += o.riders;
  // railing in front of the riders
  const rail = 'M-56 -84H176M-56 -66H178';
  let posts = '';
  for (let px = -52; px <= 172; px += 28) posts += `M${px} -86V-50`;
  a += path(posts, 'none', stroke(hl, 6)) + path(posts, 'none', stroke('#FFFFFF', 2.6));
  a += path(rail, 'none', stroke(hl, 7)) + path(rail, 'none', stroke('#FFFFFF', 3.4));
  // hull
  a += path('M-176 -52L-170 -8Q-166 4 -148 4H132Q162 2 180 -28L194 -64Q160 -56 120 -54L-176 -52Z', hull, stroke(hl, 4));
  a += path('M-173 -26H184L180 -16H-171Z', trim, stroke(darken(trim, 0.34), 2.6));
  const ports = Math.max(0, Math.min(6, o.portholes ?? 4));
  for (let i = 0; i < ports; i++) a += circle(-124 + i * 56, -39, 6.5, glass, stroke(hl, 2.6));
  a += path('M-160 -46H110', 'none', { ...stroke('#FFFFFF', 3), opacity: 0.7 });
  if (o.wake !== false) {
    a += path('M186 -6q12 -14 26 -4q6 -10 16 -2M-186 0q-14 -10 -28 0', 'none', stroke('#FFFFFF', 5));
    a += circle(222, -20, 3.6, '#FFFFFF') + circle(232, -8, 2.6, '#FFFFFF') + circle(-214, -12, 3, '#FFFFFF');
    a += path('M-220 10q22 -8 44 0t44 0t44 0t44 0t44 0t44 0t44 0t44 0t44 0t44 0', 'none', { ...stroke('#FFFFFF', 4), opacity: 0.85 });
  }
  return place(a, x, y, s, !!o.flip);
}

/**
 * A rain umbrella held by its hooked handle at (x, y): shaft up, scalloped canopy on top
 * (≈ 116 wide × 150 tall at s = 1). 'stripes' alternates the panels, 'dots' sprinkles spots.
 */
export function umbrella(x: number, y: number, s: number, o: { color?: string; color2?: string; pattern?: 'stripes' | 'dots' | 'plain'; rot?: number } = {}): string {
  const c = o.color ?? N.brights[0];
  const c2 = o.color2 ?? '#FFFFFF';
  const ln = darken(c, 0.36);
  const pat = o.pattern ?? 'stripes';
  const xs = [-58, -39, -19.5, 0, 19.5, 39, 58];
  let a = path('M0 -4V-100', 'none', stroke('#6E6A9E', 5.5)) + path('M0 -4V-100', 'none', stroke('#E8E2F4', 2.4));
  a += path('M0 -4Q0 8 -8 8Q-15 8 -15 1', 'none', stroke(N.woodLine, 7)) + path('M0 -4Q0 8 -8 8Q-15 8 -15 1', 'none', stroke(N.wood, 3.4));
  a += path(`M-58 -96C-56 -128 -30 -146 0 -146C30 -146 56 -128 58 -96${xs
    .slice(0, -1)
    .reverse()
    .map((x1, i, arr) => `Q${n((x1 + (i ? arr[i - 1] : 58)) / 2)} -104 ${n(x1)} -96`)
    .join('')}Z`, c, stroke(ln, 3.4));
  if (pat === 'stripes') {
    for (let i = 1; i < xs.length - 1; i += 2) a += path(`M0 -146Q${n(xs[i] * 0.62)} -134 ${n(xs[i])} -96Q${n((xs[i] + xs[i + 1]) / 2)} -104 ${n(xs[i + 1])} -96Q${n(xs[i + 1] * 0.62)} -134 0 -146Z`, c2, stroke(ln, 2));
  } else if (pat === 'dots') {
    for (const [dx, dy, r] of [
      [-38, -110, 6],
      [-16, -128, 5.5],
      [14, -130, 5.5],
      [36, -112, 6],
      [-12, -106, 5],
      [16, -108, 5],
      [0, -138, 4],
    ] as const)
      a += circle(dx, dy, r, c2, stroke(ln, 1.6));
  }
  a += path('M0 -146L-39 -96M0 -146L-19.5 -96M0 -146L19.5 -96M0 -146L39 -96M0 -146V-96', 'none', { ...stroke(ln, 2), opacity: 0.4 });
  a += circle(0, -150, 4.5, N.gold, stroke(N.goldDeep, 2));
  a += path('M-40 -118Q-30 -134 -14 -140', 'none', { ...stroke('#FFFFFF', 4.5), opacity: 0.5 });
  return place(a, x, y, s, false, o.rot ?? 0);
}

/** Little lit boat for night scenes, waterline centre (x, y). ≈ 90 wide at s = 1. */
export function nightBoat(x: number, y: number, s: number, o: { color?: string; light?: string } = {}): string {
  const c = o.color ?? '#FFFFFF';
  const ln = '#4E4A8E';
  const light = o.light ?? '#FFE69A';
  let a = softGlow(0, -24, 46, light, 0.9);
  a += rect(-24, -40, 40, 24, 6, '#E8E2FA', stroke(ln, 3)) + rect(-18, -34, 12, 10, 3, light) + rect(-2, -34, 12, 10, 3, light);
  a += path('M-48 -18H44Q40 2 22 4H-34Q-46 2 -48 -18Z', c, stroke(ln, 3.5)) + path('M-44 -10H40', 'none', stroke(N.brights[0], 4));
  a += path(`M-4 -40V-58`, 'none', stroke(ln, 3)) + circle(-4, -60, 4, light, stroke(ln, 1.6));
  a += path('M-60 8q14 -6 28 0t28 0t28 0t28 0', 'none', { ...stroke(light, 3), opacity: 0.6 });
  return place(a, x, y, s);
}

/* ------------------------------------------------------------------ park & garden */

/** Round park tree on (x, base), `h` tall. `blossom` sprinkles flower dots over the canopy. */
export function parkTree(x: number, base: number, h: number, o: { color?: string; blossom?: string | false; time?: TimeOfDay; flip?: boolean; shadow?: boolean; seed?: number } = {}): string {
  const night = o.time === 'night';
  const c = o.color ?? (night ? '#6E86C6' : o.time === 'sunset' ? '#A8D68E' : N.leaf);
  const ln = darken(c, 0.42);
  const k = h / 160;
  let a = o.shadow === false ? '' : dshadow(0, 0, 50, 8, 0.16);
  a += path('M-9 0C-8 -24 -9 -48 -6 -72L6 -72C9 -48 8 -24 9 0Z', N.trunk, stroke(N.trunkLine, 3.4));
  a += path('M0 -60L-16 -82M2 -52L18 -76', 'none', stroke(N.trunkLine, 7)) + path('M0 -60L-16 -82M2 -52L18 -76', 'none', stroke(N.trunk, 3.2));
  const blobs: Array<[number, number, number]> = [
    [-34, -84, 30],
    [34, -86, 30],
    [-18, -118, 34],
    [20, -120, 33],
    [0, -100, 36],
    [0, -138, 24],
  ];
  a += g(blobs.map(([bx, by, br]) => circle(bx, by, br + 2.2, ln)).join('') + blobs.map(([bx, by, br]) => circle(bx, by, br - 2.2, c)).join(''));
  a += circle(-20, -122, 16, lighten(c, 0.25), { opacity: 0.8 }) + circle(-38, -90, 11, lighten(c, 0.2), { opacity: 0.7 });
  a += path('M-30 -132Q-22 -142 -10 -144', 'none', { ...stroke('#FFFFFF', 4), opacity: 0.45 });
  if (o.blossom) {
    const r = rng(o.seed ?? 9);
    for (const [bx, by] of scatter((o.seed ?? 9) + 2, 11, { x: -54, y: -150, w: 108, h: 84 }, 14)) {
      const inside = blobs.some(([cx, cy, cr]) => Math.hypot(bx - cx, by - cy) < cr - 6);
      if (inside) a += circle(bx, by, 4.6 + r() * 1.6, o.blossom, stroke(darken(o.blossom, 0.3), 1.6)) + circle(bx - 1.2, by - 1.2, 1.4, '#FFFFFF', { opacity: 0.8 });
    }
  }
  return place(a, x, base, k, !!o.flip);
}

/** Mid-distance row of round treetops between x0 and x1 on `base` (soft outline). */
export function treeRow(x0: number, x1: number, base: number, o: { h?: number; color?: string; seed?: number; time?: TimeOfDay } = {}): string {
  const r = rng(o.seed ?? 5);
  const H = o.h ?? 50;
  const c = o.color ?? (o.time === 'night' ? '#5D6CB4' : o.time === 'sunset' ? '#B6CF92' : '#9ED8A6');
  const ln = darken(c, 0.25);
  const pts: Array<[number, number, number]> = [];
  for (let x = x0; x <= x1; x += H * (0.45 + r() * 0.3)) pts.push([x, base - H * (0.45 + r() * 0.35), H * (0.32 + r() * 0.18)]);
  return g(pts.map(([px, py, pr]) => circle(px, py, pr + 1.8, ln)).join('') + rect(x0 - 6, base - H * 0.5, x1 - x0 + 12, H * 0.5 + 4, 4, c) + pts.map(([px, py, pr]) => circle(px, py, pr - 1.2, c)).join('') + pts.map(([px, py, pr]) => circle(px - pr * 0.3, py - pr * 0.3, pr * 0.35, lighten(c, 0.3))).join(''));
}

/** Grassy parkland from a wavy top edge around y down to the bottom of the picture. */
export function lawn(y: number, o: { w?: number; h?: number; time?: TimeOfDay; wave?: number; seed?: number; tufts?: number; dots?: number } = {}): string {
  const w = o.w ?? 800;
  const h = o.h ?? 600;
  const G = GRASS[o.time ?? 'day'];
  const seed = o.seed ?? 8;
  const edge = wavy(-10, w + 10, y, o.wave ?? 10, seed, Math.max(4, Math.round(w / 160)));
  let s = path(`${edge}V${h + 10}H-10Z`, url(G.fill));
  s += path(edge, 'none', { ...stroke(G.line, 4), opacity: 0.85 });
  const r = rng(seed + 3);
  let blades = '';
  for (let i = 0; i < (o.tufts ?? Math.round(w / 60)); i++) {
    const tx = r() * w;
    const ty = y + 24 + r() * (h - y - 30);
    const k = 0.7 + ((ty - y) / (h - y)) * 0.6;
    blades += `M${n(tx - 8 * k)} ${n(ty)}q${n(-1 * k)} ${n(-8 * k)} ${n(-5 * k)} ${n(-13 * k)}M${n(tx)} ${n(ty)}q0 ${n(-10 * k)} ${n(2 * k)} ${n(-16 * k)}M${n(tx + 8 * k)} ${n(ty)}q${n(2 * k)} ${n(-7 * k)} ${n(6 * k)} ${n(-11 * k)}`;
  }
  s += path(blades, 'none', stroke(G.blade, 3));
  for (let i = 0; i < (o.dots ?? Math.round(w / 40)); i++) s += circle(r() * w, y + 18 + r() * (h - y - 20), 2 + r() * 1.6, i % 3 === 0 ? '#FFFFFF' : i % 3 === 1 ? '#FFE88F' : '#FFC2D6', { opacity: o.time === 'night' ? 0.4 : 0.85 });
  return s;
}

/** A clipped hedge from x0 to x1 on `base`, `h` tall, with optional flower dots along the top. */
export function hedge(x0: number, x1: number, base: number, h: number, o: { color?: string; flowers?: string | false; time?: TimeOfDay } = {}): string {
  const c = o.color ?? (o.time === 'night' ? '#5F72B6' : o.time === 'sunset' ? '#9CCB86' : '#7FCB8E');
  const ln = darken(c, 0.4);
  const m = Math.max(2, Math.round((x1 - x0) / 34));
  let top = `M${n(x0)} ${n(base)}V${n(base - h + 12)}`;
  for (let i = 0; i < m; i++) {
    const a = x0 + ((x1 - x0) * i) / m;
    const b = x0 + ((x1 - x0) * (i + 1)) / m;
    top += `Q${n((a + b) / 2)} ${n(base - h - 8)} ${n(b)} ${n(base - h + 12)}`;
  }
  let s = path(`${top}V${n(base)}Z`, c, stroke(ln, 3.5));
  s += path(`M${n(x0 + 8)} ${n(base - h + 16)}H${n(x1 - 8)}`, 'none', { ...stroke(lighten(c, 0.3), 5), opacity: 0.6 });
  if (o.flowers) for (let i = 0; i < m; i++) s += circle(x0 + ((x1 - x0) * (i + 0.5)) / m, base - h + 2, 5, o.flowers, stroke(darken(o.flowers, 0.3), 1.8));
  return s;
}

/** A cheerful tulip on (x, base). ≈ 46 tall at s = 1. */
export function tulip(x: number, base: number, s: number, color: string): string {
  const ln = darken(color, 0.34);
  const st = '#7FC48A';
  let a = path('M0 0Q2 -16 0 -30', 'none', stroke(darken(st, 0.4), 5)) + path('M0 0Q2 -16 0 -30', 'none', stroke(st, 2.4));
  a += path('M0 -6Q-12 -10 -12 -22Q-2 -18 0 -10Z', st, stroke(darken(st, 0.4), 1.8));
  a += path('M-9 -44Q-12 -30 -6 -26H6Q12 -30 9 -44L4 -38L0 -46L-4 -38Z', color, stroke(ln, 2.4));
  a += path('M-5 -38Q-5 -32 -2 -30', 'none', { ...stroke('#FFFFFF', 2.2), opacity: 0.6 });
  return place(a, x, base, s);
}

/** A row of tulips from x0 to x1 on `base`, colours cycling. */
export function tulipRow(x0: number, x1: number, base: number, colors: string[], o: { count?: number; s?: number } = {}): string {
  const k = o.count ?? Math.max(2, Math.round((x1 - x0) / 26));
  let s = '';
  for (let i = 0; i < k; i++) s += tulip(lerp(x0, x1, k > 1 ? i / (k - 1) : 0.5), base + (i % 2) * 4, (o.s ?? 1) * (i % 2 ? 0.92 : 1), colors[i % colors.length]);
  return s;
}

/** Park bench on (x, base). ≈ 130 wide × 80 tall at s = 1. */
export function bench(x: number, base: number, s: number, o: { color?: string; frame?: string; flip?: boolean } = {}): string {
  const c = o.color ?? N.wood;
  const ln = darken(c, 0.42);
  const f = o.frame ?? N.iron;
  const fl = darken(f, 0.42);
  let a = dshadow(0, 0, 66, 6, 0.16);
  a += path('M-52 0V-36M52 0V-36M-48 -36L-56 -76M48 -36L56 -76', 'none', stroke(fl, 7)) + path('M-52 0V-36M52 0V-36M-48 -36L-56 -76M48 -36L56 -76', 'none', stroke(f, 3.4));
  for (const yy of [-76, -62]) a += rect(-64, yy, 128, 10, 4, c, stroke(ln, 2.8));
  a += rect(-66, -40, 132, 10, 4, c, stroke(ln, 2.8)) + rect(-62, -30, 124, 8, 3, darken(c, 0.12), stroke(ln, 2.4));
  a += path('M-58 -72H40', 'none', { ...stroke('#FFFFFF', 2.6), opacity: 0.5 });
  return place(a, x, base, s, !!o.flip);
}

/** Old-fashioned lamp post on (x, base) with an optional hanging flower basket. ≈ 190 tall at s = 1. */
export function lampPost(x: number, base: number, s: number, o: { lit?: boolean; color?: string; basket?: string | false; glow?: string } = {}): string {
  const c = o.color ?? N.iron;
  const ln = darken(c, 0.45);
  const glow = o.glow ?? '#FFE69A';
  let a = dshadow(0, 0, 22, 5, 0.18);
  a += path('M-14 0Q-14 -14 -6 -16H6Q14 -14 14 0Z', c, stroke(ln, 3));
  a += path('M0 -14V-160', 'none', stroke(ln, 9)) + path('M0 -14V-160', 'none', stroke(c, 4.5));
  if (o.basket) {
    a += path('M0 -128H30V-118', 'none', stroke(ln, 3.4));
    a += path('M30 -118L22 -106M30 -118L38 -106', 'none', stroke(ln, 2));
    a += path('M14 -106H46Q44 -84 30 -82Q16 -84 14 -106Z', N.wood, stroke(N.woodLine, 2.6));
    a += path('M14 -100q-6 10 -3 20M46 -100q6 10 3 20M24 -92q-2 10 0 16', 'none', stroke('#7FC48A', 3.4));
    a += circle(16, -110, 8, o.basket, stroke(darken(o.basket, 0.3), 1.8)) + circle(44, -110, 8, o.basket, stroke(darken(o.basket, 0.3), 1.8)) + circle(30, -116, 9, o.basket, stroke(darken(o.basket, 0.3), 1.8));
    a += circle(16, -110, 2.6, '#FFE07A') + circle(44, -110, 2.6, '#FFE07A') + circle(30, -116, 3, '#FFE07A');
  }
  if (o.lit) a += softGlow(0, -176, 60, glow, 1.1);
  a += path('M-14 -164H14L10 -188H-10Z', o.lit ? glow : '#E9F3FF', stroke(ln, 3));
  a += path('M-18 -188Q0 -204 18 -188Z', c, stroke(ln, 3)) + circle(0, -202, 4, c, stroke(ln, 2.4));
  a += rect(-18, -166, 36, 6, 3, c, stroke(ln, 2.4));
  return place(a, x, base, s);
}

/** Lookout railing from x0 to x1 on `base`: posts with ball tops, two rails and thin balusters. */
export function railing(x0: number, x1: number, base: number, o: { h?: number; posts?: number; color?: string; time?: TimeOfDay } = {}): string {
  const c = o.color ?? (o.time === 'night' ? '#A79CDA' : N.iron);
  const ln = darken(c, 0.42);
  const h = o.h ?? 56;
  const k = Math.max(2, o.posts ?? 5);
  let bal = '';
  for (let x = x0 + 9; x < x1 - 4; x += 13) bal += `M${n(x)} ${n(base)}V${n(base - h + 6)}`;
  let s = path(bal, 'none', stroke(ln, 4.4)) + path(bal, 'none', stroke(c, 1.8));
  const rails = `M${n(x0)} ${n(base - h + 4)}H${n(x1)}M${n(x0)} ${n(base - 12)}H${n(x1)}`;
  s += path(rails, 'none', stroke(ln, 8)) + path(rails, 'none', stroke(c, 4));
  s += path(`M${n(x0)} ${n(base - h + 2)}H${n(x1)}`, 'none', { ...stroke('#FFFFFF', 1.8), opacity: 0.5 });
  for (let i = 0; i < k; i++) {
    const px = lerp(x0, x1, i / (k - 1));
    s += rect(px - 6, base - h - 4, 12, h + 6, 4, c, stroke(ln, 2.8)) + circle(px, base - h - 8, 7, c, stroke(ln, 2.6)) + circle(px - 2, base - h - 10, 2, '#FFFFFF', { opacity: 0.6 });
  }
  return s;
}

/** Coin-operated binocular viewer on a post at (x, base), looking left or right. ≈ 120 tall at s = 1. */
export function viewer(x: number, base: number, s: number, o: { color?: string; dir?: 'left' | 'right' } = {}): string {
  const c = o.color ?? N.brights[2];
  const ln = darken(c, 0.42);
  let a = dshadow(0, 0, 24, 5, 0.18);
  a += path('M-18 0Q-16 -12 -6 -14H6Q16 -12 18 0Z', N.iron, stroke(darken(N.iron, 0.42), 3));
  a += path('M0 -12V-70', 'none', stroke(darken(N.iron, 0.42), 9)) + path('M0 -12V-70', 'none', stroke(N.iron, 4.5));
  a += rect(-22, -102, 44, 34, 12, c, stroke(ln, 3.5));
  a += rect(18, -104, 22, 16, 6, c, stroke(ln, 3)) + rect(18, -86, 22, 16, 6, c, stroke(ln, 3));
  a += ellipse(41, -96, 3.5, 6, '#CDEBFA', stroke(ln, 2)) + ellipse(41, -78, 3.5, 6, '#CDEBFA', stroke(ln, 2));
  a += rect(-30, -98, 10, 10, 3, darken(c, 0.15), stroke(ln, 2.4)) + rect(-30, -84, 10, 10, 3, darken(c, 0.15), stroke(ln, 2.4));
  a += rect(-8, -80, 16, 6, 3, N.gold, stroke(N.goldDeep, 1.6));
  a += shine(-10, -94, 6, 3.4, -20, 0.55);
  return place(a, x, base, s, o.dir === 'left');
}

/**
 * The giant flower clock: a round flower bed tipped up on a bank (an ellipse rx × ry on the
 * picture), with a ring of flowers, a patterned field, twelve flower hour marks and two big hands.
 * `markers` colours cycle around the hour marks (index 0 = 12 o'clock).
 */
export function floralClock(x: number, y: number, rx: number, ry: number, o: { hour?: number; minute?: number; ring?: string; field?: [string, string]; markers?: string[]; hand?: string; rim?: string } = {}): string {
  const ring = o.ring ?? '#FF9FBF';
  const [fa, fb] = o.field ?? ['#FFE68A', '#C9AEFF'];
  const markers = o.markers ?? ['#FFFFFF', '#FF8FB1'];
  const hand = o.hand ?? '#7A6AA8';
  const rim = o.rim ?? '#E7DCEF';
  const at = (deg: number, k: number): [number, number] => [x + Math.sin((deg * Math.PI) / 180) * rx * k, y - Math.cos((deg * Math.PI) / 180) * ry * k];
  let s = ellipse(x, y + 12, rx + 12, ry + 10, '#6FA87E', { opacity: 0.35 });
  // stone rim and the outer flower ring
  s += ellipse(x, y + 4, rx + 8, ry + 7, rim, stroke(darken(rim, 0.38), 3.5));
  s += ellipse(x, y, rx, ry, ring, stroke(darken(ring, 0.34), 3));
  let dots = '';
  for (let i = 0; i < 36; i++) {
    const [px, py] = at(i * 10, 0.93);
    dots += `M${n(px)} ${n(py)}h0.01`;
  }
  s += path(dots, 'none', { ...stroke(lighten(ring, 0.55), 6), opacity: 0.9 });
  // green field with a pinwheel of two flower colours
  s += ellipse(x, y, rx * 0.86, ry * 0.86, '#8ED69A', stroke('#5DA978', 2.6));
  for (let i = 0; i < 12; i++) {
    const [ax, ay] = at(i * 30 - 12, 0.66);
    const [bx, by] = at(i * 30 + 12, 0.66);
    s += path(`M${n(x)} ${n(y)}L${n(ax)} ${n(ay)}L${n(bx)} ${n(by)}Z`, i % 2 ? fb : fa, { opacity: 0.9 });
  }
  s += ellipse(x, y, rx * 0.66, ry * 0.66, 'none', { ...stroke('#FFFFFF', 3), opacity: 0.6 });
  // the hour marks: little flower clusters
  for (let i = 0; i < 12; i++) {
    const [px, py] = at(i * 30, 0.78);
    const big = i % 3 === 0;
    s += blossom(px, py, big ? 8.5 : 6.5, markers[i % markers.length], i % 3 === 0 ? '#FFD45C' : '#FFE07A');
  }
  // hands
  const handPath = (deg: number, len: number, w: number): string => {
    const [tx, ty] = at(deg, len);
    const [lx, ly] = at(deg - 90, w);
    const [bx, by] = at(deg + 180, 0.1);
    const lx2 = x - (lx - x);
    const ly2 = y - (ly - y);
    return `M${n(bx)} ${n(by)}L${n(lx)} ${n(ly)}L${n(tx)} ${n(ty)}L${n(lx2)} ${n(ly2)}Z`;
  };
  const hDeg = ((o.hour ?? 3) % 12) * 30 + ((o.minute ?? 0) / 60) * 30;
  const mDeg = (o.minute ?? 0) * 6;
  s += path(handPath(mDeg, 0.74, 0.06), hand, stroke(darken(hand, 0.4), 3));
  s += path(handPath(hDeg, 0.5, 0.1), hand, stroke(darken(hand, 0.4), 3));
  const [mtx, mty] = at(mDeg, 0.74);
  const [htx, hty] = at(hDeg, 0.5);
  s += circle(mtx, mty, 5, N.gold, stroke(N.goldDeep, 2)) + circle(htx, hty, 6, N.gold, stroke(N.goldDeep, 2));
  s += ellipse(x, y, 13, 9, N.gold, stroke(N.goldDeep, 3)) + circle(x - 3, y - 3, 3, '#FFFFFF', { opacity: 0.7 });
  return s;
}

/** Where a floral clock's hour mark `i` (0 = 12 o'clock) sits, for hit areas. */
export function clockMark(x: number, y: number, rx: number, ry: number, i: number): Point {
  const deg = i * 30;
  return [x + Math.sin((deg * Math.PI) / 180) * rx * 0.78, y - Math.cos((deg * Math.PI) / 180) * ry * 0.78];
}

/* ------------------------------------------------------------------ picnic */

/** A gingham picnic blanket centred on (x, y): a slanted rectangle `w` × `h`. */
export function picnicBlanket(x: number, y: number, w: number, h: number, o: { color?: string; skew?: number; checks?: number } = {}): string {
  const c = o.color ?? N.brights[0];
  const ln = darken(c, 0.34);
  const k = o.skew ?? 30;
  const corners: Point[] = [
    [x - w / 2 + k, y - h / 2],
    [x + w / 2 + k, y - h / 2],
    [x + w / 2 - k, y + h / 2],
    [x - w / 2 - k, y + h / 2],
  ];
  let s = path(poly(corners.map(([px, py]) => [px + 6, py + 8] as Point)), P.ink, { opacity: 0.1 });
  s += path(poly(corners), '#FFFBF4', stroke(ln, 3.5));
  const m = o.checks ?? 6;
  for (let i = 0; i < m; i += 2) {
    const t0 = i / m;
    const t1 = (i + 1) / m;
    // across stripes
    const a0: Point = [lerp(corners[0][0], corners[3][0], t0), lerp(corners[0][1], corners[3][1], t0)];
    const b0: Point = [lerp(corners[1][0], corners[2][0], t0), lerp(corners[1][1], corners[2][1], t0)];
    const a1: Point = [lerp(corners[0][0], corners[3][0], t1), lerp(corners[0][1], corners[3][1], t1)];
    const b1: Point = [lerp(corners[1][0], corners[2][0], t1), lerp(corners[1][1], corners[2][1], t1)];
    s += path(poly([a0, b0, b1, a1]), c, { opacity: 0.45 });
  }
  const mm = Math.round(m * (w / h) * 0.7);
  for (let i = 0; i < mm; i += 2) {
    const t0 = i / mm;
    const t1 = (i + 1) / mm;
    const a0: Point = [lerp(corners[0][0], corners[1][0], t0), lerp(corners[0][1], corners[1][1], t0)];
    const b0: Point = [lerp(corners[3][0], corners[2][0], t0), lerp(corners[3][1], corners[2][1], t0)];
    const a1: Point = [lerp(corners[0][0], corners[1][0], t1), lerp(corners[0][1], corners[1][1], t1)];
    const b1: Point = [lerp(corners[3][0], corners[2][0], t1), lerp(corners[3][1], corners[2][1], t1)];
    s += path(poly([a0, a1, b1, b0]), c, { opacity: 0.45 });
  }
  s += path(poly(corners), 'none', stroke(ln, 3.5));
  return s;
}

/** Wicker picnic basket on (x, base) with a handle and a checked cloth peeking out. ≈ 90 wide at s = 1. */
export function picnicBasket(x: number, base: number, s: number, o: { color?: string; cloth?: string } = {}): string {
  const c = o.color ?? '#F2C58E';
  const ln = darken(c, 0.45);
  const cloth = o.cloth ?? N.brights[0];
  let a = dshadow(0, 0, 50, 7, 0.18);
  a += path('M-30 -42Q-30 -86 0 -86Q30 -86 30 -42', 'none', stroke(ln, 9)) + path('M-30 -42Q-30 -86 0 -86Q30 -86 30 -42', 'none', stroke(c, 4.5));
  a += path('M-34 -44Q-20 -60 0 -50Q20 -62 36 -44Z', cloth, stroke(darken(cloth, 0.34), 2.6)) + path('M-20 -52l6 6M-4 -52l6 6M12 -54l6 6', 'none', { ...stroke('#FFFFFF', 3), opacity: 0.8 });
  a += path('M-44 -46H44L36 -4Q34 0 28 0H-28Q-34 0 -36 -4Z', c, stroke(ln, 3.5));
  a += path('M-40 -32H40M-38 -18H38', 'none', { ...stroke(ln, 2.2), opacity: 0.45 });
  a += path('M-28 -46V0M-10 -46V0M10 -46V0M28 -46V0', 'none', { ...stroke(ln, 2), opacity: 0.3 });
  a += rect(-48, -50, 96, 10, 5, lighten(c, 0.15), stroke(ln, 3));
  a += shine(-26, -30, 8, 4, -10, 0.5);
  return place(a, x, base, s);
}

/** A soft round peach centred on (x, y), radius r, with a crease and a leaf. */
export function peach(x: number, y: number, r: number): string {
  return (
    circle(x, y, r, url('nfPeach'), stroke('#D7786E', Math.max(2, r * 0.16))) +
    path(`M${n(x + r * 0.1)} ${n(y - r * 0.85)}Q${n(x + r * 0.45)} ${n(y)} ${n(x + r * 0.15)} ${n(y + r * 0.8)}`, 'none', { ...stroke('#E88E7E', Math.max(1.6, r * 0.12)), opacity: 0.7 }) +
    path(`M${n(x)} ${n(y - r * 0.9)}q${n(r * 0.4)} ${n(-r * 0.6)} ${n(r * 0.9)} ${n(-r * 0.4)}q${n(-r * 0.3)} ${n(r * 0.5)} ${n(-r * 0.9)} ${n(r * 0.4)}Z`, '#8ED69A', stroke('#4F9C70', Math.max(1.4, r * 0.1))) +
    shine(x - r * 0.4, y - r * 0.3, r * 0.25, r * 0.15, -40, 0.7)
  );
}

/** Positions of `count` peaches in a little pile around (x, y) (radius r each). */
export function peachPoints(x: number, y: number, r: number, count: number): Point[] {
  const slots: Array<[number, number]> = [
    [-1.05, 0],
    [1.05, 0],
    [0, -0.85],
    [3.2, 0.15],
    [-3.2, 0.15],
    [-1.05, -1.7],
  ];
  return slots.slice(0, count).map(([dx, dy]) => [n(x + dx * r), n(y + dy * r)] as Point);
}

/** A little pile of peaches (front row first is drawn last). */
export function peaches(x: number, y: number, r: number, count: number): string {
  return peachPoints(x, y, r, count)
    .map((p, i) => [p, i] as const)
    .sort((a, b) => a[0][1] - b[0][1])
    .map(([[px, py]]) => peach(px, py, r))
    .join('');
}

/** Bunch of grapes hanging from (x, y). ≈ 40 wide × 56 tall at s = 1. */
export function grapes(x: number, y: number, s: number, color = '#B79BFF'): string {
  const ln = darken(color, 0.38);
  const pts: Array<[number, number]> = [
    [-12, 10],
    [0, 10],
    [12, 10],
    [-6, 21],
    [6, 21],
    [-12, 31],
    [0, 32],
    [10, 31],
    [-4, 42],
    [6, 42],
    [0, 52],
  ];
  let a = path('M0 4Q2 -6 -2 -12', 'none', stroke('#8E5A3C', 3.4)) + path('M0 -4Q12 -14 22 -8Q14 2 0 -4Z', '#8ED69A', stroke('#4F9C70', 2));
  for (const [px, py] of [...pts].reverse()) a += circle(px, py, 7.4, color, stroke(ln, 2.2)) + circle(px - 2.4, py - 2.4, 2, '#FFFFFF', { opacity: 0.7 });
  return place(a, x, y, s);
}

/** A triangle sandwich lying at (x, y). ≈ 50 wide at s = 1. */
export function sandwich(x: number, y: number, s: number, o: { filling?: string; rot?: number } = {}): string {
  const f = o.filling ?? '#9EDB8E';
  const a =
    path('M-24 8L22 8L-2 -22Z', '#FFF0CF', stroke('#C99A5E', 3)) +
    path('M-22 6Q0 0 20 6', 'none', stroke(f, 4)) +
    path('M-24 14L22 14L22 8L-24 8Z', '#FFE2A6', stroke('#C99A5E', 2.6)) +
    path('M-14 -2l10 0', 'none', { ...stroke('#FFFFFF', 2.4), opacity: 0.6 });
  return place(a, x, y, s, false, o.rot ?? 0);
}

/** Paper cup of juice with a bendy straw at (x, base). ≈ 30 wide at s = 1. */
export function juiceCup(x: number, base: number, s: number, color: string = N.brights[1]): string {
  const ln = darken(color, 0.38);
  const a =
    path('M6 -36L14 -52L22 -52', 'none', stroke('#FF8FB1', 3.4)) +
    path('M-14 -36H14L10 0H-10Z', color, stroke(ln, 2.8)) +
    path('M-12 -26H12', 'none', { ...stroke('#FFFFFF', 3), opacity: 0.6 }) +
    ellipse(0, -36, 14, 3.4, lighten(color, 0.4), stroke(ln, 2.2));
  return place(a, x, base, s);
}

/* ------------------------------------------------------------------ sky toys & party bits */

export type KiteShape = 'diamond' | 'heart';

/**
 * A kite centred on (x, y) with a bowed tail; `tail` bows hang down to the left. `line` = the
 * point its string goes to (scene coords), drawn straight from the kite's foot.
 */
export function kite(x: number, y: number, s: number, o: { shape?: KiteShape; color?: string; color2?: string; tail?: number; line?: Point; rot?: number } = {}): string {
  const c = o.color ?? N.brights[0];
  const c2 = o.color2 ?? N.brights[1];
  const ln = darken(c, 0.36);
  const shape = o.shape ?? 'diamond';
  let a = '';
  const tailD = 'M0 34Q-20 54 -8 76T-14 118';
  a += path(tailD, 'none', stroke(ln, 2.4));
  const bows = Math.max(0, Math.min(4, o.tail ?? 3));
  const bowPts: Array<[number, number]> = [
    [-10, 50],
    [-10, 72],
    [-10, 94],
    [-13, 114],
  ];
  for (let i = 0; i < bows; i++) {
    const [bx, by] = bowPts[i];
    const bc = i % 2 ? c : c2;
    a += path(`M${bx} ${by}l-9 -6v12zM${bx} ${by}l9 -6v12z`, bc, stroke(darken(bc, 0.34), 2));
  }
  if (shape === 'diamond') {
    a += path('M0 -40L28 -4L0 36L-28 -4Z', c, stroke(ln, 3.4));
    a += path('M0 -40L28 -4L0 -4Z', c2) + path('M0 36L-28 -4L0 -4Z', c2);
    a += path('M0 -40L28 -4L0 36L-28 -4Z', 'none', stroke(ln, 3.4)) + path('M0 -40V36M-28 -4H28', 'none', { ...stroke(ln, 2), opacity: 0.6 });
  } else {
    a += heart(0, 0, 36, c, stroke(ln, 3.4));
    a += heart(0, 2, 18, c2, { opacity: 0.9 });
  }
  a += shine(-10, -16, 6, 3.4, -40, 0.6);
  let out = place(a, x, y, s, false, o.rot ?? 0);
  if (o.line) {
    const rad = ((o.rot ?? 0) * Math.PI) / 180;
    const fx = x - Math.sin(rad) * 34 * s;
    const fy = y + Math.cos(rad) * 34 * s;
    out = path(`M${n(fx)} ${n(fy)}Q${n((fx + o.line[0]) / 2 + 20)} ${n((fy + o.line[1]) / 2 + 30)} ${n(o.line[0])} ${n(o.line[1])}`, 'none', { ...stroke('#FFFFFF', 2), opacity: 0.9 }) + out;
  }
  return out;
}

export type FireworkStyle = 'burst' | 'ring' | 'star';

/** A firework burst centred on (x, y), radius r: two rings of rays tipped with dots and a twinkly centre. */
export function firework(x: number, y: number, r: number, o: { color?: string; color2?: string; rays?: number; style?: FireworkStyle; rot?: number } = {}): string {
  const c = o.color ?? N.lights[0];
  const c2 = o.color2 ?? '#FFF3B0';
  const k = o.rays ?? 12;
  const rot = o.rot ?? 0;
  const style = o.style ?? 'burst';
  let s = circle(x, y, r * 1.05, c, { opacity: 0.12 });
  let rays = '';
  let inner = '';
  let tips = '';
  for (let i = 0; i < k; i++) {
    const a = rot + (i * 360) / k;
    const [ax, ay] = polar(x, y, r * 0.3, a);
    const [bx, by] = polar(x, y, r * 0.86, a);
    if (style !== 'ring') rays += `M${n(ax)} ${n(ay)}L${n(bx)} ${n(by)}`;
    const [tx, ty] = polar(x, y, r, a);
    tips += style === 'star' ? star(tx, ty, r * 0.09, c, { outline: '#FFFFFF', width: 1.2 }) : circle(tx, ty, r * 0.065, c);
    const [cx0, cy0] = polar(x, y, r * 0.18, a + 180 / k);
    const [cx1, cy1] = polar(x, y, r * 0.5, a + 180 / k);
    inner += `M${n(cx0)} ${n(cy0)}L${n(cx1)} ${n(cy1)}`;
  }
  if (style === 'ring') {
    s += circle(x, y, r * 0.72, 'none', { ...stroke(c, r * 0.06), 'stroke-dasharray': `${n(r * 0.12)} ${n(r * 0.14)}` });
  }
  s += path(rays, 'none', stroke(c, Math.max(2.4, r * 0.06)));
  s += path(inner, 'none', { ...stroke(c2, Math.max(2, r * 0.045)), opacity: 0.95 });
  s += tips + sparkle(x, y, r * 0.22, '#FFFFFF');
  return s;
}

/** A point on a sagging light string from (x0, y0) to (x1, y1) at t ∈ [0, 1]. */
export function stringPoint(x0: number, y0: number, x1: number, y1: number, sag: number, t: number): [number, number] {
  return [lerp(x0, x1, t), lerp(y0, y1, t) + sag * 4 * t * (1 - t)];
}

/** Twinkly string lights between two points with `count` round bulbs; `colors` cycle. */
export function stringLights(x0: number, y0: number, x1: number, y1: number, sag: number, count: number, colors: string[], o: { bulb?: number; lit?: boolean; wire?: string } = {}): string {
  const wire = o.wire ?? '#5D5797';
  const mx = (x0 + x1) / 2;
  const my = (y0 + y1) / 2 + sag * 2;
  let s = path(`M${n(x0)} ${n(y0)}Q${n(mx)} ${n(my)} ${n(x1)} ${n(y1)}`, 'none', stroke(wire, 2.4));
  const b = o.bulb ?? 6;
  for (let i = 0; i < count; i++) {
    const [px, py] = stringPoint(x0, y0, x1, y1, sag, (i + 0.5) / count);
    const c = colors[i % colors.length];
    if (o.lit !== false) s += circle(px, py + b, b * 2.2, c, { opacity: 0.28 });
    s += rect(px - 2.4, py - 1, 4.8, 4, 1.2, wire) + ellipse(px, py + b, b * 0.78, b, c, stroke(darken(c, 0.3), 1.6)) + circle(px - b * 0.28, py + b * 0.6, b * 0.25, '#FFFFFF', { opacity: 0.8 });
  }
  return s;
}

/** Bulb centres of a string of lights (same arguments as `stringLights`). */
export function stringLightPoints(x0: number, y0: number, x1: number, y1: number, sag: number, count: number, bulb = 6): Point[] {
  return range(count).map((i) => {
    const [px, py] = stringPoint(x0, y0, x1, y1, sag, (i + 0.5) / count);
    return [n(px), n(py + bulb)] as Point;
  });
}

/** A coloured searchlight beam from a lamp at (x, y), `len` long, pointing at `angle` degrees (-90 = straight up). */
export function spotBeam(x: number, y: number, len: number, angle: number, color: string, o: { w?: number; lamp?: boolean } = {}): string {
  const w = o.w ?? len * 0.16;
  const [tx, ty] = polar(x, y, len, angle);
  const [ax, ay] = polar(tx, ty, w, angle + 90);
  const [bx, by] = polar(tx, ty, w, angle - 90);
  const [cx, cy] = polar(x, y, 6, angle + 90);
  const [dx, dy] = polar(x, y, 6, angle - 90);
  let s = path(poly([[cx, cy], [ax, ay], [bx, by], [dx, dy]]), color, { opacity: 0.22 });
  const [ex, ey] = polar(tx, ty, w * 0.45, angle + 90);
  const [fx, fy] = polar(tx, ty, w * 0.45, angle - 90);
  s += path(poly([[cx, cy], [ex, ey], [fx, fy], [dx, dy]]), color, { opacity: 0.28 });
  if (o.lamp !== false) s += g(rect(-10, -8, 20, 16, 5, '#8C86BE', stroke('#4E4A8E', 2.6)) + circle(0, 0, 5, color), { transform: `translate(${n(x)} ${n(y)}) rotate(${n(angle + 90)})` });
  return s;
}

/** Glow-in-the-dark party balloon on a string: its top at (x, y) — 'round', 'heart' or 'star'. ≈ 40 wide at s = 1. */
export function partyBalloon(x: number, y: number, s: number, o: { color?: string; shape?: 'round' | 'heart' | 'star'; string?: number } = {}): string {
  const c = o.color ?? N.brights[0];
  const ln = darken(c, 0.34);
  const shape = o.shape ?? 'round';
  let a = path(`M0 46Q-6 ${46 + (o.string ?? 50) * 0.5} 2 ${46 + (o.string ?? 50)}`, 'none', stroke('#FFFFFF', 2));
  a += path('M-4 46L4 46L0 40Z', c, stroke(ln, 1.8));
  if (shape === 'heart') a += heart(0, 22, 24, c, stroke(ln, 3));
  else if (shape === 'star') a += star(0, 22, 26, c, { outline: ln, width: 3, inner: 0.55 });
  else a += ellipse(0, 20, 18, 22, c, stroke(ln, 3));
  a += shine(-7, 10, 4.4, 7, 20, 0.7);
  return place(a, x, y, s);
}

/* ------------------------------------------------------------------ terrace */

/** Stone viewing terrace from y down to the bottom: soft paving with joint lines in perspective. */
export function terrace(y: number, o: { w?: number; h?: number; time?: TimeOfDay } = {}): string {
  const w = o.w ?? 800;
  const h = o.h ?? 600;
  const night = o.time === 'night';
  let s = rect(-10, y, w + 20, h - y + 10, 0, url(night ? 'nfStoneNight' : 'nfStone'));
  const line = night ? '#5F57A0' : N.stoneLine;
  let d = '';
  for (let i = 1; i < 4; i++) {
    const yy = y + ((h - y) * i * i) / 12;
    d += `M-10 ${n(yy)}H${n(w + 10)}`;
  }
  for (let i = -6; i <= 6; i++) {
    const xt = w / 2 + i * 70;
    const xb = w / 2 + i * 120;
    d += `M${n(xt)} ${n(y)}L${n(xb)} ${n(h + 10)}`;
  }
  s += path(d, 'none', { ...stroke(line, 2.4), opacity: 0.4 });
  s += path(`M-10 ${n(y)}H${n(w + 10)}`, 'none', stroke(line, 3.5));
  return s;
}

/** Stone planter box on (x, base) full of flowers. ≈ 120 wide at s = 1. */
export function planter(x: number, base: number, s: number, colors: string[] = N.flowers, o: { time?: TimeOfDay } = {}): string {
  const c = o.time === 'night' ? '#9C92D2' : '#EADFF2';
  const ln = darken(c, 0.42);
  let a = dshadow(0, 0, 62, 6, 0.18);
  const leaf = o.time === 'night' ? '#6E86C6' : '#8ED69A';
  a += puff([[-40, -50, 16], [-14, -58, 18], [14, -58, 18], [40, -50, 16]], leaf, darken(leaf, 0.4), 3);
  const fl: Array<[number, number]> = [
    [-42, -58],
    [-20, -68],
    [4, -64],
    [26, -70],
    [44, -56],
  ];
  fl.forEach(([fx, fy], i) => (a += blossom(fx, fy, 7, colors[i % colors.length])));
  a += path('M-56 -42H56L48 0H-48Z', c, stroke(ln, 3.4)) + rect(-60, -46, 120, 10, 4, lighten(c, 0.3), stroke(ln, 3));
  a += path('M-40 -28H40', 'none', { ...stroke('#FFFFFF', 3), opacity: 0.45 });
  return place(a, x, base, s);
}

/** A puffy silhouette with one clean outline (local helper mirrored from the kit). */
function puff(circles: Array<[number, number, number]>, fill: string, outline: string, width = 4): string {
  return g(circles.map(([cx, cy, r]) => circle(cx, cy, r + width / 2, outline)).join('') + circles.map(([cx, cy, r]) => circle(cx, cy, r - width / 2, fill)).join(''));
}

/* ------------------------------------------------------------------ re-usable bits for stickers */

/** A soft round pastel disc (sticker backgrounds). */
export const disc = (x: number, y: number, r: number, fill: string, line?: string): string => circle(x, y, r, fill, line ? stroke(line, 4) : {});

/** Gentle sparkle scatter inside a box. */
export function twinkles(seed: number, count: number, box: { x: number; y: number; w: number; h: number }, color = '#FFFFFF'): string {
  const r = rng(seed);
  return scatter(seed, count, box, 40)
    .map(([x, y]) => sparkle(x, y, 4 + r() * 5, color, 0.9))
    .join('');
}

/** A short wavy line (used for water marks in stickers). */
export const waveMark = (x: number, y: number, w: number, color = '#FFFFFF', opacity = 0.8): string => path(`M${n(x - w / 2)} ${n(y)}q${n(w / 4)} -5 ${n(w / 2)} 0t${n(w / 2)} 0`, 'none', { ...stroke(color, 3), opacity });

/** Re-export so levels can draw a soft rainbow in the spray. */
export function sprayRainbow(cx: number, base: number, r: number, o: { band?: number; opacity?: number; mistFeet?: boolean; time?: TimeOfDay } = {}): string {
  const band = o.band ?? r * 0.09;
  let s = rainbow(cx, base, r, band, P.rainbow, o.opacity ?? 0.85);
  if (o.mistFeet !== false) {
    const c = o.time === 'night' ? '#D9D6FF' : '#FFFFFF';
    for (const sx of [-1, 1]) {
      const fx = cx + sx * (r - band * 3);
      s += circle(fx - 10, base - 4, band * 2.4, c, { opacity: 0.85 }) + circle(fx + 10, base - 8, band * 2, c, { opacity: 0.85 }) + circle(fx, base + 4, band * 2.6, c, { opacity: 0.9 });
    }
  }
  return s;
}

export { range };
