/**
 * Level 11 — Starry Night Drum Party.
 * The Savanna Safari grand finale: a night party round the campfire. A full moon and a sky full
 * of stars shine over the savanna, lanterns and bunting are strung from the lodge to the baobab
 * treehouse, and the whole cast dances to the drums: Kiko thumps the big drum, Jabari plays the
 * bongos, Kito trumpets and flaps his ears, Zuri sways and Ziggy prances. The lodge windows glow,
 * fireflies twinkle and the flamingos sleep standing on one leg in their pond.
 * Practises shapes, sizes, counting, patterns, colours, position and left & right.
 */
import type { Level, Point } from '../../core/types.ts';
import { circle, darken, defs, ellipse, lighten, linear, n, path, radial, rect, shine, sparkle, star, stroke, url } from '../../art/kit.ts';
import { jabari, kiko, kito, tortoise, ziggy, zuri } from './characters.ts';
import {
  SV,
  acacia,
  baobab,
  basket,
  bunting,
  campfire,
  farPlain,
  farTrees,
  flowerPatch,
  grassTuft,
  lake,
  lantern,
  lodge,
  moon,
  mountains,
  nightVeil,
  patternRect,
  place,
  reeds,
  savannaDefs,
  savannaGround,
  sky,
  softGlow,
  stars,
  tallGrass,
} from './props.ts';
import type { Pattern } from './props.ts';

/* ------------------------------------------------------------------ layout */

const MOON: [number, number, number] = [92, 70, 34];
const SHOOT: [number, number] = [668, 58];

/** The lantern string from the lodge roof to the baobab: start, end, sag. */
const STRING: [number, number, number, number, number] = [214, 298, 690, 272, 14];
/** Where the lanterns hang on the string (t along it); the fourth only in the changed picture. */
const LANTERN_T = [0.24, 0.38, 0.52, 0.1];
const LANTERN_COLS = [SV.coral, SV.marigold, SV.violet, SV.teal];
const LANTERN_S = 0.62;

const LODGE: [number, number, number] = [118, 440, 0.62];
const BAOBAB: [number, number, number] = [706, 482, 0.56];
const FIRE: [number, number] = [420, 474];

const KITO: [number, number, number] = [290, 548, 0.7];
const ZURI: [number, number, number] = [560, 476, 0.64];
const ZIGGY: [number, number, number] = [722, 580, 0.66];
const KIKO: [number, number, number] = [478, 560, 0.84];
const DRUM: [number, number, number, number] = [478, 584, 104, 66];
const JABARI: [number, number, number] = [598, 564, 0.7];
const BONGO: [number, number] = [596, 580];

/** The flamingo pond and its sleepy flamingos (the fourth only in the changed picture). */
const POND: [number, number, number, number] = [108, 548, 184, 38];
const FLAMINGOS: Array<[number, number, number]> = [
  [44, 554, 0.6],
  [86, 546, 0.62],
  [128, 556, 0.6],
  [168, 550, 0.68],
];

/* ------------------------------------------------------------------ geometry */

/** Point on the lantern string at t (same curve as bunting()). */
function stringAt(t: number): Point {
  const [x0, y0, x1, y1, sag] = STRING;
  const mx = (x0 + x1) / 2;
  const my = (y0 + y1) / 2 + sag * 2;
  return [(1 - t) * (1 - t) * x0 + 2 * t * (1 - t) * mx + t * t * x1, (1 - t) * (1 - t) * y0 + 2 * t * (1 - t) * my + t * t * y1];
}
const lanternPts = (count: number): Point[] =>
  LANTERN_T.slice(0, count).map((t) => {
    const [x, y] = stringAt(t);
    return [x, y + 22] as Point;
  });
const flamingoPts = (count: number): Point[] => FLAMINGOS.slice(0, count).map(([x, y, s]) => [x - 6 * s, y - 92 * s] as Point);

/* ------------------------------------------------------------------ local helpers */

/** A sleeping flamingo standing on one leg in the water, head tucked on its back. Faces right. */
function sleepyFlamingo(x: number, base: number, s: number, color: string = SV.flamingo, flip = false): string {
  const L = darken(color, 0.4);
  const legC = darken(color, 0.12);
  let a = '';
  a += path('M0 0L-2 -40L2 -76', 'none', stroke(L, 6)) + path('M0 0L-2 -40L2 -76', 'none', stroke(legC, 3));
  a += path('M2 -76L-12 -52L4 -50', 'none', stroke(L, 6)) + path('M2 -76L-12 -52L4 -50', 'none', stroke(legC, 3));
  // body
  a += path('M-30 -86C-34 -96 -20 -106 0 -104C20 -102 28 -92 22 -82C16 -72 -6 -70 -20 -74C-26 -76 -38 -76 -44 -84C-38 -84 -34 -84 -30 -86Z', color, stroke(L, 3));
  a += path('M-24 -88C-14 -96 4 -96 12 -88C4 -82 -12 -80 -24 -88Z', lighten(color, 0.3), stroke(L, 2.2));
  a += path('M-40 -82l-6 4M-36 -78l-6 6', 'none', stroke(L, 2.2));
  // neck curls back so the head rests on the back
  const nd = 'M16 -96C28 -102 26 -118 12 -120C2 -121 -2 -114 -4 -108';
  a += path(nd, 'none', stroke(L, 9)) + path(nd, 'none', stroke(color, 5.5));
  a += circle(-6, -108, 8.5, color, stroke(L, 2.6));
  a += path('M-12 -104Q-22 -104 -24 -94Q-18 -98 -12 -100Z', '#FFF4EC', stroke('#3D2C52', 1.8)) + path('M-24 -94L-21 -97', 'none', stroke('#3D2C52', 3));
  a += path('M-8 -111q3 3 6 0', 'none', stroke('#3D2C52', 2));
  a += ellipse(-3, -105, 2.6, 1.8, '#FF8FB1', { opacity: 0.7 });
  a += shine(-10, -98, 8, 3, -8, 0.55);
  return place(a, x, base, s, flip);
}

/** Little "z z" of a sleeper, drawn as lines (no text). */
function zzz(x: number, y: number, k = 1): string {
  const z = (zx: number, zy: number, r: number) => `M${n(zx - r)} ${n(zy - r)}H${n(zx + r)}L${n(zx - r)} ${n(zy + r)}H${n(zx + r)}`;
  return path(z(x, y, 4 * k) + z(x + 10 * k, y - 12 * k, 5.5 * k), 'none', { ...stroke('#E9E2FF', 2.4 * k), opacity: 0.9 });
}

/** A firefly: a soft glow with a bright little body. */
const firefly = (x: number, y: number, r = 1): string => softGlow(x, y, 12 * r, '#FFF6A0', 1.1) + circle(x, y, 2.6 * r, '#FFFBD0') + circle(x, y, 1.3 * r, '#FFFFFF');

/** Barrel drum standing on (x, base): `w` wide at the top, `h` tall, painted band in a pattern. */
function drum(x: number, base: number, w: number, h: number, color: string, pattern: Pattern, band: string[]): string {
  const ln = darken(color, 0.42);
  const hw = w / 2;
  const bw = hw * 0.8;
  const top = base - h;
  const ry = w * 0.15;
  let a = ellipse(x, base, hw * 0.95, 6, '#3C2C5A', { opacity: 0.22 });
  const body = `M${n(x - hw)} ${n(top)}C${n(x - hw - 4)} ${n(top + h * 0.45)} ${n(x - bw - 2)} ${n(base - h * 0.2)} ${n(x - bw)} ${n(base - 4)}Q${n(x)} ${n(base + 6)} ${n(x + bw)} ${n(base - 4)}C${n(x + bw + 2)} ${n(base - h * 0.2)} ${n(x + hw + 4)} ${n(top + h * 0.45)} ${n(x + hw)} ${n(top)}Z`;
  a += path(body, color, stroke(ln, 3.4));
  // painted band across the middle
  const by = top + h * 0.36;
  const bh = h * 0.4;
  a += patternRect(x - hw * 0.94, by, hw * 1.88, bh, pattern, band, { outline: false });
  a += path(`M${n(x - hw * 0.96)} ${n(by)}Q${n(x)} ${n(by + 5)} ${n(x + hw * 0.96)} ${n(by)}M${n(x - hw * 0.92)} ${n(by + bh)}Q${n(x)} ${n(by + bh + 5)} ${n(x + hw * 0.92)} ${n(by + bh)}`, 'none', stroke(ln, 2.6));
  // lacing from the rim down to the band
  let lace = '';
  const k = Math.max(4, Math.round(w / 14));
  for (let i = 0; i < k; i++) {
    const x0 = x - hw * 0.86 + (hw * 1.72 * i) / (k - 1);
    const x1 = x - hw * 0.86 + (hw * 1.72 * (i + 0.5)) / (k - 1);
    if (i < k - 1) lace += `M${n(x0)} ${n(top + 4)}L${n(x1)} ${n(by - 2)}L${n(x0 + (hw * 1.72) / (k - 1))} ${n(top + 4)}`;
  }
  a += path(lace, 'none', stroke('#FFF1D6', 2.2));
  a += path(body, 'none', stroke(ln, 3.4));
  // drum skin
  a += ellipse(x, top, hw + 2, ry + 2, lighten(color, 0.2), stroke(ln, 3.2));
  a += ellipse(x, top, hw - 3, ry - 2.5, '#FFF3DC', stroke(darken('#FFF3DC', 0.25), 2));
  a += ellipse(x - hw * 0.35, top - ry * 0.25, hw * 0.25, ry * 0.3, '#FFFFFF', { opacity: 0.7 });
  a += shine(x - hw * 0.72, top + h * 0.22, 3, 7, -8, 0.45);
  return a;
}

/** The fire's flames on (x, base), `k` = size. */
function flames(x: number, base: number, k: number): string {
  const p = (d: string, fill: string, extra = {}) => path(d, fill, { transform: `translate(${n(x)} ${n(base)}) scale(${n(k)})`, ...extra });
  return (
    p('M-30 -6C-38 -40 -16 -58 -14 -92C0 -74 4 -68 8 -84C24 -64 38 -40 28 -6Z', '#FF9E5E', stroke('#E2723E', 3 / k)) +
    p('M-16 -8C-20 -32 -6 -44 -4 -64C6 -50 14 -38 12 -8Z', '#FFD66B') +
    p('M-6 -10C-8 -22 0 -28 1 -40C7 -30 7 -22 5 -10Z', '#FFF6C8') +
    p('M-22 -96a3 3 0 1 0 0.1 0ZM18 -98a2.4 2.4 0 1 0 0.1 0ZM2 -104a2 2 0 1 0 0.1 0Z', '#FFD66B')
  );
}

/** A little gourd shaker whose handle sits in a raised hand at (x, y) (local coords). */
function shaker(x: number, y: number, color: string): string {
  const ln = darken(color, 0.4);
  return (
    path(`M${x} ${y + 16}L${x + 4} ${y - 4}`, 'none', stroke(SV.woodLine, 7)) +
    path(`M${x} ${y + 16}L${x + 4} ${y - 4}`, 'none', stroke(SV.wood, 3.5)) +
    ellipse(x + 6, y - 16, 14, 16, color, stroke(ln, 3)) +
    path(`M${x - 6} ${y - 18}Q${x + 6} ${y - 12} ${x + 18} ${y - 18}`, 'none', stroke(SV.coral, 4)) +
    circle(x + 1, y - 24, 2.4, '#FFFFFF') +
    circle(x + 11, y - 26, 2.4, '#FFFFFF') +
    circle(x + 6, y - 8, 2.4, '#FFFFFF')
  );
}

/** A shooting star streaking down to the left from (x, y). */
function shootingStar(x: number, y: number): string {
  let s = '';
  for (let i = 0; i < 4; i++) s += path(`M${x - 6} ${y + 3}L${x - 120 + i * 8} ${y + 62 - i * 5}`, 'none', { ...stroke('#FFF6D8', 6 - i * 1.2), opacity: n(0.2 + i * 0.18) });
  return s + softGlow(x, y, 26, '#FFF3B0', 1.1) + star(x, y, 13, '#FFF3B0', { outline: '#F2C04A', width: 2.6 }) + sparkle(x - 40, y + 30, 5, '#FFFFFF');
}

/** A pair of bongo drums joined together, standing on (x, base). */
const bongos = (x: number, base: number, c1: string, c2: string): string =>
  drum(x - 24, base, 40, 42, c1, 'stripes', [c1, '#FFFFFF', lighten(c1, 0.4)]) + rect(x - 8, base - 30, 16, 8, 3, SV.woodDeep, stroke(SV.woodLine, 2.4)) + drum(x + 20, base + 2, 46, 48, c2, 'triangles', [c2, '#FFFFFF', lighten(c2, 0.4)]);

/** The soft milky way: a pale diagonal band of tiny stars. */
function milkyWay(): string {
  let s = ellipse(470, 120, 330, 46, '#C9C4FF', { opacity: 0.12, transform: 'rotate(-16 470 120)' }) + ellipse(470, 120, 250, 26, '#E6E2FF', { opacity: 0.12, transform: 'rotate(-16 470 120)' });
  const pts: Point[] = [];
  for (let i = 0; i < 46; i++) {
    const t = (i * 0.618) % 1;
    const u = ((i * 0.377) % 1) - 0.5;
    const along = -300 + t * 600;
    const across = u * 70;
    const a = (-16 * Math.PI) / 180;
    pts.push([470 + along * Math.cos(a) - across * Math.sin(a), 120 + along * Math.sin(a) + across * Math.cos(a)]);
  }
  s += pts.map(([x, y], i) => circle(x, y, i % 4 === 0 ? 1.6 : 1, '#FFFFFF', { opacity: i % 3 ? 0.55 : 0.85 })).join('');
  return s;
}

/* ------------------------------------------------------------------ level */

export const level11: Level = {
  id: 'sa-11',
  title: 'Starry Night Drum Party',
  findCount: 6,
  bigCount: 11,
  differences: [
    {
      id: 'moon',
      kind: 'shape',
      theme: 'shapes',
      hit: { type: 'circle', cx: MOON[0], cy: MOON[1], r: 50 },
      label: 'Round moon or crescent?',
      say: 'A big round moon… and a thin crescent moon!',
    },
    {
      id: 'fire',
      kind: 'size',
      theme: 'size',
      hit: { type: 'rect', x: FIRE[0] - 42, y: FIRE[1] - 114, w: 84, h: 108 },
      label: 'Big fire or small fire?',
      say: 'A big crackly campfire… and a little one!',
    },
    {
      id: 'shooting-star',
      kind: 'add',
      theme: 'nature',
      hit: { type: 'rect', x: SHOOT[0] - 132, y: SHOOT[1] - 28, w: 160, h: 102 },
      label: 'Shooting star or not?',
      say: 'Whoosh! A shooting star! Make a wish!',
    },
    {
      id: 'lanterns',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 232, y: 282, w: 248, h: 68 },
      label: '3 lanterns and 4 lanterns',
      say: 'Three glowing lanterns… and four!',
      count: { a: lanternPts(3), b: lanternPts(4) },
    },
    {
      id: 'bongos',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'rect', x: BONGO[0] - 54, y: BONGO[1] - 58, w: 108, h: 64 },
      label: 'Pink or yellow bongos?',
      say: "Jabari's bongos are pink and blue… and yellow and purple!",
    },
    {
      id: 'lodge-lights',
      kind: 'remove',
      theme: 'memory',
      hit: { type: 'rect', x: 24, y: 330, w: 178, h: 80 },
      label: 'Lights on or lights off?',
      say: 'The lodge windows are glowing… and now they are dark!',
    },
    // big-kid extras
    {
      id: 'drum',
      kind: 'pattern',
      theme: 'patterns',
      hit: { type: 'rect', x: DRUM[0] - 52, y: DRUM[1] - 64, w: 104, h: 62 },
      label: 'Zigzags or checks on the drum?',
      say: "Kiko's big drum has zigzags… and checks!",
    },
    {
      id: 'zuri',
      kind: 'position',
      theme: 'music',
      hit: { type: 'rect', x: ZURI[0] - 44, y: ZURI[1] - 182, w: 120, h: 130 },
      label: 'Zuri stands tall or sways?',
      say: 'Zuri stands up tall… and sways to the drums!',
    },
    {
      id: 'flamingos',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 18, y: 458, w: 182, h: 108 },
      label: '3 or 4 sleepy flamingos',
      say: 'Three sleepy flamingos… and four! Shh!',
      count: { a: flamingoPts(3), b: flamingoPts(4) },
    },
    {
      id: 'ziggy',
      kind: 'direction',
      theme: 'left-right',
      hit: { type: 'rect', x: ZIGGY[0] - 62, y: ZIGGY[1] - 150, w: 124, h: 138 },
      label: 'Shaker up left or right?',
      say: 'Ziggy shakes his shaker on this side… and that side!',
    },
    {
      id: 'kito',
      kind: 'position',
      theme: 'position',
      hit: { type: 'rect', x: KITO[0] - 76, y: KITO[1] - 154, w: 152, h: 100 },
      label: 'Ears up or ears out?',
      say: 'Kito flaps his ears out… and up high to the beat!',
    },
  ],
  draw(c) {
    let s = defs(
      savannaDefs(),
      radial('sa11Warm', [
        [0, '#FFC98A', 0.5],
        [0.55, '#FFB27A', 0.18],
        [1, '#FFA070', 0],
      ]),
      linear('sa11Pond', [
        [0, '#8D96DA'],
        [1, '#6A70C4'],
      ]),
    );

    /* ---------------- the night sky */
    s += sky('night');
    s += milkyWay();
    s += stars(11, 34, { x: 10, y: 8, w: 780, h: 250 });
    s += moon(MOON[0], MOON[1], MOON[2], { full: !c.on('moon') });
    if (c.on('shooting-star')) s += shootingStar(SHOOT[0], SHOOT[1]);

    /* ---------------- far landscape and the ground (under the veil) */
    s += mountains(300, { time: 'night', height: 62, seed: 6, peaks: 4 });
    s += farPlain(292, 326, { time: 'night', seed: 8 });
    s += farTrees(9, 6, 300, { time: 'night', s: 0.8 });
    s += savannaGround(312, { time: 'night', seed: 31, wave: 8, marks: 16 });
    s += nightVeil({ opacity: 0.18 });

    /* ---------------- props (bright, over the veil) */
    s += acacia(420, 322, 0.2, { tiers: 1, canopy: '#8A92CC', bark: '#7A70B0' });
    s += ellipse(FIRE[0], FIRE[1] + 14, 260, 90, url('sa11Warm'));

    // the lodge with glowing windows
    s += lodge(LODGE[0], LODGE[1], LODGE[2], { lit: !c.on('lodge-lights'), baskets: 2, bunting: [SV.coral, SV.marigold, SV.sky, SV.mint, SV.pink, SV.violet] });
    s += basket(214, 452, 0.46, { fill: 'oranges', count: 3, band: SV.coral, pattern: 'checks' });

    // the baobab with its lit treehouse
    s += baobab(BAOBAB[0], BAOBAB[1], BAOBAB[2], { lit: true, fruit: 2, bunting: [SV.pink, SV.marigold, SV.sky, SV.mint, SV.violet, SV.coral] });
    s += tortoise(338, 594, 0.46, { mood: 'sleepy' }) + zzz(368, 558, 0.7);

    // lanterns and bunting strung from the lodge to the baobab
    const [x0, y0, x1, y1, sag] = STRING;
    s += bunting(x0, y0, x1, y1, { flags: 14, sag, size: 15, colors: [SV.coral, SV.marigold, SV.sky, SV.mint, SV.pink, SV.violet] });
    LANTERN_T.slice(0, c.pick('lanterns', 3, 4)).forEach((t, i) => {
      const [lx, ly] = stringAt(t);
      s += lantern(lx, ly - 2, LANTERN_S, { lit: true, color: LANTERN_COLS[i] });
    });

    // flamingo pond with sleepy flamingos
    s += lake(POND[0], POND[1], POND[2], POND[3], { time: 'night', water: url('sa11Pond'), lilies: 2, lilyFlower: SV.pink });
    s += reeds(14, 540, 0.5, { count: 4 }) + reeds(196, 548, 0.46, { count: 3, flip: true });
    FLAMINGOS.slice(0, c.pick('flamingos', 3, 4)).forEach(([fx, fy, fs], i) => (s += sleepyFlamingo(fx, fy, fs, i % 2 ? '#FFB3CD' : SV.flamingo)));
    s += zzz(100, 470, 0.9);
    if (c.on('flamingos')) s += zzz(186, 476, 0.8);

    /* ---------------- the campfire */
    s += softGlow(FIRE[0], FIRE[1] - 40, 76, '#FFD27A', 1.1);
    s += campfire(FIRE[0], FIRE[1], 0.8, { lit: false, stones: 8 });
    s += flames(FIRE[0], FIRE[1] - 8, c.pick('fire', 1, 0.58));

    /* ---------------- the dancers */
    s += zuri(ZURI[0], ZURI[1], { s: ZURI[2], pose: 'cheer', neck: c.pick('zuri', 'straight', 'tilt'), mood: 'joy', bow: SV.pink, scarf: SV.violet });
    s += kito(KITO[0], KITO[1], { s: KITO[2], pose: 'cheer', trunk: 'up', ears: c.pick('kito', 'out', 'up'), mood: 'joy', scarf: SV.marigold });
    s += ziggy(ZIGGY[0], ZIGGY[1], { s: ZIGGY[2], pose: 'wave', mood: 'joy', stripes: 5, bow: SV.coral, flip: c.on('ziggy'), holding: shaker(68, -150, SV.marigold) });

    // Jabari on the bongos
    s += jabari(JABARI[0], JABARI[1], { s: JABARI[2], pose: 'hold', mood: 'joy', look: -0.6 });
    s += bongos(BONGO[0], BONGO[1], c.pick('bongos', SV.pink, SV.marigold), c.pick('bongos', SV.sky, SV.violet));

    // Kiko on the big drum
    s += kiko(KIKO[0], KIKO[1], { s: KIKO[2], pose: 'hold', mood: 'joy', scarf: SV.teal });
    s += drum(DRUM[0], DRUM[1], DRUM[2], DRUM[3], SV.coral, c.pick('drum', 'zigzag', 'checks'), ['#FFE3B8', SV.teal, SV.violet]);

    /* ---------------- foreground and fireflies */
    s += basket(540, 598, 0.48, { fill: 'mangoes', count: 3, band: SV.teal, pattern: 'diamonds' });
    s += grassTuft(232, 596, 0.7, { seeds: true }) + grassTuft(660, 500, 0.6, { flip: true });
    s += flowerPatch(5, 4, { x: 250, y: 556, w: 60, h: 40 }, [SV.pink, '#FFFFFF', SV.violet], { s: 0.6 });
    s += tallGrass(-10, 30, 612, { h: 40, seed: 6, color: '#E8C077' }) + tallGrass(780, 810, 612, { h: 40, seed: 2, color: '#E8C077' });
    for (const [fx, fy, fr] of [
      [256, 380, 1],
      [338, 420, 0.8],
      [470, 396, 0.9],
      [590, 420, 1],
      [660, 520, 0.8],
      [250, 500, 0.9],
      [540, 540, 0.8],
      [372, 586, 0.8],
      [20, 470, 0.9],
      [770, 380, 0.8],
      [210, 280, 0.8],
      [580, 250, 0.7],
    ] as const)
      s += firefly(fx, fy, fr);
    s += sparkle(300, 214, 6, '#FFF6D8') + sparkle(520, 196, 7, '#FFF6D8');
    return s;
  },
  sticker: {
    id: 'st-sa-11',
    name: 'Drummer Kiko',
    draw: () =>
      defs(savannaDefs()) +
      circle(100, 100, 88, '#5A5FB8', { opacity: 0.9 }) +
      softGlow(100, 120, 80, '#FFD27A', 0.8) +
      star(40, 46, 8, '#FFF3B0', { outline: '#F2C04A', width: 2 }) +
      sparkle(160, 40, 8, '#FFF6D8') +
      sparkle(30, 120, 5, '#FFF6D8') +
      kiko(100, 160, { s: 0.82, pose: 'hold', mood: 'joy', scarf: SV.teal, shadow: false }) +
      drum(100, 188, 96, 74, SV.coral, 'zigzag', ['#FFE3B8', SV.teal, SV.violet]) +
      firefly(166, 100, 1.2) +
      firefly(34, 84, 1),
  },
};

