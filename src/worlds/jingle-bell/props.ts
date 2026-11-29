/**
 * Jingle Bell Village — Christmas scenery & props.
 *
 * Same rules as every Little Wonder world: soft pastels, plum outlines, light from the upper
 * left, everything returns SVG markup drawn around an anchor (usually the ground contact
 * point), and every bit a level may want to change is a parameter.
 *
 * Snowy outdoor pieces (pine, cottage, snowman, sled, lantern, falling snow, moon…) are re-used
 * from Frostlight Kingdom and re-exported here, so a Christmas level only imports this file.
 * Include `xmasDefs()` once per picture (it also contains the Frostlight gradients).
 */
import { P, circle, darken, defs, ellipse, g, lighten, linear, n, path, polar, radial, range, rect, rng, shine, sparkle, star, stroke, url } from '../../art/kit.ts';
import type { Attrs } from '../../art/kit.ts';
import { F, frostDefs, glow, lshadow, place } from '../frostlight/props.ts';

export {
  F,
  aurora,
  bench,
  bunting,
  buntingPoint,
  cottage,
  farPine,
  fallingSnow,
  fence,
  glow,
  groundSparkles,
  icicleRow,
  lampPost,
  lantern,
  lshadow,
  miniFlake,
  mirror,
  moon,
  mountains,
  mug,
  pine,
  place,
  skyStars,
  sled,
  snowBank,
  snowCap,
  snowCloud,
  snowGround,
  snowflake,
  snowman,
  softCloud,
  windowGlow,
} from '../frostlight/props.ts';

/* ------------------------------------------------------------------ palette */

/** Christmas tones: candy reds, minty pine greens, warm gold and gingerbread, all pastel. */
export const X = {
  red: '#F47C8C',
  redDeep: '#D2546A',
  redSoft: '#FFC2CB',
  green: '#7ACFA0',
  greenDeep: '#3F9A74',
  greenLine: '#2F7A62',
  greenSoft: '#C8F0D8',
  tree: '#6CC69C',
  treeDeep: '#3E9E7C',
  treeLine: '#2C7466',
  gold: '#FFD66B',
  goldDeep: '#E2A23A',
  cream: '#FFF7EA',
  ginger: '#E3A574',
  gingerDeep: '#B9784F',
  gingerLine: '#93593A',
  icing: '#FFFFFF',
  wood: '#E3B488',
  woodDeep: '#B9825C',
  brick: '#F0A99A',
  brickLine: '#BE6F68',
  wall: '#FFE9DA',
  wallLine: '#E2BCA6',
  plum: '#B79BFF',
  blue: '#8EC5FF',
  /** Ornament and light colours, chosen to stay distinct from each other at a glance. */
  baubles: ['#F47C8C', '#FFD66B', '#8EC5FF', '#B79BFF', '#7ACFA0', '#FF9DC9'] as string[],
} as const;

/* ------------------------------------------------------------------ gradients */

/** Shared Christmas gradients (plus all Frostlight ones). Include once per picture. */
export function xmasDefs(): string {
  return (
    frostDefs() +
    linear('xmTree', [
      [0, '#8EDDB4'],
      [1, '#4FAE87'],
    ]) +
    linear('xmWall', [
      [0, '#FFF1E4'],
      [1, '#FFDCCB'],
    ]) +
    linear('xmFloor', [
      [0, '#EDC39C'],
      [1, '#D9A57D'],
    ]) +
    linear('xmRug', [
      [0, '#FF9FAD'],
      [1, '#EC7A8D'],
    ]) +
    linear('xmNight', [
      [0, '#6F6DC9'],
      [0.45, '#9C8FE0'],
      [0.8, '#D9B8EC'],
      [1, '#FFD3DF'],
    ]) +
    linear('xmGinger', [
      [0, '#EFB887'],
      [1, '#D69460'],
    ]) +
    linear('xmFire', [
      [0, '#FFF3B8'],
      [0.45, '#FFC46E'],
      [1, '#FF8C7A'],
    ]) +
    linear('xmBrick', [
      [0, '#F6B8A8'],
      [1, '#E2948A'],
    ]) +
    radial('xmWarm', [
      [0, '#FFF3C8', 0.95],
      [0.4, '#FFD98E', 0.5],
      [1, '#FFC46E', 0],
    ]) +
    radial('xmRedGlow', [
      [0, '#FFE1E6', 0.9],
      [0.45, '#FFB3C0', 0.45],
      [1, '#FF9AAE', 0],
    ])
  );
}

/** Wrap defs for a sticker or badge that uses this world's gradients. */
export const xmasSheet = (): string => defs(xmasDefs());

/* ------------------------------------------------------------------ small decorations */

export type OrnamentShape = 'ball' | 'star' | 'heart' | 'bell' | 'drop';

/** One hanging tree ornament centred on (x, y) with radius r. */
export function ornament(x: number, y: number, r: number, color: string, shape: OrnamentShape = 'ball'): string {
  const ln = darken(color, 0.34);
  const cap = rect(x - r * 0.32, y - r - r * 0.32, r * 0.64, r * 0.4, r * 0.1, X.gold, stroke(X.goldDeep, Math.max(1.4, r * 0.12)));
  const w = Math.max(2, r * 0.18);
  switch (shape) {
    case 'star':
      return star(x, y, r * 1.15, color, { outline: ln, width: w, inner: 0.52 }) + shine(x - r * 0.3, y - r * 0.35, r * 0.22, r * 0.14);
    case 'heart': {
      const d = `M${n(x)} ${n(y + r)}C${n(x - r * 1.5)} ${n(y)} ${n(x - r * 1.05)} ${n(y - r * 1.15)} ${n(x)} ${n(y - r * 0.4)}C${n(x + r * 1.05)} ${n(y - r * 1.15)} ${n(x + r * 1.5)} ${n(y)} ${n(x)} ${n(y + r)}Z`;
      return path(d, color, stroke(ln, w)) + shine(x - r * 0.45, y - r * 0.35, r * 0.24, r * 0.15);
    }
    case 'bell':
      return bell(x, y + r * 0.1, r / 16, color);
    case 'drop':
      return (
        cap +
        path(`M${n(x)} ${n(y - r)}C${n(x + r * 0.9)} ${n(y - r * 0.2)} ${n(x + r * 0.9)} ${n(y + r * 0.9)} ${n(x)} ${n(y + r * 1.25)}C${n(x - r * 0.9)} ${n(y + r * 0.9)} ${n(x - r * 0.9)} ${n(y - r * 0.2)} ${n(x)} ${n(y - r)}Z`, color, stroke(ln, w)) +
        shine(x - r * 0.3, y - r * 0.1, r * 0.2, r * 0.32, -10)
      );
    default:
      return (
        cap +
        circle(x, y, r, color, stroke(ln, w)) +
        path(`M${n(x - r * 0.92)} ${n(y + r * 0.1)}Q${n(x)} ${n(y + r * 0.5)} ${n(x + r * 0.92)} ${n(y + r * 0.1)}`, 'none', { ...stroke(lighten(color, 0.55), w * 0.9), opacity: 0.9 }) +
        shine(x - r * 0.36, y - r * 0.36, r * 0.3, r * 0.2)
      );
  }
}

/** Jingle bell centred on (x, y). `s` = scale (1 ≈ 32 wide). */
export function bell(x: number, y: number, s: number, color: string = X.gold): string {
  const ln = darken(color, 0.36);
  return place(
    path('M-14 8C-14 -6 -10 -16 0 -16C10 -16 14 -6 14 8L18 12H-18Z', color, stroke(ln, 3)) +
      circle(0, -18, 3.2, 'none', stroke(ln, 2.4)) +
      circle(0, 14, 4.4, darken(color, 0.15), stroke(ln, 2.2)) +
      path('M-10 2H10', 'none', { ...stroke(lighten(color, 0.5), 2.6), opacity: 0.8 }) +
      shine(-5, -7, 3.6, 2.4),
    x,
    y,
    s,
  );
}

/** Holly: two pointed leaves and three berries, centred on (x, y). */
export function holly(x: number, y: number, s = 1, rot = 0, berry: string = X.red): string {
  const leaf = (flip: number) =>
    path(
      `M0 0C${8 * flip} -6 ${14 * flip} -2 ${18 * flip} -8C${20 * flip} -2 ${26 * flip} -2 ${30 * flip} -6C${30 * flip} 2 ${24 * flip} 8 ${20 * flip} 8C${22 * flip} 12 ${16 * flip} 14 ${10 * flip} 10C${6 * flip} 10 ${2 * flip} 6 0 0Z`,
      X.green,
      stroke(X.greenLine, 2.4),
    ) + path(`M2 1L${24 * flip} -2`, 'none', { ...stroke(X.greenDeep, 1.6), opacity: 0.8 });
  const bl = darken(berry, 0.35);
  return place(leaf(1) + leaf(-1) + circle(-4, -2, 5, berry, stroke(bl, 2)) + circle(4, -3, 5, berry, stroke(bl, 2)) + circle(0, 4, 5, berry, stroke(bl, 2)) + circle(-5.5, -4, 1.4, '#fff', { opacity: 0.8 }), x, y, s, false, rot);
}

/** Candy cane standing on (x, base), hook at the top. `flip` hooks the other way. */
export function candyCane(x: number, base: number, h: number, o: { flip?: boolean; stripe?: string; base?: string; width?: number } = {}): string {
  const w = o.width ?? Math.max(8, h * 0.12);
  const hookR = h * 0.2;
  const d = `M0 0V${n(-h + hookR)}A${n(hookR)} ${n(hookR)} 0 0 1 ${n(hookR * 2)} ${n(-h + hookR)}`;
  const stripe = o.stripe ?? X.red;
  const body = o.base ?? '#FFFFFF';
  const len = h - hookR + Math.PI * hookR;
  const seg = w * 1.25;
  return place(
    path(d, 'none', stroke(darken(stripe, 0.35), w + 5)) +
      path(d, 'none', stroke(body, w)) +
      path(d, 'none', { ...stroke(stripe, w), 'stroke-linecap': 'butt', 'stroke-dasharray': `${n(seg)} ${n(seg)}`, 'stroke-dashoffset': n(len % (seg * 2)) }) +
      path(`M${n(-w * 0.22)} -6V${n(-h + hookR)}`, 'none', { ...stroke('#fff', w * 0.22), opacity: 0.55 }),
    x,
    base,
    1,
    !!o.flip,
  );
}

/** Wrapped present standing on (x, base). */
export function present(
  x: number,
  base: number,
  w: number,
  h: number,
  color: string,
  ribbon: string,
  o: { pattern?: 'dots' | 'stripes' | 'stars' | 'none'; bow?: boolean; lid?: boolean; shadow?: boolean } = {},
): string {
  const ln = darken(color, 0.32);
  const rl = darken(ribbon, 0.3);
  const top = base - h;
  let a = o.shadow === false ? '' : lshadow(x, base, w * 0.6, 5);
  a += rect(x - w / 2, top, w, h, 5, color, stroke(ln, 3.4));
  const pat = o.pattern ?? 'none';
  const light = lighten(color, 0.5);
  if (pat === 'dots') {
    for (const [fx, fy] of [
      [0.2, 0.3],
      [0.78, 0.25],
      [0.25, 0.75],
      [0.75, 0.72],
    ])
      a += circle(x - w / 2 + fx * w, top + fy * h, Math.max(2.5, w * 0.06), light);
  } else if (pat === 'stripes') {
    for (let i = 1; i < 5; i++) a += path(`M${n(x - w / 2 + (i * w) / 5)} ${n(top + 3)}V${n(base - 3)}`, 'none', { ...stroke(light, Math.max(3, w * 0.07)), opacity: 0.85 });
  } else if (pat === 'stars') {
    a += star(x - w * 0.27, top + h * 0.3, Math.max(4, w * 0.09), light) + star(x + w * 0.27, top + h * 0.7, Math.max(4, w * 0.09), light) + star(x + w * 0.26, top + h * 0.26, Math.max(3, w * 0.06), light);
  }
  if (o.lid !== false) a += rect(x - w / 2 - 3, top - 8, w + 6, 13, 4, lighten(color, 0.18), stroke(ln, 3.2));
  a += rect(x - Math.max(4, w * 0.08), top - (o.lid !== false ? 8 : 0), Math.max(8, w * 0.16), h + (o.lid !== false ? 8 : 0), 2, ribbon, stroke(rl, 2));
  if (o.bow !== false) {
    const by = top - (o.lid !== false ? 8 : 0);
    const bw = Math.max(14, w * 0.34);
    a +=
      path(`M${n(x)} ${n(by)}C${n(x - bw)} ${n(by - bw * 0.9)} ${n(x - bw * 1.1)} ${n(by + 2)} ${n(x)} ${n(by)}Z`, ribbon, stroke(rl, 2.6)) +
      path(`M${n(x)} ${n(by)}C${n(x + bw)} ${n(by - bw * 0.9)} ${n(x + bw * 1.1)} ${n(by + 2)} ${n(x)} ${n(by)}Z`, ribbon, stroke(rl, 2.6)) +
      circle(x, by, Math.max(3.5, bw * 0.22), lighten(ribbon, 0.2), stroke(rl, 2.2));
  }
  a += shine(x - w * 0.3, top + h * 0.22, w * 0.1, h * 0.08, -30, 0.45);
  return g(a);
}

/** Christmas stocking hanging from its cuff at (x, y) (toe points right unless flipped). `s` 1 ≈ 90 tall. */
export function stocking(x: number, y: number, s: number, color: string, o: { cuff?: string; pattern?: 'stripes' | 'dots' | 'heart' | 'none'; flip?: boolean; peek?: string } = {}): string {
  const ln = darken(color, 0.34);
  const cuff = o.cuff ?? '#FFFFFF';
  const body = 'M-20 10V58C-20 78 -4 88 14 88H30C44 88 48 70 36 62L18 52V10Z';
  let a = o.peek ?? '';
  a += path(body, color, stroke(ln, 3.6));
  const light = lighten(color, 0.5);
  if (o.pattern === 'stripes') a += path('M-20 30H18M-20 46H18M-14 64Q4 70 26 66', 'none', stroke(light, 5));
  else if (o.pattern === 'dots') a += circle(-8, 28, 3.6, light) + circle(8, 40, 3.6, light) + circle(-6, 54, 3.6, light) + circle(12, 72, 3.6, light) + circle(28, 76, 3.2, light);
  else if (o.pattern === 'heart') a += path('M0 56C-12 46 -8 36 0 42C8 36 12 46 0 56Z', light);
  a += path('M14 88H30C44 88 48 70 36 62L30 59C34 70 26 84 14 84Z', darken(color, 0.12), { opacity: 0.7 });
  a += rect(-26, -4, 50, 18, 8, cuff, stroke(darken(cuff === '#FFFFFF' ? '#D9D3EE' : cuff, 0.25), 3.4));
  a += path('M-2 -4V-14', 'none', stroke(ln, 3)) + circle(-2, -16, 3.5, 'none', stroke(ln, 2.6));
  a += shine(-12, 22, 4, 9, -8, 0.4);
  return place(a, x, y, s, !!o.flip);
}

/** Door wreath centred on (x, y), outer radius r. */
export function wreath(x: number, y: number, r: number, o: { bow?: string | false; berries?: number; lights?: boolean } = {}): string {
  const ring = r * 0.34;
  let a = circle(x, y, r - ring / 2, 'none', stroke(X.greenLine, ring + 5)) + circle(x, y, r - ring / 2, 'none', stroke(X.green, ring));
  const rr = rng(Math.round(r * 7));
  for (let i = 0; i < 14; i++) {
    const [px, py] = polar(x, y, r - ring / 2 + (rr() - 0.5) * ring * 0.6, i * (360 / 14));
    a += path(`M${n(px - 5)} ${n(py)}Q${n(px)} ${n(py - 6)} ${n(px + 5)} ${n(py)}`, 'none', { ...stroke(X.greenDeep, 2.2), opacity: 0.7 });
  }
  const berries = o.berries ?? 5;
  for (let i = 0; i < berries; i++) {
    const [px, py] = polar(x, y, r - ring / 2, -60 + i * (360 / Math.max(1, berries)));
    a += o.lights ? circle(px, py, ring * 0.38, X.baubles[i % X.baubles.length], stroke(darken(X.baubles[i % X.baubles.length], 0.35), 1.8)) : circle(px, py, ring * 0.24, X.red, stroke(X.redDeep, 1.8));
  }
  if (o.bow !== false) a += bow(x, y + r - ring * 0.4, r * 0.02, o.bow ?? X.red);
  return g(a);
}

/** Ribbon bow centred on (x, y). `s` 1 ≈ 44 wide. */
export function bow(x: number, y: number, s: number, color: string = X.red): string {
  const ln = darken(color, 0.34);
  return place(
    path('M-4 2L-14 26L-6 22L-2 30L2 4Z', color, stroke(ln, 2.6)) +
      path('M4 2L14 26L6 22L2 30L-2 4Z', color, stroke(ln, 2.6)) +
      path('M0 0C-14 -18 -26 -10 -22 2C-20 10 -8 6 0 0Z', color, stroke(ln, 2.8)) +
      path('M0 0C14 -18 26 -10 22 2C20 10 8 6 0 0Z', color, stroke(ln, 2.8)) +
      circle(0, 0, 5.5, lighten(color, 0.15), stroke(ln, 2.4)) +
      shine(-13, -6, 4, 2.4),
    x,
    y,
    s,
  );
}

/** Points along a sagging string from (x0,y0) to (x1,y1). */
export function sagPoint(x0: number, y0: number, x1: number, y1: number, sag: number, t: number): [number, number] {
  const mx = (x0 + x1) / 2;
  const my = (y0 + y1) / 2 + sag * 2;
  const u = 1 - t;
  return [u * u * x0 + 2 * u * t * mx + t * t * x1, u * u * y0 + 2 * u * t * my + t * t * y1];
}

/**
 * Twinkle-light string along a sagging wire. `colors` cycles per bulb; pass a single colour for
 * a plain string. Set `lit` false for dark bulbs. Bulb t-positions are evenly spaced.
 */
export function stringLights(x0: number, y0: number, x1: number, y1: number, sag: number, count: number, colors: string[] = X.baubles, o: { lit?: boolean; bulb?: number; wire?: string } = {}): string {
  const mx = (x0 + x1) / 2;
  const my = (y0 + y1) / 2 + sag * 2;
  const wire = o.wire ?? X.greenLine;
  const r = o.bulb ?? 6;
  let a = path(`M${n(x0)} ${n(y0)}Q${n(mx)} ${n(my)} ${n(x1)} ${n(y1)}`, 'none', stroke(wire, 2.6));
  for (let i = 0; i < count; i++) {
    const [bx, by] = sagPoint(x0, y0, x1, y1, sag, (i + 0.5) / count);
    a += lightBulb(bx, by, r, colors[i % colors.length], o.lit !== false);
  }
  return g(a);
}

/** One little light bulb hanging from (x, y). */
export function lightBulb(x: number, y: number, r: number, color: string, lit = true): string {
  const c = lit ? color : mix2(color);
  return (
    (lit ? circle(x, y + r * 1.4, r * 2.3, url('xmWarm'), { opacity: 0.75 }) : '') +
    rect(x - r * 0.45, y - 1, r * 0.9, r * 0.8, 1.5, X.greenDeep) +
    path(`M${n(x)} ${n(y + r * 0.4)}C${n(x + r)} ${n(y + r * 0.8)} ${n(x + r * 0.9)} ${n(y + r * 2.4)} ${n(x)} ${n(y + r * 2.6)}C${n(x - r * 0.9)} ${n(y + r * 2.4)} ${n(x - r)} ${n(y + r * 0.8)} ${n(x)} ${n(y + r * 0.4)}Z`, c, stroke(darken(c, 0.32), 1.6)) +
    ellipse(x - r * 0.28, y + r * 1.3, r * 0.2, r * 0.4, '#fff', { opacity: lit ? 0.8 : 0.4 })
  );
}
const mix2 = (c: string): string => darken(lighten(c, 0.2), 0.35);

/* ------------------------------------------------------------------ the Christmas tree */

export interface TreeOpts {
  /** Topper: star, heart, bow, or none. */
  topper?: 'star' | 'heart' | 'bow' | false;
  topperColor?: string;
  /** Ornaments in scene coords: [x, y, colour, shape?, radius?]. */
  ornaments?: Array<[number, number, string, OrnamentShape?, number?]>;
  /** Garland colour (two swags) or false. */
  garland?: string | false;
  /** Twinkle lights (deterministic positions) or false. */
  lights?: boolean;
  seed?: number;
  /** Snow on the branches (outdoor tree). */
  snowy?: boolean;
  pot?: string | false;
  shadow?: boolean;
}

/** Tier geometry for a Christmas tree (so levels can place ornaments on it). */
export function treeTiers(_x: number, base: number, h: number): Array<{ top: number; bottom: number; hw: number }> {
  const w = h * 0.7;
  const trunkH = h * 0.1;
  return range(4).map((i) => {
    const bottom = base - trunkH - i * h * 0.19;
    return { top: bottom - h * 0.34, bottom, hw: (w / 2) * (1 - i * 0.2) };
  });
}

/** Top point of the tree (where the topper sits). */
export const treeTop = (x: number, base: number, h: number): [number, number] => {
  const t = treeTiers(x, base, h);
  return [x, t[3].top];
};

/** A big, friendly Christmas tree standing on (x, base); `h` ≈ total height without topper. */
export function xmasTree(x: number, base: number, h: number, o: TreeOpts = {}): string {
  const tiers = treeTiers(x, base, h);
  const trunkH = h * 0.1;
  let a = o.shadow === false ? '' : lshadow(x, base, h * 0.42, h * 0.04);
  if (o.pot !== false) {
    const pc = o.pot ?? X.red;
    a += rect(x - h * 0.05, base - trunkH - h * 0.06, h * 0.1, trunkH + h * 0.04, 3, url('fkWood'), stroke(darken(P.wood, 0.35), 3));
    a += path(`M${n(x - h * 0.13)} ${n(base - h * 0.1)}H${n(x + h * 0.13)}L${n(x + h * 0.1)} ${n(base)}H${n(x - h * 0.1)}Z`, pc, stroke(darken(pc, 0.34), 3.5));
    a += path(`M${n(x - h * 0.14)} ${n(base - h * 0.1)}H${n(x + h * 0.14)}`, 'none', stroke(lighten(pc, 0.4), 5));
  } else a += rect(x - h * 0.05, base - trunkH - 4, h * 0.1, trunkH + 4, 3, url('fkWood'), stroke(darken(P.wood, 0.35), 3));
  tiers.forEach((t, i) => {
    const body =
      `M${n(x)} ${n(t.top)}` +
      `C${n(x + t.hw * 0.3)} ${n(t.top + (t.bottom - t.top) * 0.4)} ${n(x + t.hw * 0.7)} ${n(t.bottom - 18)} ${n(x + t.hw)} ${n(t.bottom - 4)}` +
      `Q${n(x + t.hw * 0.78)} ${n(t.bottom + 8)} ${n(x + t.hw * 0.52)} ${n(t.bottom + 1)}` +
      `Q${n(x + t.hw * 0.26)} ${n(t.bottom + 10)} ${n(x)} ${n(t.bottom + 2)}` +
      `Q${n(x - t.hw * 0.26)} ${n(t.bottom + 10)} ${n(x - t.hw * 0.52)} ${n(t.bottom + 1)}` +
      `Q${n(x - t.hw * 0.78)} ${n(t.bottom + 8)} ${n(x - t.hw)} ${n(t.bottom - 4)}` +
      `C${n(x - t.hw * 0.7)} ${n(t.bottom - 18)} ${n(x - t.hw * 0.3)} ${n(t.top + (t.bottom - t.top) * 0.4)} ${n(x)} ${n(t.top)}Z`;
    a += path(body, url('xmTree'), stroke(X.treeLine, 4));
    // soft shade on the right, highlight on the left (light from the upper left)
    a += path(`M${n(x + t.hw * 0.25)} ${n(t.top + (t.bottom - t.top) * 0.45)}Q${n(x + t.hw * 0.7)} ${n(t.bottom - 12)} ${n(x + t.hw * 0.86)} ${n(t.bottom - 4)}`, 'none', { ...stroke(X.treeDeep, 6), opacity: 0.35 });
    a += path(`M${n(x - t.hw * 0.2)} ${n(t.top + (t.bottom - t.top) * 0.35)}Q${n(x - t.hw * 0.5)} ${n(t.bottom - 20)} ${n(x - t.hw * 0.7)} ${n(t.bottom - 8)}`, 'none', { ...stroke('#C6F2DA', 4), opacity: 0.55 });
    if (o.snowy) a += path(`M${n(x - t.hw * 0.9)} ${n(t.bottom - 4)}Q${n(x - t.hw * 0.6)} ${n(t.bottom + 4)} ${n(x - t.hw * 0.4)} ${n(t.bottom - 1)}Q${n(x - t.hw * 0.1)} ${n(t.bottom + 6)} ${n(x + t.hw * 0.2)} ${n(t.bottom)}`, 'none', stroke('#FFFFFF', 6));
    if (i === 3 && o.snowy) a += path(`M${n(x - 10)} ${n(t.top + 16)}L${n(x)} ${n(t.top + 2)}L${n(x + 10)} ${n(t.top + 16)}`, 'none', stroke('#FFFFFF', 6));
  });
  if (o.garland) {
    const gc = o.garland;
    for (const i of [0, 2]) {
      const t = tiers[i];
      const y0 = t.bottom - (t.bottom - t.top) * 0.62;
      const hw0 = t.hw * 0.58;
      const d = `M${n(x - hw0)} ${n(y0)}Q${n(x)} ${n(y0 + 30)} ${n(x + hw0 * 1.08)} ${n(y0 - 6)}`;
      a += path(d, 'none', stroke(darken(gc, 0.3), 9)) + path(d, 'none', stroke(gc, 5.5)) + path(d, 'none', { ...stroke('#fff', 2), 'stroke-dasharray': '2 9', opacity: 0.85 });
    }
  }
  if (o.lights) {
    const r = rng(o.seed ?? 5);
    tiers.forEach((t, ti) => {
      const per = 4 - Math.floor(ti / 2);
      for (let k = 0; k < per; k++) {
        const fx = (k + 0.5) / per - 0.5;
        const yy = t.bottom - 14 - r() * (t.bottom - t.top) * 0.35;
        const span = t.hw * (1 - (t.bottom - yy) / (t.bottom - t.top)) * 1.5;
        const xx = x + fx * span;
        const col = X.baubles[(ti * 3 + k) % X.baubles.length];
        a += circle(xx, yy, 8, url('xmWarm'), { opacity: 0.85 }) + circle(xx, yy, 3.6, lighten(col, 0.35), stroke(darken(col, 0.2), 1.4));
      }
    });
  }
  for (const [ox, oy, oc, shape, orr] of o.ornaments ?? []) a += ornament(ox, oy, orr ?? 12, oc, shape ?? 'ball');
  if (o.topper) {
    const [tx, ty] = treeTop(x, base, h);
    const c = o.topperColor ?? X.gold;
    const sz = Math.max(18, h * 0.075);
    a += glow(tx, ty - 4, sz * 2.1);
    if (o.topper === 'star') a += star(tx, ty - 4, sz, c, { outline: darken(c, 0.32), width: 4.5 }) + shine(tx - sz * 0.28, ty - sz * 0.4, sz * 0.24, sz * 0.14);
    else if (o.topper === 'heart') a += ornament(tx, ty - 4, sz * 0.85, c, 'heart');
    else a += bow(tx, ty - 2, sz / 18, c);
  }
  return g(a);
}

/* ------------------------------------------------------------------ baking */

/** Gingerbread cookie person lying flat / standing on (x, y) centre. `s` 1 ≈ 70 tall. */
export function gingerCookie(x: number, y: number, s: number, o: { mood?: 'happy' | 'joy' | 'wink' | 'surprised'; buttons?: number; icing?: string; rot?: number } = {}): string {
  const icing = o.icing ?? X.icing;
  const body =
    'M0 -36C10 -36 16 -30 16 -21C16 -15 13 -12 10 -10L26 -8C32 -7 33 1 27 3L14 4L18 26C19 32 12 35 9 30L0 16L-9 30C-12 35 -19 32 -18 26L-14 4L-27 3C-33 1 -32 -7 -26 -8L-10 -10C-13 -12 -16 -15 -16 -21C-16 -30 -10 -36 0 -36Z';
  let a = path(body, url('xmGinger'), stroke(X.gingerLine, 3));
  a += path('M-24 -4Q-21 -1 -24 2M24 -4Q21 -1 24 2M-14 25Q-11 28 -8 26M14 25Q11 28 8 26', 'none', stroke(icing, 2.4));
  const m = o.mood ?? 'happy';
  a += m === 'joy' ? path('M-7 -23Q-5 -27 -3 -23M3 -23Q5 -27 7 -23', 'none', stroke(X.gingerLine, 2)) : m === 'wink' ? circle(-5, -23, 2.2, X.gingerLine) + path('M3 -23Q5 -26 7 -23', 'none', stroke(X.gingerLine, 2)) : circle(-5, -23, m === 'surprised' ? 2.8 : 2.2, X.gingerLine) + circle(5, -23, m === 'surprised' ? 2.8 : 2.2, X.gingerLine);
  a += m === 'surprised' ? circle(0, -15, 2.4, 'none', stroke(icing, 2)) : path('M-6 -17Q0 -11 6 -17', 'none', stroke(icing, 2.4));
  const btn = ['#FF8FAE', '#7ACFA0', '#FFD66B', '#8EC5FF'];
  for (let i = 0; i < (o.buttons ?? 2); i++) a += circle(0, -4 + i * 8, 2.8, btn[i % btn.length], stroke(darken(btn[i % btn.length], 0.35), 1.2));
  return place(a, x, y, s, false, o.rot ?? 0);
}

export type CookieShape = 'star' | 'tree' | 'round' | 'heart' | 'bell';

/** Sugar cookie centred on (x, y), radius-ish r, with icing colour. */
export function cookie(x: number, y: number, r: number, shape: CookieShape, icing: string): string {
  const base = '#F4D2A6';
  const bl = darken(base, 0.4);
  const il = darken(icing, 0.25);
  switch (shape) {
    case 'star':
      return star(x, y, r, base, { outline: bl, width: 2.6, inner: 0.55 }) + star(x, y, r * 0.7, icing, { outline: icing, width: 2, inner: 0.55 });
    case 'tree':
      return path(`M${n(x)} ${n(y - r)}L${n(x + r * 0.9)} ${n(y + r * 0.7)}H${n(x - r * 0.9)}Z`, base, stroke(bl, 2.6)) + path(`M${n(x)} ${n(y - r * 0.68)}L${n(x + r * 0.62)} ${n(y + r * 0.5)}H${n(x - r * 0.62)}Z`, icing, stroke(il, 1.4)) + circle(x - r * 0.2, y + r * 0.1, r * 0.1, X.red) + circle(x + r * 0.22, y + r * 0.25, r * 0.1, X.gold);
    case 'heart': {
      const hd = (k: number) =>
        `M${n(x)} ${n(y + r * 0.85 * k)}C${n(x - r * 1.25 * k)} ${n(y + r * 0.05 * k)} ${n(x - r * 0.95 * k)} ${n(y - r * 0.95 * k)} ${n(x)} ${n(y - r * 0.38 * k)}C${n(x + r * 0.95 * k)} ${n(y - r * 0.95 * k)} ${n(x + r * 1.25 * k)} ${n(y + r * 0.05 * k)} ${n(x)} ${n(y + r * 0.85 * k)}Z`;
      return path(hd(1), base, stroke(bl, 2.6)) + path(hd(0.72), icing, stroke(il, 1.4));
    }
    case 'bell':
      return bell(x, y, r / 16, base) + path(`M${n(x - r * 0.5)} ${n(y)}H${n(x + r * 0.5)}`, 'none', stroke(icing, r * 0.2));
    default:
      return circle(x, y, r, base, stroke(bl, 2.6)) + circle(x, y, r * 0.72, icing, stroke(il, 1.4)) + range(5).map((i) => circle(...polar(x, y, r * 0.42, i * 72 - 90), r * 0.08, X.baubles[i % 6])).join('');
  }
}

/** Glass of milk standing on (x, base). */
export function milk(x: number, base: number, s = 1): string {
  return place(
    path('M-14 -44H14L11 0H-11Z', '#FFFFFF', stroke('#B9B3E6', 3)) + path('M-13 -32H13L11 0H-11Z', '#F8F4FF') + path('M-9 -40V-6', 'none', { ...stroke('#fff', 3), opacity: 0.9 }) + ellipse(0, -44, 14, 3.5, '#F4F0FF', stroke('#B9B3E6', 2.4)),
    x,
    base,
    s,
  );
}

/** A round plate (seen at a slight angle) centred on (x, y). */
export const plate = (x: number, y: number, rx: number, color = '#FFFFFF'): string =>
  ellipse(x, y + 4, rx, rx * 0.3, darken(color === '#FFFFFF' ? '#E6E0F6' : color, 0.2), { opacity: 0.5 }) + ellipse(x, y, rx, rx * 0.3, color, stroke('#B9B3E6', 3)) + ellipse(x, y - 1, rx * 0.72, rx * 0.2, 'none', { ...stroke('#E6E0F6', 2.4) });

/* ------------------------------------------------------------------ cosy rooms */

/**
 * Brick fireplace standing on (x, base), `w` wide. The mantel top is at base - h; stockings
 * hang from it. `fire` false shows a cold hearth with logs.
 */
export function fireplace(x: number, base: number, w: number, h: number, o: { fire?: boolean; mantel?: string } = {}): string {
  const hw = w / 2;
  const mantel = o.mantel ?? X.wood;
  let a = rect(x - hw, base - h, w, h, 6, url('xmBrick'), stroke(X.brickLine, 4));
  // bricks
  for (let row = 0; row < 6; row++) {
    const y = base - h + 22 + row * ((h - 26) / 6);
    a += path(`M${n(x - hw + 4)} ${n(y)}H${n(x + hw - 4)}`, 'none', { ...stroke(X.brickLine, 2), opacity: 0.35 });
    for (let k = 0; k < 6; k++) {
      const bx = x - hw + ((k + (row % 2 ? 0.5 : 0)) * w) / 6;
      if (bx > x - hw + 6 && bx < x + hw - 6) a += path(`M${n(bx)} ${n(y)}v${n((h - 26) / 6)}`, 'none', { ...stroke(X.brickLine, 2), opacity: 0.3 });
    }
  }
  // hearth opening
  const ow = w * 0.56;
  const oh = h * 0.6;
  const ot = base - oh;
  a += path(`M${n(x - ow / 2)} ${n(base)}V${n(ot + ow * 0.32)}Q${n(x - ow / 2)} ${n(ot)} ${n(x)} ${n(ot)}Q${n(x + ow / 2)} ${n(ot)} ${n(x + ow / 2)} ${n(ot + ow * 0.32)}V${n(base)}Z`, '#5B4470', stroke(X.brickLine, 4));
  // logs
  a += rect(x - ow * 0.34, base - 20, ow * 0.68, 14, 7, X.woodDeep, stroke(darken(X.woodDeep, 0.3), 3)) + circle(x - ow * 0.34 + 6, base - 13, 5, X.wood, stroke(darken(X.woodDeep, 0.3), 2));
  if (o.fire !== false) {
    a += circle(x, base - oh * 0.35, oh * 0.6, url('xmWarm'));
    const f = (fx: number, fh: number, fw: number) => `M${n(x + fx - fw)} ${n(base - 18)}C${n(x + fx - fw)} ${n(base - 18 - fh * 0.6)} ${n(x + fx - fw * 0.2)} ${n(base - 18 - fh * 0.7)} ${n(x + fx)} ${n(base - 18 - fh)}C${n(x + fx + fw * 0.2)} ${n(base - 18 - fh * 0.7)} ${n(x + fx + fw)} ${n(base - 18 - fh * 0.6)} ${n(x + fx + fw)} ${n(base - 18)}Z`;
    a += path(f(0, oh * 0.62, ow * 0.2), url('xmFire'), stroke('#F27E6E', 2.6)) + path(f(-ow * 0.17, oh * 0.4, ow * 0.13), url('xmFire'), stroke('#F27E6E', 2.4)) + path(f(ow * 0.17, oh * 0.44, ow * 0.13), url('xmFire'), stroke('#F27E6E', 2.4));
    a += path(f(0, oh * 0.3, ow * 0.09), '#FFF7D6');
  }
  // mantel shelf
  a += rect(x - hw - 16, base - h - 16, w + 32, 22, 6, mantel, stroke(darken(mantel, 0.35), 4)) + path(`M${n(x - hw - 8)} ${n(base - h - 10)}H${n(x + hw)}`, 'none', { ...stroke(lighten(mantel, 0.45), 3), opacity: 0.8 });
  // hearth step
  a += rect(x - hw - 10, base - 6, w + 20, 14, 5, '#E6D2C6', stroke(darken('#E6D2C6', 0.35), 3.5));
  return g(a);
}

/** Warm indoor wall + wooden floor backdrop for 800×600 (floor top at y = floorY). */
export function room(floorY: number, o: { wall?: string; wallpaper?: 'stripes' | 'dots' | 'none' } = {}): string {
  let a = rect(0, 0, 800, floorY + 10, 0, o.wall ?? url('xmWall'));
  if (o.wallpaper === 'stripes') for (let x = 20; x < 800; x += 60) a += rect(x, 0, 22, floorY, 0, '#FFFFFF', { opacity: 0.35 });
  else if (o.wallpaper !== 'none') {
    const r = rng(17);
    for (let y = 30; y < floorY - 20; y += 64)
      for (let x = ((y / 64) % 2) * 40 + 30; x < 800; x += 80) a += star(x + (r() - 0.5) * 4, y, 6, '#FFFFFF', { opacity: 0.55, inner: 0.5 });
  }
  a += rect(0, floorY, 800, 600 - floorY, 0, url('xmFloor'));
  for (let y = floorY + 26; y < 600; y += 34) a += path(`M0 ${y}H800`, 'none', { ...stroke(X.woodDeep, 2), opacity: 0.25 });
  a += rect(0, floorY - 6, 800, 14, 0, '#FFFFFF', stroke('#E2BCA6', 2.5));
  return a;
}

/** Window with a snowy night view, centred at (cx, cy). The view is drawn by `scene` (in scene coords, clipped by frame). */
export function nightWindow(cx: number, cy: number, w: number, h: number, inner = '', frame: string = X.wood): string {
  const fl = darken(frame, 0.35);
  const x0 = cx - w / 2;
  const y0 = cy - h / 2;
  return g(
    rect(x0, y0, w, h, 12, url('xmNight'), stroke(fl, 5)) +
      inner +
      path(`M${n(x0 + 6)} ${n(y0 + h - 18)}Q${n(cx - w * 0.2)} ${n(y0 + h - 30)} ${n(cx)} ${n(y0 + h - 20)}T${n(x0 + w - 6)} ${n(y0 + h - 24)}V${n(y0 + h - 6)}H${n(x0 + 6)}Z`, '#F8F6FF') +
      rect(x0, y0, w, h, 12, 'none', stroke(frame, 12)) +
      rect(x0, y0, w, h, 12, 'none', stroke(fl, 3)) +
      path(`M${n(cx)} ${n(y0)}V${n(y0 + h)}M${n(x0)} ${n(cy)}H${n(x0 + w)}`, 'none', stroke(frame, 8)) +
      rect(x0 - 14, y0 + h - 4, w + 28, 16, 5, lighten(frame, 0.2), stroke(fl, 3.5)),
  );
}

/* ------------------------------------------------------------------ outdoors */

/** Santa-style sleigh standing on (x, base), facing right. `s` 1 ≈ 220 wide. */
export function sleigh(x: number, base: number, s: number, color: string = X.red, o: { load?: string } = {}): string {
  const ln = darken(color, 0.34);
  let a = lshadow(0, 4, 110, 10, 0.22);
  // runners
  a += path('M-100 -4H90Q118 -4 118 -26Q118 -40 104 -40', 'none', stroke(X.goldDeep, 10)) + path('M-100 -4H90Q118 -4 118 -26Q118 -40 104 -40', 'none', stroke(X.gold, 5));
  a += path('M-70 -4V-24M50 -4V-24', 'none', stroke(X.goldDeep, 6));
  a += o.load ?? '';
  // body
  a += path('M-108 -110Q-120 -110 -116 -96L-100 -32Q-96 -22 -84 -22H74Q96 -22 100 -44L104 -70Q106 -84 92 -82L40 -76Q24 -74 20 -90L14 -104Q10 -116 -4 -116Z', color, stroke(ln, 4.5));
  a += path('M-96 -40H74Q88 -40 92 -56', 'none', stroke(X.gold, 6));
  a += path('M-104 -96Q-60 -84 0 -104', 'none', stroke(lighten(color, 0.4), 4));
  a += star(-34, -64, 13, X.gold, { outline: X.goldDeep, width: 3 }) + path('M-70 -58q6 -10 14 -4M2 -58q-6 -10 -14 -4', 'none', stroke(X.gold, 3.5));
  a += shine(-80, -84, 10, 5);
  return place(a, x, base, s);
}

/** Simple twinkling big star in the sky (Christmas star) with soft rays. */
export function bigStar(x: number, y: number, r: number, color: string = X.gold): string {
  return glow(x, y, r * 3.2) + path(`M${n(x)} ${n(y - r * 2.4)}L${n(x + r * 0.16)} ${n(y)}L${n(x)} ${n(y + r * 2.4)}L${n(x - r * 0.16)} ${n(y)}Z`, '#FFF7D6', { opacity: 0.8 }) + star(x, y, r, color, { outline: darken(color, 0.3), width: Math.max(2.5, r * 0.15), inner: 0.48 }) + sparkle(x + r * 1.5, y - r * 1.2, r * 0.35);
}

/** Small wooden house with Christmas lights along the roof, standing on (x, base). Width ≈ 160·s. */
export function lightsHouse(x: number, base: number, s: number, o: { wall?: string; roof?: string; lit?: boolean; wreath?: boolean; door?: string } = {}): string {
  const wall = o.wall ?? '#FFD9C4';
  const roof = o.roof ?? X.red;
  const rl = darken(roof, 0.32);
  let a = lshadow(0, 2, 96, 11, 0.22);
  a += rect(-66, -104, 132, 104, 6, wall, stroke(darken(wall, 0.35), 4));
  a += path('M-86 -96L0 -164L86 -96Z', roof, stroke(rl, 4));
  a += path('M-94 -92Q-98 -104 -82 -108L-2 -172Q4 -176 10 -172L84 -110Q98 -104 92 -90Q82 -84 72 -92Q60 -82 48 -92Q36 -84 24 -94Q12 -84 0 -94Q-12 -84 -24 -94Q-36 -84 -48 -94Q-60 -84 -72 -94Q-84 -84 -94 -92Z', url('fkSnow'), stroke(F.snowLine, 3.2));
  if (o.lit !== false) for (let i = 0; i <= 8; i++) a += lightBulb(-80 + i * 20, -94 + Math.abs(i - 4) * 0 + (i % 2) * 3, 4.5, X.baubles[i % 6]);
  a += rect(-50, -76, 34, 34, 5, url('fkWindow'), stroke(darken(wall, 0.4), 3.5)) + path('M-33 -76V-42M-50 -59H-16', 'none', stroke(darken(wall, 0.4), 2.6));
  a += rect(18, -76, 34, 34, 5, url('fkWindow'), stroke(darken(wall, 0.4), 3.5)) + path('M35 -76V-42M18 -59H52', 'none', stroke(darken(wall, 0.4), 2.6));
  const door = o.door ?? X.greenDeep;
  a += path('M-14 0V-50Q0 -64 14 -50V0Z', door, stroke(darken(door, 0.3), 3.5)) + circle(8, -24, 2.4, X.gold);
  if (o.wreath !== false) a += wreath(0, -44, 11, { bow: X.red, berries: 3 });
  a += path('M-24 2Q0 -8 24 2Z', '#FFFFFF', stroke(F.snowLine, 2.5));
  return place(a, x, base, s);
}

/* ------------------------------------------------------------------ misc */

/** Attribute helper re-exported for levels that need raw attrs. */
export type { Attrs };
