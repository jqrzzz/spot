/**
 * Level 1 — Misty Meadow Breakfast.
 * Dawn in the green highlands. Mist drifts between the hills and the old volcano wears its cloud
 * hat. Tito the giant tortoise has found a leaf piled with guavas for breakfast, a little finch
 * rides on his shell, a baby tortoise toddles over to join him, Bongo the capybara wallows in the
 * cool mud pond, Snooze the sloth dangles from a daisy tree and Zip the hummingbird zooms by.
 * Practises noticing, colours, counting, feelings, patterns, left & right and big & small.
 */
import type { Level, Point } from '../../core/types.ts';
import { circle, defs, ellipse } from '../../art/kit.ts';
import { bongo, snooze, zip } from '../rainforest-canopy/characters.ts';
import { finch, littleTortoise, tito } from './characters.ts';
import {
  GA,
  galapagosDefs,
  guavaLeaf,
  guavaPoints,
  hills,
  islandFlower,
  islandSky,
  islandSun,
  lavaBoulder,
  meadow,
  mistBand,
  mudPool,
  scalesiaBranch,
  scalesiaTree,
  sparkle,
  streakCloud,
  tuft,
  volcanoIsland,
} from './props.ts';

/* ------------------------------------------------------------------ layout */

/** Tito: ground point + scale. His head is near (484, 420), the flower behind his ear near (449, 393). */
const TITO: [number, number, number] = [350, 556, 0.92];

/** The guava breakfast leaf in front of his nose. */
const GUAVA: [number, number, number] = [548, 578, 1.45];

/** The daisy tree Snooze hangs from (x, base, height). */
const TREE: [number, number, number] = [104, 470, 320];
const SNOOZE_S = 0.62;

/** Bongo wallowing in the mud pond (waterline point). */
const POND: [number, number, number, number] = [640, 464, 132, 32];
const BONGO: [number, number, number] = [660, 470, 0.74];

/** The rising sun: x, high y, low y (radius 40). */
const SUN: [number, number, number] = [700, 118, 206];

/** Zip zooming over the meadow. */
const ZIP: [number, number] = [560, 246];

/** The baby tortoise toddling in (bottom left). */
const BABY: [number, number] = [118, 568];

const guavaPts = (count: number): Point[] => guavaPoints(GUAVA[0], GUAVA[1], GUAVA[2], count).map(([x, y]) => [x, y] as Point);

/** A little yellow warbler perched on Bongo's head (Bongo head-local coordinates, head top ≈ (-4, -88)). */
const warbler = finch(-6, -86, 1.9, { color: '#FFD84D', mood: 'happy' });

/* ------------------------------------------------------------------ level */

export const level1: Level = {
  id: 'ga-1',
  title: 'Misty Meadow Breakfast',
  findCount: 3,
  bigCount: 6,
  differences: [
    {
      id: 'bird',
      kind: 'add',
      theme: 'nature',
      hit: { type: 'circle', cx: 650, cy: 384, r: 40 },
      label: 'Little bird or no bird?',
      say: 'A little yellow bird is sitting on Bongo’s head… and now it has flown off!',
    },
    {
      id: 'flower',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'circle', cx: 449, cy: 393, r: 28 },
      label: 'Pink or yellow flower?',
      say: 'Tito wears a pink flower… and a yellow one!',
    },
    {
      id: 'guavas',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 488, y: 500, w: 130, h: 84 },
      label: '3 guavas and 5 guavas',
      say: 'Three yummy guavas… and five!',
      count: { a: guavaPts(3), b: guavaPts(5) },
    },
    // big-kid extras
    {
      id: 'sun',
      kind: 'position',
      theme: 'position',
      hit: { type: 'rect', x: SUN[0] - 66, y: SUN[1] - 66, w: 132, h: SUN[2] - SUN[1] + 132 },
      label: 'Sun up high or down low?',
      say: 'The sun is up high… and down low, just rising!',
    },
    {
      id: 'shell',
      kind: 'pattern',
      theme: 'patterns',
      hit: { type: 'rect', x: 250, y: 398, w: 160, h: 86 },
      label: 'Plates or rings on the shell?',
      say: 'Tito’s shell has plates… and rings!',
    },
    {
      id: 'zip',
      kind: 'direction',
      theme: 'left-right',
      hit: { type: 'circle', cx: ZIP[0], cy: ZIP[1], r: 46 },
      label: 'Flying left or right?',
      say: 'Zip zooms this way… and that way!',
    },
    {
      id: 'baby',
      kind: 'size',
      theme: 'size',
      hit: { type: 'rect', x: 76, y: 516, w: 112, h: 60 },
      label: 'Big or small baby tortoise?',
      say: 'The baby tortoise is bigger… and smaller!',
    },
  ],
  draw(c) {
    let s = defs(galapagosDefs());

    /* ---------------- dawn sky, the sleepy sun and the old volcano with its cloud hat */
    s += islandSky({ time: 'dawn' });
    s += islandSun(SUN[0], c.pick('sun', SUN[1], SUN[2]), 40, { mood: 'sleepy', color: '#FFDD80' });
    s += streakCloud(160, 92, 170, { opacity: 0.8 }) + streakCloud(520, 64, 130, { opacity: 0.7 }) + streakCloud(330, 180, 120, { opacity: 0.6 });
    s += volcanoIsland(430, 336, 0.95, { time: 'dawn', cap: true, fade: 0.35, foam: false, cones: 1 });

    /* ---------------- rolling green highlands with mist between them */
    s += hills(334, { time: 'dawn', depth: 0, seed: 3, height: 54 });
    s += mistBand(320, { h: 56, opacity: 0.85 });
    s += hills(380, { time: 'dawn', depth: 1, seed: 6, height: 44, size: 140 });
    s += littleTortoise(520, 372, 0.26, { flip: true }) + littleTortoise(772, 376, 0.24);
    s += mistBand(378, { h: 40, opacity: 0.7, seed: 5 });
    s += meadow(408, { time: 'dawn', seed: 4, tufts: false });

    /* ---------------- the daisy trees */
    s += scalesiaTree(774, 430, 220, { time: 'dawn', flip: true });
    s += scalesiaTree(TREE[0], TREE[1], TREE[2], { time: 'dawn' });
    const [gx, gy] = scalesiaBranch(TREE[0], TREE[1], TREE[2]);
    s += snooze(gx, gy, { s: SNOOZE_S, mood: 'sleepy', zzz: true });

    /* ---------------- the mud pond with Bongo having a soak */
    s += mudPool(POND[0], POND[1], POND[2], POND[3], { time: 'dawn', weed: 12 });
    s += bongo(BONGO[0], BONGO[1], { s: BONGO[2], pose: 'swim', mood: 'happy', flip: true, onHead: c.on('bird') ? 'none' : warbler });
    s += tuft(520, 470, 0.7) + tuft(768, 482, 0.8, { flip: true }) + tuft(690, 432, 0.5);

    /* ---------------- Zip zooming past */
    s += zip(ZIP[0], ZIP[1], { s: 0.56, pose: 'hover', mood: 'joy', flip: c.on('zip'), trail: true });

    /* ---------------- meadow flowers, a mossy boulder and tufts */
    s += lavaBoulder(42, 600, 110, 60, { time: 'dawn' });
    s += ellipse(30, 552, 30, 9, GA.moss, { opacity: 0.9 });
    for (const [x, y, r, col] of [
      [210, 440, 7, GA.flowers[0]],
      [236, 452, 6, '#FFFFFF'],
      [470, 488, 6, GA.flowers[2]],
      [520, 432, 6, '#FFFFFF'],
      [26, 470, 7, GA.flowers[4]],
      [742, 560, 8, GA.flowers[0]],
      [770, 540, 6, '#FFFFFF'],
      [200, 590, 7, GA.flowers[1]],
      [300, 590, 6, '#FFFFFF'],
    ] as Array<[number, number, number, string]>)
      s += islandFlower(x, y, r, col);
    s += tuft(30, 520, 0.8) + tuft(212, 582, 0.7, { flip: true }) + tuft(470, 590, 0.8) + tuft(740, 600, 0.9);

    /* ---------------- Tito and his guava breakfast, a finch riding on his shell */
    s += guavaLeaf(GUAVA[0], GUAVA[1], GUAVA[2], { count: c.pick('guavas', 3, 5) });
    const [tx, ty, ts] = TITO;
    s += tito(tx, ty, {
      s: ts,
      mood: 'happy',
      smile: true,
      look: 0.8,
      flower: c.pick('flower', GA.flowers[0], GA.flowers[4]),
      pattern: c.pick('shell', 'plates', 'rings'),
    });
    s += finch(tx - 34, ty - 166, 0.9, { color: '#B49AA8', mood: 'happy', flip: true });

    /* ---------------- the baby tortoise toddling in */
    s += littleTortoise(BABY[0], BABY[1], c.pick('baby', 0.62, 0.42), { mood: 'happy' });

    /* ---------------- dewdrops sparkling in the dawn light */
    s += sparkle(300, 280, 6, '#FFF6C8') + sparkle(470, 236, 5, '#FFF6C8') + sparkle(560, 520, 5, '#FFFFFF') + sparkle(30, 420, 6, '#FFFFFF');
    return s;
  },
  sticker: {
    id: 'st-ga-1',
    name: 'Flower-Ear Tito',
    draw: () =>
      defs(galapagosDefs()) +
      circle(100, 104, 86, '#E1F4E4', { opacity: 0.95 }) +
      tito(86, 168, { s: 0.5, mood: 'happy', smile: true, flower: GA.flowers[0] }) +
      sparkle(36, 52, 8, '#FFE58A') +
      sparkle(170, 150, 7, '#FFFFFF'),
  },
};
