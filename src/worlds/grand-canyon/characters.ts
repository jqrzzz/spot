/**
 * Grand Canyon — the local cast.
 *
 *  - Ringo — a ringtail: a small, cat-like canyon climber with huge eyes in white "spectacles",
 *            big round ears and a very long, bushy black-and-white ringed tail. Options for the
 *            number of tail rings, a bandana and a held item (binoculars, map, canteen, pinecone,
 *            watermelon) plus the house options. Extra natural pose: 'sit'.
 * Plus the canyon's creatures, each with a `count`-friendly points helper where it makes sense:
 *  - condors soaring on huge fingered wings (`condor`, `condorFlock`, `condorPoints`);
 *  - pack mules with long ears, saddlebags and an optional straw sun hat or rider (`mule`, `mulePoint`);
 *  - an Abert's squirrel with tufted ears, a canyon tree frog and a jumping trout.
 *
 * The visiting cast (Bramble, Dusty, Juno, Hoot, Sage) comes from `../sunset-canyon/characters.ts`.
 * Everything is drawn around a local anchor and placed with `place()`; faces use the shared `face()`.
 */
import { P, circle, darken, ellipse, face, g, lighten, n, path, polar, puff, range, rect, rng, shine, stroke } from '../../art/kit.ts';
import type { Mood } from '../../art/kit.ts';
import { bandanaArt } from '../sunset-canyon/props.ts';
import { G, binoculars, canteen, dshadow, melonSlice, pinecone, place, trailMap } from './props.ts';

type Pt = [number, number];

/* ------------------------------------------------------------------ shared bits */

/** A stroked limb from the shoulder to a round paw. */
function limb(x0: number, y0: number, x1: number, y1: number, bend: number, fill: string, line: string, hand: string, w = 15, hr = 6.5): string {
  const d = `M${n(x0)} ${n(y0)}Q${n((x0 + x1) / 2 + bend)} ${n((y0 + y1) / 2)} ${n(x1)} ${n(y1)}`;
  return path(d, 'none', stroke(line, w)) + path(d, 'none', stroke(fill, w - 7)) + circle(x1, y1, hr, hand, stroke(line, 3));
}

type Cubic = [Pt, Pt, Pt, Pt];

function cubicAt([p0, p1, p2, p3]: Cubic, t: number): Pt {
  const u = 1 - t;
  return [u * u * u * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t * t * t * p3[0], u * u * u * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t * t * t * p3[1]];
}

/** Fine samples along a chain of cubic segments with running arc length. */
function sampleChain(chain: Cubic[], per = 24): Array<{ p: Pt; s: number }> {
  const out: Array<{ p: Pt; s: number }> = [];
  let len = 0;
  let prev: Pt | null = null;
  for (const c of chain)
    for (let i = prev ? 1 : 0; i <= per; i++) {
      const p = cubicAt(c, i / per);
      if (prev) len += Math.hypot(p[0] - prev[0], p[1] - prev[1]);
      out.push({ p, s: len });
      prev = p;
    }
  return out;
}

function pointAtLength(samples: Array<{ p: Pt; s: number }>, s: number): Pt {
  for (let i = 1; i < samples.length; i++) {
    if (samples[i].s >= s) {
      const a = samples[i - 1];
      const b = samples[i];
      const t = (s - a.s) / (b.s - a.s || 1);
      return [a.p[0] + (b.p[0] - a.p[0]) * t, a.p[1] + (b.p[1] - a.p[1]) * t];
    }
  }
  return samples[samples.length - 1].p;
}

const chainD = (chain: Cubic[]): string =>
  `M${n(chain[0][0][0])} ${n(chain[0][0][1])}` + chain.map(([, a, b, c]) => `C${n(a[0])} ${n(a[1])} ${n(b[0])} ${n(b[1])} ${n(c[0])} ${n(c[1])}`).join('');

/* ------------------------------------------------------------------ Ringo the ringtail */

const RING = { fur: '#DDC7B2', cream: '#FFF6EA', patch: '#BFA796', ring: '#6F5C7C', ear: '#FFC4C8', nose: '#5E4A6A', paw: '#C2AA98' };

export type RingoPose = 'stand' | 'wave' | 'hold' | 'cheer' | 'sit';
export type RingoItem = 'binoculars' | 'map' | 'canteen' | 'pinecone' | 'melon';

export interface RingoOpts {
  s?: number;
  mood?: Mood;
  /** Pupils: -1 looks left, 1 looks right. */
  look?: number;
  flip?: boolean;
  /** 'sit' = sitting on his haunches, tail curled up beside him (arms set by `sitArms`). */
  pose?: RingoPose;
  /** Arms while sitting: 'rest' (on the knees, default), 'wave', 'cheer' or 'hold'. */
  sitArms?: 'rest' | 'wave' | 'cheer' | 'hold';
  /** Number of dark rings on the tail (the tip is always dark). Default 6. */
  rings?: number;
  ringColor?: string;
  fur?: string;
  /** Neck bandana colour, or none. */
  bandana?: string | false;
  bandanaDots?: boolean;
  /** Something to hold: in both paws for 'hold', in the lower paw for 'stand'/'wave', held up high for 'cheer'. */
  item?: RingoItem | false;
  itemColor?: string;
  /** Extra markup held in front (local coords, drawn over the body, under the arms). */
  holding?: string;
  shadow?: boolean;
}

/** The tail as cubic segments (local coords) for a pose. */
function ringoTail(sit: boolean): Cubic[] {
  if (sit)
    return [
      [
        [-14, -8],
        [-46, -4],
        [-74, -24],
        [-72, -62],
      ],
      [
        [-72, -62],
        [-70, -98],
        [-46, -114],
        [-40, -142],
      ],
    ];
  return [
    [
      [-14, -26],
      [-50, -22],
      [-82, -44],
      [-80, -84],
    ],
    [
      [-80, -84],
      [-78, -122],
      [-52, -134],
      [-46, -164],
    ],
  ];
}

const TAIL_W = 22;

/** Arc-length layout of the dark rings: start offset, ring length, period. */
function ringLayout(len: number, rings: number): { s0: number; d: number; p: number } {
  const k = Math.max(1, rings);
  const s0 = len * 0.12;
  const f = 0.5;
  const p = (len - s0) / (k - 1 + f);
  return { s0, d: p * f, p };
}

/** Scene centres of Ringo's dark tail rings (for counting badges); same options as `ringo()`. */
export function ringoRingPoints(x: number, y: number, o: Pick<RingoOpts, 's' | 'flip' | 'pose' | 'rings'> = {}): Pt[] {
  const s = o.s ?? 1;
  const samples = sampleChain(ringoTail(o.pose === 'sit'));
  const len = samples[samples.length - 1].s;
  const k = Math.max(1, o.rings ?? 6);
  const { s0, d, p } = ringLayout(len, k);
  return range(k).map((i) => {
    const [lx, ly] = pointAtLength(samples, Math.min(len - 2, s0 + i * p + d / 2));
    return [n(x + (o.flip ? -lx : lx) * s), n(y + ly * s)] as Pt;
  });
}

/** Ringo the ringtail (≈ 165 tall at s = 1 with his ears; the tail tip reaches about as high). Ground point between his paws. */
export function ringo(x: number, y: number, o: RingoOpts = {}): string {
  const s = o.s ?? 1;
  const fur = o.fur ?? RING.fur;
  const L = darken(fur, 0.45);
  const ringC = o.ringColor ?? RING.ring;
  const pose = o.pose ?? 'stand';
  const sit = pose === 'sit';
  const dy = sit ? 14 : 0;
  let a = o.shadow === false ? '' : dshadow(0, 0, sit ? 58 : 46, 9, 0.22);

  // the long ringed tail (behind everything)
  const chain = ringoTail(sit);
  const td = chainD(chain);
  const samples = sampleChain(chain);
  const len = samples[samples.length - 1].s;
  const rings = Math.max(1, Math.min(12, o.rings ?? 6));
  const { s0, d, p } = ringLayout(len, rings);
  const dash = [0, s0, ...range(rings).flatMap((i) => (i < rings - 1 ? [d, p - d] : [d + 4, 999]))].map((v) => n(v)).join(' ');
  const tip = samples[samples.length - 1].p;
  a += path(td, 'none', stroke(L, TAIL_W + 7));
  a += path(td, 'none', stroke(RING.cream, TAIL_W));
  a += path(td, 'none', { stroke: ringC, 'stroke-width': TAIL_W, 'stroke-dasharray': dash, 'stroke-linecap': 'butt', fill: 'none' });
  a += circle(tip[0], tip[1], TAIL_W / 2, ringC);
  a += path(td, 'none', { ...stroke('#FFFFFF', 3), opacity: 0.3, transform: 'translate(-4 -3)' });

  // legs
  if (!sit) {
    for (const lx of [-20, 6]) a += rect(lx, -28, 14, 28, 7, fur, stroke(L, 3.5));
    a += ellipse(-14, -3, 11, 5.5, RING.paw, stroke(L, 3)) + ellipse(14, -3, 11, 5.5, RING.paw, stroke(L, 3));
  } else {
    a += ellipse(-24, -18, 18, 16, fur, stroke(L, 3.5)) + ellipse(24, -18, 18, 16, fur, stroke(L, 3.5));
    a += ellipse(-30, -4, 11, 5.5, RING.paw, stroke(L, 3)) + ellipse(30, -4, 11, 5.5, RING.paw, stroke(L, 3));
  }
  // body
  a += path(`M-25 ${-14 + dy}C-33 ${-44 + dy} -24 ${-78 + dy} 0 ${-80 + dy}C24 ${-78 + dy} 33 ${-44 + dy} 25 ${-14 + dy}Q0 ${-4 + dy} -25 ${-14 + dy}Z`, fur, stroke(L, 4));
  a += ellipse(0, -42 + dy, 14, 21, RING.cream);
  a += shine(-17, -64 + dy, 6, 4, -30, 0.45);
  if (o.bandana) a += bandanaArt(0, -80 + dy, 22, o.bandana, { dots: o.bandanaDots !== false });

  // arms + held things
  const sy = -64 + dy;
  const sx = 20;
  const armPose = sit ? (o.sitArms ?? 'rest') : pose;
  const arms: Array<[number, number, number, number, number]> =
    armPose === 'rest'
      ? [
          [-sx, sy, -18, -14, -6],
          [sx, sy, 18, -14, 6],
        ]
      : armPose === 'wave'
        ? [
            [-sx, sy, -sx - 11, sy + 26, -4],
            [sx, sy, sx + 32, sy - 40, 12],
          ]
        : armPose === 'cheer'
          ? [
              [-sx, sy, -sx - 32, sy - 40, -12],
              [sx, sy, sx + 32, sy - 40, 12],
            ]
          : armPose === 'hold'
            ? [
                [-sx, sy, -11, sy + 20, -8],
                [sx, sy, 11, sy + 20, 8],
              ]
            : [
                [-sx, sy, -sx - 11, sy + 26, -4],
                [sx, sy, sx + 11, sy + 26, 4],
              ];
  const item = o.item ? itemArt(o.item, o.itemColor) : '';
  if (o.holding) a += o.holding;
  if (item && armPose === 'hold') a += g(item, { transform: `translate(0 ${n(sy + 18)})` });
  for (const [x0, y0, x1, y1, b] of arms) a += limb(x0, y0, x1, y1, b, fur, L, RING.paw, 14, 6);
  if (item && (armPose === 'stand' || armPose === 'wave')) a += g(item, { transform: `translate(${n(-sx - 11)} ${n(sy + 30)}) scale(0.8)` });
  if (item && armPose === 'cheer') a += g(item, { transform: `translate(${n(sx + 32)} ${n(sy - 50)}) scale(0.9)` });

  // ears behind the head
  const hy = dy;
  for (const sx2 of [-1, 1]) {
    a += ellipse(sx2 * 27, -142 + hy, 13, 17, fur, { ...stroke(L, 3.5), transform: `rotate(${sx2 * 24} ${sx2 * 27} ${-142 + hy})` });
    a += ellipse(sx2 * 27, -140 + hy, 7, 10, RING.ear, { transform: `rotate(${sx2 * 24} ${sx2 * 27} ${-140 + hy})` });
    a += path(`M${sx2 * 18} ${-154 + hy}Q${sx2 * 28} ${-162 + hy} ${sx2 * 36} ${-150 + hy}`, 'none', { ...stroke('#FFFFFF', 2.6), opacity: 0.6 });
  }
  // head: round crown, soft pointed chin
  a += path(`M-35 ${-108 + hy}C-38 ${-132 + hy} -20 ${-146 + hy} 0 ${-146 + hy}C20 ${-146 + hy} 38 ${-132 + hy} 35 ${-108 + hy}C32 ${-92 + hy} 16 ${-81 + hy} 0 ${-78 + hy}C-16 ${-81 + hy} -32 ${-92 + hy} -35 ${-108 + hy}Z`, fur, stroke(L, 4));
  a += path(`M-22 ${-94 + hy}Q-10 ${-101 + hy} 0 ${-100 + hy}Q10 ${-101 + hy} 22 ${-94 + hy}Q12 ${-82 + hy} 0 ${-80 + hy}Q-12 ${-82 + hy} -22 ${-94 + hy}Z`, RING.cream);
  a += shine(-17, -132 + hy, 8, 4.5, -25, 0.45);
  // the huge eyes in white "spectacles" with a soft darker surround
  for (const sx2 of [-1, 1]) a += ellipse(sx2 * 15, -113 + hy, 14.5, 15, RING.patch) + ellipse(sx2 * 15, -113 + hy, 11.5, 12, '#FFFFFF');
  a += path(`M0 ${-140 + hy}V${-124 + hy}`, 'none', { ...stroke(RING.patch, 6), opacity: 0.8 });
  a += face({ x: 0, y: -113 + hy, s: 1.08, mood: o.mood ?? 'happy', look: o.look, gap: 14, blush: '#FFB0BC' });
  a += ellipse(0, -102 + hy, 4.8, 3.4, RING.nose) + circle(-1.6, -103 + hy, 1.1, '#FFFFFF', { opacity: 0.8 });
  a += path(`M-14 ${-97 + hy}h-10M-14 ${-93 + hy}l-9 3M14 ${-97 + hy}h10M14 ${-93 + hy}l9 3`, 'none', { ...stroke(L, 1.4), opacity: 0.45 });
  return place(a, x, y, s, o.flip);
}

/** Held item art, centred on (0, 0). */
function itemArt(item: RingoItem, color?: string): string {
  switch (item) {
    case 'binoculars':
      return binoculars(0, 0, 0.9, color ?? '#8C7FB8');
    case 'map':
      return trailMap(0, 0, 0.66, { color: color ?? '#FFF6DE' });
    case 'canteen':
      return canteen(0, 4, 0.7, color ?? '#7FC8FF');
    case 'pinecone':
      return pinecone(0, 14, 1.5);
    case 'melon':
      return melonSlice(0, 10, 1.15);
  }
}

/* ------------------------------------------------------------------ condors */

const CONDOR = { wing: '#7E749A', body: '#8A7FA4', ruff: '#5E5578', head: '#FFB8A2', beak: '#FFF0D8', patch: '#FFFFFF' };

/** A soaring condor centred on its body, heading right (flip: left). ≈ 250 wide wingtip to wingtip at s = 1. */
export function condor(x: number, y: number, s: number, o: { flip?: boolean; color?: string; head?: string; mood?: Mood; tag?: string | false; tilt?: number } = {}): string {
  const c = o.color ?? CONDOR.wing;
  const L = darken(c, 0.42);
  const head = o.head ?? CONDOR.head;
  const wing = (side: 1 | -1, lift: number) => {
    const k = side;
    const tipY = -30 - lift;
    let d = `M${8 * k} -8C${40 * k} ${-26 - lift * 0.5} ${86 * k} ${tipY - 4} ${120 * k} ${tipY}`;
    // fingered primaries at the tip
    const fingers: Array<[number, number]> = [
      [130, tipY + 2],
      [118, tipY + 8],
      [128, tipY + 12],
      [114, tipY + 16],
      [122, tipY + 22],
      [106, tipY + 22],
    ];
    for (const [fx, fy] of fingers) d += `L${fx * k} ${fy}`;
    d += `C${80 * k} ${-2 - lift * 0.3} ${40 * k} 10 ${8 * k} 8Z`;
    let w = path(d, c, stroke(L, 3));
    w += path(`M${18 * k} 2Q${56 * k} ${-6 - lift * 0.4} ${94 * k} ${-12 - lift * 0.8}Q${58 * k} ${4 - lift * 0.3} ${20 * k} 8Z`, CONDOR.patch, { opacity: 0.95 });
    w += path(`M${28 * k} -12Q${70 * k} ${-24 - lift * 0.6} ${104 * k} ${tipY - 2}`, 'none', { ...stroke('#FFFFFF', 2.6), opacity: 0.35 });
    w += path(`M${116 * k} ${tipY + 6}l${6 * k} 2M${112 * k} ${tipY + 14}l${8 * k} 2`, 'none', { ...stroke(L, 1.8), opacity: 0.6 });
    return w;
  };
  let a = wing(-1, 4);
  a += path('M-14 2L-36 6L-32 16L-12 10Z', darken(c, 0.08), stroke(L, 2.6));
  a += ellipse(0, 2, 22, 12, o.color ? lighten(c, 0.1) : CONDOR.body, stroke(L, 3));
  a += wing(1, 0);
  if (o.tag) a += rect(34, -6, 12, 9, 2.5, o.tag, stroke(darken(o.tag, 0.35), 1.8));
  a += puff([[16, -2, 8], [22, -8, 8], [12, -8, 6]], CONDOR.ruff, darken(CONDOR.ruff, 0.3), 2.4);
  a += circle(30, -12, 9.5, head, stroke(darken(head, 0.38), 2.6));
  a += path('M38 -14Q46 -14 46 -8Q44 -4 40 -6L38 -8Z', CONDOR.beak, stroke(darken('#E8C9A0', 0.3), 1.8));
  a += face({ x: 30, y: -14, s: 0.32, mood: o.mood ?? 'happy', gap: 12, blush: '#FF9D8F' });
  return place(a, x, y, s, !!o.flip, o.tilt ?? 0);
}

/** Scene centres of the condors in condorFlock(). */
export function condorPoints(x: number, y: number, o: { count?: number; s?: number; spread?: number; seed?: number } = {}): Pt[] {
  const sp = (o.spread ?? 1) * (o.s ?? 1);
  const r = rng(o.seed ?? 3);
  return range(Math.max(0, o.count ?? 3)).map((i) => {
    const [px, py] = polar(0, 0, 150 * sp * (0.6 + r() * 0.4), i * 137 + r() * 30);
    return [n(x + px * 1.4), n(y + py * 0.5)] as Pt;
  });
}

/** A loose ring of `count` condors circling around (x, y). */
export function condorFlock(x: number, y: number, o: { count?: number; s?: number; spread?: number; seed?: number } = {}): string {
  return condorPoints(x, y, o)
    .map(([px, py], i) => condor(px, py, (o.s ?? 1) * (1 - (i % 3) * 0.08), { flip: i % 2 === 1, tilt: i % 2 ? 6 : -6 }))
    .join('');
}

/* ------------------------------------------------------------------ pack mules */

const MULE = { coat: '#CFB29D', mane: '#8E7182', muzzle: '#F4E2D6', hoof: '#7D5E74', ear: '#FFC2C0' };

export interface MuleOpts {
  s?: number;
  flip?: boolean;
  mood?: Mood;
  look?: number;
  coat?: string;
  /** Saddlebag colour, or false for no pack. */
  bags?: string | false;
  /** Bedroll / duffel colour on top of the pack, or false. */
  load?: string | false;
  /** Halter colour. */
  halter?: string;
  /** Straw sun hat between the ears (band colour), or false. */
  hat?: string | false;
  /** Markup drawn on top of the pack (mule-local coords; the pack top is around (−6, −132)). */
  rider?: string;
  /** Walking step: which legs swing forward. */
  step?: 0 | 1;
  shadow?: boolean;
}

/** Seat point (mule-local) on top of the pack, for a rider's ground point. */
export const MULE_SEAT: Pt = [-8, -124];

/** A pack mule walking right (flip: left), ground point under its middle. ≈ 210 wide × 200 tall (ears) at s = 1. */
export function mule(x: number, y: number, o: MuleOpts = {}): string {
  const s = o.s ?? 1;
  const c = o.coat ?? MULE.coat;
  const L = darken(c, 0.42);
  const far = darken(c, 0.14);
  const step = o.step ?? 0;
  let a = o.shadow === false ? '' : dshadow(0, 0, 86, 10, 0.2);
  // legs: far pair first, then near pair
  const legs = (xs: number[], fill: string) =>
    xs
      .map((lx, i) => {
        const swing = (i + step) % 2 ? 6 : -6;
        return path(`M${lx} -66L${lx + swing} -8`, 'none', stroke(L, 17)) + path(`M${lx} -66L${lx + swing} -8`, 'none', stroke(fill, 10)) + rect(lx + swing - 8, -12, 16, 12, 4, MULE.hoof, stroke(darken(MULE.hoof, 0.3), 2.4));
      })
      .join('');
  a += legs([-40, 50], far);
  // tail
  a += path('M-66 -98Q-80 -80 -76 -56', 'none', stroke(L, 8)) + path('M-66 -98Q-80 -80 -76 -56', 'none', stroke(c, 4));
  a += path('M-82 -60Q-78 -40 -72 -36Q-68 -46 -70 -60Z', MULE.mane, stroke(darken(MULE.mane, 0.3), 2.4));
  // body barrel + belly
  a += path('M-70 -92C-74 -122 -40 -128 0 -126C40 -128 72 -118 70 -90C68 -64 40 -56 0 -58C-40 -56 -66 -64 -70 -92Z', c, stroke(L, 4));
  a += path('M-44 -66Q0 -54 44 -66', 'none', { ...stroke(lighten(c, 0.35), 8), opacity: 0.8 });
  a += shine(-46, -110, 10, 5, -12, 0.45);
  a += legs([-56, 34], c);
  // pack: blanket, saddlebags, load
  if (o.bags) {
    const bag = o.bags;
    const bl = darken(bag, 0.36);
    a += path('M-40 -128Q-8 -138 30 -128L34 -98Q-6 -92 -44 -98Z', '#FFF1DE', stroke('#C9A98C', 3));
    a += path('M-40 -112Q-6 -118 32 -112', 'none', { ...stroke(G.brights[0], 4), opacity: 0.8, 'stroke-dasharray': '6 5' });
    a += rect(-36, -118, 60, 50, 14, bag, stroke(bl, 3.5));
    a += path('M-36 -100Q-6 -92 24 -100V-112Q-6 -104 -36 -112Z', darken(bag, 0.12), stroke(bl, 2.6));
    a += rect(-10, -104, 10, 12, 3, G.gold, stroke(G.goldDeep, 1.8)) + path('M-26 -80H14', 'none', { ...stroke('#FFFFFF', 2.6), opacity: 0.4 });
    a += shine(-26, -88, 4, 7, 10, 0.4);
    if (o.load) {
      const ld = o.load;
      a += rect(-38, -146, 72, 22, 11, ld, stroke(darken(ld, 0.36), 3)) + path('M-20 -146V-124M16 -146V-124', 'none', stroke(darken(ld, 0.2), 3.5));
      a += path('M-30 -140H26', 'none', { ...stroke('#FFFFFF', 2.4), opacity: 0.45 });
    }
  }
  if (o.rider) a += o.rider;
  // neck + mane
  a += path('M40 -118C52 -140 70 -158 84 -160L100 -140C88 -126 74 -106 66 -86Z', c, stroke(L, 4));
  let mane = '';
  for (let i = 0; i < 6; i++) {
    const t = i / 5;
    const mx = 46 + t * 36;
    const my = -128 - t * 30;
    mane += `M${n(mx)} ${n(my)}l${n(-4)} ${n(-10)}`;
  }
  a += path(mane, 'none', stroke(darken(MULE.mane, 0.3), 9)) + path(mane, 'none', stroke(MULE.mane, 5));
  // long ears (behind the head)
  for (const [ex, tx, ty] of [
    [78, 62, -214],
    [100, 108, -216],
  ] as const) {
    a += path(`M${ex - 9} -160Q${tx - 12} ${ty + 30} ${tx} ${ty}Q${tx + 12} ${ty + 30} ${ex + 9} -158Z`, c, stroke(L, 3.5));
    a += path(`M${ex - 4} -164Q${tx - 5} ${ty + 34} ${tx} ${ty + 14}Q${tx + 6} ${ty + 34} ${ex + 4} -164Z`, MULE.ear);
  }
  // head turned towards us, muzzle at the bottom
  a += path('M66 -146C64 -170 80 -180 92 -180C106 -180 120 -170 118 -146C117 -128 116 -112 112 -104C106 -94 80 -94 72 -104C68 -112 67 -128 66 -146Z', c, stroke(L, 4));
  a += ellipse(92, -110, 22, 15, MULE.muzzle, stroke(darken(MULE.muzzle, 0.3), 2.4));
  a += ellipse(84, -106, 2.6, 3.4, darken(MULE.muzzle, 0.45)) + ellipse(100, -106, 2.6, 3.4, darken(MULE.muzzle, 0.45));
  a += shine(78, -168, 6, 3.5, -25, 0.45);
  a += path('M80 -176Q92 -184 104 -176', 'none', stroke(darken(MULE.mane, 0.2), 6)) + path('M80 -176Q92 -184 104 -176', 'none', stroke(MULE.mane, 3));
  a += face({ x: 92, y: -132, s: 0.62, mood: o.mood ?? 'happy', look: o.look, gap: 13, blush: '#FFA8A8' });
  // halter
  const hc = o.halter ?? G.brights[2];
  a += path('M70 -114Q92 -104 114 -114M68 -140Q72 -128 72 -116M116 -140Q112 -128 112 -116', 'none', stroke(darken(hc, 0.3), 6)) + path('M70 -114Q92 -104 114 -114M68 -140Q72 -128 72 -116M116 -140Q112 -128 112 -116', 'none', stroke(hc, 3));
  a += circle(112, -116, 3.4, G.gold, stroke(G.goldDeep, 1.4));
  if (o.hat) {
    const straw = '#FFE3A0';
    const sl = darken(straw, 0.4);
    a += ellipse(92, -180, 34, 8, straw, stroke(sl, 3));
    a += path('M76 -182C76 -200 108 -200 108 -182Z', straw, stroke(sl, 3));
    a += path('M76 -186Q92 -180 108 -186', 'none', stroke(o.hat, 5));
    a += circle(104, -188, 5, G.brights[0], stroke(darken(G.brights[0], 0.3), 1.6)) + circle(104, -188, 2, G.gold);
    a += path('M80 -194Q86 -198 94 -198', 'none', { ...stroke('#FFFFFF', 2.4), opacity: 0.6 });
  }
  return place(a, x, y, s, !!o.flip);
}

/** Scene centre of a mule's body (for counting badges). */
export function mulePoint(x: number, y: number, s = 1, flip = false): Pt {
  return [n(x + (flip ? 10 : -10) * s), n(y - 96 * s)];
}

/* ------------------------------------------------------------------ small critters */

/** Abert's squirrel sitting up, front view, with tufted ears and a bushy tail; ground point under it. ≈ 80 tall at s = 1. */
export function squirrel(x: number, y: number, s: number, o: { color?: string; mood?: Mood; flip?: boolean; holding?: 'cone' | 'none' } = {}): string {
  const c = o.color ?? '#BDB5D6';
  const L = darken(c, 0.42);
  let a = dshadow(0, 0, 26, 5, 0.2);
  // bushy tail curling up behind
  a += path('M-6 -10C-34 -14 -40 -44 -30 -64C-22 -80 -4 -82 4 -72C-10 -70 -16 -56 -12 -42C-8 -30 -4 -22 -6 -10Z', c, stroke(L, 3));
  a += path('M-28 -60C-22 -72 -10 -76 -2 -72', 'none', { ...stroke('#FFFFFF', 4), opacity: 0.7 });
  // body + belly + feet
  a += path('M-14 -4C-20 -24 -14 -42 0 -44C14 -42 20 -24 14 -4Q0 2 -14 -4Z', c, stroke(L, 3));
  a += ellipse(0, -20, 8, 13, '#FFFFFF');
  a += ellipse(-9, -2, 7, 3.5, c, stroke(L, 2.4)) + ellipse(9, -2, 7, 3.5, c, stroke(L, 2.4));
  if (o.holding !== 'none') a += pinecone(0, -18, 0.62);
  a += circle(-7, -28, 4, c, stroke(L, 2.2)) + circle(7, -28, 4, c, stroke(L, 2.2));
  // tufted ears + head
  for (const sx of [-1, 1]) {
    a += path(`M${sx * 6} -60L${sx * 12} -78L${sx * 16} -58Z`, c, stroke(L, 2.6));
    a += path(`M${sx * 11} -76l${sx * -3} -8M${sx * 12} -77l${sx * 2} -9M${sx * 12} -77l${sx * 6} -6`, 'none', stroke(L, 2.4));
  }
  a += ellipse(0, -52, 15, 13, c, stroke(L, 3));
  a += ellipse(0, -46, 8, 5, '#FFFFFF');
  a += face({ x: 0, y: -54, s: 0.4, mood: o.mood ?? 'happy', gap: 14, blush: '#FFB0BC' });
  a += ellipse(0, -48.5, 2.2, 1.6, P.ink);
  return place(a, x, y, s, !!o.flip);
}

/** Canyon tree frog sitting on (x, y), facing right (flip: left). ≈ 46 wide at s = 1. */
export function frog(x: number, y: number, s: number, o: { color?: string; flip?: boolean; mood?: Mood } = {}): string {
  const c = o.color ?? '#B9E3A4';
  const L = darken(c, 0.42);
  let a = dshadow(0, 0, 22, 4, 0.2);
  a += path('M-20 -2Q-30 -10 -18 -16Q-8 -12 -6 -2Z', c, stroke(L, 2.4));
  a += path('M-16 -6C-22 -24 -4 -32 10 -28C22 -26 26 -16 22 -6Q4 2 -16 -6Z', c, stroke(L, 2.8));
  a += circle(-8, -16, 2.6, darken(c, 0.12)) + circle(-2, -10, 2, darken(c, 0.12)) + circle(-12, -9, 1.8, darken(c, 0.12));
  a += ellipse(12, -6, 8, 3.5, lighten(c, 0.4));
  a += path('M8 -2l4 4M14 -2l4 3', 'none', stroke(L, 2.2));
  for (const ex of [6, 18]) a += circle(ex, -28, 6, c, stroke(L, 2.4));
  a += face({ x: 12, y: -28, s: 0.34, mood: o.mood ?? 'happy', gap: 18, blush: '#FFB0BC' });
  return place(a, x, y, s, !!o.flip);
}

/** A rainbow trout leaping in an arc, centred on (x, y), heading right (flip: left). ≈ 70 long at s = 1. */
export function trout(x: number, y: number, s: number, o: { flip?: boolean; rot?: number; color?: string; splash?: boolean } = {}): string {
  const c = o.color ?? '#C9D6F2';
  const L = darken(c, 0.42);
  let a = '';
  a += path('M-28 2L-44 -10L-42 14Z', lighten(c, 0.1), stroke(L, 2.6));
  a += path('M-30 2C-22 -16 8 -20 28 -6C32 -2 32 4 28 6C8 18 -22 16 -30 2Z', c, stroke(L, 3));
  a += path('M-26 4C-10 0 10 0 26 2', 'none', stroke('#FFB4C6', 6)) + path('M-22 10C-8 12 8 12 22 8', 'none', { ...stroke('#FFFFFF', 4), opacity: 0.7 });
  for (const [dx, dy] of [
    [-14, -8],
    [-4, -10],
    [6, -10],
    [-8, -4],
  ] as const)
    a += circle(dx, dy, 1.6, darken(c, 0.35));
  a += path('M-2 -14Q4 -24 12 -16', c, stroke(L, 2.2));
  a += circle(20, -4, 3.4, '#FFFFFF', stroke(L, 1.6)) + circle(21, -4, 1.8, P.ink);
  a += path('M26 2q2 2 4 0', 'none', stroke(L, 1.8));
  if (o.splash) a += path('M-40 26q-6 -10 -2 -16M-30 28q0 -8 4 -12M-48 30q-8 -4 -10 -10', 'none', { ...stroke('#FFFFFF', 3.4), opacity: 0.9 });
  return place(a, x, y, s, !!o.flip, o.rot ?? -20);
}
