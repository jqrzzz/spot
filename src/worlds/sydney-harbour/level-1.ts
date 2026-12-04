/**
 * Level 1 — Ferry Under the Bridge.
 * A fresh pink-and-blue morning on the harbour. Hopper the kangaroo joey rides the top deck of
 * a green-and-cream ferry, waving at the big steel arch bridge, with Pinch the crab waving
 * beside the wheelhouse. Splash the dolphin leaps alongside, a reef fish jumps for joy, Inky
 * pops up by a channel buoy, and the white sail roofs of the concert house glow on their point
 * in front of the pastel city.
 * Practises colours, counting, shapes, left & right, position and memory.
 */
import type { Level, Point } from '../../core/types.ts';
import { defs, ellipse, path, rect, sparkle, stroke, url } from '../../art/kit.ts';
import { coralFish, inky, pinch, splash } from '../coral-cove/characters.ts';
import { hopper, pelican } from './characters.ts';
import {
  FERRY_DECK,
  H,
  ferry,
  gullPoints,
  gulls,
  harbourBridge,
  harbourDefs,
  harbourSky,
  harbourWater,
  headland,
  marker,
  place,
  ripples,
  sailHouse,
  skyline,
  softCloud,
  splashDrops,
  sun,
  waterFill,
  waterTaxi,
  yacht,
} from './props.ts';

/* ------------------------------------------------------------------ layout */

const HZ = 292;
const SUN: [number, number, number] = [78, 70, 30];
const BRIDGE: [number, number, number] = [292, HZ + 2, 0.78];
const TOWER_X = 590;
const HOUSE: [number, number, number] = [688, 322, 0.62];

/** The ferry (x, waterline, scale) and its riders (local deck coords). */
const FERRY: [number, number, number] = [352, 478, 1.24];
const HOP_LOCAL: [number, number, number] = [-88, FERRY_DECK.upper, 0.62];
const HOP: Point = [FERRY[0] + HOP_LOCAL[0] * FERRY[2], FERRY[1] + HOP_LOCAL[1] * FERRY[2]];

const YACHT: [number, number, number] = [112, 402, 0.64];
const SPLASH: [number, number, number] = [672, 462, 0.6];

/** Gulls flying over the arch. */
const GULLS: Point = [206, 58];
const GULL_SPREAD = 1.85;
const gullPts = (count: number): Point[] => gullPoints(GULLS[0], GULLS[1], count, { seed: 4, spread: GULL_SPREAD });

/** Inky pops up beside the channel buoy (left or right of it). */
const BUOY: Point = [152, 544];
const INKY_S = 0.56;

/* ------------------------------------------------------------------ level */

export const level1: Level = {
  id: 'sy-1',
  title: 'Ferry Under the Bridge',
  findCount: 3,
  bigCount: 6,
  differences: [
    {
      id: 'hat',
      kind: 'add',
      theme: 'weather',
      hit: { type: 'circle', cx: HOP[0], cy: HOP[1] - 146, r: 54 },
      label: 'Sun hat or no hat?',
      say: 'Hopper pops on a sunny yellow hat!',
    },
    {
      id: 'sail',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'rect', x: 58, y: 294, w: 112, h: 100 },
      label: 'Pink or mint sails?',
      say: 'The little yacht has pink sails… and mint green sails!',
    },
    {
      id: 'gulls',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 146, y: 22, w: 314, h: 96 },
      label: '2 gulls and 3 gulls',
      say: 'Two seagulls… and three seagulls!',
      count: { a: gullPts(2), b: gullPts(3) },
    },
    // big-kid set
    {
      id: 'splash',
      kind: 'direction',
      theme: 'left-right',
      hit: { type: 'rect', x: 572, y: 384, w: 200, h: 156 },
      label: 'Leaping left or right?',
      say: 'Splash leaps this way… and that way!',
    },
    {
      id: 'windows',
      kind: 'shape',
      theme: 'shapes',
      hit: { type: 'rect', x: 222, y: 392, w: 262, h: 58 },
      label: 'Round or square windows?',
      say: 'The ferry has round windows… and square windows!',
    },
    {
      id: 'tower',
      kind: 'remove',
      theme: 'memory',
      hit: { type: 'rect', x: 558, y: 70, w: 64, h: 196 },
      label: 'Tall tower or no tower?',
      say: 'Where did the tall golden tower go?',
    },
    // replay extra
    {
      id: 'inky',
      kind: 'position',
      theme: 'position',
      hit: { type: 'rect', x: 34, y: 468, w: 240, h: 110 },
      label: 'Left or right of the buoy?',
      say: 'Inky pops up on this side of the buoy… and that side!',
    },
  ],
  draw(c) {
    let s = defs(harbourDefs());

    /* morning sky, the far shore and the city */
    s += harbourSky(HZ, { time: 'morning' });
    s += sun(SUN[0], SUN[1], SUN[2], 'happy');
    s += softCloud(506, 48, 0.82) + softCloud(728, 44, 0.7, '#FFFFFF', 0.85) + softCloud(450, 156, 0.5, '#FFFFFF', 0.7);
    s += gulls(GULLS[0], GULLS[1], c.pick('gulls', 2, 3), { seed: 4, s: 1.6, spread: GULL_SPREAD });
    s += headland(-10, 250, HZ, { time: 'morning', height: 44, seed: 5 });
    s += skyline(318, 810, HZ, { time: 'morning', seed: 7, maxH: 118, tower: c.on('tower') ? false : TOWER_X, towerH: 212 });
    s += harbourWater(HZ, { time: 'morning', seed: 8, wavelets: 11 });

    /* the big arch bridge with a little train crossing */
    s += harbourBridge(BRIDGE[0], BRIDGE[1], BRIDGE[2], { time: 'morning', train: 4, trainColor: '#FFE08A', approach: 112 });

    /* the concert house on its point */
    s += sailHouse(HOUSE[0], HOUSE[1], HOUSE[2], { time: 'morning' });
    s += yacht(772, 360, 0.4, { spinnaker: '#FFE08A', hull: '#FFFFFF' });

    /* boats in the middle of the harbour */
    s += waterTaxi(232, 346, 0.46, { color: '#FFE08A', roof: H.brights[0] });
    s += ripples(232, 352, 34, { opacity: 0.6 });
    const sail = c.pick('sail', '#FFB8D6', '#B8EBD0');
    s += yacht(YACHT[0], YACHT[1], YACHT[2], { sail, jib: sail, stripe: '#FFFFFF', hull: '#9FD3FF' });

    /* Splash leaps beside the ferry */
    s += ellipse(SPLASH[0] + 10, SPLASH[1] + 62, 70, 10, '#FFFFFF', { opacity: 0.5 });
    s += splashDrops(SPLASH[0] + 10, SPLASH[1] + 64, 0.8);
    s += splash(SPLASH[0], SPLASH[1], { s: SPLASH[2], pose: 'jump', mood: 'joy', flip: !c.on('splash') });

    /* the ferry, with Hopper and Pinch on the top deck */
    const riders =
      hopper(HOP_LOCAL[0], HOP_LOCAL[1], { s: HOP_LOCAL[2], pose: 'wave', mood: 'joy', hat: c.on('hat') ? '#FFE08A' : false, hatBand: H.brights[0], bandana: '#9FD3FF', shadow: false }) +
      pinch(90, FERRY_DECK.upper, { s: 0.44, pose: 'cheer', mood: 'joy', shadow: false });
    s += ferry(FERRY[0], FERRY[1], FERRY[2], { riders, windows: c.pick('windows', 'round', 'square'), windowCount: 8, wake: true });

    /* pelicans bobbing in front and a reef fish leaping for joy */
    s += pelican(548, 566, 0.7, { pose: 'float' }) + pelican(622, 580, 0.64, { pose: 'float', sleepy: true });
    s += place(coralFish(0, 0, { s: 0.5, mood: 'joy', color: '#FFE38A', stripe: '#FFFFFF' }), 330, 548, 1, false, -28);
    s += ripples(304, 574, 26, { opacity: 0.7 });

    /* Inky pops up beside the channel buoy */
    const ix = c.pick('inky', BUOY[0] - 58, BUOY[0] + 62);
    s += marker(BUOY[0], BUOY[1], 0.72, { color: '#FF9DB4' });
    s += inky(ix, BUOY[1] + 46 * INKY_S, { s: INKY_S, pose: 'cheer', mood: 'joy', shadow: false, bow: H.brights[1] });
    s += rect(ix - 52, BUOY[1] + 2, 104, 34, 0, waterFill('morning'));
    s += ripples(ix, BUOY[1] + 2, 44, { rings: 2, opacity: 0.9 });

    s += path('M760 470q12 -5 24 0M440 560q14 -5 28 0M30 440q12 -5 24 0', 'none', { ...stroke('#FFFFFF', 3), opacity: 0.8 });
    s += sparkle(520, 520, 7) + sparkle(36, 330, 6) + sparkle(560, 360, 6, '#FFF8DC') + sparkle(250, 580, 6);
    return s;
  },
  sticker: {
    id: 'st-sy-1',
    name: 'Ahoy Hopper',
    draw: () =>
      defs(harbourDefs()) +
      ellipse(100, 100, 86, 86, url('sySkyMorning')) +
      path('M14 120H186A86 86 0 0 1 14 120Z', '#8FD3EA') +
      harbourBridge(100, 122, 0.26, { time: 'morning', approach: 60, pylons: 'both' }) +
      path('M30 138q10 -5 20 0M140 150q10 -5 20 0', 'none', { ...stroke('#FFFFFF', 3), opacity: 0.85 }) +
      hopper(100, 188, { s: 0.68, pose: 'wave', mood: 'joy', hat: '#FFE08A', hatBand: H.brights[0], bandana: '#9FD3FF', shadow: false }) +
      sparkle(168, 50, 8, '#FFF3C8') +
      sparkle(32, 70, 6),
  },
};
