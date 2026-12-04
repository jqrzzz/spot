/**
 * Mount Fuji — the local mascot.
 *
 *  - Pon — a round, fluffy tanuki (raccoon-dog) pup: warm tan fur, fluffy cheek ruffs, a dark eye
 *          mask with a pale muzzle, short round ears, stubby dark legs and a big bushy tail with
 *          dark stripes. Accessories: a straw sun hat, a little drawstring bag, a neckerchief and
 *          anything held in his paws. Extra pose: 'sit'.
 *
 * The visiting cast (Dumpling, Ren, Kumo, Suki and Goldie) comes from Lantern Valley: import it
 * from `../lantern-valley/characters.ts`.
 *
 * Pon is drawn around his ground point (0, 0) and placed with `place()`; his face comes from the
 * shared `face()` like every Little Wonder creature.
 */
import { P, circle, darken, ellipse, face, g, lighten, n, path, shine, stroke } from '../../art/kit.ts';
import type { Mood } from '../../art/kit.ts';
import { F, place, vshadow } from './props.ts';

export type Pose = 'stand' | 'wave' | 'hold' | 'cheer' | 'sit';

export interface PonOpts {
  s?: number;
  mood?: Mood;
  /** Pupil shift: -1 looks left, 1 looks right. */
  look?: number;
  /** Mirror (tail on the left). */
  flip?: boolean;
  /** 'stand' | 'wave' | 'hold' | 'cheer' | 'sit' (sitting, paw-pad feet forward, paws in front). */
  pose?: Pose;
  /** Something held in front (local coords, drawn over the body, under the arms). In 'hold'/'sit' the paws meet near (0, -50). */
  holding?: string;
  shadow?: boolean;
  /** Fur colour (warm tan by default). */
  fur?: string;
  /** Eye mask, legs, arms and tail-stripe colour. */
  mask?: string;
  /** Dark stripes on the bushy tail (0–5). Default 3. */
  tailRings?: number;
  /** Straw sun hat (straw colour, e.g. F.straw), or false. */
  hat?: string | false;
  /** Ribbon band on the hat. */
  hatBand?: string;
  /** Little drawstring bag worn across the body (colour), or false. */
  bag?: string | false;
  /** Neckerchief (colour), or false. */
  scarf?: string | false;
  /** A flower tucked by the ear (colour), or false. */
  flower?: string | false;
}

const TANUKI = { fur: '#DDB89C', line: '#9A7268', dark: '#7D6070', darkLine: '#523C55', cream: '#FFF5E9', inner: '#F2B7AE', pad: '#F7B8C2' };

/** A stroked limb from the shoulder to a round paw. */
function limb(x0: number, y0: number, x1: number, y1: number, bend: number, fill: string, line: string, w = 18, hr = 9): string {
  const d = `M${x0} ${y0}Q${n((x0 + x1) / 2 + bend)} ${n((y0 + y1) / 2)} ${x1} ${y1}`;
  return path(d, 'none', stroke(line, w)) + path(d, 'none', stroke(fill, w - 7)) + circle(x1, y1, hr, fill, stroke(line, 3));
}

/** Arm end points for a pose: [x0, y0, x1, y1, bend] for left and right. */
function armsFor(pose: Pose, sy: number, sx: number): Array<[number, number, number, number, number]> {
  switch (pose) {
    case 'wave':
      return [
        [-sx, sy, -sx - 10, sy + 30, -4],
        [sx, sy, sx + 34, sy - 42, 12],
      ];
    case 'cheer':
      return [
        [-sx, sy, -sx - 34, sy - 42, -12],
        [sx, sy, sx + 34, sy - 42, 12],
      ];
    case 'hold':
    case 'sit':
      return [
        [-sx, sy, -12, sy + 22, -8],
        [sx, sy, 12, sy + 22, 8],
      ];
    default:
      return [
        [-sx, sy, -sx - 10, sy + 30, -4],
        [sx, sy, sx + 10, sy + 30, 4],
      ];
  }
}

/** Straw sun hat sitting on a head top at (cx, top), brim half-width hw. */
export function strawHat(cx: number, top: number, hw: number, color: string = F.straw, band: string = F.brights[0]): string {
  const ln = darken(color, 0.36);
  const bl = darken(band, 0.32);
  let a = ellipse(cx, top + 2, hw, hw * 0.24, color, stroke(ln, 3));
  a += path(`M${n(cx - hw * 0.84)} ${n(top + 2)}Q${n(cx)} ${n(top + hw * 0.3)} ${n(cx + hw * 0.84)} ${n(top + 2)}`, 'none', { ...stroke(ln, 1.6), opacity: 0.4 });
  const crown = `M${n(cx - hw * 0.56)} ${n(top + 2)}C${n(cx - hw * 0.58)} ${n(top - hw * 0.62)} ${n(cx + hw * 0.58)} ${n(top - hw * 0.62)} ${n(cx + hw * 0.56)} ${n(top + 2)}Z`;
  a += path(crown, color, stroke(ln, 3));
  a += path(`M${n(cx - hw * 0.4)} ${n(top - hw * 0.26)}Q${n(cx)} ${n(top - hw * 0.34)} ${n(cx + hw * 0.4)} ${n(top - hw * 0.26)}M${n(cx - hw * 0.3)} ${n(top - hw * 0.38)}Q${n(cx)} ${n(top - hw * 0.46)} ${n(cx + hw * 0.3)} ${n(top - hw * 0.38)}`, 'none', { ...stroke(ln, 1.6), opacity: 0.45 });
  a += path(`M${n(cx - hw * 0.56)} ${n(top - hw * 0.06)}Q${n(cx)} ${n(top + hw * 0.08)} ${n(cx + hw * 0.56)} ${n(top - hw * 0.06)}`, 'none', stroke(bl, hw * 0.2)) + path(`M${n(cx - hw * 0.56)} ${n(top - hw * 0.06)}Q${n(cx)} ${n(top + hw * 0.08)} ${n(cx + hw * 0.56)} ${n(top - hw * 0.06)}`, 'none', stroke(band, hw * 0.13));
  a += path(`M${n(cx + hw * 0.5)} ${n(top - hw * 0.02)}l${n(hw * 0.12)} ${n(hw * 0.3)}l${n(hw * 0.1)} ${n(-hw * 0.04)}Z`, band, stroke(bl, 2));
  a += ellipse(cx - hw * 0.22, top - hw * 0.36, hw * 0.12, hw * 0.06, '#FFFFFF', { opacity: 0.55, transform: `rotate(-20 ${n(cx - hw * 0.22)} ${n(top - hw * 0.36)})` });
  return a;
}

/** Little drawstring bag on a strap from (sx, sy) to the bag at (bx, by). */
export function pouch(sx: number, sy: number, bx: number, by: number, color: string, k = 1): string {
  const ln = darken(color, 0.36);
  let a = path(`M${sx} ${sy}L${bx} ${n(by - 10 * k)}`, 'none', stroke(ln, 6 * k)) + path(`M${sx} ${sy}L${bx} ${n(by - 10 * k)}`, 'none', stroke(color, 3.4 * k));
  a += path(`M${n(bx - 12 * k)} ${n(by - 6 * k)}C${n(bx - 20 * k)} ${n(by + 10 * k)} ${n(bx - 12 * k)} ${n(by + 20 * k)} ${bx} ${n(by + 20 * k)}C${n(bx + 12 * k)} ${n(by + 20 * k)} ${n(bx + 20 * k)} ${n(by + 10 * k)} ${n(bx + 12 * k)} ${n(by - 6 * k)}Z`, color, stroke(ln, 2.6));
  a += path(`M${n(bx - 12 * k)} ${n(by - 6 * k)}L${n(bx - 9 * k)} ${n(by - 14 * k)}L${n(bx - 3 * k)} ${n(by - 8 * k)}L${bx} ${n(by - 15 * k)}L${n(bx + 3 * k)} ${n(by - 8 * k)}L${n(bx + 9 * k)} ${n(by - 14 * k)}L${n(bx + 12 * k)} ${n(by - 6 * k)}Z`, lighten(color, 0.35), stroke(ln, 2.2));
  a += path(`M${n(bx - 11 * k)} ${n(by - 5 * k)}Q${bx} ${n(by)} ${n(bx + 11 * k)} ${n(by - 5 * k)}`, 'none', stroke(F.gold, 2.4 * k));
  a += circle(n(bx + 6 * k), n(by - 1 * k), 3 * k, F.gold, stroke(F.goldDeep, 1.2)) + circle(n(bx - 4 * k), n(by + 10 * k), 2.6 * k, '#FFFFFF', { opacity: 0.8 });
  return a;
}

/** Little triangle neckerchief tied round a neck centred on (0, y), half-width hw. */
function neckerchief(y: number, hw: number, color: string): string {
  const ln = darken(color, 0.34);
  return (
    path(`M${n(-hw)} ${n(y - 4)}Q0 ${n(y + 8)} ${n(hw)} ${n(y - 4)}L${n(hw * 0.5)} ${n(y + 8)}L0 ${n(y + 26)}L${n(-hw * 0.5)} ${n(y + 8)}Z`, color, stroke(ln, 3)) +
    circle(-hw * 0.2, y + 9, 2.6, lighten(color, 0.6)) +
    circle(hw * 0.18, y + 12, 2.6, lighten(color, 0.6)) +
    circle(0, y + 19, 2.4, lighten(color, 0.6)) +
    path(`M${n(hw * 0.8)} ${n(y - 2)}l8 -6l2 10Z`, color, stroke(ln, 2.2))
  );
}

/** Tail curve (local, before the sit shift) for a pose. */
const TAIL_STAND: [number, number][] = [
  [16, -26],
  [54, -24],
  [78, -44],
  [76, -80],
];
const TAIL_SIT: [number, number][] = [
  [14, -14],
  [52, -8],
  [80, -20],
  [86, -52],
];

/** Scene centres of the dark stripes on Pon's tail (for counting badges). */
export function ponTailPoints(x: number, y: number, o: Pick<PonOpts, 's' | 'flip' | 'pose' | 'tailRings'> = {}): Array<[number, number]> {
  const s = o.s ?? 1;
  const sit = o.pose === 'sit';
  const c = sit ? TAIL_SIT : TAIL_STAND;
  const k = Math.max(0, Math.min(5, o.tailRings ?? 3));
  const cyc = 58 / Math.max(1, k);
  const band = cyc * 0.45;
  const out: Array<[number, number]> = [];
  for (let i = 0; i < k; i++) {
    const t = (30 + cyc - band / 2 + i * cyc) / 100;
    const u = 1 - t;
    const px = u * u * u * c[0][0] + 3 * u * u * t * c[1][0] + 3 * u * t * t * c[2][0] + t * t * t * c[3][0];
    const py = u * u * u * c[0][1] + 3 * u * u * t * c[1][1] + 3 * u * t * t * c[2][1] + t * t * t * c[3][1] + (sit ? 12 : 0);
    out.push([n(x + (o.flip ? -px : px) * s), n(y + py * s)]);
  }
  return out;
}

/**
 * Pon, a round fluffy tanuki pup (≈ 165 tall standing, ≈ 150 wide with his tail at s = 1; ground
 * point between the feet). Faces the viewer with his bushy tail out to the right (flip for left).
 */
export function pon(x: number, y: number, o: PonOpts = {}): string {
  const s = o.s ?? 1;
  const pose = o.pose ?? 'stand';
  const sit = pose === 'sit';
  const fur = o.fur ?? TANUKI.fur;
  const L = o.fur ? darken(fur, 0.36) : TANUKI.line;
  const dk = o.mask ?? TANUKI.dark;
  const dl = o.mask ? darken(dk, 0.36) : TANUKI.darkLine;
  let a = o.shadow === false ? '' : vshadow(8, 0, 66, 10, 0.22);
  let up = '';
  // bushy striped tail (behind everything), sweeping out and up to the right
  const tc = sit ? TAIL_SIT : TAIL_STAND;
  const td = `M${tc[0][0]} ${tc[0][1]}C${tc[1][0]} ${tc[1][1]} ${tc[2][0]} ${tc[2][1]} ${tc[3][0]} ${tc[3][1]}`;
  up += path(td, 'none', stroke(L, 44)) + path(td, 'none', stroke(fur, 36));
  const k = Math.max(0, Math.min(5, o.tailRings ?? 3));
  if (k > 0) {
    const cyc = 58 / k;
    const band = cyc * 0.45;
    let dash = `0 ${n(30 + cyc - band)}`;
    for (let i = 0; i < k; i++) dash += ` ${n(band)} ${n(i === k - 1 ? 100 : cyc - band)}`;
    up += path(td, 'none', { stroke: dk, 'stroke-width': 36, 'stroke-dasharray': dash, pathLength: 100 });
  }
  const tip = tc[3];
  up += circle(tip[0], tip[1], 17.5, dk);
  up += path(td, 'none', { ...stroke('#FFFFFF', 3.4), opacity: 0.35, transform: 'translate(-8 -6)' });
  // fluffy fur tufts on the tail outline
  up += path(sit ? 'M98 -48l8 2l-6 6M92 -30l8 0l-6 7' : 'M92 -76l8 -2l-4 8M90 -56l8 2l-6 6', 'none', stroke(L, 2.6));
  // legs / feet
  let feet = '';
  if (sit) {
    for (const sx of [-1, 1]) {
      feet += ellipse(sx * 32, -13, 17, 15, dk, stroke(dl, 3.5));
      feet += ellipse(sx * 32, -10, 9, 7.5, TANUKI.pad) + circle(sx * 32 - 7, -20, 3, TANUKI.pad) + circle(sx * 32, -23.5, 3, TANUKI.pad) + circle(sx * 32 + 7, -20, 3, TANUKI.pad);
    }
  } else {
    up += path('M-34 -2C-36 -18 -28 -32 -16 -32C-6 -32 -2 -20 -4 -4Q-18 2 -34 -2Z', dk, stroke(dl, 3.4));
    up += path('M34 -2C36 -18 28 -32 16 -32C6 -32 2 -20 4 -4Q18 2 34 -2Z', dk, stroke(dl, 3.4));
  }
  // round body with a cream tummy
  up += path('M-38 -16C-50 -52 -34 -90 0 -90C34 -90 50 -52 38 -16Q0 -2 -38 -16Z', fur, stroke(L, 4));
  up += ellipse(0, -44, 23, 26, TANUKI.cream);
  up += path('M-12 -60q4 4 8 0M2 -52q4 4 8 0M-8 -38q4 4 8 0', 'none', { ...stroke(darken(TANUKI.cream, 0.12), 2), opacity: 0.8 });
  up += shine(-24, -70, 8, 5, -30, 0.55);
  if (o.scarf) up += neckerchief(-88, 32, o.scarf);
  if (o.bag) up += pouch(-24, -82, 24, -40, o.bag);
  if (o.holding) up += o.holding;
  for (const [x0, y0, x1, y1, b] of armsFor(pose, -70, 31)) {
    up += limb(x0, y0, x1, y1, b, dk, dl, 18, 9.5);
    if (y1 < y0) up += ellipse(x1, y1 + 1, 4.5, 3.5, TANUKI.pad);
  }
  // round ears with dark rims
  const ears = [-1, 1].map((sx) => circle(sx * 31, -154, 15, dk, stroke(dl, 3.4)) + circle(sx * 31, -152, 8, TANUKI.inner)).join('');
  up += ears;
  // head with fluffy cheek ruffs
  const head = 'M-44 -122C-46 -148 -24 -162 0 -162C24 -162 46 -148 44 -122L58 -110L46 -105L54 -94L39 -92C28 -78 -28 -78 -39 -92L-54 -94L-46 -105L-58 -110Z';
  up += path(head, fur, stroke(L, 4));
  // pale forehead blaze and cheeks
  up += ellipse(0, -146, 10, 11, TANUKI.cream, { opacity: 0.75 });
  up += path('M-52 -108L-42 -103L-48 -95L-36 -93C-30 -86 -22 -84 -14 -86C-20 -96 -30 -104 -52 -108Z', TANUKI.cream) + path('M52 -108L42 -103L48 -95L36 -93C30 -86 22 -84 14 -86C20 -96 30 -104 52 -108Z', TANUKI.cream);
  up += shine(-24, -148, 11, 5.5, -25, 0.6);
  // the dark eye mask (two soft patches sweeping down to the cheeks)
  up += path('M-6 -122C-6 -132 -16 -136 -26 -132C-36 -128 -40 -116 -36 -106C-30 -100 -18 -104 -10 -110C-6 -114 -6 -118 -6 -122Z', dk);
  up += path('M6 -122C6 -132 16 -136 26 -132C36 -128 40 -116 36 -106C30 -100 18 -104 10 -110C6 -114 6 -118 6 -122Z', dk);
  up += circle(-18, -122, 8.4, '#FFFFFF') + circle(18, -122, 8.4, '#FFFFFF');
  // pale muzzle
  up += ellipse(0, -104, 17, 12, TANUKI.cream, stroke(darken(TANUKI.cream, 0.14), 1.6));
  up += ellipse(-34, -98, 6.5, 4, P.blush, { opacity: 0.55 }) + ellipse(34, -98, 6.5, 4, P.blush, { opacity: 0.55 });
  up += face({ x: 0, y: -122, s: 0.9, mood: o.mood ?? 'happy', look: o.look, gap: 18, blush: false });
  up += path('M-5.5 -116Q0 -118.5 5.5 -116Q5 -111.5 0 -110.5Q-5 -111.5 -5.5 -116Z', dl, stroke(dl, 1.4)) + circle(-1.6, -115.6, 1.3, '#FFFFFF', { opacity: 0.7 });
  if (o.flower) {
    const fc = o.flower;
    let fl = '';
    for (let i = 0; i < 5; i++) {
      const ang = (i * 72 - 90) * (Math.PI / 180);
      fl += circle(-40 + Math.cos(ang) * 6, -150 + Math.sin(ang) * 6, 5.4, fc, stroke(darken(fc, 0.3), 1.6));
    }
    up += fl + circle(-40, -150, 3.4, F.gold, stroke(F.goldDeep, 1.2));
  }
  if (o.hat) up += g(strawHat(0, -156, 54, o.hat, o.hatBand ?? F.brights[0]), { transform: 'rotate(-6 0 -156)' });
  a += sit ? g(up, { transform: 'translate(0 12)' }) + feet : up;
  return place(a, x, y, s, o.flip);
}

/** Pon's default colours (for stickers and matching props). */
export const PON_COLORS = { fur: TANUKI.fur, mask: TANUKI.dark, cream: TANUKI.cream };
