/**
 * Eiffel Tower — the local cast.
 *
 *  - Coco — a fluffy cream poodle pup who loves painting. Pastel pom-poms (topknot, long ears,
 *           ankle cuffs and tail; any colour), a big neck bow, and a paint palette and brush to
 *           hold. Optional painter's smock with paint splotches and a tiny hair bow.
 *  - Sparrows — small round park sparrows (a background crowd with a `count` option and a
 *           points helper for counting badges).
 *
 * The visiting cast (Waddles, Biscotti, Flora, Tock and Ember) comes from Castle Town: import
 * them from `../castle-town/characters.ts`.
 *
 * Every character is drawn around its ground point (0,0) in local units and placed with
 * `place()`. All faces come from the shared `face()`.
 */
import { circle, darken, ellipse, face, lighten, n, path, puff, range, rect, rng, shine, stroke } from '../../art/kit.ts';
import type { Mood } from '../../art/kit.ts';
import { E, palette, paintbrush, place, tshadow } from './props.ts';

type Pt = [number, number];
type Arm = [number, number, number, number, number];

/** A stroked limb from the shoulder to a round paw. */
function limb([x0, y0, x1, y1, bend]: Arm, fill: string, line: string, paw: string, w = 15, pr = 7): string {
  const d = `M${n(x0)} ${n(y0)}Q${n((x0 + x1) / 2 + bend)} ${n((y0 + y1) / 2)} ${n(x1)} ${n(y1)}`;
  return (
    path(d, 'none', stroke(line, w)) +
    path(d, 'none', stroke(fill, w - 6.5)) +
    circle(x1, y1, pr, paw, stroke(paw === fill ? line : darken(paw, 0.32), 3)) +
    circle(x1 - pr * 0.3, y1 - pr * 0.35, pr * 0.28, '#FFFFFF', {
      opacity: 0.6,
    })
  );
}

/** Ribbon bow centred on (x, y) with loop half-width r. */
export function ribbonBow(x: number, y: number, r: number, color: string): string {
  const ln = darken(color, 0.34);
  const loop = (k: number) => `M${n(x)} ${n(y)}L${n(x + k * r * 1.6)} ${n(y - r)}Q${n(x + k * r * 1.95)} ${n(y)} ${n(x + k * r * 1.6)} ${n(y + r)}Z`;
  const tails = `M${n(x - 2)} ${n(y + 2)}L${n(x - r * 0.8)} ${n(y + r * 1.7)}M${n(x + 2)} ${n(y + 2)}L${n(x + r * 0.8)} ${n(y + r * 1.7)}`;
  return (
    path(tails, 'none', stroke(ln, 5)) +
    path(tails, 'none', stroke(color, 2.6)) +
    path(loop(-1) + loop(1), color, stroke(ln, 2.6)) +
    path(`M${n(x - r * 1.2)} ${n(y - r * 0.4)}Q${n(x - r * 0.9)} ${n(y - r * 0.7)} ${n(x - r * 0.5)} ${n(y - r * 0.45)}`, 'none', { ...stroke('#FFFFFF', 2), opacity: 0.6 }) +
    circle(x, y, r * 0.48, lighten(color, 0.2), stroke(ln, 2.2))
  );
}

/* ------------------------------------------------------------------ Coco the poodle pup */

const POODLE = {
  fur: '#FFF6EE',
  line: '#C2A4BE',
  pom: '#FFB3D1',
  muzzle: '#FFFCF8',
  nose: '#7A5A70',
};

export type CocoPose = 'stand' | 'wave' | 'hold' | 'cheer' | 'paint';

export interface CocoOpts {
  s?: number;
  mood?: Mood;
  /** Pupils: -1 looks left, 1 looks right. */
  look?: number;
  flip?: boolean;
  /** stand, wave, hold (both paws in front), cheer, or paint (brush raised to the right, palette in the left paw). */
  pose?: CocoPose;
  /** Something held in front (local coords, over the body, under the paws). */
  holding?: string;
  shadow?: boolean;
  /** Body fur colour (cream by default). */
  fur?: string;
  /** Pom-pom colour: topknot, ears, ankle cuffs and tail tip. */
  poms?: string;
  /** Big neck bow colour, or false. */
  bow?: string | false;
  /** Tiny bow on the topknot (colour), or false. */
  hairBow?: string | false;
  /** Painter's smock colour, or false. */
  smock?: string | false;
  /** Paint splotches on the smock (colours). */
  splotches?: string[];
  /** Paint palette in the left paw: true, or the paint colours; false for none. */
  palette?: boolean | string[];
  /** Paintbrush in the right paw (tip colour), or false. */
  brush?: string | false;
}

function cocoArms(pose: CocoPose): [Arm, Arm] {
  switch (pose) {
    case 'wave':
      return [
        [-26, -66, -38, -36, -4],
        [26, -66, 58, -108, 12],
      ];
    case 'cheer':
      return [
        [-26, -66, -58, -108, -12],
        [26, -66, 58, -108, 12],
      ];
    case 'hold':
      return [
        [-26, -66, -14, -44, -8],
        [26, -66, 14, -44, 8],
      ];
    case 'paint':
      return [
        [-26, -66, -26, -40, -14],
        [26, -66, 64, -92, 6],
      ];
    default:
      return [
        [-26, -66, -36, -36, -4],
        [26, -66, 36, -36, 4],
      ];
  }
}

/**
 * Coco the poodle pup. Ground point between her pom-pom feet; ≈ 175 tall to the topknot and
 * ≈ 120 wide at s = 1 (wider with the brush raised).
 */
export function coco(x: number, y: number, o: CocoOpts = {}): string {
  const s = o.s ?? 1;
  const fur = o.fur ?? POODLE.fur;
  const L = o.fur ? darken(fur, 0.34) : POODLE.line;
  const pom = o.poms ?? POODLE.pom;
  const pl = darken(pom, 0.32);
  const pose = o.pose ?? 'stand';
  const arms = cocoArms(pose);
  let a = o.shadow === false ? '' : tshadow(0, 0, 44, 8, 0.2);
  // pom-pom tail
  a += path('M22 -26Q40 -30 44 -48', 'none', stroke(L, 8)) + path('M22 -26Q40 -30 44 -48', 'none', stroke(fur, 3.6));
  a += puff(
    [
      [44, -56, 11],
      [36, -52, 8],
      [52, -50, 8],
      [45, -64, 8],
    ],
    pom,
    pl,
    3,
  );
  // pom-pom feet
  for (const side of [-1, 1])
    a += puff(
      [
        [side * 16, -9, 11],
        [side * 16 - 8, -6, 7.5],
        [side * 16 + 8, -6, 7.5],
        [side * 16, -16, 8],
      ],
      pom,
      pl,
      3,
    );
  // fluffy body
  a += puff(
    [
      [0, -46, 28],
      [-18, -24, 14],
      [18, -24, 14],
      [-26, -46, 13],
      [26, -46, 13],
      [-17, -66, 13],
      [17, -66, 13],
      [0, -74, 14],
      [-6, -14, 13],
      [6, -14, 13],
    ],
    fur,
    L,
    3.6,
  );
  a += path('M-16 -40q4 -5 8 0M2 -30q4 -5 8 0M-10 -22q4 -5 8 0M8 -50q4 -5 8 0', 'none', { ...stroke(L, 2), opacity: 0.55 });
  a += shine(-20, -58, 4, 8, 10, 0.5);
  if (o.smock) {
    const sc = o.smock;
    const sl = darken(sc, 0.34);
    let hem = 'M-18 -72Q0 -78 18 -72L28 -18';
    for (let i = 0; i < 5; i++) hem += `Q${n(28 - 56 * ((i + 0.5) / 5))} ${-8 - (i % 2) * 3} ${n(28 - 56 * ((i + 1) / 5))} -18`;
    a += path(hem + 'Z', sc, stroke(sl, 3));
    const spl = o.splotches ?? [E.paints[0], E.paints[1], E.paints[2]];
    const spots: Pt[] = [
      [-10, -54],
      [10, -40],
      [-14, -30],
      [12, -24],
    ];
    spl.slice(0, 4).forEach((c, i) => (a += path(`M${spots[i][0] - 5} ${spots[i][1]}q2 -6 6 -4q5 -3 5 3q3 4 -2 6q-3 4 -6 1q-5 0 -3 -6Z`, c, stroke(darken(c, 0.25), 1.2))));
    a += rect(-8, -34, 16, 12, 3, lighten(sc, 0.3), stroke(sl, 2.2));
  }
  if (o.holding) a += o.holding;
  // palette (behind the left paw) and brush (gripped by the right paw)
  const [la, ra] = arms;
  const pal = o.palette === undefined ? pose === 'paint' : o.palette;
  if (pal) {
    const cols = Array.isArray(pal) ? pal : E.paints;
    if (pose === 'hold') a += palette(0, -50, 1.05, cols, -6);
    else a += palette(la[2] + 12, la[3] - 4, 0.95, cols, pose === 'cheer' ? -20 : -10);
  }
  const brush = o.brush === undefined ? (pose === 'paint' ? E.paints[2] : false) : o.brush;
  const brushArt = brush ? paintbrush(ra[2] - 4, ra[3] + 18, 0.9, brush, pose === 'paint' ? 34 : pose === 'stand' || pose === 'hold' ? 8 : 18) : '';
  if (pose === 'hold' && brush) a += paintbrush(-2, -28, 0.8, brush, 40);
  a += limb(la, fur, L, pom, 15, 7.5);
  if (pose !== 'hold') a += brushArt;
  a += limb(ra, fur, L, pom, 15, 7.5);
  // big neck bow
  if (o.bow !== false) a += ribbonBow(0, -80, 11, o.bow ?? '#8FC8FF');
  // ears (long fluffy pom-pom ears), head, topknot
  const ear = (k: number) =>
    puff(
      [
        [k * 34, -118, 11],
        [k * 38, -104, 12],
        [k * 37, -90, 12],
        [k * 40, -78, 10],
      ],
      pom,
      pl,
      3.2,
    );
  a += puff(
    [
      [0, -150, 15],
      [-13, -144, 11],
      [13, -144, 11],
      [-7, -159, 10],
      [8, -160, 10],
    ],
    pom,
    pl,
    3.2,
  );
  a += puff(
    [
      [0, -112, 30],
      [-20, -126, 14],
      [20, -126, 14],
      [0, -136, 14],
      [-24, -106, 13],
      [24, -106, 13],
    ],
    fur,
    L,
    3.6,
  );
  a += ellipse(0, -100, 17, 12, POODLE.muzzle);
  a += ear(-1) + ear(1);
  a += path('M-30 -122q3 -6 8 -3M28 -112q3 -6 8 -3M-34 -96q3 -6 8 -3M30 -84q3 -6 8 -3', 'none', { ...stroke(pl, 1.8), opacity: 0.6 });
  a += shine(-12, -132, 7, 4, -25, 0.55) + shine(-8, -156, 4, 2.4, -25, 0.6);
  a += face({
    x: 0,
    y: -114,
    s: 0.86,
    mood: o.mood ?? 'happy',
    look: o.look,
    gap: 13,
  });
  a += ellipse(0, -104.5, 5, 3.6, POODLE.nose) + circle(-1.6, -105.6, 1.2, '#FFFFFF');
  if (o.hairBow) a += ribbonBow(14, -160, 6.5, o.hairBow);
  return place(a, x, y, s, o.flip);
}

/* ------------------------------------------------------------------ sparrows */

export interface SparrowOpts {
  color?: string;
  /** Cap colour on the head. */
  cap?: string;
  flip?: boolean;
  /** stand, peck (head down) or hop (both feet up, little motion marks). */
  pose?: 'stand' | 'peck' | 'hop';
  mood?: Mood;
}

/** A round park sparrow standing at (x, y) (feet), facing right. ≈ 44 wide × 38 tall at s = 1. */
export function sparrow(x: number, y: number, s: number, o: SparrowOpts = {}): string {
  const c = o.color ?? '#E9C4A2';
  const L = darken(c, 0.42);
  const cap = o.cap ?? '#C89C7C';
  const pose = o.pose ?? 'stand';
  const lift = pose === 'hop' ? -8 : 0;
  let a = tshadow(0, 0, 15, 3, 0.18);
  if (pose === 'hop')
    a += path('M-20 -4q-4 -4 -2 -9M-12 -2q-3 -4 -1 -8', 'none', {
      ...stroke('#FFFFFF', 2),
      opacity: 0.85,
    });
  a += path(`M-4 ${-6 + lift}V${lift}M4 ${-6 + lift}V${lift}`, 'none', stroke('#E58A7A', 2.4)) + path(`M-7 ${lift}H-1M1 ${lift}H7`, 'none', stroke('#E58A7A', 2.2));
  let b = '';
  b += path('M-16 -14L-27 -20L-26 -12L-16 -8Z', darken(c, 0.12), stroke(L, 2));
  b += path('M-18 -14C-18 -26 -8 -30 2 -29C12 -28 18 -20 16 -12C14 -4 6 -2 -2 -2C-12 -2 -18 -6 -18 -14Z', c, stroke(L, 2.4));
  b += path('M-8 -10Q2 -4 12 -10Q8 -3 -2 -3Q-8 -4 -8 -10Z', '#FFF4E6');
  b +=
    path('M-13 -18Q-6 -12 2 -15', 'none', stroke(L, 1.8)) +
    path('M-12 -22h8M-14 -18h6', 'none', {
      ...stroke(darken(c, 0.2), 1.6),
      opacity: 0.6,
    });
  const head =
    circle(10, -32, 10, c, stroke(L, 2.2)) +
    path('M2 -36Q8 -44 18 -38Q12 -42 4 -40Z', cap, stroke(L, 1.6)) +
    path('M19 -34L25 -31L19 -28Z', '#B59A86', stroke('#8A6E62', 1.4)) +
    face({ x: 11, y: -33, s: 0.32, mood: o.mood ?? 'happy', gap: 9 }) +
    shine(6, -37, 2.4, 1.4, -30, 0.6);
  b += pose === 'peck' ? place(head, -11, 4, 1, false, 40) : head;
  a += lift ? place(b, 0, lift) : b;
  return place(a, x, y, s, !!o.flip);
}

/** Scene points (body centres) of a row of sparrows hopping along from (x, y), for counting badges. */
export function sparrowPoints(x: number, y: number, count: number, o: { s?: number; gap?: number; seed?: number } = {}): Pt[] {
  const s = o.s ?? 1;
  const gap = (o.gap ?? 46) * s;
  const r = rng(o.seed ?? 4);
  return range(count).map((i) => [x + i * gap + (r() - 0.5) * 8 * s, y - 18 * s + (i % 2 ? 6 * s : 0)] as Pt);
}

/** A little row of `count` sparrows from (x, y) (feet of the first), some pecking or hopping. */
export function sparrowFlock(x: number, y: number, count: number, o: { s?: number; gap?: number; seed?: number; colors?: string[] } = {}): string {
  const s = o.s ?? 1;
  return sparrowPoints(x, y, count, o)
    .map(([px, py], i) =>
      sparrow(px, py + 18 * s, s, {
        flip: i % 3 === 1,
        pose: i % 3 === 2 ? 'peck' : i % 4 === 3 ? 'hop' : 'stand',
        color: o.colors ? o.colors[i % o.colors.length] : undefined,
      }),
    )
    .join('');
}
