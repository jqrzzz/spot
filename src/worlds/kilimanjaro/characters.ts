/**
 * Mount Kilimanjaro — the local cast.
 *
 *  - Kibo     — a fluffy black-and-white colobus monkey: soft plum-black fur, a white brow band
 *               and beard framing a pale face, a flowing white cape of fur hanging from the
 *               shoulders and a very long white tail with a big fluffy tuft. Options include a
 *               hiking hat (or a bobble beanie for the snowy top), a little backpack (with an
 *               optional rolled mat) and a knitted scarf. Poses: stand, wave, hold, cheer and hang (from a
 *               branch, anchored at the hands).
 *  - colobusSit — a member of Kibo's troop sitting on a branch with its tail hanging down
 *               (babies are born pure white!).
 *  - hyraxes  — a cuddly crowd of rock hyraxes with a `count` option and `hyraxPoints()`.
 *  - giraffe  — a grown-up giraffe (side view) for the plains below the mountain.
 *  - turaco   — a green forest turaco with a crest and a long violet tail.
 *  - chameleon — a three-horned chameleon for a branch (its colour is a parameter, of course).
 *
 * The visiting cast (Kito, Zuri, Jabari, Ziggy and Kiko) comes from Savanna Safari: import it
 * from `../savanna-safari/characters.ts` in the levels.
 *
 * Every character is drawn around its ground point (0, 0) and placed with `place()`. All faces
 * come from the shared `face()` so they match the rest of Little Wonder.
 */
import { P, circle, darken, ellipse, face, g, lighten, n, path, polar, puff, range, rect, rng, shine, stroke } from '../../art/kit.ts';
import type { Mood } from '../../art/kit.ts';
import { KI, gshadow, place, toScene } from './props.ts';

export type KiboPose = 'stand' | 'wave' | 'hold' | 'cheer' | 'hang';

/** How far below the gripping hands Kibo's feet dangle in the 'hang' pose (local units). */
export const KIBO_HANG = 200;
/** Local y of Kibo's head centre when standing. */
const KIBO_HEAD = -134;

const COL = {
  fur: '#5F5779',
  furLight: '#7A7296',
  line: '#3D3456',
  cape: '#FFFFFF',
  capeShade: '#E7E3F4',
  capeLine: '#9E96C0',
  face: '#DCD3E6',
  muzzle: '#F3EEF7',
  hand: '#6B6388',
};

export interface KiboOpts {
  s?: number;
  mood?: Mood;
  /** Pupils: -1 looks left, 1 looks right. */
  look?: number;
  flip?: boolean;
  pose?: KiboPose;
  /** Something held in front (local coords, drawn over the body, under the arms). */
  holding?: string;
  shadow?: boolean;
  /** Fur colour (default soft plum-black). */
  fur?: string;
  /** Cape and tail colour (default white). */
  cape?: string;
  /** Tail curling up behind (default), drooping down to the ground, or hanging (auto for 'hang'). */
  tail?: 'up' | 'down';
  /** Hat colour, or false. */
  hat?: string | false;
  /** 'hiking' bucket hat (default) or a bobble 'beanie'. */
  hatKind?: 'hiking' | 'beanie';
  hatBand?: string;
  /** Backpack colour, or false. */
  backpack?: string | false;
  /** Rolled sleeping mat on the backpack (colour), or false. */
  bedroll?: string | false;
  /** Knitted scarf colour, or false. */
  scarf?: string | false;
  scarfStripe?: string;
}

/* ------------------------------------------------------------------ accessories */

/** A floppy hiking bucket hat sitting on a head top at (cx, top), half-width hw. */
export function hikingHat(cx: number, top: number, hw: number, color: string, band: string = KI.coral): string {
  const ln = darken(color, 0.38);
  const by = top + hw * 0.34;
  return (
    path(`M${n(cx - hw * 1.32)} ${n(by + hw * 0.16)}Q${n(cx - hw * 1.1)} ${n(by - hw * 0.12)} ${n(cx)} ${n(by - hw * 0.1)}Q${n(cx + hw * 1.1)} ${n(by - hw * 0.12)} ${n(cx + hw * 1.32)} ${n(by + hw * 0.16)}Q${n(cx)} ${n(by + hw * 0.34)} ${n(cx - hw * 1.32)} ${n(by + hw * 0.16)}Z`, color, stroke(ln, 3.4)) +
    path(`M${n(cx - hw * 0.86)} ${n(by)}C${n(cx - hw * 0.9)} ${n(top - hw * 0.62)} ${n(cx + hw * 0.9)} ${n(top - hw * 0.62)} ${n(cx + hw * 0.86)} ${n(by)}Q${n(cx)} ${n(by + hw * 0.12)} ${n(cx - hw * 0.86)} ${n(by)}Z`, color, stroke(ln, 3.4)) +
    path(`M${n(cx - hw * 0.86)} ${n(by - hw * 0.14)}Q${n(cx)} ${n(by - hw * 0.02)} ${n(cx + hw * 0.86)} ${n(by - hw * 0.14)}`, 'none', stroke(band, hw * 0.22)) +
    path(`M${n(cx - hw * 0.5)} ${n(top - hw * 0.18)}Q${n(cx - hw * 0.25)} ${n(top - hw * 0.38)} ${n(cx + hw * 0.05)} ${n(top - hw * 0.4)}`, 'none', { ...stroke('#FFFFFF', 3), opacity: 0.55 }) +
    path(`M${n(cx + hw * 0.55)} ${n(by - hw * 0.2)}l${n(hw * 0.12)} ${n(-hw * 0.38)}l${n(hw * 0.12)} ${n(hw * 0.36)}`, KI.lemon, stroke(darken(KI.lemon, 0.4), 2))
  );
}

/** Bobble beanie sitting on a head whose top is at y (local), half-width hw. */
export function beanie(cx: number, y: number, hw: number, color: string, stripe?: string): string {
  const ln = darken(color, 0.34);
  const st = stripe ?? lighten(color, 0.5);
  return (
    path(`M${n(cx - hw)} ${n(y + 16)}C${n(cx - hw)} ${n(y - hw * 1.05)} ${n(cx + hw)} ${n(y - hw * 1.05)} ${n(cx + hw)} ${n(y + 16)}Z`, color, stroke(ln, 3.4)) +
    path(`M${n(cx - hw * 0.62)} ${n(y - 6)}Q${n(cx)} ${n(y - 16)} ${n(cx + hw * 0.62)} ${n(y - 6)}`, 'none', stroke(st, 5)) +
    rect(cx - hw - 5, y + 8, hw * 2 + 10, 16, 8, lighten(color, 0.45), stroke(ln, 3.4)) +
    path(`M${n(cx - hw * 0.6)} ${n(y + 12)}v8M${n(cx - hw * 0.2)} ${n(y + 12)}v8M${n(cx + hw * 0.2)} ${n(y + 12)}v8M${n(cx + hw * 0.6)} ${n(y + 12)}v8`, 'none', { ...stroke(ln, 2), opacity: 0.4 }) +
    circle(cx, y - hw * 0.82, hw * 0.3, '#FFFFFF', stroke(ln, 3)) +
    shine(cx - hw * 0.4, y - hw * 0.4, hw * 0.16, hw * 0.08)
  );
}

/** Knitted scarf around a neck centred on (0, y) with half-width hw; the tail hangs on the right. */
export function knitScarf(y: number, hw: number, color: string, stripe?: string): string {
  const ln = darken(color, 0.32);
  const st = stripe ?? lighten(color, 0.55);
  const tx = hw * 0.4;
  return (
    path(`M${n(tx - 8)} ${n(y + 6)}L${n(tx - 3)} ${n(y + 38)}L${n(tx + 14)} ${n(y + 35)}L${n(tx + 10)} ${n(y + 2)}Z`, color, stroke(ln, 3.2)) +
    path(`M${n(tx - 5)} ${n(y + 17)}L${n(tx + 11)} ${n(y + 15)}M${n(tx - 4)} ${n(y + 27)}L${n(tx + 12)} ${n(y + 25)}`, 'none', stroke(st, 4)) +
    path(`M${n(tx)} ${n(y + 38)}l-1 6M${n(tx + 6)} ${n(y + 38)}l0 6M${n(tx + 12)} ${n(y + 36)}l1 6`, 'none', stroke(ln, 2.6)) +
    path(`M${n(-hw)} ${n(y - 6)}Q0 ${n(y + 8)} ${n(hw)} ${n(y - 6)}L${n(hw + 2)} ${n(y + 6)}Q0 ${n(y + 22)} ${n(-hw - 2)} ${n(y + 6)}Z`, color, stroke(ln, 3.2)) +
    path(`M${n(-hw * 0.55)} ${n(y + 1)}V${n(y + 12)}M${n(-hw * 0.1)} ${n(y + 4)}V${n(y + 15)}M${n(hw * 0.35)} ${n(y + 3)}V${n(y + 14)}`, 'none', stroke(st, 4))
  );
}

/** A stroked limb from the shoulder to a round hand. */
function limb(x0: number, y0: number, x1: number, y1: number, bend: number, fill: string, line: string, hand: string, w = 17, hr = 8.5): string {
  const d = `M${n(x0)} ${n(y0)}Q${n((x0 + x1) / 2 + bend)} ${n((y0 + y1) / 2)} ${n(x1)} ${n(y1)}`;
  return path(d, 'none', stroke(line, w)) + path(d, 'none', stroke(fill, w - 7)) + circle(x1, y1, hr, hand, stroke(line, 3));
}

/** Arm end points for a pose: [x0, y0, x1, y1, bend] for the left and right arm. */
function kiboArms(pose: KiboPose): Array<[number, number, number, number, number]> {
  const sy = -86;
  const sx = 26;
  switch (pose) {
    case 'wave':
      return [
        [-sx, sy, -sx - 14, sy + 44, -8],
        [sx, sy, sx + 40, sy - 52, 14],
      ];
    case 'cheer':
      return [
        [-sx, sy, -sx - 38, sy - 54, -14],
        [sx, sy, sx + 38, sy - 54, 14],
      ];
    case 'hold':
      return [
        [-sx, sy, -12, sy + 30, -10],
        [sx, sy, 12, sy + 30, 10],
      ];
    case 'hang':
      return [
        [-sx + 4, sy, -54, -KIBO_HANG, 4],
        [sx - 4, sy, 54, -KIBO_HANG, -4],
      ];
    default:
      return [
        [-sx, sy, -sx - 14, sy + 46, -6],
        [sx, sy, sx + 14, sy + 46, 6],
      ];
  }
}

/** The colobus head: dark crown, white brow band and beard round a pale face. Centre (0, cy). */
function colobusHead(cy: number, k: number, fur: string, line: string, capeC: string, capeL: string, mood: Mood, look?: number, baby = false): string {
  let a = '';
  // dark crown with a little tuft
  a += circle(0, cy - 4 * k, 40 * k, fur, stroke(line, 4 * Math.max(0.7, k)));
  a += path(`M${n(-6 * k)} ${n(cy - 42 * k)}Q${n(-10 * k)} ${n(cy - 54 * k)} ${n(0)} ${n(cy - 56 * k)}Q${n(-2 * k)} ${n(cy - 48 * k)} ${n(4 * k)} ${n(cy - 44 * k)}M${n(4 * k)} ${n(cy - 43 * k)}Q${n(8 * k)} ${n(cy - 54 * k)} ${n(16 * k)} ${n(cy - 50 * k)}`, 'none', stroke(fur, 6 * k));
  a += path(`M${n(-6 * k)} ${n(cy - 42 * k)}Q${n(-10 * k)} ${n(cy - 54 * k)} ${n(0)} ${n(cy - 56 * k)}M${n(4 * k)} ${n(cy - 43 * k)}Q${n(8 * k)} ${n(cy - 54 * k)} ${n(16 * k)} ${n(cy - 50 * k)}`, 'none', { ...stroke(line, 2.2 * k), opacity: 0.6 });
  a += shine(-20 * k, cy - 26 * k, 8 * k, 4.5 * k, -30, 0.35);
  // the white frame: brow band, cheeks and a fluffy beard
  const ring: Array<[number, number, number]> = [
    [-17, -20, 6.5],
    [-6, -22.5, 7],
    [6, -22.5, 7],
    [17, -20, 6.5],
    [-27, -9, 8],
    [27, -9, 8],
    [-31, 7, 9.5],
    [31, 7, 9.5],
    [-25, 23, 10],
    [25, 23, 10],
    [-13, 31, 10.5],
    [0, 34, 11],
    [13, 31, 10.5],
  ];
  a += puff(
    ring.map(([rx, ry, rr]) => [rx * k, cy + ry * k, rr * k] as [number, number, number]),
    capeC,
    capeL,
    3 * Math.max(0.7, k),
  );
  a += path(`M${n(-18 * k)} ${n(cy + 36 * k)}q${n(4 * k)} ${n(6 * k)} ${n(8 * k)} 0M${n(2 * k)} ${n(cy + 40 * k)}q${n(4 * k)} ${n(6 * k)} ${n(8 * k)} 0`, 'none', { ...stroke(capeL, 2 * k), opacity: 0.6 });
  // pale face and muzzle
  a += ellipse(0, cy + 4 * k, 21 * k, 22 * k, baby ? '#F6E2EC' : COL.face, stroke(darken(COL.face, 0.3), 2.2 * k));
  a += ellipse(0, cy + 13 * k, 12.5 * k, 8.5 * k, COL.muzzle);
  a += face({ x: 0, y: cy - 1 * k, s: 0.92 * k, mood, look, gap: 11, blush: '#FF9DBA' });
  a += ellipse(-2.6 * k, cy + 7 * k, 1.8 * k, 1.3 * k, '#7A6A92') + ellipse(2.6 * k, cy + 7 * k, 1.8 * k, 1.3 * k, '#7A6A92');
  return a;
}

/* ------------------------------------------------------------------ Kibo */

/**
 * Kibo the colobus monkey. Standing ≈ 180 tall (to the crown tuft) and ≈ 120 wide (cape) at
 * s = 1; his tail curls up to the left to ≈ 150 tall. Ground point between the feet. In the
 * 'hang' pose the anchor is the branch his hands grip and his feet dangle KIBO_HANG below.
 */
export function kibo(x: number, y: number, o: KiboOpts = {}): string {
  const s = o.s ?? 1;
  const pose = o.pose ?? 'stand';
  const hang = pose === 'hang';
  const fur = o.fur ?? COL.fur;
  const L = o.fur ? darken(fur, 0.4) : COL.line;
  const capeC = o.cape ?? COL.cape;
  const capeL = o.cape ? darken(capeC, 0.36) : COL.capeLine;
  const capeS = o.cape ? darken(capeC, 0.08) : COL.capeShade;
  const mood = o.mood ?? 'happy';
  let a = o.shadow === false || hang ? '' : gshadow(0, 0, 56, 9, 0.2);

  // tail (behind everything): a long white rope ending in a big fluffy tuft
  const tailMode = hang ? (o.tail === 'up' ? 'up' : 'hang') : (o.tail ?? 'up');
  let td: string;
  let tuft: [number, number];
  if (tailMode === 'up') {
    td = 'M-18 -34C-50 -28 -76 -36 -82 -66C-88 -96 -70 -118 -76 -142';
    tuft = [-78, -152];
  } else if (tailMode === 'down') {
    td = 'M-18 -34C-48 -32 -66 -26 -76 -14C-82 -6 -86 0 -92 -2';
    tuft = [-96, -4];
  } else {
    td = 'M-8 -30C-28 -20 -50 -2 -54 22C-56 36 -62 42 -70 44';
    tuft = [-76, 44];
  }
  a += path(td, 'none', stroke(capeL, 15)) + path(td, 'none', stroke(capeC, 9.5));
  a += puff(
    [
      [tuft[0], tuft[1], 13],
      [tuft[0] - 8, tuft[1] + 8, 10],
      [tuft[0] + 8, tuft[1] + 8, 10],
      [tuft[0], tuft[1] + 13, 9],
    ],
    capeC,
    capeL,
    3,
  );
  a += path(`M${tuft[0] - 4} ${tuft[1] - 4}q4 6 2 14M${tuft[0] + 5} ${tuft[1]}q2 6 -1 12`, 'none', { ...stroke(capeS, 2.4) });

  // the cape: long white fur hanging from the shoulders, with a wavy fringe
  const capeD = `M-26 -102C-52 -96 -62 -62 -58 -22` + range(8).map((i) => { const xa = -58 + i * 14.5; return `Q${n(xa + 7.25)} ${n(-6 + (i % 2) * 6)} ${n(xa + 14.5)} ${n(-20 + (i % 2 ? 2 : 0))}`; }).join('') + `C62 -62 52 -96 26 -102Z`;
  a += path(capeD, capeC, stroke(capeL, 3.4));
  a += path('M-46 -80Q-52 -58 -50 -34M46 -80Q52 -58 50 -34M-38 -58Q-42 -44 -40 -28M38 -58Q42 -44 40 -28', 'none', { ...stroke(capeS, 3.4), opacity: 0.95 });

  // backpack worn over the cape: its sides and top corners peek out round the body
  if (o.backpack) {
    const bp = o.backpack;
    const bl = darken(bp, 0.36);
    a += rect(-50, -112, 100, 80, 20, bp, stroke(bl, 3.4)) + rect(-50, -64, 100, 14, 4, darken(bp, 0.1));
    a += path('M-40 -100Q-44 -84 -44 -70', 'none', { ...stroke('#FFFFFF', 3), opacity: 0.5 });
    a += circle(-44, -57, 4, KI.lemon, stroke(darken(KI.lemon, 0.4), 1.6)) + circle(44, -57, 4, KI.lemon, stroke(darken(KI.lemon, 0.4), 1.6));
  }
  // a rolled sleeping mat strapped under the pack
  if (o.bedroll) {
    const br = o.bedroll;
    const bl = darken(br, 0.36);
    a += rect(-58, -46, 116, 20, 10, br, stroke(bl, 3)) + path('M-36 -45V-27M36 -45V-27', 'none', stroke(darken(br, 0.2), 3)) + ellipse(-58, -36, 5, 9, lighten(br, 0.3), stroke(bl, 2.4)) + ellipse(58, -36, 5, 9, lighten(br, 0.3), stroke(bl, 2.4));
  }

  // legs and feet
  for (const side of [-1, 1]) {
    const x0 = side < 0 ? -26 : 6;
    a += path(`M${x0} -34V-6Q${x0} 2 ${x0 + 10} 2Q${x0 + 20} 2 ${x0 + 20} -6V-34Z`, fur, stroke(L, 3.4));
    a += ellipse(side * 16, -3, 12.5, 6, COL.hand, stroke(L, 3)) + path(`M${side * 16 - 5} 0v-3M${side * 16 + 1} 1v-3M${side * 16 + 6} 0v-3`, 'none', stroke(L, 1.8));
  }
  // body
  a += path('M-32 -24C-42 -60 -30 -96 0 -98C30 -96 42 -60 32 -24Q0 -12 -32 -24Z', fur, stroke(L, 4));
  a += ellipse(0, -54, 16, 20, COL.furLight, { opacity: 0.8 });
  a += shine(-20, -78, 6, 3.6, -30, 0.3);
  // fluffy white shoulders, where the cape starts
  a += puff(
    [
      [-27, -92, 12],
      [-15, -98, 10],
      [15, -98, 10],
      [27, -92, 12],
    ],
    capeC,
    capeL,
    3,
  );
  if (o.backpack) {
    const bl = darken(o.backpack, 0.36);
    const sd = (side: number) => `M${side * 21} -94Q${side * 27} -66 ${side * 23} -38`;
    for (const side of [-1, 1]) a += path(sd(side), 'none', stroke(bl, 8.5)) + path(sd(side), 'none', stroke(o.backpack, 4.5));
  }
  if (o.holding) a += o.holding;
  for (const [x0, y0, x1, y1, bd] of kiboArms(pose)) a += limb(x0, y0, x1, y1, bd, fur, L, COL.hand);
  if (o.scarf) a += knitScarf(-96, 28, o.scarf, o.scarfStripe);
  a += colobusHead(KIBO_HEAD, 1.12, fur, L, capeC, capeL, mood, o.look);
  if (o.hat) {
    if ((o.hatKind ?? 'hiking') === 'beanie') a += beanie(0, -190, 35, o.hat, o.hatBand);
    else a += hikingHat(0, -180, 41, o.hat, o.hatBand ?? KI.coral);
  }
  if (hang) a = g(a, { transform: `translate(0 ${KIBO_HANG})` });
  return place(a, x, y, s, o.flip);
}

/** Scene point of Kibo's head centre (for hit areas). */
export const kiboHead = (x: number, y: number, s = 1, pose: KiboPose = 'stand'): [number, number] => [x, y + (pose === 'hang' ? KIBO_HANG + KIBO_HEAD : KIBO_HEAD) * s];

/* ------------------------------------------------------------------ a troop member on a branch */

export interface ColobusOpts {
  mood?: Mood;
  look?: number;
  flip?: boolean;
  /** A pure white baby (smaller face, pink ears). */
  baby?: boolean;
  /** Tail hanging straight down (default) or curled. */
  tail?: 'down' | 'curl';
}

/**
 * A colobus monkey sitting on a branch: anchor (x, y) is the sitting point on top of the
 * branch. ≈ 80 wide; head top ≈ 112 above the branch; the tail hangs ≈ 120 below at s = 1.
 */
export function colobusSit(x: number, y: number, s: number, o: ColobusOpts = {}): string {
  const baby = !!o.baby;
  const fur = baby ? '#FFFFFF' : COL.fur;
  const L = baby ? '#A89EC8' : COL.line;
  const capeC = COL.cape;
  const capeL = COL.capeLine;
  let a = '';
  // tail hanging down below the branch
  const td = o.tail === 'curl' ? 'M-8 2C-14 40 -30 70 -14 92C0 108 18 96 10 82' : 'M-8 2C-24 18 -42 32 -44 54C-46 70 -36 80 -24 76';
  const tip: [number, number] = o.tail === 'curl' ? [10, 80] : [-20, 72];
  a += path(td, 'none', stroke(capeL, 13)) + path(td, 'none', stroke(capeC, 8));
  a += puff(
    [
      [tip[0], tip[1], 11],
      [tip[0] - 6, tip[1] + 7, 8],
      [tip[0] + 6, tip[1] + 7, 8],
    ],
    capeC,
    capeL,
    2.6,
  );
  // cape fringes hanging over the branch on both sides
  for (const side of [-1, 1]) {
    a += path(`M${side * 24} -50C${side * 40} -40 ${side * 42} -10 ${side * 40} 22Q${side * 34} 30 ${side * 30} 22Q${side * 26} 32 ${side * 20} 22Q${side * 22} 0 ${side * 16} -20Z`, capeC, stroke(capeL, 2.8));
    a += path(`M${side * 32} -30Q${side * 36} -6 ${side * 34} 14`, 'none', { ...stroke(COL.capeShade, 3), opacity: 0.9 });
  }
  // body
  a += path('M-26 0C-34 -26 -24 -58 0 -60C24 -58 34 -26 26 0Q0 8 -26 0Z', fur, stroke(L, 3.4));
  if (!baby) a += ellipse(0, -28, 12, 15, COL.furLight, { opacity: 0.8 });
  // knees and feet over the branch
  for (const side of [-1, 1]) a += ellipse(side * 13, -4, 12, 9, fur, stroke(L, 3)) + ellipse(side * 15, 4, 8, 5, baby ? '#F4D9E4' : COL.hand, stroke(L, 2.4));
  // arms resting on the knees
  for (const side of [-1, 1]) {
    const d = `M${side * 20} -46Q${side * 30} -24 ${side * 12} -12`;
    a += path(d, 'none', stroke(L, 14)) + path(d, 'none', stroke(fur, 8)) + circle(side * 11, -12, 6.5, baby ? '#F4D9E4' : COL.hand, stroke(L, 2.4));
  }
  a += colobusHead(-84, baby ? 0.62 : 0.7, fur, L, capeC, capeL, o.mood ?? 'happy', o.look, baby);
  return place(a, x, y, s, o.flip);
}

/** Scene centre of a sitting colobus (for counting badges). */
export const colobusPoint = (x: number, y: number, s: number): [number, number] => [x, y - 56 * s];

/* ------------------------------------------------------------------ crowd: rock hyraxes */

export interface HyraxOpts {
  color?: string;
  mood?: Mood;
  look?: number;
  flip?: boolean;
}

/** A round, fluffy rock hyrax (front view) sitting on (x, base). ≈ 60 wide × 70 tall at s = 1. */
export function hyrax(x: number, base: number, s: number, o: HyraxOpts = {}): string {
  const c = o.color ?? '#CDB49E';
  const L = darken(c, 0.42);
  let a = gshadow(0, 0, 30, 5, 0.18);
  a += path('M-28 -4C-34 -30 -22 -46 0 -46C22 -46 34 -30 28 -4Q0 4 -28 -4Z', c, stroke(L, 3));
  a += ellipse(0, -18, 14, 13, lighten(c, 0.4));
  for (const side of [-1, 1]) a += circle(side * 15, -64, 6, c, stroke(L, 2.6)) + circle(side * 15, -64, 2.8, '#F2B8C4');
  a += ellipse(0, -52, 21, 18, c, stroke(L, 3));
  a += ellipse(0, -46, 10, 7, lighten(c, 0.45));
  a += shine(-10, -62, 5, 3, -30, 0.5);
  a += face({ x: 0, y: -54, s: 0.5, mood: o.mood ?? 'happy', look: o.look, gap: 12, blush: '#FF9DB0' });
  a += ellipse(0, -49, 3, 2, '#6E5466');
  for (const side of [-1, 1]) a += ellipse(side * 11, -3, 7, 4, darken(c, 0.12), stroke(L, 2.2));
  return place(a, x, base, s, !!o.flip);
}

/** Ground points of a row of hyraxes (a little depth jitter), sorted back to front. */
function hyraxSpots(x: number, base: number, count: number, o: { s?: number; spacing?: number; seed?: number } = {}): Array<[number, number]> {
  const s = o.s ?? 1;
  const sp = (o.spacing ?? 54) * s;
  const r = rng(o.seed ?? 5);
  return range(count)
    .map((i) => [x + i * sp + (r() - 0.5) * 6 * s, base + (i % 2 ? -6 : 4) * s] as [number, number])
    .sort((p, q) => p[1] - q[1]);
}

/** A cuddle of `count` rock hyraxes from (x, base) along a row to the right. */
export function hyraxes(x: number, base: number, o: { count?: number; s?: number; spacing?: number; seed?: number; colors?: string[]; moods?: Mood[] } = {}): string {
  const s = o.s ?? 1;
  const cols = o.colors ?? ['#CDB49E', '#D8C2AE', '#C4A892'];
  const r = rng((o.seed ?? 5) + 3);
  return hyraxSpots(x, base, o.count ?? 3, o)
    .map(([px, py], i) => hyrax(px, py, s * (0.9 + r() * 0.16), { color: cols[i % cols.length], mood: o.moods ? o.moods[i % o.moods.length] : 'happy', flip: i % 2 === 1, look: i % 2 ? -0.6 : 0.6 }))
    .join('');
}

/** Body centres of a hyrax row (for counting badges). Same args as hyraxes(). */
export const hyraxPoints = (x: number, base: number, o: { count?: number; s?: number; spacing?: number; seed?: number } = {}): Array<[number, number]> =>
  hyraxSpots(x, base, o.count ?? 3, o).map(([px, py]) => [px, py - 36 * (o.s ?? 1)] as [number, number]);

/* ------------------------------------------------------------------ a grown-up giraffe */

const GIRAFFE_SPOTS: Array<[number, number, number]> = [
  [-36, -156, 11],
  [-10, -164, 12],
  [18, -160, 11],
  [44, -154, 9],
  [-24, -132, 10],
  [4, -134, 10],
  [32, -132, 9],
  [-50, -134, 7],
];

/**
 * A grown-up giraffe in side view facing right, hooves on (x, base). ≈ 190 wide × 330 tall at
 * s = 1. `reach` tilts the neck forward (degrees) to nibble a treetop; `spots` 0–8 body patches.
 */
export function giraffe(x: number, base: number, s: number, o: { coat?: string; spot?: string; flip?: boolean; reach?: number; spots?: number; sleepy?: boolean } = {}): string {
  const coat = o.coat ?? '#FFD992';
  const L = darken(coat, 0.42);
  const sp = o.spot ?? '#EE9E60';
  const sl = darken(sp, 0.2);
  const blob = (sx: number, sy: number, r: number) =>
    path(`M${n(sx - r)} ${n(sy)}Q${n(sx - r)} ${n(sy - r)} ${n(sx)} ${n(sy - r)}Q${n(sx + r * 1.1)} ${n(sy - r * 0.9)} ${n(sx + r)} ${n(sy + r * 0.1)}Q${n(sx + r * 0.8)} ${n(sy + r)} ${n(sx)} ${n(sy + r * 0.9)}Q${n(sx - r * 1.1)} ${n(sy + r * 0.8)} ${n(sx - r)} ${n(sy)}Z`, sp, stroke(sl, 1.6));
  let a = gshadow(0, 0, 84, 9, 0.16);
  const leg = (lx: number, far: boolean) => {
    const d = `M${lx} -126C${lx + 1} -90 ${lx - 1} -50 ${lx} -10`;
    return path(d, 'none', stroke(L, 20)) + path(d, 'none', stroke(far ? darken(coat, 0.1) : coat, 14)) + path(`M${lx - 4} -64q4 -5 8 0`, 'none', { ...stroke(L, 2), opacity: 0.5 }) + rect(lx - 9, -13, 18, 13, 4, '#9A6A56', stroke(L, 2.4));
  };
  a += leg(-36, true) + leg(36, true);
  // tail
  a += path('M-64 -156Q-76 -136 -74 -108', 'none', stroke(L, 4.5)) + ellipse(-74, -102, 5, 9, '#C97E54', stroke(darken('#C97E54', 0.3), 1.6));
  // body
  const body = 'M-68 -146C-68 -174 -40 -184 4 -186C48 -188 72 -172 72 -148C72 -122 44 -114 2 -114C-38 -114 -68 -120 -68 -146Z';
  a += path(body, coat, stroke(L, 3.6));
  for (const [sx, sy, r] of GIRAFFE_SPOTS.slice(0, Math.max(0, Math.min(8, o.spots ?? 8)))) a += blob(sx, sy, r);
  a += path(body, 'none', stroke(L, 3.6));
  a += shine(-30, -174, 16, 4.5, -6, 0.5);
  a += leg(-50, false) + leg(48, false);
  // neck + head (tilts round the shoulder)
  let h = '';
  const neck = 'M26 -170C40 -208 56 -244 76 -276L104 -268C90 -234 80 -200 72 -150Z';
  h += path(neck, coat, stroke(L, 3.6));
  let mane = '';
  for (let i = 0; i < 7; i++) mane += `M${n(30 + i * 6.4)} ${n(-182 - i * 14.4)}l-8 -5`;
  h += path(mane, 'none', stroke('#D98A5E', 6.5));
  for (const [sx, sy, r] of [
    [50, -186, 9],
    [62, -214, 8],
    [76, -240, 7],
    [72, -168, 6],
  ] as const)
    h += blob(sx, sy, r);
  h += path(neck, 'none', stroke(L, 3.6));
  // ossicones + ear
  h += path('M88 -298L86 -318M102 -296L104 -316', 'none', stroke(L, 8)) + path('M88 -298L86 -318M102 -296L104 -316', 'none', stroke(coat, 4)) + circle(86, -320, 5.5, '#C98A5E', stroke(L, 2.2)) + circle(104, -318, 5.5, '#C98A5E', stroke(L, 2.2));
  h += path('M78 -292L58 -302L72 -282Z', coat, stroke(L, 2.6)) + path('M74 -290L64 -296L71 -286Z', '#F2B8A0');
  // head
  h += ellipse(102, -284, 19, 32, coat, { ...stroke(L, 3.4), transform: 'rotate(-60 102 -284)' });
  h += ellipse(124, -272, 12, 10, '#FFF1DA', { ...stroke(L, 2), transform: 'rotate(-60 124 -272)' });
  h += circle(128, -276, 1.8, L) + path('M120 -264q5 3 9 -1', 'none', stroke(P.ink, 2.2));
  h += o.sleepy ? path('M93 -293q5 4 10 0', 'none', stroke(P.ink, 2.6)) : circle(98, -293, 4.4, P.ink) + circle(99.6, -294.6, 1.6, '#FFFFFF');
  h += ellipse(104, -280, 5, 3.2, P.blush, { opacity: 0.6 });
  a += o.reach ? g(h, { transform: `rotate(${o.reach} 50 -160)` }) : h;
  return place(a, x, base, s, !!o.flip);
}

/* ------------------------------------------------------------------ forest friends */

/** A Hartlaub's-style turaco perched on (x, y) (its feet), facing right. ≈ 50 wide × 90 tall at s = 1. */
export function turaco(x: number, y: number, s: number, o: { color?: string; wing?: string; tail?: string; flip?: boolean; sleepy?: boolean } = {}): string {
  const c = o.color ?? '#7FD39A';
  const L = darken(c, 0.45);
  const wing = o.wing ?? '#FF7A8A';
  const tail = o.tail ?? '#8C8FE6';
  let a = '';
  // long tail down behind the branch
  a += path('M-8 -10C-14 14 -18 34 -16 52L-4 52C-4 34 0 14 4 -6Z', tail, stroke(darken(tail, 0.4), 2.6));
  a += path('M-3 52H-17', 'none', stroke(darken(tail, 0.4), 2.6));
  // feet
  a += path('M-2 -4L-4 2M6 -4L6 2', 'none', stroke('#9A6A56', 3));
  // body
  a += path('M-18 -18C-20 -40 -8 -56 6 -56C20 -56 24 -40 20 -20C16 -4 4 0 -4 -2C-12 -4 -16 -10 -18 -18Z', c, stroke(L, 2.8));
  a += path('M-14 -30C-16 -14 -6 -6 6 -8C0 -16 -6 -24 -14 -30Z', wing, stroke(darken(wing, 0.35), 2.2));
  a += path('M-14 -30C-12 -40 -4 -44 4 -42', 'none', { ...stroke(darken(c, 0.15), 3), opacity: 0.7 });
  // crest
  for (const [cx, cy, rot] of [
    [-2, -64, -30],
    [6, -68, -6],
    [14, -64, 20],
  ] as const)
    a += ellipse(cx, cy, 4.5, 9, c, { ...stroke(L, 2.2), transform: `rotate(${rot} ${cx} ${cy})` }) + circle(cx + Math.sin((rot * Math.PI) / 180) * 7, cy - Math.cos((rot * Math.PI) / 180) * 7, 2.4, '#FFFFFF');
  // head details
  a += path('M20 -48L30 -44L20 -40Z', '#FF9A6A', stroke('#C9603E', 1.8));
  a += path('M4 -42Q12 -38 18 -40', 'none', stroke('#FFFFFF', 2.6));
  a += circle(12, -48, 4.2, '#FF8A8A') + (o.sleepy ? path('M9 -48q3 3 6 0', 'none', stroke(P.ink, 2)) : circle(12, -48, 2.4, P.ink) + circle(12.8, -49, 0.9, '#FFFFFF'));
  a += ellipse(14, -40, 3, 2, P.blush, { opacity: 0.6 });
  a += shine(0, -48, 4, 2.4, -20, 0.55);
  return place(a, x, y, s, !!o.flip);
}

/** A three-horned chameleon gripping a branch at (x, y) (its feet), facing right. ≈ 90 wide × 50 tall at s = 1. */
export function chameleon(x: number, y: number, s: number, o: { color?: string; flip?: boolean; mood?: Mood; stripes?: boolean } = {}): string {
  const c = o.color ?? '#8ED67C';
  const L = darken(c, 0.45);
  let a = '';
  // curly tail
  a += path('M-26 -14C-40 -10 -50 0 -48 12C-46 22 -34 22 -34 14C-34 8 -40 8 -40 12', 'none', stroke(L, 8)) + path('M-26 -14C-40 -10 -50 0 -48 12C-46 22 -34 22 -34 14C-34 8 -40 8 -40 12', 'none', stroke(c, 4));
  // legs
  for (const [lx, far] of [
    [-14, true],
    [16, true],
    [-8, false],
    [22, false],
  ] as const)
    a += path(`M${lx} -14L${lx - 4} -2`, 'none', stroke(L, 6)) + path(`M${lx} -14L${lx - 4} -2`, 'none', stroke(far ? darken(c, 0.1) : c, 3)) + path(`M${lx - 8} 0h9`, 'none', stroke(L, 3));
  // body with a crest ridge
  a += path('M-30 -14C-30 -30 -14 -36 4 -36C20 -36 30 -30 34 -22C30 -12 16 -8 0 -8C-16 -8 -30 -6 -30 -14Z', c, stroke(L, 2.6));
  if (o.stripes !== false) a += path('M-18 -30Q-16 -20 -18 -12M-4 -34Q-2 -22 -4 -10M10 -34Q12 -24 10 -12', 'none', { ...stroke(lighten(c, 0.45), 3.4), opacity: 0.9 });
  // head with three little horns
  a += path('M24 -26C28 -38 40 -40 48 -32C54 -26 52 -16 42 -14C34 -12 26 -16 24 -26Z', c, stroke(L, 2.6));
  a += path('M50 -26L60 -28L51 -22Z', '#FFF3C8', stroke(L, 1.8)) + path('M38 -38L40 -48L44 -38Z', '#FFF3C8', stroke(L, 1.8)) + path('M30 -36L28 -45L34 -37Z', '#FFF3C8', stroke(L, 1.8));
  a += circle(38, -27, 6, lighten(c, 0.2), stroke(L, 2.2));
  a += o.mood === 'sleepy' ? path('M35 -27q3 3 6 0', 'none', stroke(P.ink, 2)) : circle(39, -27, 2.6, P.ink) + circle(39.8, -28, 1, '#FFFFFF');
  a += path('M44 -18q3 2 6 -1', 'none', stroke(P.ink, 1.8)) + ellipse(44, -21, 2.6, 1.6, P.blush, { opacity: 0.6 });
  a += shine(-8, -30, 6, 2.4, -6, 0.55);
  return place(a, x, y, s, !!o.flip);
}

/* ------------------------------------------------------------------ helpers re-exported */

export { toScene, polar };
