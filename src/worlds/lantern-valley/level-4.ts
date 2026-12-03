/**
 * Level 4 — Tea Terrace Harvest.
 * A bright morning on the green tea hills. Rows of clipped tea hedges curl round the slope
 * along a winding footpath, misty mountains rise behind, and the friends are picking the
 * fresh top leaves: Ren works between the rows with a sprig in her paw, Suki fills a basket
 * on the far terrace and Kumo glides overhead. Down on the straw mat it is teapot-break time
 * for Dumpling, with cups lined up and baskets of leaves waiting by the path.
 * Practises colours, counting (baskets, cups), feelings, seasons and left & right.
 */
import type { Level, Point } from '../../core/types.ts';
import { circle, darken, defs, ellipse, g, lighten, n, path, sparkle, stroke } from '../../art/kit.ts';
import { butterflies, butterfly, duckling, dumpling, kumo, mamaDuck, ren, sparrows, suki } from './characters.ts';
import {
  V,
  bamboo,
  cloudPine,
  fallingPetals,
  grassTuft,
  house,
  meadow,
  mistyMountains,
  place,
  sun,
  swirlCloud,
  teaBush,
  teaTerraces,
  teacup,
  teapot,
  valleyDefs,
  valleyPath,
  valleySky,
  vshadow,
} from './props.ts';

/* ------------------------------------------------------------------ layout */

/** The footpath winding up between the tea rows (far end, near end, widths, bend). */
const PATH = { x0: 424, y0: 292, x1: 334, y1: 614, w0: 18, w1: 156, bend: -46 };

/** Tea hedge rows across the slope: [y, band width, sag]. Ren stands between rows 3 and 4. */
const ROWS: Array<[number, number, number]> = [
  [318, 15, 5],
  [350, 19, 6],
  [392, 25, 7],
  [452, 33, 8],
];

/** The far tea hill whose colour changes (centre x, base, width, rows). */
const HILL: [number, number, number, number] = [604, 300, 320, 5];

/** Ren picking leaves (ground point between the feet, scale). */
const REN: [number, number, number] = [170, 452, 0.88];
/** Dumpling on the mat (sitting ground point, scale). */
const DUMP: [number, number, number] = [520, 584, 1.18];
/** Kumo gliding over the hills (body centre, scale). */
const KUMO: [number, number, number] = [432, 116, 0.36];

/** Tea baskets by the path (ground points); the third is only there in the changed picture. */
const BASKETS: Point[] = [
  [70, 566],
  [146, 574],
  [222, 564],
];
const BASKET_S = 0.92;
/** Teacups on the mat (ground points). */
const CUPS: Point[] = [
  [626, 574],
  [678, 578],
  [730, 574],
];
const CUP_S = 1.5;
const TEAPOT: [number, number, number] = [712, 510, 0.86];

const basketPts = (k: number): Point[] => BASKETS.slice(0, k).map(([x, y]) => [x, y - 34] as Point);
const cupPts = (k: number): Point[] => CUPS.slice(0, k).map(([x, y]) => [x, y - 18] as Point);

/** Hit outline that hugs the far tea hill (its dome curve pushed out a little). */
function hillOutline(): Point[] {
  const [x, base, w, rows] = HILL;
  const H = rows * 30 + 20;
  const c: Point[] = [
    [-w / 2, 0],
    [-w * 0.3, -H * 1.34],
    [w * 0.3, -H * 1.34],
    [w / 2, 0],
  ];
  const out: Point[] = [];
  for (let i = 0; i <= 10; i++) {
    const t = i / 10;
    const u = 1 - t;
    const px = u * u * u * c[0][0] + 3 * u * u * t * c[1][0] + 3 * u * t * t * c[2][0] + t * t * t * c[3][0];
    const py = u * u * u * c[0][1] + 3 * u * u * t * c[1][1] + 3 * u * t * t * c[2][1] + t * t * t * c[3][1];
    const k = Math.hypot(px, py + H * 0.35) || 1;
    out.push([Math.round(x + px + (px / k) * 9), Math.round(base + py + ((py + H * 0.35) / k) * 9)]);
  }
  return [[out[0][0], base + 4], ...out.slice(1, -1), [out[10][0], base + 4]];
}

/* ------------------------------------------------------------------ local helpers */

/** Left and right edge of the footpath at height y (matches valleyPath's curves). */
function pathEdges(y: number): [number, number] {
  const { x0, y0, x1, y1, w0, w1, bend } = PATH;
  const t = Math.max(0, Math.min(1, (y - y0) / (y1 - y0)));
  const u = 1 - t;
  const mx = (x0 + x1) / 2 + bend;
  const q = (a: number, m: number, b: number) => u * u * a + 2 * u * t * m + t * t * b;
  return [q(x0 - w0 / 2, mx - (w0 + w1) / 4, x1 - w1 / 2), q(x0 + w0 / 2, mx + (w0 + w1) / 4, x1 + w1 / 2)];
}

/** One clipped tea hedge segment from xa to xb around y (band width bw, sagging `sag`). */
function hedge(xa: number, xb: number, y: number, bw: number, sag: number, color: string = V.tea): string {
  const ln = darken(color, 0.42);
  const d = `M${n(xa)} ${n(y)}Q${n((xa + xb) / 2)} ${n(y + sag * 2)} ${n(xb)} ${n(y)}`;
  let s = g(path(d, 'none', stroke(ln, bw + 5)), { transform: `translate(0 ${n(bw * 0.16)})` });
  s += path(d, 'none', stroke(ln, bw + 5)) + path(d, 'none', stroke(color, bw));
  s += path(d, 'none', { ...stroke(lighten(color, 0.5), Math.max(2.4, bw * 0.13)), 'stroke-dasharray': `2 ${n(bw * 0.42)}`, transform: `translate(0 ${n(-bw * 0.24)})` });
  s += path(d, 'none', { ...stroke(darken(color, 0.12), Math.max(2, bw * 0.1)), opacity: 0.5, 'stroke-dasharray': `${n(bw * 0.3)} ${n(bw * 0.5)}`, transform: `translate(0 ${n(bw * 0.22)})` });
  return s;
}

/** A tea leaf from (x, y), `len` long, pointing at `ang` degrees (0 = right). */
function teaLeaf(x: number, y: number, len: number, ang: number, fill: string = '#8AD495'): string {
  const ln = darken(fill, 0.42);
  const d = `M0 0C${n(len * 0.28)} ${n(-len * 0.34)} ${n(len * 0.74)} ${n(-len * 0.26)} ${n(len)} 0C${n(len * 0.74)} ${n(len * 0.26)} ${n(len * 0.28)} ${n(len * 0.34)} 0 0Z`;
  return g(path(d, fill, stroke(ln, 2)) + path(`M2 0L${n(len * 0.82)} 0`, 'none', { ...stroke(ln, 1.3), opacity: 0.5 }), { transform: `translate(${n(x)} ${n(y)}) rotate(${n(ang)})` });
}

/** Woven tea-picking basket heaped with fresh leaves, on (x, base). ≈ 76 wide × 74 tall at s = 1. */
function teaBasket(x: number, base: number, s = 1, band = '#FF9EC4'): string {
  const ln = V.strawLine;
  const bl = darken(band, 0.34);
  let a = vshadow(0, 0, 38, 6);
  a += ellipse(0, -50, 33, 8, darken(V.straw, 0.16), stroke(ln, 2.6));
  // leaves heaped above the rim
  const leaves: Array<[number, number, number, number, string]> = [
    [-26, -50, 24, -160, '#7FCB8C'],
    [-16, -54, 26, -122, '#9ADB9E'],
    [-4, -54, 28, -96, '#7FCB8C'],
    [8, -54, 27, -66, '#A8E2A4'],
    [20, -52, 24, -28, '#8AD495'],
    [-10, -52, 22, -140, '#A8E2A4'],
    [12, -52, 22, -44, '#7FCB8C'],
  ];
  for (const [lx, ly, len, ang, c] of leaves) a += teaLeaf(lx, ly, len, ang, c);
  // basket body
  const body = 'M-35 -50L-27 -4Q0 4 27 -4L35 -50Q0 -42 -35 -50Z';
  a += path(body, V.straw, stroke(ln, 2.8));
  let weave = '';
  for (const yy of [-40, -30, -20, -11]) weave += `M-33 ${yy}Q0 ${yy + 6} 33 ${yy}`;
  a += path(weave, 'none', { ...stroke(ln, 1.6), opacity: 0.4 });
  let ticks = '';
  for (let i = -3; i <= 3; i++) ticks += `M${i * 9} -44V-6`;
  a += path(ticks, 'none', { ...stroke(ln, 1.4), opacity: 0.22 });
  a += path('M-32 -27Q0 -19 32 -27', 'none', stroke(bl, 7)) + path('M-32 -27Q0 -19 32 -27', 'none', stroke(band, 4.4));
  a += path('M-36 -50Q0 -40 36 -50', 'none', stroke(ln, 7)) + path('M-36 -50Q0 -40 36 -50', 'none', stroke(lighten(V.straw, 0.25), 4));
  a += path('M-24 -44Q-26 -26 -20 -10', 'none', { ...stroke('#FFFFFF', 2.6), opacity: 0.5 });
  return place(a, x, base, s);
}

/** Woven straw picnic mat in perspective, centred on (cx, cy). */
function strawMat(cx: number, cy: number, rx: number, ry: number): string {
  const top = cy - ry;
  const bot = cy + ry;
  const tx = rx * 0.84;
  const d = `M${n(cx - tx + 8)} ${n(top)}H${n(cx + tx - 8)}Q${n(cx + tx)} ${n(top)} ${n(cx + tx + 2)} ${n(top + 6)}L${n(cx + rx)} ${n(bot - 8)}Q${n(cx + rx + 2)} ${n(bot)} ${n(cx + rx - 8)} ${n(bot)}H${n(cx - rx + 8)}Q${n(cx - rx - 2)} ${n(bot)} ${n(cx - rx)} ${n(bot - 8)}L${n(cx - tx - 2)} ${n(top + 6)}Q${n(cx - tx)} ${n(top)} ${n(cx - tx + 8)} ${n(top)}Z`;
  let s = vshadow(cx, bot + 2, rx + 6, 9, 0.14);
  s += path(d, '#FFE4EC', stroke('#D98AA6', 3));
  const inset = 12;
  const id = `M${n(cx - tx + inset)} ${n(top + 8)}H${n(cx + tx - inset)}L${n(cx + rx - inset - 2)} ${n(bot - 9)}H${n(cx - rx + inset + 2)}Z`;
  s += path(id, '#FBE8C2', stroke('#D8BB86', 2.2));
  let weave = '';
  for (let i = 1; i < 12; i++) {
    const f = i / 12;
    weave += `M${n(cx - tx + inset + (tx - inset) * 2 * f)} ${n(top + 8)}L${n(cx - rx + inset + 2 + (rx - inset - 2) * 2 * f)} ${n(bot - 9)}`;
  }
  s += path(weave, 'none', { ...stroke('#D8BB86', 1.6), opacity: 0.55 });
  s += path(`M${n(cx - tx + inset + 4)} ${n(cy - 4)}H${n(cx + tx - inset - 4)}`, 'none', { ...stroke('#FFFFFF', 2.4), opacity: 0.4 });
  return s;
}

/* ------------------------------------------------------------------ level */

export const level4: Level = {
  id: 'lv-4',
  title: 'Tea Terrace Harvest',
  findCount: 4,
  bigCount: 7,
  differences: [
    {
      id: 'teapot',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'rect', x: 650, y: 444, w: 126, h: 74 },
      label: 'Mint or pink teapot?',
      say: 'The teapot is mint green… and pink!',
    },
    {
      id: 'baskets',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 28, y: 480, w: 234, h: 104 },
      label: '2 baskets and 3 baskets',
      say: 'Two baskets of tea leaves… and three!',
      count: { a: basketPts(2), b: basketPts(3) },
    },
    {
      id: 'dumpling-face',
      kind: 'expression',
      theme: 'emotions',
      hit: { type: 'circle', cx: DUMP[0] + 4, cy: 452, r: 62 },
      label: 'Awake or sleepy Dumpling?',
      say: 'Dumpling is wide awake… and having a little nap!',
    },
    {
      id: 'hill',
      kind: 'color',
      theme: 'seasons',
      hit: { type: 'poly', points: hillOutline() },
      label: 'Green or golden tea hill?',
      say: 'The tea hill is spring green… and autumn gold!',
    },
    // big-kid extras
    {
      id: 'ren-hat',
      kind: 'add',
      theme: 'memory',
      hit: { type: 'ellipse', cx: REN[0], cy: 312, rx: 50, ry: 34 },
      label: 'Hat or no hat?',
      say: 'Ren has no hat… and now she has a sun hat!',
    },
    {
      id: 'cups',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 590, y: 528, w: 172, h: 57 },
      label: '2 cups and 3 cups',
      say: 'Two little teacups… and three!',
      count: { a: cupPts(2), b: cupPts(3) },
    },
    {
      id: 'kumo',
      kind: 'direction',
      theme: 'left-right',
      hit: { type: 'ellipse', cx: KUMO[0], cy: 104, rx: 72, ry: 42 },
      label: 'Kumo flies left or right?',
      say: 'Kumo flies this way… and that way!',
    },
  ],
  draw(c) {
    let s = defs(valleyDefs());

    /* ---------------- sky and mountains */
    s += valleySky({ time: 'day' });
    s += sun(178, 60, 32, 'happy');
    s += swirlCloud(326, 72, 0.52) + swirlCloud(52, 120, 0.4, { flip: true, opacity: 0.9 }) + swirlCloud(592, 44, 0.48, { flip: true, opacity: 0.95 }) + swirlCloud(742, 150, 0.4, { opacity: 0.9 });
    s += kumo(KUMO[0], KUMO[1], { pose: 'fly', s: KUMO[2], mood: 'joy', flip: c.on('kumo') });
    s += mistyMountains(262, { seed: 12, height: 0.74 });

    /* ---------------- the tea hills */
    s += teaTerraces(160, 294, 250, { rows: 3 });
    s += suki(118, 226, { s: 0.3, pose: 'wave', mood: 'joy', shadow: false, hat: '#FFD66B' });
    s += teaBasket(146, 226, 0.3);
    s += teaTerraces(HILL[0], HILL[1], HILL[2], { rows: HILL[3], color: c.pick('hill', V.tea, '#F2C76E') });
    s += meadow(292, { seed: 9, wave: 5, flowers: 10, tufts: false });

    /* ---------------- the footpath and the tea rows */
    s += valleyPath(PATH.x0, PATH.y0, PATH.x1, PATH.y1, { w0: PATH.w0, w1: PATH.w1, bend: PATH.bend });
    const row = (i: number): string => {
      const [y, bw, sag] = ROWS[i];
      const [l, r] = pathEdges(y + sag);
      const gap = bw / 2 + 7;
      return hedge(-30, l - gap, y, bw, sag) + hedge(r + gap, 830, y, bw, sag);
    };
    s += row(0);
    s += house(724, 354, 0.34, { roof: '#79C2A8', windows: 'round', plants: '#FF9EC4', lanterns: ['#F47C86', '#FFD66B'] });
    s += row(1) + row(2);
    s += butterflies(21, 3, { x: 260, y: 286, w: 300, h: 40 }, { s: 0.56 });
    s += sparrows(512, 342, { count: 2, s: 0.52, gap: 30 });
    // mama duck leads her ducklings up the footpath
    s += mamaDuck(384, 404, 0.4, { scarf: '#FFAE6B' });
    for (const [px, py] of [
      [364, 426],
      [355, 446],
      [348, 466],
    ] as const)
      s += duckling(px, py, 0.4);

    /* ---------------- Ren picking leaves between the rows */
    const [rx, ry, rs] = REN;
    const sprig = teaLeaf(62, -112, 26, -70, '#8AD495') + teaLeaf(62, -112, 22, -120, '#A8E2A4') + teaLeaf(62, -112, 20, -24, '#7FCB8C');
    s += ren(rx, ry, { s: rs, pose: 'wave', mood: 'joy', look: 0.5, scarf: '#8EC8FF', hat: c.on('ren-hat') ? '#FFD66B' : false });
    s += place(sprig, rx, ry, rs);
    s += teaBasket(262, 446, 0.62, '#8EC8FF');
    s += row(3);

    /* ---------------- edges: bamboo on the left, a cloud pine on the right */
    s += bamboo(16, 520, 300, { stalks: 2, seed: 3, shadow: false });
    s += cloudPine(772, 492, 0.62, { pads: 4, flip: true });

    /* ---------------- the front: baskets by the path, the tea break on the mat */
    s += teaBush(26, 512, 1.1) + teaBush(780, 534, 1.05);
    s += grassTuft(300, 530, 0.8) + grassTuft(404, 520, 0.7) + grassTuft(286, 600, 1);
    BASKETS.slice(0, c.pick('baskets', 2, 3)).forEach(([bx, by], i) => (s += teaBasket(bx, by, BASKET_S, ['#FF9EC4', '#FFD66B', '#B9A2FF'][i])));
    s += strawMat(592, 540, 192, 44);
    s += teapot(TEAPOT[0], TEAPOT[1], TEAPOT[2], { color: c.pick('teapot', '#9FD3C0', '#FFA8C6'), pattern: 'blossom', steam: true });
    CUPS.slice(0, c.pick('cups', 2, 3)).forEach(([cx, cy], i) => (s += teacup(cx, cy, CUP_S, { color: ['#FFC4D8', '#B9E3FF', '#D8C6FF'][i], steam: i === 0 })));
    // Dumpling on the mat, a cup in his paws
    const [dx, dy, ds] = DUMP;
    const nap = c.on('dumpling-face');
    s += dumpling(dx, dy, { s: ds, pose: 'sit', mood: nap ? 'sleepy' : 'happy', scarf: '#F47C86', holding: teacup(0, -54, 1.15, { color: '#FFE38A', tea: '#B8E08E' }) });
    if (nap) {
      // a little sleep bubble from his nose
      const [bx, by] = [dx + 25, dy - 85 * ds];
      s += circle(bx, by, 17, '#BFE2FF', { ...stroke('#7DB4E6', 2.6), opacity: 0.92 }) + circle(bx - 5, by - 5, 4.2, '#FFFFFF') + circle(bx + 5, by + 6, 2, '#FFFFFF', { opacity: 0.8 });
    }

    /* ---------------- little touches */
    s += butterfly(292, 494, 0.6, { wing: '#FFE38A', rot: -12 }) + butterfly(612, 418, 0.58, { wing: '#D8C6FF', rot: 16 });
    s += fallingPetals(31, 4, { x: 470, y: 360, w: 260, h: 60 }, ['#FFE0EC', '#FFFFFF']);
    s += sparkle(372, 196, 7, '#FFFFFF') + sparkle(520, 214, 5, '#FFFFFF') + sparkle(258, 248, 5, '#FFFFFF');
    return s;
  },
  sticker: {
    id: 'st-lv-4',
    name: 'Tea-Picker Ren',
    draw: () =>
      defs(valleyDefs()) +
      circle(100, 104, 84, '#E4F6DE', { opacity: 0.9 }) +
      teaBasket(150, 186, 0.9, '#FF9EC4') +
      ren(84, 190, { s: 0.9, pose: 'wave', mood: 'joy', scarf: '#8EC8FF', hat: '#FFD66B' }) +
      place(teaLeaf(62, -112, 26, -70) + teaLeaf(62, -112, 22, -120, '#A8E2A4') + teaLeaf(62, -112, 20, -24, '#7FCB8C'), 84, 190, 0.9) +
      sparkle(30, 50, 8, '#FFFFFF') +
      sparkle(172, 60, 6, '#FFFFFF'),
  },
};
