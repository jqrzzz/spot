/**
 * Iceland’s Northern Lights — the local cast.
 *
 *  - Lundi — a chubby Atlantic puffin, the world's new mascot: a dark back and cap, a white face
 *            and tummy, a big striped beak and bright orange feet. Options for the beak stripe
 *            colours, a knitted scarf, a bobble hat, little fish held crosswise in the beak (the
 *            way puffins carry them home) and a big fish to hold.
 *  - Puffins — small background puffins (with a `count` row helper and its `…Points()` for
 *            counting badges) for the cliffs.
 *
 * The visiting cast (Waddles, Biscotti, Flora, Tock and Ember) comes from Storybook Castle Town:
 * import them from `../castle-town/characters.ts`; `visitorHat()` in props gives them woolly hats.
 *
 * Every character is drawn around its ground point (0,0) and placed with `place()`; Lundi's 'fly'
 * pose uses the body centre instead. All faces come from the shared `face()`.
 */
import { P, darken, ellipse, face, g, lighten, n, path, range, rng, shine, stroke } from '../../art/kit.ts';
import type { Mood } from '../../art/kit.ts';
import type { Point } from '../../core/types.ts';
import { IC, ishadow, knitScarf, place, woolHat } from './props.ts';
import type { HatPattern } from './props.ts';

/* ------------------------------------------------------------------ shared puffin parts */

const PUF = {
  back: '#4C5285',
  line: '#2C3060',
  face: '#EEF0F9',
  faceLine: '#B9BEDC',
  belly: '#FFFFFF',
  bellyLine: '#C9CDE6',
  feet: IC.feet,
  feetLine: IC.feetLine,
  fish: '#A9C8F0',
  beakLine: '#C8573E',
};

/** Default beak stripes, from the face out to the tip: blue-grey plate, yellow ridge, orange, coral tip. */
export const BEAK_STRIPES = ['#AFC0E6', '#FFD66B', '#FF9A5C', '#FF6F61'];

/** A small silvery fish with its head at (0,0) and its body along +x (≈ len long). */
function fishShape(len: number, color: string): string {
  const k = len / 28;
  const ln = darken(color, 0.4);
  return (
    path(`M${n(20 * k)} 0L${n(30 * k)} ${n(-6 * k)}L${n(29 * k)} ${n(6 * k)}Z`, color, stroke(ln, 1.6)) +
    ellipse(10 * k, 0, 12 * k, 4.6 * k, color, stroke(ln, 1.8)) +
    path(`M${n(2 * k)} ${n(-2 * k)}Q${n(10 * k)} ${n(-5 * k)} ${n(18 * k)} ${n(-2 * k)}`, 'none', { ...stroke(lighten(color, 0.6), 1.6), opacity: 0.9 }) +
    ellipse(3.6 * k, -0.6 * k, 1.3 * k, 1.3 * k, P.ink)
  );
}

/** Fish slots held crosswise in the beak: [headX, headY, angle°]. Alternate sides, top to bottom. */
const BEAK_FISH: Array<[number, number, number]> = [
  [-9, -100, 168],
  [9, -98, 12],
  [-7, -91, 150],
  [7, -89, 30],
  [-5, -83, 132],
];

/** Puffin wing (local: shoulder at 0,0, pointing down, ≈ 46 long), rotated by `rot` degrees. */
function wing(x: number, y: number, rot: number, fill: string, line: string, len = 46): string {
  const k = len / 46;
  const d = `M${n(-9 * k)} 0C${n(-15 * k)} ${n(16 * k)} ${n(-12 * k)} ${n(34 * k)} ${n(-2 * k)} ${n(45 * k)}C${n(5 * k)} ${n(48 * k)} ${n(11 * k)} ${n(40 * k)} ${n(11 * k)} ${n(30 * k)}C${n(12 * k)} ${n(18 * k)} ${n(10 * k)} ${n(8 * k)} ${n(7 * k)} 0Z`;
  const a = path(d, fill, stroke(line, 3.4)) + path(`M${n(-6 * k)} ${n(20 * k)}Q${n(-4 * k)} ${n(34 * k)} ${n(2 * k)} ${n(40 * k)}`, 'none', { ...stroke(lighten(fill, 0.25), 2.4), opacity: 0.8 });
  return g(a, { transform: `translate(${n(x)} ${n(y)}) rotate(${n(rot)})` });
}

/** Big webbed orange feet either side of the ground point. */
function feet(spread = 18): string {
  let a = '';
  for (const side of [-1, 1]) {
    const fx = side * spread;
    a += path(`M${fx - 17} 0Q${fx - 14} -11 ${fx} -12Q${fx + 14} -11 ${fx + 17} 0Q${fx + 9} 4 ${fx + 5} 0Q${fx} 4 ${fx - 5} 0Q${fx - 9} 4 ${fx - 17} 0Z`, PUF.feet, stroke(PUF.feetLine, 3));
  }
  return a;
}

/**
 * The big striped puffin beak seen from the front: a rounded triangle with its top edge at
 * y = top (half-width hw) pointing down to top + len, striped across from the face to the tip.
 * `open` shows a happy little gape.
 */
function beak(top: number, hw: number, len: number, stripes: string[], open: boolean, line = PUF.beakLine): string {
  const tip = top + len;
  const bend = 6 * (hw / 18);
  const R: [Point, Point, Point, Point] = [[hw, top], [hw * 1.06, top + len * 0.45], [hw * 0.5, tip - len * 0.08], [0, tip]];
  const at = (t: number): [number, number] => {
    const u = 1 - t;
    return [u * u * u * R[0][0] + 3 * u * u * t * R[1][0] + 3 * u * t * t * R[2][0] + t * t * t * R[3][0], u * u * u * R[0][1] + 3 * u * u * t * R[1][1] + 3 * u * t * t * R[2][1] + t * t * t * R[3][1]];
  };
  // half-width of the beak at height y (bisection along the right-hand curve)
  const half = (y: number): number => {
    let lo = 0;
    let hi = 1;
    for (let i = 0; i < 18; i++) {
      const m = (lo + hi) / 2;
      if (at(m)[1] < y) lo = m;
      else hi = m;
    }
    return at((lo + hi) / 2)[0] - 0.6;
  };
  const outline = `M${n(-hw)} ${n(top)}Q0 ${n(top - bend)} ${n(hw)} ${n(top)}C${n(R[1][0])} ${n(R[1][1])} ${n(R[2][0])} ${n(R[2][1])} 0 ${n(tip)}C${n(-R[2][0])} ${n(R[2][1])} ${n(-R[1][0])} ${n(R[1][1])} ${n(-hw)} ${n(top)}Z`;
  const k = stripes.length;
  const cuts = k === 4 ? [0, 0.2, 0.31, 0.62, 1] : range(k + 1).map((i) => i / k);
  let a = path(outline, stripes[k - 1]);
  for (let i = 0; i < k - 1; i++) {
    const y1 = top + len * cuts[i];
    const y2 = top + len * cuts[i + 1];
    const upper = i === 0 ? `M${n(-hw)} ${n(top)}Q0 ${n(top - bend)} ${n(hw)} ${n(top)}` : `M${n(-half(y1))} ${n(y1)}L${n(half(y1))} ${n(y1)}`;
    a += path(`${upper}L${n(half(y2))} ${n(y2)}L${n(-half(y2))} ${n(y2)}Z`, stripes[i]);
  }
  // little grooves near the tip
  const gy = [0.72, 0.84].map((f) => top + len * f);
  a += path(gy.map((y) => `M${n(-half(y) + 2)} ${n(y)}Q0 ${n(y + 3)} ${n(half(y) - 2)} ${n(y)}`).join(''), 'none', { ...stroke(lighten(stripes[k - 1], 0.5), 2.2), opacity: 0.85 });
  if (open) a += path(`M${n(-hw * 0.6)} ${n(top + len * 0.5)}Q0 ${n(top + len * 0.62)} ${n(hw * 0.6)} ${n(top + len * 0.5)}Q0 ${n(top + len * 0.86)} ${n(-hw * 0.6)} ${n(top + len * 0.5)}Z`, P.ink, stroke(P.ink, 1.4)) + ellipse(0, top + len * 0.68, hw * 0.3, len * 0.07, P.tongue);
  a += path(outline, 'none', stroke(line, 2.8));
  a += path(`M${n(-hw * 0.55)} ${n(top + len * 0.1)}h${n(hw * 0.3)}`, 'none', { ...stroke(darken(stripes[0], 0.35), 1.8), opacity: 0.8 });
  a += ellipse(-hw * 0.5, top + len * 0.45, hw * 0.13, len * 0.09, '#FFFFFF', { opacity: 0.55, transform: `rotate(18 ${n(-hw * 0.5)} ${n(top + len * 0.45)})` });
  return a;
}

/* ------------------------------------------------------------------ Lundi the puffin */

export type LundiPose = 'stand' | 'wave' | 'hold' | 'cheer' | 'fly';

export interface LundiOpts {
  s?: number;
  mood?: Mood;
  /** Pupils: -1 looks left, 1 looks right. */
  look?: number;
  flip?: boolean;
  pose?: LundiPose;
  /** Something held in front (local coords, drawn over the tummy, under the wings). */
  holding?: string;
  shadow?: boolean;
  /** Beak stripe colours from the face out to the tip (2–5 colours). */
  stripes?: string[];
  /** Knitted scarf colour, or false. */
  scarf?: string | false;
  /** Scarf stripe colour, or false for a plain scarf. */
  scarfStripe?: string | false;
  /** Bobble hat colour, or false. */
  hat?: string | false;
  hatPattern?: HatPattern;
  hatAccent?: string;
  /** Little fish held crosswise in the beak (0–5). */
  fish?: number;
  fishColor?: string;
  /** Hug a big fish in both wings (switches to the 'hold' pose). */
  carry?: 'fish' | 'none';
  /** Body (back) colour. */
  back?: string;
}

/** Scene points (middle of each fish) of the fish in Lundi's beak, for counting badges. */
export function lundiFishPoints(x: number, y: number, o: { s?: number; flip?: boolean; count?: number; pose?: LundiPose } = {}): Point[] {
  const s = o.s ?? 1;
  const k = Math.max(0, Math.min(5, o.count ?? 3));
  const dy = o.pose === 'fly' ? 70 : 0;
  return BEAK_FISH.slice(0, k).map(([hx, hy, ang]) => {
    const rad = (ang * Math.PI) / 180;
    const mx = hx + Math.cos(rad) * 15;
    const my = hy + Math.sin(rad) * 15 + dy;
    return [x + (o.flip ? -mx : mx) * s, y + my * s] as Point;
  });
}

/** Wing rotations [left, right] per pose (0 = hanging straight down). */
function wingRot(pose: LundiPose): [number, number] {
  switch (pose) {
    case 'wave':
      return [22, -150];
    case 'cheer':
      return [150, -150];
    case 'hold':
      return [-30, 30];
    case 'fly':
      return [104, -104];
    default:
      return [22, -22];
  }
}

/**
 * Lundi the puffin (the world's mascot). Ground point between the feet; ≈ 165 tall (to the top of
 * the head) × 110 wide at s = 1. Pose 'fly' is drawn around the body centre with wings spread
 * (≈ 200 wide) and feet tucked back.
 */
export function lundi(x: number, y: number, o: LundiOpts = {}): string {
  const s = o.s ?? 1;
  const carry = o.carry ?? 'none';
  const pose: LundiPose = carry === 'fish' ? 'hold' : (o.pose ?? 'stand');
  const fly = pose === 'fly';
  const back = o.back ?? PUF.back;
  const L = o.back ? darken(back, 0.42) : PUF.line;
  const mood = o.mood ?? 'happy';
  const stripes = o.stripes ?? BEAK_STRIPES;
  let a = o.shadow === false || fly ? '' : ishadow(0, 0, 52, 9, 0.2);
  // feet (tucked back when flying)
  if (fly) a += ellipse(-14, -6, 12, 6, PUF.feet, stroke(PUF.feetLine, 2.6)) + ellipse(14, -6, 12, 6, PUF.feet, stroke(PUF.feetLine, 2.6));
  else a += feet();
  // chubby body + white tummy
  a += path('M-46 -34C-52 -84 -30 -112 0 -112C30 -112 52 -84 46 -34C42 -10 24 -3 0 -3C-24 -3 -42 -10 -46 -34Z', back, stroke(L, 4));
  a += path('M-33 -26C-37 -56 -24 -78 0 -78C24 -78 37 -56 33 -26C29 -11 15 -7 0 -7C-15 -7 -29 -11 -33 -26Z', PUF.belly, stroke(PUF.bellyLine, 2.4));
  a += path('M-14 -30q4 4 8 0M4 -40q4 4 8 0M-6 -52q4 4 8 0', 'none', { ...stroke('#DDE0F0', 2), opacity: 0.9 });
  a += shine(-34, -74, 5, 11, 15, 0.3);
  if (o.scarf) a += knitScarf(-84, 36, o.scarf, o.scarfStripe === undefined ? undefined : o.scarfStripe);
  if (carry === 'fish') a += g(fishShape(78, o.fishColor ?? '#8FB8F2'), { transform: 'translate(-40 -46) rotate(-6)' });
  if (o.holding) a += o.holding;
  // wings
  const [rl, rr] = wingRot(pose);
  a += wing(-40, -70, rl, back, L) + wing(40, -70, rr, back, L);
  if (fly) a += path('M-96 -86q-8 4 -14 0M-92 -72q-8 4 -14 0M96 -86q8 4 14 0M92 -72q8 4 14 0', 'none', { ...stroke('#FFFFFF', 3), opacity: 0.8 });
  // head: dark cap with a big white face
  a += ellipse(0, -122, 44, 41, back, stroke(L, 4));
  a += path('M-38 -118C-40 -146 -20 -154 0 -149C20 -154 40 -146 38 -118C36 -98 20 -90 0 -90C-20 -90 -36 -98 -38 -118Z', PUF.face, stroke(PUF.faceLine, 2.4));
  a += shine(-22, -152, 9, 4.5, -25, 0.45);
  a += face({ x: 0, y: -124, s: 0.95, mood, look: o.look, gap: 16 });
  // the puffin's little eye markings
  a += path('M-20 -135Q-16 -138 -12 -135Q-16 -134 -20 -135ZM20 -135Q16 -138 12 -135Q16 -134 20 -135Z', '#A3A9CF', stroke('#A3A9CF', 1.4));
  a += path('M-24 -121q-6 2 -10 6M24 -121q6 2 10 6', 'none', stroke('#8E94BE', 2.6));
  // beak + fish
  const k = Math.max(0, Math.min(5, o.fish ?? 0));
  const fc = o.fishColor ?? PUF.fish;
  const fishArt = BEAK_FISH.slice(0, k)
    .map(([hx, hy, ang]) => g(fishShape(34, fc), { transform: `translate(${hx} ${hy}) rotate(${ang})` }))
    .join('');
  a += beak(-114, 18, 44, stripes, k === 0 && (mood === 'joy' || mood === 'silly' || mood === 'surprised'));
  a += fishArt;
  if (o.hat) a += woolHat(0, -142, 38, o.hat, { pattern: o.hatPattern ?? 'zigzag', accent: o.hatAccent });
  const art = fly ? g(a, { transform: 'translate(0 70)' }) : a;
  return place(art, x, y, s, o.flip);
}

/* ------------------------------------------------------------------ background puffins */

export interface PuffinOpts {
  flip?: boolean;
  mood?: Mood;
  /** Fish in the beak (0–3). */
  fish?: number;
  wings?: 'down' | 'up';
  stripes?: string[];
}

/** A small background puffin standing on (x, base); ≈ 70 tall at s = 1 (about 0.45× Lundi). */
export function puffin(x: number, base: number, s: number, o: PuffinOpts = {}): string {
  const L = PUF.line;
  let a = ishadow(0, 0, 22, 4, 0.18);
  a += path('M-15 0Q-12 -5 -6 -5Q0 -5 2 0ZM-2 0Q0 -5 6 -5Q12 -5 15 0Z', PUF.feet, stroke(PUF.feetLine, 2));
  a += path('M-20 -14C-22 -36 -12 -48 0 -48C12 -48 22 -36 20 -14C18 -4 10 -1 0 -1C-10 -1 -18 -4 -20 -14Z', PUF.back, stroke(L, 2.6));
  a += path('M-14 -10C-16 -24 -10 -34 0 -34C10 -34 16 -24 14 -10C12 -4 6 -3 0 -3C-6 -3 -12 -4 -14 -10Z', PUF.belly, stroke(PUF.bellyLine, 1.6));
  const up = o.wings === 'up';
  a += wing(-17, -30, up ? 140 : 18, PUF.back, L, 20) + wing(17, -30, up ? -140 : -18, PUF.back, L, 20);
  a += ellipse(0, -53, 19, 18, PUF.back, stroke(L, 2.6));
  a += path('M-16 -51C-17 -63 -8 -67 0 -65C8 -67 17 -63 16 -51C15 -43 8 -39 0 -39C-8 -39 -15 -43 -16 -51Z', PUF.face);
  a += face({ x: 0, y: -54, s: 0.42, mood: o.mood ?? 'happy', gap: 16 });
  const k = Math.max(0, Math.min(3, o.fish ?? 0));
  a += beak(-49, 8, 19, o.stripes ?? BEAK_STRIPES, false, '#C8573E');
  a += BEAK_FISH.slice(0, k)
    .map(([hx, hy, ang]) => g(fishShape(13, PUF.fish), { transform: `translate(${n(hx * 0.45)} ${n(-50 + (hy + 115) * 0.45)}) rotate(${ang})` }))
    .join('');
  return place(a, x, base, s, o.flip);
}

/** Ground points of a little row of puffins (gentle up/down stagger). */
export function puffinRowPoints(x: number, base: number, count: number, o: { s?: number; gap?: number; seed?: number } = {}): Point[] {
  const s = o.s ?? 1;
  const gap = (o.gap ?? 44) * s;
  const r = rng(o.seed ?? 3);
  return range(count).map((i) => [x + i * gap, base + (r() - 0.5) * 8 * s] as Point);
}

/** Body centres of a puffin row (for counting badges). */
export function puffinRowBadges(x: number, base: number, count: number, o: { s?: number; gap?: number; seed?: number } = {}): Point[] {
  const s = o.s ?? 1;
  return puffinRowPoints(x, base, count, o).map(([px, py]) => [px, py - 30 * s] as Point);
}

/** A little row of `count` puffins starting at x (left-most) on y = base, alternately facing. */
export function puffinRow(x: number, base: number, count: number, o: { s?: number; gap?: number; seed?: number; fish?: number[]; moods?: Mood[] } = {}): string {
  const s = o.s ?? 1;
  return puffinRowPoints(x, base, count, o)
    .map(([px, py], i) => puffin(px, py, s, { flip: i % 2 === 1, fish: o.fish?.[i] ?? 0, mood: o.moods?.[i] ?? (i % 3 === 1 ? 'joy' : 'happy'), wings: i % 4 === 2 ? 'up' : 'down' }))
    .join('');
}

/**
 * A puffin flying past in side view, centred on (x, y), facing right (flip faces left). About
 * 100 × 60 at s = 1: whirring wings, a striped beak and orange feet tucked behind.
 */
export function flyingPuffin(x: number, y: number, s: number, o: { flip?: boolean; wings?: 'up' | 'down'; fish?: boolean; stripes?: string[] } = {}): string {
  const L = PUF.line;
  const st = o.stripes ?? BEAK_STRIPES;
  const up = (o.wings ?? 'up') === 'up';
  let a = '';
  // tucked feet behind
  a += path('M-30 6Q-42 6 -46 12Q-38 14 -28 11Z', PUF.feet, stroke(PUF.feetLine, 1.8));
  // far wing
  a += path(up ? 'M-4 -6Q-14 -34 -2 -46Q8 -30 10 -8Z' : 'M-4 2Q-12 26 2 34Q10 18 10 2Z', darken(PUF.back, 0.15), stroke(L, 2));
  // body: dark back, white tummy
  a += path('M-36 2C-30 -14 -8 -18 12 -16C26 -15 34 -8 34 0C34 10 22 16 4 16C-16 16 -32 12 -36 2Z', PUF.back, stroke(L, 2.4));
  a += path('M-26 6C-14 14 6 15 20 10C28 7 30 2 28 -2C16 4 -6 6 -26 6Z', PUF.belly, stroke(PUF.bellyLine, 1.4));
  // head with a white cheek
  a += ellipse(30, -8, 15, 14, PUF.back, stroke(L, 2.4));
  a += path('M22 -10C22 -18 30 -20 36 -17C42 -14 43 -6 40 0C35 4 26 3 22 -2Z', PUF.face);
  a += ellipse(33, -10, 2.6, 3.2, P.ink) + ellipse(34, -11.2, 1, 1, '#FFFFFF');
  a += path('M28 -16L33 -14', 'none', stroke(L, 1.4));
  a += ellipse(31, -3, 3, 2, '#FF9DBB', { opacity: 0.6 });
  // beak: a tall striped triangle pointing forward
  const bx = 41;
  const bands = st.length;
  for (let i = 0; i < bands; i++) {
    const t0 = i / bands;
    const t1 = (i + 1) / bands;
    const x0 = bx + 18 * t0;
    const x1 = bx + 18 * t1;
    a += path(`M${n(x0)} ${n(-16 + 12 * t0)}L${n(x1)} ${n(-16 + 12 * t1)}L${n(x1)} ${n(4 - 8 * t1)}L${n(x0)} ${n(4 - 8 * t0)}Z`, st[i]);
  }
  a += path(`M${bx} -16L${bx + 18} -4L${bx} 4Z`, 'none', { ...stroke(PUF.beakLine, 2), 'stroke-linejoin': 'round' });
  a += path(`M${bx} -4L${bx + 16} -4`, 'none', stroke(PUF.beakLine, 1.2));
  if (o.fish) {
    a += g(fishShape(22, PUF.fish), { transform: `translate(${bx + 4} -2) rotate(100)` });
    a += g(fishShape(22, PUF.fish), { transform: `translate(${bx + 9} -2) rotate(70)` });
  }
  // near wing
  a += path(up ? 'M-10 -4Q-22 -40 -6 -54Q8 -36 8 -6Z' : 'M-10 0Q-20 30 -2 40Q8 22 8 0Z', PUF.back, stroke(L, 2.2));
  a += shine(-4, up ? -30 : 16, 3, 7, up ? -20 : 20, 0.45);
  return place(a, x, y, s, o.flip);
}
