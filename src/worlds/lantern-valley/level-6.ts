/**
 * Level 6 — Dumpling Stall.
 * Evening in the village: the lanterns are glowing and the little noodle & dumpling stall is
 * busy. Suki the cook waves from behind the counter, where bamboo steamers are stacked high,
 * the soup pot bubbles and a basket of peaches waits. Dumpling, the happiest customer, lifts a
 * dumpling with his chopsticks at his little table, and Ren cools down with her paper fan.
 * Practises counting (steamers, peaches), colours, shapes, patterns, sizes and feelings.
 */
import type { Level, Point } from '../../core/types.ts';
import { P, circle, darken, defs, ellipse, g, heart, lighten, linear, n, path, rect, shine, sparkle, stroke, url } from '../../art/kit.ts';
import { dumpling, ren, sparrow, suki } from './characters.ts';
import {
  V,
  blossom,
  handFan,
  house,
  lanternString,
  mistyMountains,
  moon,
  noodleBowl,
  paperLantern,
  peachBasket,
  peachBasketPoints,
  softGlow,
  steamCurl,
  steamedDumpling,
  steamer,
  teacup,
  teapot,
  valleyDefs,
  valleySky,
  vshadow,
} from './props.ts';

/* ------------------------------------------------------------------ layout */

/** Counter top (everything on the counter stands on this line) and the ground line. */
const TOP = 330;
const GROUND = 470;
/** Stall posts and awning. */
const POST_L = 62;
const POST_R = 538;
const AWN_X0 = 44;
const AWN_W = 512;
const AWN_Y = 126;
const STRIPES = 10;
/** The awning stripe that breaks the pattern. */
const ODD_STRIPE = 5;

/** Steamer stack on the counter (x, scale); 3 tiers, or 4 in the changed picture. */
const STEAM_X = 118;
const STEAM_S = 1;
const tierPts = (k: number): Point[] => Array.from({ length: k }, (_, i) => [STEAM_X, n(TOP - 22 * STEAM_S * (i + 0.5))] as Point);

/** Soup pot (x, scale) and the peach basket (x, scale). */
const POT: [number, number] = [404, 1];
const PEACH: [number, number] = [508, 1];
const PEACH_FRUIT = '#FF94A8';

/** Lantern hanging from the right roof tip (shape difference). */
const LANTERN: [number, number, number] = [594, 118, 0.8];

/** Suki behind the counter, Dumpling at his table, Ren in front. */
const SUKI: [number, number, number] = [300, 384, 1.05];
const DUMP: [number, number, number] = [712, 574, 1.1];
const REN: [number, number, number] = [150, 594, 0.8];
const FAN_PAW: Point = [REN[0] + 62 * REN[2], REN[1] - 110 * REN[2]];

const TABLE_Y = 500;
const BOWL: [number, number, number] = [586, 508, 0.8];

/* ------------------------------------------------------------------ local helpers */

/** Curved tile roof centred on x = 0: eave line at `ey`, half-width hw, height h. */
function tileRoof(hw: number, ey: number, h: number, color: string): string {
  const ln = darken(color, 0.36);
  const deep = darken(color, 0.16);
  const rw = hw * 0.55;
  const tip = hw + 12;
  const d = `M${n(-rw)} ${n(ey - h)}H${n(rw)}C${n(rw + hw * 0.14)} ${n(ey - h * 0.42)} ${n(hw * 0.8)} ${n(ey - 6)} ${n(tip)} ${n(ey - 14)}Q${n(tip - 2)} ${n(ey + 2)} ${n(hw - 8)} ${n(ey + 4)}H${n(-hw + 8)}Q${n(-tip + 2)} ${n(ey + 2)} ${n(-tip)} ${n(ey - 14)}C${n(-hw * 0.8)} ${n(ey - 6)} ${n(-rw - hw * 0.14)} ${n(ey - h * 0.42)} ${n(-rw)} ${n(ey - h)}Z`;
  let a = path(d, url('l6Roof'), stroke(ln, 3.4));
  const k = Math.max(4, Math.round(hw / 16));
  let tiles = '';
  for (let i = 1; i < k; i++) {
    const f = -1 + (2 * i) / k;
    tiles += `M${n(f * rw)} ${n(ey - h + 4)}Q${n(f * (rw + (hw - rw) * 0.35))} ${n(ey - h * 0.35)} ${n(f * (hw - 4))} ${n(ey)}`;
  }
  a += path(tiles, 'none', { ...stroke(deep, 2.4), opacity: 0.55 });
  a += path(`M${n(-hw + 6)} ${n(ey - 1)}H${n(hw - 6)}`, 'none', stroke(lighten(color, 0.4), 5));
  a += path(`M${n(-rw * 0.9)} ${n(ey - h + 6)}Q${n(-hw * 0.5)} ${n(ey - h * 0.4)} ${n(-hw * 0.82)} ${n(ey - 8)}`, 'none', { ...stroke('#FFFFFF', 3), opacity: 0.35 });
  a += rect(-rw - 8, ey - h - 9, (rw + 8) * 2, 11, 5.5, deep, stroke(ln, 3));
  a += path(`M${n(-rw - 8)} ${n(ey - h - 3)}c-9 0 -12 -12 -4 -15M${n(rw + 8)} ${n(ey - h - 3)}c9 0 12 -12 4 -15`, 'none', stroke(ln, 3.4));
  return a;
}

/** Striped awning with a scalloped edge; `colors` gives each stripe's colour. */
function awning(colors: string[]): string {
  const sw = AWN_W / colors.length;
  let s = '';
  colors.forEach((c, i) => {
    const x = AWN_X0 + i * sw;
    s += path(`M${n(x)} ${AWN_Y}H${n(x + sw)}V${AWN_Y + 30}Q${n(x + sw / 2)} ${AWN_Y + 50} ${n(x)} ${AWN_Y + 30}Z`, c, stroke(darken(V.red, 0.36), 2.4));
  });
  s += path(`M${AWN_X0} ${AWN_Y}H${AWN_X0 + AWN_W}`, 'none', stroke(darken(V.red, 0.36), 3.4));
  s += path(`M${AWN_X0 + 4} ${AWN_Y + 6}H${AWN_X0 + AWN_W - 4}`, 'none', { ...stroke('#FFFFFF', 2.4), opacity: 0.4 });
  return s;
}

/** Split door curtain panel (noren) from x, `w` wide, with an optional little dumpling motif. */
function noren(x: number, w: number, color: string, motif: boolean): string {
  const ln = darken(color, 0.34);
  let s = path(`M${n(x)} 176H${n(x + w)}V212Q${n(x + w / 2)} 217 ${n(x)} 212Z`, color, stroke(ln, 2.2));
  s += path(`M${n(x + 3)} 205Q${n(x + w / 2)} 210 ${n(x + w - 3)} 205`, 'none', { ...stroke(lighten(color, 0.4), 2), opacity: 0.8 });
  if (motif) s += steamedDumpling(x + w / 2, 202, 0.42, { color: '#FFFFFF' });
  return s;
}

/** Shallow soup pot on (x, base) with a ladle; ≈ 96 wide × 62 tall at s = 1. */
function soupPot(x: number, base: number, s = 1): string {
  const c = '#8FB3EA';
  const ln = darken(c, 0.4);
  let a = vshadow(0, 0, 46, 5);
  a += path('M-40 -48C-42 -14 -30 -2 0 -2C30 -2 42 -14 40 -48Z', c, stroke(ln, 3));
  a += path('M-38 -36Q0 -28 38 -36', 'none', stroke('#FFFFFF', 3.4)) + path('M-36 -24Q0 -16 36 -24', 'none', { ...stroke(lighten(c, 0.4), 2.4), opacity: 0.8 });
  for (const sx of [-1, 1]) a += path(`M${sx * 40} -40q${sx * 12} 0 ${sx * 12} 8q0 6 ${sx * -10} 6`, 'none', stroke(ln, 5)) + path(`M${sx * 40} -40q${sx * 12} 0 ${sx * 12} 8q0 6 ${sx * -10} 6`, 'none', stroke(c, 2.4));
  a += ellipse(0, -48, 42, 9, lighten(c, 0.35), stroke(ln, 2.8)) + ellipse(0, -47, 36, 6, '#FFD99A');
  a += circle(-12, -48, 4, '#FFFFFF', stroke('#F2A0B8', 1.4)) + circle(10, -46, 3, '#86D08E') + circle(20, -49, 2.6, '#86D08E');
  // ladle resting in the soup
  a += path('M18 -50L44 -86', 'none', stroke(V.woodLine, 6)) + path('M18 -50L44 -86', 'none', stroke(V.wood, 3));
  a += shine(-24, -30, 6, 3, -20, 0.55);
  return g(a, { transform: `translate(${n(x)} ${n(base)})${s !== 1 ? ` scale(${n(s)})` : ''}` });
}

/** A ladle held up: handle from the paw (x, y) to a little cup at the top. */
function ladle(x: number, y: number): string {
  const tx = x - 18;
  const ty = y - 44;
  return (
    path(`M${x} ${y}L${tx} ${ty}`, 'none', stroke(V.woodLine, 6.4)) +
    path(`M${x} ${y}L${tx} ${ty}`, 'none', stroke(V.wood, 3.2)) +
    path(`M${tx - 11} ${ty - 2}Q${tx - 10} ${ty + 12} ${tx} ${ty + 12}Q${tx + 10} ${ty + 12} ${tx + 11} ${ty - 2}Z`, '#C9D6F2', stroke('#7F8FC0', 2.4))
  );
}

/** Chopsticks lifting a dumpling, held in a paw at (x, y), pointing up-left. */
function chopsticksWithDumpling(x: number, y: number): string {
  const d = `M${x + 4} ${y + 6}L${x - 30} ${y - 40}M${x + 10} ${y + 2}L${x - 22} ${y - 44}`;
  return path(d, 'none', stroke(darken(V.red, 0.38), 5)) + path(d, 'none', stroke(V.red, 2.6)) + steamedDumpling(x - 26, y - 28, 0.5, { mood: 'joy' });
}

/** A hanging tablecloth from x0 to x1 under the table top at y, `h` deep, with a scalloped hem and dots. */
function tableCloth(x0: number, x1: number, y: number, h: number): string {
  const c = '#D8C6FF';
  const ln = darken(c, 0.36);
  const k = 7;
  const w = (x1 - x0) / k;
  let hem = '';
  for (let i = k; i > 0; i--) hem += `Q${n(x0 + (i - 0.5) * w)} ${n(y + h + 9)} ${n(x0 + (i - 1) * w)} ${n(y + h)}`;
  let s = path(`M${x0} ${y}H${x1}V${y + h}${hem}Z`, c, stroke(ln, 2.6));
  for (let i = 0; i < k; i++) s += circle(x0 + (i + 0.5) * w, y + h * 0.5, 4, '#FFFFFF', { opacity: 0.85 });
  s += path(`M${x0 + 4} ${y + 6}H${x1 - 4}`, 'none', { ...stroke(darken(c, 0.12), 3), opacity: 0.4 });
  return s;
}

/** Little round wooden stool with a cushion, on (x, base). */
function stool(x: number, base: number, cushion: string): string {
  const ln = V.woodLine;
  let s = vshadow(x, base, 30, 6, 0.18);
  s += path(`M${x - 18} ${base}L${x - 14} ${base - 30}M${x + 18} ${base}L${x + 14} ${base - 30}M${x} ${base + 2}V${base - 30}`, 'none', stroke(ln, 8)) + path(`M${x - 18} ${base}L${x - 14} ${base - 30}M${x + 18} ${base}L${x + 14} ${base - 30}M${x} ${base + 2}V${base - 30}`, 'none', stroke(V.wood, 4));
  s += ellipse(x, base - 32, 28, 9, V.woodDeep, stroke(ln, 2.6)) + ellipse(x, base - 35, 28, 9, lighten(V.wood, 0.2), stroke(ln, 2.6));
  s += ellipse(x, base - 40, 22, 8, cushion, stroke(darken(cushion, 0.34), 2.4)) + ellipse(x - 7, base - 43, 7, 2.6, '#FFFFFF', { opacity: 0.6 });
  return s;
}

/** Rows of rounded paving stones from `y0` down to the bottom of the picture. */
function paving(y0: number): string {
  let s = rect(-10, y0, 820, 620 - y0, 0, url('l6Ground'));
  const rows = [y0 + 12, y0 + 40, y0 + 74, y0 + 114];
  rows.forEach((ry, j) => {
    const h = 14 + j * 6;
    const w = 56 + j * 14;
    const off = (j % 2) * (w / 2) - 20;
    for (let x = off; x < 820; x += w + 10) s += rect(x, ry, w, h, h / 2.4, '#F0D5B4', { ...stroke('#DDB98F', 2), opacity: 0.85 });
  });
  return s;
}

/* ------------------------------------------------------------------ level */

const RED = V.red;
const CREAM = '#FFF6E6';

export const level6: Level = {
  id: 'lv-6',
  title: 'Dumpling Stall',
  findCount: 5,
  bigCount: 8,
  differences: [
    {
      id: 'steamers',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 64, y: 168, w: 110, h: 170 },
      label: '3 steamers and 4 steamers',
      say: 'Three bamboo steamers… and four!',
      count: { a: tierPts(3), b: tierPts(4) },
    },
    {
      id: 'bowl',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'rect', x: 544, y: 460, w: 84, h: 56 },
      label: 'Blue bowl or pink bowl?',
      say: "Dumpling's noodle bowl is blue… and pink!",
    },
    {
      id: 'dumpling-face',
      kind: 'expression',
      theme: 'emotions',
      hit: { type: 'circle', cx: DUMP[0], cy: 426, r: 70 },
      label: 'Laughing or heart eyes?',
      say: 'Dumpling is laughing… and he loves his dumplings!',
    },
    {
      id: 'lantern',
      kind: 'shape',
      theme: 'shapes',
      hit: { type: 'rect', x: 564, y: 112, w: 60, h: 128 },
      label: 'Round or tall lantern?',
      say: 'A round lantern… and a tall lantern!',
    },
    {
      id: 'peaches',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 466, y: 240, w: 86, h: 98 },
      label: '3 peaches and 5 peaches',
      say: 'Three peaches in the basket… and five!',
      count: { a: peachBasketPoints(PEACH[0], TOP, PEACH[1], 3), b: peachBasketPoints(PEACH[0], TOP, PEACH[1], 5) },
    },
    // big-kid extras
    {
      id: 'awning',
      kind: 'pattern',
      theme: 'patterns',
      hit: { type: 'rect', x: AWN_X0 + (AWN_W / STRIPES) * ODD_STRIPE - 6, y: 118, w: AWN_W / STRIPES + 12, h: 60 },
      label: 'Stripe pattern mix-up',
      say: 'Red, white, red, white… oops, one stripe broke the pattern!',
    },
    {
      id: 'steam',
      kind: 'remove',
      theme: 'memory',
      hit: { type: 'rect', x: 362, y: 196, w: 88, h: 86 },
      label: 'Steamy pot or no steam?',
      say: 'The soup pot is steaming… and now it is not!',
    },
    {
      id: 'fan',
      kind: 'size',
      theme: 'size',
      hit: { type: 'rect', x: 150, y: 458, w: 104, h: 64 },
      label: 'Big fan or small fan?',
      say: "Ren's paper fan is big… and little!",
    },
  ],
  draw(c) {
    let s = defs(
      valleyDefs(),
      linear('l6Roof', [
        [0, '#A9DCC9'],
        [1, '#7FC2AA'],
      ]),
      linear('l6Ground', [
        [0, '#F7E2C6'],
        [1, '#F2D2AE'],
      ]),
      linear('l6Back', [
        [0, '#D9AE97'],
        [0.35, '#EBC9AE'],
        [1, '#F3DCC4'],
      ]),
    );

    /* ---------------- the evening sky and the village behind */
    s += valleySky({ time: 'sunset' });
    s += moon(730, 62, 26, { mood: 'calm' });
    for (const [x, y, r] of [
      [640, 34, 5],
      [778, 132, 4],
      [600, 92, 4],
    ] as const)
      s += sparkle(x, y, r, '#FFF6D6');
    s += mistyMountains(332, { time: 'sunset', seed: 8, height: 0.62 });
    s += rect(-10, 320, 820, 100, 0, url('lvGrassSet'));
    s += house(722, 414, 0.52, { lit: true, lanterns: ['#F47C86', '#FFD66B'], roof: '#86A9E0' });
    s += paving(410);
    s += lanternString(582, 114, 812, 84, 14, [
      { color: '#FFD66B', lit: true },
      { color: '#FF9EC4', lit: true, shape: 'oval' },
      { color: '#86DDB0', lit: true },
    ], { s: 0.5 });

    /* ---------------- the stall: posts, back wall, curtain and shelves */
    s += vshadow(300, GROUND + 2, 270, 12, 0.2);
    for (const px of [POST_L, POST_R]) s += path(`M${px} ${GROUND}V130`, 'none', stroke(V.woodLine, 15)) + path(`M${px} ${GROUND}V130`, 'none', stroke(V.wood, 9));
    s += rect(POST_L + 7, 160, POST_R - POST_L - 14, TOP - 158, 2, url('l6Back'), stroke(V.wallLine, 2.4));
    s += softGlow(300, 250, 120, '#FFE7A0', 0.8);
    s += rect(POST_L + 7, 176, POST_R - POST_L - 14, 6, 0, P.ink, { opacity: 0.08 });
    s += rect(150, 172, 300, 6, 3, V.woodDeep, stroke(V.woodLine, 2));
    ['#8EC8FF', '#8EC8FF', '#8EC8FF', '#8EC8FF'].forEach((col, i) => (s += noren(152 + i * 74, 70, col, i === 1 || i === 2)));
    // shelves with jars and bowls
    s += rect(78, 242, 94, 6, 2, V.woodDeep, stroke(V.woodLine, 2)) + rect(430, 244, 96, 6, 2, V.woodDeep, stroke(V.woodLine, 2));
    for (const [jx, jc] of [
      [446, '#FFC4D8'],
      [472, '#B9E3C8'],
      [508, '#FFE38A'],
    ] as const)
      s += rect(jx - 9, 220, 18, 24, 5, jc, stroke(darken(jc, 0.36), 2)) + rect(jx - 10, 215, 20, 6, 3, V.woodDeep, stroke(V.woodLine, 1.4));

    /* ---------------- Suki the cook */
    s += suki(SUKI[0], SUKI[1], { s: SUKI[2], pose: 'wave', mood: 'joy', towel: '#FFFFFF', shadow: false });
    s += ladle(Math.round(SUKI[0] + 64 * SUKI[2]), Math.round(SUKI[1] - 112 * SUKI[2]));

    /* ---------------- the counter and everything on it */
    s += rect(50, TOP - 4, 500, 14, 5, lighten(V.wood, 0.25), stroke(V.woodLine, 2.8));
    s += rect(58, TOP + 10, 484, GROUND - TOP - 10, 4, url('lvWood'), stroke(V.woodLine, 3));
    for (const px of [72, 214, 398]) s += rect(px, TOP + 26, 130, GROUND - TOP - 46, 6, lighten(V.wood, 0.3), stroke(V.woodLine, 2.2));
    s += circle(300, 400, 30, RED, stroke(darken(RED, 0.36), 3)) + circle(300, 400, 23, '#FFF8EE', stroke(darken(RED, 0.2), 2)) + steamedDumpling(300, 414, 0.62, { mood: 'happy' });
    s += blossom(137, 400, 12, '#FFC4D8') + blossom(463, 400, 12, '#FFC4D8');

    s += steamer(STEAM_X, TOP, STEAM_S, { tiers: c.pick('steamers', 3, 4), steam: true });
    s += teapot(222, TOP, 0.52, { color: '#FFB3C6', pattern: 'dots' });
    s += teacup(176, TOP + 1, 0.8, { color: '#FFFFFF' });
    s += soupPot(POT[0], TOP, POT[1]);
    if (!c.on('steam')) s += steamCurl(POT[0] - 22, 276, 0.86) + steamCurl(POT[0], 268, 0.94, { flip: true }) + steamCurl(POT[0] + 22, 278, 0.84);
    s += peachBasket(PEACH[0], TOP, PEACH[1], { count: c.pick('peaches', 3, 5), fruit: PEACH_FRUIT });

    /* ---------------- awning, roof and the corner lanterns */
    const stripes = Array.from({ length: STRIPES }, (_, i) => (i % 2 ? CREAM : RED));
    if (c.on('awning')) stripes[ODD_STRIPE] = RED;
    s += g(tileRoof(282, 128, 58, '#9FD3C0'), { transform: 'translate(300 0)' });
    s += circle(300, 46, 22, RED, stroke(darken(RED, 0.36), 3)) + circle(300, 46, 16, '#FFF8EE', stroke(darken(RED, 0.2), 1.6)) + steamedDumpling(300, 56, 0.4);
    s += awning(stripes);
    s += softGlow(30, 156, 44, '#FFE7A0', 1) + softGlow(LANTERN[0], 168, 48, '#FFE7A0', 1);
    s += paperLantern(30, 120, 0.72, { color: '#F47C86', cord: 6, lit: true, glow: false, pattern: 'flower' });
    s += paperLantern(LANTERN[0], LANTERN[1], LANTERN[2], { color: '#FFAE6B', cord: 6, lit: true, glow: false, pattern: 'stripes', shape: c.pick('lantern', 'round', 'tall') });

    /* ---------------- Dumpling's table */
    const love = c.on('dumpling-face');
    s += dumpling(DUMP[0], DUMP[1], { s: DUMP[2], pose: 'wave', mood: love ? 'love' : 'joy', flip: true, scarf: '#FFD66B' });
    s += chopsticksWithDumpling(Math.round(DUMP[0] - 68 * DUMP[2]), Math.round(DUMP[1] - 116 * DUMP[2]));
    if (love) s += heart(676, 388, 12, '#FF7F9E', stroke('#C2506E', 2.4)) + heart(712, 368, 10.5, '#FF9DB4', stroke('#C2506E', 2.2)) + heart(750, 388, 12, '#FF7F9E', stroke('#C2506E', 2.4));
    s += vshadow(670, 572, 124, 9, 0.18);
    for (const lx of [566, 776]) s += path(`M${lx} ${TABLE_Y + 10}V570`, 'none', stroke(V.woodLine, 11)) + path(`M${lx} ${TABLE_Y + 10}V570`, 'none', stroke(V.wood, 6));
    s += tableCloth(552, 790, TABLE_Y + 6, 46);
    s += rect(546, TABLE_Y - 4, 250, 16, 7, lighten(V.wood, 0.2), stroke(V.woodLine, 2.8)) + path(`M554 ${TABLE_Y + 1}H788`, 'none', { ...stroke('#FFFFFF', 2.4), opacity: 0.5 });
    s += noodleBowl(BOWL[0], BOWL[1], BOWL[2], { bowl: c.pick('bowl', '#8EC8FF', '#FFA8C6'), chopsticks: false, pattern: 'waves' });
    s += teacup(664, TABLE_Y + 8, 0.9, { color: '#FFE38A', steam: true });
    s += steamer(746, TABLE_Y + 8, 0.52, { tiers: 1, open: true, dumplings: 3, steam: false });

    /* ---------------- Ren with her fan, and the sparrows looking for crumbs */
    s += ren(REN[0], REN[1], { s: REN[2], pose: 'wave', mood: 'happy', look: 0.6, flower: '#FFC4D8' });
    s += handFan(FAN_PAW[0], FAN_PAW[1], c.pick('fan', 0.62, 0.4), { color: '#B9A2FF', pattern: 'blossom', rot: 12 });
    s += stool(408, 548, '#FF9EC4') + stool(492, 542, '#8EC8FF');
    s += sparrow(300, 588, 0.72) + sparrow(352, 584, 0.66, { flip: true }) + steamedDumpling(326, 590, 0.34);
    s += sparkle(20, 250, 6, '#FFF6D6') + sparkle(586, 300, 5, '#FFF6D6');
    return s;
  },
  sticker: {
    id: 'st-lv-6',
    name: 'Dumpling Trio',
    draw: () =>
      defs(valleyDefs()) +
      circle(100, 104, 84, '#FFE9DA', { opacity: 0.9 }) +
      steamer(100, 178, 1.5, { tiers: 1, open: true, dumplings: 0, steam: false }) +
      steamedDumpling(68, 150, 0.95, { mood: 'joy' }) +
      steamedDumpling(132, 150, 0.95, { mood: 'happy', look: -0.6 }) +
      steamedDumpling(100, 134, 1.05, { mood: 'love' }) +
      steamCurl(60, 96, 0.6) +
      steamCurl(140, 92, 0.6, { flip: true }) +
      sparkle(32, 62, 8, '#FFD66B') +
      sparkle(172, 60, 6, '#FFD66B'),
  },
};
