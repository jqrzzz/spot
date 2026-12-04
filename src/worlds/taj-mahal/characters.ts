/**
 * Taj Mahal — the local cast.
 *
 *  - Mira — a young peacock with a big fan of eye-spotted tail feathers that opens and closes,
 *           a little crest of feather-tipped stalks and buff wings she uses like arms.
 *           Extra pose: 'dance' (wings out, one foot up, tail fanned open).
 * Plus a small crowd with a `count` option: rose-ringed parakeets, perched in a row or flying,
 * with a `parakeetPoints()` helper for counting badges.
 *
 * The visiting cast (Dumpling, Ren, Kumo, Suki and Goldie) comes from Lantern Festival Valley:
 * import them from `../lantern-valley/characters.ts`.
 *
 * Every character is drawn around its ground point (0,0) and placed with `place()`; fliers use
 * their body centre. All faces come from the shared `face()`.
 */
import { P, circle, darken, ellipse, face, g, lighten, n, path, polar, range, rng, shine, stroke } from '../../art/kit.ts';
import type { Mood } from '../../art/kit.ts';
import { T, marigold, place, vshadow } from './props.ts';
import type { Pt } from './props.ts';

export type Pose = 'stand' | 'wave' | 'hold' | 'cheer' | 'dance';

/* ------------------------------------------------------------------ Mira the peacock */

const PEA = {
  body: '#73B3F0',
  belly: '#B5DBFB',
  mask: '#DDF0FF',
  wing: '#F6DDB0',
  wingBar: '#E3B987',
  wingTip: '#F4A584',
  fan: '#9EDCB8',
  ring: '#FFD66B',
  mid: '#58C6C0',
  core: '#4E62C2',
  crest: '#5C86DE',
  beak: '#FFD68A',
  leg: '#CDB2B0',
};

export interface MiraOpts {
  s?: number;
  mood?: Mood;
  /** Pupil shift: -1 looks left, 1 looks right. */
  look?: number;
  /** Mirror (the closed train then trails to the right). */
  flip?: boolean;
  pose?: Pose;
  /** Tail fan 'open' (default) or 'closed' (a long train trailing on the ground). 'dance' always opens it. */
  tail?: 'open' | 'closed';
  /** Colour of the eye-spot centres on the tail feathers. */
  spots?: string;
  /** Base colour of the tail feathers. */
  fan?: string;
  /** Eye-spot feathers in the outer row of the open fan (5–9). Default 7. */
  eyes?: number;
  /** Feather-tipped stalks in the crest (0–5). Default 5. */
  crest?: number;
  /** Body colour. */
  body?: string;
  /** Marigold garland (colour): held between the wings in 'hold', worn round the neck otherwise. */
  garland?: string | false;
  /** Something held in front in 'hold' (local coords, wing tips meet near (0, -42)). */
  holding?: string;
  shadow?: boolean;
}

/** One eye-spot (ocellus) centred on (x, y), pointing along `ang` degrees, `k` ≈ 1 → 22 × 28. */
function eyeSpot(x: number, y: number, k: number, ang: number, core: string, ring: string = PEA.ring): string {
  const t = `rotate(${n(ang + 90)} ${n(x)} ${n(y)})`;
  return (
    ellipse(x, y, 11 * k, 14 * k, ring, { ...stroke(darken(ring, 0.3), 1.4 * k), transform: t }) +
    ellipse(x, y + 1.4 * k, 7.6 * k, 9.8 * k, PEA.mid, { transform: t }) +
    ellipse(x, y + 2.2 * k, 4.4 * k, 5.8 * k, core, { transform: t }) +
    circle(x - 1.8 * k, y - 1.6 * k, 1.7 * k, '#FFFFFF', { opacity: 0.85 })
  );
}

/** Local centre of the open fan (all eye spots are laid out around it). */
const FAN_C: Pt = [0, -86];
const FAN_R = 116;

/** Local positions of the eye spots of the open fan: outer row (count) then inner row (count − 2). */
function fanEyes(count: number): Array<[number, number, number, number]> {
  const k = Math.max(5, Math.min(9, count));
  const out: Array<[number, number, number, number]> = [];
  for (let i = 0; i < k; i++) {
    const ang = 186 + (168 * i) / (k - 1);
    const [x, y] = polar(FAN_C[0], FAN_C[1], FAN_R * 0.8, ang);
    out.push([x, y, ang, 1]);
  }
  for (let i = 0; i < k - 2; i++) {
    const ang = 200 + (140 * i) / Math.max(1, k - 3);
    const [x, y] = polar(FAN_C[0], FAN_C[1], FAN_R * 0.52, ang);
    out.push([x, y, ang, 0.78]);
  }
  return out;
}

/** The open tail: a big scalloped fan of feathers with two rows of eye spots. */
function openFan(fan: string, core: string, eyes: number): string {
  const ln = darken(fan, 0.4);
  const [cx, cy] = FAN_C;
  const a0 = 166;
  const a1 = 374;
  const k = 17;
  // outer scalloped edge
  const edge: Pt[] = range(k + 1).map((i) => polar(cx, cy, FAN_R, a0 + ((a1 - a0) * i) / k) as Pt);
  let d = `M${n(cx)} ${n(cy + 30)}L${n(edge[0][0])} ${n(edge[0][1])}`;
  for (let i = 1; i <= k; i++) {
    const [mx, my] = polar(cx, cy, FAN_R * 1.1, a0 + ((a1 - a0) * (i - 0.5)) / k);
    d += `Q${n(mx)} ${n(my)} ${n(edge[i][0])} ${n(edge[i][1])}`;
  }
  d += 'Z';
  let a = path(d, fan, stroke(ln, 3.4));
  // a lighter inner layer and radiating quills
  const inner: Pt[] = range(12).map((i) => polar(cx, cy, FAN_R * 0.66, a0 + 8 + ((a1 - a0 - 16) * i) / 11) as Pt);
  let di = `M${n(cx)} ${n(cy + 20)}L${n(inner[0][0])} ${n(inner[0][1])}`;
  for (let i = 1; i < inner.length; i++) {
    const [mx, my] = polar(cx, cy, FAN_R * 0.74, a0 + 8 + ((a1 - a0 - 16) * (i - 0.5)) / 11);
    di += `Q${n(mx)} ${n(my)} ${n(inner[i][0])} ${n(inner[i][1])}`;
  }
  a += path(di + 'Z', lighten(fan, 0.3), { opacity: 0.9 });
  let quills = '';
  for (let i = 0; i <= 14; i++) {
    const [qx, qy] = polar(cx, cy, FAN_R * 0.96, a0 + 4 + ((a1 - a0 - 8) * i) / 14);
    quills += `M${n(cx)} ${n(cy)}L${n(qx)} ${n(qy)}`;
  }
  a += path(quills, 'none', { ...stroke(ln, 1.4), opacity: 0.28 });
  for (const [x, y, ang, sc] of fanEyes(eyes)) a += eyeSpot(x, y, sc, ang, core);
  a += path(`M${n(cx - FAN_R * 0.7)} ${n(cy - FAN_R * 0.5)}Q${n(cx - FAN_R * 0.4)} ${n(cy - FAN_R * 0.86)} ${n(cx)} ${n(cy - FAN_R * 0.9)}`, 'none', { ...stroke('#FFFFFF', 3), opacity: 0.4 });
  return a;
}

/** The closed tail: a long feathery train trailing behind on the ground to the left. */
function closedTrain(fan: string, core: string): string {
  const ln = darken(fan, 0.4);
  const d = 'M-18 -74C-50 -76 -92 -54 -128 -8C-132 -2 -126 2 -118 0C-96 -2 -66 -12 -30 -34Z';
  let a = path(d, fan, stroke(ln, 3.2));
  a += path('M-26 -58C-60 -54 -92 -32 -118 -4', 'none', { ...stroke(lighten(fan, 0.35), 5), opacity: 0.8 });
  a += path('M-30 -64L-112 -6M-40 -66L-70 -44M-46 -48L-84 -30M-60 -36L-100 -14', 'none', { ...stroke(ln, 1.4), opacity: 0.3 });
  a += eyeSpot(-104, -12, 0.7, 150, core) + eyeSpot(-78, -30, 0.66, 150, core) + eyeSpot(-52, -48, 0.6, 150, core);
  return a;
}

/** A buff wing (local: shoulder at 0,0, pointing down, ≈ 58 long) rotated by `rot` degrees. */
function wing(x: number, y: number, rot: number): string {
  const ln = darken(PEA.wing, 0.4);
  let a = path('M-12 0C-20 18 -14 44 0 58C14 44 20 18 12 0Z', PEA.wing, stroke(ln, 3));
  a += path('M-11 16Q0 23 11 16M-10 30Q0 37 10 30', 'none', stroke(PEA.wingBar, 2.6));
  a += path('M-8 42Q0 50 8 42Q4 54 0 57Q-4 54 -8 42Z', PEA.wingTip, stroke(darken(PEA.wingTip, 0.3), 1.6));
  a += path('M-6 6Q-9 16 -8 24', 'none', { ...stroke('#FFFFFF', 2.2), opacity: 0.6 });
  return g(a, { transform: `translate(${n(x)} ${n(y)}) rotate(${n(rot)})` });
}

/** Wing rotations [left, right] per pose (0 = hanging straight down, positive = clockwise). */
function wingRot(pose: Pose): [number, number] {
  switch (pose) {
    case 'wave':
      return [16, -146];
    case 'cheer':
      return [146, -146];
    case 'hold':
      return [-24, 24];
    case 'dance':
      return [104, -104];
    default:
      return [16, -16];
  }
}

/** A short marigold garland: a loop between two points (held) or round the neck (worn). */
function miraGarland(color: string, held: boolean): string {
  const c2 = color === T.marigold ? T.marigoldYellow : lighten(color, 0.4);
  const pts: Pt[] = held
    ? range(9).map((i) => {
        const t = i / 8;
        return [-17 + 34 * t, -46 + Math.sin(t * Math.PI) * 30] as Pt;
      })
    : range(9).map((i) => {
        const t = i / 8;
        return [-30 + 60 * t, -116 + Math.sin(t * Math.PI) * 16] as Pt;
      });
  let a = path(`M${pts.map(([x, y]) => `${n(x)} ${n(y)}`).join('L')}`, 'none', stroke(T.leafLine, 2));
  pts.forEach(([x, y], i) => (a += marigold(x, y, 6.4, i % 2 ? c2 : color)));
  return a;
}

/**
 * Mira, a young peacock (≈ 190 tall to the crest tips at s = 1; with the fan open ≈ 250 wide ×
 * 215 tall; ground point between her feet). In 'hold' her wing tips meet near (0, -42).
 */
export function mira(x: number, y: number, o: MiraOpts = {}): string {
  const s = o.s ?? 1;
  const pose = o.pose ?? 'stand';
  const body = o.body ?? PEA.body;
  const L = darken(body, 0.42);
  const fan = o.fan ?? PEA.fan;
  const core = o.spots ?? PEA.core;
  const open = pose === 'dance' || (o.tail ?? 'open') === 'open';
  let a = o.shadow === false ? '' : vshadow(open ? 0 : -30, 0, open ? 66 : 92, 10, 0.2);
  // tail behind everything
  a += open ? openFan(fan, core, o.eyes ?? 7) : closedTrain(fan, core);
  // legs (in 'dance' the right foot is lifted)
  const leg = (d: string) => path(d, 'none', stroke(darken(PEA.leg, 0.36), 8)) + path(d, 'none', stroke(PEA.leg, 4.4));
  a += leg('M-12 -36L-14 -2M-14 -2L-25 0M-14 -2L-4 0M-14 -2L-15 3');
  a += pose === 'dance' ? leg('M12 -36L28 -24L20 -14M20 -14L12 -10M20 -14L26 -6') : leg('M12 -36L14 -2M14 -2L3 0M14 -2L25 0M14 -2L15 3');
  const [rl, rr] = wingRot(pose);
  const raised = (r: number) => Math.abs(r) > 90;
  if (raised(rl)) a += wing(-34, -94, rl);
  if (raised(rr)) a += wing(34, -94, rr);
  // body
  const bd = 'M0 -124C30 -124 46 -98 44 -72C42 -46 24 -32 0 -32C-24 -32 -42 -46 -44 -72C-46 -98 -30 -124 0 -124Z';
  a += path(bd, body, stroke(L, 4));
  a += ellipse(2, -66, 27, 29, PEA.belly);
  let sc = '';
  for (const [row, xs] of [
    [-82, [-14, 0, 14]],
    [-68, [-21, -7, 7, 21]],
    [-54, [-14, 0, 14]],
  ] as const)
    for (const sx of xs) sc += `M${sx - 6} ${row}a6 6 0 0 0 12 0`;
  a += path(sc, 'none', { ...stroke('#FFFFFF', 2), opacity: 0.75 });
  a += shine(-24, -100, 8, 5, -30, 0.55);
  if (o.holding) a += o.holding;
  if (!raised(rl)) a += wing(-34, -94, rl);
  if (!raised(rr)) a += wing(34, -94, rr);
  // crest: feather-tipped stalks fanning up from the crown
  const ck = Math.max(0, Math.min(5, o.crest ?? 5));
  let stalks = '';
  let tips = '';
  for (let i = 0; i < ck; i++) {
    const ang = ck === 1 ? -90 : -90 - 34 + (68 * i) / (ck - 1);
    const [tx, ty] = polar(0, -170, 34, ang);
    stalks += `M0 -170L${n(tx)} ${n(ty)}`;
    tips += ellipse(tx, ty, 5, 6.5, PEA.crest, { ...stroke(darken(PEA.crest, 0.36), 1.8), transform: `rotate(${n(ang + 90)} ${n(tx)} ${n(ty)})` }) + circle(tx, ty + 0.5, 2.2, PEA.mid);
  }
  if (ck) a += path(stalks, 'none', stroke(darken(PEA.crest, 0.3), 2.4)) + tips;
  // head
  a += circle(0, -150, 34, body, stroke(L, 4));
  a += ellipse(0, -146, 27, 19, PEA.mask);
  a += path('M-28 -138Q-20 -132 -12 -136M28 -138Q20 -132 12 -136', 'none', { ...stroke('#FFFFFF', 2.6), opacity: 0.9 });
  a += shine(-18, -170, 8, 4.5, -30, 0.55);
  a += face({ x: 0, y: -150, s: 0.84, mood: o.mood ?? 'happy', look: o.look, gap: 14 });
  a += path('M-5.5 -147Q0 -150 5.5 -147L0 -139Z', PEA.beak, stroke(darken(PEA.beak, 0.4), 1.8));
  if (o.garland) a += miraGarland(o.garland, pose === 'hold');
  return place(a, x, y, s, o.flip);
}

/* ------------------------------------------------------------------ parakeets */

const PARA = { body: '#93DD8C', wing: '#6FC77E', head: '#A8E6A0', beak: '#F47C86', ring: '#FF9EC4', tail: '#7FCFA0' };

/** A rose-ringed parakeet perched on (x, base) facing left (or flying when `fly`). ≈ 50 wide × 70 tall at s = 1. */
export function parakeet(x: number, base: number, s = 1, o: { color?: string; flip?: boolean; mood?: Mood; fly?: boolean } = {}): string {
  const c = o.color ?? PARA.body;
  const L = darken(c, 0.42);
  let a = '';
  if (o.fly) {
    a += path('M10 -26L46 -18L44 -10L12 -16Z', PARA.tail, stroke(darken(PARA.tail, 0.4), 2.2));
    a += path('M2 -30C8 -56 26 -62 34 -56C26 -46 22 -36 12 -26Z', PARA.wing, stroke(darken(PARA.wing, 0.4), 2.4));
  } else {
    a += vshadow(0, 0, 14, 3, 0.2) + path('M-4 -2v-6M4 -2v-6', 'none', stroke('#B9A08A', 2.4));
    a += path('M4 -16L18 18L10 20L-2 -12Z', PARA.tail, stroke(darken(PARA.tail, 0.4), 2.2));
  }
  a += ellipse(2, -20, 16, 18, c, stroke(L, 3));
  a += ellipse(-2, -14, 9, 9, lighten(c, 0.35));
  if (!o.fly) a += path('M6 -32C18 -28 20 -14 14 -6C8 -8 4 -18 6 -32Z', PARA.wing, stroke(darken(PARA.wing, 0.4), 2.2)) + path('M10 -24l5 4M10 -18l4 3', 'none', { ...stroke('#FFFFFF', 1.6), opacity: 0.7 });
  a += circle(-4, -40, 13, PARA.head, stroke(L, 3));
  a += path('M-15 -32Q-4 -24 8 -32', 'none', stroke(PARA.ring, 3));
  a += face({ x: -6, y: -42, s: 0.36, mood: o.mood ?? 'happy', gap: 12, blush: P.pink });
  a += path('M-17 -44C-26 -44 -28 -36 -22 -32C-20 -34 -18 -36 -14 -36Z', PARA.beak, stroke(darken(PARA.beak, 0.36), 1.6));
  a += shine(-9, -49, 4, 2.4, -30, 0.7);
  return place(a, x, base, s, !!o.flip);
}

/** Scene points of `parakeets(x, y, o)`: a perched row (spacing `gap`) or a loose flying flock. */
export function parakeetPoints(x: number, y: number, count: number, o: { gap?: number; fly?: boolean; seed?: number; s?: number } = {}): Pt[] {
  const s = o.s ?? 1;
  const k = Math.max(0, count);
  if (o.fly) {
    const r = rng(o.seed ?? 4);
    return range(k).map((i) => [n(x + i * 58 * s + (r() - 0.5) * 12 * s), n(y + (i % 2 ? 22 : -12) * s + (r() - 0.5) * 10 * s)] as Pt);
  }
  const gap = o.gap ?? 46 * s;
  return range(k).map((i) => [n(x + i * gap), n(y)] as Pt);
}

/** `count` parakeets from (x, y): perched in a row on a line at y (default) or flying when `fly`. Badge points sit on their bodies. */
export function parakeets(x: number, y: number, o: { count?: number; gap?: number; fly?: boolean; seed?: number; s?: number; colors?: string[]; flip?: boolean; mood?: Mood } = {}): string {
  const s = o.s ?? 1;
  const cols = o.colors ?? [PARA.body];
  return parakeetPoints(x, y, o.count ?? 3, o)
    .map(([px, py], i) => parakeet(px, py + 26 * s, s, { color: cols[i % cols.length], fly: o.fly, flip: o.flip ?? (!o.fly && i % 3 === 2), mood: o.mood }))
    .join('');
}

export { P, circle };
