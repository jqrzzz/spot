/**
 * Level 10 — Hot-Air Balloon Safari.
 * Dawn over the savanna: the big orange sun peeps over the hills, a snowy mountain glows pink,
 * and a fleet of patterned hot-air balloons drifts over the grassland. Kito waves down to his
 * mum by the winding river, Jabari cheers from a zigzag balloon, and Ziggy and Kiko share a
 * basket with a lookout. Zuri is far too tall for a basket, so she waves them off from below,
 * while zebras, gazelles, elephants and a peeking hippo start their morning.
 * Practises the times of day, patterns, colours, counting, position and left & right.
 */
import type { Level, Point } from '../../core/types.ts';
import { circle, darken, defs, ellipse, g, lighten, linear, n, path, rect, shine, sparkle, stroke, url } from '../../art/kit.ts';
import { birdFlock, butterfly, elephant, gazelle, hippoPeek, jabari, kiko, kito, tortoise, zebra, ziggy, zuri } from './characters.ts';
import {
  SV,
  acacia,
  aloe,
  bigMountain,
  bigSun,
  bloom,
  bush,
  farPlain,
  farTrees,
  flowerPatch,
  grassTuft,
  haze,
  hotAirBalloon,
  mountains,
  patternRect,
  place,
  reeds,
  savannaDefs,
  savannaGround,
  sky,
  softGlow,
  streakCloud,
  tallGrass,
  termiteMound,
} from './props.ts';
import type { BalloonPattern, Pattern } from './props.ts';

/* ------------------------------------------------------------------ layout */

/** The rising sun: x, low y, high y, radius (drawn behind the hills). */
const SUN: [number, number, number, number] = [100, 334, 262, 48];

/** Cast balloons: envelope centre and scale. */
const KITO_B: [number, number, number] = [270, 118, 0.8];
const JAB_B: [number, number, number] = [458, 192, 0.64];
const ZIG_B: [number, number, number] = [676, 112, 0.74];

/** Little far-away balloons (the third only floats by in the changed picture). */
const FAR: Array<[number, number, number, string[]]> = [
  [372, 50, 0.24, [SV.pink, '#FFFFFF']],
  [548, 36, 0.2, [SV.mint, SV.marigold]],
  [466, 76, 0.3, [SV.violet, SV.sky]],
];

/** The river centre line from the far hills to the front: x, y, width. */
const RIVER: Array<[number, number, number]> = [
  [374, 360, 6],
  [352, 376, 14],
  [374, 398, 24],
  [446, 424, 38],
  [470, 458, 50],
  [410, 494, 66],
  [376, 540, 86],
  [392, 616, 116],
];

/** Zebras on the left bank (the fourth joins in the changed picture). */
const ZEBRAS: Array<[number, number, number]> = [
  [228, 398, 0.37],
  [272, 406, 0.38],
  [314, 396, 0.35],
  [188, 408, 0.4],
];
/** Gazelles on the right bank; the middle one leaps in the changed picture. */
const GAZELLES: Array<[number, number, number]> = [
  [526, 404, 0.44],
  [580, 416, 0.5],
  [632, 400, 0.42],
];

const HIPPO: [number, number, number] = [390, 566, 0.58];
const ZURI: [number, number, number] = [700, 580, 0.8];
const CLOUD: [number, number, number] = [104, 150, 160];

const zebraPts = (count: number): Point[] => ZEBRAS.slice(0, count).map(([x, y, s]) => [x + 8 * s, y - 70 * s] as Point);
const farPts = (count: number): Point[] => FAR.slice(0, count).map(([x, y]) => [x, y] as Point);

/* ------------------------------------------------------------------ local helpers */

/** Smooth path through points (quadratic curves via the midpoints). */
function smooth(pts: Point[], move = true): string {
  let d = `${move ? 'M' : 'L'}${n(pts[0][0])} ${n(pts[0][1])}`;
  for (let i = 1; i < pts.length - 1; i++) {
    const mx = (pts[i][0] + pts[i + 1][0]) / 2;
    const my = (pts[i][1] + pts[i + 1][1]) / 2;
    d += `Q${n(pts[i][0])} ${n(pts[i][1])} ${n(mx)} ${n(my)}`;
  }
  const last = pts[pts.length - 1];
  return d + `L${n(last[0])} ${n(last[1])}`;
}

/** Left and right bank lines of the river, `grow` widens it (for the sandy banks). */
function riverBanks(grow = 1, pad = 0): { left: Point[]; right: Point[] } {
  const left: Point[] = [];
  const right: Point[] = [];
  RIVER.forEach(([x, y, w0], i) => {
    const w = w0 * grow + pad * (0.3 + (0.7 * i) / (RIVER.length - 1));
    const [x0, y0] = RIVER[Math.max(0, i - 1)];
    const [x1, y1] = RIVER[Math.min(RIVER.length - 1, i + 1)];
    const len = Math.hypot(x1 - x0, y1 - y0) || 1;
    const nx = -(y1 - y0) / len;
    const ny = (x1 - x0) / len;
    left.push([x + (nx * w) / 2, y + (ny * w) / 2]);
    right.push([x - (nx * w) / 2, y - (ny * w) / 2]);
  });
  return { left, right };
}

/** The winding river: sandy banks, pastel dawn water, glints and a few ripples. */
function river(): string {
  const bank = riverBanks(1.12, 12);
  let s = path(smooth(bank.left) + smooth([...bank.right].reverse(), false) + 'Z', '#F7DDB2');
  const { left, right } = riverBanks();
  const outline = smooth(left) + smooth([...right].reverse(), false) + 'Z';
  s += path(outline, url('sa10River'));
  s += path(smooth(left), 'none', { ...stroke('#D2A672', 2.6), opacity: 0.75 }) + path(smooth(right), 'none', { ...stroke('#D2A672', 2.6), opacity: 0.75 });
  // a darker band along the far bank and soft light streaks down the middle
  s += path(smooth(left.map(([x, y], i) => [x + (right[i][0] - x) * 0.18, y + (right[i][1] - y) * 0.18] as Point)), 'none', { ...stroke('#8CC6DE', 4), opacity: 0.35 });
  for (const [i, t, len] of [
    [2, 0.5, 12],
    [3, 0.45, 18],
    [4, 0.55, 22],
    [5, 0.4, 26],
    [6, 0.6, 32],
  ] as const) {
    const x = left[i][0] + (right[i][0] - left[i][0]) * t;
    const y = left[i][1] + (right[i][1] - left[i][1]) * t;
    s += path(`M${n(x - len / 2)} ${n(y)}H${n(x + len / 2)}`, 'none', { ...stroke('#FFFFFF', 3), opacity: 0.8 });
  }
  return s;
}

/** Ripple rings on the water around (x, y). */
const ripples = (x: number, y: number, w: number): string =>
  ellipse(x, y, w, w * 0.22, 'none', { ...stroke('#FFFFFF', 2.6), opacity: 0.85 }) + ellipse(x, y + 2, w * 1.4, w * 0.32, 'none', { ...stroke('#FFFFFF', 2), opacity: 0.45 });

interface RideOpts {
  colors: string[];
  pattern?: BalloonPattern;
  panels?: number;
  accent?: string;
  /** Rope length from the envelope mouth to the basket rim (local units). */
  drop?: number;
  /** Basket band pattern and colours. */
  band?: Pattern;
  bandColors?: string[];
  sandbags?: number;
  /** Riders in the basket, drawn around their ground point (0, floor); `rim` is the basket top. */
  riders?: (floor: number, rim: number) => string;
  /** Someone perched on the rim, drawn after the basket front. */
  perch?: (rim: number) => string;
}

/**
 * A cast balloon: the envelope comes from hotAirBalloon() (its own small basket is clipped
 * away) and hangs a roomier basket on longer ropes, so the riders show from the shoulders up.
 * (x, y) = envelope centre.
 */
function ride(x: number, y: number, s: number, o: RideOpts): string {
  const rim = 96 + (o.drop ?? 74);
  const floor = rim + 36;
  const hw = 40;
  let a = '';
  a += path(`M-21 92L${-hw + 2} ${rim}M21 92L${hw - 2} ${rim}M-8 95L-14 ${rim}M8 95L14 ${rim}`, 'none', stroke('#9A7A62', 2.6));
  a += g(hotAirBalloon(0, 0, 1, { colors: o.colors, pattern: o.pattern, panels: o.panels, accent: o.accent }), { 'clip-path': url('sa10Env') });
  if (o.riders) a += o.riders(floor, rim);
  // sandbags hang from the rim
  const bags = o.sandbags ?? 2;
  for (let i = 0; i < bags; i++) {
    const side = i % 2 ? 1 : -1;
    const by = rim + 14 + Math.floor(i / 2) * 22;
    a += path(`M${side * (hw - 2)} ${rim + 2}L${side * (hw + 8)} ${by - 8}`, 'none', stroke('#9A7A62', 2.4)) + ellipse(side * (hw + 9), by + 2, 9, 11, '#EBD3AE', stroke('#A98A62', 2.8)) + path(`M${side * (hw + 9) - 6} ${by - 4}h12`, 'none', stroke('#A98A62', 2.2));
  }
  // basket front
  const bc = '#E6B98A';
  const ln = darken(bc, 0.42);
  const body = `M${-hw} ${rim}H${hw}L${hw - 6} ${floor - 4}Q${hw - 7} ${floor} ${hw - 12} ${floor}H${-hw + 12}Q${-hw + 7} ${floor} ${-hw + 6} ${floor - 4}Z`;
  a += path(body, bc, stroke(ln, 3.5));
  a += patternRect(-hw + 4, rim + 9, hw * 2 - 8, 12, o.band ?? 'zigzag', o.bandColors ?? [lighten(bc, 0.3), SV.coral, SV.teal], { outline: false });
  a += path(`M${-hw + 3} ${rim + 9}H${hw - 3}M${-hw + 4} ${rim + 21}H${hw - 4}M${-hw + 6} ${rim + 29}H${hw - 6}`, 'none', { ...stroke(ln, 2), opacity: 0.5 });
  for (let xx = -hw + 12; xx < hw - 6; xx += 11) a += path(`M${xx} ${rim + 23}l1.5 5`, 'none', { ...stroke(ln, 1.6), opacity: 0.4 });
  a += rect(-hw - 4, rim - 6, hw * 2 + 8, 10, 5, lighten(bc, 0.25), stroke(ln, 3));
  a += shine(-hw + 10, rim + 16, 3, 6, -10, 0.5);
  if (o.perch) a += o.perch(rim);
  return place(a, x, y, s);
}

/* ------------------------------------------------------------------ level */

export const level10: Level = {
  id: 'sa-10',
  title: 'Hot-Air Balloon Safari',
  findCount: 6,
  bigCount: 10,
  differences: [
    {
      id: 'sun',
      kind: 'position',
      theme: 'nature',
      hit: { type: 'ellipse', cx: SUN[0], cy: 284, rx: 68, ry: 76 },
      label: 'Sun low or sun high?',
      say: 'The sun is peeping over the hills… and now it is up high!',
    },
    {
      id: 'kito-balloon',
      kind: 'pattern',
      theme: 'patterns',
      hit: { type: 'rect', x: KITO_B[0] - 64, y: KITO_B[1] - 70, w: 128, h: 148 },
      label: 'Stripes or rings?',
      say: "Kito's balloon has stripes going up… and rings going round!",
    },
    {
      id: 'jabari-balloon',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'rect', x: JAB_B[0] - 48, y: JAB_B[1] - 52, w: 96, h: 112 },
      label: 'Orange or purple balloon?',
      say: "Jabari's balloon is orange… and purple!",
    },
    {
      id: 'zebras',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 164, y: 346, w: 186, h: 76 },
      label: '3 zebras and 4 zebras',
      say: 'Three stripy zebras… and four!',
      count: { a: zebraPts(3), b: zebraPts(4) },
    },
    {
      id: 'hippo',
      kind: 'add',
      theme: 'nature',
      hit: { type: 'rect', x: HIPPO[0] - 68, y: HIPPO[1] - 58, w: 136, h: 76 },
      label: 'Hippo or no hippo?',
      say: 'Peekaboo! A hippo pops up in the river!',
    },
    {
      id: 'zuri',
      kind: 'direction',
      theme: 'left-right',
      hit: { type: 'rect', x: 632, y: 344, w: 136, h: 230 },
      label: 'Zuri leans left or right?',
      say: 'Zuri leans this way… and that way!',
    },
    // big-kid extras
    {
      id: 'cloud',
      kind: 'add',
      theme: 'weather',
      hit: { type: 'rect', x: CLOUD[0] - 86, y: CLOUD[1] - 38, w: 172, h: 58 },
      label: 'Cloud or no cloud?',
      say: 'A fluffy pink cloud floats by!',
    },
    {
      id: 'gazelle',
      kind: 'position',
      theme: 'position',
      hit: { type: 'rect', x: 546, y: 316, w: 72, h: 106 },
      label: 'Gazelle jumps or stands?',
      say: 'The gazelle is standing… and leaping high!',
    },
    {
      id: 'far-balloons',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 340, y: 16, w: 236, h: 108 },
      label: '2 far balloons and 3',
      say: 'Two little balloons far away… and three!',
      count: { a: farPts(2), b: farPts(3) },
    },
    {
      id: 'kiko',
      kind: 'remove',
      theme: 'memory',
      hit: { type: 'rect', x: 684, y: 160, w: 76, h: 104 },
      label: 'Kiko or no Kiko?',
      say: 'Kiko is on the lookout… and now she is hiding!',
    },
  ],
  draw(c) {
    let s = defs(
      savannaDefs(),
      linear('sa10River', [
        [0, '#FFE3D2'],
        [0.3, '#F2DCEA'],
        [1, '#9FD7EA'],
      ]),
      `<clipPath id="sa10Env"><rect x="-90" y="-90" width="180" height="188"/></clipPath>`,
    );

    /* ---------------- dawn sky */
    s += sky('dawn');
    s += streakCloud(640, 52, 150, { color: '#FFE6EE', shade: '#F5BCD2' }) + streakCloud(560, 140, 90, { color: '#FFEDE4', shade: '#F7C6C0', opacity: 0.85 });
    if (c.on('cloud')) s += streakCloud(CLOUD[0], CLOUD[1], CLOUD[2], { color: '#FFFFFF', shade: '#F4AFCB' });
    const sunY = c.pick('sun', SUN[1], SUN[2]);
    s += softGlow(SUN[0], sunY, SUN[3] * 1.5, '#FFF0C0', 1);
    s += bigSun(SUN[0], sunY, SUN[3], { glow: false, bands: 3 });

    /* ---------------- far landscape: hills, the snowy mountain, the plain */
    s += mountains(352, { time: 'dawn', height: 66, seed: 12, peaks: 4 });
    s += bigMountain(600, 354, 360, 186, { time: 'dawn', clouds: true });
    s += farPlain(340, 380, { time: 'dawn', seed: 5 });
    s += farTrees(4, 7, 348, { time: 'dawn', s: 0.8 });
    s += haze(348, { h: 46, opacity: 0.55 });
    s += birdFlock(196, 214, { count: 3, s: 0.7, style: 'silhouette', color: '#A57A9E', seed: 3 });
    s += birdFlock(150, 56, { count: 3, s: 0.5, formation: 'line', seed: 4 });

    /* ---------------- the grassland and the winding river */
    s += savannaGround(366, { time: 'dawn', seed: 14, wave: 8, marks: 18 });
    s += river();
    s += reeds(496, 470, 0.42, { count: 4 }) + reeds(326, 552, 0.5, { count: 5, flip: true });

    // far trees and the termite mound on the right bank
    s += acacia(760, 390, 0.32, { tiers: 2, birds: 2 });
    s += acacia(372, 362, 0.16, { tiers: 1 });
    s += termiteMound(612, 482, 0.34, { spires: 3, holes: 2 });

    // zebras on the left bank
    ZEBRAS.slice(0, c.pick('zebras', 3, 4))
      .map(([x, y, sc], i) => ({ x, y, sc, i }))
      .sort((p, q) => p.y - q.y)
      .forEach(({ x, y, sc, i }) => (s += zebra(x, y, sc, { graze: i === 1 })));

    // gazelles on the right bank
    GAZELLES.forEach(([x, y, sc], i) => (s += gazelle(x, y, sc, { flip: true, pose: i === 1 && c.on('gazelle') ? 'leap' : i === 2 ? 'graze' : 'stand' })));

    // the elephant family at the river (Kito's mum lifts her trunk to wave back)
    s += elephant(196, 486, 0.36, { trunk: 'up' });
    s += elephant(282, 528, 0.44, { trunk: 'down' });

    // the hippo pops up in the river
    if (c.on('hippo')) s += ripples(HIPPO[0], HIPPO[1] + 2, 40) + hippoPeek(HIPPO[0], HIPPO[1], HIPPO[2], { mood: 'joy', flower: SV.pink });

    /* ---------------- front: the big acacia, bushes, the tortoise, Zuri */
    s += acacia(70, 566, 0.6, { tiers: 2, nests: 2, birds: 1 });
    s += bush(178, 584, 0.62, { berries: 4 });
    s += tortoise(124, 594, 0.56, { mood: 'happy' });
    s += bush(540, 570, 0.7, { flowers: SV.pink });
    s += aloe(606, 594, 0.58, { spikes: 2 });
    s += grassTuft(482, 594, 0.8, { seeds: true }) + grassTuft(236, 590, 0.7, { flip: true });
    s += flowerPatch(7, 5, { x: 470, y: 500, w: 100, h: 40 }, undefined, { s: 0.7 });
    s += butterfly(500, 470, 0.6, { color: SV.sky, rot: -12 }) + butterfly(186, 530, 0.55, { color: SV.marigold, rot: 14 });

    // Zuri waves the balloons off
    s += zuri(ZURI[0], ZURI[1], { s: ZURI[2], pose: 'wave', neck: 'tilt', flip: !c.on('zuri'), mood: 'joy', look: c.pick('zuri', -1, 1), scarf: SV.teal, bow: SV.pink });

    /* ---------------- the balloons */
    // far-away balloons
    FAR.slice(0, c.pick('far-balloons', 2, 3)).forEach(([x, y, sc, cols]) => (s += hotAirBalloon(x, y, sc, { colors: cols, panels: 6 })));

    // Jabari cheers from the zigzag balloon
    s += ride(JAB_B[0], JAB_B[1], JAB_B[2], {
      colors: c.pick('jabari-balloon', [SV.coral, SV.marigold], [SV.violet, SV.pink]),
      pattern: 'zigzag',
      panels: 6,
      band: 'triangles',
      bandColors: ['#FFE9C2', SV.violet, SV.marigold],
      drop: 64,
      riders: (f) => jabari(0, f, { s: 0.62, pose: 'cheer', mood: 'joy', shadow: false }),
    });

    // Ziggy and Kiko share the heart balloon
    s += ride(ZIG_B[0], ZIG_B[1], ZIG_B[2], {
      colors: [SV.mint, '#B9F0D6'],
      pattern: 'hearts',
      panels: 8,
      accent: SV.pink,
      band: 'dots',
      bandColors: ['#FFE9C2', SV.pink, SV.sky],
      sandbags: 0,
      drop: 66,
      riders: (f) => ziggy(-6, f, { s: 0.52, pose: 'wave', mood: 'joy', shadow: false, flip: true }),
      perch: (rim) => (c.on('kiko') ? '' : kiko(28, rim - 3, { s: 0.5, pose: 'lookout', mood: 'happy', flip: true, look: -1, shadow: false })),
    });

    // Kito waves down to his mum
    s += ride(KITO_B[0], KITO_B[1], KITO_B[2], {
      colors: [SV.sky, SV.coral, SV.marigold],
      pattern: c.pick('kito-balloon', 'gores', 'rings'),
      panels: 8,
      sandbags: 2,
      drop: 86,
      riders: (f) => kito(0, f, { s: 0.6, pose: 'wave', trunk: 'up', mood: 'joy', hat: '#F2DDAE', look: 0.6, shadow: false }),
    });

    /* ---------------- foreground frame */
    s += tallGrass(-10, 90, 612, { h: 54, seed: 4 }) + tallGrass(726, 810, 612, { h: 50, seed: 9 });
    s += bloom(30, 600, 0.8, SV.marigold, { kind: 'star' }) + bloom(770, 604, 0.8, SV.pink);
    s += sparkle(170, 270, 7, '#FFF6D8') + sparkle(520, 280, 6, '#FFF6D8') + sparkle(360, 190, 6, '#FFF6D8');
    return s;
  },
  sticker: {
    id: 'st-sa-10',
    name: 'Sky-High Kito',
    draw: () =>
      defs(savannaDefs(), `<clipPath id="sa10Env"><rect x="-90" y="-90" width="180" height="188"/></clipPath>`) +
      circle(100, 100, 88, '#FFE4D6', { opacity: 0.9 }) +
      ride(100, 60, 0.6, {
        colors: [SV.sky, SV.coral, SV.marigold],
        pattern: 'rings',
        panels: 8,
        drop: 86,
        riders: (f) => kito(0, f, { s: 0.6, pose: 'wave', trunk: 'up', mood: 'joy', hat: '#F2DDAE', shadow: false }),
      }) +
      sparkle(32, 46, 9, '#FFFFFF') +
      sparkle(172, 150, 7, '#FFFFFF') +
      sparkle(166, 40, 6, '#FFF3C8'),
  },
};
