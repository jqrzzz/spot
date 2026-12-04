/**
 * Sydney Harbour — the local cast.
 *
 *  - Hopper — a kangaroo joey with big ears, a strong tail and a little pouch pocket. Options: a
 *             sun hat, sunglasses pushed up or worn down, a neck bandana, something peeking out of
 *             the pouch and something held in the paws.
 * Plus a background crowd with a `count` option: pelicans (standing or floating), with a
 * `pelicanPoints()` helper for counting badges, and a laughing kookaburra.
 *
 * The visiting reef friends (Shelby, Inky, Coral, Pinch, Marina and Splash) come from
 * `../coral-cove/characters.ts`.
 *
 * Every character is drawn around a local anchor and placed with `place()`: Hopper and the
 * birds use their ground point (0, 0). Faces come from the shared `face()`.
 */
import { P, circle, darken, ellipse, face, g, lighten, n, path, range, rect, rng, shine, stroke } from '../../art/kit.ts';
import type { Mood } from '../../art/kit.ts';
import { place, sshadow } from './props.ts';

export type Pose = 'stand' | 'wave' | 'hold' | 'cheer' | 'hop';
export type Shades = 'up' | 'down' | false;
export type PouchItem = 'shell' | 'flower' | 'star' | false;

export interface HopperOpts {
  s?: number;
  mood?: Mood;
  /** Pupils: -1 looks left, 1 looks right. */
  look?: number;
  flip?: boolean;
  pose?: Pose;
  /** Something held in the paws (local coords, drawn over the body, under the arms). */
  holding?: string;
  shadow?: boolean;
  /** Sun hat colour, or false for none. */
  hat?: string | false;
  hatBand?: string;
  /** Sunglasses pushed up on the head, worn down over the eyes, or none. */
  shades?: Shades;
  shadeColor?: string;
  /** Neck bandana colour, or none. */
  bandana?: string | false;
  /** Something peeking out of the pouch pocket. */
  pouch?: PouchItem;
  fur?: string;
}

const ROO = { fur: '#F4C9A2', belly: '#FFF2DF', ear: '#FFB7C2', nose: '#7B4E62' };

/** Where Hopper's paws are for each pose (local coords at s = 1), e.g. to place a held item. */
export const HOPPER_PAWS: Record<Pose, [[number, number], [number, number]]> = {
  stand: [
    [-16, -72],
    [16, -72],
  ],
  wave: [
    [-16, -72],
    [52, -134],
  ],
  cheer: [
    [-52, -134],
    [52, -134],
  ],
  hold: [
    [-14, -66],
    [14, -66],
  ],
  hop: [
    [-16, -76],
    [16, -76],
  ],
};

/** A tube limb with a round paw. */
function limb(d: string, fill: string, line: string, w = 15): string {
  return path(d, 'none', stroke(line, w)) + path(d, 'none', stroke(fill, w - 6.5));
}

/** Sunglasses centred on (0, y): two soft lenses and a bridge. */
function sunglasses(y: number, k: number, frame: string, gap = 15): string {
  const fl = darken(frame, 0.34);
  let a = '';
  for (const sx of [-1, 1]) {
    const cx = sx * gap * k;
    a += rect(cx - 11 * k, y - 8.5 * k, 22 * k, 17 * k, 7.5 * k, '#6E5B8C', stroke(frame, 3.6 * k));
    a += rect(cx - 11 * k, y - 8.5 * k, 22 * k, 17 * k, 7.5 * k, 'none', { ...stroke(fl, 1.6), opacity: 0.6 });
    a += path(`M${n(cx - 6 * k)} ${n(y - 3 * k)}L${n(cx - 1 * k)} ${n(y - 6 * k)}`, 'none', { ...stroke('#FFFFFF', 2.6 * k), opacity: 0.85 });
  }
  a += path(`M${n(-gap * k + 11 * k)} ${n(y - 2 * k)}Q0 ${n(y - 7 * k)} ${n(gap * k - 11 * k)} ${n(y - 2 * k)}`, 'none', stroke(frame, 3.2 * k));
  return a;
}

/** A little bucket sun hat sitting on a head whose top is at y (local), half-width hw. */
function bucketHat(y: number, hw: number, color: string, band: string): string {
  const ln = darken(color, 0.34);
  return (
    path(`M${n(-hw * 1.55)} ${n(y + 8)}Q0 ${n(y - 8)} ${n(hw * 1.55)} ${n(y + 8)}Q${n(hw * 1.2)} ${n(y + 20)} 0 ${n(y + 20)}Q${n(-hw * 1.2)} ${n(y + 20)} ${n(-hw * 1.55)} ${n(y + 8)}Z`, color, stroke(ln, 3.4)) +
    path(`M${n(-hw * 0.92)} ${n(y + 6)}C${n(-hw * 1.02)} ${n(y - hw * 1.3)} ${n(hw * 1.02)} ${n(y - hw * 1.3)} ${n(hw * 0.92)} ${n(y + 6)}Z`, color, stroke(ln, 3.4)) +
    path(`M${n(-hw * 0.94)} ${n(y - 3)}Q0 ${n(y + 5)} ${n(hw * 0.94)} ${n(y - 3)}`, 'none', stroke(band, 7)) +
    path(`M${n(-hw * 1.2)} ${n(y + 12)}Q0 ${n(y + 2)} ${n(hw * 1.2)} ${n(y + 12)}`, 'none', { ...stroke(lighten(color, 0.4), 2.6), opacity: 0.8 }) +
    path(`M${n(-hw * 0.56)} ${n(y - hw * 0.62)}Q${n(-hw * 0.24)} ${n(y - hw * 0.86)} ${n(hw * 0.12)} ${n(y - hw * 0.84)}`, 'none', { ...stroke('#FFFFFF', 3.4), opacity: 0.6 })
  );
}

/** One big kangaroo ear rising from (x, y), tilted by `rot`. */
function ear(x: number, y: number, rot: number, fur: string, line: string): string {
  const a =
    path('M-12 2C-16 -26 -9 -52 0 -60C9 -52 16 -26 12 2Z', fur, stroke(line, 3.6)) +
    path('M-6 -4C-8 -24 -4 -42 0 -48C4 -42 8 -24 6 -4Z', ROO.ear) +
    path('M-7 -14C-8 -28 -5 -40 -2 -46', 'none', { ...stroke('#FFFFFF', 2.4), opacity: 0.5 });
  return g(a, { transform: `translate(${n(x)} ${n(y)}) rotate(${n(rot)})` });
}

/** Something peeking out of the pouch (local, centred on the pouch opening at y = -52). */
function pouchItem(kind: Exclude<PouchItem, false>): string {
  if (kind === 'flower') {
    let a = '';
    for (let i = 0; i < 5; i++) {
      const ang = (-90 + i * 72) * (Math.PI / 180);
      a += circle(Math.cos(ang) * 6.5, -60 + Math.sin(ang) * 6.5, 5.2, '#FFB8D6', stroke('#E07FA6', 1.8));
    }
    return path('M0 -52V-44', 'none', stroke('#5FA77A', 3)) + a + circle(0, -60, 3.8, '#FFE38A', stroke('#E2B048', 1.6));
  }
  if (kind === 'star') return path('M0 -72L4 -62L14 -61L6 -54L9 -44L0 -50L-9 -44L-6 -54L-14 -61L-4 -62Z', '#FFE38A', stroke('#E2A23A', 2.4));
  // scallop shell
  return path('M-12 -48C-14 -60 -8 -68 0 -68C8 -68 14 -60 12 -48Z', '#FFC6A6', stroke('#E08F6E', 2.4)) + path('M0 -48V-66M-6 -48L-8 -62M6 -48L8 -62', 'none', { ...stroke('#E08F6E', 1.8), opacity: 0.7 });
}

/**
 * Hopper the kangaroo joey (the local mascot). ≈ 230 tall with ears × 130 wide with tail at s = 1;
 * ground point between the feet. Faces the viewer; the tail sweeps out to the right (flip turns it).
 */
export function hopper(x: number, y: number, o: HopperOpts = {}): string {
  const s = o.s ?? 1;
  const fur = o.fur ?? ROO.fur;
  const L = darken(fur, 0.42);
  const bl = darken(ROO.belly, 0.2);
  const pose = o.pose ?? 'stand';
  const lift = pose === 'hop' ? 22 : 0;
  let a = o.shadow === false ? '' : sshadow(6, 0, lift ? 48 : 60, lift ? 7 : 9, 0.22);
  if (lift) a += path('M-40 -4q-8 -8 -4 -18M44 -6q8 -8 4 -18M-14 6h-16M30 6h16', 'none', { ...stroke('#FFFFFF', 3.4), opacity: 0.9 });
  let b = '';
  // tail sweeping out behind to the right
  const tail = lift ? 'M16 -46C42 -46 70 -40 96 -54C102 -56 106 -50 102 -44C76 -22 42 -24 12 -26Z' : 'M14 -48C40 -38 66 -16 96 -14C103 -13 104 -5 98 -3C66 2 36 -8 8 -22Z';
  b += path(tail, fur, stroke(L, 3.8)) + path(lift ? 'M30 -38Q60 -36 92 -48' : 'M28 -32Q58 -14 92 -9', 'none', { ...stroke(lighten(fur, 0.35), 4), opacity: 0.8 });
  // ears behind the head (unless a hat is on: then they poke through it, drawn later)
  if (!o.hat) b += ear(-18, -172, -14, fur, L) + ear(18, -172, 14, fur, L);
  // body with strong haunches
  b += path('M0 -118C-24 -118 -36 -100 -40 -78C-46 -52 -52 -24 -32 -12C-18 -5 18 -5 32 -12C52 -24 46 -52 40 -78C36 -100 24 -118 0 -118Z', fur, stroke(L, 4));
  b += path('M-44 -50Q-30 -42 -28 -14M44 -50Q30 -42 28 -14', 'none', { ...stroke(L, 3), opacity: 0.55 });
  b += ellipse(0, -60, 24, 38, ROO.belly);
  b += shine(-28, -92, 6, 10, 20, 0.45);
  // pouch pocket (and whatever peeks out of it)
  if (o.pouch) b += pouchItem(o.pouch);
  b += path('M-20 -50Q0 -42 20 -50Q20 -24 0 -22Q-20 -24 -20 -50Z', lighten(fur, 0.62), stroke(bl, 2.6));
  b += path('M-20 -50Q0 -42 20 -50', 'none', stroke(darken(fur, 0.2), 3.2));
  // big feet
  for (const sx of [-1, 1]) {
    b += g(ellipse(0, 0, 24, 9.5, fur, stroke(L, 3.6)) + path('M14 -4v6M19 -3v5', 'none', { ...stroke(L, 2), opacity: 0.7 }), { transform: `translate(${sx * 22} -7) rotate(${sx * 6}) scale(${sx} 1)` });
  }
  if (o.holding) b += o.holding;
  // arms
  const [lp, rp] = HOPPER_PAWS[pose];
  const shoulderY = -98;
  const arm = (sx: number, [px, py]: [number, number]): string => {
    const up = py < -110;
    const d = up ? `M${sx * 24} ${shoulderY}Q${sx * 44} ${shoulderY - 6} ${px} ${py + 8}` : `M${sx * 24} ${shoulderY}Q${sx * 30} ${(shoulderY + py) / 2 + 6} ${px} ${py}`;
    return limb(d, fur, L, 14) + circle(px, py + (up ? 4 : 0), 7.5, fur, stroke(L, 3)) + path(`M${px - 3} ${py + (up ? 0 : 4)}v4M${px + 2} ${py + (up ? 0 : 4)}v4`, 'none', { ...stroke(L, 1.8), opacity: 0.6 });
  };
  b += arm(-1, lp) + arm(1, rp);
  // bandana
  if (o.bandana) {
    const bd = o.bandana;
    b += path('M-26 -116Q0 -104 26 -116L0 -92Z', bd, stroke(darken(bd, 0.34), 3)) + circle(-8, -108, 2.6, '#FFFFFF', { opacity: 0.85 }) + circle(8, -108, 2.6, '#FFFFFF', { opacity: 0.85 }) + circle(0, -99, 2.4, '#FFFFFF', { opacity: 0.85 });
  }
  // head
  const head = 'M0 -184C-25 -184 -40 -167 -40 -148C-40 -127 -23 -114 0 -114C23 -114 40 -127 40 -148C40 -167 25 -184 0 -184Z';
  b += path(head, fur, stroke(L, 4));
  b += path('M-6 -182Q-6 -194 1 -188Q5 -196 10 -183', 'none', stroke(L, 7)) + path('M-6 -182Q-6 -194 1 -188Q5 -196 10 -183', 'none', stroke(fur, 3.4));
  b += path(head, 'none', stroke(L, 4));
  b += shine(-20, -170, 9, 5, -30, 0.5);
  b += ellipse(0, -132, 18, 12.5, ROO.belly);
  b += face({ x: 0, y: -151, s: 0.95, mood: o.mood ?? 'happy', look: o.look, gap: 15 });
  b += ellipse(0, -144, 5, 3.4, ROO.nose) + circle(-1.6, -145.2, 1.2, '#FFFFFF', { opacity: 0.8 });
  if (o.shades === 'down') b += sunglasses(-152, 1, o.shadeColor ?? '#FF7F9E');
  if (o.hat) {
    b += bucketHat(-180, 30, o.hat, o.hatBand ?? '#FFFFFF');
    b += ear(-16, -186, -16, fur, L) + ear(16, -186, 16, fur, L);
  }
  if (o.shades === 'up') b += sunglasses(o.hat ? -170 : -176, 0.86, o.shadeColor ?? '#FF7F9E', 16);
  a += lift ? g(b, { transform: `translate(0 ${-lift})` }) : b;
  return place(a, x, y, s, o.flip);
}

/* ------------------------------------------------------------------ pelicans */

const PEL = { body: '#FFFFFF', line: '#9C98C8', wing: '#D9D6EE', tip: '#7C77A8', bill: '#FFC7A0', billLine: '#D58F6A', pouch: '#FFE2B8', feet: '#FFB79A' };

export interface PelicanOpts {
  flip?: boolean;
  /** 'stand' on a post or the sand, 'float' on the water (anchor at the waterline). */
  pose?: 'stand' | 'float';
  /** A little fish tail poking out of the bill pouch. */
  fish?: string | false;
  sleepy?: boolean;
}

/** One pelican, facing right. ≈ 90 wide × 82 tall at s = 1; anchor at the feet (or waterline). */
export function pelican(x: number, y: number, s: number, o: PelicanOpts = {}): string {
  const float = o.pose === 'float';
  let a = '';
  if (!float) {
    a += sshadow(0, 0, 26, 4.5, 0.18);
    a += path('M-6 -16V-2M6 -16V-2', 'none', stroke(PEL.feet, 4));
    a += path('M-14 0L-6 -4L2 0ZM-2 0L6 -4L14 0Z', PEL.feet, stroke(darken(PEL.feet, 0.3), 1.8));
  }
  const dy = float ? 14 : 0;
  let b = '';
  // tail and body
  b += path('M-30 -30L-44 -24L-30 -18Z', PEL.wing, stroke(PEL.line, 2.4));
  b += path('M-32 -26C-34 -46 -16 -56 4 -54C22 -52 30 -38 26 -24C22 -12 -24 -10 -32 -26Z', PEL.body, stroke(PEL.line, 3));
  // folded wing with dark tips
  b += path('M-34 -28C-30 -44 -6 -48 14 -38C4 -30 -12 -22 -34 -28Z', PEL.wing, stroke(PEL.line, 2.6));
  b += path('M-36 -30Q-26 -32 -18 -28Q-26 -26 -36 -30Z', PEL.tip, stroke(darken(PEL.tip, 0.3), 1.6));
  b += shine(-8, -48, 8, 3.4, -10, 0.6);
  // neck and head
  b += path('M14 -46Q24 -60 16 -72', 'none', stroke(PEL.line, 15)) + path('M14 -46Q24 -60 16 -72', 'none', stroke(PEL.body, 9.4));
  b += circle(16, -76, 11, PEL.body, stroke(PEL.line, 3));
  b += path('M8 -86Q14 -92 22 -86', 'none', { ...stroke('#FFE9B8', 4), opacity: 0.9 });
  // the big bill and pouch
  b += path('M20 -74Q40 -56 66 -64Q60 -70 24 -70Z', PEL.pouch, stroke(PEL.billLine, 2.4));
  b += path('M22 -80Q46 -78 70 -68Q72 -64 66 -64Q44 -70 22 -72Z', PEL.bill, stroke(PEL.billLine, 2.6));
  if (o.fish) b += path('M48 -62L54 -50L60 -56Z', o.fish, stroke(darken(o.fish, 0.32), 1.8));
  // eye
  if (o.sleepy) b += path('M11 -79q4 3 8 0', 'none', stroke(P.ink, 2.2));
  else b += circle(15, -79, 3.4, '#FFE38A') + circle(15.4, -79, 2.1, P.ink) + circle(14.6, -80, 0.8, '#FFFFFF');
  if (float) {
    a += g(b, { transform: `translate(0 ${dy})` });
    a += path('M-46 0Q-23 -6 0 0T46 0', 'none', { ...stroke('#FFFFFF', 3.4), opacity: 0.9 });
  } else a += b;
  return place(a, x, y, s, !!o.flip);
}

export interface PelicanCrowdOpts {
  count?: number;
  s?: number;
  /** Horizontal spacing multiplier. */
  spread?: number;
  seed?: number;
  pose?: 'stand' | 'float';
  /** Every other pelican faces left. */
  mixed?: boolean;
  flip?: boolean;
}

/** Scene anchor points of the pelicans in pelicanRow() (left to right). */
export function pelicanPoints(x: number, y: number, o: PelicanCrowdOpts = {}): Array<[number, number]> {
  const count = Math.max(0, o.count ?? 3);
  const s = o.s ?? 1;
  const sp = (o.spread ?? 1) * 70 * s;
  const r = rng(o.seed ?? 5);
  return range(count).map((i) => [x + i * sp + (r() - 0.5) * 10 * s, y + (r() - 0.5) * 6 * s] as [number, number]);
}

/** Centre points of each pelican's body (for count badges). */
export const pelicanBodyPoints = (x: number, y: number, o: PelicanCrowdOpts = {}): Array<[number, number]> =>
  pelicanPoints(x, y, o).map(([px, py]) => [px, py - (o.pose === 'float' ? 20 : 40) * (o.s ?? 1)] as [number, number]);

/** A row of pelicans starting at (x, y), spaced to the right. */
export function pelicanRow(x: number, y: number, o: PelicanCrowdOpts = {}): string {
  return pelicanPoints(x, y, o)
    .map(([px, py], i) => pelican(px, py, (o.s ?? 1) * (i % 2 ? 0.94 : 1), { pose: o.pose, flip: o.mixed ? i % 2 === 1 : o.flip, fish: i === 1 ? '#9FD3FF' : false }))
    .join('');
}

/* ------------------------------------------------------------------ kookaburra */

const KOOK = { body: '#FFF6EA', line: '#A0806E', wing: '#C49A7A', wingLine: '#86604C', blue: '#9FD3FF', cap: '#B9917A', beak: '#6E5B6E', beakLow: '#EFE2CC' };

/** A laughing kookaburra perched on a branch at (x, y), facing right. ≈ 70 tall at s = 1. */
export function kookaburra(x: number, y: number, s: number, o: { flip?: boolean; laugh?: boolean; sleepy?: boolean } = {}): string {
  let a = '';
  // tail
  a += path('M-8 -20L-26 14L-14 18L2 -14Z', KOOK.wing, stroke(KOOK.wingLine, 2.6)) + path('M-14 -6l8 3M-18 2l8 3M-22 10l8 3', 'none', { ...stroke('#EAD3BC', 2.4) });
  // body
  a += ellipse(0, -28, 19, 23, KOOK.body, stroke(KOOK.line, 3));
  a += path('M-18 -34C-12 -52 12 -50 16 -32C10 -18 -8 -14 -18 -34Z', KOOK.wing, stroke(KOOK.wingLine, 2.6));
  a += ellipse(4, -40, 7, 4.4, KOOK.blue, stroke('#5E9FE0', 1.6));
  a += path('M-12 -30l6 4M-8 -24l6 4', 'none', { ...stroke('#EAD3BC', 2) });
  // feet on the branch
  a += path('M-6 -6v6M6 -6v6', 'none', stroke('#9C96B8', 3.4));
  // head
  a += circle(4, -58, 17, KOOK.body, stroke(KOOK.line, 3));
  a += path('M-12 -62C-10 -74 12 -78 20 -64Q8 -68 -12 -62Z', KOOK.cap, { opacity: 0.85 });
  a += path('M-6 -58Q6 -62 16 -56', 'none', stroke(KOOK.cap, 4));
  if (o.sleepy) a += path('M6 -61q4 3 8 0', 'none', stroke(P.ink, 2.2));
  else a += circle(10, -60, 3.4, P.ink) + circle(11, -61.2, 1.2, '#FFFFFF');
  a += ellipse(4, -50, 4, 2.4, P.blush, { opacity: 0.5 });
  // beak: open when laughing
  if (o.laugh) {
    a += path('M18 -62L42 -66L22 -56Z', KOOK.beak, stroke(darken(KOOK.beak, 0.3), 2));
    a += path('M19 -54L38 -44L18 -50Z', KOOK.beakLow, stroke(KOOK.line, 2));
    a += path('M22 -55L34 -48', 'none', stroke(P.tongue, 2.4));
  } else a += path('M18 -62L42 -58L18 -52Z', KOOK.beak, stroke(darken(KOOK.beak, 0.3), 2)) + path('M18 -56L40 -58', 'none', stroke(KOOK.beakLow, 2.4));
  a += shine(-2, -68, 5, 3, -30, 0.6);
  return place(a, x, y, s, !!o.flip);
}

/** A twisty branch for perching birds, from (x0, y0) to (x1, y1). */
export function perchBranch(x0: number, y0: number, x1: number, y1: number, o: { color?: string; leaves?: string } = {}): string {
  const c = o.color ?? '#D9B8A8';
  const ln = darken(c, 0.4);
  const d = `M${n(x0)} ${n(y0)}Q${n((x0 + x1) / 2)} ${n((y0 + y1) / 2 + 10)} ${n(x1)} ${n(y1)}`;
  let s = path(d, 'none', stroke(ln, 11)) + path(d, 'none', stroke(c, 6));
  if (o.leaves) {
    const lf = o.leaves;
    for (const t of [0.2, 0.75]) {
      const lx = x0 + (x1 - x0) * t;
      const ly = y0 + (y1 - y0) * t + 6;
      s += ellipse(lx, ly + 10, 6, 14, lf, { ...stroke(darken(lf, 0.34), 2.2), transform: `rotate(${t < 0.5 ? 20 : -20} ${n(lx)} ${n(ly + 10)})` });
    }
  }
  return s;
}

export { P };
