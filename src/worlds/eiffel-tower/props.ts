/**
 * Eiffel Tower — scenery & props.
 *
 * A famous-place mini-world in Castle Town's Europe: the iron lattice tower drawn cute and
 * pastel (caramel by day, golden and twinkling by night), with the park lawns and clipped tree
 * alleys at its feet, cream stone houses with blue-grey mansard roofs, a river with long arched
 * bridges, riverside book stalls, a glass-roofed riverboat, painters' easels, ornate lamp posts,
 * picnic blankets, macaron stands and party balloons.
 *
 * Same rules as every Little Wonder world: soft pastels, plum-tinted outlines (`darken()` of the
 * fill), light from the upper left, every prop drawn around an anchor (usually its ground point)
 * and placed with `place()`, every bit a level may want to change is a parameter. Include
 * `eiffelDefs()` once per picture: gradient ids are prefixed `et`, and it also brings in
 * `castleTownDefs()` (ids `ct…`) because the Castle Town props and cast reused here need them.
 */
import { P, circle, darken, defs, ellipse, g, lighten, linear, n, path, radial, range, rect, rng, shine, sparkle, stroke, url } from '../../art/kit.ts';
import { T, blossom, castleTownDefs, cloud, firework, heart, moon, nightStars, place, softGlow, star, stringLights, sun, sunsetCloud, tshadow } from '../castle-town/props.ts';

export { cloud, firework, heart, moon, nightStars, place, softGlow, sparkle, star, stringLights, sun, sunsetCloud, tshadow };

/* ------------------------------------------------------------------ palette */

/** Eiffel Tower tones: caramel iron, cream limestone, blue-grey zinc roofs, lawn greens and pastel treats. */
export const E = {
  iron: '#EDBA90',
  ironDeep: '#D69B71',
  ironLine: '#9C6E66',
  lit: '#FFD98A',
  litLine: '#C98A44',
  stone: '#FFF4E4',
  stoneMid: '#F1DFC6',
  stoneLine: '#BE9C7E',
  zinc: '#AEBBE6',
  zincDeep: '#8E9CD4',
  zincLine: '#5F6AA6',
  glass: '#DDEBFF',
  glassLine: '#7E8BC4',
  rail: '#6E64A6',
  railDeep: '#4F4785',
  lawn: '#B9EDA9',
  lawnDeep: '#8FD89B',
  lawnLine: '#5DB27A',
  gravel: '#F7E9D6',
  gravelLine: '#D6BA98',
  leaf: '#8ED79C',
  leafDeep: '#6CC487',
  leafLine: '#3F8E68',
  stall: '#8FD6B2',
  stallLine: '#3F8A6C',
  wood: '#E3AE7E',
  woodLine: '#8A5638',
  cream: '#FFF8EE',
  gold: '#FFD66B',
  goldDeep: '#E2A23A',
  /** Bright pastel accents for small things. */
  brights: ['#FF7F9E', '#FFC35C', '#7FC8FF', '#A98BFF', '#6FD6A4', '#FF9F7A'] as string[],
  /** Macaron shells. */
  macarons: ['#FFB3CC', '#BFEBB5', '#FFE08A', '#D2C2FF', '#FFC6A3', '#A9DDFF'] as string[],
  /** Book spines. */
  books: ['#FF9DB5', '#8FC8FF', '#FFD36B', '#B9A2FF', '#7FD8AE', '#FFAE85', '#F2F2FF'] as string[],
  /** Paint dabs on a palette. */
  paints: ['#FF6F91', '#FFC94D', '#5FB8FF', '#8BDB7A', '#B58CFF'] as string[],
} as const;

/** Time of day for backgrounds and lights. */
export type Mode = 'day' | 'sunset' | 'night';

/* ------------------------------------------------------------------ gradients */

/** Eiffel Tower gradients (ids prefixed `et`) plus Castle Town's (`ct`). Include once per picture. */
export function eiffelDefs(): string {
  return (
    castleTownDefs() +
    linear('etSky', [
      [0, '#A9D6FF'],
      [0.55, '#D9E6FF'],
      [1, '#FFEAF3'],
    ]) +
    linear('etSunset', [
      [0, '#9D9DE6'],
      [0.4, '#EFACCF'],
      [0.75, '#FFC7A4'],
      [1, '#FFE3B6'],
    ]) +
    linear('etNight', [
      [0, '#2F3A8C'],
      [0.6, '#4A4FA6'],
      [1, '#7D6CC2'],
    ]) +
    linear(
      'etTower',
      [
        [0, '#F9D8B6'],
        [1, '#E2A87C'],
      ],
      0,
      0,
      1,
      0.25,
    ) +
    linear(
      'etTowerLit',
      [
        [0, '#FFF3BE'],
        [0.55, '#FFD47E'],
        [1, '#F4AE5A'],
      ],
      0,
      0,
      1,
      0.25,
    ) +
    linear('etLawn', [
      [0, '#CFF3BA'],
      [1, '#97DB97'],
    ]) +
    linear('etLawnNight', [
      [0, '#7E9DCB'],
      [1, '#5E76B2'],
    ]) +
    linear('etRiver', [
      [0, '#C4EEF5'],
      [1, '#88CBE3'],
    ]) +
    linear('etRiverSunset', [
      [0, '#FBD3DA'],
      [0.45, '#CDB9E8'],
      [1, '#8EB7E2'],
    ]) +
    linear('etRiverNight', [
      [0, '#6670C0'],
      [1, '#414A98'],
    ]) +
    linear('etStone', [
      [0, '#FFF9EF'],
      [1, '#F1DEC6'],
    ]) +
    linear('etZinc', [
      [0, '#C6D0F2'],
      [1, '#95A3D9'],
    ]) +
    linear('etGlass', [
      [0, '#F4FBFF'],
      [1, '#BCDCF4'],
    ]) +
    linear('etLit', [
      [0, '#FFF8D6'],
      [1, '#FFD98A'],
    ]) +
    linear('etArch', [
      [0, '#7D76B4'],
      [1, '#9FA0D6'],
    ]) +
    linear(
      'etBeam',
      [
        [0, '#FFF6C8', 0.6],
        [1, '#FFF6C8', 0],
      ],
      0,
      1,
      0,
      0,
    ) +
    radial('etGlow', [
      [0, '#FFF4C2', 0.85],
      [0.5, '#FFE9A0', 0.35],
      [1, '#FFE38A', 0],
    ])
  );
}

/** Wrap defs for a sticker or badge that uses this world's gradients. */
export const eiffelSheet = (): string => defs(eiffelDefs());

/* ------------------------------------------------------------------ small helpers */

type Pt = [number, number];
type Curve = [Pt, Pt, Pt];

/** Outline colour for a fill (white/very light fills get a lilac line). */
const lineOf = (c: string, t = 0.34): string => (['#FFFFFF', '#FFF8EE', '#F2F2FF'].includes(c.toUpperCase()) ? '#B9AED8' : darken(c, t));

const qAt = (c: Curve, t: number): Pt => {
  const u = 1 - t;
  return [u * u * c[0][0] + 2 * u * t * c[1][0] + t * t * c[2][0], u * u * c[0][1] + 2 * u * t * c[1][1] + t * t * c[2][1]];
};

/** x of a quadratic curve at height y (the curve must rise or fall steadily). */
function xAtY(c: Curve, y: number): number {
  let lo = 0;
  let hi = 1;
  const dir = c[2][1] < c[0][1] ? -1 : 1;
  for (let i = 0; i < 26; i++) {
    const m = (lo + hi) / 2;
    if ((qAt(c, m)[1] - y) * dir < 0) lo = m;
    else hi = m;
  }
  return qAt(c, (lo + hi) / 2)[0];
}

/** Path data for a small circle (to batch many dots into one element). */
const dot = (x: number, y: number, r: number): string => `M${n(x - r)} ${n(y)}a${n(r)} ${n(r)} 0 1 0 ${n(r * 2)} 0a${n(r)} ${n(r)} 0 1 0 ${n(-r * 2)} 0Z`;

/* ------------------------------------------------------------------ sky & backgrounds */

/** Full-picture sky for a time of day (night adds stars). */
export function parisSky(mode: Mode = 'day', o: { w?: number; h?: number; stars?: number; seed?: number } = {}): string {
  const w = o.w ?? 800;
  const h = o.h ?? 600;
  let s = rect(-2, -2, w + 4, h + 4, 0, url(mode === 'night' ? 'etNight' : mode === 'sunset' ? 'etSunset' : 'etSky'));
  if (mode === 'night')
    s += nightStars(o.seed ?? 5, o.stars ?? Math.round(w / 18), {
      x: 10,
      y: 10,
      w: w - 20,
      h: h * 0.42,
    });
  return s;
}

/** A puffy heart-shaped cloud centred on (x, y), ≈ 120 wide at s = 1 (sunset pink by default). */
export function heartCloud(x: number, y: number, s = 1, o: { fill?: string; shade?: string; opacity?: number } = {}): string {
  const fill = o.fill ?? '#FFE6EE';
  const shade = o.shade ?? '#F6C3D6';
  const bumps: Array<[number, number, number]> = [
    [-30, -26, 22],
    [30, -26, 22],
    [-48, -4, 16],
    [48, -4, 16],
  ];
  const body = (dy: number, c: string): string => heart(0, dy, 50, c) + path(bumps.map(([bx, by, r]) => dot(bx, by + dy, r)).join(''), c);
  const a =
    body(7, shade) +
    body(0, fill) +
    ellipse(-30, -32, 12, 6, '#FFFFFF', {
      opacity: 0.9,
      transform: 'rotate(-24 -30 -32)',
    });
  return g(a, {
    transform: `translate(${n(x)} ${n(y)}) scale(${n(s)})`,
    opacity: o.opacity,
  });
}

/**
 * Far-away Paris rooftops standing on y = base: cream blocks with mansard tops, chimney pots and
 * rows of tiny windows (pale, no outlines; lit windows at night). Three elements per block.
 */
export function rooftops(
  base: number,
  o: {
    w?: number;
    x?: number;
    mode?: Mode;
    seed?: number;
    height?: number;
    wall?: string;
    roof?: string;
  } = {},
): string {
  const w = o.w ?? 800;
  const x0 = o.x ?? 0;
  const mode = o.mode ?? 'day';
  const wall = o.wall ?? (mode === 'night' ? '#6366B4' : mode === 'sunset' ? '#EEC9DA' : '#ECE5F8');
  const roof = o.roof ?? (mode === 'night' ? '#4F529F' : mode === 'sunset' ? '#D5AFD8' : '#C9D0F1');
  const win = mode === 'night' ? '#FFE79A' : mode === 'sunset' ? '#F7DCE6' : '#D7DDF5';
  const hh = o.height ?? 64;
  const r = rng(o.seed ?? 9);
  let walls = '';
  let roofs = '';
  let wins = '';
  let x = x0 - 12;
  while (x < x0 + w + 12) {
    const bw = 44 + r() * 40;
    const bh = hh * (0.55 + r() * 0.45);
    const top = base - bh;
    const rh = 12 + r() * 6;
    walls += `M${n(x)} ${n(base + 2)}V${n(top)}H${n(x + bw)}V${n(base + 2)}Z`;
    roofs += `M${n(x - 2)} ${n(top + 1)}L${n(x + 6)} ${n(top - rh)}H${n(x + bw - 6)}L${n(x + bw + 2)} ${n(top + 1)}Z`;
    const ch = Math.floor(r() * 3);
    for (let i = 0; i < ch; i++) {
      const cx = x + 10 + r() * (bw - 24);
      roofs += `M${n(cx)} ${n(top - rh + 1)}V${n(top - rh - 9)}H${n(cx + 8)}V${n(top - rh + 1)}Z`;
    }
    for (let row = 0; row < Math.floor(bh / 18); row++) {
      const yy = top + 9 + row * 16;
      if (yy > base - 8) break;
      wins += `M${n(x + 7)} ${n(yy)}H${n(x + bw - 6)}`;
    }
    x += bw - 1;
  }
  return (
    path(walls, wall) +
    path(roofs, roof) +
    path(wins, 'none', {
      stroke: win,
      'stroke-width': 6,
      'stroke-dasharray': '4 7',
      opacity: mode === 'night' ? 0.95 : 0.8,
    })
  );
}

/**
 * A park lawn from y = top to the bottom, mown in stripes that run toward a vanishing point
 * (vx, vy). Optional tufts and tiny daisies.
 */
export function lawn(
  top: number,
  o: {
    w?: number;
    h?: number;
    vx?: number;
    vy?: number;
    stripes?: number;
    mode?: Mode;
    seed?: number;
    tufts?: number;
    daisies?: number;
    edge?: boolean;
  } = {},
): string {
  const w = o.w ?? 800;
  const h = o.h ?? 600;
  const mode = o.mode ?? 'day';
  const night = mode === 'night';
  const vx = o.vx ?? w / 2;
  const vy = o.vy ?? top - 160;
  const k = o.stripes ?? 14;
  let s = rect(-10, top, w + 20, h - top + 10, 0, url(night ? 'etLawnNight' : 'etLawn'));
  const at = (xb: number, y: number) => vx + ((xb - vx) * (y - vy)) / (h + 10 - vy);
  let d = '';
  const span0 = -w * 0.9;
  const span1 = w * 1.9;
  for (let i = 0; i < k; i += 2) {
    const a = span0 + ((span1 - span0) * i) / k;
    const b = span0 + ((span1 - span0) * (i + 1)) / k;
    d += `M${n(at(a, top))} ${n(top)}L${n(at(b, top))} ${n(top)}L${n(b)} ${n(h + 10)}L${n(a)} ${n(h + 10)}Z`;
  }
  s += path(d, night ? '#9DB5DC' : '#FFFFFF', { opacity: night ? 0.18 : 0.26 });
  if (o.edge !== false)
    s += path(`M-10 ${n(top)}H${n(w + 10)}`, 'none', {
      ...stroke(night ? '#5F78AE' : E.lawnLine, 3.4),
      opacity: 0.6,
    });
  const r = rng(o.seed ?? 4);
  const lc = night ? '#5F78AE' : E.lawnLine;
  let tufts = '';
  for (let i = 0; i < (o.tufts ?? Math.round(w / 40)); i++) {
    const x = r() * w;
    const yy = top + 18 + r() * (h - top - 22);
    const q = 0.6 + ((yy - top) / Math.max(1, h - top)) * 0.9;
    tufts += `M${n(x - 7 * q)} ${n(yy)}q${n(2 * q)} ${n(-10 * q)} ${n(4 * q)} ${n(-14 * q)}M${n(x)} ${n(yy)}q0 ${n(-10 * q)} ${n(1 * q)} ${n(-17 * q)}M${n(x + 7 * q)} ${n(yy)}q${n(-2 * q)} ${n(-10 * q)} ${n(-4 * q)} ${n(-13 * q)}`;
  }
  if (tufts) s += path(tufts, 'none', { ...stroke(lc, 2.4), opacity: 0.6 });
  let petals = '';
  let hearts = '';
  for (let i = 0; i < (o.daisies ?? Math.round(w / 50)); i++) {
    const x = 10 + r() * (w - 20);
    const yy = top + 14 + r() * (h - top - 18);
    const q = 2.4 + ((yy - top) / Math.max(1, h - top)) * 2.6;
    petals += dot(x, yy, q);
    hearts += dot(x, yy, q * 0.42);
  }
  if (petals) s += path(petals, night ? '#D9DEFA' : '#FFFFFF', { opacity: 0.95 }) + path(hearts, night ? '#E9D88C' : '#FFD25C');
  return s;
}

/** A sandy gravel path as a polygon (scene points), with a soft edge line and a few pebbles. */
export function gravelPath(pts: Pt[], o: { mode?: Mode; seed?: number; pebbles?: number } = {}): string {
  const night = o.mode === 'night';
  const fill = night ? '#A8A6D6' : E.gravel;
  const ln = night ? '#7C79B8' : E.gravelLine;
  const d = `M${pts.map(([x, y]) => `${n(x)} ${n(y)}`).join('L')}Z`;
  let s = path(d, fill, { ...stroke(ln, 3), 'stroke-opacity': 0.7 });
  const r = rng(o.seed ?? 3);
  const xs = pts.map((p) => p[0]);
  const ys = pts.map((p) => p[1]);
  const bx = Math.min(...xs);
  const by = Math.min(...ys);
  const bw = Math.max(...xs) - bx;
  const bh = Math.max(...ys) - by;
  let dots = '';
  for (let i = 0; i < (o.pebbles ?? 14); i++) {
    const x = bx + r() * bw;
    const y = by + r() * bh;
    if (!inPoly(x, y, pts)) continue;
    dots += dot(x, y, 1.6 + ((y - by) / Math.max(1, bh)) * 2);
  }
  if (dots) s += path(dots, ln, { opacity: 0.45 });
  return s;
}

function inPoly(x: number, y: number, pts: Pt[]): boolean {
  let inside = false;
  for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
    const [xi, yi] = pts[i];
    const [xj, yj] = pts[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}

/** A neatly clipped, boxy park tree on (x, base), h tall (canopy ≈ 0.62 h), w wide. */
export function boxTree(
  x: number,
  base: number,
  h: number,
  o: {
    w?: number;
    fill?: string;
    mode?: Mode;
    blossom?: string | false;
    seed?: number;
  } = {},
): string {
  const night = o.mode === 'night';
  const fill = o.fill ?? (night ? '#7FA3C4' : E.leaf);
  const fl = darken(fill, 0.36);
  const w = o.w ?? h * 0.62;
  const ch = h * 0.64;
  const trunk = night ? '#8A84B8' : T.woodDeep;
  let s = tshadow(x, base, w * 0.46, Math.max(2, h * 0.035));
  s += path(`M${n(x - h * 0.035)} ${n(base)}L${n(x - h * 0.025)} ${n(base - h + ch * 0.6)}H${n(x + h * 0.025)}L${n(x + h * 0.035)} ${n(base)}Z`, trunk, stroke(darken(trunk, 0.4), Math.max(1.6, h * 0.022)));
  s += rect(x - w / 2, base - h, w, ch, Math.min(w, ch) * 0.3, fill, stroke(fl, Math.max(2, h * 0.026)));
  s += rect(x - w / 2 + w * 0.08, base - h + ch * 0.62, w * 0.84, ch * 0.3, ch * 0.12, darken(fill, 0.08), { opacity: 0.5 });
  s += path(`M${n(x - w * 0.36)} ${n(base - h + ch * 0.22)}Q${n(x - w * 0.3)} ${n(base - h + ch * 0.1)} ${n(x - w * 0.12)} ${n(base - h + ch * 0.1)}`, 'none', {
    ...stroke('#FFFFFF', Math.max(2, h * 0.03)),
    opacity: night ? 0.2 : 0.45,
  });
  if (o.blossom) {
    const r = rng(o.seed ?? Math.round(x));
    let d = '';
    for (let i = 0; i < 7; i++) d += dot(x - w * 0.4 + r() * w * 0.8, base - h + ch * (0.15 + r() * 0.6), Math.max(1.6, h * 0.028));
    s += path(d, o.blossom, stroke(darken(o.blossom, 0.3), 1));
  }
  return s;
}

/** A receding row of boxy trees from the near tree (x0, base0, h0) to the far one (x1, base1, h1). Drawn far first. */
export function treeAlley(x0: number, base0: number, h0: number, x1: number, base1: number, h1: number, count: number, o: { mode?: Mode; fill?: string; blossom?: string | false } = {}): string {
  let s = '';
  for (let i = count - 1; i >= 0; i--) {
    const t = count === 1 ? 0 : i / (count - 1);
    const e = 1 - (1 - t) ** 1.6;
    s += boxTree(x0 + (x1 - x0) * e, base0 + (base1 - base0) * e, h0 + (h1 - h0) * e, { mode: o.mode, fill: o.fill, blossom: o.blossom, seed: i + 3 });
  }
  return s;
}

/* ------------------------------------------------------------------ the tower */

/** Local profile of the tower (ground at 0, right-hand curves; the left side mirrors). */
const A_OUT: Curve = [
  [124, 0],
  [100, -48],
  [94, -112],
];
const A_IN: Curve = [
  [80, 0],
  [76, -84],
  [0, -90],
];
const B_OUT: Curve = [
  [86, -134],
  [66, -184],
  [56, -238],
];
const B_IN: Curve = [
  [48, -134],
  [40, -200],
  [0, -206],
];
const C_OUT: Curve = [
  [44, -254],
  [20, -330],
  [15, -410],
];

/** Height of the tower to the antenna tip at s = 1. */
export const TOWER_H = 486;

/** Half-width of the tower's silhouette at local height y (0 … -486). */
export function towerHalfWidth(y: number): number {
  if (y > -112) return xAtY(A_OUT, Math.min(0, y));
  if (y > -134) return 106;
  if (y > -238) return xAtY(B_OUT, y);
  if (y > -254) return 66;
  if (y > -410) return xAtY(C_OUT, y);
  if (y > -420) return 20;
  if (y > -448) return 13;
  return 2;
}

export type TowerPart = 'top' | 'cupola' | 'deck3' | 'upper' | 'deck2' | 'middle' | 'deck1' | 'arch';

/** Scene point of a part of a tower drawn with eiffelTower(x, base, s). */
export function towerPoint(x: number, base: number, s: number, part: TowerPart): Pt {
  const y = {
    top: -484,
    cupola: -436,
    deck3: -415,
    upper: -330,
    deck2: -246,
    middle: -186,
    deck1: -123,
    arch: -46,
  }[part];
  return [x, base + y * s];
}

export interface TowerOpts {
  /** Iron colour by day (default the caramel gradient). */
  color?: string;
  /** Golden night lights: glowing iron, dotted bulbs along the edges and a halo. */
  lit?: boolean;
  /** Sparkles twinkling over the tower (seeded). Default 0 by day, 16 when lit. */
  twinkles?: number;
  sparkleColor?: string;
  /** Two searchlight beams from the top (night). */
  beams?: boolean;
  /** Colour of the little light on the antenna tip, or false. */
  topLight?: string | false;
  /** Bulb colour along the edges when lit. */
  bulbs?: string;
  /** Draw a flat far-away silhouette in this colour instead (no outlines). */
  flat?: string;
  seed?: number;
}

/**
 * The iron lattice tower standing on (x, base): four splayed legs with a big arch, a scalloped
 * first deck, a second deck, the long slender top with a little cupola and antenna.
 * ≈ 264 wide × 486 tall at s = 1. See `towerPoint()` for anchors.
 */
export function eiffelTower(x: number, base: number, s: number, o: TowerOpts = {}): string {
  const secA = 'M-124 0Q-100 -48 -94 -112H94Q100 -48 124 0H80Q76 -84 0 -90Q-76 -84 -80 0Z';
  const secB = 'M-86 -134Q-66 -184 -56 -238H56Q66 -184 86 -134H48Q40 -200 0 -206Q-40 -200 -48 -134Z';
  const secC = 'M-44 -254Q-20 -330 -15 -410H15Q20 -330 44 -254Z';
  const decks = 'M-108 -134H108V-112H-108ZM-68 -254H68V-238H-68ZM-21 -420H21V-410H-21Z';
  const cup = 'M-13 -420V-430Q-13 -446 0 -448Q13 -446 13 -430V-420Z';
  if (o.flat) {
    const fl = o.flat;
    let a = path(secA + secB + secC + decks + cup, fl) + path('M0 -446V-484', 'none', stroke(fl, 3));
    a += path(lattice(), 'none', {
      ...stroke(lighten(fl, 0.25), 2.4),
      opacity: 0.7,
    });
    return place(a, x, base, s);
  }
  const lit = !!o.lit;
  const fill = lit ? url('etTowerLit') : (o.color ?? url('etTower'));
  const tone = lit ? E.lit : (o.color ?? E.iron);
  const ln = lit ? E.litLine : o.color ? darken(o.color, 0.42) : E.ironLine;
  const deep = lit ? '#EFA94F' : darken(tone, 0.14);
  const deckFill = lit ? '#FFE7A6' : lighten(tone, 0.28);
  let a = '';
  if (lit) {
    a += circle(0, -250, 300, url('etGlow'), { opacity: 0.55 });
    a += softGlow(0, -120, 150, '#FFF0B0', 0.8) + softGlow(0, -330, 90, '#FFF0B0', 0.8);
  }
  if (o.beams) {
    a += path('M-6 -452L-330 -760L-250 -790Z', url('etBeam'), { opacity: 0.8 }) + path('M6 -452L330 -760L250 -790Z', url('etBeam'), { opacity: 0.8 });
  }
  // stone feet
  a += rect(-132, -12, 58, 14, 5, lit ? '#E8DCF2' : E.stoneMid, stroke(lit ? '#A99AC8' : E.stoneLine, 3)) + rect(74, -12, 58, 14, 5, lit ? '#E8DCF2' : E.stoneMid, stroke(lit ? '#A99AC8' : E.stoneLine, 3));
  // the three lattice sections
  a += path(secA, fill, stroke(ln, 4)) + path(secB, fill, stroke(ln, 4)) + path(secC, fill, stroke(ln, 4));
  // shaded right edges + highlights on the left (light from the upper left)
  a += path('M124 0Q100 -48 94 -112H80Q86 -48 108 0ZM86 -134Q66 -184 56 -238H46Q56 -184 74 -134ZM44 -254Q20 -330 15 -410H8Q12 -330 32 -254Z', deep, { opacity: 0.55 });
  a += path(lattice(), 'none', { ...stroke(deep, 2.4), opacity: 0.95 });
  a += path('M-112 -8Q-94 -52 -89 -100M-78 -140Q-62 -184 -52 -228M-38 -262Q-18 -330 -13 -400', 'none', { ...stroke('#FFFFFF', 3.2), opacity: lit ? 0.6 : 0.5 });
  // decks: scalloped arches under the first deck, railings on top
  let sc = 'M-100 -112';
  for (let i = 0; i < 8; i++) sc += 'a12.5 10 0 0 0 25 0';
  a += path(sc + 'Z', deckFill, stroke(ln, 2.8));
  a += path(decks, deckFill, stroke(ln, 3.2));
  let rail = 'M-104 -146H104M-64 -264H64M-19 -426H19';
  for (let i = 0; i <= 16; i++) rail += `M${n(-104 + 13 * i)} -146V-134`;
  for (let i = 0; i <= 8; i++) rail += `M${n(-64 + 16 * i)} -264V-254`;
  a += path(rail, 'none', stroke(ln, 2.4));
  a += path('M-98 -128H-20M-62 -249H-10', 'none', {
    ...stroke('#FFFFFF', 2.6),
    opacity: 0.55,
  });
  // cupola + antenna
  a += path('M0 -446V-482', 'none', stroke(ln, 5)) + path('M0 -446V-482', 'none', stroke(tone, 2.2));
  a += path(cup, deckFill, stroke(ln, 3)) + rect(-5, -437, 10, 9, 3, lit ? '#FFF6C8' : E.glass, stroke(ln, 1.8));
  if (o.topLight !== false) {
    const tl = o.topLight ?? (lit ? '#FFF3B0' : E.brights[0]);
    if (lit) a += softGlow(0, -484, 22, '#FFF3B0', 1.3);
    a += circle(0, -485, 4.4, tl, stroke(darken(tl, 0.34), 1.8));
  }
  if (lit) {
    // bulbs along the edges and decks (one dotted line each)
    const bulbs = o.bulbs ?? '#FFF8D8';
    const edge = 'M-124 -2Q-100 -48 -94 -110M124 -2Q100 -48 94 -110M-86 -136Q-66 -184 -56 -236M86 -136Q66 -184 56 -236M-44 -256Q-20 -330 -15 -408M44 -256Q20 -330 15 -408M-104 -146H104M-64 -264H64M-80 -2Q-76 -84 0 -90Q76 -84 80 -2';
    a += path(edge, 'none', {
      stroke: bulbs,
      'stroke-width': 5,
      'stroke-linecap': 'round',
      'stroke-dasharray': '0 10',
    });
    // lit windows along the decks
    a += path('M-94 -123H94M-56 -246H56', 'none', {
      stroke: '#FFFBE6',
      'stroke-width': 6,
      'stroke-dasharray': '5 7',
    });
  }
  const tw = o.twinkles ?? (lit ? 16 : 0);
  if (tw > 0) {
    const r = rng(o.seed ?? 7);
    const col = o.sparkleColor ?? '#FFFFFF';
    for (let i = 0; i < tw; i++) {
      const yy = -20 - r() * 430;
      const hw = towerHalfWidth(yy);
      const xx = (r() * 2 - 1) * hw * 0.92;
      a += sparkle(xx, yy, 5 + r() * 6, i % 3 === 0 ? '#FFF3B0' : col);
    }
  }
  return place(a, x, base, s);
}

/** The lattice cross-bracing inside the tower's sections (path data). */
function lattice(): string {
  let d = '';
  const zig = (rows: Array<[number, number, number]>): void => {
    let d1 = '';
    let d2 = '';
    rows.forEach(([y, xa, xb], i) => {
      d1 += `${i ? 'L' : 'M'}${n(i % 2 ? xb : xa)} ${n(y)}`;
      d2 += `${i ? 'L' : 'M'}${n(i % 2 ? xa : xb)} ${n(y)}`;
    });
    d += d1 + d2;
  };
  for (const side of [-1, 1]) {
    // base legs (between the outer edge and the big arch)
    zig(
      range(7).map((i) => {
        const y = -8 - i * 12.6;
        return [y, side * (xAtY(A_OUT, y) - 5), side * (xAtY(A_IN, y) + 4)];
      }),
    );
    // middle legs
    zig(
      range(6).map((i) => {
        const y = -140 - i * 11;
        return [y, side * (xAtY(B_OUT, y) - 4), side * (xAtY(B_IN, y) + 3)];
      }),
    );
  }
  // bands above the arches (cross-bracing running sideways)
  const band = (x0: number, x1: number, y0: number, y1: number, k: number): void => {
    let d1 = '';
    let d2 = '';
    for (let i = 0; i <= k; i++) {
      const x = x0 + ((x1 - x0) * i) / k;
      d1 += `${i ? 'L' : 'M'}${n(x)} ${n(i % 2 ? y1 : y0)}`;
      d2 += `${i ? 'L' : 'M'}${n(x)} ${n(i % 2 ? y0 : y1)}`;
    }
    d += d1 + d2;
  };
  band(-88, 88, -96, -108, 12);
  band(-54, 54, -212, -232, 6);
  // the long top section
  zig(
    range(11).map((i) => {
      const y = -260 - i * 14.4;
      const hw = xAtY(C_OUT, y) - 4;
      return [y, -hw, hw];
    }),
  );
  d += 'M0 -258V-404';
  return d;
}

/* ------------------------------------------------------------------ stone houses & the café */

export type GroundFloor = 'door' | 'shop' | 'cafe';

export interface HouseOpts {
  /** Wall width (default 160). */
  w?: number;
  /** Upper floors (1–3, default 2). */
  floors?: number;
  /** Windows per floor (2–4, default 3). */
  cols?: number;
  wall?: string;
  roof?: string;
  /** Lit windows (night). */
  lit?: boolean;
  /** Ground floor: a big door, a shop window or a café with a striped awning (default 'door'). */
  ground?: GroundFloor;
  /** Awning stripe colours for shop/café. */
  awning?: [string, string];
  /** Number of awning stripes (default 10). */
  stripes?: number;
  /** Flower colours along the first-floor balcony, or false. */
  flowers?: string[] | false;
  /** Chimney pots (0–3, default 2). */
  chimneys?: number;
  /** Door colour. */
  door?: string;
  mode?: Mode;
}

/** Scene centres of a parisHouse's upper windows (top floor first), for counting badges. */
export function houseWindows(x: number, base: number, s: number, o: HouseOpts = {}): Pt[] {
  const w = o.w ?? 160;
  const floors = Math.max(1, Math.min(3, o.floors ?? 2));
  const cols = Math.max(2, Math.min(4, o.cols ?? 3));
  const out: Pt[] = [];
  for (let f = floors - 1; f >= 0; f--) for (let c = 0; c < cols; c++) out.push([x + (-w / 2 + (w * (c + 0.5)) / cols) * s, base + (-70 - 54 * f - 26) * s]);
  return out;
}

/**
 * A cream stone town house on (x, base): a ground floor (door, shop or café), 1–3 upper floors of
 * tall windows with iron balconies, a cornice and a blue-grey mansard roof with dormers and
 * chimney pots. ≈ w wide × (70 + 54·floors + 60) tall at s = 1.
 */
export function parisHouse(x: number, base: number, s: number, o: HouseOpts = {}): string {
  const w = o.w ?? 160;
  const hw = w / 2;
  const floors = Math.max(1, Math.min(3, o.floors ?? 2));
  const cols = Math.max(2, Math.min(4, o.cols ?? 3));
  const night = o.mode === 'night';
  const wall = o.wall ?? (night ? '#C9C2EC' : E.stone);
  const wfill = o.wall ?? (night ? wall : url('etStone'));
  const wl = night ? '#8C84C2' : o.wall ? darken(o.wall, 0.32) : E.stoneLine;
  const roof = o.roof ?? (night ? '#7E89C8' : E.zinc);
  const rfill = o.roof ?? (night ? roof : url('etZinc'));
  const rl = darken(roof, 0.36);
  const lit = !!o.lit;
  const glass = lit ? url('etLit') : night ? '#9AA6DE' : url('etGlass');
  const top = -70 - 54 * floors;
  let a = tshadow(0, 0, hw + 8, 7);
  // mansard roof + chimneys + dormers
  const chim = Math.max(0, Math.min(3, o.chimneys ?? 2));
  for (let i = 0; i < chim; i++) {
    const cx = -hw + 22 + ((w - 44) * (i + 0.5)) / chim + (i % 2 ? 10 : -6);
    a += rect(cx - 10, top - 60, 20, 24, 3, '#F2C2A8', stroke(darken('#F2C2A8', 0.36), 2.6));
    a += rect(cx - 13, top - 64, 26, 7, 3, '#F7D6C4', stroke(darken('#F2C2A8', 0.36), 2.4));
    a += path(`M${n(cx - 5)} ${top - 65}V${top - 69}M${n(cx + 5)} ${top - 65}V${top - 69}`, 'none', stroke('#E59A86', 6.5));
  }
  a += path(`M${-hw - 4} ${top}L${-hw + 12} ${top - 46}H${hw - 12}L${hw + 4} ${top}Z`, rfill, stroke(rl, 3.4));
  a += path(`M${-hw + 14} ${top - 40}H${hw - 22}`, 'none', {
    ...stroke('#FFFFFF', 3),
    opacity: 0.5,
  });
  for (let c = 0; c < cols; c++) {
    const dx = -hw + (w * (c + 0.5)) / cols;
    a += path(`M${n(dx - 10)} ${top - 4}V${top - 24}Q${n(dx)} ${top - 38} ${n(dx + 10)} ${top - 24}V${top - 4}Z`, wall, stroke(wl, 2.6));
    a += path(`M${n(dx - 6)} ${top - 6}V${top - 22}Q${n(dx)} ${top - 30} ${n(dx + 6)} ${top - 22}V${top - 6}Z`, glass, stroke(wl, 1.8));
  }
  // walls + cornice
  a += rect(-hw, top, w, -top, 0, wfill, stroke(wl, 3.4));
  a += rect(-hw - 6, top - 2, w + 12, 9, 3, lighten(wall, 0.3), stroke(wl, 2.8));
  a += path(`M${-hw + 6} ${top + 12}V-12`, 'none', {
    ...stroke('#FFFFFF', 4),
    opacity: 0.45,
  });
  // upper floors: tall windows with balconies (a long balcony on the first floor)
  let rails = '';
  let posts = '';
  for (let f = 0; f < floors; f++) {
    const fy = -70 - 54 * f;
    if (f > 0)
      a += path(`M${-hw} ${fy + 2}H${hw}`, 'none', {
        ...stroke(wl, 2),
        opacity: 0.45,
      });
    for (let c = 0; c < cols; c++) {
      const cx = -hw + (w * (c + 0.5)) / cols;
      a += path(`M${n(cx - 11)} ${fy - 8}V${fy - 36}Q${n(cx)} ${fy - 46} ${n(cx + 11)} ${fy - 36}V${fy - 8}Z`, glass, stroke(wl, 2.4));
      a += path(`M${n(cx)} ${fy - 8}V${fy - 42}M${n(cx - 11)} ${fy - 26}H${n(cx + 11)}`, 'none', { ...stroke(lit ? '#E9B862' : '#FFFFFF', 2), opacity: 0.9 });
      if (f !== 0) {
        rails += `M${n(cx - 14)} ${fy - 8}H${n(cx + 14)}M${n(cx - 14)} ${fy - 18}H${n(cx + 14)}`;
        for (let k = 0; k <= 4; k++) posts += `M${n(cx - 14 + 7 * k)} ${fy - 8}V${fy - 18}`;
      }
    }
    if (f === 0) {
      rails += `M${-hw + 4} ${fy - 6}H${hw - 4}M${-hw + 4} ${fy - 18}H${hw - 4}`;
      for (let xx = -hw + 4; xx <= hw - 4; xx += 7) posts += `M${n(xx)} ${fy - 6}V${fy - 18}`;
      a += rect(-hw + 2, fy - 7, w - 4, 6, 2, lighten(wall, 0.2), stroke(wl, 2));
    }
  }
  if (o.flowers) {
    let d = '';
    const cols2 = o.flowers;
    const fy = -70;
    const k = Math.round(w / 16);
    const pots: string[] = cols2.map(() => '');
    for (let i = 0; i < k; i++) pots[i % cols2.length] += dot(-hw + 10 + ((w - 20) * i) / (k - 1), fy - 22 - (i % 2) * 3, 4.4);
    d = pots.map((pd, i) => (pd ? path(pd, cols2[i], stroke(darken(cols2[i], 0.3), 1.6)) : '')).join('');
    a += path(`M${-hw + 6} ${fy - 19}H${hw - 6}`, 'none', stroke(E.leafLine, 6)) + path(`M${-hw + 6} ${fy - 19}H${hw - 6}`, 'none', stroke(E.leaf, 3.4)) + d;
  }
  a += path(posts, 'none', stroke(E.rail, 1.8)) + path(rails, 'none', stroke(E.rail, 2.6));
  // ground floor
  const ground = o.ground ?? 'door';
  a += path(`M${-hw} -46H${hw}M${-hw} -24H${hw}`, 'none', {
    ...stroke(wl, 1.8),
    opacity: 0.4,
  });
  const doorC = o.door ?? E.brights[2];
  if (ground === 'door') {
    a += path(`M-16 0V-40Q-16 -56 0 -56Q16 -56 16 -40V0Z`, doorC, stroke(darken(doorC, 0.36), 3)) + path('M0 -54V0', 'none', stroke(darken(doorC, 0.36), 2)) + circle(-5, -24, 2, E.gold) + circle(5, -24, 2, E.gold);
    for (const sx of [-1, 1]) a += path(`M${sx * hw * 0.55 - 12} -14V-44Q${sx * hw * 0.55} -54 ${sx * hw * 0.55 + 12} -44V-14Z`, glass, stroke(wl, 2.4));
  } else {
    const [aA, aB] = o.awning ?? [E.brights[0], '#FFFFFF'];
    // big windows + door
    a += rect(-hw + 8, -54, w * 0.62 - 12, 50, 5, lit ? url('etLit') : glass, stroke(wl, 2.8));
    a += path(`M${n(-hw + 8 + (w * 0.62 - 12) / 2)} -54V-4`, 'none', stroke(lit ? '#E9B862' : '#FFFFFF', 2.4));
    const dx = hw - w * 0.19;
    a += path(`M${n(dx - 14)} 0V-44Q${n(dx)} -56 ${n(dx + 14)} -44V0Z`, doorC, stroke(darken(doorC, 0.36), 3)) + rect(dx - 8, -40, 16, 18, 4, lit ? url('etLit') : glass, stroke(darken(doorC, 0.36), 1.8)) + circle(dx + 8, -18, 2, E.gold);
    // striped scalloped awning
    const k = Math.max(6, Math.min(14, o.stripes ?? 10));
    const yT = -70;
    const yB = -50;
    let sa = '';
    let sb = '';
    for (let i = 0; i < k; i++) {
      const t0 = i / k;
      const t1 = (i + 1) / k;
      const tx0 = -hw + 2 + (w - 4) * t0;
      const tx1 = -hw + 2 + (w - 4) * t1;
      const bx0 = -hw - 10 + (w + 20) * t0;
      const bx1 = -hw - 10 + (w + 20) * t1;
      const seg = `M${n(tx0)} ${yT}L${n(tx1)} ${yT}L${n(bx1)} ${yB}A${n((bx1 - bx0) / 2)} ${n((bx1 - bx0) / 2)} 0 0 1 ${n(bx0)} ${yB}Z`;
      if (i % 2) sb += seg;
      else sa += seg;
    }
    a += path(sa, aA) + path(sb, aB) + path(sa + sb, 'none', stroke(lineOf(aA, 0.34), 2.4));
    a += path(`M${-hw + 8} ${yT + 5}H${n(hw * 0.4)}`, 'none', {
      ...stroke('#FFFFFF', 2.6),
      opacity: 0.5,
    });
    if (ground === 'cafe' && lit) a += softGlow(-hw + w * 0.31, -30, 60, '#FFF0B0', 0.8);
  }
  return place(a, x, base, s);
}

/** A little A-frame chalk board standing on (x, base) with drawn icons (cup, croissant, heart): no words. ≈ 50 wide × 74 tall at s = 1. */
export function chalkBoard(
  x: number,
  base: number,
  s: number,
  o: {
    icons?: Array<'cup' | 'croissant' | 'heart' | 'cake' | 'star'>;
    frame?: string;
  } = {},
): string {
  const fr = o.frame ?? E.wood;
  const fl = darken(fr, 0.4);
  let a = tshadow(0, 0, 30, 4);
  a += path('M-22 0L-14 -74M22 0L14 -74', 'none', stroke(fl, 5)) + path('M-22 0L-14 -74M22 0L14 -74', 'none', stroke(fr, 2.4));
  a += rect(-22, -72, 44, 56, 5, '#5F6A8E', stroke(fl, 3)) + rect(-22, -72, 44, 56, 5, 'none', stroke(fr, 1.6));
  const icons = o.icons ?? ['cup', 'croissant', 'heart'];
  icons.slice(0, 3).forEach((ic, i) => {
    const iy = -60 + i * 16;
    const c = '#FFFFFF';
    const st = { ...stroke(c, 2), opacity: 0.9 };
    if (ic === 'cup') a += path(`M-10 ${iy - 4}H2V${iy + 1}Q2 ${iy + 5} -4 ${iy + 5}Q-10 ${iy + 5} -10 ${iy + 1}ZM2 ${iy - 2}Q7 ${iy - 2} 6 ${iy + 2}`, 'none', st);
    else if (ic === 'croissant') a += path(`M-10 ${iy + 3}Q-6 ${iy - 6} 0 ${iy - 5}Q6 ${iy - 6} 10 ${iy + 3}M-4 ${iy - 4}L-3 ${iy + 1}M4 ${iy - 4}L3 ${iy + 1}`, 'none', st);
    else if (ic === 'heart') a += heart(0, iy, 6, '#FFB8D6');
    else if (ic === 'cake') a += path(`M-8 ${iy + 4}V${iy - 2}H8V${iy + 4}ZM-8 ${iy}H8M0 ${iy - 2}V${iy - 7}`, 'none', st);
    else a += star(0, iy, 6, '#FFE38A');
    a += path(`M6 ${iy}H14`, 'none', {
      ...stroke('#FFFFFF', 2),
      opacity: 0.5,
      'stroke-dasharray': '2 3',
    });
  });
  return place(a, x, base, s);
}

/* ------------------------------------------------------------------ park & picnic */

export type BlanketPattern = 'check' | 'stripes' | 'dots';

/**
 * A picnic blanket lying on the grass, centred on (cx, cy): w wide at the front edge, h deep,
 * narrower at the back (perspective). Gingham checks, stripes or dots in colours[0] on colours[1].
 */
export function picnicBlanket(
  cx: number,
  cy: number,
  w: number,
  h: number,
  o: {
    colors?: [string, string];
    pattern?: BlanketPattern;
    taper?: number;
    fringe?: boolean;
  } = {},
): string {
  const [ca, cb] = o.colors ?? [E.brights[0], '#FFFFFF'];
  const ln = lineOf(ca, 0.3);
  const tp = o.taper ?? 0.16;
  const yT = cy - h / 2;
  const yB = cy + h / 2;
  const pt = (u: number, v: number): Pt => {
    const half = (w / 2) * (1 - tp * (1 - v));
    return [cx + (u * 2 - 1) * half, yT + (yB - yT) * v];
  };
  const quad = (u0: number, v0: number, u1: number, v1: number): string => {
    const ps = [pt(u0, v0), pt(u1, v0), pt(u1, v1), pt(u0, v1)];
    return `M${ps.map(([x, y]) => `${n(x)} ${n(y)}`).join('L')}Z`;
  };
  const outline = quad(0, 0, 1, 1);
  let s = path(outline, P.ink, { opacity: 0.1, transform: 'translate(4 7)' });
  s += path(outline, cb);
  const pat = o.pattern ?? 'check';
  if (pat === 'check') {
    let dv = '';
    let dh = '';
    for (let i = 0; i < 9; i += 2) dv += quad(i / 9, 0, (i + 1) / 9, 1);
    for (let j = 0; j < 5; j += 2) dh += quad(0, j / 5, 1, (j + 1) / 5);
    s += path(dv, ca, { opacity: 0.5 }) + path(dh, ca, { opacity: 0.5 });
  } else if (pat === 'stripes') {
    let dv = '';
    for (let i = 0; i < 9; i += 2) dv += quad(i / 9, 0, (i + 1) / 9, 1);
    s += path(dv, ca, { opacity: 0.85 });
  } else {
    let dd = '';
    for (let j = 0; j < 4; j++)
      for (let i = 0; i < 7; i++) {
        const [x, y] = pt((i + 0.5 + (j % 2 ? 0.5 : 0)) / 7.5, (j + 0.5) / 4);
        dd += dot(x, y, 3.2 + j * 0.8);
      }
    s += path(dd, ca, { opacity: 0.9 });
  }
  s += path(outline, 'none', stroke(ln, 3.2));
  const [lx, ly] = pt(0.04, 0.12);
  const [rx, ry] = pt(0.5, 0.12);
  s += path(`M${n(lx)} ${n(ly)}L${n(rx)} ${n(ry)}`, 'none', {
    ...stroke('#FFFFFF', 3),
    opacity: 0.55,
  });
  if (o.fringe !== false) {
    let fd = '';
    for (let i = 0; i <= 16; i++) {
      const [fx, fy] = pt(i / 16, 1);
      fd += `M${n(fx)} ${n(fy + 1)}l0 7`;
    }
    s += path(fd, 'none', stroke(ln, 2.4));
  }
  return s;
}

/** One macaron (side view) centred on (x, y), radius r (≈ 2r wide × 1.4r tall). */
export function macaron(x: number, y: number, r: number, color: string = E.macarons[0], filling = '#FFF8EE'): string {
  const ln = darken(color, 0.34);
  const sw = Math.max(1.4, r * 0.14);
  return (
    rect(x - r, y + r * 0.08, r * 2, r * 0.62, r * 0.3, color, stroke(ln, sw)) +
    rect(x - r * 0.9, y - r * 0.16, r * 1.8, r * 0.34, r * 0.16, filling, stroke(lineOf(filling, 0.3), sw * 0.8)) +
    rect(x - r, y - r * 0.72, r * 2, r * 0.62, r * 0.3, color, stroke(ln, sw)) +
    ellipse(x - r * 0.42, y - r * 0.52, r * 0.3, r * 0.12, '#FFFFFF', {
      opacity: 0.6,
    })
  );
}

const STAND_SLOTS: Pt[] = [
  [-26, -26],
  [0, -26],
  [26, -26],
  [-13, -46],
  [13, -46],
  [0, -66],
];

/** Scene centres of the macarons on a macaronStand (for counting badges). */
export function macaronStandPoints(x: number, base: number, s: number, count: number): Pt[] {
  return STAND_SLOTS.slice(0, Math.max(0, Math.min(6, count))).map(([mx, my]) => [x + mx * s, base + my * s]);
}

/** A little glass cake stand on (x, base) piled with up to 6 macarons (pyramid). ≈ 90 wide × 90 tall at s = 1. */
export function macaronStand(x: number, base: number, s: number, o: { count?: number; colors?: string[] } = {}): string {
  const cols = o.colors ?? E.macarons;
  const k = Math.max(0, Math.min(6, o.count ?? 6));
  let a = tshadow(0, 0, 34, 5);
  a += path('M-14 0H14L8 -8H-8Z', '#FFFFFF', stroke('#B9AED8', 2.4)) + rect(-4, -14, 8, 8, 2, '#FFFFFF', stroke('#B9AED8', 2));
  a += ellipse(0, -15, 44, 7, '#FFFFFF', stroke('#B9AED8', 2.6)) + path('M-34 -16H10', 'none', { ...stroke('#E6E0F6', 2.4) });
  STAND_SLOTS.slice(0, k).forEach(([mx, my], i) => (a += macaron(mx, my, 12.5, cols[i % cols.length])));
  return place(a, x, base, s);
}

/** A teapot standing on (x, base). ≈ 60 wide × 50 tall at s = 1. */
export function teapot(x: number, base: number, s: number, o: { color?: string; dots?: string | false; steam?: boolean } = {}): string {
  const c = o.color ?? '#A9DDFF';
  const ln = darken(c, 0.36);
  let a = tshadow(0, 0, 30, 4);
  a += path('M22 -26Q36 -34 36 -44', 'none', stroke(ln, 8)) + path('M22 -26Q36 -34 36 -44', 'none', stroke(c, 4));
  a += path('M-22 -30Q-36 -30 -34 -16Q-32 -8 -20 -12', 'none', stroke(ln, 3.4));
  a += path('M-24 -4C-30 -22 -20 -40 0 -40C20 -40 30 -22 24 -4Q0 2 -24 -4Z', c, stroke(ln, 3));
  a += ellipse(0, -40, 15, 4.4, lighten(c, 0.3), stroke(ln, 2.4)) + circle(0, -47, 4.4, E.gold, stroke(E.goldDeep, 1.8));
  if (o.dots !== false) {
    const dc = o.dots ?? '#FFFFFF';
    a += path(dot(-12, -22, 3) + dot(0, -16, 3) + dot(12, -22, 3) + dot(-4, -30, 2.6) + dot(10, -9, 2.6) + dot(-14, -10, 2.6), dc);
  }
  a += shine(-12, -30, 5, 2.6, -30, 0.6);
  if (o.steam)
    a += path('M30 -52q-4 -6 0 -12t0 -12', 'none', {
      ...stroke('#FFFFFF', 3),
      opacity: 0.85,
    });
  return place(a, x, base, s);
}

/** One party balloon: the balloon centred on (x, y), radius r, string down to (sx, sy). */
export function partyBalloon(x: number, y: number, r: number, color: string, sx = x, sy = y + r * 3): string {
  const ln = darken(color, 0.34);
  let s = path(`M${n(x)} ${n(y + r * 1.18)}Q${n((x + sx) / 2 + r * 0.4)} ${n((y + sy) / 2)} ${n(sx)} ${n(sy)}`, 'none', stroke('#8E7BB8', 1.6));
  s += path(
    `M${n(x)} ${n(y - r * 1.15)}C${n(x + r * 1.2)} ${n(y - r * 1.15)} ${n(x + r * 1.15)} ${n(y + r * 0.6)} ${n(x)} ${n(y + r * 1.08)}C${n(x - r * 1.15)} ${n(y + r * 0.6)} ${n(x - r * 1.2)} ${n(y - r * 1.15)} ${n(x)} ${n(y - r * 1.15)}Z`,
    color,
    stroke(ln, 2.6),
  );
  s += path(`M${n(x - r * 0.2)} ${n(y + r * 1.25)}L${n(x)} ${n(y + r * 1.05)}L${n(x + r * 0.2)} ${n(y + r * 1.25)}Z`, color, stroke(ln, 1.8));
  s += ellipse(x - r * 0.38, y - r * 0.45, r * 0.2, r * 0.36, '#FFFFFF', {
    opacity: 0.65,
    transform: `rotate(20 ${n(x - r * 0.38)} ${n(y - r * 0.45)})`,
  });
  return s;
}

/** Scene centres of the balloons in a balloonBunch (same options), for counting badges and hit areas. */
export function balloonBunchPoints(x: number, y: number, count: number, o: { len?: number; spread?: number; seed?: number } = {}): Pt[] {
  const len = o.len ?? 110;
  const spread = o.spread ?? 1;
  const r = rng(o.seed ?? 5);
  return range(count).map((i) => {
    const t = count === 1 ? 0.5 : i / (count - 1);
    const ang = ((-52 + 104 * t) * spread * Math.PI) / 180;
    const l = len * (0.82 + r() * 0.22) * (i % 2 ? 0.86 : 1);
    return [x + Math.sin(ang) * l, y - Math.cos(ang) * l] as Pt;
  });
}

/** A bunch of party balloons whose strings meet at (x, y) (a knot, or a paw holding them). Colours give the count. */
export function balloonBunch(
  x: number,
  y: number,
  colors: string[],
  o: {
    len?: number;
    spread?: number;
    seed?: number;
    r?: number;
    bow?: string | false;
  } = {},
): string {
  const pts = balloonBunchPoints(x, y, colors.length, o);
  const rr = o.r ?? 19;
  let s = '';
  // far ones first so the strings tuck neatly behind
  const order = range(colors.length).sort((a, b) => pts[a][1] - pts[b][1]);
  for (const i of order) s += partyBalloon(pts[i][0], pts[i][1], rr, colors[i], x, y);
  if (o.bow !== false) {
    const bc = o.bow ?? E.brights[3];
    s += path(`M${n(x)} ${n(y)}l-9 -6v12zM${n(x)} ${n(y)}l9 -6v12z`, bc, stroke(darken(bc, 0.3), 1.6)) + circle(x, y, 3, lighten(bc, 0.2));
  }
  return s;
}

/** A child's kite with a bow tail; the kite's centre at (x, y), string down to (sx, sy). ≈ 60 × 76 at s = 1. */
export function kite(
  x: number,
  y: number,
  s: number,
  o: {
    colors?: [string, string];
    sx?: number;
    sy?: number;
    rot?: number;
    bows?: number;
  } = {},
): string {
  const [ca, cb] = o.colors ?? [E.brights[0], E.brights[1]];
  const ln = darken(ca, 0.34);
  let out = '';
  if (o.sx !== undefined && o.sy !== undefined) out += path(`M${n(x)} ${n(y + 36 * s)}Q${n((x + o.sx) / 2 - 30)} ${n((y + o.sy) / 2 + 20)} ${n(o.sx)} ${n(o.sy)}`, 'none', stroke('#8E7BB8', 1.6));
  let a = path('M0 -40L28 -6L0 38L-28 -6Z', ca, stroke(ln, 3)) + path('M0 -40L28 -6L0 -6ZM0 -6L-28 -6L0 38Z', cb) + path('M0 -40L28 -6L0 38L-28 -6Z', 'none', stroke(ln, 3)) + path('M0 -40V38M-28 -6H28', 'none', stroke(ln, 1.8));
  a += path('M0 38Q-12 52 0 62T0 86', 'none', stroke('#8E7BB8', 1.8));
  for (let i = 0; i < (o.bows ?? 3); i++) {
    const by = 50 + i * 14;
    const bc = i % 2 ? cb : ca;
    a += path(`M0 ${by}l-7 -5v10zM0 ${by}l7 -5v10z`, bc, stroke(darken(bc, 0.3), 1.4));
  }
  a += shine(-10, -14, 5, 2.4, -50, 0.6);
  return out + place(a, x, y, s, false, o.rot ?? -12);
}

/* ------------------------------------------------------------------ river, bridges, boats */

/** A river band from y = top to y = bottom with soft reflections and shimmer lines. */
export function river(
  top: number,
  bottom: number,
  o: {
    w?: number;
    x?: number;
    mode?: Mode;
    seed?: number;
    ripples?: number;
  } = {},
): string {
  const w = o.w ?? 800;
  const x0 = o.x ?? 0;
  const mode = o.mode ?? 'day';
  const night = mode === 'night';
  let s = rect(x0 - 10, top, w + 20, bottom - top + 2, 0, url(night ? 'etRiverNight' : mode === 'sunset' ? 'etRiverSunset' : 'etRiver'));
  s += rect(x0 - 10, top, w + 20, 9, 0, night ? '#8F9BE0' : '#FFFFFF', {
    opacity: 0.45,
  });
  const r = rng(o.seed ?? 11);
  let d = '';
  const count = o.ripples ?? Math.round(w / 40);
  for (let i = 0; i < count; i++) {
    const x = x0 + r() * w;
    const yy = top + 14 + r() * Math.max(6, bottom - top - 22);
    const len = 14 + r() * 26 + ((yy - top) / Math.max(1, bottom - top)) * 18;
    d += `M${n(x)} ${n(yy)}q${n(len / 4)} -4 ${n(len / 2)} 0t${n(len / 2)} 0`;
  }
  s += path(d, 'none', {
    ...stroke(night ? '#B9C2F5' : '#FFFFFF', 3),
    opacity: night ? 0.45 : 0.75,
  });
  return s;
}

/**
 * The near riverbank seen from the quay: a stone parapet whose coping top is at `top`, and a
 * paved walk in front of it down to the bottom of the picture.
 */
export function parapet(top: number, o: { w?: number; h?: number; mode?: Mode; seed?: number } = {}): string {
  const w = o.w ?? 800;
  const h = o.h ?? 600;
  const night = o.mode === 'night';
  const stoneC = night ? '#B3ABDD' : E.stoneMid;
  const ln = night ? '#6C64A8' : E.stoneLine;
  const walk = night ? '#8E88C8' : E.gravel;
  const wallTop = top + 10;
  const walkTop = top + 34;
  let s = rect(-10, walkTop, w + 20, h - walkTop + 10, 0, walk);
  // paving joints: rows get taller toward the viewer, staggered seams
  let d = '';
  let y = walkTop + 12;
  let row = 0;
  const r = rng(o.seed ?? 4);
  while (y < h) {
    d += `M-10 ${n(y)}H${n(w + 10)}`;
    const step = 14 + (y - walkTop) * 0.16;
    const seam = 70 + (y - walkTop) * 0.5;
    for (let x = (row % 2 ? seam / 2 : 0) - 10 + r() * 8; x < w + 10; x += seam) d += `M${n(x)} ${n(y)}V${n(Math.min(h, y + step))}`;
    y += step;
    row++;
  }
  s += path(d, 'none', {
    ...stroke(night ? '#7570B4' : E.gravelLine, 2),
    opacity: 0.55,
  });
  s += rect(-10, walkTop, w + 20, 8, 0, P.ink, { opacity: 0.08 });
  // the wall face and its coping
  s += rect(-10, wallTop, w + 20, walkTop - wallTop, 0, stoneC, stroke(ln, 3));
  let j = '';
  for (let x = -10; x < w + 10; x += 46) j += `M${n(x)} ${n(wallTop + 2)}V${n(walkTop - 2)}`;
  s += path(j, 'none', { ...stroke(ln, 1.8), opacity: 0.45 });
  s += rect(-10, top, w + 20, 13, 5, night ? '#CEC8EE' : E.stone, stroke(ln, 3));
  s += path(`M0 ${n(top + 4)}H${n(w * 0.6)}`, 'none', {
    ...stroke('#FFFFFF', 2.6),
    opacity: night ? 0.3 : 0.7,
  });
  return s;
}

/** A stone river wall (quay) from x0 to x1: its top edge at `top`, standing in the water at `water`. */
export function quayWall(x0: number, x1: number, top: number, water: number, o: { mode?: Mode; stone?: string; rings?: number } = {}): string {
  const night = o.mode === 'night';
  const c = o.stone ?? (night ? '#ACA4DA' : E.stoneMid);
  const ln = night ? '#6C64A8' : darken(c, 0.36);
  let s = rect(x0, top, x1 - x0, water - top, 0, c, stroke(ln, 3));
  let joints = '';
  const rows = Math.max(1, Math.round((water - top) / 16));
  for (let i = 1; i < rows; i++) joints += `M${n(x0)} ${n(top + ((water - top) * i) / rows)}H${n(x1)}`;
  for (let i = 0; i < rows; i++) for (let xx = x0 + (i % 2 ? 20 : 0); xx < x1; xx += 40) joints += `M${n(xx)} ${n(top + ((water - top) * i) / rows + 1)}V${n(top + ((water - top) * (i + 1)) / rows - 1)}`;
  s += path(joints, 'none', { ...stroke(ln, 1.8), opacity: 0.4 });
  s += rect(x0 - 2, top - 8, x1 - x0 + 4, 11, 4, night ? '#C7C1EA' : E.stone, stroke(ln, 2.8));
  for (let i = 0; i < (o.rings ?? 0); i++) {
    const rx = x0 + ((x1 - x0) * (i + 0.5)) / (o.rings ?? 1);
    s += circle(rx, top + (water - top) * 0.45, 6, 'none', stroke(E.railDeep, 2.4));
  }
  s += rect(x0, water - 6, x1 - x0, 6, 0, night ? '#7E86C8' : '#9FD3E0', {
    opacity: 0.6,
  });
  return s;
}

export interface BridgeOpts {
  /** Number of arches (default 3). */
  arches?: number;
  /** Deck top height above the water (default 92). */
  deck?: number;
  stone?: string;
  mode?: Mode;
  /** Lamp posts on the parapet (count), lit or not. */
  lamps?: number;
  lit?: boolean;
  /** Three-globe candelabra lamps instead of single lanterns. */
  globes?: 1 | 3;
  /** Round wreath medallions over the piers. */
  medallions?: string | false;
}

/** A long stone bridge with elliptical arches spanning x0 … x1 over the water line `water`, with a balustrade and lamps. */
export function archBridge(x0: number, x1: number, water: number, o: BridgeOpts = {}): string {
  const night = o.mode === 'night';
  const stoneC = o.stone ?? (night ? '#B9B2E2' : '#FBEBDD');
  const sl = darken(stoneC, 0.42);
  const deckH = o.deck ?? 92;
  const top = water - deckH;
  const k = Math.max(1, o.arches ?? 3);
  const span = x1 - x0;
  const pier = Math.min(34, span / (k * 5));
  const aw = (span - pier * (k + 1)) / k;
  const rise = deckH - 30;
  let s = rect(x0, top + 30, span, deckH - 28, 0, night ? stoneC : url('etStone'), stroke(sl, 3.4));
  // reflection under the bridge
  s += rect(x0, water + 2, span, 12, 0, stoneC, { opacity: 0.25 });
  let arches = '';
  let rings = '';
  let shimmer = '';
  for (let i = 0; i < k; i++) {
    const ax = x0 + pier * (i + 1) + aw * i;
    arches += `M${n(ax)} ${n(water)}V${n(water - rise * 0.35)}A${n(aw / 2)} ${n(rise * 0.65)} 0 0 1 ${n(ax + aw)} ${n(water - rise * 0.35)}V${n(water)}Z`;
    rings += `M${n(ax - 7)} ${n(water - rise * 0.35)}A${n(aw / 2 + 7)} ${n(rise * 0.65 + 7)} 0 0 1 ${n(ax + aw + 7)} ${n(water - rise * 0.35)}`;
    shimmer += `M${n(ax + aw * 0.2)} ${n(water - 5)}H${n(ax + aw * 0.8)}`;
  }
  s += path(rings, 'none', stroke(sl, 12)) + path(rings, 'none', stroke(lighten(stoneC, 0.35), 8));
  s += path(arches, night ? '#5A5BA8' : url('etArch'), stroke(sl, 3.2));
  s += path(shimmer, 'none', {
    ...stroke(night ? '#9AA4E6' : '#C4F0F6', 5),
    opacity: 0.6,
  });
  // piers with round cutwaters
  let piers = '';
  for (let i = 0; i <= k; i++) {
    const px = x0 + (pier + aw) * i + pier / 2;
    piers += `M${n(px - pier / 2 - 2)} ${n(water)}V${n(water - 18)}Q${n(px)} ${n(water - 30)} ${n(px + pier / 2 + 2)} ${n(water - 18)}V${n(water)}Z`;
    if (o.medallions !== false && i > 0 && i < k) {
      const mc = o.medallions ?? E.gold;
      s += circle(px, top + 46, 10, mc, stroke(darken(mc, 0.36), 2.6)) + circle(px, top + 46, 5, lighten(mc, 0.4));
    }
  }
  s += path(piers, lighten(stoneC, 0.15), stroke(sl, 2.8));
  // cornice + balustrade
  s += rect(x0 - 4, top + 22, span + 8, 11, 4, lighten(stoneC, 0.3), stroke(sl, 3));
  s += path(`M${n(x0)} ${n(top + 12)}H${n(x1)}`, 'none', {
    stroke: sl,
    'stroke-width': 18,
    'stroke-dasharray': '6 5',
  });
  s += path(`M${n(x0)} ${n(top + 12)}H${n(x1)}`, 'none', {
    stroke: lighten(stoneC, 0.25),
    'stroke-width': 14,
    'stroke-dasharray': '3 8',
    'stroke-dashoffset': -1.5,
  });
  s += rect(x0 - 4, top - 2, span + 8, 9, 4, lighten(stoneC, 0.3), stroke(sl, 3));
  s += path(`M${n(x0 + 6)} ${n(top + 2)}H${n(x0 + span * 0.4)}`, 'none', {
    ...stroke('#FFFFFF', 2.6),
    opacity: 0.6,
  });
  // lamps on the parapet
  const lamps = o.lamps ?? 0;
  for (let i = 0; i < lamps; i++) {
    const lx = x0 + (span * (i + 0.5)) / lamps;
    s += lampPost(lx, top - 1, 70, {
      lit: o.lit,
      globes: o.globes ?? 3,
      s: 0.8,
    });
  }
  return s;
}

export interface LampOpts {
  lit?: boolean;
  /** One lantern, or a candelabra with three round globes. */
  globes?: 1 | 3;
  color?: string;
  /** Hanging flower basket (colours) or false. */
  basket?: string[] | false;
  /** Overall scale of the lamp head and base (the pole keeps height h). */
  s?: number;
}

/** An ornate iron lamp post on (x, base), h tall to the lamp. Lit lamps glow. */
export function lampPost(x: number, base: number, h: number, o: LampOpts = {}): string {
  const c = o.color ?? E.rail;
  const cl = darken(c, 0.32);
  const k = o.s ?? 1;
  const lit = !!o.lit;
  const globe = (gx: number, gy: number, r: number): string =>
    (lit ? softGlow(gx, gy, r * 3.6, '#FFF0B0', 1.1) : '') +
    circle(gx, gy, r, lit ? url('etLit') : '#F4F8FF', stroke(cl, 2.4)) +
    circle(gx - r * 0.35, gy - r * 0.35, r * 0.28, '#FFFFFF', {
      opacity: 0.85,
    }) +
    rect(gx - r * 0.5, gy + r * 0.8, r, r * 0.5, 2, c, stroke(cl, 1.8));
  let a = tshadow(0, 0, 20 * k, 4 * k);
  a += path(`M${-12 * k} 0L${-8 * k} ${-26 * k}H${8 * k}L${12 * k} 0Z`, c, stroke(cl, 2.6));
  a += path(`M0 ${-24 * k}V${-h}`, 'none', stroke(cl, 8 * k)) + path(`M0 ${-24 * k}V${-h}`, 'none', stroke(c, 4.6 * k));
  a += rect(-7 * k, -h * 0.55, 14 * k, 7 * k, 3, c, stroke(cl, 2));
  a += path(`M${-1.5 * k} ${-28 * k}V${-h + 8}`, 'none', {
    ...stroke('#FFFFFF', 1.6),
    opacity: 0.4,
  });
  if (o.basket) {
    const by = -h * 0.62;
    a += path(`M0 ${by - 12}H20M20 ${by - 12}V${by - 4}`, 'none', stroke(cl, 2.6));
    a += path(`M8 ${by}Q20 ${by + 14} 32 ${by}Z`, '#EBC08C', stroke(darken('#EBC08C', 0.4), 2.2));
    a += path(
      o.basket
        .slice(0, 4)
        .map((_, i) => dot(11 + i * 6, by - 2 - (i % 2) * 3, 4))
        .join(''),
      o.basket[0],
      stroke(darken(o.basket[0], 0.3), 1.4),
    );
  }
  if ((o.globes ?? 1) === 3) {
    a += path(`M0 ${-h + 6}Q${-14 * k} ${-h - 2} ${-24 * k} ${-h - 12 * k}M0 ${-h + 6}Q${14 * k} ${-h - 2} ${24 * k} ${-h - 12 * k}`, 'none', stroke(cl, 4));
    a += globe(-24 * k, -h - 22 * k, 9 * k) + globe(24 * k, -h - 22 * k, 9 * k) + globe(0, -h - 14 * k, 10 * k);
  } else {
    const ly = -h - 14 * k;
    a += (lit ? softGlow(0, ly, 44 * k, '#FFF0B0', 1.1) : '') + path(`M${-9 * k} ${ly - 14 * k}L${-11 * k} ${ly + 10 * k}H${11 * k}L${9 * k} ${ly - 14 * k}Z`, lit ? url('etLit') : '#EAF6FF', stroke(cl, 2.4));
    a += path(`M${-15 * k} ${ly - 14 * k}Q0 ${ly - 30 * k} ${15 * k} ${ly - 14 * k}Z`, c, stroke(cl, 2.4)) + circle(0, ly - 27 * k, 3 * k, E.gold) + rect(-12 * k, ly + 9 * k, 24 * k, 5 * k, 2, c, stroke(cl, 1.8));
  }
  return place(a, x, base);
}

export interface RiverboatOpts {
  hull?: string;
  /** Band along the top of the hull. */
  trim?: string;
  /** Glass cabin windows (3–8, default 6). */
  windows?: number;
  /** Awning over the open back deck: stripe colours, or false. */
  awning?: [string, string] | false;
  awningPattern?: 'stripes' | 'dots';
  /** Markup standing on the open back deck (boat-local coords; deck floor y = -34, around x = -150). */
  deck?: string;
  /** Markup seen through the cabin glass (boat-local; window band y -78 … -46). */
  cabin?: string;
  /** A string of round bulbs along the cabin roof. */
  lights?: boolean;
  lit?: boolean;
  /** Lifebuoy ring colour, or false. */
  ring?: string | false;
  flip?: boolean;
  mode?: Mode;
}

/** Scene x of the back deck's centre (where `deck` riders stand) for a riverboat at (x, y, s). */
export const riverboatDeck = (x: number, y: number, s: number, flip = false): Pt => [x + (flip ? 150 : -150) * s, y - 34 * s];

/**
 * A long, low glass-roofed riverboat floating at the water line (x, y), prow to the right.
 * ≈ 440 wide × 120 tall (awning top ≈ y − 140) at s = 1.
 */
export function riverboat(x: number, y: number, s: number, o: RiverboatOpts = {}): string {
  const hull = o.hull ?? '#B9A2FF';
  const hl = darken(hull, 0.36);
  const trim = o.trim ?? '#FFFFFF';
  const tl = lineOf(trim, 0.3);
  const night = o.mode === 'night';
  const lit = !!o.lit;
  let a =
    path('M-226 6Q-120 14 0 12Q120 14 226 4', 'none', {
      ...stroke('#FFFFFF', 3),
      opacity: 0.7,
    }) +
    path('M-180 18q16 -4 32 0M40 20q16 -4 32 0M150 16q12 -3 24 0', 'none', {
      ...stroke('#FFFFFF', 2.6),
      opacity: 0.55,
    });
  // awning over the open back deck
  if (o.awning) {
    const [aA, aB] = o.awning;
    a += path('M-208 -34V-118M-100 -34V-118', 'none', stroke(E.railDeep, 4));
    const pat = o.awningPattern ?? 'stripes';
    const top = 'M-216 -118Q-154 -136 -92 -118L-94 -106Q-154 -120 -214 -106Z';
    const yTop = (xx: number): number => -118 - 9 * (1 - ((xx + 154) / 62) ** 2);
    const yBot = (xx: number): number => -106 - 7 * (1 - ((xx + 154) / 62) ** 2);
    a += path(top, aA, stroke(lineOf(aA, 0.34), 2.8));
    if (pat === 'stripes') {
      let sd = '';
      for (let i = 1; i < 10; i += 2) {
        const xa = -215 + (122 * i) / 10;
        const xb = -215 + (122 * (i + 1)) / 10;
        sd += `M${n(xa)} ${n(yTop(xa))}L${n(xb)} ${n(yTop(xb))}L${n(xb)} ${n(yBot(xb))}L${n(xa)} ${n(yBot(xa))}Z`;
      }
      a += path(sd, aB);
    } else {
      let dd = '';
      for (let i = 0; i < 6; i++) {
        const xx = -204 + i * 22;
        dd += dot(xx, (yTop(xx) + yBot(xx)) / 2, 3.4);
      }
      a += path(dd, aB);
    }
    a += path(top, 'none', stroke(lineOf(aA, 0.34), 2.8));
    let sc = 'M-214 -106';
    for (let i = 0; i < 8; i++) sc += 'a7.5 6 0 0 0 15 0';
    a += path(sc, aA, stroke(lineOf(aA, 0.34), 2.2));
  }
  if (o.deck) a += o.deck;
  // glass cabin (front two-thirds)
  const winK = Math.max(3, Math.min(8, o.windows ?? 6));
  a += path('M-92 -34V-84Q-92 -100 -72 -100H150Q182 -100 192 -70L196 -34Z', night ? '#C9C2EC' : E.cream, stroke(night ? '#8C84C2' : '#B9AED8', 3));
  a += path('M-84 -86Q-84 -108 -60 -110H140Q172 -110 184 -86Z', lit ? url('etLit') : url('etGlass'), stroke(E.glassLine, 2.6));
  const wx0 = -84;
  const wx1 = 182;
  const ww = (wx1 - wx0) / winK;
  let wins = '';
  for (let i = 0; i < winK; i++) {
    const x0 = wx0 + ww * i + 3;
    const x1 = x0 + ww - 6;
    wins += i === winK - 1 ? `M${n(x0)} -78H${n(x1 - 10)}Q${n(x1)} -78 ${n(x1 + 2)} -50H${n(x0)}Z` : `M${n(x0)} -78H${n(x1)}V-48H${n(x0)}Z`;
  }
  a += path(wins, lit ? url('etLit') : url('etGlass'), stroke(E.glassLine, 2.2));
  if (o.cabin) a += o.cabin;
  a += path(wins, 'none', stroke(E.glassLine, 2.2));
  a += path('M-74 -104H120', 'none', { ...stroke('#FFFFFF', 3), opacity: 0.6 }) + path(`M${n(wx0 + 8)} -74L${n(wx0 + 20)} -54M${n(wx0 + ww * 2 + 8)} -74L${n(wx0 + ww * 2 + 20)} -54`, 'none', { ...stroke('#FFFFFF', 3), opacity: 0.6 });
  if (o.lights)
    a +=
      path('M-80 -112Q50 -124 182 -96', 'none', {
        stroke: '#FFF3B0',
        'stroke-width': 6.4,
        'stroke-linecap': 'round',
        'stroke-dasharray': '0 13',
      }) +
      path('M-80 -112Q50 -124 182 -96', 'none', {
        ...stroke('#8E7BB8', 1.4),
        opacity: 0.6,
      });
  // railing around the back deck
  a += path('M-214 -34V-58H-94M-214 -58', 'none', stroke(E.railDeep, 3)) + path('M-202 -34V-58M-182 -34V-58M-162 -34V-58M-142 -34V-58M-122 -34V-58', 'none', stroke(E.rail, 2.2)) + path('M-214 -46H-94', 'none', stroke(E.rail, 2));
  // hull
  const hullD = 'M-222 -36H176Q214 -38 234 -56Q228 -18 196 6H-200Q-226 4 -222 -36Z';
  a += path(hullD, hull, stroke(hl, 4));
  a += path('M-220 -32H180Q210 -34 228 -48L226 -40Q206 -24 176 -24H-220Z', trim, stroke(tl, 2.4));
  a += path('M-206 -4H190', 'none', {
    ...stroke(lighten(hull, 0.35), 4),
    opacity: 0.8,
  });
  let ports = '';
  for (let i = 0; i < 9; i++) ports += dot(-170 + i * 40, -12, 4.6);
  a += path(ports, night ? '#FFE79A' : '#F4FBFF', stroke(hl, 2));
  if (o.ring !== false) {
    const rc = o.ring ?? E.brights[0];
    a +=
      circle(-60, -60, 12, 'none', stroke(darken(rc, 0.3), 10)) +
      circle(-60, -60, 12, 'none', { stroke: rc, 'stroke-width': 6.4 }) +
      circle(-60, -60, 12, 'none', {
        stroke: '#FFFFFF',
        'stroke-width': 6.4,
        'stroke-dasharray': '6.3 6.3',
      });
  }
  a += path('M-216 2Q-196 -2 -176 2T-136 2T-96 2T-56 2T-16 2T24 2T64 2T104 2T144 2T184 2', 'none', { ...stroke('#FFFFFF', 3), opacity: 0.85 });
  return place(a, x, y, s, !!o.flip);
}

/* ------------------------------------------------------------------ book stalls & painting */

export type Picture = 'tower' | 'flowers' | 'sun' | 'boat' | 'heart' | 'moon' | 'blank';

/** A tiny painting of `kind` filling the box (x, y, w, h) (no frame). */
export function miniPicture(kind: Picture, x: number, y: number, w: number, h: number, bg?: string): string {
  const cx = x + w / 2;
  const cy = y + h / 2;
  const k = Math.min(w, h) / 60;
  const night = kind === 'moon';
  let s = rect(x, y, w, h, 2, bg ?? (night ? '#5A63B8' : kind === 'sun' ? '#FFE7C8' : '#DDF0FF'));
  switch (kind) {
    case 'tower':
      s += rect(x, y + h * 0.78, w, h * 0.22, 0, '#B9EDA9');
      s += eiffelTower(cx, y + h * 0.86, (h * 0.78) / TOWER_H, {
        flat: '#D9956E',
      });
      s += circle(x + w * 0.8, y + h * 0.2, 5 * k, '#FFD66B');
      break;
    case 'flowers':
      s += rect(x, y + h * 0.75, w, h * 0.25, 0, '#B9EDA9');
      s += path(`M${n(cx - 12 * k)} ${n(y + h * 0.8)}V${n(cy)}M${n(cx)} ${n(y + h * 0.8)}V${n(cy - 8 * k)}M${n(cx + 12 * k)} ${n(y + h * 0.8)}V${n(cy + 2 * k)}`, 'none', stroke(E.leafLine, 2.4 * k));
      s += blossom(cx - 12 * k, cy, 6 * k, E.brights[0]) + blossom(cx, cy - 8 * k, 6.5 * k, E.brights[1]) + blossom(cx + 12 * k, cy + 2 * k, 6 * k, E.brights[3]);
      break;
    case 'sun':
      s += path(`M${n(x)} ${n(y + h * 0.78)}Q${n(cx)} ${n(y + h * 0.58)} ${n(x + w)} ${n(y + h * 0.74)}V${n(y + h)}H${n(x)}Z`, '#B9EDA9');
      s += circle(cx, cy - 4 * k, 12 * k, '#FFC94D', stroke('#F29A4A', 2 * k));
      break;
    case 'boat':
      s += rect(x, y + h * 0.62, w, h * 0.38, 0, '#8FD3EE');
      s += path(`M${n(cx - 18 * k)} ${n(y + h * 0.62)}H${n(cx + 18 * k)}L${n(cx + 12 * k)} ${n(y + h * 0.74)}H${n(cx - 12 * k)}Z`, '#FF9DB5', stroke('#C96E87', 1.6 * k));
      s += path(`M${n(cx)} ${n(y + h * 0.6)}V${n(y + h * 0.22)}L${n(cx + 14 * k)} ${n(y + h * 0.56)}Z`, '#FFFFFF', stroke('#B9AED8', 1.6 * k));
      break;
    case 'heart':
      s += heart(cx, cy + 2 * k, 14 * k, '#FF8FB1', stroke('#D96A8E', 2 * k));
      break;
    case 'moon':
      s += circle(cx + 4 * k, cy - 2 * k, 11 * k, '#FFF1B8') + circle(cx + 10 * k, cy - 6 * k, 10 * k, '#5A63B8');
      s += sparkle(x + w * 0.22, y + h * 0.3, 4 * k, '#FFFFFF') + sparkle(x + w * 0.75, y + h * 0.75, 3.4 * k, '#FFF3B0');
      break;
    default:
      s += rect(x, y, w, h, 2, '#FFFFFF');
  }
  return s;
}

export interface StallOpts {
  /** Box colour (pastel green by default). */
  color?: string;
  lid?: 'open' | 'closed';
  /** Book spine colours standing in the box (count = length, up to 9). */
  books?: string[];
  /** Pictures pinned inside the open lid (up to 3). */
  prints?: Picture[];
  /** Books lying flat on the front ledge (colours). */
  flat?: string[];
}

/** Scene centres of the standing books in a bookStall (for counting badges). */
export function bookStallPoints(x: number, base: number, s: number, count: number): Pt[] {
  const k = Math.max(0, Math.min(9, count));
  return range(k).map((i) => [x + (-46 + i * 11.5) * s, base - 56 * s] as Pt);
}

/**
 * A riverside book stall: a long box sitting on the river wall at (x, base) (bottom centre), its
 * lid open with pictures pinned inside, books standing in a row. ≈ 136 wide × 112 tall (open) at s = 1.
 */
export function bookStall(x: number, base: number, s: number, o: StallOpts = {}): string {
  const c = o.color ?? E.stall;
  const cl = darken(c, 0.38);
  const open = (o.lid ?? 'open') === 'open';
  let a = '';
  if (open) {
    a += path('M-66 -46L-60 -112H60L66 -46Z', c, stroke(cl, 3.2));
    a += path('M-58 -52L-53 -104H53L58 -52Z', '#FFF6E8', stroke(cl, 2));
    const pics = (o.prints ?? ['tower', 'flowers']).slice(0, 3);
    pics.forEach((p, i) => {
      const fx = pics.length === 3 ? -46 + i * 34 : pics.length === 2 ? -40 + i * 48 : -16;
      a += rect(fx - 2, -100, 32, 38, 3, E.wood, stroke(E.woodLine, 2)) + miniPicture(p, fx + 2, -96, 24, 30);
    });
  }
  // books standing in the box (hidden under a shut lid)
  const books = open ? (o.books ?? [E.books[0], E.books[1], E.books[2], E.books[3]]).slice(0, 9) : [];
  books.forEach((bc, i) => {
    const bx = -46 + i * 11.5;
    const bh = 22 + ((i * 7) % 3) * 4;
    a += rect(bx - 5, -46 - bh, 10, bh + 4, 2, bc, stroke(lineOf(bc, 0.36), 2)) + path(`M${n(bx - 5)} ${n(-46 - bh + 6)}H${n(bx + 5)}`, 'none', stroke(lineOf(bc, 0.36), 1.4));
  });
  // the box
  a += rect(-68, -48, 136, 48, 5, c, stroke(cl, 3.4));
  a += rect(-60, -40, 56, 32, 3, 'none', { ...stroke(cl, 2), opacity: 0.5 }) + rect(4, -40, 56, 32, 3, 'none', { ...stroke(cl, 2), opacity: 0.5 });
  a += path('M-62 -44H40', 'none', { ...stroke('#FFFFFF', 2.6), opacity: 0.5 });
  if (!open) {
    a += path('M-70 -48L-64 -62H64L70 -48Z', lighten(c, 0.15), stroke(cl, 3)) + rect(-6, -52, 12, 10, 2, E.gold, stroke(E.goldDeep, 1.8));
  }
  const flat = o.flat ?? [];
  flat.slice(0, 3).forEach((fc, i) => (a += rect(-60 + i * 40, -8 - 7, 30, 7, 2, fc, stroke(lineOf(fc, 0.36), 1.8))));
  return place(a, x, base, s);
}

/** A wooden paint palette (thumb hole, paint dabs) centred on (x, y), ≈ 56 × 40 at s = 1. */
export function palette(x: number, y: number, s: number, colors: string[] = E.paints, rot = 0): string {
  let a = path('M-26 4C-30 -12 -14 -22 4 -20C22 -18 30 -6 26 6C22 16 8 12 2 16C-6 22 -22 18 -26 4Z', '#F6D2A6', stroke('#B98A5E', 2.6));
  a += ellipse(-10, 6, 5, 4, '#FFF6EA', stroke('#B98A5E', 2));
  const spots: Pt[] = [
    [-14, -9],
    [-2, -13],
    [11, -10],
    [17, 0],
    [9, 8],
  ];
  colors.slice(0, 5).forEach((c, i) => (a += circle(spots[i][0], spots[i][1], 4.6, c, stroke(darken(c, 0.25), 1.4))));
  a += path('M-20 -6Q-16 -14 -6 -16', 'none', {
    ...stroke('#FFFFFF', 2),
    opacity: 0.6,
  });
  return place(a, x, y, s, false, rot);
}

/** A paintbrush whose handle end is at (x, y), pointing up at angle `rot` (deg), tip colour. ≈ 64 long at s = 1. */
export function paintbrush(x: number, y: number, s: number, tip: string = E.paints[0], rot = 0): string {
  let a = path('M0 0V-40', 'none', stroke('#B98A5E', 6.4)) + path('M0 0V-40', 'none', stroke('#F2C291', 3.6));
  a += rect(-3.6, -50, 7.2, 11, 2, '#D9DDF0', stroke('#8D93B9', 1.8));
  a += path('M-3.6 -50Q-5 -58 0 -66Q5 -58 3.6 -50Z', tip, stroke(darken(tip, 0.3), 1.8));
  return place(a, x, y, s, false, rot);
}

export interface EaselOpts {
  picture?: Picture;
  /** Canvas background colour. */
  bg?: string;
  wood?: string;
  /** Frame colour around the canvas, or false for a plain canvas edge. */
  frame?: string | false;
  /** A little paint pot on the ledge (colour) or false. */
  pot?: string | false;
  flip?: boolean;
}

/** A painter's wooden easel on (x, base) with a canvas showing a picture. ≈ 96 wide × 160 tall at s = 1. Canvas centre ≈ (x, base − 104 s). */
export function easel(x: number, base: number, s: number, o: EaselOpts = {}): string {
  const wood = o.wood ?? E.wood;
  const wl = darken(wood, 0.42);
  let a = tshadow(0, 0, 46, 6);
  const legs = 'M-34 0L-6 -160M34 0L6 -160';
  a += path('M0 -6L0 -150', 'none', stroke(wl, 7)) + path('M0 -6L0 -150', 'none', stroke(darken(wood, 0.12), 3.6));
  a += path(legs, 'none', stroke(wl, 8)) + path(legs, 'none', stroke(wood, 4.4));
  a += rect(-44, -60, 88, 9, 3, wood, stroke(wl, 2.6));
  // canvas
  const cw = 80;
  const ch = 76;
  const cx0 = -cw / 2;
  const cy0 = -60 - ch + 2;
  if (o.frame !== false && o.frame !== undefined) a += rect(cx0 - 5, cy0 - 5, cw + 10, ch + 10, 4, o.frame, stroke(darken(o.frame, 0.36), 2.6));
  a += rect(cx0, cy0, cw, ch, 3, '#FFFFFF', stroke('#B9AED8', 2.6));
  a += miniPicture(o.picture ?? 'tower', cx0 + 5, cy0 + 5, cw - 10, ch - 10, o.bg);
  a += rect(-10, cy0 - 10, 20, 9, 3, wood, stroke(wl, 2.2));
  if (o.pot) a += rect(18, -74, 16, 14, 3, '#FFFFFF', stroke('#B9AED8', 2)) + ellipse(26, -74, 8, 3, o.pot, stroke(darken(o.pot, 0.3), 1.4)) + paintbrush(24, -70, 0.5, o.pot, 14);
  return place(a, x, base, s, !!o.flip);
}

/* ------------------------------------------------------------------ the merry little crêpe cart */

/** A small crêpe & treat cart on (x, base) with a striped umbrella. ≈ 120 wide × 170 tall at s = 1. */
export function crepeCart(x: number, base: number, s: number, o: { color?: string; umbrella?: [string, string]; flip?: boolean } = {}): string {
  const c = o.color ?? '#FFD7E6';
  const cl = darken(c, 0.36);
  const [ua, ub] = o.umbrella ?? [E.brights[2], '#FFFFFF'];
  let a = tshadow(0, 0, 62, 7);
  a += path('M-2 -64V-150', 'none', stroke(E.railDeep, 4));
  let ud = '';
  let ue = '';
  for (let i = 0; i < 6; i++) {
    const x0 = -66 + 22 * i;
    const seg = `M-2 -168L${x0} -136Q${x0 + 11} -128 ${x0 + 22} -136Z`;
    if (i % 2) ue += seg;
    else ud += seg;
  }
  a += path(ud, ua) + path(ue, ub) + path(ud + ue, 'none', stroke(lineOf(ua, 0.34), 2.4)) + circle(-2, -170, 4, ua, stroke(lineOf(ua, 0.34), 1.8));
  a += rect(-56, -66, 112, 46, 8, c, stroke(cl, 3.2)) + rect(-60, -72, 120, 10, 4, '#FFFFFF', stroke('#B9AED8', 2.6));
  a += path('M-48 -52H48', 'none', { ...stroke('#FFFFFF', 3), opacity: 0.5 }) + heart(0, -40, 9, '#FF9DBB', stroke('#D96A8E', 2));
  // a folded crêpe and a pot on the counter
  a += path('M-40 -72Q-30 -94 -14 -86L-20 -72Z', '#F8D59A', stroke('#C99A5A', 2.2)) + path('M-34 -80Q-26 -86 -20 -82', 'none', stroke('#B66A4A', 2));
  a += rect(18, -88, 20, 16, 4, '#FFFFFF', stroke('#B9AED8', 2.2)) + path('M20 -88Q28 -96 36 -88', 'none', stroke('#F2C291', 3));
  for (const wx of [-36, 36]) a += circle(wx, -14, 14, '#FFFFFF', stroke(E.railDeep, 3.4)) + circle(wx, -14, 4, E.gold);
  return place(a, x, base, s, !!o.flip);
}
