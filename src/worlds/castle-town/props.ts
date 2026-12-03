/**
 * Storybook Castle Town — scenery & props.
 *
 * A pastel storybook old town (the Europe region of the travel globe), loosely inspired by many
 * places without copying any real landmark: a hilltop castle with pennants, cobbled streets,
 * half-timbered houses with shutters and flower boxes, narrow canal houses with fancy gables, a
 * market square with a fountain and stalls, a bakery with a striped awning, a clock tower, a
 * windmill among tulip fields, canals with arched bridges and little boats, café tables, a
 * carousel, hot-air balloons and snowy alpine peaks far away.
 *
 * Same rules as every Little Wonder world: soft pastels, plum-tinted outlines (`darken()` of the
 * fill colour), light from the upper left, every function returns SVG markup drawn around an
 * anchor (usually the ground contact point, documented per prop) and every bit a level may want
 * to change is a parameter. Include `castleTownDefs()` once per picture (sticker, badge, cover or
 * level): gradient ids are prefixed `ct`.
 */
import { P, circle, cloud, darken, defs, ellipse, face, g, heart, lighten, linear, mix, n, path, polar, radial, range, rect, rng, scatter, shine, sparkle, star, stroke, url } from '../../art/kit.ts';
import type { Mood } from '../../art/kit.ts';
import { place } from '../frostlight/props.ts';

export { place, cloud, sparkle, star, heart, P };
export { softCloud } from '../frostlight/props.ts';

/* ------------------------------------------------------------------ palette */

/** Castle Town tones: warm plaster, lilac stone, pastel roofs, canal teal and tulip brights. */
export const T = {
  stone: '#EEE8F8',
  stoneMid: '#D9D0EE',
  stoneDeep: '#B3A7D6',
  stoneLine: '#7E70A8',
  warmStone: '#FBEBDD',
  warmStoneDeep: '#E7CDB8',
  warmStoneLine: '#B08872',
  cobble: '#E8DEEE',
  cobbleDeep: '#CDBEDD',
  cobbleLine: '#9F8DBD',
  plaster: '#FFF5E6',
  plasterLine: '#D7B99A',
  timber: '#A2705E',
  timberLine: '#6F4A45',
  wood: '#E3AE7E',
  woodDeep: '#B57C55',
  woodLine: '#8A5638',
  roof: '#F39C8E',
  roofDeep: '#CF6F6B',
  slate: '#93A8DE',
  slateDeep: '#6C80C2',
  grass: '#AEE5A2',
  grassDeep: '#72C58A',
  grassLine: '#4E9C6E',
  leaf: '#86D39A',
  leafLine: '#3F8E68',
  water: '#A6E2EE',
  waterDeep: '#74C1DC',
  waterLine: '#4E97B8',
  glass: '#DDF1FF',
  lit: '#FFE9A3',
  gold: '#FFD66B',
  goldDeep: '#E2A23A',
  brass: '#F2C66E',
  brassDeep: '#B98A3E',
  tin: '#E3E8F5',
  tinLine: '#8D93B9',
  cream: '#FFF8EE',
  bread: '#F2C08A',
  breadDeep: '#D7924F',
  breadLine: '#A66A3A',
  cheese: '#FFE08A',
  cheeseDeep: '#EDB84C',
  snow: '#FFFFFF',
  alp: '#C9D0F3',
  night: '#4C55A8',
  /** Pastel house walls that stay distinct from each other at a glance. */
  walls: ['#FFF1DC', '#FFD9E2', '#DDF2E4', '#DCE9FF', '#FFE9B8', '#EADFFF'] as string[],
  /** Roof colours. */
  roofs: ['#F39C8E', '#93A8DE', '#B79BFF', '#7FCFA8', '#F7B267', '#F28DB2'] as string[],
  /** Shutters & doors. */
  shutters: ['#7FB8F0', '#6FCB9E', '#F28DB2', '#A98BFF', '#F7A85C', '#E86F7E'] as string[],
  /** Bright pastel accents for small things (flowers, flags, balloons). */
  brights: ['#FF7F9E', '#FFC35C', '#7FC8FF', '#A98BFF', '#6FD6A4', '#FF9F7A'] as string[],
  /** Tulip colours. */
  tulips: ['#FF7F9E', '#FFD25C', '#FF9F7A', '#B79BFF', '#FFF4F8', '#F55F86'] as string[],
  /** Pennant / bunting colours. */
  flags: ['#FF8FA8', '#7FC8FF', '#FFD66B', '#A98BFF', '#6FD6A4', '#FFA57A'] as string[],
} as const;

/** Time of day for backgrounds and lit windows. */
export type Mode = 'day' | 'sunset' | 'night';

/* ------------------------------------------------------------------ gradients */

/** Shared Castle Town gradients (ids prefixed `ct`). Include once per picture. */
export function castleTownDefs(): string {
  return (
    linear('ctSky', [
      [0, '#9ED3FF'],
      [0.55, '#CDEBFF'],
      [1, '#FFF0E8'],
    ]) +
    linear('ctSunset', [
      [0, '#A3A3EC'],
      [0.42, '#F3AECB'],
      [0.78, '#FFCCA9'],
      [1, '#FFE6BC'],
    ]) +
    linear('ctNight', [
      [0, '#3F4AA0'],
      [0.6, '#5A62B8'],
      [1, '#8C7FCD'],
    ]) +
    linear('ctAlp', [
      [0, '#E3E8FF'],
      [1, '#BAC3EF'],
    ]) +
    linear('ctAlpSunset', [
      [0, '#F1D2EA'],
      [1, '#C9AEDF'],
    ]) +
    linear('ctAlpNight', [
      [0, '#8489CF'],
      [1, '#666DB3'],
    ]) +
    linear('ctGrass', [
      [0, '#C6F0B6'],
      [1, '#8FD89B'],
    ]) +
    linear('ctGrassNight', [
      [0, '#8AB1CF'],
      [1, '#6B86BB'],
    ]) +
    linear('ctCobble', [
      [0, '#F1E9F4'],
      [1, '#DCCDE8'],
    ]) +
    linear('ctCobbleNight', [
      [0, '#A9A2D8'],
      [1, '#8A82C6'],
    ]) +
    linear('ctStone', [
      [0, '#F6F2FD'],
      [1, '#DCD3F0'],
    ]) +
    linear('ctWarmStone', [
      [0, '#FFF4EA'],
      [1, '#EED7C6'],
    ]) +
    linear('ctWater', [
      [0, '#C5F1F6'],
      [0.5, '#A3E0EE'],
      [1, '#82CBE4'],
    ]) +
    linear('ctWaterNight', [
      [0, '#7584D3'],
      [1, '#5560B2'],
    ]) +
    linear('ctGlass', [
      [0, '#F2FAFF'],
      [1, '#C3E2F7'],
    ]) +
    linear('ctLit', [
      [0, '#FFF7D2'],
      [1, '#FFD98A'],
    ]) +
    linear('ctGold', [
      [0, '#FFF0A8'],
      [0.5, '#FFD66B'],
      [1, '#EBAE45'],
    ]) +
    linear('ctWood', [
      [0, '#EDBC8E'],
      [1, '#CC8F62'],
    ]) +
    linear('ctArch', [
      [0, '#6F6AA8'],
      [1, '#8E8AC6'],
    ]) +
    radial('ctSun', [
      [0, '#FFF8CF'],
      [0.6, '#FFDF7C'],
      [1, '#FFC85E'],
    ], 0.4, 0.38, 0.65) +
    radial('ctSunGlow', [
      [0, '#FFF8D8', 0.9],
      [0.45, '#FFF1C0', 0.4],
      [1, '#FFE9A8', 0],
    ]) +
    radial('ctMoon', [
      [0, '#FFFDF0'],
      [1, '#FFE9B0'],
    ], 0.4, 0.38, 0.7) +
    radial('ctGlow', [
      [0, '#FFF8D2', 0.95],
      [0.4, '#FFEFAE', 0.5],
      [1, '#FFE38A', 0],
    ])
  );
}

/** Wrap defs for a sticker or badge that uses this world's gradients. */
export const castleTownSheet = (): string => defs(castleTownDefs());

/* ------------------------------------------------------------------ small helpers */

/** Soft lilac ground shadow (never grey). */
export const tshadow = (cx: number, cy: number, rx: number, ry: number, opacity = 0.16): string => ellipse(cx, cy, rx, ry, '#6E5B9C', { opacity });

/** Soft round glow of any colour from stacked translucent circles (no gradient id needed). */
export function softGlow(x: number, y: number, r: number, color = '#FFF3B0', strength = 1): string {
  return g([1, 0.78, 0.56, 0.36].map((k, i) => circle(x, y, r * k, color, { opacity: n((0.12 + i * 0.07) * strength) })).join(''));
}

/** Outline colour for a fill (white/very light fills get a lilac line). */
const lineOf = (c: string, t = 0.34): string => (c.toUpperCase() === '#FFFFFF' || c.toUpperCase() === '#FFF4F8' ? '#B9AED8' : darken(c, t));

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

/** Point on a quadratic curve. */
function qpt(p0: [number, number], p1: [number, number], p2: [number, number], t: number): [number, number] {
  const u = 1 - t;
  return [u * u * p0[0] + 2 * u * t * p1[0] + t * t * p2[0], u * u * p0[1] + 2 * u * t * p1[1] + t * t * p2[1]];
}

/** Five-petal blossom centred on (x, y), petal radius r (window boxes, bouquets, hats). */
export function blossom(x: number, y: number, r: number, color: string = T.brights[0], center: string = T.gold): string {
  const ln = lineOf(color, 0.3);
  let a = '';
  for (let i = 0; i < 5; i++) {
    const [px, py] = polar(x, y, r * 0.95, -90 + i * 72);
    a += circle(px, py, r * 0.72, color, stroke(ln, Math.max(1.2, r * 0.16)));
  }
  for (let i = 0; i < 5; i++) {
    const [px, py] = polar(x, y, r * 0.95, -90 + i * 72);
    a += circle(px, py, r * 0.5, color);
  }
  return a + circle(x, y, r * 0.42, center, stroke(darken(center, 0.3), Math.max(1, r * 0.12)));
}

/* ------------------------------------------------------------------ sky & backgrounds */

/** Full-picture sky for a time of day. Night adds twinkling stars. */
export function sky(mode: Mode = 'day', o: { w?: number; h?: number; stars?: number; seed?: number } = {}): string {
  const w = o.w ?? 800;
  const h = o.h ?? 600;
  let s = rect(-2, -2, w + 4, h + 4, 0, url(mode === 'night' ? 'ctNight' : mode === 'sunset' ? 'ctSunset' : 'ctSky'));
  if (mode === 'night') s += nightStars(o.seed ?? 3, o.stars ?? Math.round(w / 20), { x: 10, y: 10, w: w - 20, h: h * 0.5 });
  return s;
}

/** Scatter of small stars and twinkles (for night skies). */
export function nightStars(seed: number, count: number, box: { x: number; y: number; w: number; h: number }, color = '#FFF6D0'): string {
  const r = rng(seed + 17);
  return g(
    scatter(seed, count, box, 26)
      .map(([x, y], i) => (i % 4 === 0 ? sparkle(x, y, 5 + r() * 4, color) : circle(x, y, 1.4 + r() * 1.6, color, { opacity: n(0.6 + r() * 0.4) })))
      .join(''),
  );
}

/** Smiling sun centred on (x, y), radius r. Pass mood false for a plain sun. */
export function sun(x: number, y: number, r: number, mood: Mood | false = 'happy', o: { rays?: boolean } = {}): string {
  let s = circle(x, y, r * 2.2, url('ctSunGlow'));
  if (o.rays !== false) {
    const rays = range(12)
      .map((i) => {
        const [ax, ay] = polar(x, y, r * 1.22, i * 30 + 15);
        const [bx, by] = polar(x, y, r * 1.5, i * 30 + 15);
        return `M${n(ax)} ${n(ay)}L${n(bx)} ${n(by)}`;
      })
      .join('');
    s += path(rays, 'none', stroke('#FFD27A', r * 0.14));
  }
  s += circle(x, y, r, url('ctSun'), stroke('#F2B65A', Math.max(2.4, r * 0.1)));
  s += shine(x - r * 0.38, y - r * 0.4, r * 0.3, r * 0.18);
  if (mood) s += face({ x, y: y - r * 0.08, s: r / 46, mood, blush: '#FF9F8F' });
  return s;
}

/** Moon centred on (x, y): a full moon (optionally with a sleepy face) or a crescent. */
export function moon(x: number, y: number, r: number, o: { phase?: 'full' | 'crescent'; mood?: Mood | false } = {}): string {
  let s = circle(x, y, r * 2.3, url('ctGlow'), { opacity: 0.6 });
  if ((o.phase ?? 'crescent') === 'full') {
    s += circle(x, y, r, url('ctMoon'), stroke('#E8C77A', Math.max(2.4, r * 0.1)));
    s += circle(x + r * 0.34, y + r * 0.3, r * 0.14, '#F6E3A6', { opacity: 0.7 }) + circle(x + r * 0.42, y - r * 0.24, r * 0.09, '#F6E3A6', { opacity: 0.7 });
    s += shine(x - r * 0.4, y - r * 0.42, r * 0.26, r * 0.14);
    if (o.mood) s += face({ x, y: y - r * 0.06, s: r / 50, mood: o.mood, blush: '#FFB3A6' });
    return s;
  }
  const d = `M${n(x)} ${n(y - r)}A${n(r)} ${n(r)} 0 1 0 ${n(x)} ${n(y + r)}A${n(r * 0.7)} ${n(r)} 0 1 1 ${n(x)} ${n(y - r)}Z`;
  s += path(d, url('ctMoon'), stroke('#E8C77A', Math.max(2.4, r * 0.1)));
  s += shine(x - r * 0.62, y - r * 0.2, r * 0.12, r * 0.24, 10);
  if (o.mood) s += face({ x: x - r * 0.55, y: y - r * 0.02, s: r / 90, mood: o.mood, gap: 8, blush: '#FFB3A6' });
  return s;
}

/** A pink-and-peach sunset cloud (kit cloud with warm tints). */
export const sunsetCloud = (x: number, y: number, s = 1, opacity = 0.95): string => cloud(x, y, s, { fill: '#FFE6EE', shade: '#F6C3D6', opacity });

/** Peaks for alps(): [x, peakY, halfWidth]. */
export type Peak = [number, number, number];

function mountainPeak(pk: Peak, base: number, fill: string, shade: string, snow: string | false, seed: number): string {
  const [x, py, hw] = pk;
  const L0: [number, number] = [x - hw, base];
  const L1: [number, number] = [x - hw * 0.42, py + (base - py) * 0.32];
  const L2: [number, number] = [x - 10, py + 6];
  const R0: [number, number] = [x + 10, py + 6];
  const R1: [number, number] = [x + hw * 0.42, py + (base - py) * 0.32];
  const R2: [number, number] = [x + hw, base];
  const body = `M${n(L0[0])} ${n(L0[1])}Q${n(L1[0])} ${n(L1[1])} ${n(L2[0])} ${n(L2[1])}Q${n(x)} ${n(py - 4)} ${n(R0[0])} ${n(R0[1])}Q${n(R1[0])} ${n(R1[1])} ${n(R2[0])} ${n(R2[1])}Z`;
  let s = path(body, fill);
  // shaded right flank (light comes from the upper left)
  const rm = qpt(R0, R1, R2, 0.5);
  s += path(`M${n(x + 2)} ${n(py + 1)}Q${n(R0[0])} ${n(R0[1])} ${n(R1[0])} ${n(R1[1])}Q${n(R2[0] - 6)} ${n(base - 4)} ${n(R2[0])} ${n(base)}H${n(x + hw * 0.18)}Q${n(rm[0] - hw * 0.25)} ${n(rm[1])} ${n(x + 2)} ${n(py + 1)}Z`, shade, { opacity: 0.35 });
  if (snow) {
    const r = rng(seed);
    const tl = 0.42 + r() * 0.12;
    const tr = 0.4 + r() * 0.14;
    // left sub-curve from tl to 1 of the left flank, right sub-curve from 0 to tr of the right flank
    const lp = qpt(L0, L1, L2, tl);
    const lc: [number, number] = [L1[0] * (1 - tl) + L2[0] * tl, L1[1] * (1 - tl) + L2[1] * tl];
    const rp = qpt(R0, R1, R2, tr);
    const rc: [number, number] = [R0[0] * (1 - tr) + R1[0] * tr, R0[1] * (1 - tr) + R1[1] * tr];
    let d = `M${n(lp[0])} ${n(lp[1])}Q${n(lc[0])} ${n(lc[1])} ${n(L2[0])} ${n(L2[1])}Q${n(x)} ${n(py - 4)} ${n(R0[0])} ${n(R0[1])}Q${n(rc[0])} ${n(rc[1])} ${n(rp[0])} ${n(rp[1])}`;
    // drippy lower edge back to the left
    const drips = 4;
    for (let i = 1; i <= drips; i++) {
      const t = i / drips;
      const ex = rp[0] + (lp[0] - rp[0]) * t;
      const ey = rp[1] + (lp[1] - rp[1]) * t + (i < drips ? (i % 2 ? -6 : 4) : 0);
      const mx = rp[0] + (lp[0] - rp[0]) * (t - 0.5 / drips);
      const my = rp[1] + (lp[1] - rp[1]) * (t - 0.5 / drips) + 14 + r() * 8;
      d += `Q${n(mx)} ${n(my)} ${n(ex)} ${n(ey)}`;
    }
    s += path(d + 'Z', snow);
    s += path(`M${n(x - 4)} ${n(py + 4)}Q${n(x - hw * 0.14)} ${n(py + (base - py) * 0.12)} ${n(x - hw * 0.22)} ${n(py + (base - py) * 0.2)}`, 'none', { ...stroke('#FFFFFF', 3), opacity: 0.8 });
  }
  return s;
}

/**
 * Snowy alpine peaks far away, standing on y = base (two soft layers, no outlines).
 * Pass `peaks` ([x, peakY, halfWidth]) to place them yourself, otherwise they are spread over w.
 */
export function alps(base: number, o: { w?: number; mode?: Mode; seed?: number; peaks?: Peak[]; height?: number; snow?: boolean; layers?: 1 | 2 } = {}): string {
  const w = o.w ?? 800;
  const mode = o.mode ?? 'day';
  const seed = o.seed ?? 4;
  const hh = o.height ?? 150;
  const r = rng(seed);
  const fill = url(mode === 'night' ? 'ctAlpNight' : mode === 'sunset' ? 'ctAlpSunset' : 'ctAlp');
  const shade = mode === 'night' ? '#4E5598' : mode === 'sunset' ? '#B58BC8' : '#9DA6DC';
  const snow = o.snow === false ? false : mode === 'night' ? '#DCE0FA' : mode === 'sunset' ? '#FFF1F4' : '#FFFFFF';
  let s = '';
  if ((o.layers ?? 2) > 1 && !o.peaks) {
    const back: Peak[] = range(Math.round(w / 170) + 1).map((i) => [i * 170 + 40 + r() * 60, base - hh * (0.75 + r() * 0.25), 110 + r() * 40]);
    s += g(back.map((pk, i) => mountainPeak(pk, base, fill, shade, snow, seed + i)).join(''), { opacity: 0.6 });
  }
  const peaks = o.peaks ?? range(Math.round(w / 200) + 1).map((i) => [i * 200 + 90 + r() * 60, base - hh * (0.55 + r() * 0.3), 120 + r() * 50] as Peak);
  s += peaks.map((pk, i) => mountainPeak(pk, base, fill, shade, snow, seed + 20 + i)).join('');
  return s;
}

/** Rolling green hills band from a bumpy top edge around y down to `bottom`. Optional round trees along the crests. */
export function hills(y: number, o: { w?: number; bottom?: number; mode?: Mode; seed?: number; color?: string; bumps?: number; amp?: number; trees?: number; outline?: boolean } = {}): string {
  const w = o.w ?? 800;
  const bottom = o.bottom ?? 600;
  const seed = o.seed ?? 6;
  const mode = o.mode ?? 'day';
  const fill = o.color ?? url(mode === 'night' ? 'ctGrassNight' : 'ctGrass');
  const lineC = o.color ? darken(o.color, 0.25) : mode === 'night' ? '#5F78AE' : T.grassDeep;
  const r = rng(seed);
  const k = o.bumps ?? Math.max(2, Math.round(w / 260));
  const amp = o.amp ?? 30;
  const step = (w + 40) / k;
  let d = `M-20 ${n(y + amp * 0.4)}`;
  const crests: Array<[number, number]> = [];
  for (let i = 0; i < k; i++) {
    const x0 = -20 + step * i;
    const top = y - amp * (0.3 + r() * 0.7);
    crests.push([x0 + step / 2, top]);
    d += `Q${n(x0 + step / 2)} ${n(top - amp * 0.6)} ${n(x0 + step)} ${n(y + amp * 0.4 * (r() - 0.2))}`;
  }
  let s = path(`${d}V${bottom + 10}H-20Z`, fill);
  if (o.outline !== false) s += path(d, 'none', { ...stroke(lineC, 3.5), opacity: 0.7 });
  const trees = o.trees ?? 0;
  for (let i = 0; i < trees; i++) {
    const [cx, cy] = crests[i % crests.length];
    const tx = cx + (r() - 0.5) * step * 0.6;
    const ty = cy + 6 + Math.abs(tx - cx) * 0.25;
    const tc = mode === 'night' ? '#6F95B8' : i % 2 ? '#7ECF92' : '#94DCA0';
    s += path(`M${n(tx)} ${n(ty)}V${n(ty - 10)}`, 'none', stroke(mode === 'night' ? '#5A6FA0' : T.woodDeep, 3)) + circle(tx, ty - 16, 10 + r() * 4, tc, stroke(darken(tc, 0.25), 2.4));
  }
  return s;
}

/** Distant town silhouette (pale, no outlines): gabled roofs and little turrets, lit windows at night. */
export function farTown(base: number, o: { w?: number; x?: number; mode?: Mode; seed?: number; color?: string; height?: number } = {}): string {
  const w = o.w ?? 800;
  const x0 = o.x ?? 0;
  const mode = o.mode ?? 'day';
  const fill = o.color ?? (mode === 'night' ? '#6E72BE' : mode === 'sunset' ? '#E7BCD6' : '#D3D7F3');
  const win = mode === 'night' ? '#FFE79A' : lighten(fill, 0.45);
  const hh = o.height ?? 70;
  const r = rng(o.seed ?? 8);
  let s = '';
  let x = x0 - 10;
  while (x < x0 + w + 10) {
    const bw = 34 + r() * 30;
    const bh = hh * (0.55 + r() * 0.45);
    const kind = r();
    const top = base - bh;
    if (kind < 0.18) {
      // little turret with a cone roof
      const tw = bw * 0.55;
      s += rect(x, top - 10, tw, bh + 10, 0, fill) + path(`M${n(x - 4)} ${n(top - 10)}L${n(x + tw / 2)} ${n(top - 10 - tw * 1.1)}L${n(x + tw + 4)} ${n(top - 10)}Z`, fill);
      s += rect(x + tw / 2 - 3, top + 4, 6, 9, 3, win);
      x += tw + 2;
      continue;
    }
    s += rect(x, top, bw, bh + 2, 0, fill);
    if (kind < 0.6) s += path(`M${n(x - 3)} ${n(top + 1)}L${n(x + bw / 2)} ${n(top - bw * 0.55)}L${n(x + bw + 3)} ${n(top + 1)}Z`, fill);
    else {
      // stepped gable
      const st = bw / 6;
      s += path(`M${n(x)} ${n(top + 1)}V${n(top - st)}H${n(x + st)}V${n(top - st * 2)}H${n(x + st * 2)}V${n(top - st * 3)}H${n(x + bw - st * 2)}V${n(top - st * 2)}H${n(x + bw - st)}V${n(top - st)}H${n(x + bw)}V${n(top + 1)}Z`, fill);
    }
    for (let i = 0; i < 2; i++) if (r() > 0.35) s += rect(x + bw * (0.22 + i * 0.4), top + 8 + r() * 6, 6, 8, 2, win);
    x += bw + 1;
  }
  return g(s);
}

/** Cobbled ground from y (straight or gently wavy top edge) down to h, stones growing toward the viewer. */
export function cobbles(y: number, o: { w?: number; h?: number; x?: number; mode?: Mode; seed?: number; wave?: number; tone?: string; edge?: boolean } = {}): string {
  const w = o.w ?? 800;
  const h = o.h ?? 600;
  const x0 = o.x ?? 0;
  const mode = o.mode ?? 'day';
  const seed = o.seed ?? 5;
  const base = o.tone ?? (mode === 'night' ? '#A39CD4' : T.cobble);
  const mortar = mode === 'night' ? '#938BC9' : o.tone ? darken(o.tone, 0.08) : '#D9CCE6';
  const ln = mode === 'night' ? '#7068AE' : o.tone ? darken(o.tone, 0.3) : T.cobbleLine;
  const wave = o.wave ?? 0;
  const top = wave ? wavyEdge(x0 - 10, x0 + w + 10, y, wave, seed, Math.max(3, Math.round(w / 160))) : `M${n(x0 - 10)} ${n(y)}H${n(x0 + w + 10)}`;
  let s = path(`${top}V${n(h + 10)}H${n(x0 - 10)}Z`, mortar);
  const r = rng(seed + 3);
  const tones = [base, lighten(base, 0.3), mix(base, mortar, 0.25)];
  let yy = y + (wave ? wave : 0) + 2;
  let row = 0;
  while (yy < h + 4) {
    const t = Math.min(1, Math.max(0, (yy - y) / Math.max(1, h - y)));
    const rh = 9 + t * 16;
    const sw = rh * 1.9;
    let xx = x0 - 10 - (row % 2 ? sw / 2 : 0) - r() * 6;
    while (xx < x0 + w + 10) {
      const ww = sw * (0.8 + r() * 0.35);
      const c = tones[Math.floor(r() * tones.length)];
      s += rect(xx + 1.5, yy + 1.2, ww - 3, rh - 2.4, Math.min(rh * 0.45, 8), c, { stroke: ln, 'stroke-width': n(1 + t * 1.2), 'stroke-opacity': 0.22 });
      if (r() > 0.82) s += ellipse(xx + ww * 0.32, yy + rh * 0.34, ww * 0.16, rh * 0.12, '#FFFFFF', { opacity: 0.4 });
      xx += ww;
    }
    yy += rh;
    row++;
  }
  if (o.edge !== false) s += path(top, 'none', { ...stroke(ln, 3.5), opacity: 0.55 });
  return s;
}

/** Grassy meadow from a wavy top edge around y to the bottom, with tufts and tiny flowers. */
export function meadow(y: number, o: { w?: number; h?: number; mode?: Mode; seed?: number; wave?: number; color?: string; flowers?: string[] | false; tufts?: boolean } = {}): string {
  const w = o.w ?? 800;
  const h = o.h ?? 600;
  const seed = o.seed ?? 7;
  const mode = o.mode ?? 'day';
  const edge = wavyEdge(-10, w + 10, y, o.wave ?? 14, seed, Math.max(4, Math.round(w / 150)));
  let s = path(`${edge}V${h + 10}H-10Z`, o.color ?? url(mode === 'night' ? 'ctGrassNight' : 'ctGrass'));
  const lc = mode === 'night' ? '#5F78AE' : o.color ? darken(o.color, 0.25) : T.grassDeep;
  s += path(edge, 'none', { ...stroke(lc, 3.5), opacity: 0.75 });
  const r = rng(seed + 9);
  if (o.tufts !== false) {
    for (let i = 0; i < Math.round(w / 45); i++) {
      const x = r() * w;
      const yy = y + 20 + r() * (h - y - 24);
      const k = 0.6 + ((yy - y) / Math.max(1, h - y)) * 0.8;
      s += path(`M${n(x - 7 * k)} ${n(yy)}q${n(2 * k)} ${n(-10 * k)} ${n(4 * k)} ${n(-14 * k)}M${n(x)} ${n(yy)}q0 ${n(-10 * k)} ${n(1 * k)} ${n(-17 * k)}M${n(x + 7 * k)} ${n(yy)}q${n(-2 * k)} ${n(-10 * k)} ${n(-4 * k)} ${n(-13 * k)}`, 'none', { ...stroke(lc, 2.6 * k), opacity: 0.7 });
    }
  }
  if (o.flowers !== false) {
    const cols = o.flowers ?? ['#FFFFFF', T.brights[0], T.brights[1]];
    for (let i = 0; i < Math.round(w / 38); i++) {
      const x = r() * w;
      const yy = y + 16 + r() * (h - y - 20);
      const k = 0.5 + ((yy - y) / Math.max(1, h - y)) * 0.7;
      s += blossom(x, yy, 3.2 * k, cols[i % cols.length]);
    }
  }
  return s;
}

/**
 * A canal band from y = top to y = bottom: a stone quay wall behind (wallH tall, standing on top),
 * pastel water with shimmer lines, and an optional near edge (coping stones along the bottom).
 */
export function canal(top: number, bottom: number, o: { w?: number; x?: number; mode?: Mode; seed?: number; wallH?: number; near?: boolean; ripples?: number } = {}): string {
  const w = o.w ?? 800;
  const x0 = o.x ?? 0;
  const mode = o.mode ?? 'day';
  const seed = o.seed ?? 11;
  const wallH = o.wallH ?? 26;
  const night = mode === 'night';
  let s = rect(x0 - 10, top, w + 20, bottom - top + 2, 0, url(night ? 'ctWaterNight' : 'ctWater'));
  // soft reflection band under the quay
  s += rect(x0 - 10, top, w + 20, 10, 0, night ? '#8F9BE0' : '#E3FAFC', { opacity: 0.6 });
  const r = rng(seed);
  const shimmer = night ? '#B9C2F5' : '#FFFFFF';
  const count = o.ripples ?? Math.round(w / 45);
  for (let i = 0; i < count; i++) {
    const x = x0 + r() * w;
    const yy = top + 14 + r() * Math.max(6, bottom - top - 22);
    const len = 14 + r() * 30;
    s += path(`M${n(x)} ${n(yy)}q${n(len / 4)} -4 ${n(len / 2)} 0t${n(len / 2)} 0`, 'none', { ...stroke(shimmer, 3), opacity: night ? 0.45 : 0.75 });
  }
  if (wallH > 0) {
    const stoneC = night ? '#9C95D0' : T.warmStone;
    const sl = night ? '#6C64A8' : T.warmStoneLine;
    s += rect(x0 - 10, top - wallH, w + 20, wallH + 2, 0, stoneC, stroke(sl, 3));
    for (let row = 0; row < 2; row++) {
      const yy = top - wallH + (wallH / 2) * row;
      for (let xx = x0 - 10 + (row ? 18 : 0); xx < x0 + w + 10; xx += 36) s += path(`M${n(xx)} ${n(yy + 1)}V${n(yy + wallH / 2 - 1)}`, 'none', { ...stroke(sl, 2), opacity: 0.45 });
      if (row) s += path(`M${n(x0 - 10)} ${n(yy)}H${n(x0 + w + 10)}`, 'none', { ...stroke(sl, 2), opacity: 0.45 });
    }
    s += rect(x0 - 10, top - wallH - 7, w + 20, 10, 5, night ? '#B7B1E2' : '#FFF8F0', stroke(sl, 3));
  }
  if (o.near) {
    const sl = night ? '#6C64A8' : T.warmStoneLine;
    s += rect(x0 - 10, bottom - 6, w + 20, 14, 6, night ? '#B7B1E2' : '#FFF8F0', stroke(sl, 3));
  }
  return s;
}

/** A round, softly outlined hill on (x, base). Put a castle on top at y = base - h. */
export function hill(x: number, base: number, w: number, h: number, o: { mode?: Mode; color?: string; flowers?: boolean; seed?: number } = {}): string {
  const mode = o.mode ?? 'day';
  const fill = o.color ?? url(mode === 'night' ? 'ctGrassNight' : 'ctGrass');
  const lc = o.color ? darken(o.color, 0.25) : mode === 'night' ? '#5F78AE' : T.grassDeep;
  const hw = w / 2;
  const d = `M${n(x - hw)} ${n(base)}C${n(x - hw * 0.7)} ${n(base - h * 0.75)} ${n(x - hw * 0.35)} ${n(base - h)} ${n(x)} ${n(base - h)}C${n(x + hw * 0.35)} ${n(base - h)} ${n(x + hw * 0.7)} ${n(base - h * 0.75)} ${n(x + hw)} ${n(base)}Z`;
  let s = path(d, fill, { ...stroke(lc, 3.5), 'stroke-opacity': 0.8 });
  s += path(`M${n(x - hw * 0.55)} ${n(base - h * 0.62)}Q${n(x - hw * 0.35)} ${n(base - h * 0.9)} ${n(x - hw * 0.05)} ${n(base - h * 0.96)}`, 'none', { ...stroke('#FFFFFF', 5), opacity: mode === 'night' ? 0.15 : 0.4 });
  if (o.flowers) {
    const r = rng(o.seed ?? 3);
    for (let i = 0; i < Math.round(w / 40); i++) {
      const tx = x - hw * 0.8 + r() * hw * 1.6;
      const rel = Math.abs(tx - x) / hw;
      const ty = base - h * (1 - rel * rel) * (0.15 + r() * 0.6);
      s += blossom(tx, ty, 3.4, T.brights[i % 3 === 0 ? 0 : i % 3 === 1 ? 1 : 3]);
    }
  }
  return s;
}

/**
 * A cobbled road winding from (x0, y0) (near, wide) to (x1, y1) (far, narrow). `bend` pushes the
 * middle sideways. Good for the lane up to the castle.
 */
export function cobbleRoad(x0: number, y0: number, x1: number, y1: number, o: { w0?: number; w1?: number; bend?: number; mode?: Mode; tone?: string } = {}): string {
  const w0 = o.w0 ?? 120;
  const w1 = o.w1 ?? 30;
  const bend = o.bend ?? 0;
  const mode = o.mode ?? 'day';
  const fill = o.tone ?? (mode === 'night' ? '#A39CD4' : '#F2E8EF');
  const ln = mode === 'night' ? '#7068AE' : darken(fill, 0.3);
  const P0: [number, number] = [x0, y0];
  const P1: [number, number] = [(x0 + x1) / 2 + bend, (y0 + y1) / 2];
  const P2: [number, number] = [x1, y1];
  const N = 16;
  const left: Array<[number, number]> = [];
  const right: Array<[number, number]> = [];
  const mids: Array<[number, number, number, number, number]> = [];
  for (let i = 0; i <= N; i++) {
    const t = i / N;
    const [px, py] = qpt(P0, P1, P2, t);
    const [ax, ay] = qpt(P0, P1, P2, Math.min(1, t + 0.01));
    const [bx, by] = qpt(P0, P1, P2, Math.max(0, t - 0.01));
    let tx = ax - bx;
    let ty = ay - by;
    const len = Math.hypot(tx, ty) || 1;
    tx /= len;
    ty /= len;
    const hw = (w0 + (w1 - w0) * t) / 2;
    left.push([px - ty * hw, py + tx * hw]);
    right.push([px + ty * hw, py - tx * hw]);
    mids.push([px, py, -ty, tx, hw]);
  }
  const poly = (pts: Array<[number, number]>) => pts.map(([px, py]) => `${n(px)} ${n(py)}`).join('L');
  let s = path(`M${poly(left)}L${poly([...right].reverse())}Z`, fill, stroke(ln, 3));
  // stone rows across the road
  for (let i = 1; i < N; i++) {
    const [px, py, nx, ny, hw] = mids[i];
    const sag = 3 + hw * 0.08;
    s += path(`M${n(px - nx * hw * 0.92)} ${n(py - ny * hw * 0.92)}Q${n(px)} ${n(py + sag)} ${n(px + nx * hw * 0.92)} ${n(py + ny * hw * 0.92)}`, 'none', { ...stroke(ln, 1.6 + (1 - i / N) * 1.4), opacity: 0.4 });
    const k = Math.max(2, Math.round(hw / 14));
    for (let j = 1; j < k; j++) {
      const f = -0.9 + (1.8 * j) / k + (i % 2 ? 0.9 / k : 0);
      if (f > 0.9) continue;
      const [qx, qy, , , hw2] = mids[i + 1] ?? mids[i];
      s += path(`M${n(px + nx * hw * f)} ${n(py + ny * hw * f + sag * (1 - f * f))}L${n(qx + nx * hw2 * f)} ${n(qy + ny * hw2 * f)}`, 'none', { ...stroke(ln, 1.2 + (1 - i / N)), opacity: 0.3 });
    }
  }
  return s;
}

/* ------------------------------------------------------------------ flags, shields & signs */

export type FlagShape = 'pennant' | 'swallowtail' | 'banner' | 'triangle' | 'round';

export interface FlagOpts {
  shape?: FlagShape;
  color?: string;
  /** A band through the middle of the flag (colour), or false. */
  stripe?: string | false;
  /** Pole length (default 40). */
  pole?: number;
  /** Flag length (default 40); height ≈ 0.56 × len. */
  len?: number;
  /** true = flies to the left. */
  flip?: boolean;
  s?: number;
  /** Knob colour on the pole top. */
  knob?: string;
}

/**
 * A little flag on a pole. (x, base) is the FOOT of the pole (e.g. a roof apex); the flag flies
 * from the pole top to the right (flip: left). Never a national flag: shapes + pastel colours only.
 */
export function flag(x: number, base: number, o: FlagOpts = {}): string {
  const pole = o.pole ?? 40;
  const L = o.len ?? 40;
  const hh = L * 0.56;
  const color = o.color ?? T.flags[0];
  const ln = lineOf(color, 0.3);
  const y0 = -pole + 1;
  let d = '';
  switch (o.shape ?? 'pennant') {
    case 'swallowtail':
      d = `M0 ${n(y0)}C${n(L * 0.3)} ${n(y0 - 6)} ${n(L * 0.6)} ${n(y0 + 5)} ${n(L)} ${n(y0)}L${n(L * 0.72)} ${n(y0 + hh * 0.5)}L${n(L)} ${n(y0 + hh)}C${n(L * 0.6)} ${n(y0 + hh + 5)} ${n(L * 0.3)} ${n(y0 + hh - 6)} 0 ${n(y0 + hh)}Z`;
      break;
    case 'banner':
      d = `M0 ${n(y0)}C${n(L * 0.3)} ${n(y0 - 6)} ${n(L * 0.6)} ${n(y0 + 5)} ${n(L)} ${n(y0)}V${n(y0 + hh)}C${n(L * 0.6)} ${n(y0 + hh + 5)} ${n(L * 0.3)} ${n(y0 + hh - 6)} 0 ${n(y0 + hh)}Z`;
      break;
    case 'triangle':
      d = `M0 ${n(y0)}L${n(L * 0.8)} ${n(y0 + hh * 0.5)}L0 ${n(y0 + hh)}Z`;
      break;
    case 'round':
      d = `M0 ${n(y0)}H${n(L - hh / 2)}A${n(hh / 2)} ${n(hh / 2)} 0 0 1 ${n(L - hh / 2)} ${n(y0 + hh)}H0Z`;
      break;
    default:
      d = `M0 ${n(y0)}Q${n(L * 0.45)} ${n(y0 + hh * 0.06)} ${n(L)} ${n(y0 + hh * 0.5)}Q${n(L * 0.45)} ${n(y0 + hh * 0.94)} 0 ${n(y0 + hh)}Z`;
  }
  let a = path(d, color, stroke(ln, 2.6));
  if (o.stripe) a += path(d, o.stripe, { transform: `translate(0 ${n(y0 + hh / 2)}) scale(1 0.34) translate(0 ${n(-(y0 + hh / 2))})` }) + path(d, 'none', stroke(ln, 2.6));
  a += path(`M${n(L * 0.1)} ${n(y0 + hh * 0.22)}Q${n(L * 0.3)} ${n(y0 + hh * 0.16)} ${n(L * 0.45)} ${n(y0 + hh * 0.24)}`, 'none', { ...stroke('#FFFFFF', 2.4), opacity: 0.55 });
  a += path(`M0 2V${n(-pole - 2)}`, 'none', stroke(T.woodLine, 4.6)) + path(`M0 2V${n(-pole - 2)}`, 'none', stroke('#F3D9B8', 2));
  a += circle(0, -pole - 4, 4, o.knob ?? T.gold, stroke(T.goldDeep, 2));
  return place(a, x, base, o.s ?? 1, !!o.flip);
}

export type ShieldPattern = 'plain' | 'half' | 'quarters' | 'stripe' | 'chevron';
export type Emblem = 'star' | 'heart' | 'crown' | 'flower' | 'none';

/** A small emblem centred on (x, y), size ≈ r. */
export function emblem(kind: Emblem, x: number, y: number, r: number, color: string = T.gold): string {
  const ln = lineOf(color, 0.34);
  switch (kind) {
    case 'star':
      return star(x, y, r, color, { outline: ln, width: Math.max(1.6, r * 0.18), inner: 0.48 });
    case 'heart':
      return heart(x, y, r, color, stroke(ln, Math.max(1.6, r * 0.16)));
    case 'crown':
      return path(`M${n(x - r)} ${n(y + r * 0.6)}L${n(x - r)} ${n(y - r * 0.5)}L${n(x - r * 0.45)} ${n(y)}L${n(x)} ${n(y - r * 0.75)}L${n(x + r * 0.45)} ${n(y)}L${n(x + r)} ${n(y - r * 0.5)}L${n(x + r)} ${n(y + r * 0.6)}Z`, color, stroke(ln, Math.max(1.6, r * 0.16))) + circle(x, y - r * 0.75, r * 0.16, '#FFFFFF');
    case 'flower':
      return blossom(x, y, r * 0.55, color, '#FFFFFF');
    default:
      return '';
  }
}

/** Heater-shaped shield centred on (x, y). ≈ 50 wide × 60 tall at s = 1. Patterns use colours[0] and colours[1]. */
export function shield(x: number, y: number, s: number, o: { colors?: [string, string]; pattern?: ShieldPattern; rim?: string; emblem?: Emblem; emblemColor?: string; rot?: number; flip?: boolean } = {}): string {
  const [ca, cb] = o.colors ?? [T.brights[2], '#FFFFFF'];
  const rim = o.rim ?? T.gold;
  const rl = darken(rim, 0.34);
  const shape = 'M-25 -28H25V-4C25 16 12 26 0 32C-12 26 -25 16 -25 -4Z';
  let a = path(shape, ca);
  switch (o.pattern ?? 'half') {
    case 'half':
      a += path('M0 -28H25V-4C25 16 12 26 0 32Z', cb);
      break;
    case 'quarters':
      a += path('M0 -28H25V0H0Z', cb) + path('M0 0H-25C-25 16 -12 26 0 32Z', cb);
      break;
    case 'stripe':
      a += path('M-8 -28H8V27Q0 33 -8 27Z', cb);
      break;
    case 'chevron':
      a += path('M-24 4L0 -14L24 4V17L0 -1L-23 16Z', cb);
      break;
    default:
      break;
  }
  a += path(shape, 'none', stroke(rl, 7)) + path(shape, 'none', stroke(rim, 3.6));
  if (o.emblem && o.emblem !== 'none') a += emblem(o.emblem, 0, 0, 10, o.emblemColor ?? T.gold);
  a += path('M-17 -20Q-17 4 -8 16', 'none', { ...stroke('#FFFFFF', 3), opacity: 0.45 });
  return place(a, x, y, s, !!o.flip, o.rot ?? 0);
}

export type SignIcon = 'bread' | 'pretzel' | 'cheese' | 'clock' | 'cup' | 'flower' | 'key' | 'boot' | 'star' | 'heart' | 'cake' | 'fish' | 'none';

/** A shop-sign icon centred on (x, y), size ≈ r (radius-ish). */
export function signIcon(kind: SignIcon, x: number, y: number, r: number, color?: string): string {
  const k = r / 12;
  const sw = Math.max(1.4, 2.2 * k);
  let a = '';
  switch (kind) {
    case 'bread': {
      const c = color ?? T.bread;
      a = path('M-13 4C-15 -6 -6 -10 0 -10C8 -10 15 -6 13 4Q0 9 -13 4Z', c, stroke(darken(c, 0.4), sw * 1.2)) + path('M-6 -6L-3 0M0 -7L3 -1M6 -6L9 0', 'none', stroke(lighten(c, 0.5), sw * 1.1));
      break;
    }
    case 'pretzel': {
      const c = color ?? T.breadDeep;
      const d = 'M-8 8C-16 4 -16 -10 -6 -10C2 -10 5 1 8 8M8 8C16 4 16 -10 6 -10C-2 -10 -5 1 -8 8';
      a = path(d, 'none', stroke(darken(c, 0.4), sw * 3.4)) + path(d, 'none', stroke(c, sw * 2.2)) + circle(-6, -4, 1.1 * k * 1.2, '#FFFFFF') + circle(6, -5, 1.1 * k * 1.2, '#FFFFFF') + circle(0, 3, 1.1 * k * 1.2, '#FFFFFF');
      break;
    }
    case 'cheese': {
      const c = color ?? T.cheese;
      a = path('M-13 8V-2L10 -10L13 -2V8Z', c, stroke(darken(c, 0.38), sw * 1.2)) + path('M-13 -2L13 -2', 'none', stroke(darken(c, 0.38), sw)) + circle(-5, 3, 2.4, darken(c, 0.18)) + circle(5, 4, 1.8, darken(c, 0.18)) + circle(7, -5, 1.4, darken(c, 0.18));
      break;
    }
    case 'clock': {
      const c = color ?? '#FFFFFF';
      a = circle(0, 0, 12, c, stroke(T.goldDeep, sw * 1.4)) + path('M0 0V-8M0 0L6 3', 'none', stroke(P.ink, sw)) + circle(0, 0, 1.6, P.ink);
      break;
    }
    case 'cup': {
      const c = color ?? T.brights[2];
      a = path('M-11 -4H9V2C9 8 4 11 -1 11C-6 11 -11 8 -11 2Z', c, stroke(darken(c, 0.38), sw * 1.2)) + path('M9 -1C15 -1 15 6 8 6', 'none', stroke(darken(c, 0.38), sw * 1.2)) + path('M-5 -8Q-7 -11 -5 -14M1 -8Q-1 -11 1 -14', 'none', stroke('#FFFFFF', sw));
      break;
    }
    case 'flower':
      a = blossom(0, -1, 6.5, color ?? T.brights[0]) + path('M0 6V12', 'none', stroke(T.leafLine, sw));
      break;
    case 'key': {
      const c = color ?? T.gold;
      a = circle(-6, 0, 6, 'none', stroke(darken(c, 0.38), sw * 2.6)) + circle(-6, 0, 6, 'none', stroke(c, sw * 1.3)) + path('M0 0H13M9 0V5M13 0V4', 'none', stroke(darken(c, 0.38), sw * 2.4)) + path('M0 0H13M9 0V5M13 0V4', 'none', stroke(c, sw * 1.1));
      break;
    }
    case 'boot': {
      const c = color ?? T.brights[0];
      a = path('M-7 -12H3V2Q12 2 13 8V11H-9Z', c, stroke(darken(c, 0.38), sw * 1.2)) + path('M-9 7H13', 'none', stroke(darken(c, 0.38), sw));
      break;
    }
    case 'star':
      a = emblem('star', 0, 0, 11, color ?? T.gold);
      break;
    case 'heart':
      a = emblem('heart', 0, 0, 10, color ?? T.brights[0]);
      break;
    case 'cake': {
      const c = color ?? T.brights[0];
      a = path('M-11 2H11V10H-11Z', '#FFF3DE', stroke(T.breadLine, sw)) + path('M-11 2C-11 -6 11 -6 11 2Q8 6 5 2Q2 6 0 2Q-3 6 -6 2Q-9 6 -11 2Z', c, stroke(darken(c, 0.38), sw)) + circle(0, -6, 3, '#F2506E', stroke('#B23A54', sw * 0.7));
      break;
    }
    case 'fish': {
      const c = color ?? T.brights[2];
      a = path('M-12 0C-6 -8 6 -8 9 0C6 8 -6 8 -12 0ZM9 0L14 -6V6Z', c, stroke(darken(c, 0.38), sw)) + circle(-6, -1, 1.5, P.ink);
      break;
    }
    default:
      return '';
  }
  return place(a, x, y, k);
}

/**
 * A wrought-iron shop sign. (x, y) is where the bracket meets the wall; the bracket sticks out to
 * the right (flip: left) and the sign hangs below it. ≈ 56 wide × 66 tall at s = 1.
 */
export function hangingSign(x: number, y: number, s: number, o: { icon?: SignIcon; shape?: 'round' | 'shield' | 'rect'; color?: string; iconColor?: string; flip?: boolean } = {}): string {
  const color = o.color ?? T.cream;
  const ln = lineOf(color, 0.4);
  const iron = '#5E5383';
  let a = path('M0 -4H52M4 -4Q4 12 20 -4', 'none', stroke(iron, 3.4)) + path('M52 -4q4 -6 -2 -8', 'none', stroke(iron, 3)) + circle(0, -4, 3.4, iron);
  a += path('M16 -4V8M42 -4V8', 'none', stroke(iron, 2));
  const cx = 29;
  const cy = 30;
  switch (o.shape ?? 'round') {
    case 'shield':
      a += path(`M${cx - 22} 8H${cx + 22}V28C${cx + 22} 44 ${cx + 10} 52 ${cx} 56C${cx - 10} 52 ${cx - 22} 44 ${cx - 22} 28Z`, color, stroke(ln, 3.4));
      break;
    case 'rect':
      a += rect(cx - 24, 8, 48, 42, 8, color, stroke(ln, 3.4));
      break;
    default:
      a += circle(cx, cy, 23, color, stroke(ln, 3.4)) + circle(cx, cy, 18, 'none', { ...stroke(ln, 1.6), opacity: 0.5 });
  }
  a += signIcon(o.icon ?? 'bread', cx, cy, 13, o.iconColor);
  a += shine(cx - 12, cy - 12, 5, 3, -35, 0.6);
  return place(a, x, y, s, !!o.flip);
}

/* ------------------------------------------------------------------ windows & doors */

export type WindowShape = 'square' | 'arch' | 'round';

export interface WindowOpts {
  shape?: WindowShape;
  /** Warm lit glass (evenings) instead of daytime glass. */
  lit?: boolean;
  /** Frame colour (default white). */
  frame?: string;
  /** Shutter colour, or false for none. */
  shutters?: string | false;
  /** Shutters closed over the glass (needs shutters). */
  closed?: boolean;
  /** Flower box under the window: blossom colours (cycled), or false for none. */
  box?: string[] | false;
  boxColor?: string;
  /** Curtain colour, or false. */
  curtain?: string | false;
  /** Window bars (default true). */
  panes?: boolean;
}

/** A shuttered town window centred on (cx, cy), w × h (round: w is the diameter). */
export function townWindow(cx: number, cy: number, w: number, h: number, o: WindowOpts = {}): string {
  const shape = o.shape ?? 'square';
  const hh = shape === 'round' ? w : h;
  const frame = o.frame ?? '#FFFFFF';
  const fl = lineOf(frame, 0.4);
  const glass = o.lit ? url('ctLit') : url('ctGlass');
  const x0 = cx - w / 2;
  const y0 = cy - hh / 2;
  let d: string;
  if (shape === 'round') d = `M${n(cx - w / 2)} ${n(cy)}A${n(w / 2)} ${n(w / 2)} 0 1 1 ${n(cx + w / 2)} ${n(cy)}A${n(w / 2)} ${n(w / 2)} 0 1 1 ${n(cx - w / 2)} ${n(cy)}Z`;
  else if (shape === 'arch') d = `M${n(x0)} ${n(y0 + hh)}V${n(y0 + w / 2)}A${n(w / 2)} ${n(w / 2)} 0 0 1 ${n(x0 + w)} ${n(y0 + w / 2)}V${n(y0 + hh)}Z`;
  else d = `M${n(x0 + 3)} ${n(y0)}H${n(x0 + w - 3)}Q${n(x0 + w)} ${n(y0)} ${n(x0 + w)} ${n(y0 + 3)}V${n(y0 + hh)}H${n(x0)}V${n(y0 + 3)}Q${n(x0)} ${n(y0)} ${n(x0 + 3)} ${n(y0)}Z`;
  let s = '';
  if (o.lit) s += softGlow(cx, cy, Math.max(w, hh) * 0.95, '#FFF0B0', 0.9);
  const shut = o.shutters;
  const slats = (sx: number, sw: number, c: string): string => {
    let t = '';
    for (let yy = y0 + 7; yy < y0 + hh - 3; yy += 7) t += `M${n(sx + 3)} ${n(yy)}H${n(sx + sw - 3)}`;
    return path(t, 'none', { ...stroke(darken(c, 0.2), 1.8), opacity: 0.8 });
  };
  if (shut && !o.closed && shape !== 'round') {
    const sw = w * 0.48;
    const sl = darken(shut, 0.34);
    for (const sx of [x0 - sw - 3, x0 + w + 3]) s += rect(sx, y0, sw, hh, 3, shut, stroke(sl, 2.8)) + slats(sx, sw, shut);
  }
  s += path(d, glass, stroke(fl, 7.5)) + path(d, 'none', stroke(frame, 4));
  if (!o.lit) s += path(`M${n(x0 + w * 0.22)} ${n(y0 + hh * 0.7)}L${n(x0 + w * 0.62)} ${n(y0 + hh * 0.22)}`, 'none', { ...stroke('#FFFFFF', Math.max(2, w * 0.08)), opacity: 0.7 });
  if (o.curtain) {
    const c = o.curtain;
    const top = shape === 'arch' ? y0 + w * 0.45 : y0 + 3;
    s += path(`M${n(x0 + 3)} ${n(top)}H${n(x0 + w * 0.36)}Q${n(x0 + w * 0.2)} ${n(top + hh * 0.3)} ${n(x0 + 3)} ${n(top + hh * 0.55)}Z`, c, stroke(darken(c, 0.3), 1.8));
    s += path(`M${n(x0 + w - 3)} ${n(top)}H${n(x0 + w * 0.64)}Q${n(x0 + w * 0.8)} ${n(top + hh * 0.3)} ${n(x0 + w - 3)} ${n(top + hh * 0.55)}Z`, c, stroke(darken(c, 0.3), 1.8));
  }
  if (o.panes !== false) {
    const midY = shape === 'arch' ? y0 + Math.max(w / 2, hh * 0.5) : cy;
    s += path(`M${n(cx)} ${n(y0 + 2)}V${n(y0 + hh - 2)}M${n(x0 + 2)} ${n(midY)}H${n(x0 + w - 2)}`, 'none', stroke(frame, 3));
  }
  if (shut && o.closed) {
    const sl = darken(shut, 0.34);
    s += path(d, shut, stroke(sl, 3)) + path(`M${n(cx)} ${n(y0 + 2)}V${n(y0 + hh)}`, 'none', stroke(sl, 2.4)) + slats(x0, w / 2, shut) + slats(cx, w / 2, shut);
    s += heart(cx - w * 0.25, y0 + hh * 0.32, Math.max(2.4, w * 0.08), darken(shut, 0.4)) + heart(cx + w * 0.25, y0 + hh * 0.32, Math.max(2.4, w * 0.08), darken(shut, 0.4));
  }
  // sill
  s += rect(x0 - 4, y0 + hh - 1, w + 8, 6, 3, frame, stroke(fl, 2.4));
  if (o.box) s += flowerBox(cx, y0 + hh + 5, w + 10, o.box, o.boxColor);
  return s;
}

/** A window flower box whose top edge is centred on (cx, top), w wide, with blossoms in `colors` (cycled). */
export function flowerBox(cx: number, top: number, w: number, colors: string[] = [T.brights[0], '#FFFFFF', T.brights[1]], boxColor: string = T.wood): string {
  const bl = darken(boxColor, 0.36);
  const count = Math.max(2, Math.round(w / 11));
  let s = '';
  // trailing leaves
  for (let i = 0; i < count; i += 2) {
    const lx = cx - w / 2 + 4 + (i * (w - 8)) / Math.max(1, count - 1);
    s += path(`M${n(lx)} ${n(top + 4)}q-3 8 1 14`, 'none', stroke(T.leafLine, 4)) + path(`M${n(lx)} ${n(top + 4)}q-3 8 1 14`, 'none', stroke(T.leaf, 2));
  }
  for (let i = 0; i < count; i++) {
    const fx = cx - w / 2 + 5 + (i * (w - 10)) / Math.max(1, count - 1);
    s += circle(fx, top - 2, 5.4, T.leaf, stroke(T.leafLine, 2));
  }
  for (let i = 0; i < count; i++) {
    const fx = cx - w / 2 + 5 + (i * (w - 10)) / Math.max(1, count - 1);
    s += blossom(fx, top - 5 - (i % 2) * 3, 4.2, colors[i % colors.length]);
  }
  s += rect(cx - w / 2, top, w, 12, 3, boxColor, stroke(bl, 2.6)) + path(`M${n(cx - w / 2 + 4)} ${n(top + 6)}H${n(cx + w / 2 - 4)}`, 'none', { ...stroke(bl, 1.6), opacity: 0.5 });
  return s;
}

/** A front door standing on (cx, base): w × h, arched or square, with knob, little window and step. */
export function door(cx: number, base: number, w: number, h: number, o: { color?: string; shape?: 'arch' | 'square'; window?: boolean; step?: boolean; wreath?: string | false } = {}): string {
  const c = o.color ?? T.shutters[0];
  const ln = darken(c, 0.36);
  const x0 = cx - w / 2;
  const top = base - h;
  const d = (o.shape ?? 'arch') === 'arch' ? `M${n(x0)} ${n(base)}V${n(top + w / 2)}A${n(w / 2)} ${n(w / 2)} 0 0 1 ${n(x0 + w)} ${n(top + w / 2)}V${n(base)}Z` : `M${n(x0)} ${n(base)}V${n(top + 3)}Q${n(x0)} ${n(top)} ${n(x0 + 3)} ${n(top)}H${n(x0 + w - 3)}Q${n(x0 + w)} ${n(top)} ${n(x0 + w)} ${n(top + 3)}V${n(base)}Z`;
  let s = path(d, c, stroke(ln, 3.4));
  s += path(`M${n(x0 + w * 0.3)} ${n(top + h * 0.45)}V${n(base - 6)}M${n(x0 + w * 0.7)} ${n(top + h * 0.45)}V${n(base - 6)}`, 'none', { ...stroke(ln, 2), opacity: 0.45 });
  if (o.window !== false) s += circle(cx, top + Math.min(w * 0.5, h * 0.28), Math.min(w, h) * 0.17, url('ctGlass'), stroke(ln, 2.4));
  s += circle(x0 + w * 0.8, base - h * 0.42, Math.max(2, w * 0.07), T.gold, stroke(T.goldDeep, 1.6));
  if (o.wreath) s += circle(cx, top + h * 0.42, w * 0.2, 'none', stroke(T.leafLine, w * 0.13)) + circle(cx, top + h * 0.42, w * 0.2, 'none', stroke(o.wreath, w * 0.07));
  s += path(`M${n(x0 + 5)} ${n(top + h * 0.5)}V${n(top + w * 0.5)}`, 'none', { ...stroke('#FFFFFF', 2.4), opacity: 0.4 });
  if (o.step !== false) s += rect(x0 - 6, base - 4, w + 12, 7, 3, T.stoneMid, stroke(T.stoneLine, 2.4));
  return s;
}

/* ------------------------------------------------------------------ houses */

export type TimberPattern = 'cross' | 'diamond' | 'braces' | 'posts';

export interface TimberHouseOpts {
  /** Ground-floor width (default 150). Upper floors jut out 6 per floor. */
  w?: number;
  /** 1–3 floors (default 2). */
  floors?: number;
  wall?: string;
  timber?: string;
  roof?: string;
  pattern?: TimberPattern;
  /** Windows per upper floor, 1–3 (default 2). */
  windows?: number;
  windowShape?: WindowShape;
  shutters?: string | false;
  /** Shutters closed (on the top floor only, or 'all'). */
  closed?: boolean | 'all';
  /** Flower boxes under upper windows: blossom colours, or false. */
  boxes?: string[] | false;
  door?: string;
  doorShape?: 'arch' | 'square';
  doorSide?: 'left' | 'right';
  chimney?: boolean;
  smoke?: boolean;
  lit?: boolean;
  /** Hanging shop sign beside the door (icon), or false. */
  sign?: SignIcon | false;
  signColor?: string;
  /** Little window in the gable. */
  attic?: 'round' | 'heart' | 'none';
  /** Curtain colour in the windows, or false. */
  curtain?: string | false;
  flip?: boolean;
}

const TH_FLOOR = 84;

function timberLayout(o: TimberHouseOpts) {
  const W = o.w ?? 150;
  const floors = Math.max(1, Math.min(3, o.floors ?? 2));
  const k = Math.max(1, Math.min(3, o.windows ?? 2));
  const jet = (i: number) => (i === 0 ? 0 : 8 * i);
  const wins: Array<{ x: number; y: number; w: number; h: number; floor: number }> = [];
  for (let f = 1; f < floors; f++) {
    const hw = W / 2 + jet(f);
    const bw = (hw * 2) / k;
    const ww = Math.min(40, bw * 0.48);
    for (let i = 0; i < k; i++) wins.push({ x: -hw + bw * (i + 0.5), y: -f * TH_FLOOR - TH_FLOOR + 27, w: ww, h: 32, floor: f });
  }
  const doorX = (o.doorSide ?? 'right') === 'right' ? W / 2 - 34 : -W / 2 + 34;
  wins.push({ x: -doorX * 0.75, y: -TH_FLOOR + 36, w: 40, h: 34, floor: 0 });
  return { W, floors, k, jet, wins, doorX };
}

/** Scene centres of a timberHouse's windows (upper floors first, ground-floor window last), for counting badges. */
export function timberHouseWindows(x: number, base: number, s: number, o: TimberHouseOpts = {}): Array<[number, number]> {
  const L = timberLayout(o);
  return L.wins.map((w) => [x + (o.flip ? -w.x : w.x) * s, base + w.y * s]);
}

/**
 * Half-timbered storybook house standing on (x, base), gable to the front. ≈ 230 wide (roof eaves;
 * walls 150–166) × 290 tall at s = 1 with 2 floors (each extra floor +84). Upper floors jut out 8 per floor.
 */
export function timberHouse(x: number, base: number, s: number, o: TimberHouseOpts = {}): string {
  const L = timberLayout(o);
  const { W, floors, jet } = L;
  const wall = o.wall ?? T.plaster;
  const wl = darken(wall, 0.3);
  const timber = o.timber ?? T.timber;
  const tl = darken(timber, 0.4);
  const roof = o.roof ?? T.roof;
  const rl = darken(roof, 0.34);
  const top = -floors * TH_FLOOR;
  const hwTop = W / 2 + jet(floors - 1);
  const roofH = hwTop * 1.05 + 18;
  const beam = (d: string, w = 6): string => path(d, 'none', stroke(tl, w + 3.4)) + path(d, 'none', stroke(timber, w));
  let a = tshadow(0, 0, W / 2 + 26, 9);
  // chimney (behind the roof)
  if (o.chimney !== false) {
    const cx = hwTop * 0.5;
    const cy = top - roofH * 0.45;
    if (o.smoke) a += smoke(cx, cy - 46, 0.8);
    a += rect(cx - 11, cy - 40, 22, 44, 3, '#E9A595', stroke(darken('#E9A595', 0.36), 3)) + rect(cx - 14, cy - 46, 28, 9, 3, '#D88E80', stroke(darken('#E9A595', 0.36), 3));
  }
  // gable wall
  a += path(`M${n(-hwTop)} ${top}L0 ${n(top - roofH + 10)}L${n(hwTop)} ${top}Z`, wall, stroke(wl, 3.5));
  // floors (ground first)
  for (let f = 0; f < floors; f++) {
    const hw = W / 2 + jet(f);
    const y1 = -f * TH_FLOOR;
    const y0 = y1 - TH_FLOOR;
    a += rect(-hw, y0, hw * 2, TH_FLOOR, 0, wall, stroke(wl, 3.5));
    a += path(`M${n(-hw + 6)} ${n(y0 + 6)}V${n(y1 - 8)}`, 'none', { ...stroke('#FFFFFF', 4), opacity: 0.45 });
  }
  // stone plinth
  a += rect(-W / 2 - 3, -12, W + 6, 12, 3, T.stoneMid, stroke(T.stoneLine, 2.6));
  // timber frame on upper floors
  const pattern = o.pattern ?? 'cross';
  for (let f = 1; f < floors; f++) {
    const hw = W / 2 + jet(f);
    const y1 = -f * TH_FLOOR;
    const y0 = y1 - TH_FLOOR;
    const bw = (hw * 2) / L.k;
    const sill = y0 + 61;
    let d = `M${n(-hw + 3)} ${n(y0 + 3)}V${n(y1 - 3)}M${n(hw - 3)} ${n(y0 + 3)}V${n(y1 - 3)}M${n(-hw)} ${n(sill)}H${n(hw)}`;
    for (let i = 1; i < L.k; i++) d += `M${n(-hw + bw * i)} ${n(y0 + 3)}V${n(y1 - 3)}`;
    let pd = '';
    for (let i = 0; i < L.k; i++) {
      const bx0 = -hw + bw * i + 6;
      const bx1 = -hw + bw * (i + 1) - 6;
      const mx = (bx0 + bx1) / 2;
      const py0 = sill + 3;
      const py1 = y1 - 3;
      if (pattern === 'cross') pd += `M${n(bx0)} ${n(py0)}L${n(bx1)} ${n(py1)}M${n(bx1)} ${n(py0)}L${n(bx0)} ${n(py1)}`;
      else if (pattern === 'diamond') pd += `M${n(mx)} ${n(py0)}L${n(bx1)} ${n((py0 + py1) / 2)}L${n(mx)} ${n(py1)}L${n(bx0)} ${n((py0 + py1) / 2)}Z`;
      else if (pattern === 'braces') pd += `M${n(bx0)} ${n(py1)}L${n(mx)} ${n(py0)}L${n(bx1)} ${n(py1)}`;
      else pd += `M${n(mx)} ${n(py0)}V${n(py1)}`;
    }
    a += beam(d) + beam(pd, 4.6);
    // floor beam (jetty)
    a += beam(`M${n(-hw - 2)} ${n(y1)}H${n(hw + 2)}`, 8);
  }
  // ground floor frame
  a += beam(`M${n(-W / 2 + 3)} ${-TH_FLOOR}V-12M${n(W / 2 - 3)} ${-TH_FLOOR}V-12`);
  // gable timbers
  a += beam(`M0 ${n(top)}V${n(top - roofH + 22)}M${n(-hwTop * 0.55)} ${n(top)}L0 ${n(top - roofH * 0.48)}L${n(hwTop * 0.55)} ${n(top)}`, 5);
  a += beam(`M${n(-hwTop - 2)} ${n(top)}H${n(hwTop + 2)}`, 8);
  // attic window
  const att = o.attic ?? 'round';
  if (att !== 'none') {
    const ay = top - roofH * 0.42;
    a += att === 'heart' ? heart(0, ay, 11, o.lit ? T.lit : url('ctGlass'), stroke(tl, 3.4)) : circle(0, ay, 11, o.lit ? url('ctLit') : url('ctGlass'), stroke(tl, 4)) + path(`M-10 ${n(ay)}H10M0 ${n(ay - 10)}V${n(ay + 10)}`, 'none', stroke(timber, 2.4));
  }
  // windows
  L.wins.forEach((wn, i) => {
    const isTop = wn.floor === floors - 1 && wn.floor > 0;
    const closed = o.closed === 'all' ? wn.floor > 0 : !!o.closed && isTop;
    a += townWindow(wn.x, wn.y, wn.w, wn.h, {
      shape: o.windowShape ?? (wn.floor === 0 ? 'square' : 'square'),
      lit: o.lit,
      shutters: o.shutters ?? T.shutters[i % 2 ? 0 : 0],
      closed,
      box: wn.floor > 0 ? (o.boxes === undefined ? [T.brights[0], '#FFFFFF', T.brights[1]] : o.boxes) : false,
      curtain: o.curtain ?? false,
    });
  });
  // door
  a += door(L.doorX, -12, 38, 60, { color: o.door ?? T.shutters[1], shape: o.doorShape ?? 'arch' });
  // roof: thick eaves along the gable edges
  const ex = hwTop + 16;
  const roofD = `M${n(-ex)} ${n(top + 10)}L0 ${n(top - roofH)}L${n(ex)} ${n(top + 10)}`;
  a += path(roofD, 'none', stroke(rl, 30)) + path(roofD, 'none', stroke(roof, 23));
  a += path(roofD, 'none', { ...stroke(darken(roof, 0.14), 23), 'stroke-dasharray': '3 11', 'stroke-linecap': 'butt' });
  a += path(`M${n(-ex + 10)} ${n(top - 2)}L${n(-hwTop * 0.35)} ${n(top - roofH * 0.72)}`, 'none', { ...stroke('#FFFFFF', 4), opacity: 0.45 });
  a += circle(0, top - roofH - 4, 6, roof, stroke(rl, 3));
  if (o.sign) {
    const sx = L.doorX > 0 ? W / 2 : -W / 2;
    a += hangingSign(sx, -TH_FLOOR + 6, 0.8, { icon: o.sign, color: o.signColor, flip: sx < 0 });
  }
  return place(a, x, base, s, !!o.flip);
}

export type GableShape = 'step' | 'bell' | 'neck' | 'point';

export interface GableHouseOpts {
  /** Width (default 100). */
  w?: number;
  /** 2–4 floors (default 3). */
  floors?: number;
  wall?: string;
  /** Window frames + gable trim (default white). */
  trim?: string;
  gable?: GableShape;
  door?: string;
  /** Windows per floor, 1–3 (default 2). */
  windows?: number;
  shutters?: string | false;
  closed?: boolean;
  boxes?: string[] | false;
  lit?: boolean;
  /** Hoist beam with a hook at the top. */
  hoist?: boolean;
  curtain?: string | false;
  flip?: boolean;
}

const GH_FLOOR = 62;

/** Scene centres of a gableHouse's windows (top floor first), for counting badges. */
export function gableHouseWindows(x: number, base: number, s: number, o: GableHouseOpts = {}): Array<[number, number]> {
  const W = o.w ?? 100;
  const floors = Math.max(2, Math.min(4, o.floors ?? 3));
  const k = Math.max(1, Math.min(3, o.windows ?? 2));
  const out: Array<[number, number]> = [];
  for (let f = floors - 1; f >= 1; f--) for (let i = 0; i < k; i++) {
    const wx = -W / 2 + (W / k) * (i + 0.5);
    out.push([x + (o.flip ? -wx : wx) * s, base + (-f * GH_FLOOR - GH_FLOOR / 2 + 2) * s]);
  }
  return out;
}

/** A tall, narrow canal house with a fancy gable on (x, base). ≈ 100 wide × 270 tall at s = 1 (3 floors + gable). */
export function gableHouse(x: number, base: number, s: number, o: GableHouseOpts = {}): string {
  const W = o.w ?? 100;
  const hw = W / 2;
  const floors = Math.max(2, Math.min(4, o.floors ?? 3));
  const k = Math.max(1, Math.min(3, o.windows ?? 2));
  const wall = o.wall ?? T.walls[1];
  const wl = darken(wall, 0.32);
  const trim = o.trim ?? '#FFFFFF';
  const top = -floors * GH_FLOOR;
  const gh = W * 0.78;
  let gd: string;
  switch (o.gable ?? 'step') {
    case 'bell':
      gd = `M${-hw} ${top}C${-hw} ${n(top - gh * 0.25)} ${n(-W * 0.2)} ${n(top - gh * 0.38)} ${n(-W * 0.2)} ${n(top - gh * 0.66)}Q0 ${n(top - gh * 1.08)} ${n(W * 0.2)} ${n(top - gh * 0.66)}C${n(W * 0.2)} ${n(top - gh * 0.38)} ${hw} ${n(top - gh * 0.25)} ${hw} ${top}Z`;
      break;
    case 'neck':
      gd = `M${-hw} ${top}Q${-hw} ${n(top - gh * 0.36)} ${n(-W * 0.2)} ${n(top - gh * 0.36)}V${n(top - gh * 0.8)}L0 ${n(top - gh * 1.02)}L${n(W * 0.2)} ${n(top - gh * 0.8)}V${n(top - gh * 0.36)}Q${hw} ${n(top - gh * 0.36)} ${hw} ${top}Z`;
      break;
    case 'point':
      gd = `M${-hw} ${top}L0 ${n(top - gh * 0.9)}L${hw} ${top}Z`;
      break;
    default: {
      const st = gh / 4;
      const sx = W / 9;
      gd = `M${-hw} ${top}V${n(top - st)}H${n(-hw + sx)}V${n(top - st * 2)}H${n(-hw + sx * 2)}V${n(top - st * 3)}H${n(-hw + sx * 3)}V${n(top - st * 4)}H${n(hw - sx * 3)}V${n(top - st * 3)}H${n(hw - sx * 2)}V${n(top - st * 2)}H${n(hw - sx)}V${n(top - st)}H${hw}V${top}Z`;
    }
  }
  let a = tshadow(0, 0, hw + 18, 8);
  a += path(gd, wall, stroke(wl, 3.5));
  a += rect(-hw, top, W, -top, 0, wall, stroke(wl, 3.5));
  // trim lines
  a += path(gd.replace(/Z$/, ''), 'none', { ...stroke(trim, 4), opacity: 0.9, transform: 'translate(0 3)' });
  for (let f = 1; f < floors; f++) a += path(`M${-hw} ${-f * GH_FLOOR}H${hw}`, 'none', { ...stroke(trim, 4), opacity: 0.85 });
  // faint brick dashes
  let bricks = '';
  for (let yy = top + 14; yy < -10; yy += 16) bricks += `M${-hw + 6 + ((yy / 16) % 2 ? 8 : 0)} ${yy}h8m14 0h8m14 0h8m14 0h8`;
  a += path(bricks, 'none', { ...stroke(wl, 1.6), opacity: 0.22 });
  a += path(`M${-hw + 5} ${top + 6}V-10`, 'none', { ...stroke('#FFFFFF', 4), opacity: 0.4 });
  // gable window / hoist door
  const gy = top - gh * 0.42;
  a += townWindow(0, gy, 22, 22, { shape: 'round', lit: o.lit, frame: trim, panes: true });
  if (o.hoist !== false) {
    const hy = top - gh * 0.72;
    a += path(`M0 ${n(hy)}V${n(hy - 6)}`, 'none', stroke(T.woodLine, 4)) + rect(-3, hy - 8, 30, 7, 2, T.woodDeep, stroke(T.woodLine, 2.4));
    a += path(`M22 ${n(hy - 1)}V${n(hy + 26)}`, 'none', stroke('#8E7BB8', 1.6)) + path(`M22 ${n(hy + 26)}q0 6 4 6q4 0 4 -4`, 'none', stroke('#5E5383', 2.4));
  }
  // windows
  for (let f = 1; f < floors; f++)
    for (let i = 0; i < k; i++) {
      const wx = -hw + (W / k) * (i + 0.5);
      a += townWindow(wx, -f * GH_FLOOR - GH_FLOOR / 2 + 2, Math.min(28, (W / k) * 0.48), 36, {
        lit: o.lit,
        frame: trim,
        shutters: o.shutters ?? false,
        closed: o.closed && f === floors - 1,
        box: f === 1 ? (o.boxes ?? false) : false,
        curtain: o.curtain ?? false,
      });
    }
  // door with fanlight + steps
  const dc = o.door ?? T.shutters[0];
  const dx = k === 2 ? -hw + W * 0.3 : 0;
  a += path(`M${n(dx - 15)} -52A15 15 0 0 1 ${n(dx + 15)} -52Z`, o.lit ? url('ctLit') : url('ctGlass'), stroke(lineOf(trim, 0.4), 2.6));
  a += door(dx, -8, 30, 42, { color: dc, shape: 'square', window: false, step: false });
  a += rect(dx - 20, -8, 40, 8, 2, T.stoneMid, stroke(T.stoneLine, 2.4)) + rect(dx - 24, -3, 48, 5, 2, T.stoneMid, stroke(T.stoneLine, 2));
  if (k === 2) a += townWindow(hw - W * 0.26, -34, 24, 30, { lit: o.lit, frame: trim, box: o.boxes ?? false });
  return place(a, x, base, s, !!o.flip);
}

/** Puffs of chimney smoke rising from (x, y) (the bottom puff). */
export function smoke(x: number, y: number, s = 1, color = '#FFFFFF'): string {
  return g(
    circle(x, y, 9 * s, color, { opacity: 0.75 }) + circle(x + 8 * s, y - 16 * s, 12 * s, color, { opacity: 0.6 }) + circle(x + 2 * s, y - 36 * s, 15 * s, color, { opacity: 0.45 }),
  );
}

/* ------------------------------------------------------------------ shops */

export type ShopKind = 'bakery' | 'cheese' | 'flowers' | 'clocks' | 'cafe';

export interface ShopOpts {
  kind?: ShopKind;
  wall?: string;
  /** Shop-front panel colour. */
  trim?: string;
  roof?: string;
  /** Awning stripe colours. */
  awningA?: string;
  awningB?: string;
  /** Number of awning stripes (4–12, default 8). */
  stripes?: number;
  /** Goods in the shop window (0–6, default 4). */
  goods?: number;
  door?: string;
  lit?: boolean;
  /** Hanging sign with the shop's icon (default true). */
  sign?: boolean;
  /** Upper floor + roof (default true). */
  upper?: boolean;
  shutters?: string | false;
  boxes?: string[] | false;
  /** A crate of goods out front on the pavement. */
  crate?: boolean;
  flip?: boolean;
}

const SHOP_SLOTS: Array<[number, number]> = [
  [-66, -24],
  [-36, -24],
  [-6, -24],
  [-60, -50],
  [-32, -50],
  [-4, -50],
];

/** Scene points of the goods in a shopfront window (for counting badges). */
export function shopGoodsPoints(x: number, base: number, s: number, count: number, flip = false): Array<[number, number]> {
  return SHOP_SLOTS.slice(0, Math.max(0, Math.min(6, count))).map(([gx, gy]) => [x + (flip ? -gx : gx) * s, base + (gy - 6) * s]);
}

const SHOP_ICON: Record<ShopKind, SignIcon> = { bakery: 'pretzel', cheese: 'cheese', flowers: 'flower', clocks: 'clock', cafe: 'cup' };

/** One item of shop goods (kind-dependent) sitting on y (its bottom), centred on x. ≈ 26 wide. */
export function shopItem(kind: ShopKind, x: number, y: number, s = 1, i = 0): string {
  switch (kind) {
    case 'bakery':
      return i % 3 === 0 ? loaf(x, y - 9 * s, s * 0.8, 'round') : i % 3 === 1 ? loaf(x, y - 10 * s, s * 0.85, 'pretzel') : loaf(x, y - 8 * s, s * 0.8, 'croissant');
    case 'cheese':
      return cheese(x, y, s * 0.62, { kind: i % 2 ? 'wedge' : 'wheel' });
    case 'flowers':
      return flowerPot(x, y, s * 0.5, { pot: T.roofs[i % T.roofs.length], flowers: [T.brights[i % 5], T.brights[(i + 2) % 5]] });
    case 'clocks':
      return rect(x - 11 * s, y - 6 * s, 22 * s, 6 * s, 2 * s, T.woodDeep, stroke(T.woodLine, 2)) + clockFace(x, y - 17 * s, 11 * s, { hour: (i * 5) % 12, minute: (i * 17) % 60, rim: i % 2 ? T.brass : T.shutters[i % 6] });
    case 'cafe':
      return cake(x, y, s * 0.55, { icing: T.brights[i % 5] });
  }
}

/**
 * A little shop on (x, base): a shop window with goods under a striped scalloped awning, a door
 * and (optionally) an upper floor with a roof. ≈ 230 wide × 280 tall at s = 1 (with upper floor).
 * `bakery()` is the same with kind 'bakery'.
 */
export function shopfront(x: number, base: number, s: number, o: ShopOpts = {}): string {
  const kind = o.kind ?? 'bakery';
  const wall = o.wall ?? T.walls[0];
  const wl = darken(wall, 0.3);
  const trim = o.trim ?? T.shutters[0];
  const tl = darken(trim, 0.34);
  const roof = o.roof ?? T.roof;
  const rl = darken(roof, 0.34);
  const aA = o.awningA ?? T.brights[0];
  const aB = o.awningB ?? '#FFFFFF';
  let a = tshadow(0, 0, 124, 10);
  if (o.upper !== false) {
    // roof (behind, side view)
    a += path('M-120 -200L-84 -262H84L120 -200Z', roof, stroke(rl, 4));
    for (const [yy, hw] of [
      [-220, 108],
      [-240, 96],
    ] as const)
      a += path(`M${-hw} ${yy}H${hw}`, 'none', { ...stroke(rl, 2.6), opacity: 0.5 });
    a += path('M-74 -254H74', 'none', { ...stroke('#FFFFFF', 4), opacity: 0.45 });
    a += rect(48, -290, 22, 36, 3, '#E9A595', stroke(darken('#E9A595', 0.36), 3)) + rect(45, -294, 28, 8, 3, '#D88E80', stroke(darken('#E9A595', 0.36), 3));
    // dormer
    a += path('M-22 -206V-236L0 -254L22 -236V-206Z', wall, stroke(wl, 3.5)) + path('M-28 -232L0 -258L28 -232', 'none', stroke(rl, 8)) + path('M-28 -232L0 -258L28 -232', 'none', stroke(roof, 4));
    a += townWindow(0, -224, 18, 18, { shape: 'round', lit: o.lit });
    // upper wall
    a += rect(-104, -202, 208, 94, 0, wall, stroke(wl, 3.5));
    a += path('M-98 -196V-114', 'none', { ...stroke('#FFFFFF', 4), opacity: 0.45 });
    for (const wx of [-52, 52]) a += townWindow(wx, -168, 34, 38, { lit: o.lit, shutters: o.shutters ?? T.shutters[1], box: o.boxes === undefined ? [T.brights[0], '#FFFFFF', T.brights[3]] : o.boxes });
  } else {
    a += rect(-108, -126, 216, 16, 6, wall, stroke(wl, 3.5));
  }
  // shop front panel
  a += rect(-100, -112, 200, 112, 4, trim, stroke(tl, 4));
  a += rect(-96, -112, 192, 10, 3, lighten(trim, 0.3), stroke(tl, 2.6));
  // shop window
  a += rect(-90, -88, 112, 76, 6, o.lit ? url('ctLit') : url('ctGlass'), stroke(tl, 4));
  a += rect(-86, -38, 104, 5, 2, T.wood, stroke(T.woodLine, 2));
  a += rect(-86, -16, 104, 5, 2, T.wood, stroke(T.woodLine, 2));
  const count = Math.max(0, Math.min(6, o.goods ?? 4));
  for (let i = 0; i < count; i++) {
    const [gx, gy] = SHOP_SLOTS[i];
    a += shopItem(kind, gx, gy + 8, 1, i);
  }
  a += path('M-80 -80L-56 -56M-74 -84L-48 -58', 'none', { ...stroke('#FFFFFF', 3), opacity: 0.55 });
  // door
  a += door(56, 0, 40, 88, { color: o.door ?? T.walls[4], shape: 'arch', step: false });
  a += rect(30, -4, 52, 6, 2, T.stoneMid, stroke(T.stoneLine, 2));
  // awning over the window
  const st = Math.max(4, Math.min(12, o.stripes ?? 8));
  const ax0 = -98;
  const ax1 = 30;
  const bx0 = -106;
  const bx1 = 38;
  const yT = -112;
  const yB = -84;
  let aw = '';
  for (let i = 0; i < st; i++) {
    const t0 = i / st;
    const t1 = (i + 1) / st;
    const c = i % 2 ? aB : aA;
    aw += path(`M${n(ax0 + (ax1 - ax0) * t0)} ${yT}L${n(ax0 + (ax1 - ax0) * t1)} ${yT}L${n(bx0 + (bx1 - bx0) * t1)} ${yB}L${n(bx0 + (bx1 - bx0) * t0)} ${yB}Z`, c);
    const sx = bx0 + (bx1 - bx0) * t0;
    const sw = (bx1 - bx0) / st;
    aw += path(`M${n(sx)} ${yB}A${n(sw / 2)} ${n(sw / 2)} 0 0 0 ${n(sx + sw)} ${yB}Z`, c, stroke(lineOf(c, 0.3), 2.4));
  }
  a += aw + path(`M${ax0} ${yT}L${ax1} ${yT}L${bx1} ${yB}L${bx0} ${yB}Z`, 'none', stroke(lineOf(aA, 0.34), 3.4));
  a += path(`M${ax0 + 6} ${yT + 6}L${ax1 - 20} ${yT + 6}`, 'none', { ...stroke('#FFFFFF', 3), opacity: 0.45 });
  if (o.sign !== false) a += hangingSign(100, -118, 0.82, { icon: SHOP_ICON[kind], shape: kind === 'cheese' ? 'shield' : 'round' });
  if (o.crate) a += crate(-62, 0, 0.8, { goods: kind === 'flowers' ? 'flowers' : kind === 'cheese' ? 'cheese' : kind === 'bakery' ? 'bread' : 'apples' });
  return place(a, x, base, s, !!o.flip);
}

/** The bakery: a shopfront of kind 'bakery' (loaves, pretzels and croissants, pretzel sign). */
export const bakery = (x: number, base: number, s: number, o: Omit<ShopOpts, 'kind'> = {}): string => shopfront(x, base, s, { ...o, kind: 'bakery' });

/* ------------------------------------------------------------------ clock tower */

/** A clock face centred on (x, y), radius r. Hands point at hour (0–12) and minute (0–59). */
export function clockFace(x: number, y: number, r: number, o: { hour?: number; minute?: number; face?: string; rim?: string; ticks?: 4 | 12; hands?: string } = {}): string {
  const rim = o.rim ?? T.gold;
  const rl = darken(rim, 0.36);
  const face0 = o.face ?? T.cream;
  const hands = o.hands ?? P.ink;
  const hour = o.hour ?? 3;
  const minute = o.minute ?? 0;
  let s = circle(x, y, r, face0, stroke(rl, Math.max(2, r * 0.3)));
  s += circle(x, y, r, 'none', stroke(rim, Math.max(1.2, r * 0.18)));
  const ticks = o.ticks ?? 12;
  for (let i = 0; i < ticks; i++) {
    const ang = -90 + (360 / ticks) * i;
    const big = ticks === 4 || i % 3 === 0;
    const [ax, ay] = polar(x, y, r * (big ? 0.66 : 0.72), ang);
    const [bx, by] = polar(x, y, r * 0.84, ang);
    s += path(`M${n(ax)} ${n(ay)}L${n(bx)} ${n(by)}`, 'none', stroke(darken(face0, 0.45), Math.max(1, r * (big ? 0.1 : 0.06))));
  }
  const ha = -90 + ((hour % 12) + minute / 60) * 30;
  const ma = -90 + minute * 6;
  const [hx, hy] = polar(x, y, r * 0.48, ha);
  const [mx, my] = polar(x, y, r * 0.72, ma);
  s += path(`M${n(x)} ${n(y)}L${n(hx)} ${n(hy)}`, 'none', stroke(hands, Math.max(1.6, r * 0.13)));
  s += path(`M${n(x)} ${n(y)}L${n(mx)} ${n(my)}`, 'none', stroke(hands, Math.max(1.2, r * 0.08)));
  s += circle(x, y, Math.max(1.4, r * 0.09), rim, stroke(hands, Math.max(0.8, r * 0.04)));
  s += path(`M${n(x - r * 0.62)} ${n(y - r * 0.22)}A${n(r * 0.66)} ${n(r * 0.66)} 0 0 1 ${n(x - r * 0.2)} ${n(y - r * 0.62)}`, 'none', { ...stroke('#FFFFFF', Math.max(1.4, r * 0.08)), opacity: 0.7 });
  return s;
}

export interface ClockTowerOpts {
  /** Clock hands (0–12, 0–59). */
  hour?: number;
  minute?: number;
  wall?: string;
  roof?: string;
  roofShape?: 'cone' | 'pyramid' | 'dome';
  topper?: 'flag' | 'ball' | 'star' | 'arrow' | 'none';
  flagColor?: string;
  /** Bell visible in the belfry. */
  bell?: boolean;
  bellColor?: string;
  door?: string;
  lit?: boolean;
  face?: string;
  rim?: string;
  /** Small windows up the shaft (0–3, default 2). */
  windows?: number;
  /** Little railing balcony under the clock. */
  balcony?: boolean;
  /** Flower boxes on the balcony (colours) or false. */
  flowers?: string[] | false;
}

/** Scene centre of a clockTower's clock face (for hit areas). */
export const clockTowerFace = (x: number, base: number, s: number): [number, number] => [x, base - 214 * s];

/** A tall clock tower on (x, base). ≈ 130 wide × 400 tall at s = 1 (cone roof + topper). */
export function clockTower(x: number, base: number, s: number, o: ClockTowerOpts = {}): string {
  const wall = o.wall ?? T.walls[4];
  const wl = darken(wall, 0.32);
  const roof = o.roof ?? T.slate;
  const rl = darken(roof, 0.34);
  let a = tshadow(0, 0, 70, 9);
  // shaft
  a += path('M-50 0L-44 -180H44L50 0Z', wall, stroke(wl, 4));
  a += path('M-38 -14L-34 -170', 'none', { ...stroke('#FFFFFF', 5), opacity: 0.45 });
  a += path('M44 -6L40 -170', 'none', { ...stroke(wl, 6), opacity: 0.18 });
  // corner stones
  for (let i = 0; i < 6; i++) {
    const yy = -16 - i * 28;
    const off = 3 * (i / 6);
    a += rect(-50 + off, yy - 12, 12, 12, 2, lighten(wall, 0.35), stroke(wl, 2)) + rect(38 - off, yy - 12, 12, 12, 2, lighten(wall, 0.35), stroke(wl, 2));
  }
  a += rect(-56, -18, 112, 18, 4, T.stoneMid, stroke(T.stoneLine, 3));
  a += door(0, -18, 34, 56, { color: o.door ?? T.shutters[3], shape: 'arch', step: false });
  const wins = Math.max(0, Math.min(3, o.windows ?? 2));
  for (let i = 0; i < wins; i++) a += townWindow(0, -104 - i * 34, 14, 22, { shape: 'arch', lit: o.lit, panes: false });
  // clock storey
  a += rect(-54, -186, 108, 10, 4, lighten(wall, 0.3), stroke(wl, 3));
  a += rect(-48, -250, 96, 66, 4, wall, stroke(wl, 4));
  a += clockFace(0, -214, 30, { hour: o.hour ?? 10, minute: o.minute ?? 10, face: o.face, rim: o.rim });
  if (o.balcony) {
    a += rect(-60, -184, 120, 7, 3, T.woodDeep, stroke(T.woodLine, 2.4));
    let rails = '';
    for (let xx = -54; xx <= 54; xx += 12) rails += `M${xx} -184V-170`;
    a += path(rails + 'M-58 -170H58', 'none', stroke('#5E5383', 2.6));
    if (o.flowers) a += flowerBox(-36, -176, 34, o.flowers) + flowerBox(36, -176, 34, o.flowers);
  }
  // belfry
  a += rect(-54, -258, 108, 10, 4, lighten(wall, 0.3), stroke(wl, 3));
  a += rect(-44, -312, 88, 56, 3, wall, stroke(wl, 4));
  a += path('M-26 -258V-288A26 26 0 0 1 26 -288V-258Z', url('ctArch'), stroke(wl, 3.5));
  if (o.bell !== false) {
    const bc = o.bellColor ?? T.gold;
    const bl = darken(bc, 0.36);
    a += path('M0 -298V-292', 'none', stroke(bl, 3)) + path('M-14 -266C-14 -282 -10 -292 0 -292C10 -292 14 -282 14 -266Q16 -262 18 -260H-18Q-16 -262 -14 -266Z', bc, stroke(bl, 3)) + circle(0, -258, 4, bc, stroke(bl, 2.4)) + shine(-6, -280, 2.6, 6, 0, 0.6);
  }
  a += rect(-50, -318, 100, 10, 4, lighten(wall, 0.3), stroke(wl, 3));
  // roof
  const shape = o.roofShape ?? 'cone';
  let apex = -400;
  if (shape === 'dome') {
    a += path('M-48 -316C-48 -360 -20 -378 0 -378C20 -378 48 -360 48 -316Z', roof, stroke(rl, 4)) + path('M-24 -318C-24 -350 -12 -370 0 -376M24 -318C24 -350 12 -370 0 -376', 'none', { ...stroke(rl, 2.4), opacity: 0.5 });
    a += rect(-8, -394, 16, 18, 4, lighten(roof, 0.3), stroke(rl, 3));
    apex = -394;
  } else if (shape === 'pyramid') {
    a += path('M-56 -314L0 -384L56 -314Z', roof, stroke(rl, 4)) + path('M0 -384L-14 -316', 'none', { ...stroke(rl, 2.4), opacity: 0.5 });
    apex = -384;
  } else {
    a += path('M-58 -314Q-34 -330 -10 -390Q0 -406 10 -390Q34 -330 58 -314Q0 -302 -58 -314Z', roof, stroke(rl, 4));
    a += path('M-34 -322Q0 -314 34 -322M-22 -350Q0 -344 22 -350', 'none', { ...stroke(rl, 2.4), opacity: 0.5 });
    apex = -396;
  }
  a += path(`M-30 -322Q-18 -340 -10 ${apex + 30}`, 'none', { ...stroke('#FFFFFF', 4), opacity: 0.45 });
  switch (o.topper ?? 'flag') {
    case 'flag':
      a += flag(0, apex, { color: o.flagColor ?? T.flags[0], pole: 34, len: 34, shape: 'pennant' });
      break;
    case 'ball':
      a += path(`M0 ${apex}V${apex - 12}`, 'none', stroke(T.goldDeep, 3)) + circle(0, apex - 18, 8, T.gold, stroke(T.goldDeep, 2.6));
      break;
    case 'star':
      a += path(`M0 ${apex}V${apex - 12}`, 'none', stroke(T.goldDeep, 3)) + star(0, apex - 22, 11, T.gold, { outline: T.goldDeep, width: 2.4 });
      break;
    case 'arrow':
      a += path(`M0 ${apex}V${apex - 30}M-18 ${apex - 22}H18`, 'none', stroke('#5E5383', 3)) + path(`M18 ${apex - 22}l-7 -5v10Z`, '#5E5383') + path(`M-18 ${apex - 22}l-6 -5h8l3 5l-3 5h-8Z`, '#5E5383');
      break;
    default:
      break;
  }
  return place(a, x, base, s);
}

/* ------------------------------------------------------------------ the castle */

export interface CastleOpts {
  /** Wall colour (default lilac stone gradient). */
  wall?: string;
  /** Roof colour for every turret (or per turret with `roofs`). */
  roof?: string;
  /** Per-turret roof colours, in order [keep, front-left, front-right, back-left, back-right]. */
  roofs?: string[];
  /** Side turrets 0–4 (default 4): front-left, front-right, back-left, back-right. */
  towers?: number;
  /** Pennant colours per turret (same order as roofs), or false for no flags. */
  flags?: string[] | false;
  flagShape?: FlagShape;
  flagStripe?: string | false;
  /** Gate: open (dark arch), closed (wooden doors) or portcullis (grille). */
  gate?: 'open' | 'closed' | 'portcullis';
  gateColor?: string;
  /** Long banner hanging on the keep (colour) or false. */
  banner?: string | false;
  bannerEmblem?: Emblem;
  /** Lit windows (evening). */
  lit?: boolean;
  ivy?: boolean;
  flip?: boolean;
}

/** Scene points of the castle's flag tips, for counting badges (same order as flags). */
export function castleFlagPoints(x: number, base: number, s: number, o: CastleOpts = {}): Array<[number, number]> {
  const count = Math.max(0, Math.min(4, o.towers ?? 4));
  const pts: Array<[number, number]> = [[20, -346]];
  const slots: Array<[number, number]> = [
    [-124, -280],
    [156, -280],
    [-70, -311],
    [102, -311],
  ];
  for (let i = 0; i < count; i++) pts.push(slots[i]);
  return pts.map(([fx, fy]) => [x + (o.flip ? -fx : fx) * s, base + fy * s]);
}

/**
 * A storybook hilltop castle standing on (x, base): a tall keep with a cone roof, a crenellated
 * curtain wall with a gate and up to four round turrets with pennants. ≈ 360 wide × 390 tall at s = 1.
 */
export function castle(x: number, base: number, s: number, o: CastleOpts = {}): string {
  const wall = o.wall ?? url('ctStone');
  const wc = o.wall ?? T.stone;
  const wl = o.wall ? darken(o.wall, 0.36) : T.stoneLine;
  const roofs = o.roofs ?? [o.roof ?? T.roofs[0], o.roof ?? T.roofs[2], o.roof ?? T.roofs[2], o.roof ?? T.roofs[1], o.roof ?? T.roofs[1]];
  const flags = o.flags === false ? false : (o.flags ?? T.flags);
  const count = Math.max(0, Math.min(4, o.towers ?? 4));
  const fshape = o.flagShape ?? 'pennant';
  const lit = !!o.lit;
  const r = rng(7);
  const bricks = (x0: number, x1: number, y0: number, y1: number, k: number): string => {
    let d = '';
    for (let i = 0; i < k; i++) {
      const bx = x0 + 6 + r() * (x1 - x0 - 26);
      const by = y0 + 8 + r() * (y1 - y0 - 16);
      d += `M${n(bx)} ${n(by)}h${n(12 + r() * 8)}`;
    }
    return path(d, 'none', { ...stroke(wl, 2.4), opacity: 0.35 });
  };
  const coneRoof = (cx: number, y: number, hw: number, h: number, c: string): string => {
    const cl = darken(c, 0.34);
    return (
      path(`M${n(cx - hw)} ${n(y)}Q${n(cx - hw * 0.5)} ${n(y - h * 0.2)} ${n(cx - 3)} ${n(y - h + 3)}Q${n(cx)} ${n(y - h - 3)} ${n(cx + 3)} ${n(y - h + 3)}Q${n(cx + hw * 0.5)} ${n(y - h * 0.2)} ${n(cx + hw)} ${n(y)}Q${n(cx)} ${n(y + 10)} ${n(cx - hw)} ${n(y)}Z`, c, stroke(cl, 4)) +
      path(`M${n(cx - hw * 0.72)} ${n(y - h * 0.16)}Q${n(cx)} ${n(y - h * 0.08)} ${n(cx + hw * 0.72)} ${n(y - h * 0.16)}M${n(cx - hw * 0.45)} ${n(y - h * 0.42)}Q${n(cx)} ${n(y - h * 0.36)} ${n(cx + hw * 0.45)} ${n(y - h * 0.42)}`, 'none', { ...stroke(cl, 2.4), opacity: 0.45 }) +
      path(`M${n(cx - hw * 0.62)} ${n(y - h * 0.08)}Q${n(cx - hw * 0.4)} ${n(y - h * 0.4)} ${n(cx - hw * 0.12)} ${n(y - h * 0.8)}`, 'none', { ...stroke('#FFFFFF', 4), opacity: 0.45 })
    );
  };
  const turret = (cx: number, top: number, bottom: number, hw: number, roofC: string, flagC: string | undefined): string => {
    let t = rect(cx - hw, top, hw * 2, bottom - top, 0, wall, stroke(wl, 4));
    t += rect(cx + hw * 0.35, top + 4, hw * 0.55, bottom - top - 8, 0, wl, { opacity: 0.12 });
    t += path(`M${n(cx - hw + 7)} ${n(top + 8)}V${n(bottom - 10)}`, 'none', { ...stroke('#FFFFFF', 5), opacity: 0.45 });
    t += bricks(cx - hw, cx + hw, top, bottom, 3);
    t += townWindow(cx, top + 34, hw * 0.55, hw * 0.9, { shape: 'arch', lit, panes: false, frame: lighten(wc, 0.4) });
    t += rect(cx - hw - 5, top - 6, hw * 2 + 10, 12, 4, lighten(wc, 0.25), stroke(wl, 3));
    t += coneRoof(cx, top - 4, hw + 12, hw * 2.4, roofC);
    if (flagC) t += flag(cx, top - 4 - hw * 2.4 + 2, { color: flagC, shape: fshape, stripe: o.flagStripe ?? false, pole: 30, len: 32 });
    return t;
  };
  let a = tshadow(0, 0, 190, 14);
  // back turrets
  const backSlots: Array<[number, number]> = [
    [-86, -1],
    [86, 1],
  ];
  for (let i = 2; i < count; i++) {
    const [cx] = backSlots[i - 2];
    a += turret(cx, -236, -100, 22, roofs[i + 1] ?? roofs[0], flags ? flags[(i + 1) % flags.length] : undefined);
  }
  // keep
  a += rect(-58, -232, 116, 140, 0, wall, stroke(wl, 4));
  a += rect(20, -228, 34, 132, 0, wl, { opacity: 0.1 });
  a += bricks(-58, 58, -232, -100, 5);
  a += rect(-64, -240, 128, 14, 5, lighten(wc, 0.25), stroke(wl, 3));
  a += coneRoof(0, -238, 74, 88, roofs[0]);
  if (flags) a += flag(0, -324, { color: flags[0], shape: fshape, stripe: o.flagStripe ?? false, pole: 34, len: 40 });
  a += townWindow(0, -192, 30, 40, { shape: 'arch', lit, frame: lighten(wc, 0.4) });
  a += townWindow(-36, -150, 14, 22, { shape: 'arch', lit, panes: false, frame: lighten(wc, 0.4) }) + townWindow(36, -150, 14, 22, { shape: 'arch', lit, panes: false, frame: lighten(wc, 0.4) });
  if (o.banner) {
    const b = o.banner;
    const bl = darken(b, 0.34);
    a += path('M-14 -164H14V-118L0 -108L-14 -118Z', b, stroke(bl, 2.8)) + rect(-18, -168, 36, 6, 3, T.gold, stroke(T.goldDeep, 2));
    a += emblem(o.bannerEmblem ?? 'star', 0, -138, 8, o.bannerEmblem === 'heart' ? '#FFFFFF' : T.gold);
  }
  // curtain wall with crenellations
  const cw = 118;
  let cren = `M${-cw} 0V-112`;
  for (let xx = -cw; xx < cw; xx += 24) cren += `H${xx + 4}V-126H${xx + 16}V-112`;
  cren += `H${cw}V0Z`;
  a += path(cren, wall, stroke(wl, 4));
  a += path(`M${-cw + 8} -104H${cw - 8}`, 'none', { ...stroke(wl, 2.4), opacity: 0.35 });
  a += path(`M${-cw + 8} -100V-10`, 'none', { ...stroke('#FFFFFF', 5), opacity: 0.4 });
  a += bricks(-cw, cw, -100, -4, 10);
  for (const sx of [-74, 74]) a += rect(sx - 4, -84, 8, 24, 4, lit ? T.lit : '#7E74B2', { ...stroke(wl, 2), opacity: 0.9 });
  // gate
  const gate = o.gate ?? 'closed';
  const gd = 'M-30 0V-46A30 30 0 0 1 30 -46V0Z';
  a += path('M-38 0V-48A38 38 0 0 1 38 -48V0', lighten(wc, 0.3), stroke(wl, 3.5));
  if (gate === 'open') a += path(gd, url('ctArch'), stroke(wl, 3.5)) + path('M-30 0H30', 'none', stroke(wl, 3));
  else if (gate === 'portcullis') {
    a += path(gd, url('ctArch'), stroke(wl, 3.5));
    a += path('M-20 0V-64M-7 0V-75M7 0V-75M20 0V-64M-30 -14H30M-30 -34H30M-28 -54H28', 'none', stroke('#5E5383', 4));
  } else {
    const gc = o.gateColor ?? T.wood;
    const gl = darken(gc, 0.38);
    a += path(gd, gc, stroke(gl, 3.5)) + path('M0 0V-76M-30 -20H30M-30 -46H30', 'none', stroke(gl, 3));
    a += circle(-8, -30, 3.2, T.gold, stroke(T.goldDeep, 1.6)) + circle(8, -30, 3.2, T.gold, stroke(T.goldDeep, 1.6));
  }
  if (o.ivy) {
    for (const [ix, iy, ir] of [
      [-110, -60, 14],
      [-98, -78, 11],
      [-104, -40, 12],
      [-90, -22, 10],
      [96, -30, 11],
      [106, -48, 13],
    ] as const)
      a += circle(ix, iy, ir, T.leaf, stroke(T.leafLine, 2.4)) + circle(ix - ir * 0.3, iy - ir * 0.3, ir * 0.3, lighten(T.leaf, 0.4));
  }
  // front turrets
  const frontSlots: Array<[number, number]> = [
    [-140, 0],
    [140, 0],
  ];
  for (let i = 0; i < Math.min(2, count); i++) {
    const [cx] = frontSlots[i];
    a += turret(cx, -186, 0, 30, roofs[i + 1] ?? roofs[0], flags ? flags[(i + 1) % flags.length] : undefined);
  }
  return place(a, x, base, s, !!o.flip);
}

/** A crenellated stone wall from x0 to x1 standing on base, h tall, with arrow slits and optional pennants on posts. */
export function castleWall(x0: number, x1: number, base: number, h: number, o: { wall?: string; slits?: number; flags?: string[] | false; ivy?: boolean; lit?: boolean } = {}): string {
  const wall = o.wall ?? url('ctStone');
  const wl = o.wall ? darken(o.wall, 0.36) : T.stoneLine;
  let d = `M${n(x0)} ${n(base)}V${n(base - h)}`;
  for (let xx = x0; xx < x1 - 20; xx += 24) d += `H${n(xx + 4)}V${n(base - h - 14)}H${n(xx + 16)}V${n(base - h)}`;
  d += `H${n(x1)}V${n(base)}Z`;
  let s = path(d, wall, stroke(wl, 4));
  s += path(`M${n(x0 + 8)} ${n(base - h + 8)}V${n(base - 8)}`, 'none', { ...stroke('#FFFFFF', 5), opacity: 0.4 });
  const r = rng(Math.round(x0 + x1));
  let b = '';
  for (let i = 0; i < Math.round((x1 - x0) / 40); i++) b += `M${n(x0 + 10 + r() * (x1 - x0 - 30))} ${n(base - h + 10 + r() * (h - 20))}h${n(12 + r() * 8)}`;
  s += path(b, 'none', { ...stroke(wl, 2.4), opacity: 0.35 });
  const slits = o.slits ?? Math.round((x1 - x0) / 90);
  for (let i = 0; i < slits; i++) {
    const sx = x0 + ((x1 - x0) * (i + 0.5)) / slits;
    s += rect(sx - 4, base - h * 0.75, 8, Math.min(26, h * 0.35), 4, o.lit ? T.lit : '#7E74B2', { ...stroke(wl, 2), opacity: 0.9 });
  }
  if (o.ivy) for (let i = 0; i < 5; i++) s += circle(x0 + 14 + i * 10, base - 12 - (i % 2) * 14 - i * 6, 10 - i, T.leaf, stroke(T.leafLine, 2.4));
  if (o.flags) o.flags.forEach((c, i) => (s += flag(x0 + ((x1 - x0) * (i + 1)) / (o.flags as string[]).length - (x1 - x0) / (o.flags as string[]).length / 2, base - h - 14, { color: c, pole: 34, len: 30, shape: 'swallowtail' })));
  return s;
}

/* ------------------------------------------------------------------ food & market goods */

export type LoafKind = 'round' | 'long' | 'pretzel' | 'croissant' | 'baguette';

/** A bread item centred on (x, y). round ≈ 32 wide, baguette ≈ 64 long, pretzel ≈ 30, croissant ≈ 34 at s = 1. */
export function loaf(x: number, y: number, s: number, kind: LoafKind = 'round', color: string = T.bread, rot = 0): string {
  const ln = darken(color, 0.42);
  const slash = lighten(color, 0.5);
  let a = '';
  switch (kind) {
    case 'long':
      a = path('M-24 6C-28 -4 -18 -12 0 -12C18 -12 28 -4 24 6Q0 12 -24 6Z', color, stroke(ln, 3)) + path('M-14 -6L-8 2M-4 -8L2 0M6 -8L12 0', 'none', stroke(slash, 3.4));
      break;
    case 'baguette':
      a = path('M-32 4C-34 -2 -28 -8 -20 -8H22C30 -8 34 -2 32 4C30 8 24 8 20 8H-20C-26 8 -30 8 -32 4Z', color, stroke(ln, 3)) + path('M-20 -4L-14 4M-8 -4L-2 4M4 -4L10 4M16 -4L22 4', 'none', stroke(slash, 3));
      break;
    case 'pretzel': {
      const d = 'M-9 9C-19 5 -19 -11 -7 -11C2 -11 6 2 9 9M9 9C19 5 19 -11 7 -11C-2 -11 -6 2 -9 9';
      a = path(d, 'none', stroke(ln, 11)) + path(d, 'none', stroke(T.breadDeep, 7)) + path(d, 'none', { ...stroke('#FFFFFF', 2), opacity: 0.35 });
      a += circle(-11, -5, 1.4, '#FFFFFF') + circle(11, -4, 1.4, '#FFFFFF') + circle(0, 2, 1.4, '#FFFFFF') + circle(-4, -9, 1.2, '#FFFFFF');
      break;
    }
    case 'croissant':
      a = path('M-18 6C-22 -2 -14 -12 0 -12C14 -12 22 -2 18 6C14 2 10 0 8 2C6 -2 -6 -2 -8 2C-10 0 -14 2 -18 6Z', color, stroke(ln, 3)) + path('M-8 2Q-8 -6 -4 -10M8 2Q8 -6 4 -10', 'none', stroke(ln, 2.2));
      break;
    default:
      a = path('M-16 6C-18 -8 -8 -14 0 -14C8 -14 18 -8 16 6Q0 11 -16 6Z', color, stroke(ln, 3)) + path('M-6 -8Q0 -2 6 -8M-8 -1Q0 5 8 -1', 'none', stroke(slash, 3));
  }
  a += shine(-8, -6, 4, 2.2, -20, 0.55);
  return place(a, x, y, s, false, rot);
}

/** Cheese standing on (x, base): a wheel, a wedge, or a stack (two wheels + a wedge). ≈ 50 wide at s = 1. */
export function cheese(x: number, base: number, s: number, o: { kind?: 'wheel' | 'wedge' | 'stack'; color?: string; rind?: string; holes?: boolean } = {}): string {
  const c = o.color ?? T.cheese;
  const rind = o.rind ?? T.cheeseDeep;
  const ln = darken(rind, 0.36);
  const hole = darken(c, 0.14);
  const wheel = (y: number, w = 50, h = 26): string =>
    path(`M${-w / 2} ${y - h + 7}V${y - 6}Q0 ${y + 6} ${w / 2} ${y - 6}V${y - h + 7}Z`, rind, stroke(ln, 3)) + ellipse(0, y - h + 7, w / 2, 8, c, stroke(ln, 3)) + ellipse(-8, y - h + 6, 4, 2, hole) + ellipse(9, y - h + 9, 3, 1.6, hole);
  const wedge = (dx: number, y: number): string =>
    path(`M${dx - 22} ${y}V${y - 14}L${dx + 18} ${y - 28}L${dx + 22} ${y - 18}V${y}Z`, c, stroke(ln, 3)) + path(`M${dx - 22} ${y - 14}L${dx + 22} ${y - 18}`, 'none', stroke(ln, 2.6)) + (o.holes !== false ? circle(dx - 10, y - 7, 3.4, hole) + circle(dx + 4, y - 6, 2.4, hole) + circle(dx + 12, y - 11, 1.8, hole) : '');
  let a = tshadow(0, 0, 30, 5);
  switch (o.kind ?? 'wheel') {
    case 'wedge':
      a += wedge(0, 0);
      break;
    case 'stack':
      a += wheel(0, 54, 26) + wheel(-22, 50, 24) + wedge(4, -24);
      break;
    default:
      a += wheel(0);
  }
  a += shine(-12, -14, 4, 2, -20, 0.5);
  return place(a, x, base, s);
}

export type FruitKind = 'apple' | 'pear' | 'orange' | 'lemon' | 'cherries' | 'grapes' | 'strawberry';

/** A piece of fruit centred on (x, y), radius-ish r. */
export function fruit(x: number, y: number, r: number, kind: FruitKind = 'apple', color?: string): string {
  const k = r / 10;
  let a = '';
  const leaf = path('M1 -10Q8 -16 12 -10Q6 -6 1 -10Z', T.leaf, stroke(T.leafLine, 1.6));
  switch (kind) {
    case 'pear': {
      const c = color ?? '#C9E57A';
      a = path('M0 -12C5 -12 5 -4 8 2C12 10 6 14 0 14C-6 14 -12 10 -8 2C-5 -4 -5 -12 0 -12Z', c, stroke(darken(c, 0.38), 2.2)) + path('M0 -12V-16', 'none', stroke(T.woodLine, 2)) + leaf;
      break;
    }
    case 'orange': {
      const c = color ?? '#FFB45C';
      a = circle(0, 0, 10, c, stroke(darken(c, 0.38), 2.2)) + circle(-2, -8, 1.6, T.leafLine) + circle(3, 3, 0.8, darken(c, 0.2)) + circle(-4, 4, 0.8, darken(c, 0.2));
      break;
    }
    case 'lemon': {
      const c = color ?? '#FFE680';
      a = path('M-12 0Q-10 -9 0 -9Q10 -9 12 0Q10 9 0 9Q-10 9 -12 0Z', c, stroke(darken(c, 0.38), 2.2)) + circle(12, 0, 1.6, darken(c, 0.3));
      break;
    }
    case 'cherries': {
      const c = color ?? '#F2506E';
      a = path('M-5 2Q-2 -10 4 -14M5 4Q4 -8 4 -14', 'none', stroke(T.leafLine, 1.8)) + circle(-5, 5, 5.6, c, stroke(darken(c, 0.38), 2)) + circle(6, 6, 5.6, c, stroke(darken(c, 0.38), 2)) + path('M4 -14Q10 -18 13 -13Q8 -10 4 -14Z', T.leaf, stroke(T.leafLine, 1.4));
      break;
    }
    case 'grapes': {
      const c = color ?? '#B79BFF';
      for (const [gx, gy] of [
        [-6, -4],
        [0, -5],
        [6, -4],
        [-3, 2],
        [3, 2],
        [0, 8],
      ])
        a += circle(gx, gy, 4.4, c, stroke(darken(c, 0.38), 1.8));
      a += path('M0 -9V-14', 'none', stroke(T.woodLine, 2)) + leaf;
      break;
    }
    case 'strawberry': {
      const c = color ?? '#FF7A8C';
      a = path('M-10 -4Q0 -10 10 -4Q8 10 0 13Q-8 10 -10 -4Z', c, stroke(darken(c, 0.38), 2.2)) + path('M-7 -6L-2 -11L0 -6L4 -11L7 -6Z', T.leaf, stroke(T.leafLine, 1.4));
      for (const [px, py] of [
        [-4, 0],
        [3, -1],
        [0, 5],
        [-3, 8],
        [4, 6],
      ])
        a += ellipse(px, py, 0.9, 1.3, '#FFF4C8');
      break;
    }
    default: {
      const c = color ?? '#FF7F86';
      a = path('M0 -7C6 -13 13 -8 11 1C10 9 5 12 0 10C-5 12 -10 9 -11 1C-13 -8 -6 -13 0 -7Z', c, stroke(darken(c, 0.38), 2.2)) + path('M0 -7V-13', 'none', stroke(T.woodLine, 2)) + leaf;
    }
  }
  a += shine(-4, -3, 2.6, 1.6, -30, 0.6);
  return place(a, x, y, k);
}

/** A wrapped bunch of flowers whose wrap tip is at (x, y), pointing down. ≈ 34 wide × 50 tall at s = 1. */
export function bouquet(x: number, y: number, s: number, colors: string[] = [T.brights[0], T.brights[1], T.brights[3]], o: { wrap?: string; rot?: number } = {}): string {
  const wrap = o.wrap ?? '#FFF3E4';
  const wl = lineOf(wrap, 0.3);
  let a = path('M-4 -20L0 0L4 -20M-8 -20L0 0M8 -20L0 0', 'none', stroke(T.leafLine, 2.4));
  a += path('M-16 -28Q-20 -38 -10 -36M16 -28Q22 -38 12 -36', 'none', stroke(T.leafLine, 4)) + path('M-16 -28Q-20 -38 -10 -36M16 -28Q22 -38 12 -36', 'none', stroke(T.leaf, 2));
  const spots: Array<[number, number]> = [
    [-10, -38],
    [10, -38],
    [0, -46],
    [-4, -32],
    [7, -30],
  ];
  spots.forEach(([fx, fy], i) => (a += blossom(fx, fy, 6, colors[i % colors.length])));
  a += path('M-14 -30L0 2L14 -30Q0 -22 -14 -30Z', wrap, stroke(wl, 2.6)) + path('M-6 -14L6 -14', 'none', stroke(T.brights[0], 3));
  return place(a, x, y, s, false, o.rot ?? 0);
}

export type CrateGoods = 'apples' | 'pears' | 'oranges' | 'lemons' | 'bread' | 'cheese' | 'flowers' | 'empty';

/** A wooden crate standing on (x, base) with goods heaped on top. ≈ 70 wide × 55 tall at s = 1. */
export function crate(x: number, base: number, s: number, o: { goods?: CrateGoods; wood?: string; color?: string; colors?: string[] } = {}): string {
  const wood = o.wood ?? T.wood;
  const wl = darken(wood, 0.38);
  const goods = o.goods ?? 'apples';
  let a = tshadow(0, 0, 40, 6);
  let top = '';
  const heap: Array<[number, number]> = [
    [-22, -40],
    [0, -42],
    [22, -40],
    [-11, -50],
    [11, -50],
  ];
  if (goods === 'bread') top = loaf(-14, -42, 0.8, 'round') + loaf(14, -42, 0.8, 'round') + loaf(0, -52, 0.8, 'baguette', T.bread, -8);
  else if (goods === 'cheese') top = cheese(-12, -34, 0.55, { kind: 'wheel' }) + cheese(14, -34, 0.55, { kind: 'wedge' });
  else if (goods === 'flowers') top = bouquet(-14, -28, 0.7, o.colors ?? [T.brights[0], T.brights[3]], { rot: -10 }) + bouquet(14, -28, 0.7, o.colors ?? [T.brights[1], '#FFFFFF'], { rot: 10 });
  else if (goods !== 'empty') {
    const kind: FruitKind = goods === 'pears' ? 'pear' : goods === 'oranges' ? 'orange' : goods === 'lemons' ? 'lemon' : 'apple';
    top = heap.map(([fx, fy]) => fruit(fx, fy, 10, kind, o.color)).join('');
  }
  a += top;
  a += rect(-34, -36, 68, 36, 4, wood, stroke(wl, 3)) + path('M-34 -24H34M-34 -12H34', 'none', { ...stroke(wl, 2.2), opacity: 0.6 }) + path('M-28 -36V0M28 -36V0', 'none', stroke(wl, 3));
  a += path('M-24 -32H-4', 'none', { ...stroke('#FFFFFF', 2.4), opacity: 0.45 });
  return place(a, x, base, s);
}

/** A wicker basket standing on (x, base) with a handle and goods. ≈ 60 wide × 60 tall at s = 1. */
export function basket(x: number, base: number, s: number, o: { color?: string; goods?: 'flowers' | 'bread' | 'apples' | 'eggs' | 'empty'; colors?: string[]; handle?: boolean; cloth?: string | false } = {}): string {
  const c = o.color ?? '#EBC08C';
  const ln = darken(c, 0.4);
  let a = tshadow(0, 0, 32, 5);
  if (o.handle !== false) a += path('M-22 -26C-22 -62 22 -62 22 -26', 'none', stroke(ln, 7)) + path('M-22 -26C-22 -62 22 -62 22 -26', 'none', stroke(c, 3.6));
  const goods = o.goods ?? 'flowers';
  const cols = o.colors ?? [T.brights[0], T.brights[1], T.brights[3], '#FFFFFF'];
  if (goods === 'flowers') {
    a += path('M-20 -28Q-26 -40 -16 -40M20 -28Q26 -40 16 -40', 'none', stroke(T.leafLine, 3.4)) + path('M-20 -28Q-26 -40 -16 -40M20 -28Q26 -40 16 -40', 'none', stroke(T.leaf, 1.8));
    [[-14, -32], [0, -36], [14, -32], [-7, -28], [7, -28]].forEach(([fx, fy], i) => (a += blossom(fx, fy, 6.4, cols[i % cols.length])));
  } else if (goods === 'bread') a += loaf(-8, -32, 0.6, 'round') + loaf(10, -34, 0.6, 'baguette', T.bread, -24);
  else if (goods === 'apples') a += fruit(-12, -30, 8, 'apple', cols[0]) + fruit(4, -32, 8, 'apple', cols[0]) + fruit(14, -28, 8, 'apple', cols[0]);
  else if (goods === 'eggs') a += ellipse(-10, -28, 6, 8, '#FFF6E8', stroke('#D9C2A2', 2)) + ellipse(2, -30, 6, 8, '#FFE2C6', stroke('#D9C2A2', 2)) + ellipse(13, -28, 6, 8, '#FFF6E8', stroke('#D9C2A2', 2));
  if (o.cloth) a += path('M-26 -26Q-10 -16 6 -26L12 -14Q-6 -8 -22 -16Z', o.cloth, stroke(darken(o.cloth, 0.3), 2.2));
  a += path('M-26 -26L-20 0H20L26 -26Z', c, stroke(ln, 3));
  a += path('M-24 -18H24M-22 -9H22', 'none', { ...stroke(ln, 2), opacity: 0.55 }) + path('M-14 -26L-12 0M0 -26V0M14 -26L12 0', 'none', { ...stroke(ln, 1.8), opacity: 0.45 });
  a += rect(-28, -30, 56, 7, 3.5, lighten(c, 0.2), stroke(ln, 2.6));
  return place(a, x, base, s);
}

/* ------------------------------------------------------------------ market square */

export interface FountainOpts {
  /** 1–3 tiers (default 2). */
  tiers?: number;
  /** Water running (default true); false = a dry fountain. */
  water?: boolean;
  stone?: string;
  waterColor?: string;
  /** Jets from the top (0–5, default 3). */
  jets?: number;
  top?: 'ball' | 'flower' | 'fish' | 'star' | 'bird';
  topColor?: string;
  /** Coins glinting in the basin (0–6). */
  coins?: number;
  /** Flower ring on the basin rim (colours) or false. */
  flowers?: string[] | false;
}

/** Scene points of fountain coins (for counting badges). */
export function fountainCoinPoints(x: number, base: number, s: number, count: number): Array<[number, number]> {
  const slots: Array<[number, number]> = [
    [-62, -38],
    [-36, -32],
    [40, -33],
    [66, -40],
    [-50, -46],
    [56, -47],
  ];
  return slots.slice(0, Math.max(0, Math.min(6, count))).map(([cx, cy]) => [x + cx * s, base + cy * s]);
}

/** A tiered stone fountain standing on (x, base). ≈ 210 wide × 200 tall at s = 1 (2 tiers). */
export function fountain(x: number, base: number, s: number, o: FountainOpts = {}): string {
  const stoneC = o.stone ?? T.warmStone;
  const sf = o.stone ? o.stone : url('ctWarmStone');
  const sl = darken(stoneC, 0.4);
  const wc = o.waterColor ?? '#9FE0EE';
  const tiers = Math.max(1, Math.min(3, o.tiers ?? 2));
  const wet = o.water !== false;
  let a = tshadow(0, 0, 116, 12);
  // basin top + water
  a += ellipse(0, -42, 106, 20, sf, stroke(sl, 3.5));
  a += ellipse(0, -42, 94, 13, wet ? wc : darken(stoneC, 0.12), stroke(sl, 2.4));
  if (wet) a += path('M-60 -44q10 -4 20 0M20 -40q10 -4 20 0M-20 -36q8 -3 16 0', 'none', { ...stroke('#FFFFFF', 2.4), opacity: 0.8 });
  for (const [cx, cy] of fountainCoinPoints(0, 0, 1, o.coins ?? 0)) a += ellipse(cx, cy, 5, 3, T.gold, stroke(T.goldDeep, 1.6));
  // tiers (column + bowls), top to bottom positions
  const bowls: Array<[number, number]> = [
    [-100, 56],
    [-150, 32],
  ];
  const colTop = tiers === 1 ? -96 : tiers === 2 ? -100 : -150;
  a += rect(-10, colTop, 20, -42 - colTop + 4, 6, sf, stroke(sl, 3));
  a += path(`M-4 ${colTop + 6}V-46`, 'none', { ...stroke('#FFFFFF', 3), opacity: 0.5 });
  let streams = '';
  for (let t = 0; t < tiers - 1; t++) {
    const [by, rx] = bowls[t];
    const lowerY = t === 0 ? -44 : bowls[t - 1][0] - 2;
    if (wet) for (const sx of [-1, 1]) {
      const d = `M${sx * (rx - 2)} ${by + 2}Q${sx * (rx + 14)} ${by + 8} ${sx * (rx + 16)} ${lowerY}`;
      streams += path(d, 'none', { ...stroke(wc, 6), opacity: 0.85 }) + path(d, 'none', { ...stroke('#FFFFFF', 2), opacity: 0.8 });
    }
  }
  for (let t = 0; t < tiers - 1; t++) {
    const [by, rx] = bowls[t];
    a += path(`M${-rx} ${by}C${-rx} ${by + 16} ${-rx * 0.4} ${by + 24} 0 ${by + 24}C${rx * 0.4} ${by + 24} ${rx} ${by + 16} ${rx} ${by}Z`, sf, stroke(sl, 3.2));
    a += ellipse(0, by, rx, rx * 0.2, sf, stroke(sl, 3));
    a += ellipse(0, by, rx * 0.84, rx * 0.12, wet ? wc : darken(stoneC, 0.12));
    a += path(`M${-rx * 0.7} ${by + 8}Q${-rx * 0.5} ${by + 18} ${-rx * 0.15} ${by + 20}`, 'none', { ...stroke('#FFFFFF', 3), opacity: 0.45 });
  }
  // little top column + ornament
  const topY = tiers === 1 ? -96 : bowls[tiers - 2][0];
  a += rect(-6, topY - 18, 12, 18, 4, sf, stroke(sl, 2.6));
  const tc = o.topColor ?? T.brights[2];
  const oy = topY - 24;
  switch (o.top ?? 'ball') {
    case 'flower':
      a += blossom(0, oy - 4, 10, tc);
      break;
    case 'star':
      a += star(0, oy - 6, 13, T.gold, { outline: T.goldDeep, width: 2.6 });
      break;
    case 'fish':
      a += path(`M0 ${oy + 6}C-12 ${oy - 4} -10 ${oy - 18} 0 ${oy - 20}C10 ${oy - 18} 12 ${oy - 4} 0 ${oy + 6}ZM0 ${oy - 18}L-8 ${oy - 30}H8Z`, tc, stroke(darken(tc, 0.36), 2.6)) + circle(-3, oy - 6, 1.8, P.ink);
      break;
    case 'bird':
      a += path(`M-12 ${oy + 4}C-14 ${oy - 10} 0 ${oy - 14} 6 ${oy - 6}L16 ${oy - 10}L10 ${oy - 2}C10 ${oy + 6} -4 ${oy + 8} -12 ${oy + 4}Z`, tc, stroke(darken(tc, 0.36), 2.6)) + circle(4, oy - 6, 1.6, P.ink);
      break;
    default:
      a += circle(0, oy - 2, 10, tc, stroke(darken(tc, 0.36), 2.6)) + shine(-3, oy - 6, 3, 2);
  }
  if (wet) {
    const jets = Math.max(0, Math.min(5, o.jets ?? 3));
    for (let i = 0; i < jets; i++) {
      const t = jets === 1 ? 0 : -1 + (2 * i) / (jets - 1);
      const d = `M0 ${oy - 10}Q${n(t * 22)} ${oy - 44} ${n(t * 40)} ${oy + 8}`;
      a += path(d, 'none', { ...stroke(wc, 5), opacity: 0.85 }) + path(d, 'none', { ...stroke('#FFFFFF', 1.8), opacity: 0.85 });
    }
  }
  a += streams;
  // front of the basin wall
  a += path('M-106 -42A106 20 0 0 0 106 -42V-8A106 20 0 0 1 -106 -8Z', sf, stroke(sl, 3.5));
  a += path('M-106 -42A106 20 0 0 0 106 -42', 'none', stroke(sl, 3.5));
  a += path('M-90 -24Q-60 -14 -30 -12', 'none', { ...stroke('#FFFFFF', 4), opacity: 0.45 });
  for (const px of [-70, -24, 24, 70]) a += path(`M${px} ${-20 + Math.abs(px) * 0.1}V${-4 + Math.abs(px) * 0.06}`, 'none', { ...stroke(sl, 2), opacity: 0.35 });
  if (o.flowers) o.flowers.forEach((c, i, arr) => {
    const ang = 200 - (i * 220) / Math.max(1, arr.length - 1);
    const [fx, fy] = polar(0, -42, 1, ang);
    a += blossom(fx * 104, -42 + (fy + 0.0) * 20 + 2, 6, c);
  });
  if (wet) a += sparkle(-40, -60, 5) + sparkle(46, -112, 4);
  return place(a, x, base, s);
}

export type StallGoods = 'bread' | 'cheese' | 'flowers' | 'fruit';

export interface StallOpts {
  goods?: StallGoods;
  /** Items on the counter (1–7, default 5). */
  count?: number;
  canopyA?: string;
  canopyB?: string;
  /** Canopy stripes (4–10, default 6). */
  stripes?: number;
  wood?: string;
  /** Counter cloth colour. */
  cloth?: string;
  /** Round sign with the goods icon on top (default true). */
  sign?: boolean;
  /** Fruit kinds cycled for 'fruit' stalls. */
  fruits?: FruitKind[];
  /** Flower colours for 'flowers' stalls. */
  flowers?: string[];
}

/** Scene points of the goods on a market stall's counter (for counting badges). */
export function stallGoodsPoints(x: number, base: number, s: number, count: number): Array<[number, number]> {
  const k = Math.max(1, Math.min(7, count));
  return range(k).map((i) => [x + (k === 1 ? 0 : -66 + (132 * i) / (k - 1)) * s, base - 84 * s]);
}

/** A market stall standing on (x, base): striped canopy, wooden counter and goods. ≈ 210 wide × 230 tall at s = 1. */
export function marketStall(x: number, base: number, s: number, o: StallOpts = {}): string {
  const wood = o.wood ?? T.wood;
  const wl = darken(wood, 0.38);
  const cA = o.canopyA ?? T.brights[2];
  const cB = o.canopyB ?? '#FFFFFF';
  const goods = o.goods ?? 'bread';
  const k = Math.max(1, Math.min(7, o.count ?? 5));
  let a = tshadow(0, 0, 110, 10);
  // posts + back cloth
  a += rect(-84, -170, 10, 170, 3, wood, stroke(wl, 3)) + rect(74, -170, 10, 170, 3, wood, stroke(wl, 3));
  a += rect(-74, -156, 148, 86, 0, lighten(cA, 0.62), { opacity: 0.9 });
  // goods on the counter
  const xs = range(k).map((i) => (k === 1 ? 0 : -66 + (132 * i) / (k - 1)));
  const fr = o.fruits ?? ['apple', 'orange', 'pear', 'lemon', 'grapes', 'cherries', 'strawberry'];
  const fl = o.flowers ?? [T.brights[0], T.brights[1], T.brights[3], '#FFFFFF', T.brights[5]];
  xs.forEach((gx, i) => {
    if (goods === 'bread') a += i % 2 ? loaf(gx, -84, 0.95, i % 4 === 1 ? 'pretzel' : 'croissant') : loaf(gx, -84, 0.95, i % 4 === 0 ? 'round' : 'long');
    else if (goods === 'cheese') a += cheese(gx, -70, 0.58, { kind: i % 2 ? 'wedge' : 'wheel' });
    else if (goods === 'flowers') a += rect(gx - 10, -90, 20, 20, 3, '#C9D3F2', stroke('#8F98C9', 2.4)) + bouquet(gx, -82, 0.75, [fl[i % fl.length], fl[(i + 2) % fl.length]]);
    else a += fruit(gx - 6, -79, 9, fr[i % fr.length]) + fruit(gx + 6, -78, 9, fr[i % fr.length]) + fruit(gx, -92, 9, fr[i % fr.length]);
  });
  // counter
  const cloth = o.cloth ?? cA;
  a += rect(-92, -72, 184, 10, 4, lighten(wood, 0.2), stroke(wl, 3));
  a += rect(-86, -62, 172, 62, 3, wood, stroke(wl, 3)) + path('M-86 -40H86M-86 -20H86', 'none', { ...stroke(wl, 2), opacity: 0.5 });
  let val = 'M-88 -62H88V-52';
  for (let i = 0; i < 8; i++) val += `Q${n(88 - 11 - i * 22)} -40 ${n(88 - 22 - i * 22)} -52`;
  a += path(val + 'Z', cloth, stroke(lineOf(cloth, 0.32), 2.6));
  // canopy
  const st = Math.max(4, Math.min(10, o.stripes ?? 6));
  const tY = -206;
  const bY = -166;
  for (let i = 0; i < st; i++) {
    const t0 = i / st;
    const t1 = (i + 1) / st;
    const c = i % 2 ? cB : cA;
    a += path(`M${n(-72 + 144 * t0)} ${tY}L${n(-72 + 144 * t1)} ${tY}L${n(-100 + 200 * t1)} ${bY}L${n(-100 + 200 * t0)} ${bY}Z`, c);
    const sx = -100 + 200 * t0;
    const sw = 200 / st;
    a += path(`M${n(sx)} ${bY}A${n(sw / 2)} ${n(sw / 2)} 0 0 0 ${n(sx + sw)} ${bY}Z`, c, stroke(lineOf(c, 0.3), 2.4));
  }
  a += path(`M-72 ${tY}H72L100 ${bY}H-100Z`, 'none', stroke(lineOf(cA, 0.34), 3.4));
  a += path(`M-62 ${tY + 7}H40`, 'none', { ...stroke('#FFFFFF', 3), opacity: 0.45 });
  if (o.sign !== false) {
    const icon: SignIcon = goods === 'bread' ? 'bread' : goods === 'cheese' ? 'cheese' : goods === 'flowers' ? 'flower' : 'heart';
    a += circle(0, tY - 18, 20, T.cream, stroke(T.woodLine, 3)) + signIcon(goods === 'fruit' ? 'heart' : icon, 0, tY - 18, 11, goods === 'fruit' ? '#FF7F86' : undefined);
  }
  return place(a, x, base, s);
}

/* ------------------------------------------------------------------ town furniture */

/** Street lamp on (x, base), `h` tall. Lit lanterns glow. Optional hanging flower basket and banner. */
export function streetLamp(x: number, base: number, h: number, o: { lit?: boolean; color?: string; arms?: 1 | 2; basket?: string[] | false; banner?: string | false; flip?: boolean } = {}): string {
  const c = o.color ?? '#6E64A6';
  const cl = darken(c, 0.3);
  const lit = !!o.lit;
  const lantern = (lx: number, ly: number): string =>
    (lit ? softGlow(lx, ly, 46, '#FFF0B0', 1.1) : '') +
    path(`M${lx - 8} ${ly - 14}L${lx - 10} ${ly + 10}H${lx + 10}L${lx + 8} ${ly - 14}Z`, lit ? url('ctLit') : '#EAF6FF', stroke(cl, 2.6)) +
    path(`M${lx} ${ly - 14}V${ly + 10}`, 'none', stroke(cl, 1.6)) +
    path(`M${lx - 14} ${ly - 14}L${lx} ${ly - 26}L${lx + 14} ${ly - 14}Z`, c, stroke(cl, 2.6)) +
    circle(lx, ly - 28, 3, c) +
    rect(lx - 12, ly + 9, 24, 5, 2, c, stroke(cl, 2));
  let a = tshadow(0, 0, 18, 4);
  a += path(`M0 0V${-h}`, 'none', stroke(cl, 9)) + path(`M0 0V${-h}`, 'none', stroke(c, 5));
  a += rect(-9, -16, 18, 16, 4, c, stroke(cl, 2.6));
  if (o.banner) a += path(`M3 ${-h * 0.62}H24V${-h * 0.62 + 40}L13 ${-h * 0.62 + 32}L3 ${-h * 0.62 + 40}Z`, o.banner, stroke(darken(o.banner, 0.32), 2.4)) + path(`M3 ${-h * 0.62}H26`, 'none', stroke(cl, 3));
  if ((o.arms ?? 1) === 2) {
    a += path(`M0 ${-h + 20}Q-12 ${-h + 4} -26 ${-h + 8}M0 ${-h + 20}Q12 ${-h + 4} 26 ${-h + 8}`, 'none', stroke(cl, 4.6));
    a += lantern(-26, -h + 22) + lantern(26, -h + 22);
  } else a += lantern(0, -h - 12);
  if (o.basket) {
    const by = -h * 0.42;
    a += path(`M0 ${by - 14}H22M22 ${by - 14}V${by - 4}`, 'none', stroke(cl, 3));
    a += path(`M10 ${by}Q22 ${by + 14} 34 ${by}Z`, '#EBC08C', stroke(darken('#EBC08C', 0.4), 2.4));
    o.basket.slice(0, 4).forEach((fc, i) => (a += blossom(13 + i * 6, by - 2 - (i % 2) * 3, 4.4, fc)));
  }
  a += path(`M-2 -20V${-h + 30}`, 'none', { ...stroke('#FFFFFF', 1.8), opacity: 0.4 });
  return place(a, x, base, 1, !!o.flip);
}

/** Point t (0–1) along a sagging string from (x0, y0) to (x1, y1). */
export function garlandPoint(x0: number, y0: number, x1: number, y1: number, sag: number, t: number): [number, number] {
  return qpt([x0, y0], [(x0 + x1) / 2, (y0 + y1) / 2 + sag], [x1, y1], t);
}

/** Bunting: little flags (`colors`, one flag each) on a sagging string. Shapes: triangle, round, swallowtail. */
export function garland(x0: number, y0: number, x1: number, y1: number, sag: number, colors: string[] = T.flags, o: { shape?: 'triangle' | 'round' | 'swallowtail'; size?: number; line?: string } = {}): string {
  const size = o.size ?? 22;
  const mx = (x0 + x1) / 2;
  const my = (y0 + y1) / 2 + sag;
  let out = path(`M${n(x0)} ${n(y0)}Q${n(mx)} ${n(my)} ${n(x1)} ${n(y1)}`, 'none', stroke(o.line ?? '#8E7BC9', 2.4));
  colors.forEach((c, i) => {
    const [px, py] = garlandPoint(x0, y0, x1, y1, sag, (i + 0.5) / colors.length);
    const hw = size / 2;
    let d: string;
    if (o.shape === 'round') d = `M${n(px - hw)} ${n(py)}H${n(px + hw)}V${n(py + size * 0.5)}A${n(hw)} ${n(hw)} 0 0 1 ${n(px - hw)} ${n(py + size * 0.5)}Z`;
    else if (o.shape === 'swallowtail') d = `M${n(px - hw)} ${n(py)}H${n(px + hw)}V${n(py + size * 1.1)}L${n(px)} ${n(py + size * 0.7)}L${n(px - hw)} ${n(py + size * 1.1)}Z`;
    else d = `M${n(px - hw)} ${n(py)}L${n(px + hw)} ${n(py)}L${n(px)} ${n(py + size * 1.15)}Z`;
    out += path(d, c, stroke(lineOf(c, 0.3), 2.4));
  });
  return out;
}

/** Scene points of the flags in a garland (for counting badges). */
export function garlandPoints(x0: number, y0: number, x1: number, y1: number, sag: number, count: number, size = 22): Array<[number, number]> {
  return range(count).map((i) => {
    const [px, py] = garlandPoint(x0, y0, x1, y1, sag, (i + 0.5) / count);
    return [px, py + size * 0.45];
  });
}

/** String of round festoon bulbs on a sagging wire. Lit bulbs glow. */
export function stringLights(x0: number, y0: number, x1: number, y1: number, sag: number, count: number, o: { colors?: string[]; lit?: boolean; r?: number } = {}): string {
  const mx = (x0 + x1) / 2;
  const my = (y0 + y1) / 2 + sag;
  const r = o.r ?? 6;
  const cols = o.colors ?? ['#FFF2B0'];
  let s = path(`M${n(x0)} ${n(y0)}Q${n(mx)} ${n(my)} ${n(x1)} ${n(y1)}`, 'none', stroke('#6E64A6', 2));
  for (let i = 0; i < count; i++) {
    const [px, py] = garlandPoint(x0, y0, x1, y1, sag, (i + 0.5) / count);
    const c = cols[i % cols.length];
    if (o.lit) s += circle(px, py + r + 2, r * 2.6, c, { opacity: 0.22 });
    s += rect(px - r * 0.4, py - 1, r * 0.8, r * 0.6, 1, '#6E64A6') + circle(px, py + r * 0.9, r, c, stroke(darken(c, 0.3), 1.8)) + circle(px - r * 0.3, py + r * 0.6, r * 0.28, '#FFFFFF', { opacity: 0.8 });
  }
  return s;
}

/** A flower pot standing on (x, base). Kinds: round (blossom ball), tulip, daisy, tall (hollyhock-ish). ≈ 44 wide × 70 tall at s = 1. */
export function flowerPot(x: number, base: number, s: number, o: { pot?: string; flowers?: string[]; kind?: 'round' | 'tulip' | 'daisy' | 'tall'; count?: number } = {}): string {
  const pot = o.pot ?? '#F29A7E';
  const pl = darken(pot, 0.36);
  const cols = o.flowers ?? [T.brights[0], T.brights[1]];
  const kind = o.kind ?? 'round';
  let a = tshadow(0, 0, 24, 4);
  if (kind === 'tulip') {
    const k = Math.max(1, Math.min(5, o.count ?? 3));
    for (let i = 0; i < k; i++) {
      const tx = k === 1 ? 0 : -14 + (28 * i) / (k - 1);
      a += tulip(tx, -26, 0.62, cols[i % cols.length], { lean: tx * 0.6, leaves: i % 2 === 0 });
    }
  } else if (kind === 'daisy') {
    const k = Math.max(1, Math.min(5, o.count ?? 3));
    for (let i = 0; i < k; i++) {
      const tx = k === 1 ? 0 : -14 + (28 * i) / (k - 1);
      const ty = -50 - (i % 2) * 8;
      a += path(`M${n(tx * 0.4)} -28Q${n(tx * 0.6)} ${n(ty + 14)} ${n(tx)} ${n(ty)}`, 'none', stroke(T.leafLine, 3));
      a += blossom(tx, ty, 7, cols[i % cols.length]);
    }
  } else if (kind === 'tall') {
    a += path('M0 -28V-92', 'none', stroke(T.leafLine, 4)) + path('M0 -40Q-12 -48 -14 -58M0 -50Q12 -58 14 -66', 'none', stroke(T.leafLine, 3));
    [-90, -78, -66, -54].forEach((fy, i) => (a += blossom(i % 2 ? 4 : -4, fy, 7 - i * 0.4, cols[i % cols.length])));
  } else {
    a += puffBall(0, -50, 22, T.leaf);
    const k = Math.max(1, Math.min(7, o.count ?? 5));
    const spots: Array<[number, number]> = [
      [-12, -56],
      [10, -60],
      [0, -44],
      [-16, -40],
      [16, -42],
      [0, -66],
      [-4, -52],
    ];
    for (let i = 0; i < k; i++) a += blossom(spots[i][0], spots[i][1], 5.4, cols[i % cols.length]);
  }
  a += path('M-18 -30L-13 0H13L18 -30Z', pot, stroke(pl, 3)) + rect(-21, -34, 42, 9, 4, lighten(pot, 0.15), stroke(pl, 2.6));
  a += path('M-12 -22L-9 -6', 'none', { ...stroke('#FFFFFF', 2.6), opacity: 0.45 });
  return place(a, x, base, s);
}

/** Leafy ball (no seams) centred on (x, y), radius r. */
function puffBall(x: number, y: number, r: number, fill: string): string {
  const ln = darken(fill, 0.36);
  const pts: Array<[number, number, number]> = [
    [x - r * 0.45, y + r * 0.15, r * 0.62],
    [x + r * 0.45, y + r * 0.15, r * 0.62],
    [x, y - r * 0.3, r * 0.68],
    [x, y + r * 0.3, r * 0.6],
  ];
  return pts.map(([cx, cy, cr]) => circle(cx, cy, cr + 1.6, ln)).join('') + pts.map(([cx, cy, cr]) => circle(cx, cy, cr - 1.2, fill)).join('') + circle(x - r * 0.35, y - r * 0.4, r * 0.18, '#FFFFFF', { opacity: 0.4 });
}

export type TreeShape = 'round' | 'cone' | 'lollipop' | 'poplar';

/** Town tree on (x, base), h tall. Optional fruit (count) or blossom dots. */
export function townTree(x: number, base: number, h: number, o: { fill?: string; shape?: TreeShape; fruit?: string | false; fruits?: number; blossom?: string | false; mode?: Mode; flip?: boolean } = {}): string {
  const fill = o.fill ?? (o.mode === 'night' ? '#7FA3C4' : T.leaf);
  const fl = darken(fill, 0.36);
  const shape = o.shape ?? 'round';
  const trunkH = shape === 'lollipop' ? h * 0.5 : h * 0.3;
  let a = tshadow(0, 0, h * 0.24, h * 0.04);
  a += path(`M-6 0L-4 ${n(-trunkH - 6)}H4L6 0Z`, T.woodDeep, stroke(T.woodLine, 3));
  let cx = 0;
  let cy = 0;
  let cr = 0;
  if (shape === 'cone') {
    a += path(`M${n(-h * 0.26)} ${n(-trunkH + 6)}Q0 ${n(-trunkH - 2)} ${n(h * 0.26)} ${n(-trunkH + 6)}L4 ${n(-h + 4)}Q0 ${n(-h - 4)} -4 ${n(-h + 4)}Z`, fill, stroke(fl, 3.4));
    a += path(`M${n(-h * 0.14)} ${n(-trunkH - 10)}L${n(-h * 0.04)} ${n(-h * 0.8)}`, 'none', { ...stroke('#FFFFFF', 3.4), opacity: 0.4 });
    cx = 0;
    cy = -trunkH - (h - trunkH) * 0.4;
    cr = h * 0.16;
  } else if (shape === 'poplar') {
    a += path(`M0 ${n(-trunkH + 10)}C${n(-h * 0.2)} ${n(-trunkH - 10)} ${n(-h * 0.16)} ${n(-h * 0.9)} 0 ${n(-h)}C${n(h * 0.16)} ${n(-h * 0.9)} ${n(h * 0.2)} ${n(-trunkH - 10)} 0 ${n(-trunkH + 10)}Z`, fill, stroke(fl, 3.4));
    a += path(`M${n(-h * 0.07)} ${n(-trunkH - 8)}Q${n(-h * 0.1)} ${n(-h * 0.6)} ${n(-h * 0.03)} ${n(-h * 0.88)}`, 'none', { ...stroke('#FFFFFF', 3.4), opacity: 0.4 });
    cx = 0;
    cy = -h * 0.62;
    cr = h * 0.1;
  } else {
    cr = shape === 'lollipop' ? (h - trunkH) * 0.48 : (h - trunkH) * 0.5;
    cx = 0;
    cy = -h + cr;
    a += puffBall(cx, cy, cr, fill);
  }
  const k = Math.max(0, o.fruits ?? (o.fruit ? 5 : 0));
  if (o.fruit) {
    const spots: Array<[number, number]> = [
      [-0.5, -0.1],
      [0.42, -0.3],
      [0.1, 0.4],
      [-0.25, -0.55],
      [0.55, 0.25],
      [-0.6, 0.35],
      [0.15, -0.7],
    ];
    for (let i = 0; i < Math.min(7, k); i++) a += fruit(cx + spots[i][0] * cr, cy + spots[i][1] * cr * (shape === 'poplar' ? 3 : 1), Math.max(5, cr * 0.16), 'apple', o.fruit);
  }
  if (o.blossom) {
    const r = rng(Math.round(h));
    for (let i = 0; i < 9; i++) {
      const [px, py] = polar(cx, cy, cr * (0.25 + r() * 0.6), r() * 360);
      a += blossom(px, py * (shape === 'poplar' ? 1 : 1), Math.max(3, cr * 0.1), o.blossom, '#FFFFFF');
    }
  }
  return place(a, x, base, 1, !!o.flip);
}

/** Rounded hedge/bush on (x, base), w × h, optionally dotted with flowers. */
export function bush(x: number, base: number, w: number, h: number, o: { fill?: string; flowers?: string[] | false; count?: number; seed?: number } = {}): string {
  const fill = o.fill ?? T.leaf;
  const fl = darken(fill, 0.36);
  const hw = w / 2;
  const pts: Array<[number, number, number]> = [
    [x - hw * 0.55, base - h * 0.42, h * 0.45],
    [x + hw * 0.55, base - h * 0.42, h * 0.45],
    [x - hw * 0.15, base - h * 0.6, h * 0.42],
    [x + hw * 0.25, base - h * 0.58, h * 0.44],
  ];
  let s = tshadow(x, base, hw * 1.05, 6);
  s += pts.map(([cx, cy, r]) => circle(cx, cy, r + 1.8, fl)).join('') + rect(x - hw, base - h * 0.45, w, h * 0.45, 0, fl) + pts.map(([cx, cy, r]) => circle(cx, cy, r - 1.4, fill)).join('') + rect(x - hw + 1.8, base - h * 0.45, w - 3.6, h * 0.45 - 1.8, 0, fill);
  s += circle(x - hw * 0.5, base - h * 0.7, h * 0.12, '#FFFFFF', { opacity: 0.35 });
  if (o.flowers) {
    const r = rng(o.seed ?? 4);
    const k = o.count ?? Math.round(w / 18);
    for (let i = 0; i < k; i++) s += blossom(x - hw * 0.8 + r() * hw * 1.6, base - h * (0.2 + r() * 0.7), 4.6, o.flowers[i % o.flowers.length]);
  }
  return s;
}

/** A park bench on (x, base) (front view, slightly angled). ≈ 110 wide × 66 tall at s = 1. */
export function bench(x: number, base: number, s: number, o: { color?: string; iron?: string } = {}): string {
  const c = o.color ?? T.shutters[1];
  const cl = darken(c, 0.36);
  const iron = o.iron ?? '#6E64A6';
  let a = tshadow(0, 0, 60, 6);
  a += path('M-46 0V-30M46 0V-30M-44 -30Q-50 -50 -46 -62M44 -30Q50 -50 46 -62', 'none', stroke(iron, 5));
  for (const yy of [-64, -52]) a += rect(-54, yy, 108, 9, 4, c, stroke(cl, 2.6));
  a += rect(-56, -34, 112, 11, 4, c, stroke(cl, 2.6)) + rect(-54, -24, 108, 6, 3, darken(c, 0.12), stroke(cl, 2));
  a += path('M-50 -60H20', 'none', { ...stroke('#FFFFFF', 2.4), opacity: 0.5 });
  return place(a, x, base, s);
}

/** A signpost on (x, base) with 1–3 arrow boards (colours) and optional icons. ≈ 100 wide × 130 tall at s = 1. */
export function signpost(x: number, base: number, s: number, o: { boards?: string[]; icons?: SignIcon[]; flip?: boolean } = {}): string {
  const boards = (o.boards ?? [T.brights[1], T.brights[2], T.brights[0]]).slice(0, 3);
  let a = tshadow(0, 0, 18, 4) + rect(-5, -128, 10, 128, 3, T.wood, stroke(T.woodLine, 3)) + circle(0, -130, 6, T.gold, stroke(T.goldDeep, 2));
  boards.forEach((c, i) => {
    const y = -112 + i * 30;
    const dir = i % 2 ? -1 : 1;
    const cl = darken(c, 0.34);
    const d = dir > 0 ? `M-12 ${y}H34L46 ${y + 10}L34 ${y + 20}H-12Z` : `M12 ${y}H-34L-46 ${y + 10}L-34 ${y + 20}H12Z`;
    a += path(d, c, stroke(cl, 2.8));
    const icon = o.icons?.[i];
    if (icon && icon !== 'none') a += signIcon(icon, dir * 16, y + 10, 7.5);
    else a += path(`M${dir * 0} ${y + 10}H${dir * 26}`, 'none', { ...stroke(lighten(c, 0.55), 3), 'stroke-dasharray': '4 4' });
  });
  return place(a, x, base, s, !!o.flip);
}

/* ------------------------------------------------------------------ café */

/** A teacup on a saucer standing on (x, base). ≈ 30 wide at s = 1. */
export function cup(x: number, base: number, s: number, o: { color?: string; steam?: boolean; saucer?: string } = {}): string {
  const c = o.color ?? T.brights[2];
  const cl = darken(c, 0.36);
  let a = ellipse(0, -2, 16, 3.6, o.saucer ?? '#FFFFFF', stroke('#B9AED8', 2));
  a += path('M-11 -20H11V-12C11 -6 6 -3 0 -3C-6 -3 -11 -6 -11 -12Z', c, stroke(cl, 2.4)) + path('M11 -17C17 -17 17 -9 10 -9', 'none', stroke(cl, 2.6));
  a += ellipse(0, -20, 11, 2.6, '#C9906A', stroke(cl, 1.8));
  if (o.steam) a += path('M-4 -26Q-8 -32 -4 -38M4 -26Q0 -32 4 -38', 'none', { ...stroke('#FFFFFF', 2.6), opacity: 0.85 });
  return place(a, x, base, s);
}

/** A little cake standing on (x, base): 1–3 layers, icing drips, a cherry, optional cake stand. ≈ 50 wide at s = 1. */
export function cake(x: number, base: number, s: number, o: { layers?: number; icing?: string; sponge?: string; cherry?: boolean; stand?: boolean; candles?: number } = {}): string {
  const icing = o.icing ?? T.brights[0];
  const il = darken(icing, 0.34);
  const sponge = o.sponge ?? '#FFF0D6';
  const sl = T.breadLine;
  const layers = Math.max(1, Math.min(3, o.layers ?? 2));
  let a = '';
  let y = 0;
  if (o.stand) {
    a += path('M-6 0H6L4 -10H-4Z', '#FFFFFF', stroke('#B9AED8', 2)) + ellipse(0, -12, 30, 4, '#FFFFFF', stroke('#B9AED8', 2));
    y = -14;
  }
  for (let i = 0; i < layers; i++) {
    const hw = 22 - i * 5;
    const h = 14;
    a += rect(-hw, y - h, hw * 2, h, 3, sponge, stroke(sl, 2.4));
    let drip = `M${-hw} ${y - h + 4}V${y - h + 2}`;
    drip += `Q${-hw} ${y - h - 2} ${-hw + 4} ${y - h - 2}H${hw - 4}Q${hw} ${y - h - 2} ${hw} ${y - h + 2}V${y - h + 4}`;
    for (let j = 0; j < 4; j++) drip += `Q${n(hw - (hw / 2) * j - hw / 4)} ${y - h + 12 - (j % 2) * 4} ${n(hw - (hw / 2) * (j + 1))} ${y - h + 4}`;
    a += path(drip + 'Z', icing, stroke(il, 2.2));
    y -= h;
  }
  const candles = Math.max(0, Math.min(5, o.candles ?? 0));
  for (let i = 0; i < candles; i++) {
    const cx = candles === 1 ? 0 : -8 + (16 * i) / (candles - 1);
    a += rect(cx - 1.6, y - 12, 3.2, 12, 1, T.brights[(i + 2) % 6], stroke(darken(T.brights[(i + 2) % 6], 0.3), 1)) + ellipse(cx, y - 15, 2.2, 3.4, '#FFC35C');
  }
  if (o.cherry !== false && candles === 0) a += circle(0, y - 5, 4.6, '#F2506E', stroke('#B23A54', 2)) + path(`M1 ${y - 9}q3 -6 7 -6`, 'none', stroke(T.leafLine, 1.6)) + circle(-1.4, y - 6.6, 1.2, '#FFFFFF');
  return place(a, x, base, s);
}

/** A round café table on (x, base) with a cloth, cups, a cake and optional parasol. ≈ 120 wide × 90 tall (230 with parasol) at s = 1. */
export function cafeTable(x: number, base: number, s: number, o: { cloth?: string; clothB?: string; pattern?: 'plain' | 'check' | 'dots' | 'stripes'; cups?: number; cupColor?: string; cake?: boolean; vase?: string | false; parasol?: [string, string] | false; croissant?: boolean } = {}): string {
  const cloth = o.cloth ?? '#FFFFFF';
  const cb = o.clothB ?? T.brights[0];
  const cl = lineOf(cloth, 0.3);
  let a = tshadow(0, 0, 52, 7);
  if (o.parasol) a += parasol(0, -70, 1, { a: o.parasol[0], b: o.parasol[1], pole: 160 });
  a += path('M-4 0V-60M4 0V-60', 'none', stroke('#6E64A6', 3)) + path('M-24 0Q0 -8 24 0', 'none', stroke('#6E64A6', 4));
  // cloth
  const clothD = 'M-56 -70Q-60 -46 -52 -36Q-40 -30 -26 -36Q-13 -30 0 -36Q13 -30 26 -36Q40 -30 52 -36Q60 -46 56 -70Z';
  a += path(clothD, cloth, stroke(cl, 2.8));
  const pat = o.pattern ?? 'check';
  if (pat === 'check') {
    let d = '';
    for (let xx = -48; xx <= 48; xx += 16) d += `M${xx} -68V-38`;
    a += path(d, 'none', { ...stroke(cb, 6), opacity: 0.55 }) + path('M-56 -60H56M-54 -46H54', 'none', { ...stroke(cb, 6), opacity: 0.55 });
  } else if (pat === 'dots') {
    for (const [dx, dy] of [
      [-40, -60],
      [-14, -62],
      [12, -60],
      [38, -62],
      [-28, -48],
      [0, -46],
      [26, -48],
    ])
      a += circle(dx, dy, 3.4, cb);
  } else if (pat === 'stripes') a += path('M-56 -62H56M-55 -50H55M-52 -40H52', 'none', { ...stroke(cb, 4), opacity: 0.8 });
  a += path(clothD, 'none', stroke(cl, 2.8));
  a += ellipse(0, -70, 56, 12, cloth, stroke(cl, 2.8));
  // things on top
  const cups = Math.max(0, Math.min(3, o.cups ?? 2));
  const cxs = [-34, 32, -8];
  for (let i = 0; i < cups; i++) a += cup(cxs[i], -68 + (i === 2 ? 4 : 0), 0.8, { color: o.cupColor ?? T.brights[(i * 2) % 6], steam: i === 0 });
  if (o.cake !== false) a += cake(4, -72, 0.55, { stand: true, icing: T.brights[3] });
  if (o.vase) a += path('M-6 -68L-4 -84H4L6 -68Z', '#DCEBFF', stroke('#8FA6D9', 2)) + blossom(-4, -92, 5, o.vase) + blossom(5, -88, 4.4, o.vase);
  if (o.croissant) a += loaf(-14, -70, 0.5, 'croissant');
  return place(a, x, base, s);
}

/** A bistro chair on (x, base), seen from the front-side. flip turns it. ≈ 46 wide × 90 tall at s = 1. */
export function cafeChair(x: number, base: number, s: number, o: { color?: string; cushion?: string | false; flip?: boolean } = {}): string {
  const c = o.color ?? '#6E64A6';
  let a = tshadow(0, 0, 22, 4);
  a += path('M-16 0L-14 -40M16 0L14 -40M-10 0L-8 -36M10 0L8 -36', 'none', stroke(c, 3.6));
  a += path('M-14 -40Q-18 -70 -10 -84Q0 -92 10 -84Q18 -70 14 -40', 'none', stroke(c, 4)) + path('M-8 -46Q-10 -68 0 -76Q10 -68 8 -46', 'none', stroke(c, 2.6));
  a += ellipse(0, -40, 20, 6, lighten(c, 0.3), stroke(darken(c, 0.3), 2.6));
  if (o.cushion) a += ellipse(0, -43, 16, 4.6, o.cushion, stroke(darken(o.cushion, 0.3), 2));
  return place(a, x, base, s, !!o.flip);
}

/** A striped café parasol on (x, base) (pole foot). ≈ 170 wide; canopy top at -pole-40. */
export function parasol(x: number, base: number, s: number, o: { a?: string; b?: string; panels?: number; pole?: number; tilt?: number } = {}): string {
  const ca = o.a ?? T.brights[0];
  const cb = o.b ?? '#FFFFFF';
  const k = Math.max(4, Math.min(10, o.panels ?? 6));
  const pole = o.pole ?? 170;
  const top = -pole;
  const apex = top - 40;
  let a = path(`M0 0V${apex}`, 'none', stroke('#6E64A6', 5)) + path(`M0 0V${apex}`, 'none', stroke('#B9AED8', 2));
  for (let i = 0; i < k; i++) {
    const x0 = -84 + (168 * i) / k;
    const x1 = -84 + (168 * (i + 1)) / k;
    const c = i % 2 ? cb : ca;
    a += path(`M0 ${apex}L${n(x0)} ${top}Q${n((x0 + x1) / 2)} ${top + 12} ${n(x1)} ${top}Z`, c, stroke(lineOf(c, 0.3), 2.6));
  }
  a += circle(0, apex - 4, 5, ca, stroke(lineOf(ca, 0.3), 2)) + path(`M-50 ${top - 12}L-20 ${apex + 12}`, 'none', { ...stroke('#FFFFFF', 3), opacity: 0.45 });
  return place(a, x, base, s, false, o.tilt ?? 0);
}

/* ------------------------------------------------------------------ tulips & the windmill */

/** One tulip standing on (x, base). ≈ 30 wide × 66 tall at s = 1. `lean` tilts the stem (px at the top). */
export function tulip(x: number, base: number, s: number, color: string = T.tulips[0], o: { lean?: number; leaves?: boolean; open?: boolean } = {}): string {
  const lean = o.lean ?? 0;
  const ln = lineOf(color, 0.32);
  const hx = lean;
  const hy = -46;
  let a = path(`M0 0Q${n(lean * 0.2)} -24 ${n(hx)} ${hy + 4}`, 'none', stroke(T.leafLine, 5)) + path(`M0 0Q${n(lean * 0.2)} -24 ${n(hx)} ${hy + 4}`, 'none', stroke(T.leaf, 2.4));
  if (o.leaves !== false) a += path('M-1 -2C-14 -10 -16 -26 -12 -34C-6 -24 -2 -14 -1 -2Z', T.leaf, stroke(T.leafLine, 2.2)) + path('M1 -4C12 -12 14 -22 12 -28C6 -20 3 -12 1 -4Z', T.leaf, stroke(T.leafLine, 2.2));
  const head = o.open
    ? `M${n(hx - 12)} ${hy - 14}C${n(hx - 14)} ${hy - 2} ${n(hx - 8)} ${hy + 6} ${n(hx)} ${hy + 6}C${n(hx + 8)} ${hy + 6} ${n(hx + 14)} ${hy - 2} ${n(hx + 12)} ${hy - 14}L${n(hx + 6)} ${hy - 8}L${n(hx)} ${hy - 18}L${n(hx - 6)} ${hy - 8}Z`
    : `M${n(hx - 10)} ${hy - 12}C${n(hx - 12)} ${hy - 2} ${n(hx - 8)} ${hy + 6} ${n(hx)} ${hy + 6}C${n(hx + 8)} ${hy + 6} ${n(hx + 12)} ${hy - 2} ${n(hx + 10)} ${hy - 12}L${n(hx + 5)} ${hy - 7}L${n(hx)} ${hy - 16}L${n(hx - 5)} ${hy - 7}Z`;
  a += path(head, color, stroke(ln, 2.4));
  a += path(`M${n(hx)} ${hy - 12}V${hy + 4}`, 'none', { ...stroke(ln, 1.6), opacity: 0.5 });
  a += shine(hx - 5, hy - 4, 2.2, 4, 10, 0.55);
  return place(a, x, base, s);
}

/** Scene centres of the heads in a tulipRow (for counting badges). */
export function tulipRowPoints(x0: number, x1: number, base: number, count: number, s = 1): Array<[number, number]> {
  return range(count).map((i) => [count === 1 ? (x0 + x1) / 2 : x0 + ((x1 - x0) * i) / (count - 1), base - 50 * s]);
}

/** A row of `count` tulips from x0 to x1 standing on base; colours cycle. */
export function tulipRow(x0: number, x1: number, base: number, count: number, o: { colors?: string[]; s?: number; seed?: number } = {}): string {
  const cols = o.colors ?? T.tulips;
  const s = o.s ?? 1;
  const r = rng(o.seed ?? 2);
  return tulipRowPoints(x0, x1, base, count, s)
    .map(([tx], i) => tulip(tx, base, s, cols[i % cols.length], { lean: (r() - 0.5) * 8, leaves: i % 2 === 0 }))
    .join('');
}

/**
 * Striped tulip fields seen across the countryside: colour bands (one per entry of `colors`,
 * separated by green rows) from y down to y + h, growing toward the viewer. The left edge is
 * slanted by `slant` (px, default 30) so the field sits naturally in a landscape.
 */
export function tulipField(x: number, y: number, w: number, h: number, o: { colors?: string[]; mode?: Mode; seed?: number; slant?: number } = {}): string {
  const cols = (o.colors ?? [T.tulips[0], T.tulips[1], T.tulips[3], T.tulips[2], T.tulips[5]]).map((c) => lighten(c, 0.12));
  const night = o.mode === 'night';
  const k = cols.length;
  const r = rng(o.seed ?? 5);
  const slant = o.slant ?? 30;
  const xl = (yy: number) => x + slant * (1 - (yy - y) / h);
  const band = (y0: number, y1: number): string => `M${n(xl(y0))} ${n(y0)}H${n(x + w)}V${n(y1)}H${n(xl(y1))}Z`;
  const green = night ? '#6B86BB' : '#9ED89A';
  let s = path(band(y, y + h), green, { ...stroke(darken(green, 0.2), 2.6), 'stroke-opacity': 0.6 });
  let yy = y;
  const total = range(k).reduce((acc, i) => acc + (1 + i * 0.5), 0);
  for (let i = 0; i < k; i++) {
    const bh = (h * 0.8 * (1 + i * 0.5)) / total;
    const gh = (h * 0.2 * (1 + i * 0.5)) / total;
    const c = night ? mix2(cols[i], '#5A62B8') : cols[i];
    s += path(band(yy + gh, yy + gh + bh), c);
    // bumpy tops of the flower band
    const x0 = xl(yy + gh);
    const dots = Math.round((x + w - x0) / (6 + i * 3));
    let d = '';
    for (let j = 0; j < dots; j++) {
      const dx = x0 + (j + 0.5) * ((x + w - x0) / dots) + (r() - 0.5) * 2;
      d += `M${n(dx)} ${n(yy + gh + 1)}a${n(2 + i)} ${n(2 + i)} 0 1 1 0.1 0`;
    }
    s += path(d, 'none', { ...stroke(lighten(c, 0.35), 3 + i * 1.6), opacity: 0.9 });
    s += path(`M${n(xl(yy + gh + bh))} ${n(yy + gh + bh)}H${n(x + w)}`, 'none', { ...stroke(darken(c, 0.12), 1.6 + i * 0.4), opacity: 0.6 });
    yy += bh + gh;
  }
  return s;
}

/** Night tint of a colour. */
const mix2 = (a: string, b: string): string => mix(a, b, 0.45);

export interface WindmillOpts {
  body?: string;
  roof?: string;
  /** Number of sails (3–6, default 4). */
  sails?: number;
  /** Sail rotation in degrees (default 20). */
  angle?: number;
  sailColor?: string;
  sailPattern?: 'lattice' | 'cloth' | 'striped';
  door?: string;
  /** Gallery balcony around the middle (default true). */
  balcony?: boolean;
  /** Flowers at the foot (colours) or false. */
  flowers?: string[] | false;
  lit?: boolean;
  flip?: boolean;
}

/** Scene centre of a windmill's sail hub. */
export const windmillHub = (x: number, base: number, s: number): [number, number] => [x, base - 160 * s];

/** A pastel windmill on (x, base) with turning sails. ≈ 250 wide × 290 tall at s = 1. */
export function windmill(x: number, base: number, s: number, o: WindmillOpts = {}): string {
  const body = o.body ?? '#FFE3D6';
  const bl = darken(body, 0.34);
  const roof = o.roof ?? T.slate;
  const rl = darken(roof, 0.34);
  const sail = o.sailColor ?? '#FFFFFF';
  const sl = lineOf(sail, 0.35);
  const k = Math.max(3, Math.min(6, o.sails ?? 4));
  const ang0 = o.angle ?? 20;
  let a = tshadow(0, 0, 70, 9);
  // body
  a += path('M-48 0L-31 -150H31L48 0Z', body, stroke(bl, 4));
  for (let yy = -24; yy > -150; yy -= 18) {
    const hw = 48 - (17 * -yy) / 150;
    a += path(`M${n(-hw + 3)} ${yy}H${n(hw - 3)}`, 'none', { ...stroke(bl, 1.8), opacity: 0.3 });
  }
  a += path('M-36 -12L-24 -140', 'none', { ...stroke('#FFFFFF', 5), opacity: 0.45 });
  a += path('M38 -8L26 -140', 'none', { ...stroke(bl, 8), opacity: 0.12 });
  a += rect(-52, -16, 104, 16, 4, T.stoneMid, stroke(T.stoneLine, 3));
  a += door(0, -16, 28, 44, { color: o.door ?? T.shutters[1], shape: 'arch', step: false });
  a += townWindow(0, -112, 18, 18, { shape: 'round', lit: o.lit });
  if (o.balcony !== false) {
    a += rect(-60, -70, 120, 7, 3, T.wood, stroke(T.woodLine, 2.6));
    let rails = '';
    for (let xx = -56; xx <= 56; xx += 14) rails += `M${xx} -70V-86`;
    a += path(rails + 'M-58 -86H58', 'none', stroke(T.woodLine, 3));
  }
  // cap
  a += path('M-38 -146Q-38 -188 0 -192Q38 -188 38 -146Z', roof, stroke(rl, 4)) + rect(-40, -152, 80, 10, 4, lighten(roof, 0.25), stroke(rl, 3));
  a += path('M-24 -160Q-20 -180 -4 -184', 'none', { ...stroke('#FFFFFF', 4), opacity: 0.45 });
  // sails
  const hubY = -160;
  let sails = '';
  for (let i = 0; i < k; i++) {
    const ang = ang0 + (360 / k) * i;
    let sl2 = path('M0 0H122', 'none', stroke(T.woodLine, 8)) + path('M0 0H122', 'none', stroke(T.wood, 4));
    const pat = o.sailPattern ?? 'lattice';
    const frame = 'M18 2H118V26H18Z';
    if (pat === 'cloth') sl2 += path(frame, sail, stroke(sl, 2.6)) + path('M20 14Q68 20 116 14', 'none', { ...stroke(sl, 1.6), opacity: 0.5 });
    else if (pat === 'striped') {
      for (let j = 0; j < 5; j++) sl2 += rect(18 + j * 20, 2, 20, 24, 0, j % 2 ? sail : T.brights[0]);
      sl2 += path(frame, 'none', stroke(sl, 2.6));
    } else {
      sl2 += path(frame, sail, { ...stroke(sl, 2.6), 'fill-opacity': 0.55 });
      let grid = 'M18 14H118';
      for (let xx = 30; xx < 118; xx += 12) grid += `M${xx} 2V26`;
      sl2 += path(grid, 'none', stroke(T.woodLine, 1.8));
    }
    sails += g(sl2, { transform: `rotate(${n(ang)})` });
  }
  a += g(sails, { transform: `translate(0 ${hubY})` });
  a += circle(0, hubY, 10, T.wood, stroke(T.woodLine, 3)) + circle(0, hubY, 3.4, T.woodLine);
  if (o.flowers) o.flowers.forEach((c, i, arr) => (a += blossom(-44 + (88 * i) / Math.max(1, arr.length - 1), -4 - (i % 2) * 4, 5.4, c)));
  return place(a, x, base, s, !!o.flip);
}

/* ------------------------------------------------------------------ canal: bridge, boats */

export interface BridgeOpts {
  /** 1–3 arches (default 1). */
  arches?: 1 | 2 | 3;
  stone?: string;
  /** Parapet style. */
  rail?: 'stone' | 'iron' | 'wood';
  /** Lamp posts on the parapet (0–2). */
  lamps?: 0 | 1 | 2;
  lit?: boolean;
  /** Flower boxes along the parapet (colours) or false. */
  flowers?: string[] | false;
  /** Total width (default 340). */
  span?: number;
  /** Faint reflection of the arches in the water (default true). */
  reflection?: boolean;
  /** Draw only the body ('back') or only the parapet/lamps ('front') — put characters on the deck in between. */
  part?: 'all' | 'back' | 'front';
  /** 'night' tints the stone lilac (unless `stone` is given). */
  mode?: Mode;
}

/** Scene y of a bridge's deck top at horizontal offset dx from its centre (for characters on the bridge). */
export function bridgeDeckY(base: number, s: number, dx: number, span = 340): number {
  const t = Math.max(-1, Math.min(1, dx / s / (span / 2)));
  return base + (-40 - 52 * (1 - t * t)) * s;
}

/** An arched stone bridge over a canal; (x, base) is the centre at the water line. ≈ 340 wide × 120 tall at s = 1. */
export function bridge(x: number, base: number, s: number, o: BridgeOpts = {}): string {
  const span = o.span ?? 340;
  const hs = span / 2;
  const stoneC = o.stone ?? (o.mode === 'night' ? '#B9B2E2' : T.warmStone);
  const sf = o.stone || o.mode === 'night' ? stoneC : url('ctWarmStone');
  const sl = darken(stoneC, 0.42);
  const part = o.part ?? 'all';
  const deck = (xx: number): number => -40 - 52 * (1 - (xx / hs) ** 2);
  const N = 24;
  const curve = (off: number): string => range(N + 1).map((i) => {
    const xx = -hs + (span * i) / N;
    return `${i === 0 ? 'M' : 'L'}${n(xx)} ${n(deck(xx) + off)}`;
  }).join('');
  const arches = o.arches ?? 1;
  const slots: Array<[number, number, number]> = arches === 3 ? [[0, 58, 62], [-112, 34, 36], [112, 34, 36]] : arches === 2 ? [[-74, 54, 56], [74, 54, 56]] : [[0, 80, 66]];
  let a = '';
  if (part !== 'front') {
    if (o.reflection !== false) {
      for (const [cx, hw, h] of slots) a += path(`M${cx - hw} 4A${hw} ${h * 0.7} 0 0 0 ${cx + hw} 4`, 'none', { ...stroke('#FFFFFF', 5), opacity: 0.35 });
      a += rect(-hs, 2, span, 14, 6, stoneC, { opacity: 0.18 });
    }
    a += path(`${curve(0)}L${hs} 0L${-hs} 0Z`, sf, stroke(sl, 4));
    for (const [cx, hw, h] of slots) {
      const d = `M${cx - hw} 0A${hw} ${h} 0 0 1 ${cx + hw} 0Z`;
      a += path(`M${cx - hw - 9} 0A${hw + 9} ${h + 9} 0 0 1 ${cx + hw + 9} 0`, lighten(stoneC, 0.35), stroke(sl, 3));
      a += path(d, url('ctArch'), stroke(sl, 3.5));
      a += path(`M${cx - hw + 2} -4H${cx + hw - 2}`, 'none', { ...stroke('#B5EAF2', 6), opacity: 0.55 });
      a += path(`M${cx - 7} ${-h - 9}L${cx - 5} ${-h + 4}H${cx + 5}L${cx + 7} ${-h - 9}Z`, lighten(stoneC, 0.2), stroke(sl, 2.6));
    }
    // stone joints
    const r = rng(span);
    let j = '';
    for (let i = 0; i < Math.round(span / 30); i++) {
      const xx = -hs + 14 + r() * (span - 40);
      const yy = deck(xx) + 12 + r() * 18;
      if (slots.some(([cx, hw, h]) => Math.abs(xx - cx) < hw + 12 && yy > -h - 14)) continue;
      j += `M${n(xx)} ${n(yy)}h${n(12 + r() * 8)}`;
    }
    a += path(j, 'none', { ...stroke(sl, 2.2), opacity: 0.35 });
    a += path(curve(10), 'none', { ...stroke('#FFFFFF', 4), opacity: 0.4 });
  }
  if (part !== 'back') {
    const rail = o.rail ?? 'stone';
    if (rail === 'stone') {
      a += path(curve(-12), 'none', stroke(sl, 26)) + path(curve(-12), 'none', stroke(lighten(stoneC, 0.15), 19));
      a += path(curve(-23), 'none', stroke(sl, 9)) + path(curve(-23), 'none', stroke(lighten(stoneC, 0.45), 4.6));
      for (let i = 1; i < 12; i++) {
        const xx = -hs + (span * i) / 12;
        a += ellipse(xx, deck(xx) - 10, 5, 6.5, darken(stoneC, 0.2), { opacity: 0.7 });
      }
    } else if (rail === 'iron') {
      let bars = '';
      for (let i = 0; i <= 26; i++) {
        const xx = -hs + 8 + ((span - 16) * i) / 26;
        bars += `M${n(xx)} ${n(deck(xx) - 2)}V${n(deck(xx) - 26)}`;
      }
      a += path(bars, 'none', stroke('#5E5383', 2.6)) + path(curve(-26), 'none', stroke('#5E5383', 4.6)) + path(curve(-6), 'none', stroke('#5E5383', 3));
      for (let i = 1; i < 6; i++) {
        const xx = -hs + (span * i) / 6;
        a += circle(xx, deck(xx) - 16, 5, 'none', stroke('#5E5383', 2.4));
      }
    } else {
      let posts = '';
      for (let i = 0; i <= 8; i++) {
        const xx = -hs + 6 + ((span - 12) * i) / 8;
        posts += `M${n(xx)} ${n(deck(xx))}V${n(deck(xx) - 28)}`;
      }
      a += path(posts, 'none', stroke(T.woodLine, 8)) + path(posts, 'none', stroke(T.wood, 4.4));
      a += path(curve(-24), 'none', stroke(T.woodLine, 7)) + path(curve(-24), 'none', stroke(T.wood, 3.6)) + path(curve(-12), 'none', stroke(T.woodLine, 6)) + path(curve(-12), 'none', stroke(T.wood, 3));
    }
    if (o.flowers) {
      const xs = [-hs * 0.62, -hs * 0.22, hs * 0.22, hs * 0.62];
      xs.forEach((xx, i) => (a += flowerBox(xx, deck(xx) - 34, 34, [o.flowers ? o.flowers[i % o.flowers.length] : T.brights[0], '#FFFFFF'])));
    }
    const lamps = o.lamps ?? 0;
    const lx = hs - 34;
    if (lamps >= 1) a += streetLamp(lx, deck(lx) - 22, 70, { lit: o.lit });
    if (lamps >= 2) a += streetLamp(-lx, deck(-lx) - 22, 70, { lit: o.lit });
  }
  return place(a, x, base, s);
}

export interface GondolaOpts {
  hull?: string;
  trim?: string;
  /** Seat cushion colour (shows above the side) or false. */
  cushion?: string | false;
  prow?: 'curl' | 'swan' | 'plain';
  /** Lantern on a post at the stern. */
  lantern?: boolean;
  lit?: boolean;
  /** Markup drawn sitting in the middle of the boat (local, around (0, -10)); its bottom is hidden by the side. */
  passenger?: string;
  /** Markup drawn standing on the stern (local, around (-74, -14)). Adds an oar. */
  rower?: string;
  /** Flower garland along the side (colours) or false. */
  flowers?: string[] | false;
  flip?: boolean;
}

/** A little gondola-style boat floating at the water line (x, y), prow to the right. ≈ 250 wide × 100 tall (prow top ≈ y − 96) at s = 1. */
export function gondola(x: number, y: number, s: number, o: GondolaOpts = {}): string {
  const hull = o.hull ?? '#7E86D6';
  const hl = darken(hull, 0.36);
  const trim = o.trim ?? T.gold;
  const tl = darken(trim, 0.34);
  let a = path('M-110 8Q-50 16 0 14Q60 16 110 8', 'none', { ...stroke('#FFFFFF', 3), opacity: 0.7 }) + path('M-80 18q14 -4 28 0M30 20q14 -4 28 0', 'none', { ...stroke('#FFFFFF', 2.6), opacity: 0.6 });
  if (o.lantern) {
    if (o.lit) a += softGlow(-96, -74, 36, '#FFF0B0', 1.1);
    a += path('M-96 -24V-64', 'none', stroke(T.woodLine, 3.4)) + path('M-104 -66H-88L-90 -82H-102Z', o.lit ? url('ctLit') : '#EAF6FF', stroke('#5E5383', 2.4)) + path('M-106 -82L-96 -90L-86 -82Z', '#6E64A6', stroke('#5E5383', 2));
  }
  if (o.rower) {
    a += path('M-56 -74L-112 16', 'none', stroke(T.woodLine, 6)) + path('M-56 -74L-112 16', 'none', stroke(T.wood, 3)) + path('M-116 10L-108 24L-102 14Z', T.wood, stroke(T.woodLine, 2));
    a += place(o.rower, -74, -14, 1);
  }
  if (o.cushion !== false) {
    const cc = o.cushion ?? T.brights[0];
    a += path('M-30 -22Q-30 -38 -18 -38H22Q34 -38 34 -22Z', cc, stroke(darken(cc, 0.32), 2.6)) + path('M-20 -32H24', 'none', { ...stroke('#FFFFFF', 2.4), opacity: 0.5 });
  }
  if (o.passenger) a += place(o.passenger, 0, -10, 1);
  // stern + prow necks (behind the side)
  a += path('M-96 -28C-110 -40 -116 -52 -112 -62C-104 -60 -100 -48 -92 -36Z', hull, stroke(hl, 3.4));
  const prow = o.prow ?? 'curl';
  if (prow === 'curl') {
    const d = 'M96 -30C112 -44 116 -62 112 -76C110 -88 124 -94 130 -84C134 -76 126 -70 120 -76';
    a += path(d, 'none', stroke(hl, 13)) + path(d, 'none', stroke(hull, 7)) + circle(120, -77, 3.4, trim, stroke(tl, 1.4));
  } else if (prow === 'swan') {
    a += path('M98 -32C116 -48 112 -70 112 -82C112 -96 126 -104 134 -96C140 -90 138 -82 132 -80L124 -80C120 -72 124 -56 110 -30Z', '#FFFFFF', stroke('#B9AED8', 3));
    a += path('M137 -94L148 -89L136 -85Z', '#FFB45C', stroke('#D9863A', 1.8)) + circle(129, -92, 2, P.ink) + circle(129.6, -92.6, 0.7, '#FFFFFF') + ellipse(131, -86, 3, 2, P.blush, { opacity: 0.6 });
  } else a += path('M96 -30C106 -38 110 -46 112 -54C104 -52 98 -44 90 -34Z', hull, stroke(hl, 3.4));
  // hull side: gunwale on top, waterline curve below
  const hullD = 'M-108 -30C-98 -6 -60 8 0 8C60 8 100 -6 112 -34C100 -24 70 -22 0 -22C-60 -22 -96 -22 -108 -30Z';
  a += path(hullD, hull, stroke(hl, 4));
  a += path('M-100 -24C-70 -18 60 -18 104 -28', 'none', stroke(tl, 6.4)) + path('M-100 -24C-70 -18 60 -18 104 -28', 'none', stroke(trim, 3.2));
  a += path('M-84 -6Q0 8 86 -8', 'none', { ...stroke(lighten(hull, 0.3), 3), opacity: 0.6 });
  for (const dx of [-60, -30, 0, 30, 60]) a += circle(dx, -8 + Math.abs(dx) * 0.04, 2.6, trim, stroke(tl, 1));
  if (o.flowers) o.flowers.forEach((c, i, arr) => {
    const fx = -70 + (140 * i) / Math.max(1, arr.length - 1);
    a += blossom(fx, -20 + Math.abs(fx) * 0.02, 5.4, c);
  });
  a += path('M-70 -12Q-40 -6 -16 -6', 'none', { ...stroke('#FFFFFF', 3), opacity: 0.4 });
  // water lapping over the bottom of the hull
  a += path('M-104 2Q-90 -2 -76 2T-48 2T-20 2T8 2T36 2T64 2T92 2T110 0', 'none', { ...stroke('#FFFFFF', 3), opacity: 0.85 });
  return place(a, x, y, s, !!o.flip);
}

/** A striped mooring pole standing in the water; (x, base) is the water line. ≈ 16 wide × 110 tall at s = 1. */
export function mooringPost(x: number, base: number, s: number, o: { color?: string; stripe?: string; cap?: string } = {}): string {
  const c = o.color ?? '#FFFFFF';
  const st = o.stripe ?? T.brights[2];
  const cl = lineOf(c, 0.36);
  let a = ellipse(0, 2, 16, 4, '#FFFFFF', { opacity: 0.5 }) + rect(-7, -104, 14, 108, 5, c, stroke(cl, 2.8));
  for (let yy = -96; yy < 0; yy += 22) a += path(`M-7 ${yy + 8}L7 ${yy}V${yy + 10}L-7 ${yy + 18}Z`, st);
  a += rect(-7, -104, 14, 108, 5, 'none', stroke(cl, 2.8));
  a += path('M-9 -104Q0 -122 9 -104Z', o.cap ?? T.gold, stroke(darken(o.cap ?? T.gold, 0.34), 2.4));
  return place(a, x, base, s);
}

/* ------------------------------------------------------------------ bicycle */

export interface BicycleOpts {
  frame?: string;
  seat?: string;
  /** Front basket contents, or false for no basket. */
  basket?: 'flowers' | 'bread' | 'apples' | 'empty' | false;
  basketColor?: string;
  /** Flower colours for the basket. */
  flowers?: string[];
  /** Spokes per wheel (4–10, default 8). */
  spokes?: number;
  bell?: boolean;
  /** Rear crate (goods) or false. */
  rack?: CrateGoods | false;
  flip?: boolean;
}

/** A step-through town bicycle standing on (x, base), facing right. ≈ 150 wide × 100 tall at s = 1. */
export function bicycle(x: number, base: number, s: number, o: BicycleOpts = {}): string {
  const frame = o.frame ?? T.brights[2];
  const fl = darken(frame, 0.36);
  const tyre = '#5E5383';
  const k = Math.max(4, Math.min(10, o.spokes ?? 8));
  const wheel = (cx: number): string => {
    let w = circle(cx, -30, 28, 'none', stroke(tyre, 6)) + circle(cx, -30, 24, 'none', stroke('#D9D3EE', 2));
    let sp = '';
    for (let i = 0; i < k; i++) {
      const [px, py] = polar(cx, -30, 23, (360 / k) * i + 10);
      sp += `M${cx} -30L${n(px)} ${n(py)}`;
    }
    w += path(sp, 'none', stroke('#B9AED8', 1.6)) + circle(cx, -30, 4, '#D9D3EE', stroke(tyre, 2));
    return w;
  };
  let a = tshadow(0, 0, 78, 6);
  if (o.rack) a += crate(-50, -58, 0.5, { goods: o.rack });
  a += wheel(-46) + wheel(46);
  // fenders
  a += path('M-76 -32A30 30 0 0 1 -18 -46M18 -46A30 30 0 0 1 76 -32', 'none', stroke(fl, 6)) + path('M-76 -32A30 30 0 0 1 -18 -46M18 -46A30 30 0 0 1 76 -32', 'none', stroke(lighten(frame, 0.3), 3));
  // frame
  const fd = 'M-46 -30L-8 -28L-22 -66M-46 -30L-20 -56M-8 -28Q10 -32 28 -64M46 -30L30 -74';
  a += path(fd, 'none', stroke(fl, 8)) + path(fd, 'none', stroke(frame, 4.6));
  a += circle(-8, -28, 7, '#D9D3EE', stroke(tyre, 2.4)) + path('M-8 -28L-2 -18M-6 -18H2', 'none', stroke(tyre, 3));
  // seat + handlebar
  a += path('M-34 -70Q-22 -76 -10 -70Q-14 -64 -24 -64Q-32 -64 -34 -70Z', o.seat ?? '#8E6AB8', stroke(darken(o.seat ?? '#8E6AB8', 0.3), 2.4));
  a += path('M30 -74V-84Q28 -90 16 -88', 'none', stroke(tyre, 4.6)) + ellipse(14, -88, 5, 3.4, o.seat ?? '#8E6AB8', stroke(tyre, 1.8));
  if (o.bell !== false) a += circle(26, -88, 3.6, T.gold, stroke(T.goldDeep, 1.6));
  // basket
  if (o.basket) {
    const bc = o.basketColor ?? '#EBC08C';
    const bl = darken(bc, 0.4);
    const cols = o.flowers ?? [T.brights[0], '#FFFFFF', T.brights[1], T.brights[3]];
    if (o.basket === 'flowers') [[42, -98], [52, -102], [62, -98], [47, -92], [58, -92]].forEach(([fx, fy], i) => (a += blossom(fx, fy, 5.4, cols[i % cols.length])));
    else if (o.basket === 'bread') a += loaf(58, -100, 0.7, 'baguette', T.bread, -38) + loaf(46, -94, 0.5, 'round');
    else if (o.basket === 'apples') a += fruit(44, -94, 6.5, 'apple') + fruit(56, -96, 6.5, 'apple') + fruit(66, -93, 6.5, 'apple');
    a += path('M36 -90L40 -68H70L74 -90Z', bc, stroke(bl, 2.8)) + path('M38 -82H72M39 -75H71', 'none', { ...stroke(bl, 1.6), opacity: 0.55 }) + rect(34, -93, 42, 6, 3, lighten(bc, 0.2), stroke(bl, 2.2));
    a += path('M40 -68L46 -30', 'none', stroke(tyre, 2.4));
  }
  return place(a, x, base, s, !!o.flip);
}

/* ------------------------------------------------------------------ fun fair */

/** A carousel horse centred on its body (x, y), facing right. ≈ 76 wide × 64 tall at s = 1. `pole` adds a gold pole of that half-height. */
export function carouselHorse(x: number, y: number, s: number, o: { color?: string; mane?: string; saddle?: string; flip?: boolean; pole?: number } = {}): string {
  const c = o.color ?? '#FFFFFF';
  const cl = lineOf(c, 0.36);
  const mane = o.mane ?? T.brights[0];
  const ml = darken(mane, 0.32);
  const saddle = o.saddle ?? T.brights[3];
  let a = '';
  if (o.pole) a += path(`M0 ${-o.pole}V${o.pole}`, 'none', stroke(T.goldDeep, 6)) + path(`M0 ${-o.pole}V${o.pole}`, 'none', { ...stroke(T.gold, 3.4), 'stroke-dasharray': '6 4' });
  // tail
  a += path('M-26 -4C-40 -6 -44 6 -40 18C-36 10 -32 6 -24 4Z', mane, stroke(ml, 2.6));
  // legs
  a += path('M-16 8L-20 30M-6 10L-4 32', 'none', stroke(cl, 8)) + path('M-16 8L-20 30M-6 10L-4 32', 'none', stroke(c, 4.4));
  a += path('M12 8L24 18L18 28M20 6L32 10L30 22', 'none', stroke(cl, 8)) + path('M12 8L24 18L18 28M20 6L32 10L30 22', 'none', stroke(c, 4.4));
  for (const [hx, hy] of [
    [-20, 31],
    [-4, 33],
    [18, 29],
    [30, 23],
  ])
    a += circle(hx, hy, 3.6, T.gold, stroke(T.goldDeep, 1.4));
  // body
  a += ellipse(0, 0, 28, 14, c, stroke(cl, 3));
  // neck + head
  a += path('M14 -6C18 -18 22 -28 30 -32C38 -34 44 -28 46 -22C48 -16 42 -14 36 -16C32 -12 30 -4 26 2Z', c, stroke(cl, 3));
  a += path('M28 -32L26 -40L33 -34Z', c, stroke(cl, 2.2));
  a += path('M16 -8C18 -20 22 -30 30 -34C26 -26 24 -18 22 -6Z', mane, stroke(ml, 2.4));
  a += circle(36, -24, 2.4, P.ink) + circle(36.8, -25, 0.8, '#FFFFFF') + ellipse(38, -18, 3, 2, P.blush, { opacity: 0.6 });
  // saddle + bridle
  a += path('M-12 -12Q0 -18 12 -12L10 2Q0 6 -10 2Z', saddle, stroke(darken(saddle, 0.34), 2.4)) + path('M-6 4V12', 'none', stroke(darken(saddle, 0.34), 2));
  a += path('M30 -30L40 -18', 'none', stroke(T.goldDeep, 2));
  a += shine(-10, -6, 6, 2.6, -10, 0.55);
  return place(a, x, y, s, !!o.flip);
}

export interface CarouselOpts {
  /** Canopy stripe colours. */
  a?: string;
  b?: string;
  /** Canopy panels (6–12, default 8). */
  panels?: number;
  /** Colours of the front horses (0–4 horses). */
  horses?: string[];
  /** Mane colours (cycled). */
  manes?: string[];
  lit?: boolean;
  /** Pennant on top (colour) or false. */
  topper?: string | false;
  base?: string;
}

/** Scene centres of a carousel's front horses (for counting badges). */
export function carouselHorsePoints(x: number, base: number, s: number, count: number): Array<[number, number]> {
  const k = Math.max(0, Math.min(4, count));
  const xs = k === 1 ? [0] : k === 2 ? [-50, 50] : k === 3 ? [-90, 0, 90] : [-102, -34, 34, 102];
  return xs.slice(0, k).map((hx, i) => [x + hx * s, base + (i % 2 ? -86 : -104) * s]);
}

/** A merry-go-round on (x, base) with a striped canopy, bulbs and prancing horses. ≈ 310 wide × 300 tall at s = 1. */
export function carousel(x: number, base: number, s: number, o: CarouselOpts = {}): string {
  const ca = o.a ?? T.brights[0];
  const cb = o.b ?? '#FFFFFF';
  const baseC = o.base ?? T.walls[5];
  const bl = darken(baseC, 0.34);
  const k = Math.max(6, Math.min(12, o.panels ?? 8));
  const horses = (o.horses ?? ['#FFFFFF', '#FFE3EE', '#E3F0FF']).slice(0, 4);
  const manes = o.manes ?? [T.brights[0], T.brights[3], T.brights[2], T.brights[1]];
  let a = tshadow(0, 0, 150, 12);
  // platform
  a += ellipse(0, -26, 140, 20, lighten(baseC, 0.3), stroke(bl, 3.5));
  a += path('M-140 -26A140 20 0 0 0 140 -26V-8A140 20 0 0 1 -140 -8Z', baseC, stroke(bl, 3.5));
  for (let i = 0; i < 9; i++) a += circle(-112 + i * 28, -14 + Math.abs(-112 + i * 28) * 0.03, 3, T.gold, stroke(T.goldDeep, 1.4));
  // centre column with mirror panels
  a += rect(-30, -204, 60, 180, 4, lighten(ca, 0.55), stroke(lineOf(ca, 0.3), 3.5));
  for (const yy of [-180, -130, -80]) a += rect(-20, yy, 40, 36, 8, url('ctGlass'), stroke(T.goldDeep, 2.6));
  // back poles
  let bp = '';
  for (const px of [-120, -70, 70, 120]) bp += `M${px} -190V-36`;
  a += path(bp, 'none', { ...stroke(T.goldDeep, 4), opacity: 0.6 });
  // front horses + poles
  carouselHorsePoints(0, 0, 1, horses.length).forEach(([hx, hy], i) => (a += carouselHorse(hx, hy, 1.12, { color: horses[i], mane: manes[i % manes.length], saddle: T.brights[(i + 3) % 6], pole: 0 }) + path(`M${hx} -190V${hy - 14}M${hx} ${hy + 8}V-30`, 'none', stroke(T.goldDeep, 6)) + path(`M${hx} -190V${hy - 14}M${hx} ${hy + 8}V-30`, 'none', { ...stroke(T.gold, 3.4), 'stroke-dasharray': '6 4' })));
  // canopy
  const apex = -282;
  const rim = -204;
  for (let i = 0; i < k; i++) {
    const x0 = -156 + (312 * i) / k;
    const x1 = -156 + (312 * (i + 1)) / k;
    const c = i % 2 ? cb : ca;
    a += path(`M0 ${apex}L${n(x0)} ${rim}Q${n((x0 + x1) / 2)} ${rim + 6} ${n(x1)} ${rim}Z`, c, stroke(lineOf(c, 0.3), 2.6));
  }
  a += path(`M-120 ${rim - 12}L-30 ${apex + 30}`, 'none', { ...stroke('#FFFFFF', 4), opacity: 0.45 });
  // valance with bulbs
  let val = `M-156 ${rim}`;
  const vk = k * 2;
  for (let i = 0; i < vk; i++) val += `Q${n(-156 + (312 * (i + 0.5)) / vk)} ${rim + 24} ${n(-156 + (312 * (i + 1)) / vk)} ${rim}`;
  a += path(val + 'Z', ca, stroke(lineOf(ca, 0.32), 2.6));
  a += rect(-158, rim - 6, 316, 10, 5, T.gold, stroke(T.goldDeep, 2.4));
  for (let i = 0; i < vk; i++) {
    const bx = -156 + (312 * (i + 0.5)) / vk;
    if (o.lit) a += circle(bx, rim + 15, 9, '#FFF3B0', { opacity: 0.4 });
    a += circle(bx, rim + 15, 3.6, o.lit ? '#FFF6C8' : '#FFFFFF', stroke(T.goldDeep, 1.4));
  }
  a += circle(0, apex, 9, T.gold, stroke(T.goldDeep, 2.6));
  if (o.topper !== false) a += flag(0, apex - 6, { color: o.topper ?? T.flags[2], pole: 30, len: 30 });
  return place(a, x, base, s);
}

export type BalloonPattern = 'stripes' | 'zigzag' | 'dots' | 'hearts' | 'plain';

export interface BalloonOpts {
  /** Gore colours (cycled for stripes; first two used by other patterns). */
  colors?: string[];
  pattern?: BalloonPattern;
  /** Number of visible gores for stripes (4–10, default 6). */
  gores?: number;
  basket?: string;
  /** Who rides in the basket: markup drawn around local (0, 96) (only the top shows). */
  passenger?: string;
  /** Sandbags hanging from the basket (0–4). */
  sandbags?: number;
  /** Little pennant on top (colour) or false. */
  flag?: string | false;
  /** Burner flame on. */
  flame?: boolean;
}

/** Half-width of the balloon envelope at height y (local, top -74, bottom 62). */
function envelopeHW(y: number): number {
  const t = (y + 74) / 136;
  if (t <= 0) return 0;
  if (t < 0.42) return 64 * Math.sqrt(Math.max(0, 1 - ((0.42 - t) / 0.42) ** 2));
  if (t >= 1) return 14;
  return 14 + 50 * Math.cos(((t - 0.42) / 0.58) * (Math.PI / 2)) ** 1.25;
}

/** A hot-air balloon centred on its envelope (x, y); the basket hangs below (to ≈ y + 112). ≈ 130 wide × 190 tall at s = 1. */
export function hotAirBalloon(x: number, y: number, s: number, o: BalloonOpts = {}): string {
  const cols = o.colors ?? [T.brights[0], '#FFFFFF', T.brights[1]];
  const c0 = cols[0];
  const c1 = cols[1 % cols.length];
  const ln = darken(c0, 0.36);
  const N = 30;
  const ys = range(N + 1).map((i) => -74 + (136 * i) / N);
  const meridian = (f: number): Array<[number, number]> => ys.map((yy) => [f * envelopeHW(yy), yy]);
  const outline = `M${meridian(-1).map(([px, py]) => `${n(px)} ${n(py)}`).join('L')}L${meridian(1).reverse().map(([px, py]) => `${n(px)} ${n(py)}`).join('L')}Z`;
  let a = '';
  // ropes + basket (behind the envelope's bottom)
  a += path('M-14 60L-20 88M14 60L20 88M-6 62L-8 88M6 62L8 88', 'none', stroke('#8E7BB8', 2));
  if (o.flame) a += path('M0 70C-8 62 -4 54 0 48C4 54 8 62 0 70Z', '#FFC35C', stroke('#F29A4A', 1.6)) + softGlow(0, 64, 18, '#FFE38A', 0.8);
  if (o.passenger) a += place(o.passenger, 0, 96, 1);
  const bc = o.basket ?? '#EBC08C';
  const bl = darken(bc, 0.4);
  a += path('M-22 88L-18 112H18L22 88Z', bc, stroke(bl, 3)) + rect(-25, 85, 50, 7, 3.5, lighten(bc, 0.2), stroke(bl, 2.4)) + path('M-20 98H20M-19 105H19', 'none', { ...stroke(bl, 1.6), opacity: 0.55 });
  const bags = Math.max(0, Math.min(4, o.sandbags ?? 0));
  const bagX = [-24, 24, -30, 30];
  for (let i = 0; i < bags; i++) a += path(`M${bagX[i]} 92V${98 + (i > 1 ? 6 : 0)}`, 'none', stroke(bl, 1.6)) + ellipse(bagX[i], 104 + (i > 1 ? 6 : 0), 5, 6.5, '#E7D3B8', stroke('#B39876', 2));
  // envelope
  a += path(outline, c0);
  const pat = o.pattern ?? 'stripes';
  if (pat === 'stripes') {
    const gk = Math.max(4, Math.min(10, o.gores ?? 6));
    for (let i = 0; i < gk; i++) {
      const f0 = Math.sin(-Math.PI / 2 + (i * Math.PI) / gk);
      const f1 = Math.sin(-Math.PI / 2 + ((i + 1) * Math.PI) / gk);
      const c = cols[i % cols.length];
      if (i % cols.length === 0) continue;
      a += path(`M${meridian(f0).map(([px, py]) => `${n(px)} ${n(py)}`).join('L')}L${meridian(f1).reverse().map(([px, py]) => `${n(px)} ${n(py)}`).join('L')}Z`, c);
    }
  } else if (pat === 'zigzag') {
    let d = `M${n(-envelopeHW(-18))} -18`;
    const zk = 8;
    for (let i = 1; i <= zk; i++) {
      const xx = -64 + (128 * i) / zk;
      const yy = i % 2 ? -32 : -18;
      d += `L${n(Math.max(-envelopeHW(yy), Math.min(envelopeHW(yy), xx)))} ${yy}`;
    }
    d += `L${n(envelopeHW(4))} 4`;
    for (let i = zk - 1; i >= 0; i--) {
      const xx = -64 + (128 * i) / zk;
      const yy = i % 2 ? -10 : 4;
      d += `L${n(Math.max(-envelopeHW(yy), Math.min(envelopeHW(yy), xx)))} ${yy}`;
    }
    a += path(d + 'Z', c1);
  } else if (pat === 'dots') {
    for (const [dx, dy, r] of [
      [-30, -40, 8],
      [10, -52, 7],
      [36, -24, 8],
      [-40, -6, 7],
      [0, -14, 9],
      [30, 16, 7],
      [-18, 26, 6],
    ])
      a += circle(dx, dy, r, c1);
  } else if (pat === 'hearts') {
    for (const [dx, dy, r] of [
      [-28, -36, 9],
      [16, -44, 8],
      [-4, -6, 10],
      [34, -8, 8],
      [-36, 12, 7],
      [14, 24, 7],
    ])
      a += heart(dx, dy, r, c1);
  }
  // band near the bottom
  a += path(`M${n(-envelopeHW(36))} 36Q0 44 ${n(envelopeHW(36))} 36L${n(envelopeHW(46))} 46Q0 54 ${n(-envelopeHW(46))} 46Z`, cols[2 % cols.length] === c0 ? c1 : cols[2 % cols.length], stroke(ln, 2.4));
  a += path(outline, 'none', stroke(ln, 3.6));
  a += path(`M-38 -46Q-30 -62 -12 -68`, 'none', { ...stroke('#FFFFFF', 6), opacity: 0.5 }) + ellipse(-36, -24, 5, 10, '#FFFFFF', { opacity: 0.35, transform: 'rotate(12 -36 -24)' });
  a += rect(-15, 58, 30, 8, 3, lighten(bc, 0.1), stroke(bl, 2.4));
  if (o.flag) a += flag(0, -74, { color: o.flag, pole: 20, len: 24 });
  return place(a, x, y, s);
}

/** A firework burst centred on (x, y), radius r (night festivals). */
export function firework(x: number, y: number, r: number, color: string = T.brights[0], o: { rays?: number; inner?: string } = {}): string {
  const k = o.rays ?? 12;
  let a = circle(x, y, r * 1.1, color, { opacity: 0.12 });
  for (let i = 0; i < k; i++) {
    const ang = (360 / k) * i;
    const [ax, ay] = polar(x, y, r * 0.3, ang);
    const [bx, by] = polar(x, y, r * 0.85, ang);
    const [dx, dy] = polar(x, y, r, ang);
    a += path(`M${n(ax)} ${n(ay)}L${n(bx)} ${n(by)}`, 'none', stroke(color, Math.max(2, r * 0.07))) + circle(dx, dy, Math.max(2, r * 0.07), o.inner ?? '#FFFFFF');
  }
  return a + sparkle(x, y, r * 0.22, o.inner ?? '#FFFFFF');
}
