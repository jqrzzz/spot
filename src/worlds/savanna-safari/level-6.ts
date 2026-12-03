/**
 * Level 6 — Flamingo Lake.
 * Evening at the great pink-and-blue lake. The big orange sun sinks towards the hills and its
 * glow spreads across the water, where a crowd of flamingos wade and feed: some stand on one
 * leg, some dip their heads right down. A shy hippo peeks up between the lily pads. Zuri and
 * Ziggy have spread a picnic mat on the sandy shore to watch the flamingos and the sunset.
 * Practises counting (flamingos, lily pads), colours, patterns and left & right.
 */
import type { Level, Point } from '../../core/types.ts';
import { defs, g, n, sparkle } from '../../art/kit.ts';
import { birdFlock, flamingo, hippoPeek, ziggy, zuri } from './characters.ts';
import {
  SV,
  acacia,
  basket,
  bigSun,
  bloom,
  boulder,
  canteen,
  duskVeil,
  farPlain,
  farTrees,
  grassTuft,
  haze,
  lake,
  mountains,
  patternRect,
  reeds,
  savannaDefs,
  savannaGround,
  sky,
  songbird,
  streakCloud,
  tallGrass,
  waterLily,
} from './props.ts';

/* ------------------------------------------------------------------ layout */

const HORIZON = 292;
/** The lake: centre, width, height (water ellipse). */
const LAKE: [number, number, number, number] = [404, 404, 770, 176];
/** The setting sun. */
const SUN: [number, number, number] = [540, HORIZON + 4, 66];

/** Left flamingos: feet, scale, head down?, one leg? The colour and direction differences use two of them. */
const LEFT: Array<[number, number, number, boolean, boolean]> = [
  [248, 398, 0.6, true, false],
  [356, 390, 0.58, false, true],
];
const PINKWHITE: [number, number, number] = [196, 410, 0.66];
const TURN: [number, number, number] = [302, 410, 0.66];

/** The feeding flock on the right (counting), heads down: feet, one leg?; the fifth joins in the changed picture. */
const FLOCK: Array<[number, number, boolean]> = [
  [508, 404, false],
  [562, 398, true],
  [616, 406, false],
  [670, 398, true],
];
const FLOCK_EXTRA: [number, number, boolean] = [722, 410, false];
const FLOCK_S = 0.8;

/** Hippo (waterline centre) and lily pads (the third only in the changed picture). */
const HIPPO: [number, number, number] = [402, 468, 0.72];
const LILIES: Array<[number, number, number]> = [
  [200, 470, 0],
  [296, 472, 24],
];
const LILY_EXTRA: [number, number, number] = [250, 458, -14];
const LILY_S = 1.35;

/** The cast on the shore. */
const ZURI: [number, number, number] = [80, 594, 0.78];
const ZIGGY: [number, number, number] = [726, 588, 0.86];
/** The picnic mat: left x, top y, width, height (drawn slanted). */
const MAT: [number, number, number, number] = [440, 520, 176, 46];

/* ------------------------------------------------------------------ local helpers */

/** Body centre of a flamingo (for counting badges). */
const flamPt = (x: number, y: number, s: number): Point => [x - 6 * s, y - 88 * s];

/** A picnic mat seen at a slant, with a patterned weave and fringe. */
function mat(x: number, y: number, w: number, h: number, pattern: 'stripes' | 'zigzag'): string {
  const colors = ['#FFE8C2', SV.teal, SV.coral];
  let fringe = '';
  for (let xx = 6; xx < w - 2; xx += 9) fringe += `M${n(xx)} ${h}v7M${n(xx)} 0v-6`;
  const art = patternRect(0, 0, w, h, pattern, colors, { rx: 5, outline: '#C49A74', width: 3 }) + `<path d="${fringe}" fill="none" stroke="${SV.coral}" stroke-width="3" stroke-linecap="round"/>`;
  return g(art, { transform: `translate(${n(x)} ${n(y)}) skewX(-28)` });
}

/* ------------------------------------------------------------------ level */

export const level6: Level = {
  id: 'sa-6',
  title: 'Flamingo Lake',
  findCount: 5,
  bigCount: 8,
  differences: [
    {
      id: 'hippo',
      kind: 'add',
      theme: 'nature',
      hit: { type: 'circle', cx: HIPPO[0], cy: HIPPO[1] - 22, r: 54 },
      label: 'Hippo or no hippo?',
      say: 'A shy hippo peeks up out of the water… hello, hippo!',
    },
    {
      id: 'flock',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 466, y: 312, w: 304, h: 106 },
      label: '4 flamingos and 5 flamingos',
      say: 'Four pink flamingos… and five!',
      count: {
        a: FLOCK.map(([x, y]) => flamPt(x, y, FLOCK_S)),
        b: [...FLOCK, FLOCK_EXTRA].map(([x, y]) => flamPt(x, y, FLOCK_S)),
      },
    },
    {
      id: 'zuri',
      kind: 'position',
      theme: 'position',
      hit: { type: 'rect', x: ZURI[0] - 52, y: ZURI[1] - 232, w: 122, h: 160 },
      label: 'Head straight or tilted?',
      say: 'Zuri holds her head up straight… and tilts it to one side!',
    },
    {
      id: 'mat',
      kind: 'pattern',
      theme: 'patterns',
      hit: { type: 'rect', x: MAT[0] - 34, y: MAT[1] - 12, w: MAT[2] + 40, h: MAT[3] + 26 },
      label: 'Stripes or zigzags?',
      say: 'The picnic mat has stripes… and zigzags!',
    },
    {
      id: 'ziggy',
      kind: 'position',
      theme: 'position',
      hit: { type: 'rect', x: ZIGGY[0] - 60, y: ZIGGY[1] - 136, w: 119, h: 133 },
      label: 'Standing or prancing?',
      say: 'Ziggy stands still… and prances for joy!',
    },
    // big-kid extras
    {
      id: 'lilies',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 162, y: 428, w: 172, h: 62 },
      label: '2 lily pads and 3 lily pads',
      say: 'Two lily pads… and three!',
      count: {
        a: LILIES.map(([x, y]) => [x, y] as Point),
        b: [...LILIES, LILY_EXTRA].map(([x, y]) => [x, y] as Point),
      },
    },
    {
      id: 'white',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'rect', x: PINKWHITE[0] - 34, y: PINKWHITE[1] - 110, w: 64, h: 116 },
      label: 'Pink or white flamingo?',
      say: 'A pink flamingo… and a snowy white one!',
    },
    {
      id: 'turn',
      kind: 'direction',
      theme: 'left-right',
      hit: { type: 'rect', x: TURN[0] - 34, y: TURN[1] - 110, w: 68, h: 116 },
      label: 'Facing left or right?',
      say: 'This flamingo looks one way… and then the other way!',
    },
  ],
  draw(c) {
    const [lx, ly, lw, lh] = LAKE;
    const [sx, sy, sr] = SUN;
    let s = defs(savannaDefs());

    /* sunset sky */
    s += sky('sunset');
    s += streakCloud(150, 70, 200, { color: '#FFE3EE', shade: '#F6B4CF' }) + streakCloud(690, 54, 150, { color: '#FFE3EE', shade: '#F6B4CF' }) + streakCloud(400, 150, 120, { color: '#FFEBD8', shade: '#F7C0B4', opacity: 0.9 });
    const sunArt = bigSun(sx, sy, sr, { bands: 3 });
    s += sunArt;
    s += birdFlock(290, 110, { count: 5, s: 0.9, style: 'silhouette', color: '#9A6A8E', seed: 4 });

    /* far shore */
    s += mountains(HORIZON + 4, { time: 'sunset', height: 64, seed: 7, peaks: 5 });
    s += farPlain(HORIZON - 4, HORIZON + 30, { time: 'sunset' });
    s += farTrees(12, 6, HORIZON + 8, { time: 'sunset', s: 0.85 });
    s += haze(HORIZON + 6, { h: 40, opacity: 0.45 });
    s += savannaGround(HORIZON + 18, { time: 'sunset', seed: 17, wave: 6 });
    s += acacia(118, 330, 0.36, { tiers: 2 }) + acacia(760, 334, 0.3, { tiers: 1 });

    /* the lake, with the sun's glow mirrored in it */
    s += lake(lx, ly, lw, lh, { reflect: sunArt, ripples: 2 });
    s += reeds(46, 436, 0.9, { count: 6 }) + reeds(770, 430, 0.8, { count: 5, flip: true }) + reeds(140, 470, 0.7, { count: 4 });

    /* the left flamingos (two of them change) */
    s += flamingo(LEFT[0][0], LEFT[0][1], LEFT[0][2], { head: LEFT[0][3] ? 'down' : 'up', legs: LEFT[0][4] ? 1 : 2 });
    s += flamingo(LEFT[1][0], LEFT[1][1], LEFT[1][2], { head: LEFT[1][3] ? 'down' : 'up', legs: LEFT[1][4] ? 1 : 2, flip: true });
    s += flamingo(PINKWHITE[0], PINKWHITE[1], PINKWHITE[2], { legs: 1, color: c.pick('white', SV.flamingo, '#FFFFFF') });
    s += flamingo(TURN[0], TURN[1], TURN[2], { legs: 1, flip: !c.on('turn') });

    /* the right flock (counting) */
    const flock = c.on('flock') ? [...FLOCK, FLOCK_EXTRA] : FLOCK;
    [...flock].sort((p, q) => p[1] - q[1]).forEach(([x, y, one]) => (s += flamingo(x, y, FLOCK_S, { head: 'down', legs: one ? 1 : 2 })));

    /* lily pads and the hippo */
    const lilies = c.on('lilies') ? [...LILIES, LILY_EXTRA] : LILIES;
    lilies.forEach(([x, y, rot], i) => (s += waterLily(x, y, LILY_S, { flower: i === 1 ? false : i === 2 ? '#FFFFFF' : '#FFB8D6', rot })));
    if (c.on('hippo')) s += hippoPeek(HIPPO[0], HIPPO[1], HIPPO[2], { mood: 'joy', flower: SV.pink });

    /* the shore: picnic mat, basket, Zuri and Ziggy */
    s += grassTuft(352, 536, 0.6) + grassTuft(632, 520, 0.55, { flip: true, seeds: true });
    s += boulder(372, 572, 58, 34, { lichen: '#FFD6C2' }) + boulder(334, 580, 30, 18, { crack: false });
    s += songbird(376, 538, 0.9, { color: SV.birds[0] });
    s += mat(MAT[0], MAT[1], MAT[2], MAT[3], c.pick('mat', 'stripes', 'zigzag'));
    s += basket(528, 560, 0.62, { fill: 'mangoes', count: 3, band: SV.violet, pattern: 'dots' }) + canteen(586, 552, 0.8, SV.coral as never);
    s += zuri(ZURI[0], ZURI[1], { s: ZURI[2], pose: 'stand', mood: 'happy', look: 1, neck: c.on('zuri') ? 'tilt' : 'straight', bow: SV.pink });
    s += ziggy(ZIGGY[0], ZIGGY[1], { s: ZIGGY[2], pose: c.pick('ziggy', 'stand', 'prance'), mood: 'joy', look: -1, flip: true, scarf: SV.marigold });

    /* foreground grass and flowers */
    s += tallGrass(180, 330, 612, { h: 48, seed: 9, step: 30 });
    s += bloom(224, 590, 0.9, SV.pink) + bloom(300, 598, 0.8, '#FFFFFF', { kind: 'star' }) + bloom(640, 596, 0.85, SV.marigold, { kind: 'cup' });

    /* the warm glow of the setting sun over everything */
    s += duskVeil({ opacity: 0.08 });
    s += sparkle(470, 220, 7, '#FFF3C8') + sparkle(620, 200, 6, '#FFF3C8') + sparkle(300, 360, 5, '#FFFFFF');
    return s;
  },
  sticker: {
    id: 'st-sa-6',
    name: 'Sunset Flamingo',
    draw: () =>
      defs(savannaDefs()) +
      bigSun(100, 118, 64, { bands: 3, glow: false }) +
      lake(100, 170, 170, 36, { ripples: 1 }) +
      flamingo(104, 174, 1.0, { legs: 1 }) +
      sparkle(34, 44, 9, '#FFE38A') +
      sparkle(172, 60, 7, '#FFE38A'),
  },
};
