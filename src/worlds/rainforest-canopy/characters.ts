/**
 * Rainforest Canopy — the jungle cast.
 *
 *  - Mango  — a cheerful toucan with a big rainbow beak (the main character).
 *  - Snooze — a sleepy, cuddly sloth who loves hanging from branches.
 *  - Pepper — a little tree frog (colour, spots and toe pads are parameters).
 *  - Bongo  — a calm, chunky capybara who likes things sitting on his head.
 *  - Luna   — a playful jaguar cub with rosette spots.
 *  - Zip    — a tiny, speedy hummingbird.
 * Plus background creatures: butterflies, parrots, leaf-cutter ants and river fish, each with a
 * helper that returns their scene points for counting badges.
 *
 * Every character is drawn around a local anchor and placed with `place()`. Standing characters
 * use their ground point (0,0); Snooze's 'hang' pose uses the branch line his paws grip; flying
 * ones (Zip, Mango 'fly', butterflies, flying parrots, fish) use their body centre. All faces come
 * from the shared `face()` so they match the rest of Little Wonder.
 */
import { P, circle, darken, ellipse, face, g, lighten, n, path, polar, range, rect, rng, scatter, shine, sparkle, stroke } from '../../art/kit.ts';
import type { Mood } from '../../art/kit.ts';
import { J, blossom, bigLeaf, jshadow, leaflet, mangoFruit, place, smooth } from './props.ts';

type Pt = [number, number];

export type Pose = 'stand' | 'wave' | 'hold' | 'cheer';

export interface JungleCharOpts {
  s?: number;
  mood?: Mood;
  /** Pupils: -1 looks left, 1 looks right. */
  look?: number;
  /** Mirror the character (faces the other way). */
  flip?: boolean;
  pose?: Pose;
  /** Something held in front (local coords, drawn over the body, under the arms). */
  holding?: string;
  shadow?: boolean;
  /** Explorer sun hat colour, or false for none. */
  hat?: string | false;
  /** Neck bandana colour, or false. */
  scarf?: string | false;
  /** Satchel bag colour (strap across the body), or false. */
  bag?: string | false;
  /** Flower tucked on the head (colour), or false. */
  flower?: string | false;
  /** Round glasses (frame colour), or false. */
  glasses?: string | false;
}

/* ------------------------------------------------------------------ accessories */

/** Explorer sun hat sitting on a head top at (cx, top), half-width hw, with a band and a leaf. */
export function explorerHat(cx: number, top: number, hw: number, color: string, band: string = J.coral): string {
  const ln = darken(color, 0.36);
  return (
    ellipse(cx, top + hw * 0.08, hw * 1.42, hw * 0.3, color, stroke(ln, 3.4)) +
    path(`M${n(cx - hw * 0.78)} ${n(top + hw * 0.06)}C${n(cx - hw * 0.82)} ${n(top - hw * 0.86)} ${n(cx + hw * 0.82)} ${n(top - hw * 0.86)} ${n(cx + hw * 0.78)} ${n(top + hw * 0.06)}Z`, color, stroke(ln, 3.4)) +
    path(`M${n(cx - hw * 0.78)} ${n(top - hw * 0.08)}Q${n(cx)} ${n(top + hw * 0.06)} ${n(cx + hw * 0.78)} ${n(top - hw * 0.08)}`, 'none', stroke(darken(band, 0.3), hw * 0.24)) +
    path(`M${n(cx - hw * 0.78)} ${n(top - hw * 0.08)}Q${n(cx)} ${n(top + hw * 0.06)} ${n(cx + hw * 0.78)} ${n(top - hw * 0.08)}`, 'none', stroke(band, hw * 0.15)) +
    leaflet(cx + hw * 0.5, top - hw * 0.06, hw * 0.2, 40, J.leafDeep) +
    path(`M${n(cx - hw * 0.44)} ${n(top - hw * 0.46)}Q${n(cx - hw * 0.2)} ${n(top - hw * 0.62)} ${n(cx + hw * 0.1)} ${n(top - hw * 0.6)}`, 'none', { ...stroke('#FFFFFF', 3), opacity: 0.55 })
  );
}

/** Neck bandana tied around a neck centred on (cx, y), half-width hw; the point hangs in front. */
export function bandana(cx: number, y: number, hw: number, color: string, dots = true): string {
  const ln = darken(color, 0.34);
  return (
    path(`M${n(cx - hw)} ${n(y - 4)}Q${n(cx)} ${n(y + 8)} ${n(cx + hw)} ${n(y - 4)}L${n(cx + hw + 2)} ${n(y + 6)}Q${n(cx)} ${n(y + 20)} ${n(cx - hw - 2)} ${n(y + 6)}Z`, color, stroke(ln, 3.2)) +
    path(`M${n(cx - hw * 0.5)} ${n(y + 8)}L${n(cx)} ${n(y + hw * 0.9 + 8)}L${n(cx + hw * 0.5)} ${n(y + 8)}Z`, color, stroke(ln, 3.2)) +
    (dots ? circle(cx - hw * 0.12, y + 16, 2.4, '#FFFFFF', { opacity: 0.85 }) + circle(cx + hw * 0.14, y + 22, 2.2, '#FFFFFF', { opacity: 0.85 }) + circle(cx + hw * 0.55, y + 6, 2.2, '#FFFFFF', { opacity: 0.85 }) + circle(cx - hw * 0.6, y + 6, 2.2, '#FFFFFF', { opacity: 0.85 }) : '')
  );
}

/** A satchel: strap from the shoulder (x0, y0) to a bag centred on (x1, y1). */
export function satchel(x0: number, y0: number, x1: number, y1: number, color: string): string {
  const ln = darken(color, 0.36);
  return (
    path(`M${n(x0)} ${n(y0)}L${n(x1 + 4)} ${n(y1 - 8)}`, 'none', stroke(ln, 7)) +
    path(`M${n(x0)} ${n(y0)}L${n(x1 + 4)} ${n(y1 - 8)}`, 'none', stroke(lighten(color, 0.15), 3.5)) +
    rect(x1 - 17, y1 - 12, 34, 26, 7, color, stroke(ln, 3)) +
    path(`M${n(x1 - 17)} ${n(y1 - 4)}Q${n(x1)} ${n(y1 + 6)} ${n(x1 + 17)} ${n(y1 - 4)}V${n(y1 - 6)}Q${n(x1 + 17)} ${n(y1 - 12)} ${n(x1 + 10)} ${n(y1 - 12)}H${n(x1 - 10)}Q${n(x1 - 17)} ${n(y1 - 12)} ${n(x1 - 17)} ${n(y1 - 6)}Z`, lighten(color, 0.2), stroke(ln, 2.6)) +
    circle(x1, y1 + 1, 3, J.lemon, stroke(darken(J.lemon, 0.34), 1.6))
  );
}

/** Round glasses with lenses centred on (cx ± gap, y), lens radius r. */
export function specs(cx: number, y: number, gap: number, r: number, color: string): string {
  return (
    circle(cx - gap, y, r, '#FFFFFF', { ...stroke(color, Math.max(2.4, r * 0.28)), 'fill-opacity': 0.25 }) +
    circle(cx + gap, y, r, '#FFFFFF', { ...stroke(color, Math.max(2.4, r * 0.28)), 'fill-opacity': 0.25 }) +
    path(`M${n(cx - gap + r)} ${n(y - 1)}Q${n(cx)} ${n(y - r * 0.4)} ${n(cx + gap - r)} ${n(y - 1)}`, 'none', stroke(color, Math.max(2, r * 0.22)))
  );
}

/** Head accessories for a head centred on (cx, cy) with radius hr: glasses on the eyes at eyeY, flower, hat. */
function headwear(o: Pick<JungleCharOpts, 'hat' | 'flower' | 'glasses'>, cx: number, cy: number, hr: number, eyeY: number, eyeGap: number, eyeS = 1): string {
  let a = '';
  if (o.glasses) a += specs(cx, eyeY, eyeGap, 10.5 * eyeS, o.glasses);
  if (o.flower && !o.hat) a += blossom(cx - hr * 0.62, cy - hr * 0.72, hr * 0.24, o.flower);
  if (o.hat) a += explorerHat(cx, cy - hr * 0.84, hr * 0.86, o.hat) + (o.flower ? blossom(cx - hr * 0.62, cy - hr * 0.86, hr * 0.2, o.flower) : '');
  return a;
}

/** A stroked limb from the shoulder to a round paw. */
function limb(x0: number, y0: number, x1: number, y1: number, bend: number, fill: string, line: string, hand: string, w = 18, hr = 8): string {
  const d = `M${n(x0)} ${n(y0)}Q${n((x0 + x1) / 2 + bend)} ${n((y0 + y1) / 2)} ${n(x1)} ${n(y1)}`;
  return path(d, 'none', stroke(line, w)) + path(d, 'none', stroke(fill, w - 7)) + circle(x1, y1, hr, hand, stroke(line, 3));
}

/** Arm end points for a pose: [left, right] as [x0, y0, x1, y1, bend]. */
function armsFor(pose: Pose, sy: number, sx: number, reach = 1): Array<[number, number, number, number, number]> {
  const r = reach;
  switch (pose) {
    case 'wave':
      return [
        [-sx, sy, -sx - 12 * r, sy + 30 * r, -4],
        [sx, sy, sx + 38 * r, sy - 44 * r, 12],
      ];
    case 'cheer':
      return [
        [-sx, sy, -sx - 38 * r, sy - 44 * r, -12],
        [sx, sy, sx + 38 * r, sy - 44 * r, 12],
      ];
    case 'hold':
      return [
        [-sx, sy, -12, sy + 24 * r, -8],
        [sx, sy, 12, sy + 24 * r, 8],
      ];
    default:
      return [
        [-sx, sy, -sx - 12 * r, sy + 30 * r, -4],
        [sx, sy, sx + 12 * r, sy + 30 * r, 4],
      ];
  }
}

/** Three little curved claws at a paw (x, y), pointing at `rot` degrees (0 = down). */
function claws(x: number, y: number, rot: number, color = '#FFF4E2', line = '#A88A6E', len = 9): string {
  let a = '';
  for (const dx of [-5, 0, 5]) a += path(`M${dx} 0q${n(len * 0.2)} ${n(len)} ${n(-len * 0.45)} ${n(len)}`, 'none', stroke(line, 5)) + path(`M${dx} 0q${n(len * 0.2)} ${n(len)} ${n(-len * 0.45)} ${n(len)}`, 'none', stroke(color, 2.4));
  return g(a, { transform: `translate(${n(x)} ${n(y)}) rotate(${n(rot)})` });
}

/** Floating "Z z z" for sleepy characters, starting at (x, y) and rising to the upper right. */
export function zzz(x: number, y: number, s = 1, color: string = J.lilac): string {
  const ln = darken(color, 0.36);
  let a = '';
  for (const [dx, dy, k] of [
    [0, 0, 1],
    [22, -24, 0.78],
    [38, -44, 0.6],
  ] as const) {
    const w = 16 * k;
    const d = `M${n(dx - w / 2)} ${n(dy - w / 2)}H${n(dx + w / 2)}L${n(dx - w / 2)} ${n(dy + w / 2)}H${n(dx + w / 2)}`;
    a += path(d, 'none', stroke(ln, 7 * k)) + path(d, 'none', stroke(color, 3.6 * k));
  }
  return place(a, x, y, s);
}

/* ------------------------------------------------------------------ Mango the toucan */

const TOUCAN = { body: '#7673C9', bib: '#FFF2B8', feet: '#9FD3FF', vent: '#FF9E9E' };
/** Mango's default beak bands: base, middle, tip. */
export const MANGO_BEAK: [string, string, string] = ['#B5EB8E', '#FFD66B', '#FF9F6E'];

export interface MangoOpts extends Omit<JungleCharOpts, 'pose'> {
  /** 'fly' spreads the wings and anchors at the body centre instead of the feet. */
  pose?: Pose | 'fly';
  body?: string;
  /** Throat/face bib colour. */
  bib?: string;
  /** Beak colour bands [base, middle, tip] (pattern/colour differences!). */
  beak?: [string, string, string];
  feet?: string;
  /** Binoculars hanging on the chest (colour), or false. */
  binoculars?: string | false;
}

/** The big banana-shaped toucan beak, base at the face (local coords). Opens for joy / surprise / silly. */
function toucanBeak(colors: [string, string, string], mood: Mood): string {
  const x0 = 6;
  const L = 104;
  const yc = (u: number): number => -116 - 8 * Math.sin(Math.PI * u) + 12 * u ** 3;
  const hh = (u: number): number => 15 * (1 - u ** 1.5) + 1.6;
  const open = mood === 'joy' || mood === 'surprised' || mood === 'silly';
  const curve = mood === 'sad' || mood === 'grumpy' ? 1 : mood === 'surprised' ? 0 : -1;
  const top = (u: number): Pt => [x0 + L * u, yc(u) - hh(u) * 1.05];
  const gape = (u: number): Pt => [x0 + L * u * 0.97, yc(u * 0.97) + hh(u * 0.97) * 0.22 + curve * 7 * (1 - u) ** 5];
  const bot = (u: number): Pt => [x0 + L * u * 0.93, yc(u * 0.93) + hh(u * 0.93) * 0.95];
  const pivot: Pt = gape(0);
  const rot = (p: Pt): Pt => {
    if (!open) return p;
    const a = (16 * Math.PI) / 180;
    const dx = p[0] - pivot[0];
    const dy = p[1] - pivot[1];
    return [pivot[0] + dx * Math.cos(a) - dy * Math.sin(a), pivot[1] + dx * Math.sin(a) + dy * Math.cos(a)];
  };
  const us = (a: number, b: number): number[] => range(9).map((i) => a + ((b - a) * i) / 8);
  const line = darken(colors[1], 0.45);
  // the base of each mandible bulges back into the face instead of ending in a straight cut
  const close = (from: Pt, to: Pt, a: number): string => (a === 0 ? `Q${n(Math.min(from[0], to[0]) - 9)} ${n((from[1] + to[1]) / 2)} ${n(to[0])} ${n(to[1])}Z` : 'Z');
  const band = (a: number, b: number, c: string, lower: boolean): string => {
    const t = us(a, b);
    const edge1 = lower ? t.map((u) => rot(gape(u))) : t.map(top);
    const edge2 = (lower ? t.map((u) => rot(bot(u))) : t.map(gape)).reverse();
    return path(smooth(edge1, false) + smooth(edge2, false).replace(/^M/, 'L') + close(edge2[edge2.length - 1], edge1[0], a), c);
  };
  const cuts = [0, 0.26, 0.68, 1];
  let a = '';
  // inside of the open beak
  if (open) {
    const t = us(0, 0.9);
    a += path(smooth(t.map(gape), false) + smooth(t.map((u) => rot(gape(u))).reverse(), false).replace(/^M/, 'L') + 'Z', '#B4587C', stroke(line, 3));
    a += ellipse(gape(0.3)[0], gape(0.3)[1] + 7, 14, 5, P.tongue, { transform: `rotate(10 ${n(gape(0.3)[0])} ${n(gape(0.3)[1] + 7)})` });
    if (mood === 'silly') a += path(`M${n(gape(0.4)[0])} ${n(gape(0.4)[1] + 6)}q10 18 22 6`, 'none', stroke(P.tongue, 9));
  }
  // lower mandible
  for (let i = 0; i < 3; i++) a += band(cuts[i], cuts[i + 1], colors[i], true);
  const lowA = us(0, 1).map((u) => rot(gape(u)));
  const lowB = us(0, 1).map((u) => rot(bot(u))).reverse();
  a += path(smooth(lowA, false) + smooth(lowB, false).replace(/^M/, 'L') + close(lowB[lowB.length - 1], lowA[0], 0), 'none', stroke(line, 3.4));
  // upper mandible
  for (let i = 0; i < 3; i++) a += band(cuts[i], cuts[i + 1], colors[i], false);
  const upA = us(0, 1).map(top);
  const upB = us(0, 1).map(gape).reverse();
  const upperOutline = smooth(upA, false) + smooth(upB, false).replace(/^M/, 'L') + close(upB[upB.length - 1], upA[0], 0);
  a += path(upperOutline, 'none', stroke(line, 3.6));
  a += path(smooth(us(0.08, 0.55).map((u) => [top(u)[0], top(u)[1] + 5] as Pt), false), 'none', { ...stroke('#FFFFFF', 3.2), opacity: 0.6 });
  a += ellipse(top(0.08)[0] + 2, top(0.08)[1] + 7, 2.6, 1.8, line, { opacity: 0.7 });
  return a;
}

/** A folded wing hanging from a shoulder pivot at (0, 0), pointing down; rotate it for poses. */
function birdWing(fill: string, line: string, len = 60, w = 24): string {
  const d = `M${n(-w * 0.45)} 0C${n(-w * 0.7)} ${n(len * 0.35)} ${n(-w * 0.4)} ${n(len * 0.8)} 0 ${n(len)}C${n(w * 0.12)} ${n(len * 0.9)} ${n(w * 0.28)} ${n(len * 0.86)} ${n(w * 0.3)} ${n(len * 0.78)}C${n(w * 0.42)} ${n(len * 0.78)} ${n(w * 0.5)} ${n(len * 0.7)} ${n(w * 0.48)} ${n(len * 0.62)}C${n(w * 0.62)} ${n(len * 0.4)} ${n(w * 0.55)} ${n(len * 0.15)} ${n(w * 0.45)} 0Z`;
  return path(d, fill, stroke(line, 3.6)) + path(`M${n(-w * 0.1)} ${n(len * 0.3)}Q${n(-w * 0.12)} ${n(len * 0.6)} ${n(w * 0.05)} ${n(len * 0.86)}M${n(w * 0.2)} ${n(len * 0.36)}Q${n(w * 0.24)} ${n(len * 0.56)} ${n(w * 0.3)} ${n(len * 0.74)}`, 'none', { ...stroke(lighten(fill, 0.4), 2.4), opacity: 0.8 });
}

/**
 * Mango the toucan, facing right (flip to face left). Standing poses use the ground point and are
 * ≈ 200 tall × 175 wide (x −64…+110, beak included) at s = 1; pose 'fly' is centred on the body
 * (≈ 220 wide × 200 tall). He waves with his back (left) wing so the beak never hides it.
 */
export function mango(x: number, y: number, o: MangoOpts = {}): string {
  const s = o.s ?? 1;
  const pose = o.pose ?? 'stand';
  const fly = pose === 'fly';
  const body = o.body ?? TOUCAN.body;
  const L = darken(body, 0.42);
  const bib = o.bib ?? TOUCAN.bib;
  const bl = darken(bib, 0.3);
  const feet = o.feet ?? TOUCAN.feet;
  const mood = o.mood ?? 'happy';
  const wingFill = darken(body, 0.08);
  let a = o.shadow === false || fly ? '' : jshadow(0, 0, 46, 9, 0.22);
  // tail
  a += path('M-16 -40C-40 -38 -58 -18 -62 2C-52 8 -40 4 -30 -6C-24 -18 -14 -28 -8 -34Z', body, stroke(L, 4)) + path('M-24 -26Q-40 -14 -48 -2', 'none', { ...stroke(lighten(body, 0.35), 2.4), opacity: 0.8 });
  // feet
  if (fly) a += path('M-10 -14q-4 10 -12 12M10 -14q-2 10 -10 14', 'none', stroke(darken(feet, 0.36), 6)) + path('M-10 -14q-4 10 -12 12M10 -14q-2 10 -10 14', 'none', stroke(feet, 3));
  else a += path('M-12 -14V-4M12 -14V-4', 'none', stroke(darken(feet, 0.36), 7)) + ellipse(-14, -4, 12, 5.5, feet, stroke(darken(feet, 0.36), 3)) + ellipse(14, -4, 12, 5.5, feet, stroke(darken(feet, 0.36), 3));
  // far wing (behind the body) when spread
  const wingAt = (sx: number, sy: number, ang: number, len = 60): string => g(birdWing(wingFill, L, len, 26), { transform: `translate(${sx} ${sy}) rotate(${n(ang)})` });
  // body
  a += path('M0 -118C34 -118 46 -86 44 -58C42 -24 24 -10 0 -10C-24 -10 -42 -24 -44 -58C-46 -86 -34 -118 0 -118Z', body, stroke(L, 4));
  a += path('M-20 -18Q0 -8 20 -18Q0 -26 -20 -18Z', TOUCAN.vent);
  // head
  a += circle(2, -140, 38, body, stroke(L, 4));
  a += path('M-28 -112Q2 -96 32 -112', 'none', stroke(body, 10));
  // bib + face mask (one light panel)
  a += path('M-30 -136C-34 -160 -12 -166 4 -165C24 -164 38 -152 36 -132C36 -114 34 -100 30 -88C28 -66 16 -46 0 -40C-18 -46 -30 -70 -30 -98C-31 -112 -30 -124 -30 -136Z', bib, stroke(bl, 2.6));
  a += path('M-18 -84Q-4 -62 10 -60M-14 -100Q2 -84 18 -82', 'none', { ...stroke(darken(bib, 0.12), 2.4), opacity: 0.55 });
  a += shine(-12, -168, 9, 5, -25, 0.5) + shine(-30, -86, 5, 10, 10, 0.3);
  if (o.scarf) a += bandana(2, -106, 32, o.scarf);
  if (o.binoculars) {
    const bc = o.binoculars;
    const bln = darken(bc, 0.4);
    a += path('M-22 -108Q-14 -82 -8 -78M24 -108Q16 -82 10 -78', 'none', stroke(bln, 2.6));
    a += rect(-16, -80, 14, 22, 5, bc, stroke(bln, 3)) + rect(2, -80, 14, 22, 5, bc, stroke(bln, 3)) + rect(-4, -76, 8, 10, 2, darken(bc, 0.2)) + circle(-9, -60, 5, '#CFE9F2', stroke(bln, 2.4)) + circle(9, -60, 5, '#CFE9F2', stroke(bln, 2.4));
  }
  if (o.bag) a += satchel(26, -104, -30, -44, o.bag);
  if (o.holding) a += o.holding;
  // wings
  const wings: Array<[number, number, number]> =
    // he waves with the wing away from his beak so it stays visible
    pose === 'wave' ? [[-36, -86, 150], [34, -84, -14]] : pose === 'cheer' ? [[-36, -86, 150], [34, -86, -112]] : pose === 'hold' ? [[-36, -84, -40], [34, -84, 40]] : fly ? [[-36, -88, 112], [34, -88, -112]] : [[-36, -84, 14], [34, -84, -14]];
  for (const [wx, wy, ang] of wings) a += wingAt(wx, wy, ang, fly ? 72 : 60);
  // face + beak
  a += face({ x: -4, y: -144, s: 0.9, mood, look: o.look ?? 0.5, gap: 14, blush: '#FF9FB0' });
  a += toucanBeak(o.beak ?? MANGO_BEAK, mood);
  // head feathers
  a += path('M-6 -176Q-2 -192 10 -194Q4 -186 6 -178M4 -177Q12 -190 24 -188Q14 -182 14 -176', body, stroke(L, 3));
  a += headwear(o, 0, -144, 38, -144, 14, 0.9);
  return place(a, x, fly ? y + 70 * s : y, s, o.flip);
}

/* ------------------------------------------------------------------ Snooze the sloth */

const SLOTH = { fur: '#D9C3A8', line: '#8E7058', face: '#FFF1DE', patch: '#A88A6E', nose: '#6E5446', claw: '#FFF4E2' };

export interface SnoozeOpts extends Omit<JungleCharOpts, 'pose'> {
  /** 'hang' (default) dangles from a branch: (x, y) is where the paws grip the branch top. Other poses stand on (x, y). */
  pose?: Pose | 'hang';
  fur?: string;
  /** Sleeping cap colour, or false. */
  cap?: string | false;
  /** Floating "Z z z". */
  zzz?: boolean;
}

/** Snooze's sloth head centred on (0, 0) with radius ≈ 36. */
function slothHead(o: SnoozeOpts, fur: string, L: string): string {
  let a = '';
  // shaggy outline: a ring of soft little bumps
  const bumps: Array<[number, number, number]> = range(18).map((i) => {
    const [bx, by] = polar(0, 0, 33, i * 20 + 10);
    return [bx, by, 6];
  });
  a += bumps.map(([bx, by, r]) => circle(bx, by, r + 2, L)).join('') + circle(0, 0, 35, L);
  a += bumps.map(([bx, by, r]) => circle(bx, by, r - 2, fur)).join('') + circle(0, 0, 33, fur);
  a += path('M-28 4C-30 -18 -14 -26 0 -24C14 -26 30 -18 28 4C26 22 12 30 0 30C-12 30 -26 22 -28 4Z', SLOTH.face);
  // the sloth's sleepy eye patches
  a += path('M-26 0C-24 -10 -12 -10 -6 -4C-4 4 -10 14 -20 14C-26 12 -28 6 -26 0Z', SLOTH.patch, { opacity: 0.9 });
  a += path('M26 0C24 -10 12 -10 6 -4C4 4 10 14 20 14C26 12 28 6 26 0Z', SLOTH.patch, { opacity: 0.9 });
  a += shine(-14, -24, 8, 4, -20, 0.5);
  a += face({ x: 0, y: 0, s: 0.9, mood: o.mood ?? 'calm', look: o.look, gap: 15, blush: '#FFA8A0' });
  a += ellipse(0, 6, 5.5, 3.6, SLOTH.nose);
  // tuft on top
  a += path('M-8 -32Q-6 -44 4 -42Q0 -36 4 -32M2 -33Q10 -44 16 -36', fur, stroke(L, 2.6));
  if (o.cap) {
    const c = o.cap;
    const cl = darken(c, 0.34);
    a += path('M-34 -16C-34 -44 -6 -54 16 -48C36 -42 52 -26 60 -2L48 2C42 -14 30 -22 20 -22Q-10 -20 -34 -16Z', c, stroke(cl, 3.4));
    a += path('M-34 -16Q0 -30 34 -18', 'none', stroke(lighten(c, 0.5), 9)) + path('M-34 -16Q0 -30 34 -18', 'none', { ...stroke(cl, 2), opacity: 0.5 });
    a += path('M-4 -40Q14 -46 28 -36M10 -30Q30 -32 40 -18', 'none', { ...stroke(lighten(c, 0.45), 4), opacity: 0.8 });
    a += circle(56, 4, 9, '#FFFFFF', stroke('#CFC6E6', 2.6));
  }
  a += headwear({ hat: o.cap ? false : o.hat, flower: o.flower, glasses: o.glasses }, 0, -2, 36, 0, 15, 0.9);
  return a;
}

/**
 * Snooze the sloth. Pose 'hang' (default) hangs from a branch: (x, y) is the top of the branch where
 * his paws grip; he dangles ≈ 200 below it (≈ 90 wide). Standing poses use the ground point
 * (≈ 183 tall × 118 wide; 182 wide when cheering) at s = 1.
 */
export function snooze(x: number, y: number, o: SnoozeOpts = {}): string {
  const s = o.s ?? 1;
  const fur = o.fur ?? SLOTH.fur;
  const L = o.fur ? darken(fur, 0.42) : SLOTH.line;
  const pose = o.pose ?? 'hang';
  const armW = 17;
  let a = '';
  if (pose === 'hang') {
    // arms reach up over the branch, legs dangle
    for (const sx of [-1, 1]) {
      const d = `M${sx * 26} 92Q${sx * 34} 40 ${sx * 20} 4`;
      a += path(d, 'none', stroke(L, armW + 6)) + path(d, 'none', stroke(fur, armW - 1));
    }
    for (const sx of [-1, 1]) {
      const d = `M${sx * 16} 160Q${sx * 26} 178 ${sx * 22} 190`;
      a += path(d, 'none', stroke(L, 20)) + path(d, 'none', stroke(fur, 13)) + claws(sx * 22, 190, sx * -10, SLOTH.claw, L, 8);
    }
    a += path('M0 76C36 76 46 108 44 132C42 156 24 168 0 168C-24 168 -42 156 -44 132C-46 108 -36 76 0 76Z', fur, stroke(L, 4));
    a += ellipse(0, 128, 24, 28, lighten(fur, 0.35));
    if (o.scarf) a += bandana(0, 88, 30, o.scarf);
    if (o.bag) a += satchel(24, 94, -26, 140, o.bag);
    if (o.holding) a += o.holding;
    a += g(slothHead(o, fur, L), { transform: 'translate(0 56)' });
    // paws gripping the branch: claws hook over its top
    for (const sx of [-1, 1]) {
      a += circle(sx * 20, 6, 10.5, fur, stroke(L, 3.4));
      let hooks = '';
      for (const dx of [-6, 0, 6]) hooks += `M${sx * 20 + dx - 2} 2Q${sx * 20 + dx - 3} -8 ${sx * 20 + dx + 3} -9Q${sx * 20 + dx + 7} -9 ${sx * 20 + dx + 6} -2`;
      a += path(hooks, 'none', stroke(L, 5.4)) + path(hooks, 'none', stroke(SLOTH.claw, 2.6));
    }
    if (o.zzz) a += zzz(48, 20, 1);
    return place(a, x, y, s, o.flip);
  }
  if (o.shadow !== false) a += jshadow(0, 0, 48, 9, 0.22);
  // legs
  for (const sx of [-1, 1]) a += ellipse(sx * 18, -8, 16, 10, fur, stroke(L, 3.5)) + claws(sx * 18 + sx * 8, -6, -90 * sx, SLOTH.claw, L, 6);
  // body
  a += path('M0 -100C38 -100 50 -66 46 -40C42 -12 24 -6 0 -6C-24 -6 -42 -12 -46 -40C-50 -66 -38 -100 0 -100Z', fur, stroke(L, 4));
  a += ellipse(0, -48, 26, 30, lighten(fur, 0.35));
  if (o.scarf) a += bandana(0, -100, 30, o.scarf);
  if (o.bag) a += satchel(26, -92, -28, -40, o.bag);
  if (o.holding) a += o.holding;
  for (const [x0, y0, x1, y1, b] of armsFor(pose, -82, 34, 1.25)) a += limb(x0, y0, x1, y1, b, fur, L, fur, armW + 4, 9.5) + claws(x1, y1 + 4, x1 < 0 ? 15 : -15, SLOTH.claw, L, 7);
  a += g(slothHead(o, fur, L), { transform: 'translate(0 -132)' });
  if (o.zzz) a += zzz(44, -170, 1);
  return place(a, x, y, s, o.flip);
}

/* ------------------------------------------------------------------ Pepper the tree frog */

const FROG = { skin: '#9BE39A', belly: '#F6FFDC', toes: '#FFB86B', spot: '#5DBF86' };

export type FrogPattern = 'spots' | 'stripes' | 'plain';

export interface PepperOpts extends Omit<JungleCharOpts, 'pose'> {
  /** 'jump' is a mid-air leap centred on the body (legs stretched out). */
  pose?: Pose | 'jump';
  color?: string;
  belly?: string;
  /** Toe-pad colour. */
  toes?: string;
  pattern?: FrogPattern;
  /** Number of spots (0–8) when pattern is 'spots'. */
  spots?: number;
  spot?: string;
  /** Bow on the head (colour), or false. */
  bow?: string | false;
  /** A big leaf held over the head as an umbrella (leaf colour), or false. Uses the right hand. */
  umbrella?: string | false;
}

/** Local spot positions on Pepper's head and back (scene points via pepperSpotPoints). */
const FROG_SPOTS: Array<[number, number, number]> = [
  [-22, -86, 6],
  [24, -84, 5.5],
  [0, -76, 4.6],
  [-30, -56, 5],
  [30, -54, 5.4],
  [-12, -104, 4],
  [16, -102, 4.2],
  [-36, -74, 4],
];

/** Scene centres of Pepper's spots (standing poses) for count badges. */
export const pepperSpotPoints = (x: number, y: number, s: number, count: number, flip = false): Pt[] =>
  FROG_SPOTS.slice(0, count).map(([sx, sy]) => [x + (flip ? -sx : sx) * s, y + sy * s] as Pt);

/** Pepper the tree frog (≈ 142 tall × 138 wide at s = 1, sitting on the ground point; 'jump' is centred on the body). */
export function pepper(x: number, y: number, o: PepperOpts = {}): string {
  const s = o.s ?? 1;
  const skin = o.color ?? FROG.skin;
  const L = darken(skin, 0.45);
  const belly = o.belly ?? FROG.belly;
  const toes = o.toes ?? FROG.toes;
  const tl = darken(toes, 0.36);
  const pose = o.pose ?? 'stand';
  const jump = pose === 'jump';
  const spotC = o.spot ?? (o.color ? darken(skin, 0.18) : FROG.spot);
  const pads = (px: number, py: number, rot: number, k = 1): string => {
    let p = '';
    for (const dx of [-7, 0, 7]) {
      const [tx, ty] = polar(0, 0, 10 * k, 90 + dx * 5);
      p += path(`M0 0L${n(tx + dx * 0.6)} ${n(ty)}`, 'none', stroke(L, 7 * k)) + path(`M0 0L${n(tx + dx * 0.6)} ${n(ty)}`, 'none', stroke(skin, 3.6 * k)) + circle(tx + dx * 0.6, ty, 4.2 * k, toes, stroke(tl, 2));
    }
    return g(p, { transform: `translate(${n(px)} ${n(py)}) rotate(${n(rot)})` });
  };
  let a = o.shadow === false || jump ? '' : jshadow(0, 0, 54, 9, 0.22);
  // back legs
  if (jump) {
    for (const sx of [-1, 1]) {
      const d = `M${sx * 26} -30Q${sx * 40} 6 ${sx * 30} 40`;
      a += path(d, 'none', stroke(L, 22)) + path(d, 'none', stroke(skin, 15)) + pads(sx * 30, 40, sx * -10, 1.2);
    }
  } else {
    for (const sx of [-1, 1]) {
      a += ellipse(sx * 34, -26, 22, 20, skin, stroke(L, 4)) + path(`M${sx * 24} -12Q${sx * 40} -4 ${sx * 52} -8`, 'none', stroke(L, 12)) + path(`M${sx * 24} -12Q${sx * 40} -4 ${sx * 52} -8`, 'none', stroke(skin, 6));
      a += pads(sx * 54, -8, sx * -60, 1);
      a += path(`M${sx * 24} -34Q${sx * 34} -42 ${sx * 46} -34`, 'none', { ...stroke('#FFFFFF', 3), opacity: 0.4 });
    }
  }
  // body + head (one soft shape)
  const bodyD = 'M0 -124C30 -124 52 -110 52 -86C52 -70 44 -62 40 -56C46 -40 44 -14 26 -6C14 0 -14 0 -26 -6C-44 -14 -46 -40 -40 -56C-44 -62 -52 -70 -52 -86C-52 -110 -30 -124 0 -124Z';
  a += circle(-26, -114, 19, skin, stroke(L, 4)) + circle(26, -114, 19, skin, stroke(L, 4));
  a += path(bodyD, skin, stroke(L, 4));
  a += circle(-26, -114, 15.5, skin) + circle(26, -114, 15.5, skin);
  a += path('M-26 -50C-28 -30 -20 -8 0 -6C20 -8 28 -30 26 -50Q0 -42 -26 -50Z', belly);
  a += path('M-14 -38Q0 -34 14 -38M-16 -26Q0 -22 16 -26M-12 -14Q0 -10 12 -14', 'none', { ...stroke(darken(belly, 0.14), 2), opacity: 0.7 });
  const pat = o.pattern ?? 'spots';
  if (pat === 'spots') for (const [sx, sy, r] of FROG_SPOTS.slice(0, Math.max(0, Math.min(8, o.spots ?? 5)))) a += circle(sx, sy, r, spotC, { opacity: 0.85 }) + circle(sx - r * 0.3, sy - r * 0.3, r * 0.3, lighten(spotC, 0.5), { opacity: 0.7 });
  if (pat === 'stripes') a += path('M-50 -82Q-44 -70 -38 -66M-48 -96Q-40 -84 -32 -80M50 -82Q44 -70 38 -66M48 -96Q40 -84 32 -80M-8 -122Q-4 -110 0 -104M8 -122Q4 -110 0 -104', 'none', stroke(spotC, 5));
  a += shine(-30, -108, 9, 5, -25, 0.55) + shine(-38, -78, 5, 9, 10, 0.35);
  if (o.scarf) a += bandana(0, -60, 34, o.scarf);
  if (o.bag) a += satchel(30, -64, -24, -26, o.bag);
  if (o.holding) a += o.holding;
  // front arms with sticky toe pads
  const armPose: Pose = jump ? 'cheer' : (pose as Pose);
  const arms = armsFor(armPose, -54, 30, 1);
  if (pose === 'stand') {
    arms[0] = [-30, -54, -24, -8, -14];
    arms[1] = [30, -54, 24, -8, 14];
  }
  if (o.umbrella) arms[1] = [30, -54, 52, -98, 10];
  for (const [x0, y0, x1, y1, b] of arms) {
    const d = `M${x0} ${y0}Q${(x0 + x1) / 2 + b} ${(y0 + y1) / 2} ${x1} ${y1}`;
    a += path(d, 'none', stroke(L, 16)) + path(d, 'none', stroke(skin, 9));
    a += pads(x1, y1, y1 < y0 ? (x1 < 0 ? 150 : -150) : x1 < 0 ? 20 : -20, 0.9);
  }
  if (o.umbrella) a += path('M52 -96L44 -178', 'none', stroke(darken(o.umbrella, 0.42), 5)) + bigLeaf(44, -170, 0.78, { kind: 'heart', color: o.umbrella, rot: -100, stem: 6 });
  // face: eyes sit in the eye bumps
  a += face({ x: 0, y: -110, s: 1.12, mood: o.mood ?? 'happy', look: o.look, gap: 24, blush: '#FF9FB0' });
  a += path('M-4 -94q2 -2 4 0M4 -94q2 -2 4 0', 'none', { ...stroke(L, 2), opacity: 0.5 });
  if (o.bow) {
    const b = o.bow;
    const bln = darken(b, 0.34);
    a += path('M0 -126L-18 -138V-114Z', b, stroke(bln, 2.8)) + path('M0 -126L18 -138V-114Z', b, stroke(bln, 2.8)) + circle(0, -126, 5.5, lighten(b, 0.2), stroke(bln, 2.4));
  }
  if (o.hat || o.flower || o.glasses) a += headwear({ hat: o.hat, flower: o.flower, glasses: o.glasses }, 0, -102, 44, -110, 24, 1.1);
  return place(a, x, jump ? y + 60 * s : y, s, o.flip, jump ? -12 : 0);
}

/* ------------------------------------------------------------------ Bongo the capybara */

const CAPY = { fur: '#DDA982', line: '#956449', muzzle: '#EBC29E', nose: '#7A5240', ear: '#FFC2A8', belly: '#F4D6B8' };

export type HeadTopper = 'fruit' | 'bird' | 'flower' | 'none';

export interface BongoOpts extends Omit<JungleCharOpts, 'pose'> {
  /** 'swim': only the head and back above the water; (x, y) is the waterline under his chin. */
  pose?: Pose | 'swim';
  fur?: string;
  /** Something sitting on his head: a fruit, a little bird, a flower, or custom markup (local, on the head top at (0, -186)). */
  onHead?: HeadTopper | string;
  /** Colour of the fruit/bird/flower on his head. */
  topper?: string;
}

/** A tiny round bird (for Bongo's head) standing on (x, y), facing left. */
function tinyBird(x: number, y: number, color: string): string {
  const ln = darken(color, 0.4);
  return (
    path(`M${x + 12} ${y - 14}L${x + 24} ${y - 22}L${x + 20} ${y - 10}Z`, darken(color, 0.1), stroke(ln, 2.4)) +
    ellipse(x, y - 14, 15, 13, color, stroke(ln, 3)) +
    path(`M${x - 4} ${y - 14}Q${x + 6} ${y - 6} ${x + 12} ${y - 14}`, 'none', stroke(ln, 2.4)) +
    path(`M${x - 14} ${y - 18}L${x - 22} ${y - 15}L${x - 14} ${y - 12}Z`, J.mango, stroke(darken(J.mango, 0.34), 2)) +
    circle(x - 8, y - 19, 2.4, P.ink) +
    path(`M${x - 4} ${y}v4M${x + 4} ${y}v4`, 'none', stroke(ln, 2.4))
  );
}

/** Bongo's head (3/4 view, blunt snout to the right), chin near (0, 0), head top near (-4, -88) (local). */
function capyHead(o: BongoOpts, fur: string, L: string): string {
  const mood = o.mood ?? 'calm';
  let a = '';
  // little round ears set high and far back
  a += ellipse(-34, -84, 9, 7.5, fur, stroke(L, 3.4)) + ellipse(-34, -84, 4.4, 3.4, CAPY.ear);
  a += ellipse(2, -92, 8, 6.5, darken(fur, 0.06), stroke(L, 3.4)) + ellipse(2, -92, 3.8, 2.8, CAPY.ear);
  // long boxy head with a flat top
  a += path('M-48 -36C-52 -64 -40 -90 -12 -92C14 -94 40 -86 50 -66L54 -26C46 -8 -16 -2 -38 -10C-44 -16 -48 -26 -48 -36Z', fur, stroke(L, 4));
  a += path('M-26 -90Q-18 -84 -10 -90', 'none', { ...stroke(L, 2.4), opacity: 0.6 });
  a += shine(-30, -76, 11, 5, -20, 0.5);
  a += face({ x: -14, y: -64, s: 0.88, mood, look: o.look ?? 0.4, gap: 15, blush: false });
  // deep, blunt square snout (covers the face's own mouth) with a wide nose pad on top
  a += path('M-24 -50C-8 -60 36 -62 54 -58C64 -56 68 -46 68 -34C68 -16 58 -6 42 -6H-8C-20 -6 -28 -16 -28 -28C-28 -38 -28 -46 -24 -50Z', CAPY.muzzle, stroke(L, 3.6));
  a += path('M-18 -50C0 -56 26 -57 40 -55', 'none', { ...stroke('#FFFFFF', 3), opacity: 0.45 });
  a += path('M30 -56C44 -60 64 -58 67 -48C68 -40 62 -36 52 -37C42 -38 32 -42 30 -48C29 -52 29 -54 30 -56Z', CAPY.nose, stroke(darken(CAPY.nose, 0.3), 2));
  a += ellipse(58, -46, 3, 2, lighten(CAPY.nose, 0.45), { transform: 'rotate(20 58 -46)' }) + ellipse(42, -48, 2.6, 1.8, lighten(CAPY.nose, 0.45), { transform: 'rotate(-10 42 -48)' });
  // the mouth sits under the nose
  const mx = 50;
  const my = -20;
  const ms = { ...stroke(P.ink, 2.6), fill: 'none' };
  if (mood === 'joy' || mood === 'silly') a += path(`M${mx - 10} ${my - 3}Q${mx - 2} ${my + 12} ${mx + 8} ${my - 3}Z`, P.ink, stroke(P.ink, 1.6)) + ellipse(mx - 1, my + 3, 4, 2.4, P.tongue);
  else if (mood === 'surprised') a += ellipse(mx, my + 1, 4, 5, P.ink);
  else if (mood === 'sad' || mood === 'grumpy') a += path(`M${mx - 8} ${my + 3}Q${mx} ${my - 4} ${mx + 7} ${my + 3}`, 'none', ms);
  else a += path(`M${mx + 1} -37V${my}M${mx - 9} ${my - 2}Q${mx - 4} ${my + 4} ${mx + 1} ${my}Q${mx + 6} ${my + 4} ${mx + 10} ${my - 3}`, 'none', ms);
  a += ellipse(-38, -44, 7, 4.4, P.blush, { opacity: 0.55 }) + ellipse(14, -28, 7, 4.4, P.blush, { opacity: 0.45 });
  const top = o.onHead ?? 'none';
  const tc = o.topper;
  if (top === 'fruit') a += mangoFruit(-10, -104, 15, { color: tc, rot: -10 });
  else if (top === 'bird') a += tinyBird(-10, -92, tc ?? J.lemon);
  else if (top === 'flower') a += blossom(-14, -96, 11, tc ?? J.orchid);
  else if (top !== 'none') a += top;
  a += headwear({ hat: o.hat, flower: o.flower, glasses: o.glasses }, -12, -66, 40, -64, 15, 0.88);
  return a;
}

/**
 * Bongo the capybara, sitting up, head in 3/4 view with the snout to the right (≈ 215 tall × 130 wide
 * at s = 1 on the ground point; + ≈ 30 with something on his head). Pose 'swim' shows just his head
 * and back above water at the waterline (x, y) (≈ 205 wide × 95 tall).
 */
export function bongo(x: number, y: number, o: BongoOpts = {}): string {
  const s = o.s ?? 1;
  const fur = o.fur ?? CAPY.fur;
  const L = o.fur ? darken(fur, 0.42) : CAPY.line;
  const pose = o.pose ?? 'stand';
  let a = '';
  if (pose === 'swim') {
    a += path('M-90 6C-86 -30 -40 -44 0 -40C10 -40 20 -38 28 -34L30 6Z', fur, stroke(L, 4));
    a += path('M-70 -20Q-50 -32 -24 -34', 'none', { ...stroke('#FFFFFF', 3), opacity: 0.4 });
    a += g(capyHead(o, fur, L), { transform: 'translate(26 4)' });
    a += path('M-110 8Q-90 0 -70 8T-30 8T10 8T50 8T80 8', 'none', stroke('#FFFFFF', 4));
    a += ellipse(-10, 14, 100, 8, '#FFFFFF', { opacity: 0.3 });
    return place(a, x, y, s, o.flip);
  }
  if (o.shadow !== false) a += jshadow(0, 0, 60, 10, 0.22);
  // feet
  a += ellipse(-24, -7, 18, 10, fur, stroke(L, 3.5)) + ellipse(24, -7, 18, 10, fur, stroke(L, 3.5));
  a += path('M-32 -6v4M-24 -4v4M16 -4v4M24 -6v4', 'none', { ...stroke(L, 2.2), opacity: 0.6 });
  // barrel body
  a += path('M0 -118C46 -118 62 -76 58 -42C54 -10 32 -2 0 -2C-32 -2 -54 -10 -58 -42C-62 -76 -46 -118 0 -118Z', fur, stroke(L, 4));
  a += ellipse(0, -48, 34, 34, CAPY.belly);
  a += path('M-40 -86Q-34 -96 -24 -100M36 -60q4 8 2 16M-44 -50q-2 8 0 14', 'none', { ...stroke(L, 2.2), opacity: 0.45 });
  a += shine(-34, -90, 8, 12, 20, 0.35);
  if (o.scarf) a += bandana(0, -112, 36, o.scarf);
  if (o.bag) a += satchel(32, -104, -32, -46, o.bag);
  if (o.holding) a += o.holding;
  for (const [x0, y0, x1, y1, b] of armsFor(pose, -88, 40, 1)) a += limb(x0, y0, x1, y1, b, fur, L, lighten(fur, 0.2), 20, 9);
  a += g(capyHead(o, fur, L), { transform: 'translate(0 -110)' });
  return place(a, x, y, s, o.flip);
}

/* ------------------------------------------------------------------ Luna the jaguar cub */

const JAG = { fur: '#FFD08A', line: '#C98A4E', cream: '#FFF4DE', ring: '#C9855A', inner: '#F6B870', ear: '#FFB8C0', nose: '#E8838F' };

export type CoatPattern = 'rosettes' | 'dots' | 'none';

export interface LunaOpts extends Omit<JungleCharOpts, 'pose'> {
  /** 'pounce' crouches with both paws reaching forward (to the right). */
  pose?: Pose | 'pounce';
  fur?: string;
  /** Rosette ring colour. */
  spotColor?: string;
  pattern?: CoatPattern;
  /** Number of body/head spots (0–9). */
  spots?: number;
  /** Bow on the ear (colour), or false. */
  bow?: string | false;
}

const JAG_SPOTS: Array<[number, number, number]> = [
  [-22, -50, 7],
  [22, -44, 6.5],
  [-18, -26, 6],
  [20, -20, 6],
  [-26, -146, 5],
  [26, -146, 5],
  [0, -150, 4.5],
  [-34, -126, 4.5],
  [34, -124, 4.5],
];

/** Scene centres of Luna's spots (standing poses) for count badges. */
export const lunaSpotPoints = (x: number, y: number, s: number, count: number, flip = false): Pt[] =>
  JAG_SPOTS.slice(0, count).map(([sx, sy]) => [x + (flip ? -sx : sx) * s, y + (sy <= -100 ? sy + 6 : sy) * s] as Pt);

/** A jaguar rosette (broken ring of dots around a warm centre) or a plain dot. */
function rosette(x: number, y: number, r: number, ring: string, inner: string, pattern: CoatPattern): string {
  if (pattern === 'dots') return circle(x, y, r * 0.75, ring);
  let a = circle(x, y, r * 0.7, inner);
  for (let i = 0; i < 4; i++) {
    const [px, py] = polar(x, y, r * 0.8, i * 90 + 20);
    a += circle(px, py, r * 0.32, ring);
  }
  return a;
}

/** Luna the jaguar cub (≈ 170 tall × 130 wide at s = 1, tail curling up on her left). */
export function luna(x: number, y: number, o: LunaOpts = {}): string {
  const s = o.s ?? 1;
  const fur = o.fur ?? JAG.fur;
  const L = o.fur ? darken(fur, 0.42) : JAG.line;
  const ring = o.spotColor ?? JAG.ring;
  const inner = lighten(ring, 0.45);
  const pat = o.pattern ?? 'rosettes';
  const pose = o.pose ?? 'stand';
  const pounce = pose === 'pounce';
  let a = o.shadow === false ? '' : jshadow(4, 0, 54, 10, 0.22);
  // tail
  const tail = pounce ? 'M-18 -24C-50 -30 -70 -64 -60 -104C-56 -116 -44 -116 -42 -104' : 'M-18 -18C-56 -14 -76 -44 -68 -82C-64 -96 -50 -98 -48 -86';
  a += path(tail, 'none', stroke(L, 19)) + path(tail, 'none', stroke(fur, 12));
  if (pat !== 'none') a += path(tail, 'none', { ...stroke(ring, 12), 'stroke-dasharray': '4 16', 'stroke-linecap': 'butt' });
  a += circle(pounce ? -42 : -48, pounce ? -104 : -86, 6.2, darken(ring, 0.1));
  // feet
  a += ellipse(-16, -6, 14, 8, JAG.cream, stroke(L, 3.5)) + ellipse(16, -6, 14, 8, JAG.cream, stroke(L, 3.5));
  // body
  a += path('M-28 -8C-38 -42 -26 -80 0 -80C26 -80 38 -42 28 -8Q0 2 -28 -8Z', fur, stroke(L, 4));
  a += ellipse(0, -34, 16, 24, JAG.cream);
  const k = Math.max(0, Math.min(9, o.spots ?? 9));
  if (pat !== 'none') for (const [sx, sy, r] of JAG_SPOTS.slice(0, k)) if (sy > -100) a += rosette(sx, sy, r, ring, inner, pat);
  if (o.scarf) a += bandana(0, -82, 30, o.scarf);
  if (o.bag) a += satchel(22, -76, -24, -30, o.bag);
  if (o.holding) a += o.holding;
  // arms
  const arms: Array<[number, number, number, number, number]> = pounce
    ? [
        [-20, -62, 30, -56, -10],
        [20, -62, 56, -46, -6],
      ]
    : armsFor(pose as Pose, -62, 20, 1);
  for (const [x0, y0, x1, y1, b] of arms) a += limb(x0, y0, x1, y1, b, fur, L, JAG.cream, 18, 7.5);
  // ears
  for (const sx of [-1, 1]) a += circle(sx * 32, -146, 14, fur, stroke(L, 4)) + circle(sx * 32, -146, 7, JAG.ear);
  if (o.bow) {
    const b = o.bow;
    const bln = darken(b, 0.34);
    a += path('M38 -150L24 -164V-138Z', b, stroke(bln, 2.6)) + path('M38 -150L52 -164V-138Z', b, stroke(bln, 2.6)) + circle(38, -150, 4.6, lighten(b, 0.2), stroke(bln, 2.2));
  }
  // head
  a += ellipse(0, -114, 44, 38, fur, stroke(L, 4));
  if (pat !== 'none') for (const [sx, sy, r] of JAG_SPOTS.slice(0, k)) if (sy <= -100) a += circle(sx, sy + 6, r * 0.55, ring);
  a += ellipse(0, -96, 24, 16, JAG.cream);
  a += path('M-44 -108L-54 -102L-42 -98M44 -108L54 -102L42 -98', fur, stroke(L, 3));
  a += shine(-22, -134, 10, 5, -25, 0.5);
  a += face({ x: 0, y: -114, s: 0.95, mood: o.mood ?? 'happy', look: o.look, gap: 17 });
  a += path('M-5 -106Q0 -102 5 -106Q5 -101 0 -99Q-5 -101 -5 -106Z', JAG.nose, stroke(darken(JAG.nose, 0.3), 2));
  a += path('M-14 -98h-12M-14 -94l-11 3M14 -98h12M14 -94l11 3', 'none', { ...stroke(L, 1.8), opacity: 0.5 });
  a += headwear({ hat: o.hat, flower: o.flower, glasses: o.glasses }, 0, -120, 40, -114, 17, 0.95);
  return place(a, x, y, s, o.flip, pounce ? 8 : 0);
}

/* ------------------------------------------------------------------ Zip the hummingbird */

const HUMMER = { body: '#8FE3C4', back: '#5FC4A4', throat: '#FF8FB8', belly: '#F6FFF2', wing: '#E2FAFF', tail: '#4FAE96', beak: '#5E4A6E' };

export interface ZipOpts {
  s?: number;
  mood?: Mood;
  look?: number;
  /** true = faces left. */
  flip?: boolean;
  /** 'hover' (wings a blur), 'sip' (tipped forward to drink), 'perch' (wings folded, on its feet at (x, y)), 'cheer' (wings up). */
  pose?: 'hover' | 'sip' | 'perch' | 'cheer';
  body?: string;
  /** Throat (gorget) colour. */
  throat?: string;
  tail?: string;
  /** Motion sparkles behind. */
  trail?: boolean;
  /** Tiny flower behind the eye (colour), or false. */
  flower?: string | false;
}

/** Zip the hummingbird, centred on the body (≈ 132 wide with beak × 94 tall at s = 1), facing right. 'perch' stands on (x, y). */
export function zip(x: number, y: number, o: ZipOpts = {}): string {
  const s = o.s ?? 1;
  const body = o.body ?? HUMMER.body;
  const L = darken(body, 0.45);
  const throat = o.throat ?? HUMMER.throat;
  const tailC = o.tail ?? (o.body ? darken(body, 0.2) : HUMMER.tail);
  const pose = o.pose ?? 'hover';
  let a = '';
  if (o.trail) a += sparkle(-58, -6, 7, '#FFFFFF') + sparkle(-74, 10, 5, '#FFF6C8') + path('M-50 4h-18M-46 14h-12', 'none', { ...stroke('#FFFFFF', 3), opacity: 0.8 });
  // tail feathers
  a += path('M-22 8L-52 18L-44 24L-54 32L-26 20Z', tailC, stroke(darken(tailC, 0.4), 3));
  // far wing
  const wingD = (len: number): string => `M0 0C${n(-len * 0.3)} ${n(-len * 0.4)} ${n(-len * 0.4)} ${n(-len * 0.9)} ${n(-len * 0.2)} ${n(-len)}C${n(len * 0.1)} ${n(-len * 0.9)} ${n(len * 0.25)} ${n(-len * 0.5)} 0 0Z`;
  const wing = (ang: number, len: number, op = 1): string => g(path(wingD(len), HUMMER.wing, { ...stroke(darken(HUMMER.wing, 0.4), 3), opacity: op }) + path(`M${n(-len * 0.12)} ${n(-len * 0.3)}L${n(-len * 0.18)} ${n(-len * 0.8)}`, 'none', { ...stroke('#FFFFFF', 2.4), opacity: 0.8 * op }), { transform: `translate(-4 -10) rotate(${n(ang)})` });
  if (pose === 'hover' || pose === 'sip') a += wing(-40, 44, 0.45) + wing(-10, 48, 0.55);
  else if (pose === 'cheer') a += wing(-50, 46);
  // plump body + round head sharing one outline
  const bodyD = 'M-30 12C-28 0 -14 -12 4 -12C22 -12 30 0 28 10C24 22 8 26 -8 24C-20 22 -30 20 -30 12Z';
  a += path(bodyD, L, stroke(L, 3.6)) + circle(20, -10, 18.8, L);
  a += path(bodyD, body) + circle(20, -10, 15.2, body);
  a += path('M-24 14C-12 20 6 22 18 14C14 22 0 26 -10 24C-18 22 -22 18 -24 14Z', HUMMER.belly);
  a += path('M-24 2C-16 -6 -4 -10 6 -10', 'none', { ...stroke(o.body ? darken(body, 0.12) : HUMMER.back, 6), opacity: 0.7 });
  // gorget (shiny throat)
  a += path('M22 2C30 -2 38 2 36 9C32 16 22 16 14 12C16 8 18 4 22 2Z', throat, stroke(darken(throat, 0.3), 2.2)) + circle(28, 6, 2, '#FFFFFF', { opacity: 0.8 });
  a += shine(10, -22, 6, 3.4, -25, 0.6) + shine(-10, -4, 7, 3, -15, 0.4);
  // beak
  a += path('M36 -10L78 -6L36 -3Z', HUMMER.beak, stroke(HUMMER.beak, 2.4));
  // near wing
  if (pose === 'hover' || pose === 'sip') a += wing(20, 50, 0.85);
  else if (pose === 'cheer') a += wing(40, 46);
  else a += path('M-14 -4C-4 -10 14 -8 18 0C10 6 -6 10 -24 14C-26 6 -22 0 -14 -4Z', darken(body, 0.1), stroke(L, 3));
  if (pose === 'perch') a += path('M-2 20V30M8 20V30', 'none', stroke(HUMMER.beak, 3)) + path('M-6 30h8M4 30h8', 'none', stroke(HUMMER.beak, 3));
  a += face({ x: 21, y: -13, s: 0.62, mood: o.mood ?? 'happy', look: o.look ?? 0.6, gap: 9.5 });
  if (o.flower) a += blossom(8, -26, 6.5, o.flower);
  const rot = pose === 'sip' ? 28 : 0;
  return place(a, x, pose === 'perch' ? y - 30 * s : y, s, o.flip, o.flip ? -rot : rot);
}

/* ------------------------------------------------------------------ butterflies */

export type WingPattern = 'spots' | 'eyes' | 'stripes' | 'plain';

export interface ButterflyOpts {
  /** Upper (fore) wing colour. */
  color?: string;
  /** Lower (hind) wing colour (defaults to a lighter upper colour). */
  color2?: string;
  pattern?: WingPattern;
  /** Pattern mark colour. */
  mark?: string;
  /** Degrees. */
  rot?: number;
  /** 0 = closed (side view) … 1 = fully open (default). */
  open?: number;
}

/** A butterfly centred on its body (≈ 64 wide × 52 tall at s = 1, open). */
export function butterfly(x: number, y: number, s: number, o: ButterflyOpts = {}): string {
  const color = o.color ?? J.blue;
  const c2 = o.color2 ?? lighten(color, 0.3);
  const ln = darken(color, 0.42);
  const mark = o.mark ?? '#FFFFFF';
  const pat = o.pattern ?? 'spots';
  const open = Math.max(0.15, Math.min(1, o.open ?? 1));
  let wings = '';
  for (const sx of [-1, 1]) {
    let w = path('M0 -2C-8 -18 -26 -28 -30 -16C-34 -4 -20 4 0 2Z', color, stroke(ln, 2.6));
    w += path('M0 2C-14 4 -24 14 -18 22C-12 28 -2 18 0 6Z', c2, stroke(ln, 2.6));
    if (pat === 'spots') w += circle(-24, -16, 3, mark) + circle(-17, -21, 2.2, mark) + circle(-14, 16, 2.4, mark);
    else if (pat === 'eyes') w += circle(-17, -10, 5, mark, stroke(ln, 1.6)) + circle(-17, -10, 2.2, darken(color, 0.3)) + circle(-12, 14, 3.6, mark, stroke(ln, 1.4)) + circle(-12, 14, 1.6, darken(color, 0.3));
    else if (pat === 'stripes') w += path('M-6 -6Q-16 -16 -20 -26M-12 -2Q-24 -6 -30 -14M-6 8Q-14 14 -16 22', 'none', stroke(mark, 2.8));
    w += path('M-4 -4Q-10 -12 -18 -14', 'none', { ...stroke('#FFFFFF', 2), opacity: 0.6 });
    wings += g(w, { transform: `scale(${n(sx * open)} 1)` });
  }
  const bodyD = path('M0 -10C3 -10 3 -2 3 4C3 12 1 16 0 16C-1 16 -3 12 -3 4C-3 -2 -3 -10 0 -10Z', P.inkSoft, stroke(P.ink, 1.6));
  const ant = path('M-1 -10Q-4 -20 -9 -22M1 -10Q4 -20 9 -22', 'none', stroke(P.ink, 1.6)) + circle(-9, -22, 1.8, P.ink) + circle(9, -22, 1.8, P.ink);
  return place(wings + bodyD + ant, x, y, s, false, o.rot ?? 0);
}

/** Scene centres of butterflies scattered with the same arguments as butterflies(). */
export const butterflyPoints = (seed: number, count: number, box: { x: number; y: number; w: number; h: number }): Pt[] => scatter(seed, count, box, 56);

/** `count` butterflies scattered in a box, colours cycling through `colors`. */
export function butterflies(seed: number, count: number, box: { x: number; y: number; w: number; h: number }, o: { colors?: string[]; s?: number; pattern?: WingPattern } = {}): string {
  const colors = o.colors ?? [J.blue, J.orchid, J.lemon, J.lilac, J.mango];
  const r = rng(seed + 17);
  return butterflyPoints(seed, count, box)
    .map(([bx, by], i) => butterfly(bx, by, o.s ?? 1, { color: colors[i % colors.length], pattern: o.pattern ?? (['spots', 'eyes', 'stripes'] as WingPattern[])[i % 3], rot: (r() - 0.5) * 50 }))
    .join('');
}

/* ------------------------------------------------------------------ parrots */

export interface ParrotOpts {
  /** Body colour (default leafy green). Keep parrots original: green / coral / yellow, never a blue macaw. */
  color?: string;
  head?: string;
  wing?: string;
  tail?: string;
  /** 'perch' stands on (x, y) (a branch top); 'fly' is centred on the body with wings spread. */
  pose?: 'perch' | 'fly';
  flip?: boolean;
  mood?: Mood;
}

/** A small parrot facing right. Perched on (x, y): ≈ 55 wide × 96 tall, tail hanging ≈ 38 below the perch. Flying: centred on the body, ≈ 123 × 88. */
export function parrot(x: number, y: number, s: number, o: ParrotOpts = {}): string {
  const color = o.color ?? '#8FDC8A';
  const L = darken(color, 0.45);
  const head = o.head ?? J.coral;
  const wingC = o.wing ?? J.lemon;
  const tail = o.tail ?? darken(color, 0.12);
  const fly = o.pose === 'fly';
  let a = '';
  // tail
  a += path(fly ? 'M-14 -30L-64 -10L-58 -22L-66 -26L-16 -44Z' : 'M-8 -20L-22 34L-12 30L-6 38L4 -14Z', tail, stroke(darken(tail, 0.4), 3));
  if (fly) a += path('M-10 -52C-20 -80 -44 -96 -60 -92C-50 -76 -34 -60 -18 -46Z', wingC, stroke(darken(wingC, 0.4), 3));
  // body
  a += path(fly ? 'M-24 -36C-20 -54 2 -62 22 -56C34 -50 34 -34 22 -26C6 -18 -16 -20 -24 -36Z' : 'M0 -74C20 -74 26 -52 22 -30C18 -12 8 -4 0 -4C-12 -4 -20 -14 -20 -34C-20 -54 -14 -74 0 -74Z', color, stroke(L, 3.4));
  a += path(fly ? 'M-14 -30Q4 -22 20 -30' : 'M-10 -16Q2 -10 14 -18', 'none', { ...stroke(lighten(color, 0.4), 3), opacity: 0.8 });
  // wing
  if (fly) a += path('M0 -52C4 -82 24 -100 44 -98C38 -80 24 -62 12 -50Z', wingC, stroke(darken(wingC, 0.4), 3)) + path('M14 -70L30 -88M8 -62L22 -76', 'none', { ...stroke(darken(wingC, 0.3), 2), opacity: 0.6 });
  else a += path('M-14 -54C-4 -58 10 -50 12 -32C12 -20 6 -12 -2 -10C-8 -24 -14 -38 -14 -54Z', wingC, stroke(darken(wingC, 0.4), 3)) + path('M-6 -40L2 -18', 'none', { ...stroke(darken(wingC, 0.3), 2), opacity: 0.6 });
  // head
  const hx = fly ? 30 : 4;
  const hy = fly ? -58 : -78;
  a += circle(hx, hy, 18, head, stroke(darken(head, 0.4), 3.4));
  a += ellipse(hx + 6, hy + 2, 9, 7, '#FFFFFF', { opacity: 0.9 });
  a += path(`M${hx + 14} ${hy - 6}C${hx + 28} ${hy - 6} ${hx + 30} ${hy + 6} ${hx + 24} ${hy + 14}C${hx + 22} ${hy + 6} ${hx + 18} ${hy + 4} ${hx + 14} ${hy + 6}Z`, '#FFF0D6', stroke('#B9967A', 2.6));
  a += face({ x: hx + 4, y: hy - 2, s: 0.5, mood: o.mood ?? 'happy', look: 0.6, gap: 8, blush: false });
  a += shine(hx - 6, hy - 9, 4, 2.4, -25, 0.6);
  if (!fly) a += path('M-6 -4v6M6 -4v6', 'none', stroke('#B9967A', 3)) + path('M-11 3h10M1 3h10', 'none', stroke('#B9967A', 3));
  // flying parrots are centred on the body
  return place(fly ? g(a, { transform: 'translate(-6 46)' }) : a, x, y, s, !!o.flip);
}

/** Scene centres of a flying parrot flock (for count badges). */
export function parrotPoints(x: number, y: number, count: number, o: { s?: number; spread?: number; flip?: boolean; seed?: number } = {}): Pt[] {
  const sp = (o.spread ?? 1) * (o.s ?? 1);
  const dir = o.flip ? -1 : 1;
  const r = rng(o.seed ?? 5);
  return range(count).map((i) => {
    const row = Math.ceil(i / 2);
    const side = i === 0 ? 0 : i % 2 ? -1 : 1;
    return [x - dir * row * 70 * sp + (r() - 0.5) * 10 * sp, y + side * row * 34 * sp + (r() - 0.5) * 8 * sp] as Pt;
  });
}

/** A V-shaped flock of `count` flying parrots led from (x, y), flying right (flip to fly left). Colours cycle through `colors`. */
export function parrotFlock(x: number, y: number, o: { count?: number; s?: number; spread?: number; flip?: boolean; seed?: number; colors?: string[] } = {}): string {
  const colors = o.colors ?? ['#8FDC8A', J.coral, '#FFD66B'];
  const heads = [J.coral, J.lemon, '#8FDC8A'];
  const wings = [J.lemon, '#8FDC8A', J.coral];
  return parrotPoints(x, y, o.count ?? 3, o)
    .map(([px, py], i) => parrot(px, py, (o.s ?? 1) * 0.6, { pose: 'fly', flip: o.flip, color: colors[i % colors.length], head: heads[i % heads.length], wing: wings[i % wings.length] }))
    .join('');
}

/* ------------------------------------------------------------------ leaf-cutter ants */

/** A leaf-cutter ant walking right on (x, y) carrying a leaf piece (colour) or nothing (false). ≈ 40 wide, 50 tall with leaf at s = 1. */
export function ant(x: number, y: number, s: number, o: { color?: string; leaf?: string | false; flip?: boolean } = {}): string {
  const color = o.color ?? '#E39A7A';
  const L = darken(color, 0.45);
  let a = '';
  // legs
  a += path('M-8 -10L-16 0M-2 -10L-4 0M4 -10L10 0', 'none', stroke(L, 2.6));
  // body: abdomen, thorax, head
  a += ellipse(-14, -12, 9, 7, color, stroke(L, 2.4)) + ellipse(-1, -11, 6, 5, color, stroke(L, 2.4)) + circle(11, -14, 6.5, color, stroke(L, 2.4));
  a += path('M14 -20Q18 -28 24 -28M12 -20Q14 -30 18 -32', 'none', stroke(L, 1.8));
  a += circle(13, -15, 1.8, P.ink) + circle(13.6, -15.6, 0.6, '#FFFFFF');
  a += shine(-16, -15, 3, 1.8, -20, 0.6);
  if (o.leaf !== false) {
    const lc = o.leaf ?? J.leaf;
    const lln = darken(lc, 0.42);
    a += path('M14 -18L6 -30', 'none', stroke(L, 2));
    a += path('M6 -30C-10 -30 -16 -48 -6 -58C2 -56 4 -50 10 -52C16 -44 18 -32 6 -30Z', lc, stroke(lln, 2.4)) + path('M6 -30Q0 -42 -4 -54', 'none', { ...stroke(lighten(lc, 0.45), 1.8) });
  }
  return place(a, x, y, s, !!o.flip);
}

/** Scene centres (ant + leaf) of `count` ants marching along the ground line from (x0, y0) to (x1, y1). Same arguments as antTrail. */
export function antPoints(x0: number, y0: number, x1: number, y1: number, count: number, s = 1): Pt[] {
  return range(count).map((i) => {
    const t = count === 1 ? 0.5 : i / (count - 1);
    return [x0 + (x1 - x0) * t, y0 + (y1 - y0) * t + Math.sin(t * Math.PI * 2) * 4 - 22 * s] as Pt;
  });
}

/** A marching line of leaf-cutter ants with their feet on the line (x0, y0) → (x1, y1) (they face towards x1). `leaves` cycles colours; false = empty-handed. */
export function antTrail(x0: number, y0: number, x1: number, y1: number, count: number, o: { s?: number; leaves?: string[] | false; color?: string } = {}): string {
  const s = o.s ?? 1;
  const leaves = o.leaves === false ? false : o.leaves ?? [J.leaf, J.lime, J.orchid, J.leafDeep];
  return antPoints(x0, y0, x1, y1, count, s)
    .map(([px, py], i) => ant(px, py + 22 * s, s, { flip: x1 < x0, color: o.color, leaf: leaves ? leaves[i % leaves.length] : false }))
    .join('');
}

/* ------------------------------------------------------------------ river fish */

/** A round pastel river fish centred on (x, y), facing right (≈ 64 wide at s = 1). `jump` arcs it out of the water with drops. */
export function riverFish(x: number, y: number, s: number, o: { color?: string; fin?: string; stripes?: number; flip?: boolean; jump?: boolean; mood?: Mood } = {}): string {
  const color = o.color ?? J.mango;
  const L = darken(color, 0.42);
  const fin = o.fin ?? lighten(color, 0.3);
  const k = Math.max(0, Math.min(3, o.stripes ?? 2));
  let a = '';
  a += path('M-20 0L-36 -14Q-32 0 -36 14Z', fin, stroke(darken(fin, 0.42), 2.6));
  a += path('M-8 -16Q2 -26 12 -18Z', fin, stroke(darken(fin, 0.42), 2.4));
  const bodyD = 'M-22 0C-22 -12 -8 -18 4 -18C18 -18 30 -8 30 0C30 8 18 18 4 18C-8 18 -22 12 -22 0Z';
  a += path(bodyD, color, stroke(L, 3));
  for (let i = 0; i < k; i++) a += path(`M${-8 + i * 10} -15Q${-11 + i * 10} 0 ${-8 + i * 10} 15`, 'none', stroke(lighten(color, 0.5), 4));
  a += path(bodyD, 'none', stroke(L, 3));
  a += path('M4 4Q-2 10 4 12', 'none', stroke(darken(fin, 0.3), 2.4));
  a += face({ x: 16, y: -3, s: 0.42, mood: o.mood ?? 'happy', look: 0.6, gap: 8, blush: false });
  a += shine(-4, -10, 6, 2.4, -10, 0.6);
  let out = place(a, 0, 0, 1, false, o.jump ? -24 : 0);
  if (o.jump) out += ellipse(-30, 30, 22, 6, 'none', { ...stroke('#FFFFFF', 3), opacity: 0.9 }) + circle(-44, 16, 3.4, '#E6FBFF', stroke('#8FCBDC', 1.6)) + circle(-20, 12, 2.6, '#E6FBFF', stroke('#8FCBDC', 1.4)) + circle(-36, 4, 2.2, '#E6FBFF', stroke('#8FCBDC', 1.4));
  return place(out, x, y, s, !!o.flip);
}

/** Scene centres of a little group of river fish (same arguments as fishGroup). */
export function fishPoints(x: number, y: number, count: number, o: { s?: number; spread?: number; seed?: number; flip?: boolean } = {}): Pt[] {
  const sp = (o.spread ?? 1) * (o.s ?? 1);
  const dir = o.flip ? -1 : 1;
  const r = rng(o.seed ?? 3);
  return range(count).map((i) => [x - dir * i * 58 * sp + (r() - 0.5) * 8 * sp, y + (i % 2 ? 16 : -6) * sp + (r() - 0.5) * 8 * sp] as Pt);
}

/** A little line of `count` river fish swimming right (flip for left). Colours cycle through `colors`. */
export function fishGroup(x: number, y: number, o: { count?: number; s?: number; spread?: number; seed?: number; flip?: boolean; colors?: string[] } = {}): string {
  const colors = o.colors ?? [J.mango, J.coral, J.lilac];
  return fishPoints(x, y, o.count ?? 3, o)
    .map(([px, py], i) => riverFish(px, py, (o.s ?? 1) * (i === 0 ? 1 : 0.9), { color: colors[i % colors.length], flip: o.flip }))
    .join('');
}

/** Small helpers re-exported for level authors. */
export { leaflet, blossom };
