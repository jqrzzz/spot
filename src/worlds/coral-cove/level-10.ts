/**
 * Level 10 — Rainy Day Rescue.
 * A split view on a rainy, windy day. Above the waves the rain streams sideways, the lighthouse
 * shines through the grey, a little sailboat bobs on the chop and seagulls ride the wind. Below
 * the surface all is calm: Splash (with a glowing lantern) and Shelby guide a lost school of baby
 * fish home through a swaying kelp tunnel to their mum's cosy anemone, while Pinch keeps dry(ish)
 * under a shell umbrella.
 * Practises counting (baby fish, seagulls), colours, weather, left & right and feelings.
 */
import type { Level, Point } from '../../core/types.ts';
import type { Mood } from '../../art/kit.ts';
import { P, circle, cloud, darken, defs, ellipse, face, heart, lighten, linear, n, path, rainbow, rect, scatter, shine, sparkle, stroke, url } from '../../art/kit.ts';
import { flower, pinch, shelby, splash, tinyFish } from './characters.ts';
import {
  R,
  anemone,
  branchCoral,
  brainCoral,
  bubble,
  farReef,
  kelp,
  lighthouseIsland,
  lightRays,
  palm,
  place,
  reefDefs,
  reefRock,
  sailboat,
  sand,
  scallop,
  seaGrass,
  softGlow,
  spiralShell,
  starfish,
  tubeCoral,
  wavelets,
} from './props.ts';

/* ------------------------------------------------------------------ layout */

/** The choppy waterline, and the far sea horizon above it. */
const WL = 206;
const HORIZON = 148;

/** Sailboat: x, waterline y, scale. */
const BOAT: [number, number, number] = [150, WL + 4, 0.76];
/** Rainbow rising from the sea: centre x, ground y, outer radius. */
const BOW: [number, number, number] = [322, HORIZON + 2, 76];
/** Seagulls: x, y, scale, wings up. The third only flies by in the changed picture. */
const GULLS: Array<[number, number, number, boolean]> = [
  [462, 106, 0.95, true],
  [540, 68, 0.85, false],
];
const GULL_EXTRA: [number, number, number, boolean] = [562, 132, 0.95, true];
/** Lighthouse island: x, base, scale. */
const LIGHT: [number, number, number] = [665, WL + 6, 0.72];

/** The kelp tunnel: left foot x, right foot x, base, top of the arch. */
const TUN = { x0: 196, x1: 420, base: 522, top: 262 };
/** Splash, leading the way through the tunnel (body centre), facing left. */
const SPL: [number, number, number] = [306, 345, 0.62];
/** The lantern Splash carries. */
const LAMP: [number, number] = [230, 382];
/** Shelby at the back of the group (shell centre), facing left. */
const SHEL: [number, number, number] = [662, 300, 0.8];
/** Pinch under his umbrella (ground point). */
const PIN: [number, number, number] = [680, 588, 0.72];
/** Mum fish waiting at home (body centre). */
const MUM: [number, number, number] = [108, 408, 2.0];
/** The shell on the tunnel floor. */
const SHELL: [number, number] = [300, 552];

/** The baby fish (centres), all swimming left; the sixth only joins in the changed picture. */
const BABIES: Array<[number, number, string]> = [
  [452, 340, R.lemon],
  [496, 324, R.coral],
  [500, 378, '#C9AEFF'],
  [544, 350, R.peach],
  [548, 398, '#FFB8D6'],
  [592, 374, R.lemon],
];
const BABY_S = 1.2;
const babyPts = (count: number): Point[] => BABIES.slice(0, count).map(([x, y]) => [x, y] as Point);

const gullPts = (list: Array<[number, number, number, boolean]>): Point[] => list.map(([x, y]) => [x, y + 2] as Point);

/* ------------------------------------------------------------------ local helpers */

/** A cute seagull centred on its body, facing right (≈ 96 wide at s = 1). */
function gull(x: number, y: number, s: number, o: { up?: boolean; flip?: boolean } = {}): string {
  const ln = '#77729F';
  const wing = '#ECEBF7';
  const tip = '#A9A4D0';
  const nearUp = 'M2 -6C-6 -28 -26 -42 -50 -40C-38 -32 -28 -18 -20 2Z';
  const farUp = 'M10 -10C14 -30 28 -44 48 -48C42 -32 34 -18 22 -4Z';
  const nearDown = 'M2 0C-8 10 -26 22 -50 20C-38 12 -28 2 -20 -8Z';
  const farDown = 'M12 -6C18 4 30 16 48 18C42 6 32 -4 22 -10Z';
  const near = o.up ? nearUp : nearDown;
  const far = o.up ? farUp : farDown;
  let a = '';
  a += path(far, darken(wing, 0.06), stroke(ln, 3));
  a += path(o.up ? 'M48 -48C44 -42 42 -38 40 -34' : 'M48 18C44 14 40 12 38 10', 'none', stroke(tip, 4));
  // tail
  a += path('M-22 0L-40 -8L-36 2L-40 12L-20 8Z', '#FFFFFF', stroke(ln, 3));
  // body + head
  a += path('M-26 2C-20 -10 -4 -14 10 -12C22 -10 30 -2 26 6C22 14 6 16 -8 14C-18 12 -24 8 -26 2Z', '#FFFFFF', stroke(ln, 3.2));
  a += circle(22, -12, 12, '#FFFFFF', stroke(ln, 3.2));
  a += path('M-22 6C-10 12 8 12 22 6', 'none', { ...stroke('#E3E1F2', 4), opacity: 0.9 });
  a += path('M32 -14L46 -10L32 -6Z', '#FFC35C', stroke(darken('#FFC35C', 0.34), 2.4));
  a += circle(25, -15, 2.8, P.ink) + circle(26, -16, 1, '#FFFFFF');
  a += ellipse(22, -8, 3.4, 2, P.blush, { opacity: 0.6 });
  a += path(near, wing, stroke(ln, 3));
  a += path(o.up ? 'M-50 -40C-44 -36 -40 -33 -36 -28' : 'M-50 20C-44 18 -40 16 -36 12', 'none', stroke(tip, 4));
  a += shine(-6, -6, 7, 3, -10, 0.6);
  return place(a, x, y, s, !!o.flip);
}

/** Wind-blown rain: slanted streaks scattered in a box (one path per layer, so it stays light). */
function rain(seed: number, count: number, box: { x: number; y: number; w: number; h: number }): string {
  const pts = scatter(seed, count, box, 24);
  let d1 = '';
  let d2 = '';
  pts.forEach(([x, y], i) => {
    const len = 12 + (i % 3) * 3;
    const seg = `M${n(x)} ${n(y)}l${n(len * 0.36)} ${n(len)}`;
    if (i % 4 === 0) d2 += seg;
    else d1 += seg;
  });
  return path(d1, 'none', { ...stroke('#FFFFFF', 2.6), opacity: 0.8 }) + path(d2, 'none', { ...stroke('#8FA2D8', 2.6), opacity: 0.7 });
}

/** The far, wind-ruffled sea between the horizon and the waterline, dimpled by rain. */
function seaBand(): string {
  let s = rect(0, HORIZON, 800, WL - HORIZON + 14, 0, url('l10Sea'));
  s += path(`M0 ${HORIZON}H800`, 'none', { ...stroke('#FFFFFF', 3), opacity: 0.7 });
  s += wavelets(12, 9, { x: 20, y: HORIZON + 12, w: 760, h: 34 });
  for (const [x, y, w] of [
    [70, 168, 12],
    [236, 180, 10],
    [420, 166, 12],
    [598, 182, 10],
    [760, 170, 11],
    [330, 192, 9],
  ])
    s += ellipse(x, y, w, w * 0.32, 'none', { ...stroke('#FFFFFF', 2), opacity: 0.6 });
  return s;
}

/** Calm water below a choppy, foamy waterline. */
function waterBody(): string {
  const k = 14;
  const w = 820 / k;
  let d = `M-10 ${WL}`;
  for (let i = 0; i < k; i++) d += `q${n(w * 0.32)} -15 ${n(w * 0.56)} -3q${n(w * 0.2)} 9 ${n(w * 0.44)} 3`;
  let s = path(`${d}V610H-10Z`, url('rfWater'));
  s += path(`M-10 ${WL + 2}H810V${WL + 20}H-10Z`, '#E6FFFB', { opacity: 0.45 });
  s += lightRays(23, 4, { w: 800, h: 300, top: WL + 6, opacity: 0.5 });
  s += path(d, 'none', stroke('#FFFFFF', 5));
  // foam flecks on the crests
  for (let i = 0; i < k; i++) {
    const cx = -10 + w * i + w * 0.5;
    s += circle(cx - 4, WL - 12, 3, '#FFFFFF') + circle(cx + 5, WL - 9, 2.2, '#FFFFFF', { opacity: 0.9 });
  }
  // raindrops plinking into the surface, seen from below
  for (const [x, y, r] of [
    [40, 226, 3],
    [262, 232, 3.5],
    [384, 222, 2.6],
    [470, 236, 3],
    [612, 228, 2.6],
    [740, 236, 3.2],
  ])
    s += circle(x, y, r, 'none', { ...stroke('#FFFFFF', 1.8), opacity: 0.8 });
  return s;
}

/** Point and tangent on the tunnel's cubic arch at t. */
function archAt(x0: number, x1: number, base: number, top: number, t: number): { x: number; y: number; tx: number; ty: number } {
  const c = (4 * top - base) / 3;
  const p = [
    [x0, base],
    [x0 - 10, c],
    [x1 + 10, c],
    [x1, base],
  ];
  const u = 1 - t;
  const x = u * u * u * p[0][0] + 3 * u * u * t * p[1][0] + 3 * u * t * t * p[2][0] + t * t * t * p[3][0];
  const y = u * u * u * p[0][1] + 3 * u * u * t * p[1][1] + 3 * u * t * t * p[2][1] + t * t * t * p[3][1];
  const tx = 3 * u * u * (p[1][0] - p[0][0]) + 6 * u * t * (p[2][0] - p[1][0]) + 3 * t * t * (p[3][0] - p[2][0]);
  const ty = 3 * u * u * (p[1][1] - p[0][1]) + 6 * u * t * (p[2][1] - p[1][1]) + 3 * t * t * (p[3][1] - p[2][1]);
  return { x, y, tx, ty };
}

/** One kelp arch: a thick stalk bending over from foot to foot, leaves fanning outwards. */
function kelpArch(x0: number, x1: number, base: number, top: number, color: string, o: { leaves?: number; width?: number; bulbs?: boolean } = {}): string {
  const ln = darken(color, 0.36);
  const c = (4 * top - base) / 3;
  const d = `M${n(x0)} ${n(base)}C${n(x0 - 10)} ${n(c)} ${n(x1 + 10)} ${n(c)} ${n(x1)} ${n(base)}`;
  const wdt = o.width ?? 12;
  const count = o.leaves ?? 14;
  let leaves = '';
  let bulbs = '';
  for (let i = 0; i < count; i++) {
    const t = 0.05 + (0.9 * i) / (count - 1);
    const q = archAt(x0, x1, base, top, t);
    const len = Math.hypot(q.tx, q.ty) || 1;
    const nx = q.ty / len;
    const ny = -q.tx / len;
    const deg = (Math.atan2(nx, -ny) * 180) / Math.PI + (i % 2 ? 28 : -28);
    const L = 34 + (i % 3) * 7;
    const lw = 10 + (i % 2) * 2;
    const leaf = `M0 0C${lw} ${n(-L * 0.3)} ${n(lw * 0.7)} ${n(-L * 0.82)} 0 ${-L}C${n(-lw * 0.9)} ${n(-L * 0.7)} ${-lw} ${n(-L * 0.3)} 0 0Z`;
    leaves += g2(path(leaf, color, stroke(ln, 3)) + path(`M0 -2Q${n(lw * 0.2)} ${n(-L * 0.5)} 0 ${n(-L + 6)}`, 'none', { ...stroke(lighten(color, 0.45), 2), opacity: 0.8 }), q.x, q.y, deg);
    if (o.bulbs !== false && i % 3 === 1) bulbs += circle(q.x + nx * 6, q.y + ny * 6, 5, lighten(color, 0.25), stroke(ln, 2.4));
  }
  return leaves + path(d, 'none', stroke(ln, wdt)) + path(d, 'none', stroke(color, wdt - 5)) + bulbs;
}

/** translate + rotate group. */
const g2 = (art: string, x: number, y: number, deg: number): string => `<g transform="translate(${n(x)} ${n(y)}) rotate(${n(deg)})">${art}</g>`;

/** Inside of the tunnel: the darker, cosy space under the arch with a few glowing specks. */
function tunnelInside(): string {
  const { x0, x1, base, top } = TUN;
  const c = (4 * top - base) / 3;
  let s = path(`M${x0} ${base}C${x0 - 10} ${n(c)} ${x1 + 10} ${n(c)} ${x1} ${base}Z`, url('l10Tunnel'));
  for (const [x, y] of [
    [250, 300],
    [362, 296],
    [236, 430],
    [394, 440],
    [300, 470],
    [350, 500],
  ])
    s += circle(x, y, 6, '#FFF6B8', { opacity: 0.18 }) + circle(x, y, 2.2, '#FFF6B8', { opacity: 0.9 });
  return s;
}

/** A scallop-shell umbrella; (0,0) is the middle of the rim, the shaft runs down to a hook. */
function shellUmbrella(color: string): string {
  const ln = darken(color, 0.34);
  const light = lighten(color, 0.5);
  const hw = 76;
  const k = 7;
  const apex: [number, number] = [0, -60];
  const joints = Array.from({ length: k + 1 }, (_, i) => -hw + ((2 * hw) / k) * i);
  const ctrl = (xj: number): [number, number] => [xj * 1.02, -60 + Math.abs(xj) * 0.2];
  let panels = '';
  for (let i = 0; i < k; i++) {
    const xa = joints[i];
    const xb = joints[i + 1];
    const [cax, cay] = ctrl(xa);
    const [cbx, cby] = ctrl(xb);
    panels += path(`M${apex[0]} ${apex[1]}Q${n(cax)} ${n(cay)} ${n(xa)} 4Q${n((xa + xb) / 2)} 20 ${n(xb)} 4Q${n(cbx)} ${n(cby)} ${apex[0]} ${apex[1]}Z`, i % 2 ? light : color, stroke(ln, 2.6));
  }
  let rim = `M${apex[0]} ${apex[1]}Q${n(ctrl(-hw)[0])} ${n(ctrl(-hw)[1])} ${-hw} 4`;
  for (let i = 0; i < k; i++) rim += `Q${n((joints[i] + joints[i + 1]) / 2)} 20 ${n(joints[i + 1])} 4`;
  rim += `Q${n(ctrl(hw)[0])} ${n(ctrl(hw)[1])} ${apex[0]} ${apex[1]}Z`;
  const shaft = 'M0 -60V100Q0 116 -12 116Q-24 116 -24 104';
  return (
    path(shaft, 'none', stroke(R.woodLine, 8)) +
    path(shaft, 'none', stroke(R.wood, 4)) +
    panels +
    path(rim, 'none', stroke(ln, 3.6)) +
    circle(0, -63, 6, lighten(color, 0.2), stroke(ln, 2.6)) +
    shine(-34, -36, 10, 5, -40, 0.55)
  );
}

/** Umbrella placed in Pinch's raised claw (local Pinch coordinates). */
const pinchUmbrella = (color: string): string => `<g transform="translate(40 -205) rotate(-17.5)">${shellUmbrella(color)}</g>`;

/** Yellow rain hat (sou'wester) on Shelby's head, in her local swim coordinates. */
function rainHat(color: string): string {
  const ln = darken(color, 0.34);
  const crown = 'M86 -44C84 -66 98 -78 112 -78C128 -78 140 -66 138 -44Z';
  const brim = 'M72 -32C76 -44 92 -50 112 -50C132 -50 146 -46 150 -40C152 -34 144 -34 136 -38C120 -42 100 -42 90 -37C83 -34 78 -30 73 -25Z';
  return (
    path(brim, color, stroke(ln, 3.4)) +
    path(crown, color, stroke(ln, 3.4)) +
    path('M87 -50Q112 -56 137 -50', 'none', stroke(R.coral, 5)) +
    path('M96 -60Q104 -72 116 -72', 'none', { ...stroke('#FFFFFF', 3), opacity: 0.6 }) +
    path('M75 -29Q80 -38 92 -42', 'none', { ...stroke(lighten(color, 0.5), 2.4), opacity: 0.8 })
  );
}

/** A glowing pearl lantern hanging from a short cord at (x, y) = lantern centre. */
function lantern(x: number, y: number): string {
  const ln = darken(R.lilac, 0.36);
  return (
    softGlow(x, y, 34, '#FFF3B0', 1.2) +
    path(`M${x + 6} ${y - 34}Q${x + 2} ${y - 26} ${x} ${y - 18}`, 'none', stroke(R.woodLine, 2.6)) +
    path(`M${x - 9} ${y - 12}Q${x} ${y - 24} ${x + 9} ${y - 12}Z`, R.lilac, stroke(ln, 2.6)) +
    ellipse(x, y + 2, 13, 15, '#FFF6C8', stroke(R.lemonDeep, 2.6)) +
    path(`M${x - 6} ${y - 10}Q${x - 9} ${y + 2} ${x - 6} ${y + 14}M${x + 6} ${y - 10}Q${x + 9} ${y + 2} ${x + 6} ${y + 14}`, 'none', { ...stroke(R.lemonDeep, 1.8), opacity: 0.6 }) +
    path(`M${x - 8} ${y + 15}H${x + 8}L${x + 5} ${y + 21}H${x - 5}Z`, R.lilac, stroke(ln, 2.4)) +
    circle(x - 4, y - 3, 3, '#FFFFFF', { opacity: 0.9 })
  );
}

/** Mum fish: a grown-up version of the babies, with a real face (centred on her body, facing right). */
function mumFish(x: number, y: number, s: number, color: string, mood: Mood, finUp: boolean): string {
  const L = darken(color, 0.36);
  const fin = R.coral;
  const fl = darken(fin, 0.34);
  const body = 'M-24 0C-24 -12 -10 -18 2 -18C16 -18 28 -9 28 0C28 9 16 18 2 18C-10 18 -24 12 -24 0Z';
  let a = '';
  a += path('M-20 0C-28 -6 -34 -14 -42 -16C-44 -6 -40 -2 -37 0C-40 2 -44 6 -42 16C-34 14 -28 6 -20 0Z', fin, stroke(fl, 2));
  a += path('M-8 -16C-6 -27 6 -29 13 -22C9 -21 9 -18 11 -15Z', fin, stroke(fl, 2));
  a += path(body, color, stroke(L, 2));
  a += path('M-9 -16Q-14 0 -9 16', 'none', stroke(lighten(color, 0.6), 5));
  a += path(body, 'none', stroke(L, 2));
  a += shine(-2, -10, 7, 3, -10, 0.6);
  a += finUp ? path('M0 4C-4 -2 -6 -10 -2 -14C4 -10 6 -2 5 4Z', fin, stroke(fl, 1.8)) : path('M0 6C-4 10 -6 15 -2 18C4 16 6 11 5 6Z', fin, stroke(fl, 1.8));
  a += face({ x: 13, y: -3, s: 0.36, mood, look: 0.5, gap: 9 });
  a += flower(0, -19, 3.4, '#FFB8D6');
  return place(a, x, y, s);
}

/* ------------------------------------------------------------------ level */


export const level10: Level = {
  id: 'cc-10',
  title: 'Rainy Day Rescue',
  findCount: 6,
  bigCount: 10,
  differences: [
    {
      id: 'umbrella',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'ellipse', cx: 708, cy: 436, rx: 72, ry: 52 },
      label: 'Pink or yellow umbrella?',
      say: "Pinch's shell umbrella is pink… and yellow!",
    },
    {
      id: 'boat',
      kind: 'direction',
      theme: 'left-right',
      hit: { type: 'circle', cx: 150, cy: 162, r: 64 },
      label: 'Boat sails left or right?',
      say: 'The little boat sails this way… and that way!',
    },
    {
      id: 'babies',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 420, y: 302, w: 202, h: 118 },
      label: '5 baby fish and 6 baby fish',
      say: 'Five baby fish… and six baby fish!',
      count: { a: babyPts(5), b: babyPts(6) },
    },
    {
      id: 'rainbow',
      kind: 'add',
      theme: 'weather',
      hit: { type: 'rect', x: 238, y: 64, w: 168, h: 92 },
      label: 'Rainbow or no rainbow?',
      say: 'A rainbow peeks out through the rain!',
    },
    {
      id: 'hat',
      kind: 'add',
      theme: 'matching',
      hit: { type: 'circle', cx: 575, cy: 254, r: 38 },
      label: 'Rain hat or no hat?',
      say: 'Shelby is wearing her yellow rain hat!',
    },
    {
      id: 'gulls',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 424, y: 36, w: 182, h: 124 },
      label: '2 seagulls and 3 seagulls',
      say: 'Two seagulls… and three seagulls!',
      count: { a: gullPts(GULLS), b: gullPts([...GULLS, GULL_EXTRA]) },
    },
    // big-kid extras
    {
      id: 'mum',
      kind: 'expression',
      theme: 'emotions',
      hit: { type: 'ellipse', cx: 108, cy: 398, rx: 62, ry: 64 },
      label: 'Calm mum or joyful mum?',
      say: 'Mummy fish is calm… and jumping for joy!',
    },
    {
      id: 'lighthouse',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'rect', x: 628, y: 26, w: 74, h: 144 },
      label: 'Pink or mint lighthouse?',
      say: 'The lighthouse has pink stripes… and mint green ones!',
    },
    {
      id: 'lantern',
      kind: 'remove',
      theme: 'memory',
      hit: { type: 'circle', cx: 232, cy: 374, r: 38 },
      label: 'Lantern or no lantern?',
      say: 'Splash carries a glowing lantern… and now it is gone!',
    },
    {
      id: 'shell',
      kind: 'shape',
      theme: 'shapes',
      hit: { type: 'ellipse', cx: SHELL[0] - 4, cy: SHELL[1], rx: 48, ry: 32 },
      label: 'Scallop or spiral shell?',
      say: 'A fan-shaped scallop shell… and a curly spiral shell!',
    },
  ],
  draw(c) {
    let s = defs(
      reefDefs(),
      linear('l10Sky', [
        [0, '#A7B0DC'],
        [0.55, '#C3CBEA'],
        [1, '#DDE6F3'],
      ]),
      linear('l10Sea', [
        [0, '#7DB8D2'],
        [1, '#A4D8DB'],
      ]),
      linear('l10Tunnel', [
        [0, '#5E9CC4', 0.55],
        [1, '#6FB2CF', 0.3],
      ]),
    );

    /* ---------------- above the water: a rainy, windy sea */
    s += rect(0, 0, 800, HORIZON + 4, 0, url('l10Sky'));
    if (c.on('rainbow')) s += rainbow(BOW[0], BOW[1], BOW[2], 9, P.rainbow, 0.9);
    s += seaBand();
    s += cloud(112, 50, 1.05, { fill: '#F0EFFA', shade: '#C9C5E6' });
    s += cloud(300, 22, 0.5, { fill: '#F0EFFA', shade: '#C9C5E6', opacity: 0.9 });
    s += cloud(436, 34, 0.82, { fill: '#F0EFFA', shade: '#C9C5E6' });
    s += cloud(776, 30, 0.6, { fill: '#F0EFFA', shade: '#C9C5E6' });
    s += rain(31, 62, { x: 0, y: 70, w: 800, h: 124 });
    s += rain(37, 14, { x: 180, y: 20, w: 200, h: 50 });

    // the lighthouse shines through the rain, its palm bending in the wind
    s += palm(LIGHT[0] + 60, LIGHT[1] - 18, 64, { lean: 30, coconuts: 1 });
    s += lighthouseIsland(LIGHT[0], LIGHT[1], LIGHT[2], {
      lit: true,
      palms: 0,
      stripe: c.pick('lighthouse', '#FF9DB4', '#8FDDB8'),
      roof: c.pick('lighthouse', R.coralDeep, '#4FB98C'),
    });

    // the little sailboat bobbing on the chop
    s += place(sailboat(0, 0, BOAT[2], { hull: R.coral, sail: '#FFFFFF', stripe: R.lemon, flag: false, flip: c.on('boat') }), BOAT[0], BOAT[1], 1, false, c.pick('boat', -7, 7));

    // seagulls riding the wind
    for (const [x, y, k, up] of c.on('gulls') ? [...GULLS, GULL_EXTRA] : GULLS) s += gull(x, y, k, { up });

    /* ---------------- below the water: calm */
    s += waterBody();
    s += farReef(500, { color: '#A3D8E2', seed: 7, height: 58 });
    s += sand(506, { seed: 15, wave: 12 });

    // mum's cosy anemone home on the left
    s += kelp(24, 600, 340, { seed: 6, color: '#8FD9A0', leaves: 6 });
    s += reefRock(100, 560, 176, 70, { moss: R.mint, holes: true });
    s += mumFish(MUM[0], MUM[1], MUM[2], '#FFE38A', c.pick('mum', 'calm', 'joy'), c.on('mum'));
    s += anemone(94, 522, 1.0, R.coral, { tentacles: 11 });
    s += softGlow(36, 520, 16, '#FFF3B0', 1) + circle(36, 520, 6, '#FFF6C8', stroke(R.lemonDeep, 2));
    s += seaGrass(30, 600, 0.7, R.kelp, 4);

    // the kelp tunnel (far side, inside, then Splash, then the near arch)
    s += tunnelInside();
    s += kelpArch(TUN.x0 + 22, TUN.x1 - 22, TUN.base - 6, TUN.top + 20, '#7CC79A', { leaves: 10, width: 10, bulbs: false });
    s += seaGrass(306, 532, 0.6, '#B9E6C4', 4);
    s += splash(SPL[0], SPL[1], { s: SPL[2], mood: 'joy', flip: true });
    if (!c.on('lantern')) s += lantern(LAMP[0], LAMP[1]);
    s += kelpArch(TUN.x0, TUN.x1, TUN.base, TUN.top, R.kelp, { leaves: 16 });

    // corals and shells on the floor
    s += c.on('shell') ? spiralShell(SHELL[0], SHELL[1], 1.4, R.coral, { rot: -6 }) : scallop(SHELL[0], SHELL[1], 1.4, R.coral, { rot: -6 });
    s += branchCoral(468, 548, 0.62, R.peach);
    s += brainCoral(540, 572, 0.62, R.lilac);
    s += tubeCoral(606, 556, 0.5, R.lemon, { tubes: 4 });
    s += starfish(426, 584, 15, R.lemon, { rot: 12 }) + scallop(220, 588, 0.6, R.peach, { rot: 10 }) + spiralShell(760, 590, 0.6, R.lilac);
    s += seaGrass(176, 560, 0.75, R.mint, 5) + seaGrass(440, 534, 0.6, R.mint, 4, { flip: true });
    s += kelp(784, 600, 250, { seed: 4, color: '#8FD9A0', leaves: 5 });

    // mum fish waiting at home
    if (c.on('mum'))
      s += heart(70, 364, 9, '#FF7F9E', stroke('#C2506E', 2.4)) + heart(102, 350, 11, '#FF9DB4', stroke('#C2506E', 2.4)) + heart(136, 362, 9, '#FF7F9E', stroke('#C2506E', 2.4));

    // the baby fish, following Splash home
    BABIES.slice(0, c.pick('babies', 5, 6)).forEach(([x, y, col]) => (s += tinyFish(x, y, BABY_S, col, { flip: true })));

    // Shelby keeps watch at the back, in her rain hat or without
    s += shelby(SHEL[0], SHEL[1], { pose: 'swim', s: SHEL[2], mood: 'joy', flip: true, scarf: false });
    if (c.on('hat')) s += place(rainHat('#FFD86B'), SHEL[0], SHEL[1], SHEL[2], true);

    // Pinch under his shell umbrella
    s += pinch(PIN[0], PIN[1], { s: PIN[2], pose: 'wave', mood: 'joy', holding: pinchUmbrella(c.pick('umbrella', '#FF9DB4', '#FFD86B')) });

    // bubbles and twinkles
    s += bubble(176, 300, 6) + bubble(186, 280, 4) + bubble(30, 330, 5) + bubble(412, 268, 4.5) + bubble(626, 452, 5) + bubble(770, 300, 6) + bubble(756, 330, 4);
    s += sparkle(180, 470, 6) + sparkle(470, 290, 5) + sparkle(610, 500, 6);
    return s;
  },
  sticker: {
    id: 'st-cc-10',
    name: 'Umbrella Pinch',
    draw: () =>
      defs(reefDefs()) +
      circle(100, 108, 84, '#DDEBFA', { opacity: 0.8 }) +
      path('M40 70l4 11M160 80l4 11M30 120l4 11M172 128l4 11M58 30l4 11M150 30l4 11', 'none', { ...stroke('#8FA2D8', 4), opacity: 0.9 }) +
      pinch(76, 190, { s: 0.68, pose: 'wave', mood: 'joy', holding: pinchUmbrella('#FF9DB4') }) +
      bubble(168, 168, 7) +
      bubble(30, 172, 5) +
      sparkle(176, 56, 7),
  },
};
