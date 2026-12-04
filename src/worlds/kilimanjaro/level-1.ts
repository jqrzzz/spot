/**
 * Level 1 — Morning at the Trailhead.
 * A fresh, bright morning at the foot of the mountain. The snowy top floats above a ring of
 * cloud, giraffes nibble the acacias, a family of elephants strolls across the meadow and a
 * wooden sign points the way with little pictures. Kibo the colobus monkey has his backpack on
 * and waves hello to Kito and Ziggy, who have come up from the savanna to walk the trail with him.
 * Practises counting, position, colours, left and right, feelings and spotting what is missing.
 */
import type { Level, Point } from '../../core/types.ts';
import { defs, ellipse, heart, n, shine, stroke } from '../../art/kit.ts';
import { elephant, butterflies, kito, ziggy } from '../savanna-safari/characters.ts';
import { giraffe, hyraxes, kibo } from './characters.ts';
import {
  KI,
  SV,
  acacia,
  bananaPlant,
  bloom,
  boulder,
  coffeeBush,
  farBird,
  farPlain,
  farTrees,
  flowerPatch,
  grassTuft,
  haze,
  kiliDefs,
  kiliMountain,
  kiliSheet,
  kiliSky,
  kiliSun,
  savannaGround,
  tintedCloud,
  trail,
  trailSign,
} from './props.ts';

/* ------------------------------------------------------------------ layout */

const HORIZON = 300;
const GROUND = 336;
/** The mountain: foot centre x, foot y, width, height. */
const MOUNT: [number, number, number, number] = [400, 318, 800, 258];
/** Kibo at the front left (ground point, scale). */
const KIBO: [number, number, number] = [292, 584, 1.02];
/** Ziggy beside the sign, Kito on the right. */
const ZIGGY: [number, number, number] = [560, 592, 0.8];
const KITO: [number, number, number] = [700, 594, 0.86];
/** The trail sign (post foot, scale). */
const SIGN: [number, number, number] = [452, 556, 0.9];
/** The banana plant at the front left (foot, scale). */
const BANANA: [number, number, number] = [72, 606, 0.94];
/** The browsing giraffe (hooves, scale) and its acacia. */
const GIRAFFE: [number, number, number] = [196, 440, 0.78];
/** Elephants strolling across the meadow: x, foot y, scale, trunk; the third only joins in the changed picture. */
const ELEPHANTS: Array<[number, number, number, 'down' | 'up']> = [
  [536, 384, 0.42, 'down'],
  [612, 380, 0.3, 'up'],
  [716, 372, 0.4, 'down'],
];
const elephantPts = (count: number): Point[] => ELEPHANTS.slice(0, count).map(([x, y, k]) => [n(x), n(y - 100 * k)] as Point);

/** A heart-shaped cloud centred on (x, y). */
function heartCloud(x: number, y: number, r: number): string {
  return heart(x, y + 5, r, '#E4ECFF') + heart(x, y, r, '#FFFFFF') + shine(x - r * 0.5, y - r * 0.3, r * 0.2, r * 0.1, -40, 0.6);
}

export const level1: Level = {
  id: 'ki-1',
  title: 'Morning at the Trailhead',
  findCount: 3,
  bigCount: 6,
  differences: [
    {
      id: 'cloud',
      kind: 'shape',
      theme: 'shapes',
      hit: { type: 'circle', cx: 112, cy: 74, r: 56 },
      label: 'Round cloud or heart cloud?',
      say: 'A fluffy cloud floats by… and turns into a heart!',
    },
    {
      id: 'hat',
      kind: 'add',
      theme: 'memory',
      hit: { type: 'rect', x: KIBO[0] - 66, y: 350, w: 132, h: 82 },
      label: 'Hat on or hat off?',
      say: 'Kibo wears his sunny hiking hat… and now his head is bare!',
    },
    {
      id: 'elephants',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 664, y: 282, w: 108, h: 100 },
      label: '2 elephants and 3 elephants',
      say: 'Two elephants go for a walk… and here comes one more!',
      count: { a: elephantPts(2), b: elephantPts(3) },
    },
    {
      id: 'giraffe',
      kind: 'position',
      theme: 'position',
      hit: { type: 'rect', x: 50, y: 158, w: 158, h: 178 },
      label: 'Neck up or neck down?',
      say: 'The giraffe stretches up tall… and bends down for a leafy snack!',
    },
    {
      id: 'kitohat',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'rect', x: 636, y: 410, w: 128, h: 60 },
      label: 'Pink hat or blue hat?',
      say: 'Kito has a sun hat for the walk. What colour is it?',
    },
    {
      id: 'sign',
      kind: 'direction',
      theme: 'left-right',
      hit: { type: 'rect', x: 396, y: 420, w: 114, h: 62 },
      label: 'Arrow left or arrow right?',
      say: 'The little tent arrow points one way… and then the other way!',
    },

    {
      id: 'bananas',
      kind: 'remove',
      theme: 'nature',
      hit: { type: 'rect', x: 68, y: 488, w: 68, h: 92 },
      label: 'Bananas or no bananas?',
      say: 'A bunch of bananas grows on the plant… and now they are picked!',
    },
  ],
  draw(c) {
    let s = defs(kiliDefs());

    /* bright morning sky */
    s += kiliSky('day');
    s += kiliSun(722, 74, 34, { mood: 'happy' });
    s += c.on('cloud') ? heartCloud(112, 70, 40) : tintedCloud(112, 70, 0.6);
    s += tintedCloud(560, 46, 0.42, 'day', 0.95);
    s += farBird(612, 120, 0.8) + farBird(640, 106, 0.6) + farBird(180, 132, 0.7);

    /* the great mountain with its ring of cloud */
    s += kiliMountain(MOUNT[0], MOUNT[1], MOUNT[2], MOUNT[3], { time: 'day', clouds: true, seed: 5 });

    /* far plain, little trees and the meadow */
    s += farPlain(HORIZON - 8, GROUND + 6, { seed: 4, color: '#D8E7A8' });
    s += farTrees(7, 9, HORIZON + 4, { s: 0.8, color: '#9FCB94' });
    s += haze(HORIZON + 4, { h: 36 });
    s += savannaGround(GROUND, { seed: 11, wave: 10, fill: 'url(#kiMeadow)', line: '#8FBF7E' });

    /* acacia and the browsing giraffe on the left */
    s += giraffe(328, 372, 0.44, { flip: true, spots: 6 });
    s += acacia(70, 404, 0.86, { tiers: 2, nests: 1, flip: true });
    s += giraffe(GIRAFFE[0], GIRAFFE[1], GIRAFFE[2], { flip: true, reach: c.pick('giraffe', 0, 24) });
    s += grassTuft(300, 404, 0.6) + bloom(268, 406, 0.6, SV.marigold, { kind: 'star' });

    /* elephants strolling across the meadow */
    for (const [x, y, k, trunk] of ELEPHANTS.slice(0, c.pick('elephants', 2, 3))) s += elephant(x, y, k, { trunk, flip: true });
    s += boulder(430, 380, 70, 34, {}) + hyraxes(430, 352, { count: 3, s: 0.42, spacing: 18 });

    /* the trail winding up towards the mountain */
    s += trail({ x0: 400, y0: GROUND + 6, x1: 410, y1: 612, w0: 18, w1: 170, bend: 60, seed: 3, pebbles: 9 });

    /* coffee on the right, flowers along the path */
    s += coffeeBush(770, 470, 0.7, { cherries: 6 });
    s += flowerPatch(3, 7, { x: 220, y: 440, w: 140, h: 30 }, [SV.pink, '#FFFFFF', KI.violet, SV.marigold]);
    s += grassTuft(520, 470, 0.7) + grassTuft(170, 470, 0.7, { flip: true });

    /* the trail sign */
    s += trailSign(SIGN[0], SIGN[1], SIGN[2], { icons: ['peak', 'tent', 'drop'], dirs: [1, c.pick('sign', -1, 1), 1] });

    /* banana plant at the front left */
    s += bananaPlant(BANANA[0], BANANA[1], BANANA[2], { bunch: !c.on('bananas') });

    /* Kibo with his backpack */
    s += kibo(KIBO[0], KIBO[1], { s: KIBO[2], pose: 'wave', mood: 'joy', backpack: KI.coral, hat: c.on('hat') ? undefined : '#F7D88A', hatBand: KI.sky });

    /* Ziggy and Kito */
    s += ziggy(ZIGGY[0], ZIGGY[1], { s: ZIGGY[2], pose: 'stand', mood: 'joy', bow: SV.pink, flip: true });
    s += kito(KITO[0], KITO[1], { s: KITO[2], pose: 'wave', mood: 'happy', flip: true, bag: KI.sky, hat: c.pick('kitohat', '#FFB8D6', '#9FD8FF'), hatBand: KI.lemon });

    /* front details */
    s += bloom(200, 598, 0.8, SV.pink) + bloom(232, 590, 0.7, '#FFFFFF', { kind: 'star' }) + bloom(620, 600, 0.7, KI.violet);
    s += grassTuft(372, 600, 0.8) + grassTuft(780, 598, 0.8, { flip: true });
    s += butterflies(2, 2, { x: 330, y: 260, w: 120, h: 40 }, { s: 0.55, colors: [SV.marigold, SV.pink] });
    return s;
  },
  sticker: {
    id: 'st-ki-1',
    name: 'Trail Buddy Kibo',
    draw: () => kiliSheet() + kiliMountain(100, 120, 190, 96, { mawenzi: false, seed: 2, line: 0.5 }) + ellipse(100, 178, 88, 20, '#D5E8A4', stroke('#8FBF7E', 3)) + kibo(104, 186, { s: 0.8, pose: 'wave', mood: 'joy', backpack: KI.coral, hat: '#F7D88A', hatBand: KI.sky }),
  },
};
