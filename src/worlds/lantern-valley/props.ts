/**
 * Lantern Festival Valley — scenery & props.
 *
 * A gentle pastel valley inspired by East Asia: misty mountains with snowy peaks, bamboo groves,
 * cherry blossom trees, terraced tea fields, a koi pond with stepping stones and an arched red
 * bridge, a village of curved-roof houses, a noodle & dumpling stall, paper lanterns, kites,
 * origami cranes, a dragon-boat race on the river and fireworks under a full moon.
 *
 * Same rules as every Little Wonder world: soft pastels, plum-tinted outlines (`darken()` of the
 * fill colour), light from the upper left, every function returns SVG markup drawn around an
 * anchor (usually the ground contact point) and every bit a level may want to change is a
 * parameter. Include `valleyDefs()` once per picture (sticker, badge, cover or level).
 * No text, no religious buildings or symbols: houses, bridges, food, crafts and nature only.
 */
import { P, circle, darken, defs, ellipse, face, g, lighten, linear, mix, n, path, polar, radial, range, rect, rng, scatter, shine, sparkle, stroke, url } from '../../art/kit.ts';
import type { Mood } from '../../art/kit.ts';
import { place } from '../frostlight/props.ts';

export { place };
export { softCloud, fallingSnow } from '../frostlight/props.ts';

/** Time of day for backgrounds: soft blue day, pink-gold sunset or a lilac festival night. */
export type Time = 'day' | 'sunset' | 'night';
export type Box = { x: number; y: number; w: number; h: number };
export type Pt = [number, number];

/* ------------------------------------------------------------------ palette */

/** Valley tones. */
export const V = {
  // mountains & sky
  snow: '#FFFFFF',
  snowLine: '#D6D1F2',
  mtnLine: '#9C93D6',
  // ground & plants
  grass: '#B7E7A4',
  grassDeep: '#7CCB8A',
  grassLine: '#4FA57A',
  tea: '#9ADB9E',
  teaDeep: '#62B886',
  teaLine: '#3F8F6B',
  bamboo: '#A9DE8E',
  bambooLine: '#4E9462',
  leaf: '#8AD495',
  leafLine: '#46956A',
  pine: '#8ACFA6',
  pineLine: '#4A9478',
  path: '#F7E4C6',
  pathLine: '#D9B98E',
  // water
  water: '#A6E3EC',
  waterDeep: '#79C9E0',
  waterLine: '#5AA8C8',
  foam: '#F2FFFD',
  // blossoms
  blossom: '#FFC4D8',
  blossomDeep: '#F391B4',
  blossomLight: '#FFE6EF',
  bark: '#BC8E82',
  barkLine: '#80596A',
  // festival
  red: '#F47C86',
  redDeep: '#D65E6E',
  gold: '#FFD66B',
  goldDeep: '#E2A23A',
  // village
  wall: '#FFF5E6',
  wallLine: '#D8BFA2',
  wood: '#E6B98E',
  woodDeep: '#BF875F',
  woodLine: '#8E5D45',
  roof: '#86A9E0',
  roofDeep: '#6286C8',
  roofLine: '#4B66A6',
  stone: '#DCD8F2',
  stoneDeep: '#B5AEDF',
  stoneLine: '#857DBE',
  paper: '#FFF9EE',
  straw: '#F4D9A0',
  strawLine: '#C49A5E',
  /** Lantern colours that stay distinct at a glance: red, orange, yellow, pink, blue, lilac, mint. */
  lanterns: ['#F47C86', '#FFAE6B', '#FFD66B', '#FF9EC4', '#8EC8FF', '#B9A2FF', '#86DDB0'] as string[],
  /** Bright pastel accents for small things (bows, kites, scarves). */
  brights: ['#FF7F9E', '#FFB35C', '#7FC8FF', '#A98BFF', '#6FD6A4', '#FFD45C'] as string[],
  /** Blossom tints, pale to deep (plus white and lilac). */
  blossoms: ['#FFE0EC', '#FFC4D8', '#FFA8C6', '#F391B4', '#FFFFFF', '#E3CFFF'] as string[],
} as const;

/* ------------------------------------------------------------------ gradients */

/** Shared Lantern Valley gradients (ids prefixed `lv`). Include once per picture. */
export function valleyDefs(): string {
  return (
    linear('lvSky', [
      [0, '#A3D5F7'],
      [0.5, '#CBE9FF'],
      [0.82, '#FFE7E6'],
      [1, '#FFF0DA'],
    ]) +
    linear('lvSkySet', [
      [0, '#A69DE6'],
      [0.38, '#D5AEE4'],
      [0.7, '#FFC2C6'],
      [1, '#FFE2B6'],
    ]) +
    linear('lvSkyNight', [
      [0, '#3E4496'],
      [0.5, '#5B5AB0'],
      [0.82, '#8A72C2'],
      [1, '#B48ECB'],
    ]) +
    linear('lvMist', [
      [0, '#FFFFFF', 0],
      [0.5, '#FFFFFF', 0.8],
      [1, '#FFFFFF', 0],
    ]) +
    linear('lvMistN', [
      [0, '#D9D0F5', 0],
      [0.5, '#D9D0F5', 0.45],
      [1, '#D9D0F5', 0],
    ]) +
    linear('lvMtnFar', [
      [0, '#D3CBF3'],
      [1, '#F1ECFC'],
    ]) +
    linear('lvMtnMid', [
      [0, '#B3CBEF'],
      [1, '#E2EEFA'],
    ]) +
    linear('lvMtnNear', [
      [0, '#A8DEC4'],
      [1, '#DAF3E4'],
    ]) +
    linear('lvMtnFarSet', [
      [0, '#CDB1E6'],
      [1, '#F7DDE9'],
    ]) +
    linear('lvMtnMidSet', [
      [0, '#B4A5E0'],
      [1, '#EDD3EA'],
    ]) +
    linear('lvMtnNearSet', [
      [0, '#B2CDB6'],
      [1, '#F0DDD2'],
    ]) +
    linear('lvMtnFarN', [
      [0, '#7F7CCB'],
      [1, '#A497DA'],
    ]) +
    linear('lvMtnMidN', [
      [0, '#6B72BF'],
      [1, '#8F8BD0'],
    ]) +
    linear('lvMtnNearN', [
      [0, '#5F7AB2'],
      [1, '#7F90C6'],
    ]) +
    linear('lvGrass', [
      [0, '#CDEFB2'],
      [0.5, '#B3E5A2'],
      [1, '#94D696'],
    ]) +
    linear('lvGrassSet', [
      [0, '#DDE6B4'],
      [1, '#B3D2A0'],
    ]) +
    linear('lvGrassN', [
      [0, '#7F92C8'],
      [1, '#5E6CAC'],
    ]) +
    linear('lvWater', [
      [0, '#CFF5F3'],
      [0.5, '#A6E3EC'],
      [1, '#88CFE4'],
    ]) +
    linear('lvWaterSet', [
      [0, '#F6D9E6'],
      [0.5, '#CBD3F0'],
      [1, '#A3C6E8'],
    ]) +
    linear('lvWaterN', [
      [0, '#8D95DC'],
      [1, '#5E66B6'],
    ]) +
    linear('lvWood', [
      [0, '#EEC49C'],
      [1, '#C98F64'],
    ]) +
    linear('lvRed', [
      [0, '#FFA0A6'],
      [1, '#E9697A'],
    ]) +
    linear('lvRoof', [
      [0, '#A6C4EF'],
      [1, '#7495D3'],
    ]) +
    linear('lvStone', [
      [0, '#EEEAFB'],
      [1, '#C6BFE7'],
    ]) +
    linear('lvStraw', [
      [0, '#FCE6B8'],
      [1, '#E8C185'],
    ]) +
    linear('lvSpring', [
      [0, '#E2FBF7'],
      [1, '#A6DCE8'],
    ]) +
    radial('lvGlow', [
      [0, '#FFF9DD', 0.95],
      [0.4, '#FFEBB0', 0.5],
      [1, '#FFD98A', 0],
    ]) +
    radial('lvLanternGlow', [
      [0, '#FFF3C4', 0.85],
      [0.45, '#FFC994', 0.35],
      [1, '#FFB38A', 0],
    ]) +
    radial(
      'lvSun',
      [
        [0, '#FFF7CF'],
        [0.65, '#FFE28E'],
        [1, '#FFCF6E'],
      ],
      0.4,
      0.38,
      0.7,
    ) +
    radial(
      'lvMoon',
      [
        [0, '#FFFEF4'],
        [0.7, '#FFF3CC'],
        [1, '#F6DFA2'],
      ],
      0.4,
      0.38,
      0.7,
    ) +
    radial('lvMoonGlow', [
      [0, '#FFFBE8', 0.85],
      [0.4, '#FFF3CC', 0.4],
      [1, '#FFF0C0', 0],
    ]) +
    radial(
      'lvSheen',
      [
        [0, '#FFFFFF', 0.75],
        [0.55, '#FFFFFF', 0.14],
        [1, '#FFFFFF', 0],
      ],
      0.34,
      0.3,
      0.62,
    )
  );
}

/** Wrap defs for a sticker or badge that uses this world's gradients. */
export const valleySheet = (): string => defs(valleyDefs());

const SKY: Record<Time, string> = { day: 'lvSky', sunset: 'lvSkySet', night: 'lvSkyNight' };
const GRASS: Record<Time, string> = { day: 'lvGrass', sunset: 'lvGrassSet', night: 'lvGrassN' };
const WATER: Record<Time, string> = { day: 'lvWater', sunset: 'lvWaterSet', night: 'lvWaterN' };
const MTN: Record<Time, [string, string, string]> = {
  day: ['lvMtnFar', 'lvMtnMid', 'lvMtnNear'],
  sunset: ['lvMtnFarSet', 'lvMtnMidSet', 'lvMtnNearSet'],
  night: ['lvMtnFarN', 'lvMtnMidN', 'lvMtnNearN'],
};

/* ------------------------------------------------------------------ small helpers */

/** Soft lilac ground shadow. */
export const vshadow = (cx: number, cy: number, rx: number, ry: number, opacity = 0.16): string => ellipse(cx, cy, rx, ry, '#6F64B0', { opacity });

/** Soft round glow of any colour from stacked translucent circles (no gradient id needed). */
export function softGlow(x: number, y: number, r: number, color = '#FFF3B0', strength = 1): string {
  return g([1, 0.78, 0.56, 0.36].map((k, i) => circle(x, y, r * k, color, { opacity: n((0.1 + i * 0.07) * strength) })).join(''));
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

type C4 = [Pt, Pt, Pt, Pt];
/** Point on a cubic Bézier. */
function cub(c: C4, t: number): Pt {
  const u = 1 - t;
  const a = u * u * u;
  const b = 3 * u * u * t;
  const d = 3 * u * t * t;
  const e = t * t * t;
  return [a * c[0][0] + b * c[1][0] + d * c[2][0] + e * c[3][0], a * c[0][1] + b * c[1][1] + d * c[2][1] + e * c[3][1]];
}
const pts = (p: Pt[]): string => p.map(([x, y]) => `${n(x)} ${n(y)}`).join('L');

/** Point on a rope hung from (x0,y0) to (x1,y1) that sags `sag` at the middle; t in 0..1. */
export function sagPoint(x0: number, y0: number, x1: number, y1: number, sag: number, t: number): Pt {
  const cx = (x0 + x1) / 2;
  const cy = (y0 + y1) / 2 + sag * 2;
  const u = 1 - t;
  return [u * u * x0 + 2 * u * t * cx + t * t * x1, u * u * y0 + 2 * u * t * cy + t * t * y1];
}
const ropeD = (x0: number, y0: number, x1: number, y1: number, sag: number): string => `M${n(x0)} ${n(y0)}Q${n((x0 + x1) / 2)} ${n((y0 + y1) / 2 + sag * 2)} ${n(x1)} ${n(y1)}`;

/* ------------------------------------------------------------------ sky */

/** Full-picture sky gradient for the time of day. */
export function valleySky(o: { time?: Time; w?: number; h?: number } = {}): string {
  return rect(0, 0, o.w ?? 800, o.h ?? 600, 0, url(SKY[o.time ?? 'day']));
}

/** Big friendly sun with a soft halo; `mood` false for no face. */
export function sun(x: number, y: number, r: number, mood: Mood | false = 'happy', o: { glow?: boolean } = {}): string {
  const rays = range(12)
    .map((i) => {
      const [ax, ay] = polar(x, y, r * 1.24, i * 30 + 15);
      const [bx, by] = polar(x, y, r * (i % 2 ? 1.42 : 1.56), i * 30 + 15);
      return `M${n(ax)} ${n(ay)}L${n(bx)} ${n(by)}`;
    })
    .join('');
  return g(
    (o.glow === false ? '' : circle(x, y, r * 2.2, url('lvGlow'), { opacity: 0.85 })) +
      path(rays, 'none', stroke('#FFD27A', r * 0.13)) +
      circle(x, y, r, url('lvSun'), stroke('#F2B65A', Math.max(2.5, r * 0.08))) +
      shine(x - r * 0.38, y - r * 0.4, r * 0.3, r * 0.18) +
      (mood ? face({ x, y: y - r * 0.08, s: r / 46, mood, blush: '#FF9F8F' }) : ''),
  );
}

/** Moon: full by default (festival nights) or a crescent. Optional sleepy face and soft halo. */
export function moon(x: number, y: number, r: number, o: { full?: boolean; mood?: Mood | false; glow?: boolean } = {}): string {
  const halo = o.glow === false ? '' : circle(x, y, r * 2.4, url('lvMoonGlow'));
  const line = '#E9C57E';
  if (o.full !== false) {
    return g(
      halo +
        circle(x, y, r, url('lvMoon'), stroke(line, Math.max(2.5, r * 0.06))) +
        circle(x + r * 0.34, y - r * 0.3, r * 0.15, '#F4E2AE', { opacity: 0.7 }) +
        circle(x + r * 0.48, y + r * 0.12, r * 0.1, '#F4E2AE', { opacity: 0.7 }) +
        circle(x - r * 0.18, y + r * 0.5, r * 0.12, '#F4E2AE', { opacity: 0.7 }) +
        shine(x - r * 0.42, y - r * 0.42, r * 0.28, r * 0.14) +
        (o.mood ? face({ x: x - r * 0.06, y: y - r * 0.02, s: r / 50, mood: o.mood, blush: '#FFB3A7' }) : ''),
    );
  }
  // crescent: outer circle minus an offset circle
  const off = r * 0.62;
  const ri = r * 0.86;
  const cx2 = x + off;
  const cy2 = y - off * 0.35;
  const dx = cx2 - x;
  const dy = cy2 - y;
  const d = Math.hypot(dx, dy);
  const a = (r * r - ri * ri + d * d) / (2 * d);
  const h = Math.sqrt(Math.max(0, r * r - a * a));
  const px = x + (a * dx) / d;
  const py = y + (a * dy) / d;
  const ix1 = px + (h * dy) / d;
  const iy1 = py - (h * dx) / d;
  const ix2 = px - (h * dy) / d;
  const iy2 = py + (h * dx) / d;
  const dPath = `M${n(ix1)} ${n(iy1)}A${n(r)} ${n(r)} 0 1 0 ${n(ix2)} ${n(iy2)}A${n(ri)} ${n(ri)} 0 0 1 ${n(ix1)} ${n(iy1)}Z`;
  return g(halo + path(dPath, url('lvMoon'), stroke(line, Math.max(2.5, r * 0.06))) + shine(x - r * 0.55, y - r * 0.2, r * 0.18, r * 0.1, -60));
}

/** Twinkling night stars (sparkles + dots) in a box. */
export function skyStars(seed: number, count: number, box: Box, color = '#FFF6D6'): string {
  const r = rng(seed + 3);
  return g(
    scatter(seed, count, box, 26)
      .map(([x, y], i) => (i % 4 === 0 ? sparkle(x, y, 6 + r() * 4, color, 0.95) : circle(x, y, 1.3 + r() * 1.3, color, { opacity: n(0.55 + r() * 0.4) })))
      .join(''),
  );
}

/** Stylised curly cloud (soft outline and two spiral curls). ≈ 180 wide × 64 tall at s = 1. */
export function swirlCloud(x: number, y: number, s = 1, o: { fill?: string; shade?: string; line?: string; flip?: boolean; opacity?: number } = {}): string {
  const fill = o.fill ?? '#FFFFFF';
  const shade = o.shade ?? '#E9E3FB';
  const line = o.line ?? '#C9BEEF';
  const body = 'M-80 14C-94 14 -96 -4 -82 -8C-86 -26 -62 -32 -50 -22C-46 -44 -14 -50 -4 -30C6 -52 42 -50 46 -26C60 -36 84 -26 78 -8C92 -6 94 14 80 14Z';
  let a = g(path(body, shade), { transform: 'translate(0 6)' });
  a += path(body, fill, stroke(line, 3));
  a += path('M-58 4c-4 -14 16 -18 18 -6c1 8 -10 9 -10 2M8 -6c-4 -14 16 -18 18 -6c1 8 -10 9 -10 2M48 6c-2 -10 12 -12 13 -4', 'none', { ...stroke(line, 3), opacity: 0.9 });
  a += ellipse(-34, -26, 12, 5, '#FFFFFF', { opacity: 0.9, transform: 'rotate(-18 -34 -26)' });
  return g(place(a, x, y, s, !!o.flip), { opacity: o.opacity });
}

/* ------------------------------------------------------------------ mountains & mist */

export type MountainShape = 'peak' | 'round' | 'karst';

export interface MountainOpts {
  /** 'peak' (pointy, snowy), 'round' (soft hill) or 'karst' (tall rounded tower). */
  shape?: MountainShape;
  fill?: string;
  /** Outline colour, or false for a soft unoutlined silhouette (default). */
  line?: string | false;
  /** Snow cap: true (30 % of the height), a fraction 0–0.8, or false. */
  snow?: boolean | number;
  /** Shade the right-hand flank (light from the upper left). Default true. */
  shade?: boolean;
}

function peakCurve(shape: MountainShape, w: number, h: number): C4 {
  if (shape === 'round')
    return [
      [-w / 2, 0],
      [-w * 0.42, -h * 0.78],
      [-w * 0.2, -h],
      [0, -h],
    ];
  if (shape === 'karst')
    return [
      [-w / 2, 0],
      [-w * 0.42, -h * 0.5],
      [-w * 0.36, -h],
      [0, -h],
    ];
  return [
    [-w / 2, 0],
    [-w * 0.27, -h * 0.32],
    [-w * 0.1, -h * 0.97],
    [0, -h],
  ];
}

/** One mountain standing on (x, base), `w` wide and `h` tall, optionally snow-capped. */
export function mountain(x: number, base: number, w: number, h: number, o: MountainOpts = {}): string {
  const c = peakCurve(o.shape ?? 'peak', w, h);
  const fill = o.fill ?? url('lvMtnFar');
  const right: C4 = [c[3], [-c[2][0], c[2][1]], [-c[1][0], c[1][1]], [w / 2, 0]];
  const d = `M${n(c[0][0])} 0C${n(c[1][0])} ${n(c[1][1])} ${n(c[2][0])} ${n(c[2][1])} 0 ${n(-h)}C${n(right[1][0])} ${n(right[1][1])} ${n(right[2][0])} ${n(right[2][1])} ${n(w / 2)} 0Z`;
  let a = path(d, fill, o.line ? stroke(o.line, 3) : {});
  if (o.shade !== false) a += path(`M0 ${n(-h)}C${n(right[1][0])} ${n(right[1][1])} ${n(right[2][0])} ${n(right[2][1])} ${n(w / 2)} 0L${n(w * 0.1)} 0Q${n(w * 0.05)} ${n(-h * 0.5)} 0 ${n(-h)}Z`, P.ink, { opacity: 0.06 });
  if (o.snow) {
    const k = Math.max(0.05, Math.min(0.8, o.snow === true ? 0.3 : o.snow));
    const capY = -h * (1 - k);
    const left: Pt[] = [];
    for (let i = 0; i <= 40; i++) {
      const p = cub(c, i / 40);
      if (p[1] <= capY) left.push(p);
    }
    if (left.length > 1) {
      const xl = left[0][0];
      const yl = left[0][1];
      const rightPts = [...left].reverse().map(([px, py]) => [-px, py] as Pt);
      const span = -xl * 2;
      let drip = '';
      const segs = 4;
      for (let i = 0; i < segs; i++) {
        const x0 = -xl - (span / segs) * i;
        const x1 = -xl - (span / segs) * (i + 1);
        drip += `Q${n((x0 + x1) / 2)} ${n(yl + (i % 2 ? -h * 0.03 : h * 0.07))} ${n(x1)} ${n(yl + (i % 2 ? 0 : h * 0.02))}`;
      }
      a += path(`M${pts(left)}L${pts(rightPts)}${drip}Z`, V.snow, stroke(V.snowLine, 2.5));
      a += path(`M${n(left[Math.floor(left.length * 0.35)][0] + 4)} ${n(left[Math.floor(left.length * 0.35)][1])}Q${n(-w * 0.02)} ${n(-h * 0.92)} ${n(-w * 0.01)} ${n(-h * 0.97)}`, 'none', { ...stroke('#FFFFFF', 3), opacity: 0.9 });
      a += path(`M0 ${n(-h)}L${pts(rightPts.slice(0, Math.max(2, Math.floor(rightPts.length * 0.9))))}L${n(rightPts[rightPts.length - 1][0] * 0.3)} ${n(yl + h * 0.03)}Z`, '#DCD8F6', { opacity: 0.55 });
    }
  }
  return place(a, x, base, 1);
}

/** A soft white mist band centred on y (fades out above and below). */
export function mist(y: number, o: { w?: number; h?: number; time?: Time; opacity?: number } = {}): string {
  const w = o.w ?? 800;
  const h = o.h ?? 60;
  return rect(-10, y - h / 2, w + 20, h, 0, url(o.time === 'night' ? 'lvMistN' : 'lvMist'), { opacity: o.opacity });
}

/**
 * Layered valley backdrop: far snowy peaks, misty tall rounded mountains, then soft green hills,
 * all standing on `base` (cover the bottom with `meadow()` or water). ≈ 300 tall at height 1.
 */
export function mistyMountains(base: number, o: { w?: number; time?: Time; seed?: number; snow?: boolean; layers?: 1 | 2 | 3; height?: number } = {}): string {
  const w = o.w ?? 800;
  const time = o.time ?? 'day';
  const k = o.height ?? 1;
  const r = rng(o.seed ?? 4);
  const [far, mid, near] = MTN[time].map(url);
  const layers = o.layers ?? 3;
  let s = '';
  const nFar = Math.max(3, Math.round(w / 210));
  for (let i = 0; i < nFar; i++) {
    const x = (w / nFar) * (i + 0.5) + (r() - 0.5) * 70;
    s += mountain(x, base, (250 + r() * 110) * Math.max(0.8, k), (190 + r() * 100) * k, { fill: far, snow: o.snow === false ? false : 0.24 + r() * 0.1 });
  }
  s += mist(base - 70 * k, { w, h: 90 * k, time });
  if (layers > 1) {
    const nMid = Math.max(5, Math.round(w / 95));
    for (let i = 0; i < nMid; i++) {
      const x = (w / nMid) * (i + 0.5) + (r() - 0.5) * 60;
      s += mountain(x, base, (96 + r() * 90) * Math.max(0.8, k), (64 + r() * 100) * k, { shape: i % 3 === 1 ? 'round' : 'karst', fill: mid });
    }
    s += mist(base - 26 * k, { w, h: 60 * k, time });
  }
  if (layers > 2) {
    const nNear = Math.max(3, Math.round(w / 240));
    for (let i = 0; i < nNear; i++) {
      const x = (w / nNear) * (i + 0.5) + (r() - 0.5) * 80;
      s += mountain(x, base + 6, (280 + r() * 120) * Math.max(0.8, k), (44 + r() * 30) * k, { shape: 'round', fill: near });
    }
  }
  return g(s);
}

/* ------------------------------------------------------------------ ground & water */

export interface MeadowOpts {
  w?: number;
  /** Bottom of the picture. */
  h?: number;
  time?: Time;
  seed?: number;
  /** How hilly the top edge is. */
  wave?: number;
  /** Little grass strokes. Default true. */
  tufts?: boolean;
  /** Number of tiny dot-flowers (default w / 60). */
  flowers?: number;
  flowerColors?: string[];
}

/** Grassy valley floor from a wavy top edge around y down to the bottom. */
export function meadow(y: number, o: MeadowOpts = {}): string {
  const w = o.w ?? 800;
  const h = o.h ?? 600;
  const time = o.time ?? 'day';
  const seed = o.seed ?? 6;
  const edge = wavyEdge(-10, w + 10, y, o.wave ?? 12, seed, Math.max(4, Math.round(w / 160)));
  let s = path(`${edge}V${h + 10}H-10Z`, url(GRASS[time]));
  s += path(edge, 'none', { ...stroke(time === 'night' ? '#A3AEE0' : '#E3F7CF', 4), opacity: 0.9 });
  const r = rng(seed + 4);
  const tuftC = time === 'night' ? '#4F5C9E' : time === 'sunset' ? '#86AE7E' : V.grassDeep;
  if (o.tufts !== false) {
    for (let i = 0; i < Math.round(w / 46); i++) {
      const x = 10 + r() * (w - 20);
      const yy = y + 24 + r() * Math.max(10, h - y - 34);
      const k = 0.6 + ((yy - y) / Math.max(1, h - y)) * 0.7;
      s += path(`M${n(x - 6 * k)} ${n(yy)}l${n(-3 * k)} ${n(-9 * k)}M${n(x)} ${n(yy)}l0 ${n(-12 * k)}M${n(x + 6 * k)} ${n(yy)}l${n(3 * k)} ${n(-9 * k)}`, 'none', { ...stroke(tuftC, 2.6 * k), opacity: 0.6 });
    }
  }
  const cols = o.flowerColors ?? ['#FFFFFF', '#FFC4D8', '#FFE38A', '#D8C6FF'];
  const fc = o.flowers ?? Math.round(w / 60);
  for (let i = 0; i < fc; i++) {
    const x = 10 + r() * (w - 20);
    const yy = y + 20 + r() * Math.max(10, h - y - 30);
    const c = cols[i % cols.length];
    const k = 0.7 + ((yy - y) / Math.max(1, h - y)) * 0.6;
    for (let p = 0; p < 4; p++) {
      const [px, py] = polar(x, yy, 3 * k, p * 90 + 45);
      s += circle(px, py, 2.4 * k, c, { opacity: time === 'night' ? 0.55 : 0.95 });
    }
    s += circle(x, yy, 1.6 * k, '#FFD66B', { opacity: time === 'night' ? 0.55 : 1 });
  }
  return s;
}

/** A soft dirt path winding from (x0, y0) (far, narrow) to (x1, y1) (near, wide). */
export function valleyPath(x0: number, y0: number, x1: number, y1: number, o: { w0?: number; w1?: number; bend?: number; color?: string; stones?: boolean } = {}): string {
  const w0 = o.w0 ?? 24;
  const w1 = o.w1 ?? 120;
  const bend = o.bend ?? 80;
  const color = o.color ?? V.path;
  const ln = darken(color, 0.22);
  const mx = (x0 + x1) / 2 + bend;
  const my = (y0 + y1) / 2;
  const d = `M${n(x0 - w0 / 2)} ${n(y0)}Q${n(mx - (w0 + w1) / 4)} ${n(my)} ${n(x1 - w1 / 2)} ${n(y1)}L${n(x1 + w1 / 2)} ${n(y1)}Q${n(mx + (w0 + w1) / 4)} ${n(my)} ${n(x0 + w0 / 2)} ${n(y0)}Z`;
  let s = path(d, color, stroke(ln, 3));
  if (o.stones !== false) {
    for (let i = 1; i < 6; i++) {
      const t = i / 6;
      const u = 1 - t;
      const cx = u * u * x0 + 2 * u * t * mx + t * t * x1;
      const cy = u * u * y0 + 2 * u * t * my + t * t * y1;
      const k = 0.4 + t * 0.9;
      s += ellipse(cx + (i % 2 ? -1 : 1) * 10 * k, cy, 9 * k, 4 * k, ln, { opacity: 0.35 });
    }
  }
  return s;
}

/** A river running across the picture, centred on y and `width` tall, with banks and ripples. */
export function river(y: number, o: { w?: number; width?: number; time?: Time; seed?: number; ripples?: boolean } = {}): string {
  const w = o.w ?? 800;
  const width = o.width ?? 90;
  const time = o.time ?? 'day';
  const seed = o.seed ?? 5;
  const seg = Math.max(5, Math.round(w / 130));
  const top = wavyEdge(-10, w + 10, y - width / 2, 6, seed, seg);
  const bottom = wavyEdge(w + 10, -10, y + width / 2, 8, seed + 3, seg);
  let s = path(`${top}${bottom.replace(/^M/, 'L')}Z`, url(WATER[time]));
  s += path(top, 'none', stroke(time === 'night' ? '#B8B6EA' : '#FFFFFF', 4));
  s += path(bottom, 'none', { ...stroke(time === 'night' ? '#4D5596' : V.grassLine, 3), opacity: 0.6 });
  if (o.ripples !== false) s += ripples(seed + 9, Math.round(w / 60), { x: 10, y: y - width / 2 + 10, w: w - 20, h: width - 20 }, time === 'night' ? '#C9C6F2' : '#FFFFFF');
  return s;
}

/** Little white ripple marks scattered on calm water. */
export function ripples(seed: number, count: number, box: Box, color = '#FFFFFF'): string {
  const r = rng(seed + 5);
  return g(
    scatter(seed, count, box, 34)
      .map(([x, y]) => {
        const k = 0.6 + ((y - box.y) / Math.max(1, box.h)) * 0.7;
        const w = (12 + r() * 10) * k;
        return path(`M${n(x - w)} ${n(y)}q${n(w / 2)} ${n(-6 * k)} ${n(w)} 0t${n(w)} 0`, 'none', { ...stroke(color, 2.6 * k), opacity: 0.75 });
      })
      .join(''),
  );
}

/** Mountain waterfall from `top` to `base`, `w` wide, with foam puffs at the bottom. */
export function waterfall(x: number, top: number, base: number, w: number, o: { time?: Time } = {}): string {
  const time = o.time ?? 'day';
  const hw = w / 2;
  let s = path(`M${n(x - hw)} ${n(top + 10)}Q${n(x - hw)} ${n(top)} ${n(x - hw + 10)} ${n(top)}H${n(x + hw - 10)}Q${n(x + hw)} ${n(top)} ${n(x + hw)} ${n(top + 10)}V${n(base)}H${n(x - hw)}Z`, url(WATER[time]), stroke(V.waterLine, 3));
  const r = rng(Math.round(x + top));
  for (let i = 0; i < Math.max(2, Math.round(w / 14)); i++) {
    const lx = x - hw + 8 + ((w - 16) * (i + 0.5)) / Math.max(2, Math.round(w / 14));
    const y0 = top + 10 + r() * 20;
    s += path(`M${n(lx)} ${n(y0)}V${n(base - 10 - r() * 30)}`, 'none', { ...stroke('#FFFFFF', 3), opacity: 0.75, 'stroke-dasharray': `${n(20 + r() * 30)} ${n(10 + r() * 14)}` });
  }
  const foam: Array<[number, number, number]> = [-0.6, -0.2, 0.2, 0.6].map((f, i) => [x + f * hw * 1.2, base - 4 - (i % 2) * 6, hw * 0.42 + 6]);
  s += foam.map(([fx, fy, fr]) => circle(fx, fy, fr, '#FFFFFF', stroke('#D8F1F6', 2.5))).join('') + foam.map(([fx, fy, fr]) => circle(fx, fy, fr - 2, '#FFFFFF')).join('');
  return s;
}

/* ------------------------------------------------------------------ koi pond & stones */

/** Lily-pad slots inside a pond (fractions of rx, ry), in the order they are added. */
const LILY_SLOTS: Pt[] = [
  [-0.56, -0.22],
  [0.52, 0.28],
  [-0.2, 0.48],
  [0.16, -0.46],
  [0.64, -0.2],
  [-0.64, 0.3],
  [0.02, 0.06],
];

/** Scene positions of the first `count` lily pads of `koiPond(cx, cy, rx, ry)`. */
export function pondLilyPoints(cx: number, cy: number, rx: number, ry: number, count: number): Pt[] {
  return LILY_SLOTS.slice(0, Math.max(0, Math.min(LILY_SLOTS.length, count))).map(([fx, fy]) => [n(cx + fx * rx), n(cy + fy * ry)] as Pt);
}

export interface PondOpts {
  time?: Time;
  /** Ring of rounded rim stones. Default true. */
  rim?: boolean;
  /** Lily pads (0–7). Default 3. */
  lilies?: number;
  /** Water-lily flower colour on every other pad, or false. */
  lilyFlower?: string | false;
  ripples?: boolean;
  seed?: number;
}

/** Oval koi pond centred on (cx, cy). Add `koiGroup()` / Goldie on top. */
export function koiPond(cx: number, cy: number, rx: number, ry: number, o: PondOpts = {}): string {
  const time = o.time ?? 'day';
  let s = ellipse(cx, cy + ry * 0.08, rx * 1.06, ry * 1.1, '#6F64B0', { opacity: 0.12 });
  s += ellipse(cx, cy, rx, ry, url(WATER[time]), stroke(V.waterLine, 3.5));
  s += ellipse(cx + rx * 0.05, cy + ry * 0.14, rx * 0.72, ry * 0.6, V.waterDeep, { opacity: 0.22 });
  s += path(`M${n(cx - rx * 0.62)} ${n(cy - ry * 0.5)}Q${n(cx - rx * 0.2)} ${n(cy - ry * 0.82)} ${n(cx + rx * 0.3)} ${n(cy - ry * 0.7)}`, 'none', { ...stroke('#FFFFFF', 4), opacity: 0.6 });
  if (o.ripples !== false) s += ripples((o.seed ?? 2) + 11, Math.max(2, Math.round(rx / 50)), { x: cx - rx * 0.55, y: cy - ry * 0.4, w: rx * 1.1, h: ry * 0.8 }, time === 'night' ? '#C9C6F2' : '#FFFFFF');
  pondLilyPoints(cx, cy, rx, ry, o.lilies ?? 3).forEach(([lx, ly], i) => (s += lilyPad(lx, ly, Math.max(0.5, Math.min(1.1, rx / 220)), { rot: i * 47, flower: o.lilyFlower === false ? false : i % 2 === 0 ? (o.lilyFlower ?? '#FFC4D8') : false })));
  if (o.rim !== false) {
    const count = Math.max(10, Math.round((rx + ry) / 13));
    const r = rng((o.seed ?? 2) + 7);
    const tones = [V.stone, '#ECE8FA', '#D2CCEE', '#E4DFF6'];
    const stones = range(count).map((i) => {
      const a = (i / count) * Math.PI * 2 + r() * 0.1;
      return { x: cx + Math.cos(a) * rx * 1.01, y: cy + Math.sin(a) * ry * 1.03, w: 13 + r() * 8, h: 8 + r() * 4, c: tones[i % tones.length] };
    });
    stones.sort((p, q) => p.y - q.y);
    for (const st of stones) s += ellipse(st.x, st.y + 2.5, st.w, st.h, V.stoneDeep, stroke(V.stoneLine, 2.4)) + ellipse(st.x, st.y, st.w, st.h, st.c, stroke(V.stoneLine, 2.4)) + ellipse(st.x - st.w * 0.3, st.y - st.h * 0.35, st.w * 0.3, st.h * 0.22, '#FFFFFF', { opacity: 0.7 });
  }
  return s;
}

/** One flat stepping stone centred on (x, y). ≈ 70 wide at s = 1. */
export function steppingStone(x: number, y: number, s = 1, color: string = V.stone): string {
  const ln = darken(color, 0.38);
  const a = ellipse(0, 6, 35, 14, darken(color, 0.16), stroke(ln, 3)) + ellipse(0, 0, 35, 14, color, stroke(ln, 3)) + ellipse(-12, -4, 12, 4, '#FFFFFF', { opacity: 0.7 });
  return place(a, x, y, s);
}

/** A row of stepping stones at the given points (scale grows a little towards the front). */
export function steppingStones(points: readonly Pt[], s = 1, color: string = V.stone): string {
  return points.map(([x, y], i) => steppingStone(x, y, s * (0.9 + (i % 3) * 0.06), color)).join('');
}

/** Lumpy garden rock on (x, base). Moss cap and/or snow cap optional. */
export function gardenRock(x: number, base: number, w: number, h: number, o: { fill?: string; moss?: string | false; snow?: boolean; flip?: boolean } = {}): string {
  const fill = o.fill ?? url('lvStone');
  const ln = o.fill ? darken(o.fill, 0.36) : V.stoneLine;
  const hw = w / 2;
  const d = `M${n(-hw)} 0C${n(-hw - 6)} ${n(-h * 0.6)} ${n(-hw * 0.6)} ${n(-h)} ${n(-hw * 0.1)} ${n(-h)}C${n(hw * 0.3)} ${n(-h * 1.04)} ${n(hw * 0.5)} ${n(-h * 0.8)} ${n(hw * 0.7)} ${n(-h * 0.78)}C${n(hw + 4)} ${n(-h * 0.72)} ${n(hw + 6)} ${n(-h * 0.3)} ${n(hw)} 0Z`;
  let a = vshadow(0, 0, hw * 1.05, Math.max(4, h * 0.08)) + path(d, fill, stroke(ln, 3.5));
  a += path(`M${n(hw * 0.2)} ${n(-h * 0.7)}Q${n(hw * 0.5)} ${n(-h * 0.4)} ${n(hw * 0.4)} ${n(-h * 0.12)}`, 'none', { ...stroke(ln, 2.4), opacity: 0.35 });
  const cap = `M${n(-hw * 0.72)} ${n(-h * 0.78)}C${n(-hw * 0.5)} ${n(-h * 1.02)} ${n(hw * 0.4)} ${n(-h * 1.06)} ${n(hw * 0.62)} ${n(-h * 0.8)}Q${n(hw * 0.4)} ${n(-h * 0.7)} ${n(hw * 0.2)} ${n(-h * 0.76)}Q${n(0)} ${n(-h * 0.66)} ${n(-hw * 0.2)} ${n(-h * 0.76)}Q${n(-hw * 0.5)} ${n(-h * 0.68)} ${n(-hw * 0.72)} ${n(-h * 0.78)}Z`;
  if (o.moss) a += path(cap, o.moss, stroke(darken(o.moss, 0.32), 2.6));
  if (o.snow) a += path(cap, '#FFFFFF', stroke(V.snowLine, 2.6));
  a += shine(-hw * 0.4, -h * 0.72, w * 0.12, h * 0.08, -30, 0.5);
  return place(a, x, base, 1, !!o.flip);
}

/* ------------------------------------------------------------------ blossoms & plants */

/** Cherry-blossom flower centred on (x, y): `petals` notched petals (4–8, default 5). */
export function blossom(x: number, y: number, r: number, color: string = V.blossom, o: { petals?: number; center?: string; rot?: number; line?: string } = {}): string {
  const k = Math.max(3, Math.min(8, o.petals ?? 5));
  const ln = o.line ?? darken(color === '#FFFFFF' ? '#F0C6D8' : color, 0.26);
  const petal = `M0 0C${n(-r * 0.62)} ${n(-r * 0.28)} ${n(-r * 0.58)} ${n(-r * 0.98)} ${n(-r * 0.17)} ${n(-r)}L0 ${n(-r * 0.8)}L${n(r * 0.17)} ${n(-r)}C${n(r * 0.58)} ${n(-r * 0.98)} ${n(r * 0.62)} ${n(-r * 0.28)} 0 0Z`;
  let a = '';
  for (let i = 0; i < k; i++) a += path(petal, color, { ...stroke(ln, Math.max(1, r * 0.09)), transform: `rotate(${n((o.rot ?? 0) + (i * 360) / k)})` });
  for (let i = 0; i < k; i++) {
    const [px, py] = polar(0, 0, r * 0.42, (o.rot ?? 0) + (i * 360) / k - 90);
    a += path(`M0 0L${n(px)} ${n(py)}`, 'none', { ...stroke(darken(color === '#FFFFFF' ? '#F7B6CE' : color, 0.12), Math.max(0.8, r * 0.06)), opacity: 0.7 });
  }
  a += circle(0, 0, r * 0.24, o.center ?? '#FFE38A', stroke(darken(o.center ?? '#FFE38A', 0.3), Math.max(0.8, r * 0.06)));
  return place(a, x, y, 1);
}

/** One drifting petal centred on (x, y). */
export function petal(x: number, y: number, s = 1, color: string = V.blossom, rot = 0): string {
  const ln = darken(color, 0.22);
  return place(path('M0 -7C5 -6 7 1 3 6L0 4L-3 6C-7 1 -5 -6 0 -7Z', color, stroke(ln, 1.4)), x, y, s, false, rot);
}

/** Deterministic drifting petals in a box (identical in both pictures). */
export function fallingPetals(seed: number, count: number, box: Box, colors: string[] = [V.blossom, V.blossomLight, V.blossomDeep]): string {
  const r = rng(seed + 17);
  return g(
    scatter(seed, count, box, 24)
      .map(([x, y], i) => petal(x, y, 0.8 + r() * 0.6, colors[i % colors.length], r() * 360))
      .join(''),
  );
}

/** Flower slots on the blossom-tree canopy (local, s = 1, before flip), in the order they are added. */
export const BLOSSOM_SLOTS: Pt[] = [
  [-62, -166],
  [30, -200],
  [76, -148],
  [-90, -118],
  [4, -150],
  [-28, -204],
  [92, -112],
  [-44, -126],
  [50, -118],
  [-76, -150],
  [60, -176],
  [-10, -112],
  [22, -168],
  [-50, -184],
];

/** Scene centres of the first `count` canopy flowers of `blossomTree(x, base, s, { flip })`. */
export function blossomTreeFlowerPoints(x: number, base: number, s: number, count: number, flip = false): Pt[] {
  return BLOSSOM_SLOTS.slice(0, Math.max(0, Math.min(BLOSSOM_SLOTS.length, count))).map(([fx, fy]) => [n(x + (flip ? -fx : fx) * s), n(base + fy * s)] as Pt);
}

export interface BlossomTreeOpts {
  /** Canopy colour (pink by default; try white, deep pink or lilac). */
  blossom?: string;
  /** Clear five-petal flowers dotted on the canopy (0–14). Default 8. */
  flowers?: number;
  /** Colour of those flowers (defaults to a very pale tint of the canopy). */
  flowerColor?: string;
  /** Petals on each canopy flower (4–8). Default 5. */
  petals?: number;
  /** Petals drifting under the canopy (0–14). Default 5. */
  falling?: number;
  /** Hang paper lanterns from the lower branches (colours, up to 3). */
  lanterns?: string[];
  flip?: boolean;
  seed?: number;
  shadow?: boolean;
}

/** Cherry blossom tree on (x, base). ≈ 230 wide × 240 tall at s = 1. */
export function blossomTree(x: number, base: number, s: number, o: BlossomTreeOpts = {}): string {
  const bl = o.blossom ?? V.blossom;
  const ln = darken(bl === '#FFFFFF' ? '#F2C8DA' : bl, 0.3);
  const light = lighten(bl, 0.5);
  const deep = darken(bl, 0.08);
  let a = o.shadow === false ? '' : vshadow(0, 0, 90, 12);
  // trunk + branches: all outlines first, then all fills (no seams at the joints)
  const limbs: Array<[string, number]> = [
    ['M0 0C-4 -40 6 -70 0 -104', 22],
    ['M0 -92C-14 -110 -36 -120 -58 -140', 12],
    ['M2 -96C16 -116 36 -128 56 -148', 12],
    ['M0 -100C2 -126 -4 -150 -8 -176', 10],
    ['M-30 -116L-44 -96', 7],
    ['M34 -124L52 -106', 7],
  ];
  a += limbs.map(([d, w]) => path(d, 'none', stroke(V.barkLine, w + 7))).join('');
  a += path('M-16 2Q0 -8 16 2', 'none', stroke(V.barkLine, 10));
  a += limbs.map(([d, w]) => path(d, 'none', stroke(V.bark, w))).join('');
  a += path('M-4 -12C-6 -40 0 -64 -4 -88', 'none', { ...stroke('#FFFFFF', 3), opacity: 0.35 }) + path('M6 -20Q8 -30 4 -40M-2 -60Q2 -66 0 -74', 'none', { ...stroke(V.barkLine, 2.2), opacity: 0.5 });
  // canopy
  const puffs: Array<[number, number, number]> = [
    [-74, -150, 44],
    [-34, -186, 50],
    [24, -192, 50],
    [72, -154, 44],
    [0, -146, 52],
    [-96, -116, 30],
    [98, -118, 30],
    [-46, -120, 36],
    [48, -122, 36],
    [-4, -214, 32],
  ];
  a += puffs.map(([cx, cy, r]) => circle(cx, cy, r + 2, ln)).join('');
  a += puffs.map(([cx, cy, r]) => circle(cx, cy, r - 2, bl)).join('');
  a += puffs.filter(([, cy]) => cy > -140).map(([cx, cy, r]) => ellipse(cx + r * 0.1, cy + r * 0.42, r * 0.7, r * 0.34, deep, { opacity: 0.55 })).join('');
  a += puffs.filter(([, cy]) => cy < -130).map(([cx, cy, r]) => circle(cx - r * 0.24, cy - r * 0.26, r * 0.46, light, { opacity: 0.75 })).join('');
  a += shine(-40, -206, 16, 8, -25, 0.55);
  // lanterns hanging under the canopy
  (o.lanterns ?? []).slice(0, 3).forEach((c, i) => {
    const [lx, ly] = ([[-70, -100], [70, -102], [-6, -98]] as Pt[])[i];
    a += paperLantern(lx, ly, 0.42, { color: c, cord: 10, lit: true, glow: false });
  });
  const fl = o.flowerColor ?? lighten(bl, 0.62);
  blossomTreeFlowerPoints(0, 0, 1, o.flowers ?? 8).forEach(([fx, fy], i) => (a += blossom(fx, fy, 11, fl, { petals: o.petals, rot: i * 23 })));
  // drifting petals
  const r = rng(o.seed ?? 3);
  const fallCount = Math.max(0, Math.min(14, o.falling ?? 5));
  for (let i = 0; i < fallCount; i++) a += petal(-100 + ((i * 53) % 200) + r() * 16, -84 + ((i * 31) % 70) + r() * 6, 1.1, i % 2 ? bl : light, r() * 360);
  return place(a, x, base, s, !!o.flip);
}

/** A bamboo leaf from (x, y), `len` long, pointing at angle `ang` (degrees, 0 = right). */
function bambooLeaf(x: number, y: number, len: number, ang: number, fill: string, line: string): string {
  const d = `M0 0C${n(len * 0.22)} ${n(-len * 0.2)} ${n(len * 0.68)} ${n(-len * 0.17)} ${n(len)} 0C${n(len * 0.68)} ${n(len * 0.17)} ${n(len * 0.22)} ${n(len * 0.2)} 0 0Z`;
  return g(path(d, fill, stroke(line, 2)) + path(`M2 0L${n(len * 0.85)} 0`, 'none', { ...stroke(line, 1.4), opacity: 0.5 }), { transform: `translate(${n(x)} ${n(y)}) rotate(${n(ang)})` });
}

/** Bamboo clump on (x, base): `stalks` (1–7) segmented stems up to `h` tall with leaf sprigs. */
export function bamboo(x: number, base: number, h: number, o: { stalks?: number; color?: string; leaf?: string; leaves?: boolean; seed?: number; flip?: boolean; shadow?: boolean } = {}): string {
  const color = o.color ?? V.bamboo;
  const ln = darken(color, 0.42);
  const node = darken(color, 0.3);
  const hl = lighten(color, 0.5);
  const leaf = o.leaf ?? V.leaf;
  const ll = darken(leaf, 0.4);
  const r = rng(o.seed ?? 5);
  const count = Math.max(1, Math.min(7, o.stalks ?? 3));
  const slots = [0, -24, 22, -44, 42, -12, 12].slice(0, count);
  let a = o.shadow === false ? '' : vshadow(0, 0, 30 + count * 9, 7);
  // back stalks first (outer slots), front stalks last
  const order = slots.map((sx, i) => ({ sx, i })).sort((p, q) => Math.abs(q.sx) - Math.abs(p.sx));
  for (const { sx, i } of order) {
    const hh = h * (0.78 + r() * 0.22) * (i === 0 ? 1 : 0.94);
    const lean = (r() - 0.5) * 18;
    const shade = Math.abs(sx) > 30 ? darken(color, 0.08) : color;
    const d = `M${n(sx)} 0L${n(sx + lean)} ${n(-hh)}`;
    a += path(d, 'none', stroke(ln, 15)) + path(d, 'none', stroke(shade, 10));
    a += path(`M${n(sx - 2.6)} -6L${n(sx + lean - 2.6)} ${n(-hh + 8)}`, 'none', { ...stroke(hl, 2.4), opacity: 0.75 });
    const seg = 30 + r() * 8;
    let k = 0;
    for (let yy = seg; yy < hh - 10; yy += seg, k++) {
      const px = sx + lean * (yy / hh);
      a += path(`M${n(px - 6.5)} ${n(-yy)}h13`, 'none', stroke(ln, 3.2)) + path(`M${n(px - 4)} ${n(-yy - 3)}h8`, 'none', { ...stroke(node, 2), opacity: 0.6 });
      if (o.leaves !== false && yy > hh * 0.42 && (k + i) % 3 === 0) {
        const side = (k + i) % 2 ? 1 : -1;
        const angs = side > 0 ? [12, 36, 60] : [168, 144, 120];
        [46, 40, 32].forEach((len, j) => (a += bambooLeaf(px + side * 3, -yy, len, angs[j], j === 1 ? lighten(leaf, 0.14) : leaf, ll)));
      }
    }
    // top sprig
    if (o.leaves !== false) a += bambooLeaf(sx + lean, -hh + 4, 34, -40, leaf, ll) + bambooLeaf(sx + lean, -hh + 4, 30, -140, lighten(leaf, 0.14), ll);
  }
  return place(a, x, base, 1, !!o.flip);
}

/** Pine with flat cloud-shaped needle pads on a twisting trunk, on (x, base). ≈ 190 wide × 200 tall at s = 1. */
export function cloudPine(x: number, base: number, s: number, o: { color?: string; pads?: number; flip?: boolean; snow?: boolean; shadow?: boolean } = {}): string {
  const color = o.color ?? V.pine;
  const ln = darken(color, 0.4);
  const count = Math.max(1, Math.min(5, o.pads ?? 4));
  const slots: Array<[number, number, number, string]> = [
    [-6, -186, 60, 'M2 -120C0 -150 -6 -166 -6 -176'],
    [-62, -128, 64, 'M-2 -104C-24 -112 -44 -120 -58 -126'],
    [58, -150, 58, 'M2 -128C22 -138 40 -144 54 -148'],
    [70, -84, 46, 'M4 -66C30 -72 50 -78 66 -82'],
    [-74, -64, 40, 'M-6 -50C-30 -54 -52 -58 -70 -62'],
  ];
  let a = o.shadow === false ? '' : vshadow(0, 0, 60, 9);
  const trunk = 'M-10 0C-4 -30 -18 -56 -4 -84C6 -104 -2 -124 2 -134';
  const used = slots.slice(0, count);
  a += path(trunk, 'none', stroke(V.barkLine, 24)) + used.map(([, , , d]) => path(d, 'none', stroke(V.barkLine, 13))).join('');
  a += path(trunk, 'none', stroke(V.bark, 17)) + used.map(([, , , d]) => path(d, 'none', stroke(V.bark, 7))).join('');
  a += path('M-12 -14C-8 -36 -16 -54 -8 -74', 'none', { ...stroke('#FFFFFF', 3), opacity: 0.3 });
  for (const [cx, cy, w] of used) {
    const pc: Array<[number, number, number]> = [
      [cx - w * 0.32, cy + w * 0.02, w * 0.22],
      [cx - w * 0.04, cy - w * 0.1, w * 0.28],
      [cx + w * 0.3, cy, w * 0.22],
    ];
    a += ellipse(cx, cy + w * 0.12, w * 0.56, w * 0.16, ln) + pc.map(([px, py, pr]) => circle(px, py, pr + 2, ln)).join('');
    a += ellipse(cx, cy + w * 0.1, w * 0.53, w * 0.13, color) + pc.map(([px, py, pr]) => circle(px, py, pr - 1.5, color)).join('');
    a += path(`M${n(cx - w * 0.36)} ${n(cy + w * 0.06)}q${n(w * 0.12)} ${n(-w * 0.06)} ${n(w * 0.24)} 0M${n(cx)} ${n(cy - w * 0.02)}q${n(w * 0.12)} ${n(-w * 0.06)} ${n(w * 0.24)} 0`, 'none', { ...stroke(ln, 2), opacity: 0.4 });
    if (o.snow) a += path(`M${n(cx - w * 0.5)} ${n(cy - w * 0.02)}C${n(cx - w * 0.4)} ${n(cy - w * 0.38)} ${n(cx + w * 0.3)} ${n(cy - w * 0.42)} ${n(cx + w * 0.48)} ${n(cy - w * 0.04)}Q${n(cx)} ${n(cy - w * 0.14)} ${n(cx - w * 0.5)} ${n(cy - w * 0.02)}Z`, '#FFFFFF', stroke(V.snowLine, 2));
    else a += circle(cx - w * 0.12, cy - w * 0.2, w * 0.1, lighten(color, 0.45), { opacity: 0.8 });
  }
  return place(a, x, base, s, !!o.flip);
}

/** Round tea bush on (x, base). ≈ 60 wide at s = 1. */
export function teaBush(x: number, base: number, s = 1, color: string = V.tea): string {
  const ln = darken(color, 0.4);
  const pc: Array<[number, number, number]> = [
    [-16, -14, 14],
    [0, -22, 17],
    [16, -14, 14],
  ];
  const a = vshadow(0, 0, 30, 5) + pc.map(([px, py, pr]) => circle(px, py, pr + 2, ln)).join('') + pc.map(([px, py, pr]) => circle(px, py, pr - 1.5, color)).join('') + path('M-20 -14l4 -4M-4 -26l4 -4M12 -18l4 -4M-8 -12l4 -4', 'none', { ...stroke(lighten(color, 0.5), 2.4) }) + path('M-28 -6Q0 2 28 -6', 'none', { ...stroke(ln, 2), opacity: 0.4 });
  return place(a, x, base, s);
}

/**
 * Terraced tea hill on (x, base): a rounded hill `w` wide striped with `rows` (2–7) curved rows of
 * clipped tea hedges. ≈ `w` wide × (rows · 30 + 20) tall.
 */
export function teaTerraces(x: number, base: number, w: number, o: { rows?: number; color?: string; time?: Time } = {}): string {
  const rows = Math.max(2, Math.min(7, o.rows ?? 4));
  const night = o.time === 'night';
  const color = o.color ?? (night ? '#8FA6D6' : V.tea);
  const soil = night ? '#6C7FBA' : o.time === 'sunset' ? '#D2D9A8' : '#D3EDB4';
  const ln = darken(color, 0.42);
  const rowH = 30;
  const H = rows * rowH + 20;
  const c: C4 = [
    [-w / 2, 0],
    [-w * 0.3, -H * 1.34],
    [w * 0.3, -H * 1.34],
    [w / 2, 0],
  ];
  let a = path(`M${n(-w / 2)} 0C${n(c[1][0])} ${n(c[1][1])} ${n(c[2][0])} ${n(c[2][1])} ${n(w / 2)} 0Z`, soil, stroke(darken(soil, 0.35), 3));
  const left = range(81).map((i) => cub(c, i / 160));
  const halfAt = (yy: number): number => {
    for (const [px, py] of left) if (py <= yy) return -px;
    return 0;
  };
  const bw = rowH * 0.64;
  for (let i = rows - 1; i >= 0; i--) {
    const yy = -(i + 0.6) * rowH;
    const hw = halfAt(yy - bw * 0.3) - 4;
    if (hw < 14) continue;
    const d = `M${n(-hw)} ${n(yy)}Q0 ${n(yy + Math.min(14, hw * 0.12) * 2)} ${n(hw)} ${n(yy)}`;
    a += path(d, 'none', stroke(ln, bw + 5)) + path(d, 'none', stroke(color, bw));
    a += path(d, 'none', { ...stroke(lighten(color, 0.5), 3.4), 'stroke-dasharray': '2 10', transform: `translate(0 ${n(-bw * 0.22)})` });
  }
  a += path(`M${n(-w * 0.3)} ${n(-H * 0.62)}Q${n(-w * 0.16)} ${n(-H * 0.94)} 0 ${n(-H * 0.99)}`, 'none', { ...stroke('#FFFFFF', 4), opacity: 0.3 });
  return place(a, x, base, 1);
}

/** A tuft of grass blades on (x, base). */
export function grassTuft(x: number, base: number, s = 1, color: string = V.grassDeep): string {
  const ln = darken(color, 0.3);
  const d = 'M-10 0Q-14 -14 -20 -20M-4 0Q-6 -18 -8 -28M2 0Q4 -20 2 -32M8 0Q12 -16 18 -24M12 0Q18 -8 24 -12';
  return place(path(d, 'none', stroke(ln, 6)) + path(d, 'none', stroke(color, 3)), x, base, s);
}

/** Pond reeds on (x, base): `count` blades (2–8), with brown cattail tops when `cattails`. */
export function reeds(x: number, base: number, s = 1, o: { count?: number; color?: string; cattails?: boolean; flip?: boolean } = {}): string {
  const color = o.color ?? '#9BD9A0';
  const ln = darken(color, 0.4);
  const count = Math.max(2, Math.min(8, o.count ?? 5));
  let back = '';
  let tops = '';
  for (let i = 0; i < count; i++) {
    const t = count === 1 ? 0.5 : i / (count - 1);
    const bx = -16 + 32 * t;
    const h = 70 + ((i * 37) % 4) * 14;
    const lean = (t - 0.5) * 36;
    const d = `M${n(bx)} 0Q${n(bx + lean * 0.2)} ${n(-h * 0.6)} ${n(bx + lean)} ${n(-h)}`;
    back += path(d, 'none', stroke(ln, 7)) + path(d, 'none', stroke(i % 2 ? lighten(color, 0.15) : color, 3.6));
    if (o.cattails !== false && i % 2 === 1) tops += g(rect(-4.5, -16, 9, 22, 4.5, '#C89A78', stroke('#8E6448', 2.2)), { transform: `translate(${n(bx + lean * 0.86)} ${n(-h * 0.86)}) rotate(${n(lean * 0.6)})` });
  }
  return place(back + tops, x, base, s, !!o.flip);
}

/** Floating lily pad centred on (x, y), with an optional water-lily flower. ≈ 64 wide at s = 1. */
export function lilyPad(x: number, y: number, s = 1, o: { color?: string; flower?: string | false; rot?: number } = {}): string {
  const color = o.color ?? '#9ADBA0';
  const ln = darken(color, 0.4);
  const rx = 32;
  const ry = 15;
  const a1 = (-100 * Math.PI) / 180;
  const a2 = (-78 * Math.PI) / 180;
  const p1: Pt = [Math.cos(a1) * rx, Math.sin(a1) * ry];
  const p2: Pt = [Math.cos(a2) * rx, Math.sin(a2) * ry];
  let a = ellipse(0, 3, rx, ry, darken(color, 0.18), { opacity: 0.6 });
  a += path(`M0 2L${n(p1[0])} ${n(p1[1])}A${rx} ${ry} 0 1 0 ${n(p2[0])} ${n(p2[1])}Z`, color, stroke(ln, 2.6));
  a += path('M0 2L-24 -4M0 2L-18 10M0 2L14 11M0 2L26 0', 'none', { ...stroke(ln, 1.6), opacity: 0.45 });
  a += ellipse(-12, -6, 9, 3, '#FFFFFF', { opacity: 0.5 });
  if (o.flower) {
    const fcol = o.flower;
    const fl = darken(fcol, 0.28);
    let f = '';
    for (const [ang, len, w] of [
      [-150, 18, 6],
      [-30, 18, 6],
      [-125, 20, 6.5],
      [-55, 20, 6.5],
      [-90, 21, 7],
      [-105, 16, 6],
      [-75, 16, 6],
    ] as const) {
      const [ex, ey] = polar(0, -2, len, ang);
      f += path(`M0 -2Q${n(ex * 0.5 - w)} ${n(ey * 0.5 - 2)} ${n(ex)} ${n(ey)}Q${n(ex * 0.5 + w)} ${n(ey * 0.5)} 0 -2Z`, ang === -90 ? lighten(fcol, 0.3) : fcol, stroke(fl, 1.8));
    }
    f += ellipse(0, -4, 5, 2.6, '#FFE38A', stroke('#E2A23A', 1.4));
    a += g(f, { transform: 'translate(4 -2)' });
  }
  return place(a, x, y, s, false, o.rot ? ((o.rot % 30) - 15) * 0.4 : 0);
}

/** Flower slots on `flowerBush` (local, s = 1). */
export const BUSH_FLOWER_SLOTS: Pt[] = [
  [-26, -40],
  [12, -54],
  [34, -30],
  [-6, -26],
  [-40, -20],
  [22, -12],
  [-16, -58],
  [42, -50],
  [-50, -38],
];

/** Scene centres of the first `count` flowers of `flowerBush(x, base, s)`. */
export function flowerBushPoints(x: number, base: number, s: number, count: number, flip = false): Pt[] {
  return BUSH_FLOWER_SLOTS.slice(0, Math.max(0, Math.min(BUSH_FLOWER_SLOTS.length, count))).map(([fx, fy]) => [n(x + (flip ? -fx : fx) * s), n(base + fy * s)] as Pt);
}

/** Round flowering bush on (x, base) with `flowers` (0–9) round blooms. ≈ 120 wide × 75 tall at s = 1. */
export function flowerBush(x: number, base: number, s = 1, o: { leaf?: string; flower?: string; flowers?: number; flip?: boolean } = {}): string {
  const leaf = o.leaf ?? '#8FD69A';
  const ln = darken(leaf, 0.4);
  const fc = o.flower ?? '#FF9EC4';
  const pc: Array<[number, number, number]> = [
    [-36, -26, 26],
    [-4, -42, 32],
    [32, -28, 28],
    [8, -18, 26],
    [-48, -14, 16],
    [52, -14, 16],
  ];
  let a = vshadow(0, 0, 64, 8);
  a += pc.map(([px, py, pr]) => circle(px, py, pr + 2, ln)).join('') + pc.map(([px, py, pr]) => circle(px, py, pr - 1.5, leaf)).join('');
  a += circle(-14, -54, 10, lighten(leaf, 0.45), { opacity: 0.8 }) + circle(-42, -36, 7, lighten(leaf, 0.45), { opacity: 0.7 });
  flowerBushPoints(0, 0, 1, o.flowers ?? 5).forEach(([fx, fy]) => {
    for (let p = 0; p < 5; p++) {
      const [px, py] = polar(fx, fy, 5.5, p * 72 - 90);
      a += circle(px, py, 5.2, fc, stroke(darken(fc, 0.28), 1.8));
    }
    for (let p = 0; p < 5; p++) {
      const [px, py] = polar(fx, fy, 5.5, p * 72 - 90);
      a += circle(px, py, 3.6, fc);
    }
    a += circle(fx, fy, 3, '#FFF2B0', stroke(darken(fc, 0.3), 1.2));
  });
  return place(a, x, base, s, !!o.flip);
}

/* ------------------------------------------------------------------ paper lanterns */

export type LanternShape = 'round' | 'oval' | 'tall' | 'drum';
export type LanternPattern = 'none' | 'stripes' | 'dots' | 'flower' | 'waves' | 'zigzag' | 'swirl';

export interface LanternOpts {
  color?: string;
  /** 'round' (default), 'oval', 'tall' (cylinder) or 'drum' (wide and short). */
  shape?: LanternShape;
  pattern?: LanternPattern;
  /** Colour of the pattern (default a warm cream). */
  patternColor?: string;
  /** Rib lines (1–7): vertical on round/oval, horizontal rings on tall/drum. Default 4. */
  ribs?: number;
  /** Lit from inside (warmer, lighter paper). */
  lit?: boolean;
  /** Soft glow halo (defaults to `lit`). */
  glow?: boolean;
  /** Tassel colour, or false. Defaults to the lantern colour. */
  tassel?: string | false;
  /** Cap colour (top and bottom rims). */
  cap?: string;
  /** Cord length above the top cap (0 for none). Default 16. */
  cord?: number;
}

const LANTERN_HALF: Record<LanternShape, Pt> = { round: [30, 27], oval: [24, 34], tall: [21, 40], drum: [36, 20] };
const LCAP = 7;

/** Scene centre of a lantern's paper body, for `paperLantern(x, y, s, o)` (hit areas / badges). */
export function lanternCenter(x: number, y: number, s = 1, o: Pick<LanternOpts, 'shape' | 'cord'> = {}): Pt {
  const hh = LANTERN_HALF[o.shape ?? 'round'][1];
  return [n(x), n(y + ((o.cord ?? 16) + LCAP + hh - 2) * s)];
}

/**
 * Paper lantern hanging from (x, y) (the top of its cord). Round ≈ 60 wide × 110 tall at s = 1
 * including cord (16) and tassel; the paper body centre is `lanternCenter()`.
 */
export function paperLantern(x: number, y: number, s = 1, o: LanternOpts = {}): string {
  const shape = o.shape ?? 'round';
  const [hw, hh] = LANTERN_HALF[shape];
  const color = o.color ?? V.red;
  const ln = darken(color, 0.36);
  const lit = !!o.lit;
  const capC = o.cap ?? '#F2C66E';
  const capL = darken(capC, 0.4);
  const cord = o.cord ?? 16;
  const cy = cord + LCAP + hh - 2;
  const round = shape === 'round' || shape === 'oval';
  const halfAt = (dy: number): number => (round ? hw * Math.sqrt(Math.max(0, 1 - (dy / hh) ** 2)) : hw * (0.78 + 0.24 * (1 - (dy / hh) ** 2)));
  const body = round
    ? `M${-hw} ${cy}A${hw} ${hh} 0 1 0 ${hw} ${cy}A${hw} ${hh} 0 1 0 ${-hw} ${cy}Z`
    : `M${n(-hw * 0.78)} ${cy - hh}C${n(-hw * 1.1)} ${n(cy - hh * 0.55)} ${n(-hw * 1.1)} ${n(cy + hh * 0.55)} ${n(-hw * 0.78)} ${cy + hh}H${n(hw * 0.78)}C${n(hw * 1.1)} ${n(cy + hh * 0.55)} ${n(hw * 1.1)} ${n(cy - hh * 0.55)} ${n(hw * 0.78)} ${cy - hh}Z`;
  let a = '';
  if (o.glow ?? lit) a += circle(0, cy, Math.max(hw, hh) * 2.5, url('lvLanternGlow'));
  if (cord > 0) a += path(`M0 0V${cord + 1}`, 'none', stroke('#9A7AA0', 2.2));
  a += rect(-hw * 0.5, cord, hw, LCAP, 2.5, capC, stroke(capL, 2.2));
  a += path(body, lit ? mix(color, '#FFF4D0', 0.3) : color, stroke(ln, 3));
  if (lit) a += ellipse(0, cy + hh * 0.05, hw * 0.6, hh * 0.62, '#FFF9DE', { opacity: 0.6 });
  // pattern
  const pc = o.patternColor ?? '#FFF4D6';
  const pl = darken(pc, 0.3);
  const m = Math.min(hw, hh);
  switch (o.pattern ?? 'none') {
    case 'stripes':
      for (const f of [-0.45, 0.45]) {
        const dy = hh * f;
        const half = halfAt(dy) - 1.6;
        a += path(`M${n(-half)} ${n(cy + dy)}Q0 ${n(cy + dy + 5)} ${n(half)} ${n(cy + dy)}`, 'none', { stroke: pc, 'stroke-width': n(hh * 0.2) });
      }
      break;
    case 'dots':
      for (const [fx, fy] of [
        [0, 0],
        [-0.52, -0.42],
        [0.52, -0.42],
        [-0.52, 0.42],
        [0.52, 0.42],
      ] as const)
        a += circle(fx * hw * 0.92, cy + fy * hh * 0.95, m * 0.15, pc, stroke(pl, 1.4));
      break;
    case 'flower':
      a += blossom(0, cy, m * 0.55, pc, { center: V.gold });
      break;
    case 'waves': {
      const half = halfAt(0) - 3;
      const k = Math.max(2, Math.round((half * 2) / 12));
      const rw = (half * 2) / k / 2;
      let d = `M${n(-half)} ${n(cy + 3)}`;
      for (let i = 0; i < k; i++) d += `a${n(rw)} ${n(rw)} 0 0 1 ${n(rw * 2)} 0`;
      a += path(d, 'none', stroke(pc, 3.2)) + path(`M${n(-half + 2)} ${n(cy + 10)}H${n(half - 2)}`, 'none', stroke(pc, 2.4));
      break;
    }
    case 'zigzag': {
      const half = halfAt(0) - 4;
      const k = Math.max(3, Math.round((half * 2) / 9));
      let d = `M${n(-half)} ${n(cy + 4)}`;
      for (let i = 1; i <= k; i++) d += `L${n(-half + (half * 2 * i) / k)} ${n(cy + (i % 2 ? -5 : 4))}`;
      a += path(d, 'none', stroke(pc, 3.4));
      break;
    }
    case 'swirl': {
      const r = m * 0.5;
      a += path(`M${n(-r * 0.9)} ${n(cy + r * 0.3)}C${n(-r * 0.9)} ${n(cy - r)} ${n(r)} ${n(cy - r)} ${n(r)} ${n(cy)}C${n(r)} ${n(cy + r * 0.8)} ${n(-r * 0.2)} ${n(cy + r * 0.8)} ${n(-r * 0.2)} ${n(cy + r * 0.1)}C${n(-r * 0.2)} ${n(cy - r * 0.4)} ${n(r * 0.42)} ${n(cy - r * 0.3)} ${n(r * 0.3)} ${n(cy + r * 0.1)}`, 'none', stroke(pc, 3.4));
      break;
    }
  }
  // ribs
  const ribs = Math.max(0, Math.min(7, o.ribs ?? 4));
  let rd = '';
  for (let k = 1; k <= ribs; k++) {
    const f = -1 + (2 * k) / (ribs + 1);
    if (round) rd += `M${n(f * hw * 0.4)} ${n(cy - hh + 2)}Q${n(f * hw * 1.45)} ${cy} ${n(f * hw * 0.4)} ${n(cy + hh - 2)}`;
    else {
      const dy = f * hh;
      const half = halfAt(dy) - 1;
      rd += `M${n(-half)} ${n(cy + dy)}Q0 ${n(cy + dy + 4)} ${n(half)} ${n(cy + dy)}`;
    }
  }
  if (rd) a += path(rd, 'none', { ...stroke(ln, 1.8), opacity: 0.45 });
  a += path(body, url('lvSheen'));
  a += path(body, 'none', stroke(ln, 3));
  // bottom cap + tassel
  const by = cy + hh - 2;
  a += rect(-hw * 0.42, by, hw * 0.84, LCAP, 2.5, capC, stroke(capL, 2.2));
  if (o.tassel !== false) {
    const tc = o.tassel ?? color;
    const tl = darken(tc, 0.36);
    const ty = by + LCAP;
    a += path(`M-4 ${n(ty + 5)}L-6.5 ${n(ty + 25)}Q0 ${n(ty + 28)} 6.5 ${n(ty + 25)}L4 ${n(ty + 5)}Z`, tc, stroke(tl, 1.8)) + path(`M-2 ${n(ty + 9)}V${n(ty + 24)}M2 ${n(ty + 9)}V${n(ty + 24)}`, 'none', { ...stroke(tl, 1.2), opacity: 0.5 }) + circle(0, ty + 3.5, 3.6, capC, stroke(capL, 1.6));
  }
  return place(a, x, y, s);
}

/** Scene centres of the lanterns hung by `lanternString()` with the same arguments. */
export function lanternStringPoints(x0: number, y0: number, x1: number, y1: number, sag: number, lanterns: readonly LanternOpts[], o: { s?: number } = {}): Pt[] {
  const s = o.s ?? 0.6;
  return lanterns.map((lo, i) => {
    const [px, py] = sagPoint(x0, y0, x1, y1, sag, (i + 1) / (lanterns.length + 1));
    return lanternCenter(px, py, s, { cord: 8, ...lo });
  });
}

/**
 * A rope from (x0, y0) to (x1, y1) sagging `sag` in the middle, with one lantern per entry of
 * `lanterns` hung at even spacing (scale `s`, default 0.6, cord 8 unless given).
 */
export function lanternString(x0: number, y0: number, x1: number, y1: number, sag: number, lanterns: readonly LanternOpts[], o: { s?: number; rope?: string } = {}): string {
  const s = o.s ?? 0.6;
  let out = path(ropeD(x0, y0, x1, y1, sag), 'none', stroke(o.rope ?? '#A98BB0', 2.6));
  lanterns.forEach((lo, i) => {
    const [px, py] = sagPoint(x0, y0, x1, y1, sag, (i + 1) / (lanterns.length + 1));
    out += paperLantern(px, py, s, { cord: 8, ...lo });
  });
  return out;
}

/** Wooden lantern pole on (x, base), `h` tall, with a lantern hanging from its curved arm. */
export function lanternPole(x: number, base: number, h: number, o: LanternOpts & { pole?: string; side?: 1 | -1; s?: number } = {}): string {
  const pole = o.pole ?? V.woodDeep;
  const pl = darken(pole, 0.4);
  const side = o.side ?? 1;
  const ls = o.s ?? 0.7;
  const arm = `M0 ${n(-h + 4)}Q${side * 10} ${n(-h - 14)} ${side * 46} ${n(-h - 8)}`;
  let a = vshadow(0, 0, 24, 5) + rect(-14, -14, 28, 14, 4, V.stone, stroke(V.stoneLine, 2.6));
  a += path(`M0 -12V${n(-h)}`, 'none', stroke(pl, 12)) + path(arm, 'none', stroke(pl, 9));
  a += path(`M0 -12V${n(-h)}`, 'none', stroke(pole, 7)) + path(arm, 'none', stroke(pole, 4.5));
  a += path(`M-1.5 -18V${n(-h + 10)}`, 'none', { ...stroke('#FFFFFF', 2), opacity: 0.35 }) + circle(side * 46, -h - 8, 3.6, V.gold, stroke(V.goldDeep, 1.6));
  a += paperLantern(side * 44, -h - 6, ls, { cord: 10, color: o.color, shape: o.shape, pattern: o.pattern, patternColor: o.patternColor, ribs: o.ribs, lit: o.lit, glow: o.glow, tassel: o.tassel, cap: o.cap });
  return place(a, x, base, 1);
}

/* ------------------------------------------------------------------ kites, cranes, parasols, fans */

export type KiteShape = 'diamond' | 'fish' | 'butterfly' | 'round';

export interface KiteOpts {
  shape?: KiteShape;
  color?: string;
  /** Second colour (quarters, scales, wing panels). */
  accent?: string;
  /** Little bows on the tail (0–6). Default 3. */
  bows?: number;
  bowColor?: string;
  /** Kite string to this scene point, or false. */
  line?: Pt | false;
  rot?: number;
  flip?: boolean;
  /** Face on the fish kite (default 'happy'), or false. */
  mood?: Mood | false;
}

/** Kite centred on (x, y). Diamond ≈ 80 wide × 110 tall (+ tail); fish ≈ 190 wide. */
export function kite(x: number, y: number, s = 1, o: KiteOpts = {}): string {
  const shape = o.shape ?? 'diamond';
  const color = o.color ?? V.brights[0];
  const accent = o.accent ?? V.lanterns[2];
  const ln = darken(color, 0.36);
  const al = darken(accent, 0.34);
  const bows = Math.max(0, Math.min(6, o.bows ?? 3));
  const bowC = o.bowColor ?? accent;
  let a = '';
  const tail = (x0: number, y0: number, len: number): string => {
    const d = `M${x0} ${y0}q-16 ${n(len * 0.17)} 0 ${n(len * 0.33)}t0 ${n(len * 0.33)}t0 ${n(len * 0.33)}`;
    let t = path(d, 'none', stroke('#9A7AA0', 2.2));
    for (let i = 0; i < bows; i++) {
      const by = y0 + (len * (i + 1)) / (bows + 1);
      const bx = x0 + Math.sin(((i + 1) / (bows + 1)) * Math.PI * 3) * -8;
      const c = i % 2 ? color : bowC;
      t += path(`M${n(bx)} ${n(by)}l-10 -6v12ZM${n(bx)} ${n(by)}l10 -6v12Z`, c, stroke(darken(c, 0.34), 1.8)) + circle(bx, by, 2.6, c, stroke(darken(c, 0.34), 1.4));
    }
    return t;
  };
  if (shape === 'diamond') {
    a += tail(0, 58, 120);
    const T: Pt = [0, -52];
    const R: Pt = [38, -6];
    const B: Pt = [0, 58];
    const L: Pt = [-38, -6];
    const C: Pt = [0, -6];
    const tri = (p: Pt, q: Pt, c: string) => path(`M${pts([p, q, C])}Z`, c, stroke(c === color ? ln : al, 1.4));
    a += tri(T, R, color) + tri(R, B, accent) + tri(B, L, color) + tri(L, T, accent);
    a += path(`M${pts([T, R, B, L])}Z`, 'none', stroke(ln, 3));
    a += path('M0 -52V58M-38 -6H38', 'none', { ...stroke(V.woodLine, 2.2), opacity: 0.5 });
    a += circle(0, -6, 9, '#FFFFFF', stroke(ln, 2)) + circle(0, -6, 4, accent);
    a += path('M-26 -12L-4 -40', 'none', { ...stroke('#FFFFFF', 3), opacity: 0.55 });
  } else if (shape === 'round') {
    for (const sx of [-14, 14]) a += path(`M${sx} 34q-10 20 0 40t0 40`, 'none', stroke(darken(sx < 0 ? color : accent, 0.2), 6)) + path(`M${sx} 34q-10 20 0 40t0 40`, 'none', stroke(sx < 0 ? color : accent, 3.4));
    a += circle(0, 0, 40, color, stroke(ln, 3.2)) + circle(0, 0, 30, 'none', stroke(accent, 7));
    a += path('M-14 6C-14 -14 14 -14 14 2C14 14 -2 14 -2 4C-2 -2 6 -2 6 2', 'none', stroke('#FFFFFF', 3.6));
    a += shine(-16, -20, 10, 5, -30, 0.6);
    if (bows > 0) a += tail(0, 40, 90);
  } else if (shape === 'butterfly') {
    a += tail(0, 30, 90);
    for (const sx of [-1, 1]) {
      a += ellipse(sx * 32, -18, 32, 24, color, { ...stroke(ln, 3), transform: `rotate(${sx * -18} ${sx * 32} -18)` });
      a += ellipse(sx * 24, 18, 22, 17, accent, { ...stroke(al, 3), transform: `rotate(${sx * 20} ${sx * 24} 18)` });
      a += circle(sx * 36, -20, 8, accent, stroke(al, 1.8)) + circle(sx * 26, 20, 5.5, '#FFFFFF', { opacity: 0.85 }) + circle(sx * 20, -30, 4, '#FFFFFF', { opacity: 0.8 });
    }
    a += rect(-6, -34, 12, 64, 6, V.woodDeep, stroke(V.woodLine, 2.4));
    a += path('M-2 -32Q-10 -52 -20 -52M2 -32Q10 -52 20 -52', 'none', stroke(V.woodLine, 2.4)) + circle(-21, -52, 3, V.woodLine) + circle(21, -52, 3, V.woodLine);
  } else {
    // fish (carp streamer) kite, head to the right
    for (const [dy, c] of [
      [-14, color],
      [0, accent],
      [14, color],
    ] as const)
      a += path(`M-80 ${dy}q-14 ${-6} -26 ${dy / 2}t-26 ${-dy / 2}`, 'none', stroke(darken(c, 0.25), 6)) + path(`M-80 ${dy}q-14 ${-6} -26 ${dy / 2}t-26 ${-dy / 2}`, 'none', stroke(c, 3.2));
    a += path('M-70 -4L-100 -28Q-92 0 -100 28L-70 4Z', accent, stroke(al, 2.6));
    a += path('M-10 -30Q2 -46 18 -32ZM-10 30Q2 46 18 32Z', accent, stroke(al, 2.4));
    const fbody = 'M-72 -6C-52 -32 20 -36 54 -26C68 -22 74 -12 74 0C74 12 68 22 54 26C20 36 -52 32 -72 6Z';
    a += path(fbody, color, stroke(ln, 3));
    a += path('M-60 10C-30 26 30 28 62 16', 'none', { ...stroke(lighten(color, 0.5), 7), opacity: 0.8 });
    for (let col = 0; col < 5; col++)
      for (const row of [-12, 4]) {
        const sx = -52 + col * 18 + (row > 0 ? 9 : 0);
        a += path(`M${sx - 8} ${row}a8 8 0 0 0 16 0`, 'none', stroke(accent, 3));
      }
    a += path(fbody, 'none', stroke(ln, 3));
    a += ellipse(72, 0, 6, 20, '#FFF6E0', stroke(ln, 2.6));
    a += circle(44, -6, 15, '#FFFFFF', stroke(ln, 2.4));
    if (o.mood !== false) a += face({ x: 44, y: -8, s: 0.5, mood: o.mood ?? 'happy', gap: 8 });
    a += shine(-20, -22, 14, 4, -6, 0.5);
  }
  let str = '';
  if (o.line) {
    const [lx, ly] = o.line;
    str = path(ropeD(x, y + (shape === 'fish' ? 0 : 10) * s, lx, ly, Math.abs(lx - x) * 0.08 + 10), 'none', { ...stroke('#FFFFFF', 1.8), opacity: 0.9 });
  }
  return str + place(a, x, y, s, !!o.flip, o.rot ?? 0);
}

/** Origami paper crane centred on (x, y), beak to the right. ≈ 100 wide × 70 tall at s = 1. */
export function paperCrane(x: number, y: number, s = 1, o: { color?: string; pattern?: 'plain' | 'dots' | 'stripes'; flip?: boolean; rot?: number } = {}): string {
  const color = o.color ?? V.lanterns[3];
  const ln = darken(color, 0.4);
  const light = lighten(color, 0.38);
  const dark = darken(color, 0.14);
  const poly = (p: Pt[], c: string) => path(`M${pts(p)}Z`, c, stroke(ln, 2.2));
  let a = poly(
    [
      [-4, -4],
      [-26, -52],
      [10, -8],
    ],
    dark,
  );
  a += poly(
    [
      [-10, -2],
      [-54, -30],
      [-20, 6],
    ],
    light,
  );
  a += poly(
    [
      [8, -2],
      [40, -42],
      [18, 4],
    ],
    color,
  );
  a += poly(
    [
      [40, -42],
      [54, -30],
      [42, -34],
    ],
    dark,
  );
  a += poly(
    [
      [-24, 2],
      [0, 14],
      [24, 2],
      [0, -8],
    ],
    color,
  );
  a += poly(
    [
      [-24, 2],
      [0, 14],
      [0, -8],
    ],
    light,
  );
  a += poly(
    [
      [-6, -2],
      [16, -58],
      [14, -4],
    ],
    light,
  );
  a += path('M4 -10L16 -58', 'none', { ...stroke(ln, 1.4), opacity: 0.5 });
  if (o.pattern === 'dots') for (const [dx, dy] of [[6, -22], [10, -38], [-14, -28], [-30, -18], [2, 4]] as const) a += circle(dx, dy, 2.6, '#FFFFFF', { opacity: 0.9 });
  if (o.pattern === 'stripes') a += path('M2 -14L13 -16M5 -28L14 -30M8 -42L15 -44M-14 -16L-6 -8M-20 -28L-8 -16', 'none', { ...stroke('#FFFFFF', 2.4), opacity: 0.85 });
  return place(a, x, y, s, !!o.flip, o.rot ?? 0);
}

/** Scene centres of the cranes on `craneChain(x, top, count, o)`. */
export function craneChainPoints(x: number, top: number, count: number, o: { s?: number; gap?: number } = {}): Pt[] {
  const s = o.s ?? 0.5;
  const gap = o.gap ?? 70 * s;
  return range(Math.max(0, count)).map((i) => [n(x), n(top + gap * (i + 0.8) + 18 * s)] as Pt);
}

/** A hanging string of `count` paper cranes from (x, top), colours cycling, with a little tassel. */
export function craneChain(x: number, top: number, count: number, o: { s?: number; gap?: number; colors?: string[]; pattern?: 'plain' | 'dots' | 'stripes'; flip?: boolean } = {}): string {
  const s = o.s ?? 0.5;
  const cols = o.colors ?? V.lanterns;
  const p = craneChainPoints(x, top, count, o);
  const end = (p[p.length - 1]?.[1] ?? top) + 16 * s;
  let a = path(`M${n(x)} ${n(top)}V${n(end)}`, 'none', stroke('#A98BB0', 2));
  p.forEach(([cx, cy], i) => (a += paperCrane(cx - 2 * s, cy, s, { color: cols[i % cols.length], pattern: o.pattern, flip: o.flip })));
  a += circle(x, end + 3, 3.4, V.gold, stroke(V.goldDeep, 1.4)) + path(`M${n(x - 3)} ${n(end + 5)}l-1 12h8l-1 -12Z`, cols[0], stroke(darken(cols[0], 0.34), 1.4));
  return a;
}

/** Paper parasol held at its grip (x, y): canopy above. ≈ 150 wide × 140 tall at s = 1. */
export function parasol(x: number, y: number, s = 1, o: { color?: string; accent?: string; pattern?: 'plain' | 'panels' | 'rings' | 'dots' | 'petals'; ribs?: number; rot?: number } = {}): string {
  const color = o.color ?? V.lanterns[3];
  const accent = o.accent ?? lighten(color, 0.55);
  const ln = darken(color, 0.36);
  const k = Math.max(4, Math.min(12, o.ribs ?? 8));
  const rim: Pt[] = range(k + 1).map((i) => {
    const t = i / k;
    return [-74 + 148 * t, -94 + Math.sin(t * Math.PI) * 8];
  });
  let scal = '';
  for (let i = k; i > 0; i--) {
    const [x0, y0] = rim[i];
    const [x1, y1] = rim[i - 1];
    scal += `Q${n((x0 + x1) / 2)} ${n((y0 + y1) / 2 - 7)} ${n(x1)} ${n(y1)}`;
  }
  const dome = `M-74 -94Q-66 -136 0 -138Q66 -136 74 -94${scal}Z`;
  let a = path('M0 -132V-2', 'none', stroke(V.woodLine, 7)) + path('M0 -132V-2', 'none', stroke(V.wood, 3.6)) + rect(-4.5, -24, 9, 24, 4, V.woodDeep, stroke(V.woodLine, 2));
  a += path(dome, color, stroke(ln, 3));
  const pat = o.pattern ?? 'panels';
  if (pat === 'panels')
    for (let i = 0; i < k; i += 2) {
      const [x0, y0] = rim[i];
      const [x1, y1] = rim[i + 1];
      a += path(`M0 -137L${n(x0)} ${n(y0)}Q${n((x0 + x1) / 2)} ${n((y0 + y1) / 2 - 7)} ${n(x1)} ${n(y1)}Z`, accent);
    }
  if (pat === 'rings') a += path('M-66 -104Q0 -120 66 -104', 'none', stroke(accent, 7)) + path('M-34 -126Q0 -134 34 -126', 'none', stroke(accent, 5));
  if (pat === 'dots') for (const [dx, dy] of [[-44, -110], [-14, -122], [18, -122], [48, -110], [-26, -104], [30, -104]] as const) a += circle(dx, dy, 5, accent, stroke(darken(accent, 0.3), 1.4));
  if (pat === 'petals') a += blossom(-36, -110, 11, accent) + blossom(18, -120, 9, accent, { rot: 20 }) + blossom(46, -104, 7, accent, { rot: 40 });
  a += path(rim.map(([rx2, ry2]) => `M0 -137L${n(rx2)} ${n(ry2)}`).join(''), 'none', { ...stroke(ln, 1.6), opacity: 0.45 });
  a += path(dome, 'none', stroke(ln, 3));
  a += path('M-58 -108Q-40 -128 -12 -132', 'none', { ...stroke('#FFFFFF', 3.4), opacity: 0.55 });
  a += circle(0, -140, 4.5, V.woodDeep, stroke(V.woodLine, 2));
  return place(a, x, y, s, false, o.rot ?? 0);
}

/** Folding hand fan opening upward from its pivot at (x, y). ≈ 130 wide × 70 tall at s = 1. */
export function handFan(x: number, y: number, s = 1, o: { color?: string; accent?: string; pattern?: 'plain' | 'panels' | 'waves' | 'blossom'; ribs?: number; rot?: number } = {}): string {
  const color = o.color ?? V.lanterns[4];
  const accent = o.accent ?? '#FFFFFF';
  const ln = darken(color, 0.36);
  const k = Math.max(5, Math.min(14, o.ribs ?? 10));
  const a0 = -165;
  const a1 = -15;
  const R = 64;
  const r0 = 24;
  const angs = range(k + 1).map((i) => a0 + ((a1 - a0) * i) / k);
  let a = '';
  for (const ang of angs) {
    const [ex, ey] = polar(0, 0, r0 + 4, ang);
    a += path(`M0 0L${n(ex)} ${n(ey)}`, 'none', stroke(V.woodLine, 5)) + path(`M0 0L${n(ex)} ${n(ey)}`, 'none', stroke(V.wood, 2.6));
  }
  let outer = '';
  angs.forEach((ang, i) => {
    const [px, py] = polar(0, 0, R, ang);
    outer += i === 0 ? `M${n(px)} ${n(py)}` : `A${R} ${R} 0 0 1 ${n(px)} ${n(py)}`;
  });
  const [ix, iy] = polar(0, 0, r0, a1);
  const [jx, jy] = polar(0, 0, r0, a0);
  const paper = `${outer}L${n(ix)} ${n(iy)}A${r0} ${r0} 0 0 0 ${n(jx)} ${n(jy)}Z`;
  a += path(paper, color, stroke(ln, 2.6));
  for (let i = 0; i < k; i++) {
    const [p0x, p0y] = polar(0, 0, r0, angs[i]);
    const [p1x, p1y] = polar(0, 0, R, angs[i]);
    const [p2x, p2y] = polar(0, 0, R, angs[i + 1]);
    const [p3x, p3y] = polar(0, 0, r0, angs[i + 1]);
    const seg = `M${n(p0x)} ${n(p0y)}L${n(p1x)} ${n(p1y)}A${R} ${R} 0 0 1 ${n(p2x)} ${n(p2y)}L${n(p3x)} ${n(p3y)}Z`;
    if ((o.pattern ?? 'panels') === 'panels' && i % 2 === 1) a += path(seg, accent, { opacity: 0.75 });
    else if (i % 2 === 1) a += path(seg, P.ink, { opacity: 0.06 });
  }
  if (o.pattern === 'waves') {
    for (const rr of [36, 48]) {
      let d = '';
      for (let i = 0; i <= 12; i++) {
        const ang = a0 + 6 + ((a1 - a0 - 12) * i) / 12;
        const [px, py] = polar(0, 0, rr + (i % 2 ? 4 : 0), ang);
        d += `${i === 0 ? 'M' : 'L'}${n(px)} ${n(py)}`;
      }
      a += path(d, 'none', stroke(accent, 3));
    }
  }
  if (o.pattern === 'blossom') a += blossom(-14, -46, 10, accent) + blossom(16, -40, 7, accent, { rot: 30 }) + blossom(-38, -30, 6, accent, { rot: 10 });
  a += path(angs.map((ang) => {
    const [p0x, p0y] = polar(0, 0, r0, ang);
    const [p1x, p1y] = polar(0, 0, R, ang);
    return `M${n(p0x)} ${n(p0y)}L${n(p1x)} ${n(p1y)}`;
  }).join(''), 'none', { ...stroke(ln, 1.4), opacity: 0.4 });
  a += path(paper, 'none', stroke(ln, 2.6));
  a += circle(0, 0, 5, V.gold, stroke(V.goldDeep, 2)) + path('M0 4q-4 8 -2 16', 'none', stroke(V.red, 2.4)) + circle(-2, 21, 3, V.red);
  return place(a, x, y, s, false, o.rot ?? 0);
}

/* ------------------------------------------------------------------ bridge, fence, gate */

const BRIDGE_TOP: C4 = [
  [-170, 0],
  [-110, -84],
  [110, -84],
  [170, 0],
];

/** Scene point on the bridge's walkway at t (0 = left end, 0.5 = top of the arch, 1 = right end). */
export function bridgeDeckPoint(x: number, base: number, s: number, t: number): Pt {
  const [px, py] = cub(BRIDGE_TOP, Math.max(0, Math.min(1, t)));
  return [n(x + px * s), n(base + (py - 5) * s)];
}

export interface BridgeOpts {
  color?: string;
  /** Railing post count (3–11). Default 7. */
  posts?: number;
  /** Post cap colour. */
  caps?: string;
  /** Little lanterns hung from the top rail (colours, up to 6, middle first). */
  lanterns?: string[];
  /** Pale mirrored reflection below the base line (for still water). */
  reflection?: boolean;
}

/** Scene centres of the small lanterns hung on `archBridge(x, base, s, { lanterns })`. */
export function bridgeLanternPoints(x: number, base: number, s: number, count: number): Pt[] {
  const ts = [0.5, 0.36, 0.64, 0.22, 0.78, 0.1];
  return ts.slice(0, Math.max(0, Math.min(6, count))).map((t) => {
    const [px, py] = cub(BRIDGE_TOP, t);
    return lanternCenter(x + px * s, base + (py - 36) * s, 0.36 * s, { cord: 4 });
  });
}

/** Arched red garden bridge; (x, base) is the middle of its feet at the water line. ≈ 350 wide × 110 tall at s = 1. */
export function archBridge(x: number, base: number, s: number, o: BridgeOpts = {}): string {
  const color = o.color ?? V.red;
  const fill = o.color ? color : url('lvRed');
  const ln = darken(color, 0.36);
  const T = BRIDGE_TOP;
  const top = `M-170 0C-110 -84 110 -84 170 0`;
  const side = `${top}L126 0C84 -62 -84 -62 -126 0Z`;
  let a = '';
  if (o.reflection) a += g(path(side, color, { opacity: 0.22 }), { transform: 'scale(1 -0.8)' });
  a += path(side, fill, stroke(ln, 3.5));
  a += path('M-120 -2C-80 -56 80 -56 120 -2', 'none', { ...stroke(darken(color, 0.2), 6), opacity: 0.5 });
  a += path('M-150 -10C-100 -70 100 -70 150 -10', 'none', { ...stroke('#FFFFFF', 3), opacity: 0.3 });
  // walkway edge
  a += path('M-172 -4C-111 -90 111 -90 172 -4', 'none', stroke(ln, 9)) + path('M-172 -4C-111 -90 111 -90 172 -4', 'none', stroke(V.wood, 4.5));
  // railing
  const rail = (dy: number) => `M${-168} ${-4 + dy}C-110 ${-88 + dy} 110 ${-88 + dy} 168 ${-4 + dy}`;
  for (const dy of [-34, -18]) a += path(rail(dy), 'none', stroke(ln, 8)) + path(rail(dy), 'none', stroke(color, 4));
  const k = Math.max(3, Math.min(11, o.posts ?? 7));
  const capC = o.caps ?? V.gold;
  for (let i = 0; i < k; i++) {
    const t = 0.02 + (0.96 * i) / (k - 1);
    const [px, py] = cub(T, t);
    const end = i === 0 || i === k - 1;
    a += rect(px - (end ? 6 : 4.5), py - (end ? 46 : 40), end ? 12 : 9, end ? 44 : 38, 3, color, stroke(ln, 2.6));
    a += circle(px, py - (end ? 48 : 42), end ? 6.5 : 5, capC, stroke(darken(capC, 0.34), 2));
  }
  (o.lanterns ?? []).slice(0, 6).forEach((c, i) => {
    const t = [0.5, 0.36, 0.64, 0.22, 0.78, 0.1][i];
    const [px, py] = cub(T, t);
    a += paperLantern(px, py - 36, 0.36, { color: c, cord: 4, lit: true, glow: false });
  });
  return place(a, x, base, s);
}

/** Bamboo fence from x0 to x1 standing on `base`, `h` tall, with `posts` poles and two tied rails. */
export function bambooFence(x0: number, x1: number, base: number, h = 60, o: { posts?: number; color?: string } = {}): string {
  const color = o.color ?? '#CFE6A0';
  const ln = darken(color, 0.45);
  const k = Math.max(2, o.posts ?? Math.round((x1 - x0) / 34) + 1);
  let s = vshadow((x0 + x1) / 2, base, (x1 - x0) / 2 + 10, 5);
  const rails = [base - h * 0.32, base - h * 0.72];
  for (const ry of rails) s += path(`M${n(x0 - 8)} ${n(ry)}H${n(x1 + 8)}`, 'none', stroke(ln, 9)) + path(`M${n(x0 - 8)} ${n(ry)}H${n(x1 + 8)}`, 'none', stroke(darken(color, 0.06), 5));
  for (let i = 0; i < k; i++) {
    const px = x0 + ((x1 - x0) * i) / (k - 1);
    const ph = h * (i % 2 ? 0.92 : 1);
    s += path(`M${n(px)} ${n(base)}V${n(base - ph)}`, 'none', stroke(ln, 12)) + path(`M${n(px)} ${n(base)}V${n(base - ph)}`, 'none', stroke(color, 7.5));
    s += ellipse(px, base - ph, 4, 2, darken(color, 0.25)) + path(`M${n(px - 4)} ${n(base - ph * 0.5)}h8`, 'none', { ...stroke(ln, 2), opacity: 0.6 });
    for (const ry of rails) s += path(`M${n(px - 5)} ${n(ry - 4)}l10 8M${n(px + 5)} ${n(ry - 4)}l-10 8`, 'none', stroke(V.strawLine, 2.2));
  }
  return s;
}

/** Curved tile roof: eave line at `ey`, half-width hw, height h (local helper). */
function curvedRoof(hw: number, ey: number, h: number, color: string, fillOverride?: string): string {
  const ln = darken(color, 0.36);
  const deep = darken(color, 0.16);
  const rw = hw * 0.55;
  const tip = hw + 12;
  const d = `M${n(-rw)} ${n(ey - h)}H${n(rw)}C${n(rw + hw * 0.14)} ${n(ey - h * 0.42)} ${n(hw * 0.8)} ${n(ey - 6)} ${n(tip)} ${n(ey - 14)}Q${n(tip - 2)} ${n(ey + 2)} ${n(hw - 8)} ${n(ey + 4)}H${n(-hw + 8)}Q${n(-tip + 2)} ${n(ey + 2)} ${n(-tip)} ${n(ey - 14)}C${n(-hw * 0.8)} ${n(ey - 6)} ${n(-rw - hw * 0.14)} ${n(ey - h * 0.42)} ${n(-rw)} ${n(ey - h)}Z`;
  let a = path(d, fillOverride ?? color, stroke(ln, 3.4));
  const k = Math.max(4, Math.round(hw / 14));
  let tiles = '';
  for (let i = 1; i < k; i++) {
    const f = -1 + (2 * i) / k;
    tiles += `M${n(f * rw)} ${n(ey - h + 4)}Q${n(f * (rw + (hw - rw) * 0.35))} ${n(ey - h * 0.35)} ${n(f * (hw - 4))} ${n(ey)}`;
  }
  a += path(tiles, 'none', { ...stroke(deep, 2.4), opacity: 0.55 });
  a += path(`M${n(-hw + 6)} ${n(ey - 1)}H${n(hw - 6)}`, 'none', stroke(lighten(color, 0.4), 5));
  a += path(`M${n(-rw * 0.9)} ${n(ey - h + 6)}Q${n(-hw * 0.5)} ${n(ey - h * 0.4)} ${n(-hw * 0.82)} ${n(ey - 8)}`, 'none', { ...stroke('#FFFFFF', 3), opacity: 0.35 });
  a += rect(-rw - 8, ey - h - 9, (rw + 8) * 2, 11, 5.5, deep, stroke(ln, 3));
  a += path(`M${n(-rw - 8)} ${n(ey - h - 3)}c-9 0 -12 -12 -4 -15M${n(rw + 8)} ${n(ey - h - 3)}c9 0 12 -12 4 -15`, 'none', stroke(ln, 3.4));
  return a;
}

/** A garden wall with a big round "moon" opening, on (x, base). ≈ 360 wide × 200 tall at s = 1. */
export function moonGate(x: number, base: number, s: number, o: { wall?: string; roof?: string; flowers?: number; flower?: string } = {}): string {
  const wall = o.wall ?? V.wall;
  const wl = darken(wall, 0.3);
  const roof = o.roof ?? V.roof;
  const R = 70;
  const cy = -86;
  let a = vshadow(0, 0, 180, 8);
  a += path(`M-172 0V-170H172V0ZM${-R} ${cy}A${R} ${R} 0 1 0 ${R} ${cy}A${R} ${R} 0 1 0 ${-R} ${cy}Z`, wall, { ...stroke(wl, 3.5), 'fill-rule': 'evenodd' });
  a += path('M-172 -18H-76M76 -18H172', 'none', { ...stroke(wl, 2.4), opacity: 0.5 });
  for (const sx of [-150, -118, 118, 150]) a += path(`M${sx} -18V0`, 'none', { ...stroke(wl, 2), opacity: 0.4 });
  a += circle(0, cy, R + 5, 'none', stroke(V.stoneDeep, 10)) + circle(0, cy, R + 5, 'none', stroke(V.stone, 6));
  a += curvedRoof(176, -166, 26, roof);
  const k = Math.max(0, Math.min(9, o.flowers ?? 5));
  const fc = o.flower ?? V.blossom;
  if (k > 0) a += path('M-60 -170C-76 -150 -82 -130 -78 -110M-78 -140Q-96 -146 -104 -132', 'none', stroke(V.barkLine, 5)) + path('M-60 -170C-76 -150 -82 -130 -78 -110M-78 -140Q-96 -146 -104 -132', 'none', stroke(V.bark, 2.6));
  moonGateFlowerPoints(0, 0, 1, k).forEach(([fx, fy], i) => (a += blossom(fx, fy, 10, fc, { rot: i * 25 })));
  return place(a, x, base, s);
}

/** Scene centres of the blossoms on `moonGate(x, base, s, { flowers })`. */
export function moonGateFlowerPoints(x: number, base: number, s: number, count: number): Pt[] {
  const slots: Pt[] = [
    [-62, -170],
    [-78, -146],
    [-104, -132],
    [-80, -118],
    [-40, -176],
    [-92, -156],
    [-20, -170],
    [-66, -128],
    [-112, -150],
  ];
  return slots.slice(0, Math.max(0, Math.min(slots.length, count))).map(([fx, fy]) => [n(x + fx * s), n(base + fy * s)] as Pt);
}

/* ------------------------------------------------------------------ village house */

export interface HouseOpts {
  wall?: string;
  roof?: string;
  /** Posts and beams colour. */
  trim?: string;
  /** 1 or 2 storeys (2 adds a little skirt roof and an upper floor). */
  storeys?: 1 | 2;
  /** Window shape, or 'none'. */
  windows?: 'round' | 'square' | 'none';
  /** Warm light in the windows and door. */
  lit?: boolean;
  /** 'slide' (paper-panel sliding door) or 'round' (round doorway). */
  door?: 'slide' | 'round';
  doorColor?: string;
  /** Short split door curtain (colour) or false. */
  curtain?: string | false;
  /** Lanterns under the eaves (colours, up to 4: outer corners first). */
  lanterns?: string[];
  /** Flower pots on the porch (flower colour) or false. */
  plants?: string | false;
  flip?: boolean;
}

/** Scene centres of the eave lanterns of `house(x, base, s, { lanterns })`. */
export function houseLanternPoints(x: number, base: number, s: number, count: number, flip = false): Pt[] {
  const slots: Pt[] = [
    [-112, -92],
    [112, -92],
    [-38, -92],
    [38, -92],
  ];
  return slots.slice(0, Math.max(0, Math.min(4, count))).map(([lx, ly]) => lanternCenter(x + (flip ? -lx : lx) * s, base + ly * s, 0.42 * s, { cord: 4 }));
}

/** Little village house with a curved tile roof, on (x, base). ≈ 260 wide × 170 tall (1 storey) / 235 tall (2) at s = 1. */
export function house(x: number, base: number, s: number, o: HouseOpts = {}): string {
  const wall = o.wall ?? V.wall;
  const wl = darken(wall, 0.3);
  const roof = o.roof ?? V.roof;
  const trim = o.trim ?? V.woodDeep;
  const tl = darken(trim, 0.38);
  const lit = !!o.lit;
  const pane = lit ? '#FFE9A8' : V.paper;
  const two = o.storeys === 2;
  let a = vshadow(0, 0, 130, 10, 0.18);
  // porch platform
  a += rect(-110, -16, 220, 16, 4, url('lvStone'), stroke(V.stoneLine, 3)) + path('M-104 -8H104', 'none', { ...stroke(V.stoneLine, 2), opacity: 0.35 });
  // walls
  const floor = (x0: number, x1: number, y0: number, y1: number): string => {
    let f = rect(x0, y0, x1 - x0, y1 - y0, 3, wall, stroke(wl, 3));
    f += rect(x0, y0, x1 - x0, 9, 2, trim, stroke(tl, 2.6));
    for (const px of [x0, x1]) f += rect(px - 5, y0, 10, y1 - y0, 2, trim, stroke(tl, 2.6));
    f += rect(x0, y0 + 9, x1 - x0, 6, 0, P.ink, { opacity: 0.07 });
    return f;
  };
  const win = (cx: number, cy: number, sz: number): string => {
    if (o.windows === 'none') return '';
    let w = lit ? softGlow(cx, cy, sz * 1.3, '#FFE7A0', 1) : '';
    if (o.windows === 'square') {
      w += rect(cx - sz / 2, cy - sz / 2, sz, sz, 3, pane, stroke(tl, 3.2));
      w += path(`M${cx} ${cy - sz / 2}V${cy + sz / 2}M${cx - sz / 2} ${cy}H${cx + sz / 2}M${n(cx - sz / 4)} ${cy - sz / 2}V${cy + sz / 2}M${n(cx + sz / 4)} ${cy - sz / 2}V${cy + sz / 2}`, 'none', stroke(trim, 2.4));
      w += rect(cx - sz / 2 - 4, cy + sz / 2, sz + 8, 5, 2, trim, stroke(tl, 2));
    } else {
      w += circle(cx, cy, sz / 2, pane, stroke(tl, 3.2));
      w += path(`M${cx} ${cy - sz / 2}V${cy + sz / 2}M${cx - sz / 2} ${cy}H${cx + sz / 2}M${n(cx - sz * 0.35)} ${n(cy - sz * 0.35)}L${n(cx + sz * 0.35)} ${n(cy + sz * 0.35)}M${n(cx + sz * 0.35)} ${n(cy - sz * 0.35)}L${n(cx - sz * 0.35)} ${n(cy + sz * 0.35)}`, 'none', { ...stroke(trim, 2) });
      w += circle(cx, cy, sz / 2, 'none', stroke(tl, 3.2));
    }
    return w;
  };
  a += floor(-90, 90, -100, -16);
  // door
  const dc = o.doorColor ?? V.wood;
  if (o.door === 'round') {
    a += circle(0, -54, 32, trim, stroke(tl, 3));
    a += path('M-26 -16V-54A26 26 0 0 1 26 -54V-16Z', lit ? '#FFDF94' : darken(dc, 0.25), stroke(tl, 2.6));
    if (lit) a += softGlow(0, -40, 34, '#FFE7A0', 0.9);
  } else {
    a += rect(-26, -80, 52, 64, 3, dc, stroke(tl, 3));
    a += rect(-21, -75, 19, 54, 2, pane, stroke(darken(dc, 0.3), 2)) + rect(2, -75, 19, 54, 2, pane, stroke(darken(dc, 0.3), 2));
    a += path('M-21 -57H-2M-21 -39H-2M2 -57H21M2 -39H21M-11.5 -75V-21M11.5 -75V-21', 'none', stroke(darken(dc, 0.12), 1.8));
    a += circle(-5, -46, 2, tl) + circle(5, -46, 2, tl);
  }
  if (o.curtain) {
    const c = o.curtain;
    const cl = darken(c, 0.34);
    a += rect(-34, -90, 68, 4, 2, trim, stroke(tl, 2));
    for (const [px, pw] of [
      [-32, 20],
      [-10, 20],
      [12, 20],
    ] as const)
      a += path(`M${px} -87H${px + pw}V-64Q${px + pw / 2} -60 ${px} -64Z`, c, stroke(cl, 2.2));
    a += circle(0, -76, 5, lighten(c, 0.6));
  }
  a += win(-58, -60, 30) + win(58, -60, 30);
  if (two) {
    a += curvedRoof(108, -98, 24, roof, roof === V.roof ? url('lvRoof') : undefined);
    a += floor(-66, 66, -168, -118);
    a += win(-30, -142, 24) + win(30, -142, 24);
    a += curvedRoof(94, -166, 52, roof, roof === V.roof ? url('lvRoof') : undefined);
  } else {
    a += curvedRoof(118, -96, 62, roof, roof === V.roof ? url('lvRoof') : undefined);
  }
  if (o.plants) {
    for (const px of [-100, 100]) {
      a += path(`M${px - 9} -30H${px + 9}L${px + 7} -16H${px - 7}Z`, '#E9A07E', stroke('#B46A52', 2.2));
      a += circle(px, -38, 11, '#8FD69A', stroke(darken('#8FD69A', 0.4), 2.2));
      for (const [fx, fy] of [[-4, -42], [5, -36], [2, -46]] as const) a += circle(px + fx, fy, 3, o.plants, stroke(darken(o.plants, 0.3), 1.2));
    }
  }
  (o.lanterns ?? []).slice(0, 4).forEach((c, i) => {
    const lx = [-112, 112, -38, 38][i];
    a += paperLantern(lx, -92, 0.42, { color: c, cord: 4, lit: true, glow: lit });
  });
  return place(a, x, base, s, !!o.flip);
}

/* ------------------------------------------------------------------ food & festival stall */

/** Steamed dumpling sitting on (x, base). ≈ 46 wide × 36 tall at s = 1. Optional face. */
export function steamedDumpling(x: number, base: number, s = 1, o: { color?: string; mood?: Mood | false; pleats?: number; look?: number } = {}): string {
  const color = o.color ?? '#FFF8EE';
  const ln = color === '#FFF8EE' ? '#CDB39A' : darken(color, 0.3);
  const k = Math.max(2, Math.min(7, o.pleats ?? 5));
  let a = vshadow(0, 0, 22, 3.5, 0.14);
  a += path('M-23 0C-27 -16 -14 -32 0 -34C14 -32 27 -16 23 0Q0 5 -23 0Z', color, stroke(ln, 2.6));
  let pl = '';
  for (let i = 0; i < k; i++) {
    const f = -1 + (2 * (i + 0.5)) / k;
    pl += `M${n(f * 4)} -31Q${n(f * 9)} -26 ${n(f * 15)} -20`;
  }
  a += path(pl, 'none', { ...stroke(ln, 1.8), opacity: 0.7 }) + circle(0, -33, 3.2, color, stroke(ln, 1.8));
  a += shine(-11, -20, 5, 3, -30, 0.7);
  if (o.mood) a += face({ x: 0, y: -12, s: 0.4, mood: o.mood, gap: 12, look: o.look });
  return place(a, x, base, s);
}

/** Dumpling positions inside an open `steamer` (local, s = 1, relative to the steamer's top). */
const STEAMER_SLOTS: Pt[] = [
  [-20, 2],
  [2, 3],
  [22, 2],
  [-10, -6],
  [12, -6],
];

/** Scene centres of the dumplings in an open `steamer(x, base, s, { tiers, dumplings })`. */
export function steamerDumplingPoints(x: number, base: number, s: number, count: number, tiers = 2): Pt[] {
  const top = -Math.max(1, Math.min(4, tiers)) * 22;
  return STEAMER_SLOTS.slice(0, Math.max(0, Math.min(5, count))).map(([dx, dy]) => [n(x + dx * s), n(base + (top + dy - 8) * s)] as Pt);
}

/** Bamboo steamer basket on (x, base): `tiers` (1–4) stacked, lidded or open with dumplings. ≈ 88 wide at s = 1. */
export function steamer(x: number, base: number, s = 1, o: { tiers?: number; open?: boolean; dumplings?: number; steam?: boolean; color?: string } = {}): string {
  const tiers = Math.max(1, Math.min(4, o.tiers ?? 2));
  const fill = o.color ?? url('lvStraw');
  const ln = o.color ? darken(o.color, 0.38) : V.strawLine;
  const top = -tiers * 22;
  let a = vshadow(0, 0, 46, 6);
  for (let i = 0; i < tiers; i++) {
    const y0 = -(i + 1) * 22;
    a += rect(-43, y0, 86, 22, 6, fill, stroke(ln, 2.8));
    let weave = '';
    for (let k = -36; k <= 36; k += 9) weave += `M${k} ${y0 + 6}v10`;
    a += path(weave, 'none', { ...stroke(ln, 1.6), opacity: 0.35 }) + path(`M-41 ${y0 + 4}H41`, 'none', { ...stroke('#FFFFFF', 2), opacity: 0.45 });
  }
  if (o.open) {
    a += ellipse(0, top, 41, 9, darken(o.color ?? V.straw, 0.12), stroke(ln, 2.4));
    const k = Math.max(0, Math.min(5, o.dumplings ?? 3));
    const order = [3, 4, 0, 1, 2].filter((i) => i < k);
    for (const i of order) a += steamedDumpling(STEAMER_SLOTS[i][0], top + STEAMER_SLOTS[i][1] + 8, 0.46);
    a += path(`M-41 ${top}A41 9 0 0 0 41 ${top}`, 'none', stroke(ln, 2.6));
  } else {
    a += path(`M-45 ${top + 2}Q-40 ${top - 30} 0 ${top - 32}Q40 ${top - 30} 45 ${top + 2}Z`, fill, stroke(ln, 2.8));
    a += path(`M-34 ${top - 8}Q0 ${top - 22} 34 ${top - 8}M-20 ${top - 20}Q0 ${top - 28} 20 ${top - 20}`, 'none', { ...stroke(ln, 1.8), opacity: 0.4 });
    a += ellipse(0, top - 32, 10, 4.5, darken(o.color ?? V.straw, 0.12), stroke(ln, 2.2));
    a += path(`M-30 ${top - 6}Q-22 ${top - 22} -6 ${top - 26}`, 'none', { ...stroke('#FFFFFF', 2.6), opacity: 0.55 });
  }
  if (o.steam !== false) a += steamCurl(-18, top - (o.open ? 22 : 36), 0.5) + steamCurl(6, top - (o.open ? 28 : 40), 0.58, { flip: true }) + steamCurl(26, top - (o.open ? 20 : 34), 0.46);
  return place(a, x, base, s);
}

/** Noodle bowl on (x, base) with toppings, chopsticks and steam. ≈ 90 wide × 75 tall at s = 1. */
export function noodleBowl(x: number, base: number, s = 1, o: { bowl?: string; pattern?: 'plain' | 'waves' | 'dots' | 'stripes'; chopsticks?: string | false; egg?: boolean; greens?: boolean; steam?: boolean; mood?: Mood | false } = {}): string {
  const bowl = o.bowl ?? '#8EC8FF';
  const bl = darken(bowl, 0.38);
  const pc = '#FFFFFF';
  let a = vshadow(0, 0, 40, 5);
  a += rect(-16, -7, 32, 7, 3, lighten(bowl, 0.2), stroke(bl, 2.4));
  const body = 'M-42 -34C-40 -10 -22 -4 0 -4C22 -4 40 -10 42 -34Z';
  a += path(body, bowl, stroke(bl, 3));
  switch (o.pattern ?? 'waves') {
    case 'waves': {
      let d = 'M-34 -20';
      for (let i = 0; i < 7; i++) d += 'a5 5 0 0 1 10 0';
      a += path(d, 'none', stroke(pc, 2.6));
      break;
    }
    case 'dots':
      for (const dx of [-26, -9, 9, 26]) a += circle(dx, -19, 4, pc);
      break;
    case 'stripes':
      a += path('M-38 -26H38M-30 -14H30', 'none', stroke(pc, 3.4));
      break;
  }
  a += shine(-26, -24, 6, 3, -10, 0.55);
  if (o.mood) a += face({ x: 0, y: -22, s: 0.5, mood: o.mood, gap: 14 });
  a += ellipse(0, -34, 42, 9, lighten(bowl, 0.45), stroke(bl, 2.6)) + ellipse(0, -33, 36, 6.4, '#FFDCA0');
  a += path('M-26 -36q6 -8 12 0t12 0t12 0t12 0', 'none', stroke('#EFC46A', 4.2)) + path('M-26 -36q6 -8 12 0t12 0t12 0t12 0', 'none', stroke('#FFF1BC', 2));
  if (o.greens !== false) a += path('M-26 -38Q-30 -50 -16 -50Q-16 -40 -26 -38ZM-16 -38Q-8 -50 2 -44Q-6 -36 -16 -38Z', '#86D08E', stroke('#46956A', 1.8));
  a += circle(-2, -40, 6, '#FFFFFF', stroke('#F2A0B8', 1.8)) + path('M-4 -40q2 -3 4 0t-2 3', 'none', stroke('#F28FB0', 1.6));
  if (o.egg !== false) a += ellipse(16, -40, 10, 6.5, '#FFFFFF', stroke('#E2D0B6', 1.8)) + circle(17, -40, 3.8, '#FFC44D');
  if (o.chopsticks !== false) {
    const c = o.chopsticks ?? V.red;
    const cl = darken(c, 0.38);
    a += path('M-30 -64L40 -30M-20 -68L44 -36', 'none', stroke(cl, 5.4)) + path('M-30 -64L40 -30M-20 -68L44 -36', 'none', stroke(c, 3));
  }
  if (o.steam !== false) a += steamCurl(-12, -48, 0.5) + steamCurl(10, -52, 0.56, { flip: true });
  return place(a, x, base, s);
}

/** Round teapot on (x, base), spout to the right. ≈ 120 wide × 72 tall at s = 1. */
export function teapot(x: number, base: number, s = 1, o: { color?: string; pattern?: 'plain' | 'dots' | 'blossom' | 'stripes'; steam?: boolean; flip?: boolean } = {}): string {
  const color = o.color ?? '#9FD3C0';
  const ln = darken(color, 0.38);
  let a = vshadow(0, 0, 46, 6);
  a += path('M-34 -40C-60 -44 -60 -12 -32 -16', 'none', stroke(ln, 10)) + path('M-34 -40C-60 -44 -60 -12 -32 -16', 'none', stroke(color, 5));
  a += path('M30 -24Q48 -26 56 -52L63 -50Q58 -18 32 -12Z', color, stroke(ln, 2.8));
  a += path('M-36 -6C-46 -28 -30 -56 0 -56C30 -56 46 -28 36 -6Q0 4 -36 -6Z', color, stroke(ln, 3));
  if (o.pattern === 'dots') for (const [dx, dy] of [[-20, -30], [0, -20], [20, -30], [-10, -42], [12, -42], [-24, -14], [24, -14]] as const) a += circle(dx, dy, 3.4, '#FFFFFF', { opacity: 0.9 });
  if (o.pattern === 'blossom') a += blossom(0, -26, 12, '#FFE0EC');
  if (o.pattern === 'stripes') a += path('M-38 -30Q0 -24 38 -30M-34 -16Q0 -10 34 -16', 'none', stroke('#FFFFFF', 3.4));
  a += ellipse(0, -56, 22, 6, lighten(color, 0.3), stroke(ln, 2.6)) + circle(0, -64, 5, lighten(color, 0.3), stroke(ln, 2.4));
  a += shine(-20, -42, 8, 4.5, -30, 0.55);
  if (o.steam) a += steamCurl(62, -56, 0.5);
  return place(a, x, base, s, !!o.flip);
}

/** Small tea cup on (x, base). ≈ 36 wide × 26 tall at s = 1. */
export function teacup(x: number, base: number, s = 1, o: { color?: string; tea?: string; steam?: boolean } = {}): string {
  const color = o.color ?? '#FFFFFF';
  const ln = color === '#FFFFFF' ? '#B9AFD6' : darken(color, 0.36);
  let a = vshadow(0, 0, 16, 3);
  a += path('M-17 -22C-17 -4 -8 0 0 0C8 0 17 -4 17 -22Z', color, stroke(ln, 2.4));
  a += ellipse(0, -22, 17, 4.5, lighten(color, 0.2), stroke(ln, 2.2)) + ellipse(0, -21.5, 13, 3, o.tea ?? '#C8E6A0');
  a += path('M-11 -16Q-10 -8 -5 -5', 'none', { ...stroke('#FFFFFF', 2.4), opacity: 0.7 });
  if (o.steam) a += steamCurl(0, -26, 0.36);
  return place(a, x, base, s);
}

/** Festival mooncake (round, scalloped, embossed top) on (x, base) with radius r. */
export function mooncake(x: number, base: number, r = 30, o: { color?: string; pattern?: 'flower' | 'swirl' | 'petals' } = {}): string {
  const color = o.color ?? '#F2C07E';
  const ln = darken(color, 0.38);
  const deep = darken(color, 0.18);
  const h = r * 0.36;
  const ry = r * 0.42;
  let a = vshadow(0, 0, r * 1.05, r * 0.2);
  a += path(`M${-r} ${-h}V0A${r} ${ry} 0 0 0 ${r} 0V${-h}Z`, deep, stroke(ln, 2.6));
  let d = '';
  const k = 16;
  for (let i = 0; i <= k; i++) {
    const ang = (i / k) * Math.PI * 2;
    const px = Math.cos(ang) * r;
    const py = -h + Math.sin(ang) * ry;
    if (i === 0) d += `M${n(px)} ${n(py)}`;
    else {
      const ma = ((i - 0.5) / k) * Math.PI * 2;
      d += `Q${n(Math.cos(ma) * r * 1.1)} ${n(-h + Math.sin(ma) * ry * 1.1)} ${n(px)} ${n(py)}`;
    }
  }
  a += path(d + 'Z', color, stroke(ln, 2.6));
  a += ellipse(0, -h, r * 0.7, ry * 0.7, 'none', { ...stroke(deep, 2.2), opacity: 0.8 });
  const pat = o.pattern ?? 'flower';
  if (pat === 'flower') a += g(blossom(0, 0, r * 0.42, lighten(color, 0.25), { line: deep, center: deep }), { transform: `translate(0 ${n(-h)}) scale(1 0.48)` });
  else if (pat === 'petals') for (let i = 0; i < 8; i++) {
    const [px, py] = polar(0, 0, r * 0.4, i * 45);
    a += ellipse(px, -h + py * 0.42, r * 0.1, r * 0.06, deep);
  }
  else a += path(`M${n(-r * 0.3)} ${n(-h)}c0 ${n(-ry * 0.5)} ${n(r * 0.5)} ${n(-ry * 0.5)} ${n(r * 0.5)} 0c0 ${n(ry * 0.4)} ${n(-r * 0.32)} ${n(ry * 0.4)} ${n(-r * 0.3)} ${n(ry * 0.05)}`, 'none', stroke(deep, 2.6));
  a += path(`M${n(-r * 0.75)} ${n(-h - ry * 0.4)}Q${n(-r * 0.4)} ${n(-h - ry * 0.85)} 0 ${n(-h - ry * 0.85)}`, 'none', { ...stroke('#FFFFFF', 2.4), opacity: 0.5 });
  return place(a, x, base, 1);
}

/** Peach positions in `peachBasket` (local, s = 1), in the order they are added. */
const PEACH_SLOTS: Pt[] = [
  [-20, -40],
  [4, -42],
  [26, -38],
  [-8, -58],
  [16, -58],
  [4, -74],
];

/** Scene centres of the peaches in `peachBasket(x, base, s, { count })`. */
export function peachBasketPoints(x: number, base: number, s: number, count: number): Pt[] {
  return PEACH_SLOTS.slice(0, Math.max(0, Math.min(6, count))).map(([px, py]) => [n(x + px * s), n(base + py * s)] as Pt);
}

/** Woven basket of round peaches (0–6) on (x, base). ≈ 90 wide × 95 tall at s = 1. */
export function peachBasket(x: number, base: number, s = 1, o: { count?: number; fruit?: string; basket?: string } = {}): string {
  const fruit = o.fruit ?? '#FFB8A6';
  const fl = darken(fruit, 0.34);
  const bc = o.basket ?? V.straw;
  const bl = darken(bc, 0.4);
  let a = vshadow(0, 0, 44, 6);
  a += path('M-38 -34Q0 -96 38 -34', 'none', stroke(bl, 7)) + path('M-38 -34Q0 -96 38 -34', 'none', stroke(bc, 3.4));
  peachBasketPoints(0, 0, 1, o.count ?? 4).forEach(([px, py]) => {
    a += circle(px, py, 13, fruit, stroke(fl, 2.4)) + path(`M${px} ${py - 12}q-3 8 0 16`, 'none', { ...stroke(fl, 1.6), opacity: 0.5 });
    a += ellipse(px + 4, py + 3, 6, 5, '#FF8FA0', { opacity: 0.45 }) + circle(px - 5, py - 5, 3, '#FFFFFF', { opacity: 0.7 });
    a += path(`M${px} ${py - 12}q6 -8 12 -4q-4 6 -12 4Z`, '#86D08E', stroke('#46956A', 1.4));
  });
  a += path('M-42 -34L-32 0H32L42 -34Z', bc, stroke(bl, 2.8));
  a += path('M-38 -24H38M-35 -13H35', 'none', { ...stroke(bl, 1.8), opacity: 0.45 }) + path('M-24 -34V0M-8 -34V0M8 -34V0M24 -34V0', 'none', { ...stroke(bl, 1.6), opacity: 0.3 });
  a += rect(-44, -38, 88, 7, 3.5, lighten(bc, 0.2), stroke(bl, 2.4));
  return place(a, x, base, s);
}

/** Wispy rising steam from (x, y) (the bottom of the wisp). ≈ 70 tall at s = 1. */
export function steamCurl(x: number, y: number, s = 1, o: { opacity?: number; flip?: boolean; color?: string } = {}): string {
  const d = 'M0 0C-12 -14 12 -26 0 -40C-10 -52 8 -62 2 -72';
  const c = o.color ?? '#FFFFFF';
  return g(place(path(d, 'none', stroke(c, 8)) + path(d, 'none', { ...stroke('#EDE6FF', 2.4), opacity: 0.6, transform: 'translate(2 0)' }), x, y, s, !!o.flip), { opacity: n(o.opacity ?? 0.8) });
}

export interface StallOpts {
  /** Awning stripe colours and count. */
  awning?: string;
  stripe?: string;
  stripes?: number;
  roof?: string;
  /** Split curtain under the awning (colour) or false. */
  curtain?: string | false;
  /** Steamer stacks on the counter (0–3) and how tall each is. */
  baskets?: number;
  basketTiers?: number;
  /** Noodle bowls on the counter (0–2) and their colour. */
  bowls?: number;
  bowlColor?: string;
  steam?: boolean;
  /** Lanterns at the awning corners (colours, up to 2). */
  lanterns?: string[];
  /** Round picture sign on the roof (colour) or false. */
  sign?: string | false;
  lit?: boolean;
}

/** Scene ground points of the steamer stacks on `foodStall(x, base, s, { baskets })`. */
export function stallBasketPoints(x: number, base: number, s: number, count: number): Pt[] {
  return [-72, -30, 8].slice(0, Math.max(0, Math.min(3, count))).map((bx) => [n(x + bx * s), n(base - 84 * s)] as Pt);
}
/** Scene ground points of the noodle bowls on `foodStall(x, base, s, { bowls })`. */
export function stallBowlPoints(x: number, base: number, s: number, count: number): Pt[] {
  return [50, 84].slice(0, Math.max(0, Math.min(2, count))).map((bx) => [n(x + bx * s), n(base - 84 * s)] as Pt);
}

/** Noodle & dumpling stall on (x, base): striped awning, curtain, steamers and bowls. ≈ 270 wide × 250 tall at s = 1. */
export function foodStall(x: number, base: number, s: number, o: StallOpts = {}): string {
  const aw = o.awning ?? V.red;
  const st = o.stripe ?? '#FFF6E6';
  const al = darken(aw, 0.36);
  const roof = o.roof ?? '#9FD3C0';
  let a = vshadow(0, 0, 140, 10, 0.18);
  // posts
  for (const px of [-106, 106]) a += path(`M${px} 0V-200`, 'none', stroke(V.woodLine, 13)) + path(`M${px} 0V-200`, 'none', stroke(V.wood, 8));
  // back wall (shadowy interior)
  a += rect(-100, -170, 200, 90, 2, '#F4E3D0', stroke(V.wallLine, 2.4)) + rect(-100, -170, 200, 90, 2, P.ink, { opacity: 0.06 });
  if (o.lit) a += softGlow(0, -126, 90, '#FFE7A0', 0.9);
  // shelf with little jars
  a += rect(-92, -126, 184, 6, 2, V.woodDeep, stroke(V.woodLine, 2));
  for (const [jx, jc] of [[-76, '#FFC4D8'], [-58, '#B9E3C8'], [62, '#FFE38A'], [80, '#C9B8FF']] as const) a += rect(jx - 7, -144, 14, 18, 4, jc, stroke(darken(jc, 0.36), 2)) + rect(jx - 8, -148, 16, 5, 2, V.woodDeep);
  // roof + striped scalloped awning
  a += curvedRoof(128, -198, 34, roof);
  const k = Math.max(4, Math.min(12, o.stripes ?? 8));
  const x0 = -124;
  const w = 248;
  const sw = w / k;
  for (let i = 0; i < k; i++) {
    const sx = x0 + i * sw;
    a += path(`M${n(sx)} -200H${n(sx + sw)}V-178Q${n(sx + sw / 2)} -162 ${n(sx)} -178Z`, i % 2 ? st : aw, stroke(al, 2.4));
  }
  a += path(`M${x0} -200H${x0 + w}`, 'none', stroke(al, 3));
  if (o.curtain) {
    const c = o.curtain;
    const cl = darken(c, 0.34);
    for (let i = 0; i < 4; i++) {
      const px = -96 + i * 48.5;
      a += path(`M${n(px)} -176H${n(px + 44)}V-140Q${n(px + 22)} -136 ${n(px)} -140Z`, c, stroke(cl, 2.2));
      if (i === 1 || i === 2) a += path(`M${n(px + 10)} -150C${n(px + 8)} -160 ${n(px + 16)} -168 ${n(px + 22)} -168C${n(px + 28)} -168 ${n(px + 36)} -160 ${n(px + 34)} -150Z`, '#FFFFFF', stroke(lighten(c, 0.3), 1.6)) + path(`M${n(px + 18)} -166l2 4M${n(px + 22)} -168v5M${n(px + 26)} -166l-2 4`, 'none', stroke(lighten(c, 0.2), 1.4));
    }
  }
  // counter
  a += rect(-112, -84, 224, 10, 4, lighten(V.wood, 0.25), stroke(V.woodLine, 2.8));
  a += rect(-102, -74, 204, 74, 4, url('lvWood'), stroke(V.woodLine, 3));
  for (const px of [-92, -28, 36]) a += rect(px, -64, 56, 52, 5, lighten(V.wood, 0.3), stroke(V.woodLine, 2.2));
  a += steamedDumpling(-64, -26, 0.62) + noodleBowl(64, -24, 0.4, { chopsticks: false, steam: false, egg: false });
  a += circle(0, -38, 13, V.red, stroke(darken(V.red, 0.36), 2.2)) + blossom(0, -38, 8, '#FFF4D6');
  // goods on the counter
  stallBasketPoints(0, 0, 1, o.baskets ?? 2).forEach(([bx, by]) => (a += steamer(bx, by, 0.48, { tiers: o.basketTiers ?? 2, steam: o.steam })));
  stallBowlPoints(0, 0, 1, o.bowls ?? 1).forEach(([bx, by]) => (a += noodleBowl(bx, by, 0.42, { bowl: o.bowlColor, steam: o.steam })));
  // lanterns + sign
  (o.lanterns ?? []).slice(0, 2).forEach((c, i) => (a += paperLantern(i ? 118 : -118, -176, 0.5, { color: c, cord: 4, lit: true, glow: !!o.lit })));
  if (o.sign) a += circle(0, -246, 20, o.sign, stroke(darken(o.sign, 0.36), 3)) + circle(0, -246, 15, '#FFF8EE', stroke(darken(o.sign, 0.2), 1.6)) + steamedDumpling(0, -238, 0.36);
  return place(a, x, base, s);
}

/* ------------------------------------------------------------------ festival things */

/** Festival drum on a little stand, on (x, base). ≈ 100 wide × 130 tall at s = 1. */
export function festivalDrum(x: number, base: number, s = 1, o: { color?: string; head?: string; stand?: boolean; sticks?: boolean; flower?: string | false } = {}): string {
  const color = o.color ?? V.red;
  const ln = darken(color, 0.38);
  const head = o.head ?? '#FFF4E0';
  let a = vshadow(0, 0, 46, 6);
  if (o.stand !== false) a += path('M-34 0L26 -46M34 0L-26 -46', 'none', stroke(V.woodLine, 10)) + path('M-34 0L26 -46M34 0L-26 -46', 'none', stroke(V.wood, 6));
  a += circle(10, -82, 42, darken(color, 0.12), stroke(ln, 3));
  a += path('M10 -124Q40 -120 50 -90', 'none', { ...stroke(lighten(color, 0.3), 4), opacity: 0.6 });
  a += circle(0, -80, 42, color, stroke(ln, 3));
  for (let i = 0; i < 14; i++) {
    const [px, py] = polar(0, -80, 37, i * (360 / 14));
    a += circle(px, py, 2.6, V.gold, stroke(V.goldDeep, 1.2));
  }
  a += circle(0, -80, 32, head, stroke(darken(head, 0.25), 2.4));
  if (o.flower !== false) a += blossom(0, -80, 14, o.flower ?? '#FFC4D8');
  a += shine(-14, -96, 10, 5, -30, 0.6);
  if (o.sticks !== false) a += path('M20 -128L52 -150M30 -122L60 -136', 'none', stroke(V.woodLine, 6)) + path('M20 -128L52 -150M30 -122L60 -136', 'none', stroke(V.wood, 3)) + circle(20, -128, 5, V.red, stroke(ln, 1.6)) + circle(30, -122, 5, V.red, stroke(ln, 1.6));
  return place(a, x, base, s);
}

export type FireworkStyle = 'burst' | 'ring' | 'peony' | 'willow';

/** Firework centred on (x, y) with radius r. Draw on night skies; `trail` adds the rising sparkle trail. */
export function firework(x: number, y: number, r: number, o: { color?: string; color2?: string; rays?: number; style?: FireworkStyle; trail?: boolean } = {}): string {
  const c1 = o.color ?? '#FF9EC4';
  const c2 = o.color2 ?? '#FFE38A';
  const k = Math.max(6, Math.min(24, o.rays ?? 12));
  const style = o.style ?? 'burst';
  let a = circle(0, 0, r * 1.1, c1, { opacity: 0.1 }) + circle(0, 0, r * 0.5, c2, { opacity: 0.12 });
  for (let i = 0; i < k; i++) {
    const ang = (i * 360) / k - 90;
    const c = i % 2 ? c2 : c1;
    const [ex, ey] = polar(0, 0, r, ang);
    if (style === 'burst') {
      const [sx, sy] = polar(0, 0, r * 0.3, ang);
      const [mx, my] = polar(0, 0, r * 0.84, ang);
      a += path(`M${n(sx)} ${n(sy)}L${n(mx)} ${n(my)}`, 'none', stroke(c, Math.max(2, r * 0.06))) + circle(ex, ey, Math.max(2, r * 0.06), c);
    } else if (style === 'peony') {
      const [sx, sy] = polar(0, 0, r * 0.18, ang);
      const [mx, my] = polar(0, 0, r * 0.74, ang);
      a += path(`M${n(sx)} ${n(sy)}L${n(mx)} ${n(my)}`, 'none', { ...stroke(c, Math.max(1.4, r * 0.03)), opacity: 0.8 }) + circle(ex * 0.92, ey * 0.92, Math.max(3, r * 0.1), c);
    } else if (style === 'willow') {
      const [mx, my] = polar(0, 0, r * 0.7, ang);
      a += path(`M0 0Q${n(mx)} ${n(my - r * 0.2)} ${n(ex)} ${n(ey + r * 0.4)}`, 'none', { ...stroke(c, Math.max(1.6, r * 0.04)), opacity: 0.9 }) + circle(ex, ey + r * 0.4, Math.max(1.8, r * 0.045), c);
    } else {
      a += circle(ex, ey, Math.max(2.4, r * 0.07), c);
      const [ix, iy] = polar(0, 0, r * 0.55, ang + 180 / k);
      a += circle(ix, iy, Math.max(1.8, r * 0.05), i % 2 ? c1 : c2);
    }
  }
  a += sparkle(0, 0, Math.max(5, r * 0.16), '#FFFFFF');
  let trail = '';
  if (o.trail) for (let i = 1; i <= 5; i++) trail += circle(x + Math.sin(i) * 3, y + r * 0.45 + i * r * 0.22, Math.max(1.2, 3 - i * 0.35), c2, { opacity: n(1 - i * 0.15) });
  return trail + place(a, x, y, 1);
}

/** Scene seat points on the deck of `dragonBoat(x, y, s, { flip })` for `count` rowers (front to back). */
export function dragonBoatSeats(x: number, y: number, s: number, count: number, flip = false): Pt[] {
  const k = Math.max(0, Math.min(8, count));
  return range(k).map((i) => {
    const lx = k === 1 ? 0 : 96 - (192 * i) / (k - 1);
    return [n(x + (flip ? -lx : lx) * s), n(y - 30 * s)] as Pt;
  });
}

export interface DragonBoatOpts {
  color?: string;
  /** Scales, mane and fin colour. */
  accent?: string;
  /** Paddles dipping into the water (0–8). Default 5. */
  paddles?: number;
  /** Little drum at the stern. */
  drum?: boolean;
  /** Pennant colour at the stern, or false. */
  flag?: string | false;
  mood?: Mood;
  /** Bow faces right by default. */
  flip?: boolean;
  /** Characters sitting in the boat (scene coords, use `dragonBoatSeats()`), drawn behind the hull. */
  crew?: string;
  /** Water band hiding the bottom of the hull (colour), or false. */
  water?: string | false;
  /** White splashes at the bow and paddles. */
  splash?: boolean;
}

/** Festival dragon boat on the water line (x, y), bow (friendly dragon head) to the right. ≈ 440 wide × 180 tall at s = 1. */
export function dragonBoat(x: number, y: number, s: number, o: DragonBoatOpts = {}): string {
  const color = o.color ?? '#7FD3B0';
  const ln = darken(color, 0.4);
  const acc = o.accent ?? V.gold;
  const al = darken(acc, 0.36);
  let a = '';
  // tail at the stern
  a += path('M-150 -30C-172 -44 -188 -62 -190 -86C-192 -104 -174 -112 -166 -100C-160 -90 -168 -84 -176 -88C-172 -64 -158 -50 -136 -34Z', color, stroke(ln, 3));
  a += path('M-186 -66L-202 -70L-190 -58M-180 -48L-196 -48L-180 -38M-168 -36L-180 -30L-164 -26', acc, stroke(al, 2.4));
  if (o.flag) a += path('M-130 -34V-104', 'none', stroke(V.woodLine, 3.4)) + path('M-130 -104L-96 -94L-130 -82Z', o.flag, stroke(darken(o.flag, 0.34), 2.2));
  if (o.drum) a += festivalDrum(-112, -34, 0.3, { sticks: false, stand: false });
  // hull
  const hull = 'M-158 -34H138C154 -34 160 -20 152 -6C144 8 122 14 98 14H-112C-140 14 -158 0 -162 -16C-164 -26 -164 -32 -158 -34Z';
  a += path(hull, color, stroke(ln, 3.4));
  for (const [row, off] of [
    [-20, 0],
    [-4, 9],
  ] as const) {
    let d = '';
    for (let sx = -144 + off; sx < 128; sx += 18) d += `M${sx} ${row}a9 9 0 0 0 18 0`;
    a += path(d, 'none', { ...stroke(lighten(color, 0.45), 3) });
  }
  a += path('M-158 -34H140', 'none', stroke(al, 9)) + path('M-158 -34H140', 'none', stroke(acc, 5));
  a += path('M-140 2Q0 12 130 2', 'none', { ...stroke(darken(color, 0.15), 4), opacity: 0.5 });
  // neck + head
  a += path('M108 -34C124 -62 138 -86 160 -100L180 -86C160 -74 148 -56 142 -34Z', color, stroke(ln, 3));
  for (const [mx, my] of [[124, -54], [134, -70], [146, -84]] as const) a += path(`M${mx} ${my}l-12 -4l6 10Z`, acc, stroke(al, 2));
  a += path('M150 -124L136 -132L146 -116L132 -112L148 -104L138 -94L154 -96', acc, stroke(al, 2.4));
  a += path('M162 -140Q154 -158 162 -166Q168 -154 172 -142ZM182 -142Q182 -162 194 -166Q194 -150 192 -140Z', acc, stroke(al, 2.4));
  const headD = 'M150 -116C150 -140 172 -148 190 -142C204 -138 208 -128 216 -124C230 -120 234 -104 226 -96C218 -88 202 -90 192 -88C172 -84 150 -94 150 -116Z';
  a += path(headD, color, stroke(ln, 3.2));
  a += ellipse(214, -104, 14, 10, lighten(color, 0.45), stroke(ln, 2)) + circle(212, -110, 2.2, ln) + circle(222, -108, 2.2, ln);
  a += path('M224 -98C240 -96 248 -104 244 -112C242 -118 234 -116 236 -110M220 -94C232 -84 246 -86 250 -80', 'none', stroke(al, 2.6));
  a += shine(164, -132, 8, 4, -25, 0.6);
  a += face({ x: 180, y: -118, s: 0.6, mood: o.mood ?? 'joy', gap: 12, blush: '#FF9FB0' });
  // paddles
  const k = Math.max(0, Math.min(8, o.paddles ?? 5));
  for (let i = 0; i < k; i++) {
    const px = k === 1 ? 0 : 90 - (190 * i) / (k - 1);
    a += path(`M${n(px)} -44L${n(px - 22)} 16`, 'none', stroke(V.woodLine, 6)) + path(`M${n(px)} -44L${n(px - 22)} 16`, 'none', stroke(V.wood, 3));
    a += ellipse(px - 24, 18, 5.5, 12, V.wood, { ...stroke(V.woodLine, 2.2), transform: `rotate(20 ${n(px - 24)} 18)` });
    if (o.splash) a += circle(px - 30, 10, 3.4, '#FFFFFF') + circle(px - 18, 8, 2.6, '#FFFFFF');
  }
  if (o.water !== false) {
    const wc = o.water ?? V.water;
    a += path('M-200 6Q-170 0 -140 6T-80 6T-20 6T40 6T100 6T160 6T220 6V26H-200Z', wc) + path('M-200 6Q-170 0 -140 6T-80 6T-20 6T40 6T100 6T160 6T220 6', 'none', stroke('#FFFFFF', 3));
  }
  if (o.splash) a += circle(158, 2, 7, '#FFFFFF') + circle(170, -4, 4.5, '#FFFFFF') + circle(176, 6, 3.4, '#FFFFFF') + circle(-166, 2, 5, '#FFFFFF');
  return (o.crew ?? '') + place(a, x, y, s, !!o.flip);
}

export interface SpringOpts {
  time?: Time;
  /** Steam wisps rising from the water (0–5). Default 3. */
  steam?: number;
  /** Snow caps on the rim rocks. */
  snow?: boolean;
}

/** Back half of a hot spring centred on its water surface (x, y), `w` wide: back rocks + water. */
export function hotSpringBack(x: number, y: number, w: number, o: SpringOpts = {}): string {
  const rx = w / 2;
  const ry = w * 0.17;
  const r = rng(Math.round(w));
  let s = '';
  for (let i = 0; i < 7; i++) {
    const ang = 192 + i * 26;
    const px = x + Math.cos((ang * Math.PI) / 180) * rx * 1.02;
    const py = y + Math.sin((ang * Math.PI) / 180) * ry * 1.06;
    s += gardenRock(px, py + 8, w * (0.16 + r() * 0.06), w * (0.1 + r() * 0.05), { snow: o.snow, flip: i % 2 === 1 });
  }
  s += ellipse(x, y, rx, ry, url(o.time === 'night' ? 'lvWaterN' : 'lvSpring'), stroke(V.waterLine, 3));
  s += ellipse(x - rx * 0.1, y - ry * 0.15, rx * 0.7, ry * 0.5, '#FFFFFF', { opacity: 0.3 });
  s += path(`M${n(x - rx * 0.5)} ${n(y + ry * 0.2)}q${n(rx * 0.12)} -6 ${n(rx * 0.24)} 0M${n(x + rx * 0.2)} ${n(y + ry * 0.4)}q${n(rx * 0.1)} -5 ${n(rx * 0.2)} 0`, 'none', { ...stroke('#FFFFFF', 3), opacity: 0.7 });
  return s;
}

/** Front half of a hot spring (front rim rocks + steam spread from the left to the right edge, 1 = left only): draw after anyone bathing in it. */
export function hotSpringFront(x: number, y: number, w: number, o: SpringOpts = {}): string {
  const rx = w / 2;
  const ry = w * 0.17;
  const r = rng(Math.round(w) + 9);
  let s = '';
  for (let i = 0; i < 6; i++) {
    const ang = 12 + i * 31;
    const px = x + Math.cos((ang * Math.PI) / 180) * rx * 1.04;
    const py = y + Math.sin((ang * Math.PI) / 180) * ry * 1.1;
    s += gardenRock(px, py + w * 0.06, w * (0.17 + r() * 0.06), w * (0.08 + r() * 0.04), { snow: o.snow, flip: i % 2 === 0 });
  }
  const k = Math.max(0, Math.min(5, o.steam ?? 3));
  for (let i = 0; i < k; i++) s += steamCurl(k === 1 ? x - rx * 0.55 : x - rx * 0.75 + (rx * 1.5 * i) / (k - 1), y - ry * 0.2 - (i % 2) * 10, w / 260 + 0.25, { flip: i % 2 === 1, opacity: 0.75 });
  return s;
}

/** Complete rocky hot spring (back + front) centred on its water surface (x, y), `w` wide (height ≈ 0.45 w). */
export function hotSpring(x: number, y: number, w: number, o: SpringOpts = {}): string {
  return hotSpringBack(x, y, w, o) + hotSpringFront(x, y, w, o);
}

/* ------------------------------------------------------------------ night sparkle */

/** Scene centres of the fireflies drawn by `fireflies(seed, count, box)`. */
export function fireflyPoints(seed: number, count: number, box: Box): Pt[] {
  return scatter(seed, count, box, 30).map(([px, py]) => [n(px), n(py)] as Pt);
}

/** Glowing fireflies (deterministic) in a box. */
export function fireflies(seed: number, count: number, box: Box, color = '#FFF3A0'): string {
  return g(
    fireflyPoints(seed, count, box)
      .map(([px, py]) => circle(px, py, 9, color, { opacity: 0.16 }) + circle(px, py, 5, color, { opacity: 0.35 }) + circle(px, py, 2.6, '#FFFDE8'))
      .join(''),
  );
}

export { sparkle, P, mix };
