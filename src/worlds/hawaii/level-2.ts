/**
 * Level 2 — Turtle Beach Morning.
 * A bright, breezy morning on a black-sand beach. Sea turtles (honu) doze in a row on the warm
 * sand, Shelby splashes in the shallows, surfboards stand ready, a canoe bobs on the bay and a
 * rainbow waterfall tumbles down the green cliffs. Far away, a gentle lava flow glows where it
 * meets the sea and sends up a soft cloud of steam. Kiki shares shave ice with Dusty, Hoot and Sage.
 * Practises counting, colours, shapes, sizes, patterns, feelings and position.
 */
import type { Level, Point } from '../../core/types.ts';
import { defs, path, sparkle, stroke, url } from '../../art/kit.ts';
import { dusty, hoot, sage } from '../sunset-canyon/characters.ts';
import { shelby, tinyFish } from '../coral-cove/characters.ts';
import { beachBall, starfish } from '../coral-cove/props.ts';
import { honu, honuGroup, honuPoints, kiki } from './characters.ts';
import {
  H,
  blackSand,
  coconutDrink,
  fernClump,
  hawaiiDefs,
  hibiscusBush,
  islandCloud,
  islandSky,
  kite,
  lavaDelta,
  lavaRock,
  outrigger,
  palmTree,
  rainbowArc,
  rainbowFalls,
  sea,
  shaveIce,
  shieldVolcano,
  sun,
  surfboard,
  tidePool,
  wovenMat,
} from './props.ts';

/* ------------------------------------------------------------------ layout */

const HORIZON = 292;
const SHORE = 404;

/** The lava delta where the far flow meets the sea (x, y). */
const DELTA: Point = [410, 302];
/** Rainbow over the waterfall plunge pool: centre (x, ground y) and radius. */
const RAINBOW: [number, number, number] = [680, 300, 90];
/** Basking honu: the leader's ground point; the rest trail behind to the left. */
const HONU: Point = [390, 452];
const HONU_S = 0.56;
const HONU_GAP = 150;
const honuPts = (k: number): Point[] => honuPoints(HONU[0], HONU[1], { count: k, s: HONU_S, spacing: HONU_GAP }) as Point[];

const CANOE: [number, number, number] = [234, 346, 0.66];
const SHELBY: [number, number, number] = [554, 458, 0.8];
/** Surfboards in the sand: [x, base, rot]. */
const BOARD_A: [number, number, number] = [670, 476, -4];
const BOARD_B: [number, number, number] = [712, 470, 4];
const BOARD_C: [number, number, number] = [752, 474, 9];

const DUSTY: [number, number, number] = [134, 594, 0.94];
const KIKI: [number, number, number] = [474, 594, 0.92];
const HOOT: [number, number, number] = [606, 594, 0.92];
const SAGE: [number, number, number] = [732, 596, 0.82];
/** Beach ball: two spots on the sand. */
const BALL_A: Point = [222, 556];
const BALL_B: Point = [378, 558];
/** Dusty's kite in the sky, and his raised paw holding the string. */
const KITE: Point = [250, 124];
const PAW: Point = [182, 498];

/* ------------------------------------------------------------------ level */

export const level2: Level = {
  id: 'hw-2',
  title: 'Turtle Beach Morning',
  findCount: 4,
  bigCount: 8,
  differences: [
    {
      id: 'turtles',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 180, y: 410, w: 270, h: 60 },
      label: '2 turtles and 3 turtles',
      say: 'Two sleepy sea turtles… and three sleepy sea turtles!',
      count: { a: honuPts(2), b: honuPts(3) },
    },
    {
      id: 'rainbow',
      kind: 'add',
      theme: 'weather',
      hit: { type: 'rect', x: RAINBOW[0] - 104, y: 196, w: 208, h: 104 },
      label: 'Rainbow or no rainbow?',
      say: 'Look! A rainbow shines over the waterfall!',
    },
    {
      id: 'board',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'rect', x: BOARD_C[0] - 30, y: 360, w: 60, h: 120 },
      label: 'Pink or blue surfboard?',
      say: 'A pink surfboard… and a blue surfboard!',
    },
    {
      id: 'canoe',
      kind: 'remove',
      theme: 'memory',
      hit: { type: 'rect', x: CANOE[0] - 82, y: 306, w: 164, h: 58 },
      label: 'Canoe or no canoe?',
      say: 'The little canoe paddled away!',
    },
    // big-kid set
    {
      id: 'kite',
      kind: 'shape',
      theme: 'shapes',
      hit: { type: 'rect', x: KITE[0] - 46, y: KITE[1] - 46, w: 92, h: 92 },
      label: 'Diamond or star kite?',
      say: "Dusty's kite is a diamond… and a star!",
    },
    {
      id: 'steam',
      kind: 'size',
      theme: 'size',
      hit: { type: 'rect', x: DELTA[0] - 76, y: 92, w: 160, h: 226 },
      label: 'Big or small steam cloud?',
      say: 'Where the lava meets the sea, a little puff… and a big puff of steam!',
    },
    {
      id: 'shelby',
      kind: 'expression',
      theme: 'emotions',
      hit: { type: 'rect', x: SHELBY[0] - 42, y: 318, w: 116, h: 120 },
      label: 'Smiling or heart eyes?',
      say: 'Shelby is smiling… and now she has heart eyes!',
    },
    {
      id: 'stripes',
      kind: 'pattern',
      theme: 'patterns',
      hit: { type: 'rect', x: BOARD_A[0] - 30, y: 320, w: 62, h: 162 },
      label: 'Dots or stripes?',
      say: 'One surfboard has dots… and one has stripes!',
    },
    // replay extra
    {
      id: 'ball',
      kind: 'position',
      theme: 'position',
      hit: { type: 'rect', x: 196, y: 526, w: 208, h: 58 },
      label: 'Where is the beach ball?',
      say: 'The beach ball rolled over to Dusty!',
    },
  ],
  draw(c) {
    let s = defs(hawaiiDefs());

    /* ---------------- the morning sky */
    s += islandSky('day');
    s += sun(596, 70, 34, { mood: 'happy' });
    s += islandCloud(150, 74, 0.9) + islandCloud(386, 46, 0.7) + islandCloud(744, 96, 0.6, { opacity: 0.9 });

    /* ---------------- the shield volcano, its sea-going flow and the waterfall cliffs */
    s += shieldVolcano(300, HORIZON + 2, 620, 122, { flows: 2, glow: true, steam: 2, seed: 8 });
    s += rainbowFalls(RAINBOW[0], 172, 298, 26, { rainbow: false, cliff: 236 });
    if (c.on('rainbow')) s += rainbowArc(RAINBOW[0], RAINBOW[1], RAINBOW[2], 11, 0.9);
    s += sea(HORIZON, { seed: 6 });
    s += lavaDelta(DELTA[0], DELTA[1], 0.8, { steam: c.pick('steam', 0.75, 1.3), lean: 10 });
    if (!c.on('canoe')) s += outrigger(CANOE[0], CANOE[1], CANOE[2], { color: H.brights[1], paddle: true });
    s += path('M380 372q10 -5 20 0t20 0M110 360q9 -5 18 0t18 0', 'none', { ...stroke('#FFFFFF', 2.6), opacity: 0.8 });

    /* ---------------- the black-sand beach */
    s += blackSand(SHORE, { seed: 5, wave: 10 });
    s += shelby(SHELBY[0], SHELBY[1], { s: SHELBY[2], pose: c.pick('shelby', 'stand', 'wave'), mood: c.pick('shelby', 'joy', 'love'), goggles: H.brights[2], shadow: true });
    s += path(`M${SHELBY[0] - 70} ${SHELBY[1] - 4}q14 -7 28 0t28 0M${SHELBY[0] + 20} ${SHELBY[1] - 2}q12 -6 24 0t24 0`, 'none', { ...stroke('#FFFFFF', 3), opacity: 0.85 });
    s += palmTree(58, 520, 330, { lean: 30, coconuts: 3, flip: true });
    s += palmTree(790, 440, 250, { lean: 26, coconuts: 2, flip: true });
    s += honuGroup(HONU[0], HONU[1], { count: c.pick('turtles', 2, 3), s: HONU_S, spacing: HONU_GAP, flowers: [H.flowers[0], false, H.flowers[1]] });

    // surfboards stuck in the sand
    s += surfboard(BOARD_B[0], BOARD_B[1], 0.66, { color: H.brights[4], pattern: 'stripe', rot: BOARD_B[2] });
    s += surfboard(BOARD_A[0], BOARD_A[1], 0.92, { color: H.brights[1], trim: '#7656D6', pattern: c.pick('stripes', 'dots', 'stripe'), rot: BOARD_A[2] });
    s += surfboard(BOARD_C[0], BOARD_C[1], 0.7, { color: c.pick('board', '#FF8FB1', '#7FC8FF'), pattern: 'flower', rot: BOARD_C[2] });

    // tide pool on the lava rocks
    s += lavaRock(270, 512, 70, 30, { moss: true });
    s += tidePool(300, 542, 52, 13, { seed: 3 });
    s += starfish(282, 542, 8, '#FF9F7A', { rot: 12 }) + tinyFish(318, 542, 0.5, H.brights[1]);

    // picnic mat
    s += wovenMat(500, 584, 170, { border: H.brights[0] });
    s += coconutDrink(552, 566, 0.66, { straw: '#FF9FB1', flower: H.flowers[0] });
    s += beachBall(...(c.pick('ball', BALL_A, BALL_B) as [number, number]), 17);

    /* ---------------- the friends */
    s += path(`M${KITE[0]} ${KITE[1] + 36}Q${KITE[0] - 30} ${(KITE[1] + PAW[1]) / 2} ${PAW[0]} ${PAW[1]}`, 'none', { ...stroke('#8E7AB0', 2), opacity: 0.8 });
    s += kite(KITE[0], KITE[1], 0.95, { shape: c.pick('kite', 'diamond', 'star'), color: '#FF8FB1', second: '#FFE07A' });
    s += dusty(DUSTY[0], DUSTY[1], { s: DUSTY[2], pose: 'wave', mood: 'joy', hat: '#FFC35C', hatStyle: 'sun' });
    s += kiki(KIKI[0], KIKI[1], { s: KIKI[2], pose: 'hold', mood: 'happy', flower: '#FFD45C', holding: shaveIce(0, -24, 0.62) });
    s += hoot(HOOT[0], HOOT[1], { s: HOOT[2], pose: 'wave', mood: 'happy', hat: '#FF9FB8', hatStyle: 'sun', glasses: '#7F6BD6' });
    s += sage(SAGE[0], SAGE[1], { s: SAGE[2], pose: 'cheer', mood: 'joy', hat: '#B9F0C9', hatStyle: 'sun' });
    s += hibiscusBush(792, 604, 0.66, { flowers: 2 }) + fernClump(20, 606, 0.95) + lavaRock(40, 560, 80, 34, { moss: true, flip: true });

    s += sparkle(420, 520, 6) + sparkle(250, 480, 5) + sparkle(780, 520, 6, '#FFFFFF') + sparkle(140, 330, 5, '#FFFFFF');
    return s;
  },
  sticker: {
    id: 'st-hw-2',
    name: 'Sleepy Honu',
    draw: () =>
      defs(hawaiiDefs()) +
      path('M14 150Q100 126 186 150Q180 186 100 190Q20 186 14 150Z', url('hwSand'), stroke(H.sandDeep, 3)) +
      path('M24 140Q100 118 176 140', 'none', { ...stroke('#FFFFFF', 8), opacity: 0.8 }) +
      honu(90, 162, 1.18, { mood: 'sleepy', flower: H.flowers[0] }) +
      sparkle(40, 50, 8, '#FFE7A8') +
      sparkle(164, 66, 7) +
      sparkle(176, 120, 5),
  },
};
