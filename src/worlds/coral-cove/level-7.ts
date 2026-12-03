/**
 * Level 7 — Shelby's Birthday Bash.
 * An underwater birthday party on the reef. Shelby wears a party hat beside a three-tier sand
 * cake with candles; Inky holds a bunch of bubble balloons, Pinch toots a party horn, Marina
 * and Coral float by with bows and flowers, and Splash swoops in wearing his own party hat.
 * Shell bunting and kelp streamers hang across the water and confetti bubbles drift everywhere.
 */
import type { Level, Point } from '../../core/types.ts';
import { P, circle, darken, defs, ellipse, heart, lighten, n, path, range, rect, shine, sparkle, stroke } from '../../art/kit.ts';
import { coralFish, inky, marina, pinch, shelby, splash } from './characters.ts';
import {
  R,
  anemone,
  branchCoral,
  brainCoral,
  bubble,
  bubbleTrail,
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
  water,
} from './props.ts';

/* ------------------------------------------------------------------ layout */

const SAND_Y = 440;

/** Shell bunting: a gentle swag across the top of the water. */
const BUNT_Y = 58;
const BUNT_SAG = 44;
const buntY = (x: number): number => BUNT_Y + BUNT_SAG * (1 - ((x - 400) / 430) ** 2);
const BUNT_XS = range(12).map((i) => 38 + i * 66);
const BUNT_COLS = [R.coral, R.lemon, '#9FD3FF'];
/** Index of the bunting shell that breaks the pattern in the changed picture. */
const BUNT_ODD = 8;
const BUNT_S = 1.15;

/** Inky holds the balloons: knot point, and the balloon centres (the last one is the extra). */
const INKY: [number, number, number] = [112, 572, 0.9];
const KNOT: Point = [166, 334];
const BALLOONS: Array<[number, number, number, string]> = [
  [90, 226, 34, '#FFB8D6'],
  [166, 194, 37, '#B9F0D8'],
  [236, 240, 32, '#D8C6FF'],
];
const BALLOON_EXTRA: [number, number, number, string] = [146, 276, 29, '#FFE38A'];

/** Shelby (ground point, scale). */
const SHELBY: [number, number, number] = [300, 556, 1.1];

/** The sand cake. */
const CAKE: [number, number] = [470, 562];
const TIERS: Array<[number, number]> = [
  [184, 56],
  [138, 46],
  [94, 40],
];
const CAKE_TOP = CAKE[1] - TIERS.reduce((t, [, h]) => t + h, 0);
const candleXs = (count: number): number[] => range(count).map((i) => CAKE[0] + (i - (count - 1) / 2) * (count === 4 ? 20 : 17));

/** Pinch and his party horn (mouth point). */
const PINCH: [number, number, number] = [690, 590, 0.9];
const MOUTH: Point = [PINCH[0] - 4, PINCH[1] - 28 * PINCH[2]];

/** The present that changes size. */
const GIFT: [number, number] = [720, 484];

/** Coral the reef fish (direction difference). */
const CORAL: [number, number, number] = [716, 300, 0.74];

/* ------------------------------------------------------------------ local helpers */

/** Cone party hat standing on (x, y) (centre of its brim), tilted by rot. */
function partyHat(x: number, y: number, s: number, color: string, o: { rot?: number; dots?: string; pom?: string } = {}): string {
  const ln = darken(color, 0.34);
  const dots = o.dots ?? '#FFFFFF';
  let a = path('M-25 0L-2 -64Q0 -67 2 -64L25 0Q0 8 -25 0Z', color, stroke(ln, 3.4));
  for (const [dx, dy, r] of [
    [-9, -14, 4.2],
    [9, -26, 4],
    [-2, -44, 3.4],
    [12, -6, 3.6],
    [-16, -3, 3],
  ] as const)
    a += circle(dx, dy, r, dots, { opacity: 0.9 });
  a += path('M-14 -30L-4 -58', 'none', { ...stroke('#FFFFFF', 3.4), opacity: 0.5 });
  // frilly brim
  a += path('M-29 -1Q-24 -8 -18 -2Q-12 -8 -6 -2Q0 -8 6 -2Q12 -8 18 -2Q24 -8 29 -1Q24 6 18 3Q12 8 6 3Q0 8 -6 3Q-12 8 -18 3Q-24 6 -29 -1Z', '#FFFFFF', stroke('#CFC6E6', 2.4));
  // pom-pom
  const pom = o.pom ?? R.lemon;
  a += circle(0, -68, 8, pom, stroke(darken(pom, 0.3), 2.6)) + circle(-2.6, -70.6, 2.4, '#FFFFFF', { opacity: 0.9 });
  return place(a, x, y, s, false, o.rot ?? 0);
}

/** A tinted, see-through "bubble balloon" with a little knot. */
function bubbleBalloon(x: number, y: number, r: number, color: string): string {
  const ln = darken(color, 0.32);
  const ry = r * 1.1;
  return (
    path(`M${n(x - 5)} ${n(y + ry + 8)}L${n(x)} ${n(y + ry - 2)}L${n(x + 5)} ${n(y + ry + 8)}Z`, color, stroke(ln, 2.4)) +
    ellipse(x, y, r, ry, color, { ...stroke(ln, 3), opacity: 0.92 }) +
    ellipse(x, y, r - 5, ry - 5, 'none', { ...stroke('#FFFFFF', 2), opacity: 0.45 }) +
    path(`M${n(x - r * 0.62)} ${n(y - ry * 0.05)}A${n(r * 0.62)} ${n(ry * 0.62)} 0 0 1 ${n(x - r * 0.08)} ${n(y - ry * 0.62)}`, 'none', { ...stroke('#FFFFFF', Math.max(2.4, r * 0.15)), opacity: 0.9 }) +
    circle(x + r * 0.4, y + ry * 0.38, r * 0.1, '#FFFFFF', { opacity: 0.85 })
  );
}

/** Curly ribbon from a balloon knot down to a point. */
const ribbon = (x0: number, y0: number, x1: number, y1: number, color: string): string => {
  const mx = (x0 + x1) / 2;
  const my = (y0 + y1) / 2;
  return path(`M${n(x0)} ${n(y0)}Q${n(mx + 12)} ${n(my - 8)} ${n(mx)} ${n(my)}T${n(x1)} ${n(y1)}`, 'none', stroke(darken(color, 0.3), 2.4));
};

/** Three-tier sand cake standing on (x, base), with `candles` candles on top. */
function sandCake(x: number, base: number, candles: number): string {
  const sandFill = '#FFE2B6';
  const ln = R.sandLine;
  const icing = ['#FFB8D6', '#C9AEFF', '#A6EBCB'];
  let a = sshadow(x, base, 104, 10, 0.2);
  let y = base;
  TIERS.forEach(([w, h], i) => {
    const x0 = x - w / 2;
    const y0 = y - h;
    a += rect(x0, y0, w, h, 10, sandFill, stroke(ln, 3.6));
    // little speckles of sand
    for (let k = 0; k < Math.round(w / 22); k++) a += circle(x0 + 12 + k * 22 + (i % 2) * 8, y0 + h * 0.72 + (k % 2) * 6, 1.8, ln, { opacity: 0.45 });
    // dripping icing
    const ic = icing[i];
    const k = Math.round(w / 22);
    const step = w / k;
    let d = `M${n(x0)} ${n(y0 + 10)}Q${n(x0)} ${n(y0)} ${n(x0 + 10)} ${n(y0)}H${n(x0 + w - 10)}Q${n(x0 + w)} ${n(y0)} ${n(x0 + w)} ${n(y0 + 10)}V${n(y0 + 12)}`;
    for (let j = k - 1; j >= 0; j--) {
      const xa = x0 + step * (j + 1);
      const xb = x0 + step * j;
      const deep = j % 2 ? 9 : 16;
      d += `C${n(xa - 2)} ${n(y0 + 12 + deep)} ${n(xb + 2)} ${n(y0 + 12 + deep)} ${n(xb)} ${n(y0 + 12)}`;
    }
    d += 'Z';
    a += path(d, ic, stroke(darken(ic, 0.3), 3));
    a += path(`M${n(x0 + 12)} ${n(y0 + 5)}H${n(x0 + w * 0.4)}`, 'none', { ...stroke('#FFFFFF', 3), opacity: 0.6 });
    // decorations: shells on the bottom tier, pearls on the middle, a starfish on the top
    if (i === 0) for (const [dx, c] of [[-60, R.lilac], [0, R.coral], [60, R.lemon]] as const) a += scallop(x + dx, y0 + h * 0.62, 0.46, c);
    if (i === 1) for (const dx of [-44, -22, 0, 22, 44]) a += circle(x + dx, y0 + h * 0.64, 5, '#FFF7FB', stroke('#D9C7EA', 2)) + circle(x + dx - 1.6, y0 + h * 0.64 - 1.6, 1.6, '#FFFFFF');
    if (i === 2) a += starfish(x, y0 + h * 0.62, 12, R.peach, { dots: false });
    a += shine(x0 + 14, y0 + h * 0.5, 4, 8, -10, 0.45);
    y = y0;
  });
  // candles
  const cols = [R.brights[0], R.brights[2], R.brights[4], R.brights[3], R.brights[1]];
  candleXs(candles).forEach((cx, i) => {
    const c = cols[i % cols.length];
    const top = y - 30;
    a += circle(cx, top - 10, 13, '#FFF6C2', { opacity: 0.45 });
    a += rect(cx - 4.5, top, 9, 32, 3, c, stroke(darken(c, 0.32), 2.4));
    a += path(`M${n(cx - 4)} ${n(top + 9)}L${n(cx + 4)} ${n(top + 4)}M${n(cx - 4)} ${n(top + 20)}L${n(cx + 4)} ${n(top + 15)}`, 'none', { ...stroke('#FFFFFF', 2.4), opacity: 0.85 });
    a += path(`M${n(cx)} ${n(top)}V${n(top - 4)}`, 'none', stroke(P.ink, 1.8));
    a += path(`M${n(cx)} ${n(top - 18)}C${n(cx + 6)} ${n(top - 10)} ${n(cx + 5)} ${n(top - 4)} ${n(cx)} ${n(top - 4)}C${n(cx - 5)} ${n(top - 4)} ${n(cx - 6)} ${n(top - 10)} ${n(cx)} ${n(top - 18)}Z`, '#FFD66B', stroke('#F2A35E', 1.8));
    a += ellipse(cx, top - 8, 1.8, 3, '#FFFFFF', { opacity: 0.85 });
  });
  return a;
}

/** Wrapped present standing on (x, base). */
function present(x: number, base: number, w: number, h: number, box: string, ribbonC: string, o: { dots?: string; stripes?: string } = {}): string {
  const ln = darken(box, 0.34);
  const rl = darken(ribbonC, 0.32);
  const top = base - h;
  let a = sshadow(x, base, w * 0.62, 6, 0.2);
  a += rect(x - w / 2, top, w, h, 6, box, stroke(ln, 3.4));
  if (o.dots) for (const [fx, fy] of [[-0.3, 0.3], [0.3, 0.3], [-0.3, 0.75], [0.3, 0.75]]) a += circle(x + fx * w, top + fy * h, Math.max(2.4, w * 0.05), o.dots, { opacity: 0.9 });
  if (o.stripes) for (const fx of [-0.34, 0.34]) a += path(`M${n(x + fx * w)} ${n(top + 4)}V${n(base - 4)}`, 'none', { ...stroke(o.stripes, Math.max(3, w * 0.07)), opacity: 0.85 });
  a += rect(x - w / 2 - 4, top - 12, w + 8, 14, 5, lighten(box, 0.18), stroke(ln, 3.4));
  a += rect(x - 6, top - 12, 12, h + 12, 2, ribbonC, stroke(rl, 2.4));
  const bt = top - 12;
  a += path(`M${n(x)} ${n(bt)}C${n(x - 10)} ${n(bt - 20)} ${n(x - 30)} ${n(bt - 14)} ${n(x - 22)} ${n(bt)}Q${n(x - 12)} ${n(bt + 4)} ${n(x)} ${n(bt)}Z`, ribbonC, stroke(rl, 2.6));
  a += path(`M${n(x)} ${n(bt)}C${n(x + 10)} ${n(bt - 20)} ${n(x + 30)} ${n(bt - 14)} ${n(x + 22)} ${n(bt)}Q${n(x + 12)} ${n(bt + 4)} ${n(x)} ${n(bt)}Z`, ribbonC, stroke(rl, 2.6));
  a += circle(x, bt - 1, 5, lighten(ribbonC, 0.2), stroke(rl, 2.4));
  a += shine(x - w / 2 + 10, top + 12, 4, 8, -10, 0.5);
  return a;
}

/** Party horn at a mouth point, pointing left: blown out straight, or rolled up in a curl. */
function partyHorn(px: number, py: number, k: number, blown: boolean): string {
  const mx = 0;
  const my = 0;
  const a1 = '#FF9DC4';
  const a2 = '#FFE38A';
  const ln = darken(a1, 0.34);
  let a = rect(mx - 12, my - 4, 14, 8, 3, '#9FD3FF', stroke(darken('#9FD3FF', 0.34), 2.2));
  if (blown) {
    const x0 = mx - 12;
    const len = 66;
    const d = `M${n(x0)} ${n(my)}L${n(x0 - len)} ${n(my - 14)}`;
    a += path(d, 'none', stroke(ln, 13)) + path(d, 'none', stroke(a1, 8));
    for (let i = 1; i < 6; i += 2) {
      const t0 = i / 6;
      const t1 = (i + 1) / 6;
      a += path(`M${n(x0 - len * t0)} ${n(my - 14 * t0)}L${n(x0 - len * t1)} ${n(my - 14 * t1)}`, 'none', { ...stroke(a2, 8), 'stroke-linecap': 'butt' });
    }
    // frilly end
    const ex = x0 - len - 2;
    const ey = my - 14;
    a += path(`M${n(ex + 4)} ${n(ey - 6)}L${n(ex - 12)} ${n(ey - 14)}L${n(ex - 8)} ${n(ey - 4)}L${n(ex - 16)} ${n(ey)}L${n(ex - 8)} ${n(ey + 4)}L${n(ex - 12)} ${n(ey + 14)}L${n(ex + 4)} ${n(ey + 6)}Z`, a2, stroke(darken(a2, 0.3), 2.4));
    a += path(`M${n(x0 - 6)} ${n(my - 4)}L${n(x0 - len + 6)} ${n(my - 17)}`, 'none', { ...stroke('#FFFFFF', 2), opacity: 0.6 });
  } else {
    // rolled-up paper curl hanging below the mouthpiece
    const cx = mx - 24;
    const cy = my + 6;
    const d = `M${n(mx - 12)} ${n(my)}C${n(cx - 10)} ${n(cy - 12)} ${n(cx - 14)} ${n(cy + 8)} ${n(cx)} ${n(cy + 8)}C${n(cx + 8)} ${n(cy + 8)} ${n(cx + 8)} ${n(cy - 2)} ${n(cx + 1)} ${n(cy - 2)}`;
    a += path(d, 'none', stroke(ln, 11)) + path(d, 'none', stroke(a1, 6.5)) + path(d, 'none', { ...stroke(a2, 6.5), 'stroke-dasharray': '6 6', 'stroke-linecap': 'butt' });
  }
  return place(a, px, py, k);
}

/** Wavy kelp streamer hanging down from (x, y). */
function streamer(x: number, y: number, len: number, color: string, seed: number): string {
  const k = 5;
  const step = len / k;
  let d = `M${n(x)} ${n(y)}`;
  for (let i = 0; i < k; i++) d += `q${(i + seed) % 2 ? 9 : -9} ${n(step / 2)} 0 ${n(step)}`;
  const ln = darken(color, 0.34);
  const tipY = y + len;
  return (
    path(d, 'none', stroke(ln, 10)) +
    path(d, 'none', stroke(color, 5.5)) +
    path(`M${n(x)} ${n(tipY)}q-9 6 -4 14q5 -4 4 -14Zq9 6 4 14q-5 -4 -4 -14Z`, color, stroke(ln, 2.2))
  );
}

/** Small confetti bubble: a tinted dot with a shine. */
const confetti = (x: number, y: number, r: number, color: string): string => circle(x, y, r, color, stroke(darken(color, 0.25), 1.4)) + circle(x - r * 0.35, y - r * 0.35, r * 0.32, '#FFFFFF', { opacity: 0.85 });

/* ------------------------------------------------------------------ level */

const balloonPts = (list: Array<[number, number, number, string]>): Point[] => list.map(([x, y]) => [x, y] as Point);

export const level7: Level = {
  id: 'cc-7',
  title: "Shelby's Birthday Bash",
  findCount: 5,
  bigCount: 8,
  differences: [
    {
      id: 'balloons',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 40, y: 152, w: 200, h: 196 },
      label: '3 balloons and 4 balloons',
      say: 'Three bubble balloons… and four!',
      count: { a: balloonPts(BALLOONS), b: balloonPts([...BALLOONS, BALLOON_EXTRA]) },
    },
    {
      id: 'hat',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'circle', cx: 306, cy: 340, r: 46 },
      label: 'Pink hat or blue hat?',
      say: "Shelby's party hat is pink… and blue!",
    },
    {
      id: 'candles',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 420, y: 354, w: 100, h: 74 },
      label: '4 candles and 5 candles',
      say: 'Four birthday candles… and five!',
      count: { a: candleXs(4).map((x) => [x, CAKE_TOP - 16] as Point), b: candleXs(5).map((x) => [x, CAKE_TOP - 16] as Point) },
    },
    {
      id: 'inky-face',
      kind: 'expression',
      theme: 'emotions',
      hit: { type: 'circle', cx: INKY[0] + 4, cy: 482, r: 64 },
      label: 'Laughing or heart eyes?',
      say: 'Inky is laughing… and Inky has heart eyes!',
    },
    {
      id: 'gift',
      kind: 'size',
      theme: 'size',
      hit: { type: 'rect', x: 670, y: 398, w: 100, h: 96 },
      label: 'Big present or small present?',
      say: 'A big present… and a little present!',
    },
    // big-kid extras
    {
      id: 'bunting',
      kind: 'pattern',
      theme: 'patterns',
      hit: { type: 'circle', cx: BUNT_XS[BUNT_ODD], cy: buntY(BUNT_XS[BUNT_ODD]) + 22, r: 34 },
      label: 'Blue shell or pink shell?',
      say: 'Pink, yellow, blue… one shell breaks the pattern!',
    },
    {
      id: 'coral-dir',
      kind: 'direction',
      theme: 'left-right',
      hit: { type: 'rect', x: 648, y: 254, w: 132, h: 96 },
      label: 'Swimming left or right?',
      say: 'Coral swims one way… and the other way!',
    },
    {
      id: 'horn',
      kind: 'shape',
      theme: 'shapes',
      hit: { type: 'rect', x: 566, y: 516, w: 130, h: 70 },
      label: 'Horn curled or blown out?',
      say: "Pinch's party horn is curled up… and blown out!",
    },
  ],
  draw(c) {
    let s = defs(reefDefs());
    s += water({ surface: 34, seed: 7, rays: 5 });
    s += farReef(SAND_Y + 4, { color: '#A7DCE6', seed: 7, height: 64 });
    s += sand(SAND_Y, { seed: 12, wave: 12 });

    /* kelp posts at the edges hold up the bunting */
    s += kelp(22, 600, 560, { seed: 2, leaves: 9 }) + kelp(780, 600, 560, { seed: 5, leaves: 9 });
    s += kelp(60, 470, 150, { seed: 9, color: R.mint, leaves: 3 });

    /* shell bunting and kelp streamers */
    let line = `M-20 ${n(buntY(-20))}`;
    for (let x = 0; x <= 820; x += 20) line += `L${x} ${n(buntY(x))}`;
    s += path(line, 'none', stroke(R.woodLine, 5)) + path(line, 'none', { ...stroke('#F2D3A6', 2.6), 'stroke-dasharray': '5 3' });
    const streamCols = [R.kelp, R.mint, '#9FD3FF', R.kelp, '#C9AEFF', R.mint, R.kelp, '#9FD3FF', R.mint, R.kelp, '#C9AEFF'];
    BUNT_XS.slice(0, -1).forEach((x, i) => {
      const sx = x + 33;
      s += streamer(sx, buntY(sx), 44 + ((i * 37) % 3) * 16, streamCols[i], i);
    });
    BUNT_XS.forEach((x, i) => {
      const col = i === BUNT_ODD && c.on('bunting') ? R.coral : BUNT_COLS[i % 3];
      s += scallop(x, buntY(x) + 20 * BUNT_S, BUNT_S, col, { rot: 180 });
    });

    /* back reef: rocks and corals along the sand edge */
    s += reefRock(128, 470, 150, 70, { moss: R.mint });
    s += fanCoral(54, 470, 0.72, R.lilac);
    s += brainCoral(178, 452, 0.5, R.peach);
    s += branchCoral(756, 466, 0.66, R.coral, { flip: true });
    s += seaGrass(404, 452, 0.6, R.mint, 4) + seaGrass(640, 454, 0.5, R.kelp, 4, { flip: true });

    /* Splash swoops in wearing a party hat */
    s += splash(420, 222, { s: 0.58, mood: 'joy', flip: true });
    s += partyHat(420 - 60 * 0.58, 222 - 44 * 0.58, 0.62, R.lemon, { rot: 16, dots: '#FF9DC4', pom: '#9FD3FF' });
    s += bubbleTrail(512, 236, 3, 0.7, 3);

    /* presents on the sand behind the party */
    s += present(626, 492, 72, 58, '#FFB8D6', R.lemon, { dots: '#FFFFFF' });
    const [gx, gb] = GIFT;
    s += c.on('gift') ? present(gx, gb, 48, 40, '#A6EBCB', '#C9AEFF', { stripes: '#FFFFFF' }) : present(gx, gb, 72, 62, '#A6EBCB', '#C9AEFF', { stripes: '#FFFFFF' });

    /* Marina floats by with a flower; Coral swims past */
    s += marina(612, 372, { s: 0.72, mood: 'joy', flower: R.brights[0], look: -0.5, flip: true });
    const [cx, cy, cs] = CORAL;
    s += coralFish(cx, cy, { s: cs, flip: !c.on('coral-dir'), mood: 'joy', bow: R.brights[0], look: c.pick('coral-dir', -0.6, 0.6) });

    /* the balloons Inky is holding */
    const balloons = c.on('balloons') ? [...BALLOONS, BALLOON_EXTRA] : BALLOONS;
    for (const [bx, by, br, col] of balloons) s += ribbon(bx, by + br * 1.1 + 8, KNOT[0], KNOT[1], col);
    for (const [bx, by, br, col] of balloons) s += bubbleBalloon(bx, by, br, col);
    s += circle(KNOT[0], KNOT[1], 3.4, R.coralDeep);

    /* the guests on the sand */
    const [ix, iy, is] = INKY;
    const hand: Point = [ix + 74 * is, iy - 112 * is];
    s += path(`M${KNOT[0]} ${KNOT[1]}Q${KNOT[0] + 14} ${n((KNOT[1] + hand[1]) / 2)} ${n(hand[0])} ${n(hand[1])}`, 'none', stroke(darken(R.coral, 0.3), 2.4));
    s += inky(ix, iy, { s: is, pose: 'wave', mood: c.pick('inky-face', 'joy', 'love'), bow: R.brights[0] });
    if (c.on('inky-face')) s += heart(ix - 38, iy - 122, 11, '#FF7F9E', stroke('#C2506E', 2.6)) + heart(ix + 2, iy - 136, 14, '#FF9DB4', stroke('#C2506E', 2.6)) + heart(ix + 40, iy - 120, 10, '#FF7F9E', stroke('#C2506E', 2.6));

    /* the birthday cake */
    s += sandCake(CAKE[0], CAKE[1], c.pick('candles', 4, 5));

    /* the birthday turtle */
    const [sx, sy, ss] = SHELBY;
    s += shelby(sx, sy, { s: ss, pose: 'cheer', mood: 'joy', scarf: R.lilac });
    s += partyHat(sx + 6, sy - 164 * ss, 1.08, c.pick('hat', '#FF9DC4', '#8EC5FF'), { rot: 8, dots: '#FFFFFF', pom: R.lemon });

    /* Pinch toots his party horn */
    const [px, py, ps] = PINCH;
    s += pinch(px, py, { s: ps, pose: 'stand', mood: 'happy', flip: true, look: -1 });
    s += partyHorn(MOUTH[0], MOUTH[1], 1.2, c.on('horn'));

    /* sand details */
    s += starfish(214, 586, 20, R.lemon, { rot: 14 }) + scallop(400, 588, 0.6, R.lilac, { rot: -8 }) + spiralShell(572, 584, 0.6, R.peach);
    s += anemone(28, 600, 0.7, R.coral) + anemone(780, 600, 0.62, R.lilac, { flip: true });

    /* confetti bubbles drifting everywhere */
    const conf: Array<[number, number, number, string]> = [
      [300, 140, 5, R.brights[0]],
      [338, 186, 4, R.brights[1]],
      [262, 192, 4, R.brights[4]],
      [520, 160, 5, R.brights[3]],
      [560, 210, 4, R.brights[1]],
      [610, 170, 5, R.brights[2]],
      [370, 270, 4, R.brights[4]],
      [470, 300, 5, R.brights[0]],
      [540, 286, 4, R.brights[2]],
      [394, 330, 4, R.brights[1]],
      [690, 200, 4, R.brights[0]],
      [744, 182, 5, R.brights[4]],
      [40, 340, 4, R.brights[3]],
      [236, 376, 5, R.brights[1]],
      [664, 368, 4, R.brights[3]],
      [740, 386, 5, R.brights[2]],
    ];
    for (const [x, y, r, col] of conf) s += confetti(x, y, r, col);
    s += bubble(290, 240, 7, 0.85) + bubble(306, 214, 4.5, 0.85) + bubble(652, 132, 6, 0.85) + bubble(108, 128, 5, 0.85);
    s += sparkle(250, 116, 7, '#FFFFFF', 0.9) + sparkle(560, 130, 6, '#FFFFFF', 0.9) + sparkle(372, 400, 6, '#FFF3B0');
    return s;
  },
  sticker: {
    id: 'st-cc-7',
    name: 'Birthday Shelby',
    draw: () =>
      defs(reefDefs()) +
      bubbleBalloon(40, 52, 22, '#FFB8D6') +
      bubbleBalloon(166, 58, 20, '#B9F0D8') +
      shelby(100, 192, { s: 0.92, pose: 'cheer', mood: 'joy', scarf: R.lilac }) +
      partyHat(105, 192 - 164 * 0.92, 0.9, '#FF9DC4', { rot: 8, pom: R.lemon }) +
      confetti(30, 120, 5, R.brights[1]) +
      confetti(176, 120, 5, R.brights[2]) +
      confetti(150, 20, 4, R.brights[4]) +
      sparkle(62, 18, 7, '#FFE38A'),
  },
};
