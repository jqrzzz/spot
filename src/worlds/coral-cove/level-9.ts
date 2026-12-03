/**
 * Level 9 — The Great Coral Garden.
 * Shelby in a sun hat tends the reef's own garden, sprinkling the coral sprouts from a watering
 * can made of a spiral shell. All around grow corals of every shape and colour — fans, tubes,
 * branches, domes and a bed of sea flowers — busy with little creatures: snails on a rock, a
 * sea slug, a pufferfish, a school of tiny fish, a clownfish in its anemone, Marina sniffing
 * the flowers and Pinch peeking out to help.
 */
import type { Level, Point } from '../../core/types.ts';
import { circle, darken, defs, ellipse, face, g, lighten, n, path, polar, range, shine, sparkle, star, stroke } from '../../art/kit.ts';
import { coralFish, flower, marina, pinch, schoolPoints, shelby, sunHat, tinyFish } from './characters.ts';
import {
  R,
  anemone,
  branchCoral,
  brainCoral,
  bubble,
  fanCoral,
  farReef,
  kelp,
  place,
  reefDefs,
  reefRock,
  sand,
  scallop,
  seaGrass,
  spiralShell,
  sshadow,
  starfish,
  tubeCoral,
  urchin,
  water,
} from './props.ts';

/* ------------------------------------------------------------------ layout */

const SAND_Y = 262;

/** Shelby the gardener and her shell watering can (spout tip in scene units). */
const SHELBY: [number, number, number] = [250, 562, 1.12];
const CAN_LOCAL: [number, number, number] = [14, -60, 1];
const SPOUT: Point = [SHELBY[0] + (CAN_LOCAL[0] + 66) * SHELBY[2], SHELBY[1] + (CAN_LOCAL[1] - 32) * SHELBY[2]];
const dropPts = (count: number): Point[] => {
  const [sx, sy] = SPOUT;
  return range(count).map((i) => {
    const t = (i + 0.5) / count;
    return [sx + 12 + t * 34 + Math.sin(t * Math.PI) * 6, sy + 10 + t * 92] as Point;
  });
};

const PUFFER: Point = [662, 122];
const TUBES: [number, number, number] = [150, 306, 0.82];
const MARINA: [number, number, number] = [582, 344, 0.56];

/** Snails on the rock (the third only in the changed picture). */
const SNAIL_ROCK: [number, number] = [702, 452];
const SNAILS: Point[] = [
  [664, 398],
  [740, 396],
];
const SNAIL_EXTRA: Point = [702, 386];

/** Bed of sea flowers: a colour pattern, one flower breaks it. */
const BED: [number, number] = [112, 424];
const FLOWER_XS = range(6).map((i) => 30 + i * 34);
const FLOWER_COLS = ['#FF9DC4', '#FFE38A', '#9FD3FF'];
const BED_ODD = 1;

const SLUG: [number, number, number] = [104, 566, 1.05];
const PLATE: [number, number] = [538, 414];
const PINCH: [number, number, number] = [722, 578, 0.5];

/** Tiny fish school (decor). */
const SCHOOL = schoolPoints(214, 104, 5, { s: 0.8, seed: 5 });

/* ------------------------------------------------------------------ local helpers */

/** Watering can made of a conch shell, drawn around its body centre; the rose (spout tip) is at (66, -32). */
function shellCan(color: string): string {
  const ln = darken(color, 0.36);
  const hd = 'M-20 -20Q-4 -54 20 -22';
  let a = path(hd, 'none', stroke(ln, 9)) + path(hd, 'none', stroke(lighten(color, 0.3), 4.5));
  const sp = 'M20 8L60 -26';
  a += path(sp, 'none', stroke(ln, 12)) + path(sp, 'none', stroke(lighten(color, 0.2), 7));
  a += g(ellipse(0, 0, 7, 12, lighten(color, 0.4), stroke(ln, 2.8)) + circle(0, -5, 1.5, ln) + circle(0, 1, 1.5, ln) + circle(0, 7, 1.5, ln) + circle(-3, -2, 1.3, ln) + circle(3, 4, 1.3, ln), { transform: 'translate(66 -32) rotate(-40)' });
  // conch body with a pointed spire at the back
  a += path('M-30 8L-48 2L-30 -6Z', lighten(color, 0.2), stroke(ln, 3));
  const body = 'M-32 14C-38 -8 -22 -28 2 -28C24 -28 36 -14 34 4C32 18 18 22 2 22H-26Q-33 22 -32 14Z';
  a += path(body, color, stroke(ln, 3.6));
  a += path('M-16 -2C-16 -14 -1 -16 4 -8C8 0 -2 6 -6 0', 'none', stroke(ln, 2.8));
  a += path('M-24 6Q-24 -14 -8 -22M14 -22Q26 -14 26 2', 'none', { ...stroke(lighten(color, 0.55), 3.4), opacity: 0.9 });
  a += path('M-26 16Q2 24 30 10', 'none', { ...stroke(lighten(color, 0.4), 3), opacity: 0.8 });
  a += shine(-12, -18, 6, 3.4, -25, 0.6);
  return a;
}

/** Shelby's garden sun hat: sitting on her head, or hopping up off it in surprise. */
function hatHop(x: number, y: number, s: number, color: string, hop: boolean): string {
  // same spot shelby() uses for a hat: head centre (0, -132), radius 34
  const hw = 34 * 0.92;
  const top = -132 - hw;
  if (!hop) return place(sunHat(0, top, hw, color), x, y, s);
  let a = g(sunHat(0, top - 22, hw, color), { transform: `rotate(-9 0 ${n(top - 12)})` });
  a += path(`M-40 ${n(top - 2)}l-8 -8M40 ${n(top - 4)}l9 -7M-24 ${n(top - 2)}l-3 -9`, 'none', stroke('#5FA8D8', 3));
  return place(a, x, y, s);
}

/** One falling water drop. */
const drop = (x: number, y: number, r: number): string =>
  path(`M${n(x)} ${n(y - r * 1.7)}C${n(x + r * 0.5)} ${n(y - r * 0.8)} ${n(x + r)} ${n(y - r * 0.1)} ${n(x + r)} ${n(y + r * 0.3)}A${n(r)} ${n(r)} 0 0 1 ${n(x - r)} ${n(y + r * 0.3)}C${n(x - r)} ${n(y - r * 0.1)} ${n(x - r * 0.5)} ${n(y - r * 0.8)} ${n(x)} ${n(y - r * 1.7)}Z`, '#BFEAFF', stroke('#5FA8D8', 2.2)) +
  circle(x - r * 0.35, y + r * 0.05, r * 0.26, '#FFFFFF', { opacity: 0.9 });

/** Pufferfish facing left, centred on (x, y): puffed up round and spiky, or small and sleek. */
function puffer(x: number, y: number, puffed: boolean): string {
  const color = '#FFD98A';
  const ln = darken(color, 0.4);
  const fin = '#FFB89A';
  const fl = darken(fin, 0.34);
  let a = '';
  if (puffed) {
    a += path('M40 0L62 -18Q58 0 62 18Z', fin, stroke(fl, 3));
    let spikes = '';
    for (let i = 0; i < 18; i++) {
      const ang = i * 20 + 10;
      const [x0, y0] = polar(0, 0, 36, ang - 6);
      const [x1, y1] = polar(0, 0, 50, ang);
      const [x2, y2] = polar(0, 0, 36, ang + 6);
      spikes += `M${n(x0)} ${n(y0)}L${n(x1)} ${n(y1)}L${n(x2)} ${n(y2)}Z`;
    }
    a += path(spikes, lighten(color, 0.2), stroke(ln, 2.6));
    a += circle(0, 0, 40, color, stroke(ln, 3.6));
    a += ellipse(-2, 16, 26, 16, '#FFF4D6');
    for (const [dx, dy] of [[-18, -22], [10, -26], [22, -8], [-26, 2], [18, 18]]) a += circle(dx, dy, 3.4, darken(color, 0.12));
    a += shine(-16, -24, 10, 5, -30, 0.6);
    a += path('M10 6Q26 0 30 14Q18 18 10 6Z', fin, stroke(fl, 2.6));
    a += face({ x: -14, y: -6, s: 0.9, mood: 'surprised', look: -0.8, gap: 13 });
  } else {
    a += path('M22 0L40 -12Q37 0 40 12Z', fin, stroke(fl, 3));
    a += ellipse(0, 0, 26, 18, color, stroke(ln, 3.4));
    a += ellipse(-2, 7, 16, 7, '#FFF4D6');
    a += path('M4 4Q14 0 16 10Q8 12 4 4Z', fin, stroke(fl, 2.4));
    a += face({ x: -10, y: -4, s: 0.55, mood: 'happy', look: -0.8, gap: 12 });
  }
  return place(a, x, y, 1);
}

/** Sea snail on (x, base) carrying a spiral shell; faces right unless flipped. */
function seaSnail(x: number, base: number, s: number, color: string, flip = false): string {
  const skin = '#C9F0D8';
  const sl = darken(skin, 0.38);
  let a = sshadow(0, 0, 22, 4, 0.18);
  a += path('M-20 0Q-24 -8 -12 -8H16Q22 -12 26 -24', 'none', stroke(sl, 11)) + path('M-20 0Q-24 -8 -12 -8H16Q22 -12 26 -24', 'none', stroke(skin, 6));
  a += path('M24 -24L20 -36M27 -24L31 -36', 'none', stroke(sl, 2.4)) + circle(20, -37, 2.6, sl) + circle(31, -37, 2.6, sl);
  a += circle(27.5, -21, 1.8, sl);
  a += spiralShell(-2, -18, 0.82, color, { flip: true });
  return place(a, x, base, s, flip);
}

/** A frilly sea slug on (x, base), crawling right unless flipped. */
function seaSlug(x: number, base: number, s: number, flip: boolean): string {
  const color = '#C9AEFF';
  const ln = darken(color, 0.38);
  const spot = '#FFE38A';
  const body = 'M-48 0C-50 -14 -32 -26 -6 -26C20 -26 40 -20 46 -8Q50 0 40 2H-42Q-48 2 -48 0Z';
  let a = sshadow(0, 2, 50, 6, 0.18);
  // frilly skirt along the foot
  a += path('M-46 0Q-40 8 -32 2Q-24 8 -16 2Q-8 8 0 2Q8 8 16 2Q24 8 32 2Q40 8 46 -2Z', '#FFB8D6', stroke(darken('#FFB8D6', 0.34), 2.6));
  // gill tuft on the back
  a += path('M-34 -22Q-44 -40 -30 -36Q-28 -48 -20 -36Q-12 -44 -14 -28Z', '#FF9DC4', stroke(darken('#FF9DC4', 0.34), 2.6));
  a += path(body, color, stroke(ln, 3.4));
  for (const [dx, dy, r] of [[-26, -12, 4], [-10, -18, 3.4], [6, -12, 4], [-18, -4, 3], [20, -16, 3.2], [24, -6, 2.6]] as const) a += circle(dx, dy, r, spot, stroke(darken(spot, 0.3), 1.4));
  a += shine(-14, -20, 8, 3.4, -8, 0.5);
  // horns
  for (const [hx, tx] of [[26, 30], [36, 44]] as const) a += path(`M${hx} -20L${tx} -38`, 'none', stroke(ln, 6)) + path(`M${hx} -20L${tx} -38`, 'none', stroke('#FFB8D6', 3)) + circle(tx, -39, 3.4, '#FFB8D6', stroke(ln, 2));
  a += face({ x: 32, y: -10, s: 0.42, mood: 'happy', look: 1, gap: 11, blush: false });
  return place(a, x, base, s, flip);
}

/** A sea flower on a short stalk, blooming at (x, y), stalk to `base`. */
function seaFlower(x: number, y: number, base: number, color: string): string {
  const ln = '#2F7F6C';
  let a = path(`M${n(x)} ${n(base)}Q${n(x - 4)} ${n((y + base) / 2)} ${n(x)} ${n(y)}`, 'none', stroke(ln, 6)) + path(`M${n(x)} ${n(base)}Q${n(x - 4)} ${n((y + base) / 2)} ${n(x)} ${n(y)}`, 'none', stroke(R.kelp, 3));
  a += path(`M${n(x - 1)} ${n(base - 6)}Q${n(x - 14)} ${n(base - 16)} ${n(x - 12)} ${n(base - 22)}Q${n(x - 4)} ${n(base - 14)} ${n(x - 1)} ${n(base - 6)}Z`, R.kelp, stroke(ln, 2));
  a += flower(x, y, 14, color, '#FFF3C8');
  return a;
}

/** Oval ring of pebbles around a garden bed. */
function pebbleRing(cx: number, cy: number, rx: number, ry: number, count: number): string {
  const cols = ['#E7E2FA', '#FFE4EE', '#FFF1D6', '#DDF3EC'];
  let a = ellipse(cx, cy, rx, ry, '#F6D3A4', { opacity: 0.7 });
  for (let i = 0; i < count; i++) {
    const ang = (i / count) * Math.PI * 2;
    const px = cx + Math.cos(ang) * rx;
    const py = cy + Math.sin(ang) * ry;
    a += ellipse(px, py, 8, 5.5, cols[i % cols.length], stroke('#B9A8D8', 2));
  }
  return a;
}

/** Flat plate coral on (x, y): a round dome, or a five-pointed star. */
function plateCoral(x: number, y: number, kind: 'round' | 'star'): string {
  const color = '#FFB89A';
  const ln = darken(color, 0.34);
  let a = sshadow(x, y + 22, 40, 7, 0.2) + path(`M${x - 8} ${y + 22}V${y + 6}H${x + 8}V${y + 22}Z`, '#E7B98F', stroke(R.woodLine, 2.6));
  if (kind === 'round') {
    a += ellipse(x, y, 40, 24, color, stroke(ln, 3.6));
    for (const r of [28, 16]) a += ellipse(x, y - 1, r, r * 0.58, 'none', { ...stroke(darken(color, 0.14), 2.6), opacity: 0.8 });
    a += circle(x, y - 1, 4, lighten(color, 0.5));
  } else {
    a += g(star(0, 0, 40, color, { outline: ln, width: 3.6, inner: 0.52 }) + star(0, 0, 22, 'none', { outline: darken(color, 0.14), width: 2.6, inner: 0.52 }) + circle(0, 0, 4, lighten(color, 0.5)), { transform: `translate(${x} ${y}) scale(1 0.7)` });
  }
  a += shine(x - 18, y - 8, 7, 3.4, -12, 0.55);
  return a;
}

/** A tiny shrimp centred on (x, y), facing right unless flipped. */
function shrimp(x: number, y: number, s: number, flip = false): string {
  const c = '#FFB8B0';
  const ln = darken(c, 0.38);
  const d = 'M-16 6C-20 -6 -8 -14 4 -12C14 -10 18 -2 16 4';
  let a = path('M-16 6L-24 10L-20 2Z', c, stroke(ln, 2.2));
  a += path(d, 'none', stroke(ln, 11)) + path(d, 'none', stroke(c, 6.5));
  a += path('M-8 -10V-4M0 -12V-6M8 -10V-4', 'none', { ...stroke(ln, 1.6), opacity: 0.6 });
  a += path('M14 0Q26 -14 34 -18M14 2Q28 -6 36 -4', 'none', stroke(ln, 1.4));
  a += circle(11, -6, 2.4, ln) + circle(11.6, -6.6, 0.8, '#FFFFFF');
  return place(a, x, y, s, flip);
}

/* ------------------------------------------------------------------ level */

const snailPts = (extra: boolean): Point[] => (extra ? [...SNAILS, SNAIL_EXTRA] : SNAILS).map(([x, y]) => [x, y - 14] as Point);

export const level9: Level = {
  id: 'cc-9',
  title: 'The Great Coral Garden',
  findCount: 6,
  bigCount: 9,
  differences: [
    {
      id: 'puffer',
      kind: 'size',
      theme: 'size',
      hit: { type: 'circle', cx: PUFFER[0], cy: PUFFER[1], r: 64 },
      label: 'Big puffer or small puffer?',
      say: 'The pufferfish is all puffed up… and small again!',
    },
    {
      id: 'seahorse',
      kind: 'remove',
      theme: 'memory',
      hit: { type: 'rect', x: 544, y: 226, w: 78, h: 124 },
      label: 'Seahorse or no seahorse?',
      say: 'Marina is smelling the flowers… and now she is gone!',
    },
    {
      id: 'tubes',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'rect', x: 100, y: 218, w: 100, h: 94 },
      label: 'Yellow tubes or blue tubes?',
      say: 'Yellow tube coral… and blue tube coral!',
    },
    {
      id: 'shelby-face',
      kind: 'expression',
      theme: 'emotions',
      hit: { type: 'circle', cx: SHELBY[0], cy: 390, r: 66 },
      label: 'Laughing or surprised?',
      say: 'Shelby is laughing… and Shelby is surprised!',
    },
    {
      id: 'crab',
      kind: 'add',
      theme: 'nature',
      hit: { type: 'circle', cx: PINCH[0], cy: 536, r: 48 },
      label: 'Crab or no crab?',
      say: 'Pinch peeks out to help!',
    },
    {
      id: 'slug',
      kind: 'direction',
      theme: 'left-right',
      hit: { type: 'rect', x: 46, y: 514, w: 118, h: 68 },
      label: 'Crawling left or right?',
      say: 'The sea slug crawls one way… and the other way!',
    },
    // big-kid extras
    {
      id: 'snails',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 636, y: 352, w: 130, h: 60 },
      label: '2 snails and 3 snails',
      say: 'Two snails on the rock… and three!',
      count: { a: snailPts(false), b: snailPts(true) },
    },
    {
      id: 'bed',
      kind: 'pattern',
      theme: 'patterns',
      hit: { type: 'circle', cx: FLOWER_XS[BED_ODD], cy: 398, r: 30 },
      label: 'Yellow or pink flower?',
      say: 'Pink, yellow, blue… one flower breaks the pattern!',
    },
    {
      id: 'plate',
      kind: 'shape',
      theme: 'shapes',
      hit: { type: 'circle', cx: PLATE[0], cy: PLATE[1] + 4, r: 46 },
      label: 'Round coral or star coral?',
      say: 'A round coral… and a star-shaped coral!',
    },
    {
      id: 'drops',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: SPOUT[0] - 2, y: SPOUT[1] - 4, w: 76, h: 122 },
      label: '3 drops and 4 drops',
      say: 'Three water drops… and four!',
      count: { a: dropPts(3), b: dropPts(4) },
    },
  ],
  draw(c) {
    let s = defs(reefDefs());
    s += water({ surface: 28, seed: 4, rays: 5 });
    s += farReef(SAND_Y + 6, { color: '#A7DCE6', seed: 9, height: 60 });
    s += sand(SAND_Y, { seed: 33, wave: 10 });

    /* swimmers above the garden */
    const schoolCols = ['#FFE38A', '#9FD3FF', '#FFB8D6', '#A6EBCB', '#C9AEFF'];
    SCHOOL.forEach(([x, y], i) => (s += tinyFish(x, y, 0.8 * (i === 0 ? 1.08 : 1), schoolCols[i])));
    s += coralFish(424, 118, { s: 0.62, mood: 'joy', flip: true, bow: R.brights[2], look: -0.6 });
    s += puffer(PUFFER[0], PUFFER[1], !c.on('puffer'));
    s += bubble(520, 70, 6, 0.85) + bubble(534, 50, 4, 0.85) + bubble(300, 160, 5, 0.8);

    /* the back hedge of tall corals */
    s += kelp(18, 600, 540, { seed: 3, leaves: 8 }) + kelp(782, 600, 520, { seed: 7, leaves: 8 });
    s += fanCoral(72, 314, 0.95, R.lilac);
    s += tubeCoral(TUBES[0], TUBES[1], TUBES[2], c.pick('tubes', R.lemon, '#9FD3FF'), { tubes: 6 });
    s += branchCoral(268, 308, 0.86, R.coral);
    s += reefRock(370, 322, 118, 52, { moss: R.mint });
    s += brainCoral(370, 280, 0.6, '#9FD3FF');
    s += fanCoral(468, 314, 0.84, R.peach, { flip: true });
    s += branchCoral(624, 312, 0.78, '#A6EBCB', { flip: true });
    s += brainCoral(690, 316, 0.66, R.lilac);
    s += fanCoral(746, 318, 0.88, '#FF9DC4');
    s += seaGrass(318, 322, 0.6, R.kelp, 4) + seaGrass(520, 324, 0.6, R.mint, 4, { flip: true });
    if (!c.on('seahorse')) s += marina(MARINA[0], MARINA[1], { s: MARINA[2], mood: 'joy', look: -0.6, flip: true, flower: R.brights[0] });

    /* the bed of sea flowers (left) */
    const [bx, by] = BED;
    s += pebbleRing(bx, by, 98, 24, 22);
    // the pattern-breaking flower is drawn last so no neighbour covers it
    [...range(6).filter((i) => i !== BED_ODD), BED_ODD].forEach((i) => {
      const col = i === BED_ODD && c.on('bed') ? FLOWER_COLS[0] : FLOWER_COLS[i % 3];
      s += seaFlower(FLOWER_XS[i], 398 - (i % 2) * 6, by + 8, col);
    });
    s += shrimp(30, 352, 0.8) + shrimp(486, 478, 0.75, true) + scallop(612, 516, 0.5, R.peach, { rot: 10 });

    /* middle of the garden */
    s += branchCoral(456, 404, 0.46, R.lilac) + tubeCoral(400, 396, 0.4, R.peach, { tubes: 4 }) + seaGrass(492, 420, 0.5, R.kelp, 3);
    s += anemone(330, 340, 0.5, '#FFE38A', { tip: '#FFF8DA' });
    s += seaGrass(770, 520, 0.55, R.mint, 4, { flip: true }) + brainCoral(232, 318, 0.4, R.coral) + seaGrass(552, 384, 0.45, R.mint, 3) + starfish(436, 470, 13, R.lilac, { rot: 18 });

    /* the plate coral and the snail rock (right) */
    s += plateCoral(PLATE[0], PLATE[1], c.pick('plate', 'round', 'star'));
    s += reefRock(SNAIL_ROCK[0], SNAIL_ROCK[1], 150, 62, { holes: true });
    const snails = c.on('snails') ? [...SNAILS, SNAIL_EXTRA] : SNAILS;
    const snailCols = ['#FFB8D6', '#9FD3FF', '#FFE38A'];
    snails.forEach(([x, y], i) => (s += seaSnail(x, y, 1, snailCols[i], i === 1)));
    s += starfish(758, 468, 16, R.coral, { rot: 20 });
    s += tubeCoral(624, 470, 0.46, R.coral, { tubes: 3 });

    /* the watered sprout bed in front of Shelby */
    s += pebbleRing(430, 578, 66, 16, 16);
    s += branchCoral(404, 578, 0.34, R.coral) + tubeCoral(436, 580, 0.32, R.lilac, { tubes: 4 }) + brainCoral(466, 584, 0.3, R.lemon);

    /* Shelby the gardener with her shell watering can */
    const [sx, sy, ss] = SHELBY;
    s += shelby(sx, sy, {
      s: ss,
      pose: 'hold',
      mood: c.pick('shelby-face', 'joy', 'surprised'),
      scarf: R.mint,
      holding: place(shellCan('#9FD3FF'), CAN_LOCAL[0], CAN_LOCAL[1], CAN_LOCAL[2]),
      look: 0.6,
    });
    s += hatHop(sx, sy, ss, '#FFC7A8', c.on('shelby-face'));
    for (const [dx, dy] of dropPts(c.pick('drops', 3, 4))) s += drop(dx, dy, 11.5);

    /* front: the sea slug, an anemone with a clownfish, Pinch, shells */
    s += seaSlug(SLUG[0], SLUG[1], SLUG[2], c.on('slug'));
    s += anemone(562, 590, 0.74, '#FF9DB4', { tip: '#FFE7F0' });
    s += tinyFish(560, 534, 0.7, '#FFB070', { stripe: '#FFFFFF' });
    s += urchin(632, 590, 0.5, R.lilacDeep);
    if (c.on('crab')) s += pinch(PINCH[0], PINCH[1] - 8, { s: PINCH[2], pose: 'wave', mood: 'joy', shadow: false });
    s += path('M672 598Q676 568 704 566Q726 560 744 570Q770 572 772 598Z', '#DCD8F8', stroke(R.rockLine, 3.4)) + shine(690, 576, 6, 3, -20, 0.5);
    s += scallop(784, 584, 0.5, R.lilac, { rot: -14 }) + spiralShell(330, 588, 0.5, R.peach) + starfish(186, 588, 14, R.lemon, { rot: -12 });
    s += seaGrass(14, 600, 0.6, R.mint, 4);

    s += sparkle(352, 236, 6, '#FFFFFF', 0.9) + sparkle(580, 180, 6, '#FFFFFF', 0.9) + sparkle(120, 200, 5, '#FFFFFF', 0.9) + sparkle(470, 520, 5, '#FFF3B0');
    return s;
  },
  sticker: {
    id: 'st-cc-9',
    name: 'Gardener Shelby',
    draw: () =>
      defs(reefDefs()) +
      tubeCoral(166, 178, 0.6, R.lemon, { tubes: 4 }) +
      fanCoral(34, 170, 0.6, R.lilac) +
      shelby(96, 192, { s: 0.9, pose: 'hold', mood: 'joy', hat: '#FFC7A8', scarf: R.mint, holding: place(shellCan('#9FD3FF'), CAN_LOCAL[0], CAN_LOCAL[1], CAN_LOCAL[2]) }) +
      drop(170, 96, 7) +
      drop(178, 122, 7) +
      sparkle(30, 40, 8, '#FFE38A'),
  },
};
