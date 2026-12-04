/**
 * Level 1 — Puffin Cliff Morning.
 * The world's first, gentlest picture, on a bright morning. Lundi the puffin waves hello on the
 * grassy headland, with Waddles and Flora wrapped up in woolly hats beside him. Behind them a
 * waterfall tumbles off the green sea cliff where the puffins sit by their burrows, a fishing
 * boat chugs across the fjord, basalt sea stacks stand in the water and a little lighthouse keeps
 * watch below the flat-topped, snowy mountains.
 * Practises colours, counting, shapes, left-right, size and nature.
 */
import type { Level, Point } from '../../core/types.ts';
import { defs } from '../../art/kit.ts';
import { flora, waddles } from '../castle-town/characters.ts';
import { flyingPuffin, lundi, puffin } from './characters.ts';
import {
  IC,
  burrow,
  cliffLedge,
  cairn,
  cloud,
  farMountains,
  fishingBoat,
  glitter,
  gull,
  icelandDefs,
  lighthouse,
  lupineClump,
  meadow,
  mistRainbow,
  mossRock,
  seaCliff,
  seaStack,
  sea,
  sky,
  sparkle,
  sun,
  thrift,
  visitorHat,
  waterfall,
} from './props.ts';

/* ------------------------------------------------------------------ layout */

const HZ = 236;
const SHORE = 452;
/** Where the cliff meets the sea. */
const FOOT = 440;
/** The cliff's grassy skyline; it drops into the sea after the last point. */
const RIDGE: Point[] = [
  [-12, 126],
  [70, 128],
  [150, 146],
  [222, 176],
  [262, 200],
];
/** The waterfall (x, lip y, width). */
const FALL: [number, number, number] = [236, 206, 26];
/** Puffins on the cliff top: ground points (the fourth only joins in the changed picture). */
const PUFFINS: Point[] = [
  [28, 156],
  [84, 160],
  [140, 170],
];
const PUFFIN_EXTRA: Point = [192, 186];
const PUF_S = 0.82;
const puffinPts = (pts: Point[]): Point[] => pts.map(([x, y]) => [x, y - 32 * PUF_S] as Point);

/** The fishing boat (x, waterline, scale). */
const BOAT: [number, number, number] = [468, 352, 0.66];
/** The sea stack that changes shape (x, waterline, scale). */
const STACK: [number, number, number] = [640, 318, 0.5];
/** The lighthouse on its rocky islet (x, base). */
const LIGHT: [number, number] = [742, 300];
/** The puffin flying past (centre, scale). */
const FLYER: [number, number, number] = [574, 120, 0.9];

/** Characters (ground point, scale). */
const LUNDI: [number, number, number] = [372, 584, 1.22];
const WADDLES: [number, number, number] = [548, 590, 0.92];
const FLORA: [number, number, number] = [700, 580, 0.86];

/* ------------------------------------------------------------------ level */

export const level1: Level = {
  id: 'ic-1',
  title: 'Puffin Cliff Morning',
  findCount: 3,
  bigCount: 6,
  differences: [
    {
      id: 'rainbow',
      kind: 'add',
      theme: 'weather',
      hit: { type: 'rect', x: FALL[0] - 64, y: FOOT - 66, w: 128, h: 72 },
      label: 'Rainbow or no rainbow?',
      say: 'A little rainbow shines in the waterfall spray!',
    },
    {
      id: 'stack',
      kind: 'shape',
      theme: 'shapes',
      hit: { type: 'rect', x: STACK[0] - 44, y: STACK[1] - 86, w: 88, h: 94 },
      label: 'One rock or two rocks?',
      say: 'One tall sea rock… and two rocks side by side!',
    },
    {
      id: 'flyer',
      kind: 'direction',
      theme: 'left-right',
      hit: { type: 'ellipse', cx: FLYER[0], cy: FLYER[1] - 6, rx: 58, ry: 40 },
      label: 'Flying left or right?',
      say: 'Whoosh! The flying puffin turns the other way!',
    },
    {
      id: 'puffins',
      kind: 'count',
      theme: 'counting',
      hit: {
        type: 'poly',
        points: [
          [16, 96],
          [226, 120],
          [226, 196],
          [16, 170],
        ],
      },
      label: '3 puffins and 4 puffins',
      say: 'Three puffins… and four puffins on the cliff!',
      count: { a: puffinPts(PUFFINS), b: puffinPts([...PUFFINS, PUFFIN_EXTRA]) },
    },
    {
      id: 'fish',
      kind: 'add',
      theme: 'nature',
      hit: { type: 'rect', x: LUNDI[0] - 60, y: LUNDI[1] - 146 * LUNDI[2], w: 120, h: 132 },
      label: 'Fish or no fish?',
      say: 'Lundi caught three silver fish for breakfast!',
    },
    {
      id: 'boat',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'ellipse', cx: BOAT[0] + 4, cy: BOAT[1] - 34, rx: 80, ry: 54 },
      label: 'Coral or yellow boat?',
      say: 'The fishing boat is coral… and sunny yellow!',
    },
    // replay extra
    {
      id: 'lighthouse',
      kind: 'size',
      theme: 'size',
      hit: { type: 'rect', x: LIGHT[0] - 30, y: LIGHT[1] - 86, w: 60, h: 90 },
      label: 'Small or tall lighthouse?',
      say: 'A little lighthouse… and a taller one!',
    },
  ],
  draw(c) {
    let s = defs(icelandDefs());

    /* morning sky, mountains and the fjord */
    s += sky('day');
    s += cloud(120, 58, 0.5) + cloud(400, 44, 0.42, { opacity: 0.9 }) + cloud(780, 150, 0.36, { opacity: 0.85 });
    s += sun(700, 66, 28, { mood: 'happy' });
    s += farMountains(HZ, {
      seed: 3,
      peaks: [
        [430, 164, 112, 'table'],
        [612, 146, 96, 'cone'],
        [780, 172, 120, 'table'],
      ],
    });
    s += sea(HZ, { seed: 7, wavelets: 10 });
    s += glitter(700, HZ + 4, 90, { w: 40 });
    s += gull(330, 96, 0.8) + gull(372, 120, 0.62, { flip: true }) + gull(160, 52, 0.56);

    /* far boat, sea stacks and the lighthouse islet */
    s += fishingBoat(320, 262, 0.26, { hull: IC.brights[3], flip: true, wake: false });
    s += c.on('stack') ? seaStack(STACK[0], STACK[1], STACK[2], { shape: 'twin' }) : seaStack(STACK[0], STACK[1], STACK[2] + 0.04, { shape: 'spire' });
    s += seaStack(560, 270, 0.26, { shape: 'stub', flip: true });
    s += mossRock(LIGHT[0] + 6, LIGHT[1] + 22, 128, 44, {});
    s += lighthouse(LIGHT[0], LIGHT[1], c.pick('lighthouse', 0.5, 0.7), { stripes: '#FFFFFF' });

    /* the fishing boat */
    s += fishingBoat(BOAT[0], BOAT[1], BOAT[2], { hull: c.pick('boat', '#FF8F7A', '#FFC94D'), floats: [IC.brights[2], IC.brights[4], '#FFFFFF'], pennant: IC.brights[4] });

    /* the green sea cliff with its waterfall and puffins */
    s += seaCliff(RIDGE, FOOT, { seed: 3, grass: 64 });
    s += cliffLedge(70, 290, 84) + cliffLedge(176, 352, 70) + cliffLedge(40, 392, 60);
    s += puffin(60, 290, 0.6, { mood: 'sleepy' }) + puffin(184, 352, 0.56, { flip: true });
    s += burrow(56, 176, 0.9) + burrow(116, 186, 0.9) + burrow(170, 206, 0.8);
    s += waterfall(FALL[0], FALL[1], FOOT, FALL[2], { seed: 4 });
    if (c.on('rainbow')) s += mistRainbow(FALL[0], FOOT - 4, 56, 0.8);
    const puffins = c.on('puffins') ? [...PUFFINS, PUFFIN_EXTRA] : PUFFINS;
    puffins.forEach(([x, y], i) => (s += puffin(x, y, PUF_S, { flip: i % 2 === 1, mood: i === 1 ? 'joy' : 'happy', wings: i === 2 ? 'up' : 'down', fish: i === 3 ? 2 : 0 })));

    /* a puffin zooms past */
    s += flyingPuffin(FLYER[0], FLYER[1], FLYER[2], { flip: c.on('flyer'), wings: 'up' });

    /* the grassy headland in front */
    s += meadow(SHORE, { seed: 6, flowers: ['#FFFFFF', IC.brights[1], '#FF9DBB'] });
    s += cairn(64, 548, 0.8, {});
    s += lupineClump(160, 560, 0.9, { count: 5, seed: 2 }) + lupineClump(782, 520, 0.7, { count: 3, seed: 5 });
    s += thrift(250, 520, 0.9) + thrift(470, 506, 0.8, '#FFB3C8') + thrift(620, 492, 0.7) + thrift(28, 596, 0.9);
    s += mossRock(256, 596, 72, 26, { flip: true });

    /* friends in woolly hats */
    s += flora(FLORA[0], FLORA[1], { s: FLORA[2], hat: false, scarf: IC.wool[2], carry: 'basket', flowers: ['#FF9DBB', '#FFFFFF', '#FFD66B'], mood: 'joy' });
    s += visitorHat('flora', FLORA[0], FLORA[1], FLORA[2], IC.wool[3], { pattern: 'dots', flaps: true });
    s += waddles(WADDLES[0], WADDLES[1], { s: WADDLES[2], helmet: false, scarf: IC.wool[0], pose: 'wave', flip: true, mood: 'happy' });
    s += visitorHat('waddles', WADDLES[0], WADDLES[1], WADDLES[2], IC.wool[1], { pattern: 'zigzag', flip: true });

    /* Lundi says hello */
    s += lundi(LUNDI[0], LUNDI[1], { s: LUNDI[2], pose: 'wave', mood: 'joy', fish: c.on('fish') ? 3 : 0, scarf: IC.wool[4], scarfStripe: '#FFFFFF' });

    s += sparkle(300, 330, 7) + sparkle(560, 236, 6, '#FFF3C8') + sparkle(780, 420, 7) + sparkle(120, 470, 6);
    return s;
  },
  sticker: {
    id: 'st-ic-1',
    name: 'Lundi’s Breakfast',
    draw: () =>
      defs(icelandDefs()) +
      meadow(168, { x: 10, w: 180, h: 200, flowers: ['#FFFFFF', '#FF9DBB'], tufts: 3, seed: 9 }) +
      lundi(100, 190, { s: 0.92, pose: 'wave', mood: 'joy', fish: 3, scarf: IC.wool[4], scarfStripe: '#FFFFFF', shadow: false }) +
      sparkle(36, 46, 9, '#FFF3C8') +
      sparkle(170, 60, 7) +
      sparkle(176, 140, 6),
  },
};
