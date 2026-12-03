/**
 * Level 1 — Sunrise on the Savanna.
 * The world's first and gentlest picture. A huge dawn sun rises between two flat-topped
 * acacias, the mist lifts off the plain and a little herd of zebras grazes in the distance.
 * Kito the elephant calf trumpets good morning, Kiko the meerkat keeps a lookout from her
 * rock pile, and a hot-air balloon drifts up into the pink sky.
 * Practises feelings, counting, position, colours, left & right and the times of day.
 */
import type { Level, Point } from '../../core/types.ts';
import { circle, darken, defs, ellipse, face, g, n, path, radial, sparkle, stroke, url } from '../../art/kit.ts';
import { birdFlock, butterflies, gazelleHerd, kiko, kito, songbird, zebra } from './characters.ts';
import {
  SV,
  acacia,
  aloe,
  bigMountain,
  bigSun,
  bloom,
  bush,
  dirtRoad,
  farPlain,
  farTrees,
  flowerPatch,
  grassTuft,
  haze,
  hotAirBalloon,
  kopje,
  kopjeTop,
  moon,
  mountains,
  savannaDefs,
  savannaGround,
  savannaSheet,
  sky,
  streakCloud,
  tallGrass,
  termiteMound,
} from './props.ts';

/* ------------------------------------------------------------------ layout */

/** Far horizon (the foot of the mountains and the far plain). */
const HORIZON = 352;
/** Where the golden grass starts. */
const GROUND = 390;
/** The rising sun: centre x, centre y, radius. Its lower part hides behind the far plain. */
const SUN: [number, number, number] = [400, 336, 150];
/** The sun's sleepy / smiling face (drawn by hand so it sits high on the rising disc). */
const SUN_FACE: [number, number, number] = [400, 252, 2.45];

/** Zebras grazing in the middle distance: x, ground y, scale, grazing, facing left. The fourth only wanders in in the changed picture. */
const ZEBRAS: Array<[number, number, number, boolean, boolean]> = [
  [384, 450, 0.54, true, false],
  [452, 460, 0.57, false, false],
  [520, 446, 0.52, true, false],
  [590, 456, 0.56, false, true],
];
const zebraPts = (count: number): Point[] => ZEBRAS.slice(0, count).map(([x, y, k, , flip]) => [n(x + (flip ? -10 : 10) * k), n(y - 70 * k)] as Point);

/** Kito greeting the day (ground point, scale). */
const KITO: [number, number, number] = [178, 578, 1.12];
/** Kiko's kopje (rock pile): x, base, width, height. */
const KOP: [number, number, number, number] = [714, 556, 176, 120];
const KIKO_S = 0.9;
/** The balloon drifting up (envelope centre, scale). */
const BALLOON: [number, number, number] = [112, 128, 0.54];
/** The fading morning moon. */
const MOON: [number, number, number] = [712, 84, 40];

/* ------------------------------------------------------------------ local helpers */

/** A little music note (the songbirds' dawn chorus), centred on its head. */
function note(x: number, y: number, s: number, color: string): string {
  const ln = darken(color, 0.38);
  const a = path('M5 0V-26Q12 -22 16 -14', 'none', stroke(ln, 5)) + path('M5 0V-26Q12 -22 16 -14', 'none', stroke(color, 2)) + ellipse(0, 0, 7, 5.4, color, { ...stroke(ln, 2.4), transform: 'rotate(-20)' });
  return g(a, { transform: `translate(${n(x)} ${n(y)}) scale(${n(s)})` });
}

/** Soft dawn mist band lying on the plain. */
function mist(y: number, x0: number, x1: number, h: number, opacity = 0.5): string {
  const d = `M${x0} ${y}Q${n((x0 + x1) / 2)} ${y - h} ${x1} ${y}Q${n((x0 + x1) / 2)} ${y + h * 0.4} ${x0} ${y}Z`;
  return path(d, '#FFFFFF', { opacity });
}

/* ------------------------------------------------------------------ level */

export const level1: Level = {
  id: 'sa-1',
  title: 'Sunrise on the Savanna',
  findCount: 3,
  bigCount: 5,
  differences: [
    {
      id: 'sun',
      kind: 'expression',
      theme: 'emotions',
      hit: { type: 'circle', cx: SUN_FACE[0], cy: SUN_FACE[1] + 6, r: 76 },
      label: 'Sleepy sun or happy sun?',
      say: 'The sun is still sleepy… and now it is wide awake!',
    },
    {
      id: 'zebras',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 346, y: 368, w: 278, h: 100 },
      label: '3 zebras and 4 zebras',
      say: 'Three zebras… and four zebras having breakfast!',
      count: { a: zebraPts(3), b: zebraPts(4) },
    },
    {
      id: 'ears',
      kind: 'position',
      theme: 'position',
      hit: { type: 'rect', x: 54, y: 316, w: 250, h: 170 },
      label: 'Ears down or ears up?',
      say: 'Kito’s ears hang down… and flap up high to say hello!',
    },
    {
      id: 'balloon',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'rect', x: 60, y: 78, w: 104, h: 112 },
      label: 'Orange or blue balloon?',
      say: 'An orange and yellow balloon… and a blue and purple one!',
    },
    {
      id: 'kiko',
      kind: 'direction',
      theme: 'left-right',
      hit: { type: 'rect', x: 638, y: 300, w: 140, h: 164 },
      label: 'Kiko looks left or right?',
      say: 'Kiko looks one way… and then the other way!',
    },
    // replay extra
    {
      id: 'moon',
      kind: 'remove',
      theme: 'nature',
      hit: { type: 'circle', cx: MOON[0] - 10, cy: MOON[1], r: 48 },
      label: 'Morning moon or no moon?',
      say: 'The moon is still out… and now it has gone to bed!',
    },
  ],
  draw(c) {
    let s = defs(
      savannaDefs(),
      radial('l1Glow', [
        [0, '#FFF1C2', 0.75],
        [0.5, '#FFD9A8', 0.3],
        [1, '#FFC9A0', 0],
      ]),
    );

    /* dawn sky */
    s += sky('dawn');
    s += circle(SUN[0], SUN[1] - 40, 380, url('l1Glow'));
    if (!c.on('moon')) s += moon(MOON[0], MOON[1], MOON[2], { mood: 'sleepy', halo: false });
    s += sparkle(620, 40, 7, '#FFFFFF', 0.85) + sparkle(770, 140, 5, '#FFFFFF', 0.8) + sparkle(36, 40, 6, '#FFFFFF', 0.8);
    s += streakCloud(260, 64, 190, { color: '#FFE6EE', shade: '#F7BED3' }) + streakCloud(560, 122, 130, { color: '#FFEDE0', shade: '#F8C6BE', opacity: 0.95 }) + streakCloud(760, 196, 100, { color: '#FFE6EE', shade: '#F7BED3', opacity: 0.9 });

    /* the huge rising sun with its face high on the disc */
    s += bigSun(SUN[0], SUN[1], SUN[2], { bands: 0 });
    s += face({ x: SUN_FACE[0], y: SUN_FACE[1], s: SUN_FACE[2], mood: c.pick('sun', 'sleepy', 'happy'), blush: '#FF7F6A' });
    s += birdFlock(500, 176, { count: 3, s: 0.8, style: 'silhouette', color: '#A9708E', seed: 3 });

    /* the balloon drifting up on the left */
    s += hotAirBalloon(BALLOON[0], BALLOON[1], BALLOON[2], {
      colors: c.pick('balloon', [SV.coral, SV.marigold], [SV.sky, SV.violet]),
      panels: 8,
      flame: true,
    });

    /* far landscape */
    s += g(mountains(HORIZON, { w: 300, time: 'dawn', height: 54, seed: 3, peaks: 2 }), { transform: 'translate(-24 0)' });
    s += bigMountain(690, HORIZON + 2, 340, 124, { time: 'dawn', clouds: true });
    s += farPlain(HORIZON - 6, GROUND + 4, { time: 'dawn', seed: 5 });
    s += farTrees(5, 8, HORIZON, { time: 'dawn', s: 0.85 });
    s += haze(HORIZON + 2, { h: 46, opacity: 0.7 });
    s += gazelleHerd(30, 372, { count: 3, s: 0.22, seed: 3, leap: [1] });

    /* golden grass and the dawn mist */
    s += savannaGround(GROUND, { time: 'dawn', seed: 11, wave: 10 });
    s += mist(GROUND + 6, 220, 620, 18, 0.45) + mist(GROUND + 20, -20, 260, 12, 0.35);

    /* two acacias framing the sun */
    s += acacia(206, 404, 0.62, { tiers: 2, birds: 1 });
    s += acacia(606, 410, 0.66, { tiers: 2, nests: 2 });

    /* a sandy path running towards the sunrise */
    s += dirtRoad({ x0: 470, y0: 396, x1: 492, y1: 616, w0: 22, w1: 220, bend: -36, seed: 4, pebbles: 7 });

    /* zebras grazing in the middle distance */
    for (const [x, y, k, graze, flip] of ZEBRAS.slice(0, c.pick('zebras', 3, 4)).sort((p, q) => p[1] - q[1])) s += zebra(x, y, k, { graze, flip, stripes: 6 });

    /* termite mound, aloe and a singing bush in the middle */
    s += termiteMound(300, 430, 0.4, { holes: 2, bird: SV.birds[2] });
    s += aloe(618, 530, 0.44, { spikes: 2 });
    s += bush(350, 552, 0.74, { berries: 5 });
    s += songbird(332, 502, 0.95, { color: SV.birds[0] }) + songbird(376, 506, 0.9, { color: SV.birds[4], flip: true });
    s += note(312, 470, 0.9, SV.pink) + note(398, 470, 1, SV.violet) + note(416, 496, 0.75, SV.marigold);

    /* Kiko keeps a lookout from her kopje */
    s += kopje(KOP[0], KOP[1], KOP[2], KOP[3], { boulders: 5, bush: SV.leafDeep });
    const [kx, ky] = kopjeTop(KOP[0], KOP[1], KOP[2], KOP[3], 5);
    s += kiko(kx, ky + 4, { s: KIKO_S, pose: 'lookout', mood: 'happy', look: -1, flip: c.on('kiko') });

    /* Kito says good morning */
    s += kito(KITO[0], KITO[1], { s: KITO[2], pose: 'wave', trunk: 'up', mood: 'joy', ears: c.pick('ears', 'out', 'up'), scarf: SV.teal });

    /* the front of the picture */
    s += flowerPatch(6, 4, { x: 404, y: 566, w: 60, h: 30 }, [SV.pink, SV.marigold, '#FFFFFF'], { s: 0.9 });
    s += flowerPatch(8, 4, { x: 556, y: 560, w: 56, h: 36 }, [SV.violet, '#FFFFFF', SV.pink], { s: 0.85 });
    s += butterflies(3, 2, { x: 440, y: 506, w: 130, h: 40 }, { s: 0.7, colors: [SV.marigold, SV.pink] });
    s += grassTuft(304, 596, 1, { seeds: true }) + grassTuft(600, 598, 0.9, { flip: true }) + grassTuft(784, 470, 0.7);
    s += bush(772, 602, 0.7, { flowers: SV.pink });
    s += tallGrass(-14, 60, 612, { h: 74, seed: 3 }) + tallGrass(660, 720, 614, { h: 56, seed: 9 });
    s += bloom(24, 590, 0.9, SV.pink) + bloom(706, 598, 0.85, SV.marigold, { kind: 'star' });
    s += ellipse(400, 600, 260, 14, '#FFFFFF', { opacity: 0.12 });
    return s;
  },
  sticker: {
    id: 'st-sa-1',
    name: 'Good Morning Kito',
    draw: () =>
      savannaSheet() +
      circle(100, 104, 84, url('svSunGlow')) +
      circle(100, 104, 66, url('svBigSun'), { ...stroke('#FF9A5E', 3), 'stroke-opacity': 0.55 }) +
      path('M24 150Q100 128 176 150Q170 176 100 182Q30 176 24 150Z', '#F7D78C', stroke('#E2B05E', 3)) +
      kito(100, 178, { s: 0.66, pose: 'wave', trunk: 'up', mood: 'joy', ears: 'up', scarf: SV.teal }) +
      sparkle(34, 46, 9, '#FFF3C8') +
      sparkle(170, 38, 7, '#FFF3C8') +
      sparkle(176, 128, 6, '#FFFFFF'),
  },
};
