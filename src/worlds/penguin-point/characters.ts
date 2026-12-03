/**
 * Penguin Point — the polar cast.
 *
 *  - Flip      — an emperor penguin chick explorer: silver-grey fluff, a dark cap with the white
 *                emperor "mask", goggles, and optional backpack, binoculars, scarf and beanie.
 *  - Puddle    — his fluffy little sister: rounder and paler, with a bow (or earmuffs, a hat…).
 *  - Pemberton — Professor Pemberton, a black-browed albatross scientist with spectacles, a
 *                striped scarf and a clipboard. Faces 3/4 to the right (flip to turn).
 *  - Squish    — a chubby elephant seal pup with huge eyes and a soft little nose.
 *  - Breeze    — a humpback whale calf with long white flippers (surface, breach or underwater).
 * Plus background crowds with a `count` option: emperor penguin colonies (adults + chicks),
 * krill swarms and skuas; each has a `…Points()` helper for counting badges.
 *
 * Every character is drawn around a local anchor and placed with `place()`. Standing characters
 * use their ground point (0,0); swimmers use the waterline (surface poses) or body centre. All
 * faces come from the shared `face()` so they match the rest of Little Wonder.
 */
import { P, circle, darken, ellipse, face, g, lighten, n, path, polar, range, rect, rng, shine, stroke } from '../../art/kit.ts';
import type { Mood } from '../../art/kit.ts';
import { PN, binoculars, clipboard, cubicAt, cubicPart, place, pshadow, splash, spout } from './props.ts';

export type Pose = 'stand' | 'wave' | 'hold' | 'cheer' | 'point';

export interface PolarCharOpts {
  s?: number;
  mood?: Mood;
  /** Pupils: -1 looks left, 1 looks right. */
  look?: number;
  flip?: boolean;
  /** Something held in front (local coords, drawn over the body, under the arms/flippers). */
  holding?: string;
  shadow?: boolean;
  /** Knitted scarf colour, or false/undefined for none. */
  scarf?: string | false;
  /** Scarf stripe colour, or 'none'. */
  scarfStripe?: string;
  /** Bobble beanie colour, or none. */
  hat?: string | false;
  hatStripe?: string;
}

/* ------------------------------------------------------------------ shared accessories */

/** Knitted scarf around a neck centred on (0, y) with half-width hw; the tail hangs on `side`. */
export function knitScarf(y: number, hw: number, color: string, stripe?: string, side: 1 | -1 = 1): string {
  const ln = darken(color, 0.32);
  const st = stripe === 'none' ? '' : (stripe ?? lighten(color, 0.55));
  const tx = hw * 0.42 * side;
  const tail = `M${n(tx - 8 * side)} ${n(y + 6)}L${n(tx - 3 * side)} ${n(y + 38)}L${n(tx + 14 * side)} ${n(y + 35)}L${n(tx + 10 * side)} ${n(y + 2)}Z`;
  return (
    path(tail, color, stroke(ln, 3.4)) +
    (st ? path(`M${n(tx - 5 * side)} ${n(y + 17)}L${n(tx + 11 * side)} ${n(y + 15)}M${n(tx - 4 * side)} ${n(y + 27)}L${n(tx + 12 * side)} ${n(y + 25)}`, 'none', stroke(st, 4)) : '') +
    path(`M${n(tx)} ${n(y + 38)}l-1 6M${n(tx + 6 * side)} ${n(y + 38)}l0 6M${n(tx + 12 * side)} ${n(y + 36)}l1 6`, 'none', stroke(ln, 2.6)) +
    path(`M${n(-hw)} ${n(y - 6)}Q0 ${n(y + 8)} ${n(hw)} ${n(y - 6)}L${n(hw + 2)} ${n(y + 6)}Q0 ${n(y + 22)} ${n(-hw - 2)} ${n(y + 6)}Z`, color, stroke(ln, 3.4)) +
    (st ? path(`M${n(-hw * 0.55)} ${n(y + 1)}V${n(y + 12)}M${n(-hw * 0.1)} ${n(y + 4)}V${n(y + 15)}M${n(hw * 0.35)} ${n(y + 3)}V${n(y + 14)}`, 'none', stroke(st, 4)) : '')
  );
}

/** Bobble beanie sitting on a head whose top is at y (local), half-width hw. */
export function beanie(y: number, hw: number, color: string, stripe?: string): string {
  const ln = darken(color, 0.32);
  const st = stripe ?? lighten(color, 0.5);
  return (
    path(`M${n(-hw)} ${n(y + 14)}C${n(-hw)} ${n(y - hw * 1.05)} ${n(hw)} ${n(y - hw * 1.05)} ${n(hw)} ${n(y + 14)}Z`, color, stroke(ln, 3.4)) +
    path(`M${n(-hw * 0.6)} ${n(y - 4)}Q0 ${n(y - 14)} ${n(hw * 0.6)} ${n(y - 4)}`, 'none', stroke(st, 5)) +
    rect(-hw - 5, y + 6, hw * 2 + 10, 16, 8, lighten(color, 0.45), stroke(ln, 3.4)) +
    circle(0, y - hw * 0.82, hw * 0.3, '#FFFFFF', stroke(ln, 3)) +
    shine(-hw * 0.1, y - hw * 0.9, hw * 0.1, hw * 0.06)
  );
}

/** Ribbon bow centred on (x, y) with loop half-width r. */
export function bow(x: number, y: number, r: number, color: string): string {
  const ln = darken(color, 0.34);
  return (
    path(`M${n(x)} ${n(y)}L${n(x - r * 1.6)} ${n(y - r)}Q${n(x - r * 1.9)} ${n(y)} ${n(x - r * 1.6)} ${n(y + r)}Z`, color, stroke(ln, 2.6)) +
    path(`M${n(x)} ${n(y)}L${n(x + r * 1.6)} ${n(y - r)}Q${n(x + r * 1.9)} ${n(y)} ${n(x + r * 1.6)} ${n(y + r)}Z`, color, stroke(ln, 2.6)) +
    path(`M${n(x - 2)} ${n(y + 2)}L${n(x - r * 0.8)} ${n(y + r * 1.7)}M${n(x + 2)} ${n(y + 2)}L${n(x + r * 0.8)} ${n(y + r * 1.7)}`, 'none', stroke(ln, 4)) +
    path(`M${n(x - 2)} ${n(y + 2)}L${n(x - r * 0.8)} ${n(y + r * 1.7)}M${n(x + 2)} ${n(y + 2)}L${n(x + r * 0.8)} ${n(y + r * 1.7)}`, 'none', stroke(color, 2)) +
    circle(x, y, r * 0.45, lighten(color, 0.2), stroke(ln, 2.2))
  );
}

/** Fuzzy silhouette: ellipses [cx, cy, rx, ry] with one clean outline (like kit `puff`, for ellipses). */
function fuzz(shapes: Array<[number, number, number, number]>, fill: string, line: string, w = 4): string {
  return g(shapes.map(([cx, cy, rx, ry]) => ellipse(cx, cy, rx + w / 2, ry + w / 2, line)).join('') + shapes.map(([cx, cy, rx, ry]) => ellipse(cx, cy, rx - w / 2, ry - w / 2, fill)).join(''));
}

/** A fluffy body: an ellipse with little down bumps around its lower edge. */
function fluffBody(cx: number, cy: number, rx: number, ry: number, bump: number, from = -25, to = 205): Array<[number, number, number, number]> {
  const out: Array<[number, number, number, number]> = [[cx, cy, rx, ry]];
  const k = Math.max(4, Math.round((to - from) / 24));
  for (let i = 0; i <= k; i++) {
    const [px, py] = polar(cx, cy, 1, from + ((to - from) * i) / k);
    out.push([cx + (px - cx) * rx * 0.94, cy + (py - cy) * ry * 0.94, bump, bump]);
  }
  return out;
}

/** A penguin flipper (local: shoulder at 0,0, pointing down, ≈ 40 long), rotated by `rot` degrees. */
function flipper(x: number, y: number, rot: number, fill: string, line: string, len = 40, tip?: string): string {
  const k = len / 40;
  const d = `M${n(-7 * k)} 0C${n(-13 * k)} ${n(14 * k)} ${n(-10 * k)} ${n(30 * k)} ${n(-2 * k)} ${n(40 * k)}C${n(4 * k)} ${n(43 * k)} ${n(9 * k)} ${n(38 * k)} ${n(9 * k)} ${n(30 * k)}C${n(10 * k)} ${n(18 * k)} ${n(8 * k)} ${n(8 * k)} ${n(6 * k)} 0Z`;
  let a = path(d, fill, stroke(line, 3.4));
  if (tip) a += path(`M${n(-7 * k)} ${n(30 * k)}C${n(-4 * k)} ${n(38 * k)} ${n(2 * k)} ${n(43 * k)} ${n(8 * k)} ${n(34 * k)}`, 'none', stroke(tip, 5 * k));
  return g(a, { transform: `translate(${n(x)} ${n(y)}) rotate(${n(rot)})` });
}

/** Flipper rotation (degrees) for [left, right] per pose. 0 = hanging straight down. */
function flipperRot(pose: Pose): [number, number] {
  switch (pose) {
    case 'wave':
      return [22, -150];
    case 'cheer':
      return [150, -150];
    case 'hold':
      return [-28, 28];
    case 'point':
      return [22, -96];
    default:
      return [22, -22];
  }
}

/* ------------------------------------------------------------------ the emperor chick head */

export type GogglesMode = 'up' | 'down' | false;

interface HeadOpts {
  mood?: Mood;
  look?: number;
  goggles?: GogglesMode;
  goggleColor?: string;
  lens?: string;
  hat?: string | false;
  hatStripe?: string;
  bow?: string | false;
  earmuffs?: string | false;
}

/** Emperor-chick head drawn around its centre (r ≈ 38 at k = 1): dark cap, white mask, small beak. */
function chickHead(cx: number, cy: number, k: number, cap: string, o: HeadOpts): string {
  const cl = darken(cap, 0.38);
  let a = '';
  // fluffy tuft
  a += path('M-4 -34Q-6 -50 4 -44Q8 -54 14 -40', 'none', stroke(cl, 9)) + path('M-4 -34Q-6 -50 4 -44Q8 -54 14 -40', 'none', stroke(cap, 4.5));
  if (o.earmuffs) a += path('M-37 -4C-40 -52 40 -52 37 -4', 'none', stroke(darken(o.earmuffs, 0.34), 9)) + path('M-37 -4C-40 -52 40 -52 37 -4', 'none', stroke(o.earmuffs, 4.5));
  a += circle(0, 0, 38, cap, stroke(cl, 4));
  a += shine(-20, -24, 8, 4.5, -35, 0.35);
  // the white emperor mask (two lobes around the eyes, dark crown between, dark chin below)
  a += path('M0 20C-14 24 -34 20 -35 2C-36 -14 -26 -22 -15 -20C-8 -19 -3 -14 0 -9C3 -14 8 -19 15 -20C26 -22 36 -14 35 2C34 20 14 24 0 20Z', '#FFFFFF');
  a += face({ x: 0, y: 0, s: 0.95, mood: o.mood ?? 'happy', look: o.look, gap: 15 });
  a += path('M-5 3Q0 1 5 3L0 11Z', cap, stroke(cl, 2.2));
  const gc = o.goggleColor ?? PN.hut;
  const gl = darken(gc, 0.36);
  const lens = o.lens ?? '#BDEBF5';
  if (o.goggles === 'down') {
    a += path('M-38 -4Q0 -12 38 -4', 'none', stroke(gl, 8)) + path('M-38 -4Q0 -12 38 -4', 'none', stroke(gc, 4.5));
    for (const lx of [-15, 15]) a += circle(lx, -1, 13, lens, { opacity: 0.4 }) + circle(lx, -1, 13, 'none', stroke(gl, 6)) + circle(lx, -1, 13, 'none', stroke(gc, 3)) + path(`M${lx - 8} -6Q${lx - 6} -11 ${lx - 1} -12`, 'none', { ...stroke('#FFFFFF', 2.4), opacity: 0.9 });
    a += path('M-3 -2Q0 -5 3 -2', 'none', stroke(gl, 3));
  }
  if (o.hat) a += beanie(-40, 34, o.hat, o.hatStripe);
  if (o.goggles === 'up' || o.goggles === undefined) {
    a += path('M-38 -14Q0 -36 38 -14', 'none', stroke(gl, 8)) + path('M-38 -14Q0 -36 38 -14', 'none', stroke(gc, 4.5));
    for (const lx of [-13, 13]) a += circle(lx, -26, 10, lens, stroke(gl, 2.6)) + circle(lx, -26, 10, 'none', stroke(gc, 3)) + circle(lx, -26, 12.5, 'none', stroke(gl, 2.4)) + circle(lx - 3.5, -29, 2.6, '#FFFFFF', { opacity: 0.9 });
    a += path('M-3 -27Q0 -30 3 -27', 'none', stroke(gl, 3));
  }
  if (o.earmuffs) for (const sx of [-1, 1]) a += circle(sx * 37, -2, 11, o.earmuffs, stroke(darken(o.earmuffs, 0.34), 3)) + circle(sx * 37 - 3, -5, 3, '#FFFFFF', { opacity: 0.6 });
  if (o.bow) a += bow(26, -32, 11, o.bow);
  return g(a, { transform: `translate(${n(cx)} ${n(cy)})${k !== 1 ? ` scale(${n(k)})` : ''}` });
}

/* ------------------------------------------------------------------ Flip the emperor chick */

const FLIP = { down: '#D6DCEC', line: '#7A82AE', belly: '#EEF1F9', cap: '#4F5584', feet: '#7E84AE' };

export interface FlipOpts extends Omit<PolarCharOpts, 'pose'> {
  /** 'slide' = belly-tobogganing (anchor at the belly's contact point, heading right). */
  pose?: Pose | 'slide';
  /** Goggles pushed 'up' on the forehead (default), pulled 'down' over the eyes, or none. */
  goggles?: GogglesMode;
  /** Goggle strap/frame colour. */
  goggleColor?: string;
  lens?: string;
  /** Backpack colour (straps on the chest, pack peeking out behind), or none. */
  backpack?: string | false;
  /** Binoculars hanging on the chest (colour), or none. */
  binoculars?: string | false;
  /** Down (body fluff) colour. */
  down?: string;
  /** Head cap colour. */
  cap?: string;
}

/**
 * Flip, the emperor penguin chick explorer (main character). ≈ 150 tall × 100 wide at s = 1,
 * ground point between his feet. Pose 'slide' is ≈ 190 wide × 90 tall, nose to the right.
 */
export function flip(x: number, y: number, o: FlipOpts = {}): string {
  if (o.pose === 'slide') return flipSlide(x, y, o);
  const s = o.s ?? 1;
  const down = o.down ?? FLIP.down;
  const L = o.down ? darken(down, 0.4) : FLIP.line;
  const cap = o.cap ?? FLIP.cap;
  const pose = o.pose ?? 'stand';
  let a = o.shadow === false ? '' : pshadow(0, 0, 50, 8, 0.24);
  if (o.backpack) {
    const bp = o.backpack;
    a += rect(-50, -88, 100, 62, 18, bp, stroke(darken(bp, 0.36), 3.6)) + rect(-30, -100, 60, 18, 9, lighten(bp, 0.35), stroke(darken(bp, 0.36), 3));
  }
  const [rl, rr] = flipperRot(pose);
  const back = pose === 'cheer' || pose === 'wave' || pose === 'point';
  if (back) {
    if (rl > 90) a += flipper(-34, -64, rl, down, L);
    if (rr < -90 || pose === 'point') a += flipper(34, -64, rr, down, L);
  }
  a += fuzz(fluffBody(0, -44, 40, 42, 9), down, L, 4);
  a += ellipse(0, -36, 25, 27, FLIP.belly);
  a += path('M-12 -18q4 4 8 0M4 -26q4 4 8 0M-6 -40q4 4 8 0', 'none', { ...stroke(darken(FLIP.belly, 0.16), 2.4), opacity: 0.8 });
  a += shine(-24, -66, 8, 5, -30, 0.5);
  // feet
  for (const sx of [-1, 1]) a += ellipse(sx * 16, -4, 13, 6.5, FLIP.feet, stroke(darken(FLIP.feet, 0.34), 3)) + path(`M${sx * 16 - 6} -1v3M${sx * 16} 0v3M${sx * 16 + 6} -1v3`, 'none', stroke(darken(FLIP.feet, 0.34), 2.2));
  if (o.backpack) {
    const bp = o.backpack;
    for (const sx of [-1, 1]) a += path(`M${sx * 26} -74Q${sx * 30} -52 ${sx * 22} -30`, 'none', stroke(darken(bp, 0.36), 8)) + path(`M${sx * 26} -74Q${sx * 30} -52 ${sx * 22} -30`, 'none', stroke(bp, 4));
  }
  if (o.binoculars) a += path('M-18 -68L0 -48L18 -68', 'none', stroke(darken(o.binoculars, 0.3), 2.6)) + binoculars(0, -40, 0.6, { color: o.binoculars });
  if (o.holding) a += o.holding;
  if (!(back && rl > 90)) a += flipper(-34, -64, rl, down, L);
  if (!(back && (rr < -90 || pose === 'point'))) a += flipper(34, -64, rr, down, L);
  if (o.scarf) a += knitScarf(-66, 36, o.scarf, o.scarfStripe, 1);
  a += chickHead(0, -100, 1, cap, { mood: o.mood, look: o.look, goggles: o.goggles, goggleColor: o.goggleColor, lens: o.lens, hat: o.hat, hatStripe: o.hatStripe });
  return place(a, x, y, s, o.flip);
}

/** Flip belly-sliding on the snow, heading right. */
function flipSlide(x: number, y: number, o: FlipOpts): string {
  const s = o.s ?? 1;
  const down = o.down ?? FLIP.down;
  const L = o.down ? darken(down, 0.4) : FLIP.line;
  const cap = o.cap ?? FLIP.cap;
  let a = o.shadow === false ? '' : pshadow(0, 0, 70, 8, 0.24);
  a += path('M-86 -30H-120M-80 -16H-128M-84 -44H-110', 'none', { ...stroke('#FFFFFF', 4), opacity: 0.9 }) + path('M-86 -30H-120M-80 -16H-128M-84 -44H-110', 'none', { ...stroke(PN.snowLine, 1.6), opacity: 0.8 });
  // feet trailing behind
  for (const dy of [-10, -22]) a += ellipse(-68, dy, 13, 6, FLIP.feet, stroke(darken(FLIP.feet, 0.34), 3));
  a += flipper(-4, -46, 118, darken(down, 0.06), L);
  if (o.backpack) a += rect(-40, -68, 60, 28, 12, o.backpack, stroke(darken(o.backpack, 0.36), 3.4));
  a += fuzz(fluffBody(-6, -28, 58, 27, 8, 10, 170), down, L, 4);
  a += ellipse(6, -16, 44, 11, FLIP.belly);
  a += shine(-26, -44, 12, 4, -6, 0.5);
  a += flipper(14, -18, 62, down, L);
  if (o.scarf) a += g(knitScarf(0, 22, o.scarf, o.scarfStripe, -1), { transform: 'translate(40 -50) rotate(-70)' });
  a += chickHead(58, -46, 0.82, cap, { mood: o.mood ?? 'joy', look: o.look ?? 1, goggles: o.goggles ?? 'down', goggleColor: o.goggleColor, lens: o.lens, hat: o.hat, hatStripe: o.hatStripe });
  for (const [sx, sy] of [[96, -10], [104, -22], [92, -28]]) a += circle(sx, sy, 3.4, '#FFFFFF', stroke(PN.snowLine, 1.6));
  return place(a, x, y, s, o.flip);
}

/* ------------------------------------------------------------------ Puddle, the little sister */

const PUD = { down: '#E6E5F4', line: '#878BB8', belly: '#F6F5FD', cap: '#5A5E90', feet: '#8C90B8' };

export interface PuddleOpts extends Omit<PolarCharOpts, 'pose'> {
  /** 'hop' lifts her off the ground with little bounce marks. */
  pose?: Pose | 'hop';
  /** Ribbon bow on her head (colour), or false. Default pink. */
  bow?: string | false;
  earmuffs?: string | false;
  /** Goggles like her big brother's (off by default). */
  goggles?: GogglesMode;
  goggleColor?: string;
  down?: string;
  cap?: string;
  /** Mitten-tips on the flippers (colour), or none. */
  mittens?: string | false;
}

/** Puddle, Flip's fluffy little sister. ≈ 112 tall × 80 wide at s = 1 (ground point between her feet). */
export function puddle(x: number, y: number, o: PuddleOpts = {}): string {
  const s = o.s ?? 1;
  const down = o.down ?? PUD.down;
  const L = o.down ? darken(down, 0.4) : PUD.line;
  const cap = o.cap ?? PUD.cap;
  const pose = o.pose ?? 'stand';
  const lift = pose === 'hop' ? 16 : 0;
  let a = o.shadow === false ? '' : pshadow(0, 0, lift ? 30 : 38, lift ? 5 : 7, 0.24);
  if (lift) a += path('M-30 -6q-6 -8 -2 -16M30 -6q6 -8 2 -16', 'none', { ...stroke(PN.snowLine, 3), opacity: 0.9 });
  let b = '';
  const [rl, rr] = flipperRot(pose === 'hop' ? 'cheer' : pose);
  const raised = (r: number) => Math.abs(r) > 90;
  if (raised(rl)) b += flipper(-27, -48, rl, down, L, 32, o.mittens || undefined);
  if (raised(rr) || pose === 'point') b += flipper(27, -48, rr, down, L, 32, o.mittens || undefined);
  b += fuzz(fluffBody(0, -32, 32, 31, 8), down, L, 4);
  b += ellipse(0, -26, 20, 20, PUD.belly);
  b += shine(-18, -50, 7, 4, -30, 0.5);
  for (const sx of [-1, 1]) b += ellipse(sx * 12, -3, 10, 5.5, PUD.feet, stroke(darken(PUD.feet, 0.34), 2.8));
  if (o.holding) b += o.holding;
  if (!raised(rl)) b += flipper(-27, -48, rl, down, L, 32, o.mittens || undefined);
  if (!(raised(rr) || pose === 'point')) b += flipper(27, -48, rr, down, L, 32, o.mittens || undefined);
  if (o.scarf) b += knitScarf(-50, 29, o.scarf, o.scarfStripe, -1);
  b += chickHead(0, -78, 0.9, cap, { mood: o.mood, look: o.look, goggles: o.goggles ?? false, goggleColor: o.goggleColor, hat: o.hat, hatStripe: o.hatStripe, earmuffs: o.earmuffs, bow: o.bow === undefined ? PN.pink : o.bow });
  a += lift ? g(b, { transform: `translate(0 ${-lift})` }) : b;
  return place(a, x, y, s, o.flip);
}

/* ------------------------------------------------------------------ Professor Pemberton */

const ALB = { body: '#FBFAFF', line: '#9590C2', wing: '#9C98C8', wingLine: '#5F5A92', brow: '#B9B5DB', beak: '#FFC98E', beakTip: '#F2967A', feet: '#F6B7C4' };

export interface PembertonOpts extends Omit<PolarCharOpts, 'pose'> {
  /** 'fly' spreads the wings wide (anchor at the body centre, feet tucked). */
  pose?: Pose | 'fly';
  /** Clipboard colour (held in 'hold', tucked under the wing otherwise), or false. */
  clipboard?: string | false;
  /** Ticked lines on the clipboard (0–4). */
  marks?: number;
  /** Round spectacles frame colour, or false. Default gold. */
  glasses?: string | false;
  /** Flat tweed cap colour, or none. */
  cap?: string | false;
  /** Satchel colour (strap across the chest), or none. */
  satchel?: string | false;
  /** Wing colour. */
  wing?: string;
  /** Bow tie colour, or none. */
  bowTie?: string | false;
}

/** A long albatross wing (local: shoulder at 0,0, pointing down, ≈ 112 long) rotated by `rot`. */
function albWing(x: number, y: number, rot: number, fill: string, line: string, len = 112): string {
  const k = len / 112;
  const d = `M${n(-12 * k)} 0C${n(-20 * k)} ${n(30 * k)} ${n(-18 * k)} ${n(74 * k)} ${n(-8 * k)} ${n(100 * k)}L${n(-2 * k)} ${n(112 * k)}L${n(4 * k)} ${n(104 * k)}L${n(8 * k)} ${n(108 * k)}C${n(18 * k)} ${n(72 * k)} ${n(16 * k)} ${n(30 * k)} ${n(10 * k)} 0Z`;
  const a = path(d, fill, stroke(line, 3.6)) + path(`M${n(-6 * k)} ${n(60 * k)}L${n(0)} ${n(80 * k)}M${n(4 * k)} ${n(56 * k)}L${n(8 * k)} ${n(76 * k)}M${n(-8 * k)} ${n(14 * k)}C${n(-12 * k)} ${n(36 * k)} ${n(-10 * k)} ${n(56 * k)} ${n(-6 * k)} ${n(70 * k)}`, 'none', { ...stroke(lighten(fill, 0.35), 2.6), opacity: 0.8 });
  return g(a, { transform: `translate(${n(x)} ${n(y)}) rotate(${n(rot)})` });
}

/**
 * Professor Pemberton, the albatross scientist (≈ 210 tall × 130 wide at s = 1, ground point
 * between his feet). He faces 3/4 to the right; `flip` turns him left. Pose 'fly' spreads the
 * wings ≈ 380 wide and is anchored at the body centre. In 'hold' he hugs his clipboard (or
 * `holding`, drawn around local (0, -74)).
 */
export function pemberton(x: number, y: number, o: PembertonOpts = {}): string {
  const s = o.s ?? 1;
  const pose = o.pose ?? 'stand';
  const wing = o.wing ?? ALB.wing;
  const wl = o.wing ? darken(wing, 0.4) : ALB.wingLine;
  const L = ALB.line;
  const fly = pose === 'fly';
  let a = o.shadow === false || fly ? '' : pshadow(0, 0, 56, 9, 0.24);
  const rots: Record<string, [number, number]> = { stand: [14, -14], wave: [14, -146], cheer: [140, -140], hold: [-18, 18], point: [14, -98], fly: [96, -96] };
  const wlen = pose === 'hold' ? 80 : 112;
  const [rl, rr] = rots[pose];
  const behind = (r: number) => Math.abs(r) > 60;
  if (behind(rl)) a += albWing(-42, -128, rl, wing, wl, fly ? 150 : 112);
  if (behind(rr)) a += albWing(42, -128, rr, wing, wl, fly ? 150 : 112);
  // feet + legs
  if (!fly) for (const sx of [-1, 1]) a += path(`M${sx * 16} -14V-2`, 'none', stroke(darken(ALB.feet, 0.3), 7)) + path(`M${sx * 16 - 14} 0L${sx * 16} -6L${sx * 16 + 14} 0Q${sx * 16} 4 ${sx * 16 - 14} 0Z`, ALB.feet, stroke(darken(ALB.feet, 0.34), 2.6));
  else a += path('M-14 -18Q-24 -4 -34 -8M14 -18Q4 -4 -6 -6', 'none', stroke(darken(ALB.feet, 0.3), 6));
  // satchel bag behind the wing on his left
  if (o.satchel) a += rect(-62, -72, 40, 34, 8, o.satchel, stroke(darken(o.satchel, 0.36), 3.2)) + path('M-62 -60H-22', 'none', stroke(darken(o.satchel, 0.36), 2.4)) + circle(-42, -56, 3, PN.lemon);
  // body
  a += path('M0 -152C38 -152 56 -112 54 -72C52 -28 32 -8 0 -8C-32 -8 -52 -28 -54 -72C-56 -112 -38 -152 0 -152Z', ALB.body, stroke(L, 4));
  a += path('M-30 -40Q0 -26 30 -40', 'none', { ...stroke('#E7E5F5', 4), opacity: 0.9 });
  a += path('M-14 -70q6 4 12 0M4 -56q6 4 12 0M-10 -44q6 4 12 0', 'none', { ...stroke('#E1DEF2', 2.4), opacity: 0.9 });
  a += shine(-28, -118, 10, 6, -30, 0.6);
  if (o.satchel) a += path('M30 -136L-34 -66', 'none', stroke(darken(o.satchel, 0.36), 7)) + path('M30 -136L-34 -66', 'none', stroke(o.satchel, 3.4));
  if (o.bowTie) a += path('M0 -134L-14 -142V-126Z', o.bowTie, stroke(darken(o.bowTie, 0.34), 2.4)) + path('M0 -134L14 -142V-126Z', o.bowTie, stroke(darken(o.bowTie, 0.34), 2.4)) + circle(0, -134, 3.4, lighten(o.bowTie, 0.2));
  // clipboard
  const cb = o.clipboard === undefined ? PN.wood : o.clipboard;
  if (cb && (pose === 'stand' || pose === 'wave' || pose === 'point')) a += clipboard(-50, -70, 0.9, { color: cb, marks: o.marks, rot: -12 });
  if (o.holding) a += o.holding;
  if (cb && pose === 'hold') a += clipboard(0, -74, 1.1, { color: cb, marks: o.marks, rot: -6 });
  if (!behind(rl)) a += albWing(-42, -128, rl, wing, wl, wlen);
  if (!behind(rr)) a += albWing(42, -128, rr, wing, wl, wlen);
  if (o.scarf !== false) a += knitScarf(-138, 38, o.scarf ?? PN.blue, o.scarfStripe ?? PN.lemon, -1);
  // head (3/4 view to the right)
  const hx = 2;
  const hy = -176;
  a += circle(hx, hy, 40, ALB.body, stroke(L, 4));
  a += shine(hx - 20, hy - 22, 9, 5, -30, 0.7);
  const fx = hx - 10;
  const ey = hy - 2;
  const gap = 12;
  // the dark "brows" that give black-browed albatrosses their look
  for (const ex of [fx - gap, fx + gap]) a += path(`M${ex - 10} ${ey - 3}Q${ex} ${ey - 9} ${ex + 8} ${ey - 6}`, 'none', stroke(ALB.brow, 7));
  a += face({ x: fx, y: ey, s: 0.9, mood: o.mood ?? 'happy', look: o.look ?? 0.6, gap: gap / 0.9, blush: '#FFB3C4' });
  // beak jutting out to the right (3/4 view), with a hooked peach tip
  const bx = hx + 16;
  const by = hy + 4;
  const bl = darken(ALB.beak, 0.36);
  a += path(`M${bx} ${by - 8}C${bx + 16} ${by - 12} ${bx + 40} ${by - 9} ${bx + 50} ${by - 1}Q${bx + 57} ${by + 6} ${bx + 51} ${by + 13}Q${bx + 47} ${by + 6} ${bx + 42} ${by + 6}C${bx + 28} ${by + 7} ${bx + 12} ${by + 9} ${bx} ${by + 6}Q${bx - 4} ${by - 1} ${bx} ${by - 8}Z`, ALB.beak, stroke(bl, 3));
  a += path(`M${bx + 42} ${by - 5}Q${bx + 56} ${by + 1} ${bx + 51} ${by + 13}Q${bx + 47} ${by + 6} ${bx + 42} ${by + 6}Z`, ALB.beakTip, stroke(bl, 2));
  a += path(`M${bx + 3} ${by + 1}Q${bx + 24} ${by + 1} ${bx + 43} ${by + 3}`, 'none', stroke(darken(ALB.beak, 0.3), 2));
  a += path(`M${bx + 4} ${by - 6}Q${bx + 16} ${by - 9} ${bx + 30} ${by - 7}`, 'none', { ...stroke('#FFFFFF', 2.4), opacity: 0.7 });
  if (o.glasses !== false) {
    const gc = o.glasses ?? P.goldDeep;
    for (const ex of [fx - gap, fx + gap]) a += circle(ex, ey, 11, '#E6F6FF', { opacity: 0.35 }) + circle(ex, ey, 11, 'none', stroke(gc, 3.8));
    a += path(`M${fx - 2} ${ey - 2}Q${fx} ${ey - 5} ${fx + 2} ${ey - 2}M${fx - gap - 11} ${ey - 3}L${fx - gap - 22} ${ey - 8}`, 'none', stroke(gc, 3.4));
  }
  if (o.cap) {
    const c = o.cap;
    const cl = darken(c, 0.36);
    let cp = path('M-34 -16C-34 -50 30 -52 34 -22Z', c, stroke(cl, 3.4));
    cp += path('M10 -22Q40 -30 50 -18Q36 -12 10 -16Z', darken(c, 0.08), stroke(cl, 3));
    cp += path('M-24 -34L20 -40M-28 -26L26 -32', 'none', { ...stroke(cl, 1.6), opacity: 0.5 });
    cp += circle(0, -46, 4, darken(c, 0.15), stroke(cl, 2));
    a += g(cp, { transform: `translate(${hx} ${hy - 2}) scale(1.1)` });
  } else if (o.hat) a += g(beanie(-40, 36, o.hat, o.hatStripe), { transform: `translate(${hx} ${hy})` });
  return place(fly ? g(a, { transform: 'translate(0 80)' }) : a, x, y, s, o.flip);
}

/* ------------------------------------------------------------------ Squish the elephant seal pup */

const SEAL = { body: '#DCCAC0', line: '#977A72', belly: '#F3E9E4', spot: '#CBB6AB', nose: '#B99289' };

export interface SquishOpts extends Omit<PolarCharOpts, 'pose'> {
  /** 'peek' draws only what shows above an ice hole whose rim is at the anchor y. */
  pose?: 'stand' | 'wave' | 'hold' | 'cheer' | 'peek';
  color?: string;
  /** Ribbon bow on the head (colour), or none. */
  bow?: string | false;
  /** Soft spots on the back (0–5). */
  spots?: number;
  whiskers?: boolean;
}

/**
 * Squish, the chubby elephant seal pup, lying on his tummy with his head up (≈ 190 wide × 125
 * tall at s = 1; ground point under his chest). Head on the left, tail flippers on the right.
 * In 'hold' his flippers meet at local (-34, -24): draw `holding` around there.
 */
export function squish(x: number, y: number, o: SquishOpts = {}): string {
  const s = o.s ?? 1;
  const color = o.color ?? SEAL.body;
  const L = o.color ? darken(color, 0.4) : SEAL.line;
  const pose = o.pose ?? 'stand';
  const belly = o.color ? lighten(color, 0.55) : SEAL.belly;
  let a = '';
  const hx = pose === 'peek' ? 0 : -34;
  const hy = pose === 'peek' ? -62 : -78;
  if (pose !== 'peek') {
    a += o.shadow === false ? '' : pshadow(14, 0, 92, 10, 0.24);
    // tail flippers
    const up = pose === 'cheer' ? -18 : 0;
    a += path(`M84 ${-14 + up}C100 ${-22 + up} 112 ${-40 + up} 110 ${-54 + up}C98 ${-46 + up} 90 ${-38 + up} 80 ${-34 + up}Z`, color, stroke(L, 3.6));
    a += path(`M84 ${-10 + up}C104 ${-8 + up} 118 ${-18 + up} 124 ${-30 + up}C110 ${-30 + up} 98 ${-26 + up} 84 ${-24 + up}Z`, color, stroke(L, 3.6));
    // body: a big soft sausage
    a += path('M-62 -40C-66 -76 -20 -96 24 -88C64 -82 92 -58 90 -26C88 -6 70 0 40 0H-40C-60 0 -64 -16 -62 -40Z', color, stroke(L, 4));
    a += path('M-46 -12C-30 -2 30 -2 70 -8', 'none', { ...stroke(belly, 8), opacity: 0.9 });
    const spots = Math.max(0, Math.min(5, o.spots ?? 3));
    const sp: Array<[number, number, number]> = [[34, -70, 5], [56, -56, 4], [18, -58, 3.6], [70, -38, 3.4], [44, -42, 3]];
    sp.slice(0, spots).forEach(([sx, sy, r]) => (a += circle(sx, sy, r, darken(color, 0.08))));
    a += shine(20, -78, 14, 5, -10, 0.5);
    // chubby neck rolls
    a += path('M-10 -82Q4 -64 -4 -40M2 -86Q18 -66 10 -42', 'none', { ...stroke(L, 2.6), opacity: 0.35 });
  } else {
    a += path('M-48 0C-50 -36 -36 -54 -18 -58H18C36 -54 50 -36 48 0Z', color, stroke(L, 4));
    a += ellipse(0, -18, 24, 16, belly);
  }
  // front flippers (behind the head for stand/hold, raised for wave/cheer)
  const fl = (fx: number, fy: number, rot: number) => g(path('M-8 0C-12 14 -10 26 -2 32C6 34 12 28 12 20C12 10 8 4 6 0Z', color, stroke(L, 3.4)) + path('M-4 26l2 6M2 27l2 5M7 25l2 5', 'none', stroke(L, 1.8)), { transform: `translate(${fx} ${fy}) rotate(${rot})` });
  if (pose === 'peek') a += fl(-44, -8, 70) + fl(44, -8, -70);
  else if (pose === 'stand') a += fl(-58, -30, 30) + fl(0, -30, -14);
  else if (pose === 'wave') a += fl(-58, -30, 30) + fl(22, -60, -140);
  else if (pose === 'cheer') a += fl(-74, -58, 140) + fl(22, -60, -140);
  // head
  a += circle(hx, hy, 42, color, stroke(L, 4));
  a += shine(hx - 20, hy - 24, 11, 6, -30, 0.55);
  // muzzle + the little elephant-seal nose
  a += ellipse(hx - 11, hy + 16, 14, 10, belly) + ellipse(hx + 11, hy + 16, 14, 10, belly);
  a += path(`M${hx - 9} ${hy + 4}Q${hx - 10} ${hy - 4} ${hx} ${hy - 4}Q${hx + 10} ${hy - 4} ${hx + 9} ${hy + 4}Q${hx + 9} ${hy + 12} ${hx} ${hy + 12}Q${hx - 9} ${hy + 12} ${hx - 9} ${hy + 4}Z`, SEAL.nose, stroke(darken(SEAL.nose, 0.3), 2.4));
  a += ellipse(hx - 3.5, hy + 7, 1.8, 2.6, darken(SEAL.nose, 0.45)) + ellipse(hx + 3.5, hy + 7, 1.8, 2.6, darken(SEAL.nose, 0.45)) + circle(hx - 3, hy - 1, 1.8, '#FFFFFF', { opacity: 0.7 });
  a += face({ x: hx, y: hy - 10, s: 1.18, mood: o.mood ?? 'happy', look: o.look, gap: 18, blush: '#FFA8B8' });
  if (o.whiskers !== false) for (const sx of [-1, 1]) a += path(`M${hx + sx * 22} ${hy + 14}l${sx * 20} -4M${hx + sx * 22} ${hy + 19}l${sx * 22} 1M${hx + sx * 21} ${hy + 24}l${sx * 18} 5`, 'none', { ...stroke(L, 2), opacity: 0.7 });
  if (o.scarf) a += g(knitScarf(0, 34, o.scarf, o.scarfStripe, 1), { transform: `translate(${hx} ${hy + 36})` });
  if (o.holding) a += o.holding;
  if (pose === 'hold') a += fl(-66, -44, -55) + fl(-2, -44, 55);
  if (o.bow) a += bow(hx + 26, hy - 32, 12, o.bow);
  if (o.hat) a += g(beanie(-40, 30, o.hat, o.hatStripe), { transform: `translate(${hx} ${hy})` });
  return place(a, x, y, s, o.flip);
}

/* ------------------------------------------------------------------ Breeze the humpback calf */

const WHALE = { body: '#8FA2D8', belly: '#F1F4FF', fin: '#EEF2FF' };

export interface BreezeOpts {
  s?: number;
  mood?: Mood;
  look?: number;
  /** true = faces left. */
  flip?: boolean;
  /**
   * 'swim'/'stand' — at the surface (anchor = waterline under the middle of her back);
   * 'wave' — at the surface waving a long flipper; 'breach'/'cheer' — leaping out (anchor = the
   * splash at the waterline); 'underwater' — whole body, anchor = body centre; 'hold' — surface,
   * balancing `holding` on her nose.
   */
  pose?: 'swim' | 'stand' | 'wave' | 'breach' | 'cheer' | 'underwater' | 'hold';
  color?: string;
  belly?: string;
  fin?: string;
  /** Blow a spout from the blowhole. */
  spout?: boolean;
  /** Little barnacle freckles on the chin (0–5). */
  freckles?: number;
  bow?: string | false;
  hat?: string | false;
  /** Markup balanced on the nose in 'hold' (local coords, centred on the nose top at 0,0). */
  holding?: string;
  /** Translucent body under the waterline in surface poses. Default true. */
  under?: boolean;
}

type P2 = readonly [number, number];
// whale body (horizontal, head right, centre 0,0): top curve = two cubics, bottom = two cubics
const WT: [P2, P2, P2, P2][] = [
  [[-124, -6], [-104, -32], [-54, -54], [10, -54]],
  [[10, -54], [70, -54], [114, -38], [130, -10]],
];
const WB: [P2, P2, P2, P2][] = [
  [[130, -10], [136, 6], [124, 20], [100, 26]],
  [[100, 26], [50, 40], [-40, 40], [-124, 6]],
];

const FIN_DOWN = 'M38 10C26 34 0 60 -36 72C-40 62 -26 46 -6 32C4 24 10 16 12 10Z';
const FIN_DOWN_MARKS = 'M-28 66l-3 -6M-14 58l-3 -6M0 48l-3 -6';
const FIN_UP = 'M32 -6C34 -48 24 -92 4 -124C-10 -118 -12 -100 -8 -86C0 -58 4 -30 4 -6Z';
const FIN_UP_MARKS = 'M-6 -112l7 3M-8 -96l7 2M-6 -80l7 2';

const cubicD = (c: [P2, P2, P2, P2]): string => `C${c[1][0]} ${c[1][1]} ${c[2][0]} ${c[2][1]} ${c[3][0]} ${c[3][1]}`;
const WHALE_BODY = `M${WT[0][0][0]} ${WT[0][0][1]}${cubicD(WT[0])}${cubicD(WT[1])}${cubicD(WB[0])}${cubicD(WB[1])}Z`;

/** Parameter t where a cubic's y crosses `y` (bisection; the curve must cross once). */
function crossT(c: [P2, P2, P2, P2], y: number, startsBelow: boolean): number {
  let lo = 0;
  let hi = 1;
  for (let i = 0; i < 30; i++) {
    const mid = (lo + hi) / 2;
    const v = cubicAt(c[0], c[1], c[2], c[3], mid)[1];
    if ((v > y) === startsBelow) lo = mid;
    else hi = mid;
  }
  return (lo + hi) / 2;
}

/** The whole whale body art (head right, centre 0,0). */
function whaleBody(o: BreezeOpts, raiseFin: boolean): string {
  const color = o.color ?? WHALE.body;
  const L = darken(color, 0.4);
  const belly = o.belly ?? WHALE.belly;
  const fin = o.fin ?? WHALE.fin;
  let a = '';
  // tail flukes
  a += path('M-120 -4C-132 -8 -144 -18 -156 -34Q-170 -32 -176 -24Q-166 -12 -150 -2Q-168 6 -174 18Q-166 26 -154 24C-140 14 -130 8 -118 6Z', color, stroke(L, 3.6));
  // far flipper
  a += path('M30 16C14 34 -6 50 -30 60C-30 48 -12 30 10 14Z', darken(fin, 0.1), stroke(L, 3));
  a += path(WHALE_BODY, color, stroke(L, 4));
  // grooved white belly
  a += path('M-70 24C-30 36 40 38 96 24C110 20 122 14 128 4C124 14 110 22 96 26C50 40 -30 40 -100 18Z', belly);
  a += path('M-40 30Q30 38 96 22M-20 34Q40 38 104 18M0 36Q60 36 116 10', 'none', { ...stroke(darken(belly, 0.14), 2.2), opacity: 0.9 });
  a += path(WHALE_BODY, 'none', stroke(L, 4));
  // dorsal hump + head knobs
  a += path('M-62 -40Q-56 -60 -38 -52Q-44 -48 -46 -44Z', color, stroke(L, 3.2));
  for (const [kx, ky] of [[86, -42], [100, -35], [112, -26], [74, -47]]) a += circle(kx, ky, 3.6, lighten(color, 0.3), stroke(L, 1.8));
  a += path('M38 -54q4 -4 8 0', 'none', stroke(L, 2.6));
  a += shine(-20, -38, 30, 7, -6, 0.45);
  const fr = Math.max(0, Math.min(5, o.freckles ?? 2));
  const fp: Array<[number, number]> = [[118, 4], [110, 10], [122, -4], [104, 16], [114, 14]];
  fp.slice(0, fr).forEach(([px, py]) => (a += circle(px, py, 2.4, '#FFFFFF', stroke(L, 1.2))));
  a += face({ x: 84, y: -24, s: 0.72, mood: o.mood ?? 'happy', look: o.look ?? 1, gap: 13 });
  // near flipper: long and white (raised to wave)
  if (raiseFin) a += path(FIN_UP, fin, stroke(L, 3.4)) + path(FIN_UP_MARKS, 'none', stroke(L, 2));
  else a += path(FIN_DOWN, fin, stroke(L, 3.4)) + path(FIN_DOWN_MARKS, 'none', stroke(L, 2));
  if (o.bow) a += bow(66, -56, 9, o.bow);
  if (o.hat) a += g(beanie(0, 26, o.hat), { transform: 'translate(60 -66) rotate(10)' });
  return a;
}

/** Breeze, the humpback whale calf. ≈ 300 wide (tail to nose) at s = 1. Faces right. */
export function breeze(x: number, y: number, o: BreezeOpts = {}): string {
  const s = o.s ?? 1;
  const pose = o.pose ?? 'swim';
  const color = o.color ?? WHALE.body;
  const L = darken(color, 0.4);
  let a = '';
  if (pose === 'underwater') {
    a = whaleBody(o, false);
    if (o.holding) a += place(o.holding, 122, -18, 1);
    return place(a, x, y, s, o.flip);
  }
  if (pose === 'breach' || pose === 'cheer') {
    a += splash(-10, 0, 1.4, {});
    a += g(whaleBody(o, true), { transform: 'translate(10 -110) rotate(-38)' });
    if (o.spout) a += spout(52, -196, 0.8, {});
    a += path('M-90 0Q-40 -10 10 0T90 0', 'none', { ...stroke('#FFFFFF', 4), opacity: 0.8 });
    return place(a, x, y, s, o.flip);
  }
  // surface poses: the waterline is at body y = -8 (local 0 after shifting by +8)
  const wl = -8;
  const t0 = crossT(WT[0], wl, true);
  const t1 = crossT(WT[1], wl, false);
  const p0 = cubicAt(WT[0][0], WT[0][1], WT[0][2], WT[0][3], t0);
  const p1 = cubicAt(WT[1][0], WT[1][1], WT[1][2], WT[1][3], t1);
  const back = `M${n(p0[0])} ${n(p0[1])}${cubicPart(WT[0][0], WT[0][1], WT[0][2], WT[0][3], t0, 1)}${cubicPart(WT[1][0], WT[1][1], WT[1][2], WT[1][3], 0, t1)}Z`;
  let b = '';
  if (o.under !== false) b += g(path(WHALE_BODY, color) + path('M-120 -4C-132 -8 -144 -18 -156 -34Q-170 -32 -176 -24Q-166 -12 -150 -2Q-168 6 -174 18Q-166 26 -154 24C-140 14 -130 8 -118 6Z', color) + path(FIN_DOWN, o.fin ?? WHALE.fin), { opacity: 0.32 });
  b += path(back, color, stroke(L, 4));
  b += path('M-62 -40Q-56 -60 -38 -52Q-44 -48 -46 -44Z', color, stroke(L, 3.2));
  for (const [kx, ky] of [[86, -42], [100, -35], [112, -26], [74, -47]]) b += circle(kx, ky, 3.6, lighten(color, 0.3), stroke(L, 1.8));
  b += path('M38 -54q4 -4 8 0', 'none', stroke(L, 2.6));
  b += shine(-10, -40, 30, 6, -6, 0.45);
  b += face({ x: 84, y: -24, s: 0.72, mood: o.mood ?? 'happy', look: o.look ?? 1, gap: 13 });
  if (pose === 'wave') b += path(FIN_UP, o.fin ?? WHALE.fin, stroke(L, 3.4)) + path(FIN_UP_MARKS, 'none', stroke(L, 2));
  if (o.bow) b += bow(66, -56, 9, o.bow);
  if (o.hat) b += g(beanie(0, 26, o.hat), { transform: 'translate(60 -66) rotate(10)' });
  if (o.spout) b += spout(42, -56, 0.8, {});
  if (pose === 'hold' && o.holding) b += place(o.holding, 118, -36, 1);
  a += g(b, { transform: `translate(0 ${-wl})` });
  // foam where the back meets the water
  a += path(`M${n(p0[0] - 30)} 0q12 -7 24 0t24 0M${n(p1[0] - 20)} 0q12 -7 24 0t24 0`, 'none', stroke('#FFFFFF', 4));
  a += path(`M${n(p0[0] + 10)} 1H${n(p1[0] - 6)}`, 'none', { ...stroke('#FFFFFF', 3), opacity: 0.6 });
  return place(a, x, y, s, o.flip);
}

/* ------------------------------------------------------------------ background crowds: emperor colony */

const EMP = { back: '#565C8C', line: '#373B66', belly: '#FFFFFF', gold: '#FFD38E', beak: '#4A4F7C', feet: '#7E84AE' };

/** One adult emperor penguin (≈ 80 tall at s = 1, ground point). `color` tints the back. */
export function emperor(x: number, y: number, s: number, o: { flip?: boolean; color?: string; sleepy?: boolean; flippers?: 'down' | 'up' } = {}): string {
  const back = o.color ?? EMP.back;
  const L = darken(back, 0.38);
  let a = pshadow(0, 0, 26, 5, 0.2);
  a += ellipse(-8, -3, 8, 4, EMP.feet) + ellipse(8, -3, 8, 4, EMP.feet);
  const up = o.flippers === 'up';
  for (const sx of [-1, 1]) a += path(up ? `M${sx * 18} -46Q${sx * 34} -60 ${sx * 36} -70Q${sx * 26} -64 ${sx * 16} -54Z` : `M${sx * 18} -50Q${sx * 30} -34 ${sx * 26} -18Q${sx * 20} -28 ${sx * 16} -40Z`, back, stroke(L, 2.6));
  a += path('M0 -80C16 -80 24 -64 24 -40C24 -12 16 0 0 0C-16 0 -24 -12 -24 -40C-24 -64 -16 -80 0 -80Z', back, stroke(L, 3));
  a += path('M0 -58C11 -58 16 -40 16 -28C16 -10 8 -4 0 -4C-8 -4 -16 -10 -16 -28C-16 -40 -11 -58 0 -58Z', EMP.belly);
  a += path('M-12 -56Q0 -46 12 -56Q11 -48 0 -44Q-11 -48 -12 -56Z', EMP.gold);
  a += ellipse(-13, -62, 3.6, 6, EMP.gold, { transform: 'rotate(-20 -13 -62)' }) + ellipse(13, -62, 3.6, 6, EMP.gold, { transform: 'rotate(20 13 -62)' });
  if (o.sleepy) a += path('M-9 -68q3 3 6 0M3 -68q3 3 6 0', 'none', stroke('#FFFFFF', 2));
  else a += circle(-6, -68, 3.2, '#FFFFFF') + circle(6, -68, 3.2, '#FFFFFF') + circle(-5.4, -68, 1.9, P.ink) + circle(6.6, -68, 1.9, P.ink);
  a += path('M-3.5 -63L3.5 -63L0 -54Z', EMP.beak, stroke(L, 1.6)) + path('M-2 -61L0 -56', 'none', stroke('#FFB38A', 1.6));
  a += shine(-12, -70, 4, 2.5, -30, 0.35);
  return place(a, x, y, s, o.flip);
}

/** A small emperor chick for crowds (≈ 46 tall at s = 1, ground point). */
export function colonyChick(x: number, y: number, s: number, o: { flip?: boolean; mood?: Mood; color?: string } = {}): string {
  const down = o.color ?? FLIP.down;
  const L = darken(down, 0.42);
  let a = pshadow(0, 0, 18, 3.5, 0.2);
  a += fuzz(fluffBody(0, -14, 15, 14, 4), down, L, 2.6);
  a += g(chickHead(0, 0, 1, FLIP.cap, { mood: o.mood ?? 'happy', goggles: false }), { transform: 'translate(0 -32) scale(0.42)' });
  return place(a, x, y, s, o.flip);
}

export interface ColonyOpts {
  count?: number;
  s?: number;
  /** Horizontal spacing multiplier. */
  spread?: number;
  /** Number of rows (back rows are smaller and higher). Default 2. */
  rows?: number;
  seed?: number;
  /** Every n-th member is a fluffy chick (0 for adults only). Default 3. */
  chickEvery?: number;
  color?: string;
}

/** Scene ground points of the members of penguinColony(), front row first, left to right. */
export function colonyPoints(x: number, y: number, o: ColonyOpts = {}): Array<[number, number]> {
  return colonyLayout(x, y, o).map(([px, py]) => [px, py]);
}

function colonyLayout(x: number, y: number, o: ColonyOpts): Array<[number, number, number, boolean, boolean]> {
  const count = Math.max(0, o.count ?? 7);
  const s = o.s ?? 1;
  const rows = Math.max(1, o.rows ?? 2);
  const sp = (o.spread ?? 1) * 40 * s;
  const r = rng(o.seed ?? 9);
  const perRow = Math.ceil(count / rows);
  const every = o.chickEvery ?? 3;
  const out: Array<[number, number, number, boolean, boolean]> = [];
  for (let i = 0; i < count; i++) {
    const row = Math.floor(i / perRow);
    const inRow = Math.min(perRow, count - row * perRow);
    const col = i - row * perRow;
    const k = 1 - row * 0.16;
    const px = x + (col - (inRow - 1) / 2) * sp * k + (row % 2 ? sp * 0.5 * k : 0) + (r() - 0.5) * sp * 0.2;
    const py = y - row * 26 * s + (r() - 0.5) * 6 * s;
    out.push([px, py, s * k, every > 0 && i % every === every - 1, r() > 0.5]);
  }
  return out;
}

/** A huddle of emperor penguins (adults with fluffy chicks), centred on (x, y) = front-row ground line. */
export function penguinColony(x: number, y: number, o: ColonyOpts = {}): string {
  return colonyLayout(x, y, o)
    .slice()
    .reverse()
    .map(([px, py, k, isChick, fl]) => (isChick ? colonyChick(px, py, k, { flip: fl }) : emperor(px, py, k, { flip: fl, color: o.color })))
    .join('');
}

/* ------------------------------------------------------------------ krill */

/** One tiny pink krill centred on (x, y), facing right (≈ 40 wide at s = 1). */
export function krill(x: number, y: number, s: number, o: { color?: string; flip?: boolean; rot?: number } = {}): string {
  const c = o.color ?? '#FF9FB2';
  const L = darken(c, 0.38);
  const body = 'M-12 4C-12 -6 -2 -10 8 -8C16 -6 20 0 18 6C14 4 8 2 2 4C-4 6 -8 8 -12 4Z';
  let a = path('M-12 2L-22 -4L-20 4L-24 10L-12 6Z', c, stroke(L, 2));
  a += path('M-4 6l-2 6M2 5l-1 6M8 5l0 6M13 5l1 5', 'none', stroke(L, 1.6));
  a += path(body, c, stroke(L, 2.2));
  a += path('M-6 -6v8M0 -8v10M6 -8v10', 'none', { ...stroke(lighten(c, 0.4), 1.6), opacity: 0.9 });
  a += path('M16 -4Q26 -14 34 -12M16 -2Q28 -6 34 0', 'none', stroke(L, 1.4));
  a += circle(12, -3, 2.6, P.ink) + circle(12.8, -3.8, 0.9, '#FFFFFF');
  return place(a, x, y, s, !!o.flip, o.rot ?? 0);
}

/** Scene centres of a krill swarm (same options as krillSwarm). */
export function krillPoints(x: number, y: number, o: { count?: number; spread?: number; s?: number; seed?: number } = {}): Array<[number, number]> {
  const count = Math.max(0, o.count ?? 8);
  const sp = (o.spread ?? 1) * (o.s ?? 1);
  const r = rng(o.seed ?? 5);
  // a loose spiral cloud so any count looks like a swarm
  return range(count).map((i) => {
    const ang = i * 137.5;
    const rad = 14 * Math.sqrt(i + 0.5) * sp * 1.6;
    const [px, py] = polar(x, y, rad, ang);
    return [px + (r() - 0.5) * 6 * sp, py * 1 + (r() - 0.5) * 6 * sp - (py - y) * 0.35] as [number, number];
  });
}

/** A swarm of `count` krill around (x, y). */
export function krillSwarm(x: number, y: number, o: { count?: number; spread?: number; s?: number; seed?: number; color?: string; flip?: boolean } = {}): string {
  const r = rng((o.seed ?? 5) + 3);
  return krillPoints(x, y, o)
    .map(([px, py]) => krill(px, py, (o.s ?? 1) * (0.85 + r() * 0.3), { color: o.color, flip: o.flip, rot: (r() - 0.5) * 30 }))
    .join('');
}

/* ------------------------------------------------------------------ skuas */

const SKUA = { body: '#C9AA98', line: '#8A6A5E', flash: '#FFFFFF', beak: '#6E5C70', feet: '#8C7B8E' };

/** A skua (brown polar seabird): pose 'fly' centred on its body (≈ 100 wide), 'stand' on its feet (≈ 56 tall). Faces right. */
export function skua(x: number, y: number, s: number, o: { pose?: 'fly' | 'stand'; color?: string; flip?: boolean; mood?: Mood; wingsUp?: boolean } = {}): string {
  const c = o.color ?? SKUA.body;
  const L = darken(c, 0.38);
  let a = '';
  if ((o.pose ?? 'fly') === 'fly') {
    const up = o.wingsUp !== false;
    const wingL = up ? 'M-4 -2C-14 -20 -32 -26 -50 -20C-36 -14 -22 -4 -10 6Z' : 'M-4 0C-16 6 -34 14 -50 12C-38 4 -22 -4 -10 -6Z';
    const wingR = up ? 'M4 -2C12 -22 26 -30 44 -26C32 -18 20 -6 10 6Z' : 'M4 0C14 8 30 16 46 14C34 6 20 -2 10 -6Z';
    a += path(wingL, darken(c, 0.06), stroke(L, 2.6)) + path(up ? 'M-40 -20L-30 -18' : 'M-40 10L-30 8', 'none', stroke(SKUA.flash, 3));
    a += path('M-14 2L-26 -2L-22 6Z', c, stroke(L, 2.2));
    a += ellipse(0, 2, 16, 9, c, stroke(L, 2.6));
    a += circle(14, -2, 8, c, stroke(L, 2.6));
    a += path('M21 -3Q28 -2 28 2Q24 1 21 2Z', SKUA.beak, stroke(SKUA.beak, 1.4));
    a += path(wingR, c, stroke(L, 2.6)) + path(up ? 'M34 -26L26 -22' : 'M36 14L28 10', 'none', stroke(SKUA.flash, 3));
    a += face({ x: 14, y: -3, s: 0.3, mood: o.mood ?? 'happy', gap: 12, blush: false });
  } else {
    a += pshadow(0, 0, 18, 3.5, 0.2);
    a += path('M-6 -10V-2M6 -10V-2', 'none', stroke(SKUA.feet, 3)) + path('M-12 0H0M0 0H12', 'none', stroke(SKUA.feet, 3));
    a += path('M-18 -24L-30 -16L-16 -14Z', darken(c, 0.08), stroke(L, 2.4));
    a += path('M0 -46C14 -46 20 -32 18 -20C16 -8 8 -6 0 -6C-10 -6 -18 -10 -18 -22C-18 -34 -12 -46 0 -46Z', c, stroke(L, 2.6));
    a += ellipse(2, -20, 9, 10, lighten(c, 0.35));
    a += path('M-14 -36C-20 -26 -18 -16 -10 -12C-8 -20 -8 -28 -14 -36Z', darken(c, 0.06), stroke(L, 2.2)) + path('M-15 -18l3 4', 'none', stroke(SKUA.flash, 2.4));
    a += circle(4, -50, 11, c, stroke(L, 2.6));
    a += path('M13 -50Q22 -49 22 -44Q18 -45 13 -45Z', SKUA.beak, stroke(SKUA.beak, 1.4));
    a += face({ x: 4, y: -51, s: 0.4, mood: o.mood ?? 'happy', gap: 12, blush: false });
  }
  return place(a, x, y, s, !!o.flip);
}

/** Scene centres of the birds in skuaFlock(). */
export function skuaPoints(x: number, y: number, o: { count?: number; s?: number; spread?: number; seed?: number; flip?: boolean } = {}): Array<[number, number]> {
  const sp = (o.spread ?? 1) * (o.s ?? 1);
  const dir = o.flip ? -1 : 1;
  const r = rng(o.seed ?? 3);
  return range(Math.max(0, o.count ?? 3)).map((i) => {
    const row = Math.ceil(i / 2);
    const side = i === 0 ? 0 : i % 2 ? -1 : 1;
    return [x - dir * row * 56 * sp + (r() - 0.5) * 10 * sp, y + side * row * 30 * sp + (r() - 0.5) * 8 * sp] as [number, number];
  });
}

/** A loose V of `count` flying skuas led from (x, y), heading right (flip: left). */
export function skuaFlock(x: number, y: number, o: { count?: number; s?: number; spread?: number; seed?: number; flip?: boolean; color?: string } = {}): string {
  return skuaPoints(x, y, o)
    .map(([px, py], i) => skua(px, py, (o.s ?? 1) * (i === 0 ? 1.06 : 1), { flip: o.flip, color: o.color, wingsUp: i % 2 === 0 }))
    .join('');
}

export { P };
