/**
 * Level 10 — Fireworks over the River.
 * A warm summer night on the river. Fireworks bloom over the misty mountains in every style
 * (a big peony, a dotty ring, a golden willow and little bursts with sparkly trails) and their
 * colours shimmer on the water. Ren, Dumpling and Suki watch from the red arched bridge,
 * waving paper fans, while Kumo glides past with a lantern in his beak. Lotus lanterns float
 * downstream, a duck family paddles under the bridge, Goldie leaps for joy and fireflies dance
 * over a picnic on the bank.
 * Practises colours, counting (lanterns, fireflies), shapes, patterns and left & right.
 */
import type { Level, Point } from '../../core/types.ts';
import { circle, darken, defs, ellipse, lighten, linear, mix, n, path, rect, rng, shine, sparkle, stroke, url } from '../../art/kit.ts';
import { dumpling, ducklingLine, goldie, kumo, ren, suki } from './characters.ts';
import {
  V,
  archBridge,
  bamboo,
  bridgeDeckPoint,
  cloudPine,
  firework,
  flowerBush,
  grassTuft,
  handFan,
  house,
  lilyPad,
  mistyMountains,
  moon,
  mooncake,
  paperLantern,
  place,
  reeds,
  ripples,
  skyStars,
  softGlow,
  teacup,
  teapot,
  valleyDefs,
  valleySky,
  vshadow,
} from './props.ts';

/* ------------------------------------------------------------------ layout */

/** Far shore line where the river begins. */
const SHORE = 282;

/** The red bridge: middle of its feet on the water line, and its scale. */
const BR = { x: 400, base: 478, s: 1.3 };
const deck = (t: number): Point => bridgeDeckPoint(BR.x, BR.base, BR.s, t);

/** The cast on the bridge (deck position t, scale). */
const REN_T = 0.24;
const DUM_T = 0.5;
const SUKI_T = 0.76;
const CAST_S = 0.66;
const DUM_S = 0.72;

/** Fireworks: [x, y, radius]. */
const PEONY: [number, number, number] = [128, 98, 60];
const RING: [number, number, number] = [338, 78, 42];
const WILLOW: [number, number, number] = [556, 108, 62];

const MOON: [number, number, number] = [722, 80, 30];
/** Kumo gliding with a lantern (body centre, scale). */
const KUMO: [number, number, number] = [650, 212, 0.5];
/** Goldie's leap on the right of the river. */
const GOLDIE: [number, number, number] = [706, 372, 0.5];

/** Lotus lanterns drifting on the left of the river; the fourth only floats in the changed picture. */
const LOTUS: Array<[number, number, string]> = [
  [52, 344, V.lanterns[0]],
  [132, 326, V.lanterns[2]],
  [150, 444, V.lanterns[3]],
  [76, 410, V.lanterns[4]],
];
const LOTUS_S = 0.92;

/** Duck family paddling in front of the bridge. */
const DUCKS: [number, number, number] = [490, 566, 0.7];

/** Fireflies over the reeds on the right bank; the last two only glow in the changed picture. */
const FLIES: Point[] = [
  [674, 494],
  [752, 482],
  [714, 542],
  [656, 560],
  [762, 552],
];

/** Picnic mat on the left bank. */
const MAT = { x: 116, y: 552, w: 190, h: 54 };

const lotusPts = (count: number): Point[] => LOTUS.slice(0, count).map(([x, y]) => [x, n(y - 24 * LOTUS_S)] as Point);
const flyPts = (count: number): Point[] => FLIES.slice(0, count);

/* ------------------------------------------------------------------ local helpers */

/** Big double firework: a peony with a burst inside it. */
function bigFirework(x: number, y: number, r: number, c1: string, c2: string): string {
  return firework(x, y, r, { style: 'peony', color: c1, color2: c2, rays: 16 }) + firework(x, y, r * 0.52, { style: 'burst', color: c2, color2: c1, rays: 10 });
}

/** Coloured shimmer of light on the water: short wavy dashes getting narrower downwards. */
function shimmer(x: number, y: number, rows: number, colors: string[], w = 28, gap = 7): string {
  const d = ['', ''];
  for (let i = 0; i < rows; i++) {
    const ww = w * (1 - i / (rows + 1.5));
    const yy = y + i * gap;
    d[i % 2] += `M${n(x - ww / 2)} ${n(yy)}q${n(ww / 4)} -3 ${n(ww / 2)} 0t${n(ww / 2)} 0`;
  }
  return d.map((dd, i) => (dd ? path(dd, 'none', { ...stroke(colors[i % colors.length], 3.2), opacity: 0.62 }) : '')).join('');
}

/** A pointed lotus petal from (0, 0) pointing up, rotated by `ang`. */
function lotusPetal(ang: number, len: number, w: number, fill: string, line: string, dy = 0): string {
  const d = `M0 0C${n(w)} ${n(-len * 0.3)} ${n(w * 0.7)} ${n(-len * 0.8)} 0 ${n(-len)}C${n(-w * 0.7)} ${n(-len * 0.8)} ${n(-w)} ${n(-len * 0.3)} 0 0Z`;
  return path(d, fill, { ...stroke(line, 2), transform: `translate(0 ${dy}) rotate(${ang})` });
}

/**
 * Floating lotus lantern on the water line (x, y): a glowing paper box on a lotus float, with its
 * light shimmering on the water below. ≈ 64 wide × 54 tall at s = 1.
 */
function lotusLantern(x: number, y: number, s: number, color: string): string {
  const ln = darken(color, 0.38);
  const paper = mix(color, '#FFF4D0', 0.32);
  const petal = '#FFD3E2';
  const pl = darken(petal, 0.32);
  let a = shimmer(0, 10, 4, [lighten(color, 0.25), '#FFF1B8'], 34, 6);
  a += circle(0, -24, 48, url('lvLanternGlow'));
  a += ellipse(0, 3, 34, 7, '#C9C6F2', { opacity: 0.45 });
  // back petals
  for (const ang of [-74, -48, 48, 74]) a += lotusPetal(ang, 24, 9, lighten(petal, 0.3), pl, 0);
  // the paper box
  a += path('M-14 -40H14L12 -6H-12Z', paper, stroke(ln, 2.6));
  a += ellipse(0, -22, 8, 11, '#FFF9DE', { opacity: 0.85 });
  a += path('M-6 -39L-5.5 -7M6 -39L5.5 -7', 'none', { ...stroke(ln, 1.4), opacity: 0.4 });
  a += path('M-14 -40H14L12 -6H-12Z', 'none', stroke(ln, 2.6));
  a += rect(-17, -45, 34, 6, 3, V.gold, stroke(V.goldDeep, 1.8));
  a += circle(0, -48, 2.8, V.gold, stroke(V.goldDeep, 1.2));
  a += path('M-10 -36Q-10 -26 -8 -14', 'none', { ...stroke('#FFFFFF', 2.2), opacity: 0.55 });
  // front petals
  for (const ang of [-62, -28, 28, 62]) a += lotusPetal(ang, 18, 8, petal, pl, 4);
  a += lotusPetal(0, 14, 8, petal, pl, 4);
  return place(a, x, y, s);
}

/** A soft glowing firefly with tiny wings. */
function firefly(x: number, y: number, k = 1): string {
  return (
    circle(x, y, 17 * k, '#FFF3A0', { opacity: 0.3 }) +
    circle(x, y, 10 * k, '#FFF6B8', { opacity: 0.55 }) +
    ellipse(x - 4 * k, y - 5 * k, 4.6 * k, 2.8 * k, '#FFFFFF', { opacity: 0.85, transform: `rotate(-35 ${n(x - 4 * k)} ${n(y - 5 * k)})` }) +
    ellipse(x + 4 * k, y - 5 * k, 4.6 * k, 2.8 * k, '#FFFFFF', { opacity: 0.85, transform: `rotate(35 ${n(x + 4 * k)} ${n(y - 5 * k)})` }) +
    circle(x, y, 4.6 * k, '#FFFDE8', stroke('#F2D36B', 1.4))
  );
}

/** A picnic mat in gentle perspective, striped or checked. */
function picnicMat(x: number, y: number, w: number, h: number, pattern: 'stripes' | 'checks'): string {
  const base = '#FFF3E6';
  const ac = '#B9A2FF';
  const ln = darken(ac, 0.35);
  const tl: Point = [x - w * 0.42, y - h / 2];
  const tr: Point = [x + w * 0.42, y - h / 2];
  const br: Point = [x + w / 2, y + h / 2];
  const bl: Point = [x - w / 2, y + h / 2];
  const lerp = (p: Point, q: Point, t: number): Point => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];
  const quad = (p: Point[], fill: string, op?: number) => path(`M${p.map(([px, py]) => `${n(px)} ${n(py)}`).join('L')}Z`, fill, { opacity: op });
  let a = vshadow(x, y + h / 2, w * 0.55, 8, 0.22);
  a += quad([tl, tr, br, bl], base);
  const k = 8;
  if (pattern === 'stripes') {
    for (let i = 1; i < k; i += 2) a += quad([lerp(tl, tr, i / k), lerp(tl, tr, (i + 1) / k), lerp(bl, br, (i + 1) / k), lerp(bl, br, i / k)], ac);
  } else {
    for (let i = 1; i < k; i += 2) a += quad([lerp(tl, tr, i / k), lerp(tl, tr, (i + 1) / k), lerp(bl, br, (i + 1) / k), lerp(bl, br, i / k)], ac, 0.55);
    const rows = 4;
    for (let j = 1; j < rows; j += 2) {
      const l0 = lerp(tl, bl, j / rows);
      const l1 = lerp(tl, bl, (j + 1) / rows);
      const r0 = lerp(tr, br, j / rows);
      const r1 = lerp(tr, br, (j + 1) / rows);
      a += quad([l0, r0, r1, l1], ac, 0.55);
    }
  }
  a += path(`M${n(tl[0])} ${n(tl[1])}L${n(tr[0])} ${n(tr[1])}L${n(br[0])} ${n(br[1])}L${n(bl[0])} ${n(bl[1])}Z`, 'none', stroke(ln, 3));
  // fringe along the front edge
  let fr = '';
  for (let i = 0; i <= 12; i++) {
    const [fx, fy] = lerp(bl, br, i / 12);
    fr += `M${n(fx)} ${n(fy + 2)}l0 6`;
  }
  a += path(fr, 'none', stroke(ln, 2));
  return a;
}

/** Wavy band of the far shore with a soft rim of light. */
function farShore(): string {
  const top = `M-10 ${SHORE - 14}Q100 ${SHORE - 24} 210 ${SHORE - 14}T420 ${SHORE - 16}T620 ${SHORE - 12}T820 ${SHORE - 18}`;
  return path(`${top}V${SHORE + 8}H-10Z`, url('lvGrassN')) + path(top, 'none', { ...stroke('#A3AEE0', 3), opacity: 0.8 });
}

/** The river from the far shore to the bottom of the picture. */
function riverWater(): string {
  const top = `M-10 ${SHORE}Q140 ${SHORE - 6} 300 ${SHORE}T620 ${SHORE}T820 ${SHORE - 2}`;
  let s = path(`${top}V610H-10Z`, url('lv10River'));
  s += path(top, 'none', stroke('#C9C6F2', 3.5));
  s += ripples(41, 12, { x: 10, y: SHORE + 16, w: 780, h: 290 }, '#C9C6F2');
  return s;
}

/** A character's fan held up in the raised paw (local coords of the 'wave' pose). */
const fanIn = (px: number, py: number, color: string, pattern: 'panels' | 'waves', accent = '#FFFFFF'): string => handFan(px, py, 1.02, { color, accent, pattern, rot: 22, ribs: 7 });

/* ------------------------------------------------------------------ level */

export const level10: Level = {
  id: 'lv-10',
  title: 'Fireworks over the River',
  findCount: 6,
  bigCount: 10,
  differences: [
    {
      id: 'firework',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'circle', cx: PEONY[0], cy: PEONY[1], r: 76 },
      label: 'Pink or mint firework?',
      say: 'A pink firework… and a mint green one!',
    },
    {
      id: 'lanterns',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 18, y: 286, w: 172, h: 186 },
      label: '3 lanterns and 4 lanterns',
      say: 'Three floating lanterns… and four!',
      count: { a: lotusPts(3), b: lotusPts(4) },
    },
    {
      id: 'moon',
      kind: 'shape',
      theme: 'shapes',
      hit: { type: 'circle', cx: MOON[0], cy: MOON[1], r: 50 },
      label: 'Thin moon or round moon?',
      say: 'A thin crescent moon… and a big round moon!',
    },
    {
      id: 'fan',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'rect', x: 406, y: 246, w: 104, h: 84 },
      label: 'Blue fan or pink fan?',
      say: "Dumpling's fan is blue… and pink!",
    },
    {
      id: 'goldie',
      kind: 'add',
      theme: 'memory',
      hit: { type: 'ellipse', cx: GOLDIE[0] - 6, cy: GOLDIE[1] + 8, rx: 80, ry: 66 },
      label: 'Goldie jumping or hiding?',
      say: 'Goldie is hiding… and now she jumps for joy!',
    },
    {
      id: 'ducks',
      kind: 'direction',
      theme: 'left-right',
      hit: { type: 'rect', x: 300, y: 490, w: 244, h: 94 },
      label: 'Ducks swim left or right?',
      say: 'The ducks swim this way… and that way!',
    },
    // big-kid extras
    {
      id: 'ring',
      kind: 'shape',
      theme: 'shapes',
      hit: { type: 'circle', cx: RING[0], cy: RING[1], r: 54 },
      label: 'Dotty or spiky firework?',
      say: 'A ring of dots… and a spiky burst!',
    },
    {
      id: 'mat',
      kind: 'pattern',
      theme: 'patterns',
      hit: { type: 'rect', x: 20, y: 516, w: 196, h: 68 },
      label: 'Stripy or checked mat?',
      say: 'The picnic mat has stripes… and checks!',
    },
    {
      id: 'kumo',
      kind: 'direction',
      theme: 'left-right',
      hit: { type: 'rect', x: 536, y: 146, w: 232, h: 130 },
      label: 'Kumo flies left or right?',
      say: 'Kumo flies this way… and that way!',
    },
    {
      id: 'fireflies',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 628, y: 460, w: 156, h: 122 },
      label: '3 fireflies and 5 fireflies',
      say: 'Three fireflies… and five!',
      count: { a: flyPts(3), b: flyPts(5) },
    },
  ],
  draw(c) {
    let s = defs(
      valleyDefs(),
      linear('lv10River', [
        [0, '#8E8FD8'],
        [0.45, '#6F72C4'],
        [1, '#565DAE'],
      ]),
    );

    /* ---------------- night sky, moon and fireworks */
    s += valleySky({ time: 'night' });
    s += skyStars(31, 34, { x: 16, y: 12, w: 768, h: 190 });
    s += c.on('moon') ? moon(MOON[0], MOON[1], MOON[2], { mood: 'sleepy' }) : moon(MOON[0], MOON[1], MOON[2], { full: false });

    s += c.on('firework') ? bigFirework(PEONY[0], PEONY[1], PEONY[2], '#86DDB0', '#FFFFFF') : bigFirework(PEONY[0], PEONY[1], PEONY[2], '#FF9EC4', '#FFE38A');
    s += firework(RING[0], RING[1], RING[2], { style: c.pick('ring', 'ring', 'burst'), color: '#C9B8FF', color2: '#FFFFFF', rays: 14 });
    s += firework(WILLOW[0], WILLOW[1], WILLOW[2], { style: 'willow', color: '#FFE38A', color2: '#FFC48A', rays: 18 });
    s += firework(240, 172, 22, { style: 'burst', color: '#8EC8FF', color2: '#FFFFFF', rays: 10, trail: true });
    s += firework(448, 182, 20, { style: 'peony', color: '#FFAE6B', color2: '#FFE38A', rays: 10, trail: true });

    /* ---------------- the far shore: mountains and a little lit village */
    s += mistyMountains(SHORE - 10, { time: 'night', seed: 12, height: 0.56, layers: 2 });
    s += farShore();
    s += cloudPine(286, SHORE - 6, 0.3, { pads: 3, color: '#7FB7A8' });
    s += house(74, SHORE - 2, 0.3, { lit: true, storeys: 2 });
    s += house(196, SHORE - 6, 0.22, { lit: true, roof: '#79C2A8', windows: 'square' });
    s += house(612, SHORE - 6, 0.22, { lit: true, roof: '#B9A2FF' });
    s += house(730, SHORE - 2, 0.3, { lit: true, windows: 'square' });

    /* ---------------- the river, with light shimmering on it */
    s += riverWater();
    s += shimmer(74, SHORE + 8, 4, ['#FFE7A0'], 30) + shimmer(730, SHORE + 8, 4, ['#FFE7A0'], 30) + shimmer(196, SHORE + 6, 3, ['#FFE7A0'], 20) + shimmer(612, SHORE + 6, 3, ['#FFE7A0'], 20);
    s += shimmer(556, SHORE + 12, 5, ['#FFE38A', '#FFC48A'], 40) + shimmer(240, SHORE + 30, 3, ['#8EC8FF', '#FFFFFF'], 22) + shimmer(448, SHORE + 22, 3, ['#FFAE6B', '#FFE38A'], 22);
    s += lotusLantern(330, 314, 0.5, V.lanterns[5]) + lotusLantern(470, 306, 0.46, V.lanterns[1]);

    /* ---------------- lotus lanterns drifting on the left */
    LOTUS.slice(0, c.pick('lanterns', 3, 4)).forEach(([x, y, col]) => (s += lotusLantern(x, y, LOTUS_S, col)));

    /* ---------------- Goldie leaps on the right */
    s += lotusLantern(772, 330, 0.62, V.lanterns[6]) + lotusLantern(648, 446, 0.7, V.lanterns[1]);
    if (c.on('goldie')) {
      s += ellipse(GOLDIE[0] - 30, GOLDIE[1] + 46, 40, 8, '#C9C6F2', { opacity: 0.6 }) + path(`M${GOLDIE[0] - 66} ${GOLDIE[1] + 46}q12 -8 24 0M${GOLDIE[0] + 4} ${GOLDIE[1] + 48}q10 -7 20 0`, 'none', { ...stroke('#FFFFFF', 2.6), opacity: 0.85 });
      s += goldie(GOLDIE[0], GOLDIE[1], { pose: 'jump', s: GOLDIE[2], mood: 'joy', spots: 3, flip: true });
    }

    /* ---------------- the cast on the bridge, waving fans (drawn behind the railing) */
    const [rx, ry] = deck(REN_T);
    s += ren(rx, ry, { s: CAST_S, pose: 'wave', mood: 'joy', flip: true, scarf: '#86DDB0', shadow: false, holding: fanIn(62, -110, '#86DDB0', 'waves') });
    const [dx, dy] = deck(DUM_T);
    s += dumpling(dx, dy, { s: DUM_S, pose: 'wave', mood: 'joy', shadow: false, holding: fanIn(68, -116, c.pick('fan', '#8EC8FF', '#FF9EC4'), 'panels') });
    const [sx, sy] = deck(SUKI_T);
    s += suki(sx, sy, { s: CAST_S, pose: 'wave', mood: 'joy', shadow: false, flower: '#FFC4D8', holding: fanIn(64, -112, '#FFD66B', 'waves', '#FF8FB1') });
    s += archBridge(BR.x, BR.base, BR.s, { posts: 8, reflection: true });
    for (const [t, col] of [
      [0.09, V.lanterns[0]],
      [0.37, V.lanterns[2]],
      [0.63, V.lanterns[3]],
      [0.91, V.lanterns[4]],
    ] as const) {
      const [lx, ly] = deck(t);
      s += paperLantern(lx, ly - 31 * BR.s, 0.36 * BR.s, { color: col, cord: 4, lit: true, glow: true });
    }
    s += lotusLantern(316, 470, 0.66, V.lanterns[6]) + lotusLantern(482, 474, 0.62, V.lanterns[0]);

    /* ---------------- Kumo glides past with a lantern */
    const kumoLantern = paperLantern(150, -16, 0.8, { color: V.lanterns[1], cord: 22, lit: true, pattern: 'flower', shape: 'oval' });
    s += kumo(KUMO[0], KUMO[1], { pose: 'fly', s: KUMO[2], mood: 'joy', flip: !c.on('kumo'), holding: kumoLantern });

    /* ---------------- the duck family paddling in front of the bridge */
    const [mx, mb, ms] = DUCKS;
    const span = 92 * ms + 2 * 52 * ms;
    s += c.on('ducks') ? ducklingLine(mx - span, mb, { count: 3, s: ms, mama: true, swim: true, flip: true, mood: 'joy' }) : ducklingLine(mx, mb, { count: 3, s: ms, mama: true, swim: true, mood: 'joy' });
    s += lilyPad(276, 590, 0.8, { flower: '#FFC4D8', rot: 20 }) + lilyPad(574, 594, 0.7, { rot: 70 });

    /* ---------------- the left bank: a picnic for watching the fireworks */
    s += path('M-10 474C80 468 196 488 248 530C270 550 282 578 286 610H-10Z', url('lvGrassN'));
    s += path('M-10 474C80 468 196 488 248 530C270 550 282 578 286 610', 'none', { ...stroke('#A3AEE0', 4), opacity: 0.9 });
    s += grassTuft(20, 500, 0.8, '#4F5C9E') + grassTuft(236, 560, 0.9, '#4F5C9E');
    s += picnicMat(MAT.x, MAT.y, MAT.w, MAT.h, c.pick('mat', 'stripes', 'checks'));
    s += teapot(76, 560, 0.46, { color: '#9FD3C0', pattern: 'blossom', steam: true });
    s += teacup(122, 566, 0.7, { color: '#FFC4D8' }) + teacup(148, 548, 0.62, { color: '#FFE38A' });
    s += ellipse(180, 566, 24, 7, '#FFFFFF', stroke('#B9AFD6', 2.4)) + mooncake(172, 566, 12) + mooncake(190, 562, 11, { pattern: 'petals' });

    /* ---------------- the right bank: reeds, flowers, fireflies and bamboo */
    s += path('M810 456C730 460 652 490 612 532C592 554 582 584 578 610H810Z', url('lvGrassN'));
    s += path('M810 456C730 460 652 490 612 532C592 554 582 584 578 610', 'none', { ...stroke('#A3AEE0', 4), opacity: 0.9 });
    s += reeds(634, 566, 0.78, { color: '#7FB7A8' }) + reeds(700, 500, 0.6, { color: '#7FB7A8', flip: true });
    s += bamboo(774, 488, 270, { stalks: 2, seed: 7, color: '#8FC8A0', leaf: '#7FBF98', flip: true });
    s += flowerBush(722, 604, 0.62, { flowers: 3, leaf: '#7FB7A8', flower: '#FFC4D8' });
    s += grassTuft(770, 596, 0.9, '#4F5C9E');
    FLIES.slice(0, c.pick('fireflies', 3, 5)).forEach(([x, y]) => (s += firefly(x, y)));

    /* ---------------- fireflies drifting everywhere, and a little sparkle */
    for (const [x, y, k] of [
      [36, 448, 0.7],
      [214, 470, 0.6],
      [262, 440, 0.55],
      [560, 448, 0.6],
      [604, 300, 0.5],
      [200, 300, 0.5],
      [24, 520, 0.6],
      [250, 590, 0.6],
    ] as const)
      s += firefly(x, y, k);
    const r = rng(10);
    for (const [x, y] of [
      [40, 210],
      [300, 230],
      [470, 232],
      [770, 220],
      [610, 30],
    ] as const)
      s += sparkle(x, y, 5 + r() * 4, '#FFF6D6', 0.9);
    return s;
  },
  sticker: {
    id: 'st-lv-10',
    name: 'Fan-Dancing Dumpling',
    draw: () =>
      defs(valleyDefs()) +
      circle(100, 100, 88, '#5B5AB0', { opacity: 0.9 }) +
      circle(100, 100, 88, 'none', stroke('#B48ECB', 4)) +
      firework(60, 62, 34, { style: 'peony', color: '#FF9EC4', color2: '#FFE38A', rays: 14 }) +
      firework(150, 52, 24, { style: 'ring', color: '#C9B8FF', color2: '#FFFFFF', rays: 12 }) +
      softGlow(100, 120, 60, '#FFE7A0', 0.6) +
      dumpling(92, 186, { s: 0.74, pose: 'wave', mood: 'joy', holding: fanIn(68, -116, '#8EC8FF', 'panels'), shadow: false }) +
      sparkle(30, 118, 7, '#FFF6D6') +
      sparkle(172, 120, 6, '#FFF6D6') +
      shine(66, 38, 14, 6, -30, 0.25),
  },
};

