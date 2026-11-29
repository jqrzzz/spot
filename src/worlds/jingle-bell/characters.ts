/**
 * Jingle Bell Village — the Christmas cast.
 *
 *  - Santa   — round, rosy and cuddly, with a fluffy beard and a red suit.
 *  - Sprout  — a cheerful elf kid with pointy ears, a striped hat and curly shoes.
 *  - Comet   — a little reindeer fawn with velvet antlers, freckle spots and a jingle-bell collar.
 *  - Ginger  — a gingerbread kid with icing trims and gumdrop buttons.
 * The Frostlight friends (Pip, Pebble, Luma, Mochi, chicks, bunnies, finches) come to visit
 * for Christmas and are re-exported here.
 *
 * Every character is drawn around its ground point (0,0) and placed with `place()`.
 */
import { P, circle, darken, ellipse, face, lighten, path, rect, shine, stroke, url } from '../../art/kit.ts';
import type { Mood } from '../../art/kit.ts';
import { lshadow, place } from '../frostlight/props.ts';
import { X, bell } from './props.ts';

export { bunny, chick, crown, luma, mochi, pebble, pip, snowFinch } from '../frostlight/characters.ts';

export type Pose = 'stand' | 'wave' | 'hold' | 'cheer';

export interface XCharOpts {
  s?: number;
  mood?: Mood;
  look?: number;
  flip?: boolean;
  pose?: Pose;
  /** Something held in front (local coords, drawn over the body, under the arms). */
  holding?: string;
  shadow?: boolean;
}

/** A stroked limb from the shoulder to a round hand/paw. */
function limb(x0: number, y0: number, x1: number, y1: number, bend: number, fill: string, line: string, hand: string, w = 18, hr = 8): string {
  const d = `M${x0} ${y0}Q${(x0 + x1) / 2 + bend} ${(y0 + y1) / 2} ${x1} ${y1}`;
  return path(d, 'none', stroke(line, w)) + path(d, 'none', stroke(fill, w - 7)) + circle(x1, y1, hr, hand, stroke(line, 3));
}

/** Arm end points for a pose: [left, right] as [x0,y0,x1,y1,bend]. */
function armsFor(pose: Pose, sy: number, sx: number): Array<[number, number, number, number, number]> {
  switch (pose) {
    case 'wave':
      return [
        [-sx, sy, -sx - 12, sy + 28, -4],
        [sx, sy, sx + 38, sy - 46, 12],
      ];
    case 'cheer':
      return [
        [-sx, sy, -sx - 38, sy - 46, -12],
        [sx, sy, sx + 38, sy - 46, 12],
      ];
    case 'hold':
      return [
        [-sx, sy, -12, sy + 22, -8],
        [sx, sy, 12, sy + 22, 8],
      ];
    default:
      return [
        [-sx, sy, -sx - 12, sy + 28, -4],
        [sx, sy, sx + 12, sy + 28, 4],
      ];
  }
}

/* ------------------------------------------------------------------ Santa */

const SANTA = { suit: '#F2707F', suitLine: '#B94A5C', fur: '#FFFFFF', furLine: '#CFC6E6', skin: '#FFD9C2', skinLine: '#D99A82', boot: '#5E4A7A', belt: '#4B3C66' };

/** Santa (≈ 190 tall at s = 1). `sack` adds a gift sack over his shoulder. */
export function santa(x: number, y: number, o: XCharOpts & { sack?: string | false; hatTip?: string } = {}): string {
  const s = o.s ?? 1;
  const L = SANTA.suitLine;
  let a = o.shadow === false ? '' : lshadow(0, 0, 70, 11, 0.24);
  if (o.sack) a += path('M30 -96C70 -120 96 -90 84 -50C78 -28 56 -24 40 -40Z', o.sack, stroke(darken(o.sack, 0.32), 4)) + path('M34 -94Q44 -104 52 -100', 'none', stroke(darken(o.sack, 0.32), 5));
  // boots
  a += path('M-34 -2Q-36 -18 -18 -18H-6V0Q-20 4 -34 -2Z', SANTA.boot, stroke(darken(SANTA.boot, 0.3), 3.5)) + path('M34 -2Q36 -18 18 -18H6V0Q20 4 34 -2Z', SANTA.boot, stroke(darken(SANTA.boot, 0.3), 3.5));
  // round body
  a += path('M-50 -18C-62 -60 -44 -104 0 -104C44 -104 62 -60 50 -18Q0 -4 -50 -18Z', SANTA.suit, stroke(L, 4.5));
  a += path('M-6 -102V-14', 'none', stroke(SANTA.fur, 12)) + path('M-6 -102V-14', 'none', { ...stroke(SANTA.furLine, 1.5), opacity: 0.5 });
  a += rect(-54, -52, 108, 14, 6, SANTA.belt, stroke(darken(SANTA.belt, 0.3), 3)) + rect(-14, -55, 22, 20, 4, X.gold, stroke(X.goldDeep, 3)) + rect(-8, -50, 10, 10, 2, SANTA.belt);
  a += path('M-50 -20Q0 -4 50 -20', 'none', stroke(SANTA.fur, 10));
  a += shine(-30, -80, 10, 6, -30, 0.4);
  if (o.holding) a += o.holding;
  for (const [x0, y0, x1, y1, b] of armsFor(o.pose ?? 'stand', -86, 40)) {
    a += limb(x0, y0, x1, y1, b, SANTA.suit, L, '#FFFFFF', 22, 10);
    a += circle(x1, y1, 10, '#FFFFFF', stroke(SANTA.furLine, 3));
  }
  // head + beard
  a += circle(0, -128, 34, SANTA.skin, stroke(SANTA.skinLine, 4));
  a += path('M-38 -132C-46 -100 -30 -70 0 -66C30 -70 46 -100 38 -132C30 -116 18 -112 0 -114C-18 -112 -30 -116 -38 -132Z', SANTA.fur, stroke(SANTA.furLine, 3.5));
  a += path('M-18 -100Q-10 -92 -14 -82M0 -96V-76M18 -100Q10 -92 14 -82', 'none', { ...stroke(SANTA.furLine, 2.2), opacity: 0.7 });
  a += face({ x: 0, y: -134, s: 0.9, mood: o.mood ?? 'joy', look: o.look, gap: 14, blush: '#FF8F9F' });
  // moustache + nose
  a += path('M0 -118C-8 -126 -22 -126 -24 -114C-14 -118 -6 -114 0 -116C6 -114 14 -118 24 -114C22 -126 8 -126 0 -118Z', SANTA.fur, stroke(SANTA.furLine, 2.6));
  a += circle(0, -122, 6, '#FFB0A0', stroke(SANTA.skinLine, 2.4));
  // hat
  a += path('M-36 -150C-30 -190 20 -196 44 -170C54 -160 58 -146 62 -136', 'none', stroke(L, 30)) + path('M-36 -150C-30 -190 20 -196 44 -170C54 -160 58 -146 62 -136', 'none', stroke(SANTA.suit, 22));
  a += circle(64, -132, 12, o.hatTip ?? SANTA.fur, stroke(SANTA.furLine, 3));
  a += rect(-42, -164, 84, 20, 10, SANTA.fur, stroke(SANTA.furLine, 3.5));
  return place(a, x, y, s, o.flip);
}

/* ------------------------------------------------------------------ Sprout the elf */

const ELF = { skin: '#FFE0CC', skinLine: '#D9A28A', tunic: '#7ACFA0', tunicLine: '#3F9A74', hair: '#E89A6A' };

/** Sprout the elf (≈ 160 tall at s = 1). */
export function elf(x: number, y: number, o: XCharOpts & { hat?: string; stripe?: string; tunic?: string } = {}): string {
  const s = o.s ?? 1;
  const tunic = o.tunic ?? ELF.tunic;
  const tl = darken(tunic, 0.34);
  const hat = o.hat ?? X.red;
  const hl = darken(hat, 0.34);
  let a = o.shadow === false ? '' : lshadow(0, 0, 44, 9, 0.24);
  // curly shoes + legs
  a += path('M-8 -26V-8M8 -26V-8', 'none', stroke('#F6F0FF', 10)) + path('M-8 -26V-8M8 -26V-8', 'none', { ...stroke(X.red, 10), 'stroke-dasharray': '5 5' });
  a += path('M-4 0H-24Q-36 0 -34 -12Q-30 -6 -24 -10Q-20 -14 -6 -12Z', X.red, stroke(X.redDeep, 3)) + path('M4 0H24Q36 0 34 -12Q30 -6 24 -10Q20 -14 6 -12Z', X.red, stroke(X.redDeep, 3));
  a += circle(-34, -13, 3.4, X.gold) + circle(34, -13, 3.4, X.gold);
  // tunic with zig-zag hem
  a += path('M-26 -62Q-30 -40 -34 -26L-26 -20L-18 -26L-9 -20L0 -26L9 -20L18 -26L26 -20L34 -26Q30 -40 26 -62Q0 -74 -26 -62Z', tunic, stroke(tl, 4));
  a += rect(-30, -40, 60, 9, 4, '#7A5A46', stroke(darken('#7A5A46', 0.3), 2.4)) + rect(-6, -42, 12, 13, 3, X.gold, stroke(X.goldDeep, 2.4));
  a += path('M-18 -64L0 -52L18 -64', 'none', stroke(X.red, 6));
  if (o.holding) a += o.holding;
  for (const [x0, y0, x1, y1, b] of armsFor(o.pose ?? 'stand', -56, 22)) a += limb(x0, y0, x1, y1, b * 0.8, tunic, tl, ELF.skin, 15, 6.5);
  // pointy ears
  a += path('M-28 -98L-52 -112L-30 -84Z', ELF.skin, stroke(ELF.skinLine, 3.5)) + path('M28 -98L52 -112L30 -84Z', ELF.skin, stroke(ELF.skinLine, 3.5));
  // head
  a += circle(0, -92, 31, ELF.skin, stroke(ELF.skinLine, 4));
  a += path('M-28 -104Q-20 -122 0 -120Q-10 -112 -12 -104Q-18 -112 -28 -104Z', ELF.hair, stroke(darken(ELF.hair, 0.3), 2.4));
  a += path('M28 -104Q20 -122 0 -120Q10 -112 12 -104Q18 -112 28 -104Z', ELF.hair, stroke(darken(ELF.hair, 0.3), 2.4));
  a += face({ x: 0, y: -90, s: 0.88, mood: o.mood ?? 'happy', look: o.look, gap: 13 });
  // floppy striped hat with bell
  const hatD = 'M-32 -112C-30 -150 10 -168 40 -154C56 -146 64 -132 70 -118L58 -114C52 -130 40 -138 26 -136Q16 -124 32 -112Z';
  a += path(hatD, hat, stroke(hl, 4));
  a += path('M-14 -136Q-4 -146 10 -150M8 -124Q20 -140 36 -146M44 -136Q52 -130 58 -122', 'none', stroke(o.stripe ?? '#FFFFFF', 6));
  a += path(hatD, 'none', stroke(hl, 4));
  a += rect(-36, -120, 72, 14, 7, '#FFFFFF', stroke('#CFC6E6', 3));
  a += bell(66, -110, 0.42, X.gold);
  return place(a, x, y, s, o.flip);
}

/* ------------------------------------------------------------------ Comet the reindeer */

const DEER = { fur: '#D9A47A', furLine: '#9C6A4C', cream: '#FFF1DE', hoof: '#7A5A46', antler: '#F3DDB4', antlerLine: '#B98D5E', nose: '#9C6A6A' };

/** Comet the reindeer fawn (≈ 170 tall at s = 1 including antlers). */
export function reindeer(x: number, y: number, o: XCharOpts & { collar?: string; scarf?: string | false; antlerDeco?: string } = {}): string {
  const s = o.s ?? 1;
  const L = DEER.furLine;
  let a = o.shadow === false ? '' : lshadow(0, 0, 50, 9, 0.24);
  // stubby tail
  a += ellipse(-30, -34, 9, 7, DEER.cream, stroke(L, 3));
  // hooves + legs
  a += rect(-24, -24, 16, 24, 7, DEER.fur, stroke(L, 3.5)) + rect(8, -24, 16, 24, 7, DEER.fur, stroke(L, 3.5));
  a += rect(-24, -8, 16, 9, 4, DEER.hoof) + rect(8, -8, 16, 9, 4, DEER.hoof);
  // body
  a += path('M-30 -14C-40 -44 -26 -76 0 -76C26 -76 40 -44 30 -14Q0 -4 -30 -14Z', DEER.fur, stroke(L, 4));
  a += ellipse(0, -38, 15, 20, DEER.cream);
  for (const [sx, sy] of [
    [-20, -58],
    [-24, -42],
    [22, -54],
  ])
    a += circle(sx, sy, 3.2, DEER.cream, { opacity: 0.9 });
  if (o.holding) a += o.holding;
  for (const [x0, y0, x1, y1, b] of armsFor(o.pose ?? 'stand', -62, 22)) a += limb(x0, y0, x1, y1, b, DEER.fur, L, DEER.hoof, 16, 7);
  // collar with bell, or scarf
  if (o.scarf) a += path('M-26 -74Q0 -62 26 -74L28 -64Q0 -50 -28 -64Z', o.scarf, stroke(darken(o.scarf, 0.32), 3.4)) + path('M12 -64L18 -40L28 -44L24 -66Z', o.scarf, stroke(darken(o.scarf, 0.32), 3.4));
  else {
    const col = o.collar ?? X.red;
    a += path('M-24 -74Q0 -64 24 -74', 'none', stroke(darken(col, 0.3), 9)) + path('M-24 -74Q0 -64 24 -74', 'none', stroke(col, 5));
    a += bell(0, -60, 0.5, X.gold);
  }
  // antlers (velvet, rounded)
  for (const sx of [-1, 1]) {
    const d = `M${sx * 14} -128C${sx * 18} -150 ${sx * 30} -160 ${sx * 34} -176M${sx * 24} -150C${sx * 34} -150 ${sx * 42} -156 ${sx * 48} -166M${sx * 30} -164C${sx * 22} -170 ${sx * 20} -176 ${sx * 20} -184`;
    a += path(d, 'none', stroke(DEER.antlerLine, 12)) + path(d, 'none', stroke(DEER.antler, 7));
  }
  if (o.antlerDeco) a += o.antlerDeco;
  // ears
  for (const sx of [-1, 1]) {
    a += path(`M${sx * 28} -122Q${sx * 58} -128 ${sx * 62} -112Q${sx * 50} -100 ${sx * 30} -106Z`, DEER.fur, stroke(L, 3.5));
    a += path(`M${sx * 34} -116Q${sx * 52} -120 ${sx * 54} -112Q${sx * 46} -106 ${sx * 36} -109Z`, '#FFC2C8');
  }
  // head with muzzle
  a += path('M-34 -104C-36 -132 -18 -142 0 -142C18 -142 36 -132 34 -104C32 -84 18 -76 0 -76C-18 -76 -32 -84 -34 -104Z', DEER.fur, stroke(L, 4));
  a += ellipse(0, -90, 20, 13, DEER.cream);
  a += shine(-16, -128, 9, 5, -25, 0.45);
  a += face({ x: 0, y: -110, s: 0.92, mood: o.mood ?? 'happy', look: o.look, gap: 15, blush: '#FF9DB0' });
  a += ellipse(0, -100, 6, 4.2, DEER.nose, stroke(darken(DEER.nose, 0.3), 1.6)) + circle(-2, -101.5, 1.3, '#fff', { opacity: 0.8 });
  return place(a, x, y, s, o.flip);
}

/* ------------------------------------------------------------------ Ginger the gingerbread kid */

/** Ginger, a gingerbread kid (≈ 140 tall at s = 1). */
export function ginger(x: number, y: number, o: XCharOpts & { buttons?: string[]; bowTie?: string | false; icing?: string } = {}): string {
  const s = o.s ?? 1;
  const L = X.gingerLine;
  const icing = o.icing ?? '#FFFFFF';
  let a = o.shadow === false ? '' : lshadow(0, 0, 42, 8, 0.24);
  // legs
  a += path('M-22 -40L-26 -6Q-26 2 -16 2Q-8 2 -6 -6L-2 -36Z', url('xmGinger'), stroke(L, 4)) + path('M22 -40L26 -6Q26 2 16 2Q8 2 6 -6L2 -36Z', url('xmGinger'), stroke(L, 4));
  a += path('M-24 -12Q-16 -6 -8 -12M24 -12Q16 -6 8 -12', 'none', stroke(icing, 3.4));
  // body
  a += path('M-30 -36C-34 -60 -24 -78 0 -78C24 -78 34 -60 30 -36Q0 -26 -30 -36Z', url('xmGinger'), stroke(L, 4));
  const btns = o.buttons ?? ['#FF8FAE', '#7ACFA0', '#8EC5FF'];
  btns.forEach((b, i) => (a += circle(0, -66 + i * 12, 4.6, b, stroke(darken(b, 0.35), 1.8)) + circle(-1.4, -67.4 + i * 12, 1.3, '#fff', { opacity: 0.8 })));
  if (o.holding) a += o.holding;
  for (const [x0, y0, x1, y1, b] of armsFor(o.pose ?? 'stand', -64, 24)) {
    a += limb(x0, y0, x1, y1, b, '#E3A574', L, '#E3A574', 18, 8.5);
    a += path(`M${x1 - 5} ${y1 - 3}Q${x1} ${y1 + 3} ${x1 + 5} ${y1 - 3}`, 'none', stroke(icing, 2.6));
  }
  // head
  a += circle(0, -104, 32, url('xmGinger'), stroke(L, 4));
  a += path('M-26 -118Q-18 -134 0 -134Q18 -134 26 -118', 'none', { ...stroke(icing, 4), 'stroke-dasharray': '1 7' });
  a += shine(-14, -120, 8, 5, -25, 0.4);
  a += face({ x: 0, y: -102, s: 0.88, mood: o.mood ?? 'joy', look: o.look, gap: 13, blush: '#FF9DAA' });
  if (o.bowTie !== false) {
    const bt = o.bowTie ?? X.red;
    a += path('M0 -76L-14 -84V-68Z', bt, stroke(darken(bt, 0.34), 2.6)) + path('M0 -76L14 -84V-68Z', bt, stroke(darken(bt, 0.34), 2.6)) + circle(0, -76, 3.6, lighten(bt, 0.2), stroke(darken(bt, 0.34), 2));
  }
  return place(a, x, y, s, o.flip);
}

/* ------------------------------------------------------------------ helpers */

/** Little red bobble-tipped Santa hat that sits on a head top at (0, y) with half-width hw (local). */
export function santaHat(x: number, y: number, hw: number, color: string = X.red): string {
  const ln = darken(color, 0.34);
  return (
    path(`M${x - hw} ${y + 4}C${x - hw * 0.6} ${y - hw * 1.3} ${x + hw * 0.9} ${y - hw * 1.5} ${x + hw * 1.4} ${y - hw * 0.4}`, 'none', stroke(ln, hw * 0.9)) +
    path(`M${x - hw} ${y + 4}C${x - hw * 0.6} ${y - hw * 1.3} ${x + hw * 0.9} ${y - hw * 1.5} ${x + hw * 1.4} ${y - hw * 0.4}`, 'none', stroke(color, hw * 0.65)) +
    circle(x + hw * 1.4, y - hw * 0.3, hw * 0.3, '#FFFFFF', stroke('#CFC6E6', 2.4)) +
    rect(x - hw * 1.15, y - hw * 0.12, hw * 2.3, hw * 0.5, hw * 0.25, '#FFFFFF', stroke('#CFC6E6', 2.6))
  );
}

export { P };
