/**
 * Coral Cove — reef scenery & props.
 *
 * A sunny, magical reef off a little tropical island: turquoise water with light rays, pastel
 * coral, anemones, kelp, a sandy floor with shells and starfish, bubbles, sunken treasure and
 * glowing jellyfish for night scenes. Above the surface: a lighthouse island and a sandy beach.
 *
 * Same rules as every Little Wonder world: soft pastels, plum-tinted outlines (`darken()` of the
 * fill colour), light from the upper left, every function returns SVG markup drawn around an
 * anchor (usually the ground contact point) and every bit a level may want to change is a
 * parameter. Include `reefDefs()` once per picture (sticker, badge, cover or level).
 */
import { P, circle, darken, defs, ellipse, face, g, lighten, linear, n, path, polar, radial, range, rect, rng, scatter, shine, sparkle, stroke, url } from '../../art/kit.ts';
import type { Mood } from '../../art/kit.ts';
import { frostDefs, place } from '../frostlight/props.ts';

export { place };
export { sun, moon, softCloud } from '../frostlight/props.ts';

/* ------------------------------------------------------------------ palette */

/** Reef tones: turquoise water, warm sand and a pastel coral garden. */
export const R = {
  water: '#8FDDE3',
  waterTop: '#CDF7F1',
  waterDeep: '#6FB9DE',
  waterLine: '#4B97B8',
  foam: '#F4FFFD',
  sand: '#FFE7C2',
  sandMid: '#FAD6A6',
  sandDeep: '#EFC18C',
  sandLine: '#CF9C6C',
  coral: '#FF9DB4',
  coralDeep: '#E56F8E',
  peach: '#FFB89A',
  peachDeep: '#E98A6C',
  lilac: '#C9AEFF',
  lilacDeep: '#9479E0',
  lemon: '#FFE38A',
  lemonDeep: '#E8B848',
  mint: '#A6EBCB',
  mintDeep: '#5CC09A',
  kelp: '#8FD9A0',
  kelpDeep: '#4FAE7E',
  kelpLine: '#2F7F6C',
  rock: '#B9B5E8',
  rockDeep: '#8E86CF',
  rockLine: '#6C62A8',
  wood: '#E3AE7E',
  woodDeep: '#B57C55',
  woodLine: '#8A5638',
  gold: '#FFD66B',
  goldDeep: '#E2A23A',
  brass: '#F2C66E',
  brassDeep: '#C08C3E',
  pearl: '#FFF7FB',
  night: '#5A63BF',
  /** Coral colours that stay distinct from each other at a glance. */
  corals: ['#FF9DB4', '#FFB89A', '#C9AEFF', '#FFE38A', '#A6EBCB', '#9FD3FF'] as string[],
  /** Bright pastel accents for small things (gems, fish, flags). */
  brights: ['#FF7F9E', '#FFC35C', '#7FC8FF', '#A98BFF', '#6FD6A4', '#FF9F7A'] as string[],
} as const;

/* ------------------------------------------------------------------ gradients */

/** Shared Coral Cove gradients (ids prefixed `rf`). Include once per picture. */
export function reefDefs(): string {
  return (
    // The re-exported Frostlight sun/moon/clouds use these gradients.
    frostDefs() +
    linear('rfWater', [
      [0, '#D4FAF3'],
      [0.28, '#A6EBE8'],
      [0.65, '#83D3E2'],
      [1, '#86C5E6'],
    ]) +
    linear('rfNight', [
      [0, '#4D58B4'],
      [0.45, '#5675C4'],
      [1, '#6EA6CF'],
    ]) +
    linear('rfSurface', [
      [0, '#F2FFFC'],
      [1, '#C4F4EF'],
    ]) +
    linear('rfRay', [
      [0, '#FFFFFF', 0.55],
      [0.6, '#FFFFFF', 0.16],
      [1, '#FFFFFF', 0],
    ]) +
    linear('rfSand', [
      [0, '#FFEFD2'],
      [0.5, '#FFE2B8'],
      [1, '#F6CB98'],
    ]) +
    linear('rfSandNight', [
      [0, '#D9CCE8'],
      [1, '#B3A6D6'],
    ]) +
    linear('rfSky', [
      [0, '#9EDCFA'],
      [0.6, '#CDEFFF'],
      [1, '#FFE9DA'],
    ]) +
    linear('rfSea', [
      [0, '#7FD4E4'],
      [1, '#B5F0EC'],
    ]) +
    linear('rfWood', [
      [0, '#EDBC8E'],
      [1, '#CC8F62'],
    ]) +
    linear('rfGold', [
      [0, '#FFF0A8'],
      [0.5, '#FFD66B'],
      [1, '#EBAE45'],
    ]) +
    linear('rfBrass', [
      [0, '#FFE3A0'],
      [0.55, '#F2C66E'],
      [1, '#D59E4C'],
    ]) +
    linear('rfRock', [
      [0, '#DCD8F8'],
      [1, '#B6AEE6'],
    ]) +
    linear('rfIsland', [
      [0, '#FFF0D2'],
      [1, '#F3C998'],
    ]) +
    radial('rfGlow', [
      [0, '#FFFBE0', 0.95],
      [0.4, '#FFF1B0', 0.5],
      [1, '#FFE38A', 0],
    ]) +
    radial('rfSunGlow', [
      [0, '#FFFFFF', 0.85],
      [0.5, '#F4FFFB', 0.35],
      [1, '#E8FFFA', 0],
    ]) +
    radial(
      'rfBubble',
      [
        [0, '#FFFFFF', 0.08],
        [0.7, '#FFFFFF', 0.22],
        [1, '#FFFFFF', 0.6],
      ],
      0.5,
      0.5,
      0.5,
    ) +
    radial(
      'rfPearl',
      [
        [0, '#FFFFFF'],
        [0.55, '#FFF3F8'],
        [1, '#E6D6F2'],
      ],
      0.38,
      0.35,
      0.7,
    ) +
    radial('rfCave', [
      [0, '#5E6FB8'],
      [0.7, '#4A4F99'],
      [1, '#3F3F84'],
    ], 0.5, 0.75, 0.75)
  );
}

/** Wrap defs for a sticker or badge that uses this world's gradients. */
export const reefSheet = (): string => defs(reefDefs());

/* ------------------------------------------------------------------ small helpers */

/** Soft sea-floor shadow (teal-lilac, never grey). */
export const sshadow = (cx: number, cy: number, rx: number, ry: number, opacity = 0.18): string => ellipse(cx, cy, rx, ry, '#5E6FB8', { opacity });

/** Soft round glow of any colour, built from stacked translucent circles (no gradient id needed). */
export function softGlow(x: number, y: number, r: number, color = '#FFF3B0', strength = 1): string {
  return g([1, 0.78, 0.56, 0.36].map((k, i) => circle(x, y, r * k, color, { opacity: n((0.12 + i * 0.07) * strength) })).join(''));
}

/** Gentle wavy top edge from x0 to x1 around y. Returns path commands starting with M. */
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

/* ------------------------------------------------------------------ water & light */

export interface WaterOpts {
  w?: number;
  h?: number;
  /** Surface line y (water above it is drawn as the bright rippling underside), or false for deep water. */
  surface?: number | false;
  night?: boolean;
  /** Number of light rays (0 for none). Default 5 by day, 0 at night. */
  rays?: number;
  seed?: number;
}

/** Full underwater background: gradient water, the bright surface seen from below and light rays. */
export function water(o: WaterOpts = {}): string {
  const w = o.w ?? 800;
  const h = o.h ?? 600;
  const seed = o.seed ?? 3;
  let s = rect(0, 0, w, h, 0, url(o.night ? 'rfNight' : 'rfWater'));
  if (o.surface !== false) s += surface(o.surface ?? 46, { w, night: o.night, seed });
  const rays = o.rays ?? (o.night ? 0 : 5);
  if (rays > 0) s += lightRays(seed + 7, rays, { w, h: h * 0.85, top: o.surface === false ? 0 : (o.surface ?? 46) });
  return s;
}

/** The water surface seen from below: a bright band with a wavy lower edge and ripple glints. */
export function surface(y: number, o: { w?: number; night?: boolean; seed?: number } = {}): string {
  const w = o.w ?? 800;
  const seed = o.seed ?? 3;
  const edge = wavyEdge(w + 10, -10, y, 7, seed, Math.max(6, Math.round(w / 70)));
  const fill = o.night ? '#7C8AD6' : url('rfSurface');
  let s = path(`M-10 -10H${w + 10}V${n(y)}${edge.replace(/^M[^Q]+/, `L${w + 10} ${n(y)}`)}Z`, fill, { opacity: o.night ? 0.7 : 1 });
  s += path(edge, 'none', { ...stroke(o.night ? '#A9B4F0' : '#FFFFFF', 4), opacity: 0.85 });
  const r = rng(seed + 1);
  for (let i = 0; i < Math.round(w / 90); i++) {
    const x = 20 + r() * (w - 40);
    const yy = y + 12 + r() * 26;
    const len = 18 + r() * 26;
    s += path(`M${n(x)} ${n(yy)}q${n(len / 2)} -6 ${n(len)} 0`, 'none', { ...stroke('#FFFFFF', 3), opacity: o.night ? 0.25 : 0.55 });
  }
  return s;
}

/** Slanted sunbeams fanning down from the surface. */
export function lightRays(seed: number, count: number, o: { w?: number; h?: number; top?: number; opacity?: number } = {}): string {
  const w = o.w ?? 800;
  const h = o.h ?? 520;
  const top = o.top ?? 40;
  const r = rng(seed);
  let s = '';
  for (let i = 0; i < count; i++) {
    const x = (w / count) * (i + 0.2 + r() * 0.6);
    const tw = 26 + r() * 40;
    const bw = tw * (2.2 + r() * 1.2);
    const slant = 60 + r() * 60;
    s += path(`M${n(x - tw / 2)} ${n(top)}L${n(x + tw / 2)} ${n(top)}L${n(x + slant + bw / 2)} ${n(top + h)}L${n(x + slant - bw / 2)} ${n(top + h)}Z`, url('rfRay'), { opacity: n((o.opacity ?? 0.75) * (0.6 + r() * 0.4)) });
  }
  return g(s);
}

/** Far-away reef silhouettes for depth (pale, no outlines). */
export function farReef(base: number, o: { w?: number; color?: string; seed?: number; height?: number } = {}): string {
  const w = o.w ?? 800;
  const color = o.color ?? '#A9DCE6';
  const hh = o.height ?? 60;
  const r = rng(o.seed ?? 5);
  let s = path(`${wavyEdge(-10, w + 10, base - hh * 0.4, hh * 0.3, (o.seed ?? 5) + 1, 8)}V${n(base + 60)}H-10Z`, color);
  for (let i = 0; i < Math.round(w / 110); i++) {
    const x = 30 + r() * (w - 60);
    const k = 0.6 + r() * 0.6;
    if (r() > 0.5) {
      // little branching silhouette
      const d = `M${n(x)} ${n(base - hh * 0.3)}V${n(base - hh * k - 20)}M${n(x)} ${n(base - hh * k * 0.7)}L${n(x - 16 * k)} ${n(base - hh * k - 8)}M${n(x)} ${n(base - hh * k * 0.55)}L${n(x + 18 * k)} ${n(base - hh * k - 2)}`;
      s += path(d, 'none', stroke(color, 9 * k));
    } else {
      s += ellipse(x, base - hh * 0.35, 30 * k, 26 * k, color);
    }
  }
  return g(s);
}

/** Tiny glowing plankton dots for night scenes. */
export function plankton(seed: number, count: number, box: { x: number; y: number; w: number; h: number }, color = '#FFF6B8'): string {
  const r = rng(seed + 31);
  return g(
    scatter(seed, count, box, 22)
      .map(([x, y]) => {
        const k = 0.6 + r() * 0.8;
        return circle(x, y, 6 * k, color, { opacity: 0.18 }) + circle(x, y, 2.2 * k, color, { opacity: 0.9 });
      })
      .join(''),
  );
}

/* ------------------------------------------------------------------ sand & rocks */

export interface SandOpts {
  w?: number;
  /** Bottom of the picture. */
  h?: number;
  /** How hilly the top edge is. */
  wave?: number;
  seed?: number;
  ripples?: boolean;
  /** Little speckles. */
  dots?: boolean;
  night?: boolean;
}

/** Sandy sea floor from a wavy top edge around y down to the bottom. */
export function sand(y: number, o: SandOpts = {}): string {
  const w = o.w ?? 800;
  const h = o.h ?? 600;
  const seed = o.seed ?? 9;
  const edge = wavyEdge(-10, w + 10, y, o.wave ?? 16, seed, Math.max(4, Math.round(w / 140)));
  let s = path(`${edge}V${h + 10}H-10Z`, url(o.night ? 'rfSandNight' : 'rfSand'));
  s += path(edge, 'none', { ...stroke(o.night ? '#9C8FC9' : R.sandDeep, 4), opacity: 0.8 });
  const r = rng(seed + 2);
  const line = o.night ? '#A193CF' : R.sandDeep;
  if (o.ripples !== false) {
    for (let i = 0; i < Math.round(w / 70); i++) {
      const x = r() * w;
      const yy = y + 30 + r() * (h - y - 40);
      const len = 30 + r() * 40;
      s += path(`M${n(x)} ${n(yy)}q${n(len / 2)} -7 ${n(len)} 0`, 'none', { ...stroke(line, 3), opacity: 0.55 });
    }
  }
  if (o.dots !== false) {
    for (let i = 0; i < Math.round(w / 22); i++) {
      s += circle(r() * w, y + 18 + r() * (h - y - 20), 1.5 + r() * 1.8, i % 3 ? line : '#FFFFFF', { opacity: 0.6 });
    }
  }
  return s;
}

/** A lumpy reef rock standing on (x, base). `moss` adds a soft green cap. */
export function reefRock(x: number, base: number, w: number, h: number, o: { fill?: string; line?: string; moss?: string | false; holes?: boolean } = {}): string {
  const fill = o.fill ?? url('rfRock');
  const ln = o.line ?? R.rockLine;
  const hw = w / 2;
  const d = `M${n(x - hw)} ${n(base)}C${n(x - hw - 6)} ${n(base - h * 0.6)} ${n(x - hw * 0.6)} ${n(base - h)} ${n(x - hw * 0.1)} ${n(base - h)}C${n(x + hw * 0.3)} ${n(base - h * 1.04)} ${n(x + hw * 0.5)} ${n(base - h * 0.8)} ${n(x + hw * 0.7)} ${n(base - h * 0.78)}C${n(x + hw + 4)} ${n(base - h * 0.72)} ${n(x + hw + 6)} ${n(base - h * 0.3)} ${n(x + hw)} ${n(base)}Z`;
  let s = sshadow(x, base, hw * 1.05, 8) + path(d, fill, stroke(ln, 4));
  if (o.moss) {
    const m = o.moss;
    s += path(`M${n(x - hw * 0.72)} ${n(base - h * 0.78)}C${n(x - hw * 0.5)} ${n(base - h * 1.02)} ${n(x + hw * 0.4)} ${n(base - h * 1.06)} ${n(x + hw * 0.62)} ${n(base - h * 0.8)}Q${n(x + hw * 0.4)} ${n(base - h * 0.7)} ${n(x + hw * 0.2)} ${n(base - h * 0.76)}Q${n(x)} ${n(base - h * 0.66)} ${n(x - hw * 0.2)} ${n(base - h * 0.76)}Q${n(x - hw * 0.5)} ${n(base - h * 0.68)} ${n(x - hw * 0.72)} ${n(base - h * 0.78)}Z`, m, stroke(darken(m, 0.32), 3));
  }
  if (o.holes) s += ellipse(x + hw * 0.35, base - h * 0.35, w * 0.06, h * 0.08, ln, { opacity: 0.45 }) + ellipse(x - hw * 0.3, base - h * 0.5, w * 0.045, h * 0.06, ln, { opacity: 0.4 });
  s += shine(x - hw * 0.4, base - h * 0.72, w * 0.12, h * 0.08, -30, 0.5);
  return s;
}

/* ------------------------------------------------------------------ coral */

/** Round brain coral dome on (x, base). ≈ 96 wide × 60 tall at s = 1. */
export function brainCoral(x: number, base: number, s: number, color: string = R.coral): string {
  const ln = darken(color, 0.32);
  let a = sshadow(0, 0, 54, 8);
  a += path('M-48 0C-52 -40 -26 -60 0 -60C26 -60 52 -40 48 0Q0 8 -48 0Z', color, stroke(ln, 4));
  for (const yy of [-12, -26, -40]) {
    const hw = 46 * Math.sqrt(1 - (yy / 60) ** 2) - 9;
    let d = `M${n(-hw)} ${yy}`;
    const steps = Math.max(3, Math.round(hw / 7));
    for (let i = 0; i < steps; i++) {
      const x0 = -hw + ((2 * hw) / steps) * i;
      const x1 = -hw + ((2 * hw) / steps) * (i + 1);
      d += `Q${n((x0 + x1) / 2)} ${n(yy + (i % 2 ? 6 : -6))} ${n(x1)} ${yy}`;
    }
    a += path(d, 'none', { ...stroke(darken(color, 0.16), 3), opacity: 0.85 });
  }
  a += shine(-20, -44, 12, 6, -30, 0.55);
  return place(a, x, base, s);
}

/** Lacy sea fan on (x, base). ≈ 130 wide × 135 tall at s = 1. */
export function fanCoral(x: number, base: number, s: number, color: string = R.lilac, o: { flip?: boolean } = {}): string {
  const ln = darken(color, 0.3);
  let a = sshadow(0, 0, 30, 6);
  const fan = 'M-4 -18C-58 -28 -74 -86 -44 -116C-24 -136 22 -138 44 -118C74 -90 60 -30 4 -18Z';
  a += path(fan, lighten(color, 0.45), stroke(ln, 4));
  // veins radiate from the stalk top, two arcs cross them
  let veins = '';
  for (let i = 0; i <= 8; i++) {
    const ang = -146 + i * 14;
    const [ex, ey] = polar(0, -22, 92 - Math.abs(i - 4) * 6, ang);
    veins += `M0 -22Q${n((ex) * 0.4)} ${n(-22 + (ey + 22) * 0.6)} ${n(ex)} ${n(ey)}`;
  }
  veins += 'M-46 -62Q0 -92 46 -62M-28 -40Q0 -56 28 -40M-44 -96Q0 -124 44 -96';
  a += path(veins, 'none', stroke(color, 4.5));
  a += path(fan, 'none', stroke(ln, 4));
  a += path('M0 0Q-3 -10 0 -22', 'none', stroke(ln, 9)) + path('M0 0Q-3 -10 0 -22', 'none', stroke(color, 4));
  return place(a, x, base, s, !!o.flip);
}

/** Branching (antler) coral on (x, base) with round tips. ≈ 110 wide × 120 tall at s = 1. */
export function branchCoral(x: number, base: number, s: number, color: string = R.peach, o: { flip?: boolean; tips?: string } = {}): string {
  const ln = darken(color, 0.3);
  const segs = 'M0 0V-46M0 -40Q-26 -50 -34 -76M-34 -76Q-38 -94 -30 -108M-34 -76Q-50 -84 -54 -98M0 -46Q4 -76 -4 -104M0 -40Q24 -52 30 -72M30 -72Q42 -86 40 -100M30 -72Q20 -88 18 -96M0 -20Q20 -24 34 -40';
  const tips: Array<[number, number]> = [
    [-30, -108],
    [-54, -98],
    [-4, -104],
    [40, -100],
    [18, -96],
    [34, -40],
  ];
  const tip = o.tips ?? lighten(color, 0.45);
  let a = sshadow(0, 0, 34, 7);
  a += path(segs, 'none', stroke(ln, 17)) + tips.map(([tx, ty]) => circle(tx, ty, 9, ln)).join('');
  a += path(segs, 'none', stroke(color, 10)) + tips.map(([tx, ty]) => circle(tx, ty, 6.5, tip)).join('');
  a += path('M-3 -8V-40M-30 -80Q-34 -94 -30 -104', 'none', { ...stroke('#FFFFFF', 3), opacity: 0.45 });
  return place(a, x, base, s, !!o.flip);
}

/** Cluster of tube coral on (x, base). `tubes` 1–7. ≈ 90 wide × 90 tall at s = 1 (5 tubes). */
export function tubeCoral(x: number, base: number, s: number, color: string = R.lemon, o: { tubes?: number; inner?: string } = {}): string {
  const ln = darken(color, 0.32);
  const count = Math.max(1, Math.min(7, o.tubes ?? 5));
  const inner = o.inner ?? darken(color, 0.2);
  // slots ordered back (tall, centre) to front (short, sides)
  const slots: Array<[number, number, number]> = [
    [0, 92, 0],
    [-22, 74, -8],
    [22, 78, 8],
    [-40, 52, -14],
    [40, 56, 14],
    [-12, 40, -4],
    [14, 36, 6],
  ];
  let a = sshadow(0, 0, 48, 8);
  for (const [tx, th, rot] of slots.slice(0, count)) {
    const tw = 12;
    const t =
      path(`M${-tw} 0V${-th + 4}Q0 ${-th - 2} ${tw} ${-th + 4}V0Z`, color, stroke(ln, 3.5)) +
      ellipse(0, -th + 3, tw, 5.5, inner, stroke(ln, 3)) +
      path(`M${-tw + 5} -6V${-th + 14}`, 'none', { ...stroke('#FFFFFF', 3), opacity: 0.5 }) +
      path(`M${-tw + 1} ${-th * 0.45}Q0 ${-th * 0.45 + 4} ${tw - 1} ${-th * 0.45}`, 'none', { ...stroke(ln, 2), opacity: 0.4 });
    a += g(t, { transform: `translate(${tx} 0) rotate(${rot})` });
  }
  return place(a, x, base, s);
}

/** Sea anemone on (x, base): a soft column with a crown of wavy tentacles. */
export function anemone(x: number, base: number, s: number, color: string = R.coral, o: { tentacles?: number; tip?: string; column?: string; flip?: boolean } = {}): string {
  const ln = darken(color, 0.32);
  const count = Math.max(3, o.tentacles ?? 9);
  const tip = o.tip ?? lighten(color, 0.55);
  const col = o.column ?? lighten(color, 0.35);
  let back = '';
  let front = '';
  for (let i = 0; i < count; i++) {
    const t = count === 1 ? 0.5 : i / (count - 1);
    const ang = -165 + t * 150;
    const len = 52 + Math.sin(t * Math.PI) * 18;
    const [ex, ey] = polar(0, -36, len, ang);
    const [mx, my] = polar(0, -36, len * 0.55, ang - 14);
    const d = `M0 -36Q${n(mx)} ${n(my)} ${n(ex)} ${n(ey)}`;
    const part = path(d, 'none', stroke(ln, 13)) + circle(ex, ey, 8, ln) + path(d, 'none', stroke(color, 7)) + circle(ex, ey, 5.5, tip);
    if (i % 2) back += part;
    else front += part;
  }
  let a = sshadow(0, 0, 38, 7);
  a += back;
  a += path('M-24 0C-22 -16 -20 -30 -26 -38Q0 -46 26 -38C20 -30 22 -16 24 0Q0 6 -24 0Z', col, stroke(ln, 4));
  a += path('M-14 -6V-30M0 -4V-34M14 -6V-30', 'none', { ...stroke(darken(col, 0.12), 3), opacity: 0.6 });
  a += front;
  a += shine(-14, -24, 4, 8, -10, 0.5);
  return place(a, x, base, s, !!o.flip);
}

/** Tall swaying kelp strand on (x, base) with leaf blades and little float bulbs. */
export function kelp(x: number, base: number, h: number, o: { color?: string; leaves?: number; sway?: number; seed?: number; bulbs?: boolean } = {}): string {
  const color = o.color ?? R.kelp;
  const ln = darken(color, 0.36);
  const sway = o.sway ?? 18;
  const r = rng(o.seed ?? 1);
  const pts: Array<[number, number]> = [];
  const steps = 6;
  for (let i = 0; i <= steps; i++) pts.push([x + Math.sin(i * 1.3 + (o.seed ?? 1)) * sway * (i / steps), base - (h * i) / steps]);
  let d = `M${n(pts[0][0])} ${n(pts[0][1])}`;
  for (let i = 1; i < pts.length; i++) {
    const [px, py] = pts[i - 1];
    const [cx, cy] = pts[i];
    d += `Q${n(px + (cx - px) * 0.2 + (i % 2 ? 6 : -6))} ${n((py + cy) / 2)} ${n(cx)} ${n(cy)}`;
  }
  let leaves = '';
  const count = o.leaves ?? Math.max(3, Math.round(h / 40));
  for (let i = 0; i < count; i++) {
    const t = (i + 0.7) / (count + 0.4);
    const idx = Math.min(steps - 1, Math.floor(t * steps));
    const f = t * steps - idx;
    const ax = pts[idx][0] + (pts[idx + 1][0] - pts[idx][0]) * f;
    const ay = pts[idx][1] + (pts[idx + 1][1] - pts[idx][1]) * f;
    const side = i % 2 ? 1 : -1;
    const len = 34 + r() * 18;
    const lw = 9 + r() * 4;
    const ex = ax + side * len * 0.8;
    const ey = ay - len * 0.75;
    const leaf = `M${n(ax)} ${n(ay)}C${n(ax + side * lw)} ${n(ay - lw * 1.4)} ${n(ex - side * 2)} ${n(ey + lw)} ${n(ex)} ${n(ey)}C${n(ex - side * lw * 1.6)} ${n(ey + 2)} ${n(ax - side * 4)} ${n(ay - lw)} ${n(ax)} ${n(ay)}Z`;
    leaves += path(leaf, color, stroke(ln, 3)) + path(`M${n(ax)} ${n(ay)}Q${n(ax + side * len * 0.4)} ${n(ay - len * 0.3)} ${n(ex - side * 4)} ${n(ey + 4)}`, 'none', { ...stroke(lighten(color, 0.45), 2.2), opacity: 0.8 });
    if (o.bulbs !== false && i % 2 === 0) leaves += circle(ax + side * 5, ay - 3, 5, lighten(color, 0.2), stroke(ln, 2.4));
  }
  return path(d, 'none', stroke(ln, 11)) + path(d, 'none', stroke(color, 6)) + leaves;
}

/** A tuft of sea grass on (x, base). */
export function seaGrass(x: number, base: number, s: number, color: string = R.mint, blades = 5, o: { flip?: boolean } = {}): string {
  const ln = darken(color, 0.34);
  let a = '';
  for (let i = 0; i < blades; i++) {
    const t = blades === 1 ? 0.5 : i / (blades - 1);
    const bx = (t - 0.5) * 34;
    const hh = 46 + Math.sin(t * Math.PI) * 30;
    const lean = (t - 0.5) * 40 + 8;
    a += path(`M${n(bx - 5)} 0Q${n(bx - 4 + lean * 0.3)} ${n(-hh * 0.6)} ${n(bx + lean)} ${n(-hh)}Q${n(bx + 4 + lean * 0.4)} ${n(-hh * 0.55)} ${n(bx + 5)} 0Z`, i % 2 ? color : lighten(color, 0.2), stroke(ln, 2.8));
  }
  return place(a, x, base, s, !!o.flip);
}

/* ------------------------------------------------------------------ shells & sea-floor critters */

/** Scallop shell centred on (x, y). `ridges` 3–9. ≈ 40 wide at s = 1. */
export function scallop(x: number, y: number, s: number, color: string = R.peach, o: { rot?: number; ridges?: number } = {}): string {
  const ln = darken(color, 0.32);
  const k = Math.max(3, o.ridges ?? 6);
  let rim = 'M-6 12';
  for (let i = 0; i <= k; i++) {
    const ang = -168 + (156 * i) / k;
    const [px, py] = polar(0, 12, 26, ang);
    if (i === 0) rim += `L${n(px)} ${n(py)}`;
    else {
      const [mx, my] = polar(0, 12, 30, ang - 78 / k);
      rim += `Q${n(mx)} ${n(my)} ${n(px)} ${n(py)}`;
    }
  }
  rim += 'L6 12Z';
  let ridges = '';
  for (let i = 1; i < k; i++) {
    const [px, py] = polar(0, 12, 24, -168 + (156 * i) / k);
    ridges += `M0 12L${n(px)} ${n(py)}`;
  }
  const a =
    path(rim, color, stroke(ln, 3)) +
    path(ridges, 'none', { ...stroke(ln, 2), opacity: 0.55 }) +
    path('M-10 12L-12 20H12L10 12Z', lighten(color, 0.2), stroke(ln, 3)) +
    shine(-9, -4, 4, 2.6, -40, 0.6);
  return place(a, x, y, s, false, o.rot ?? 0);
}

/** Spiral (snail-like) shell centred on (x, y). ≈ 44 wide at s = 1. */
export function spiralShell(x: number, y: number, s: number, color: string = R.lilac, o: { flip?: boolean; rot?: number; stripe?: string } = {}): string {
  const ln = darken(color, 0.32);
  const st = o.stripe ?? lighten(color, 0.5);
  const a =
    path('M-22 10C-26 -4 -16 -18 0 -18C16 -18 24 -6 22 6C20 14 10 16 4 12L-22 12Z', color, stroke(ln, 3)) +
    path('M2 8C-6 8 -8 -6 0 -8C8 -10 12 0 6 2C2 4 0 0 2 -2', 'none', stroke(ln, 2.6)) +
    path('M-16 0Q-12 -10 -4 -13M-18 8Q-12 2 -10 -4', 'none', { ...stroke(st, 2.6), opacity: 0.9 }) +
    path('M-22 12L-30 14Q-26 8 -22 8Z', color, stroke(ln, 2.6)) +
    shine(-8, -11, 4, 2.4, -20, 0.6);
  return place(a, x, y, s, !!o.flip, o.rot ?? 0);
}

export type ShellKind = 'scallop' | 'spiral';

/** Either shell kind, for "shape" differences. */
export const shell = (x: number, y: number, s: number, color: string, kind: ShellKind = 'scallop', rot = 0): string =>
  kind === 'scallop' ? scallop(x, y, s, color, { rot }) : spiralShell(x, y, s, color, { rot });

export interface StarfishOpts {
  /** Number of arms (count differences!). Default 5. */
  arms?: number;
  rot?: number;
  /** Little bumps along the arms. */
  dots?: boolean;
  /** A tiny face (mood) in the middle, or false. */
  mood?: Mood | false;
  dotColor?: string;
}

/** Plump starfish with rounded arm tips, centred on (x, y), outer radius r. */
export function starfish(x: number, y: number, r: number, color: string = R.coral, o: StarfishOpts = {}): string {
  const ln = darken(color, 0.32);
  const arms = Math.max(3, o.arms ?? 5);
  const rot = ((o.rot ?? 0) - 90) * (Math.PI / 180);
  const ri = r * 0.42;
  const w = r * 0.16;
  const step = (Math.PI * 2) / arms;
  let d = '';
  let dots = '';
  for (let i = 0; i < arms; i++) {
    const a = rot + i * step;
    const dx = Math.cos(a);
    const dy = Math.sin(a);
    const px = -dy;
    const py = dx;
    const tx = dx * (r - w);
    const ty = dy * (r - w);
    const v0 = [Math.cos(a - step / 2) * ri, Math.sin(a - step / 2) * ri];
    const v1 = [Math.cos(a + step / 2) * ri, Math.sin(a + step / 2) * ri];
    const mid = r * 0.6;
    const cw = r * 0.2;
    if (i === 0) d += `M${n(v0[0])} ${n(v0[1])}`;
    d += `Q${n(dx * mid - px * cw)} ${n(dy * mid - py * cw)} ${n(tx - px * w)} ${n(ty - py * w)}`;
    d += `A${n(w)} ${n(w)} 0 0 1 ${n(tx + px * w)} ${n(ty + py * w)}`;
    d += `Q${n(dx * mid + px * cw)} ${n(dy * mid + py * cw)} ${n(v1[0])} ${n(v1[1])}`;
    if (o.dots !== false) for (const k of [0.42, 0.62, 0.8]) dots += circle(dx * r * k, dy * r * k, r * 0.055, o.dotColor ?? lighten(color, 0.55));
  }
  d += 'Z';
  let a = path(d, color, stroke(ln, Math.max(2.4, r * 0.08))) + dots;
  a += shine(-r * 0.22, -r * 0.24, r * 0.12, r * 0.07, -30, 0.5);
  const art = place(a, 0, 0, 1, false, 0);
  const faceArt = o.mood ? face({ x: 0, y: -r * 0.04, s: r / 52, mood: o.mood, gap: 12 }) : '';
  return place(art + faceArt, x, y, 1);
}

/** Spiky (but friendly) sea urchin on (x, base). */
export function urchin(x: number, base: number, s: number, color: string = R.lilacDeep, o: { spikes?: number; tip?: string } = {}): string {
  const ln = darken(color, 0.3);
  const k = Math.max(6, o.spikes ?? 13);
  let spikes = '';
  for (let i = 0; i < k; i++) {
    const ang = -180 + (180 * (i + 0.5)) / k;
    const [x0, y0] = polar(0, -14, 16, ang);
    const [x1, y1] = polar(0, -14, 36 + (i % 2) * 6, ang);
    spikes += `M${n(x0)} ${n(y0)}L${n(x1)} ${n(y1)}`;
  }
  const a =
    sshadow(0, 0, 28, 5) +
    path(spikes, 'none', stroke(ln, 6)) +
    path(spikes, 'none', stroke(o.tip ?? lighten(color, 0.35), 3)) +
    path('M-24 0C-26 -20 -14 -32 0 -32C14 -32 26 -20 24 0Q0 4 -24 0Z', color, stroke(ln, 3.5)) +
    shine(-9, -22, 6, 3.5, -30, 0.5);
  return place(a, x, base, s);
}

/* ------------------------------------------------------------------ bubbles */

/** One shiny bubble. */
export function bubble(x: number, y: number, r: number, opacity = 1): string {
  return g(
    circle(x, y, r, url('rfBubble'), stroke('#FFFFFF', Math.max(1.4, r * 0.14))) +
      path(`M${n(x - r * 0.55)} ${n(y - r * 0.1)}A${n(r * 0.58)} ${n(r * 0.58)} 0 0 1 ${n(x - r * 0.05)} ${n(y - r * 0.6)}`, 'none', { ...stroke('#FFFFFF', Math.max(1.2, r * 0.16)), opacity: 0.9 }) +
      circle(x + r * 0.35, y + r * 0.35, r * 0.1, '#FFFFFF', { opacity: 0.8 }),
    { opacity: opacity === 1 ? undefined : opacity },
  );
}

/** Deterministic scatter of bubbles in a box. */
export function bubbles(seed: number, count: number, box: { x: number; y: number; w: number; h: number }, o: { min?: number; max?: number; opacity?: number } = {}): string {
  const r = rng(seed + 11);
  const min = o.min ?? 4;
  const max = o.max ?? 11;
  return g(
    scatter(seed, count, box, max * 2.2)
      .map(([x, y]) => bubble(x, y, min + r() * (max - min), o.opacity ?? 0.9))
      .join(''),
  );
}

/** A rising column of `count` bubbles from (x, y), growing as they go up. Returns the centres too via bubbleTrailPoints. */
export function bubbleTrail(x: number, y: number, count = 4, s = 1, seed = 1): string {
  return bubbleTrailPoints(x, y, count, s, seed)
    .map(([bx, by, br]) => bubble(bx, by, br))
    .join('');
}

/** Centres and radii of a bubbleTrail (for counting badges). */
export function bubbleTrailPoints(x: number, y: number, count = 4, s = 1, seed = 1): Array<[number, number, number]> {
  const r = rng(seed);
  const out: Array<[number, number, number]> = [];
  let yy = y;
  for (let i = 0; i < count; i++) {
    const br = (4 + i * 2.2) * s;
    yy -= br * 2 + 6 * s;
    out.push([x + (r() - 0.5) * 14 * s, yy, br]);
  }
  return out;
}

/* ------------------------------------------------------------------ treasure */

/** A gold coin centred on (x, y). */
export const coin = (x: number, y: number, r: number): string =>
  circle(x, y, r, url('rfGold'), stroke(R.goldDeep, Math.max(1.6, r * 0.2))) + circle(x, y, r * 0.55, 'none', { ...stroke(R.goldDeep, Math.max(1, r * 0.12)), opacity: 0.6 }) + circle(x - r * 0.3, y - r * 0.3, r * 0.18, '#FFFFFF', { opacity: 0.8 });

/** A faceted gem centred on (x, y). */
export function gem(x: number, y: number, r: number, color: string = R.brights[0]): string {
  const ln = darken(color, 0.34);
  return (
    path(`M${n(x - r)} ${n(y - r * 0.3)}L${n(x - r * 0.5)} ${n(y - r * 0.85)}H${n(x + r * 0.5)}L${n(x + r)} ${n(y - r * 0.3)}L${n(x)} ${n(y + r)}Z`, color, stroke(ln, Math.max(1.6, r * 0.16))) +
    path(`M${n(x - r)} ${n(y - r * 0.3)}H${n(x + r)}M${n(x - r * 0.4)} ${n(y - r * 0.3)}L${n(x)} ${n(y + r)}L${n(x + r * 0.4)} ${n(y - r * 0.3)}`, 'none', { ...stroke(ln, Math.max(1, r * 0.1)), opacity: 0.5 }) +
    path(`M${n(x - r * 0.55)} ${n(y - r * 0.55)}L${n(x - r * 0.3)} ${n(y - r * 0.72)}`, 'none', { ...stroke('#FFFFFF', Math.max(1.4, r * 0.16)), opacity: 0.85 })
  );
}

/** A shiny pearl centred on (x, y). */
export const pearl = (x: number, y: number, r: number, color: string = R.pearl): string =>
  circle(x, y, r, color === R.pearl ? url('rfPearl') : color, stroke(darken(color, 0.28), Math.max(1.4, r * 0.16))) + circle(x - r * 0.35, y - r * 0.35, r * 0.28, '#FFFFFF', { opacity: 0.9 });

export interface ChestOpts {
  open?: boolean;
  /** Wood colour (fill), default warm wood gradient. */
  wood?: string;
  /** Metal trim colour. */
  trim?: string;
  /** Gems on top of the coins when open (colours, in order). */
  gems?: string[];
  /** Coin pile inside when open. */
  coins?: boolean;
  /** Warm glow behind an open chest. */
  glow?: boolean;
  /** Pearl necklace hanging over the edge (colour) or false. */
  necklace?: string | false;
}

/** Positions (local, before placing) of chest gems so levels can count them. */
export const CHEST_GEM_SLOTS: Array<[number, number]> = [
  [-22, -66],
  [4, -72],
  [26, -64],
  [-8, -58],
  [16, -56],
];

/** Sunken treasure chest standing on (x, base). ≈ 120 wide × 90 tall at s = 1 (closed). */
export function chest(x: number, base: number, s: number, o: ChestOpts = {}): string {
  const wood = o.wood ?? url('rfWood');
  const wl = o.wood ? darken(o.wood, 0.36) : R.woodLine;
  const trim = o.trim ?? R.gold;
  const tl = darken(trim, 0.34);
  let a = '';
  if (o.open && o.glow !== false) a += circle(0, -70, 80, url('rfGlow'));
  a += sshadow(0, 0, 66, 9);
  if (o.open) {
    // lid swung back (we see its inside)
    a += path('M-56 -54L-50 -104Q0 -118 50 -104L56 -54Z', wood, stroke(wl, 4)) + path('M-46 -60L-42 -96Q0 -106 42 -96L46 -60Z', darken(o.wood ?? R.wood, 0.25));
    a += path('M-53 -80L53 -80', 'none', stroke(tl, 8)) + path('M-53 -80L53 -80', 'none', stroke(trim, 4));
    // treasure mound
    if (o.coins !== false) {
      a += path('M-50 -52C-44 -70 -20 -76 0 -76C22 -76 44 -70 50 -52Z', url('rfGold'), stroke(R.goldDeep, 3.5));
      for (const [cx, cy] of [
        [-34, -58],
        [-14, -66],
        [10, -64],
        [32, -58],
        [-2, -56],
        [22, -54],
        [-24, -54],
      ])
        a += coin(cx, cy, 7);
    }
    (o.gems ?? [R.brights[0], R.brights[2], R.brights[4]]).slice(0, CHEST_GEM_SLOTS.length).forEach((c, i) => (a += gem(CHEST_GEM_SLOTS[i][0], CHEST_GEM_SLOTS[i][1], 8, c)));
    if (o.necklace) a += path('M-40 -54Q-50 -30 -62 -24', 'none', { ...stroke(o.necklace, 6), 'stroke-dasharray': '0.1 8', 'stroke-linecap': 'round' }) + path('M-40 -54Q-50 -30 -62 -24', 'none', { ...stroke(darken(o.necklace, 0.25), 1.2), opacity: 0.4 });
  }
  // box
  a += rect(-58, -56, 116, 56, 8, wood, stroke(wl, 4));
  a += path('M-56 -30H56', 'none', { ...stroke(wl, 2.4), opacity: 0.5 });
  for (const bx of [-40, 40]) a += rect(bx - 6, -56, 12, 56, 3, trim, stroke(tl, 3));
  if (!o.open) {
    a += path('M-58 -54L-56 -84Q0 -110 56 -84L58 -54Z', wood, stroke(wl, 4));
    a += path('M-46 -96Q0 -112 46 -96', 'none', { ...stroke('#FFFFFF', 3), opacity: 0.35 });
    for (const bx of [-40, 40]) a += path(`M${bx - 6} -54L${bx - 6} -${bx < 0 ? 92 : 92}Q${bx} -${95} ${bx + 6} -92L${bx + 6} -54Z`, trim, stroke(tl, 3));
    a += rect(-60, -60, 120, 9, 4, trim, stroke(tl, 3));
  } else a += rect(-60, -60, 120, 9, 4, trim, stroke(tl, 3));
  // lock
  a += rect(-10, -62, 20, 22, 5, trim, stroke(tl, 3)) + path('M0 -55V-47', 'none', stroke(tl, 3.4)) + circle(0, -56, 2.6, tl);
  a += shine(-40, -44, 8, 4, -20, 0.4);
  return place(a, x, base, s);
}

/** Old ship anchor lying/standing on (x, base). `rot` tilts it (lean on the sand). */
export function anchor(x: number, base: number, s: number, o: { color?: string; rot?: number; rope?: string | false; flip?: boolean } = {}): string {
  const color = o.color ?? '#A8B2DE';
  const ln = darken(color, 0.36);
  const d = 'M0 -108V-6M-30 -88H30M-46 -34Q-44 -4 0 -4Q44 -4 46 -34';
  let a = path(d, 'none', stroke(ln, 15)) + circle(0, -118, 12, 'none', stroke(ln, 13));
  a += path('M-46 -34L-56 -26M-46 -34L-40 -22M46 -34L56 -26M46 -34L40 -22', 'none', stroke(ln, 13));
  a += path(d, 'none', stroke(color, 8)) + circle(0, -118, 12, 'none', stroke(color, 6));
  a += path('M-46 -34L-56 -26M-46 -34L-40 -22M46 -34L56 -26M46 -34L40 -22', 'none', stroke(color, 6));
  a += circle(-30, -88, 6, color, stroke(ln, 3)) + circle(30, -88, 6, color, stroke(ln, 3));
  a += path('M-2 -100V-20', 'none', { ...stroke('#FFFFFF', 2.5), opacity: 0.5 });
  if (o.rope !== false) {
    const rc = o.rope ?? '#F2D3A6';
    a += path('M8 -126C30 -150 60 -120 50 -96C42 -80 62 -66 76 -70', 'none', stroke(darken(rc, 0.35), 8)) + path('M8 -126C30 -150 60 -120 50 -96C42 -80 62 -66 76 -70', 'none', { ...stroke(rc, 4.5), 'stroke-dasharray': '5 3' });
  }
  return sshadow(x, base, 50 * s, 7 * s) + place(a, x, base, s, !!o.flip, o.rot ?? 0);
}

/** Old brass diving helmet resting on the sand at (x, base). Front porthole + two side ones. */
export function diverHelmet(x: number, base: number, s: number, o: { color?: string; glass?: string; plant?: string | false; flip?: boolean } = {}): string {
  const color = o.color ?? R.brass;
  const fill = o.color ? color : url('rfBrass');
  const ln = darken(color, 0.4);
  const glass = o.glass ?? '#BDEFF2';
  let a = sshadow(0, 0, 60, 8);
  a += path('M-56 0Q-58 -20 -44 -26H44Q58 -20 56 0Z', fill, stroke(ln, 4)); // shoulder plate
  for (const bx of [-40, -20, 20, 40]) a += circle(bx, -12, 3.2, lighten(color, 0.4), stroke(ln, 1.6));
  a += circle(0, -70, 46, fill, stroke(ln, 4));
  a += shine(-26, -96, 12, 7, -35, 0.55);
  // side portholes
  for (const sx of [-1, 1]) a += circle(sx * 38, -66, 10, glass, stroke(ln, 4)) + circle(sx * 38 - 3, -69, 3, '#FFFFFF', { opacity: 0.7 });
  // front window
  a += circle(0, -66, 25, lighten(color, 0.3), stroke(ln, 4)) + circle(0, -66, 18, glass, stroke(ln, 3));
  a += path('M-18 -66H18M0 -84V-48', 'none', stroke(ln, 3));
  a += path('M-12 -76Q-8 -82 -2 -82', 'none', { ...stroke('#FFFFFF', 3), opacity: 0.8 });
  a += rect(-10, -122, 20, 10, 4, lighten(color, 0.2), stroke(ln, 3));
  if (o.plant) a += path('M30 -108Q40 -130 32 -150M30 -108Q22 -126 12 -132', 'none', stroke(darken(o.plant, 0.34), 7)) + path('M30 -108Q40 -130 32 -150M30 -108Q22 -126 12 -132', 'none', stroke(o.plant, 3.5));
  return place(a, x, base, s, !!o.flip);
}

/** Oyster on (x, base), open, with `pearls` pearls (0–5) on its tongue. ≈ 90 wide at s = 1. */
export function oyster(x: number, base: number, s: number, o: { pearls?: number; pearl?: string; color?: string; open?: boolean } = {}): string {
  const color = o.color ?? '#D6C8F2';
  const ln = darken(color, 0.36);
  const count = Math.max(0, Math.min(5, o.pearls ?? 1));
  let a = sshadow(0, 0, 50, 7);
  if (o.open !== false) {
    a += path('M-44 -24C-50 -56 -20 -76 6 -74C34 -72 50 -52 44 -24Z', color, stroke(ln, 3.5));
    a += path('M-34 -30C-36 -52 -16 -64 4 -62C26 -60 38 -46 34 -30Z', lighten(color, 0.45));
    a += path('M-26 -40Q0 -54 26 -42M-30 -52Q0 -68 28 -54', 'none', { ...stroke(ln, 2), opacity: 0.35 });
  }
  a += path('M-46 -22C-46 -6 -26 0 0 0C26 0 46 -6 46 -22Z', color, stroke(ln, 3.5));
  a += path('M-38 -22C-30 -14 30 -14 38 -22', 'none', { ...stroke('#FFDDE8', 7) });
  const slots = range(count).map((i) => (count === 1 ? 0 : -24 + (48 * i) / (count - 1)));
  for (const px of slots) a += pearl(px, -28, count > 3 ? 7 : 9, o.pearl ?? R.pearl);
  a += path('M-38 -10Q0 -2 38 -10', 'none', { ...stroke(ln, 2), opacity: 0.4 });
  return place(a, x, base, s);
}

/** Message in a bottle centred on (x, y). */
export function bottle(x: number, y: number, s: number, o: { glass?: string; cork?: string; note?: boolean; rot?: number } = {}): string {
  const glass = o.glass ?? '#A8E8D8';
  const ln = darken(glass, 0.4);
  let a = path('M-36 -14Q-40 0 -36 14H14Q22 10 28 6H38V-6H28Q22 -10 14 -14Z', glass, { ...stroke(ln, 3.5), opacity: 0.95 });
  if (o.note !== false) a += path('M-26 -7H6V7H-26Z', '#FFF6DE', stroke('#D9B88A', 2)) + path('M-20 -2H0M-20 3H-4', 'none', stroke('#D9B88A', 1.6)) + path('M6 -5V5', 'none', stroke('#F08AA0', 3));
  a += rect(38, -6, 10, 12, 3, o.cork ?? R.wood, stroke(R.woodLine, 2.6));
  a += path('M-30 -9Q-10 -12 10 -10', 'none', { ...stroke('#FFFFFF', 3), opacity: 0.7 });
  return place(a, x, y, s, false, o.rot ?? -12);
}

/* ------------------------------------------------------------------ vehicles */

export interface SubOpts {
  color?: string;
  /** Number of portholes along the side (1–4). */
  portholes?: number;
  periscope?: boolean;
  flip?: boolean;
  /** Headlight beam. */
  light?: boolean;
  fin?: string;
  /** Who looks out of the front window: markup drawn around (0,0) local, or false. */
  window?: string | false;
}

/** Little round submarine centred on (x, y), nose to the right. ≈ 190 wide at s = 1. */
export function submarine(x: number, y: number, s: number, o: SubOpts = {}): string {
  const color = o.color ?? R.lemon;
  const ln = darken(color, 0.36);
  const fin = o.fin ?? R.coral;
  const fl = darken(fin, 0.34);
  let a = '';
  if (o.light) a += path('M92 -4L250 -60V60Z', '#FFFBD8', { opacity: 0.45 });
  // propeller + tail fins
  a += path('M-96 -4L-112 -26Q-118 -10 -112 0Q-118 10 -112 26L-96 4Z', fin, stroke(fl, 3.5));
  a += path('M-70 -34Q-84 -52 -94 -46Q-92 -34 -80 -26ZM-70 34Q-84 52 -94 46Q-92 34 -80 26Z', fin, stroke(fl, 3.5));
  // tower + periscope
  if (o.periscope !== false) a += path('M10 -66V-92H26', 'none', stroke(ln, 10)) + path('M10 -66V-92H26', 'none', stroke(lighten(color, 0.2), 5)) + rect(24, -98, 10, 12, 3, fin, stroke(fl, 2.6));
  a += path('M-26 -40Q-24 -70 4 -70Q30 -70 32 -40Z', color, stroke(ln, 4));
  // body
  a += path('M-96 0C-96 -36 -50 -52 0 -52C60 -52 100 -34 100 0C100 34 60 52 0 52C-50 52 -96 36 -96 0Z', color, stroke(ln, 4));
  a += path('M-80 22Q0 44 84 22', 'none', { ...stroke(darken(color, 0.12), 6), opacity: 0.4 });
  a += shine(-40, -32, 26, 8, -10, 0.5);
  // portholes
  const count = Math.max(0, Math.min(4, o.portholes ?? 3));
  for (let i = 0; i < count; i++) {
    const px = -58 + i * 30;
    a += circle(px, -2, 11, '#BDEFF2', stroke(ln, 4)) + circle(px - 3, -5, 3, '#FFFFFF', { opacity: 0.8 });
  }
  // big front window
  a += circle(62, -4, 26, lighten(color, 0.35), stroke(ln, 4)) + circle(62, -4, 19, '#CFF6F6', stroke(ln, 3));
  if (o.window) a += place(o.window, 62, -4, 1);
  a += path('M50 -14Q56 -20 64 -20', 'none', { ...stroke('#FFFFFF', 3), opacity: 0.85 });
  return place(a, x, y, s, !!o.flip);
}

/** Tiny sailboat floating on a waterline at (x, y). ≈ 120 wide at s = 1. */
export function sailboat(x: number, y: number, s: number, o: { hull?: string; sail?: string; stripe?: string; flag?: string | false; flip?: boolean } = {}): string {
  const hull = o.hull ?? R.coral;
  const hl = darken(hull, 0.34);
  const sail = o.sail ?? '#FFFFFF';
  const sl = darken(sail === '#FFFFFF' ? '#D9D2F0' : sail, 0.3);
  let a = path('M2 -18V-120', 'none', stroke(R.woodLine, 5));
  a += path('M8 -116Q50 -70 58 -26H8Z', sail, stroke(sl, 3.5)) + path('M-4 -104Q-34 -64 -42 -30H-4Z', sail, stroke(sl, 3.5));
  if (o.stripe) a += path('M8 -60H44', 'none', stroke(o.stripe, 7));
  if (o.flag) a += path('M2 -120L24 -114L2 -106Z', o.flag, stroke(darken(o.flag, 0.32), 2.4));
  a += path('M-60 -24H62L46 6Q0 14 -46 6Z', hull, stroke(hl, 4)) + path('M-52 -14H54', 'none', { ...stroke('#FFFFFF', 4), opacity: 0.7 });
  return place(a, x, y, s, !!o.flip);
}

/* ------------------------------------------------------------------ jellyfish */

export interface JellyOpts {
  /** Soft glow around it (great for night scenes). */
  glow?: boolean;
  /** Number of ribbon tentacles (2–7). */
  tentacles?: number;
  /** A face, or false. Default 'happy'. */
  mood?: Mood | false;
  flip?: boolean;
  /** Dots on the bell. */
  spots?: boolean;
}

/** Jellyfish centred on its bell at (x, y). ≈ 70 wide × 130 tall at s = 1. */
export function jellyfish(x: number, y: number, s: number, color: string = R.lilac, o: JellyOpts = {}): string {
  const ln = darken(color, 0.32);
  const count = Math.max(2, Math.min(7, o.tentacles ?? 4));
  let a = o.glow ? softGlow(0, 10, 90, lighten(color, 0.25), 1.2) : '';
  let tent = '';
  for (let i = 0; i < count; i++) {
    const tx = -24 + (48 * i) / (count - 1);
    const len = 64 + ((i * 37) % 3) * 12;
    const d = `M${n(tx)} 6q${i % 2 ? 10 : -10} ${n(len * 0.25)} 0 ${n(len * 0.5)}t0 ${n(len * 0.5)}`;
    tent += path(d, 'none', { ...stroke(ln, 6), opacity: 0.9 }) + path(d, 'none', stroke(lighten(color, 0.35), 2.6));
  }
  a += tent;
  a += path('M-34 4C-38 -30 -20 -46 0 -46C20 -46 38 -30 34 4Q28 12 22 4Q16 12 11 4Q6 12 0 4Q-6 12 -11 4Q-16 12 -22 4Q-28 12 -34 4Z', color, { ...stroke(ln, 3.5), opacity: o.glow ? 1 : 0.96 });
  a += path('M-26 -2Q0 6 26 -2', 'none', { ...stroke(lighten(color, 0.45), 3), opacity: 0.8 });
  if (o.spots) for (const [sx, sy, sr] of [[-18, -28, 3.4], [16, -32, 3], [22, -18, 2.4]] as const) a += circle(sx, sy, sr, lighten(color, 0.55));
  a += shine(-16, -30, 8, 5, -35, 0.6);
  if (o.mood !== false) a += face({ x: 0, y: -18, s: 0.58, mood: o.mood ?? 'happy', gap: 14 });
  return place(a, x, y, s, !!o.flip);
}

/* ------------------------------------------------------------------ above the surface */

/** Sky + sea + wavelets for views above the water. `horizon` = y of the sea line. */
export function seaView(horizon: number, o: { w?: number; h?: number; sky?: string; sea?: string; seed?: number } = {}): string {
  const w = o.w ?? 800;
  const h = o.h ?? 600;
  let s = rect(0, 0, w, horizon + 4, 0, o.sky ?? url('rfSky'));
  s += rect(0, horizon, w, h - horizon, 0, o.sea ?? url('rfSea'));
  s += path(`M0 ${horizon}H${w}`, 'none', { ...stroke('#FFFFFF', 3), opacity: 0.8 });
  s += wavelets(o.seed ?? 4, Math.round(w / 60), { x: 10, y: horizon + 14, w: w - 20, h: h - horizon - 20 });
  return s;
}

/** Little white wave marks scattered on open sea. */
export function wavelets(seed: number, count: number, box: { x: number; y: number; w: number; h: number }, color = '#FFFFFF'): string {
  const r = rng(seed + 5);
  return g(
    scatter(seed, count, box, 40)
      .map(([x, y]) => {
        const k = 0.6 + ((y - box.y) / box.h) * 0.8;
        const w = (14 + r() * 10) * k;
        return path(`M${n(x - w)} ${n(y)}q${n(w / 2)} ${n(-7 * k)} ${n(w)} 0t${n(w)} 0`, 'none', { ...stroke(color, 3 * k), opacity: 0.8 });
      })
      .join(''),
  );
}

/** Palm tree on (x, base), `h` tall. */
export function palm(x: number, base: number, h: number, o: { lean?: number; leaf?: string; coconuts?: number; flip?: boolean } = {}): string {
  const lean = o.lean ?? 26;
  const leaf = o.leaf ?? '#7ED69B';
  const ll = darken(leaf, 0.38);
  const top: [number, number] = [lean, -h];
  const trunk = `M0 0Q${n(lean * 0.1)} ${n(-h * 0.55)} ${n(top[0])} ${n(top[1])}`;
  let a = path(trunk, 'none', stroke(R.woodLine, 16)) + path(trunk, 'none', stroke(R.wood, 10));
  for (let i = 1; i < 6; i++) {
    const t = i / 6;
    const px = lean * t * t * 0.95 + lean * 0.05 * t;
    a += path(`M${n(px - 5)} ${n(-h * t)}q5 3 10 0`, 'none', stroke(R.woodLine, 2.4));
  }
  const fronds: Array<[number, number]> = [
    [-150, 1],
    [-115, 0.9],
    [-65, 0.9],
    [-30, 1],
    [10, 0.75],
    [170, 0.75],
  ];
  for (const [ang, k] of fronds) {
    const len = h * 0.62 * k;
    const [ex, ey] = polar(top[0], top[1], len, ang);
    const droop = ang < -90 || ang > 90 ? -1 : 1;
    const [mx, my] = polar(top[0], top[1], len * 0.55, ang - 22 * droop);
    const [m2x, m2y] = polar(top[0], top[1], len * 0.5, ang + 10 * droop);
    a += path(`M${n(top[0])} ${n(top[1])}Q${n(mx)} ${n(my - 12)} ${n(ex)} ${n(ey + 10)}Q${n(m2x)} ${n(m2y + 6)} ${n(top[0])} ${n(top[1])}Z`, leaf, stroke(ll, 3.4));
    a += path(`M${n(top[0])} ${n(top[1])}Q${n((mx + m2x) / 2)} ${n((my + m2y) / 2 - 2)} ${n(ex)} ${n(ey + 10)}`, 'none', { ...stroke(ll, 2), opacity: 0.6 });
  }
  const nuts = Math.max(0, Math.min(3, o.coconuts ?? 2));
  for (let i = 0; i < nuts; i++) a += circle(top[0] - 8 + i * 9, top[1] + 8 + (i % 2) * 4, 7, '#B98A62', stroke(R.woodLine, 2.6));
  return place(a, x, base, 1, !!o.flip);
}

export interface LighthouseOpts {
  /** Lighthouse body colour and stripe colour. */
  body?: string;
  stripe?: string;
  /** Number of stripes (1–4). */
  stripes?: number;
  /** Lamp lit (glow beams). */
  lit?: boolean;
  roof?: string;
  palms?: number;
  door?: string;
}

/** A little lighthouse island; (x, base) is where the island meets the sea. ≈ 260 wide × 240 tall at s = 1. */
export function lighthouseIsland(x: number, base: number, s: number, o: LighthouseOpts = {}): string {
  const body = o.body ?? '#FFFFFF';
  const bl = darken(body === '#FFFFFF' ? '#CFC6E6' : body, 0.3);
  const stripe = o.stripe ?? R.coral;
  const roof = o.roof ?? R.coralDeep;
  let a = '';
  // island
  a += path('M-130 6C-110 -30 -60 -44 0 -44C70 -44 112 -30 132 6Z', url('rfIsland'), stroke(R.sandLine, 4));
  a += path('M-98 -24C-70 -42 -30 -48 -6 -46Q-40 -36 -60 -26Z', '#9EE0A6', stroke(darken('#9EE0A6', 0.36), 3));
  a += reefRockInline(96, 4, 40, 22);
  if ((o.palms ?? 1) > 0) a += palm(-70, -26, 110, { lean: -30, flip: false });
  if ((o.palms ?? 1) > 1) a += palm(84, -22, 86, { lean: 24 });
  // tower
  if (o.lit) a += path('M0 -192L-150 -222Q-160 -192 -150 -162ZM0 -192L150 -222Q160 -192 150 -162Z', '#FFF6C2', { opacity: 0.4 }) + softGlow(0, -192, 60, '#FFF3B0', 1.3);
  a += path('M-30 -40L-22 -170H22L30 -40Z', body, stroke(bl, 4));
  const k = Math.max(1, Math.min(4, o.stripes ?? 2));
  for (let i = 0; i < k; i++) {
    const y0 = -66 - i * 34;
    const y1 = y0 - 16;
    const hw0 = 30 - ((-40 - y0) / 130) * 8;
    const hw1 = 30 - ((-40 - y1) / 130) * 8;
    a += path(`M${n(-hw0)} ${y0}L${n(-hw1)} ${y1}H${n(hw1)}L${n(hw0)} ${y0}Z`, stripe, stroke(darken(stripe, 0.32), 3));
  }
  a += path('M-30 -40L-22 -170H22L30 -40Z', 'none', stroke(bl, 4));
  a += path('M-9 -40V-58Q0 -66 9 -58V-40Z', o.door ?? R.woodDeep, stroke(R.woodLine, 3));
  a += path('M-16 -150L-12 -60', 'none', { ...stroke('#FFFFFF', 4), opacity: 0.5 });
  // gallery + lamp room + roof
  a += rect(-32, -178, 64, 10, 4, roof, stroke(darken(roof, 0.32), 3));
  a += rect(-18, -206, 36, 28, 5, o.lit ? '#FFF2A8' : '#D9F3F6', stroke(bl, 3.5)) + path('M0 -206V-178', 'none', stroke(bl, 2.6));
  a += path('M-26 -204Q0 -238 26 -204Z', roof, stroke(darken(roof, 0.32), 3.5)) + circle(0, -228, 5, roof, stroke(darken(roof, 0.32), 2.6));
  return place(a, x, base, s);
}

/** Small rock used on islands (local helper, no shadow). */
function reefRockInline(x: number, base: number, w: number, h: number): string {
  return path(`M${x - w / 2} ${base}Q${x - w / 2} ${base - h} ${x} ${base - h}Q${x + w / 2} ${base - h} ${x + w / 2} ${base}Z`, '#E2DDF8', stroke(R.rockLine, 3));
}

/** Sandcastle on (x, base). `towers` 1–4, flag colour or false. ≈ 150 wide × 120 tall at s = 1 (3 towers). */
export function sandcastle(x: number, base: number, s: number, o: { towers?: number; flag?: string | false; shells?: boolean; door?: boolean } = {}): string {
  const fill = '#FFDFAE';
  const ln = R.sandLine;
  const count = Math.max(1, Math.min(4, o.towers ?? 3));
  const slots: Array<[number, number, number]> = [
    [0, 96, 26],
    [-50, 70, 22],
    [50, 70, 22],
    [-86, 50, 18],
  ];
  let a = sshadow(0, 0, 84, 8);
  a += path('M-74 0V-40H74V0Z', fill, stroke(ln, 4));
  const crenel = (cx: number, top: number, hw: number) => {
    const b = hw / 2.5;
    return `M${cx - hw} ${top + 10}V${top}h${b}v6h${b * 0.5}v-6h${b}v6h${b * 0.5}v-6h${b}V${top + 10}`;
  };
  for (const [tx, th, hw] of slots.slice(0, count).reverse()) {
    a += path(`M${tx - hw} 0V${-th}H${tx + hw}V0Z`, fill, stroke(ln, 4));
    a += path(crenel(tx, -th - 8, hw) + 'Z', fill, stroke(ln, 3.5));
    a += path(`M${tx - hw + 6} ${-th + 6}V-8`, 'none', { ...stroke('#FFFFFF', 3), opacity: 0.5 });
    a += path(`M${tx - 4} ${-th + 30}V${-th + 20}Q${tx} ${-th + 15} ${tx + 4} ${-th + 20}V${-th + 30}Z`, darken(fill, 0.25));
  }
  if (o.door !== false) a += path('M-14 0V-20Q0 -34 14 -20V0Z', darken(fill, 0.3), stroke(ln, 3));
  if (o.flag) a += path('M0 -104V-140', 'none', stroke(R.woodLine, 3)) + path('M0 -140L26 -132L0 -124Z', o.flag, stroke(darken(o.flag, 0.32), 2.6));
  if (o.shells !== false) a += scallop(-36, -22, 0.36, R.coral) + scallop(36, -22, 0.36, R.lilac) + scallop(0, -54, 0.32, R.lemon);
  for (let i = 0; i < 9; i++) a += circle(-64 + i * 16, -4 - (i % 3) * 8, 1.6, R.sandLine, { opacity: 0.5 });
  return place(a, x, base, s);
}

/** Striped beach umbrella planted at (x, base). `panels` 4–8 alternate colours a/b. */
export function beachUmbrella(x: number, base: number, s: number, o: { a?: string; b?: string; panels?: number; tilt?: number } = {}): string {
  const ca = o.a ?? R.coral;
  const cb = o.b ?? '#FFFFFF';
  const k = Math.max(4, Math.min(8, o.panels ?? 6));
  const apexY = -196;
  const rim = (i: number): [number, number] => {
    const xx = -100 + (200 * i) / k;
    return [xx, -128 + 12 * (1 - (xx / 100) ** 2)];
  };
  const rib = (xx: number, yy: number): [number, number] => [xx * 0.92, yy - 52 + Math.abs(xx) * 0.06];
  let canopy = '';
  for (let i = 0; i < k; i++) {
    const [x0, y0] = rim(i);
    const [x1, y1] = rim(i + 1);
    const [c0x, c0y] = rib(x0, y0);
    const [c1x, c1y] = rib(x1, y1);
    const c = i % 2 ? cb : ca;
    canopy += path(`M0 ${apexY}Q${n(c0x)} ${n(c0y)} ${n(x0)} ${n(y0)}Q${n((x0 + x1) / 2)} ${n((y0 + y1) / 2 - 12)} ${n(x1)} ${n(y1)}Q${n(c1x)} ${n(c1y)} 0 ${apexY}Z`, c, stroke(darken(c === '#FFFFFF' ? '#D9D2F0' : c, 0.3), 3.4));
  }
  canopy += path('M-60 -170Q-40 -186 -20 -190', 'none', { ...stroke('#FFFFFF', 4), opacity: 0.5 });
  const a = sshadow(0, 0, 30, 6) + path('M0 0V-196', 'none', stroke(R.woodLine, 7)) + path('M0 0V-196', 'none', stroke(R.wood, 3.5)) + canopy + circle(0, -198, 6, ca, stroke(darken(ca, 0.3), 2.6));
  return place(a, x, base, s, false, o.tilt ?? -6);
}

/** Beach ball centred on (x, y). */
export function beachBall(x: number, y: number, r: number, colors: string[] = [R.coral, R.lemon, '#7FC8FF']): string {
  let a = circle(0, 0, r, '#FFFFFF');
  colors.forEach((c, i) => {
    const ang = -90 + (360 / colors.length) * i;
    const [x0, y0] = polar(0, 0, r, ang - 20);
    const [x1, y1] = polar(0, 0, r, ang + 20);
    a += path(`M0 ${n(r * 0.05)}L${n(x0)} ${n(y0)}A${n(r)} ${n(r)} 0 0 1 ${n(x1)} ${n(y1)}Z`, c);
  });
  a += circle(0, 0, r * 0.18, '#FFFFFF', stroke('#D9D2F0', 1.6)) + circle(0, 0, r, 'none', stroke(darken('#D9D2F0', 0.3), Math.max(2.4, r * 0.1))) + shine(-r * 0.4, -r * 0.45, r * 0.22, r * 0.13, -35, 0.7);
  return place(a, x, y, 1);
}

/** Sand bucket on (x, base) with an optional spade (colour) or false. */
export function bucket(x: number, base: number, s: number, color: string = '#7FC8FF', o: { spade?: string | false; sand?: boolean } = {}): string {
  const ln = darken(color, 0.34);
  let a = sshadow(0, 0, 30, 5);
  if (o.spade !== false) {
    const sp = o.spade ?? R.lemon;
    a += path('M4 -40L28 -96', 'none', stroke(darken(sp, 0.34), 8)) + path('M4 -40L28 -96', 'none', stroke(sp, 4)) + rect(18, -106, 22, 9, 4.5, sp, { ...stroke(darken(sp, 0.34), 3), transform: 'rotate(23 29 -101)' });
  }
  if (o.sand) a += path('M-24 -44Q0 -62 24 -44Z', '#FFDFAE', stroke(R.sandLine, 3));
  a += path('M-26 -46L-20 0H20L26 -46Z', color, stroke(ln, 4)) + path('M-28 -48H28', 'none', stroke(ln, 7)) + path('M-28 -48H28', 'none', stroke(lighten(color, 0.3), 3));
  a += path('M-24 -44Q0 -78 24 -44', 'none', stroke(ln, 3)) + star0(0, -22, 7, '#FFFFFF');
  return place(a, x, base, s);
}

const star0 = (x: number, y: number, r: number, c: string): string => starfish(x, y, r, c, { dots: false });

/** Life ring centred on (x, y). */
export function lifeRing(x: number, y: number, r: number, color: string = R.coral): string {
  const ln = darken(color, 0.34);
  let a = circle(0, 0, r, 'none', stroke(ln, r * 0.55)) + circle(0, 0, r, 'none', stroke('#FFFFFF', r * 0.42));
  for (const ang of [0, 90, 180, 270]) a += path(`M${n(polar(0, 0, r, ang - 18)[0])} ${n(polar(0, 0, r, ang - 18)[1])}A${r} ${r} 0 0 1 ${n(polar(0, 0, r, ang + 18)[0])} ${n(polar(0, 0, r, ang + 18)[1])}`, 'none', { ...stroke(color, r * 0.42), 'stroke-linecap': 'butt' });
  a += circle(0, 0, r * 0.76, 'none', { ...stroke(ln, 2), opacity: 0.6 });
  return place(a, x, y, 1);
}

/** Bobbing buoy at the waterline (x, y). */
export function buoy(x: number, y: number, s: number, color: string = R.coral, o: { light?: boolean } = {}): string {
  const ln = darken(color, 0.34);
  let a = path('M-22 0Q-24 -30 0 -32Q24 -30 22 0Z', color, stroke(ln, 3.5)) + path('M-23 -14H23', 'none', stroke('#FFFFFF', 7));
  a += path('M0 -32V-50', 'none', stroke(ln, 4)) + circle(0, -54, 6, o.light ? '#FFF6B8' : lighten(color, 0.4), stroke(ln, 2.6));
  if (o.light) a = softGlow(0, -54, 26, '#FFF3B0') + a;
  a += path('M-30 2Q-15 -4 0 2T30 2', 'none', stroke('#FFFFFF', 3));
  return place(a, x, y, s);
}

/** A sea cave mouth: a rock arch on (x, base) with a dark inside. Draw things "inside" after it. */
export function seaCave(x: number, base: number, w: number, h: number, o: { rock?: string; glow?: string | false; inner?: string } = {}): string {
  const rock = o.rock ?? '#BDB6EA';
  const ln = darken(rock, 0.4);
  const hw = w / 2;
  let s = path(`M${n(x - hw - 40)} ${n(base)}C${n(x - hw - 50)} ${n(base - h * 1.2)} ${n(x - hw * 0.3)} ${n(base - h * 1.35)} ${n(x + hw * 0.4)} ${n(base - h * 1.28)}C${n(x + hw + 40)} ${n(base - h * 1.2)} ${n(x + hw + 56)} ${n(base - h * 0.5)} ${n(x + hw + 40)} ${n(base)}Z`, rock, stroke(ln, 4));
  s += path(`M${n(x - hw)} ${n(base)}C${n(x - hw)} ${n(base - h * 1.1)} ${n(x + hw)} ${n(base - h * 1.1)} ${n(x + hw)} ${n(base)}Z`, o.inner ?? url('rfCave'), stroke(ln, 4));
  if (o.glow) s += softGlow(x, base - h * 0.4, Math.min(w, h) * 0.45, o.glow, 1);
  s += path(`M${n(x - hw - 26)} ${n(base - h * 0.5)}Q${n(x - hw - 22)} ${n(base - h * 1.0)} ${n(x - hw * 0.2)} ${n(base - h * 1.18)}`, 'none', { ...stroke('#FFFFFF', 5), opacity: 0.35 });
  return s;
}

/* ------------------------------------------------------------------ re-exported kit bits worth having here */

export { sparkle, P };
