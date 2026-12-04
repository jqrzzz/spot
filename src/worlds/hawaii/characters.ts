/**
 * Hawaii’s Volcanoes — the local cast.
 *
 *  - Kiki — a fluffy nēnē gosling (the Hawaiian goose): a soft plum cap, buttery cheeks, a
 *           cream neck with soft stripes, scalloped taupe feathers, little webbed feet and a
 *           hibiscus tucked behind one ear. Options for making differences: flower colour, a
 *           woven bag, the number of neck stripes and something to hold.
 * Plus a small crowd: basking honu (green sea turtles) resting on the sand, with a `count`
 * option and a points helper for counting badges.
 *
 * The visiting Sunset Canyon cast (Bramble, Dusty, Juno, Hoot, Sage) is imported straight from
 * `../sunset-canyon/characters.ts`, and Shelby the sea turtle from `../coral-cove/characters.ts`.
 *
 * Every character is drawn around its ground point (0,0) and placed with `place()`. Faces come
 * from the shared `face()` so they match the rest of Little Wonder.
 */
import { P, circle, darken, ellipse, face, lighten, n, path, range, shine, stroke } from '../../art/kit.ts';
import type { Mood } from '../../art/kit.ts';
import { H, dshadow, hibiscus, place } from './props.ts';

export type KikiPose = 'stand' | 'wave' | 'hold' | 'cheer' | 'sit';

export interface KikiOpts {
  s?: number;
  mood?: Mood;
  /** Pupils: -1 looks left, 1 looks right. */
  look?: number;
  flip?: boolean;
  /** 'sit' = settled down on her tummy, feet tucked in (wings folded). */
  pose?: KikiPose;
  /** Held item (local markup, drawn over the body and under the wings). Wing tips meet near (0, -46) in 'hold'. */
  holding?: string;
  shadow?: boolean;
  /** Hibiscus behind her ear (colour), or false for none. Default pink. */
  flower?: string | false;
  /** Little woven bag on a strap across her chest (colour), or false. */
  bag?: string | false;
  /** Soft stripes on her neck (0–4, default 3). */
  stripes?: number;
  /** Body feather colour. */
  color?: string;
  /** Head cap colour. */
  cap?: string;
}

const NENE = {
  body: '#D8BEA9',
  wing: '#C3A491',
  bar: '#FFF3E8',
  belly: '#FFF6EC',
  cap: '#6F6388',
  cheek: '#FCE0B6',
  neck: '#FFF1DA',
  neckStripe: '#C9A994',
  beak: '#55496E',
  feet: '#7F7194',
};

/** A soft rounded wing from the shoulder (x0, y0) to the tip (x1, y1), `w` wide; side +1/-1 bends it outward. Pale feather bars. */
function gooseWing(x0: number, y0: number, x1: number, y1: number, w: number, fill: string, line: string, side: number): string {
  const len = Math.hypot(x1 - x0, y1 - y0) || 1;
  const ux = (x1 - x0) / len;
  const uy = (y1 - y0) / len;
  const px = -uy * side;
  const py = ux * side;
  const P2 = (t: number, k: number, along = 0): string => `${n(x0 + (x1 - x0) * t + px * w * k + ux * w * along)} ${n(y0 + (y1 - y0) * t + py * w * k + uy * w * along)}`;
  const d = `M${P2(0, 0)}C${P2(0.12, 1)} ${P2(1, 0.75, -0.2)} ${P2(1, 0.12, 0.2)}C${P2(1, -0.5, 0.4)} ${P2(0.45, -0.5)} ${P2(0, 0)}Z`;
  const bars = `M${P2(0.42, 0.72)}Q${P2(0.5, 0.3)} ${P2(0.47, -0.2)}M${P2(0.62, 0.66)}Q${P2(0.7, 0.28)} ${P2(0.67, -0.22)}M${P2(0.8, 0.5)}Q${P2(0.87, 0.2)} ${P2(0.84, -0.2)}`;
  return path(d, fill, stroke(line, 3.4)) + path(bars, 'none', { ...stroke(NENE.bar, 2.6), opacity: 0.9 });
}

/** Wing tips [left, right] for a pose: [x0, y0, x1, y1]. */
function wingsFor(pose: KikiPose): Array<[number, number, number, number]> {
  switch (pose) {
    case 'wave':
      return [
        [-30, -60, -42, -24],
        [30, -62, 66, -100],
      ];
    case 'cheer':
      return [
        [-30, -62, -66, -100],
        [30, -62, 66, -100],
      ];
    case 'hold':
      return [
        [-30, -60, -10, -38],
        [30, -60, 10, -38],
      ];
    default:
      return [
        [-30, -60, -42, -24],
        [30, -60, 42, -24],
      ];
  }
}

/**
 * Kiki the nēnē gosling (≈ 165 tall at s = 1 with her flower, ≈ 100 wide). Ground point between her
 * webbed feet ('sit' puts her tummy on the ground).
 */
export function kiki(x: number, y: number, o: KikiOpts = {}): string {
  const s = o.s ?? 1;
  const pose = o.pose ?? 'stand';
  const sit = pose === 'sit';
  const by = sit ? 12 : 0;
  const body = o.color ?? NENE.body;
  const L = darken(body, 0.48);
  const wingC = o.color ? darken(body, 0.08) : NENE.wing;
  const cap = o.cap ?? NENE.cap;
  const CL = darken(cap, 0.34);
  let a = o.shadow === false ? '' : dshadow(0, 0, sit ? 48 : 42, 8, 0.22);
  const W = wingsFor(sit ? 'stand' : pose).map(([x0, y0, x1, y1]) => [x0, y0 + by, x1, y1 + (sit ? by * 0.5 : 0)] as [number, number, number, number]);
  const raised = (y0: number, y1: number): boolean => y1 < y0;
  // raised wings sit behind the body
  W.forEach(([x0, y0, x1, y1], i) => {
    if (raised(y0, y1)) a += gooseWing(x0, y0, x1, y1, 17, wingC, L, i ? -1 : 1);
  });
  // perky tail
  a += path(`M-30 ${-30 + by}Q-50 ${-38 + by} -54 ${-52 + by}Q-44 ${-30 + by} -34 ${-20 + by}Z`, wingC, stroke(L, 3.2));
  // legs + webbed feet
  if (!sit) {
    for (const sx of [-1, 1]) {
      a += path(`M${sx * 12} -18V-6`, 'none', stroke(darken(NENE.feet, 0.35), 8)) + path(`M${sx * 12} -18V-6`, 'none', stroke(NENE.feet, 4));
      const fx = sx * 14;
      a += path(`M${fx - 13} -1Q${fx - 13} -10 ${fx} -9Q${fx + 13} -10 ${fx + 13} -1Q${fx + 6.5} -4.5 ${fx} -1Q${fx - 6.5} -4.5 ${fx - 13} -1Z`, NENE.feet, stroke(darken(NENE.feet, 0.35), 2.6));
    }
  } else {
    for (const sx of [-1, 1]) a += ellipse(sx * 20, -3, 11, 5, NENE.feet, stroke(darken(NENE.feet, 0.35), 2.4));
  }
  // chubby body
  a += path(`M-38 ${-16 + by}C${sit ? -54 : -48} ${-46 + by} -30 ${-72 + by} 0 ${-72 + by}C30 ${-72 + by} ${sit ? 54 : 48} ${-46 + by} 38 ${-16 + by}Q0 ${-2 + by} -38 ${-16 + by}Z`, body, stroke(L, 4));
  a += ellipse(0, -38 + by, 23, 25, NENE.belly);
  a += path(`M-10 ${-30 + by}q5 4 10 0M2 ${-40 + by}q5 4 10 0M-8 ${-50 + by}q5 4 10 0`, 'none', { ...stroke(darken(NENE.belly, 0.14), 2.2), opacity: 0.8 });
  a += shine(-24, -58 + by, 7, 4.5, -30, 0.45);
  // the soft striped neck
  a += path(`M-13 ${-64 + by}C-14 ${-76 + by} -13 ${-86 + by} -12 ${-98 + by}H12C13 ${-86 + by} 14 ${-76 + by} 13 ${-64 + by}Z`, NENE.neck, stroke(L, 3.4));
  const stripes = Math.max(0, Math.min(4, o.stripes ?? 3));
  for (let i = 0; i < stripes; i++) {
    const yy = -90 + by + i * (22 / Math.max(1, stripes - 0.4));
    a += path(`M-11 ${n(yy + 3)}Q0 ${n(yy - 2)} 11 ${n(yy + 3)}`, 'none', stroke(NENE.neckStripe, 3.2));
  }
  // woven bag on a strap
  if (o.bag) {
    const bc = o.bag;
    const bl = darken(bc, 0.42);
    a += path(`M24 ${-64 + by}L-30 ${-30 + by}`, 'none', stroke(bl, 6)) + path(`M24 ${-64 + by}L-30 ${-30 + by}`, 'none', stroke(lighten(bc, 0.1), 3));
    a += path(`M-52 ${-36 + by}H-12L-15 ${-10 + by}Q-16 ${-5 + by} -21 ${-5 + by}H-43Q-48 ${-5 + by} -49 ${-10 + by}Z`, bc, stroke(bl, 3));
    a += path(`M-48 ${-26 + by}H-16M-47 ${-17 + by}H-17M-41 ${-34 + by}L-37 ${-6 + by}M-32 ${-34 + by}L-31 ${-6 + by}M-23 ${-34 + by}L-25 ${-6 + by}`, 'none', { ...stroke(bl, 1.6), opacity: 0.45 });
    a += path(`M-54 ${-36 + by}Q-32 ${-44 + by} -10 ${-36 + by}L-14 ${-27 + by}Q-32 ${-33 + by} -50 ${-27 + by}Z`, darken(bc, 0.08), stroke(bl, 2.6));
    a += circle(-32, -31 + by, 4.2, H.brights[0], stroke(darken(H.brights[0], 0.3), 1.6));
  }
  if (o.holding) a += o.holding;
  // folded / holding wings over the body
  W.forEach(([x0, y0, x1, y1], i) => {
    if (!raised(y0, y1)) a += gooseWing(x0, y0, x1, y1, 17, wingC, L, i ? -1 : 1);
  });
  // head: buttery cheeks, a soft plum cap that runs down the middle of her face to the bill
  const hy = -124 + by;
  a += circle(0, hy, 33, NENE.cheek, stroke(CL, 4));
  const capD = `M-33.5 ${hy - 2}C-35 ${hy - 26} -18 ${hy - 34} 0 ${hy - 34}C18 ${hy - 34} 35 ${hy - 26} 33.5 ${hy - 2}Q29 ${hy - 14} 19 ${hy - 16}Q9 ${hy - 17} 6 ${hy - 9}L5 ${hy + 4}H-5L-6 ${hy - 9}Q-9 ${hy - 17} -19 ${hy - 16}Q-29 ${hy - 14} -33.5 ${hy - 2}Z`;
  a += path(capD, cap);
  a += path(`M-33.5 ${hy - 2}C-35 ${hy - 26} -18 ${hy - 34} 0 ${hy - 34}C18 ${hy - 34} 35 ${hy - 26} 33.5 ${hy - 2}`, 'none', stroke(CL, 4));
  a += path(`M-9 ${hy - 32}Q-4 ${hy - 44} 1 ${hy - 35}Q6 ${hy - 46} 11 ${hy - 32}`, cap, stroke(CL, 3));
  a += shine(-17, hy - 22, 7, 4, -30, 0.35);
  a += face({ x: 0, y: hy, s: 0.92, mood: o.mood ?? 'happy', look: o.look, gap: 16, blush: '#FF9DA8' });
  // a little goose bill (it covers the shared mouth; joyful moods open the beak)
  const mood = o.mood ?? 'happy';
  const open = mood === 'joy' || mood === 'surprised';
  const BL = darken(NENE.beak, 0.35);
  a += ellipse(0, hy + 13, 10, 7.5, NENE.cheek);
  if (open) {
    a += path(`M-8 ${hy + 8}Q0 ${hy + 21} 8 ${hy + 8}Z`, '#FF8FA3', stroke(BL, 1.8));
    a += path(`M-7 ${hy + 13}Q0 ${hy + 22} 7 ${hy + 13}Q0 ${hy + 18} -7 ${hy + 13}Z`, lighten(NENE.beak, 0.18), stroke(BL, 1.8));
  } else {
    a += path(`M-8 ${hy + 9}Q0 ${hy + 17} 8 ${hy + 9}Z`, lighten(NENE.beak, 0.18), stroke(BL, 1.8));
  }
  a += path(`M-14 ${hy + 2}Q0 ${hy - 4} 14 ${hy + 2}Q15.5 ${hy + 9} 8 ${hy + 10.5}Q0 ${hy + 12} -8 ${hy + 10.5}Q-15.5 ${hy + 9} -14 ${hy + 2}Z`, NENE.beak, stroke(BL, 2));
  a += circle(-4, hy + 4, 1.3, '#FFFFFF', { opacity: 0.55 }) + circle(4, hy + 4, 1.3, '#FFFFFF', { opacity: 0.55 }) + ellipse(-7, hy + 1.8, 3.6, 1.3, '#FFFFFF', { opacity: 0.5 });
  // hibiscus behind her ear
  if (o.flower !== false) {
    const fc = o.flower ?? H.flowers[0];
    a += path(`M16 ${hy - 26}Q28 ${hy - 42} 40 ${hy - 36}Q32 ${hy - 26} 16 ${hy - 26}Z`, H.leaf, stroke(H.leafLine, 2));
    a += hibiscus(29, hy - 22, 12, fc, { rot: 12 });
  }
  return place(a, x, y, s, o.flip);
}

/* ------------------------------------------------------------------ basking honu */

const HONU = { shell: '#B4CF9C', scute: '#E2F0CF', skin: '#BFE6D0', spot: '#EAF8EE' };

/** Side-view eye: open dot, sleepy arc or happy ^ arc. */
function sideEye(x: number, y: number, r: number, mood: 'happy' | 'sleepy' | 'joy'): string {
  if (mood === 'happy') return circle(x, y, r, P.ink) + circle(x + r * 0.35, y - r * 0.35, r * 0.38, '#FFFFFF');
  const d = mood === 'sleepy' ? `M${n(x - r)} ${n(y - r * 0.2)}Q${n(x)} ${n(y + r)} ${n(x + r)} ${n(y - r * 0.2)}` : `M${n(x - r)} ${n(y + r * 0.4)}Q${n(x)} ${n(y - r)} ${n(x + r)} ${n(y + r * 0.4)}`;
  return path(d, 'none', stroke(P.ink, Math.max(1.8, r * 0.6)));
}

export interface HonuOpts {
  mood?: 'happy' | 'sleepy' | 'joy';
  flip?: boolean;
  shell?: string;
  /** A tiny flower resting on the shell (colour), or none. */
  flower?: string | false;
}

/** A green sea turtle resting on the sand, side view facing right (≈ 130 wide × 56 tall at s = 1). Ground point under the shell. */
export function honu(x: number, y: number, s = 1, o: HonuOpts = {}): string {
  const shell = o.shell ?? HONU.shell;
  const sl = darken(shell, 0.42);
  const skin = HONU.skin;
  const kl = darken(skin, 0.45);
  let a = dshadow(4, 0, 66, 7, 0.22);
  // back flipper and far front flipper
  a += path('M-46 -4Q-64 -2 -70 6Q-54 8 -40 2Z', darken(skin, 0.08), stroke(kl, 2.8));
  a += path('M18 -4Q30 -8 42 -2Q32 2 18 2Z', darken(skin, 0.1), stroke(kl, 2.6));
  // neck + head resting forward on the sand
  a += path('M36 -16Q50 -20 60 -16', 'none', stroke(kl, 20)) + path('M36 -16Q50 -20 60 -16', 'none', stroke(skin, 13));
  a += path('M56 -16C56 -30 70 -34 80 -30C90 -26 92 -14 86 -8C80 -2 64 -2 58 -6C55 -8 56 -12 56 -16Z', skin, stroke(kl, 3));
  a += circle(64, -24, 2, HONU.spot) + circle(70, -28, 1.8, HONU.spot) + circle(74, -12, 1.6, HONU.spot);
  a += sideEye(76, -20, 3.4, o.mood ?? 'sleepy') + ellipse(74, -12, 4.5, 2.6, P.blush, { opacity: 0.5 }) + path('M80 -10Q84 -8 88 -11', 'none', stroke(kl, 1.8));
  // shell dome with scutes
  a += path('M-58 -6C-58 -36 -30 -54 -2 -54C28 -54 50 -38 52 -8Q0 2 -58 -6Z', shell, stroke(sl, 3.4));
  a += path('M-14 -50L-8 -30L12 -30L18 -48M-8 -30L-14 -8M12 -30L18 -6M-8 -30L-34 -26L-46 -8M12 -30L34 -26L44 -10M-34 -26L-40 -42M34 -26L38 -40', 'none', { ...stroke(HONU.scute, 3), opacity: 0.9 });
  a += path('M-56 -6Q0 4 52 -8', 'none', stroke(lighten(shell, 0.35), 4)) + path('M-58 -6Q0 4 52 -8', 'none', stroke(sl, 3));
  a += shine(-26, -40, 12, 5, -12, 0.45);
  // near front flipper resting on the sand
  a += path('M24 -6Q42 -6 54 4Q38 8 22 2Z', skin, stroke(kl, 2.8));
  if (o.flower) a += hibiscus(-6, -50, 7, o.flower);
  return place(a, x, y, s, !!o.flip);
}

function honuFeet(x: number, y: number, o: { count?: number; s?: number; spacing?: number; flip?: boolean }): Array<[number, number]> {
  const s = o.s ?? 1;
  const dir = o.flip ? -1 : 1;
  return range(Math.max(0, o.count ?? 3)).map((i) => [x - dir * i * (o.spacing ?? 120) * s, y + (i % 2 ? 16 : 0) * s] as [number, number]);
}

/** Badge points (shell centres) of a row of basking honu. */
export function honuPoints(x: number, y: number, o: { count?: number; s?: number; spacing?: number; flip?: boolean } = {}): Array<[number, number]> {
  const s = o.s ?? 1;
  return honuFeet(x, y, o).map(([px, py]) => [n(px), n(py - 26 * s)] as [number, number]);
}

/** A loose row of `count` honu basking on the sand, led from (x, y) (flip = heads to the left). */
export function honuGroup(x: number, y: number, o: { count?: number; s?: number; spacing?: number; flip?: boolean; moods?: Array<'happy' | 'sleepy' | 'joy'>; flowers?: Array<string | false> } = {}): string {
  return honuFeet(x, y, o)
    .map(([px, py], i) => ({ px, py, i }))
    .sort((p, q) => p.py - q.py)
    .map(({ px, py, i }) => honu(px, py, o.s ?? 1, { flip: o.flip, mood: o.moods ? o.moods[i % o.moods.length] : 'sleepy', flower: o.flowers ? o.flowers[i % o.flowers.length] : false }))
    .join('');
}
