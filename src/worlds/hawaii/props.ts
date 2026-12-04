/**
 * Hawaii’s Volcanoes — island scenery & props.
 *
 * A warm pastel volcano island in the middle of the ocean: broad shield volcanoes with steaming
 * summit craters, a safe and gentle glowing lava flow that crawls down to the sea and puffs up
 * clouds of steam, a crater lookout over a glowing lava lake, black-sand beaches with tide
 * pools in old lava rock, coconut palms, giant tree ferns with curly fiddleheads, ʻōhiʻa trees
 * with pom-pom blossoms, rainbow waterfalls, observatory domes on the starry summit and a
 * sea of clouds below. Plus beach things, food and crafts: surfboards, an outrigger canoe,
 * * shave ice, pineapples, cocoa, a ukulele, a kite, woven mats and flower garlands.
 *
 * Same rules as every Little Wonder world: soft pastels, plum-tinted outlines (`darken()` of the
 * fill colour), light from the upper left, every function returns SVG markup drawn around an
 * anchor (usually the ground contact point, "base") and everything a level may want to change is
 * a parameter. Include `hawaiiDefs()` once per picture (cover, level, sticker or badge): every
 * gradient below is prefixed `hw`, and it also includes the Sunset Canyon and Coral Cove defs so
 * the visiting cast, Shelby and the borrowed props draw correctly.
 *
 * Time of day: background helpers take `time: 'day' | 'sunset' | 'night'` ('sunset' doubles as
 * the pink sunrise). For a night scene draw `nightVeil()` over the far background before the
 * props, and switch on `lit` lanterns, glowing domes and lava.
 */
import { circle, darken, defs, ellipse, g, lighten, linear, mix, n, path, polar, puff, radial, range, rect, rng, scatter, shine, sparkle, star, stroke, url } from '../../art/kit.ts';
import type { Mood } from '../../art/kit.ts';
import { canyonDefs, dshadow, moon, nightVeil, place, shootingStar, smoothPath, softGlow, starField, steam, streakCloud, sun } from '../sunset-canyon/props.ts';
import { reefDefs } from '../coral-cove/props.ts';

export { dshadow, moon, nightVeil, place, shootingStar, smoothPath, softGlow, sparkle, starField, steam, streakCloud, sun };
export { cloud, heart } from '../../art/kit.ts';

/* ------------------------------------------------------------------ palette */

/** Island tones: lilac basalt, dusky black sand, coral lava, turquoise sea, fern greens, woven straw. */
export const H = {
  rock: '#C2B7DE',
  rockLight: '#DDD6F0',
  rockDeep: '#9F92C4',
  rockLine: '#6C5E96',
  sand: '#A99FC6',
  sandLight: '#C2B9DC',
  sandDeep: '#867BA9',
  sandLine: '#5E5385',
  lava: '#FF9A6B',
  lavaHot: '#FFC46B',
  lavaCore: '#FFF0A0',
  lavaDeep: '#F0707A',
  lavaLine: '#B9506E',
  crust: '#9A8AC0',
  sea: '#8FDDE6',
  seaDeep: '#5DBBDA',
  seaLine: '#3F8FB8',
  foam: '#F4FFFD',
  fern: '#8FD9A0',
  fernDeep: '#5DBB82',
  fernLine: '#2F7F6C',
  leaf: '#7ED69B',
  leafLine: '#3E8F6E',
  hill: '#A9E0A4',
  hillDeep: '#7CC796',
  trunk: '#D9A57E',
  trunkLine: '#8E5A3C',
  hairy: '#B98A6E',
  wood: '#E6B183',
  woodDeep: '#BF8459',
  woodLine: '#8E5A3C',
  weave: '#F2D49E',
  weaveDeep: '#D8B272',
  weaveLine: '#9E7A48',
  cinder: '#E6B4BE',
  cinderLine: '#A8687E',
  dome: '#F7F5FF',
  domeLine: '#8F88BC',
  metal: '#D9D6EE',
  metalLine: '#7C76A8',
  glass: '#CFF3F7',
  lehua: '#FF6F8E',
  glow: '#FFE7A0',
  cocoa: '#B98563',
  /** Flower colours that stay distinct at a glance (hibiscus, plumeria, lehua…). */
  flowers: ['#FF8FB1', '#FFD45C', '#FFFFFF', '#FF9F7A', '#B79BFF', '#7FC8FF'] as string[],
  /** Bright pastel accents (hats, boards, bags, mugs, lanterns). */
  brights: ['#FF7F9E', '#FFC35C', '#7FC8FF', '#A98BFF', '#6FD6A4', '#FF9F7A'] as string[],
} as const;

export type TimeOfDay = 'day' | 'sunset' | 'night';

/** Per-time colours for the far land, rock, sand and sea. */
const TONE: Record<TimeOfDay, { far: [string, string]; rock: string; rockLine: string; sand: string; sandLine: string; sea: string; seaLine: string; hill: string; hillLine: string; foam: string }> = {
  day: { far: ['#C7C1E8', '#DAD6F2'], rock: 'hwRock', rockLine: H.rockLine, sand: 'hwSand', sandLine: H.sandDeep, sea: 'hwSea', seaLine: '#FFFFFF', hill: '#A9E0A4', hillLine: '#5FAE7E', foam: H.foam },
  sunset: { far: ['#C9A9DA', '#DDBFE2'], rock: 'hwRockSunset', rockLine: '#7A5A92', sand: 'hwSandSunset', sandLine: '#7E6AA0', sea: 'hwSeaSunset', seaLine: '#FFF3F0', hill: '#B9D8A8', hillLine: '#6EA284', foam: '#FFF6F6' },
  night: { far: ['#6E63B0', '#7D72BC'], rock: 'hwRockNight', rockLine: '#3F3678', sand: 'hwSandNight', sandLine: '#4A4086', sea: 'hwSeaNight', seaLine: '#B9C4F2', hill: '#6F8DB0', hillLine: '#3E5A86', foam: '#D8DEFF' },
};

/* ------------------------------------------------------------------ gradients */

/** Shared Hawaii gradients (ids prefixed `hw`), plus the Sunset Canyon and Coral Cove defs. Include once per picture. */
export function hawaiiDefs(): string {
  return (
    canyonDefs() +
    reefDefs() +
    linear('hwSkyDay', [
      [0, '#86CDF3'],
      [0.55, '#C6ECFB'],
      [1, '#FFF1DE'],
    ]) +
    linear('hwSkySunset', [
      [0, '#B4A2E6'],
      [0.34, '#EDA8D2'],
      [0.62, '#FFB9A6'],
      [0.86, '#FFDCA2'],
      [1, '#FFF0C8'],
    ]) +
    linear('hwSkyNight', [
      [0, '#2F3080'],
      [0.45, '#4A4AA3'],
      [0.8, '#7A68BA'],
      [1, '#B888C4'],
    ]) +
    linear('hwSea', [
      [0, '#A6E8EE'],
      [0.5, '#7FD2E2'],
      [1, '#62BCDD'],
    ]) +
    linear('hwSeaSunset', [
      [0, '#F6C6D2'],
      [0.5, '#C8B4E2'],
      [1, '#98AEE0'],
    ]) +
    linear('hwSeaNight', [
      [0, '#6E6DBE'],
      [1, '#454A9C'],
    ]) +
    linear('hwSand', [
      [0, '#BCB3D8'],
      [0.5, '#A79CC6'],
      [1, '#9186B6'],
    ]) +
    linear('hwSandSunset', [
      [0, '#C4A9CF'],
      [1, '#9A86B8'],
    ]) +
    linear('hwSandNight', [
      [0, '#7E72B0'],
      [1, '#5C5294'],
    ]) +
    linear('hwRock', [
      [0, '#D6CEEE'],
      [0.6, '#BDB2DC'],
      [1, '#A89BCB'],
    ]) +
    linear('hwRockSunset', [
      [0, '#DDBEDC'],
      [1, '#AE93C6'],
    ]) +
    linear('hwRockNight', [
      [0, '#8475BC'],
      [1, '#5E519A'],
    ]) +
    linear('hwCliff', [
      [0, '#A898CC'],
      [1, '#7F70AE'],
    ]) +
    linear('hwCliffSunset', [
      [0, '#B38FC2'],
      [1, '#82679F'],
    ]) +
    linear('hwCliffNight', [
      [0, '#6E5FA8'],
      [1, '#4E4388'],
    ]) +
    linear('hwPitWall', [
      [0, '#5D4C86'],
      [0.55, '#8A5F8E'],
      [1, '#E08A74'],
    ]) +
    linear('hwCinder', [
      [0, '#F2C6C8'],
      [1, '#D9A0B4'],
    ]) +
    linear('hwCinderNight', [
      [0, '#9C82BE'],
      [1, '#73619F'],
    ]) +
    linear('hwHill', [
      [0, '#C2EDB2'],
      [1, '#8DD39C'],
    ]) +
    linear('hwLava', [
      [0, '#FFF2A8'],
      [0.45, '#FFBE6E'],
      [1, '#FF8C74'],
    ]) +
    radial('hwLake', [
      [0, '#FFF7C4'],
      [0.45, '#FFCF74'],
      [0.8, '#FF9E6C'],
      [1, '#F57A76'],
    ], 0.5, 0.45, 0.6) +
    radial('hwLavaGlow', [
      [0, '#FFF0B0', 0.9],
      [0.4, '#FFB880', 0.45],
      [1, '#FF8F86', 0],
    ]) +
    radial('hwPool', [
      [0, '#E0FCF6'],
      [0.6, '#A8EAEA'],
      [1, '#7FCCE0'],
    ], 0.45, 0.4, 0.65) +
    linear('hwFall', [
      [0, '#EAFBFF'],
      [1, '#A6E0F2'],
    ], 0, 0, 1, 0) +
    linear('hwDome', [
      [0, '#FFFFFF'],
      [0.55, '#F1EFFC'],
      [1, '#CFCAEB'],
    ], 0, 0, 1, 0) +
    linear('hwCloudSea', [
      [0, '#B7B2E8'],
      [1, '#8E8ACB'],
    ]) +
    linear('hwMilky', [
      [0, '#FFFFFF', 0],
      [0.5, '#F2E8FF', 0.32],
      [1, '#FFFFFF', 0],
    ], 0, 0, 0, 1) +
    linear('hwWood', [
      [0, '#EDBC8E'],
      [1, '#CC8F62'],
    ])
  );
}

/** Wrap defs for a sticker or badge that uses this world's gradients. */
export const hawaiiSheet = (): string => defs(hawaiiDefs());

/* ------------------------------------------------------------------ small helpers */

/** Five rounded hibiscus petals with a curly stamen, centred on (x, y), petal radius r. */
export function hibiscus(x: number, y: number, r: number, color: string = H.flowers[0], o: { rot?: number; stamen?: string } = {}): string {
  const ln = darken(color === '#FFFFFF' ? '#E6DDF2' : color, 0.32);
  const rot = o.rot ?? 0;
  let back = '';
  let front = '';
  for (let i = 0; i < 5; i++) {
    const [px, py] = polar(x, y, r * 0.9, -90 + rot + i * 72);
    back += circle(px, py, r * 0.72, color, stroke(ln, Math.max(1.3, r * 0.14)));
    front += circle(px, py, r * 0.52, color);
  }
  const heartC = mix(color === '#FFFFFF' ? '#FFD45C' : color, '#E0507A', 0.45);
  const st = o.stamen ?? '#FFE07A';
  const [tx, ty] = polar(x, y, r * 1.25, -40 + rot);
  return (
    back +
    front +
    circle(x, y, r * 0.42, heartC, { opacity: 0.8 }) +
    path(`M${n(x)} ${n(y)}L${n(tx)} ${n(ty)}`, 'none', stroke(darken(st, 0.35), Math.max(1.6, r * 0.16))) +
    circle(tx, ty, Math.max(1.8, r * 0.2), st, stroke(darken(st, 0.35), Math.max(1, r * 0.08)))
  );
}

/** Plumeria: five overlapping oval petals with a sunny centre, centred on (x, y), radius r. */
export function plumeria(x: number, y: number, r: number, color = '#FFFFFF', center = '#FFE07A'): string {
  const ln = darken(color === '#FFFFFF' ? '#E8DDF0' : color, 0.3);
  let a = '';
  for (let i = 0; i < 5; i++) {
    const ang = -90 + i * 72;
    const [px, py] = polar(x, y, r * 0.55, ang);
    a += ellipse(px, py, r * 0.62, r * 0.36, color, { ...stroke(ln, Math.max(1.2, r * 0.1)), transform: `rotate(${n(ang + 18)} ${n(px)} ${n(py)})` });
  }
  return a + circle(x, y, r * 0.32, center);
}

/** Point on a quadratic curve at t. */
function quadAt(p0: [number, number], c: [number, number], p1: [number, number], t: number): [number, number] {
  const u = 1 - t;
  return [u * u * p0[0] + 2 * u * t * c[0] + t * t * p1[0], u * u * p0[1] + 2 * u * t * c[1] + t * t * p1[1]];
}

/* ------------------------------------------------------------------ sky */

export interface SkyOpts {
  w?: number;
  h?: number;
  /** Soft radial glow [x, y, r] (sunrise, moon or far lava). */
  glow?: [number, number, number];
  /** Night: number of stars (default 54, 0 for none). */
  stars?: number;
  seed?: number;
  /** Fraction of the height the night stars cover (default 0.5). */
  starDepth?: number;
}

/** Full-picture island sky: tropical blue 'day', lilac-pink-gold 'sunset' (also sunrise) or starry 'night'. */
export function islandSky(time: TimeOfDay = 'day', o: SkyOpts = {}): string {
  const w = o.w ?? 800;
  const h = o.h ?? 600;
  let s = rect(0, 0, w, h, 0, url(time === 'day' ? 'hwSkyDay' : time === 'sunset' ? 'hwSkySunset' : 'hwSkyNight'));
  if (o.glow) s += circle(o.glow[0], o.glow[1], o.glow[2], url(time === 'night' ? 'snGlowMoon' : 'snGlowPink'));
  const stars = time === 'night' ? (o.stars ?? 54) : 0;
  if (stars > 0) s += starField(o.seed ?? 3, stars, { x: 8, y: 8, w: w - 16, h: h * (o.starDepth ?? 0.5) });
  return s;
}

/** A soft diagonal Milky Way band with a dust of tiny stars, from (x0, y0) to (x1, y1). */
export function milkyWay(x0: number, y0: number, x1: number, y1: number, o: { width?: number; seed?: number; dust?: number } = {}): string {
  const w = o.width ?? 90;
  const mx = (x0 + x1) / 2;
  const my = (y0 + y1) / 2 - 30;
  const d = `M${n(x0)} ${n(y0)}Q${n(mx)} ${n(my)} ${n(x1)} ${n(y1)}`;
  let s = path(d, 'none', { ...stroke('#C9B8F2', w), opacity: 0.16 });
  s += path(d, 'none', { ...stroke('#F2E6FF', w * 0.55), opacity: 0.18 });
  s += path(d, 'none', { ...stroke('#FFFFFF', w * 0.2), opacity: 0.16 });
  const r = rng(o.seed ?? 5);
  const count = o.dust ?? 26;
  for (let i = 0; i < count; i++) {
    const t = r();
    const [px, py] = quadAt([x0, y0], [mx, my], [x1, y1], t);
    const off = (r() - 0.5) * w * 0.8;
    s += circle(px + off * 0.5, py + off, 0.9 + r() * 1.3, '#FFFFFF', { opacity: n(0.5 + r() * 0.5) });
  }
  return g(s);
}

/** A puffy layer of moonlit (or sunlit) clouds seen from above the summit, top edge around y. */
export function cloudSea(y: number, o: { w?: number; h?: number; time?: TimeOfDay; seed?: number } = {}): string {
  const w = o.w ?? 800;
  const h = o.h ?? 600;
  const night = o.time === 'night';
  const r = rng(o.seed ?? 8);
  const top = night ? '#C9C4F2' : '#FFFFFF';
  const shade = night ? '#9D98D6' : '#E6E2FA';
  let s = rect(-10, y + 10, w + 20, h - y, 0, url(night ? 'hwCloudSea' : 'hwSkyDay'));
  let x = -30;
  const back: Array<[number, number, number]> = [];
  const front: Array<[number, number, number]> = [];
  while (x < w + 40) {
    const rr = 20 + r() * 22;
    back.push([x, y + 4 + r() * 8, rr]);
    front.push([x + rr * 0.8, y + 18 + r() * 10, rr * 0.9]);
    x += rr * 1.4;
  }
  s += puff(back.map(([cx, cy, rr]) => [cx, cy + 4, rr] as [number, number, number]), shade);
  s += puff(back, top);
  s += puff(front.map(([cx, cy, rr]) => [cx, cy + 4, rr] as [number, number, number]), shade);
  s += puff(front, mix(top, shade, 0.3));
  // soft highlights on the tops
  s += back
    .filter((_, i) => i % 2 === 0)
    .map(([cx, cy, rr]) => ellipse(cx - rr * 0.3, cy - rr * 0.55, rr * 0.4, rr * 0.14, '#FFFFFF', { opacity: night ? 0.35 : 0.7 }))
    .join('');
  return g(s);
}

/* ------------------------------------------------------------------ volcanoes */

/** Shield volcano outline: broad gentle flanks, rounded shoulders and a shallow summit caldera. */
export function shieldD(x: number, base: number, w: number, h: number, notch = 0.05): string {
  const hw = w / 2;
  const top = base - h;
  const cw = hw * 0.18;
  return (
    `M${n(x - hw)} ${n(base)}C${n(x - hw * 0.64)} ${n(base - h * 0.26)} ${n(x - hw * 0.46)} ${n(top)} ${n(x - cw * 1.5)} ${n(top)}` +
    `L${n(x - cw)} ${n(top + 1)}Q${n(x)} ${n(top + h * notch * 2)} ${n(x + cw)} ${n(top + 1)}` +
    `L${n(x + cw * 1.5)} ${n(top)}C${n(x + hw * 0.46)} ${n(top)} ${n(x + hw * 0.64)} ${n(base - h * 0.26)} ${n(x + hw)} ${n(base)}Z`
  );
}

/** The y of the shield outline at scene x = px (follows the same curves as `shieldD`). */
export function shieldY(x: number, base: number, w: number, h: number, px: number): number {
  const hw = w / 2;
  const top = base - h;
  const cw = hw * 0.18;
  const u = Math.abs(px - x);
  if (u >= hw) return base;
  if (u <= cw * 1.5) return top;
  // right-flank cubic: (cw·1.5, top) → (0.46hw, top) → (0.64hw, base − 0.26h) → (hw, base)
  const bx = [cw * 1.5, hw * 0.46, hw * 0.64, hw];
  const byy = [top, top, base - h * 0.26, base];
  let prev: [number, number] = [bx[0], byy[0]];
  for (let i = 1; i <= 48; i++) {
    const t = i / 48;
    const m = 1 - t;
    const cx = m * m * m * bx[0] + 3 * m * m * t * bx[1] + 3 * m * t * t * bx[2] + t * t * t * bx[3];
    const cy = m * m * m * byy[0] + 3 * m * m * t * byy[1] + 3 * m * t * t * byy[2] + t * t * t * byy[3];
    if (cx >= u) return prev[1] + ((cy - prev[1]) * (u - prev[0])) / Math.max(0.001, cx - prev[0]);
    prev = [cx, cy];
  }
  return base;
}

/** A glowing lava ribbon along scene points (crust edge, hot core, bright centre). `w` ≈ width. */
export function lavaRibbon(pts: ReadonlyArray<readonly [number, number]>, w: number, o: { glow?: boolean; crust?: string } = {}): string {
  const d = smoothPath(pts);
  let s = '';
  if (o.glow !== false) s += path(d, 'none', { ...stroke('#FFB27A', w * 2.6), opacity: 0.28 });
  s += path(d, 'none', stroke(o.crust ?? H.lavaLine, w + 3));
  s += path(d, 'none', stroke(H.lava, w));
  s += path(d, 'none', stroke(H.lavaHot, w * 0.55));
  s += path(d, 'none', { ...stroke(H.lavaCore, Math.max(1.4, w * 0.22)), opacity: 0.95 });
  return s;
}

export interface FarVolcanoOpts {
  w?: number;
  time?: TimeOfDay;
  color?: string;
  /** A soft lava glow at the summit (night or dusk). */
  glow?: boolean;
  /** A thin glowing flow down the right flank. */
  flow?: boolean;
  /** Summit steam puffs. */
  steam?: number;
  /** Faint ridge lines. */
  ridges?: boolean;
}

/** Far-away shield volcano (pale, no outline) centred on x, its foot along `base`. */
export function farVolcano(x: number, base: number, w: number, h: number, o: FarVolcanoOpts = {}): string {
  const [c0, c1] = o.color ? [o.color, lighten(o.color, 0.25)] : TONE[o.time ?? 'day'].far;
  let s = '';
  if (o.glow) s += circle(x, base - h, Math.max(60, w * 0.16), url('hwLavaGlow'));
  s += path(shieldD(x, base, w, h), c0);
  if (o.ridges !== false) {
    const top = base - h;
    s += path(`M${n(x - w * 0.12)} ${n(top + h * 0.12)}Q${n(x - w * 0.22)} ${n(top + h * 0.5)} ${n(x - w * 0.3)} ${n(base - h * 0.08)}M${n(x + w * 0.08)} ${n(top + h * 0.1)}Q${n(x + w * 0.16)} ${n(top + h * 0.45)} ${n(x + w * 0.27)} ${n(base - h * 0.1)}`, 'none', { ...stroke(c1, Math.max(3, h * 0.05)), opacity: 0.4 });
  }
  if (o.flow) {
    const top = base - h;
    s += lavaRibbon(
      [
        [x + w * 0.05, top + h * 0.06],
        [x + w * 0.1, top + h * 0.34],
        [x + w * 0.16, top + h * 0.62],
        [x + w * 0.2, base - 2],
      ],
      Math.max(3, h * 0.05),
      { crust: mix(c0, H.lavaLine, 0.5) },
    );
  }
  if (o.steam) s += steam(x + w * 0.02, base - h - 8, Math.max(0.5, h / 120), o.steam, 0.6);
  return g(s);
}

export interface ShieldOpts {
  time?: TimeOfDay;
  /** Number of glowing lava flows down the flanks (0–3). */
  flows?: number;
  /** Lava glow in the summit crater. */
  glow?: boolean;
  /** Summit steam puffs (0–4). */
  steam?: number;
  /** Green forest skirt along the foot (default true). */
  forest?: boolean;
  /** Little snow cap (winter on the high summit). */
  snow?: boolean;
  seed?: number;
}

/** Flow slots: [start dx, end dx, end depth] as fractions of the half-width / height. */
const FLOW_SLOTS: Array<[number, number, number]> = [
  [0.08, 0.48, 0.92],
  [-0.1, -0.44, 0.84],
  [0.02, 0.16, 0.7],
];

/** Mid-ground shield volcano on (x, base), `w` × `h`, outlined, with ridges, crater and optional lava flows. */
export function shieldVolcano(x: number, base: number, w: number, h: number, o: ShieldOpts = {}): string {
  const t = TONE[o.time ?? 'day'];
  const hw = w / 2;
  const top = base - h;
  const ln = t.rockLine;
  const d = shieldD(x, base, w, h);
  let s = '';
  if (o.glow) s += circle(x, top, Math.max(50, w * 0.14), url('hwLavaGlow'));
  s += path(d, url(t.rock), stroke(ln, 4));
  // soft shade on the right flank (light from the upper left)
  s += path(`M${n(x + hw * 0.1)} ${n(top + 1)}C${n(x + hw * 0.46)} ${n(top)} ${n(x + hw * 0.64)} ${n(base - h * 0.26)} ${n(x + hw - 2)} ${n(base - 1)}L${n(x + hw * 0.25)} ${n(base - 1)}Q${n(x + hw * 0.28)} ${n(base - h * 0.6)} ${n(x + hw * 0.1)} ${n(top + 1)}Z`, ln, { opacity: 0.12 });
  // ridges and gullies
  const r = rng(o.seed ?? 6);
  for (let i = 0; i < 6; i++) {
    const side = i % 2 ? 1 : -1;
    const sx = x + side * hw * (0.12 + r() * 0.12);
    const ex = x + side * hw * (0.3 + r() * 0.5);
    const ey = base - h * (0.05 + r() * 0.25);
    s += path(`M${n(sx)} ${n(shieldY(x, base, w, h, sx) + h * 0.06)}Q${n((sx + ex) / 2 + side * 6)} ${n((top + ey) / 2 + h * 0.12)} ${n(ex)} ${n(ey)}`, 'none', { ...stroke(ln, 2.4), opacity: 0.22 });
  }
  s += shine(x - hw * 0.4, top + h * 0.34, hw * 0.12, h * 0.05, -28, 0.35);
  // snow cap
  if (o.snow) s += path(`M${n(x - hw * 0.3)} ${n(top + h * 0.06)}Q${n(x - hw * 0.18)} ${n(top + 2)} ${n(x - hw * 0.12)} ${n(top + 1)}H${n(x + hw * 0.12)}Q${n(x + hw * 0.2)} ${n(top + 2)} ${n(x + hw * 0.3)} ${n(top + h * 0.06)}Q${n(x + hw * 0.2)} ${n(top + h * 0.14)} ${n(x + hw * 0.1)} ${n(top + h * 0.08)}Q${n(x)} ${n(top + h * 0.16)} ${n(x - hw * 0.12)} ${n(top + h * 0.08)}Q${n(x - hw * 0.2)} ${n(top + h * 0.14)} ${n(x - hw * 0.3)} ${n(top + h * 0.06)}Z`, '#FFFFFF', stroke(mix('#FFFFFF', ln, 0.4), 2.6));
  // summit crater
  const cw = hw * 0.18;
  s += ellipse(x, top + h * 0.035, cw * 0.95, Math.max(3, h * 0.03), o.glow ? H.lava : darken(TONE[o.time ?? 'day'].far[0], 0.2), stroke(o.glow ? H.lavaLine : ln, 2.6));
  if (o.glow) s += ellipse(x - cw * 0.15, top + h * 0.03, cw * 0.45, Math.max(1.5, h * 0.012), H.lavaCore);
  // lava flows
  const k = Math.max(3, h / 26);
  FLOW_SLOTS.slice(0, Math.max(0, Math.min(3, o.flows ?? 0))).forEach(([sx, ex, ed], i) => {
    const x0 = x + sx * hw;
    const x1 = x + ex * hw;
    const y0 = top + h * 0.07;
    const y1 = top + h * ed;
    const pts: Array<[number, number]> = [];
    for (let j = 0; j <= 4; j++) {
      const tt = j / 4;
      const px = x0 + (x1 - x0) * tt + (j > 0 && j < 4 ? Math.sin(tt * 7 + i * 2) * hw * 0.04 : 0);
      const py = y0 + (y1 - y0) * Math.pow(tt, 0.9);
      pts.push([px, Math.max(py, shieldY(x, base, w, h, px) + h * 0.07)]);
    }
    s += lavaRibbon(pts, k, {});
  });
  // forest skirt
  if (o.forest !== false) {
    const bumps: Array<[number, number, number]> = [];
    const count = Math.max(6, Math.round(w / 34));
    for (let i = 0; i <= count; i++) {
      const u = -0.86 + (1.72 * i) / count;
      const px = x + u * hw;
      const rr = Math.max(8, h * 0.12) * (1 - Math.abs(u) * 0.45) * (0.85 + r() * 0.3);
      bumps.push([px, base - rr * 0.35, rr]);
    }
    s += puff(bumps, url('hwHill'), t.hillLine, 3.4);
    s += bumps
      .filter((_, i) => i % 2 === 0)
      .map(([bx, by, rr]) => ellipse(bx - rr * 0.3, by - rr * 0.45, rr * 0.3, rr * 0.14, '#FFFFFF', { opacity: 0.45 }))
      .join('');
  }
  if (o.steam) s += steam(x + cw * 0.3, top - 6, Math.max(0.6, h / 150), Math.min(4, o.steam), 0.75);
  return g(s);
}

/* ------------------------------------------------------------------ crater lookout */

const CLIFF: Record<TimeOfDay, { fill: string; floor: string; floorLight: string; forest: [string, string] }> = {
  day: { fill: 'hwCliff', floor: '#B7AAD6', floorLight: '#CBC1E4', forest: ['#8CCB98', '#6DB585'] },
  sunset: { fill: 'hwCliffSunset', floor: '#B89DCB', floorLight: '#CDB4D9', forest: ['#9DBE98', '#7FA88A'] },
  night: { fill: 'hwCliffNight', floor: '#6A5DA2', floorLight: '#7A6DB0', forest: ['#5E7FA6', '#4A6890'] },
};

/** The far caldera wall seen across the crater: a full-width cliff band from `rim` down to `floor`, with strata and a forest along the top. */
export function calderaWall(rim: number, floor: number, o: { w?: number; time?: TimeOfDay; seed?: number } = {}): string {
  const w = o.w ?? 800;
  const t = TONE[o.time ?? 'day'];
  const cl = CLIFF[o.time ?? 'day'];
  const r = rng(o.seed ?? 4);
  let top = `M-10 ${n(rim + 4)}`;
  for (let x = 40; x <= w + 40; x += 60) top += `Q${n(x - 30)} ${n(rim - 6 + r() * 10)} ${n(x)} ${n(rim + (r() - 0.5) * 8)}`;
  let bottom = '';
  for (let x = w + 40; x >= -20; x -= 80) bottom += `L${n(x)} ${n(floor + (r() - 0.5) * 8)}`;
  let s = '';
  // forest along the far rim
  const trees: Array<[number, number, number]> = [];
  for (let x = -10; x < w + 20; x += 15 + r() * 12) trees.push([x, rim - 2 + r() * 4, 7 + r() * 6]);
  s += puff(trees, cl.forest[1]);
  s += puff(trees.filter((_, i) => i % 2 === 0).map(([x, y, rr]) => [x - 2, y - 3, rr * 0.8] as [number, number, number]), cl.forest[0]);
  s += path(`${top}${bottom}Z`, url(cl.fill));
  // strata ledges
  for (let i = 1; i <= 3; i++) {
    const y = rim + ((floor - rim) * i) / 4;
    s += path(`M-10 ${n(y)}Q${n(w * 0.25)} ${n(y - 5 + r() * 6)} ${n(w * 0.5)} ${n(y)}T${n(w + 10)} ${n(y)}`, 'none', { ...stroke(i % 2 ? '#FFFFFF' : t.rockLine, i % 2 ? 3.4 : 2.4), opacity: i % 2 ? 0.3 : 0.35 });
  }
  // vertical gullies
  for (let i = 0; i < 12; i++) {
    const x = 20 + r() * (w - 40);
    s += path(`M${n(x)} ${n(rim + 6)}q${n((r() - 0.5) * 10)} ${n((floor - rim) * 0.5)} ${n((r() - 0.5) * 8)} ${n((floor - rim) * 0.85)}`, 'none', { ...stroke(t.rockLine, 2.4), opacity: 0.3 });
  }
  s += path(top, 'none', stroke(t.rockLine, 3.4));
  s += path(bottom.replace(/^L/, 'M'), 'none', { ...stroke(t.rockLine, 2.6), opacity: 0.5 });
  return g(s);
}

/** The flat caldera floor from y = top to y = bottom: hardened lava with soft plates and cracks. */
export function calderaFloor(top: number, bottom: number, o: { w?: number; time?: TimeOfDay; seed?: number } = {}): string {
  const w = o.w ?? 800;
  const cl = CLIFF[o.time ?? 'day'];
  const ln = TONE[o.time ?? 'day'].rockLine;
  const r = rng(o.seed ?? 12);
  let s = rect(-10, top, w + 20, bottom - top + 10, 0, cl.floor);
  s += rect(-10, top, w + 20, (bottom - top) * 0.3, 0, '#FFFFFF', { opacity: 0.12 });
  for (let i = 0; i < 9; i++) {
    const x = r() * w;
    const y = top + 14 + r() * (bottom - top - 24);
    const rx = 30 + r() * 50;
    s += ellipse(x, y, rx, rx * 0.16, cl.floorLight, { opacity: 0.8 });
  }
  for (let i = 0; i < 12; i++) {
    const x = r() * w;
    const y = top + 10 + r() * (bottom - top - 20);
    const len = 20 + r() * 50;
    s += path(`M${n(x)} ${n(y)}l${n(len * 0.4)} ${n((r() - 0.5) * 6)}l${n(len * 0.3)} ${n((r() - 0.5) * 6)}l${n(len * 0.3)} ${n((r() - 0.5) * 6)}`, 'none', { ...stroke(ln, 2), opacity: 0.3 });
  }
  return s;
}

export interface LakeOpts {
  /** Lava fountain height scale (0 = none). */
  fountain?: number;
  /** Floating crust plates (default true). */
  crust?: boolean;
  seed?: number;
  /** Little bubbles on the surface (count). */
  bubbles?: number;
}

/** A sunken pit crater with a glowing lava lake, centred on (x, y), `rx` × `ry` (the lake surface). */
export function lavaLake(x: number, y: number, rx: number, ry: number, o: LakeOpts = {}): string {
  const r = rng(o.seed ?? 3);
  const hx = rx * 1.16;
  const hy = ry * 1.9;
  const hcy = y + ry - hy;
  let s = circle(x, y - ry * 0.4, rx * 1.15, url('hwLavaGlow'), { opacity: 0.8 });
  // the pit opening, with a lighter lip
  s += ellipse(x, hcy + 3, hx + 7, hy + 5, '#D5C6E6', stroke(H.rockLine, 3));
  s += ellipse(x, hcy, hx, hy, '#5D4C86');
  // the far inner wall, lit warm from the lava below
  s += path(`M${n(x - hx)} ${n(hcy)}A${n(hx)} ${n(hy)} 0 0 1 ${n(x + hx)} ${n(hcy)}L${n(x + rx)} ${n(y)}A${n(rx)} ${n(ry)} 0 0 0 ${n(x - rx)} ${n(y)}Z`, url('hwPitWall'));
  for (let i = 0; i < 5; i++) {
    const t = (i + 0.5) / 5;
    const lx = x - hx * 0.8 + hx * 1.6 * t;
    s += path(`M${n(lx)} ${n(hcy - hy * 0.7)}q${n((r() - 0.5) * 8)} ${n(hy * 0.5)} ${n((r() - 0.5) * 6)} ${n(hy * 0.95)}`, 'none', { ...stroke('#4A3B70', 2.2), opacity: 0.45 });
  }
  // the lake
  s += ellipse(x, y, rx, ry, url('hwLake'), stroke(H.lavaLine, 3));
  if (o.crust !== false) {
    for (let i = 0; i < 7; i++) {
      const a = (i / 7) * Math.PI * 2 + r() * 0.5;
      const px = x + Math.cos(a) * rx * (0.5 + r() * 0.25);
      const py = y + Math.sin(a) * ry * (0.45 + r() * 0.2);
      const pw = rx * (0.11 + r() * 0.08);
      const ph = pw * (ry / rx) * 1.1;
      s += path(`M${n(px - pw)} ${n(py)}L${n(px - pw * 0.4)} ${n(py - ph)}L${n(px + pw * 0.6)} ${n(py - ph * 0.8)}L${n(px + pw)} ${n(py + ph * 0.2)}L${n(px + pw * 0.2)} ${n(py + ph)}L${n(px - pw * 0.7)} ${n(py + ph * 0.7)}Z`, '#8E78B6', { ...stroke(H.lavaHot, 2.2), opacity: 0.85 });
    }
  }
  s += ellipse(x - rx * 0.12, y - ry * 0.12, rx * 0.36, ry * 0.28, H.lavaCore, { opacity: 0.7 });
  for (let i = 0; i < (o.bubbles ?? 3); i++) {
    const bx = x + (r() - 0.5) * rx * 1.2;
    const by = y + (r() - 0.5) * ry * 0.8;
    s += circle(bx, by, 3 + r() * 3, H.lavaCore, stroke(H.lavaHot, 1.6));
  }
  // little rocks on the near lip
  for (let i = 0; i < 6; i++) {
    const a = Math.PI * (0.12 + (i / 5) * 0.76);
    s += ellipse(x + Math.cos(a) * (hx + 4), hcy + Math.sin(a) * (hy + 4), 7 + r() * 5, 4 + r() * 2, '#C4B4DC', stroke(H.rockLine, 2.2));
  }
  if (o.fountain) s += lavaFountain(x + rx * 0.1, y, o.fountain);
  return g(s);
}

/** A gentle lava fountain splashing up from (x, base). ≈ 70 wide × 90 tall at s = 1. */
export function lavaFountain(x: number, base: number, s = 1): string {
  let a = softGlow(0, -40, 60, '#FFD08A', 1.1);
  a += path('M-12 0C-20 -22 -34 -46 -26 -64C-20 -80 -6 -88 0 -88C6 -88 20 -80 26 -64C34 -46 20 -22 12 0Z', H.lava, stroke(H.lavaLine, 3));
  a += path('M-7 -2C-12 -20 -20 -42 -14 -58C-9 -70 -3 -74 0 -74C3 -74 9 -70 14 -58C20 -42 12 -20 7 -2Z', H.lavaHot);
  a += ellipse(0, -52, 7, 14, H.lavaCore);
  a += ellipse(0, -1, 26, 6, H.lavaHot, stroke(H.lavaLine, 2.4)) + ellipse(0, -2, 14, 3, H.lavaCore);
  for (const [dx, dy, rr] of [
    [-34, -70, 6],
    [-44, -42, 5.5],
    [36, -74, 6],
    [46, -44, 5.5],
    [-14, -100, 5],
    [16, -104, 5],
    [-50, -14, 4.5],
    [52, -16, 4.5],
  ] as const)
    a += circle(dx, dy, rr, H.lavaHot, stroke(H.lavaLine, 2)) + circle(dx - rr * 0.3, dy - rr * 0.3, rr * 0.35, H.lavaCore);
  a += path('M-26 -62Q-40 -80 -42 -60M26 -62Q40 -82 42 -62', 'none', { ...stroke(H.lava, 3.4), opacity: 0.8 });
  return place(a, x, base, s);
}

/** A steaming ground crack on (x, base) with `puffs` rising puffs (0–4). ≈ 60 wide at s = 1. */
export function steamVent(x: number, base: number, s = 1, o: { puffs?: number; time?: TimeOfDay } = {}): string {
  const ln = TONE[o.time ?? 'day'].rockLine;
  let a = ellipse(0, 2, 34, 8, ln, { opacity: 0.2 });
  a += path('M-30 2Q-22 -14 -8 -12L-4 -6L4 -6L8 -12Q22 -14 30 2Z', '#C2B2DA', stroke(ln, 3));
  a += ellipse(0, -7, 6, 2.6, '#FFB880', stroke(ln, 2));
  a += path('M-22 -4q6 -5 12 -5M14 -8q6 1 9 5', 'none', { ...stroke('#FFFFFF', 2.2), opacity: 0.6 });
  return place(a, x, base, s) + (o.puffs ? steam(x, base - 16 * s, s * 1.1, Math.min(4, o.puffs), 0.9) : '');
}

/** Wooden lookout railing from x0 to x1 standing on `base`: `posts` posts with two rails. */
export function lookoutRail(x0: number, x1: number, base: number, o: { posts?: number; h?: number; color?: string } = {}): string {
  const posts = Math.max(2, o.posts ?? 6);
  const h = o.h ?? 64;
  const c = o.color ?? H.wood;
  const ln = darken(c, 0.42);
  let s = '';
  for (const ry of [h * 0.86, h * 0.42]) {
    const d = `M${n(x0)} ${n(base - ry)}L${n(x1)} ${n(base - ry)}`;
    s += path(d, 'none', stroke(ln, 13)) + path(d, 'none', stroke(c, 7.5)) + path(d, 'none', { ...stroke('#FFFFFF', 2.2), opacity: 0.45, transform: 'translate(0 -1.5)' });
  }
  for (let i = 0; i < posts; i++) {
    const px = x0 + ((x1 - x0) * i) / (posts - 1);
    s += rect(px - 7, base - h - 6, 14, h + 6, 4, c, stroke(ln, 3)) + rect(px - 9, base - h - 10, 18, 8, 3, lighten(c, 0.2), stroke(ln, 2.6)) + path(`M${n(px - 3)} ${n(base - h + 4)}V${n(base - 6)}`, 'none', { ...stroke('#FFFFFF', 2), opacity: 0.45 });
  }
  return s;
}

export type SignSymbol = 'volcano' | 'turtle' | 'fern' | 'star' | 'wave';

/** A small picture symbol (no text) centred on (x, y), about 2·r wide. */
export function signSymbol(kind: SignSymbol, x: number, y: number, r: number, color = '#6E4A5E'): string {
  const k = r / 10;
  const P2 = (dx: number, dy: number) => `${n(x + dx * k)} ${n(y + dy * k)}`;
  const sw = Math.max(1.6, 2 * k);
  switch (kind) {
    case 'volcano':
      return path(`M${P2(-10, 7)}L${P2(-4, -3)}L${P2(4, -3)}L${P2(10, 7)}Z`, color, stroke(color, sw)) + path(`M${P2(-1, -4)}Q${P2(-1, 2)} ${P2(-4, 5)}`, 'none', stroke('#FFB27A', sw * 1.2)) + circle(x + 2 * k, y - 8 * k, 2.4 * k, color) + circle(x + 5 * k, y - 11 * k, 1.6 * k, color);
    case 'turtle':
      return ellipse(x, y, 8 * k, 6 * k, color) + circle(x + 9 * k, y - 1 * k, 3 * k, color) + path(`M${P2(-6, 4)}l-3 3M${P2(5, 4)}l3 3M${P2(-6, -4)}l-3 -3M${P2(5, -4)}l3 -3`, 'none', stroke(color, sw * 1.3));
    case 'fern':
      return path(`M${P2(0, 9)}Q${P2(1, -2)} ${P2(-2, -6)}A${n(4 * k)} ${n(4 * k)} 0 1 1 ${P2(4, -8)}`, 'none', stroke(color, sw * 1.2)) + path(`M${P2(0, 5)}l-6 -2M${P2(0, 5)}l6 -2M${P2(0, 0)}l-5 -2M${P2(0, 0)}l5 -2`, 'none', stroke(color, sw));
    case 'star':
      return star(x, y, 9 * k, color, { outline: color, width: sw });
    default:
      return path(`M${P2(-10, 2)}q5 -6 10 0t10 0M${P2(-10, 7)}q5 -6 10 0t10 0`, 'none', stroke(color, sw * 1.2));
  }
}

/** Little wooden lookout sign on a post (round or square board with a picture, no words). ≈ 70 × 110 at s = 1. */
export function lookoutSign(x: number, base: number, s: number, o: { shape?: 'round' | 'square'; symbol?: SignSymbol; color?: string } = {}): string {
  const c = o.color ?? H.wood;
  const ln = darken(c, 0.42);
  let a = dshadow(0, 0, 20, 4);
  a += rect(-6, -70, 12, 70, 4, c, stroke(ln, 3));
  const board = lighten(c, 0.35);
  if (o.shape === 'round') a += circle(0, -86, 32, board, stroke(ln, 3.4)) + circle(0, -86, 25, 'none', { ...stroke(ln, 1.8), opacity: 0.35 });
  else a += rect(-34, -118, 68, 62, 8, board, stroke(ln, 3.4)) + rect(-27, -111, 54, 48, 5, 'none', { ...stroke(ln, 1.8), opacity: 0.35 });
  a += signSymbol(o.symbol ?? 'volcano', 0, -86, 16, '#7A5A7E');
  a += shine(-18, -104, 6, 3, -25, 0.5);
  return place(a, x, base, s);
}

/* ------------------------------------------------------------------ sea & black-sand beach */

/** Sea from the horizon down (time-of-day colours) with a bright horizon line and wavelets. */
export function sea(horizon: number, o: { w?: number; h?: number; time?: TimeOfDay; seed?: number; wavelets?: number } = {}): string {
  const w = o.w ?? 800;
  const h = o.h ?? 600;
  const t = TONE[o.time ?? 'day'];
  let s = rect(-10, horizon, w + 20, h - horizon + 10, 0, url(t.sea));
  s += path(`M-10 ${n(horizon)}H${n(w + 10)}`, 'none', { ...stroke(t.seaLine, 3), opacity: 0.85 });
  const count = o.wavelets ?? Math.round(w / 70);
  const r = rng((o.seed ?? 4) + 5);
  s += scatter(o.seed ?? 4, count, { x: 10, y: horizon + 14, w: w - 20, h: Math.max(20, (h - horizon) * 0.6) }, 44)
    .map(([x, y]) => {
      const k = 0.6 + ((y - horizon) / Math.max(1, h - horizon)) * 1.2;
      const ww = (12 + r() * 10) * k;
      return path(`M${n(x - ww)} ${n(y)}q${n(ww / 2)} ${n(-6 * k)} ${n(ww)} 0t${n(ww)} 0`, 'none', { ...stroke(t.seaLine, 2.6 * k), opacity: 0.7 });
    })
    .join('');
  return g(s);
}

/** Wavy beach top edge from x0 to x1 around y. */
function beachEdge(x0: number, x1: number, y: number, amp: number, seed: number, seg = 6): string {
  const r = rng(seed);
  const step = (x1 - x0) / seg;
  let d = `M${n(x0)} ${n(y + (r() - 0.5) * amp)}`;
  for (let i = 0; i < seg; i++) d += `Q${n(x0 + step * (i + 0.5))} ${n(y + (r() - 0.5) * amp * 2)} ${n(x0 + step * (i + 1))} ${n(y + (r() - 0.5) * amp)}`;
  return d;
}

export interface BeachOpts {
  w?: number;
  h?: number;
  time?: TimeOfDay;
  seed?: number;
  wave?: number;
  /** Foamy surf along the water's edge (default true). */
  surf?: boolean;
  /** Twinkly glints in the black sand (count). */
  glints?: number;
  /** Custom top edge points (overrides the wavy edge). */
  edge?: ReadonlyArray<readonly [number, number]>;
}

/** Black-sand beach from a wavy top edge around y down to the bottom, with surf foam and sand glints. */
export function blackSand(y: number, o: BeachOpts = {}): string {
  const w = o.w ?? 800;
  const h = o.h ?? 600;
  const t = TONE[o.time ?? 'day'];
  const seed = o.seed ?? 7;
  const top = o.edge ? smoothPath(o.edge) : beachEdge(-10, w + 10, y, o.wave ?? 14, seed, Math.max(4, Math.round(w / 140)));
  let s = '';
  if (o.surf !== false) {
    s += path(top, 'none', { ...stroke(t.foam, 18), opacity: 0.55, transform: 'translate(0 -8)' });
    s += path(top, 'none', { ...stroke(t.foam, 7), opacity: 0.9, transform: 'translate(0 -5)' });
  }
  s += path(`${top}V${n(h + 10)}H-10Z`, url(t.sand));
  s += path(top, 'none', { ...stroke(o.time === 'night' ? '#4A4086' : H.sandDeep, 3.4), opacity: 0.8 });
  s += path(top, 'none', { ...stroke('#FFFFFF', 3), opacity: 0.35, transform: 'translate(0 5)' });
  const r = rng(seed + 3);
  for (let i = 0; i < Math.round(w / 90); i++) {
    const x = r() * w;
    const yy = y + 34 + r() * (h - y - 44);
    const len = 30 + r() * 40;
    s += path(`M${n(x)} ${n(yy)}q${n(len / 2)} -6 ${n(len)} 0`, 'none', { ...stroke(t.sandLine, 2.6), opacity: 0.45 });
  }
  const glints = o.glints ?? Math.round(w / 26);
  for (let i = 0; i < glints; i++) s += circle(r() * w, y + 16 + r() * (h - y - 18), 1.2 + r() * 1.4, i % 3 ? '#FFFFFF' : '#FFE7A8', { opacity: n(0.55 + r() * 0.4) });
  return s;
}

/** A soft green island rise (mid-ground grass/forest) on (x, base). */
export function greenHill(x: number, base: number, w: number, h: number, o: { time?: TimeOfDay; trees?: number; seed?: number; fill?: string } = {}): string {
  const t = TONE[o.time ?? 'day'];
  const hw = w / 2;
  const d = `M${n(x - hw)} ${n(base)}C${n(x - hw * 0.6)} ${n(base - h * 0.9)} ${n(x - hw * 0.2)} ${n(base - h)} ${n(x)} ${n(base - h)}C${n(x + hw * 0.3)} ${n(base - h)} ${n(x + hw * 0.6)} ${n(base - h * 0.8)} ${n(x + hw)} ${n(base)}Z`;
  let s = path(d, o.fill ?? (o.time === 'night' ? t.hill : url('hwHill')), stroke(t.hillLine, 3.4));
  const r = rng(o.seed ?? 3);
  for (let i = 0; i < (o.trees ?? 0); i++) {
    const tx = x - hw * 0.6 + r() * hw * 1.2;
    const ty = base - h * (0.3 + r() * 0.35);
    const tr = 7 + r() * 6;
    s += puff([[tx, ty, tr], [tx + tr * 0.8, ty + 2, tr * 0.8], [tx - tr * 0.8, ty + 3, tr * 0.75]], darken(o.time === 'night' ? t.hill : H.hill, 0.12), t.hillLine, 2.4);
  }
  s += shine(x - hw * 0.4, base - h * 0.7, hw * 0.16, h * 0.07, -25, 0.4);
  return s;
}

/** Lumpy old lava rock (pāhoehoe) on (x, base), `w` × `h`, with ropy swirls and optional moss. */
export function lavaRock(x: number, base: number, w: number, h: number, o: { time?: TimeOfDay; moss?: boolean; swirls?: boolean; flip?: boolean } = {}): string {
  const t = TONE[o.time ?? 'day'];
  const hw = w / 2;
  let a = dshadow(0, 0, hw * 1.02, Math.max(4, h * 0.12), 0.16);
  const d = `M${n(-hw)} 0C${n(-hw * 1.04)} ${n(-h * 0.6)} ${n(-hw * 0.6)} ${n(-h)} ${n(-hw * 0.1)} ${n(-h * 0.96)}C${n(hw * 0.2)} ${n(-h * 1.06)} ${n(hw * 0.7)} ${n(-h * 0.9)} ${n(hw * 0.86)} ${n(-h * 0.52)}C${n(hw * 1.04)} ${n(-h * 0.3)} ${n(hw)} ${n(-h * 0.08)} ${n(hw * 0.94)} 0Z`;
  a += path(d, url(t.rock), stroke(t.rockLine, 3.6));
  a += path(`M${n(hw * 0.1)} ${n(-h * 0.92)}C${n(hw * 0.6)} ${n(-h * 0.86)} ${n(hw * 0.9)} ${n(-h * 0.5)} ${n(hw * 0.9)} 0H${n(hw * 0.3)}C${n(hw * 0.5)} ${n(-h * 0.4)} ${n(hw * 0.4)} ${n(-h * 0.7)} ${n(hw * 0.1)} ${n(-h * 0.92)}Z`, t.rockLine, { opacity: 0.12 });
  if (o.swirls !== false) a += path(`M${n(-hw * 0.6)} ${n(-h * 0.5)}q${n(hw * 0.2)} ${n(-h * 0.14)} ${n(hw * 0.4)} 0t${n(hw * 0.4)} 0M${n(-hw * 0.4)} ${n(-h * 0.28)}q${n(hw * 0.18)} ${n(-h * 0.12)} ${n(hw * 0.36)} 0t${n(hw * 0.36)} 0`, 'none', { ...stroke(t.rockLine, 2.2), opacity: 0.35 });
  a += shine(-hw * 0.45, -h * 0.7, hw * 0.18, h * 0.08, -25, 0.45);
  if (o.moss) a += puff([[-hw * 0.3, -h * 0.94, h * 0.12], [-hw * 0.1, -h * 0.98, h * 0.14], [hw * 0.12, -h * 0.94, h * 0.11]], H.leaf, H.leafLine, 2.4);
  return place(a, x, base, 1, !!o.flip);
}

/** A tide pool cupped in lava rock, centred on (x, y), water `rx` × `ry`. Draw its contents after it. */
export function tidePool(x: number, y: number, rx: number, ry: number, o: { time?: TimeOfDay; seed?: number } = {}): string {
  const t = TONE[o.time ?? 'day'];
  const r = rng(o.seed ?? 2);
  let rim = '';
  const pts: Array<[number, number, number]> = [];
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    pts.push([x + Math.cos(a) * rx * 1.06, y + Math.sin(a) * ry * 1.12, Math.max(8, ry * (0.34 + r() * 0.16))]);
  }
  rim += puff(pts, url(t.rock), t.rockLine, 3.2);
  rim += ellipse(x, y, rx, ry, url('hwPool'), stroke(darken(H.seaLine, 0.1), 2.6));
  rim += path(`M${n(x - rx * 0.6)} ${n(y - ry * 0.4)}q${n(rx * 0.2)} ${n(-ry * 0.18)} ${n(rx * 0.4)} 0M${n(x + rx * 0.1)} ${n(y + ry * 0.3)}q${n(rx * 0.16)} ${n(-ry * 0.16)} ${n(rx * 0.32)} 0`, 'none', { ...stroke('#FFFFFF', 2.4), opacity: 0.75 });
  return rim;
}

/* ------------------------------------------------------------------ trees & plants */

export interface PalmOpts {
  lean?: number;
  leaf?: string;
  /** Coconuts under the crown (0–4). */
  coconuts?: number;
  flip?: boolean;
  time?: TimeOfDay;
}

/** Coconut slots relative to the crown (local, before flip). */
const NUTS: Array<[number, number]> = [
  [-9, 10],
  [3, 13],
  [14, 9],
  [-2, 22],
];

/** Scene points of a palm's coconuts (for count badges). */
export function coconutPoints(x: number, base: number, h: number, o: PalmOpts = {}): Array<[number, number]> {
  const lean = o.lean ?? 24;
  const dir = o.flip ? -1 : 1;
  return NUTS.slice(0, Math.max(0, Math.min(4, o.coconuts ?? 2))).map(([dx, dy]) => [n(x + (lean + dx) * dir), n(base - h + dy)] as [number, number]);
}

/** Coconut palm on (x, base), `h` tall, with a gently curving ringed trunk and feathery fronds. */
export function palmTree(x: number, base: number, h: number, o: PalmOpts = {}): string {
  const lean = o.lean ?? 24;
  const night = o.time === 'night';
  const leaf = o.leaf ?? (night ? '#6FA6A6' : H.leaf);
  const ll = darken(leaf, 0.4);
  const tc = night ? '#9C85A8' : H.trunk;
  const tl = night ? '#5A4878' : H.trunkLine;
  const tx = lean;
  const ty = -h;
  const trunk = `M0 0Q${n(lean * -0.1)} ${n(-h * 0.55)} ${n(tx)} ${n(ty)}`;
  let a = dshadow(lean * 0.4, 0, 26, 5, 0.16);
  a += path(trunk, 'none', stroke(tl, 17)) + path(trunk, 'none', stroke(tc, 11));
  for (let i = 1; i < 8; i++) {
    const t = i / 8;
    const [px, py] = quadAt([0, 0], [lean * -0.1, -h * 0.55], [tx, ty], t);
    a += path(`M${n(px - 5.5)} ${n(py + 1)}q5.5 3.4 11 0`, 'none', stroke(tl, 2.2));
  }
  a += path(`M-3 -6Q${n(lean * -0.15 - 3)} ${n(-h * 0.5)} ${n(tx - 4)} ${n(ty + 12)}`, 'none', { ...stroke('#FFFFFF', 2.6), opacity: 0.35 });
  // fronds: back ones first
  const fronds: Array<[number, number, boolean]> = [
    [-160, 0.86, true],
    [-20, 0.86, true],
    [-128, 1, false],
    [-52, 1, false],
    [-92, 0.62, false],
    [170, 0.74, false],
    [12, 0.74, false],
  ];
  for (const [ang, k, back] of fronds) {
    const len = h * 0.56 * k;
    const droop = ang < -90 || ang > 90 ? -1 : 1;
    const [ex, ey] = polar(tx, ty, len, ang);
    const tipY = ey + len * 0.28;
    const [cx, cy] = polar(tx, ty, len * 0.6, ang - 16 * droop);
    // feathery edge: leaflets along both sides
    const steps = 7;
    let up = `M${n(tx)} ${n(ty)}`;
    let down = '';
    for (let j = 1; j <= steps; j++) {
      const t = j / steps;
      const [px, py] = quadAt([tx, ty], [cx, cy - 10], [ex, tipY], t);
      const wdt = len * 0.14 * Math.sin(Math.PI * Math.min(1, t * 1.05)) + 2;
      up += `L${n(px + (j % 2 ? -2 : 2) * droop)} ${n(py - wdt * 0.9)}`;
      down = `L${n(px + (j % 2 ? 2 : -2) * droop)} ${n(py + wdt)}` + down;
    }
    const fill = back ? darken(leaf, 0.12) : leaf;
    a += path(`${up}${down}Z`, fill, stroke(ll, 3));
    a += path(`M${n(tx)} ${n(ty)}Q${n(cx)} ${n(cy - 10)} ${n(ex)} ${n(tipY)}`, 'none', { ...stroke(ll, 2), opacity: 0.6 });
  }
  NUTS.slice(0, Math.max(0, Math.min(4, o.coconuts ?? 2))).forEach(([dx, dy]) => {
    a += circle(tx + dx, ty + dy, 7.5, night ? '#8E7298' : '#B98A62', stroke(tl, 2.6)) + circle(tx + dx - 2.4, ty + dy - 2.4, 2, '#FFFFFF', { opacity: 0.45 });
  });
  return place(a, x, base, 1, !!o.flip);
}

/** One feathery fern frond from (0,0) along angle `ang`, `len` long (leaflet edge + midrib). */
function frond(ang: number, len: number, fill: string, line: string, droop = 1, curl = 0.35, lacy = 1): string {
  const [ex, ey] = polar(0, 0, len, ang);
  const tip: [number, number] = [ex, ey + len * curl];
  const [cx, cy] = polar(0, 0, len * 0.6, ang - 22 * droop);
  const c: [number, number] = [cx, cy - len * 0.2];
  const steps = Math.round(13 * lacy);
  const side = (sign: number): Array<[number, number, number, number]> => {
    const out: Array<[number, number, number, number]> = [];
    for (let j = 0; j <= steps; j++) {
      const t = j / steps;
      const [px, py] = quadAt([0, 0], c, tip, t);
      const [qx, qy] = quadAt([0, 0], c, tip, Math.min(1, t + 0.02));
      const l = Math.hypot(qx - px, qy - py) || 1;
      const nx = (-(qy - py) / l) * sign;
      const ny = ((qx - px) / l) * sign;
      const wdt = len * 0.15 * Math.sin(Math.PI * Math.min(1, 0.12 + t * 0.88)) + 1.5;
      out.push([px + nx * wdt * 0.35, py + ny * wdt * 0.35, px + nx * wdt * 1.25, py + ny * wdt * 1.25]);
    }
    return out;
  };
  // rounded leaflet lobes: from notch to notch, bulging out past the leaflet tip, swept towards the frond tip
  const lobes = (pts: Array<[number, number, number, number]>): string => {
    let d = '';
    for (let j = 1; j < pts.length; j++) {
      const [, , ox, oy] = pts[j];
      const [nx2, ny2] = pts[j];
      d += `Q${n(ox)} ${n(oy)} ${n(nx2)} ${n(ny2)}`;
    }
    return d;
  };
  const up = side(1);
  const down = side(-1).reverse();
  let d = `M0 0L${n(up[0][0])} ${n(up[0][1])}${lobes(up)}L${n(tip[0])} ${n(tip[1])}L${n(down[0][0])} ${n(down[0][1])}`;
  for (let j = 1; j < down.length; j++) {
    const [, , ox, oy] = down[j - 1];
    d += `Q${n(ox)} ${n(oy)} ${n(down[j][0])} ${n(down[j][1])}`;
  }
  return path(`${d}Z`, fill, { ...stroke(line, 2.2), 'stroke-linejoin': 'round' }) + path(`M0 0Q${n(c[0])} ${n(c[1])} ${n(tip[0])} ${n(tip[1])}`, 'none', { ...stroke(line, 1.8), opacity: 0.75 });
}

/** Scene points of a tree fern's fiddleheads (for count badges). */
export function fiddleheadPoints(x: number, base: number, h: number, curls = 2, flip = false): Array<[number, number]> {
  const dir = flip ? -1 : 1;
  const k = h / 160;
  return CURLS.slice(0, Math.max(0, Math.min(3, curls))).map(([dx, dy]) => [n(x + (dx + 3) * k * dir), n(base - h * FERN_CROWN + (dy + 3) * k)] as [number, number]);
}

/** Trunk height of a tree fern as a fraction of its full height. */
const FERN_CROWN = 0.58;

const CURLS: Array<[number, number]> = [
  [-10, -26],
  [12, -30],
  [0, -38],
];

/** Giant hāpuʻu tree fern on (x, base), `h` tall: a shaggy trunk, arching fronds and curly fiddleheads. */
export function treeFern(x: number, base: number, h: number, o: { fronds?: number; curls?: number; color?: string; flip?: boolean; time?: TimeOfDay } = {}): string {
  const k = h / 160;
  const night = o.time === 'night';
  const c = o.color ?? (night ? '#6FA69C' : H.fern);
  const ln = night ? '#2F5A6C' : H.fernLine;
  const trunkC = night ? '#8C7298' : H.hairy;
  const trunkL = darken(trunkC, 0.42);
  let a = dshadow(0, 0, 30 * k, 6 * k, 0.16);
  // shaggy trunk
  const crown = h * FERN_CROWN;
  a += path(`M${n(-13 * k)} 0C${n(-16 * k)} ${n(-crown * 0.4)} ${n(-11 * k)} ${n(-crown * 0.8)} ${n(-8 * k)} ${n(-crown + 6 * k)}H${n(8 * k)}C${n(11 * k)} ${n(-crown * 0.8)} ${n(16 * k)} ${n(-crown * 0.4)} ${n(13 * k)} 0Z`, trunkC, stroke(trunkL, 3.2));
  for (let i = 1; i < 5; i++) {
    const y = -crown * (i / 5.2);
    a += path(`M${n(-9 * k)} ${n(y)}q${n(4 * k)} ${n(5 * k)} ${n(9 * k)} ${n(1 * k)}q${n(5 * k)} ${n(4 * k)} ${n(9 * k)} ${n(-1 * k)}`, 'none', { ...stroke(trunkL, 2), opacity: 0.5 });
  }
  // fronds
  const top = -crown + 4 * k;
  const count = Math.max(4, Math.min(9, o.fronds ?? 7));
  const angs = [-176, -4, -150, -30, -124, -56, -90, -166, -14].slice(0, count);
  let fr = '';
  angs.forEach((ang, i) => {
    const droop = ang < -90 ? -1 : ang > -90 ? 1 : 0;
    const side = Math.abs(ang + 90);
    const len = h * (side > 60 ? 0.62 : side > 20 ? 0.54 : 0.4) * (i % 2 ? 1 : 0.95);
    const fill = i < 2 ? darken(c, 0.12) : i === 6 ? lighten(c, 0.18) : c;
    fr += frond(ang, len, fill, ln, droop, side > 60 ? 0.62 : side > 20 ? 0.34 : 0.1);
  });
  a += g(fr, { transform: `translate(0 ${n(top)})` });
  // fiddleheads (koru curls)
  CURLS.slice(0, Math.max(0, Math.min(3, o.curls ?? 2))).forEach(([dx, dy]) => {
    const fx = dx * k;
    const cy = top + dy * k;
    const d = `M${n(fx * 0.4)} ${n(top + 4)}Q${n(fx * 0.8)} ${n((top + cy) / 2)} ${n(fx)} ${n(cy + 6 * k)}`;
    a += path(d, 'none', stroke(ln, 6 * k)) + path(d, 'none', stroke(lighten(c, 0.2), 3 * k));
    a += circle(fx + 3 * k, cy + 3 * k, 6.5 * k, lighten(c, 0.2), stroke(ln, 2.6)) + path(`M${n(fx + 3 * k)} ${n(cy + 3 * k)}m${n(-3 * k)} 0a${n(3 * k)} ${n(3 * k)} 0 1 1 ${n(3 * k)} ${n(3 * k)}`, 'none', stroke(ln, 1.8));
  });
  return place(a, x, base, 1, !!o.flip);
}

/** Pom-pom blossom slots of the ʻōhiʻa crown (local, around the crown centre). */
const LEHUA: Array<[number, number]> = [
  [-46, -18],
  [-14, -46],
  [26, -34],
  [50, -6],
  [-30, 8],
  [12, -8],
  [-56, -40],
  [40, -50],
];

/** Scene points of an ʻōhiʻa tree's blossoms (for count badges). */
export function ohiaPoints(x: number, base: number, h: number, blossoms = 6, flip = false): Array<[number, number]> {
  const k = h / 200;
  const dir = flip ? -1 : 1;
  return LEHUA.slice(0, Math.max(0, Math.min(8, blossoms))).map(([dx, dy]) => [n(x + (14 + dx) * k * dir), n(base - h * 0.74 + dy * k)] as [number, number]);
}

/** ʻŌhiʻa tree on (x, base), `h` tall: a twisty trunk, cloudy silver-green leaves and pom-pom blossoms. */
export function ohia(x: number, base: number, h: number, o: { blossom?: string; blossoms?: number; leaf?: string; flip?: boolean; time?: TimeOfDay } = {}): string {
  const k = h / 200;
  const night = o.time === 'night';
  const leaf = o.leaf ?? (night ? '#7E9AB6' : '#A8D6A6');
  const ll = darken(leaf, 0.42);
  const tc = night ? '#9C85A8' : '#CFA486';
  const tl = darken(tc, 0.45);
  const bc = o.blossom ?? H.lehua;
  let a = dshadow(0, 0, 40 * k, 6 * k, 0.16);
  const trunk = `M0 0C${n(-6 * k)} ${n(-50 * k)} ${n(14 * k)} ${n(-80 * k)} ${n(8 * k)} ${n(-120 * k)}`;
  a += path(trunk, 'none', stroke(tl, 18 * k)) + path(trunk, 'none', stroke(tc, 12 * k));
  a += path(`M${n(6 * k)} ${n(-100 * k)}Q${n(-20 * k)} ${n(-120 * k)} ${n(-34 * k)} ${n(-140 * k)}M${n(10 * k)} ${n(-96 * k)}Q${n(30 * k)} ${n(-110 * k)} ${n(44 * k)} ${n(-136 * k)}`, 'none', stroke(tl, 9 * k)) + path(`M${n(6 * k)} ${n(-100 * k)}Q${n(-20 * k)} ${n(-120 * k)} ${n(-34 * k)} ${n(-140 * k)}M${n(10 * k)} ${n(-96 * k)}Q${n(30 * k)} ${n(-110 * k)} ${n(44 * k)} ${n(-136 * k)}`, 'none', stroke(tc, 4.5 * k));
  const cx = 14 * k;
  const cy = -h * 0.74;
  const blobs: Array<[number, number, number]> = [
    [cx - 46 * k, cy + 2 * k, 30 * k],
    [cx - 18 * k, cy - 26 * k, 34 * k],
    [cx + 22 * k, cy - 22 * k, 32 * k],
    [cx + 48 * k, cy + 4 * k, 28 * k],
    [cx, cy + 6 * k, 34 * k],
    [cx - 60 * k, cy - 26 * k, 20 * k],
    [cx + 44 * k, cy - 46 * k, 20 * k],
  ];
  a += puff(blobs, leaf, ll, 3.2);
  for (const [bx, by, br] of blobs.slice(0, 5)) a += path(`M${n(bx - br * 0.5)} ${n(by - br * 0.2)}q${n(br * 0.25)} ${n(-br * 0.2)} ${n(br * 0.5)} 0`, 'none', { ...stroke(ll, 2), opacity: 0.3 });
  a += shine(cx - 40 * k, cy - 24 * k, 12 * k, 6 * k, -25, 0.4);
  LEHUA.slice(0, Math.max(0, Math.min(8, o.blossoms ?? 6))).forEach(([dx, dy]) => {
    const px = cx + dx * k;
    const py = cy + dy * k;
    a += star(px, py, 9.5 * k, bc, { points: 9, inner: 0.62, outline: darken(bc, 0.3), width: 1.8 }) + circle(px, py, 3.6 * k, lighten(bc, 0.35));
  });
  return place(a, x, base, 1, !!o.flip);
}

/** A low clump of ferns / ground leaves on (x, base). ≈ 90 wide at s = 1. */
export function fernClump(x: number, base: number, s = 1, o: { color?: string; flip?: boolean; time?: TimeOfDay } = {}): string {
  const night = o.time === 'night';
  const c = o.color ?? (night ? '#6FA69C' : H.fern);
  const ln = night ? '#2F5A6C' : H.fernLine;
  let a = '';
  for (const [ang, len, dark] of [
    [-160, 46, true],
    [-20, 46, true],
    [-130, 52, false],
    [-50, 52, false],
    [-92, 40, false],
  ] as const)
    a += frond(ang, len, dark ? darken(c, 0.1) : c, ln, ang < -90 ? -1 : 1, 0.4);
  return place(a, x, base, s, !!o.flip);
}

/** A hibiscus bush on (x, base): a puffy green bush dotted with `flowers` blossoms. ≈ 120 × 80 at s = 1. */
export function hibiscusBush(x: number, base: number, s = 1, o: { color?: string; flowers?: number; flip?: boolean; time?: TimeOfDay } = {}): string {
  const night = o.time === 'night';
  const leaf = night ? '#6F8DB0' : '#8FD8A0';
  const ll = night ? '#3E5A86' : H.leafLine;
  let a = dshadow(0, 0, 56, 7, 0.16);
  a += puff([[-40, -24, 24], [-12, -44, 30], [22, -40, 28], [46, -20, 22], [0, -18, 28]], leaf, ll, 3.2);
  a += path('M-30 -34q8 -6 16 0M10 -50q8 -6 16 0M30 -24q6 -5 12 0', 'none', { ...stroke(ll, 2), opacity: 0.35 });
  a += shine(-26, -48, 9, 5, -25, 0.45);
  const slots: Array<[number, number, number]> = [
    [-34, -34, 0],
    [16, -50, 40],
    [40, -24, -20],
    [-6, -22, 15],
    [-48, -14, 30],
  ];
  slots.slice(0, Math.max(0, Math.min(5, o.flowers ?? 3))).forEach(([fx, fy, rot], i) => (a += hibiscus(fx, fy, 10, o.color ?? H.flowers[i % 2 ? 3 : 0], { rot })));
  return place(a, x, base, s, !!o.flip);
}

/** Rainbow waterfall: a green ferny cliff with a ribbon of water, a misty plunge pool and a rainbow in the spray. */
export function rainbowFalls(x: number, top: number, base: number, w: number, o: { rainbow?: boolean; time?: TimeOfDay; cliff?: number } = {}): string {
  const cw = o.cliff ?? w * 3.2;
  const night = o.time === 'night';
  const cliffC = night ? '#6F8DB0' : '#9FD9A0';
  const cl = night ? '#3E5A86' : '#4E9C78';
  let s = '';
  // cliff with ferny top
  s += path(`M${n(x - cw / 2)} ${n(base)}V${n(top + 30)}Q${n(x - cw / 2)} ${n(top)} ${n(x - cw * 0.3)} ${n(top)}H${n(x + cw * 0.3)}Q${n(x + cw / 2)} ${n(top)} ${n(x + cw / 2)} ${n(top + 30)}V${n(base)}Z`, cliffC, stroke(cl, 3.4));
  s += path(`M${n(x - cw * 0.42)} ${n(top + 40)}V${n(base - 10)}M${n(x + cw * 0.36)} ${n(top + 50)}V${n(base - 14)}M${n(x - cw * 0.26)} ${n(top + 70)}V${n(base - 30)}`, 'none', { ...stroke(cl, 2.4), opacity: 0.25 });
  s += puff(range(7).map((i) => [x - cw * 0.46 + (cw * 0.92 * i) / 6, top + 2 + (i % 2) * 4, 12 + (i % 3) * 3] as [number, number, number]), night ? '#7FA0C0' : '#B5E6A8', cl, 3);
  // water ribbon
  s += path(`M${n(x - w / 2)} ${n(top + 2)}Q${n(x - w / 2 - 4)} ${n((top + base) / 2)} ${n(x - w / 2 - 8)} ${n(base - 8)}H${n(x + w / 2 + 8)}Q${n(x + w / 2 + 4)} ${n((top + base) / 2)} ${n(x + w / 2)} ${n(top + 2)}Z`, url('hwFall'), stroke('#6FB7D6', 3));
  for (let i = 0; i < 3; i++) {
    const lx = x - w * 0.3 + i * w * 0.3;
    s += path(`M${n(lx)} ${n(top + 10)}V${n(base - 20)}`, 'none', { ...stroke('#FFFFFF', 3), opacity: 0.7, 'stroke-dasharray': '18 12' });
  }
  // plunge pool and mist
  s += ellipse(x, base, w * 1.6, 10, '#9FE0EC', stroke('#6FB7D6', 2.6));
  if (o.rainbow !== false) s += rainbowArc(x + w * 0.2, base - 2, w * 1.3, w * 0.12, 0.85);
  s += puff([[x - w * 0.9, base - 4, 12], [x - w * 0.3, base - 10, 16], [x + w * 0.4, base - 8, 15], [x + w, base - 3, 11]], '#FFFFFF');
  return s;
}

/** Pastel rainbow arc (no gradients), centred on its ground line at (cx, cy). */
export function rainbowArc(cx: number, cy: number, r: number, band: number, opacity = 1): string {
  let s = '';
  ['#FF9FAE', '#FFC59E', '#FFE89A', '#B8EBA6', '#A3D8F7', '#C6B3FF'].forEach((c, i) => {
    const rr = r - band / 2 - i * band;
    if (rr > 0) s += `<path d="M${n(cx - rr)} ${n(cy)}A${n(rr)} ${n(rr)} 0 0 1 ${n(cx + rr)} ${n(cy)}" fill="none" stroke="${c}" stroke-width="${n(band + 0.6)}"/>`;
  });
  return g(s, { opacity: opacity === 1 ? undefined : opacity });
}

/* ------------------------------------------------------------------ lava meets the sea */

/** A soft, drifting steam plume rising from (x, y), `h` tall, leaning `lean` units sideways at the top. */
export function steamPlume(x: number, y: number, h: number, o: { time?: TimeOfDay; lean?: number; w?: number; seed?: number; opacity?: number } = {}): string {
  const night = o.time === 'night';
  const c = night ? '#DCD7F8' : '#FFFFFF';
  const sh = night ? '#A9A2DC' : '#E6DFF6';
  const lean = o.lean ?? 30;
  const w = o.w ?? h * 0.34;
  const r = rng(o.seed ?? 7);
  let s = '';
  const steps = 7;
  for (let i = 0; i < steps; i++) {
    const t = i / (steps - 1);
    const cx = x + lean * t * t;
    const cy = y - h * t;
    const k = 0.35 + t * 0.75;
    const blobs: Array<[number, number, number]> = [
      [cx - w * 0.28 * k, cy + w * 0.06, w * 0.24 * k],
      [cx + w * 0.02 * k, cy - w * 0.1 * k, w * 0.3 * k],
      [cx + w * 0.3 * k, cy + w * 0.04, w * 0.22 * k],
      [cx + (r() - 0.5) * w * 0.2, cy + w * 0.12 * k, w * 0.22 * k],
    ];
    const op = n((o.opacity ?? 0.9) * (1 - t * 0.62));
    s += g(puff(blobs.map(([bx, by, br]) => [bx + 2, by + 4, br] as [number, number, number]), sh) + puff(blobs, c) + ellipse(cx - w * 0.12 * k, cy - w * 0.16 * k, w * 0.1 * k, w * 0.05 * k, '#FFFFFF', { opacity: 0.9 }), { opacity: op });
  }
  return s;
}

/** A billowing steam plume where lava meets the sea, rising from (x, y). `s` ≈ 1 → 110 wide × 170 tall. */
export function oceanSteam(x: number, y: number, s = 1, o: { time?: TimeOfDay; lean?: number } = {}): string {
  return steamPlume(x, y, 160 * s, { time: o.time, lean: (o.lean ?? 18) * s * 1.6, w: 110 * s, seed: Math.round(x + y) });
}

/** The glowing edge where a lava flow meets the sea: a lava delta with steam, centred on (x, y). */
export function lavaDelta(x: number, y: number, s = 1, o: { time?: TimeOfDay; steam?: number; lean?: number } = {}): string {
  let a = softGlow(0, -6, 60, '#FFC48A', 0.8);
  a += path('M-60 -6Q-30 -16 0 -12Q30 -16 60 -6Q30 6 0 4Q-30 6 -60 -6Z', H.crust, stroke(H.lavaLine, 2.6));
  a += path('M-46 -6Q-20 -12 0 -8Q24 -12 44 -6', 'none', stroke(H.lava, 5)) + path('M-40 -6Q-20 -10 0 -7Q20 -10 38 -6', 'none', stroke(H.lavaCore, 2));
  a += path('M-50 6q8 -4 16 0t16 0M14 6q8 -4 16 0t16 0', 'none', { ...stroke('#FFFFFF', 2.6), opacity: 0.85 });
  return place(a, x, y, s) + (o.steam === 0 ? '' : oceanSteam(x + 6 * s, y - 8 * s, s * 0.9 * (o.steam ?? 1), { time: o.time, lean: o.lean }));
}

/* ------------------------------------------------------------------ summit & stars */

/** A rounded red-cinder cone (summit hill) on (x, base), `w` × `h`. */
export function cinderCone(x: number, base: number, w: number, h: number, o: { time?: TimeOfDay; seed?: number } = {}): string {
  const night = o.time === 'night';
  const hw = w / 2;
  const ln = night ? '#4A3A7E' : H.cinderLine;
  const d = `M${n(x - hw)} ${n(base)}C${n(x - hw * 0.6)} ${n(base - h * 0.7)} ${n(x - hw * 0.3)} ${n(base - h)} ${n(x)} ${n(base - h)}C${n(x + hw * 0.3)} ${n(base - h)} ${n(x + hw * 0.6)} ${n(base - h * 0.7)} ${n(x + hw)} ${n(base)}Z`;
  let s = path(d, url(night ? 'hwCinderNight' : 'hwCinder'), stroke(ln, 3.4));
  const r = rng(o.seed ?? 2);
  for (let i = 0; i < 5; i++) {
    const px = x + (r() - 0.5) * w * 0.7;
    const py = base - h * (0.15 + r() * 0.5);
    s += path(`M${n(px - 8)} ${n(py)}q8 -4 16 0`, 'none', { ...stroke(ln, 2), opacity: 0.3 });
  }
  s += shine(x - hw * 0.4, base - h * 0.66, hw * 0.16, h * 0.07, -25, 0.35);
  return s;
}

export interface DomeOpts {
  /** Dome shutter open with a warm glow and a telescope peeking out. */
  open?: boolean;
  /** Building band colour. */
  color?: string;
  /** Lit window glow (night). */
  lit?: boolean;
  /** Dome colour (default silver). */
  dome?: string;
  flip?: boolean;
}

/** Observatory on (x, base): a drum building with a round silver dome and a shutter slit. ≈ 100 wide × 110 tall at s = 1. */
export function observatory(x: number, base: number, s: number, o: DomeOpts = {}): string {
  const c = o.color ?? '#EDEAFB';
  const ln = H.domeLine;
  let a = dshadow(0, 0, 54, 7, 0.2);
  a += rect(-46, -54, 92, 54, 6, c, stroke(ln, 3.4));
  a += rect(-46, -54, 92, 12, 4, darken(c, 0.08), stroke(ln, 3));
  a += path('M-40 -36V-6', 'none', { ...stroke('#FFFFFF', 4), opacity: 0.6 });
  // door + window
  a += path('M10 0V-28Q10 -32 14 -32H26Q30 -32 30 -28V0Z', lighten(c, 0.2), stroke(ln, 2.6));
  a += rect(-28, -34, 18, 14, 4, o.lit ? H.glow : H.glass, stroke(ln, 2.4));
  if (o.lit) a += softGlow(-19, -27, 18, H.glow, 1.2);
  // dome
  a += path('M-50 -52A50 50 0 0 1 50 -52Z', o.dome ?? url('hwDome'), stroke(o.dome ? darken(o.dome, 0.36) : ln, 3.6));
  if (o.open) {
    a += softGlow(0, -84, 40, H.glow, 1.2);
    a += path('M-17 -98Q0 -103 17 -98L17 -54H-17Z', '#FFD98A', stroke(ln, 2.8));
    a += path('M-11 -94V-58M11 -94V-58', 'none', { ...stroke('#FFFFFF', 3), opacity: 0.6 });
    a += g(rect(-12, -14, 62, 22, 8, '#B9A6F2', stroke('#6E5FA8', 3)) + rect(40, -18, 16, 30, 6, '#D9CCFF', stroke('#6E5FA8', 3)) + ellipse(56, -3, 3.5, 11, H.glass, stroke('#6E5FA8', 2.2)), { transform: 'translate(-4 -80) rotate(-34)' });
  } else {
    a += path('M-8 -101Q0 -102 8 -101L8 -54H-8Z', darken(o.dome ?? c, 0.12), stroke(ln, 2.6));
  }
  a += path('M-40 -60A42 42 0 0 1 -20 -92', 'none', { ...stroke('#FFFFFF', 5), opacity: 0.7 });
  return place(a, x, base, s, !!o.flip);
}

/** Stargazing telescope on a tripod standing on (x, base). ≈ 110 wide × 120 tall at s = 1. */
export function telescope(x: number, base: number, s: number, o: { color?: string; angle?: number; flip?: boolean } = {}): string {
  const color = o.color ?? '#B9A6F2';
  const ln = darken(color, 0.4);
  let a = dshadow(0, 0, 40, 6, 0.2);
  a += path('M0 -64L-30 0M0 -64L30 0M0 -64L5 0', 'none', stroke(H.metalLine, 5)) + path('M0 -64L-30 0M0 -64L30 0', 'none', stroke(H.metal, 2));
  const tube = rect(-44, -12, 90, 24, 10, color, stroke(ln, 3.4)) + rect(34, -15, 22, 30, 7, lighten(color, 0.3), stroke(ln, 3.4)) + rect(-56, -8, 14, 16, 5, darken(color, 0.15), stroke(ln, 3)) + ellipse(56, 0, 4, 12, H.glass, stroke(ln, 2.4)) + path('M-30 -6H24', 'none', { ...stroke('#FFFFFF', 3), opacity: 0.5 }) + circle(-10, 0, 3, '#FFE07A');
  a += g(tube, { transform: `translate(0 -68) rotate(${n(-(o.angle ?? 30))})` });
  a += circle(0, -66, 6, H.metal, stroke(H.metalLine, 2.6));
  return place(a, x, base, s, !!o.flip);
}

/* ------------------------------------------------------------------ beach things */

export type BoardPattern = 'stripe' | 'dots' | 'flower' | 'plain';

/** Surfboard standing upright in the sand at (x, base), tilted `rot` degrees. ≈ 44 wide × 160 tall at s = 1. */
export function surfboard(x: number, base: number, s: number, o: { color?: string; trim?: string; pattern?: BoardPattern; rot?: number } = {}): string {
  const c = o.color ?? H.brights[0];
  const ln = darken(c, 0.38);
  const trim = o.trim ?? '#FFFFFF';
  const pat = o.pattern ?? 'stripe';
  let a = '';
  const d = 'M0 -160C18 -150 23 -110 22 -60C21 -24 14 -4 0 0C-14 -4 -21 -24 -22 -60C-23 -110 -18 -150 0 -160Z';
  a += path(d, c, stroke(ln, 3.4));
  if (pat === 'stripe') a += path('M-21 -92Q0 -84 21 -92V-74Q0 -66 -21 -74Z', trim, stroke(ln, 2)) + path('M0 -150V-8', 'none', { ...stroke(trim, 2.6), opacity: 0.9 });
  else if (pat === 'dots') for (const [dx, dy, r] of [[0, -128, 5], [-9, -100, 4.5], [9, -86, 4.5], [0, -60, 5], [-8, -34, 4], [8, -20, 3.5]] as const) a += circle(dx, dy, r, trim, stroke(ln, 1.4));
  else if (pat === 'flower') a += hibiscus(0, -92, 12, trim === '#FFFFFF' ? '#FFE07A' : trim) + path('M0 -150V-112M0 -72V-10', 'none', { ...stroke('#FFFFFF', 2.4), opacity: 0.8 });
  a += path('M-12 -140C-17 -120 -18 -90 -17 -60', 'none', { ...stroke('#FFFFFF', 3.4), opacity: 0.5 });
  return dshadow(x, base, 24 * s, 4 * s, 0.18) + place(a, x, base, s, false, o.rot ?? 0);
}

/** Outrigger canoe floating with its waterline centre at (x, y), bow to the right (flip = left). ≈ 230 wide at s = 1. */
export function outrigger(x: number, y: number, s: number, o: { color?: string; trim?: string; flip?: boolean; rider?: string; paddle?: boolean } = {}): string {
  const c = o.color ?? H.brights[1];
  const ln = darken(c, 0.38);
  const trim = o.trim ?? '#FFFFFF';
  let a = ellipse(0, 4, 118, 7, '#FFFFFF', { opacity: 0.55 });
  // float (ama) behind, joined by two booms
  a += path('M-70 -18Q-20 -24 40 -18Q46 -14 40 -10Q-20 -6 -70 -10Q-76 -14 -70 -18Z', lighten(c, 0.35), stroke(ln, 2.6));
  for (const bx of [-30, 20]) a += path(`M${bx} -16L${bx + 4} -40L${bx + 8} -6`, 'none', stroke(H.woodLine, 6)) + path(`M${bx} -16L${bx + 4} -40L${bx + 8} -6`, 'none', stroke(H.wood, 2.6));
  if (o.rider) a += o.rider;
  // hull
  a += path('M-112 -14Q-60 -4 0 -4Q60 -4 112 -18Q110 0 94 8Q0 18 -94 8Q-108 2 -112 -14Z', c, stroke(ln, 3.4));
  a += path('M-104 -8Q0 2 106 -10', 'none', stroke(trim, 4));
  a += path('M-90 2Q0 12 90 2', 'none', { ...stroke('#FFFFFF', 2.4), opacity: 0.4 });
  if (o.paddle) a += path('M60 -44L80 6', 'none', stroke(H.woodLine, 5)) + path('M60 -44L80 6', 'none', stroke(H.wood, 2.4)) + ellipse(82, 8, 6, 12, H.wood, { ...stroke(H.woodLine, 2.4), transform: 'rotate(-22 82 8)' });
  a += path('M-112 4q8 -4 16 0M96 2q8 -4 16 0', 'none', { ...stroke('#FFFFFF', 2.6), opacity: 0.9 });
  return place(a, x, y, s, !!o.flip);
}

/** A beach kite centred on (x, y): a two-tone 'diamond' or a puffy 'star', with a bow tail. ≈ 60 × 84 at s = 1. */
export function kite(x: number, y: number, s: number, o: { shape?: 'diamond' | 'star'; color?: string; second?: string; tail?: string } = {}): string {
  const c = o.color ?? H.brights[0];
  const c2 = o.second ?? H.brights[1];
  const ln = darken(c, 0.4);
  const tail = o.tail ?? H.brights[2];
  let a = path('M0 38Q-12 56 4 70T0 104', 'none', stroke(ln, 2));
  for (const [bx, by] of [
    [-2, 56],
    [5, 78],
    [-1, 98],
  ] as const)
    a += path(`M${bx - 8} ${by - 5}L${bx + 8} ${by + 5}L${bx + 8} ${by - 5}L${bx - 8} ${by + 5}Z`, tail, { ...stroke(darken(tail, 0.4), 1.8), 'stroke-linejoin': 'round' });
  if (o.shape === 'star') {
    a += star(0, 0, 40, c, { inner: 0.52, outline: ln, width: 3.4 });
    a += star(0, 2, 18, c2, { inner: 0.52, outline: ln, width: 2.2 });
    a += path('M-14 -16L-6 -28', 'none', { ...stroke('#FFFFFF', 3.4), opacity: 0.6 });
  } else {
    a += path('M0 -42L30 -2L0 40L-30 -2Z', c, stroke(ln, 3.4));
    a += path('M0 -42L30 -2L0 -2Z', c2) + path('M0 -2L-30 -2L0 40Z', c2);
    a += path('M0 -42L30 -2L0 40L-30 -2Z', 'none', stroke(ln, 3.4)) + path('M0 -42V40M-30 -2H30', 'none', { ...stroke(ln, 2), opacity: 0.6 });
    a += path('M-6 -30L-18 -12', 'none', { ...stroke('#FFFFFF', 3.4), opacity: 0.6 });
  }
  return place(a, x, y, s);
}

/** Woven lauhala mat lying on the ground, centred on (x, y), `w` wide (seen at an angle). */
export function wovenMat(x: number, y: number, w: number, o: { color?: string; border?: string } = {}): string {
  const c = o.color ?? H.weave;
  const ln = darken(c, 0.38);
  const hw = w / 2;
  const hh = w * 0.18;
  const d = `M${n(x - hw + 14)} ${n(y - hh)}H${n(x + hw - 14)}L${n(x + hw)} ${n(y + hh)}H${n(x - hw)}Z`;
  let s = dshadow(x, y + hh, hw, 6, 0.16) + path(d, c, stroke(ln, 3));
  for (let i = 1; i < 6; i++) {
    const t = i / 6;
    s += path(`M${n(x - hw + 14 * (1 - t))} ${n(y - hh + hh * 2 * t)}H${n(x + hw - 14 * (1 - t))}`, 'none', { ...stroke(ln, 1.6), opacity: 0.3 });
  }
  for (let i = 1; i < 10; i++) {
    const t = i / 10;
    s += path(`M${n(x - hw + 14 + (w - 28) * t)} ${n(y - hh)}L${n(x - hw + w * t)} ${n(y + hh)}`, 'none', { ...stroke(ln, 1.6), opacity: 0.3 });
  }
  if (o.border) s += path(`M${n(x - hw + 3)} ${n(y + hh - 5)}H${n(x + hw - 3)}`, 'none', stroke(o.border, 4));
  return s;
}

/** Flower garland strung from (x0, y0) to (x1, y1) with `sag`: one blossom per colour. */
export function flowerGarland(x0: number, y0: number, x1: number, y1: number, sag: number, colors: string[], r = 10): string {
  const cx = (x0 + x1) / 2;
  const cy = (y0 + y1) / 2 + sag * 2;
  let s = path(`M${n(x0)} ${n(y0)}Q${n(cx)} ${n(cy)} ${n(x1)} ${n(y1)}`, 'none', stroke(H.leafLine, 2.4));
  colors.forEach((c, i) => {
    const t = (i + 0.5) / colors.length;
    const [px, py] = quadAt([x0, y0], [cx, cy], [x1, y1], t);
    s += ellipse(px - r * 0.8, py + r * 0.3, r * 0.6, r * 0.3, H.leaf, { ...stroke(H.leafLine, 1.6), transform: `rotate(-30 ${n(px - r * 0.8)} ${n(py + r * 0.3)})` });
    s += plumeria(px, py + r * 0.4, r, c, c === '#FFFFFF' ? '#FFE07A' : lighten(c, 0.55));
  });
  return g(s);
}

/** Point on a garland string at t (0–1): t = (i + 0.5) / count for blossom i. */
export function garlandPoint(x0: number, y0: number, x1: number, y1: number, sag: number, t: number): [number, number] {
  return quadAt([x0, y0], [(x0 + x1) / 2, (y0 + y1) / 2 + sag * 2], [x1, y1], t);
}

/** Paper lantern hanging from (x, y) (string up), body centred below. ≈ 30 × 40 at s = 1. */
export function paperLantern(x: number, y: number, s: number, color: string = H.brights[1], o: { lit?: boolean } = {}): string {
  const ln = darken(color, 0.36);
  let a = '';
  if (o.lit !== false) a += softGlow(0, 22, 30, lighten(color, 0.5), 1.1);
  a += path('M0 0V6', 'none', stroke(ln, 2));
  a += ellipse(0, 22, 15, 17, o.lit === false ? color : lighten(color, 0.25), stroke(ln, 2.6));
  a += path('M-8 9Q-12 22 -8 35M0 5V39M8 9Q12 22 8 35', 'none', { ...stroke(ln, 1.6), opacity: 0.45 });
  a += rect(-7, 4, 14, 5, 2, ln) + rect(-6, 37, 12, 4, 2, ln);
  a += ellipse(-6, 16, 3, 6, '#FFFFFF', { opacity: 0.55 });
  return place(a, x, y, s);
}

/* ------------------------------------------------------------------ food & crafts */

/** Rainbow shave ice in a paper cup on (x, base): three flavour bands top to bottom. ≈ 44 × 70 at s = 1. */
export function shaveIce(x: number, base: number, s: number, o: { flavours?: string[]; cup?: string; scoop?: boolean } = {}): string {
  const fl = o.flavours ?? ['#FF8FB1', '#FFE07A', '#8FD3FF'];
  const cup = o.cup ?? '#FFFFFF';
  const ln = darken(cup === '#FFFFFF' ? '#D9D2F0' : cup, 0.36);
  let a = '';
  // the snowy dome in three bands
  a += path('M-24 -36C-26 -60 -12 -72 0 -72C12 -72 26 -60 24 -36Z', fl[0], stroke(darken(fl[0], 0.3), 2.6));
  a += path('M-25 -36C-25 -46 -22 -52 -18 -56Q0 -46 18 -56C22 -52 25 -46 25 -36Z', fl[1]);
  a += path('M-25 -36C-25 -40 -24 -42 -23 -44Q0 -36 23 -44C24 -42 25 -40 25 -36Z', fl[2]);
  a += path('M-24 -36C-26 -60 -12 -72 0 -72C12 -72 26 -60 24 -36', 'none', stroke(darken(fl[0], 0.3), 2.6));
  a += circle(-10, -62, 3, '#FFFFFF', { opacity: 0.7 }) + circle(4, -66, 2, '#FFFFFF', { opacity: 0.7 }) + circle(12, -52, 2.2, '#FFFFFF', { opacity: 0.6 });
  if (o.scoop) a += circle(0, -74, 7, '#FFF6E8', stroke('#D9C6B0', 2));
  // cup
  a += path('M-26 -38L-18 0H18L26 -38Z', cup, stroke(ln, 3));
  a += path('M-21 -24H21M-19 -12H19', 'none', { ...stroke(H.brights[2], 3), opacity: 0.7 });
  a += path('M14 -40L22 -82', 'none', stroke('#FF9FB1', 3)) + circle(22, -84, 3, '#FF9FB1');
  return place(a, x, base, s);
}

/** Pineapple standing on (x, base). ≈ 44 × 90 at s = 1. */
export function pineapple(x: number, base: number, s: number, o: { color?: string; leaf?: string } = {}): string {
  const c = o.color ?? '#FFD66B';
  const ln = darken(c, 0.42);
  const lf = o.leaf ?? '#7ED69B';
  const ll = darken(lf, 0.4);
  let a = dshadow(0, 0, 22, 4, 0.18);
  for (const [ang, len] of [[-120, 30], [-60, 30], [-100, 38], [-80, 38], [-90, 44]] as const) {
    const [ex, ey] = polar(0, -54, len, ang);
    a += path(`M-4 -54Q${n((ex - 4) / 2 - 3)} ${n((ey - 54) / 2)} ${n(ex)} ${n(ey)}Q${n((ex + 4) / 2 + 3)} ${n((ey - 54) / 2)} 4 -54Z`, lf, stroke(ll, 2.4));
  }
  a += ellipse(0, -28, 20, 28, c, stroke(ln, 3));
  a += path('M-16 -44L4 -6M-18 -26L-2 -4M-8 -54L14 -16M4 -54L18 -32M16 -44L-4 -6M18 -26L2 -4M8 -54L-14 -16M-4 -54L-18 -32', 'none', { ...stroke(ln, 1.6), opacity: 0.5 });
  a += shine(-8, -42, 5, 9, -10, 0.45);
  return place(a, x, base, s);
}

/** A coconut drink with a straw and a paper flower on (x, base). ≈ 44 × 60 at s = 1. */
export function coconutDrink(x: number, base: number, s: number, o: { straw?: string; flower?: string } = {}): string {
  let a = dshadow(0, 0, 22, 4, 0.18);
  a += path('M6 -30L20 -62', 'none', stroke(darken(o.straw ?? H.brights[2], 0.3), 4)) + path('M6 -30L20 -62', 'none', stroke(o.straw ?? H.brights[2], 2));
  a += circle(0, -20, 20, '#B98A62', stroke(H.woodLine, 3));
  a += ellipse(0, -32, 15, 5, '#FFF6E8', stroke(H.woodLine, 2.2));
  a += path('M-12 -14q4 4 8 0M2 -8q4 4 8 0', 'none', { ...stroke(H.woodLine, 1.6), opacity: 0.5 });
  a += hibiscus(-12, -34, 6, o.flower ?? H.flowers[0]);
  a += shine(-8, -20, 4, 7, -10, 0.35);
  return place(a, x, base, s);
}

/** A mug of cocoa on (x, base) with steam and marshmallows. ≈ 44 × 50 at s = 1. */
export function cocoaMug(x: number, base: number, s: number, color: string = H.brights[0], o: { steam?: boolean; marsh?: number } = {}): string {
  const ln = darken(color, 0.36);
  let a = '';
  if (o.steam !== false) a += path('M-6 -38q-6 -8 0 -14t0 -14M6 -38q-6 -8 0 -14t0 -14', 'none', { ...stroke('#FFFFFF', 3), opacity: 0.9 });
  a += path('M14 -26q12 0 12 9t-12 9', 'none', stroke(ln, 7)) + path('M14 -26q12 0 12 9t-12 9', 'none', stroke(color, 3));
  a += path('M-16 -32H16V-6Q16 2 8 2H-8Q-16 2 -16 -6Z', color, stroke(ln, 3));
  a += ellipse(0, -32, 16, 4.5, H.cocoa, stroke(ln, 2.4));
  for (let i = 0; i < Math.max(0, Math.min(3, o.marsh ?? 2)); i++) a += rect(-10 + i * 7, -37, 7, 6, 2, '#FFFFFF', stroke('#E6D8EC', 1.4));
  a += shine(-9, -20, 3, 6, 0, 0.5);
  return place(a, x, base, s);
}

/** A round cocoa pot on (x, base) with steam. ≈ 60 × 70 at s = 1. */
export function cocoaPot(x: number, base: number, s: number, color: string = '#B9A6F2'): string {
  const ln = darken(color, 0.38);
  let a = path('M-4 -66q-6 -8 0 -14t0 -14M10 -66q-6 -8 0 -14t0 -14', 'none', { ...stroke('#FFFFFF', 3), opacity: 0.9 });
  a += path('M22 -30Q40 -34 42 -48', 'none', stroke(ln, 7)) + path('M22 -30Q40 -34 42 -48', 'none', stroke(color, 3.5));
  a += path('M-26 0V-38Q-26 -52 0 -52Q26 -52 26 -38V0Z', color, stroke(ln, 3.2));
  a += path('M-22 -30H22', 'none', stroke(lighten(color, 0.5), 4));
  a += ellipse(0, -52, 18, 5, darken(color, 0.12), stroke(ln, 2.6)) + circle(0, -58, 5, H.brights[1], stroke(darken(H.brights[1], 0.3), 2));
  a += path('M-26 -24Q-40 -24 -38 -40', 'none', stroke(ln, 3.2));
  a += shine(-12, -40, 4, 8, 10, 0.55);
  return place(a, x, base, s);
}

/** Ukulele centred on its body at (x, y), rotated `rot` degrees (0 = neck up). ≈ 40 × 110 at s = 1. */
export function ukulele(x: number, y: number, s: number, o: { color?: string; rot?: number } = {}): string {
  const c = o.color ?? '#F2B98A';
  const ln = darken(c, 0.42);
  let a = rect(-5, -78, 10, 56, 3, '#B98563', stroke(ln, 2.6));
  a += path('M-7 -96H7L6 -78H-6Z', '#B98563', stroke(ln, 2.6)) + circle(-9, -90, 2.4, '#FFFFFF', stroke(ln, 1.4)) + circle(9, -90, 2.4, '#FFFFFF', stroke(ln, 1.4)) + circle(-9, -83, 2.4, '#FFFFFF', stroke(ln, 1.4)) + circle(9, -83, 2.4, '#FFFFFF', stroke(ln, 1.4));
  a += path('M0 -26C-14 -28 -20 -16 -14 -8C-24 -2 -24 18 -10 22Q0 26 10 22C24 18 24 -2 14 -8C20 -16 14 -28 0 -26Z', c, stroke(ln, 3));
  a += circle(0, -6, 6, darken(c, 0.5)) + rect(-9, 10, 18, 4, 2, darken(c, 0.35));
  a += path('M-3 -76V12M-1 -76V12M1 -76V12M3 -76V12', 'none', { ...stroke('#FFFFFF', 0.9), opacity: 0.9 });
  a += shine(-10, -12, 3, 6, 15, 0.5);
  return place(a, x, y, s, false, o.rot ?? 0);
}

/** A woven basket on (x, base), optionally filled (markup in local coords, drawn behind the front rim). ≈ 70 × 44 at s = 1. */
export function wovenBasket(x: number, base: number, s: number, o: { color?: string; fill?: string } = {}): string {
  const c = o.color ?? H.weave;
  const ln = darken(c, 0.4);
  let a = dshadow(0, 0, 36, 5, 0.18);
  a += path('M-34 -34Q-36 -70 0 -70Q36 -70 34 -34', 'none', stroke(ln, 6)) + path('M-34 -34Q-36 -70 0 -70Q36 -70 34 -34', 'none', stroke(c, 2.6));
  if (o.fill) a += o.fill;
  a += path('M-36 -36L-28 0H28L36 -36Z', c, stroke(ln, 3));
  a += path('M-33 -24H33M-30 -12H30', 'none', { ...stroke(ln, 1.6), opacity: 0.45 });
  for (let i = 0; i < 7; i++) a += path(`M${-27 + i * 9} -34L${-24 + i * 8} -2`, 'none', { ...stroke(ln, 1.4), opacity: 0.35 });
  a += rect(-38, -40, 76, 8, 4, lighten(c, 0.2), stroke(ln, 2.6));
  return place(a, x, base, s);
}

/** A little seashell glint and pebbles strewn on the sand inside a box. */
export function beachBits(seed: number, count: number, box: { x: number; y: number; w: number; h: number }): string {
  const r = rng(seed + 9);
  return scatter(seed, count, box, 26)
    .map(([x, y], i) => {
      if (i % 3 === 0) return path(`M${n(x - 6)} ${n(y)}Q${n(x)} ${n(y - 10)} ${n(x + 6)} ${n(y)}Z`, ['#FFD3E0', '#FFF1C8', '#E6DCFF'][i % 3], stroke('#C99AAE', 1.6));
      return ellipse(x, y, 4 + r() * 3, 2.6 + r() * 1.6, i % 2 ? '#8E84B2' : '#B3A8D2', stroke(H.sandLine, 1.4));
    })
    .join('');
}

/** Puffy two-tone island cloud centred on (x, y), ≈ 130 wide at s = 1. */
export function islandCloud(x: number, y: number, s = 1, o: { time?: TimeOfDay; opacity?: number } = {}): string {
  const night = o.time === 'night';
  const sunset = o.time === 'sunset';
  const fill = night ? '#8E86CC' : sunset ? '#FFE6EE' : '#FFFFFF';
  const shade = night ? '#6E66B0' : sunset ? '#F2B9CF' : '#DDE6FA';
  const blobs: Array<[number, number, number]> = [
    [-46, 6, 20],
    [-18, -10, 28],
    [16, -6, 24],
    [44, 6, 18],
    [0, 8, 22],
  ];
  const sb = blobs.map(([bx, by, br]) => [bx * s + x, by * s + y + 5 * s, br * s] as [number, number, number]);
  const fb = blobs.map(([bx, by, br]) => [bx * s + x, by * s + y, br * s] as [number, number, number]);
  return g(puff(sb, shade) + puff(fb, fill) + ellipse(x - 20 * s, y - 20 * s, 10 * s, 5 * s, '#FFFFFF', { opacity: 0.8, transform: `rotate(-20 ${n(x - 20 * s)} ${n(y - 20 * s)})` }), { opacity: o.opacity });
}

const P_INK = '#3D2C52';

/** Flying nēnē goose (adult, side view facing right; flip = left), centred on its body. ≈ 90 wide at s = 1. */
export function flyingGoose(x: number, y: number, s: number, o: { flip?: boolean; wingsUp?: boolean; mood?: Mood } = {}): string {
  const body = '#D4C2BC';
  const ln = '#7E6A80';
  const cap = '#6F6388';
  const up = o.wingsUp !== false;
  let a = '';
  const far = up ? 'M-8 -6C-12 -26 -22 -44 -40 -54C-38 -46 -42 -40 -36 -36C-40 -30 -36 -24 -30 -24C-30 -16 -22 -8 -16 -4Z' : 'M-8 -2C-14 14 -24 28 -42 34C-36 26 -38 22 -34 18C-36 12 -30 8 -26 8C-24 2 -18 -2 -14 -4Z';
  a += path(far, darken(body, 0.14), stroke(ln, 2.6));
  a += path('M-30 2Q-42 -2 -44 6Q-36 8 -30 6Z', darken(body, 0.1), stroke(ln, 2.2));
  a += ellipse(-4, 0, 28, 13, body, stroke(ln, 3));
  a += ellipse(-2, 4, 18, 6, '#FFF4EA');
  a += path('M18 -6Q30 -10 34 -20', 'none', stroke(ln, 9)) + path('M18 -6Q30 -10 34 -20', 'none', stroke('#FFF1D6', 5));
  a += path('M23 -9L30 -13M25 -5L32 -9', 'none', { ...stroke('#C9A994', 1.6) });
  a += circle(38, -24, 9, cap, stroke(darken(cap, 0.3), 2.4)) + ellipse(39, -21, 5.5, 4.2, '#FFDDA2');
  a += circle(40.5, -26, 1.9, P_INK) + circle(41.2, -26.8, 0.8, '#FFFFFF') + path('M46 -25Q52 -24 53 -21Q50 -19 46 -20Z', '#55496E', stroke('#55496E', 1.2));
  const near = up ? 'M-2 -8C2 -30 10 -50 30 -62C26 -52 30 -46 24 -40C28 -34 24 -28 18 -28C18 -18 10 -10 6 -6Z' : 'M-2 -2C-6 16 -12 30 -30 42C-24 32 -26 28 -22 24C-24 18 -18 14 -14 14C-12 6 -6 2 2 -2Z';
  a += path(near, body, stroke(ln, 2.8)) + path(up ? 'M4 -16Q10 -32 22 -48' : 'M0 4Q-4 18 -16 30', 'none', { ...stroke('#FFF3E8', 2.2), opacity: 0.9 });
  return place(a, x, y, s, !!o.flip);
}

/** Night-time glow pool for any light source. */
export const lavaGlow = (x: number, y: number, r: number, opacity = 1): string => circle(x, y, r, url('hwLavaGlow'), { opacity: opacity === 1 ? undefined : opacity });

