/**
 * Venice Canals — the local cast.
 *
 *  - Gilda — a graceful apricot tabby cat who rows a gondola with a long oar. She wears a simple
 *            blue-and-white striped top and a straw boater hat with a ribbon; options add a scarf,
 *            a carnival mask or a little cape. Poses: stand, wave, hold, cheer and row (both paws
 *            on her long oar).
 *  - Gulls — little lagoon seagulls (perched, flying or bobbing on the water) with a `count`
 *            helper for counting badges.
 *
 * The visiting cast (Waddles, Biscotti, Flora, Tock and Ember) comes from Storybook Castle Town:
 * import them from `../castle-town/characters.ts`. `castMask()` and `castCloak()` dress any of
 * them for the carnival (a mask laid over the face with the eyes showing, a cape behind).
 *
 * Every character is drawn around its ground point (0,0) and placed with `place()`; flying and
 * swimming gulls use their body centre / water line. All faces come from the shared `face()`.
 */
import { P, circle, darken, ellipse, face, g, lighten, n, path, range, rng, shine, stroke } from '../../art/kit.ts';
import type { Mood } from '../../art/kit.ts';
import { VE, carnivalMask, place, tshadow } from './props.ts';
import type { MaskOpts, Pt } from './props.ts';

export type GildaPose = 'stand' | 'wave' | 'hold' | 'cheer' | 'row';

export interface GildaOpts {
  s?: number;
  mood?: Mood;
  /** Pupils: -1 looks left, 1 looks right. */
  look?: number;
  flip?: boolean;
  pose?: GildaPose;
  /** Something held in front (local coords, drawn over the body, under the arms). */
  holding?: string;
  shadow?: boolean;
  /** Straw boater hat (default true). */
  hat?: boolean;
  /** Hat ribbon colour. */
  ribbon?: string;
  /** Knotted neck scarf colour, or false. */
  scarf?: string | false;
  /** Stripe colour of her top. */
  stripes?: string;
  /** Fur colour (apricot by default). */
  fur?: string;
  /** Carnival mask over her eyes, or false. */
  mask?: MaskOpts | false;
  /** Little cape (colour), or false. */
  cape?: string | false;
  /** Tail curled up high, or swishing low. */
  tail?: 'up' | 'low';
  /** Her oar in the 'row' pose (default true). */
  oar?: boolean;
}

const CAT = { fur: '#FFCB98', line: '#C98857', cream: '#FFF4E6', creamLine: '#D9B08A', tabby: '#F2A66A', ear: '#FFB8C8', nose: '#FF8FA8' };

/** Eye line, eye half-gap and face scale of Gilda (local units). */
const G_EYE_Y = -128;
const G_FACE_S = 0.95;
const G_GAP = 16;

/** A stroked limb from the shoulder to a round paw. */
function limb(x0: number, y0: number, x1: number, y1: number, bend: number, fill: string, line: string, paw: string, pawLine: string): string {
  const d = `M${n(x0)} ${n(y0)}Q${n((x0 + x1) / 2 + bend)} ${n((y0 + y1) / 2)} ${n(x1)} ${n(y1)}`;
  return path(d, 'none', stroke(line, 16)) + path(d, 'none', stroke(fill, 9.5)) + circle(x1, y1, 7.5, paw, stroke(pawLine, 3)) + path(`M${n(x1 - 3)} ${n(y1 + 3)}v3M${n(x1 + 1.5)} ${n(y1 + 4)}v3`, 'none', { ...stroke(pawLine, 1.4), opacity: 0.7 });
}

/** Paw end points per pose: [left, right] as [x0, y0, x1, y1, bend]. */
function gildaArms(pose: GildaPose): Array<[number, number, number, number, number]> {
  const sy = -74;
  const sx = 24;
  switch (pose) {
    case 'wave':
      return [
        [-sx, sy, -sx - 10, sy + 30, -4],
        [sx, sy, sx + 30, sy - 44, 12],
      ];
    case 'cheer':
      return [
        [-sx, sy, -sx - 30, sy - 44, -12],
        [sx, sy, sx + 30, sy - 44, 12],
      ];
    case 'hold':
      return [
        [-sx, sy, -12, sy + 22, -8],
        [sx, sy, 12, sy + 22, 8],
      ];
    case 'row':
      return [
        [-sx, sy, 10, -60, 10],
        [sx, sy, 30, -98, 10],
      ];
    default:
      return [
        [-sx, sy, -sx - 8, sy + 30, -4],
        [sx, sy, sx + 8, sy + 30, 4],
      ];
  }
}

/** The long gondolier's oar for the row pose: from above the right paw down past the left paw into the water. */
const OAR_TOP: Pt = [54, -138];
const OAR_END: Pt = [-62, 60];

/**
 * Gilda the gondolier cat. Ground point between her feet; ≈ 190 tall to the hat top and ≈ 110
 * wide at s = 1 (the 'row' pose adds a long oar reaching ≈ 60 below her feet, down to the left).
 */
export function gilda(x: number, y: number, o: GildaOpts = {}): string {
  const s = o.s ?? 1;
  const fur = o.fur ?? CAT.fur;
  const L = o.fur ? darken(fur, 0.36) : CAT.line;
  const pose = o.pose ?? 'stand';
  const stripeC = o.stripes ?? '#7FA8F0';
  const ribbon = o.ribbon ?? '#FF7F9E';
  let a = o.shadow === false ? '' : tshadow(0, 0, 44, 8, 0.2);
  // cape behind everything
  if (o.cape) {
    const c = o.cape;
    a += path('M-24 -86C-44 -60 -54 -28 -50 -8Q0 4 50 -8C54 -28 44 -60 24 -86Z', c, stroke(darken(c, 0.34), 3.4)) + path('M-40 -40Q-42 -24 -40 -12M40 -40Q42 -24 40 -12', 'none', { ...stroke(darken(c, 0.2), 2.4), opacity: 0.6 });
  }
  // tail
  const tail = o.tail === 'low' ? 'M22 -18C48 -12 62 -20 70 -34C74 -42 84 -42 86 -34' : 'M22 -20C52 -22 64 -48 58 -76C54 -94 68 -106 78 -96';
  const tip = o.tail === 'low' ? 'M72 -38C76 -44 84 -42 86 -34' : 'M60 -90C62 -102 72 -104 78 -96';
  a += path(tail, 'none', stroke(L, 16)) + path(tail, 'none', stroke(fur, 9.5)) + path(tip, 'none', stroke(CAT.cream, 9.5));
  a += path(o.tail === 'low' ? 'M40 -16q4 -4 8 -4M52 -20q4 -4 8 -4' : 'M50 -30q5 -1 8 -6M58 -56q5 0 6 -6', 'none', { ...stroke(CAT.tabby, 3), opacity: 0.9 });
  // feet (white socks)
  for (const side of [-1, 1]) a += ellipse(side * 13, -5, 12.5, 7.5, CAT.cream, stroke(CAT.creamLine, 2.8)) + path(`M${side * 13 - 3} -2v-4M${side * 13 + 3} -2v-4`, 'none', { ...stroke(CAT.creamLine, 1.6), opacity: 0.8 });
  // body
  a += path('M-29 -22C-35 -58 -22 -86 0 -86C22 -86 35 -58 29 -22C26 -8 14 -4 0 -4C-14 -4 -26 -8 -29 -22Z', fur, stroke(L, 4));
  // striped top
  const topD = 'M-21 -84Q0 -90 21 -84Q30 -60 29 -34Q0 -26 -29 -34Q-30 -60 -21 -84Z';
  a += path(topD, '#FFFFFF', stroke('#B9AED8', 3));
  let st = '';
  for (const yy of [-74, -62, -50, -40]) {
    const hw = yy < -70 ? 24 : yy < -55 ? 27.5 : 28.5;
    st += `M${n(-hw)} ${yy}Q0 ${yy + 3} ${n(hw)} ${yy}`;
  }
  a += path(st, 'none', stroke(stripeC, 5));
  a += path(topD, 'none', stroke('#B9AED8', 3));
  a += path('M-9 -86Q0 -78 9 -86', '#FFFFFF', stroke('#B9AED8', 2.4));
  a += shine(-20, -62, 3.6, 9, 10, 0.5);
  if (o.scarf) {
    const c = o.scarf;
    const cl = darken(c, 0.32);
    a += path('M8 -82L12 -58L24 -62L17 -84Z', c, stroke(cl, 2.8)) + path('M-24 -90Q0 -78 24 -90L25 -82Q0 -68 -25 -82Z', c, stroke(cl, 2.8)) + path('M-12 -84V-77M0 -82V-75M12 -84V-77', 'none', stroke(lighten(c, 0.5), 3));
  }
  // the oar (row pose) goes behind the paws
  if (pose === 'row' && o.oar !== false) {
    const [tx, ty] = OAR_TOP;
    const [bx, by] = OAR_END;
    const ang = (Math.atan2(by - ty, bx - tx) * 180) / Math.PI;
    a += path(`M${tx} ${ty}L${bx} ${by}`, 'none', stroke(VE.woodLine, 8.5)) + path(`M${tx} ${ty}L${bx} ${by}`, 'none', stroke(VE.wood, 4.5));
    a += g(path('M-6 0C-8 10 -6 30 0 38C6 30 8 10 6 0Z', VE.wood, stroke(VE.woodLine, 2.6)) + path('M0 4V30', 'none', { ...stroke(VE.woodLine, 1.6), opacity: 0.5 }), { transform: `translate(${n(bx)} ${n(by)}) rotate(${n(ang - 90)})` });
    a += circle(tx, ty, 4.5, VE.wood, stroke(VE.woodLine, 2.2));
  }
  if (o.holding) a += o.holding;
  for (const [x0, y0, x1, y1, b] of gildaArms(pose)) a += limb(x0, y0, x1, y1, b, fur, L, CAT.cream, CAT.creamLine);
  // ears
  for (const side of [-1, 1]) {
    a += path(`M${side * 38} -140L${side * 36} -178Q${side * 34} -182 ${side * 30} -178L${side * 10} -160Z`, fur, stroke(L, 3.6));
    a += path(`M${side * 32} -146L${side * 32} -170L${side * 18} -158Z`, CAT.ear, { opacity: 0.9 });
  }
  // head with cheek tufts
  a += path('M-40 -124C-42 -150 -22 -166 0 -166C22 -166 42 -150 40 -124C46 -118 46 -112 40 -110C44 -104 40 -98 34 -98C24 -88 12 -86 0 -86C-12 -86 -24 -88 -34 -98C-40 -98 -44 -104 -40 -110C-46 -112 -46 -118 -40 -124Z', fur, stroke(L, 4));
  a += path('M-8 -152L-4 -142M0 -156V-145M8 -152L4 -142', 'none', stroke(CAT.tabby, 3.2));
  a += path('M-38 -132L-28 -130M-38 -122L-30 -122M38 -132L28 -130M38 -122L30 -122', 'none', { ...stroke(CAT.tabby, 2.6), opacity: 0.8 });
  a += ellipse(0, -106, 18, 12, CAT.cream, { opacity: 0.95 });
  a += shine(-24, -146, 9, 5, -30, 0.5);
  // face
  const mood = o.mood ?? 'happy';
  a += face({ x: 0, y: G_EYE_Y, s: G_FACE_S, mood, look: o.look, gap: G_GAP, blush: '#FF9FB4' });
  if (mood !== 'love') {
    const lx = -G_GAP * G_FACE_S;
    const rx = G_GAP * G_FACE_S;
    a += path(`M${n(lx - 5.4)} ${G_EYE_Y - 2}l-4.4 -2.6M${n(rx + 5.4)} ${G_EYE_Y - 2}l4.4 -2.6`, 'none', stroke(P.ink, 1.9));
  }
  a += path(`M-4.5 ${G_EYE_Y + 5}H4.5Q4 ${G_EYE_Y + 9} 0 ${G_EYE_Y + 10.5}Q-4 ${G_EYE_Y + 9} -4.5 ${G_EYE_Y + 5}Z`, CAT.nose, stroke(darken(CAT.nose, 0.3), 1.6));
  a += path(`M-22 ${G_EYE_Y + 10}L-46 ${G_EYE_Y + 6}M-22 ${G_EYE_Y + 15}L-46 ${G_EYE_Y + 17}M22 ${G_EYE_Y + 10}L46 ${G_EYE_Y + 6}M22 ${G_EYE_Y + 15}L46 ${G_EYE_Y + 17}`, 'none', { ...stroke(L, 1.8), opacity: 0.75 });
  if (o.mask) a += carnivalMask(0, G_EYE_Y, G_FACE_S, { gap: G_GAP * G_FACE_S, ...o.mask });
  // straw boater
  if (o.hat !== false) {
    const straw = '#FFE3A0';
    const sl = '#C99A4E';
    const rl = darken(ribbon, 0.32);
    let h = ellipse(0, 0, 44, 9, straw, stroke(sl, 3));
    h += path('M-25 1V-20Q-25 -25 -20 -25H20Q25 -25 25 -20V1Q0 6 -25 1Z', straw, stroke(sl, 3));
    h += ellipse(0, -24, 22, 4, lighten(straw, 0.3), stroke(sl, 2));
    h += path('M-25 -8Q0 -4 25 -8V0Q0 4 -25 0Z', ribbon, stroke(rl, 2.4));
    h += path('M20 -4L30 12L34 4ZM22 -4L38 6L36 -2Z', ribbon, stroke(rl, 2));
    h += path('M-36 4Q0 12 36 4', 'none', { ...stroke(sl, 1.6), opacity: 0.5 }) + path('M-18 -18Q-14 -20 -8 -20', 'none', { ...stroke('#FFFFFF', 2.4), opacity: 0.7 });
    a += g(h, { transform: 'translate(-2 -162) rotate(-7)' });
  }
  return place(a, x, y, s, !!o.flip);
}

/** Scene centre of Gilda's face (eye line) for hit areas. */
export const gildaFace = (x: number, y: number, s: number): Pt => [x, y + G_EYE_Y * s];

/** Scene centre of Gilda's hat. */
export const gildaHat = (x: number, y: number, s: number, flip = false): Pt => [x + (flip ? 2 : -2) * s, y - 172 * s];

/* ------------------------------------------------------------------ carnival dress-up for the visiting cast */

export type CastName = 'waddles' | 'biscotti' | 'flora' | 'tock' | 'ember';

/** Eye line (local y), half-gap between the eyes and face scale of each visitor. */
const CAST_EYES: Record<CastName, [number, number, number]> = {
  waddles: [-116, 14.25, 0.95],
  biscotti: [-108, 11.44, 0.88],
  flora: [-86, 9.6, 0.8],
  tock: [-92, 16, 1],
  ember: [-112, 13.8, 0.92],
};

/** A carnival mask laid over a visitor's eyes (the eyes still show). Same (x, y, s, flip) as the character. */
export function castMask(who: CastName, x: number, y: number, s: number, o: MaskOpts & { flip?: boolean } = {}): string {
  const [ey, gap, fs] = CAST_EYES[who];
  return place(carnivalMask(0, ey, fs, { gap, ...o, flip: false }), x, y, s, !!o.flip);
}

/** Scene centre of a visitor's eyes (for hit areas). */
export const castEyes = (who: CastName, x: number, y: number, s: number): Pt => [x, y + CAST_EYES[who][0] * s];

/** Shoulder line and half-widths for a cape behind each visitor: [neck y, neck half-width, hem half-width]. */
const CAST_CAPE: Record<CastName, [number, number, number]> = {
  waddles: [-84, 30, 52],
  biscotti: [-80, 24, 48],
  flora: [-70, 26, 52],
  tock: [-70, 34, 58],
  ember: [-84, 28, 50],
};

/** A swishy carnival cape to draw BEHIND a visitor (same x, y, s, flip), with a contrasting lining. */
export function castCloak(who: CastName, x: number, y: number, s: number, o: { color?: string; lining?: string; flip?: boolean } = {}): string {
  const [ny, nw, hw] = CAST_CAPE[who];
  const c = o.color ?? VE.carnival[3];
  const li = o.lining ?? VE.gold;
  const cl = darken(c, 0.34);
  let a = path(`M${-nw} ${ny}C${-hw - 6} ${ny + 30} ${-hw - 10} -30 ${-hw} -4Q0 6 ${hw} -4C${hw + 10} -30 ${hw + 6} ${ny + 30} ${nw} ${ny}Z`, c, stroke(cl, 3.4));
  a += path(`M${-hw + 2} -6Q${-hw + 8} -2 ${-hw + 16} -1L${-hw + 6} ${ny + 34}Z`, li, stroke(cl, 2.2));
  a += path(`M${-hw * 0.7} -30Q${-hw * 0.72} -18 ${-hw * 0.7} -8M${hw * 0.7} -30Q${hw * 0.72} -18 ${hw * 0.7} -8`, 'none', { ...stroke(darken(c, 0.2), 2.4), opacity: 0.6 });
  return place(a, x, y, s, !!o.flip);
}

/* ------------------------------------------------------------------ gulls */

export interface GullOpts {
  /** Wing/back colour. */
  wing?: string;
  flip?: boolean;
  /** Perched (feet at y), flying (body centre at y) or bobbing on the water (water line at y). */
  pose?: 'stand' | 'fly' | 'swim';
  mood?: Mood;
  /** Wing tip colour. */
  tip?: string;
}

/** A round little seagull facing right. ≈ 54 wide × 44 tall at s = 1. */
export function gull(x: number, y: number, s: number, o: GullOpts = {}): string {
  const wing = o.wing ?? '#C9CBEA';
  const L = '#8A88BA';
  const pose = o.pose ?? 'stand';
  const tip = o.tip ?? '#6E6BA6';
  let a = '';
  const dy = pose === 'fly' ? 20 : pose === 'swim' ? 10 : 0;
  if (pose === 'stand') a += tshadow(0, 0, 16, 3, 0.18) + path('M-5 -8V0M4 -8V0', 'none', stroke('#FFAE5C', 2.6)) + path('M-9 0H-1M0 0H8', 'none', stroke('#FFAE5C', 2.6));
  if (pose === 'fly') a += path(`M-4 ${-20 + dy}C-14 ${-36 + dy} -30 ${-40 + dy} -40 ${-34 + dy}C-30 ${-30 + dy} -20 ${-24 + dy} -10 ${-16 + dy}Z`, wing, stroke(L, 2.4)) + path(`M-40 ${-34 + dy}L-33 ${-31 + dy}`, 'none', stroke(tip, 3.4));
  // tail + body
  a += path(`M-18 ${-16 + dy}L-32 ${-20 + dy}L-28 ${-10 + dy}L-16 ${-8 + dy}Z`, '#FFFFFF', stroke(L, 2.2)) + path(`M-30 ${-19 + dy}L-28 ${-11 + dy}`, 'none', stroke(tip, 3));
  a += path(`M-22 ${-14 + dy}C-22 ${-26 + dy} -10 ${-32 + dy} 2 ${-30 + dy}C16 ${-28 + dy} 22 ${-20 + dy} 20 ${-12 + dy}C18 ${-4 + dy} 8 ${-2 + dy} -4 ${-2 + dy}C-14 ${-2 + dy} -22 ${-6 + dy} -22 ${-14 + dy}Z`, '#FFFFFF', stroke(L, 2.6));
  if (pose === 'fly') a += path(`M2 ${-22 + dy}C6 ${-40 + dy} 22 ${-50 + dy} 34 ${-46 + dy}C26 ${-38 + dy} 20 ${-28 + dy} 12 ${-18 + dy}Z`, wing, stroke(L, 2.4)) + path(`M34 ${-46 + dy}L27 ${-42 + dy}`, 'none', stroke(tip, 3.4));
  else a += path(`M-16 ${-20 + dy}C-10 ${-26 + dy} 4 ${-26 + dy} 10 ${-16 + dy}C4 ${-10 + dy} -8 ${-10 + dy} -16 ${-20 + dy}Z`, wing, stroke(L, 2.2)) + path(`M-16 ${-20 + dy}L-10 ${-16 + dy}`, 'none', stroke(tip, 3));
  // head
  a += circle(12, -34 + dy, 11, '#FFFFFF', stroke(L, 2.4));
  a += path(`M21 ${-36 + dy}L33 ${-33 + dy}L21 ${-29 + dy}Z`, '#FFC35C', stroke('#D9953A', 1.6));
  a += face({ x: 12, y: -37 + dy, s: 0.36, mood: o.mood ?? 'happy', gap: 9 });
  a += shine(7, -40 + dy, 2.6, 1.6, -30, 0.6);
  if (pose === 'swim') a += path('M-30 12Q-20 8 -10 12T10 12T30 12', 'none', { ...stroke('#FFFFFF', 2.6), opacity: 0.85 });
  return place(a, x, y, s, !!o.flip);
}

/** Scene points (body centres) of a gull flock led from (x, y). Flying flocks spread up and back. */
export function gullPoints(x: number, y: number, count: number, o: { s?: number; gap?: number; flip?: boolean; pose?: 'stand' | 'fly' | 'swim'; seed?: number } = {}): Pt[] {
  const s = o.s ?? 1;
  const gap = (o.gap ?? 56) * s;
  const dir = o.flip ? 1 : -1;
  const r = rng(o.seed ?? 2);
  const fly = o.pose === 'fly';
  return range(count).map((i) => [x + dir * i * gap + (r() - 0.5) * 8 * s, y - (fly ? 0 : 18 * s) + (fly ? (i % 2 ? -18 : 10) * s : 0)]);
}

/** A little group of `count` gulls led from (x, y). */
export function gullFlock(x: number, y: number, count: number, o: { s?: number; gap?: number; flip?: boolean; pose?: 'stand' | 'fly' | 'swim'; seed?: number; mood?: Mood } = {}): string {
  const s = o.s ?? 1;
  const fly = o.pose === 'fly';
  return gullPoints(x, y, count, o)
    .map(([px, py], i) => gull(px, py + (fly ? 0 : 18 * s), s * (i === 0 ? 1 : 0.94), { flip: o.flip, pose: o.pose, mood: o.mood }))
    .join('');
}
