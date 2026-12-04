/**
 * Machu Picchu — mountain city scenery & props.
 *
 * The stone city high on a green mountain saddle in the Andes, drawn cute and pastel: grassy
 * terraces held up by fitted stone walls, little stone houses with steep thatched roofs and
 * trapezoid doorways, stairways, the tall pointed peak behind the city, snowy far ranges and
 * puffy clouds swirling in the valleys below. Plus the things of a mountain market and festival:
 * woven blankets with bright geometric bands, balls of yarn and a frame loom, baskets of corn and
 * potatoes, pan pipes, a drum and a little ten-string guitar, lupines and wild flowers.
 *
 * Same rules as every Little Wonder world: soft pastels, plum-tinted outlines (`darken()` of the
 * fill colour), light from the upper left, every function returns SVG markup drawn around an
 * anchor (usually the ground contact point) and every bit a level may want to change is a
 * parameter. Include `picchuDefs()` once per picture (sticker, badge, cover or level); it already
 * contains the Rainforest Canopy gradients the borrowed props and the visiting cast rely on.
 */
import { P, circle, darken, defs, ellipse, g, lighten, linear, n, path, radial, rainbow, range, rect, rng, shine, sparkle, star, stroke, url } from '../../art/kit.ts';
import { blossom, bunting, buntingPoints, grassTuft, jungleDefs, leaflet, moon, place, sagPoint, smooth, softGlow, stars, sun } from '../rainforest-canopy/props.ts';

export { P, blossom, bunting, buntingPoints, grassTuft, leaflet, moon, place, rainbow, sagPoint, smooth, softGlow, sparkle, stars, sun };

type Pt = [number, number];
const pt = (x: number, y: number): string => `${n(x)} ${n(y)}`;

/* ------------------------------------------------------------------ palette */

/** Mountain-city tones: granite, thatch, terrace greens, wool and bright weaving colours. */
export const MC = {
  stone: '#EFE6DA',
  stoneDeep: '#D6C8B9',
  stoneLine: '#93838F',
  thatch: '#F3CD8A',
  thatchDeep: '#DDA95E',
  thatchLine: '#A8773F',
  wood: '#E6BB8E',
  woodDeep: '#C08A5E',
  woodLine: '#8A5B3E',
  rope: '#F0D6A6',
  ropeLine: '#B08A5A',
  grass: '#B5E79F',
  grassDeep: '#86D08E',
  grassLine: '#4E9E70',
  moss: '#A8E39A',
  wool: '#FFF6E8',
  woolShade: '#F2E2CC',
  woolLine: '#B59882',
  caramel: '#EBC59C',
  cocoa: '#C99B7A',
  corn: '#FFD96B',
  cornDeep: '#E9B23E',
  cornWhite: '#FFF1C9',
  cornPurple: '#B48ADB',
  husk: '#D8EBA2',
  potatoGold: '#F2CF8C',
  potatoPurple: '#B79AE0',
  potatoRed: '#EFA08E',
  doorway: '#7E6676',
  glow: '#FFF1B0',
  pink: '#FF8FB4',
  coral: '#FF9E8E',
  orange: '#FFB45C',
  lemon: '#FFE27A',
  mint: '#7EDDB0',
  teal: '#6FD3CC',
  blue: '#8CC8FF',
  lilac: '#BFA2FF',
  /** Bright weaving colours that stay distinct from each other at a glance. */
  weaves: ['#FF7FA8', '#FFB347', '#FFE066', '#6FD6A4', '#7FC4FF', '#B28BFF'] as string[],
  /** Flower colours for the mountain meadows (lupines, little daisies). */
  flowers: ['#FF9FC8', '#C9A8FF', '#FFE27A', '#8CC8FF', '#FFB07A'] as string[],
} as const;

/** Time of day for backgrounds. */
export type Time = 'day' | 'sunset' | 'dawn' | 'night';

/** Colours of every background layer per time of day. */
export const TONES: Record<
  Time,
  {
    far: string;
    snow: string;
    peak: string;
    peakShade: string;
    peakLight: string;
    peakLine: string;
    rock: string;
    cloud: string;
    cloudShade: string;
    grass: string;
    grassDeep: string;
    grassLine: string;
    wall: string;
    wallLine: string;
    tuft: string;
  }
> = {
  day: {
    far: '#A9C3EC',
    snow: '#FFFFFF',
    peak: '#8FD7A1',
    peakShade: '#6FC18E',
    peakLight: '#C2EEC4',
    peakLine: '#3F8A69',
    rock: '#DCD6EA',
    cloud: '#FFFFFF',
    cloudShade: '#DCE5FA',
    grass: '#B6E8A0',
    grassDeep: '#88D18F',
    grassLine: '#4E9E70',
    wall: '#EFE6DA',
    wallLine: '#93838F',
    tuft: '#6DC184',
  },
  sunset: {
    far: '#DDB9D4',
    snow: '#FFF4EA',
    peak: '#A8D69A',
    peakShade: '#85BE8C',
    peakLight: '#EAF0B4',
    peakLine: '#4C8A66',
    rock: '#EBD3D6',
    cloud: '#FFF7EC',
    cloudShade: '#F4D8C6',
    grass: '#C4E69C',
    grassDeep: '#9BD08A',
    grassLine: '#5E9A68',
    wall: '#F4E4D2',
    wallLine: '#9E8A88',
    tuft: '#86BF7E',
  },
  dawn: {
    far: '#C2A8E2',
    snow: '#FFEAF2',
    peak: '#9FD0AE',
    peakShade: '#86AEB8',
    peakLight: '#FFD3DE',
    peakLine: '#4F6F86',
    rock: '#F0D6E4',
    cloud: '#FFF2F6',
    cloudShade: '#F1C8DB',
    grass: '#B9E4A6',
    grassDeep: '#8ECB98',
    grassLine: '#5A9278',
    wall: '#F5E6E0',
    wallLine: '#9E8796',
    tuft: '#7DBE8C',
  },
  night: {
    far: '#5D6FAF',
    snow: '#CBD5F3',
    peak: '#5470A8',
    peakShade: '#46609A',
    peakLight: '#6E89C0',
    peakLine: '#2E3D74',
    rock: '#7C8CC2',
    cloud: '#93A3D4',
    cloudShade: '#7183BA',
    grass: '#6383B6',
    grassDeep: '#5472A8',
    grassLine: '#34497F',
    wall: '#9099C8',
    wallLine: '#4A5288',
    tuft: '#5874AC',
  },
};

/* ------------------------------------------------------------------ gradients */

/**
 * Machu Picchu gradients (ids prefixed `mc`) plus the Rainforest Canopy set (the borrowed sun,
 * moon and the visiting cast use those). Include once per picture.
 */
export function picchuDefs(): string {
  return (
    jungleDefs() +
    linear('mcSky', [
      [0, '#8CD0F6'],
      [0.6, '#CDEEFF'],
      [1, '#F0FAFF'],
    ]) +
    linear('mcSunset', [
      [0, '#A9D2F2'],
      [0.45, '#FCE7C4'],
      [1, '#FFD0A6'],
    ]) +
    linear('mcDawn', [
      [0, '#B4A2EA'],
      [0.42, '#FFB9CF'],
      [0.78, '#FFDDB0'],
      [1, '#FFF1C8'],
    ]) +
    linear('mcNight', [
      [0, '#39448F'],
      [0.6, '#4D62A7'],
      [1, '#7493C0'],
    ]) +
    linear(
      'mcWool',
      [
        [0, '#FFFFFF'],
        [1, '#F6E8D6'],
      ],
      0,
      0,
      1,
      1,
    ) +
    linear('mcWood', [
      [0, '#F2CBA0'],
      [1, '#CC945F'],
    ]) +
    radial('mcSunrise', [
      [0, '#FFFBE0', 0.95],
      [0.35, '#FFE7A8', 0.65],
      [1, '#FFC6B0', 0],
    ]) +
    radial('mcSpot', [
      [0, '#FFFFFF', 0.55],
      [0.6, '#FFFDF4', 0.2],
      [1, '#FFFFFF', 0],
    ])
  );
}

/** Wrap defs for a sticker or badge that uses this world's gradients. */
export const picchuSheet = (): string => defs(picchuDefs());

/* ------------------------------------------------------------------ small helpers */

/** Soft ground shadow (deep mossy teal, never grey). */
export const mshadow = (cx: number, cy: number, rx: number, ry: number, opacity = 0.18): string => ellipse(cx, cy, rx, ry, '#2F6B5E', { opacity });

/** Point on a quadratic curve p0 → p1 with control c. */
function qAt(p0: Pt, c: Pt, p1: Pt, t: number): Pt {
  const u = 1 - t;
  return [u * u * p0[0] + 2 * u * t * c[0] + t * t * p1[0], u * u * p0[1] + 2 * u * t * c[1] + t * t * p1[1]];
}

/** A tiny five-petal flower (two elements) centred on (x, y), petal radius r. */
export function tinyFlower(x: number, y: number, r: number, color: string, center: string = MC.lemon): string {
  let d = '';
  for (let i = 0; i < 5; i++) {
    const a = ((-90 + i * 72) * Math.PI) / 180;
    const px = x + Math.cos(a) * r * 0.9;
    const py = y + Math.sin(a) * r * 0.9;
    const pr = r * 0.62;
    d += `M${pt(px - pr, py)}a${n(pr)} ${n(pr)} 0 1 0 ${n(pr * 2)} 0a${n(pr)} ${n(pr)} 0 1 0 ${n(-pr * 2)} 0`;
  }
  return path(d, color, stroke(darken(color, 0.3), Math.max(1.2, r * 0.18))) + circle(x, y, r * 0.42, center, stroke(darken(center, 0.3), Math.max(1, r * 0.14)));
}

/* ------------------------------------------------------------------ sky */

const SKY: Record<Time, string> = { day: 'mcSky', sunset: 'mcSunset', dawn: 'mcDawn', night: 'mcNight' };

/** Full-picture sky for the time of day (night adds stars; dawn can keep a few fading ones). */
export function picchuSky(o: { w?: number; h?: number; time?: Time; stars?: number; seed?: number } = {}): string {
  const w = o.w ?? 800;
  const h = o.h ?? 600;
  const time = o.time ?? 'day';
  let s = rect(-2, -2, w + 4, h + 4, 0, url(SKY[time]));
  const k = o.stars ?? (time === 'night' ? 28 : 0);
  if (k > 0) s += stars(o.seed ?? 3, k, { x: 10, y: 10, w: w - 20, h: h * (time === 'night' ? 0.42 : 0.22) }, time === 'night' ? '#FFF6C8' : '#FFFFFF');
  return s;
}

/** A soft glow behind a rising or setting sun (no outline), centred on (x, y). */
export function sunriseGlow(x: number, y: number, r: number): string {
  return circle(x, y, r, url('mcSunrise'));
}

/* ------------------------------------------------------------------ mountains */

/**
 * A distant Andes range: pointed peaks with snowy caps (no outlines), from `base` up to ≈ height.
 * Fills down to base + 400.
 */
export function farPeaks(base: number, o: { w?: number; time?: Time; seed?: number; height?: number; peaks?: number; color?: string; snow?: boolean } = {}): string {
  const w = o.w ?? 800;
  const time = o.time ?? 'day';
  const color = o.color ?? TONES[time].far;
  const hh = o.height ?? 150;
  const k = Math.max(2, o.peaks ?? 5);
  const r = rng(o.seed ?? 4);
  const list: Array<[number, number, number]> = [];
  for (let i = -1; i <= k; i++) {
    const cx = ((i + 0.5) / k) * w + (r() - 0.5) * (w / k) * 0.5;
    const ph = hh * (0.55 + r() * 0.45);
    const hw = (w / k) * (0.7 + r() * 0.3);
    list.push([cx, ph, hw]);
  }
  list.sort((a, b) => b[1] - a[1]);
  let s = rect(-20, base - 2, w + 40, 400, 0, color);
  const light = lighten(color, 0.4);
  const snow = TONES[time].snow;
  for (const [cx, ph, hw] of list) {
    const ty = base - ph;
    const L0: Pt = [cx - hw, base + 2];
    const Lc: Pt = [cx - hw * 0.3, base - ph * 0.25];
    const L1: Pt = [cx - 8, ty + 10];
    const R1: Pt = [cx + 8, ty + 10];
    const Rc: Pt = [cx + hw * 0.32, base - ph * 0.28];
    const R0: Pt = [cx + hw, base + 2];
    s += path(`M${pt(...L0)}Q${pt(...Lc)} ${pt(...L1)}Q${pt(cx, ty - 3)} ${pt(...R1)}Q${pt(...Rc)} ${pt(...R0)}Z`, color);
    // the sunny left flank
    s += path(`M${pt(...L1)}Q${pt(cx - hw * 0.12, base - ph * 0.5)} ${pt(cx - hw * 0.28, base + 2)}L${pt(...L0)}Q${pt(...Lc)} ${pt(...L1)}Z`, light, { opacity: 0.45 });
    // snowy cap with a wavy hem
    if (o.snow !== false && ph > hh * 0.7) {
      const a = qAt(L0, Lc, L1, 0.8);
      const b = qAt(R0, Rc, R1, 0.8);
      const yb = (a[1] + b[1]) / 2;
      const dx = (b[0] - a[0]) / 4;
      s += path(`M${pt(...a)}L${pt(...L1)}Q${pt(cx, ty - 3)} ${pt(...R1)}L${pt(...b)}Q${pt(b[0] - dx * 0.5, yb + 9)} ${pt(cx + dx, yb)}Q${pt(cx + dx * 0.4, yb + 10)} ${pt(cx, yb + 2)}Q${pt(cx - dx * 0.6, yb + 10)} ${pt(cx - dx, yb)}Q${pt(a[0] + dx * 0.5, yb + 8)} ${pt(...a)}Z`, snow, { opacity: 0.95 });
    }
  }
  return s;
}

export type PeakKind = 'sugarloaf' | 'broad';

/**
 * The tall pointed peak that rises behind the stone city, on its base centre (x, base).
 * 'sugarloaf' (default) ≈ 350 wide × 300 tall at s = 1, with a little shoulder peak on its right;
 * 'broad' is a wide rounded mountain (≈ 420 × 220) for the other side of the saddle.
 * `stretch` makes it taller without making it wider. `terraces` adds tiny stone steps near the top.
 */
export function peak(x: number, base: number, s: number, o: { kind?: PeakKind; time?: Time; stretch?: number; terraces?: boolean; flip?: boolean; trees?: boolean } = {}): string {
  const T = TONES[o.time ?? 'day'];
  const k = o.stretch ?? 1;
  const Y = (v: number): number => n(v * k);
  let body: string;
  let shade: string;
  let light: string;
  let cliffs: string;
  let top: Pt;
  if ((o.kind ?? 'sugarloaf') === 'sugarloaf') {
    body = `M-150 4C-110 -30 -86 ${Y(-120)} -64 ${Y(-188)}C-52 ${Y(-230)} -36 ${Y(-280)} -10 ${Y(-296)}C10 ${Y(-306)} 34 ${Y(-294)} 40 ${Y(-266)}C48 ${Y(-232)} 56 ${Y(-198)} 70 ${Y(-168)}C78 ${Y(-150)} 92 ${Y(-142)} 104 ${Y(-128)}C116 ${Y(-140)} 132 ${Y(-132)} 138 ${Y(-112)}C146 ${Y(-80)} 168 ${Y(-30)} 204 4Z`;
    shade = `M40 ${Y(-266)}C48 ${Y(-232)} 56 ${Y(-198)} 70 ${Y(-168)}C78 ${Y(-150)} 92 ${Y(-142)} 104 ${Y(-128)}C116 ${Y(-140)} 132 ${Y(-132)} 138 ${Y(-112)}C146 ${Y(-80)} 168 ${Y(-30)} 204 4H64C44 ${Y(-60)} 26 ${Y(-150)} 24 ${Y(-206)}C22 ${Y(-236)} 30 ${Y(-256)} 40 ${Y(-266)}Z`;
    light = `M-10 ${Y(-296)}C-36 ${Y(-280)} -52 ${Y(-230)} -64 ${Y(-188)}C-86 ${Y(-120)} -110 -30 -150 4H-104C-78 ${Y(-50)} -58 ${Y(-140)} -44 ${Y(-200)}C-36 ${Y(-240)} -26 ${Y(-276)} -10 ${Y(-296)}Z`;
    cliffs = `M-26 ${Y(-258)}C-36 ${Y(-236)} -40 ${Y(-214)} -34 ${Y(-196)}C-24 ${Y(-200)} -12 ${Y(-214)} -10 ${Y(-234)}C-12 ${Y(-248)} -18 ${Y(-256)} -26 ${Y(-258)}ZM2 ${Y(-196)}C-6 ${Y(-176)} -4 ${Y(-150)} 6 ${Y(-136)}C16 ${Y(-142)} 24 ${Y(-160)} 22 ${Y(-180)}C18 ${Y(-192)} 10 ${Y(-198)} 2 ${Y(-196)}ZM-60 ${Y(-124)}C-70 ${Y(-102)} -68 ${Y(-82)} -60 ${Y(-68)}C-50 ${Y(-76)} -42 ${Y(-94)} -44 ${Y(-112)}C-48 ${Y(-122)} -54 ${Y(-126)} -60 ${Y(-124)}ZM108 ${Y(-104)}C102 ${Y(-86)} 106 ${Y(-66)} 116 ${Y(-54)}C126 ${Y(-62)} 130 ${Y(-80)} 126 ${Y(-94)}C120 ${Y(-104)} 114 ${Y(-106)} 108 ${Y(-104)}Z`;
    top = [4, -300 * k];
  } else {
    body = `M-210 4C-170 -30 -140 ${Y(-120)} -96 ${Y(-176)}C-70 ${Y(-210)} -30 ${Y(-224)} 6 ${Y(-218)}C44 ${Y(-212)} 70 ${Y(-188)} 96 ${Y(-150)}C130 ${Y(-100)} 170 ${Y(-30)} 214 4Z`;
    shade = `M6 ${Y(-218)}C44 ${Y(-212)} 70 ${Y(-188)} 96 ${Y(-150)}C130 ${Y(-100)} 170 ${Y(-30)} 214 4H80C66 ${Y(-60)} 46 ${Y(-140)} 28 ${Y(-180)}C20 ${Y(-198)} 12 ${Y(-210)} 6 ${Y(-218)}Z`;
    light = `M-96 ${Y(-176)}C-140 ${Y(-120)} -170 -30 -210 4H-160C-130 ${Y(-50)} -110 ${Y(-120)} -80 ${Y(-170)}Z`;
    cliffs = `M-40 ${Y(-180)}C-46 ${Y(-156)} -44 ${Y(-136)} -36 ${Y(-120)}C-30 ${Y(-140)} -30 ${Y(-162)} -34 ${Y(-180)}ZM56 ${Y(-140)}C52 ${Y(-118)} 56 ${Y(-96)} 64 ${Y(-82)}C68 ${Y(-102)} 66 ${Y(-124)} 62 ${Y(-140)}Z`;
    top = [6, -220 * k];
  }
  let a = path(body, T.peak);
  a += path(shade, T.peakShade, { opacity: 0.9 });
  a += path(light, T.peakLight, { opacity: 0.6 });
  a += path(cliffs, T.rock, { ...stroke(darken(T.rock, 0.16), 2), opacity: 0.7 });
  if (o.trees !== false) {
    // tufts of cloud-forest trees clinging to the slopes
    const r = rng(7);
    let d = '';
    const tc = darken(T.peak, 0.12);
    for (let i = 0; i < 9; i++) {
      const tx = -110 + r() * 260;
      const ty = (-40 - r() * 170) * k;
      if (Math.abs(tx - top[0]) > 120 + ty / k / 2.4) continue;
      const tr = 7 + r() * 5;
      d += `M${pt(tx - tr, ty)}a${n(tr)} ${n(tr)} 0 1 0 ${n(tr * 2)} 0a${n(tr)} ${n(tr)} 0 1 0 ${n(-tr * 2)} 0M${pt(tx + tr * 0.3, ty + 4)}a${n(tr * 0.8)} ${n(tr * 0.8)} 0 1 0 ${n(tr * 1.6)} 0a${n(tr * 0.8)} ${n(tr * 0.8)} 0 1 0 ${n(-tr * 1.6)} 0`;
    }
    a += path(d, tc, { opacity: 0.75 });
  }
  if (o.terraces) {
    const [tx, ty] = top;
    a += path(`M${pt(tx - 18, ty + 18)}h30M${pt(tx - 24, ty + 30)}h40M${pt(tx - 28, ty + 42)}h44`, 'none', stroke(T.wall, 4)) + path(`M${pt(tx - 18, ty + 21)}h30M${pt(tx - 24, ty + 33)}h40M${pt(tx - 28, ty + 45)}h44`, 'none', { ...stroke(T.wallLine, 1.6), opacity: 0.6 });
  }
  a += path(body, 'none', stroke(T.peakLine, 4));
  return place(a, x, base, s, !!o.flip);
}

/**
 * The green mountain saddle the city sits on: a flat top from cx − w/2 to cx + w/2 at `top`,
 * falling steeply into the valleys on both sides down to top + depth.
 */
export function saddle(cx: number, top: number, w: number, o: { depth?: number; time?: Time; spread?: number } = {}): string {
  const T = TONES[o.time ?? 'day'];
  const d = o.depth ?? 240;
  const sp = o.spread ?? 130;
  const hw = w / 2;
  const body = `M${pt(cx - hw - sp, top + d)}C${pt(cx - hw - sp * 0.5, top + d * 0.45)} ${pt(cx - hw - 12, top + 10)} ${pt(cx - hw + 26, top)}L${pt(cx + hw - 26, top)}C${pt(cx + hw + 12, top + 10)} ${pt(cx + hw + sp * 0.5, top + d * 0.45)} ${pt(cx + hw + sp, top + d)}Z`;
  let s = path(body, T.grass);
  s += path(`M${pt(cx + hw - 26, top)}C${pt(cx + hw + 12, top + 10)} ${pt(cx + hw + sp * 0.5, top + d * 0.45)} ${pt(cx + hw + sp, top + d)}H${n(cx + hw + sp * 0.2)}C${pt(cx + hw + 10, top + d * 0.5)} ${pt(cx + hw - 6, top + 30)} ${pt(cx + hw - 26, top)}Z`, T.grassDeep, { opacity: 0.55 });
  s += path(`M${pt(cx - hw - sp * 0.7, top + d * 0.62)}C${pt(cx - hw - sp * 0.3, top + d * 0.3)} ${pt(cx - hw - 4, top + 12)} ${pt(cx - hw + 30, top + 6)}`, 'none', { ...stroke('#FFFFFF', 5), opacity: 0.35 });
  s += path(body, 'none', stroke(T.grassLine, 4));
  return s;
}

/* ------------------------------------------------------------------ clouds */

/**
 * A sea of puffy clouds filling the valleys: a scalloped top edge around y, solid below down to
 * y + h. `x0`/`x1` limit it to part of the picture.
 */
export function cloudSea(y: number, o: { w?: number; h?: number; time?: Time; seed?: number; size?: number; x0?: number; x1?: number; swirls?: number } = {}): string {
  const T = TONES[o.time ?? 'day'];
  const w = o.w ?? 800;
  const size = o.size ?? 34;
  const x0 = o.x0 ?? -size;
  const x1 = o.x1 ?? w + size;
  const h = o.h ?? 160;
  const r = rng(o.seed ?? 5);
  const puffs: Array<[number, number, number]> = [];
  let x = x0;
  while (x < x1) {
    const rr = size * (0.7 + r() * 0.55);
    puffs.push([x, y + (r() - 0.5) * size * 0.6 + rr * 0.25, rr]);
    x += rr * (1.1 + r() * 0.4);
  }
  const blob = (dy: number): string => {
    let d = `M${pt(x0 - size, y + h)}L${pt(x0 - size, y + size * 0.4 + dy)}`;
    for (const [cx, cy, rr] of puffs) d += `L${pt(cx - rr, cy + dy)}A${n(rr)} ${n(rr)} 0 0 1 ${pt(cx + rr, cy + dy)}`;
    return d + `L${pt(x1 + size, y + size * 0.4 + dy)}L${pt(x1 + size, y + h)}Z`;
  };
  let s = path(blob(9), T.cloudShade);
  s += path(blob(0), T.cloud);
  s += path(
    puffs
      .filter((_, i) => i % 2 === 0)
      .map(([cx, cy, rr]) => `M${pt(cx - rr * 0.6, cy - rr * 0.35)}q${n(rr * 0.3)} ${n(-rr * 0.32)} ${n(rr * 0.66)} ${n(-rr * 0.36)}`)
      .join(''),
    'none',
    { ...stroke('#FFFFFF', 5), opacity: 0.9 },
  );
  const sw = Math.max(0, o.swirls ?? 2);
  for (let i = 0; i < sw; i++) {
    const sx = x0 + ((i + 0.5) / sw) * (x1 - x0) + (r() - 0.5) * 60;
    const sy = y + size * 0.9 + r() * Math.max(10, h * 0.25);
    s += path(`M${pt(sx - 60, sy + 6)}C${pt(sx - 30, sy - 8)} ${pt(sx + 10, sy - 8)} ${pt(sx + 22, sy + 2)}C${pt(sx + 32, sy + 12)} ${pt(sx + 18, sy + 22)} ${pt(sx + 8, sy + 14)}`, 'none', { ...stroke(T.cloudShade, 4), opacity: 0.9 });
  }
  return s;
}

/** A ribbon of cloud curling into a swirl at its right end (flip to curl left). ≈ 220 wide × 70 tall at s = 1, centred on (x, y). */
export function cloudSwirl(x: number, y: number, s: number, o: { time?: Time; flip?: boolean; opacity?: number } = {}): string {
  const T = TONES[o.time ?? 'day'];
  const d = 'M-110 16C-70 -8 -22 -14 18 -4C50 4 68 -14 56 -30C46 -44 24 -38 26 -24C28 -14 40 -14 44 -22';
  let a = path(d, 'none', { ...stroke(T.cloudShade, 24), transform: 'translate(0 5)' });
  a += path(d, 'none', stroke(T.cloud, 20));
  a += path('M-96 10C-60 -6 -24 -8 10 -2', 'none', { ...stroke('#FFFFFF', 5), opacity: 0.9 });
  a += path('M40 -30C36 -34 30 -32 32 -26', 'none', { ...stroke(T.cloudShade, 3), opacity: 0.8 });
  return g(place(a, x, y, s, !!o.flip), { opacity: o.opacity });
}

/** A low puffy cloud bank (≈ 150·s wide) that can hug a slope or a peak; centred on (x, y). */
export function cloudPuff(x: number, y: number, s: number, o: { time?: Time; opacity?: number } = {}): string {
  const T = TONES[o.time ?? 'day'];
  const circles: Array<[number, number, number]> = [
    [-52, 6, 22],
    [-24, -8, 30],
    [10, -14, 32],
    [42, -2, 26],
    [64, 10, 16],
    [0, 10, 24],
  ];
  const body = (dy: number, c: string): string => path(circles.map(([cx, cy, r]) => `M${pt(cx - r, cy + dy)}a${n(r)} ${n(r)} 0 1 0 ${n(r * 2)} 0a${n(r)} ${n(r)} 0 1 0 ${n(-r * 2)} 0`).join('') + `M-70 ${10 + dy}V${26 + dy}H70V${10 + dy}Z`, c);
  const a = body(8, T.cloudShade) + body(0, T.cloud) + ellipse(-18, -26, 13, 6, '#FFFFFF', { opacity: 0.9, transform: 'rotate(-18 -18 -26)' });
  return g(place(a, x, y, s), { opacity: o.opacity });
}

/* ------------------------------------------------------------------ terraces, walls & stairs */

export interface TerraceOpts {
  /** Number of steps (1–8). */
  rows?: number;
  /** Height of one step: grass ledge + stone wall. */
  rowH?: number;
  /** Height of the stone wall part of each step. */
  wallH?: number;
  /** How much narrower each higher step is on each stepped side. */
  inset?: number;
  /** Which ends step in: both (a little pyramid), only the left, or only the right. */
  side?: 'both' | 'left' | 'right';
  /** Curve of every edge: negative bulges the middle up (a rounded hillside). */
  bow?: number;
  time?: Time;
  /** Grass tufts on the ledges. */
  tufts?: boolean;
  seed?: number;
}

function rowGeom(x: number, base: number, w: number, o: TerraceOpts, i: number): { l: number; r: number; top: number; wallTop: number; bottom: number } {
  const rowH = o.rowH ?? 46;
  const wallH = o.wallH ?? 26;
  const inset = o.inset ?? 22;
  const side = o.side ?? 'both';
  const l = x - w / 2 + (side !== 'right' ? inset * i : 0);
  const r = x + w / 2 - (side !== 'left' ? inset * i : 0);
  const bottom = base - i * rowH;
  return { l, r, top: bottom - rowH, wallTop: bottom - wallH, bottom };
}

/**
 * Point on the grassy ledge of terrace step `row` (0 = the lowest, front step) at fraction t from
 * its left end, for the terraces with the same arguments. Things standing on a step go here.
 */
export function terraceTop(x: number, base: number, w: number, o: TerraceOpts, row: number, t: number, depth = 0.55): Pt {
  const gm = rowGeom(x, base, w, o, row);
  const bow = o.bow ?? -6;
  const y = gm.top + (gm.wallTop - gm.top) * depth;
  return sagPoint(gm.l, y, gm.r, y, t, bow);
}

/** Grassy farming terraces: steps of green ledges held up by fitted stone walls, on (x, base), `w` wide at the bottom. */
export function terraces(x: number, base: number, w: number, o: TerraceOpts = {}): string {
  const T = TONES[o.time ?? 'day'];
  const k = Math.max(1, Math.min(8, o.rows ?? 3));
  const bow = o.bow ?? -6;
  const r = rng(o.seed ?? 3);
  const edge = (x0: number, x1: number, y: number): string => `Q${pt((x0 + x1) / 2, y + bow * 2)} `;
  let s = '';
  for (let i = k - 1; i >= 0; i--) {
    const { l, r: rr, top, wallTop, bottom } = rowGeom(x, base, w, o, i);
    // grass ledge
    s += path(`M${pt(l, top)}${edge(l, rr, top)}${pt(rr, top)}L${pt(rr + 3, wallTop)}${edge(rr, l, wallTop)}${pt(l - 3, wallTop)}Z`, T.grass, stroke(T.grassLine, 3));
    s += path(`M${pt(l + 8, top + 4)}${edge(l, rr, top + 4)}${pt(rr - 8, top + 4)}`, 'none', { ...stroke(lighten(T.grass, 0.5), 3), opacity: 0.8 });
    // stone wall
    s += path(`M${pt(l - 3, wallTop)}${edge(l, rr, wallTop)}${pt(rr + 3, wallTop)}L${pt(rr + 3, bottom)}${edge(rr, l, bottom)}${pt(l - 3, bottom)}Z`, T.wall, stroke(T.wallLine, 3));
    // masonry: a course line and staggered joints
    const yAt = (t: number, y0: number): number => sagPoint(l, y0, rr, y0, t, bow)[1];
    const mid = (wallTop + bottom) / 2;
    let d = `M${pt(l + 2, mid)}${edge(l, rr, mid)}${pt(rr - 2, mid)}`;
    const blocks = Math.max(2, Math.round((rr - l) / 38));
    for (let j = 1; j < blocks; j++) {
      const t1 = (j + (r() - 0.5) * 0.3) / blocks;
      const t2 = Math.min(0.97, Math.max(0.03, (j - 0.5 + (r() - 0.5) * 0.3) / blocks));
      d += `M${pt(l + (rr - l) * t1, yAt(t1, wallTop) + 2)}L${pt(l + (rr - l) * t1, yAt(t1, mid))}`;
      d += `M${pt(l + (rr - l) * t2, yAt(t2, mid))}L${pt(l + (rr - l) * t2, yAt(t2, bottom) - 2)}`;
    }
    s += path(d, 'none', { ...stroke(T.wallLine, 2.2), opacity: 0.5 });
    if (o.tufts !== false && rr - l > 120) {
      for (let j = 0; j < Math.max(1, Math.round((rr - l) / 220)); j++) {
        const t = 0.15 + r() * 0.7;
        const [tx, ty] = sagPoint(l, wallTop, rr, wallTop, t, bow);
        s += grassTuft(tx, ty + 1, 0.42 + r() * 0.15, { color: T.tuft, flip: r() > 0.5 });
      }
    }
  }
  return s;
}

/** A stone stairway (front view) climbing from (x, base): `steps` slabs, `w` wide, each `h` tall. */
export function stairs(x: number, base: number, o: { steps?: number; w?: number; h?: number; time?: Time } = {}): string {
  const T = TONES[o.time ?? 'day'];
  const k = Math.max(1, o.steps ?? 5);
  const w = o.w ?? 46;
  const h = o.h ?? 12;
  let s = '';
  for (let i = k - 1; i >= 0; i--) {
    const y = base - (i + 1) * h;
    const ww = w - i * 0.6;
    s += rect(x - ww / 2, y, ww, h + 1, 3, i % 2 ? T.wall : lighten(T.wall, 0.15), stroke(T.wallLine, 2.4));
    s += path(`M${pt(x - ww / 2 + 4, y + 3)}H${n(x + ww / 2 - 4)}`, 'none', { ...stroke('#FFFFFF', 2), opacity: 0.6 });
  }
  return s;
}

/** A rounded granite boulder on (x, base), w wide and h tall, with an optional mossy cap. */
export function boulder(x: number, base: number, w: number, h: number, o: { color?: string; moss?: boolean; flip?: boolean; time?: Time } = {}): string {
  const T = TONES[o.time ?? 'day'];
  const color = o.color ?? T.wall;
  const ln = darken(color, 0.45);
  const hw = w / 2;
  const d = `M${pt(-hw, 0)}C${pt(-hw - 4, -h * 0.6)} ${pt(-hw * 0.5, -h)} ${pt(-hw * 0.05, -h)}C${pt(hw * 0.5, -h * 1.02)} ${pt(hw + 4, -h * 0.6)} ${pt(hw, 0)}Z`;
  let a = mshadow(0, 0, hw + 8, 6) + path(d, color, stroke(ln, 3.4));
  a += path(`M${pt(hw * 0.2, -h * 0.9)}C${pt(hw * 0.7, -h * 0.8)} ${pt(hw * 0.9, -h * 0.4)} ${pt(hw * 0.86, -4)}`, 'none', { ...stroke(darken(color, 0.12), 6), opacity: 0.6 });
  a += shine(-hw * 0.45, -h * 0.7, hw * 0.22, h * 0.12, -25, 0.6);
  if (o.moss !== false) a += path(`M${pt(-hw * 0.7, -h * 0.82)}Q${pt(-hw * 0.3, -h * 1.12)} ${pt(hw * 0.2, -h * 0.96)}Q${pt(-hw * 0.1, -h * 0.8)} ${pt(-hw * 0.7, -h * 0.82)}Z`, MC.moss, stroke(darken(MC.moss, 0.35), 2.4));
  return place(a, x, base, 1, !!o.flip);
}

/* ------------------------------------------------------------------ the stone house */

export type DoorShape = 'trapezoid' | 'round';

export interface HouseOpts {
  /** Thatch colour, or false for a roofless house (just the stone walls). */
  roof?: string | false;
  wall?: string;
  door?: DoorShape;
  /** Trapezoid windows along the side wall (0–2). */
  windows?: number;
  /** Warm light in the doorway and windows. */
  lit?: boolean;
  /** A curl of smoke from the roof. */
  smoke?: boolean;
  /** Mirror (gable end on the right). */
  flip?: boolean;
  time?: Time;
  /** Something on the ridge (local coords at the ridge middle (17, -98)), e.g. a little bird. */
  ridge?: string;
}

/**
 * A little stone house with a steep thatched roof, in 3/4 view: the stone gable end with its
 * trapezoid doorway faces the viewer on the left, the side wall and the thatch slope recede to
 * the right. (x, base) is the middle of the front of the house; ≈ 175 wide (x −70…+105) × 112 tall
 * at s = 1 (roof ridge at y −98).
 */
export function stoneHouse(x: number, base: number, s: number, o: HouseOpts = {}): string {
  const T = TONES[o.time ?? 'day'];
  const wall = o.wall ?? T.wall;
  const wl = darken(wall, 0.45);
  const side = darken(wall, 0.1);
  const roofC = o.roof === undefined ? MC.thatch : o.roof;
  const glow = o.lit ? '#FFE9A0' : MC.doorway;
  let a = mshadow(16, 0, 96, 8, 0.2);
  // far gable (only seen when the roof is off)
  if (!roofC) a += path('M0 -52L62 -94L94 -48Z', darken(wall, 0.18), stroke(wl, 3));
  // side wall
  a += path('M-2 -50L92 -46V0H-2Z', side, stroke(wl, 3.4));
  a += path('M4 -24H88M4 -36H24M52 -36H88M6 -12H40M66 -12H88', 'none', { ...stroke(wl, 2), opacity: 0.4 });
  a += path('M22 -46V-36M56 -46V-24M38 -24V-12M74 -12V0', 'none', { ...stroke(wl, 2), opacity: 0.4 });
  const win = Math.max(0, Math.min(2, o.windows ?? 1));
  for (let i = 0; i < win; i++) {
    const wx = i === 0 ? 40 : 72;
    a += path(`M${wx - 8} -16L${wx - 5} -34H${wx + 5}L${wx + 8} -16Z`, glow, stroke(wl, 2.6));
  }
  // front gable end
  a += path('M-62 0V-50L-30 -92L2 -50V0Z', wall, stroke(wl, 3.6));
  a += path('M-58 -14H-2M-58 -28H-40M-20 -28H-2M-58 -42H-2M-46 -56H-14M-38 -70H-22', 'none', { ...stroke(wl, 2), opacity: 0.42 });
  a += path('M-48 0V-14M-14 0V-14M-50 -42V-28M-6 -42V-28M-30 -56V-42', 'none', { ...stroke(wl, 2), opacity: 0.42 });
  a += path('M-54 -46V-8', 'none', { ...stroke('#FFFFFF', 3), opacity: 0.45 });
  // doorway
  if ((o.door ?? 'trapezoid') === 'round') a += path('M-43 0V-22C-43 -38 -17 -38 -17 -22V0Z', glow, stroke(wl, 3));
  else a += path('M-43 0L-37 -36H-23L-17 0Z', glow, stroke(wl, 3)) + rect(-42, -42, 24, 7, 2, lighten(wall, 0.2), stroke(wl, 2.4));
  if (o.lit) a += ellipse(-30, -10, 7, 6, '#FFFBE0', { opacity: 0.8 });
  // roof pegs (stones that once tied the roof down)
  a += rect(-49, -70, 8, 5, 2, lighten(wall, 0.1), stroke(wl, 2)) + rect(-19, -70, 8, 5, 2, lighten(wall, 0.1), stroke(wl, 2));
  if (roofC) {
    const rl = darken(roofC, 0.4);
    // the long thatch slope over the side wall
    a += path('M-30 -98L64 -98L104 -42L8 -42Z', roofC, stroke(rl, 3.4));
    a += path('M-14 -88L18 -48M6 -94L42 -46M28 -96L64 -46M50 -96L86 -46M72 -90L92 -62', 'none', { ...stroke(darken(roofC, 0.18), 2.4), opacity: 0.7 });
    a += path('M-22 -94H60', 'none', { ...stroke(lighten(roofC, 0.5), 3), opacity: 0.7 });
    // thick thatch edge over the gable
    a += path('M-72 -40L-30 -104L14 -40L2 -38L-30 -88L-60 -38Z', darken(roofC, 0.08), stroke(rl, 3.2));
    a += path('M-62 -44L-56 -52M-50 -60L-44 -68M-40 -76L-36 -82M-20 -82L-16 -76M-10 -66L-4 -58M2 -50L6 -44', 'none', { ...stroke(rl, 2), opacity: 0.6 });
    a += path('M-30 -104L64 -98', 'none', stroke(rl, 3.4));
    if (o.ridge) a += g(o.ridge, { transform: 'translate(17 -100)' });
    if (o.smoke) a += path('M52 -106q-10 -12 0 -22t0 -22', 'none', { ...stroke('#FFFFFF', 7), opacity: 0.8 }) + path('M52 -106q-10 -12 0 -22t0 -22', 'none', { ...stroke(darken('#FFFFFF', 0.12), 2), opacity: 0.5 });
  }
  return place(a, x, base, s, !!o.flip);
}

/** House slots of the citadel (local, before placing): x, base y, scale, flip. */
const CITY_HOUSES: Array<[number, number, number, boolean]> = [
  [-246, -150, 0.42, false],
  [-176, -150, 0.42, false],
  [-110, -150, 0.42, false],
  [-214, -86, 0.46, false],
  [-128, -86, 0.46, false],
  [154, -172, 0.42, true],
  [222, -172, 0.42, true],
  [118, -98, 0.46, true],
  [214, -98, 0.46, true],
];

/**
 * The stone city on its saddle, for middle-distance views: terraces wrapping the hillside, a
 * grassy central plaza, a stairway up the middle and stone houses on two raised districts.
 * (x, base) is the bottom middle; ≈ 640 wide × 230 tall at s = 1. `roofs` colours the houses in
 * order (false = roofless); `houses` limits how many of the nine are drawn.
 */
export function citadel(x: number, base: number, s: number, o: { time?: Time; roofs?: Array<string | false>; houses?: number; lit?: boolean; smoke?: number } = {}): string {
  const time = o.time ?? 'day';
  const T = TONES[time];
  const roofs = o.roofs ?? [MC.thatch];
  const k = Math.max(0, Math.min(CITY_HOUSES.length, o.houses ?? CITY_HOUSES.length));
  let a = '';
  // the lower terraces around the hillside
  a += terraces(0, 0, 640, { rows: 3, rowH: 26, wallH: 15, inset: 26, bow: -8, time, tufts: false, seed: 11 });
  // the plaza (flat green between the two districts)
  a += path('M-60 -78Q20 -84 100 -78L106 -70Q20 -74 -66 -70Z', lighten(T.grass, 0.2), { opacity: 0.8 });
  // left district: a raised block of two terraces with a row of houses
  a += terraces(-178, -78, 230, { rows: 2, rowH: 30, wallH: 18, inset: 10, side: 'both', bow: -3, time, tufts: false, seed: 4 });
  // right district: higher, three steps
  a += terraces(186, -78, 196, { rows: 3, rowH: 30, wallH: 18, inset: 12, side: 'both', bow: -3, time, tufts: false, seed: 6 });
  // houses (back rows first)
  const order = range(k).sort((i, j) => CITY_HOUSES[i][1] - CITY_HOUSES[j][1]);
  for (const i of order) {
    const [hx, hy, hs, fl] = CITY_HOUSES[i];
    a += stoneHouse(hx, hy, hs, { roof: roofs[i % roofs.length], time, flip: fl, lit: o.lit, windows: 1, smoke: i < (o.smoke ?? 0) });
  }
  // the stairway up from the bottom to the plaza
  a += stairs(36, 0, { steps: 7, w: 36, h: 11, time });
  return place(a, x, base, s);
}

/* ------------------------------------------------------------------ harvest: corn, potatoes, baskets */

/** An ear of mountain corn centred on (x, y) with big round kernels, ≈ 30 × 64 at s = 1 (husk included). */
export function corn(x: number, y: number, s: number, o: { color?: string; rot?: number; husk?: string | false } = {}): string {
  const color = o.color ?? MC.corn;
  const ln = darken(color, 0.42);
  let a = '';
  const husk = o.husk === undefined ? MC.husk : o.husk;
  if (husk) {
    const hl = darken(husk, 0.42);
    a += path('M-4 22C-20 18 -22 -4 -16 -18C-12 -2 -8 10 -2 18Z', husk, stroke(hl, 2.2)) + path('M4 22C20 18 22 -4 16 -18C12 -2 8 10 2 18Z', husk, stroke(hl, 2.2));
  }
  a += path('M0 -32C12 -32 14 -10 13 8C12 20 7 26 0 26C-7 26 -12 20 -13 8C-14 -10 -12 -32 0 -32Z', color, stroke(ln, 2.6));
  let d = '';
  for (const yy of [-22, -12, -2, 8, 18]) d += `M${pt(-10, yy)}Q0 ${n(yy + 3)} 10 ${n(yy)}`;
  d += 'M-5 -29V23M5 -29V23';
  a += path(d, 'none', { ...stroke(ln, 1.6), opacity: 0.45 });
  a += ellipse(-5, -16, 2.6, 7, '#FFFFFF', { opacity: 0.55 });
  if (husk) a += path('M-6 24C-8 30 -2 34 0 30C2 34 8 30 6 24Z', husk, stroke(darken(husk, 0.42), 2));
  return place(a, x, y, s, false, o.rot ?? 0);
}

/** A lumpy little potato centred on (x, y) (≈ 2r wide). */
export function potato(x: number, y: number, r: number, color: string = MC.potatoGold, rot = 0): string {
  const ln = darken(color, 0.42);
  const pts: Pt[] = [
    [-1, -0.62],
    [-0.2, -0.72],
    [0.6, -0.6],
    [1, -0.08],
    [0.74, 0.5],
    [0.1, 0.66],
    [-0.62, 0.56],
    [-1.02, 0.06],
  ];
  const d = smooth(pts.map(([px, py]) => [px * r, py * r] as Pt));
  const a = path(d, color, stroke(ln, Math.max(1.8, r * 0.14))) + path(`M${pt(-r * 0.3, -r * 0.1)}h1M${pt(r * 0.35, r * 0.2)}h1M${pt(-r * 0.05, r * 0.38)}h1`, 'none', stroke(ln, Math.max(1.8, r * 0.14))) + ellipse(-r * 0.4, -r * 0.32, r * 0.26, r * 0.12, '#FFFFFF', { opacity: 0.55, transform: `rotate(-15 ${n(-r * 0.4)} ${n(-r * 0.32)})` });
  return place(a, x, y, 1, false, rot);
}

/** A ball of yarn centred on (x, y), radius r, with a loose end. */
export function yarnBall(x: number, y: number, r: number, color: string, o: { tail?: boolean } = {}): string {
  const ln = darken(color, 0.4);
  let a = circle(x, y, r, color, stroke(ln, Math.max(2, r * 0.14)));
  a += path(`M${pt(x - r * 0.8, y - r * 0.3)}Q${pt(x, y - r * 0.95)} ${pt(x + r * 0.7, y - r * 0.55)}M${pt(x - r * 0.86, y + r * 0.2)}Q${pt(x, y - r * 0.4)} ${pt(x + r * 0.9, y + r * 0.05)}M${pt(x - r * 0.6, y + r * 0.66)}Q${pt(x + r * 0.1, y + r * 0.1)} ${pt(x + r * 0.7, y + r * 0.6)}`, 'none', { ...stroke(ln, Math.max(1.4, r * 0.1)), opacity: 0.55 });
  a += ellipse(x - r * 0.4, y - r * 0.45, r * 0.28, r * 0.15, '#FFFFFF', { opacity: 0.6, transform: `rotate(-30 ${n(x - r * 0.4)} ${n(y - r * 0.45)})` });
  if (o.tail) a += path(`M${pt(x + r * 0.7, y + r * 0.6)}q${n(r * 0.8)} ${n(r * 0.6)} ${n(r * 1.6)} ${n(r * 0.2)}t${n(r * 1.4)} ${n(r * 0.3)}`, 'none', stroke(color, Math.max(2, r * 0.16)));
  return a;
}

export type BasketKind = 'corn' | 'potato' | 'yarn';

/** Local item slots per basket kind: x, y, tilt (front row last). */
const SLOTS: Record<BasketKind, Array<[number, number, number]>> = {
  corn: [
    [-30, -50, -24],
    [30, -50, 24],
    [-10, -58, -8],
    [12, -58, 8],
    [1, -70, 0],
    [-22, -40, -16],
    [22, -40, 16],
  ],
  potato: [
    [-30, -44, 0],
    [-8, -48, 0],
    [16, -48, 0],
    [36, -42, 0],
    [-16, -64, 0],
    [12, -74, 0],
    [30, -60, 0],
    [-4, -80, 0],
  ],
  yarn: [
    [-28, -46, 0],
    [2, -50, 0],
    [30, -44, 0],
    [-14, -70, 0],
    [16, -70, 0],
  ],
};

/** Scene centres of the items in a basket with the same arguments (for count badges). */
export const basketPoints = (kind: BasketKind, x: number, base: number, s: number, count: number): Pt[] => SLOTS[kind].slice(0, count).map(([ix, iy]) => [x + ix * s, base + iy * s] as Pt);

/** A woven harvest basket on (x, base) heaped with corn, potatoes or yarn. ≈ 120 wide × 110 tall at s = 1. */
export function basket(x: number, base: number, s: number, o: { kind?: BasketKind; count?: number; colors?: string[]; color?: string; band?: string } = {}): string {
  const kind = o.kind ?? 'corn';
  const color = o.color ?? MC.thatch;
  const ln = darken(color, 0.42);
  const band = o.band ?? MC.weaves[0];
  const slots = SLOTS[kind].slice(0, Math.max(0, Math.min(SLOTS[kind].length, o.count ?? 4)));
  const colors = o.colors ?? (kind === 'corn' ? [MC.corn] : kind === 'potato' ? [MC.potatoGold, MC.potatoPurple, MC.potatoRed] : MC.weaves);
  let a = mshadow(0, 0, 62, 8);
  // items: sorted so the higher ones go behind
  const items = slots.map((sl, i) => [...sl, i] as [number, number, number, number]).sort((p, q) => p[1] - q[1]);
  for (const [ix, iy, rot, i] of items) {
    const c = colors[i % colors.length];
    if (kind === 'corn') a += corn(ix, iy, 0.72, { color: c, rot, husk: MC.husk });
    else if (kind === 'potato') a += potato(ix, iy, 15, c, (i % 3) * 20 - 20);
    else a += yarnBall(ix, iy, 15, c);
  }
  a += path('M-56 -36C-54 -12 -40 0 0 0C40 0 54 -12 56 -36Z', color, stroke(ln, 3.6));
  let weave = '';
  for (let i = 0; i < 8; i++) weave += `M${-48 + i * 14} -34Q${-46 + i * 13} -16 ${-42 + i * 12} -3`;
  a += path(weave, 'none', { ...stroke(ln, 2), opacity: 0.4 });
  a += path('M-54 -24Q0 -14 54 -24', 'none', stroke(darken(band, 0.3), 7)) + path('M-54 -24Q0 -14 54 -24', 'none', stroke(band, 4));
  a += rect(-60, -44, 120, 12, 6, lighten(color, 0.2), stroke(ln, 3.4));
  a += shine(-40, -18, 5, 9, 15, 0.4);
  return place(a, x, base, s);
}

/* ------------------------------------------------------------------ music */

/** Pan pipes centred on (x, y): a row of `tubes` canes from long (left) to short, tied with a woven band. ≈ 13·tubes wide × 76 tall at s = 1. */
export function panPipes(x: number, y: number, s: number, o: { tubes?: number; colors?: string[]; tie?: string; rot?: number; flip?: boolean } = {}): string {
  const k = Math.max(3, Math.min(9, o.tubes ?? 6));
  const colors = o.colors ?? ['#F5DDA0', '#EBC787'];
  const tie = o.tie ?? MC.weaves[0];
  const tw = 13;
  const x0 = (-k * tw) / 2;
  let a = '';
  for (let i = 0; i < k; i++) {
    const len = 74 - i * (34 / Math.max(1, k - 1));
    const c = colors[i % colors.length];
    const tx = x0 + i * tw;
    a += rect(tx, -36, tw, len, 6, c, stroke(darken(c, 0.42), 2.4));
    a += ellipse(tx + tw / 2, -32, 3.6, 2.4, darken(c, 0.45));
    a += path(`M${n(tx + 3.5)} -24V${n(-40 + len)}`, 'none', { ...stroke('#FFFFFF', 2), opacity: 0.5 });
  }
  a += rect(x0 - 3, -18, k * tw + 6, 9, 4, tie, stroke(darken(tie, 0.36), 2.4));
  a += path(`M${n(x0 + 2)} -13.5H${n(-x0 - 2)}`, 'none', { ...stroke(lighten(tie, 0.5), 2), 'stroke-dasharray': '3 4' });
  return place(a, x, y, s, !!o.flip, o.rot ?? 0);
}

/** A round festival drum standing on (x, base), with zig-zag lacing and a padded stick. ≈ 90 wide × 86 tall at s = 1. */
export function drum(x: number, base: number, s: number, o: { color?: string; rim?: string; lacing?: string; stick?: boolean } = {}): string {
  const color = o.color ?? MC.pink;
  const rim = o.rim ?? MC.lemon;
  const lace = o.lacing ?? '#FFFFFF';
  const ln = darken(color, 0.42);
  const rl = darken(rim, 0.4);
  let a = mshadow(0, 0, 50, 7);
  a += path('M-40 -62V-12Q0 4 40 -12V-62Z', color, stroke(ln, 3.4));
  a += path('M-40 -20Q0 -4 40 -20V-10Q0 6 -40 -10Z', rim, stroke(rl, 2.8));
  a += path('M-40 -62Q0 -46 40 -62V-52Q0 -36 -40 -52Z', rim, stroke(rl, 2.8));
  let d = '';
  for (let i = 0; i < 6; i++) {
    const xa = -34 + i * 13.6;
    d += `M${n(xa)} ${n(-48 + Math.abs(xa) * 0.12)}L${n(xa + 6.8)} ${n(-22 + Math.abs(xa) * 0.1)}L${n(xa + 13.6)} ${n(-48 + Math.abs(xa + 13.6) * 0.12)}`;
  }
  a += path(d, 'none', stroke(darken(lace, 0.3), 4.6)) + path(d, 'none', stroke(lace, 2.4));
  a += ellipse(0, -62, 40, 11, '#FFF3DF', stroke(darken('#FFF3DF', 0.4), 3));
  a += ellipse(-12, -64, 12, 3.4, '#FFFFFF', { opacity: 0.8 });
  a += shine(-30, -40, 3, 9, 8, 0.45);
  if (o.stick !== false) a += path('M18 -66L52 -98', 'none', stroke(MC.woodLine, 6)) + path('M18 -66L52 -98', 'none', stroke(MC.wood, 3)) + circle(54, -100, 7, '#FFF3DF', stroke(darken('#FFF3DF', 0.4), 2.4));
  return place(a, x, base, s);
}

/** A little ten-string guitar centred on its body (x, y), neck pointing up-right at `rot`. ≈ 50 × 120 at s = 1. */
export function guitar(x: number, y: number, s: number, o: { color?: string; rot?: number } = {}): string {
  const color = o.color ?? MC.wood;
  const ln = darken(color, 0.42);
  let a = rect(-5, -78, 10, 60, 3, MC.woodDeep, stroke(MC.woodLine, 2.4));
  a += path('M-9 -96H9L7 -76H-7Z', MC.woodDeep, stroke(MC.woodLine, 2.4)) + path('M-12 -92h4M-12 -84h4M8 -92h4M8 -84h4', 'none', stroke(MC.woodLine, 3));
  a += path('M0 -22C14 -22 18 -12 14 -4C24 2 26 20 14 28C6 34 -6 34 -14 28C-26 20 -24 2 -14 -4C-18 -12 -14 -22 0 -22Z', color, stroke(ln, 3));
  a += circle(0, 2, 6.5, darken(color, 0.5)) + rect(-9, 16, 18, 4, 2, MC.woodDeep);
  a += path('M-2.5 -92V18M0 -92V18M2.5 -92V18', 'none', { ...stroke('#FFF8EA', 1), opacity: 0.85 });
  a += shine(-10, -10, 3, 6, 15, 0.5);
  return place(a, x, y, s, false, o.rot ?? 0);
}

/* ------------------------------------------------------------------ weaving */

export type Weave = 'stripes' | 'zigzag' | 'diamonds' | 'dots';

/**
 * A woven blanket hanging from its top centre (x, y), w × h: a coloured field with bright
 * borders and a central band of geometric pattern (stripes, zig-zags, diamonds or dots).
 * `colors` = [field, border, accent, pattern].
 */
export function textile(x: number, y: number, w: number, h: number, o: { colors?: string[]; pattern?: Weave; fringe?: boolean; rot?: number; pegs?: boolean } = {}): string {
  const [field, border, accent, mark] = o.colors ?? [MC.weaves[0], MC.weaves[2], MC.weaves[4], '#FFFFFF'];
  const ln = darken(field, 0.42);
  const hw = w / 2;
  let a = rect(-hw, 0, w, h, 5, field, stroke(ln, 3));
  const bandY = (f: number): number => n(h * f);
  a += rect(-hw + 2, bandY(0.06), w - 4, h * 0.1, 1, border) + rect(-hw + 2, bandY(0.84), w - 4, h * 0.1, 1, border);
  a += rect(-hw + 2, bandY(0.2), w - 4, h * 0.04, 0, accent) + rect(-hw + 2, bandY(0.76), w - 4, h * 0.04, 0, accent);
  const top = h * 0.3;
  const bot = h * 0.7;
  const mh = bot - top;
  const pat = o.pattern ?? 'diamonds';
  if (pat === 'diamonds') {
    const k = Math.max(2, Math.round(w / 30));
    let d1 = '';
    let d2 = '';
    for (let j = 0; j < k; j++) {
      const cx = -hw + ((j + 0.5) * w) / k;
      const rx = Math.min(w / k / 2 - 2, mh * 0.45);
      d1 += `M${pt(cx, top + 2)}L${pt(cx + rx, top + mh / 2)}L${pt(cx, bot - 2)}L${pt(cx - rx, top + mh / 2)}Z`;
      d2 += `M${pt(cx, top + mh * 0.3)}L${pt(cx + rx * 0.4, top + mh / 2)}L${pt(cx, bot - mh * 0.3)}L${pt(cx - rx * 0.4, top + mh / 2)}Z`;
    }
    a += path(d1, accent) + path(d2, mark);
  } else if (pat === 'zigzag') {
    const k = Math.max(3, Math.round(w / 18));
    for (const [f, c, wd] of [
      [0.3, accent, 6],
      [0.7, mark, 4],
    ] as const) {
      let d = `M${pt(-hw + 3, top + mh * (f + 0.12))}`;
      for (let j = 0; j < k; j++) d += `L${pt(-hw + 3 + ((j + 0.5) * (w - 6)) / k, top + mh * (f - 0.12))}L${pt(-hw + 3 + ((j + 1) * (w - 6)) / k, top + mh * (f + 0.12))}`;
      a += path(d, 'none', stroke(c, wd));
    }
  } else if (pat === 'stripes') {
    for (let j = 0; j < 4; j++) a += rect(-hw + 2, top + (mh * (j + 0.2)) / 4, w - 4, mh * 0.12, 0, j % 2 ? mark : accent);
  } else {
    let d = '';
    const cols = Math.max(2, Math.round(w / 20));
    for (let r0 = 0; r0 < 3; r0++)
      for (let j = 0; j < cols; j++) {
        const cx = -hw + ((j + (r0 % 2 ? 0.75 : 0.25)) * w) / cols;
        if (cx > hw - 4) continue;
        const cy = top + (mh * (r0 + 0.5)) / 3;
        d += `M${pt(cx - 4, cy)}a4 4 0 1 0 8 0a4 4 0 1 0 -8 0`;
      }
    a += path(d, mark);
  }
  a += rect(-hw, 0, w, h, 5, 'none', stroke(ln, 3));
  if (o.fringe !== false) {
    let f = '';
    for (let i = 0; i < Math.round(w / 8); i++) f += `M${n(-hw + 4 + i * 8)} ${n(h)}v9`;
    a += path(f, 'none', stroke(darken(border, 0.25), 2.6));
  }
  if (o.pegs) a += rect(-hw + 6, -6, 8, 14, 3, MC.wood, stroke(MC.woodLine, 2)) + rect(hw - 14, -6, 8, 14, 3, MC.wood, stroke(MC.woodLine, 2));
  return place(a, x, y, 1, false, o.rot ?? 0);
}

/** Scene centres of the blankets in a foldedStack (for count badges). */
export const stackPoints = (x: number, base: number, s: number, count: number): Pt[] => range(count).map((i) => [x + (i % 2 ? 4 : -4) * s, base - (12 + i * 20) * s] as Pt);

/** A neat stack of folded woven blankets on (x, base). Each ≈ 96 wide × 20 tall at s = 1. */
export function foldedStack(x: number, base: number, s: number, o: { count?: number; colors?: string[] } = {}): string {
  const k = Math.max(1, Math.min(8, o.count ?? 3));
  const colors = o.colors ?? MC.weaves;
  let a = mshadow(0, 0, 56, 6);
  for (let i = 0; i < k; i++) {
    const c = colors[i % colors.length];
    const c2 = colors[(i + 2) % colors.length];
    const ln = darken(c, 0.42);
    const dx = i % 2 ? 4 : -4;
    const y = -(i + 1) * 20;
    a += rect(dx - 48, y, 96, 20, 7, c, stroke(ln, 2.8));
    a += path(`M${dx - 44} ${y + 6}H${dx + 38}M${dx - 44} ${y + 14}H${dx + 38}`, 'none', stroke(c2, 3));
    a += path(`M${dx + 40} ${y + 2}Q${dx + 50} ${y + 10} ${dx + 40} ${y + 18}`, 'none', { ...stroke(ln, 2.2), opacity: 0.6 });
  }
  return place(a, x, base, s);
}

/** A wooden frame loom on (x, base) with a half-woven blanket (`woven` 0–1 of the warp). ≈ 130 wide × 170 tall at s = 1. */
export function loom(x: number, base: number, s: number, o: { colors?: string[]; woven?: number; pattern?: Weave } = {}): string {
  const colors = o.colors ?? [MC.weaves[4], MC.weaves[0], MC.weaves[2], '#FFFFFF'];
  const wv = Math.max(0, Math.min(1, o.woven ?? 0.55));
  let a = mshadow(0, 0, 74, 7);
  // posts and bars
  a += rect(-62, -170, 12, 170, 5, url('mcWood'), stroke(MC.woodLine, 3)) + rect(50, -170, 12, 170, 5, url('mcWood'), stroke(MC.woodLine, 3));
  a += rect(-68, -162, 136, 12, 6, MC.wood, stroke(MC.woodLine, 3));
  // warp threads
  let d = '';
  for (let i = 0; i < 11; i++) d += `M${-42 + i * 8.4} -150V-36`;
  a += path(d, 'none', stroke('#FFF8EA', 2.2)) + path(d, 'none', { ...stroke(MC.ropeLine, 0.8), opacity: 0.5 });
  // the woven part, growing up from the bottom bar
  const wh = 114 * wv;
  if (wh > 4) a += g(textile(0, -36 - wh, 92, wh, { colors, pattern: o.pattern ?? 'zigzag', fringe: false }));
  a += rect(-68, -38, 136, 12, 6, MC.wood, stroke(MC.woodLine, 3));
  // a shuttle with yarn resting on the bar
  a += path('M-30 -46h44', 'none', stroke(colors[1], 5)) + rect(-36, -50, 56, 8, 4, MC.woodDeep, stroke(MC.woodLine, 2));
  return place(a, x, base, s);
}

/* ------------------------------------------------------------------ market */

/**
 * A market stall on (x, base): a woven-cloth table under a scalloped striped awning on two poles.
 * The table top is at base − 62·s (put goods there); the awning hangs from base − 186·s.
 * ≈ (w + 20) wide × 200 tall at s = 1.
 */
export function marketStall(x: number, base: number, s: number, o: { w?: number; awning?: [string, string]; cloth?: string[]; pattern?: Weave } = {}): string {
  const w = o.w ?? 180;
  const hw = w / 2;
  const [c1, c2] = o.awning ?? [MC.weaves[0], '#FFFFFF'];
  let a = mshadow(0, 0, hw + 20, 8);
  // poles
  a += rect(-hw - 6, -196, 10, 196, 4, url('mcWood'), stroke(MC.woodLine, 2.8)) + rect(hw - 4, -196, 10, 196, 4, url('mcWood'), stroke(MC.woodLine, 2.8));
  // table with a woven cloth over the front
  a += rect(-hw + 6, -66, w - 12, 10, 4, MC.wood, stroke(MC.woodLine, 3));
  a += g(textile(0, -58, w - 20, 48, { colors: o.cloth ?? [MC.weaves[3], MC.weaves[1], MC.weaves[5], '#FFFFFF'], pattern: o.pattern ?? 'diamonds' }));
  // awning: stripes + scalloped hem
  const top = -196;
  const ah = 30;
  const k = Math.max(4, Math.round(w / 24));
  const sw = (w + 24) / k;
  let s1 = '';
  let s2 = '';
  for (let i = 0; i < k; i++) {
    const x0 = -hw - 12 + i * sw;
    const d = `M${pt(x0, top)}H${n(x0 + sw)}V${n(top + ah)}Q${pt(x0 + sw / 2, top + ah + 14)} ${pt(x0, top + ah)}Z`;
    if (i % 2) s2 += d;
    else s1 += d;
  }
  a += path(s1, c1, stroke(darken(c1, 0.38), 2.6)) + path(s2, c2, stroke(darken(c1, 0.38), 2.6));
  a += rect(-hw - 16, top - 8, w + 32, 12, 6, darken(c1, 0.05), stroke(darken(c1, 0.38), 3));
  a += path(`M${pt(-hw - 8, top - 4)}H${n(hw + 8)}`, 'none', { ...stroke('#FFFFFF', 2.4), opacity: 0.6 });
  return place(a, x, base, s);
}

/* ------------------------------------------------------------------ plants */

/** A lupine spike on (x, base): leafy base and a tapering spire of pea-flowers. ≈ 40 wide × 92 tall at s = 1. */
export function lupine(x: number, base: number, s: number, color: string = MC.flowers[1], o: { flip?: boolean } = {}): string {
  const ln = darken(color, 0.36);
  const leaf = '#7FCB8C';
  let a = path('M0 0Q2 -30 0 -54', 'none', stroke(darken(leaf, 0.4), 4.4)) + path('M0 0Q2 -30 0 -54', 'none', stroke(leaf, 2));
  let lf = '';
  for (const ang of [-150, -110, -70, -30]) {
    const rad = (ang * Math.PI) / 180;
    lf += `M0 -8L${pt(Math.cos(rad) * 18, -8 + Math.sin(rad) * 10)}`;
  }
  a += path(lf, 'none', stroke(darken(leaf, 0.4), 6)) + path(lf, 'none', stroke(leaf, 3));
  let d = '';
  for (let i = 0; i < 7; i++) {
    const yy = -40 - i * 8;
    const rr = 7.5 - i * 0.75;
    const xx = i % 2 ? 2 : -2;
    d += `M${pt(xx - rr, yy)}a${n(rr)} ${n(rr * 0.8)} 0 1 0 ${n(rr * 2)} 0a${n(rr)} ${n(rr * 0.8)} 0 1 0 ${n(-rr * 2)} 0`;
  }
  a += path(d, color, stroke(ln, 2)) + path('M-3 -44v-24', 'none', { ...stroke('#FFFFFF', 2.4), opacity: 0.6 });
  return place(a, x, base, s, !!o.flip);
}

/** A little meadow of tiny flowers and tufts scattered along the ground line (x0 → x1, y ± dy). */
export function meadow(seed: number, x0: number, x1: number, y: number, o: { count?: number; dy?: number; colors?: string[]; r?: number; tufts?: boolean; tuft?: string } = {}): string {
  const r = rng(seed);
  const k = o.count ?? 6;
  const colors = o.colors ?? MC.flowers;
  let s = '';
  for (let i = 0; i < k; i++) {
    const fx = x0 + ((i + 0.5) / k) * (x1 - x0) + (r() - 0.5) * ((x1 - x0) / k) * 0.6;
    const fy = y + (r() - 0.5) * 2 * (o.dy ?? 10);
    if (o.tufts !== false && i % 2 === 0) s += grassTuft(fx + 10, fy + 6, 0.4, { color: o.tuft ?? '#6DC184', flip: r() > 0.5 });
    s += tinyFlower(fx, fy, o.r ?? 6, colors[i % colors.length]);
  }
  return s;
}

/* ------------------------------------------------------------------ festival bits */

/** A floating music note (drawn shapes, no text) at (x, y). */
export function note(x: number, y: number, s: number, color: string, double = false): string {
  const ln = darken(color, 0.35);
  let a = ellipse(0, 0, 7, 5, color, { ...stroke(ln, 2), transform: 'rotate(-22)' }) + path('M6 -2V-26', 'none', stroke(ln, 2.6));
  if (double) a += ellipse(20, -6, 7, 5, color, { ...stroke(ln, 2), transform: 'rotate(-22 20 -6)' }) + path('M26 -8V-32M6 -26L26 -32M6 -22L26 -28', 'none', stroke(ln, 2.6));
  else a += path('M6 -26Q16 -20 14 -10', 'none', stroke(ln, 2.6));
  return place(a, x, y, s);
}

/** A twinkly morning star (a soft glow and a rounded star) at (x, y). */
export function morningStar(x: number, y: number, r: number): string {
  return softGlow(x, y, r * 2.4, '#FFF6D0', 1.1) + star(x, y, r, '#FFF3B8', { outline: '#F2C66A', width: Math.max(2, r * 0.2), inner: 0.48 }) + sparkle(x + r * 1.2, y - r * 1.1, r * 0.45, '#FFFFFF');
}

/** A wooden pole with a pompom on top, for strings of bunting: from (x, base) up to top. */
export function pole(x: number, base: number, top: number, pom: string = MC.weaves[1]): string {
  return path(`M${x} ${base}V${top}`, 'none', stroke(MC.woodLine, 9)) + path(`M${x} ${base}V${top}`, 'none', stroke(MC.wood, 4.5)) + circle(x, top - 6, 9, pom, stroke(darken(pom, 0.36), 2.6)) + circle(x - 3, top - 9, 2.6, '#FFFFFF', { opacity: 0.7 });
}

/** Confetti bits scattered in a box (rounded squares and dots in bright colours). */
export function confetti(seed: number, count: number, box: { x: number; y: number; w: number; h: number }, colors: string[] = MC.weaves): string {
  const r = rng(seed);
  let s = '';
  for (let i = 0; i < count; i++) {
    const cx = box.x + r() * box.w;
    const cy = box.y + r() * box.h;
    const c = colors[i % colors.length];
    s += i % 3 === 0 ? circle(cx, cy, 3.2, c) : rect(cx - 4, cy - 2.5, 8, 5, 2, c, { transform: `rotate(${n(r() * 180)} ${n(cx)} ${n(cy)})` });
  }
  return s;
}
