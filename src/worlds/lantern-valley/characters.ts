/**
 * Lantern Festival Valley — the cast.
 *
 *  - Dumpling — a chubby giant panda cub (the main character). Extra pose: 'sit'.
 *  - Ren      — a red panda with a big ringed tail (ring count is a parameter).
 *  - Kumo     — a tall white crane with a red cap. Extra poses: 'fly'; option `oneLeg`.
 *  - Suki     — a fluffy snow monkey who loves hot springs. Extra pose: 'bathe' (sits in water).
 *  - Goldie   — a koi fish with flowing fins. Poses: 'swim', 'jump', 'peek'.
 * Plus small creatures with count options: koi (top view), sparrows, butterflies, ducklings
 * (with an optional mama duck), each with a `…Points()` helper for counting badges.
 *
 * Every standing character is drawn around its ground point (0,0) and placed with `place()`;
 * swimmers/fliers use their body centre. All faces come from the shared `face()`.
 * Shared options: s, mood, look, flip, pose, holding (markup in local coords, drawn over the
 * body and under the arms), shadow, and accessories scarf / flower / bow / hat / bag / glasses.
 */
import { P, circle, darken, ellipse, face, g, lighten, n, path, puff, range, rect, rng, scatter, shine, stroke } from '../../art/kit.ts';
import type { Mood } from '../../art/kit.ts';
import { V, blossom, place, vshadow } from './props.ts';
import type { Box, Pt } from './props.ts';

export type Pose = 'stand' | 'wave' | 'hold' | 'cheer';

export interface CharOpts {
  s?: number;
  mood?: Mood;
  /** Pupil shift: -1 looks left, 1 looks right. */
  look?: number;
  /** Mirror (face the other way). */
  flip?: boolean;
  pose?: Pose;
  /** Something held in front (local coords, drawn over the body, under the arms). */
  holding?: string;
  shadow?: boolean;
  /** Knitted scarf colour, or false. */
  scarf?: string | false;
  /** Cherry-blossom clip by the ear (colour), or false. */
  flower?: string | false;
  /** Ribbon bow on the head (colour), or false. */
  bow?: string | false;
  /** Little bucket hat (colour), or false. */
  hat?: string | false;
  /** Cross-body satchel (colour), or false. */
  bag?: string | false;
  /** Round glasses (frame colour), or false. */
  glasses?: string | false;
}

/* ------------------------------------------------------------------ shared bits */

/** A stroked limb from the shoulder to a round paw. */
function limb(x0: number, y0: number, x1: number, y1: number, bend: number, fill: string, line: string, hand: string, w = 18, hr = 8): string {
  const d = `M${x0} ${y0}Q${n((x0 + x1) / 2 + bend)} ${n((y0 + y1) / 2)} ${x1} ${y1}`;
  return path(d, 'none', stroke(line, w)) + path(d, 'none', stroke(fill, w - 7)) + circle(x1, y1, hr, hand, stroke(line, 3));
}

/** Arm end points for a pose: [left, right] as [x0, y0, x1, y1, bend]. */
function armsFor(pose: Pose | string, sy: number, sx: number): Array<[number, number, number, number, number]> {
  switch (pose) {
    case 'wave':
      return [
        [-sx, sy, -sx - 12, sy + 30, -4],
        [sx, sy, sx + 36, sy - 44, 12],
      ];
    case 'cheer':
      return [
        [-sx, sy, -sx - 36, sy - 44, -12],
        [sx, sy, sx + 36, sy - 44, 12],
      ];
    case 'hold':
    case 'sit':
      return [
        [-sx, sy, -12, sy + 24, -8],
        [sx, sy, 12, sy + 24, 8],
      ];
    default:
      return [
        [-sx, sy, -sx - 12, sy + 30, -4],
        [sx, sy, sx + 12, sy + 30, 4],
      ];
  }
}

/** Knitted scarf round a neck centred on (cx, y), half-width hw; the tail hangs on the right. */
export function scarfWrap(cx: number, y: number, hw: number, color: string, stripe: string = lighten(color, 0.55)): string {
  const ln = darken(color, 0.32);
  const tx = cx + hw * 0.45;
  return (
    path(`M${n(tx - 8)} ${n(y + 6)}L${n(tx - 2)} ${n(y + 36)}L${n(tx + 14)} ${n(y + 33)}L${n(tx + 10)} ${n(y + 2)}Z`, color, stroke(ln, 3.2)) +
    path(`M${n(tx - 4)} ${n(y + 17)}L${n(tx + 11)} ${n(y + 15)}M${n(tx - 3)} ${n(y + 26)}L${n(tx + 12)} ${n(y + 24)}`, 'none', stroke(stripe, 3.4)) +
    path(`M${n(tx)} ${n(y + 36)}l-1 6M${n(tx + 6)} ${n(y + 36)}l0 6M${n(tx + 12)} ${n(y + 34)}l1 6`, 'none', stroke(ln, 2.4)) +
    path(`M${n(cx - hw)} ${n(y - 6)}Q${n(cx)} ${n(y + 8)} ${n(cx + hw)} ${n(y - 6)}L${n(cx + hw + 2)} ${n(y + 6)}Q${n(cx)} ${n(y + 22)} ${n(cx - hw - 2)} ${n(y + 6)}Z`, color, stroke(ln, 3.2)) +
    path(`M${n(cx - hw * 0.55)} ${n(y + 1)}V${n(y + 12)}M${n(cx - hw * 0.1)} ${n(y + 4)}V${n(y + 15)}M${n(cx + hw * 0.35)} ${n(y + 3)}V${n(y + 14)}`, 'none', stroke(stripe, 3.4))
  );
}

/** Ribbon bow centred on (x, y); `k` ≈ half-width / 14. */
export function ribbonBow(x: number, y: number, k: number, color: string): string {
  const ln = darken(color, 0.34);
  return (
    path(`M${x} ${y}L${n(x - 15 * k)} ${n(y - 10 * k)}Q${n(x - 19 * k)} ${y} ${n(x - 15 * k)} ${n(y + 10 * k)}Z`, color, stroke(ln, 2.6)) +
    path(`M${x} ${y}L${n(x + 15 * k)} ${n(y - 10 * k)}Q${n(x + 19 * k)} ${y} ${n(x + 15 * k)} ${n(y + 10 * k)}Z`, color, stroke(ln, 2.6)) +
    path(`M${n(x - 3 * k)} ${n(y + 3 * k)}l${n(-5 * k)} ${n(11 * k)}M${n(x + 3 * k)} ${n(y + 3 * k)}l${n(5 * k)} ${n(11 * k)}`, 'none', stroke(ln, 4 * k)) +
    path(`M${n(x - 3 * k)} ${n(y + 3 * k)}l${n(-5 * k)} ${n(11 * k)}M${n(x + 3 * k)} ${n(y + 3 * k)}l${n(5 * k)} ${n(11 * k)}`, 'none', stroke(color, 2 * k)) +
    circle(x, y, 4.4 * k, lighten(color, 0.2), stroke(ln, 2.2))
  );
}

/** Little bucket hat sitting on a head top at (cx, top), brim half-width hw. */
export function bucketHat(cx: number, top: number, hw: number, color: string, band: string = lighten(color, 0.5)): string {
  const ln = darken(color, 0.34);
  return (
    path(`M${n(cx - hw)} ${n(top + 4)}Q${n(cx)} ${n(top - 6)} ${n(cx + hw)} ${n(top + 4)}Q${n(cx + hw * 0.9)} ${n(top + 14)} ${n(cx)} ${n(top + 12)}Q${n(cx - hw * 0.9)} ${n(top + 14)} ${n(cx - hw)} ${n(top + 4)}Z`, color, stroke(ln, 3)) +
    path(`M${n(cx - hw * 0.64)} ${n(top + 2)}C${n(cx - hw * 0.62)} ${n(top - hw * 0.62)} ${n(cx + hw * 0.62)} ${n(top - hw * 0.62)} ${n(cx + hw * 0.64)} ${n(top + 2)}Z`, color, stroke(ln, 3)) +
    path(`M${n(cx - hw * 0.63)} ${n(top - 4)}Q${n(cx)} ${n(top + 2)} ${n(cx + hw * 0.63)} ${n(top - 4)}`, 'none', stroke(band, hw * 0.14)) +
    blossom(cx + hw * 0.4, top - 5, hw * 0.16, '#FFFFFF') +
    path(`M${n(cx - hw * 0.4)} ${n(top - hw * 0.3)}Q${n(cx - hw * 0.1)} ${n(top - hw * 0.44)} ${n(cx + hw * 0.12)} ${n(top - hw * 0.4)}`, 'none', { ...stroke('#FFFFFF', 3), opacity: 0.5 })
  );
}

/** Round glasses: lenses centred on (cx ± gap, y), radius r. */
export function roundGlasses(cx: number, y: number, gap: number, r: number, color: string): string {
  return (
    circle(cx - gap, y, r, '#FFFFFF', { opacity: 0.25 }) +
    circle(cx + gap, y, r, '#FFFFFF', { opacity: 0.25 }) +
    circle(cx - gap, y, r, 'none', stroke(color, 2.8)) +
    circle(cx + gap, y, r, 'none', stroke(color, 2.8)) +
    path(`M${n(cx - gap + r)} ${n(y - 1)}Q${n(cx)} ${n(y - 6)} ${n(cx + gap - r)} ${n(y - 1)}`, 'none', stroke(color, 2.6))
  );
}

/** Cross-body satchel: strap from (sx, sy) to the bag at (bx, by). */
export function satchel(sx: number, sy: number, bx: number, by: number, color: string, k = 1): string {
  const ln = darken(color, 0.36);
  return (
    path(`M${sx} ${sy}L${bx} ${by}`, 'none', stroke(ln, 6 * k)) +
    path(`M${sx} ${sy}L${bx} ${by}`, 'none', stroke(color, 3.4 * k)) +
    rect(bx - 14 * k, by - 4 * k, 28 * k, 22 * k, 6 * k, color, stroke(ln, 2.6)) +
    path(`M${n(bx - 14 * k)} ${n(by + 2 * k)}Q${bx} ${n(by + 14 * k)} ${n(bx + 14 * k)} ${n(by + 2 * k)}`, lighten(color, 0.2), stroke(ln, 2.4)) +
    circle(bx, by + 8 * k, 2.6 * k, V.gold, stroke(V.goldDeep, 1.2))
  );
}

/** Accessories that sit on a head centred on (cx, cy) with half-width hw (drawn last). */
function headwear(o: Pick<CharOpts, 'glasses' | 'flower' | 'hat' | 'bow'>, cx: number, cy: number, hw: number, eyeY: number, eyeGap: number): string {
  let a = '';
  if (o.glasses) a += roundGlasses(cx, eyeY, eyeGap, hw * 0.3, o.glasses);
  if (o.flower) a += blossom(cx - hw * 0.82, cy - hw * 0.5, hw * 0.26, o.flower, { rot: -10 });
  if (o.hat) a += bucketHat(cx, cy - hw * 0.84, hw * 0.92, o.hat);
  if (o.bow) a += ribbonBow(cx + hw * 0.66, cy - hw * 0.72, hw / 34, o.bow);
  return a;
}

/* ------------------------------------------------------------------ Dumpling the panda cub */

const PANDA = { fur: '#FFFDF8', line: '#8F84AE', patch: '#5E5274', patchLine: '#3D2C52', belly: '#FFF3E6', pad: '#FFB8C8', inner: '#8C7EA6' };

export interface DumplingOpts extends Omit<CharOpts, 'pose'> {
  /** 'stand' | 'wave' | 'hold' | 'cheer' | 'sit' (sitting with paw-pad feet forward, paws in front). */
  pose?: Pose | 'sit';
  /** Colour of the patches, arms and legs (soft plum by default). */
  patch?: string;
}

/**
 * Dumpling, a chubby giant panda cub (≈ 165 tall standing, 150 sitting, ≈ 100 wide at s = 1;
 * ground point between the feet). In 'hold'/'sit' the paws meet around local (0, -46).
 */
export function dumpling(x: number, y: number, o: DumplingOpts = {}): string {
  const s = o.s ?? 1;
  const pose = o.pose ?? 'stand';
  const sit = pose === 'sit';
  const L = PANDA.line;
  const pc = o.patch ?? PANDA.patch;
  const pl = o.patch ? darken(pc, 0.4) : PANDA.patchLine;
  let a = o.shadow === false ? '' : vshadow(0, 0, 56, 10, 0.22);
  let up = '';
  // legs / feet
  let feet = '';
  if (sit) {
    for (const sx of [-1, 1]) {
      feet += ellipse(sx * 34, -13, 17, 15, pc, stroke(pl, 3.5));
      feet += ellipse(sx * 34, -10, 9, 7.5, PANDA.pad) + circle(sx * 34 - 7, -20, 3, PANDA.pad) + circle(sx * 34, -23.5, 3, PANDA.pad) + circle(sx * 34 + 7, -20, 3, PANDA.pad);
    }
  } else {
    a += path('M-36 -2C-38 -18 -30 -32 -18 -32C-8 -32 -4 -20 -6 -4Q-20 2 -36 -2Z', pc, stroke(pl, 3.5));
    a += path('M36 -2C38 -18 30 -32 18 -32C8 -32 4 -20 6 -4Q20 2 36 -2Z', pc, stroke(pl, 3.5));
  }
  // body
  up += path('M-38 -16C-50 -52 -34 -90 0 -90C34 -90 50 -52 38 -16Q0 -2 -38 -16Z', PANDA.fur, stroke(L, 4));
  up += ellipse(0, -44, 23, 26, PANDA.belly);
  up += shine(-24, -70, 8, 5, -30, 0.6);
  if (o.scarf) up += scarfWrap(0, -88, 34, o.scarf);
  if (o.bag) up += satchel(-26, -82, 26, -36, o.bag);
  if (o.holding) up += o.holding;
  for (const [x0, y0, x1, y1, b] of armsFor(pose, -72, 32)) {
    up += limb(x0, y0, x1, y1, b, pc, pl, pc, 19, 10);
    if (y1 < y0) up += ellipse(x1, y1 + 1, 4.5, 3.5, PANDA.pad);
  }
  // ears
  const ears = [-1, 1].map((sx) => circle(sx * 33, -156, 15, pc, stroke(pl, 3.5)) + circle(sx * 33, -156, 7.5, PANDA.inner)).join('');
  if (!o.hat) up += ears;
  // head
  up += ellipse(0, -122, 46, 39, PANDA.fur, stroke(L, 4));
  up += shine(-24, -146, 12, 6, -25, 0.65);
  up += ellipse(-19, -121, 12.5, 15.5, pc, { transform: 'rotate(32 -19 -121)' }) + ellipse(19, -121, 12.5, 15.5, pc, { transform: 'rotate(-32 19 -121)' });
  up += circle(-18, -123, 8.6, '#FFFFFF') + circle(18, -123, 8.6, '#FFFFFF');
  up += ellipse(-32, -104, 7, 4.2, P.blush, { opacity: 0.55 }) + ellipse(32, -104, 7, 4.2, P.blush, { opacity: 0.55 });
  up += face({ x: 0, y: -123, s: 0.92, mood: o.mood ?? 'happy', look: o.look, gap: 18, blush: false });
  up += path('M-6 -114Q0 -111 6 -114Q6 -108 0 -106Q-6 -108 -6 -114Z', pc, stroke(pl, 1.6));
  up += headwear({ glasses: o.glasses, flower: o.flower }, 0, -122, 46, -123, 18);
  if (o.hat) up += bucketHat(0, -155, 40, o.hat) + ears;
  if (o.bow) up += ribbonBow(30, -160, 1, o.bow);
  a += sit ? g(up, { transform: 'translate(0 12)' }) + feet : up;
  return place(a, x, y, s, o.flip);
}

/* ------------------------------------------------------------------ Ren the red panda */

const RED = { fur: '#F7A982', line: '#B8685A', dark: '#8E5A6E', darkLine: '#5A3650', white: '#FFF7EE', ring: '#D9805F', inner: '#6E4558' };

export interface RenOpts extends CharOpts {
  fur?: string;
  /** Darker rings on the tail (1–6). Default 4. */
  rings?: number;
  /** Tail sweeps up behind (default) or curls low around the feet. */
  tail?: 'up' | 'low';
}

/** Ren, a red panda (≈ 175 tall incl. ears, ≈ 150 wide with tail, at s = 1; ground point between the feet). */
export function ren(x: number, y: number, o: RenOpts = {}): string {
  const s = o.s ?? 1;
  const fur = o.fur ?? RED.fur;
  const L = o.fur ? darken(fur, 0.36) : RED.line;
  const ring = o.fur ? darken(fur, 0.18) : RED.ring;
  const pose = o.pose ?? 'stand';
  let a = o.shadow === false ? '' : vshadow(-8, 0, 60, 10, 0.22);
  // ringed tail (rings are dashes along the tail stroke)
  const td = o.tail === 'low' ? 'M-10 -20C-50 -6 -82 -8 -84 -34' : 'M-14 -30C-66 -24 -80 -72 -58 -108';
  const end: Pt = o.tail === 'low' ? [-84, -34] : [-58, -108];
  const k = Math.max(1, Math.min(6, o.rings ?? 4));
  const cyc = 76 / k;
  const band = cyc * 0.42;
  let dash = `0 ${n(24 + cyc - band)}`;
  for (let i = 0; i < k; i++) dash += ` ${n(band)} ${n(i === k - 1 ? 100 : cyc - band)}`;
  a += path(td, 'none', stroke(L, 37)) + path(td, 'none', stroke(fur, 29));
  a += path(td, 'none', { stroke: ring, 'stroke-width': 29, 'stroke-dasharray': dash, pathLength: 100 });
  a += circle(end[0], end[1], 14.5, RED.dark);
  a += path(td, 'none', { ...stroke('#FFFFFF', 3), opacity: 0.3, transform: 'translate(-6 -4)' });
  // legs
  a += path('M-30 -2C-32 -16 -26 -28 -16 -28C-6 -28 -4 -18 -6 -4Q-18 2 -30 -2Z', RED.dark, stroke(RED.darkLine, 3.4));
  a += path('M30 -2C32 -16 26 -28 16 -28C6 -28 4 -18 6 -4Q18 2 30 -2Z', RED.dark, stroke(RED.darkLine, 3.4));
  // body
  a += path('M-32 -14C-42 -46 -28 -82 0 -82C28 -82 42 -46 32 -14Q0 -2 -32 -14Z', fur, stroke(L, 4));
  a += ellipse(0, -44, 17, 22, lighten(fur, 0.35));
  a += shine(-20, -64, 7, 4, -30, 0.5);
  if (o.scarf) a += scarfWrap(0, -82, 30, o.scarf);
  if (o.bag) a += satchel(-22, -76, 22, -34, o.bag);
  if (o.holding) a += o.holding;
  for (const [x0, y0, x1, y1, b] of armsFor(pose, -66, 26)) a += limb(x0, y0, x1, y1, b, RED.dark, RED.darkLine, RED.dark, 17, 8.5);
  // ears
  for (const sx of [-1, 1]) {
    a += path(`M${sx * 20} -142Q${sx * 26} -178 ${sx * 46} -174Q${sx * 56} -152 ${sx * 44} -128Z`, RED.white, stroke(L, 3.6));
    a += path(`M${sx * 26} -142Q${sx * 30} -166 ${sx * 44} -164Q${sx * 50} -150 ${sx * 42} -134Z`, RED.inner);
  }
  // head with cheek ruffs
  const head = 'M-44 -108C-46 -140 -22 -154 0 -154C22 -154 46 -140 44 -108L56 -98L42 -92C32 -74 -32 -74 -42 -92L-56 -98Z';
  a += path(head, fur, stroke(L, 4));
  a += path('M-54 -98L-42 -92C-34 -80 -20 -78 -10 -84C-8 -94 -18 -106 -34 -106Q-46 -104 -54 -98Z', RED.white) + path('M54 -98L42 -92C34 -80 20 -78 10 -84C8 -94 18 -106 34 -106Q46 -104 54 -98Z', RED.white);
  a += ellipse(0, -96, 15, 11, RED.white);
  a += ellipse(-16, -138, 7, 4.4, RED.white, { transform: 'rotate(-10 -16 -138)' }) + ellipse(16, -138, 7, 4.4, RED.white, { transform: 'rotate(10 16 -138)' });
  a += shine(-22, -142, 9, 5, -25, 0.5);
  a += face({ x: 0, y: -120, s: 0.92, mood: o.mood ?? 'happy', look: o.look, gap: 17 });
  a += path('M-5.5 -109Q0 -106 5.5 -109Q5.5 -104 0 -102Q-5.5 -104 -5.5 -109Z', RED.inner, stroke(RED.darkLine, 1.4));
  a += headwear(o, 0, -118, 44, -120, 17);
  return place(a, x, y, s, o.flip);
}

/* ------------------------------------------------------------------ Kumo the crane */

const CRANE = { body: '#FFFFFF', line: '#9A90BE', dark: '#6A5E86', darkLine: '#3D2C52', cap: '#F47C86', beak: '#F7D48E', leg: '#9C92B8' };

/** Scalloped (feathery) edge through the points, as path commands without the initial M. Positive bulge = to the left of travel. */
function scallops(p: Pt[], bulge: number): string {
  let d = '';
  for (let i = 1; i < p.length; i++) {
    const [x0, y0] = p[i - 1];
    const [x1, y1] = p[i];
    const len = Math.hypot(x1 - x0, y1 - y0) || 1;
    d += `Q${n((x0 + x1) / 2 + ((y1 - y0) / len) * bulge)} ${n((y0 + y1) / 2 - ((x1 - x0) / len) * bulge)} ${n(x1)} ${n(y1)}`;
  }
  return d;
}

export interface KumoOpts extends Omit<CharOpts, 'pose'> {
  /** 'stand' | 'wave' (near wing up) | 'hold' | 'cheer' (both wings up) | 'fly' (side view, centred on the body). */
  pose?: Pose | 'fly';
  /** Red cap colour. */
  cap?: string;
  /** Standing on one leg (the other tucked up). */
  oneLeg?: boolean;
  /** Dark wing-tip / tail feather colour. */
  tips?: string;
}

/**
 * Kumo, a white crane facing right (≈ 215 tall, ≈ 150 wide standing at s = 1; ground point
 * between the feet). Pose 'fly' is ≈ 250 wide, centred on the body. Held items go near (44, -96).
 */
export function kumo(x: number, y: number, o: KumoOpts = {}): string {
  if (o.pose === 'fly') return kumoFly(x, y, o);
  const s = o.s ?? 1;
  const pose = o.pose ?? 'stand';
  const L = CRANE.line;
  const dk = o.tips ?? CRANE.dark;
  const dl = o.tips ? darken(dk, 0.4) : CRANE.darkLine;
  const cap = o.cap ?? CRANE.cap;
  let a = o.shadow === false ? '' : vshadow(4, 0, 46, 8, 0.22);
  // legs
  const leg = (d: string) => path(d, 'none', stroke(darken(CRANE.leg, 0.35), 7)) + path(d, 'none', stroke(CRANE.leg, 3.6));
  a += leg('M-8 -72L-10 -40L-12 -2M-12 -2L-24 0M-12 -2L-2 0M-12 -2L-14 4');
  if (o.oneLeg) a += leg('M10 -72L20 -54L4 -48');
  else a += leg('M10 -72L12 -40L14 -2M14 -2L2 0M14 -2L26 0M14 -2L16 4');
  // raised wing (near) / mirrored behind the body (far)
  const wp: Pt[] = [
    [70, -186],
    [92, -172],
    [101, -150],
    [97, -128],
    [85, -112],
    [68, -104],
    [50, -100],
    [32, -101],
    [14, -106],
    [0, -112],
  ];
  const wingUp = (mirror: boolean): string => {
    const d = `M0 -112C6 -146 34 -176 70 -186${scallops(wp, 5)}Z`;
    const tip = `M70 -186${scallops(wp.slice(0, 5), 5)}C74 -128 64 -160 70 -186Z`;
    const lines = path('M10 -116L50 -104M14 -122L68 -110M22 -132L82 -118M40 -156L94 -150', 'none', { ...stroke(L, 1.6), opacity: 0.45 });
    return g(path(d, mirror ? '#F1EEFA' : CRANE.body) + lines + path(tip, dk, stroke(dl, 2.2)) + path(d, 'none', stroke(L, 3.2)), { transform: mirror ? 'translate(8 0) scale(-1 1) rotate(18 0 -112)' : 'rotate(18 0 -112)' });
  };
  if (pose === 'cheer') a += wingUp(true);
  // tail plume
  a += path(`M-40 -104C-62 -108 -80 -94 -82 -72${scallops([[-82, -72], [-72, -64], [-60, -60], [-48, -64], [-38, -74]], -4)}Z`, dk, stroke(dl, 2.8));
  a += path('M-66 -88Q-72 -80 -72 -72', 'none', { ...stroke('#FFFFFF', 1.8), opacity: 0.4 });
  // body
  a += path('M-52 -98C-56 -126 -28 -142 6 -138C40 -134 58 -112 52 -90C46 -70 12 -64 -16 -68C-38 -72 -50 -84 -52 -98Z', CRANE.body, stroke(L, 4));
  a += shine(-18, -124, 14, 6, -12, 0.8);
  if (o.bag) a += satchel(20, -128, -14, -88, o.bag, 0.9);
  // neck + head
  const neck = 'M28 -126C38 -148 28 -164 34 -182';
  a += path(neck, 'none', stroke(L, 24)) + path(neck, 'none', stroke(CRANE.body, 17));
  a += path(neck, 'none', { stroke: dk, 'stroke-width': 17, 'stroke-dasharray': '0 46 34 100', pathLength: 100 });
  if (o.scarf) a += scarfWrap(31, -134, 18, o.scarf);
  a += path('M52 -190L94 -180L52 -172Z', CRANE.beak, stroke(darken(CRANE.beak, 0.38), 2.6)) + path('M54 -181H84', 'none', { ...stroke(darken(CRANE.beak, 0.38), 1.6), opacity: 0.6 });
  a += circle(34, -190, 25, CRANE.body, stroke(L, 3.6));
  a += ellipse(34, -211, 12, 6.5, cap, stroke(darken(cap, 0.34), 2.2));
  a += shine(22, -202, 6, 3.4, -25, 0.6);
  a += face({ x: 32, y: -190, s: 0.64, mood: o.mood ?? 'happy', look: o.look ?? 0.4, gap: 11 });
  // near wing
  if (pose === 'wave' || pose === 'cheer') a += wingUp(false);
  else if (pose === 'hold') {
    const fp: Pt[] = [
      [52, -104],
      [56, -92],
      [48, -82],
      [32, -80],
      [16, -84],
      [0, -86],
      [-18, -86],
      [-38, -92],
    ];
    const d = `M-38 -120C-4 -134 38 -124 52 -104${scallops(fp, 4)}Z`;
    a += path(d, CRANE.body) + path('M-22 -108q8 7 16 0t16 0t16 0', 'none', { ...stroke(L, 1.6), opacity: 0.45 });
    a += path(`M52 -104${scallops(fp.slice(0, 3), 4)}Q40 -94 52 -104Z`, dk, stroke(dl, 2.2)) + path(d, 'none', stroke(L, 3.2));
  } else {
    const fp: Pt[] = [
      [44, -102],
      [32, -90],
      [16, -86],
      [0, -85],
      [-18, -87],
      [-34, -86],
      [-50, -80],
      [-64, -72],
    ];
    const d = `M-38 -122C-6 -136 34 -126 44 -102${scallops(fp, 4)}Q-56 -100 -38 -122Z`;
    a += path(d, CRANE.body) + path('M-22 -110q8 7 16 0t16 0t16 0M-30 -100q8 6 16 0t16 0', 'none', { ...stroke(L, 1.6), opacity: 0.45 });
    a += path(`M-18 -87${scallops(fp.slice(4), 4)}C-58 -90 -40 -98 -18 -87Z`, dk, stroke(dl, 2.2)) + path(d, 'none', stroke(L, 3.2));
  }
  if (o.holding) a += o.holding;
  a += headwear(o, 34, -190, 25, -190, 11);
  return place(a, x, y, s, o.flip);
}

function kumoFly(x: number, y: number, o: KumoOpts): string {
  const s = o.s ?? 1;
  const L = CRANE.line;
  const dk = o.tips ?? CRANE.dark;
  const dl = o.tips ? darken(dk, 0.4) : CRANE.darkLine;
  const cap = o.cap ?? CRANE.cap;
  const wp: Pt[] = [
    [4, -120],
    [-14, -126],
    [-28, -116],
    [-36, -100],
    [-38, -82],
    [-36, -64],
    [-32, -46],
    [-28, -30],
    [-22, -16],
  ];
  const wing = (fill: string): string => {
    const d = `M14 -18C22 -56 18 -94 4 -120${scallops(wp, -5)}Z`;
    return (
      path(d, fill) +
      path('M6 -24L-24 -34M8 -40L-30 -56M8 -60L-34 -78M6 -84L-30 -102', 'none', { ...stroke(L, 1.6), opacity: 0.45 }) +
      path(`M4 -120${scallops(wp.slice(0, 5), -5)}Q-22 -90 -8 -102Q0 -110 4 -120Z`, dk, stroke(dl, 2.2)) +
      path(d, 'none', stroke(L, 3.2))
    );
  };
  let a = g(wing('#ECE8F8'), { transform: 'translate(26 -6) scale(0.86) rotate(-30 2 -16)' });
  // legs trailing
  a += path('M-46 8L-112 16M-112 16l-8 -4M-112 16l-8 6', 'none', stroke(darken(CRANE.leg, 0.35), 6)) + path('M-46 8L-112 16', 'none', stroke(CRANE.leg, 3));
  // tail + body
  a += path(`M-54 -6C-72 -10 -86 0 -90 12${scallops([[-90, 12], [-80, 18], [-68, 18], [-56, 12]], -4)}Z`, dk, stroke(dl, 2.6));
  a += path('M-62 0C-60 -22 -24 -30 12 -26C40 -22 60 -10 58 2C52 16 14 22 -22 18C-46 16 -64 10 -62 0Z', CRANE.body, stroke(L, 3.6));
  a += shine(-30, -14, 16, 5, -6, 0.8);
  // neck + head forward
  const neck = 'M50 -4C70 -10 84 -14 100 -16';
  a += path(neck, 'none', stroke(L, 18)) + path(neck, 'none', stroke(CRANE.body, 12));
  a += path(neck, 'none', { stroke: dk, 'stroke-width': 12, 'stroke-dasharray': '0 40 44 100', pathLength: 100 });
  a += path('M124 -22L160 -14L124 -8Z', CRANE.beak, stroke(darken(CRANE.beak, 0.38), 2.4));
  a += circle(108, -18, 20, CRANE.body, stroke(L, 3.4));
  a += ellipse(106, -35, 10, 5.5, cap, stroke(darken(cap, 0.34), 2));
  a += face({ x: 106, y: -18, s: 0.52, mood: o.mood ?? 'joy', look: o.look ?? 0.6, gap: 9 });
  if (o.scarf) a += path('M48 -10Q56 4 64 -10L66 0Q56 14 46 0Z', o.scarf, stroke(darken(o.scarf, 0.32), 2.4)) + path('M52 0L38 22L48 24L58 4Z', o.scarf, stroke(darken(o.scarf, 0.32), 2.4));
  if (o.bag) a += satchel(30, -20, 0, 8, o.bag, 0.7);
  a += g(wing(CRANE.body), { transform: 'rotate(-30 2 -16)' });
  if (o.holding) a += o.holding;
  if (o.hat) a += bucketHat(108, -34, 18, o.hat);
  if (o.bow) a += ribbonBow(92, -34, 0.6, o.bow);
  if (o.flower) a += blossom(92, -32, 6, o.flower);
  if (o.glasses) a += roundGlasses(106, -18, 9, 7, o.glasses);
  return place(a, x, y, s, o.flip);
}

/* ------------------------------------------------------------------ Suki the snow monkey */

const MONKEY = { fur: '#CDB6A8', line: '#8F7280', face: '#FFBDB5', faceLine: '#D9827E', hand: '#F2BFB6', belly: '#EFE3DC' };

export interface SukiOpts extends Omit<CharOpts, 'pose'> {
  /** 'stand' | 'wave' | 'hold' | 'cheer' | 'bathe' (up to the shoulders in water; (x, y) is the water surface point). */
  pose?: Pose | 'bathe';
  fur?: string;
  /** Folded towel on the head (colour), or false. */
  towel?: string | false;
  /** A little heap of snow on the head. */
  snowHat?: boolean;
  /** Ripple ring colour around her in 'bathe' (match the water). */
  water?: string;
}

/**
 * Suki, a fluffy snow monkey (≈ 170 tall standing, ≈ 110 wide at s = 1; ground point between the
 * feet). In 'bathe' only head, shoulders and arms show above the water point (x, y) (≈ 120 tall);
 * there the head is the standing head moved down 54, so held items go near (0, 8).
 */
export function suki(x: number, y: number, o: SukiOpts = {}): string {
  const s = o.s ?? 1;
  const pose = o.pose ?? 'stand';
  const bathe = pose === 'bathe';
  const fur = o.fur ?? MONKEY.fur;
  const L = o.fur ? darken(fur, 0.38) : MONKEY.line;
  const handL = darken(MONKEY.hand, 0.32);
  let a = '';
  let up = '';
  if (!bathe) {
    a += o.shadow === false ? '' : vshadow(0, 0, 50, 9, 0.22);
    a += path('M-16 -30V-10M16 -30V-10', 'none', stroke(L, 17)) + path('M-16 -30V-10M16 -30V-10', 'none', stroke(fur, 10));
    a += ellipse(-18, -6, 14, 8, MONKEY.hand, stroke(handL, 3)) + ellipse(18, -6, 14, 8, MONKEY.hand, stroke(handL, 3));
    for (const sx of [-1, 1]) a += path(`M${sx * 28} -68L${sx * 44} -60L${sx * 36} -54L${sx * 46} -44L${sx * 34} -40Z`, fur, stroke(L, 3.2));
    a += path('M-32 -14C-44 -46 -30 -82 0 -82C30 -82 44 -46 32 -14Q0 -2 -32 -14Z', fur, stroke(L, 4));
    a += ellipse(0, -42, 18, 22, MONKEY.belly);
    a += shine(-20, -64, 7, 4, -30, 0.5);
    if (o.bag) a += satchel(-22, -76, 22, -34, o.bag);
  }
  // head: cheek fluff, ears, round head with a tuft, pink heart face
  for (const sx of [-1, 1]) up += path(`M${sx * 26} -136L${sx * 50} -116L${sx * 40} -112L${sx * 50} -98L${sx * 36} -98L${sx * 40} -86L${sx * 20} -94Z`, fur, stroke(L, 3.2));
  for (const sx of [-1, 1]) up += circle(sx * 43, -124, 10, MONKEY.face, stroke(MONKEY.faceLine, 2.6)) + circle(sx * 44, -124, 4.6, darken(MONKEY.face, 0.12));
  up += path('M-13 -150L-7 -168L0 -154L7 -167L12 -149Z', fur, stroke(L, 3));
  up += circle(0, -118, 39, fur, stroke(L, 4));
  up += path('M0 -84C-28 -84 -37 -102 -32 -118C-28 -132 -12 -136 0 -127C12 -136 28 -132 32 -118C37 -102 28 -84 0 -84Z', MONKEY.face, stroke(MONKEY.faceLine, 2.6));
  up += shine(-20, -144, 9, 5, -25, 0.55);
  up += face({ x: 0, y: -112, s: 0.82, mood: o.mood ?? 'happy', look: o.look, gap: 12, blush: '#FF8C9C' });
  up += path('M-3 -104h6', 'none', { ...stroke(MONKEY.faceLine, 2), opacity: 0.55 });
  if (o.scarf) up += scarfWrap(0, -82, 30, o.scarf);
  if (o.snowHat) up += puff([[-12, -158, 10], [4, -162, 12], [18, -156, 8]], '#FFFFFF', V.snowLine, 2.6);
  if (o.towel) {
    const t = o.towel;
    const tl = darken(t, 0.34);
    up += g(rect(-24, -8, 48, 16, 5, t, stroke(tl, 2.6)) + path('M-24 -2H24M-24 3H24', 'none', stroke(lighten(t, 0.55), 2.4)) + path('M-18 -8V8M18 -8V8', 'none', { ...stroke(tl, 1.4), opacity: 0.4 }), { transform: 'translate(4 -158) rotate(-8)' });
  }
  up += headwear(o, 0, -118, 40, -112, 12);
  if (bathe) {
    a += path('M-46 10C-46 -14 -26 -26 0 -26C26 -26 46 -14 46 10Z', fur, stroke(L, 4)) + ellipse(0, -2, 16, 12, MONKEY.belly);
    a += g(up, { transform: 'translate(0 54)' });
    if (o.holding) a += g(o.holding, { transform: 'translate(0 54)' });
    a += limb(-34, -12, -60, 2, -8, fur, L, MONKEY.hand, 17, 8) + limb(34, -12, 60, 2, 8, fur, L, MONKEY.hand, 17, 8);
    const wc = o.water ?? '#CDEFF0';
    a += ellipse(0, 7, 72, 13, wc, { opacity: 0.95 }) + path('M-62 4Q0 18 62 4', 'none', { ...stroke('#FFFFFF', 3), opacity: 0.9 }) + path('M-84 8q8 -6 16 0M68 8q8 -6 16 0', 'none', { ...stroke('#FFFFFF', 2.6), opacity: 0.8 });
    return place(a, x, y, s, o.flip);
  }
  a += up;
  if (o.holding) a += o.holding;
  for (const [x0, y0, x1, y1, b] of armsFor(pose, -68, 28)) a += limb(x0, y0, x1, y1, b, fur, L, MONKEY.hand, 17, 8);
  return place(a, x, y, s, o.flip);
}

/* ------------------------------------------------------------------ Goldie the koi */

export interface GoldieOpts {
  s?: number;
  mood?: Mood;
  look?: number;
  /** true = faces left. */
  flip?: boolean;
  /** 'swim' (level, default), 'jump' (arched up out of the water) or 'peek' (head out of the water at (x, y)). */
  pose?: 'swim' | 'jump' | 'peek';
  /** Patch colour (gold/orange by default). */
  color?: string;
  /** Body base colour. */
  body?: string;
  /** Number of colour patches (0–5). Default 3. */
  spots?: number;
  /** Fin + tail colour. */
  fin?: string;
  bow?: string | false;
  flower?: string | false;
  /** Water colour for the ring in 'peek'. */
  water?: string;
}

const KOI_SPOTS: Array<[number, number, number, number, number]> = [
  [-16, -18, 17, 12, -10],
  [26, -22, 13, 10, 12],
  [2, 12, 15, 10, 6],
  [-38, 4, 10, 9, 0],
  [44, 8, 9, 7, -10],
];

/** Goldie, a koi centred on its body at (x, y), facing right (≈ 180 wide × 100 tall at s = 1). */
export function goldie(x: number, y: number, o: GoldieOpts = {}): string {
  const s = o.s ?? 1;
  const color = o.color ?? '#FFA36B';
  const body = o.body ?? '#FFF6EC';
  const L = darken(color, 0.42);
  const fin = o.fin ?? '#FFC9A8';
  const fl = darken(fin, 0.34);
  const pose = o.pose ?? 'swim';
  if (pose === 'peek') return goldiePeek(x, y, o);
  let a = '';
  // tail + fins (behind)
  a += path('M-50 0C-70 -20 -92 -42 -116 -38C-104 -20 -100 -6 -104 0C-100 6 -104 20 -116 38C-92 42 -70 20 -50 0Z', fin, { ...stroke(fl, 3), opacity: 0.95 });
  a += path('M-60 -4L-100 -28M-60 0L-98 0M-60 4L-100 28', 'none', { ...stroke('#FFFFFF', 2), opacity: 0.6 });
  a += path('M-26 -30C-18 -56 14 -60 30 -36C10 -40 -6 -38 -26 -30Z', fin, stroke(fl, 2.6));
  a += path('M-14 30C-24 52 -10 66 6 60C0 50 2 40 6 32Z', fin, stroke(fl, 2.6));
  // body
  const bd = 'M-58 0C-52 -26 -12 -38 20 -36C48 -34 68 -18 68 0C68 18 48 34 20 36C-12 38 -52 26 -58 0Z';
  a += path(bd, body, stroke(L, 3.6));
  const k = Math.max(0, Math.min(5, o.spots ?? 3));
  for (const [sx, sy, rx, ry, rot] of KOI_SPOTS.slice(0, k)) a += ellipse(sx, sy, rx, ry, color, { transform: `rotate(${rot} ${sx} ${sy})` });
  let sc = '';
  for (let col = 0; col < 4; col++) for (const row of [-10, 8]) sc += `M${-36 + col * 16 + (row > 0 ? 8 : 0) - 6} ${row}a6 6 0 0 0 12 0`;
  a += path(sc, 'none', { ...stroke('#FFFFFF', 2), opacity: 0.55 });
  a += path(bd, 'none', stroke(L, 3.6));
  a += shine(-10, -24, 18, 5, -6, 0.6);
  // side fin
  a += path('M14 10C2 22 -2 36 6 40C16 34 22 24 22 12Z', fin, stroke(fl, 2.6));
  // whiskers
  a += path('M64 8C72 12 74 20 68 22M62 12C66 20 62 26 58 24', 'none', stroke(L, 2.2));
  a += face({ x: 40, y: -6, s: 0.66, mood: o.mood ?? 'happy', look: o.look ?? 0.6, gap: 11 });
  if (o.bow) a += ribbonBow(22, -36, 0.85, o.bow);
  if (o.flower) a += blossom(10, -38, 9, o.flower);
  if (pose === 'jump') {
    const drops = circle(-110, 52, 6, '#FFFFFF', stroke('#BFE8F0', 2)) + circle(-90, 70, 4.5, '#FFFFFF', stroke('#BFE8F0', 2)) + circle(-124, 76, 3.6, '#FFFFFF', stroke('#BFE8F0', 1.6));
    return place(g(a, { transform: 'rotate(-28)' }) + drops, x, y, s, o.flip);
  }
  return place(a, x, y, s, o.flip);
}

/** Goldie popping her head out of the water at (x, y) (front view, ≈ 140 wide × 70 tall above the water at s = 1). */
function goldiePeek(x: number, y: number, o: GoldieOpts): string {
  const s = o.s ?? 1;
  const color = o.color ?? '#FFA36B';
  const body = o.body ?? '#FFF6EC';
  const L = darken(color, 0.42);
  const fin = o.fin ?? '#FFC9A8';
  const fl = darken(fin, 0.34);
  const k = Math.max(0, Math.min(5, o.spots ?? 3));
  let a = '';
  for (const sx of [-1, 1]) a += path(`M${sx * 28} 2C${sx * 46} -10 ${sx * 64} -8 ${sx * 72} 4C${sx * 58} 10 ${sx * 44} 10 ${sx * 28} 8Z`, fin, stroke(fl, 2.6)) + path(`M${sx * 36} 3L${sx * 62} 0`, 'none', { ...stroke('#FFFFFF', 1.8), opacity: 0.6 });
  const hd = 'M-36 12C-38 -24 -20 -54 0 -54C20 -54 38 -24 36 12Z';
  a += path(hd, body, stroke(L, 3.4));
  if (k > 0) a += path('M-26 -36C-16 -54 14 -56 26 -40C14 -30 -8 -28 -26 -36Z', color);
  if (k > 1) a += ellipse(-22, -6, 9, 7, color, { transform: 'rotate(-20 -22 -6)' });
  if (k > 2) a += ellipse(23, -12, 8, 6, color, { transform: 'rotate(20 23 -12)' });
  if (k > 3) a += ellipse(-12, 6, 6, 4.5, color);
  if (k > 4) a += ellipse(16, 6, 6, 4.5, color);
  a += path(hd, 'none', stroke(L, 3.4));
  a += shine(-14, -40, 8, 4, -30, 0.6);
  a += face({ x: 0, y: -20, s: 0.74, mood: o.mood ?? 'happy', look: o.look, gap: 13 });
  a += path('M-9 -4C-20 0 -24 8 -18 12M9 -4C20 0 24 8 18 12', 'none', stroke(L, 2.2));
  if (o.bow) a += ribbonBow(16, -50, 0.8, o.bow);
  if (o.flower) a += blossom(-18, -48, 9, o.flower);
  const wc = o.water ?? V.water;
  a += ellipse(0, 12, 70, 13, wc) + path('M-62 10Q0 24 62 10', 'none', stroke('#FFFFFF', 3)) + path('M-82 14q8 -6 16 0M66 14q8 -6 16 0', 'none', { ...stroke('#FFFFFF', 2.4), opacity: 0.85 });
  a += circle(-48, -12, 4, '#FFFFFF', stroke('#BFE8F0', 1.6)) + circle(50, -18, 3.2, '#FFFFFF', stroke('#BFE8F0', 1.4)) + circle(40, -30, 2.4, '#FFFFFF');
  return place(a, x, y, s, o.flip);
}

/* ------------------------------------------------------------------ small creatures: koi */

/** Little koi seen from above, centred on (x, y), head pointing along `rot` (0 = right). ≈ 90 long at s = 1. */
export function koi(x: number, y: number, s = 1, o: { color?: string; body?: string; spots?: number; rot?: number } = {}): string {
  const color = o.color ?? '#FFA36B';
  const body = o.body ?? '#FFF6EC';
  const L = darken(color, 0.4);
  let a = path('M-30 0C-40 -8 -48 -18 -56 -16C-52 -6 -52 6 -56 16C-48 18 -40 8 -30 0Z', lighten(color, 0.35), { ...stroke(L, 2.2), opacity: 0.95 });
  a += path('M12 -8C8 -20 0 -24 -4 -20C0 -16 4 -12 6 -8ZM12 8C8 20 0 24 -4 20C0 16 4 12 6 8Z', lighten(color, 0.35), stroke(L, 2));
  const bd = 'M34 0C34 -10 16 -15 -2 -12C-16 -9 -28 -4 -34 0C-28 4 -16 9 -2 12C16 15 34 10 34 0Z';
  a += path(bd, body, stroke(L, 2.6));
  const k = Math.max(0, Math.min(3, o.spots ?? 2));
  for (const [sx, sy, rx, ry] of ([[14, 0, 12, 8], [-8, -2, 9, 6], [-20, 2, 6, 4]] as const).slice(0, k)) a += ellipse(sx, sy, rx, ry, color);
  a += path(bd, 'none', stroke(L, 2.6));
  a += circle(26, -6, 2.4, P.ink) + circle(26, 6, 2.4, P.ink) + ellipse(6, -5, 10, 2.6, '#FFFFFF', { opacity: 0.6 });
  return place(a, x, y, s, false, o.rot ?? 0);
}

/** Scene centres of the koi in `koiGroup(x, y, o)` (they swim round in a ring). */
export function koiPoints(x: number, y: number, count: number, o: { radius?: number; ry?: number; start?: number } = {}): Pt[] {
  const r = o.radius ?? 60;
  const ry = o.ry ?? r * 0.55;
  const k = Math.max(0, count);
  return range(k).map((i) => {
    const ang = (((o.start ?? -90) + (i * 360) / Math.max(1, k)) * Math.PI) / 180;
    return [n(x + Math.cos(ang) * r), n(y + Math.sin(ang) * ry)] as Pt;
  });
}

/** `count` little koi swimming round in a ring centred on (x, y) (pond seen from above). */
export function koiGroup(x: number, y: number, o: { count?: number; colors?: string[]; s?: number; radius?: number; ry?: number; start?: number; clockwise?: boolean } = {}): string {
  const cols = o.colors ?? ['#FFA36B', '#F47C86', '#FFD66B', '#FFFFFF'];
  const count = o.count ?? 3;
  const r = o.radius ?? 60;
  const ry = o.ry ?? r * 0.55;
  return koiPoints(x, y, count, o)
    .map(([px, py], i) => {
      const ang = (Math.atan2((py - y) / ry, (px - x) / r) * 180) / Math.PI;
      const heading = o.clockwise === false ? ang - 90 : ang + 90;
      const c = cols[i % cols.length];
      return koi(px, py, o.s ?? 0.6, c === '#FFFFFF' ? { color: '#F47C86', body: '#FFFFFF', spots: 1, rot: heading } : { color: c, rot: heading });
    })
    .join('');
}

/* ------------------------------------------------------------------ sparrows */

/** Round little sparrow standing on (x, base) facing left (or flying when `fly`). ≈ 46 wide × 40 tall at s = 1. */
export function sparrow(x: number, base: number, s = 1, o: { color?: string; cap?: string; flip?: boolean; mood?: Mood; fly?: boolean; scarf?: string | false } = {}): string {
  const c = o.color ?? '#E6BC98';
  const cap = o.cap ?? '#B98468';
  const L = darken(c, 0.42);
  let a = '';
  if (!o.fly) a += vshadow(0, 0, 14, 3, 0.2) + path('M-4 -2v-6M4 -2v-6', 'none', stroke('#C99A7E', 2.4));
  a += path('M14 -18L32 -28L30 -14Z', cap, stroke(darken(cap, 0.36), 2.4));
  a += circle(0, -20, 18, c, stroke(L, 3));
  a += path('M-17 -26C-14 -38 6 -42 16 -30C8 -34 -6 -34 -17 -26Z', cap, stroke(darken(cap, 0.36), 2));
  a += ellipse(-4, -12, 11, 8, '#FFF6EA');
  a += ellipse(-8, -18, 7, 6, '#FFFFFF', { opacity: 0.9 });
  if (o.fly) a += path('M2 -24C6 -48 24 -54 32 -48C24 -40 22 -30 12 -22Z', cap, stroke(darken(cap, 0.36), 2.4)) + path('M10 -32l10 -10M14 -28l12 -8', 'none', { ...stroke('#FFF1E2', 1.8) });
  else a += path('M6 -22C16 -24 22 -14 16 -6C10 -8 6 -14 6 -22Z', cap, stroke(darken(cap, 0.36), 2.2)) + path('M10 -18l6 4M10 -13l5 3', 'none', { ...stroke('#FFF1E2', 1.6) });
  a += face({ x: -6, y: -24, s: 0.4, mood: o.mood ?? 'happy', gap: 12, blush: P.pink });
  a += path('M-20 -24L-27 -21L-20 -18Z', V.gold, stroke(V.goldDeep, 1.6));
  if (o.scarf) a += path('M-14 -8Q0 0 14 -8L14 -3Q0 6 -14 -3Z', o.scarf, stroke(darken(o.scarf, 0.32), 1.8));
  return place(a, x, base, s, !!o.flip);
}

/** Scene points of `sparrows(x, y, o)`: a perched row (spacing `gap`) or a loose flying flock. */
export function sparrowPoints(x: number, y: number, count: number, o: { gap?: number; fly?: boolean; seed?: number; s?: number } = {}): Pt[] {
  const s = o.s ?? 1;
  const k = Math.max(0, count);
  if (o.fly) {
    const r = rng(o.seed ?? 4);
    return range(k).map((i) => [n(x + i * 46 * s + (r() - 0.5) * 12 * s), n(y + (i % 2 ? 18 : -10) * s + (r() - 0.5) * 10 * s)] as Pt);
  }
  const gap = o.gap ?? 44 * s;
  return range(k).map((i) => [n(x + i * gap), n(y)] as Pt);
}

/** `count` sparrows from (x, y): perched in a row on a line at y (default) or flying when `fly`. */
export function sparrows(x: number, y: number, o: { count?: number; gap?: number; fly?: boolean; seed?: number; s?: number; colors?: string[]; flip?: boolean; mood?: Mood } = {}): string {
  const cols = o.colors ?? ['#E6BC98'];
  return sparrowPoints(x, y, o.count ?? 3, o)
    .map(([px, py], i) => sparrow(px, py + (o.fly ? 20 * (o.s ?? 1) : 0), o.s ?? 1, { color: cols[i % cols.length], fly: o.fly, flip: o.flip ?? i % 3 === 2, mood: o.mood }))
    .join('');
}

/* ------------------------------------------------------------------ butterflies */

/** Butterfly centred on (x, y). ≈ 56 wide at s = 1. */
export function butterfly(x: number, y: number, s = 1, o: { wing?: string; wing2?: string; dots?: boolean; rot?: number } = {}): string {
  const w1 = o.wing ?? '#FFB8D6';
  const w2 = o.wing2 ?? lighten(w1, 0.35);
  const L = darken(w1, 0.38);
  let a = '';
  for (const sx of [-1, 1]) {
    a += ellipse(sx * 13, -8, 14, 11, w1, { ...stroke(L, 2.4), transform: `rotate(${sx * -24} ${sx * 13} -8)` });
    a += ellipse(sx * 10, 9, 9.5, 8, w2, { ...stroke(L, 2.4), transform: `rotate(${sx * 22} ${sx * 10} 9)` });
    if (o.dots !== false) a += circle(sx * 15, -9, 3.6, '#FFFFFF', { opacity: 0.85 }) + circle(sx * 10, 10, 2.4, '#FFFFFF', { opacity: 0.8 });
  }
  a += ellipse(0, 0, 3.4, 13, P.inkSoft) + path('M-1 -12Q-6 -22 -10 -22M1 -12Q6 -22 10 -22', 'none', stroke(P.inkSoft, 1.8));
  return place(a, x, y, s, false, o.rot ?? 0);
}

/** Scene centres of `butterflies(seed, count, box)`. */
export function butterflyPoints(seed: number, count: number, box: Box): Pt[] {
  return scatter(seed, count, box, 50).map(([px, py]) => [n(px), n(py)] as Pt);
}

/** `count` butterflies scattered (deterministically) in a box, colours cycling. */
export function butterflies(seed: number, count: number, box: Box, o: { colors?: string[]; s?: number } = {}): string {
  const cols = o.colors ?? ['#FFB8D6', '#FFE38A', '#B9E8FF', '#D8C6FF'];
  const r = rng(seed + 9);
  return butterflyPoints(seed, count, box)
    .map(([px, py], i) => butterfly(px, py, o.s ?? 0.8, { wing: cols[i % cols.length], rot: (r() - 0.5) * 40 }))
    .join('');
}

/* ------------------------------------------------------------------ ducklings */

/** Fluffy duckling on (x, base) facing right; `swim` puts it on the water (body only). ≈ 48 wide × 46 tall at s = 1. */
export function duckling(x: number, base: number, s = 1, o: { color?: string; mood?: Mood; flip?: boolean; swim?: boolean; bow?: string | false } = {}): string {
  const c = o.color ?? '#FFE38A';
  const L = darken(c, 0.42);
  let a = '';
  if (!o.swim) a += vshadow(0, 0, 18, 3.5, 0.2) + path('M-6 -2l-3 -6M6 -2l3 -6', 'none', stroke('#F2A35A', 2.6)) + path('M-12 0h8M2 0h8', 'none', stroke('#F2A35A', 3));
  const by = o.swim ? 6 : 0;
  a += path(`M-22 ${-14 + by}C-24 ${-28 + by} -6 ${-32 + by} 8 ${-26 + by}C18 ${-22 + by} 22 ${-12 + by} 18 ${-6 + by}C10 ${2 + by} -16 ${2 + by} -22 ${-8 + by}L-28 ${-18 + by}Z`, c, stroke(L, 2.8));
  a += path(`M-10 ${-18 + by}C-2 ${-24 + by} 8 ${-20 + by} 8 ${-12 + by}C0 ${-10 + by} -6 ${-12 + by} -10 ${-18 + by}Z`, darken(c, 0.08), stroke(L, 2));
  a += circle(10, -36 + by, 13, c, stroke(L, 2.8));
  a += path(`M6 ${-49 + by}q2 -6 6 -4M8 ${-49 + by}q-4 -6 -8 -2`, 'none', stroke(L, 2));
  a += face({ x: 10, y: -38 + by, s: 0.36, mood: o.mood ?? 'happy', gap: 11, blush: P.pink });
  a += path(`M20 ${-33 + by}Q30 ${-34 + by} 30 ${-29 + by}Q26 ${-25 + by} 19 ${-28 + by}Z`, '#FFAE6B', stroke('#D9804A', 1.6));
  a += shine(4, -44 + by, 4, 2.4, -30, 0.7);
  if (o.bow) a += ribbonBow(2, -48 + by, 0.42, o.bow);
  if (o.swim) a += path('M-30 2Q-15 -4 0 2T30 2', 'none', { ...stroke('#FFFFFF', 2.6), opacity: 0.9 });
  return place(a, x, base, s, !!o.flip);
}

/** Mama duck on (x, base) facing right (≈ 100 wide × 85 tall at s = 1). */
export function mamaDuck(x: number, base: number, s = 1, o: { color?: string; mood?: Mood; flip?: boolean; swim?: boolean; scarf?: string | false } = {}): string {
  const c = o.color ?? '#FFFFFF';
  const L = '#A99FC6';
  const by = o.swim ? 12 : 0;
  let a = '';
  if (!o.swim) a += vshadow(0, 0, 36, 6, 0.2) + path('M-10 -4l-4 -8M10 -4l4 -8', 'none', stroke('#F2A35A', 3.6)) + path('M-22 0h14M4 0h14', 'none', stroke('#F2A35A', 4.4));
  a += path(`M-46 ${-30 + by}C-50 ${-56 + by} -12 ${-62 + by} 16 ${-50 + by}C34 ${-42 + by} 40 ${-24 + by} 34 ${-12 + by}C22 ${4 + by} -30 ${4 + by} -44 ${-14 + by}L-58 ${-38 + by}Z`, c, stroke(L, 3.4));
  a += path(`M-22 ${-36 + by}C-6 ${-48 + by} 14 ${-40 + by} 16 ${-26 + by}C0 ${-22 + by} -12 ${-26 + by} -22 ${-36 + by}Z`, '#F2EEFB', stroke(L, 2.4));
  a += path(`M18 ${-46 + by}C20 ${-60 + by} 22 ${-66 + by} 22 ${-72 + by}`, 'none', stroke(L, 22)) + path(`M18 ${-46 + by}C20 ${-60 + by} 22 ${-66 + by} 22 ${-72 + by}`, 'none', stroke(c, 15));
  a += circle(24, -80, 20, c, stroke(L, 3.2));
  if (o.scarf) a += path(`M8 ${-58 + by}Q22 ${-48 + by} 36 ${-58 + by}L36 ${-50 + by}Q22 ${-40 + by} 8 ${-50 + by}Z`, o.scarf, stroke(darken(o.scarf, 0.32), 2.2));
  a += face({ x: 24, y: -82, s: 0.52, mood: o.mood ?? 'happy', gap: 11, blush: P.pink });
  a += path('M40 -76Q56 -78 56 -70Q50 -64 40 -68Z', '#FFAE6B', stroke('#D9804A', 2));
  a += shine(14, -92, 6, 3.4, -30, 0.6);
  if (o.swim) a += path('M-60 2Q-30 -6 0 2T60 2', 'none', { ...stroke('#FFFFFF', 3), opacity: 0.9 });
  return place(a, x, base, s, !!o.flip);
}

/** Scene ground points of `ducklingLine(x, base, o)`: the line trails behind (to the left of) x. */
export function ducklingPoints(x: number, base: number, count: number, o: { gap?: number; s?: number; mama?: boolean; flip?: boolean } = {}): Pt[] {
  const s = o.s ?? 1;
  const gap = o.gap ?? 52 * s;
  const dir = o.flip ? 1 : -1;
  const start = o.mama ? 92 * s : 0;
  return range(Math.max(0, count)).map((i) => [n(x + dir * (start + i * gap)), n(base)] as Pt);
}

/** A line of `count` ducklings walking (or swimming) to the right, optionally led by mama at (x, base). */
export function ducklingLine(x: number, base: number, o: { count?: number; gap?: number; s?: number; mama?: boolean; swim?: boolean; flip?: boolean; colors?: string[]; mood?: Mood } = {}): string {
  const s = o.s ?? 1;
  const cols = o.colors ?? ['#FFE38A'];
  let a = o.mama ? mamaDuck(x, base, s, { swim: o.swim, flip: o.flip, mood: o.mood }) : '';
  a += ducklingPoints(x, base, o.count ?? 3, o)
    .map(([px, py], i) => duckling(px, py, s * 0.9, { color: cols[i % cols.length], swim: o.swim, flip: o.flip, mood: o.mood }))
    .join('');
  return a;
}

export { P };
