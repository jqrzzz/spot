/**
 * Storybook Castle Town — the cast.
 *
 *  - Waddles  — a brave little duckling knight in a tin helmet with a plume (the main character).
 *  - Biscotti — a cheerful baker mouse with a chef hat and an apron.
 *  - Flora    — a gentle hedgehog who sells flowers from her basket.
 *  - Tock     — a clockmaker owl with brass goggles, a waistcoat and a pocket watch.
 *  - Ember    — a tiny, friendly pastel dragon who lives in the castle (can fly).
 * Plus small background friends with count options: ducklings, pigeons and swans.
 *
 * Every character is drawn around its ground point (0,0) in local units and placed with
 * `place()`; the exceptions are documented (Ember's 'fly' pose uses the body centre; swans and
 * swimming ducklings use the water line). All faces come from the shared `face()`.
 */
import { P, circle, darken, ellipse, face, g, heart, lighten, n, path, polar, range, rect, rng, shine, sparkle, stroke } from '../../art/kit.ts';
import type { Mood } from '../../art/kit.ts';
import { T, blossom, bouquet, clockFace, emblem, flag, loaf, place, shield, tshadow } from './props.ts';
import type { Emblem, ShieldPattern } from './props.ts';

export type Pose = 'stand' | 'wave' | 'hold' | 'cheer';

export interface TownCharOpts {
  s?: number;
  mood?: Mood;
  /** Pupils look: -1 left … 1 right. */
  look?: number;
  flip?: boolean;
  pose?: Pose;
  /** Something held in front (local coords, drawn over the body, under the arms). */
  holding?: string;
  shadow?: boolean;
  /** Neck scarf colour, or false/undefined for none. */
  scarf?: string | false;
  /** Little flower tucked on the head (colour), or none. */
  flower?: string | false;
  /** Satchel bag on a strap (colour), or none. */
  bag?: string | false;
}

/* ------------------------------------------------------------------ shared bits */

/** A stroked limb from the shoulder to a round hand/paw. */
function limb(x0: number, y0: number, x1: number, y1: number, bend: number, fill: string, line: string, hand: string, w = 16, hr = 7): string {
  const d = `M${n(x0)} ${n(y0)}Q${n((x0 + x1) / 2 + bend)} ${n((y0 + y1) / 2)} ${n(x1)} ${n(y1)}`;
  return path(d, 'none', stroke(line, w)) + path(d, 'none', stroke(fill, w - 6.5)) + circle(x1, y1, hr, hand, stroke(line, 3));
}

type Arm = [number, number, number, number, number];

/** Arm end points for a pose: [left, right] as [x0,y0,x1,y1,bend]. */
function armsFor(pose: string, sy: number, sx: number, reach = 1): Arm[] {
  const k = reach;
  switch (pose) {
    case 'wave':
      return [
        [-sx, sy, -sx - 12 * k, sy + 28 * k, -4],
        [sx, sy, sx + 34 * k, sy - 42 * k, 12],
      ];
    case 'cheer':
      return [
        [-sx, sy, -sx - 34 * k, sy - 42 * k, -12],
        [sx, sy, sx + 34 * k, sy - 42 * k, 12],
      ];
    case 'hold':
      return [
        [-sx, sy, -12, sy + 22 * k, -8],
        [sx, sy, 12, sy + 22 * k, 8],
      ];
    default:
      return [
        [-sx, sy, -sx - 10 * k, sy + 28 * k, -4],
        [sx, sy, sx + 10 * k, sy + 28 * k, 4],
      ];
  }
}

/** Knotted neck scarf around a neck centred on (0, y), half-width hw; the tail hangs on the right. */
function neckScarf(y: number, hw: number, color: string): string {
  const ln = darken(color, 0.32);
  const st = lighten(color, 0.5);
  return (
    path(`M${n(hw * 0.3)} ${n(y + 4)}L${n(hw * 0.4)} ${n(y + 30)}L${n(hw * 0.4 + 13)} ${n(y + 27)}L${n(hw * 0.3 + 10)} ${n(y + 1)}Z`, color, stroke(ln, 3)) +
    path(`M${n(hw * 0.33 + 2)} ${n(y + 14)}L${n(hw * 0.38 + 11)} ${n(y + 12)}`, 'none', stroke(st, 3.4)) +
    path(`M${n(-hw)} ${n(y - 5)}Q0 ${n(y + 7)} ${n(hw)} ${n(y - 5)}L${n(hw + 1)} ${n(y + 5)}Q0 ${n(y + 18)} ${n(-hw - 1)} ${n(y + 5)}Z`, color, stroke(ln, 3)) +
    path(`M${n(-hw * 0.5)} ${n(y + 1)}V${n(y + 10)}M0 ${n(y + 3)}V${n(y + 12)}`, 'none', stroke(st, 3.4))
  );
}

/** A satchel on a diagonal strap: strap from the left shoulder (sx, sy) to a bag on the right hip (bx, by). */
function satchel(sx: number, sy: number, bx: number, by: number, color: string): string {
  const ln = darken(color, 0.34);
  return (
    path(`M${n(sx)} ${n(sy)}L${n(bx)} ${n(by - 8)}`, 'none', stroke(ln, 6)) +
    path(`M${n(sx)} ${n(sy)}L${n(bx)} ${n(by - 8)}`, 'none', stroke(color, 3)) +
    rect(bx - 12, by - 10, 24, 20, 6, color, stroke(ln, 2.8)) +
    path(`M${n(bx - 12)} ${n(by - 4)}Q${n(bx)} ${n(by + 4)} ${n(bx + 12)} ${n(by - 4)}`, lighten(color, 0.2), stroke(ln, 2.4)) +
    circle(bx, by + 1, 2.2, T.gold)
  );
}

/* ------------------------------------------------------------------ Waddles the duckling knight */

const DUCK = { body: '#FFE27A', line: '#D29A36', feet: '#FFB45C', feetLine: '#D9863A', beak: '#FFAE5C', beakLine: '#D9863A' };

export type WaddlesPose = Pose | 'salute';

export interface WaddlesOpts extends Omit<TownCharOpts, 'pose'> {
  pose?: WaddlesPose;
  /** Tin helmet colour, or false to show his fluffy head tuft. */
  helmet?: string | false;
  /** Helmet plume colour, or false. */
  plume?: string | false;
  /** Knight's tunic colour. */
  tabard?: string;
  /** Emblem on the tunic. */
  emblem?: Emblem;
  emblemColor?: string;
  /** Cape colour, or false. */
  cape?: string | false;
  /** Shield on the left wing: its colours/pattern, or false. */
  shield?: { colors?: [string, string]; pattern?: ShieldPattern; emblem?: Emblem } | false;
  /** What the right wing carries. */
  carry?: 'sword' | 'banner' | 'none';
  /** Banner colour when carry = 'banner'. */
  bannerColor?: string;
  body?: string;
}

/**
 * Waddles the duckling knight (main character). Ground point between his feet; ≈ 175 tall to the
 * helmet top (≈ 205 with the plume) and ≈ 110 wide at s = 1.
 */
export function waddles(x: number, y: number, o: WaddlesOpts = {}): string {
  const s = o.s ?? 1;
  const body = o.body ?? DUCK.body;
  const L = o.body ? darken(body, 0.36) : DUCK.line;
  const pose = o.pose ?? 'stand';
  const tab = o.tabard ?? '#8CC4FF';
  const tl = darken(tab, 0.34);
  let a = o.shadow === false ? '' : tshadow(0, 0, 48, 9, 0.2);
  // cape
  if (o.cape) {
    const c = o.cape;
    a += path('M-30 -84C-46 -60 -52 -30 -46 -10Q0 0 46 -10C52 -30 46 -60 30 -84Z', c, stroke(darken(c, 0.34), 3.5)) + path('M-38 -40Q-40 -24 -38 -14M38 -40Q40 -24 38 -14', 'none', { ...stroke(darken(c, 0.2), 2.4), opacity: 0.6 });
  }
  // webbed feet
  for (const side of [-1, 1]) {
    const fx = side * 16;
    a += path(`M${fx - 14} -1Q${fx - 16} -12 ${fx - 6} -14H${fx + 6}Q${fx + 16} -12 ${fx + 14} -1Q${fx + 7} 3 ${fx} -1Q${fx - 7} 3 ${fx - 14} -1Z`, DUCK.feet, stroke(DUCK.feetLine, 3));
  }
  // round body
  a += path('M-38 -26C-42 -62 -24 -84 0 -84C24 -84 42 -62 38 -26C34 -8 18 -6 0 -6C-18 -6 -34 -8 -38 -26Z', body, stroke(L, 4));
  // tunic with zig-zag hem + belt
  a += path('M-24 -80Q0 -86 24 -80L30 -26L20 -18L10 -26L0 -18L-10 -26L-20 -18L-30 -26Z', tab, stroke(tl, 3.4));
  a += rect(-31, -46, 62, 9, 4, '#8E6AB8', stroke(darken('#8E6AB8', 0.3), 2.2)) + rect(-6, -48, 12, 13, 3, T.gold, stroke(T.goldDeep, 2));
  a += emblem(o.emblem ?? 'star', 0, -64, 9, o.emblemColor ?? T.gold);
  a += shine(-26, -66, 4, 8, 10, 0.4);
  if (o.scarf) a += neckScarf(-84, 26, o.scarf);
  if (o.bag) a += satchel(-26, -80, 26, -36, o.bag);
  if (o.holding) a += o.holding;
  // wings (arms) + what they hold
  const arms: Arm[] =
    pose === 'salute'
      ? [
          [-34, -66, -44, -40, -4],
          [34, -66, 30, -126, 26],
        ]
      : armsFor(pose, -66, 34);
  const [, , lx, ly] = arms[0];
  const [, , rx, ry] = arms[1];
  const carry = o.carry ?? 'none';
  if (carry === 'sword') {
    const up = ry < -80;
    const tx = rx + (up ? 10 : 16);
    const ty = ry - (up ? 52 : 46);
    a += path(`M${n(rx)} ${n(ry)}L${n(tx)} ${n(ty)}`, 'none', stroke('#8C93B9', 10)) + path(`M${n(rx)} ${n(ry)}L${n(tx)} ${n(ty)}`, 'none', stroke('#F2EEFF', 6)) + circle(tx, ty, 5, '#F2EEFF', stroke('#8C93B9', 2.4));
    a += path(`M${n(rx - 11)} ${n(ry - 4)}L${n(rx + 11)} ${n(ry - 9)}`, 'none', stroke(T.woodLine, 7)) + path(`M${n(rx - 11)} ${n(ry - 4)}L${n(rx + 11)} ${n(ry - 9)}`, 'none', stroke(T.gold, 4));
  } else if (carry === 'banner') {
    a += path(`M${n(rx)} ${n(ry + 26)}L${n(rx)} ${n(ry - 64)}`, 'none', stroke(T.woodLine, 6)) + path(`M${n(rx)} ${n(ry + 26)}L${n(rx)} ${n(ry - 64)}`, 'none', stroke(T.wood, 3));
    a += flag(rx, ry - 30, { color: o.bannerColor ?? T.flags[0], shape: 'swallowtail', pole: 34, len: 40, stripe: '#FFFFFF' });
  }
  for (const [x0, y0, x1, y1, b] of arms) {
    const d = `M${n(x0)} ${n(y0)}Q${n((x0 + x1) / 2 + b)} ${n((y0 + y1) / 2)} ${n(x1)} ${n(y1)}`;
    a += path(d, 'none', stroke(L, 17)) + path(d, 'none', stroke(body, 10.5));
    const ang = (Math.atan2(y1 - y0, x1 - x0) * 180) / Math.PI;
    a += ellipse(x1, y1, 11, 8, body, { ...stroke(L, 3), transform: `rotate(${n(ang)} ${n(x1)} ${n(y1)})` });
    a += path(`M${n(x1 - 4)} ${n(y1 - 2)}l3 4m3 -5l3 4`, 'none', { ...stroke(L, 1.8), opacity: 0.6, transform: `rotate(${n(ang)} ${n(x1)} ${n(y1)})` });
  }
  if (o.shield !== false) {
    const sh = o.shield ?? {};
    a += shield(lx - 4, ly + 2, 0.78, { colors: sh.colors ?? ['#8CC4FF', '#FFFFFF'], pattern: sh.pattern ?? 'quarters', emblem: sh.emblem ?? 'none', rot: -8 });
  }
  // head
  a += path('M-40 -112C-46 -108 -46 -98 -38 -96M40 -112C46 -108 46 -98 38 -96', 'none', stroke(L, 3.4));
  a += circle(0, -118, 37, body, stroke(L, 4));
  a += path('M-38 -108Q-44 -104 -38 -98M38 -108Q44 -104 38 -98', body, stroke(L, 3));
  a += ellipse(0, -104, 14, 8, DUCK.beak, stroke(DUCK.beakLine, 3));
  a += face({ x: 0, y: -116, s: 0.95, mood: o.mood ?? 'happy', look: o.look, gap: 15 });
  a += ellipse(-5, -107, 3, 1.6, '#FFFFFF', { opacity: 0.6 });
  if (o.helmet === false) {
    a += path('M-6 -154C-12 -168 0 -174 2 -164C4 -176 18 -172 10 -158', body, stroke(L, 3.4));
    a += shine(-20, -140, 9, 5, -30, 0.5);
  } else {
    const hc = o.helmet ?? T.tin;
    const hl = o.helmet ? darken(hc, 0.38) : T.tinLine;
    if (o.plume !== false) {
      const pc = o.plume ?? T.brights[0];
      const pl = darken(pc, 0.32);
      a += path('M2 -168C2 -192 20 -210 40 -204C28 -198 22 -188 22 -176C30 -190 44 -192 50 -184C38 -180 30 -172 26 -162Z', pc, stroke(pl, 3)) + path('M8 -170Q16 -190 34 -200M14 -168Q26 -182 44 -186', 'none', { ...stroke(lighten(pc, 0.45), 2.4), opacity: 0.9 });
    }
    a += path('M-41 -132C-43 -158 -24 -174 0 -174C24 -174 43 -158 41 -132Z', hc, stroke(hl, 4));
    a += path('M0 -172V-136', 'none', { ...stroke(hl, 3), opacity: 0.5 });
    a += path('M-30 -152Q0 -166 30 -152L28 -143Q0 -156 -28 -143Z', lighten(hc, 0.4), stroke(hl, 2.8)) + path('M-16 -153V-149M-6 -156V-152M6 -156V-152M16 -153V-149', 'none', stroke(hl, 2.2));
    a += rect(-43, -140, 86, 11, 5, lighten(hc, 0.25), stroke(hl, 3));
    for (const rx2 of [-32, -16, 16, 32]) a += circle(rx2, -134.5, 2.2, hl);
    a += shine(-24, -160, 9, 4.5, -30, 0.8);
  }
  if (o.flower) a += blossom(30, -146, 7, o.flower);
  return place(a, x, y, s, o.flip);
}

/* ------------------------------------------------------------------ Biscotti the baker mouse */

const MOUSE = { fur: '#E6DDF2', line: '#9A8BBF', pink: '#FFB8C8', pinkLine: '#D9849A' };

export interface BiscottiOpts extends TownCharOpts {
  fur?: string;
  /** Apron colour and pattern. */
  apron?: string;
  apronPattern?: 'plain' | 'stripes' | 'dots' | 'check';
  apronAccent?: string;
  /** Chef hat: tall, short or none. */
  hat?: 'tall' | 'short' | false;
  /** Neckerchief colour, or false. */
  kerchief?: string | false;
  /** Built-in carry: a baguette, a tray of buns (both paws), a rolling pin, or nothing. */
  carry?: 'baguette' | 'tray' | 'rollingPin' | 'none';
  /** Bun count on the tray (1–4). */
  buns?: number;
}

/** Biscotti the baker mouse. Ground point between the feet; ≈ 175 tall with the tall chef hat (≈ 140 without) at s = 1. */
export function biscotti(x: number, y: number, o: BiscottiOpts = {}): string {
  const s = o.s ?? 1;
  const fur = o.fur ?? MOUSE.fur;
  const L = o.fur ? darken(fur, 0.36) : MOUSE.line;
  const carry = o.carry ?? 'none';
  const pose = carry === 'tray' ? 'hold' : (o.pose ?? 'stand');
  const apron = o.apron ?? '#FFFFFF';
  const al = apron === '#FFFFFF' ? '#B9AED8' : darken(apron, 0.32);
  const acc = o.apronAccent ?? T.brights[0];
  let a = o.shadow === false ? '' : tshadow(0, 0, 42, 8, 0.2);
  // tail
  const tail = 'M24 -16C52 -12 60 -34 48 -44C40 -50 30 -42 36 -34';
  a += path(tail, 'none', stroke(MOUSE.pinkLine, 7)) + path(tail, 'none', stroke(MOUSE.pink, 3.4));
  // feet
  a += ellipse(-14, -4, 12, 6, MOUSE.pink, stroke(MOUSE.pinkLine, 2.8)) + ellipse(14, -4, 12, 6, MOUSE.pink, stroke(MOUSE.pinkLine, 2.8));
  // body
  a += path('M-30 -22C-36 -58 -22 -82 0 -82C22 -82 36 -58 30 -22C26 -8 14 -4 0 -4C-14 -4 -26 -8 -30 -22Z', fur, stroke(L, 4));
  // apron
  const apD = 'M-19 -72H19L25 -16Q0 -6 -25 -16Z';
  a += path(apD, apron, stroke(al, 3));
  const pat = o.apronPattern ?? 'stripes';
  if (pat === 'stripes') a += path('M-12 -70L-15 -14M0 -70V-11M12 -70L15 -14', 'none', { ...stroke(acc, 4), opacity: 0.75 });
  else if (pat === 'dots') for (const [dx, dy] of [[-10, -60], [8, -62], [-14, -40], [12, -42], [-2, -28], [16, -24], [-16, -22]] as const) a += circle(dx, dy, 2.8, acc);
  else if (pat === 'check') a += path('M-10 -70L-13 -14M10 -70L13 -14M-22 -52H22M-24 -32H24', 'none', { ...stroke(acc, 5), opacity: 0.45 });
  a += path(apD, 'none', stroke(al, 3));
  a += path('M-19 -72L-26 -80M19 -72L26 -80', 'none', stroke(al, 3));
  a += heart(0, -36, 8, lighten(acc, 0.25), stroke(darken(acc, 0.3), 2));
  a += shine(-24, -62, 3.5, 8, 10, 0.4);
  if (o.kerchief !== false) {
    const kc = o.kerchief ?? T.brights[0];
    a += path('M-16 -80Q0 -72 16 -80L0 -62Z', kc, stroke(darken(kc, 0.32), 2.6)) + circle(0, -77, 3, lighten(kc, 0.3));
  }
  if (o.scarf) a += neckScarf(-80, 22, o.scarf);
  if (o.bag) a += satchel(-22, -76, 24, -32, o.bag);
  if (o.holding) a += o.holding;
  const arms: Arm[] =
    carry === 'tray'
      ? [
          [-28, -64, -38, -50, -10],
          [28, -64, 38, -50, 10],
        ]
      : armsFor(pose, -64, 28);
  const [, , rx, ry] = arms[1];
  for (const [x0, y0, x1, y1, b] of arms) a += limb(x0, y0, x1, y1, b, fur, L, MOUSE.pink, 15, 6.5);
  if (carry === 'tray') {
    const k = Math.max(1, Math.min(4, o.buns ?? 3));
    a += range(k)
      .map((i) => loaf(k === 1 ? 0 : -24 + (48 * i) / (k - 1), -62, 0.78, i % 2 ? 'croissant' : 'round'))
      .join('');
    a += path('M-44 -54H44L40 -46H-40Z', '#E3E8F5', stroke('#8D93B9', 2.8)) + path('M-36 -51H20', 'none', { ...stroke('#FFFFFF', 2), opacity: 0.8 });
    a += circle(-38, -50, 6.5, MOUSE.pink, stroke(L, 3)) + circle(38, -50, 6.5, MOUSE.pink, stroke(L, 3));
  }
  if (carry === 'baguette') a += loaf(rx + 6, ry - 18, 0.95, 'baguette', T.bread, ry < -80 ? -70 : -62);
  else if (carry === 'rollingPin') a += g(rect(-30, -6, 60, 12, 6, T.wood, stroke(T.woodLine, 2.6)) + rect(-42, -3.5, 14, 7, 3.5, T.woodDeep, stroke(T.woodLine, 2)) + rect(28, -3.5, 14, 7, 3.5, T.woodDeep, stroke(T.woodLine, 2)), { transform: `translate(${n(rx)} ${n(ry)}) rotate(-35)` });
  if (carry === 'baguette' || carry === 'rollingPin') a += circle(rx, ry, 6.5, MOUSE.pink, stroke(L, 3));
  // ears + head
  for (const side of [-1, 1]) a += circle(side * 27, -132, 19, fur, stroke(L, 3.6)) + circle(side * 27, -131, 11, MOUSE.pink);
  a += path('M-31 -108C-33 -130 -18 -140 0 -140C18 -140 33 -130 31 -108C29 -88 16 -80 0 -80C-16 -80 -29 -88 -31 -108Z', fur, stroke(L, 4));
  a += shine(-16, -128, 8, 4.5, -25, 0.5);
  a += face({ x: 0, y: -108, s: 0.88, mood: o.mood ?? 'happy', look: o.look, gap: 13 });
  a += ellipse(0, -99, 4.4, 3.4, MOUSE.pinkLine) + circle(-1.4, -100, 1.1, '#FFFFFF');
  a += path('M-14 -98L-30 -101M-14 -94L-30 -92M14 -98L30 -101M14 -94L30 -92', 'none', { ...stroke(L, 1.6), opacity: 0.7 });
  // chef hat
  const hat = o.hat ?? 'tall';
  if (hat) {
    const tall = hat === 'tall';
    const top = tall ? -184 : -164;
    a += path(`M-20 -134V${top + 26}C-34 ${top + 22} -34 ${top} -18 ${top + 2}C-14 ${top - 12} 14 ${top - 12} 18 ${top + 2}C34 ${top} 34 ${top + 22} 20 ${top + 26}V-134Z`, '#FFFFFF', stroke('#B9AED8', 3.4));
    a += path(`M-8 ${top + 8}Q-4 ${top + 18} -6 ${top + 26}M8 ${top + 6}Q4 ${top + 18} 6 ${top + 26}`, 'none', { ...stroke('#D9D2F0', 2.4) });
    a += rect(-23, -142, 46, 12, 5, '#FFFFFF', stroke('#B9AED8', 3));
    a += shine(-12, top + 4, 5, 3, -20, 0.8);
  }
  if (o.flower) a += blossom(-22, -142, 7, o.flower);
  return place(a, x, y, s, o.flip);
}

/* ------------------------------------------------------------------ Flora the hedgehog */

const HOG = { spines: '#D7A68E', spinesLine: '#9C6A55', face: '#FFF1E0', faceLine: '#D2A783', nose: '#7A5A70' };

export interface FloraOpts extends TownCharOpts {
  spines?: string;
  /** Dress colour. */
  dress?: string;
  dressDots?: string;
  /** Straw sun hat (colour), or false. */
  hat?: string | false;
  /** Shawl over the shoulders (colour), or false. */
  shawl?: string | false;
  /** What she carries: a flower basket (on her arm), a bouquet, or nothing. */
  carry?: 'basket' | 'bouquet' | 'none';
  /** Flower colours in her basket/bouquet (count = length, 1–6 for the basket). */
  flowers?: string[];
}

/** Scene points of the flowers in Flora's basket (carry 'basket', pose 'stand'), for counting badges. */
export function floraBasketPoints(x: number, y: number, o: { s?: number; flip?: boolean; count?: number } = {}): Array<[number, number]> {
  const s = o.s ?? 1;
  const k = Math.max(1, Math.min(6, o.count ?? 4));
  return FLORA_SLOTS.slice(0, k).map(([fx, fy]) => [x + (o.flip ? -fx : fx) * s, y + fy * s]);
}

const FLORA_SLOTS: Array<[number, number]> = [
  [34, -60],
  [48, -62],
  [62, -58],
  [41, -50],
  [55, -50],
  [48, -71],
];

/** Flora the hedgehog flower seller. Ground point between the feet; ≈ 140 tall (with hat) and ≈ 110 wide at s = 1. */
export function flora(x: number, y: number, o: FloraOpts = {}): string {
  const s = o.s ?? 1;
  const sp = o.spines ?? HOG.spines;
  const spl = o.spines ? darken(sp, 0.36) : HOG.spinesLine;
  const carry = o.carry ?? 'basket';
  const pose = o.pose ?? 'stand';
  const dress = o.dress ?? '#C9B4FF';
  const dl = darken(dress, 0.34);
  const flowers = o.flowers ?? [T.brights[0], T.brights[1], '#FFFFFF', T.brights[3]];
  let a = o.shadow === false ? '' : tshadow(0, 0, 46, 8, 0.2);
  // spiky back mound
  const cx = 0;
  const cy = -62;
  let d = '';
  const N = 15;
  for (let i = 0; i <= N; i++) {
    const ang = 150 + (240 * i) / N;
    const rr = (deg: number) => {
      const rad = (deg * Math.PI) / 180;
      return [cx + Math.cos(rad) * 50, cy + Math.sin(rad) * 58] as [number, number];
    };
    const [bx, by] = rr(ang);
    const [tx, ty] = rr(ang + 240 / N / 2);
    const tip: [number, number] = [cx + (tx - cx) * 1.28, cy + (ty - cy) * 1.24];
    d += `${i === 0 ? 'M' : 'L'}${n(bx)} ${n(by)}`;
    if (i < N) d += `L${n(tip[0])} ${n(tip[1])}`;
  }
  a += path(d + 'Z', sp, stroke(spl, 3.4));
  a += path('M-40 -70L-30 -64M-36 -96L-26 -88M-14 -112L-10 -100M14 -112L10 -100M36 -96L26 -88M40 -70L30 -64', 'none', { ...stroke(lighten(sp, 0.4), 3), opacity: 0.8 });
  // feet
  a += ellipse(-13, -4, 11, 6, HOG.spines, stroke(spl, 2.6)) + ellipse(13, -4, 11, 6, HOG.spines, stroke(spl, 2.6));
  // body + dress
  a += path('M-28 -18C-34 -46 -22 -66 0 -66C22 -66 34 -46 28 -18C24 -6 12 -4 0 -4C-12 -4 -24 -6 -28 -18Z', HOG.face, stroke(HOG.faceLine, 3.6));
  let hem = 'M-22 -54Q0 -60 22 -54L32 -14';
  for (let i = 0; i < 6; i++) hem += `Q${n(32 - 64 * ((i + 0.5) / 6))} ${-2 - (i % 2) * 2} ${n(32 - 64 * ((i + 1) / 6))} -14`;
  a += path(hem + 'Z', dress, stroke(dl, 3.2));
  for (const [dx, dy] of [
    [-14, -40],
    [6, -44],
    [-4, -26],
    [16, -26],
    [-20, -22],
  ] as const)
    a += blossom(dx, dy, 3, o.dressDots ?? '#FFFFFF', T.gold);
  a += shine(-20, -46, 3, 7, 10, 0.4);
  if (o.shawl) {
    const c = o.shawl;
    a += path('M-26 -64Q0 -52 26 -64L20 -40Q0 -30 -20 -40Z', c, stroke(darken(c, 0.32), 3)) + path('M-16 -42l-2 6M-6 -37l-1 6M6 -37l1 6M16 -42l2 6', 'none', stroke(darken(c, 0.32), 2.2));
  }
  if (o.scarf) a += neckScarf(-64, 20, o.scarf);
  if (o.bag) a += satchel(-20, -62, 22, -26, o.bag);
  if (o.holding) a += o.holding;
  // arms
  const arms: Arm[] =
    carry === 'basket' && pose === 'stand'
      ? [
          [-26, -54, -34, -28, -4],
          [26, -54, 40, -40, 10],
        ]
      : armsFor(carry === 'bouquet' && pose === 'stand' ? 'hold' : pose, -54, 26, 0.9);
  const [, , rx, ry] = arms[1];
  const [, , lx, ly] = arms[0];
  let basketArt = '';
  if (carry === 'basket') {
    // on the right arm (stand), the left arm (wave), held in front (hold) or set down beside her (cheer)
    const [bx, by] = pose === 'stand' ? [48, -30] : pose === 'wave' ? [lx - 6, ly + 24] : pose === 'hold' ? [0, -22] : [52, 0];
    const k = Math.max(1, Math.min(6, flowers.length));
    let b = path(`M${bx - 20} ${by - 18}C${bx - 20} ${by - 46} ${bx + 20} ${by - 46} ${bx + 20} ${by - 18}`, 'none', stroke('#B98A55', 6)) + path(`M${bx - 20} ${by - 18}C${bx - 20} ${by - 46} ${bx + 20} ${by - 46} ${bx + 20} ${by - 18}`, 'none', stroke('#EBC08C', 3));
    FLORA_SLOTS.slice(0, k).forEach(([fx, fy], i) => (b += blossom(bx + fx - 48, by + fy + 30, 6.2, flowers[i % flowers.length])));
    b += path(`M${bx - 22} ${by - 18}L${bx - 17} ${by + 2}H${bx + 17}L${bx + 22} ${by - 18}Z`, '#EBC08C', stroke('#A87C4A', 2.8)) + path(`M${bx - 20} ${by - 10}H${bx + 20}M${bx - 18} ${by - 3}H${bx + 18}`, 'none', { ...stroke('#A87C4A', 1.6), opacity: 0.5 }) + rect(bx - 24, by - 21, 48, 6, 3, '#F5D3A8', stroke('#A87C4A', 2.2));
    basketArt = b;
  }
  if (carry === 'bouquet') a += bouquet(pose === 'stand' || pose === 'hold' ? 0 : rx, pose === 'stand' || pose === 'hold' ? -26 : ry + 20, 0.9, flowers);
  for (const [x0, y0, x1, y1, b] of arms) a += limb(x0, y0, x1, y1, b, HOG.face, HOG.faceLine, HOG.face, 14, 6);
  a += basketArt;
  // ears + head
  a += circle(-21, -104, 9, HOG.face, stroke(HOG.faceLine, 3)) + circle(-21, -104, 4.6, P.pink) + circle(21, -104, 9, HOG.face, stroke(HOG.faceLine, 3)) + circle(21, -104, 4.6, P.pink);
  a += path('M-28 -84C-30 -104 -16 -114 0 -114C16 -114 30 -104 28 -84C26 -68 14 -62 0 -62C-14 -62 -26 -68 -28 -84Z', HOG.face, stroke(HOG.faceLine, 3.6));
  a += path('M-24 -100Q-12 -116 0 -104Q12 -116 24 -100L20 -112Q0 -124 -20 -112Z', sp, stroke(spl, 2.6));
  a += face({ x: 0, y: -86, s: 0.8, mood: o.mood ?? 'happy', look: o.look, gap: 12 });
  a += ellipse(0, -79, 4.6, 3.4, HOG.nose) + circle(-1.4, -80, 1.2, '#FFFFFF');
  if (o.hat) {
    const hc = o.hat;
    const hl = darken(hc, 0.34);
    a += path('M-46 -106Q0 -126 46 -106Q0 -94 -46 -106Z', hc, stroke(hl, 3.2));
    a += path('M-24 -110C-24 -136 24 -136 24 -110Z', hc, stroke(hl, 3.2)) + path('M-24 -114Q0 -106 24 -114', 'none', stroke(T.brights[3], 5));
    a += blossom(16, -118, 6, T.brights[0]) + blossom(4, -116, 5, T.brights[1]);
    a += path('M-16 -128Q-8 -132 0 -131', 'none', { ...stroke('#FFFFFF', 2.6), opacity: 0.6 });
  }
  if (o.flower) a += blossom(-22, -112, 7, o.flower);
  return place(a, x, y, s, o.flip);
}

/* ------------------------------------------------------------------ Tock the clockmaker owl */

const OWL = { feather: '#BDB4F0', line: '#6E63AE', belly: '#F6F1FF', disc: '#E8E2FF', beak: '#FFC35C', beakLine: '#D9953A', feet: '#FFB45C' };

export interface TockOpts extends TownCharOpts {
  feather?: string;
  /** Brass goggles pushed up on the forehead, down over the eyes (eyes show through), or none. */
  goggles?: 'up' | 'down' | false;
  /** Goggle lens tint. */
  lens?: string;
  /** Waistcoat colour, or false. */
  vest?: string | false;
  /** Waistcoat buttons (0–4, default 3). */
  buttons?: number;
  /** Bow tie colour, or false. */
  bowtie?: string | false;
  /** Pocket watch on a chain. */
  watch?: boolean;
  /** What he carries: a little mantel clock (both wings), a screwdriver, or nothing. */
  carry?: 'clock' | 'screwdriver' | 'none';
  /** Hands of the carried clock. */
  hour?: number;
  minute?: number;
}

/** Tock the clockmaker owl. Ground point between the feet; ≈ 150 tall to the ear tufts and ≈ 110 wide at s = 1. */
export function tock(x: number, y: number, o: TockOpts = {}): string {
  const s = o.s ?? 1;
  const fe = o.feather ?? OWL.feather;
  const L = o.feather ? darken(fe, 0.4) : OWL.line;
  const carry = o.carry ?? 'none';
  const pose = carry === 'clock' ? 'hold' : (o.pose ?? 'stand');
  let a = o.shadow === false ? '' : tshadow(0, 0, 48, 9, 0.2);
  // feet
  for (const side of [-1, 1]) a += path(`M${side * 14 - 10} -2Q${side * 14} -12 ${side * 14 + 10} -2M${side * 14} -2V-8`, 'none', stroke(darken(OWL.feet, 0.3), 6)) + path(`M${side * 14 - 10} -2Q${side * 14} -12 ${side * 14 + 10} -2`, 'none', stroke(OWL.feet, 3));
  // ear tufts + egg body (head and body are one)
  a += path('M-34 -112L-40 -146L-16 -122Z', fe, stroke(L, 3.4)) + path('M34 -112L40 -146L16 -122Z', fe, stroke(L, 3.4));
  a += path('M-46 -28C-52 -84 -32 -126 0 -126C32 -126 52 -84 46 -28C42 -8 24 -2 0 -2C-24 -2 -42 -8 -46 -28Z', fe, stroke(L, 4));
  a += shine(-30, -100, 8, 14, 20, 0.35);
  // belly with feather scallops
  a += path('M-28 -18C-32 -48 -18 -66 0 -66C18 -66 32 -48 28 -18C24 -8 12 -6 0 -6C-12 -6 -24 -8 -28 -18Z', OWL.belly, stroke(lighten(L, 0.3), 2.4));
  let sc = '';
  for (const [yy, k] of [
    [-50, 3],
    [-38, 4],
    [-26, 3],
  ] as const)
    for (let i = 0; i < k; i++) {
      const xx = -((k - 1) * 12) / 2 + i * 12;
      sc += `M${xx - 5} ${yy}q5 6 10 0`;
    }
  a += path(sc, 'none', { ...stroke(lighten(L, 0.3), 2.2), opacity: 0.7 });
  // waistcoat
  if (o.vest !== false) {
    const vc = o.vest ?? T.shutters[1];
    const vl = darken(vc, 0.34);
    a += path('M-30 -64Q-18 -66 -10 -62L-4 -14Q-20 -10 -34 -18C-38 -36 -36 -52 -30 -64Z', vc, stroke(vl, 3)) + path('M30 -64Q18 -66 10 -62L4 -14Q20 -10 34 -18C38 -36 36 -52 30 -64Z', vc, stroke(vl, 3));
    const bk = Math.max(0, Math.min(4, o.buttons ?? 3));
    for (let i = 0; i < bk; i++) a += circle(9, -54 + i * 11, 2.8, T.gold, stroke(T.goldDeep, 1.4));
    a += path('M-26 -44H-14', 'none', { ...stroke(vl, 2.4), opacity: 0.6 });
  }
  if (o.watch !== false) {
    a += path('M9 -40Q18 -30 22 -22', 'none', { ...stroke(T.goldDeep, 2), 'stroke-dasharray': '2 2.4' });
    a += clockFace(23, -16, 7, { hour: 3, minute: 0, rim: T.gold, ticks: 4 });
  }
  if (o.bowtie !== false) {
    const bc = o.bowtie ?? T.brights[0];
    const bl = darken(bc, 0.34);
    a += path('M0 -66L-14 -74V-58ZM0 -66L14 -74V-58Z', bc, stroke(bl, 2.6)) + circle(0, -66, 4, lighten(bc, 0.2), stroke(bl, 2));
  }
  if (o.scarf) a += neckScarf(-66, 24, o.scarf);
  if (o.bag) a += satchel(-26, -62, 26, -24, o.bag);
  if (o.holding) a += o.holding;
  // wings as arms
  const arms = armsFor(pose, -62, 40);
  const [, , rx, ry] = arms[1];
  if (carry === 'clock') {
    a += path('M-24 -30V-58Q-24 -74 0 -76Q24 -74 24 -58V-30Z', T.wood, stroke(T.woodLine, 3)) + rect(-28, -32, 56, 8, 3, T.woodDeep, stroke(T.woodLine, 2.4));
    a += clockFace(0, -56, 15, { hour: o.hour ?? 4, minute: o.minute ?? 0 });
  }
  for (const [x0, y0, x1, y1, b] of arms) {
    const d = `M${n(x0)} ${n(y0)}Q${n((x0 + x1) / 2 + b)} ${n((y0 + y1) / 2)} ${n(x1)} ${n(y1)}`;
    a += path(d, 'none', stroke(L, 18)) + path(d, 'none', stroke(fe, 11.5));
    const ang = (Math.atan2(y1 - y0, x1 - x0) * 180) / Math.PI;
    a += g(path('M-4 -8Q8 -10 12 0Q8 10 -4 8Q2 4 2 0Q2 -4 -4 -8Z', fe, stroke(L, 2.8)) + path('M2 -3L9 -2M2 3L9 2', 'none', stroke(L, 1.6)), { transform: `translate(${n(x1)} ${n(y1)}) rotate(${n(ang)})` });
  }
  if (carry === 'screwdriver') {
    const up = ry < -80;
    a += g(rect(-4, -8, 8, 16, 3, T.brights[0], stroke(darken(T.brights[0], 0.34), 2)) + path('M0 -8V-30', 'none', stroke('#8C93B9', 3.4)), { transform: `translate(${n(rx)} ${n(ry)}) rotate(${up ? 20 : 30})` });
  }
  // face discs, eyes, beak
  a += circle(-16, -92, 19, OWL.disc) + circle(16, -92, 19, OWL.disc) + path('M-34 -96Q-16 -114 0 -100Q16 -114 34 -96', 'none', { ...stroke(lighten(L, 0.25), 2.6), opacity: 0.7 });
  a += face({ x: 0, y: -92, s: 1, mood: o.mood ?? 'happy', look: o.look, gap: 16 });
  a += path('M-6 -86Q0 -88 6 -86Q4 -78 0 -74Q-4 -78 -6 -86Z', OWL.beak, stroke(OWL.beakLine, 2.4));
  const gg = o.goggles ?? 'up';
  if (gg) {
    const lens = o.lens ?? '#BFF0EE';
    const rim = T.brass;
    const rl = T.brassDeep;
    if (gg === 'up') {
      a += path('M-40 -112Q0 -124 40 -112', 'none', stroke('#6E5470', 5));
      for (const gx of [-13, 13]) a += circle(gx, -116, 11, lens, stroke(rl, 8)) + circle(gx, -116, 11, 'none', stroke(rim, 4.4)) + circle(gx - 3.4, -119.4, 2.8, '#FFFFFF', { opacity: 0.85 });
      a += path('M-2 -116H2', 'none', stroke(rl, 4));
    } else {
      for (const gx of [-16, 16]) a += circle(gx, -92, 15, lens, { opacity: 0.25 }) + circle(gx, -92, 15, 'none', stroke(rl, 8)) + circle(gx, -92, 15, 'none', stroke(rim, 4.4)) + path(`M${gx - 9} -98Q${gx - 6} -103 ${gx - 1} -104`, 'none', { ...stroke('#FFFFFF', 2.4), opacity: 0.85 });
      a += path('M-1 -94H1M-31 -94L-44 -96M31 -94L44 -96', 'none', stroke(rl, 4));
    }
  }
  if (o.flower) a += blossom(-28, -118, 7, o.flower);
  return place(a, x, y, s, o.flip);
}

/* ------------------------------------------------------------------ Ember the tiny dragon */

const DRAGON = { body: '#A8E6C8', line: '#4F9C80', belly: '#FFF3C4', bellyLine: '#E0C27C', wing: '#D8C6FF', wingLine: '#8F7AD6', spike: '#FFB8D6', horn: '#FFF1DE', hornLine: '#C9A27C' };

export type EmberPose = Pose | 'fly';

export interface EmberOpts extends Omit<TownCharOpts, 'pose'> {
  pose?: EmberPose;
  /** Body colour (mint by default; try pink, lilac or peach). */
  color?: string;
  belly?: string;
  wing?: string;
  /** Spike colour along the head/back. */
  spike?: string;
  /** Number of head spikes (2–7, default 5). */
  spikes?: number;
  /** Wings spread or folded (fly pose always spreads them). */
  wings?: 'open' | 'folded';
  /** A little something from the mouth (to the side Ember faces). */
  breath?: 'none' | 'puff' | 'hearts' | 'sparkles' | 'flame';
  /** Tiny gold crown between the horns. */
  crown?: boolean;
  /** Tail tip shape. */
  tailTip?: 'heart' | 'spade' | 'round';
}

/**
 * Ember the tiny pastel dragon. Standing poses use the ground point (≈ 150 tall, ≈ 170 wide with
 * open wings at s = 1); pose 'fly' is drawn around the body centre (no shadow, feet tucked).
 */
export function ember(x: number, y: number, o: EmberOpts = {}): string {
  const s = o.s ?? 1;
  const body = o.color ?? DRAGON.body;
  const L = o.color ? darken(body, 0.4) : DRAGON.line;
  const belly = o.belly ?? DRAGON.belly;
  const wing = o.wing ?? DRAGON.wing;
  const wl = o.wing ? darken(wing, 0.34) : DRAGON.wingLine;
  const spike = o.spike ?? DRAGON.spike;
  const spl = darken(spike, 0.32);
  const fly = o.pose === 'fly';
  const pose = fly ? 'cheer' : (o.pose ?? 'stand');
  const open = fly || (o.wings ?? 'open') === 'open';
  let a = o.shadow === false || fly ? '' : tshadow(0, 0, 44, 8, 0.2);
  // tail
  const tail = fly ? 'M14 -24C36 -6 58 -6 70 -20' : 'M22 -18C52 -14 66 -30 62 -50';
  a += path(tail, 'none', stroke(L, 18)) + path(tail, 'none', stroke(body, 11));
  const [tx, ty] = fly ? [74, -24] : [62, -56];
  const tip = o.tailTip ?? 'heart';
  if (tip === 'heart') a += heart(tx, ty, 9, spike, stroke(spl, 2.6));
  else if (tip === 'spade') a += path(`M${tx} ${ty - 12}C${tx + 12} ${ty - 2} ${tx + 8} ${ty + 8} ${tx} ${ty + 4}C${tx - 8} ${ty + 8} ${tx - 12} ${ty - 2} ${tx} ${ty - 12}Z`, spike, stroke(spl, 2.6));
  else a += circle(tx, ty, 7, spike, stroke(spl, 2.6));
  // wings
  const wingArt = (side: number): string => {
    const k = side;
    if (open) {
      const lift = fly ? -14 : 0;
      const d = `M${k * 20} -72C${k * 42} ${-104 + lift} ${k * 72} ${-108 + lift} ${k * 86} ${-90 + lift}C${k * 76} ${-86 + lift} ${k * 74} ${-78 + lift} ${k * 76} ${-70 + lift}C${k * 66} ${-72 + lift} ${k * 60} ${-66 + lift} ${k * 60} ${-58 + lift}C${k * 50} ${-62 + lift} ${k * 40} ${-60 + lift} ${k * 26} -52Z`;
      return path(d, wing, stroke(wl, 3.2)) + path(`M${k * 24} -66L${k * 84} ${-90 + lift}M${k * 26} -62L${k * 74} ${-70 + lift}M${k * 26} -58L${k * 58} ${-58 + lift}`, 'none', { ...stroke(wl, 2), opacity: 0.6 });
    }
    return path(`M${k * 20} -70C${k * 40} -88 ${k * 52} -80 ${k * 50} -64C${k * 44} -64 ${k * 40} -58 ${k * 40} -52C${k * 34} -56 ${k * 28} -54 ${k * 22} -50Z`, wing, stroke(wl, 3));
  };
  a += wingArt(-1) + wingArt(1);
  // feet
  if (fly) a += ellipse(-12, -8, 9, 7, body, stroke(L, 2.8)) + ellipse(12, -8, 9, 7, body, stroke(L, 2.8));
  else for (const side of [-1, 1]) a += ellipse(side * 15, -6, 13, 8, body, stroke(L, 3)) + circle(side * 15 - 6, -2, 2, DRAGON.horn) + circle(side * 15, -1, 2, DRAGON.horn) + circle(side * 15 + 6, -2, 2, DRAGON.horn);
  // body + striped belly
  a += path('M-30 -20C-36 -54 -24 -78 0 -78C24 -78 36 -54 30 -20C26 -6 14 -4 0 -4C-14 -4 -26 -6 -30 -20Z', body, stroke(L, 4));
  a += path('M-17 -66Q0 -72 17 -66C24 -48 22 -22 14 -12Q0 -6 -14 -12C-22 -22 -24 -48 -17 -66Z', belly, stroke(DRAGON.bellyLine, 2.4));
  a += path('M-19 -54Q0 -48 19 -54M-20 -40Q0 -34 20 -40M-17 -26Q0 -20 17 -26', 'none', { ...stroke(DRAGON.bellyLine, 2.2), opacity: 0.8 });
  a += shine(-24, -58, 3.5, 8, 10, 0.45);
  if (o.scarf) a += neckScarf(-78, 22, o.scarf);
  if (o.bag) a += satchel(-22, -74, 24, -30, o.bag);
  if (o.holding) a += o.holding;
  for (const [x0, y0, x1, y1, b] of armsFor(pose, -60, 26, 0.85)) a += limb(x0, y0, x1, y1, b, body, L, body, 14, 6.5);
  // head spikes (behind the head)
  const k = Math.max(2, Math.min(7, o.spikes ?? 5));
  for (let i = 0; i < k; i++) {
    const ang = -90 + (i - (k - 1) / 2) * (k > 5 ? 22 : 28);
    const [bx, by] = polar(0, -112, 28, ang);
    const [ex, ey] = polar(0, -112, 52, ang);
    const [l1x, l1y] = polar(0, -112, 28, ang - 13);
    const [l2x, l2y] = polar(0, -112, 28, ang + 13);
    a += path(`M${n(l1x)} ${n(l1y)}Q${n((bx + ex) / 2 - 2)} ${n((by + ey) / 2)} ${n(ex)} ${n(ey)}Q${n((bx + ex) / 2 + 2)} ${n((by + ey) / 2)} ${n(l2x)} ${n(l2y)}Z`, spike, stroke(spl, 2.6));
  }
  // horns + ear fins
  a += path('M-20 -132Q-28 -152 -18 -158Q-16 -146 -10 -138Z', DRAGON.horn, stroke(DRAGON.hornLine, 2.6)) + path('M20 -132Q28 -152 18 -158Q16 -146 10 -138Z', DRAGON.horn, stroke(DRAGON.hornLine, 2.6));
  a += path('M-32 -116L-48 -126L-38 -106Z', wing, stroke(wl, 2.6)) + path('M32 -116L48 -126L38 -106Z', wing, stroke(wl, 2.6));
  // head with a round muzzle
  a += path('M-35 -110C-37 -134 -19 -146 0 -146C19 -146 37 -134 35 -110C33 -90 19 -82 0 -82C-19 -82 -33 -90 -35 -110Z', body, stroke(L, 4));
  a += ellipse(0, -97, 19, 12, lighten(body, 0.45));
  a += shine(-18, -132, 9, 5, -25, 0.5);
  a += face({ x: 0, y: -112, s: 0.92, mood: o.mood ?? 'happy', look: o.look, gap: 15 });
  a += circle(-5, -91, 1.6, L, { opacity: 0.5 }) + circle(5, -91, 1.6, L, { opacity: 0.5 });
  if (o.crown) a += path('M-12 -144L-12 -158L-6 -151L0 -162L6 -151L12 -158L12 -144Z', T.gold, stroke(T.goldDeep, 2.4)) + circle(0, -150, 2.4, T.brights[0]);
  if (o.flower) a += blossom(26, -138, 7, o.flower);
  // breath
  const br = o.breath ?? 'none';
  if (br === 'puff') a += circle(44, -98, 7, '#FFFFFF', stroke('#C9C2E6', 2)) + circle(56, -104, 9, '#FFFFFF', stroke('#C9C2E6', 2)) + circle(70, -100, 6, '#FFFFFF', stroke('#C9C2E6', 2));
  else if (br === 'hearts') a += heart(46, -102, 6, T.brights[0], stroke(darken(T.brights[0], 0.3), 1.6)) + heart(60, -114, 8, '#FF9DBB', stroke(darken('#FF9DBB', 0.3), 1.8)) + heart(74, -102, 5, T.brights[3], stroke(darken(T.brights[3], 0.3), 1.4));
  else if (br === 'sparkles') a += sparkle(48, -100, 7, '#FFE38A') + sparkle(64, -112, 10, '#FFF3C8') + sparkle(72, -96, 6, '#FFE38A');
  else if (br === 'flame') a += path('M36 -98C50 -110 66 -112 80 -104C70 -102 72 -96 82 -92C68 -86 50 -86 36 -98Z', '#FFC35C', stroke('#F2884A', 2.4)) + path('M42 -98C52 -104 62 -104 68 -100C62 -96 52 -94 42 -98Z', '#FFF1A8');
  const art = fly ? g(a, { transform: 'translate(0 56)' }) : a;
  return place(art, x, y, s, o.flip);
}

/* ------------------------------------------------------------------ ducklings */

export interface DucklingOpts {
  color?: string;
  mood?: Mood;
  /** true = faces left. */
  flip?: boolean;
  /** Swimming: no feet, water ripples at y (the water line). */
  swim?: boolean;
  /** Bow on the head (colour) or false. */
  bow?: string | false;
}

/** One duckling standing at (x, y) (feet) or swimming at the water line, facing right. ≈ 48 wide × 46 tall at s = 1. */
export function duckling(x: number, y: number, s: number, o: DucklingOpts = {}): string {
  const c = o.color ?? '#FFE58A';
  const L = darken(c, 0.4);
  let a = '';
  if (!o.swim) a += tshadow(0, 0, 18, 3.5, 0.18) + path('M-6 -6V0M5 -6V0', 'none', stroke(DUCK.feetLine, 2.6)) + path('M-11 0H-1M0 0H10', 'none', stroke(DUCK.feet, 3.4));
  const dy = o.swim ? 8 : 0;
  a += path(`M-20 ${-14 + dy}C-22 ${-26 + dy} -12 ${-30 + dy} -2 ${-28 + dy}C8 ${-28 + dy} 18 ${-22 + dy} 18 ${-12 + dy}C18 ${-4 + dy} 8 ${-2 + dy} -4 ${-2 + dy}C-14 ${-2 + dy} -20 ${-6 + dy} -20 ${-14 + dy}Z`, c, stroke(L, 2.6));
  a += path(`M-20 ${-16 + dy}L-28 ${-22 + dy}L-22 ${-10 + dy}Z`, c, stroke(L, 2.2));
  a += path(`M-8 ${-16 + dy}Q-2 ${-8 + dy} 6 ${-14 + dy}`, 'none', stroke(L, 2.2));
  a += circle(6, -34 + dy, 13, c, stroke(L, 2.6));
  a += path(`M4 ${-46 + dy}Q2 ${-54 + dy} 8 ${-52 + dy}`, 'none', stroke(L, 2.2));
  a += path(`M16 ${-32 + dy}Q26 ${-34 + dy} 26 ${-29 + dy}Q22 ${-25 + dy} 15 ${-27 + dy}Z`, DUCK.beak, stroke(DUCK.beakLine, 1.8));
  a += face({ x: 6, y: -36 + dy, s: 0.42, mood: o.mood ?? 'happy', gap: 10 });
  a += shine(-2, -40 + dy, 3, 2, -30, 0.6);
  if (o.bow) a += path(`M2 ${-46 + dy}L-6 ${-52 + dy}V${-40 + dy}ZM2 ${-46 + dy}L10 ${-52 + dy}V${-40 + dy}Z`, o.bow, stroke(darken(o.bow, 0.3), 1.6));
  if (o.swim) a += path('M-26 6Q-18 2 -10 6T6 6T22 6', 'none', { ...stroke('#FFFFFF', 3), opacity: 0.9 });
  return place(a, x, y, s, !!o.flip);
}

/** Scene points (body centres) of a line of ducklings led from (x, y), following behind (to the left; flip: right). */
export function ducklingPoints(x: number, y: number, count: number, o: { s?: number; gap?: number; flip?: boolean; swim?: boolean } = {}): Array<[number, number]> {
  const s = o.s ?? 1;
  const gap = (o.gap ?? 44) * s;
  const dir = o.flip ? 1 : -1;
  return range(count).map((i) => [x + dir * i * gap, y - (o.swim ? 18 : 24) * s + (i % 2 ? 2 * s : 0)]);
}

/** A line of `count` ducklings led from (x, y) (feet or water line), following behind. Colours cycle. */
export function ducklingLine(x: number, y: number, count: number, o: { s?: number; gap?: number; flip?: boolean; swim?: boolean; colors?: string[]; mood?: Mood } = {}): string {
  const s = o.s ?? 1;
  const gap = (o.gap ?? 44) * s;
  const dir = o.flip ? 1 : -1;
  return range(count)
    .map((i) => duckling(x + dir * i * gap, y + (i % 2 ? 2 * s : 0), s * (i === 0 ? 1.06 : 1), { flip: o.flip, swim: o.swim, color: o.colors ? o.colors[i % o.colors.length] : undefined, mood: o.mood }))
    .join('');
}

/* ------------------------------------------------------------------ pigeons */

export interface PigeonOpts {
  color?: string;
  /** Shimmery neck colour. */
  neck?: string;
  flip?: boolean;
  /** stand, peck (head down) or fly (wings up, no feet). */
  pose?: 'stand' | 'peck' | 'fly';
  mood?: Mood;
}

/** A round pastel pigeon standing at (x, y) (feet), facing right. ≈ 50 wide × 46 tall at s = 1. */
export function pigeon(x: number, y: number, s: number, o: PigeonOpts = {}): string {
  const c = o.color ?? '#CDC6EC';
  const L = darken(c, 0.4);
  const neck = o.neck ?? '#A7E3D6';
  const pose = o.pose ?? 'stand';
  let a = '';
  if (pose !== 'fly') a += tshadow(0, 0, 18, 3.4, 0.18) + path('M-4 -8V0M5 -8V0', 'none', stroke('#F28DA0', 2.6)) + path('M-8 0H0M2 0H10', 'none', stroke('#F28DA0', 2.4));
  const wingUp = (rot: number, k: number): string =>
    g(path('M0 0C-6 -14 -4 -30 6 -38C10 -32 14 -32 16 -36C20 -30 24 -30 26 -32C26 -18 18 -6 8 2Z', lighten(c, 0.25 * k), stroke(L, 2.4)) + path('M6 -30Q8 -16 6 -2M15 -30Q14 -16 8 0', 'none', { ...stroke(L, 1.6), opacity: 0.5 }), { transform: `translate(-4 -24) rotate(${rot}) scale(0.82)` });
  if (pose === 'fly') a += wingUp(-34, 0.4);
  // tail + body
  a += path('M-18 -16L-32 -12L-30 -6L-16 -8Z', darken(c, 0.12), stroke(L, 2.2));
  a += path('M-22 -14C-22 -26 -10 -32 2 -30C14 -28 20 -20 18 -12C16 -4 6 -2 -4 -2C-14 -2 -22 -6 -22 -14Z', c, stroke(L, 2.6));
  a += path('M-12 -16Q-4 -10 6 -14', 'none', stroke(L, 2)) + path('M-10 -22h10M-12 -18h8', 'none', { ...stroke(darken(c, 0.18), 2), opacity: 0.6 });
  if (pose === 'fly') a += wingUp(6, 1);
  // head (lowered when pecking)
  const head = path('M4 -28C2 -34 6 -40 12 -40C18 -40 22 -36 22 -30Z', neck, stroke(L, 2.2)) + circle(14, -40, 10, c, stroke(L, 2.4)) + path('M22 -40L30 -38L22 -35Z', '#F6B2C2', stroke('#D9849A', 1.6)) + face({ x: 14, y: -42, s: 0.34, mood: o.mood ?? 'happy', gap: 9 }) + shine(10, -45, 2.4, 1.6, -30, 0.6);
  a += pose === 'peck' ? g(head, { transform: 'translate(10 22) rotate(28 14 -40)' }) : head;
  return place(a, x, y, s, !!o.flip);
}

/** Scene points (body centres) of a pigeon flock around (x, y). Same options as pigeonFlock. */
export function pigeonPoints(x: number, y: number, count: number, o: { s?: number; spread?: number; seed?: number; fly?: boolean } = {}): Array<[number, number]> {
  const s = o.s ?? 1;
  const sp = (o.spread ?? 1) * s;
  const r = rng(o.seed ?? 3);
  return range(count).map((i) => {
    const col = i % 4;
    const row = Math.floor(i / 4);
    return [x + (col - 1.5) * 58 * sp + (r() - 0.5) * 10 * sp + (row % 2 ? 29 * sp : 0), y - 16 * s + row * 30 * sp * (o.fly ? -1.5 : 1) + (r() - 0.5) * 6 * sp];
  });
}

/** A little flock of `count` pigeons around (x, y) (feet line of the first row), some pecking. `fly` makes them flutter upward. */
export function pigeonFlock(x: number, y: number, count: number, o: { s?: number; spread?: number; seed?: number; fly?: boolean; colors?: string[] } = {}): string {
  const s = o.s ?? 1;
  return pigeonPoints(x, y, count, o)
    .map(([px, py], i) => pigeon(px, py + 16 * s, s, { flip: i % 3 === 1, pose: o.fly ? 'fly' : i % 3 === 2 ? 'peck' : 'stand', color: o.colors ? o.colors[i % o.colors.length] : undefined }))
    .join('');
}

/* ------------------------------------------------------------------ swans */

export interface SwanOpts {
  color?: string;
  flip?: boolean;
  mood?: Mood;
  /** Tiny gold crown. */
  crown?: boolean;
  /** Bow on the neck (colour) or false. */
  bow?: string | false;
}

/** A swan floating at the water line (x, y), facing right. ≈ 110 wide × 100 tall at s = 1. */
export function swan(x: number, y: number, s: number, o: SwanOpts = {}): string {
  const c = o.color ?? '#FFFFFF';
  const L = c.toUpperCase() === '#FFFFFF' ? '#A99CD4' : darken(c, 0.38);
  let a = path('M-52 4Q-30 0 -10 4T30 4T52 4', 'none', { ...stroke('#FFFFFF', 3), opacity: 0.85 });
  // body with raised wing feathers
  a += path('M-48 -14C-54 -30 -50 -44 -38 -40C-30 -54 -10 -50 -4 -40C8 -40 26 -34 34 -22C40 -10 30 2 10 2H-30C-44 2 -52 -2 -48 -14Z', c, stroke(L, 3));
  a += path('M-36 -36Q-26 -30 -24 -20M-22 -42Q-12 -34 -10 -24M-40 -22Q-24 -14 -6 -16', 'none', { ...stroke(L, 2), opacity: 0.55 });
  // S-neck + head
  a += path('M14 -12C26 -30 4 -48 14 -72C20 -86 40 -86 42 -72', 'none', stroke(L, 15)) + path('M14 -12C26 -30 4 -48 14 -72C20 -86 40 -86 42 -72', 'none', stroke(c, 9.5));
  a += circle(32, -76, 11, c, stroke(L, 2.6));
  a += path('M40 -80L54 -72L40 -68Z', '#FFB45C', stroke('#D9863A', 1.8)) + path('M39 -82Q43 -78 39 -72', 'none', stroke(P.ink, 3));
  a += face({ x: 30, y: -78, s: 0.36, mood: o.mood ?? 'calm', gap: 8 });
  if (o.bow) a += path('M16 -36L6 -42V-28ZM16 -36L26 -42V-28Z', o.bow, stroke(darken(o.bow, 0.3), 1.8)) + circle(16, -36, 3, lighten(o.bow, 0.2));
  if (o.crown) a += path('M24 -86L24 -96L28 -91L32 -98L36 -91L40 -96L40 -86Z', T.gold, stroke(T.goldDeep, 1.8));
  a += shine(-34, -32, 6, 3, -20, 0.5);
  return place(a, x, y, s, !!o.flip);
}

/** Scene points (body centres) of a group of swans led from (x, y). */
export function swanPoints(x: number, y: number, count: number, o: { s?: number; gap?: number; flip?: boolean } = {}): Array<[number, number]> {
  const s = o.s ?? 1;
  const gap = (o.gap ?? 120) * s;
  const dir = o.flip ? 1 : -1;
  return range(count).map((i) => [x + dir * i * gap - (o.flip ? -10 : 10) * s, y - 20 * s - (i % 2 ? 8 * s : 0)]);
}

/** A few swans in a row on the water from (x, y), each one a little further back. */
export function swanGroup(x: number, y: number, count: number, o: { s?: number; gap?: number; flip?: boolean; colors?: string[]; crown?: boolean } = {}): string {
  const s = o.s ?? 1;
  const gap = (o.gap ?? 120) * s;
  const dir = o.flip ? 1 : -1;
  return range(count)
    .map((i) => swan(x + dir * i * gap, y - (i % 2 ? 8 * s : 0), s * (i % 2 ? 0.92 : 1), { flip: o.flip, color: o.colors ? o.colors[i % o.colors.length] : undefined, crown: o.crown && i === 0 }))
    .join('');
}
