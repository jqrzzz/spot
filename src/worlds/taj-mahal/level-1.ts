/**
 * Taj Mahal 1 — Peacock Garden Morning.
 *
 * A pink sunrise over the garden: the marble building at the far end of the long reflecting
 * pool, its reflection in the water, a row of fountains down the middle, cypress rows and flower
 * beds either side. Mira shows off her tail at the front, Ren waves from the walkway, Dumpling
 * sits with a mango and Goldie pops up in the pool.
 *
 * Layout: one-point perspective with the vanishing point at (400, 244); walkways and the cypress
 * rows run along lines through it. Characters stand on the front corners.
 */
import type { Level } from '../../core/types.ts';
import { cloud, defs, ellipse, g, n, path, stroke } from '../../art/kit.ts';
import { butterflies, dumpling, goldie, ren } from '../lantern-valley/characters.ts';
import { mira, parakeetPoints, parakeets } from './characters.ts';
import {
  T,
  bloom,
  cypress,
  farBirds,
  flowerBed,
  fountain,
  haze,
  lawn,
  lilyPad,
  peacockFeather,
  planter,
  poolPoint,
  reflectingPool,
  softGlow,
  sun,
  tajDefs,
  tajMahal,
  tajReflection,
  tajSky,
  treeLine,
  walkway,
} from './props.ts';

/** Garden perspective: depth 0 at the vanishing line (y 244), 1 at the bottom edge. */
const depth = (y: number): number => (y - 244) / 356;
const rowX = (off: number, y: number): number => n(400 + off * depth(y));

const POOL = { cx: 400, top: 304, bottom: 600, wTop: 22, wBot: 130 } as const;
const poolAt = (t: number) => poolPoint(POOL.cx, POOL.top, POOL.bottom, t, POOL);

/** Cypress rows: base y of each tree (the same on both sides). */
const CYPRESS_Y = [314, 338, 370, 414];

/** Fountains down the pool (t along it); the fourth is the difference. */
const FOUNTAIN_T = [0.06, 0.2, 0.37, 0.63];

const PARAKEETS = { x: 64, y: 64, gap: 62, s: 0.82 } as const;

const BED_R = { x: 640, y: 382, w: 150, h: 44 } as const;

/** A little mango held in two paws (Dumpling's local coords). */
const mango = (): string =>
  path('M-12 -44C-14 -56 -4 -62 6 -60C14 -58 16 -48 12 -40C8 -32 -8 -32 -12 -44Z', '#FFC44D', stroke('#D98A2B', 2.6)) +
  path('M-3 -58C-6 -50 -2 -42 4 -38', 'none', { ...stroke('#FF9A3C', 2), opacity: 0.6 }) +
  path('M2 -61Q8 -70 16 -66Q10 -60 2 -61Z', T.leaf, stroke(T.leafLine, 1.8));

export const level1: Level = {
  id: 'tm-1',
  title: 'Peacock Garden Morning',
  findCount: 3,
  bigCount: 6,
  differences: [
    {
      id: 'tail',
      kind: 'shape',
      theme: 'shapes',
      hit: { type: 'rect', x: 20, y: 396, w: 222, h: 190 },
      label: 'Tail open or closed?',
      say: "Mira's tail is open like a fan in one picture and closed in the other!",
    },
    {
      id: 'goldie',
      kind: 'add',
      theme: 'memory',
      hit: { type: 'rect', x: 262, y: 512, w: 140, h: 72 },
      label: 'Goldie peeks out',
      say: 'Goldie pops up in the pool to say good morning!',
    },
    {
      id: 'parakeets',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 24, y: 24, w: 216, h: 104 },
      label: '2 parakeets and 3 parakeets',
      say: 'Two green parakeets, or three? Let us count them!',
      count: {
        a: parakeetPoints(PARAKEETS.x, PARAKEETS.y, 2, { fly: true, gap: PARAKEETS.gap, s: PARAKEETS.s }),
        b: parakeetPoints(PARAKEETS.x, PARAKEETS.y, 3, { fly: true, gap: PARAKEETS.gap, s: PARAKEETS.s }),
      },
    },
    {
      id: 'fountain',
      kind: 'add',
      theme: 'sequences',
      hit: { type: 'rect', x: 348, y: 376, w: 104, h: 126 },
      label: 'A splashing fountain',
      say: 'One fountain splashes up high in one picture!',
    },
    {
      id: 'bed',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'ellipse', cx: BED_R.x, cy: BED_R.y - 4, rx: 90, ry: 36 },
      label: 'Pink or yellow flowers?',
      say: 'The flowers in the bed are pink in one picture and yellow in the other.',
    },
    {
      id: 'sun',
      kind: 'size',
      theme: 'size',
      hit: { type: 'circle', cx: 676, cy: 100, r: 82 },
      label: 'Big sun or little sun?',
      say: 'The morning sun is big in one picture and little in the other!',
    },
    {
      id: 'ren',
      kind: 'direction',
      theme: 'left-right',
      hit: { type: 'rect', x: 500, y: 428, w: 128, h: 132 },
      label: 'Ren faces left or right?',
      say: 'Ren turns one way in one picture and the other way in the other.',
    },
  ],
  draw: (c) => {
    let s = defs(tajDefs());
    // sky, sun, clouds and the far garden wall
    s += tajSky({ time: 'dawn' });
    s += softGlow(676, 100, 110, '#FFF1B8', 0.8) + sun(676, 100, c.pick('sun', 36, 48), 'joy', { glow: false });
    s += cloud(156, 176, 0.62, { fill: '#FFF4F7', shade: '#F6CFE0' }) + cloud(612, 196, 0.5, { fill: '#FFF4F7', shade: '#F6CFE0' });
    s += farBirds(5, 3, { x: 500, y: 150, w: 110, h: 50 }, '#B58BB8');
    s += haze(282, { time: 'dawn', h: 70 });
    s += treeLine(300, { time: 'dawn', wall: true, seed: 11 });
    s += lawn(300, { time: 'dawn', seed: 8, tufts: 14, flowers: 8 });
    // the landmark
    s += tajMahal(400, 298, 0.56, { time: 'dawn' });
    // walkways along the pool
    for (const sx of [-1, 1]) {
      const pts: Array<[number, number]> = [
        [rowX(sx * 250, 304), 304],
        [rowX(sx * 160, 304), 304],
        [rowX(sx * 160, 600), 600],
        [rowX(sx * 250, 600), 600],
      ];
      s += walkway(sx < 0 ? pts : [pts[1], pts[0], pts[3], pts[2]], { time: 'dawn', joints: 7 });
    }
    // the long pool with the reflection
    s += reflectingPool(POOL.cx, POOL.top, POOL.bottom, {
      time: 'dawn',
      wTop: POOL.wTop,
      wBot: POOL.wBot,
      id: 'tm1Pool',
      reflection: tajReflection(400, 304, 0.56, '#FFFFFF', { opacity: 0.45, squash: 0.62 }),
    });
    s += lilyPad(456, 582, 0.5, { flower: '#FFC4D8', rot: -10 }) + lilyPad(494, 556, 0.36, { flower: false, rot: 20 });
    // fountains down the middle
    FOUNTAIN_T.forEach((t, i) => {
      const [x, y, k] = poolAt(t);
      s += fountain(x, y, k * 1.55, { on: i < 3 || c.on('fountain'), time: 'dawn', h: 90 });
    });
    // cypress rows (drawn far to near)
    CYPRESS_Y.forEach((y) => {
      const k = depth(y) * 1.22;
      s += cypress(rowX(-300, y), y, k) + cypress(rowX(300, y), y, k);
    });
    // flower borders along the outer edges of the walkways
    [326, 352, 386, 432, 492].forEach((y, i) => {
      const r = 3 + depth(y) * 9;
      s += bloom(rowX(-262, y), y, r, T.flowers[i % 3]) + bloom(rowX(262, y), y, r, T.flowers[(i + 1) % 3]);
    });
    // flower beds on the lawns either side
    s += flowerBed(158, 384, 150, 44, { flower: '#FFFFFF', flower2: '#C9B3FF', time: 'dawn' });
    const bedColor = c.pick('bed', '#FF9EC4', '#FFD45C');
    s += flowerBed(BED_R.x, BED_R.y, BED_R.w, BED_R.h, { flower: bedColor, time: 'dawn' });
    s += planter(56, 470, 0.62, { flower: '#FF9EC4' }) + planter(750, 470, 0.62, { flower: '#FFD45C' });
    s += butterflies(4, 2, { x: 690, y: 300, w: 80, h: 40 }, { s: 0.62 });
    // the parakeets flying in
    s += parakeets(PARAKEETS.x, PARAKEETS.y, { count: c.pick('parakeets', 2, 3), fly: true, gap: PARAKEETS.gap, s: PARAKEETS.s });
    // Goldie in the pool
    if (c.on('goldie')) s += goldie(332, 568, { s: 0.72, pose: 'peek', mood: 'joy', look: -1, flip: true, water: '#B9E7F4' });
    // the friends at the front
    s += mira(130, 578, { s: 0.88, pose: 'wave', mood: 'joy', look: 1, tail: c.pick('tail', 'open', 'closed') });
    s += ren(564, 548, { s: 0.6, pose: 'wave', mood: 'happy', flip: c.pick('ren', true, false) });
    s += peacockFeather(628, 586, 0.5, { rot: -96 });
    s += dumpling(704, 590, { s: 0.7, pose: 'sit', mood: 'happy', look: -1, holding: mango() });
    s += g(ellipse(400, 598, 140, 4, '#FFFFFF', { opacity: 0.25 }));
    return s;
  },
  sticker: {
    id: 'st-tm-1',
    name: 'Morning Mira',
    draw: () => defs(tajDefs()) + mira(100, 182, { s: 0.74, pose: 'wave', mood: 'joy' }),
  },
};
