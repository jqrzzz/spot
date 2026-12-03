/**
 * Sunset Canyon — the canyon cast.
 *
 *  - Bramble — a chunky, woolly bison calf with little horns (the main character).
 *  - Dusty   — a round prairie dog with buck teeth; pops out of his burrow and keeps lookout.
 *  - Juno    — a dove-grey kit fox with enormous ears and a bushy plum-tipped tail.
 *  - Hoot    — a little burrowing owl on long legs, with white brows and round glasses.
 *  - Sage    — a friendly mint gecko with a curly tail and sticky round toes.
 * Plus small herds and flocks with a `count`: quail families (mama + chicks), butterflies,
 * jackrabbits and a far-away bison herd, each with a helper returning their scene points for
 * counting badges.
 *
 * Every character is drawn around its ground point (0,0) and placed with `place()`. All faces come
 * from the shared `face()` so they match the rest of Little Wonder. Common options: `s`, `mood`,
 * `look`, `flip`, `pose` ('stand' | 'wave' | 'hold' | 'cheer' | 'point' + one extra natural pose per
 * character), `holding` (local markup drawn over the body, under the arms), `shadow`, and the
 * accessories `hat` + `hatStyle` + `hatBand`, `bandana`, `pack` (backpack colour) and `flower`.
 */
import { P, circle, darken, ellipse, face, g, lighten, n, path, polar, puff, range, rect, rng, shine, stroke, url } from '../../art/kit.ts';
import type { Mood } from '../../art/kit.ts';
import { S, bandanaArt, blossom, dshadow, hatArt, place } from './props.ts';
import type { HatStyle } from './props.ts';

export type Pose = 'stand' | 'wave' | 'hold' | 'cheer' | 'point';

export interface CanyonCharOpts {
  s?: number;
  mood?: Mood;
  /** Pupils: -1 looks left, 1 looks right. */
  look?: number;
  flip?: boolean;
  pose?: Pose;
  /** Something held in front (local coords, drawn over the body, under the arms). Hands meet near (0, hand height) in 'hold'. */
  holding?: string;
  shadow?: boolean;
  /** Hat colour, or false/undefined for none. */
  hat?: string | false;
  /** 'cowboy' (default), 'ranger' or 'sun'. */
  hatStyle?: HatStyle;
  hatBand?: string;
  /** Neck bandana colour, or none. */
  bandana?: string | false;
  /** Backpack colour (straps in front, pack peeking out behind), or none. */
  pack?: string | false;
  /** Flower tucked by the ear (colour), or none. */
  flower?: string | false;
}

/* ------------------------------------------------------------------ shared bits */

/** A stroked limb from the shoulder to a round hand/paw/hoof. */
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
        [-sx, sy, -sx - 12 * r, sy + 28 * r, -4],
        [sx, sy, sx + 36 * r, sy - 44 * r, 12],
      ];
    case 'cheer':
      return [
        [-sx, sy, -sx - 36 * r, sy - 44 * r, -12],
        [sx, sy, sx + 36 * r, sy - 44 * r, 12],
      ];
    case 'hold':
      return [
        [-sx, sy, -12, sy + 22 * r, -8],
        [sx, sy, 12, sy + 22 * r, 8],
      ];
    case 'point':
      return [
        [-sx, sy, -sx - 12 * r, sy + 28 * r, -4],
        [sx, sy, sx + 46 * r, sy - 6 * r, -8],
      ];
    default:
      return [
        [-sx, sy, -sx - 12 * r, sy + 28 * r, -4],
        [sx, sy, sx + 12 * r, sy + 28 * r, 4],
      ];
  }
}

/** Backpack peeking out behind the body's left side (draw before the body). */
function packBehind(x: number, y: number, h: number, color: string): string {
  const ln = darken(color, 0.38);
  return rect(x - 18, y, 36, h, 12, color, stroke(ln, 3.5)) + rect(x - 14, y + h * 0.5, 22, h * 0.36, 6, lighten(color, 0.3), stroke(ln, 2.4)) + rect(x - 16, y + h - 6, 32, 12, 6, '#B79BFF', stroke(darken('#B79BFF', 0.36), 2.4));
}

/** Backpack straps over the shoulders (draw after the body). */
function packStraps(sx: number, y0: number, y1: number, color: string): string {
  const ln = darken(color, 0.38);
  const d = `M${n(-sx)} ${n(y0)}Q${n(-sx - 2)} ${n((y0 + y1) / 2)} ${n(-sx + 2)} ${n(y1)}M${n(sx)} ${n(y0)}Q${n(sx + 2)} ${n((y0 + y1) / 2)} ${n(sx - 2)} ${n(y1)}`;
  return path(d, 'none', stroke(ln, 9)) + path(d, 'none', stroke(color, 5)) + rect(-sx - 4, y1 - 14, 8, 6, 2, S.gold, stroke(S.goldDeep, 1.4)) + rect(sx - 4, y1 - 14, 8, 6, 2, S.gold, stroke(S.goldDeep, 1.4));
}

/** Hat + flower for a head whose top is at y = top, half-width hw. */
function headwear(o: Pick<CanyonCharOpts, 'hat' | 'hatStyle' | 'hatBand' | 'flower'>, cx: number, top: number, hw: number, earX: number, earY: number): string {
  let a = '';
  if (o.flower) a += blossom(cx + earX, earY, hw * 0.24, o.flower);
  if (o.hat) a += hatArt(o.hatStyle ?? 'cowboy', cx, top, hw, o.hat, o.hatBand ?? (o.hatStyle === 'sun' ? S.flowers[0] : '#FFFFFF'));
  return a;
}

/* ------------------------------------------------------------------ Bramble the bison calf */

const BISON = { fur: '#E2A47E', mane: '#B9806A', belly: '#F8D2B4', muzzle: '#FFE8D6', hoof: '#7D5E74', horn: '#FFF1D8', hornLine: '#B98D6A', nose: '#B07A86', ear: '#FFC2C0' };

export interface BrambleOpts extends CanyonCharOpts {
  /** Main fur colour (a soft cinnamon by default). */
  fur?: string;
  /** Woolly mane / hump / beard colour. */
  mane?: string;
  /** Little horns (default true). */
  horns?: boolean;
}

/** Bramble the bison calf (≈ 175 tall at s = 1 without a hat, ≈ 115 wide). Ground point between the hooves. */
export function bramble(x: number, y: number, o: BrambleOpts = {}): string {
  const s = o.s ?? 1;
  const fur = o.fur ?? BISON.fur;
  const L = darken(fur, 0.4);
  const mane = o.mane ?? BISON.mane;
  const ML = darken(mane, 0.36);
  const pose = o.pose ?? 'stand';
  let a = o.shadow === false ? '' : dshadow(0, 0, 56, 10, 0.22);
  if (o.pack) a += packBehind(-38, -84, 54, o.pack);
  // tail with a woolly tuft
  a += path('M-30 -38Q-50 -40 -52 -20', 'none', stroke(L, 8)) + path('M-30 -38Q-50 -40 -52 -20', 'none', stroke(fur, 4));
  a += puff([[-52, -16, 7], [-47, -11, 6], [-57, -11, 6]], mane, ML, 3);
  // legs + hooves
  for (const lx of [-26, 7]) a += rect(lx, -30, 19, 30, 8, fur, stroke(L, 3.5)) + rect(lx, -11, 19, 11, 4, BISON.hoof, stroke(darken(BISON.hoof, 0.3), 2.6)) + path(`M${lx + 9.5} -10V0`, 'none', stroke(darken(BISON.hoof, 0.35), 2));
  // body
  a += path('M-37 -18C-49 -52 -35 -90 0 -90C35 -90 49 -52 37 -18Q0 -4 -37 -18Z', fur, stroke(L, 4));
  a += ellipse(0, -44, 18, 23, BISON.belly);
  a += shine(-25, -66, 8, 5, -30, 0.4);
  // woolly shoulder cape
  a += puff([[-34, -80, 13], [-20, -91, 14], [0, -95, 15], [20, -91, 14], [34, -80, 13]], mane, ML, 3.5);
  a += path('M-28 -86q6 -6 12 0M-6 -94q6 -6 12 0M16 -88q6 -6 12 0', 'none', { ...stroke(lighten(mane, 0.3), 2.6), opacity: 0.8 });
  if (o.pack) a += packStraps(20, -80, -40, o.pack);
  if (o.bandana) a += bandanaArt(0, -88, 30, o.bandana);
  if (o.holding) a += o.holding;
  for (const [x0, y0, x1, y1, b] of armsFor(pose, -72, 32)) a += limb(x0, y0, x1, y1, b, fur, L, BISON.hoof, 18, 8);
  // head mane (behind the head) and little beard
  a += puff([[-30, -137, 14], [-17, -151, 15], [0, -156, 16], [17, -151, 15], [30, -137, 14], [-36, -119, 11], [36, -119, 11]], mane, ML, 3.5);
  a += puff([[-8, -89, 8], [0, -84, 9], [8, -89, 8]], mane, ML, 3);
  // horns
  if (o.horns !== false) {
    for (const sx of [-1, 1]) {
      const d = `M${sx * 30} -134Q${sx * 50} -136 ${sx * 47} -155`;
      a += path(d, 'none', stroke(BISON.hornLine, 12)) + path(d, 'none', stroke(BISON.horn, 7)) + circle(sx * 47, -155, 3.4, lighten(BISON.horn, 0.5));
    }
  }
  // ears
  for (const sx of [-1, 1]) a += path(`M${sx * 33} -118Q${sx * 58} -124 ${sx * 61} -110Q${sx * 50} -99 ${sx * 34} -106Z`, fur, stroke(L, 3.5)) + path(`M${sx * 38} -114Q${sx * 52} -117 ${sx * 54} -111Q${sx * 47} -106 ${sx * 39} -109Z`, BISON.ear);
  // head
  a += path('M-36 -114C-38 -140 -20 -152 0 -152C20 -152 38 -140 36 -114C34 -96 20 -88 0 -88C-20 -88 -34 -96 -36 -114Z', fur, stroke(L, 4));
  a += ellipse(0, -101, 23, 13.5, BISON.muzzle);
  a += shine(-17, -137, 8, 4.5, -25, 0.45);
  a += puff([[-12, -148, 9], [0, -152, 10], [12, -148, 9]], mane, ML, 3);
  a += face({ x: 0, y: -121, s: 0.9, mood: o.mood ?? 'happy', look: o.look, gap: 15, blush: '#FF9DA8' });
  a += ellipse(0, -111, 6.5, 4, BISON.nose, stroke(darken(BISON.nose, 0.3), 1.6)) + circle(-2, -112.4, 1.3, '#FFFFFF', { opacity: 0.8 });
  a += headwear(o, 0, -152, 36, 38, -132);
  return place(a, x, y, s, o.flip);
}

/* ------------------------------------------------------------------ Dusty the prairie dog */

const PDOG = { fur: '#DDAE7C', belly: '#FFF0DA', ear: '#FFC2B8', nose: '#9E6A6E', tip: '#8E6A62' };

export interface DustyOpts extends Omit<CanyonCharOpts, 'pose'> {
  /** Extra pose 'lookout': one paw shading his eyes, standing tall. */
  pose?: Pose | 'lookout';
  fur?: string;
  /** Popping out of a sandy burrow mound (legs hidden). */
  burrow?: boolean;
  /** Buck teeth (default true). */
  teeth?: boolean;
}

/** Dusty the prairie dog (≈ 132 tall at s = 1). Ground point between his feet (or the burrow rim's base). */
export function dusty(x: number, y: number, o: DustyOpts = {}): string {
  const s = o.s ?? 1;
  const fur = o.fur ?? PDOG.fur;
  const L = darken(fur, 0.4);
  const paw = darken(fur, 0.12);
  const pose = o.pose ?? 'stand';
  const burrow = !!o.burrow;
  let a = o.shadow === false ? '' : dshadow(0, 0, burrow ? 66 : 42, 8, 0.22);
  if (burrow) a += ellipse(0, -40, 36, 10, darken(S.sandDeep, 0.5));
  if (o.pack) a += packBehind(-30, -74, 44, o.pack);
  if (!burrow) {
    a += path('M-24 -16Q-44 -14 -48 -32', 'none', stroke(L, 9)) + path('M-24 -16Q-44 -14 -48 -32', 'none', stroke(fur, 5)) + ellipse(-48, -34, 5, 7, PDOG.tip, stroke(L, 2.4));
    a += ellipse(-14, -4, 12, 6, fur, stroke(L, 3)) + ellipse(14, -4, 12, 6, fur, stroke(L, 3));
  }
  // chubby body
  a += path('M-31 -12C-41 -42 -33 -82 0 -84C33 -82 41 -42 31 -12Q0 0 -31 -12Z', fur, stroke(L, 4));
  a += path('M-18 -16C-22 -40 -16 -64 0 -66C16 -64 22 -40 18 -16Q0 -8 -18 -16Z', PDOG.belly);
  a += shine(-21, -62, 7, 4.5, -30, 0.4);
  if (burrow) {
    a += path('M-66 2C-62 -26 -44 -40 -32 -42Q0 -30 32 -42C44 -40 62 -26 66 2Z', url('snSand'), stroke(S.sandLine, 4));
    a += path('M-48 -16q6 -4 12 0M30 -12q6 -4 12 0M-8 -10q5 -3 10 0', 'none', { ...stroke(S.sandLine, 2.4), opacity: 0.6 }) + ellipse(-30, -6, 5, 3, S.stone, stroke(S.stoneLine, 2)) + ellipse(40, -4, 4, 2.6, '#FFD3B8', stroke(darken('#FFD3B8', 0.32), 2));
  }
  if (o.pack) a += packStraps(17, -74, -40, o.pack);
  if (o.bandana) a += bandanaArt(0, -80, 24, o.bandana);
  if (o.holding) a += o.holding;
  // arms
  const arms: Array<[number, number, number, number, number]> =
    pose === 'stand'
      ? [
          [-22, -64, -7, -52, -8],
          [22, -64, 7, -52, 8],
        ]
      : pose === 'lookout'
        ? [
            [-22, -64, -7, -52, -8],
            [24, -66, 18, -124, 34],
          ]
        : armsFor(pose, -64, 22, 0.85);
  for (const [x0, y0, x1, y1, b] of arms) a += limb(x0, y0, x1, y1, b, fur, L, paw, 14, 6);
  // ears + head
  for (const sx of [-1, 1]) a += circle(sx * 23, -120, 8, fur, stroke(L, 3)) + circle(sx * 23, -120, 4, PDOG.ear);
  a += path('M-31 -100C-33 -122 -18 -132 0 -132C18 -132 33 -122 31 -100C29 -86 17 -80 0 -80C-17 -80 -29 -86 -31 -100Z', fur, stroke(L, 4));
  a += ellipse(0, -92, 14, 9.5, PDOG.belly);
  a += shine(-15, -120, 7, 4, -25, 0.45);
  a += face({ x: 0, y: -104, s: 0.84, mood: o.mood ?? 'happy', look: o.look, gap: 13, blush: '#FF9DA8' });
  a += ellipse(0, -95, 4.6, 3.2, PDOG.nose) + circle(-1.5, -96, 1, '#FFFFFF', { opacity: 0.8 });
  if (o.teeth !== false) a += rect(-3.8, -91, 3.6, 4.8, 1.2, '#FFFFFF', stroke(L, 1.3)) + rect(0.2, -91, 3.6, 4.8, 1.2, '#FFFFFF', stroke(L, 1.3));
  a += path('M-14 -93h-8M-14 -89l-7 2M14 -93h8M14 -89l7 2', 'none', { ...stroke(L, 1.4), opacity: 0.5 });
  if (pose === 'lookout') a += ellipse(12, -124, 12, 6, paw, { ...stroke(L, 3), transform: 'rotate(-12 12 -124)' }) + path('M6 -121l-2 4M12 -120l-1 4M18 -122l0 4', 'none', { ...stroke(L, 1.6), opacity: 0.6 });
  a += headwear(o, 0, -131, 30, 24, -116);
  return place(a, x, y, s, o.flip);
}

/* ------------------------------------------------------------------ Juno the kit fox */

const FOX = { fur: '#DCD3E8', cream: '#FFF8F0', ear: '#FFC9CC', tip: '#7E6E96', nose: '#6E5B8C', sock: '#B9AED0' };

export interface JunoOpts extends Omit<CanyonCharOpts, 'pose'> {
  /** Extra pose 'sit': sitting up on her haunches with her tail curled up behind (front paws down, so `holding` is not used). */
  pose?: Pose | 'sit';
  fur?: string;
  /** Tail tip colour. */
  tailTip?: string;
}

/** Juno the kit fox (≈ 180 tall at s = 1 including her big ears; 'sit' ≈ 165). Ground point between her paws. */
export function juno(x: number, y: number, o: JunoOpts = {}): string {
  const s = o.s ?? 1;
  const fur = o.fur ?? FOX.fur;
  const L = darken(fur, 0.42);
  const tip = o.tailTip ?? FOX.tip;
  const pose = o.pose ?? 'stand';
  const sit = pose === 'sit';
  const dy = sit ? 14 : 0;
  let a = o.shadow === false ? '' : dshadow(0, 0, sit ? 60 : 46, 9, 0.22);
  // bushy tail
  if (!sit) {
    const tail = 'M-16 -24C-44 -20 -70 -38 -68 -68C-67 -86 -54 -96 -42 -94C-48 -80 -46 -60 -32 -48C-26 -42 -20 -36 -16 -24Z';
    a += path(tail, fur, stroke(L, 4));
    a += path('M-68 -68C-67 -86 -54 -96 -42 -94C-46 -86 -47 -78 -46 -72C-54 -74 -62 -72 -68 -68Z', tip, stroke(L, 3));
    a += path('M-52 -50Q-58 -60 -58 -70', 'none', { ...stroke('#FFFFFF', 3.5), opacity: 0.5 });
  }
  if (o.pack) a += packBehind(-28, -76 + dy, 44, o.pack);
  if (!sit) {
    for (const lx of [-20, 6]) a += rect(lx, -28, 14, 28, 7, fur, stroke(L, 3.5)) + rect(lx, -10, 14, 10, 5, FOX.sock);
    a += rect(-20, -28, 14, 28, 7, 'none', stroke(L, 3.5)) + rect(6, -28, 14, 28, 7, 'none', stroke(L, 3.5));
  } else {
    const tail = 'M6 -12C34 -6 60 -14 66 -36C72 -54 62 -68 50 -68C56 -54 50 -36 30 -28C20 -24 10 -22 4 -20Z';
    a += path(tail, fur, stroke(L, 4)) + path('M66 -38C71 -54 62 -68 50 -68C53 -62 54 -56 54 -50C58 -46 62 -42 66 -38Z', tip, stroke(L, 3));
    a += ellipse(-24, -18, 18, 17, fur, stroke(L, 3.5)) + ellipse(24, -18, 18, 17, fur, stroke(L, 3.5));
    a += ellipse(-34, -4, 11, 5.5, FOX.sock, stroke(L, 3)) + ellipse(34, -4, 11, 5.5, FOX.sock, stroke(L, 3));
  }
  // body
  a += path(`M-27 ${-14 + dy}C-35 ${-44 + dy} -25 ${-78 + dy} 0 ${-78 + dy}C25 ${-78 + dy} 35 ${-44 + dy} 27 ${-14 + dy}Q0 ${-4 + dy} -27 ${-14 + dy}Z`, fur, stroke(L, 4));
  a += ellipse(0, -44 + dy, 14, 22, FOX.cream);
  a += shine(-18, -64 + dy, 6, 4, -30, 0.45);
  if (o.pack) a += packStraps(16, -76 + dy, -42 + dy, o.pack);
  if (o.bandana) a += bandanaArt(0, -78 + dy, 24, o.bandana);
  if (o.holding) a += o.holding;
  const arms: Array<[number, number, number, number, number]> = sit
    ? [
        [-20, -50, -11, -7, -3],
        [20, -50, 11, -7, 3],
      ]
    : armsFor(pose as Pose, -64, 21, 0.9);
  for (const [x0, y0, x1, y1, b] of arms) a += limb(x0, y0, x1, y1, b, fur, L, FOX.sock, 15, 6.5);
  // big ears
  const hy = dy;
  for (const sx of [-1, 1]) {
    a += path(`M${sx * 12} ${-128 + hy}C${sx * 18} ${-152 + hy} ${sx * 32} ${-172 + hy} ${sx * 46} ${-182 + hy}C${sx * 52} ${-162 + hy} ${sx * 48} ${-134 + hy} ${sx * 34} ${-110 + hy}Z`, fur, stroke(L, 4));
    a += path(`M${sx * 17} ${-126 + hy}C${sx * 23} ${-146 + hy} ${sx * 33} ${-160 + hy} ${sx * 42} ${-168 + hy}C${sx * 45} ${-152 + hy} ${sx * 42} ${-134 + hy} ${sx * 32} ${-118 + hy}Z`, FOX.ear);
  }
  // head with pointed cheek tufts
  a += path(`M-35 ${-102 + hy}C-37 ${-126 + hy} -20 ${-138 + hy} 0 ${-138 + hy}C20 ${-138 + hy} 37 ${-126 + hy} 35 ${-102 + hy}L45 ${-92 + hy}L30 ${-88 + hy}C22 ${-81 + hy} 12 ${-78 + hy} 0 ${-78 + hy}C-12 ${-78 + hy} -22 ${-81 + hy} -30 ${-88 + hy}L-45 ${-92 + hy}Z`, fur, stroke(L, 4));
  a += path(`M-40 ${-93 + hy}L-26 ${-98 + hy}Q-12 ${-101 + hy} 0 ${-106 + hy}Q12 ${-101 + hy} 26 ${-98 + hy}L40 ${-93 + hy}L29 ${-89 + hy}C21 ${-82 + hy} 11 ${-80 + hy} 0 ${-80 + hy}C-11 ${-80 + hy} -21 ${-82 + hy} -29 ${-89 + hy}Z`, FOX.cream);
  a += shine(-16, -124 + hy, 8, 4.5, -25, 0.45);
  a += face({ x: 0, y: -111 + hy, s: 0.86, mood: o.mood ?? 'happy', look: o.look, gap: 14, blush: '#FFB0BC' });
  a += ellipse(0, -100.5 + hy, 5, 3.4, FOX.nose) + circle(-1.6, -101.5 + hy, 1.1, '#FFFFFF', { opacity: 0.8 });
  a += headwear(o, 0, -134 + hy, 30, 30, -120 + hy);
  return place(a, x, y, s, o.flip);
}

/* ------------------------------------------------------------------ Hoot the burrowing owl */

const OWL = { body: '#D7AE8A', disc: '#FFF2E0', belly: '#FFF4E4', bar: '#C99A72', spot: '#FFF8EE', leg: '#F4DDB0', beak: '#FFCF6B' };

export interface HootOpts extends Omit<CanyonCharOpts, 'pose'> {
  /** Extra pose 'fly': wings spread wide, feet tucked up. */
  pose?: Pose | 'fly';
  color?: string;
  /** Glasses frame colour, or false for none (default lilac). */
  glasses?: string | false;
  glassesShape?: 'round' | 'square';
}

/** One wing as a soft teardrop from the shoulder (x0,y0) to the tip (x1,y1). */
function wing(x0: number, y0: number, x1: number, y1: number, w: number, fill: string, line: string, side: number): string {
  const mx = (x0 + x1) / 2;
  const my = (y0 + y1) / 2;
  const len = Math.hypot(x1 - x0, y1 - y0) || 1;
  const px = (-(y1 - y0) / len) * w * side;
  const py = ((x1 - x0) / len) * w * side;
  const d = `M${n(x0)} ${n(y0)}Q${n(mx + px)} ${n(my + py)} ${n(x1)} ${n(y1)}Q${n(mx - px * 0.5)} ${n(my - py * 0.5)} ${n(x0)} ${n(y0)}Z`;
  const f1 = `M${n(x0 + (x1 - x0) * 0.45 + px * 0.45)} ${n(y0 + (y1 - y0) * 0.45 + py * 0.45)}L${n(x0 + (x1 - x0) * 0.62)} ${n(y0 + (y1 - y0) * 0.62)}`;
  const f2 = `M${n(x0 + (x1 - x0) * 0.68 + px * 0.3)} ${n(y0 + (y1 - y0) * 0.68 + py * 0.3)}L${n(x0 + (x1 - x0) * 0.8)} ${n(y0 + (y1 - y0) * 0.8)}`;
  return path(d, fill, stroke(line, 3.5)) + path(f1 + f2, 'none', { ...stroke(line, 2.2), opacity: 0.55 }) + circle(mx + px * 0.2, my + py * 0.2, 2.4, OWL.spot);
}

/** Hoot the burrowing owl (≈ 136 tall at s = 1 on her long legs; 'fly' ≈ 180 wide). Ground point under her feet. */
export function hoot(x: number, y: number, o: HootOpts = {}): string {
  const s = o.s ?? 1;
  const c = o.color ?? OWL.body;
  const L = darken(c, 0.42);
  const pose = o.pose ?? 'stand';
  const fly = pose === 'fly';
  const legL = darken(OWL.leg, 0.42);
  let a = o.shadow === false ? '' : dshadow(0, 0, 34, 7, fly ? 0.12 : 0.22);
  const W: Array<[number, number, number, number]> =
    pose === 'wave'
      ? [
          [-30, -86, -38, -50],
          [30, -88, 62, -124],
        ]
      : pose === 'cheer' || fly
        ? [
            [-30, -88, fly ? -92 : -62, fly ? -112 : -124],
            [30, -88, fly ? 92 : 62, fly ? -112 : -124],
          ]
        : pose === 'hold'
          ? [
              [-30, -86, -10, -60],
              [30, -86, 10, -60],
            ]
          : pose === 'point'
            ? [
                [-30, -86, -38, -50],
                [30, -86, 70, -92],
              ]
            : [
                [-30, -86, -38, -50],
                [30, -86, 38, -50],
              ];
  // long legs
  for (const sx of [-1, 1]) {
    const d = fly ? `M${sx * 8} -40Q${sx * 12} -30 ${sx * 8} -24` : `M${sx * 9} -40V-5`;
    a += path(d, 'none', stroke(legL, 8)) + path(d, 'none', stroke(OWL.leg, 4));
    const fy = fly ? -22 : -3;
    a += path(`M${sx * 9} ${fy}l-6 4M${sx * 9} ${fy}l0 5M${sx * 9} ${fy}l6 4`, 'none', stroke(legL, 3.2));
  }
  if (o.pack) a += packBehind(-28, -92, 40, o.pack);
  if (fly) for (const [i, [x0, y0, x1, y1]] of W.entries()) a += wing(x0, y0, x1, y1, 30, c, L, i ? -1 : 1);
  // body + head in one round blob
  a += path('M-32 -58C-40 -94 -30 -134 0 -134C30 -134 40 -94 32 -58C28 -44 16 -38 0 -38C-16 -38 -28 -44 -32 -58Z', c, stroke(L, 4));
  a += path('M-20 -46C-24 -62 -18 -76 0 -78C18 -76 24 -62 20 -46Q0 -38 -20 -46Z', OWL.belly);
  a += path('M-14 -70l4 3l4 -3M4 -70l4 3l4 -3M-17 -60l4 3l4 -3M-4 -61l4 3l4 -3M9 -60l4 3l4 -3M-10 -50l4 3l4 -3M4 -50l4 3l4 -3', 'none', { ...stroke(OWL.bar, 2.4), opacity: 0.85 });
  for (const [sx, sy] of [
    [-22, -120],
    [-10, -128],
    [10, -128],
    [22, -120],
    [-30, -92],
    [30, -92],
    [-27, -104],
    [27, -104],
  ])
    a += circle(sx, sy, 2.6, OWL.spot);
  a += shine(-20, -118, 7, 4, -30, 0.4);
  // facial disc + white brows
  a += ellipse(0, -102, 27, 21, OWL.disc);
  const brow = 'M-25 -114Q-14 -124 -3 -115M25 -114Q14 -124 3 -115';
  a += path(brow, 'none', stroke(L, 7.5)) + path(brow, 'none', stroke('#FFFFFF', 4));
  if (o.pack) a += packStraps(17, -84, -50, o.pack);
  if (o.bandana) a += bandanaArt(0, -78, 22, o.bandana);
  if (o.holding) a += o.holding;
  if (!fly) for (const [i, [x0, y0, x1, y1]] of W.entries()) a += wing(x0, y0, x1, y1, 13, c, L, i ? -1 : 1);
  a += face({ x: 0, y: -103, s: 0.88, mood: o.mood ?? 'happy', look: o.look, gap: 13, blush: '#FFA8A8' });
  a += path('M-4.5 -100L4.5 -100L0 -93Z', OWL.beak, stroke(darken(OWL.beak, 0.38), 1.6));
  if (o.glasses !== false) {
    const gc = o.glasses ?? '#9C7EEB';
    const gl = darken(gc, 0.25);
    const lens = (cx: number) => (o.glassesShape === 'square' ? rect(cx - 11, -114, 22, 21, 5, '#FFFFFF', { ...stroke(gc, 3.2), 'fill-opacity': 0.25 }) : circle(cx, -103.5, 11.5, '#FFFFFF', { ...stroke(gc, 3.2), 'fill-opacity': 0.25 }));
    a += lens(-11.4) + lens(11.4) + path('M-1.5 -106Q0 -109 1.5 -106', 'none', stroke(gl, 2.6)) + path('M-23 -106L-28 -108M23 -106L28 -108', 'none', stroke(gl, 2.6));
  }
  a += headwear(o, 0, -132, 30, 26, -122);
  return place(a, x, y, s, o.flip);
}

/* ------------------------------------------------------------------ Sage the gecko */

const GECKO = { skin: '#A9E4BD', belly: '#F2FFE6', spot: '#FFC48A' };

export interface SageOpts extends CanyonCharOpts {
  color?: string;
  /** Pattern colour. */
  spots?: string;
  /** 'spots' (default), 'stripes' (bands) or 'plain'. */
  pattern?: 'spots' | 'stripes' | 'plain';
}

/** Sage the gecko (≈ 140 tall at s = 1, curly tail to the left). Ground point between his feet. */
export function sage(x: number, y: number, o: SageOpts = {}): string {
  const s = o.s ?? 1;
  const c = o.color ?? GECKO.skin;
  const L = darken(c, 0.42);
  const sp = o.spots ?? GECKO.spot;
  const pat = o.pattern ?? 'spots';
  const pose = o.pose ?? 'stand';
  let a = o.shadow === false ? '' : dshadow(0, 0, 44, 8, 0.22);
  if (o.pack) a += packBehind(-24, -70, 40, o.pack);
  // curly tail
  const t1 = 'M-10 -22C-34 -14 -58 -18 -62 -40';
  const t2 = 'M-62 -40C-66 -60 -44 -70 -36 -58C-30 -50 -38 -42 -45 -47';
  a += path(t1, 'none', stroke(L, 17)) + path(t2, 'none', stroke(L, 12)) + path(t1, 'none', stroke(c, 11)) + path(t2, 'none', stroke(c, 6.5));
  if (pat === 'spots') a += circle(-30, -20, 3.4, sp) + circle(-50, -26, 3, sp) + circle(-60, -46, 2.6, sp);
  else if (pat === 'stripes') a += path('M-30 -26v12M-48 -32v12M-63 -48h10', 'none', stroke(sp, 4));
  // legs with sticky toes
  for (const sx of [-1, 1]) {
    const d = `M${sx * 10} -24Q${sx * 22} -16 ${sx * 17} -5`;
    a += path(d, 'none', stroke(L, 12)) + path(d, 'none', stroke(c, 7));
    for (const t of [-7, 0, 7]) a += circle(sx * 17 + t, -2 - Math.abs(t) * 0.2, 3.6, lighten(c, 0.25), stroke(L, 2.2));
  }
  // body
  a += path('M-22 -18C-28 -44 -22 -72 0 -72C22 -72 28 -44 22 -18Q0 -8 -22 -18Z', c, stroke(L, 4));
  a += path('M-12 -20C-15 -40 -12 -60 0 -62C12 -60 15 -40 12 -20Q0 -14 -12 -20Z', GECKO.belly);
  a += path('M-9 -30h18M-10 -40h20M-9 -50h18', 'none', { ...stroke(darken(GECKO.belly, 0.12), 2), opacity: 0.7 });
  if (pat === 'spots') a += circle(-18, -56, 2.6, sp) + circle(18, -48, 2.4, sp);
  if (o.pack) a += packStraps(15, -68, -38, o.pack);
  if (o.bandana) a += bandanaArt(0, -70, 22, o.bandana);
  if (o.holding) a += o.holding;
  for (const [x0, y0, x1, y1, b] of armsFor(pose, -58, 18, 0.85)) {
    a += limb(x0, y0, x1, y1, b, c, L, c, 13, 5.5);
    for (const ang of [-50, 0, 50]) {
      const dir = (Math.atan2(y1 - y0, x1 - x0) * 180) / Math.PI;
      const [tx, ty] = polar(x1, y1, 6.5, dir + ang);
      a += circle(tx, ty, 2.6, lighten(c, 0.25), stroke(L, 1.8));
    }
  }
  // big round head
  a += path('M-40 -98C-42 -124 -22 -136 0 -136C22 -136 42 -124 40 -98C38 -78 20 -70 0 -70C-20 -70 -38 -78 -40 -98Z', c, stroke(L, 4));
  if (pat === 'spots') for (const [sx, sy, sr] of [[-24, -122, 4.2], [20, -126, 3.6], [32, -110, 3], [-33, -106, 3], [6, -130, 2.6]] as const) a += circle(sx, sy, sr, sp);
  else if (pat === 'stripes') a += path('M-30 -118Q-20 -126 -10 -130M10 -130Q20 -126 30 -118', 'none', stroke(sp, 4.5));
  a += shine(-20, -122, 8, 4.5, -25, 0.45);
  a += face({ x: 0, y: -100, s: 1.02, mood: o.mood ?? 'happy', look: o.look, gap: 17, blush: '#FF9FB0' });
  a += circle(-4, -110, 1.2, L, { opacity: 0.5 }) + circle(4, -110, 1.2, L, { opacity: 0.5 });
  a += headwear(o, 0, -134, 34, 36, -120);
  return place(a, x, y, s, o.flip);
}

/* ------------------------------------------------------------------ quail families */

const QUAIL = { body: '#BDB6DD', belly: '#FFEACB', plume: '#6E5B8C', leg: '#E8A66A', chick: '#F6DDB0', chickStripe: '#C9976A' };

/** Simple side-view bird eye: 'happy' dot, 'sleepy' closed arc, 'joy' ^ arc. */
function birdEye(x: number, y: number, r: number, mood: 'happy' | 'sleepy' | 'joy' = 'happy'): string {
  if (mood === 'happy') return circle(x, y, r, P.ink) + circle(x + r * 0.35, y - r * 0.35, r * 0.38, '#FFFFFF');
  const d = mood === 'sleepy' ? `M${n(x - r)} ${n(y - r * 0.2)}Q${n(x)} ${n(y + r)} ${n(x + r)} ${n(y - r * 0.2)}` : `M${n(x - r)} ${n(y + r * 0.4)}Q${n(x)} ${n(y - r)} ${n(x + r)} ${n(y + r * 0.4)}`;
  return path(d, 'none', stroke(P.ink, Math.max(1.6, r * 0.6)));
}

/** Mama quail facing right with her curly topknot plume (≈ 80 tall at s = 1). Ground point under her feet. */
export function quail(x: number, y: number, s = 1, o: { color?: string; belly?: string; plume?: string; mood?: 'happy' | 'sleepy' | 'joy'; flip?: boolean; bandana?: string | false } = {}): string {
  const c = o.color ?? QUAIL.body;
  const L = darken(c, 0.42);
  const pl = o.plume ?? QUAIL.plume;
  let a = dshadow(0, 0, 28, 5, 0.2);
  a += path('M-6 -10V-2M6 -10V-2', 'none', stroke(darken(QUAIL.leg, 0.35), 5)) + path('M-6 -10V-2M6 -10V-2', 'none', stroke(QUAIL.leg, 2.4)) + path('M-6 -2h-5M6 -2h5', 'none', stroke(darken(QUAIL.leg, 0.35), 2.4));
  a += path('M-24 -26L-40 -36L-36 -20Z', c, stroke(L, 3));
  a += path('M-30 -22C-30 -40 -14 -48 4 -46C22 -44 30 -32 28 -20C26 -8 14 -4 0 -4C-18 -4 -30 -10 -30 -22Z', c, stroke(L, 3.5));
  a += path('M-10 -10C-6 -20 10 -24 24 -18C22 -8 12 -6 0 -6C-4 -6 -8 -7 -10 -10Z', o.belly ?? QUAIL.belly);
  a += path('M0 -14l3 3l3 -3M8 -16l3 3l3 -3M10 -10l3 3l3 -3', 'none', { ...stroke(darken(o.belly ?? QUAIL.belly, 0.3), 1.6), opacity: 0.8 });
  a += path('M-24 -26C-16 -36 0 -34 6 -26C0 -20 -14 -18 -24 -26Z', lighten(c, 0.15), stroke(L, 2.4)) + circle(-14, -28, 1.8, '#FFFFFF') + circle(-6, -27, 1.8, '#FFFFFF');
  // head
  a += circle(20, -48, 14, c, stroke(L, 3.5));
  a += path('M10 -52Q20 -46 32 -52', 'none', { ...stroke('#FFFFFF', 3), opacity: 0.9 });
  a += path('M14 -60Q12 -74 20 -80', 'none', stroke(pl, 3)) + path('M20 -80C16 -88 26 -92 30 -86C32 -82 26 -78 20 -80Z', pl, stroke(darken(pl, 0.3), 1.6));
  a += birdEye(24, -50, 3.2, o.mood ?? 'happy') + ellipse(22, -43, 4, 2.4, P.blush, { opacity: 0.5 });
  a += path('M33 -50L40 -46L33 -43Z', '#8C7FB8', stroke(darken('#8C7FB8', 0.3), 1.4));
  a += shine(8, -54, 4, 2.4, -30, 0.6);
  if (o.bandana) a += bandanaArt(18, -36, 10, o.bandana, { dots: false });
  return place(a, x, y, s, !!o.flip);
}

/** Fuzzy quail chick (front view, ≈ 40 tall at s = 1). Ground point under its feet. */
export function quailChick(x: number, y: number, s = 1, o: { color?: string; mood?: Mood; flip?: boolean; bow?: string | false } = {}): string {
  const c = o.color ?? QUAIL.chick;
  const L = darken(c, 0.42);
  let a = dshadow(0, 0, 16, 3.5, 0.2);
  a += path('M-5 -6V-1M5 -6V-1', 'none', stroke(darken(QUAIL.leg, 0.35), 4)) + path('M-5 -6V-1M5 -6V-1', 'none', stroke(QUAIL.leg, 2));
  a += path('M0 -36C12 -36 18 -28 18 -18C18 -8 10 -4 0 -4C-10 -4 -18 -8 -18 -18C-18 -28 -12 -36 0 -36Z', c, stroke(L, 2.8));
  a += path('M0 -36Q-2 -30 0 -26M-6 -34Q-8 -30 -8 -26M6 -34Q8 -30 8 -26', 'none', stroke(QUAIL.chickStripe, 2.6));
  a += path('M-2 -36Q0 -44 4 -42M-2 -36Q-6 -42 -8 -40', 'none', stroke(L, 2));
  a += ellipse(0, -12, 10, 7, '#FFF6E2');
  a += face({ x: 0, y: -22, s: 0.42, mood: o.mood ?? 'happy', gap: 12, blush: P.pink });
  a += path('M-2.6 -19.5L2.6 -19.5L0 -16Z', '#E8A66A', stroke(darken('#E8A66A', 0.3), 1.2));
  a += shine(-8, -30, 3.4, 2, -30, 0.6);
  if (o.bow) a += path('M8 -34l-6 -5v10zM8 -34l6 -5v10z', o.bow, stroke(darken(o.bow, 0.3), 1.4));
  return place(a, x, y, s, !!o.flip);
}

/** Ground points of the chicks in a quail family (same options as quailFamily). */
function quailChickFeet(x: number, y: number, o: { count?: number; s?: number; spacing?: number; flip?: boolean; mama?: boolean }): Array<[number, number]> {
  const s = o.s ?? 1;
  const dir = o.flip ? -1 : 1;
  const sp = (o.spacing ?? 34) * s;
  const start = o.mama === false ? 0 : 44 * s;
  return range(Math.max(0, o.count ?? 3)).map((i) => [x - dir * (start + i * sp), y + (i % 2 ? 4 : -2) * s] as [number, number]);
}

/** Badge points (body centres) of the chicks in a quail family, for counting. */
export function quailPoints(x: number, y: number, o: { count?: number; s?: number; spacing?: number; flip?: boolean; mama?: boolean } = {}): Array<[number, number]> {
  const s = o.s ?? 1;
  return quailChickFeet(x, y, o).map(([px, py]) => [n(px), n(py - 20 * s)] as [number, number]);
}

/** A quail family walking in a line: mama at (x, y) facing right (flip = left) and `count` chicks trailing behind her. */
export function quailFamily(x: number, y: number, o: { count?: number; s?: number; spacing?: number; flip?: boolean; mama?: boolean; color?: string; chickColor?: string; mood?: Mood; bows?: string[] } = {}): string {
  const s = o.s ?? 1;
  let a = '';
  quailChickFeet(x, y, o)
    .reverse()
    .forEach(([px, py], k, arr) => (a += quailChick(px, py, s, { color: o.chickColor, mood: o.mood ?? 'happy', flip: o.flip, bow: o.bows ? o.bows[(arr.length - 1 - k) % o.bows.length] : false })));
  if (o.mama !== false) a += quail(x, y, s, { color: o.color, flip: o.flip });
  return a;
}

/* ------------------------------------------------------------------ butterflies */

export type WingPattern = 'dots' | 'stripes' | 'hearts' | 'plain';

/** Butterfly centred on its body at (x, y) (≈ 90 wide at s = 1). */
export function butterfly(x: number, y: number, s = 1, o: { wing?: string; lower?: string; pattern?: WingPattern; mark?: string; rot?: number; body?: string } = {}): string {
  const wc = o.wing ?? '#FFB45C';
  const lc = o.lower ?? lighten(wc, 0.2);
  const l = darken(wc, 0.34);
  const mark = o.mark ?? '#FFFFFF';
  const upper = (d: number) => path(`M0 -4C${d * 10} -34 ${d * 46} -40 ${d * 44} -14C${d * 42} 4 ${d * 18} 6 0 0Z`, wc, stroke(l, 3));
  const lower = (d: number) => path(`M0 2C${d * 22} 4 ${d * 36} 16 ${d * 28} 30C${d * 20} 40 ${d * 6} 28 0 6Z`, lc, stroke(l, 3));
  let marks = '';
  for (const d of [-1, 1]) {
    const pat = o.pattern ?? 'dots';
    if (pat === 'dots') marks += circle(d * 26, -20, 6.5, mark, stroke(l, 1.6)) + circle(d * 13, -10, 4, mark, stroke(l, 1.4)) + circle(d * 18, 18, 4.5, mark, stroke(l, 1.4));
    else if (pat === 'stripes') marks += path(`M${d * 14} -30Q${d * 22} -18 ${d * 18} -2M${d * 28} -30Q${d * 36} -20 ${d * 32} -8M${d * 12} 12Q${d * 20} 18 ${d * 18} 28`, 'none', stroke(mark, 4.4));
    else if (pat === 'hearts') marks += path(`M${d * 24} -12C${d * 12} -18 ${d * 16} -30 ${d * 24} -24C${d * 32} -30 ${d * 36} -18 ${d * 24} -12Z`, mark, stroke(l, 1.4));
  }
  const bc = o.body ?? '#8C6FA8';
  const body = ellipse(0, 4, 5, 18, bc, stroke(P.ink, 2.2)) + circle(0, -16, 6.5, bc, stroke(P.ink, 2.2)) + path('M-2 -21q-5 -10 -10 -12M2 -21q5 -10 10 -12', 'none', stroke(P.ink, 2)) + circle(-12, -33, 2.2, P.ink) + circle(12, -33, 2.2, P.ink);
  return place(lower(-1) + lower(1) + upper(-1) + upper(1) + marks + body, x, y, s, false, o.rot ?? 0);
}

/** Butterfly cluster slots (any prefix looks balanced), before `spread` scaling. */
const FLUTTER: Array<[number, number]> = [
  [0, 0],
  [-62, -24],
  [60, -30],
  [-30, 36],
  [42, 32],
  [-96, 18],
  [98, 6],
  [8, -54],
  [-58, -66],
  [66, -70],
];

/** Badge points of a loose cluster of up to 10 butterflies around (x, y) (≈ 200 × 110 at spread 1). */
export function butterflyPoints(x: number, y: number, o: { count?: number; spread?: number; seed?: number } = {}): Array<[number, number]> {
  const k = o.spread ?? 1;
  const r = rng(o.seed ?? 4);
  return FLUTTER.slice(0, Math.max(0, Math.min(10, o.count ?? 3))).map(([dx, dy]) => [n(x + (dx + (r() - 0.5) * 14) * k), n(y + (dy + (r() - 0.5) * 12) * k)] as [number, number]);
}

/** A loose cluster of `count` butterflies around (x, y). `colors` cycle per butterfly. */
export function butterflies(x: number, y: number, o: { count?: number; colors?: string[]; s?: number; spread?: number; seed?: number; pattern?: WingPattern } = {}): string {
  const cols = o.colors ?? S.flowers.filter((c) => c !== '#FFFFFF');
  const r = rng((o.seed ?? 4) + 7);
  return butterflyPoints(x, y, o)
    .map(([px, py], i) => butterfly(px, py, (o.s ?? 0.5) * (0.9 + r() * 0.2), { wing: cols[i % cols.length], pattern: o.pattern ?? (['dots', 'stripes', 'hearts'] as WingPattern[])[i % 3], rot: (r() - 0.5) * 40 }))
    .join('');
}

/* ------------------------------------------------------------------ jackrabbits */

const HARE = { fur: '#E3CDB8', belly: '#FFF6EC', ear: '#FFC2C8', tail: '#FFFFFF' };

/** Jackrabbit facing right with very long ears. 'sit' ≈ 100 tall, 'hop' ≈ 120 wide at s = 1. Ground point under it. */
export function jackrabbit(x: number, y: number, s = 1, o: { color?: string; pose?: 'sit' | 'hop'; mood?: Mood; flip?: boolean; bandana?: string | false } = {}): string {
  const c = o.color ?? HARE.fur;
  const L = darken(c, 0.42);
  const hop = o.pose === 'hop';
  let a = dshadow(0, 0, hop ? 44 : 32, 5, hop ? 0.12 : 0.2);
  const lift = hop ? -14 : 0;
  const ears = (ex: number, ey: number, rot: number) => {
    let e = '';
    for (const [dx, rr] of [
      [-6, rot - 8],
      [6, rot + 8],
    ] as const)
      e += g(ellipse(0, -24, 7.5, 26, c, stroke(L, 3)) + ellipse(0, -24, 3.6, 18, HARE.ear), { transform: `translate(${ex + dx} ${ey}) rotate(${rr})` });
    return e;
  };
  if (!hop) {
    a += circle(-28, -16, 7.5, HARE.tail, stroke(L, 2.6));
    a += path('M-30 -6C-36 -30 -20 -52 2 -50C20 -48 28 -34 24 -6Q0 2 -30 -6Z', c, stroke(L, 3.5));
    a += ellipse(-6, -4, 20, 6, c, stroke(L, 3)) + ellipse(16, -4, 7, 5, c, stroke(L, 3));
    a += ellipse(8, -24, 9, 14, HARE.belly);
    a += ears(14, -66, 14);
    a += ellipse(22, -60, 17, 14, c, stroke(L, 3.5));
    a += face({ x: 24, y: -62, s: 0.5, mood: o.mood ?? 'happy', look: 0.6, gap: 10, blush: P.pink });
    a += ellipse(37, -58, 2.6, 2, '#FF8FB1');
    a += shine(-14, -36, 6, 4, -30, 0.45);
    if (o.bandana) a += bandanaArt(20, -48, 12, o.bandana, { dots: false });
  } else {
    a += path(`M-44 ${-6 + lift}L-62 ${2 + lift}`, 'none', stroke(L, 10)) + path(`M-44 ${-6 + lift}L-62 ${2 + lift}`, 'none', stroke(c, 5.5));
    a += path(`M26 ${-14 + lift}L44 ${-4 + lift}`, 'none', stroke(L, 9)) + path(`M26 ${-14 + lift}L44 ${-4 + lift}`, 'none', stroke(c, 4.5));
    a += circle(-44, -30 + lift, 7, HARE.tail, stroke(L, 2.6));
    a += path(`M-46 ${-20 + lift}C-44 ${-44 + lift} -10 ${-50 + lift} 14 ${-40 + lift}C30 ${-34 + lift} 34 ${-16 + lift} 20 ${-10 + lift}C0 ${-4 + lift} -36 ${-4 + lift} -46 ${-20 + lift}Z`, c, stroke(L, 3.5));
    a += ellipse(0, -14 + lift, 16, 5, HARE.belly);
    a += ears(18, -50 + lift, -55);
    a += ellipse(30, -46 + lift, 16, 13, c, stroke(L, 3.5));
    a += face({ x: 32, y: -48 + lift, s: 0.48, mood: o.mood ?? 'joy', look: 0.8, gap: 10, blush: P.pink });
    a += ellipse(45, -44 + lift, 2.6, 2, '#FF8FB1');
    if (o.bandana) a += bandanaArt(22, -36 + lift, 11, o.bandana, { dots: false });
  }
  return place(a, x, y, s, !!o.flip);
}

/** Ground points of a row of jackrabbits (same options as `jackrabbits`). */
function hareFeet(x: number, y: number, o: { count?: number; s?: number; spacing?: number; flip?: boolean }): Array<[number, number]> {
  const s = o.s ?? 1;
  const dir = o.flip ? -1 : 1;
  return range(Math.max(0, o.count ?? 3)).map((i) => [x - dir * i * (o.spacing ?? 78) * s, y + (i % 2 ? 8 : 0) * s] as [number, number]);
}

/** Badge points (body centres) of a row of jackrabbits, for counting. */
export function jackrabbitPoints(x: number, y: number, o: { count?: number; s?: number; spacing?: number; flip?: boolean; pose?: 'sit' | 'hop' } = {}): Array<[number, number]> {
  const s = o.s ?? 1;
  return hareFeet(x, y, o).map(([px, py]) => [n(px), n(py - (o.pose === 'hop' ? 40 : 32) * s)] as [number, number]);
}

/** A row of `count` jackrabbits led from (x, y) facing right (flip = left); `colors` cycle. */
export function jackrabbits(x: number, y: number, o: { count?: number; s?: number; spacing?: number; flip?: boolean; pose?: 'sit' | 'hop'; colors?: string[]; mood?: Mood } = {}): string {
  return hareFeet(x, y, o)
    .reverse()
    .map(([px, py], i, arr) => jackrabbit(px, py, o.s ?? 1, { color: o.colors ? o.colors[(arr.length - 1 - i) % o.colors.length] : undefined, pose: o.pose, flip: o.flip, mood: o.mood }))
    .join('');
}

/* ------------------------------------------------------------------ far-away bison herd */

/** Little grazing bison (side view, facing right; ≈ 100 wide × 66 tall at s = 1). Ground point under it. */
export function farBison(x: number, y: number, s = 1, o: { color?: string; mane?: string; flip?: boolean; graze?: boolean } = {}): string {
  const c = o.color ?? '#D79A78';
  const m = o.mane ?? '#AE7862';
  const L = darken(m, 0.38);
  const hy = o.graze === false ? -34 : -18;
  let a = dshadow(0, 0, 46, 5, 0.18);
  for (const lx of [-30, -16, 18, 30]) a += rect(lx - 4.5, -22, 9, 22, 4, lx === -16 || lx === 30 ? darken(c, 0.1) : c, stroke(L, 2.6));
  a += path('M-42 -24Q-50 -28 -48 -14', 'none', stroke(L, 3));
  a += path('M-44 -22C-46 -42 -30 -46 -10 -44C10 -42 30 -40 36 -26C36 -14 20 -12 0 -12C-24 -12 -42 -12 -44 -22Z', c, stroke(L, 3));
  a += puff([[6, -42, 15], [22, -40, 14], [34, -32, 12], [-8, -40, 11]], m, L, 3);
  a += puff([[44, hy + 2, 12], [50, hy + 10, 9]], m, L, 3);
  a += path(`M40 ${hy - 6}q-2 -10 6 -12`, 'none', stroke('#FFF1D8', 3.4));
  a += circle(52, hy + 2, 2, P.ink);
  a += shine(-26, -36, 6, 3, -20, 0.4);
  return place(a, x, y, s, !!o.flip);
}

function bisonFeet(x: number, y: number, o: { count?: number; s?: number; spacing?: number; flip?: boolean }): Array<[number, number]> {
  const s = o.s ?? 1;
  const dir = o.flip ? -1 : 1;
  return range(Math.max(0, o.count ?? 3)).map((i) => [x - dir * i * (o.spacing ?? 110) * s, y + (i % 2 ? 6 : 0) * s] as [number, number]);
}

/** Badge points (body centres) of a far bison herd. */
export function bisonHerdPoints(x: number, y: number, o: { count?: number; s?: number; spacing?: number; flip?: boolean } = {}): Array<[number, number]> {
  const s = o.s ?? 1;
  return bisonFeet(x, y, o).map(([px, py]) => [n(px), n(py - 30 * s)] as [number, number]);
}

/** A far-away herd of `count` grazing bison in a loose line led from (x, y). */
export function bisonHerd(x: number, y: number, o: { count?: number; s?: number; spacing?: number; flip?: boolean; color?: string } = {}): string {
  return bisonFeet(x, y, o)
    .map(([px, py], i) => farBison(px, py, o.s ?? 1, { color: o.color, flip: o.flip, graze: i % 2 === 0 }))
    .join('');
}
