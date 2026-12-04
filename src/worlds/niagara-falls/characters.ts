/**
 * Niagara Falls — the local cast and trip gear for the visitors.
 *
 *  - Chip — a chubby beaver kit with a flat paddle tail (criss-cross scales), big front teeth and
 *           round cheeks. He lives by the river and shows the visitors around. Options: a rain
 *           hat, a held stick or leaf, a knitted scarf, a raincoat, and an extra 'swim' pose
 *           (head and shoulders above the water, tail flat on the surface, one paw waving).
 *  - Gulls — the local crowd: friendly ring-billed gulls standing or flying, with a `count`
 *           option and a points helper for counting badges.
 *
 * The visiting cast (Bramble, Dusty, Juno, Hoot and Sage) comes from Sunset Canyon; levels import
 * them from `../sunset-canyon/characters.ts`. They are on a trip, so `raincoat(who, colour)` gives
 * each one a poncho with the hood down (pass it as their `holding` markup: it is drawn over the
 * body and under the arms), and `castRainHat()` pops a rain hat on a head that has room for one.
 *
 * Every character is drawn around its ground point (0,0) and placed with `place()`. All faces come
 * from the shared `face()` so they match the rest of Little Wonder.
 */
import { P, circle, darken, ellipse, face, g, lighten, n, path, rng, shine, stroke } from '../../art/kit.ts';
import type { Mood } from '../../art/kit.ts';
import { dshadow, place } from './props.ts';

/* ------------------------------------------------------------------ shared trip gear */

/** A rain hat (sou'wester) whose crown sits on (cx, y), sized for a head of half-width hw. */
export function rainHatArt(cx: number, y: number, hw: number, color: string, band = '#FFFFFF'): string {
  const k = hw / 50;
  const ln = darken(color, 0.36);
  const sw = 3.4 / k;
  let a = path('M-74 6Q-72 -10 -44 -12H44Q72 -10 74 6Q76 24 58 28Q40 16 0 16Q-40 16 -58 28Q-76 24 -74 6Z', color, stroke(ln, sw));
  a += path('M-40 -4C-42 -40 -22 -56 0 -56C22 -56 42 -40 40 -4Z', color, stroke(ln, sw));
  a += path('M-24 -8C-24 -34 -13 -46 0 -48M24 -8C24 -34 13 -46 0 -48', 'none', { ...stroke(ln, sw * 0.6), opacity: 0.45 });
  a += path('M-62 10Q0 -2 62 10', 'none', { ...stroke(ln, sw * 0.7), opacity: 0.4, 'stroke-dasharray': '1 10' });
  a += path('M-40 -10Q0 -2 40 -10', 'none', stroke(band, 8));
  a += circle(0, -56, 5.5, lighten(color, 0.25), stroke(ln, sw * 0.7));
  a += path('M-26 -36Q-18 -48 -6 -50', 'none', { ...stroke('#FFFFFF', 5), opacity: 0.55 });
  return g(a, { transform: `translate(${n(cx)} ${n(y)}) scale(${n(k)})` });
}

/**
 * A rain poncho from the neck (y = neck, half-width nw) flaring to the hem (y = hem, half-width
 * hw), with the hood folded down as a collar, a snap placket and a shine. Local coordinates.
 */
export function poncho(neck: number, hem: number, nw: number, hw: number, color: string, o: { buttons?: number; hood?: boolean; trim?: string } = {}): string {
  const ln = darken(color, 0.36);
  const h = hem - neck;
  const d =
    `M${n(-nw)} ${n(neck)}C${n(-nw - 6)} ${n(neck + h * 0.4)} ${n(-hw - 4)} ${n(hem - h * 0.25)} ${n(-hw)} ${n(hem)}` +
    `Q${n(-hw * 0.5)} ${n(hem + 7)} 0 ${n(hem + 3)}Q${n(hw * 0.5)} ${n(hem + 7)} ${n(hw)} ${n(hem)}` +
    `C${n(hw + 4)} ${n(hem - h * 0.25)} ${n(nw + 6)} ${n(neck + h * 0.4)} ${n(nw)} ${n(neck)}Q0 ${n(neck + 9)} ${n(-nw)} ${n(neck)}Z`;
  let a = path(d, color, stroke(ln, 3.4));
  a += path(`M${n(-hw * 0.7)} ${n(hem - 6)}Q0 ${n(hem + 1)} ${n(hw * 0.7)} ${n(hem - 6)}`, 'none', { ...stroke(o.trim ?? lighten(color, 0.45), 4), opacity: 0.9 });
  a += path(`M0 ${n(neck + 10)}V${n(hem)}`, 'none', { ...stroke(ln, 2.4), opacity: 0.55 });
  const k = o.buttons ?? 3;
  for (let i = 0; i < k; i++) a += circle(0, neck + 18 + ((h - 26) * i) / Math.max(1, k - 1 || 1), Math.max(2.6, nw * 0.12), lighten(color, 0.55), stroke(ln, 1.8));
  a += path(`M${n(-hw * 0.55)} ${n(neck + h * 0.3)}Q${n(-hw * 0.72)} ${n(neck + h * 0.6)} ${n(-hw * 0.6)} ${n(hem - 10)}`, 'none', { ...stroke('#FFFFFF', 4), opacity: 0.5 });
  if (o.hood !== false) a += path(`M${n(-nw - 6)} ${n(neck - 4)}Q0 ${n(neck + 18)} ${n(nw + 6)} ${n(neck - 4)}L${n(nw + 3)} ${n(neck + 7)}Q0 ${n(neck + 27)} ${n(-nw - 3)} ${n(neck + 7)}Z`, darken(color, 0.06), stroke(ln, 3));
  return a;
}

/** The visiting Sunset Canyon friends. */
export type CastName = 'bramble' | 'dusty' | 'juno' | 'hoot' | 'sage';

/** Poncho fit per visitor: neck y, hem y, neck half-width, hem half-width (local, standing). */
const COAT: Record<CastName, [number, number, number, number]> = {
  bramble: [-90, -14, 30, 46],
  dusty: [-80, -8, 24, 38],
  juno: [-76, -12, 20, 34],
  hoot: [-80, -40, 24, 34],
  sage: [-70, -14, 19, 29],
};

/** A raincoat sized for one of the visitors: pass it as their `holding` (add anything they hold after it). `dy` shifts it (Juno sitting: 14). */
export function raincoat(who: CastName, color: string, o: { buttons?: number; dy?: number } = {}): string {
  const [ny, hy, nw, hw] = COAT[who];
  const dy = o.dy ?? 0;
  return poncho(ny + dy, hy + dy, nw, hw, color, { buttons: o.buttons ?? (who === 'hoot' ? 2 : 3) });
}

/** Head top (local y) and half-width for each visitor, for hats placed from outside. */
const HEAD: Record<CastName, [number, number]> = {
  bramble: [-152, 36],
  dusty: [-128, 30],
  juno: [-134, 30],
  hoot: [-140, 30],
  sage: [-130, 34],
};

/** A rain hat on a visitor standing at (x, y) at scale s (scene markup; draw it after the character). */
export function castRainHat(who: CastName, x: number, y: number, s: number, color: string, o: { band?: string; dy?: number } = {}): string {
  const [top, hw] = HEAD[who];
  return place(rainHatArt(0, top + (o.dy ?? 0), hw, color, o.band ?? '#FFFFFF'), x, y, s);
}

/* ------------------------------------------------------------------ held things */

/** A gnawed twig (local, centred on its grip, lying along x), ≈ 92 long. */
export function twigArt(color: string = '#C99A78'): string {
  const ln = darken(color, 0.42);
  const d = 'M-46 2Q0 -4 46 -2';
  return (
    path('M20 -2Q28 -16 40 -20', 'none', stroke(ln, 6)) +
    path('M20 -2Q28 -16 40 -20', 'none', stroke(color, 2.6)) +
    path('M40 -20q6 -10 16 -8q-4 10 -16 8Z', '#8ED69A', stroke('#4F9C70', 2)) +
    path(d, 'none', stroke(ln, 11)) +
    path(d, 'none', stroke(color, 6.5)) +
    ellipse(-46, 2, 3.4, 5, '#FFE7C6', stroke(ln, 2)) +
    ellipse(46, -2, 3.4, 5, '#FFE7C6', stroke(ln, 2)) +
    path('M-24 -4v6M-4 -4v6M30 -6v6', 'none', { ...stroke(ln, 1.8), opacity: 0.5 })
  );
}

/** A big round leaf (local, grip at the bottom of its stem, pointing up), ≈ 60 tall. */
export function leafArt(color: string = '#8ED69A'): string {
  const ln = darken(color, 0.42);
  return (
    path('M0 0V-14', 'none', stroke(ln, 5)) +
    path('M0 0V-14', 'none', stroke(lighten(color, 0.1), 2)) +
    path('M0 -12C-24 -14 -30 -40 -16 -54Q-6 -62 0 -66Q6 -62 16 -54C30 -40 24 -14 0 -12Z', color, stroke(ln, 3)) +
    path('M0 -14V-60M0 -24L-12 -34M0 -24L12 -34M0 -38L-10 -48M0 -38L10 -48', 'none', { ...stroke(ln, 1.8), opacity: 0.55 }) +
    shine(-10, -44, 4, 7, 20, 0.5)
  );
}

/* ------------------------------------------------------------------ Chip the beaver kit */

const BEAVER = { fur: '#C99476', belly: '#FBE3D0', muzzle: '#FFF2E6', nose: '#7E5466', ear: '#FFC2BC', foot: '#946C78', tail: '#9F8BB8', tooth: '#FFF9EC' };

export type ChipPose = 'stand' | 'wave' | 'hold' | 'cheer' | 'swim';

export interface ChipOpts {
  s?: number;
  mood?: Mood;
  /** Pupils: -1 looks left, 1 looks right. */
  look?: number;
  flip?: boolean;
  /** 'swim' = head and shoulders above the water (ground point = waterline), tail flat on the surface. */
  pose?: ChipPose;
  /** Something held in front (local coords, drawn over the body, under the arms). Hands meet near (0, -52) in 'hold'. */
  holding?: string;
  shadow?: boolean;
  fur?: string;
  tail?: string;
  /** Rain hat colour, or none. */
  rainHat?: string | false;
  hatBand?: string;
  /** Knitted scarf colour, or none. */
  scarf?: string | false;
  scarfStripe?: string;
  /** A stick or a leaf in his paws (both paws in 'hold', otherwise the left paw; the raised paw when swimming). */
  item?: 'stick' | 'leaf' | false;
  itemColor?: string;
  /** Raincoat colour, or none. */
  raincoat?: string | false;
  /** Big front teeth (default true). */
  teeth?: boolean;
}

/** Line y = m·x + c across an ellipse (a × b), trimmed a little at both ends. */
function chord(a: number, b: number, m: number, c: number, k = 0.82): string {
  const A = 1 / (a * a) + (m * m) / (b * b);
  const B = (2 * m * c) / (b * b);
  const C = (c * c) / (b * b) - 1;
  const D = B * B - 4 * A * C;
  if (D <= 0) return '';
  const x1 = (-B - Math.sqrt(D)) / (2 * A);
  const x2 = (-B + Math.sqrt(D)) / (2 * A);
  const mx = (x1 + x2) / 2;
  const h = ((x2 - x1) / 2) * k;
  return `M${n(mx - h)} ${n(m * (mx - h) + c)}L${n(mx + h)} ${n(m * (mx + h) + c)}`;
}

/** Flat paddle tail (an ellipse a × b around 0,0) with criss-cross scales. */
function paddleTail(a: number, b: number, color: string): string {
  const ln = darken(color, 0.4);
  let hatch = '';
  for (const c of [-b * 1.1, -b * 0.4, b * 0.3, b * 1.0]) hatch += chord(a, b, 0.55, c) + chord(a, b, -0.55, c);
  return ellipse(0, 0, a, b, color, stroke(ln, 3.4)) + path(hatch, 'none', { ...stroke(lighten(color, 0.35), 2.2), opacity: 0.9 }) + ellipse(-a * 0.35, -b * 0.4, a * 0.3, b * 0.18, '#FFFFFF', { opacity: 0.35 });
}

/** Knitted scarf around a neck centred on (0, y), half-width hw, tail hanging on the left. */
function scarfArt(y: number, hw: number, color: string, stripe?: string): string {
  const ln = darken(color, 0.34);
  const st = stripe === 'none' ? '' : (stripe ?? lighten(color, 0.55));
  const tx = -hw * 0.45;
  let a = path(`M${n(tx + 8)} ${n(y + 4)}L${n(tx + 2)} ${n(y + 40)}L${n(tx - 16)} ${n(y + 37)}L${n(tx - 10)} ${n(y + 2)}Z`, color, stroke(ln, 3.2));
  if (st) a += path(`M${n(tx + 5)} ${n(y + 16)}L${n(tx - 12)} ${n(y + 14)}M${n(tx + 4)} ${n(y + 27)}L${n(tx - 13)} ${n(y + 25)}`, 'none', stroke(st, 4));
  a += path(`M${n(tx)} ${n(y + 40)}l1 6M${n(tx - 6)} ${n(y + 40)}l0 6M${n(tx - 12)} ${n(y + 38)}l-1 6`, 'none', stroke(ln, 2.4));
  a += path(`M${n(-hw)} ${n(y - 6)}Q0 ${n(y + 8)} ${n(hw)} ${n(y - 6)}L${n(hw + 2)} ${n(y + 6)}Q0 ${n(y + 22)} ${n(-hw - 2)} ${n(y + 6)}Z`, color, stroke(ln, 3.2));
  if (st) a += path(`M${n(-hw * 0.5)} ${n(y + 1)}V${n(y + 12)}M${n(0)} ${n(y + 4)}V${n(y + 15)}M${n(hw * 0.5)} ${n(y + 1)}V${n(y + 12)}`, 'none', stroke(st, 4));
  return a;
}

/** A stroked limb from the shoulder to a round paw. */
function limb(x0: number, y0: number, x1: number, y1: number, bend: number, fill: string, line: string, paw: string): string {
  const d = `M${n(x0)} ${n(y0)}Q${n((x0 + x1) / 2 + bend)} ${n((y0 + y1) / 2)} ${n(x1)} ${n(y1)}`;
  return path(d, 'none', stroke(line, 18)) + path(d, 'none', stroke(fill, 11)) + circle(x1, y1, 8, paw, stroke(line, 3));
}

/**
 * Chip the beaver kit (≈ 168 tall at s = 1 without a hat, ≈ 130 wide with his tail). Ground point
 * between his feet ('swim': the waterline under his chin… well, under his tummy).
 */
export function chip(x: number, y: number, o: ChipOpts = {}): string {
  const s = o.s ?? 1;
  const fur = o.fur ?? BEAVER.fur;
  const L = darken(fur, 0.42);
  const paw = darken(fur, 0.16);
  const tail = o.tail ?? BEAVER.tail;
  const pose = o.pose ?? 'stand';
  const swim = pose === 'swim';
  const hy = swim ? 52 : 0;
  let a = '';
  // the tail lies behind him on the ground (or flat on the water)
  if (swim) {
    a += ellipse(60, 2, 46, 9, '#FFFFFF', { opacity: 0.5 });
    a += g(paddleTail(36, 10, tail), { transform: 'translate(64 -2) rotate(-4)' });
  } else {
    if (o.shadow !== false) a += dshadow(0, 0, 64, 10, 0.2);
    a += path('M16 -16Q30 -14 38 -14', 'none', stroke(darken(tail, 0.4), 14)) + path('M16 -16Q30 -14 38 -14', 'none', stroke(tail, 8));
    a += g(paddleTail(32, 16, tail), { transform: 'translate(56 -14) rotate(-14)' });
  }
  // body
  let up = '';
  if (swim) up += path('M-40 -46C-44 -70 -36 -92 0 -94C36 -92 44 -70 40 -46Z', fur, stroke(L, 4));
  else up += path('M-38 -14C-50 -48 -40 -92 0 -94C40 -92 50 -48 38 -14Q0 0 -38 -14Z', fur, stroke(L, 4));
  up += swim ? ellipse(0, -66, 22, 18, BEAVER.belly) : ellipse(0, -46, 23, 28, BEAVER.belly);
  up += shine(-26, -72, 8, 5, -30, 0.4);
  if (!swim) {
    for (const sx of [-1, 1]) {
      up += ellipse(sx * 22, -4, 19, 8.5, BEAVER.foot, stroke(darken(BEAVER.foot, 0.35), 3));
      up += path(`M${sx * 22 - 8} -6l-2 6M${sx * 22} -7v7M${sx * 22 + 8} -6l2 6`, 'none', { ...stroke(darken(BEAVER.foot, 0.4), 1.8), opacity: 0.6 });
    }
  }
  if (o.raincoat && !swim) up += poncho(-92, -14, 30, 48, o.raincoat);
  if (o.scarf) up += scarfArt(-92, 34, o.scarf, o.scarfStripe);
  if (o.holding) up += o.holding;
  // arms: [x0, y0, x1, y1, bend]
  const arms: Array<[number, number, number, number, number]> =
    pose === 'wave'
      ? [
          [-31, -74, -42, -46, -4],
          [31, -74, 64, -118, 12],
        ]
      : pose === 'cheer'
        ? [
            [-31, -74, -64, -118, -12],
            [31, -74, 64, -118, 12],
          ]
        : pose === 'hold'
          ? [
              [-31, -74, -13, -52, -8],
              [31, -74, 13, -52, 8],
            ]
          : pose === 'swim'
            ? [
                [-31, -74, -54, -52, -6],
                [31, -74, 64, -118, 12],
              ]
            : [
                [-31, -74, -42, -46, -4],
                [31, -74, 42, -46, 4],
              ];
  // held stick or leaf (under the paws)
  if (o.item) {
    const art = o.item === 'stick' ? twigArt(o.itemColor ?? '#C99A78') : leafArt(o.itemColor ?? '#8ED69A');
    const hand = swim ? arms[1] : arms[0];
    const [gx, gy, rot] = pose === 'hold' ? (o.item === 'stick' ? [0, -54, 0] : [0, -50, 0]) : o.item === 'stick' ? [hand[2], hand[3], -78] : [hand[2], hand[3] + 4, swim || pose === 'cheer' ? 18 : -18];
    up += g(art, { transform: `translate(${n(gx)} ${n(gy)}) rotate(${n(rot)})` });
  }
  for (const [x0, y0, x1, y1, b] of arms) up += limb(x0, y0, x1, y1, b, fur, L, paw);
  // ears, head, muzzle, face
  for (const sx of [-1, 1]) up += circle(sx * 33, -152, 10.5, fur, stroke(L, 3.4)) + circle(sx * 33, -152, 5, BEAVER.ear);
  up += path('M-42 -122C-44 -150 -24 -164 0 -164C24 -164 44 -150 42 -122C40 -100 24 -90 0 -90C-24 -90 -40 -100 -42 -122Z', fur, stroke(L, 4));
  up += shine(-20, -148, 9, 5, -25, 0.45);
  up += ellipse(-12, -108, 17, 13.5, BEAVER.muzzle) + ellipse(12, -108, 17, 13.5, BEAVER.muzzle);
  up += face({ x: 0, y: -132, s: 0.94, mood: o.mood ?? 'happy', look: o.look, gap: 16, blush: '#FF9DA8' });
  up += ellipse(0, -123.5, 6.4, 4.4, BEAVER.nose, stroke(darken(BEAVER.nose, 0.3), 1.6)) + circle(-2, -125, 1.4, '#FFFFFF', { opacity: 0.8 });
  if (o.teeth !== false) up += path('M-6.5 -116.5H6.5V-106Q6.5 -104 4.5 -104H-4.5Q-6.5 -104 -6.5 -106Z', BEAVER.tooth, stroke(L, 1.8)) + path('M0 -116V-104', 'none', stroke(L, 1.4));
  for (const sx of [-1, 1]) up += circle(sx * 14, -110, 1.3, L, { opacity: 0.45 }) + circle(sx * 19, -106, 1.3, L, { opacity: 0.45 }) + circle(sx * 13, -104, 1.3, L, { opacity: 0.45 });
  if (o.rainHat) up += rainHatArt(0, -164, 42, o.rainHat, o.hatBand ?? '#FFFFFF');
  a += hy ? g(up, { transform: `translate(0 ${hy})` }) : up;
  if (swim) {
    a += ellipse(0, 2, 58, 10, '#FFFFFF', { opacity: 0.55 });
    a += path('M-60 2q15 -7 30 0t30 0t30 0t30 0', 'none', { ...stroke('#FFFFFF', 4), opacity: 0.95 });
  }
  return place(a, x, y, s, o.flip);
}

/* ------------------------------------------------------------------ gulls */

const GULL = { body: '#FFFFFF', line: '#7E86AE', wing: '#C9D2E8', tip: '#6E7398', beak: '#FFD45C', leg: '#FFB48A' };

/** Simple side-view bird eye: 'happy' dot, 'sleepy' closed arc, 'joy' ^ arc. */
function birdEye(x: number, y: number, r: number, mood: 'happy' | 'sleepy' | 'joy' = 'happy'): string {
  if (mood === 'happy') return circle(x, y, r, P.ink) + circle(x + r * 0.35, y - r * 0.35, r * 0.38, '#FFFFFF');
  const d = mood === 'sleepy' ? `M${n(x - r)} ${n(y - r * 0.2)}Q${n(x)} ${n(y + r)} ${n(x + r)} ${n(y - r * 0.2)}` : `M${n(x - r)} ${n(y + r * 0.4)}Q${n(x)} ${n(y - r)} ${n(x + r)} ${n(y + r * 0.4)}`;
  return path(d, 'none', stroke(P.ink, Math.max(1.6, r * 0.6)));
}

export type GullPose = 'stand' | 'fly';

/**
 * A friendly gull facing right (flip = left). 'stand' ≈ 76 wide × 64 tall, ground point under its
 * feet; 'fly' ≈ 90 wide, anchored on its body centre.
 */
export function gull(x: number, y: number, s = 1, o: { pose?: GullPose; flip?: boolean; wing?: string; beak?: string; mood?: 'happy' | 'sleepy' | 'joy'; rot?: number } = {}): string {
  const wing = o.wing ?? GULL.wing;
  const wl = darken(wing, 0.4);
  const beak = o.beak ?? GULL.beak;
  const L = GULL.line;
  let a = '';
  if ((o.pose ?? 'stand') === 'stand') {
    a += dshadow(0, 0, 26, 4.5, 0.18);
    a += path('M-5 -14V-2M7 -14V-2', 'none', stroke(darken(GULL.leg, 0.35), 5)) + path('M-5 -14V-2M7 -14V-2', 'none', stroke(GULL.leg, 2.4));
    a += path('M-11 -1h11M1 -1h11', 'none', stroke(darken(GULL.leg, 0.35), 3));
    a += path('M-24 -28L-42 -36L-38 -20Z', GULL.tip, stroke(darken(GULL.tip, 0.3), 2.6));
    a += path('M-30 -26C-30 -42 -12 -48 4 -46C22 -44 30 -32 28 -22C26 -10 14 -8 0 -8C-18 -8 -30 -12 -30 -26Z', GULL.body, stroke(L, 3.2));
    a += path('M-28 -28C-20 -40 0 -40 10 -30C4 -20 -12 -18 -28 -28Z', wing, stroke(wl, 2.6)) + path('M-28 -28L-36 -26', 'none', stroke(GULL.tip, 4));
    a += circle(20, -46, 13, GULL.body, stroke(L, 3.2));
    a += path('M31 -48L46 -44L31 -39Z', beak, stroke(darken(beak, 0.35), 2)) + circle(40, -43, 1.6, '#FF8F8F');
    a += birdEye(24, -49, 3.2, o.mood ?? 'happy') + ellipse(22, -41, 4, 2.4, P.blush, { opacity: 0.5 });
    a += shine(8, -40, 5, 2.6, -20, 0.6);
  } else {
    a += path('M-2 -4Q-14 -34 -44 -30Q-26 -22 -10 4Z', wing, stroke(wl, 2.8)) + path('M-44 -30Q-36 -27 -30 -24', 'none', stroke(GULL.tip, 4));
    a += ellipse(0, 2, 20, 10, GULL.body, stroke(L, 3));
    a += path('M-18 2L-30 -2L-28 8Z', GULL.tip, stroke(darken(GULL.tip, 0.3), 2));
    a += circle(17, -4, 9.5, GULL.body, stroke(L, 3));
    a += path('M25 -6L36 -3L25 0Z', beak, stroke(darken(beak, 0.35), 1.8));
    a += birdEye(20, -6, 2.6, o.mood ?? 'happy');
    a += path('M2 -4Q14 -34 40 -34Q26 -24 12 2Z', lighten(wing, 0.25), stroke(wl, 2.8)) + path('M40 -34Q32 -30 28 -27', 'none', stroke(GULL.tip, 4));
  }
  return place(a, x, y, s, !!o.flip, o.rot ?? 0);
}

/** Flock slots (any prefix looks balanced), before `spread` scaling. */
const FLOCK: Array<[number, number]> = [
  [0, 0],
  [-74, 16],
  [70, -12],
  [-36, -36],
  [38, 34],
  [-104, -16],
  [104, 22],
];

/** Anchor points of a gull flock (ground points when standing, body centres when flying). */
function flockAnchors(x: number, y: number, o: { count?: number; s?: number; spread?: number; seed?: number }): Array<[number, number]> {
  const k = (o.spread ?? 1) * (o.s ?? 1);
  const r = rng(o.seed ?? 3);
  return FLOCK.slice(0, Math.max(0, Math.min(FLOCK.length, o.count ?? 3))).map(([dx, dy]) => [x + (dx + (r() - 0.5) * 12) * k, y + (dy + (r() - 0.5) * 8) * k * 0.7] as [number, number]);
}

/** Badge points (body centres) of a gull flock, for counting. Same options as `gullFlock`. */
export function gullPoints(x: number, y: number, o: { count?: number; s?: number; spread?: number; seed?: number; pose?: GullPose } = {}): Array<[number, number]> {
  const s = o.s ?? 1;
  return flockAnchors(x, y, o).map(([px, py]) => [n(px), n(py - ((o.pose ?? 'stand') === 'stand' ? 28 : 0) * s)] as [number, number]);
}

/** A loose flock of `count` gulls around (x, y). Every other gull faces the other way when standing. */
export function gullFlock(x: number, y: number, o: { count?: number; s?: number; spread?: number; seed?: number; pose?: GullPose; flip?: boolean; flips?: boolean[] } = {}): string {
  const s = o.s ?? 1;
  const pose = o.pose ?? 'stand';
  const r = rng((o.seed ?? 3) + 4);
  return flockAnchors(x, y, o)
    .map(([px, py], i) => ({ px, py, i, k: s * (0.9 + r() * 0.2) }))
    .sort((a, b) => a.py - b.py)
    .map(({ px, py, i, k }) => gull(px, py, k, { pose, flip: o.flips ? o.flips[i % o.flips.length] : pose === 'stand' ? (i % 2 === 1) !== !!o.flip : !!o.flip, rot: pose === 'fly' ? (i % 2 ? 6 : -6) : 0, mood: i % 3 === 2 ? 'joy' : 'happy' }))
    .join('');
}

/* ------------------------------------------------------------------ handy re-exports */

