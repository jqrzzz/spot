/**
 * Galápagos Islands — the island cast.
 *
 *  - Tito  — a gentle giant tortoise with a high domed shell and a long neck (the local mascot).
 *            Shell plate colours, a flower behind his ear, a slow happy smile, a sun hat and a
 *            snorkel mask are options.
 *  - Blue-footed boobies — a dancing crowd with a `count` option and `boobyPoints()`; any of
 *            them can lift a bright blue foot.
 * Plus the island wildlife: little background tortoises, sea lions, marine iguanas, bright red
 * rock crabs, frigatebirds with red throat pouches, little Galápagos penguins, rays and finches.
 *
 * The visiting cast (Mango, Snooze, Pepper, Bongo, Luna and Zip) comes from
 * `../rainforest-canopy/characters.ts`; sea turtles and fish from `../coral-cove/characters.ts`.
 *
 * Every creature is drawn around a local anchor and placed with `place()`. Standing ones use their
 * ground point (0,0); swimmers and fliers use their body centre. All faces come from the shared
 * `face()` so they match the rest of Little Wonder.
 */
import { P, circle, darken, ellipse, face, g, lighten, n, path, range, rect, rng, shine, stroke } from '../../art/kit.ts';
import type { Mood } from '../../art/kit.ts';
import { explorerHat } from '../rainforest-canopy/characters.ts';
import { GA, gshadow, islandFlower, place } from './props.ts';

type Pt = [number, number];

/* ------------------------------------------------------------------ Tito the giant tortoise */

const TORT = { skin: '#D6CBBF', line: '#86756A', jaw: '#EEE6DB', shell: '#C3A57F', plate: '#E6D0A0', ring: '#A4865B', belly: '#F3E2B6', nail: '#FFF7E6' };

export type TitoPose = 'stand' | 'wave' | 'hold' | 'cheer' | 'stretch';
export type ShellPattern = 'plates' | 'rings' | 'plain';

export interface TitoOpts {
  s?: number;
  mood?: Mood;
  /** Pupils: -1 looks left, 1 looks right. */
  look?: number;
  /** Mirror him (head to the left). */
  flip?: boolean;
  /** 'stretch' reaches his long neck up high (to nibble a cactus pad or greet a bird). */
  pose?: TitoPose;
  /** Something held on his raised front foot in 'hold' (local coords, centred near (100, -72)). */
  holding?: string;
  shadow?: boolean;
  skin?: string;
  /** Shell (dome) colour. */
  shell?: string;
  /** Plate colour, or one colour per plate (3 top plates left→right, then 4 side plates) for pattern differences. */
  plate?: string | string[];
  /** Seam / growth-ring colour. */
  ring?: string;
  pattern?: ShellPattern;
  /** A flower tucked behind his ear (colour), or false. */
  flower?: string | false;
  /** His slow, wide, happy smile (instead of the small one). */
  smile?: boolean;
  /** Explorer sun hat colour, or false. */
  hat?: string | false;
  /** Snorkel mask pushed up on his forehead (strap colour), or false. */
  mask?: string | false;
}

/** Local plate centres + half sizes on Tito's dome. */
const PLATES: Array<[number, number, number, number]> = [
  [-62, -150, 19, 14],
  [-14, -164, 23, 13],
  [36, -150, 19, 14],
  [-90, -104, 15, 20],
  [-44, -112, 21, 23],
  [8, -112, 21, 23],
  [56, -102, 18, 21],
];

/** Scene centres of Tito's shell plates (standing; same index order as `plate`). */
export const titoPlatePoints = (x: number, y: number, s: number, flip = false): Pt[] => PLATES.map(([px, py]) => [x + (flip ? -px : px) * s, y + py * s] as Pt);

const hexD = (cx: number, cy: number, rx: number, ry: number): string =>
  range(6)
    .map((i) => {
      const [hx, hy] = [cx + Math.cos((i * Math.PI) / 3) * rx, cy + Math.sin((i * Math.PI) / 3) * ry];
      return `${i ? 'L' : 'M'}${n(hx)} ${n(hy)}`;
    })
    .join('') + 'Z';

/** A stumpy elephant-like leg standing on y = 0, centred on cx, from `top` down. */
function stump(cx: number, top: number, w: number, fill: string, line: string): string {
  const hw = w / 2;
  const d = `M${cx - hw} ${top}C${cx - hw - 2} ${top + 28} ${cx - hw - 7} -18 ${cx - hw - 7} -7Q${cx - hw - 7} 0 ${cx - hw} 0H${cx + hw}Q${cx + hw + 7} 0 ${cx + hw + 7} -7C${cx + hw + 7} -18 ${cx + hw + 2} ${top + 28} ${cx + hw} ${top}Z`;
  let a = path(d, fill, stroke(line, 4));
  a += circle(cx - 7, top + 22, 3.4, lighten(fill, 0.35), { opacity: 0.8 }) + circle(cx + 6, top + 34, 3, lighten(fill, 0.35), { opacity: 0.8 }) + circle(cx - 4, top + 46, 2.6, lighten(fill, 0.35), { opacity: 0.8 });
  for (const dx of [-hw + 1, 0, hw - 1]) a += ellipse(cx + dx, -4, 5.4, 4, TORT.nail, stroke(line, 2));
  return a;
}

/** A raised leg from the shoulder (x0, y0) to a round foot at (x1, y1), sole facing out. */
function raisedLeg(x0: number, y0: number, x1: number, y1: number, fill: string, line: string, rot: number): string {
  const d = `M${x0} ${y0}Q${n((x0 + x1) / 2 - 8)} ${n((y0 + y1) / 2)} ${x1} ${y1}`;
  let a = path(d, 'none', stroke(line, 42)) + path(d, 'none', stroke(fill, 34));
  a += circle(x0 + (x1 - x0) * 0.4 - 4, y0 + (y1 - y0) * 0.4, 3.2, lighten(fill, 0.35), { opacity: 0.8 });
  let foot = ellipse(0, 0, 21, 15, lighten(fill, 0.08), stroke(line, 3.6)) + ellipse(0, 3, 12, 7, lighten(fill, 0.3), { opacity: 0.7 });
  for (const dx of [-12, 0, 12]) foot += ellipse(dx, -12, 5, 4.2, TORT.nail, stroke(line, 2));
  a += g(foot, { transform: `translate(${x1} ${y1}) rotate(${rot})` });
  return a;
}

/**
 * Tito, a gentle giant tortoise, side view with his head to the right (flip to turn), standing on
 * his ground point. ≈ 340 wide (tail to nose) × 185 tall at s = 1; 'stretch' and 'cheer' lift the
 * head to ≈ 250 tall. His head is centred near local (146, -148) (high poses (126, -210)).
 */
export function tito(x: number, y: number, o: TitoOpts = {}): string {
  const s = o.s ?? 1;
  const skin = o.skin ?? TORT.skin;
  const L = o.skin ? darken(skin, 0.42) : TORT.line;
  const shell = o.shell ?? TORT.shell;
  const SL = darken(shell, 0.42);
  const ring = o.ring ?? TORT.ring;
  const pose = o.pose ?? 'stand';
  const high = pose === 'stretch' || pose === 'cheer';
  const mood = o.mood ?? 'calm';
  const farSkin = darken(skin, 0.12);
  let a = o.shadow === false ? '' : gshadow(-10, 0, 128, 12, 0.2);
  // far legs (only their feet show under the shell)
  a += stump(-40, -66, 36, farSkin, L) + stump(76, -66, 34, farSkin, L);
  // stubby tail
  a += path('M-116 -62L-136 -50Q-126 -46 -114 -50Z', skin, stroke(L, 3.4));
  // long neck (its base tucks under the shell)
  const neck = high ? 'M58 -92C92 -96 112 -140 114 -180' : 'M58 -88C88 -90 114 -104 126 -128';
  a += path(neck, 'none', stroke(L, 46)) + path(neck, 'none', stroke(skin, 38));
  a += high
    ? path('M90 -118q12 2 22 -4M96 -146q12 2 20 -4', 'none', { ...stroke(L, 2.4), opacity: 0.45 })
    : path('M92 -110q4 10 0 20M108 -118q6 8 4 20', 'none', { ...stroke(L, 2.4), opacity: 0.45 });
  a += path(high ? 'M78 -112Q94 -126 100 -152' : 'M76 -104Q98 -108 110 -122', 'none', { ...stroke(lighten(skin, 0.4), 5), opacity: 0.6 });
  // the domed shell
  const dome = 'M-118 -58C-124 -128 -76 -184 -14 -184C50 -184 98 -130 92 -58Q-14 -46 -118 -58Z';
  a += path(dome, shell, stroke(SL, 4));
  const pat = o.pattern ?? 'plates';
  if (pat !== 'plain') {
    PLATES.forEach(([cx, cy, rx, ry], i) => {
      const pc = Array.isArray(o.plate) ? o.plate[i % o.plate.length] : (o.plate ?? TORT.plate);
      a += path(hexD(cx, cy, rx, ry), pc, stroke(ring, 3.4));
      if (pat === 'plates') a += path(hexD(cx, cy, rx * 0.5, ry * 0.5), lighten(pc, 0.38), { opacity: 0.9 });
      else a += path(hexD(cx, cy, rx * 0.6, ry * 0.6), 'none', stroke(ring, 2.4)) + circle(cx, cy, Math.min(rx, ry) * 0.18, ring);
    });
  } else {
    a += path('M-96 -128Q-14 -150 70 -128M-110 -88Q-14 -104 84 -88', 'none', { ...stroke(SL, 2.6), opacity: 0.35 });
  }
  a += path('M-92 -150C-76 -170 -50 -180 -26 -180', 'none', { ...stroke('#FFFFFF', 7), opacity: 0.4 });
  a += path(dome, 'none', stroke(SL, 4));
  // flared rim of edge plates, and the creamy under-shell
  a += path('M-122 -70Q-14 -56 96 -70L97 -56Q-14 -40 -123 -56Z', lighten(shell, 0.16), stroke(SL, 3.4));
  a += path('M-96 -66l-2 12M-66 -62l-1 12M-36 -60v12M-6 -59v12M24 -60v12M54 -62l1 12M80 -66l2 12', 'none', { ...stroke(ring, 2.6), opacity: 0.8 });
  a += path('M-104 -50Q-14 -32 84 -50L80 -42Q-14 -24 -100 -42Z', TORT.belly, stroke(SL, 2.6));
  // near legs
  a += stump(-74, -64, 40, skin, L);
  if (pose === 'stand' || pose === 'stretch') a += stump(44, -64, 40, skin, L);
  if (o.holding) a += o.holding;
  if (pose === 'wave') a += raisedLeg(50, -66, 112, -54, skin, L, 62) + path('M140 -84q10 4 12 14M144 -60q8 2 10 10', 'none', stroke(L, 2.8));
  else if (pose === 'cheer') a += raisedLeg(50, -68, 122, -92, skin, L, 48) + path('M150 -118q10 2 14 12M154 -92q8 2 10 10', 'none', stroke(L, 2.8));
  else if (pose === 'hold') a += raisedLeg(48, -66, 100, -42, skin, L, 0);
  // head (drawn around its own centre and scaled up a little: chunky and cute)
  const [hx, hy] = high ? [126, -210] : [146, -148];
  a += g(titoHead(o, mood, skin, L), { transform: `translate(${hx} ${hy}) scale(1.22)` });
  return place(a, x, y, s, o.flip);
}

/** Tito's head centred on (0, 0): ≈ 76 wide (x -30…46) × 54 tall before the 1.22 scale. */
function titoHead(o: TitoOpts, mood: Mood, skin: string, L: string): string {
  const head = 'M-30 4C-30 -22 -12 -30 6 -30C28 -30 44 -18 46 -2C48 14 36 24 16 24C-6 24 -30 22 -30 4Z';
  let a = path(head, skin, stroke(L, 3.6));
  a += shine(-10, -20, 11, 5.5, -18, 0.55);
  a += path('M-4 -26q4 -3 8 0M12 -25q4 -3 8 0', 'none', { ...stroke(L, 2), opacity: 0.4 });
  a += face({ x: 2, y: -8, s: 0.84, mood, look: o.look ?? 0.5, gap: 13, blush: false });
  // his lighter beak-jaw covers the face's own mouth; Tito's mouth is drawn on it
  a += path('M-27 6Q6 -2 45 -2C46 12 34 22 14 22C-6 22 -24 18 -27 6Z', TORT.jaw);
  a += path(head, 'none', stroke(L, 3.6));
  a += circle(37, -7, 1.9, L) + circle(42, -4, 1.7, L);
  a += ellipse(-12, 8, 7.4, 4.4, P.blush, { opacity: 0.6 });
  const ms = { ...stroke(P.ink, 2.6), fill: 'none' };
  if (mood === 'joy') a += path('M2 7Q20 28 39 5Z', P.ink, stroke(P.ink, 1.6)) + ellipse(21, 15, 7, 3.4, P.tongue);
  else if (mood === 'surprised') a += ellipse(20, 12, 4.4, 5.6, P.ink);
  else if (mood === 'sad' || mood === 'grumpy') a += path('M8 16Q20 8 32 15', 'none', ms);
  // the slow, happy smile: long and gentle, curling up at both ends
  else if (o.smile) a += path('M-4 6Q4 8 8 11Q22 20 36 10Q40 7 43 2', 'none', ms) + path('M-6 2q-2 3 1 6', 'none', { ...ms, 'stroke-width': 2.2 });
  else if (mood === 'sleepy' || mood === 'calm') a += path('M10 10Q20 16 30 9', 'none', ms);
  else a += path('M6 9Q20 18 34 8', 'none', ms);
  if (mood === 'silly') a += path('M18 13q2 10 9 4l-1 -6Z', P.tongue, stroke(P.ink, 1.6));
  if (o.mask) {
    const m = o.mask;
    const ml = darken(m, 0.38);
    a += path('M-28 -14Q-10 -30 4 -28', 'none', stroke(m, 6));
    a += path('M-24 -22Q-26 -50 -18 -66', 'none', stroke(ml, 9)) + path('M-24 -22Q-26 -50 -18 -66', 'none', stroke(m, 5)) + rect(-25, -74, 13, 9, 3, lighten(m, 0.3), stroke(ml, 2));
    a += path('M-6 -30Q-8 -46 12 -44Q20 -40 28 -44Q44 -44 40 -30Q36 -22 26 -26Q18 -30 10 -26Q-2 -22 -6 -30Z', '#DDF7FF', stroke(ml, 3.2));
    a += path('M2 -36Q6 -40 12 -39', 'none', { ...stroke('#FFFFFF', 2.6), opacity: 0.9 });
  }
  if (o.hat) a += explorerHat(6, -28, 27, o.hat);
  if (o.flower) a += islandFlower(-32, -24, 13, o.flower);
  return a;
}

/** A little background tortoise (≈ 120 wide × 70 tall at s = 1), head to the right. */
export function littleTortoise(x: number, y: number, s: number, o: { flip?: boolean; shell?: string; mood?: Mood; tucked?: boolean } = {}): string {
  const shell = o.shell ?? TORT.shell;
  const SL = darken(shell, 0.42);
  let a = gshadow(-4, 0, 54, 6, 0.18);
  a += ellipse(-30, -6, 11, 8, TORT.skin, stroke(TORT.line, 3)) + ellipse(24, -6, 11, 8, TORT.skin, stroke(TORT.line, 3));
  if (!o.tucked) a += path('M30 -26Q48 -30 54 -44', 'none', stroke(TORT.line, 18)) + path('M30 -26Q48 -30 54 -44', 'none', stroke(TORT.skin, 12));
  a += path('M-52 -14C-54 -46 -30 -64 -4 -64C24 -64 44 -46 42 -14Q-4 -8 -52 -14Z', shell, stroke(SL, 3.4));
  a += path('M-30 -54L-36 -34L-48 -24M-30 -54L-6 -58L18 -54L24 -34L36 -22M-36 -34L-6 -30L24 -34M-6 -30V-12', 'none', { ...stroke(SL, 2.4), opacity: 0.55 });
  a += path('M-40 -46Q-30 -58 -14 -60', 'none', { ...stroke('#FFFFFF', 4), opacity: 0.4 });
  a += path('M-54 -18Q-4 -8 44 -18L44 -12Q-4 -2 -54 -12Z', lighten(shell, 0.16), stroke(SL, 2.4));
  if (o.tucked) a += ellipse(44, -16, 10, 9, TORT.skin, stroke(TORT.line, 3)) + path('M42 -18h6', 'none', stroke(P.ink, 2.2));
  else {
    a += ellipse(62, -50, 17, 13, TORT.skin, stroke(TORT.line, 3));
    a += face({ x: 62, y: -53, s: 0.45, mood: o.mood ?? 'calm', gap: 9, blush: P.blush });
  }
  return place(a, x, y, s, o.flip);
}

/* ------------------------------------------------------------------ blue-footed boobies */

const BOOBY = { body: '#FFFDF6', line: '#8C7A70', wing: '#BC9A7E', wingLine: '#7A5B46', head: '#F7EDE2', streak: '#CDB39A', beak: '#A9C0D9', beakLine: '#62789A' };

export interface BoobyOpts {
  flip?: boolean;
  mood?: Mood;
  look?: number;
  /** Foot colour (bright blue by default). */
  feet?: string;
  /** Lift one foot for the dance ('back' or 'front' foot), or none. */
  lift?: 'none' | 'back' | 'front';
  /** 'up' spreads the wings and points the beak to the sky (the courtship pose). */
  wings?: 'fold' | 'up';
}

/** One webbed foot, heel at (0, 0), toes pointing right. */
function webFoot(color: string): string {
  const ln = darken(color, 0.42);
  return (
    path('M-6 -3C-6 -9 6 -11 19 -11Q26 -10 23 -6Q28 -3 23 1Q26 5 19 6C6 6 -6 3 -6 -3Z', color, stroke(ln, 2.8)) +
    path('M2 -4L20 -8M2 -2L22 -2M2 0L20 4', 'none', { ...stroke(lighten(color, 0.45), 1.8), opacity: 0.8 })
  );
}

/**
 * A blue-footed booby standing on (x, y), facing right (flip to face left): white tummy, brown
 * wings, a streaky head, a long blue-grey beak and BIG bright blue feet. ≈ 96 wide × 118 tall at s = 1.
 */
export function booby(x: number, y: number, s: number, o: BoobyOpts = {}): string {
  const feet = o.feet ?? GA.blue;
  const fl = darken(feet, 0.42);
  const lift = o.lift ?? 'none';
  const up = o.wings === 'up';
  let a = gshadow(2, 0, 30, 5, 0.2);
  // legs + feet (a lifted foot swings up with its sole showing)
  const legs: Array<[number, boolean]> = [
    [-8, lift === 'back'],
    [8, lift === 'front'],
  ];
  for (const [lx, lifted] of legs) {
    if (lifted) {
      a += path(`M${lx} -34Q${lx + 12} -30 ${lx + 14} -24`, 'none', stroke(fl, 8)) + path(`M${lx} -34Q${lx + 12} -30 ${lx + 14} -24`, 'none', stroke(feet, 4));
      a += g(webFoot(feet), { transform: `translate(${lx + 14} -24) rotate(-38)` });
      a += path(`M${lx + 36} -40q6 -2 8 -8M${lx + 38} -30q6 0 10 -4`, 'none', stroke(P.ink, 2.2));
    } else {
      a += path(`M${lx} -34V-6`, 'none', stroke(fl, 8)) + path(`M${lx} -34V-6`, 'none', stroke(feet, 4));
      a += g(webFoot(feet), { transform: `translate(${lx - 2} -3)` });
    }
  }
  // pointed tail
  a += path('M-20 -42L-44 -30L-22 -32Z', BOOBY.wing, stroke(BOOBY.wingLine, 2.6));
  // raised wings behind
  if (up) {
    // broad wings tipped up and out, feather tips scalloped
    const wing = (k: number, c: string): string =>
      path(`M${k * 8} -74C${k * 30} -92 ${k * 50} -104 ${k * 62} -112C${k * 60} -100 ${k * 64} -94 ${k * 58} -86C${k * 60} -80 ${k * 56} -74 ${k * 50} -70C${k * 42} -66 ${k * 30} -62 ${k * 16} -56Z`, c, stroke(BOOBY.wingLine, 2.8)) +
      path(`M${k * 24} -80Q${k * 40} -88 ${k * 52} -98M${k * 24} -70Q${k * 38} -74 ${k * 50} -80`, 'none', { ...stroke('#FFF4E8', 2), opacity: 0.8 });
    a += wing(1, darken(BOOBY.wing, 0.08)) + wing(-1, BOOBY.wing);
  }
  // egg body
  a += path('M0 -90C20 -90 28 -72 26 -52C24 -34 12 -28 0 -28C-14 -28 -26 -36 -26 -54C-26 -74 -18 -90 0 -90Z', BOOBY.body, stroke(BOOBY.line, 3));
  if (!up) {
    a += path('M-24 -72C-10 -78 10 -74 14 -58C16 -46 6 -36 -8 -34L-32 -32C-28 -42 -28 -60 -24 -72Z', BOOBY.wing, stroke(BOOBY.wingLine, 2.8));
    a += path('M-20 -60q4 4 8 0q4 4 8 0M-22 -48q4 4 8 0q4 4 8 0q4 4 8 0', 'none', { ...stroke('#FFF4E8', 2), opacity: 0.85 });
  }
  a += shine(-10, -78, 7, 4, -30, 0.5);
  // head + neck (beak points up to the sky in the wing display)
  const hx = up ? 2 : 6;
  const hy = up ? -104 : -100;
  a += circle(hx, hy, 19, BOOBY.head, stroke(BOOBY.line, 3));
  a += path(`M${hx - 12} ${hy - 9}l5 3M${hx - 15} ${hy - 1}l5 2M${hx - 7} ${hy - 15}l3 5M${hx - 13} ${hy + 8}l5 1M${hx + 2} ${hy - 17}l1 5`, 'none', stroke(darken(BOOBY.streak, 0.15), 2.4));
  const beak = up ? `M${hx + 8} ${hy - 13}L${hx + 34} ${hy - 40}L${hx + 17} ${hy - 4}Z` : `M${hx + 14} ${hy - 4}L${hx + 48} ${hy + 4}L${hx + 14} ${hy + 9}Z`;
  a += path(beak, BOOBY.beak, stroke(BOOBY.beakLine, 2.6));
  a += face({ x: hx - 2, y: hy - 3, s: 0.6, mood: o.mood ?? 'happy', look: o.look ?? 0.6, gap: 9, blush: '#FFB0B0' });
  return place(a, x, y, s, o.flip);
}

export interface BoobyCrowdOpts {
  count?: number;
  /** Lay the crowd out for this many places (≥ count) so adding one more booby keeps the others still. */
  slots?: number;
  s?: number;
  /** Horizontal spacing multiplier. */
  spread?: number;
  /** Number of rows (back rows are smaller and higher). Default 1. */
  rows?: number;
  seed?: number;
  /** Indices of the boobies lifting a foot (or 'all'). */
  lifts?: number[] | 'all';
  /** Indices of the boobies with wings up. */
  wingsUp?: number[];
  feet?: string;
}

function boobyLayout(x: number, y: number, o: BoobyCrowdOpts): Array<[number, number, number, boolean]> {
  const count = Math.max(0, o.count ?? 5);
  const total = Math.max(count, o.slots ?? count);
  const s = o.s ?? 0.6;
  const rows = Math.max(1, o.rows ?? 1);
  const sp = (o.spread ?? 1) * 62 * s;
  const r = rng(o.seed ?? 5);
  const perRow = Math.ceil(total / rows);
  const out: Array<[number, number, number, boolean]> = [];
  for (let i = 0; i < total; i++) {
    const row = Math.floor(i / perRow);
    const inRow = Math.min(perRow, total - row * perRow);
    const col = i - row * perRow;
    const k = 1 - row * 0.14;
    const px = x + (col - (inRow - 1) / 2) * sp * k + (row % 2 ? sp * 0.5 * k : 0) + (r() - 0.5) * sp * 0.16;
    const py = y - row * 34 * s + (r() - 0.5) * 6 * s;
    out.push([px, py, s * k, i % 2 === 1]);
  }
  return out.slice(0, count);
}

/** Scene centres of the boobies' heads in boobyCrowd() (count badges), front row first, left to right. */
export function boobyPoints(x: number, y: number, o: BoobyCrowdOpts = {}): Pt[] {
  return boobyLayout(x, y, o).map(([px, py, k, fl]) => [px + (fl ? -8 : 8) * k, py - 98 * k] as Pt);
}

/** A row (or huddle) of dancing blue-footed boobies centred on (x, y) = front ground line. */
export function boobyCrowd(x: number, y: number, o: BoobyCrowdOpts = {}): string {
  const lifts = o.lifts ?? [];
  return boobyLayout(x, y, o)
    .map((m, i) => [m, i] as const)
    .reverse()
    .map(([[px, py, k, fl], i]) =>
      booby(px, py, k, {
        flip: fl,
        feet: o.feet,
        mood: i % 3 === 0 ? 'joy' : 'happy',
        lift: lifts === 'all' || lifts.includes(i) ? (i % 2 ? 'back' : 'front') : 'none',
        wings: o.wingsUp?.includes(i) ? 'up' : 'fold',
      }),
    )
    .join('');
}

/* ------------------------------------------------------------------ sea lions */

const SEAL = { body: '#D8C0A6', line: '#957560', belly: '#F2E2CF', nose: '#7A5A48' };

export interface SeaLionOpts {
  /** 'sit' propped up on the front flippers, 'lie' flat and snoozy, 'swim' underwater (body centre). */
  pose?: 'sit' | 'lie' | 'swim';
  mood?: Mood;
  look?: number;
  flip?: boolean;
  color?: string;
  /** A ball balanced on the nose (colours), or false. */
  ball?: string[] | false;
}

/** Sea lion head facing right centred on (hx, hy) with radius ≈ 22. */
function seaLionHead(hx: number, hy: number, color: string, L: string, belly: string, mood: Mood, look: number): string {
  let a = path(`M${hx - 24} ${hy + 6}C${hx - 26} ${hy - 14} ${hx - 10} ${hy - 22} ${hx + 4} ${hy - 22}C${hx + 20} ${hy - 22} ${hx + 28} ${hy - 12} ${hx + 36} ${hy - 6}C${hx + 44} ${hy} ${hx + 42} ${hy + 12} ${hx + 32} ${hy + 14}C${hx + 20} ${hy + 18} ${hx - 2} ${hy + 22} ${hx - 14} ${hy + 18}C${hx - 22} ${hy + 15} ${hx - 24} ${hy + 10} ${hx - 24} ${hy + 6}Z`, color, stroke(L, 3.6));
  a += path(`M${hx - 18} ${hy - 12}q-6 2 -6 8`, 'none', stroke(L, 3.2));
  a += shine(hx - 8, hy - 14, 8, 4, -20, 0.55);
  a += face({ x: hx + 2, y: hy - 5, s: 0.7, mood, look, gap: 11, blush: '#FFA8A8' });
  a += ellipse(hx + 30, hy + 5, 12, 9, belly);
  a += ellipse(hx + 37, hy - 1, 5, 3.4, SEAL.nose);
  for (const k of [-1, 1]) a += path(`M${hx + 28} ${hy + 6 + k * 2}l${k > 0 ? 14 : 12} ${k * 4}`, 'none', { ...stroke(L, 1.6), opacity: 0.7 });
  return a;
}

/**
 * A sea lion facing right. 'sit' stands on the ground point (≈ 175 wide × 128 tall at s = 1),
 * 'lie' lies on it (≈ 200 wide × 60 tall), 'swim' is centred on the body (≈ 210 wide).
 */
export function seaLion(x: number, y: number, s: number, o: SeaLionOpts = {}): string {
  const color = o.color ?? SEAL.body;
  const L = o.color ? darken(color, 0.4) : SEAL.line;
  const belly = o.color ? lighten(color, 0.5) : SEAL.belly;
  const pose = o.pose ?? 'sit';
  const mood = o.mood ?? (pose === 'lie' ? 'sleepy' : 'happy');
  const look = o.look ?? 0.6;
  const flipper = (fx: number, fy: number, rot: number, len = 30): string => g(path(`M0 -6C${len * 0.4} -10 ${len * 0.9} -8 ${len} 0C${len * 0.9} 8 ${len * 0.4} 10 0 6Z`, darken(color, 0.06), stroke(L, 3)), { transform: `translate(${fx} ${fy}) rotate(${rot})` });
  let a = '';
  if (pose === 'sit') {
    a += gshadow(-10, 0, 82, 8, 0.2);
    a += flipper(-74, -6, 168, 34) + flipper(-70, -2, 196, 34);
    a += path('M-80 0C-86 -28 -60 -42 -24 -46C4 -50 22 -64 30 -86C44 -96 64 -88 62 -68C60 -40 50 -14 36 0Z', color, stroke(L, 3.8));
    a += path('M10 -40C24 -48 36 -60 42 -74C50 -56 46 -30 34 -10C26 -12 16 -24 10 -40Z', belly, { opacity: 0.9 });
    a += path('M-64 -26Q-40 -40 -10 -42', 'none', { ...stroke(lighten(color, 0.4), 4), opacity: 0.6 });
    a += flipper(26, -4, 6, 36);
    a += seaLionHead(52, -102, color, L, belly, mood, look);
    if (o.ball) a += beachBallMini(94, -132, 16, o.ball);
  } else if (pose === 'lie') {
    a += gshadow(-4, 0, 100, 8, 0.2);
    a += flipper(-92, -6, 176, 30) + flipper(-90, -2, 200, 30);
    a += path('M-96 0C-98 -22 -66 -36 -16 -36C26 -36 52 -32 64 -22C72 -14 72 0 62 0Z', color, stroke(L, 3.8));
    a += path('M-70 -24Q-30 -34 20 -32', 'none', { ...stroke(lighten(color, 0.4), 4), opacity: 0.6 });
    a += flipper(10, -4, 22, 30);
    a += seaLionHead(80, -24, color, L, belly, mood, look);
  } else {
    a += flipper(-84, -4, 170, 36) + flipper(-82, 4, 196, 36);
    a += path('M-90 0C-86 -22 -50 -30 -6 -30C30 -30 54 -24 66 -14C72 -6 72 8 60 12C30 22 -40 20 -90 0Z', color, stroke(L, 3.8));
    a += path('M-60 10C-20 18 30 16 60 8', 'none', { ...stroke(belly, 8), opacity: 0.85 });
    a += path('M-60 -18Q-20 -28 30 -24', 'none', { ...stroke(lighten(color, 0.4), 4), opacity: 0.6 });
    a += flipper(4, 6, 130, 40);
    a += seaLionHead(84, -12, color, L, belly, mood, look);
    if (o.ball) a += beachBallMini(126, -36, 16, o.ball);
  }
  return place(a, x, y, s, o.flip);
}

/** A small beach ball centred on (x, y): striped (default) or spotty (`dots`). */
export function beachBallMini(x: number, y: number, r: number, colors: string[] = [GA.red, GA.lemon, GA.blue], dots = false): string {
  let a = circle(x, y, r, '#FFFFFF', stroke(P.inkSoft, 2.6));
  if (dots) {
    const spots: Array<[number, number, number]> = [
      [-0.42, -0.36, 0.26],
      [0.34, -0.42, 0.22],
      [0.46, 0.22, 0.26],
      [-0.12, 0.5, 0.24],
      [-0.58, 0.22, 0.18],
      [0.04, -0.02, 0.2],
    ];
    spots.forEach(([dx, dy, k], i) => (a += circle(x + dx * r, y + dy * r, k * r, colors[i % colors.length])));
    return a + circle(x, y, r, 'none', stroke(P.inkSoft, 2.6)) + shine(x - r * 0.4, y - r * 0.5, r * 0.22, r * 0.12);
  }
  a += path(`M${x} ${y - r}C${x - r * 0.9} ${y - r * 0.4} ${x - r * 0.9} ${y + r * 0.4} ${x} ${y + r}C${x - r * 0.35} ${y + r * 0.4} ${x - r * 0.35} ${y - r * 0.4} ${x} ${y - r}Z`, colors[0]);
  a += path(`M${x} ${y - r}C${x + r * 0.9} ${y - r * 0.4} ${x + r * 0.9} ${y + r * 0.4} ${x} ${y + r}C${x + r * 0.35} ${y + r * 0.4} ${x + r * 0.35} ${y - r * 0.4} ${x} ${y - r}Z`, colors[1 % colors.length]);
  a += circle(x, y - r * 0.92, r * 0.2, colors[2 % colors.length]);
  a += circle(x, y, r, 'none', stroke(P.inkSoft, 2.6)) + shine(x - r * 0.4, y - r * 0.4, r * 0.24, r * 0.14);
  return a;
}

/* ------------------------------------------------------------------ marine iguanas */

const IGUANA = { body: '#928CB0', line: '#57507A', belly: '#BAB3D2', crest: '#CAC4DF', patch: '#F4A497' };

export interface IguanaOpts {
  /** 'bask' lies on the ground point; 'swim' is centred on the body, tail swishing. */
  pose?: 'bask' | 'swim';
  flip?: boolean;
  mood?: Mood;
  color?: string;
  /** Colour of the bright side patches, or false for none. */
  patch?: string | false;
  /** A salty sneeze from the nose (they really do this!). */
  sneeze?: boolean;
}

/** A marine iguana facing right (≈ 230 wide × 58 tall at s = 1 basking, ground point under its tummy). */
export function marineIguana(x: number, y: number, s: number, o: IguanaOpts = {}): string {
  const color = o.color ?? IGUANA.body;
  const L = o.color ? darken(color, 0.42) : IGUANA.line;
  const swim = o.pose === 'swim';
  const patch = o.patch === undefined ? IGUANA.patch : o.patch;
  let a = swim ? '' : gshadow(-10, 0, 90, 6, 0.2);
  // tail
  const tail = swim ? 'M-34 -6C-60 -2 -80 -22 -104 -16C-124 -10 -132 6 -150 4C-128 -2 -120 -22 -104 -26C-82 -32 -62 -14 -36 -16Z' : 'M-34 -6C-70 -6 -100 2 -134 -4C-112 6 -70 8 -32 4Z';
  a += path(tail, color, stroke(L, 3.2));
  // legs (splayed lizard legs with claws)
  const leg = (lx: number, ly: number, dir: number): string =>
    path(`M${lx} ${ly}q${dir * 6} 10 ${dir * 16} 12`, 'none', stroke(L, 10)) +
    path(`M${lx} ${ly}q${dir * 6} 10 ${dir * 16} 12`, 'none', stroke(color, 5)) +
    path(`M${lx + dir * 16} ${ly + 12}l${dir * 6} -3M${lx + dir * 16} ${ly + 12}l${dir * 7} 2M${lx + dir * 16} ${ly + 12}l${dir * 4} 6`, 'none', stroke(L, 2.2));
  if (!swim) a += leg(-22, -10, -1) + leg(34, -10, 1);
  else a += leg(-18, -8, -1) + leg(30, -8, -1);
  // body
  a += path('M-38 -4C-38 -22 -12 -32 20 -30C40 -28 52 -24 60 -16L62 0C32 6 -8 6 -38 -4Z', color, stroke(L, 3.6));
  a += path('M-30 -2C-4 4 30 4 58 -2', 'none', { ...stroke(IGUANA.belly, 5), opacity: 0.8 });
  if (patch) a += ellipse(-8, -14, 12, 7, patch, { opacity: 0.85 }) + ellipse(22, -16, 10, 6, patch, { opacity: 0.85 }) + ellipse(44, -12, 6, 4, patch, { opacity: 0.85 });
  // knobbly crest along the back
  for (let i = 0; i < 9; i++) {
    const t = i / 8;
    const cx = -34 + t * 86;
    const cy = -20 - Math.sin(t * Math.PI) * 10 + t * 0;
    a += path(`M${n(cx - 4)} ${n(cy + 2)}L${n(cx)} ${n(cy - 8 + Math.abs(t - 0.5) * 4)}L${n(cx + 4)} ${n(cy + 2)}Z`, IGUANA.crest, stroke(L, 2));
  }
  a += path('M-20 -24Q10 -32 40 -26', 'none', { ...stroke(lighten(color, 0.4), 3), opacity: 0.55 });
  // blunt knobbly head
  a += path('M52 -18C54 -36 74 -42 90 -34C100 -28 102 -12 92 -4C80 2 60 2 54 -6Z', color, stroke(L, 3.6));
  for (const [kx, ky] of [
    [64, -38],
    [74, -40],
    [84, -37],
  ] as const)
    a += circle(kx, ky, 3.6, IGUANA.crest, stroke(L, 1.8));
  a += shine(70, -30, 7, 3.4, -15, 0.45);
  a += face({ x: 78, y: -22, s: 0.52, mood: o.mood ?? 'calm', gap: 8, blush: '#FFB0B0' });
  if (o.sneeze) a += circle(106, -20, 3, '#FFFFFF', stroke('#B9D9EE', 1.4)) + circle(116, -28, 2.4, '#FFFFFF', stroke('#B9D9EE', 1.4)) + circle(114, -14, 2, '#FFFFFF', stroke('#B9D9EE', 1.2)) + circle(124, -22, 1.8, '#FFFFFF');
  return place(a, x, y, s, o.flip, swim ? -8 : 0);
}

/* ------------------------------------------------------------------ red rock crabs */

/** A bright red rock crab on (x, y) with eyes on stalks (≈ 84 wide × 50 tall at s = 1). */
export function redCrab(x: number, y: number, s: number, o: { color?: string; flip?: boolean; mood?: Mood; claws?: 'down' | 'up' } = {}): string {
  const c = o.color ?? GA.red;
  const L = darken(c, 0.42);
  let a = gshadow(0, 0, 32, 4, 0.2);
  // legs
  for (const k of [-1, 1])
    for (const [lx, ex, ey] of [
      [12, 38, -4],
      [16, 42, 0],
      [18, 36, 4],
    ] as const)
      a += path(`M${k * lx} -16Q${k * (lx + 16)} -28 ${k * ex} ${ey}`, 'none', stroke(L, 6)) + path(`M${k * lx} -16Q${k * (lx + 16)} -28 ${k * ex} ${ey}`, 'none', stroke(c, 2.6));
  // claws
  const up = o.claws === 'up';
  for (const k of [-1, 1]) {
    const [cx, cy] = up ? [k * 30, -44] : [k * 30, -26];
    a += path(`M${k * 16} -22L${cx} ${cy + 6}`, 'none', stroke(L, 7)) + path(`M${k * 16} -22L${cx} ${cy + 6}`, 'none', stroke(c, 3.4));
    a += path(`M${cx - 7} ${cy + 4}C${cx - 10} ${cy - 8} ${cx + 8} ${cy - 12} ${cx + 9} ${cy - 2}L${cx} ${cy - 1}L${cx + 6} ${cy + 6}C${cx} ${cy + 10} ${cx - 6} ${cy + 8} ${cx - 7} ${cy + 4}Z`, c, stroke(L, 2.4));
  }
  // eye stalks + shell
  a += path('M-8 -30V-40M8 -30V-40', 'none', stroke(L, 6)) + path('M-8 -30V-40M8 -30V-40', 'none', stroke(c, 3));
  a += ellipse(0, -20, 25, 15, c, stroke(L, 3.2));
  a += path('M-20 -14Q0 -6 20 -14', 'none', { ...stroke('#9FD3FF', 3), opacity: 0.9 });
  a += circle(-12, -24, 2.2, GA.lemon) + circle(10, -27, 1.8, GA.lemon) + circle(16, -18, 1.8, GA.lemon) + circle(-4, -16, 1.6, GA.lemon);
  a += shine(-10, -28, 6, 3, -20, 0.55);
  a += face({ x: 0, y: -41, s: 0.5, mood: o.mood ?? 'happy', gap: 8, blush: false });
  return place(a, x, y, s, o.flip);
}

/* ------------------------------------------------------------------ frigatebirds */

const FRIGATE = { body: '#5A5C86', line: '#36385D', wing: '#4D4F7A', beak: '#BCC2DA', pouch: '#FF5F70' };

/** The red throat balloon at (x, y), size k (0 = flat red patch). */
function pouchArt(x: number, y: number, k: number): string {
  if (k <= 0.05) return ellipse(x, y, 6, 4, FRIGATE.pouch, stroke(darken(FRIGATE.pouch, 0.35), 1.8));
  const r = 20 * k;
  return (
    path(`M${n(x)} ${n(y - r * 0.6)}C${n(x + r * 1.2)} ${n(y - r * 1.1)} ${n(x + r * 1.3)} ${n(y + r * 0.7)} ${n(x)} ${n(y + r)}C${n(x - r * 1.3)} ${n(y + r * 0.7)} ${n(x - r * 1.2)} ${n(y - r * 1.1)} ${n(x)} ${n(y - r * 0.6)}Z`, FRIGATE.pouch, stroke(darken(FRIGATE.pouch, 0.38), 2.8)) +
    shine(x - r * 0.4, y - r * 0.2, r * 0.28, r * 0.16, -30, 0.7) +
    path(`M${n(x + r * 0.2)} ${n(y + r * 0.5)}q${n(r * 0.3)} ${n(-r * 0.2)} ${n(r * 0.4)} ${n(-r * 0.6)}`, 'none', { ...stroke('#FFFFFF', 2), opacity: 0.5 })
  );
}

/**
 * A frigatebird with its red throat pouch. 'fly' is centred on the body with long crooked wings
 * (≈ 250 wide × 80 tall at s = 1); 'perch' stands on (x, y) with wings folded (≈ 70 × 120).
 * `pouch` 0 … 1 inflates the red balloon.
 */
export function frigatebird(x: number, y: number, s: number, o: { pose?: 'fly' | 'perch'; pouch?: number; flip?: boolean; mood?: Mood } = {}): string {
  const k = o.pouch ?? 1;
  const L = FRIGATE.line;
  let a = '';
  if ((o.pose ?? 'fly') === 'fly') {
    // far wing
    a += path('M4 -6C20 -24 44 -40 70 -36C90 -32 106 -16 122 -4C102 -8 82 -14 66 -14C46 -12 26 -4 8 2Z', darken(FRIGATE.wing, 0.1), stroke(L, 3));
    // forked tail
    a += path('M-26 0L-70 14L-44 4L-68 24L-22 6Z', FRIGATE.wing, stroke(L, 2.8));
    a += ellipse(0, 0, 32, 12, FRIGATE.body, stroke(L, 3.2));
    a += pouchArt(30, 10 + 8 * k, k);
    a += circle(32, -6, 12, FRIGATE.body, stroke(L, 3));
    a += path('M40 -8L72 -2Q76 2 70 6L64 2L40 2Z', FRIGATE.beak, stroke(darken(FRIGATE.beak, 0.4), 2.4));
    a += face({ x: 34, y: -8, s: 0.46, mood: o.mood ?? 'happy', gap: 7, blush: false });
    // near wing
    a += path('M-4 -4C-22 -22 -46 -38 -72 -34C-94 -30 -110 -14 -128 -2C-106 -6 -84 -12 -66 -12C-44 -10 -22 -2 -2 6Z', FRIGATE.wing, stroke(L, 3.2));
    a += path('M-30 -18Q-60 -30 -90 -24', 'none', { ...stroke(lighten(FRIGATE.wing, 0.35), 2.6), opacity: 0.6 });
    a += shine(-6, -6, 10, 3.4, -5, 0.35);
  } else {
    a += gshadow(0, 0, 24, 4, 0.2);
    a += path('M-8 -4V2M8 -4V2', 'none', stroke(L, 4));
    a += path('M-14 -40L-24 6L-8 -16L-4 8L2 -38Z', FRIGATE.wing, stroke(L, 2.6));
    a += path('M0 -104C22 -104 30 -80 28 -56C26 -30 14 -8 0 -8C-16 -8 -26 -30 -26 -56C-26 -80 -20 -104 0 -104Z', FRIGATE.body, stroke(L, 3.2));
    a += path('M-24 -70C-30 -40 -22 -16 -6 -10C-10 -30 -10 -50 -14 -72Z', FRIGATE.wing, stroke(L, 2.6));
    a += pouchArt(16, -54, Math.max(0.05, k * 1.2));
    a += circle(6, -110, 14, FRIGATE.body, stroke(L, 3));
    a += path('M16 -114L48 -110Q52 -106 46 -102L40 -106L16 -104Z', FRIGATE.beak, stroke(darken(FRIGATE.beak, 0.4), 2.4));
    a += face({ x: 8, y: -112, s: 0.5, mood: o.mood ?? 'happy', gap: 8, blush: false });
  }
  return place(a, x, y, s, o.flip);
}

/* ------------------------------------------------------------------ little Galápagos penguins */

const GPEN = { back: '#545A8A', line: '#363A62', belly: '#FFFFFF', beak: '#5E6390', foot: '#FFB8A8' };

/** A little Galápagos penguin. 'stand' on the ground point (≈ 44 wide × 74 tall at s = 1); 'swim' centred on the body (≈ 90 wide), facing right. */
export function galPenguin(x: number, y: number, s: number, o: { pose?: 'stand' | 'swim'; flip?: boolean; mood?: Mood; rot?: number } = {}): string {
  const L = GPEN.line;
  let a = '';
  if ((o.pose ?? 'stand') === 'stand') {
    a += gshadow(0, 0, 20, 4, 0.2);
    a += ellipse(-7, -2, 7, 3.6, GPEN.foot, stroke(darken(GPEN.foot, 0.4), 1.8)) + ellipse(7, -2, 7, 3.6, GPEN.foot, stroke(darken(GPEN.foot, 0.4), 1.8));
    for (const k of [-1, 1]) a += path(`M${k * 16} -46Q${k * 28} -30 ${k * 24} -14Q${k * 18} -26 ${k * 14} -36Z`, GPEN.back, stroke(L, 2.4));
    a += path('M0 -74C16 -74 22 -56 22 -36C22 -10 14 0 0 0C-14 0 -22 -10 -22 -36C-22 -56 -16 -74 0 -74Z', GPEN.back, stroke(L, 3));
    a += path('M0 -52C10 -52 15 -38 15 -26C15 -10 8 -4 0 -4C-8 -4 -15 -10 -15 -26C-15 -38 -10 -52 0 -52Z', GPEN.belly);
    a += path('M-14 -40Q0 -32 14 -40', 'none', stroke(GPEN.back, 3));
    a += path('M-12 -70Q-18 -58 -12 -50M12 -70Q18 -58 12 -50', 'none', stroke('#FFFFFF', 2.6));
    a += path('M-3 -58L3 -58L0 -50Z', GPEN.beak, stroke(L, 1.4));
    a += face({ x: 0, y: -62, s: 0.42, mood: o.mood ?? 'happy', gap: 8, blush: '#FFB0B0' });
    a += shine(-10, -64, 4, 2.4, -30, 0.35);
    return place(a, x, y, s, o.flip, o.rot ?? 0);
  }
  // swimming torpedo
  a += path('M-40 0L-54 -8L-50 0L-54 8Z', GPEN.back, stroke(L, 2.4));
  a += path('M-42 0C-40 -14 -14 -20 10 -18C30 -16 42 -8 44 0C42 8 30 14 10 16C-14 18 -40 12 -42 0Z', GPEN.back, stroke(L, 3));
  a += path('M-38 2C-24 -2 0 -2 20 2C30 4 38 4 42 2C38 10 26 15 8 15C-14 16 -32 12 -38 2Z', GPEN.belly);
  a += path('M30 -14Q16 -12 15 -2Q16 8 30 9', 'none', stroke('#FFFFFF', 3.4));
  a += path('M43 -3L57 0L43 4Z', GPEN.beak, stroke(L, 1.6));
  a += face({ x: 32, y: -6, s: 0.48, mood: o.mood ?? 'joy', gap: 6, blush: '#FFB0B0' });
  a += path('M-4 -2Q-18 10 -30 14Q-16 0 -6 -6Z', darken(GPEN.back, 0.1), stroke(L, 2.4));
  a += path('M-38 -14L-50 -18M-38 14L-48 20', 'none', { ...stroke('#FFFFFF', 2.2), opacity: 0.7 });
  return place(a, x, y, s, o.flip, o.rot ?? 0);
}

/* ------------------------------------------------------------------ rays */

/** A gliding ray seen from above, centred on its body, nose to the right (≈ 200 wide with tail × 116 tall at s = 1). */
export function ray(x: number, y: number, s: number, o: { color?: string; spots?: boolean; flip?: boolean; mood?: Mood; rot?: number } = {}): string {
  const c = o.color ?? '#7380C6';
  const L = darken(c, 0.42);
  let a = path('M-28 0Q-70 -6 -112 8', 'none', stroke(L, 6)) + path('M-28 0Q-70 -6 -112 8', 'none', stroke(c, 2.6));
  a += path('M54 0C46 -10 30 -18 6 -26C-14 -34 -28 -46 -36 -58C-38 -40 -36 -20 -30 -6V6C-36 20 -38 40 -36 58C-28 46 -14 34 6 26C30 18 46 10 54 0Z', c, stroke(L, 3.4));
  a += path('M-28 -44Q-16 -22 10 -16M-28 44Q-16 22 10 16', 'none', { ...stroke(lighten(c, 0.35), 3), opacity: 0.6 });
  if (o.spots !== false)
    for (const [sx, sy, r] of [
      [-14, -30, 3.6],
      [-22, -14, 3],
      [-6, -12, 2.6],
      [-14, 30, 3.6],
      [-22, 14, 3],
      [-6, 12, 2.6],
      [8, -2, 2.4],
      [-26, 0, 2.6],
    ] as const)
      a += circle(sx, sy, r, '#FFFFFF', { opacity: 0.9 });
  a += ellipse(50, 0, 13, 10, lighten(c, 0.08), stroke(L, 3));
  a += shine(0, -22, 12, 4, -30, 0.45);
  a += face({ x: 36, y: -2, s: 0.5, mood: o.mood ?? 'happy', gap: 9, blush: '#FFB0C0' });
  return place(a, x, y, s, o.flip, o.rot ?? 0);
}

/* ------------------------------------------------------------------ finches */

/** A little round finch perched on (x, y) (≈ 44 wide × 34 tall at s = 1), facing right; 'fly' is centred on the body. */
export function finch(x: number, y: number, s: number, o: { color?: string; flip?: boolean; pose?: 'perch' | 'fly'; mood?: Mood } = {}): string {
  const c = o.color ?? '#A6909E';
  const L = darken(c, 0.45);
  const fly = o.pose === 'fly';
  let a = '';
  if (!fly) a += path('M-3 -6V0M4 -6V0', 'none', stroke('#8A6E5C', 2.4));
  a += path('M-12 -14L-24 -10L-22 -18Z', darken(c, 0.12), stroke(L, 2));
  a += circle(0, -16, 12, c, stroke(L, 2.6));
  a += ellipse(2, -10, 7, 5, lighten(c, 0.45));
  a += path('M10 -22L20 -18L10 -13Z', '#E6C49A', stroke('#9A7A5A', 1.8));
  a += face({ x: 4, y: -20, s: 0.34, mood: o.mood ?? 'happy', gap: 6, blush: false });
  a += fly ? path('M-6 -20Q-14 -36 -2 -40Q2 -30 2 -22Z', darken(c, 0.08), stroke(L, 2)) : path('M-10 -18Q-4 -10 6 -12Q0 -20 -8 -22Z', darken(c, 0.1), stroke(L, 1.8));
  return place(a, x, fly ? y + 16 * s : y, s, o.flip);
}
