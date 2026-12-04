/**
 * Grand Canyon — the giant canyon, its rim lookouts, mule trails and turquoise side-canyon falls.
 *
 * THE LANDMARK is drawn from a few big, parameterised props that share one stack of rock layers
 * (cream rim limestone, the pale cliff band, red slopes and ledges, the tall red cliff, a sage-green
 * platform and a deep plum inner gorge with a thin green river):
 *  - `northRim()`    the long, flat far rim with a fringe of tiny pines (the horizon);
 *  - `ridge()`       a row of stepped "temples" and buttes joined by saddles, its strata level
 *                    across the whole row, paler and hazier with distance (`fade`);
 *  - `temple()`      one stepped temple or butte on its own (`cap`: flat, point, dome or spire);
 *  - `innerGorge()`  the dark winding slot at the bottom with the green river far below;
 *  - `mist()`        soft morning cloud banks lying between the rows;
 *  - `strataWall()`  any big banded cliff face (near walls, the switchback wall, side canyons);
 *  - `canyonVista()` all of the above composed into a vast, layered view.
 *
 * Plus the setting: skies for morning, day, sunset and night, the limestone rim, stone parapets,
 * pipe railings, coin-free viewing scopes, switchback trails with log steps, a stone rest house,
 * agaves and junipers, and for the side canyon: a blue-green waterfall, turquoise pools and
 * travertine terraces, cottonwoods and ferns, picnic food, bunting, paper lanterns and inner tubes.
 *
 * Same rules as every Little Wonder world: soft pastels, plum-tinted outlines, light from the upper
 * left, props drawn around their ground point. Include `grandDefs()` once per picture (it includes
 * Sunset Canyon's `canyonDefs()`, so its props and cast can be used too). Gradient ids start `gc`.
 */
import { circle, cloud, darken, defs, ellipse, g, heart, lighten, linear, mix, n, path, radial, range, rect, rng, shine, sparkle, star, stroke, url } from '../../art/kit.ts';
import {
  S,
  binoculars,
  blossom,
  boulder,
  canteen,
  canyonDefs,
  desertFlower,
  dshadow,
  grassTuft,
  moon,
  nightVeil,
  pebbles,
  pine,
  place,
  smoothPath,
  softGlow,
  starField,
  streakCloud,
  sun,
  trailMap,
  trailSign,
} from '../sunset-canyon/props.ts';

export { S, binoculars, blossom, boulder, canteen, cloud, desertFlower, dshadow, grassTuft, heart, moon, nightVeil, pebbles, pine, place, smoothPath, softGlow, sparkle, star, starField, streakCloud, sun, trailMap, trailSign };

type Pt = [number, number];

/* ------------------------------------------------------------------ palette */

/** Grand Canyon tones. */
export const G = {
  rockLine: '#B5635C',
  rim: '#F4E6D4',
  rimDeep: '#E6CDAF',
  rimLine: '#C09A84',
  stone: '#EFDFCB',
  stoneAlt: '#F7D2BC',
  stoneLilac: '#E3D6EA',
  stoneLine: '#AE8D80',
  mortar: '#D9C1AD',
  metal: '#9FAFD2',
  metalLine: '#5F6B97',
  river: '#8FDCB2',
  riverLine: '#4E9E86',
  turq: '#8FE8DE',
  turqDeep: '#45C8C6',
  turqLine: '#2F9CA4',
  foam: '#F4FFFD',
  trav: '#FFE2C6',
  travLine: '#D69C7C',
  trail: '#FFEFD9',
  trailLine: '#D7AE8C',
  leaf: '#9EDB8F',
  leafDeep: '#6BBF79',
  leafLine: '#3F8E62',
  gold: '#FFD66B',
  goldDeep: '#E2A23A',
  lantern: '#FFE7A0',
  /** Bright pastel accents (bags, bunting, lanterns, blankets). */
  brights: ['#FF7F9E', '#FFC35C', '#7FC8FF', '#A98BFF', '#6FD6A4', '#FF9F7A'] as string[],
} as const;

export type GTime = 'morning' | 'day' | 'sunset' | 'night';

/* ------------------------------------------------------------------ gradients */

/** Grand Canyon gradients (ids prefixed `gc`) plus Sunset Canyon's `canyonDefs()`. Include once per picture. */
export function grandDefs(): string {
  return (
    canyonDefs() +
    linear('gcSkyMorning', [
      [0, '#A6D6F4'],
      [0.5, '#D6EDFA'],
      [0.82, '#FCE8EC'],
      [1, '#FFE6D6'],
    ]) +
    linear('gcSkyDay', [
      [0, '#78C2F0'],
      [0.55, '#B6E2FA'],
      [1, '#E6F6FF'],
    ]) +
    linear('gcSkyDusk', [
      [0, '#8E86D8'],
      [0.35, '#C99BD8'],
      [0.7, '#FFAFB8'],
      [1, '#FFD6A8'],
    ]) +
    linear('gcRim', [
      [0, '#F8EBDA'],
      [1, '#EBD3B6'],
    ]) +
    linear('gcRimDusk', [
      [0, '#F4D3C8'],
      [1, '#DDB3AE'],
    ]) +
    linear('gcGorge', [
      [0, '#B194B8'],
      [1, '#7C628E'],
    ]) +
    linear('gcRiver', [
      [0, '#B6EDCB'],
      [1, '#78CFA2'],
    ]) +
    linear('gcFall', [
      [0, '#F1FFFC'],
      [0.5, '#BDF3EA'],
      [1, '#8EE6DC'],
    ]) +
    radial('gcPool', [
      [0, '#55CFCB'],
      [0.6, '#7FE2D9'],
      [1, '#B2F2EA'],
    ], 0.5, 0.42, 0.62) +
    linear('gcMist', [
      [0, '#FFFFFF', 0.7],
      [1, '#FFFFFF', 0],
    ]) +
    radial('gcLamp', [
      [0, '#FFF6D2', 0.95],
      [0.4, '#FFE19A', 0.5],
      [1, '#FFC978', 0],
    ])
  );
}

/** Wrap defs for a sticker or badge that uses this world's gradients. */
export const grandSheet = (): string => defs(grandDefs());

/* ------------------------------------------------------------------ sky */

/** Full-picture sky for 'morning' (blue to blush), 'day' (deep noon blue), 'sunset' (lilac to peach) or 'night' (with stars). */
export function grandSky(time: GTime = 'day', o: { w?: number; h?: number; stars?: number; seed?: number; glow?: [number, number, number] } = {}): string {
  const w = o.w ?? 800;
  const h = o.h ?? 600;
  const fill = { morning: 'gcSkyMorning', day: 'gcSkyDay', sunset: 'gcSkyDusk', night: 'snSkyNight' }[time];
  let s = rect(0, 0, w, h, 0, url(fill));
  if (o.glow) s += circle(o.glow[0], o.glow[1], o.glow[2], url(time === 'night' ? 'snGlowMoon' : 'snGlowPink'));
  const stars = o.stars ?? (time === 'night' ? 46 : 0);
  if (stars > 0) s += starField(o.seed ?? 3, stars, { x: 8, y: 8, w: w - 16, h: h * 0.42 });
  return s;
}

/* ------------------------------------------------------------------ the rock layers */

/** The canyon's rock layers in daylight, top of the platform (index 0) up to the rim limestone. */
const STRATA = {
  tonto: '#C6D4A4',
  muav: '#DCB7A6',
  redwall: '#EA8473',
  supai: '#F1A084',
  ledge: '#FAC7A4',
  hermit: '#F4AB8A',
  coconino: '#FFF5E2',
  toroweap: '#F7CFAE',
  kaibab: '#FFEACF',
};
export type Stratum = keyof typeof STRATA;

/** [low, high, layer]: heights as a fraction of the "rim height" scale (0 = platform, 0.82 = rim). */
const BANDS: ReadonlyArray<readonly [number, number, Stratum]> = [
  [-9, 0.12, 'tonto'],
  [0.12, 0.15, 'muav'],
  [0.15, 0.37, 'redwall'],
  [0.37, 0.46, 'supai'],
  [0.46, 0.5, 'ledge'],
  [0.5, 0.58, 'hermit'],
  [0.58, 0.69, 'coconino'],
  [0.69, 0.74, 'toroweap'],
  [0.74, 9, 'kaibab'],
];
/** Simplified bands for far, hazy rows. */
const BANDS_FAR: ReadonlyArray<readonly [number, number, Stratum]> = [
  [-9, 0.14, 'tonto'],
  [0.14, 0.37, 'redwall'],
  [0.37, 0.58, 'supai'],
  [0.58, 0.7, 'coconino'],
  [0.7, 9, 'kaibab'],
];

const TINT: Record<GTime, [string, number]> = {
  morning: ['#FFD9E0', 0.05],
  day: ['#FFFFFF', 0],
  sunset: ['#FF8DA6', 0.22],
  night: ['#6155A8', 0.58],
};
/** Haze colour distant rock fades towards. */
export const HAZE: Record<GTime, string> = {
  morning: '#D6DCF4',
  day: '#D2E5F7',
  sunset: '#F6C6D2',
  night: '#7769B6',
};
const LINE: Record<GTime, string> = { morning: '#B86A78', day: G.rockLine, sunset: '#A4566E', night: '#4E3F86' };

/** A rock layer's colour at a time of day, faded towards the haze by `fade` (0 near … 1 lost in haze). */
export function strataColor(layer: Stratum, time: GTime = 'day', fade = 0): string {
  const [tc, tk] = TINT[time];
  const c = tk ? mix(STRATA[layer], tc, tk) : STRATA[layer];
  return fade > 0 ? mix(c, HAZE[time], Math.min(1, fade)) : c;
}
/** Outline colour for rock at a time of day and distance. */
export const rockLine = (time: GTime = 'day', fade = 0): string => (fade > 0 ? mix(LINE[time], HAZE[time], Math.min(1, fade * 0.9)) : LINE[time]);

/** Clip-path id from call-site geometry (unique per picture as long as the geometry differs). */
const cid = (tag: string, ...v: number[]): string => `gc${tag}${v.map((k) => Math.round(k)).join('_')}`.replace(/-/g, 'm');

/* ------------------------------------------------------------------ temple profiles */

export type CapKind = 'flat' | 'point' | 'dome' | 'spire';

/** Stepped temple profile: (distance from centre as a fraction of the half-width, height on the rim scale), outside → in. */
const PROFILE: ReadonlyArray<readonly [number, number]> = [
  [1, 0],
  [0.93, 0.06],
  [0.86, 0.12],
  [0.84, 0.14],
  [0.82, 0.37],
  [0.74, 0.4],
  [0.71, 0.47],
  [0.65, 0.5],
  [0.61, 0.57],
  [0.59, 0.69],
  [0.51, 0.73],
  [0.49, 0.82],
];
const CAPS: Record<CapKind, ReadonlyArray<readonly [number, number]>> = {
  flat: [
    [0.44, 0.83],
    [0, 0.835],
  ],
  point: [
    [0.42, 0.86],
    [0.37, 0.9],
    [0.27, 0.93],
    [0.23, 0.98],
    [0.08, 1.03],
    [0, 1.04],
  ],
  dome: [
    [0.44, 0.87],
    [0.32, 0.9],
    [0.16, 0.92],
    [0, 0.925],
  ],
  spire: [
    [0.42, 0.86],
    [0.3, 0.9],
    [0.22, 0.97],
    [0.16, 1.0],
    [0.1, 1.14],
    [0.03, 1.18],
    [0, 1.18],
  ],
};

export interface TempleSpec {
  /** Centre x. */
  x: number;
  /** Half-width at the foot. */
  hw: number;
  cap?: CapKind;
  /** Highest layer left standing (rim scale, 0.82 = rim). Lower = an older, worn-down butte. */
  level?: number;
  /** Asymmetry: positive widens the right side, negative the left (−0.4…0.4). */
  skew?: number;
}

/** Height (rim scale) of a temple's top surface at scene x, or −Infinity outside it. */
function templeHgt(t: TempleSpec, x: number): number {
  const sk = t.skew ?? 0;
  const dx = x - t.x;
  const d = dx < 0 ? -dx / (t.hw * (1 - sk)) : dx / (t.hw * (1 + sk));
  if (d >= 1) return -Infinity;
  const pts = [...PROFILE, ...CAPS[t.cap ?? 'flat']];
  let h = pts[pts.length - 1][1];
  for (let i = 0; i < pts.length - 1; i++) {
    const [d0, h0] = pts[i];
    const [d1, h1] = pts[i + 1];
    if (d <= d0 && d >= d1) {
      h = h0 + ((h1 - h0) * (d0 - d)) / (d0 - d1 || 1);
      break;
    }
  }
  return Math.min(h, t.level ?? 9);
}

/* ------------------------------------------------------------------ ridges & temples */

export interface RidgeOpts {
  /** Left and right ends (default −20 … w + 20). */
  x0?: number;
  x1?: number;
  /** y of the rim level (height 0.82) for this row. */
  rim: number;
  /** y of the platform level (height 0) for this row. */
  base: number;
  /** How far down the fill reaches (default base + 30). */
  floor?: number;
  temples: TempleSpec[];
  /** Height of the wavy saddle joining the temples (rim scale), or false for free-standing temples. Default 0.3. */
  saddle?: number | false;
  time?: GTime;
  /** 0 near … 1 lost in haze. */
  fade?: number;
  /** Skyline outline width (0 = none). Default 3.5 when near, thinner with distance. */
  outline?: number;
  /** Ledge highlights, shade facets and varnish streaks (default: on when fade < 0.45). */
  detail?: boolean;
  seed?: number;
  w?: number;
}

/**
 * A row of stepped canyon temples and buttes. The rock layers run level across the whole row like
 * the real canyon's strata; `fade` pales the row into the haze so rows stack up into a vast view.
 */
export function ridge(o: RidgeOpts): string {
  const time = o.time ?? 'day';
  const fade = o.fade ?? 0;
  const w = o.w ?? 800;
  const x0 = o.x0 ?? -20;
  const x1 = o.x1 ?? w + 20;
  const H = (o.base - o.rim) / 0.82;
  const floor = o.floor ?? o.base + 30;
  const seed = o.seed ?? 3;
  const r = rng(seed);
  const ph = r() * 6;
  const detail = o.detail ?? fade < 0.45;
  const step = fade > 0.5 ? 3 : 2;
  const yOf = (h: number): number => o.base - h * H;
  const hAt = (x: number): number => {
    let h = o.saddle === false ? -Infinity : (o.saddle ?? 0.3) + Math.sin(x * 0.021 + ph) * 0.03 + Math.sin(x * 0.053 + ph * 2) * 0.015;
    for (const t of o.temples) h = Math.max(h, templeHgt(t, x));
    return h;
  };
  // sample the skyline; free-standing temples split into runs
  const runs: Pt[][] = [];
  let cur: Pt[] = [];
  for (let x = x0; x <= x1 + 0.01; x += step) {
    const h = hAt(x);
    if (h === -Infinity) {
      if (cur.length) runs.push(cur);
      cur = [];
      continue;
    }
    cur.push([x, yOf(h)]);
  }
  if (cur.length) runs.push(cur);
  if (!runs.length) return '';
  const d = runs
    .map((pts) => {
      const a = pts[0];
      const b = pts[pts.length - 1];
      return `M${n(a[0])} ${n(floor)}` + pts.map(([x, y]) => `L${n(x)} ${n(y)}`).join('') + `L${n(b[0])} ${n(floor)}Z`;
    })
    .join('');
  const id = cid('R', x0, o.rim, o.base, seed, o.temples.length);
  const bands = fade > 0.5 ? BANDS_FAR : BANDS;
  let inner = '';
  for (const [lo, hi, layer] of bands) {
    const yTop = Math.max(yOf(hi), o.rim - H * 0.6);
    const yBot = Math.min(yOf(lo), floor + 4);
    if (yBot <= yTop) continue;
    inner += rect(x0 - 4, yTop, x1 - x0 + 8, yBot - yTop, 0, strataColor(layer, time, fade));
  }
  const glow = time === 'night' ? 0.12 : 0.4;
  if (detail) {
    // sunlit cliff tops and ledges, dark varnish streaks down the tall red cliff
    inner += path(`M${n(x0)} ${n(yOf(0.37))}H${n(x1)}M${n(x0)} ${n(yOf(0.69))}H${n(x1)}M${n(x0)} ${n(yOf(0.14))}H${n(x1)}`, 'none', { ...stroke('#FFFFFF', Math.max(1.6, H * 0.012)), opacity: glow });
    let streaks = '';
    let ledges = '';
    for (let x = x0 + 8 + r() * 20; x < x1; x += 18 + r() * 26) {
      const y = yOf(0.37);
      streaks += `M${n(x)} ${n(y)}q${n((r() - 0.5) * 4)} ${n(H * 0.08)} 0 ${n(H * (0.1 + r() * 0.08))}`;
      if (r() < 0.55) ledges += `M${n(x)} ${n(yOf(0.43 + r() * 0.03))}h${n(8 + r() * 14)}`;
    }
    inner += path(streaks, 'none', { ...stroke(darken(strataColor('redwall', time, fade), 0.25), Math.max(1.6, H * 0.012)), opacity: 0.35 });
    inner += path(ledges, 'none', { ...stroke(strataColor('ledge', time, fade), Math.max(1.6, H * 0.014)), opacity: 0.9 });
    // shade on the right flank of each temple (light from the upper left)
    for (const t of o.temples) {
      const sk = t.skew ?? 0;
      const right = t.x + t.hw * (1 + sk);
      const xb = t.x + t.hw * 0.06;
      let sd = `M${n(xb)} ${n(yOf(Math.max(templeHgt(t, xb), 0)))}`;
      for (let x = xb + 3; x <= right; x += 3) sd += `L${n(x)} ${n(yOf(Math.max(templeHgt(t, x), 0)))}`;
      sd += `L${n(right)} ${n(floor)}L${n(t.x + t.hw * 0.3)} ${n(floor)}L${n(xb)} ${n(o.base - H * 1.4)}Z`;
      inner += path(sd, darken(strataColor('redwall', time, fade), 0.45), { opacity: time === 'night' ? 0.18 : 0.17 });
    }
  }
  const lw = o.outline ?? (fade < 0.2 ? 3.5 : fade < 0.45 ? 2.6 : fade < 0.7 ? 1.8 : 0);
  const top = runs.map((pts) => smoothLine(pts)).join('');
  return (
    path(d, strataColor('tonto', time, fade)) +
    `<clipPath id="${id}"><path d="${d}"/></clipPath>` +
    g(inner, { 'clip-path': url(id) }) +
    (lw > 0 ? path(top, 'none', stroke(rockLine(time, fade), lw)) : '') +
    (detail && lw > 0 ? path(top, 'none', { ...stroke('#FFFFFF', lw * 0.5), opacity: glow * 0.7, transform: 'translate(-1 1.4)' }) : '')
  );
}

/** Polyline through points (already finely sampled). */
function smoothLine(pts: Pt[]): string {
  return `M${n(pts[0][0])} ${n(pts[0][1])}` + pts.slice(1).map(([x, y]) => `L${n(x)} ${n(y)}`).join('');
}

/**
 * One stepped canyon temple (or butte) standing on (x, base), `h` from its platform to the rim
 * level and `hw` half-width at the foot. `cap`: 'flat' (mesa-topped butte), 'point' (a pointed
 * temple), 'dome' or 'spire'. `level` < 0.82 wears it down to a lower layer.
 */
export function temple(x: number, base: number, hw: number, h: number, o: { cap?: CapKind; level?: number; skew?: number; time?: GTime; fade?: number; outline?: number; floor?: number; seed?: number } = {}): string {
  return ridge({
    x0: x - hw * 1.5,
    x1: x + hw * 1.5,
    rim: base - h,
    base,
    floor: o.floor ?? base + 6,
    temples: [{ x, hw, cap: o.cap, level: o.level, skew: o.skew }],
    saddle: false,
    time: o.time,
    fade: o.fade,
    outline: o.outline,
    seed: o.seed ?? Math.round(x),
  });
}

/* ------------------------------------------------------------------ the far rim, the gorge and mist */

/** The far North Rim: a long, nearly flat skyline at y with a fringe of tiny pines and faint layer stripes. */
export function northRim(y: number, o: { w?: number; time?: GTime; fade?: number; depth?: number; seed?: number; pines?: boolean } = {}): string {
  const w = o.w ?? 800;
  const time = o.time ?? 'day';
  const fade = o.fade ?? 0.82;
  const depth = o.depth ?? 60;
  const r = rng(o.seed ?? 5);
  const c = strataColor('supai', time, fade);
  let d = `M-10 ${n(y + depth)}L-10 ${n(y + 2)}`;
  let x = -10;
  while (x < w + 10) {
    const pine = o.pines !== false && r() < 0.62;
    const k = 3 + r() * 4;
    if (pine) d += `L${n(x + 2)} ${n(y)}L${n(x + 4)} ${n(y - k)}L${n(x + 6)} ${n(y)}`;
    else d += `L${n(x + 6)} ${n(y + (r() - 0.5) * 1.6)}`;
    x += 6 + r() * 4;
  }
  d += `L${n(w + 10)} ${n(y + depth)}Z`;
  const pineC = time === 'night' ? '#5E5AA4' : mix('#8FBFA6', HAZE[time], fade * 0.8);
  let s = path(d, pineC);
  s += rect(-10, y + 3, w + 20, depth, 0, c);
  s += path(`M-10 ${n(y + depth * 0.18)}H${w + 10}M-10 ${n(y + depth * 0.5)}H${w + 10}`, 'none', { ...stroke(strataColor('coconino', time, fade), depth * 0.1), opacity: 0.9 });
  s += path(`M-10 ${n(y + depth * 0.72)}H${w + 10}`, 'none', { ...stroke(strataColor('redwall', time, fade), depth * 0.12), opacity: 0.7 });
  return s;
}

/**
 * The inner gorge: a dark winding slot along a spine of [x, y, halfWidth] (left → right) with the
 * thin green river far down inside it.
 */
export function innerGorge(spine: ReadonlyArray<readonly [number, number, number]>, o: { time?: GTime; fade?: number; river?: string; glints?: boolean; seed?: number } = {}): string {
  const time = o.time ?? 'day';
  const fade = o.fade ?? 0;
  const top = spine.map(([x, y, hw]) => [x, y - hw] as Pt);
  const bot = spine.map(([x, y, hw]) => [x, y + hw * 0.55] as Pt);
  const lip = mix(strataColor('muav', time, fade), '#B98E7E', 0.3);
  let s = path(`${smoothPath(top)}${smoothPath([...bot].reverse(), 'L')}Z`, time === 'night' ? '#5D4C8E' : fade > 0 ? mix('#9C80A8', HAZE[time], fade * 0.6) : url('gcGorge'));
  const rv = spine.map(([x, y, hw]) => [x, y + hw * 0.26, Math.max(1.2, hw * 0.24)] as const);
  const ra = rv.map(([x, y, k]) => [x, y - k] as Pt);
  const rb = rv.map(([x, y, k]) => [x, y + k] as Pt);
  const rc = o.river ?? (time === 'night' ? '#6E8FC8' : mix(G.river, HAZE[time], fade * 0.5));
  s += path(`${smoothPath(ra)}${smoothPath([...rb].reverse(), 'L')}Z`, rc, stroke(darken(rc, 0.25), 1.4));
  if (o.glints !== false) {
    const r = rng(o.seed ?? 4);
    let gl = '';
    for (let i = 1; i < rv.length; i++) {
      const [xa, ya] = rv[i - 1];
      const [xb, yb] = rv[i];
      const t = 0.3 + r() * 0.4;
      const x = xa + (xb - xa) * t;
      const y = ya + (yb - ya) * t;
      gl += `M${n(x - 4)} ${n(y)}h8`;
    }
    s += path(gl, 'none', { ...stroke('#FFFFFF', 1.6), opacity: 0.85 });
  }
  s += path(smoothPath(top), 'none', stroke(lip, Math.max(2, spine[0][2] * 0.35)));
  s += path(smoothPath(top), 'none', { ...stroke('#FFFFFF', 1.4), opacity: 0.5, transform: 'translate(0 -1.5)' });
  return s;
}

/** A soft morning cloud bank lying in the canyon from x0 to x1, top edge near y, `h` deep. */
export function mist(x0: number, x1: number, y: number, h: number, o: { opacity?: number; seed?: number; color?: string } = {}): string {
  const r = rng(o.seed ?? 6);
  let d = `M${n(x0)} ${n(y + h)}L${n(x0)} ${n(y + 4)}`;
  let x = x0;
  while (x < x1) {
    const rr = 10 + r() * 18;
    const nx = Math.min(x1, x + rr * 1.8);
    d += `Q${n((x + nx) / 2)} ${n(y - rr * 0.7 + (r() - 0.5) * 6)} ${n(nx)} ${n(y + 2 + (r() - 0.5) * 6)}`;
    x = nx;
  }
  d += `L${n(x1)} ${n(y + h)}Z`;
  const c = o.color ?? '#FFFFFF';
  return g(path(d, c) + rect(x0, y + h * 0.35, x1 - x0, h * 0.65, 0, c), { opacity: o.opacity ?? 0.55 });
}

/* ------------------------------------------------------------------ big banded walls */

export interface WallOpts {
  /** y of the top layer (rim) and of the bottom of the layer stack, for the strata bands. */
  top: number;
  bottom: number;
  time?: GTime;
  fade?: number;
  /** Outline width (default 4). */
  outline?: number;
  /** Override layer colours (top → bottom), e.g. a red side canyon. */
  colors?: string[];
  /** Number of vertical weathering streaks (default 8). */
  streaks?: number;
  seed?: number;
  /** Close the outline along every edge (default false: only the open, inner edges). */
  closed?: boolean;
}

/**
 * Any big banded cliff face given as a polygon (scene points). The layers run horizontally from
 * `top` (rim) to `bottom`; used for near canyon walls, the switchback wall and side canyons.
 */
export function strataWall(pts: ReadonlyArray<readonly [number, number]>, o: WallOpts): string {
  const time = o.time ?? 'day';
  const fade = o.fade ?? 0;
  const d = `M${pts.map(([x, y]) => `${n(x)} ${n(y)}`).join('L')}Z`;
  const xs = pts.map((p) => p[0]);
  const ys = pts.map((p) => p[1]);
  const bx0 = Math.min(...xs) - 4;
  const bx1 = Math.max(...xs) + 4;
  const by0 = Math.min(...ys) - 4;
  const by1 = Math.max(...ys) + 4;
  const id = cid('W', pts[0][0], pts[0][1], pts[1][0], pts[1][1], pts.length);
  const r = rng(o.seed ?? 7);
  const span = o.bottom - o.top;
  let inner = rect(bx0, by0, bx1 - bx0, by1 - by0, 0, o.colors ? o.colors[o.colors.length - 1] : strataColor('tonto', time, fade));
  if (o.colors) {
    const k = o.colors.length;
    o.colors.forEach((c, i) => {
      const y0 = i === 0 ? by0 : o.top + (span * i) / k;
      const y1 = o.top + (span * (i + 1)) / k;
      inner += rect(bx0, y0, bx1 - bx0, y1 - y0 + 0.5, 0, c);
    });
  } else {
    for (const [lo, hi, layer] of BANDS) {
      // rim-scale heights: hi 0.82 at top, 0 at bottom
      const y0 = Math.max(by0, o.bottom - (hi / 0.82) * span);
      const y1 = Math.min(by1, o.bottom - (lo / 0.82) * span);
      if (y1 > y0) inner += rect(bx0, y0, bx1 - bx0, y1 - y0 + 0.5, 0, strataColor(layer, time, fade));
    }
  }
  // ledges, varnish streaks and soft layer lines
  let lines = '';
  const yl = (hgt: number) => o.bottom - (hgt / 0.82) * span;
  for (const hgt of [0.14, 0.37, 0.46, 0.69]) lines += `M${n(bx0)} ${n(yl(hgt))}H${n(bx1)}`;
  inner += path(lines, 'none', { ...stroke('#FFFFFF', Math.max(2, span * 0.008)), opacity: time === 'night' ? 0.12 : 0.4 });
  let st = '';
  const k = o.streaks ?? 8;
  for (let i = 0; i < k; i++) {
    const x = bx0 + r() * (bx1 - bx0);
    const y = o.top + r() * span * 0.7;
    st += `M${n(x)} ${n(y)}q${n((r() - 0.5) * 6)} ${n(span * 0.06)} 0 ${n(span * (0.08 + r() * 0.1))}`;
  }
  inner += path(st, 'none', { ...stroke(darken(o.colors ? o.colors[2 % o.colors.length] : strataColor('redwall', time, fade), 0.3), Math.max(2.4, span * 0.008)), opacity: 0.28 });
  return (
    `<clipPath id="${id}"><path d="${d}"/></clipPath>` +
    g(inner, { 'clip-path': url(id) }) +
    path(d, 'none', stroke(o.colors ? darken(o.colors[2 % o.colors.length], 0.35) : rockLine(time, fade), o.outline ?? 4))
  );
}

/* ------------------------------------------------------------------ the whole view */

export interface VistaOpts {
  w?: number;
  time?: GTime;
  /** y of the far North Rim (horizon). */
  hz: number;
  /** y of the inner gorge (the river far below). */
  gorge: number;
  /** Number of temple rows between the far rim and the gorge (2–4). Default 3. */
  rows?: number;
  /** Mist banks between the rows (morning). */
  mist?: boolean;
  seed?: number;
  /** Half-width of the gorge at its widest. */
  gorgeW?: number;
  /** Where the gorge winds: x positions are spread across the width, y wobbles by this much. */
  wiggle?: number;
}

/** The vast view: the far rim, rows of temples fading into the haze, the platform and the inner gorge with the river. */
export function canyonVista(o: VistaOpts): string {
  const w = o.w ?? 800;
  const time = o.time ?? 'day';
  const rows = Math.max(2, Math.min(4, o.rows ?? 3));
  const seed = o.seed ?? 7;
  const r = rng(seed);
  const span = o.gorge - o.hz;
  let s = northRim(o.hz, { w, time, seed: seed + 1, depth: span * 0.5 });
  for (let i = 0; i < rows; i++) {
    const t = (i + 1) / (rows + 1);
    const fade = 0.74 - (i / Math.max(1, rows - 1)) * 0.46;
    const rim = o.hz + span * (0.04 + t * 0.42);
    const base = o.hz + span * (0.3 + t * 0.62);
    const temples: TempleSpec[] = [];
    let x = -40 + r() * 60;
    while (x < w + 40) {
      const hw = (30 + r() * 46) * (0.7 + t * 0.7) * (w / 800) ** 0.2;
      const kind = r();
      temples.push({ x, hw, cap: kind < 0.3 ? 'point' : kind < 0.55 ? 'dome' : kind < 0.62 ? 'spire' : 'flat', level: r() < 0.3 ? 0.5 + r() * 0.25 : undefined, skew: (r() - 0.5) * 0.4 });
      x += hw * (1.4 + r() * 0.9);
    }
    s += ridge({ w, rim, base, floor: base + span * 0.2, temples, saddle: 0.18 + r() * 0.16, time, fade, seed: seed + i * 11 });
    if (o.mist) s += mist(-10, w + 10, base - span * 0.05, span * 0.12, { seed: seed + i, opacity: 0.4 + i * 0.05 });
  }
  // the platform and the inner gorge
  const py = o.gorge - span * 0.06;
  s += path(`M-10 ${n(py)}Q${n(w * 0.3)} ${n(py - 6)} ${n(w / 2)} ${n(py)}T${n(w + 10)} ${n(py)}V${n(o.gorge + span * 0.4)}H-10Z`, strataColor('tonto', time, 0.15));
  const gw = o.gorgeW ?? Math.max(5, span * 0.05);
  const wig = o.wiggle ?? span * 0.05;
  const spine = range(7).map((i) => [-20 + ((w + 40) * i) / 6, o.gorge + Math.sin(i * 1.7 + seed) * wig, gw * (0.7 + 0.3 * Math.sin(i * 2.3 + seed))] as const);
  s += innerGorge(spine, { time, fade: 0.1, seed });
  return s;
}

/* ------------------------------------------------------------------ the rim */

/** Pale limestone rim ground from a gently wavy top edge around y down to the bottom. */
export function rimGround(y: number, o: { w?: number; h?: number; time?: GTime; seed?: number; wave?: number; stones?: number; needles?: number } = {}): string {
  const w = o.w ?? 800;
  const h = o.h ?? 600;
  const dusk = o.time === 'sunset' || o.time === 'night';
  const r = rng(o.seed ?? 3);
  const wave = o.wave ?? 8;
  let d = `M-10 ${n(y)}`;
  const seg = Math.max(4, Math.round(w / 140));
  for (let i = 0; i < seg; i++) d += `Q${n(-10 + ((w + 20) * (i + 0.5)) / seg)} ${n(y + (r() - 0.5) * wave * 2)} ${n(-10 + ((w + 20) * (i + 1)) / seg)} ${n(y + (r() - 0.5) * wave)}`;
  const line = dusk ? '#C99A98' : G.rimLine;
  let s = path(`${d}V${h + 10}H-10Z`, url(dusk ? 'gcRimDusk' : 'gcRim'));
  s += path(d, 'none', { ...stroke(line, 4), opacity: 0.85 });
  // flat limestone slabs, pebbles and fallen pine needles
  const stones = o.stones ?? Math.round(w / 70);
  for (let i = 0; i < stones; i++) {
    const px = 10 + r() * (w - 20);
    const py = y + 18 + r() * (h - y - 24);
    const c = [G.stone, G.stoneLilac, G.stoneAlt][i % 3];
    s += ellipse(px, py, 6 + r() * 7, 3 + r() * 2.4, c, stroke(darken(c, 0.3), 2));
  }
  let nd = '';
  const needles = o.needles ?? Math.round(w / 40);
  for (let i = 0; i < needles; i++) {
    const px = r() * w;
    const py = y + 14 + r() * (h - y - 18);
    const a = r() * 3;
    nd += `M${n(px)} ${n(py)}l${n(Math.cos(a) * 9)} ${n(Math.sin(a) * 3)}`;
  }
  s += path(nd, 'none', { ...stroke(dusk ? '#B98A8E' : '#C9A27E', 2), opacity: 0.6 });
  return s;
}

/** A low parapet of rounded limestone blocks from x0 to x1, its top at y, `h` tall, with a flat cap row. */
export function stoneWall(x0: number, x1: number, y: number, h: number, o: { seed?: number; time?: GTime; colors?: string[] } = {}): string {
  const r = rng(o.seed ?? 9);
  const dusk = o.time === 'sunset' || o.time === 'night';
  const cols = o.colors ?? (dusk ? ['#F1D2CC', '#E9C8D6', '#F6DCCB'] : [G.stone, G.stoneAlt, G.stoneLilac]);
  const ln = dusk ? '#A87C86' : G.stoneLine;
  let s = dshadow((x0 + x1) / 2, y + h, (x1 - x0) / 2 + 10, 8, 0.16);
  s += rect(x0, y, x1 - x0, h, 6, dusk ? '#D8B1B0' : G.mortar, stroke(ln, 3.5));
  const rowH = (h - 14) / 2;
  for (let row = 0; row < 2; row++) {
    let x = x0 + 4 - (row % 2) * 16;
    const yy = y + 14 + row * rowH;
    while (x < x1 - 6) {
      const bw = 28 + r() * 22;
      const xa = Math.max(x0 + 4, x);
      const xb = Math.min(x1 - 4, x + bw);
      if (xb - xa > 10) {
        const c = cols[Math.floor(r() * cols.length)];
        s += rect(xa, yy + 2, xb - xa - 4, rowH - 4, 6, c, stroke(darken(c, 0.28), 2.2));
      }
      x += bw;
    }
  }
  // cap stones
  let x = x0 - 4;
  while (x < x1 + 2) {
    const bw = 44 + r() * 26;
    const xb = Math.min(x1 + 6, x + bw);
    const c = cols[Math.floor(r() * cols.length)];
    s += rect(x, y - 4, xb - x - 2, 16, 6, lighten(c, 0.2), stroke(ln, 2.8));
    x = xb;
  }
  s += path(`M${n(x0 + 6)} ${n(y)}H${n(x1 - 6)}`, 'none', { ...stroke('#FFFFFF', 3), opacity: 0.55 });
  return s;
}

/** Pipe railing from x0 to x1 standing on y, `h` tall, with posts every ~`gap` units. */
export function railing(x0: number, x1: number, y: number, h: number, o: { gap?: number; color?: string } = {}): string {
  const c = o.color ?? G.metal;
  const ln = darken(c, 0.42);
  const k = Math.max(2, Math.round((x1 - x0) / (o.gap ?? 110)) + 1);
  let s = '';
  const rails = `M${n(x0)} ${n(y - h)}H${n(x1)}M${n(x0)} ${n(y - h * 0.5)}H${n(x1)}`;
  s += path(rails, 'none', stroke(ln, 8)) + path(rails, 'none', stroke(c, 4)) + path(`M${n(x0)} ${n(y - h - 1)}H${n(x1)}`, 'none', { ...stroke('#FFFFFF', 1.6), opacity: 0.7 });
  for (let i = 0; i < k; i++) {
    const px = x0 + ((x1 - x0) * i) / (k - 1);
    s += rect(px - 4, y - h - 4, 8, h + 6, 3, c, stroke(ln, 2.4)) + circle(px, y - h - 5, 5, lighten(c, 0.2), stroke(ln, 2.2));
  }
  return s;
}

/** Point on top of a railing post (to perch a bird). */
export function railTop(x0: number, x1: number, y: number, h: number, i: number, gap = 110): Pt {
  const k = Math.max(2, Math.round((x1 - x0) / gap) + 1);
  return [x0 + ((x1 - x0) * i) / (k - 1), y - h - 9];
}

/** Viewing scope on a post, side view looking right (flip: left). Ground at (x, base). ≈ 110 wide × 150 tall at s = 1. */
export function viewer(x: number, base: number, s: number, o: { color?: string; flip?: boolean; tilt?: number } = {}): string {
  const c = o.color ?? '#7FC8FF';
  const ln = darken(c, 0.4);
  const post = '#B9BDD6';
  const pl = darken(post, 0.42);
  let a = dshadow(0, 0, 30, 6, 0.2);
  a += ellipse(0, -3, 24, 7, post, stroke(pl, 3));
  a += path('M-7 -4L-5 -96H5L7 -4Z', post, stroke(pl, 3)) + path('M-2 -10V-90', 'none', { ...stroke('#FFFFFF', 2.4), opacity: 0.5 });
  a += rect(-10, -100, 20, 10, 4, lighten(post, 0.2), stroke(pl, 2.6));
  a += path('M-14 -100V-114M14 -100V-114', 'none', stroke(pl, 5)) + path('M-14 -100V-114M14 -100V-114', 'none', stroke(post, 2));
  let head = '';
  // eyepieces at the back (left), body, big hooded lens at the front (right)
  head += rect(-50, -9, 14, 8, 3, '#6E5B8C', stroke(darken('#6E5B8C', 0.3), 2)) + rect(-50, 3, 14, 8, 3, '#6E5B8C', stroke(darken('#6E5B8C', 0.3), 2));
  head += rect(-40, -18, 64, 36, 14, c, stroke(ln, 3.2));
  head += path('M24 -20L46 -26V26L24 20Z', c, stroke(ln, 3.2));
  head += ellipse(46, 0, 7, 26, '#CDEBFA', stroke(ln, 3)) + path('M45 -14v10', 'none', { ...stroke('#FFFFFF', 2.6), opacity: 0.85 });
  head += path('M-30 -10H14', 'none', { ...stroke('#FFFFFF', 3.4), opacity: 0.55 });
  head += circle(-6, 4, 5, lighten(c, 0.35), stroke(ln, 2));
  a += g(head, { transform: `translate(4 -122) rotate(${n(o.tilt ?? -8)})` });
  return place(a, x, base, s, !!o.flip);
}

/* ------------------------------------------------------------------ trails */

/**
 * A switchback trail through points [x, y, halfWidth] (each leg sloping down the wall), with round
 * hairpin turns, a rocky outer lip and log water-bars.
 */
export function switchbacks(pts: ReadonlyArray<readonly [number, number, number]>, o: { color?: string; line?: string; bars?: boolean } = {}): string {
  const c = o.color ?? G.trail;
  const ln = o.line ?? G.trailLine;
  let under = '';
  let top = '';
  let bars = '';
  for (let i = 0; i < pts.length - 1; i++) {
    const [ax, ay, aw] = pts[i];
    const [bx, by, bw] = pts[i + 1];
    const w = (aw + bw) / 2;
    const seg = `M${n(ax)} ${n(ay)}L${n(bx)} ${n(by)}`;
    under += path(seg, 'none', stroke(ln, w * 2 + 6));
    top += path(seg, 'none', stroke(c, w * 2));
    // the darker lip under the outer (lower) edge
    top += path(`M${n(ax)} ${n(ay + w * 0.9)}L${n(bx)} ${n(by + w * 0.9)}`, 'none', { ...stroke(darken(c, 0.12), Math.max(2, w * 0.35)), opacity: 0.8 });
    if (o.bars !== false) {
      const len = Math.hypot(bx - ax, by - ay);
      const k = Math.floor(len / Math.max(54, w * 5));
      for (let j = 1; j <= k; j++) {
        const t = j / (k + 1);
        const x = ax + (bx - ax) * t;
        const y = ay + (by - ay) * t;
        bars += `M${n(x - w * 0.15)} ${n(y - w * 0.75)}L${n(x + w * 0.15)} ${n(y + w * 0.75)}`;
      }
    }
  }
  const barW = Math.max(2.4, pts[pts.length - 1][2] * 0.22);
  return under + top + (bars ? path(bars, 'none', stroke('#B88762', barW + 2.4)) + path(bars, 'none', stroke('#E2B488', barW)) : '');
}

/** A little stone rest house with a timber roof and a round open doorway, on (x, base). ≈ 170 wide × 130 tall at s = 1. */
export function restHouse(x: number, base: number, s: number, o: { roof?: string; flip?: boolean; seed?: number } = {}): string {
  const roof = o.roof ?? '#7FB5D9';
  const rl = darken(roof, 0.38);
  const r = rng(o.seed ?? 4);
  let a = dshadow(0, 0, 90, 9, 0.2);
  a += rect(-70, -78, 140, 78, 6, G.mortar, stroke(G.stoneLine, 3.5));
  for (let row = 0; row < 4; row++) {
    let xx = -68 + (row % 2) * 12;
    while (xx < 66) {
      const bw = 20 + r() * 14;
      const xb = Math.min(66, xx + bw);
      if (xb - xx > 8) {
        const c = [G.stone, G.stoneAlt, G.stoneLilac][Math.floor(r() * 3)];
        a += rect(xx + 1, -76 + row * 19, xb - xx - 3, 16, 5, c, stroke(darken(c, 0.25), 1.8));
      }
      xx += bw;
    }
  }
  a += path('M-22 0V-36Q-22 -58 0 -58Q22 -58 22 -36V0Z', '#8E6E86', stroke(G.stoneLine, 3.5));
  a += path('M-14 0V-34Q-14 -48 0 -48', 'none', { ...stroke('#B596B0', 3), opacity: 0.7 });
  a += path('M-92 -74L0 -124L92 -74Q86 -64 76 -68L0 -110L-76 -68Q-86 -64 -92 -74Z', roof, stroke(rl, 3.5));
  a += path('M-76 -68L0 -110L76 -68Z', lighten(roof, 0.15), stroke(rl, 3));
  a += path('M-60 -76L-6 -104', 'none', { ...stroke('#FFFFFF', 3.5), opacity: 0.5 });
  a += rect(-6, -118, 12, 10, 3, S.wood, stroke(S.woodLine, 2.2));
  return place(a, x, base, s, !!o.flip);
}

/** Water tap on a little post with a dripping spout (trail refill station). ≈ 60 tall at s = 1. */
export function waterTap(x: number, base: number, s: number, o: { color?: string; drops?: number } = {}): string {
  const c = o.color ?? '#7FC8FF';
  let a = dshadow(0, 0, 16, 4, 0.2);
  a += rect(-6, -56, 12, 56, 4, '#B9BDD6', stroke('#6F7398', 3));
  a += path('M4 -50H20Q26 -50 26 -44V-38', 'none', stroke('#6F7398', 7)) + path('M4 -50H20Q26 -50 26 -44V-38', 'none', stroke('#C9CDE4', 3.4));
  a += circle(0, -60, 7, c, stroke(darken(c, 0.38), 2.6));
  const drops = o.drops ?? 2;
  for (let i = 0; i < drops; i++) a += path(`M26 ${-30 + i * 12}c-3 4 -3 7 0 7s3 -3 0 -7Z`, c, stroke(darken(c, 0.38), 1.6));
  return place(a, x, base, s);
}

/* ------------------------------------------------------------------ canyon plants */

/** Agave rosette on (x, base); `stalk` adds a tall century-plant bloom stalk. ≈ 90 wide × 60 tall (stalk ≈ 220) at s = 1. */
export function agave(x: number, base: number, s: number, o: { color?: string; stalk?: boolean; bloom?: string; flip?: boolean } = {}): string {
  const c = o.color ?? '#A9D9C0';
  const ln = darken(c, 0.42);
  let a = dshadow(0, 0, 46, 6, 0.18);
  if (o.stalk) {
    const bl = o.bloom ?? G.gold;
    a += path('M2 -30Q4 -120 -2 -214', 'none', stroke(S.woodLine, 8)) + path('M2 -30Q4 -120 -2 -214', 'none', stroke('#C9D79A', 4));
    for (const [bx, by, k] of [
      [-2, -214, 1],
      [2, -186, 0.95],
      [0, -158, 0.85],
      [3, -132, 0.75],
    ] as const) {
      a += path(`M${bx} ${by}h${-22 * k}M${bx} ${by}h${22 * k}`, 'none', stroke(S.woodLine, 4));
      for (const sx of [-1, 1]) a += circle(bx + sx * 22 * k, by - 4, 8 * k, bl, stroke(darken(bl, 0.32), 2.2)) + circle(bx + sx * 16 * k, by - 9, 5 * k, lighten(bl, 0.3), stroke(darken(bl, 0.32), 1.8));
    }
  }
  const leaves: Array<[number, number, number]> = [
    [-44, -18, -70],
    [44, -18, 70],
    [-34, -46, -36],
    [34, -46, 36],
    [-14, -60, -12],
    [14, -60, 12],
    [0, -64, 0],
    [-26, -30, -55],
    [26, -30, 55],
  ];
  leaves.forEach(([tx, ty], i) => {
    const sx = Math.sign(tx) || 1;
    const d = `M${n(-8 * sx)} 0Q${n(tx * 0.4 - 6 * sx)} ${n(ty * 0.55)} ${n(tx)} ${n(ty)}Q${n(tx * 0.55 + 8 * sx)} ${n(ty * 0.4)} ${n(8 * sx)} 0Z`;
    a += path(d, i % 2 ? c : lighten(c, 0.12), stroke(ln, 2.8));
    a += path(`M${n(tx * 0.2)} ${n(ty * 0.2)}L${n(tx * 0.8)} ${n(ty * 0.8)}`, 'none', { ...stroke('#FFFFFF', 2), opacity: 0.45 });
  });
  return place(a, x, base, s, !!o.flip);
}

/** A twisted juniper bush with puffy blue-green foliage and frosty berries, on (x, base). ≈ 110 tall at s = 1. */
export function juniper(x: number, base: number, s: number, o: { color?: string; berries?: number; flip?: boolean } = {}): string {
  const c = o.color ?? '#9CCFB4';
  const ln = darken(c, 0.42);
  let a = dshadow(0, 0, 46, 6, 0.18);
  a += path('M0 0C-4 -20 8 -34 -2 -52M-2 -40C-16 -46 -22 -58 -26 -66M2 -30C14 -36 22 -48 26 -60', 'none', stroke(S.woodLine, 9)) + path('M0 0C-4 -20 8 -34 -2 -52M-2 -40C-16 -46 -22 -58 -26 -66M2 -30C14 -36 22 -48 26 -60', 'none', stroke('#D8A984', 4.5));
  const blobs: Array<[number, number, number]> = [
    [-30, -72, 20],
    [-8, -88, 24],
    [18, -78, 22],
    [32, -64, 16],
    [-40, -58, 14],
    [6, -64, 18],
  ];
  a += g(blobs.map(([bx, by, br]) => circle(bx, by, br + 2, ln)).join('') + blobs.map(([bx, by, br]) => circle(bx, by, br - 1.5, c)).join(''));
  a += circle(-14, -94, 8, lighten(c, 0.35), { opacity: 0.7 }) + circle(-34, -78, 6, lighten(c, 0.35), { opacity: 0.7 });
  const berries = o.berries ?? 5;
  for (let i = 0; i < berries; i++) {
    const [bx, by] = [
      [-20, -66],
      [10, -82],
      [26, -66],
      [-4, -76],
      [-34, -60],
      [14, -60],
    ][i % 6];
    a += circle(bx, by, 3.6, '#A9B8EE', stroke('#6F7DB8', 1.4)) + circle(bx - 1, by - 1, 1.1, '#FFFFFF', { opacity: 0.8 });
  }
  return place(a, x, base, s, !!o.flip);
}

/** Puffy cottonwood tree on (x, base), `h` tall. `autumn` turns the leaves gold. */
export function cottonwood(x: number, base: number, h: number, o: { color?: string; flip?: boolean; seed?: number } = {}): string {
  const c = o.color ?? G.leaf;
  const ln = darken(c, 0.42);
  const k = h / 200;
  let a = dshadow(0, 0, 60 * k, 8 * k, 0.18);
  const trunk = `M${n(-12 * k)} 0C${n(-8 * k)} ${n(-50 * k)} ${n(-16 * k)} ${n(-80 * k)} ${n(-30 * k)} ${n(-110 * k)}M${n(-6 * k)} ${n(-70 * k)}C${n(6 * k)} ${n(-96 * k)} ${n(20 * k)} ${n(-110 * k)} ${n(30 * k)} ${n(-130 * k)}M${n(8 * k)} 0C${n(4 * k)} ${n(-40 * k)} ${n(0)} ${n(-60 * k)} ${n(-4 * k)} ${n(-80 * k)}`;
  a += path(trunk, 'none', stroke(S.woodLine, 14 * k + 3)) + path(trunk, 'none', stroke('#E8C9A8', 14 * k - 3));
  const r = rng(o.seed ?? 3);
  const blobs: Array<[number, number, number]> = [
    [-50, -128, 36],
    [-14, -158, 42],
    [30, -140, 38],
    [56, -112, 28],
    [-62, -96, 26],
    [4, -116, 32],
    [-28, -110, 28],
  ].map(([bx, by, br]) => [bx * k, by * k, br * k * (0.94 + r() * 0.12)] as [number, number, number]);
  a += g(blobs.map(([bx, by, br]) => circle(bx, by, br + 2, ln)).join('') + blobs.map(([bx, by, br]) => circle(bx, by, br - 1.5, c)).join(''));
  a += g(blobs.slice(0, 4).map(([bx, by, br]) => circle(bx - br * 0.3, by - br * 0.3, br * 0.42, lighten(c, 0.3))).join(''), { opacity: 0.6 });
  a += path(`M${n(-40 * k)} ${n(-124 * k)}q${n(6 * k)} ${n(-6 * k)} ${n(12 * k)} 0M${n(10 * k)} ${n(-150 * k)}q${n(6 * k)} ${n(-6 * k)} ${n(12 * k)} 0M${n(34 * k)} ${n(-118 * k)}q${n(6 * k)} ${n(-6 * k)} ${n(12 * k)} 0`, 'none', { ...stroke(ln, 2.4), opacity: 0.45 });
  return place(a, x, base, 1, !!o.flip);
}

/** A fern / maidenhair tuft hanging from (x, y) (`hang`) or growing up from it. ≈ 60 wide at s = 1. */
export function fern(x: number, y: number, s: number, o: { color?: string; hang?: boolean; flip?: boolean } = {}): string {
  const c = o.color ?? '#8FD9A0';
  const ln = darken(c, 0.42);
  const dir = o.hang ? 1 : -1;
  let a = '';
  for (const [ex, ey] of [
    [-30, 20],
    [-12, 38],
    [10, 40],
    [30, 22],
  ] as const) {
    const d = `M0 0Q${n(ex * 0.4)} ${n(dir * ey * 0.2)} ${n(ex)} ${n(dir * ey)}`;
    a += path(d, 'none', stroke(ln, 4)) + path(d, 'none', stroke(c, 2));
    for (let i = 1; i <= 3; i++) {
      const t = i / 4;
      const px = ex * t;
      const py = dir * ey * t * t + dir * ey * 0.2 * t * (1 - t) * 2;
      a += ellipse(px, py, 5.5 - i * 0.6, 3.6 - i * 0.4, c, stroke(ln, 1.6));
    }
  }
  return place(a, x, y, s, !!o.flip);
}

/* ------------------------------------------------------------------ side-canyon water */

/** A big blue-green waterfall plunging from a notch at (x, top) to (x, base), `w` wide, with white streaks and mist. */
export function bigFall(x: number, top: number, base: number, w: number, o: { seed?: number; mist?: boolean } = {}): string {
  const hw = w / 2;
  const h = base - top;
  let s = path(`M${n(x - hw)} ${n(top)}Q${n(x)} ${n(top - 10)} ${n(x + hw)} ${n(top)}C${n(x + hw * 1.05)} ${n(top + h * 0.4)} ${n(x + hw * 1.3)} ${n(top + h * 0.7)} ${n(x + hw * 1.35)} ${n(base)}L${n(x - hw * 1.35)} ${n(base)}C${n(x - hw * 1.3)} ${n(top + h * 0.7)} ${n(x - hw * 1.05)} ${n(top + h * 0.4)} ${n(x - hw)} ${n(top)}Z`, url('gcFall'), stroke(G.turqLine, 3.5));
  const r = rng(o.seed ?? 5);
  const k = Math.max(4, Math.round(w / 10));
  let a = '';
  let b = '';
  for (let i = 0; i < k; i++) {
    const t = (i + 0.5) / k;
    const xt = x - hw + w * t;
    const xb = x - hw * 1.35 + w * 1.35 * t;
    const y0 = top + 6 + r() * h * 0.2;
    const seg = `M${n(xt + (xb - xt) * ((y0 - top) / h))} ${n(y0)}L${n(xb)} ${n(base - 8)}`;
    if (i % 2) a += seg;
    else b += seg;
  }
  s += path(b, 'none', { ...stroke(G.turqDeep, 2.4), opacity: 0.4, 'stroke-dasharray': '22 12' });
  s += path(a, 'none', { ...stroke('#FFFFFF', 4.5), opacity: 0.85, 'stroke-dasharray': '30 10' });
  s += path(`M${n(x - hw + 4)} ${n(top + 3)}Q${n(x)} ${n(top - 4)} ${n(x + hw - 4)} ${n(top + 3)}`, 'none', { ...stroke('#FFFFFF', 4), opacity: 0.9 });
  if (o.mist !== false) {
    const puffs: Array<[number, number, number]> = [
      [-1.5, 0, 0.34],
      [-0.8, -8, 0.46],
      [0, -12, 0.52],
      [0.8, -8, 0.46],
      [1.5, 0, 0.34],
    ];
    const pp = puffs.map(([fx, fy, fr]) => [x + fx * hw, base + fy, fr * hw + 7] as [number, number, number]);
    s += g(pp.map(([px, py, pr]) => circle(px, py, pr + 2, '#BFEFEA')).join('') + pp.map(([px, py, pr]) => circle(px, py, pr - 1, '#FFFFFF')).join(''));
    s += softGlow(x, base - 10, hw * 2.2, '#FFFFFF', 0.7);
  }
  return s;
}

/** A small white cascade spilling over a rim at (x, y) for `h`, `w` wide. */
export function cascade(x: number, y: number, w: number, h: number): string {
  const hw = w / 2;
  let s = path(`M${n(x - hw)} ${n(y)}Q${n(x)} ${n(y - 4)} ${n(x + hw)} ${n(y)}L${n(x + hw * 1.1)} ${n(y + h)}Q${n(x)} ${n(y + h + 5)} ${n(x - hw * 1.1)} ${n(y + h)}Z`, '#E6FFFB', stroke(G.turqLine, 2.4));
  s += path(`M${n(x - hw * 0.5)} ${n(y + 3)}V${n(y + h - 2)}M${n(x + hw * 0.4)} ${n(y + 4)}V${n(y + h - 4)}`, 'none', { ...stroke(G.turqDeep, 2), opacity: 0.45 });
  s += circle(x - hw * 0.6, y + h + 1, 4, '#FFFFFF') + circle(x + hw * 0.5, y + h + 2, 5, '#FFFFFF') + circle(x, y + h + 3, 4, '#FFFFFF');
  return s;
}

/** A turquoise pool with a travertine rim, centred on (x, y). Optional `ripples` rings. */
export function pool(x: number, y: number, rx: number, ry: number, o: { ripples?: number; rim?: string; glints?: boolean } = {}): string {
  const rim = o.rim ?? G.trav;
  let s = ellipse(x, y + 4, rx + 10, ry + 8, rim, stroke(G.travLine, 3.5));
  s += ellipse(x, y, rx, ry, url('gcPool'), stroke(G.turqLine, 3));
  s += path(`M${n(x - rx * 0.8)} ${n(y - ry * 0.3)}Q${n(x - rx * 0.3)} ${n(y - ry * 0.75)} ${n(x + rx * 0.2)} ${n(y - ry * 0.78)}`, 'none', { ...stroke('#FFFFFF', 3.4), opacity: 0.6 });
  const k = o.ripples ?? 2;
  for (let i = 0; i < k; i++) s += ellipse(x + rx * (i ? 0.35 : -0.3), y + ry * (i ? 0.2 : 0.3), rx * 0.18, ry * 0.12, 'none', { ...stroke('#FFFFFF', 2.2), opacity: 0.7 });
  if (o.glints !== false) s += sparkle(x + rx * 0.5, y - ry * 0.3, 6, '#FFFFFF') + sparkle(x - rx * 0.55, y + ry * 0.4, 4, '#FFFFFF');
  return s;
}

/**
 * Travertine terraces: `steps` scalloped turquoise pools stepping down toward the viewer from
 * (x, y) (top step), each spilling little cascades over its creamy rim. Returns the art.
 */
export function terraces(x: number, y: number, w: number, o: { steps?: number; drop?: number; falls?: number; seed?: number } = {}): string {
  const steps = o.steps ?? 3;
  const drop = o.drop ?? 30;
  const r = rng(o.seed ?? 2);
  let s = '';
  for (let i = 0; i < steps; i++) {
    const yy = y + i * drop;
    const ww = w * (0.7 + i * 0.15);
    const hw = ww / 2;
    // scalloped rim edge
    let rimD = `M${n(x - hw)} ${n(yy)}`;
    const k = 5 + i;
    for (let j = 0; j < k; j++) {
      const xa = x - hw + (ww * j) / k;
      const xb = x - hw + (ww * (j + 1)) / k;
      rimD += `Q${n((xa + xb) / 2)} ${n(yy + 12)} ${n(xb)} ${n(yy)}`;
    }
    s += path(`M${n(x - hw - 6)} ${n(yy - drop * 0.6)}Q${n(x)} ${n(yy - drop * 0.9)} ${n(x + hw + 6)} ${n(yy - drop * 0.6)}L${n(x + hw)} ${n(yy)}${rimD.replace(/^M[^Q]+/, '')}Z`, G.turq, stroke(G.turqLine, 2.6));
    s += path(rimD, 'none', stroke(G.travLine, 9)) + path(rimD, 'none', stroke(G.trav, 5));
    s += path(`M${n(x - hw * 0.6)} ${n(yy - drop * 0.45)}h${n(hw * 0.5)}`, 'none', { ...stroke('#FFFFFF', 2.6), opacity: 0.7 });
    const falls = o.falls ?? 2;
    for (let j = 0; j < falls; j++) {
      const fx = x - hw * 0.6 + ((j + 0.5) / falls) * hw * 1.2 + (r() - 0.5) * 10;
      s += cascade(fx, yy + 3, 12 + r() * 6, drop * 0.55);
    }
  }
  return s;
}

/** Inflatable swim ring floating at (x, y) (waterline centre). `rider` is markup drawn in the hole (local coords, behind the front of the ring). ≈ 120 wide at s = 1. */
export function innerTube(x: number, y: number, s: number, o: { color?: string; stripe?: string | false; rider?: string; flip?: boolean } = {}): string {
  const c = o.color ?? G.brights[0];
  const ln = darken(c, 0.38);
  let a = ellipse(0, 8, 70, 14, G.turqLine, { opacity: 0.18 });
  a += path('M-58 -2A58 22 0 0 1 58 -2', 'none', stroke(ln, 30)) + path('M-58 -2A58 22 0 0 1 58 -2', 'none', stroke(darken(c, 0.12), 24));
  if (o.rider) a += o.rider;
  a += path('M-58 -2A58 22 0 0 0 58 -2', 'none', stroke(ln, 32)) + path('M-58 -2A58 22 0 0 0 58 -2', 'none', stroke(c, 25));
  if (o.stripe !== false) {
    const st = o.stripe ?? '#FFFFFF';
    a += path('M-44 12A58 22 0 0 0 -24 19M-6 21A58 22 0 0 0 14 20.5M30 17A58 22 0 0 0 46 10', 'none', stroke(st, 24));
  }
  a += path('M-40 6A58 22 0 0 0 -10 14', 'none', { ...stroke('#FFFFFF', 5), opacity: 0.6 });
  a += path('M-74 6q12 6 24 2M50 8q12 4 24 -2', 'none', { ...stroke('#FFFFFF', 3), opacity: 0.85 });
  return place(a, x, y, s, !!o.flip);
}

/* ------------------------------------------------------------------ picnic & party */

/** Gingham picnic blanket (a soft trapezoid in perspective) centred on (x, y). */
export function picnicBlanket(x: number, y: number, w: number, h: number, o: { color?: string; checks?: number } = {}): string {
  const c = o.color ?? G.brights[0];
  const ln = darken(c, 0.32);
  const k = o.checks ?? 7;
  const tl: Pt = [x - w * 0.42, y - h / 2];
  const tr: Pt = [x + w * 0.42, y - h / 2];
  const br: Pt = [x + w / 2, y + h / 2];
  const bl: Pt = [x - w / 2, y + h / 2];
  const d = `M${n(tl[0])} ${n(tl[1])}L${n(tr[0])} ${n(tr[1])}Q${n(br[0] + 6)} ${n(y)} ${n(br[0])} ${n(br[1])}L${n(bl[0])} ${n(bl[1])}Q${n(bl[0] - 6)} ${n(y)} ${n(tl[0])} ${n(tl[1])}Z`;
  let s = dshadow(x, y + h / 2 + 2, w / 2, 8, 0.16) + path(d, '#FFFFFF', stroke(ln, 3.5));
  let stripes = '';
  for (let i = 0; i < k; i++) {
    const t0 = (i + 0.25) / k;
    const t1 = (i + 0.75) / k;
    const xt0 = tl[0] + (tr[0] - tl[0]) * t0;
    const xt1 = tl[0] + (tr[0] - tl[0]) * t1;
    const xb0 = bl[0] + (br[0] - bl[0]) * t0;
    const xb1 = bl[0] + (br[0] - bl[0]) * t1;
    stripes += `M${n(xt0)} ${n(tl[1])}L${n(xt1)} ${n(tl[1])}L${n(xb1)} ${n(bl[1])}L${n(xb0)} ${n(bl[1])}Z`;
  }
  const rows = Math.max(2, Math.round(k * (h / w) * 1.6));
  for (let j = 0; j < rows; j++) {
    const y0 = tl[1] + (h * (j + 0.25)) / rows;
    const y1 = tl[1] + (h * (j + 0.75)) / rows;
    const xl0 = tl[0] + (bl[0] - tl[0]) * ((y0 - tl[1]) / h);
    const xl1 = tl[0] + (bl[0] - tl[0]) * ((y1 - tl[1]) / h);
    const xr0 = tr[0] + (br[0] - tr[0]) * ((y0 - tl[1]) / h);
    const xr1 = tr[0] + (br[0] - tr[0]) * ((y1 - tl[1]) / h);
    stripes += `M${n(xl0)} ${n(y0)}L${n(xr0)} ${n(y0)}L${n(xr1)} ${n(y1)}L${n(xl1)} ${n(y1)}Z`;
  }
  s += path(stripes, c, { opacity: 0.45 });
  s += path(d, 'none', stroke(ln, 3.5));
  return s;
}

/** A watermelon slice standing on its rind at (x, y), pointing up. ≈ 44 wide at s = 1. */
export function melonSlice(x: number, y: number, s: number, o: { rot?: number; bite?: boolean } = {}): string {
  let a = path('M-22 0A22 22 0 0 1 22 0Z', '#FF8FA3', stroke('#D25D78', 2.6));
  if (o.bite) a = path('M-22 0A22 22 0 0 1 -2 -21.9A6 6 0 0 0 10 -19A22 22 0 0 1 22 0Z', '#FF8FA3', stroke('#D25D78', 2.6));
  a += path('M-22 0H22', 'none', stroke('#5FB37A', 7)) + path('M-21 -2H21', 'none', stroke('#E9FFD9', 2.6));
  a += path('M-24 1.5H24', 'none', stroke('#3F8E62', 2));
  for (const [sx, sy] of [
    [-10, -8],
    [0, -12],
    [10, -8],
    [-4, -5],
    [5, -5],
  ] as const)
    a += ellipse(sx, sy, 1.6, 2.6, '#5A3D52');
  return place(a, x, y, s, false, o.rot ?? 0);
}

/** A round party cake with icing drips and `candles` lit candles, on (x, base). ≈ 80 wide at s = 1. */
export function cake(x: number, base: number, s: number, o: { candles?: number; color?: string; icing?: string } = {}): string {
  const c = o.color ?? '#FFC6DA';
  const ic = o.icing ?? '#FFFFFF';
  const ln = darken(c, 0.36);
  let a = ellipse(0, 2, 50, 10, '#FFFFFF', stroke('#C9B8D9', 2.6));
  a += path('M-38 0V-40A38 10 0 0 1 38 -40V0A38 10 0 0 1 -38 0Z', c, stroke(ln, 3));
  a += path('M-38 -40A38 10 0 0 1 38 -40V-30Q32 -22 26 -30Q18 -20 10 -30Q0 -20 -10 -30Q-18 -22 -26 -30Q-32 -22 -38 -30Z', ic, stroke(darken(ic, 0.25), 2.4));
  a += ellipse(0, -40, 38, 10, ic, stroke(darken(ic, 0.25), 2.4));
  a += path('M-38 -16A38 10 0 0 0 38 -16', 'none', { ...stroke(lighten(c, 0.4), 4) });
  for (let i = 0; i < 6; i++) a += circle(-28 + i * 11, -14 + (i % 2) * 5, 2.4, G.brights[i % G.brights.length]);
  const k = Math.max(0, Math.min(6, o.candles ?? 3));
  for (let i = 0; i < k; i++) {
    const cx = k === 1 ? 0 : -24 + (48 * i) / (k - 1);
    const cy = -42 + Math.abs(cx) * 0.08;
    const col = G.brights[(i + 2) % G.brights.length];
    a += rect(cx - 3, cy - 22, 6, 22, 2, col, stroke(darken(col, 0.35), 1.8));
    a += path(`M${n(cx - 2)} ${n(cy - 16)}l4 -3M${n(cx - 2)} ${n(cy - 9)}l4 -3`, 'none', { ...stroke('#FFFFFF', 1.6), opacity: 0.8 });
    a += path(`M${n(cx)} ${n(cy - 36)}C${n(cx + 6)} ${n(cy - 28)} ${n(cx + 4)} ${n(cy - 22)} ${n(cx)} ${n(cy - 22)}C${n(cx - 4)} ${n(cy - 22)} ${n(cx - 6)} ${n(cy - 28)} ${n(cx)} ${n(cy - 36)}Z`, '#FFC35C', stroke('#E58E3A', 1.6));
  }
  a += shine(-24, -28, 4, 8, 10, 0.5);
  return place(a, x, base, s);
}

/** Lemonade jug with lemon slices, on (x, base). ≈ 50 tall at s = 1. */
export function lemonade(x: number, base: number, s: number, o: { color?: string } = {}): string {
  const c = o.color ?? '#FFEC9A';
  let a = dshadow(0, 0, 22, 4, 0.18);
  a += path('M-18 0Q-22 -26 -16 -44H16Q22 -26 18 0Z', '#EAF7FF', stroke('#8FB5D9', 3));
  a += path('M-17 -4Q-20 -24 -15 -34H15Q20 -24 17 -4Z', c);
  a += path('M16 -38Q30 -36 28 -22Q26 -12 18 -12', 'none', stroke('#8FB5D9', 4));
  a += circle(-4, -20, 7, '#FFF7C4', stroke('#E2B93A', 2)) + path('M-4 -26V-14M-10 -20H2', 'none', { ...stroke('#E2B93A', 1.4) });
  a += circle(8, -12, 5, '#FFF7C4', stroke('#E2B93A', 1.8));
  a += path('M-12 -40V-8', 'none', { ...stroke('#FFFFFF', 3), opacity: 0.7 });
  return place(a, x, base, s);
}

/** A sandwich wedge on (x, base). ≈ 40 wide at s = 1. */
export function sandwich(x: number, base: number, s: number): string {
  let a = path('M-20 0L0 -28L20 0Z', '#FFE5B8', stroke('#C99A66', 2.6));
  a += path('M-17 -4L0 -24L17 -4', 'none', stroke('#9EDB8F', 4)) + path('M-14 -8L0 -20L14 -8', 'none', stroke('#FF9FAE', 3));
  a += path('M-20 0H20', 'none', stroke('#C99A66', 3));
  return place(a, x, base, s);
}

/** A cupcake on (x, base). ≈ 30 wide at s = 1. */
export function cupcake(x: number, base: number, s: number, color: string = G.brights[3]): string {
  let a = path('M-13 -16L-10 0H10L13 -16Z', '#FFE0B8', stroke('#C99A66', 2.4)) + path('M-6 -16L-5 0M0 -16V0M6 -16L5 0', 'none', { ...stroke('#C99A66', 1.4), opacity: 0.6 });
  a += path('M-15 -16Q-16 -26 -8 -28Q-4 -36 4 -32Q14 -30 15 -16Z', lighten(color, 0.3), stroke(darken(color, 0.3), 2.4));
  a += circle(2, -36, 4, '#FF6F8F', stroke('#C94A6E', 1.6));
  return place(a, x, base, s);
}

/** Point on a hanging garland at t ∈ [0, 1] (quadratic sag). */
export function garlandPoint(x0: number, y0: number, x1: number, y1: number, sag: number, t: number): Pt {
  const cx = (x0 + x1) / 2;
  const cy = (y0 + y1) / 2 + sag * 2;
  const u = 1 - t;
  return [u * u * x0 + 2 * u * t * cx + t * t * x1, u * u * y0 + 2 * u * t * cy + t * t * y1];
}

/** Bunting: triangle pennants (one per colour) hanging from a sagging cord. */
export function garland(x0: number, y0: number, x1: number, y1: number, sag: number, colors: string[], size = 22): string {
  let s = path(`M${n(x0)} ${n(y0)}Q${n((x0 + x1) / 2)} ${n((y0 + y1) / 2 + sag * 2)} ${n(x1)} ${n(y1)}`, 'none', stroke('#8E6A7E', 2.6));
  colors.forEach((c, i) => {
    const [px, py] = garlandPoint(x0, y0, x1, y1, sag, (i + 0.5) / colors.length);
    s += path(`M${n(px - size * 0.5)} ${n(py)}L${n(px + size * 0.5)} ${n(py)}L${n(px)} ${n(py + size * 1.15)}Z`, c, stroke(darken(c, 0.32), 2.2));
    s += path(`M${n(px - size * 0.3)} ${n(py + 3)}L${n(px - size * 0.05)} ${n(py + size * 0.6)}`, 'none', { ...stroke('#FFFFFF', 2), opacity: 0.5 });
  });
  return s;
}

/** Round paper lantern hanging at (x, y) (top of its cap). `lit` adds a warm glow. ≈ 40 wide at s = 1. */
export function paperLantern(x: number, y: number, s: number, color: string, o: { lit?: boolean; string?: number } = {}): string {
  const ln = darken(color, 0.36);
  let a = '';
  if (o.string) a += path(`M0 0V${-o.string}`, 'none', stroke('#8E6A7E', 2));
  if (o.lit) a += circle(0, 24, 46, url('gcLamp'));
  a += rect(-8, -2, 16, 6, 2, '#8E6A7E');
  a += ellipse(0, 24, 22, 22, o.lit ? lighten(color, 0.35) : color, stroke(ln, 2.8));
  a += path('M-10 6Q-18 24 -10 42M0 4V44M10 6Q18 24 10 42', 'none', { ...stroke(ln, 1.8), opacity: 0.5 });
  if (o.lit) a += ellipse(0, 26, 10, 12, '#FFF6CF', { opacity: 0.8 });
  a += rect(-7, 44, 14, 5, 2, '#8E6A7E') + path('M0 49V58', 'none', stroke(color, 3));
  a += shine(-9, 14, 4, 7, 20, 0.55);
  return place(a, x, y, s);
}

/** A party balloon on a string from (x, y) (balloon centre) down to (x + dx, y + len). */
export function balloon(x: number, y: number, s: number, color: string, o: { len?: number; dx?: number } = {}): string {
  const ln = darken(color, 0.34);
  const len = o.len ?? 70;
  const dx = o.dx ?? 0;
  let a = path(`M0 22Q${n(dx * 0.2 - 8)} ${n(len * 0.5)} ${n(dx)} ${n(len)}`, 'none', stroke('#8E6A7E', 2));
  a += path('M0 -22C14 -22 20 -10 20 0C20 12 10 20 0 22C-10 20 -20 12 -20 0C-20 -10 -14 -22 0 -22Z', color, stroke(ln, 2.6));
  a += path('M-4 22L4 22L0 28Z', color, stroke(ln, 2));
  a += shine(-8, -8, 4, 7, 25, 0.6);
  return place(a, x, y, s);
}

/* ------------------------------------------------------------------ small things */

/** A pinecone lying on (x, base). ≈ 24 long at s = 1. */
export function pinecone(x: number, base: number, s: number, o: { rot?: number } = {}): string {
  let a = ellipse(0, -8, 9, 12, '#D49A6A', stroke(S.woodLine, 2.4));
  a += path('M-7 -14q7 4 14 0M-8 -8q8 4 16 0M-7 -2q7 4 14 0', 'none', stroke(S.woodLine, 1.8));
  a += path('M0 -20V-24', 'none', stroke(S.woodLine, 2.6));
  return place(a, x, base, s, false, o.rot ?? 0);
}

/** A little bundle of saddlebag-style duffel (used on mule packs and as a picnic hamper). */
export function duffel(x: number, y: number, s: number, color: string): string {
  const ln = darken(color, 0.36);
  let a = rect(-26, -14, 52, 28, 12, color, stroke(ln, 3));
  a += path('M-14 -14V14M14 -14V14', 'none', stroke(darken(color, 0.15), 4));
  a += path('M-18 -8H18', 'none', { ...stroke('#FFFFFF', 2.4), opacity: 0.45 });
  return place(a, x, y, s);
}
