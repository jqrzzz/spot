/**
 * Level 5 — Kite Flying Hill.
 * A breezy afternoon on the grassy hilltop above the valley. The wind is up, swirly clouds race
 * by and the sky is full of kites: a big smiling fish kite, a diamond kite with bows on its tail,
 * a round kite, a butterfly kite and a tiny fish kite, while a flock of paper cranes flutters
 * past on the breeze. Dumpling, Ren and Suki hold the strings (Suki flies two at once!) and Kumo
 * holds his in his beak. Practises colours, counting (bows, cranes), shapes, sizes, feelings,
 * position and left & right.
 */
import type { Level, Point } from '../../core/types.ts';
import { circle, defs, heart, n, path, sparkle, stroke, url } from '../../art/kit.ts';
import { duckling, dumpling, kumo, mamaDuck, ren, sparrows, suki } from './characters.ts';
import {
  V,
  blossomTree,
  fallingPetals,
  flowerBush,
  grassTuft,
  house,
  kite,
  mistyMountains,
  paperCrane,
  peachBasket,
  sun,
  swirlCloud,
  valleyDefs,
  valleySky,
} from './props.ts';

/* ------------------------------------------------------------------ layout */

/** Where the hill's grass begins (the crest line runs through these heights). */
const CREST = 'M-10 610V474C120 444 262 420 410 418C560 416 690 438 810 458V610Z';

/** The friends (ground point, scale). */
const DUMP: [number, number, number] = [132, 578, 1.0];
const REN: [number, number, number] = [312, 484, 0.86];
const SUKI: [number, number, number] = [494, 466, 0.78];
const KUMO: [number, number, number] = [662, 560, 0.76];

/** Kites (centre x, y, scale). */
const FISH: [number, number, number] = [192, 124, 0.62];
const DIAMOND: [number, number, number] = [372, 92, 0.92];
const SHAPE: [number, number, number] = [598, 192, 0.6];
const LITTLE: [number, number, number] = [488, 262, 0.36];
const BUTTER: [number, number, number] = [712, 98, 0.62];
const BUTTER_SMALL = 0.4;

/** Paper cranes riding the breeze; the fourth only flies in the changed picture. */
const CRANES: Array<[number, number, string, number, number]> = [
  [70, 256, '#FF9EC4', -8, 0.8],
  [150, 234, '#FFD66B', 6, 0.8],
  [106, 302, '#8EC8FF', -4, 0.84],
  [184, 294, '#B28CFF', 8, 0.95],
];
const cranePts = (k: number): Point[] => CRANES.slice(0, k).map(([x, y]) => [x + 2, y - 10] as Point);

/** Scene centres of the bows on the diamond kite's tail (matches kite()'s tail layout). */
function bowPts(bows: number): Point[] {
  const [x, y, s] = DIAMOND;
  return Array.from({ length: bows }, (_, i) => {
    const f = (i + 1) / (bows + 1);
    return [n(x + Math.sin(f * Math.PI * 3) * -8 * s), n(y + (58 + 120 * f) * s)] as Point;
  });
}

/** Hand points (scene) for the strings. */
const hand = (c: [number, number, number], lx: number, ly: number): Point => [c[0] + lx * c[2], c[1] + ly * c[2]];
const DUMP_PAW = hand(DUMP, 68, -116);
const REN_PAW = hand(REN, 62, -110);
const SUKI_L = hand(SUKI, -64, -112);
const SUKI_R = hand(SUKI, 64, -112);
const KUMO_BEAK = hand(KUMO, 92, -181);

/* ------------------------------------------------------------------ local helpers */

/** A kite string from the kite (x0, y0) down to a paw (x1, y1), bowing gently with the wind. */
function kiteLine([x0, y0]: Point, [x1, y1]: Point): string {
  const d = `M${n(x0)} ${n(y0)}Q${n((x0 + x1) / 2 + 12)} ${n((y0 + y1) / 2 + 18)} ${n(x1)} ${n(y1)}`;
  return path(d, 'none', { ...stroke('#A493C9', 3.4), opacity: 0.35 }) + path(d, 'none', stroke('#FFFFFF', 2));
}

/** A breeze swoosh: a curvy white line ending in a little curl. */
function breeze(x: number, y: number, len: number, o: { flip?: boolean; opacity?: number } = {}): string {
  const k = len / 4;
  const d = o.flip
    ? `M${n(x + len)} ${n(y)}q${n(-k)} -8 ${n(-2 * k)} 0t${n(-2 * k)} 0c-10 6 -14 -10 -2 -10c8 0 8 8 2 9`
    : `M${n(x)} ${n(y)}q${n(k)} -8 ${n(2 * k)} 0t${n(2 * k)} 0c10 6 14 -10 2 -10c-8 0 -8 8 -2 9`;
  return path(d, 'none', { ...stroke('#FFFFFF', 3.2), opacity: o.opacity ?? 0.85 });
}

/** Grass blades all leaning right in the wind, on (x, base). */
function windyGrass(x: number, base: number, s = 1, color: string = V.grassDeep): string {
  const d = `M${n(x - 8 * s)} ${n(base)}q${n(4 * s)} ${n(-14 * s)} ${n(14 * s)} ${n(-20 * s)}M${n(x)} ${n(base)}q${n(4 * s)} ${n(-18 * s)} ${n(18 * s)} ${n(-26 * s)}M${n(x + 8 * s)} ${n(base)}q${n(4 * s)} ${n(-10 * s)} ${n(14 * s)} ${n(-14 * s)}`;
  return path(d, 'none', stroke('#4FA57A', 5.6 * s)) + path(d, 'none', stroke(color, 2.8 * s));
}

/* ------------------------------------------------------------------ level */

export const level5: Level = {
  id: 'lv-5',
  title: 'Kite Flying Hill',
  findCount: 5,
  bigCount: 7,
  differences: [
    {
      id: 'fish-kite',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'rect', x: 98, y: 86, w: 154, h: 78 },
      label: 'Pink or blue fish kite?',
      say: 'The big fish kite is pink… and blue!',
    },
    {
      id: 'bows',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 340, y: 140, w: 64, h: 128 },
      label: '3 bows and 5 bows',
      say: 'Three bows on the kite tail… and five!',
      count: { a: bowPts(3), b: bowPts(5) },
    },
    {
      id: 'kite-shape',
      kind: 'shape',
      theme: 'shapes',
      hit: { type: 'rect', x: 560, y: 154, w: 72, h: 158 },
      label: 'Diamond or round kite?',
      say: 'A diamond kite… and a round kite!',
    },
    {
      id: 'ren-face',
      kind: 'expression',
      theme: 'emotions',
      hit: { type: 'circle', cx: 302, cy: 362, r: 66 },
      label: 'Smiling or heart eyes?',
      say: 'Ren is smiling… and she loves her kite!',
    },
    {
      id: 'cranes',
      kind: 'count',
      theme: 'counting',
      hit: {
        type: 'poly',
        points: [
          [20, 206],
          [96, 182],
          [198, 182],
          [242, 232],
          [242, 318],
          [56, 320],
          [20, 272],
        ],
      },
      label: '3 cranes and 4 cranes',
      say: 'Three paper cranes on the breeze… and four!',
      count: { a: cranePts(3), b: cranePts(4) },
    },
    // big-kid extras
    {
      id: 'butterfly-kite',
      kind: 'size',
      theme: 'size',
      hit: { type: 'rect', x: 664, y: 52, w: 98, h: 128 },
      label: 'Big or small butterfly kite?',
      say: 'A big butterfly kite… and a little one!',
    },
    {
      id: 'kumo-wing',
      kind: 'position',
      theme: 'position',
      hit: { type: 'rect', x: 604, y: 404, w: 150, h: 118 },
      label: 'Wing down or wing up?',
      say: "Kumo's wing is folded… and up high!",
    },
    {
      id: 'little-fish',
      kind: 'direction',
      theme: 'left-right',
      hit: { type: 'rect', x: 432, y: 232, w: 112, h: 62 },
      label: 'Little fish swims left or right?',
      say: 'The little fish kite swims this way… and that way!',
    },
  ],
  draw(c) {
    let s = defs(valleyDefs());

    /* ---------------- sky */
    s += valleySky({ time: 'day' });
    s += sun(58, 58, 30, 'joy');
    s += swirlCloud(540, 64, 0.5) + swirlCloud(268, 236, 0.42, { opacity: 0.9 }) + swirlCloud(760, 250, 0.38, { flip: true, opacity: 0.9 });
    s += breeze(232, 44, 70) + breeze(470, 140, 60, { opacity: 0.75 }) + breeze(640, 300, 64, { opacity: 0.8 }) + breeze(30, 190, 52, { opacity: 0.75 });
    s += sparrows(500, 22, { fly: true, count: 2, s: 0.46, seed: 3 });

    /* ---------------- the valley below and the hill */
    s += mistyMountains(436, { seed: 5, height: 0.6 });
    s += house(84, 446, 0.3, { roof: '#79C2A8', lanterns: ['#F47C86'] }) + house(214, 438, 0.24, { lanterns: ['#FFD66B'], windows: 'square' });
    s += path(CREST, url('lvGrass'));
    s += path('M-10 474C120 444 262 420 410 418C560 416 690 438 810 458', 'none', { ...stroke('#E3F7CF', 4), opacity: 0.9 });
    s += blossomTree(762, 470, 0.66, { flip: true, flowers: 9, falling: 0 });
    for (const [x, y, k] of [
      [40, 520, 0.9],
      [250, 500, 0.8],
      [420, 520, 0.9],
      [560, 500, 0.8],
      [300, 586, 1.1],
      [560, 590, 1.1],
      [740, 520, 0.9],
      [212, 548, 1],
    ] as const)
      s += windyGrass(x, y, k);
    for (const [x, y, col] of [
      [70, 500, '#FFFFFF'],
      [372, 500, '#FFE38A'],
      [470, 552, '#FFC4D8'],
      [610, 500, '#D8C6FF'],
      [240, 588, '#FFC4D8'],
      [520, 580, '#FFFFFF'],
    ] as const) {
      for (let p = 0; p < 5; p++) s += circle(x + Math.cos((p * 72 * Math.PI) / 180) * 4, y + Math.sin((p * 72 * Math.PI) / 180) * 4, 3, col, stroke('#D9B5C8', 1));
      s += circle(x, y, 2.4, V.gold);
    }

    /* ---------------- strings, then the kites and the cranes */
    const butterS = c.pick('butterfly-kite', BUTTER[2], BUTTER_SMALL);
    s += kiteLine([FISH[0], FISH[1] + 4], DUMP_PAW);
    s += kiteLine([DIAMOND[0], DIAMOND[1]], REN_PAW);
    s += kiteLine([SHAPE[0], SHAPE[1]], SUKI_R);
    s += kiteLine([LITTLE[0], LITTLE[1]], SUKI_L);
    s += kiteLine([BUTTER[0], BUTTER[1]], KUMO_BEAK);
    s += kite(FISH[0], FISH[1], FISH[2], { shape: 'fish', color: c.pick('fish-kite', '#FF9EC4', '#7FC8FF'), accent: '#FFFFFF', mood: 'joy' });
    s += kite(DIAMOND[0], DIAMOND[1], DIAMOND[2], { shape: 'diamond', color: '#FFD66B', accent: '#8EC8FF', bows: c.pick('bows', 3, 5), bowColor: '#FF7F9E' });
    s += kite(SHAPE[0], SHAPE[1], SHAPE[2], { shape: c.pick('kite-shape', 'diamond', 'round'), color: '#86DDB0', accent: '#FF9EC4', bows: 3, bowColor: '#FFD66B' });
    s += kite(LITTLE[0], LITTLE[1], LITTLE[2], { shape: 'fish', color: '#FFAE6B', accent: '#FFF4D6', flip: c.on('little-fish'), mood: 'happy' });
    s += kite(BUTTER[0], BUTTER[1], butterS, { shape: 'butterfly', color: '#B9A2FF', accent: '#FFD66B', bows: 2, bowColor: '#FF9EC4' });
    CRANES.slice(0, c.pick('cranes', 3, 4)).forEach(([x, y, col, rot, k], i) => (s += paperCrane(x, y, k, { color: col, rot, pattern: i % 2 ? 'dots' : 'plain' })));
    s += fallingPetals(41, 6, { x: 560, y: 330, w: 200, h: 80 }, ['#FFC4D8', '#FFE0EC', '#FFFFFF']);

    /* ---------------- Ren and Suki on the crest */
    const love = c.on('ren-face');
    s += ren(REN[0], REN[1], { s: REN[2], pose: 'wave', mood: love ? 'love' : 'joy', look: 0.4, scarf: '#FF9EC4' });
    if (love) s += heart(258, 338, 12.5, '#FF7F9E', stroke('#C2506E', 2.4)) + heart(284, 310, 15, '#FF9DB4', stroke('#C2506E', 2.6)) + heart(256, 388, 11, '#FF7F9E', stroke('#C2506E', 2.2));
    s += suki(SUKI[0], SUKI[1], { s: SUKI[2], pose: 'cheer', mood: 'joy', bow: '#8EC8FF' });

    /* ---------------- Kumo holds his string in his beak */
    s += kumo(KUMO[0], KUMO[1], { s: KUMO[2], pose: c.pick('kumo-wing', 'stand', 'wave'), mood: 'happy', scarf: '#FFAE6B' });

    /* ---------------- the front: Dumpling, a picnic basket and the duck family */
    s += flowerBush(28, 606, 0.62, { flowers: 5, flower: '#FFC4D8' });
    s += dumpling(DUMP[0], DUMP[1], { s: DUMP[2], pose: 'wave', mood: 'joy', scarf: '#F47C86', look: 0.6 });
    s += peachBasket(392, 578, 0.62, { count: 5 });
    s += mamaDuck(520, 586, 0.42, { mood: 'joy' }) + duckling(470, 588, 0.4) + duckling(442, 590, 0.38);
    s += flowerBush(772, 606, 0.56, { flowers: 4, flower: '#FFE38A', flip: true }) + grassTuft(600, 598, 0.8);
    s += sparkle(300, 70, 6, '#FFFFFF') + sparkle(640, 120, 5, '#FFFFFF') + sparkle(150, 60, 5, '#FFFFFF') + sparkle(430, 330, 5, '#FFFFFF');
    return s;
  },
  sticker: {
    id: 'st-lv-5',
    name: 'Giggly Fish Kite',
    draw: () =>
      defs(valleyDefs()) +
      circle(100, 100, 82, '#E2F1FF', { opacity: 0.9 }) +
      kite(114, 90, 0.74, { shape: 'fish', color: '#FF9EC4', accent: '#FFFFFF', mood: 'joy', rot: -10 }) +
      breeze(26, 150, 70) +
      paperCrane(150, 150, 0.5, { color: '#FFD66B' }) +
      sparkle(40, 50, 8, '#FFFFFF') +
      sparkle(168, 38, 6, '#FFFFFF'),
  },
};
