/**
 * Level 2 — Blue-Footed Sunset Dance.
 * The sun sinks into a peachy sea behind the volcano islands and the split rock. On the white
 * beach the blue-footed boobies huddle for their famous dance, stamping their bright blue feet,
 * while their leader spreads its wings. A sea lion balances a ball on her nose with her pup, a
 * frigatebird puffs up its red balloon overhead, marine iguanas bask on the warm black lava with
 * bright red crabs, Tito cheers with Mango riding on his shell, and Pepper claps along.
 * Practises noticing, size, colours, counting, feelings, patterns, left & right, position and shapes.
 */
import type { Level, Point } from '../../core/types.ts';
import { defs, ellipse } from '../../art/kit.ts';
import { mango, pepper } from '../rainforest-canopy/characters.ts';
import { beachBallMini, booby, boobyCrowd, boobyPoints, frigatebird, marineIguana, redCrab, seaLion, tito } from './characters.ts';
import {
  GA,
  beach,
  cactusTree,
  farIslands,
  galapagosDefs,
  islandFlower,
  islandSky,
  islandSun,
  lavaCactus,
  lavaRocks,
  sea,
  seaStack,
  sparkle,
  streakCloud,
  sunGlitter,
  volcanoIsland,
} from './props.ts';

/* ------------------------------------------------------------------ layout */

const HORIZON = 300;

/** The setting sun (centre, radius). */
const SUN: [number, number, number] = [400, 282, 44];

/** The split sea stack (waterline centre, scale). */
const STACK: [number, number, number] = [622, 306, 0.6];

/** The big frigatebird puffing its pouch (body centre, scale). */
const FRIGATE: [number, number, number] = [214, 112, 1];

/** Sea lion mum (ground point, scale) and the ball on her nose (centre, radius). */
const SEAL: [number, number, number] = [104, 476, 0.64];
const BALL: [number, number, number] = [168, 382, 30];
/** Her pup (ground point). */
const PUP: [number, number] = [78, 570];

/** The booby huddle (front ground line centre) and the dance leader. */
const CROWD = { x: 398, y: 556, s: 0.7, rows: 1, slots: 5, seed: 4, spread: 1.25, lifts: [1, 3], wingsUp: [] as number[] };
/** The dance leader up on the lava rocks. */
const LEADER: [number, number, number] = [736, 388, 0.7];

/** Pepper clapping along (ground point, scale). */
const PEPPER: [number, number, number] = [196, 580, 0.5];

/** Tito cheering on the right with Mango riding his shell. */
const TITO: [number, number, number] = [680, 594, 0.6];
const MANGO: [number, number, number] = [670, 486, 0.42];

/** The red crab that scuttles off (ground point, scale). */
const CRAB: [number, number, number] = [596, 474, 0.72];

/** The basking iguana that turns round (ground point, scale). */
const IGUANA: [number, number, number] = [592, 398, 0.52];

const crowdPts = (count: number): Point[] => boobyPoints(CROWD.x, CROWD.y, { ...CROWD, count }).map(([x, y]) => [x, y] as Point);

/* ------------------------------------------------------------------ level */

export const level2: Level = {
  id: 'ga-2',
  title: 'Blue-Footed Sunset Dance',
  findCount: 4,
  bigCount: 8,
  differences: [
    {
      id: 'pup',
      kind: 'add',
      theme: 'nature',
      hit: { type: 'rect', x: PUP[0] - 40, y: PUP[1] - 66, w: 82, h: 70 },
      label: 'Pup or no pup?',
      say: 'A little sea lion pup sits by its mum… and now it has gone for a swim!',
    },
    {
      id: 'pouch',
      kind: 'size',
      theme: 'size',
      hit: { type: 'circle', cx: FRIGATE[0] + 30, cy: FRIGATE[1] + 26, r: 36 },
      label: 'Big or small red pouch?',
      say: 'The frigatebird puffs up a big red balloon… and a small one!',
    },
    {
      id: 'frog',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'rect', x: PEPPER[0] - 44, y: PEPPER[1] - 86, w: 88, h: 92 },
      label: 'Green or blue frog?',
      say: 'Pepper is green… and blue!',
    },
    {
      id: 'boobies',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 250, y: 452, w: 296, h: 110 },
      label: '4 boobies and 5 boobies',
      say: 'Four dancing boobies… and five!',
      count: { a: crowdPts(4), b: crowdPts(5) },
    },
    // big-kid extras
    {
      id: 'leader',
      kind: 'expression',
      theme: 'emotions',
      hit: { type: 'rect', x: LEADER[0] - 48, y: LEADER[1] - 104, w: 96, h: 108 },
      label: 'Happy or cheering booby?',
      say: 'The booby on the rock is happy… and cheering with its wings up!',
    },
    {
      id: 'ball',
      kind: 'pattern',
      theme: 'patterns',
      hit: { type: 'circle', cx: BALL[0], cy: BALL[1], r: BALL[2] + 6 },
      label: 'Striped or spotty ball?',
      say: 'The ball has stripes… and spots!',
    },
    {
      id: 'iguana',
      kind: 'direction',
      theme: 'left-right',
      hit: { type: 'rect', x: IGUANA[0] - 76, y: IGUANA[1] - 52, w: 152, h: 58 },
      label: 'Facing left or right?',
      say: 'The iguana looks this way… and that way!',
    },
    {
      id: 'crab',
      kind: 'remove',
      theme: 'nature',
      hit: { type: 'rect', x: CRAB[0] - 34, y: CRAB[1] - 52, w: 68, h: 58 },
      label: 'Crab or no crab?',
      say: 'A bright red crab sits on the rock… and now it has scuttled away!',
    },
    {
      id: 'stack',
      kind: 'shape',
      theme: 'shapes',
      hit: { type: 'rect', x: STACK[0] - 50, y: STACK[1] - 124, w: 78, h: 126 },
      label: 'One rock or two rocks?',
      say: 'The big rock is split in two… and now it is one rock!',
    },
  ],
  draw(c) {
    let s = defs(galapagosDefs());

    /* ---------------- sunset sky, the sinking sun, the sea and far islands */
    s += islandSky({ time: 'sunset' });
    s += streakCloud(120, 214, 160, { color: '#FFE3D6', opacity: 0.8 }) + streakCloud(560, 196, 180, { color: '#FFD9E0', opacity: 0.7 }) + streakCloud(730, 110, 120, { color: '#FFE3D6', opacity: 0.6 });
    s += islandSun(SUN[0], SUN[1], SUN[2], { mood: 'happy', color: '#FFC27A' });
    s += farIslands(HORIZON, { time: 'sunset', count: 2, seed: 9, height: 20 });
    s += volcanoIsland(168, HORIZON + 2, 0.6, { time: 'sunset', cap: false, fade: 0.25, cones: 2 });
    s += sea(HORIZON, { time: 'sunset', seed: 6, wavelets: 8 });
    s += sunGlitter(SUN[0], HORIZON, { len: 90, w: 70, color: '#FFE0A8' });
    s += seaStack(STACK[0], STACK[1], STACK[2], { time: 'sunset', split: !c.on('stack') });
    s += frigatebird(476, 168, 0.34, { pouch: 0.6 });

    /* ---------------- the frigatebird with its red balloon */
    s += frigatebird(FRIGATE[0], FRIGATE[1], FRIGATE[2], { pouch: c.pick('pouch', 1.15, 0), mood: 'joy' });

    /* ---------------- the beach and the black lava rocks on the right */
    s += beach(376, { time: 'sunset', seed: 5, wave: 10 });
    s += cactusTree(500, 410, 0.62, { pads: 6, flowers: 3 });
    s += lavaRocks(700, 384, 380, 250, { time: 'sunset', pools: 2, seed: 7 });
    s += lavaCactus(780, 392, 0.5, { count: 2 });

    /* ---------------- iguanas and red crabs on the warm lava */
    s += marineIguana(IGUANA[0], IGUANA[1], IGUANA[2], { flip: c.on('iguana'), mood: 'calm', color: '#A7A3C9', patch: '#FF8F7A' });
    s += marineIguana(728, 446, 0.4, { flip: true, mood: 'sleepy', color: '#A7A3C9', patch: '#8FD3A0' });
    s += redCrab(572, 588, 0.46, { claws: 'up', mood: 'joy' }) + redCrab(454, 432, 0.4, { mood: 'happy' });
    if (!c.on('crab')) s += redCrab(CRAB[0], CRAB[1], CRAB[2], { mood: 'happy', claws: 'up' });
    const cheer = c.on('leader');
    s += booby(LEADER[0], LEADER[1], LEADER[2], { flip: true, mood: cheer ? 'joy' : 'happy', wings: cheer ? 'up' : 'fold' });

    /* ---------------- the sea lion with her ball and the pup */
    s += seaLion(SEAL[0], SEAL[1], SEAL[2], { pose: 'sit', mood: 'joy', look: 0.8 });
    s += beachBallMini(BALL[0], BALL[1], BALL[2], [GA.red, GA.lemon, GA.blue], c.on('ball'));
    if (!c.on('pup')) s += seaLion(PUP[0], PUP[1], 0.42, { pose: 'sit', mood: 'happy', color: '#C8A88E', look: 1 });

    /* ---------------- sand details */
    for (const [x, y, r, col] of [
      [26, 438, 7, GA.flowers[0]],
      [300, 410, 6, GA.flowers[3]],
      [620, 580, 6, '#FFFFFF'],
    ] as Array<[number, number, number, string]>)
      s += islandFlower(x, y, r, col);
    s += ellipse(212, 420, 12, 5, '#FFFFFF', { opacity: 0.7 }) + ellipse(466, 524, 10, 4, '#FFFFFF', { opacity: 0.6 });

    /* ---------------- the booby dance */
    s += boobyCrowd(CROWD.x, CROWD.y, { ...CROWD, count: c.pick('boobies', 4, 5) });

    /* ---------------- Pepper clapping along */
    s += pepper(PEPPER[0], PEPPER[1], { s: PEPPER[2], pose: 'cheer', mood: 'joy', color: c.pick('frog', '#9BE39A', '#8CC8FF'), shadow: true });

    /* ---------------- Tito cheering, Mango riding on his shell */
    s += tito(TITO[0], TITO[1], { s: TITO[2], pose: 'cheer', mood: 'joy', flip: false, hat: GA.peach, plate: ['#E6D0A0', '#F5C9A0'] });
    s += mango(MANGO[0], MANGO[1], { s: MANGO[2], pose: 'wave', mood: 'joy', shadow: false, flip: true });

    /* ---------------- evening sparkles */
    s += sparkle(320, 80, 7, '#FFF3C8') + sparkle(680, 60, 6, '#FFF3C8') + sparkle(40, 120, 5, '#FFF3C8');
    return s;
  },
  sticker: {
    id: 'st-ga-2',
    name: 'Happy Feet Booby',
    draw: () =>
      defs(galapagosDefs()) +
      ellipse(100, 108, 82, 84, '#E2F3FF', { opacity: 0.95 }) +
      booby(100, 184, 1.38, { mood: 'joy', wings: 'up', lift: 'front' }) +
      sparkle(36, 62, 8, '#FFE58A') +
      sparkle(166, 150, 7, '#FFFFFF'),
  },
};
