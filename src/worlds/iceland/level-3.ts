/**
 * Level 3 — Dancing Lights.
 * The finale, on a starry winter night. Curtains of northern lights ripple over the ice lagoon,
 * where icebergs drift below the glacier and a seal naps on a floe. Everyone gathers in the snow
 * by the lit-up turf cabins for hot cocoa and twisty doughnuts under a string of party lights:
 * Lundi in the middle, Waddles, Flora, Biscotti and Tock bundled up in woolly hats, and Ember
 * swooping through the sky.
 * Practises colours, shapes, counting, left-right, size, position, patterns and nature.
 */
import type { Level, Point } from '../../core/types.ts';
import { defs, g, path, rect, star, stroke } from '../../art/kit.ts';
import { biscotti, ember, flora, tock, waddles } from '../castle-town/characters.ts';
import { lundi, puffin } from './characters.ts';
import {
  IC,
  auroraCurtain,
  cocoa,
  farMountains,
  glacier,
  iceberg,
  icelandDefs,
  lantern,
  moon,
  nightCloud,
  partyLights,
  sea,
  seal,
  sky,
  snowField,
  sparkle,
  turfHouse,
  visitorHat,
} from './props.ts';
import type { BergShape } from './props.ts';

/* ------------------------------------------------------------------ layout */

const HZ = 300;
const SHORE = 420;
/** Moon (x, y, r). */
const MOON: [number, number, number] = [92, 72, 30];
/** The shooting star's head. */
const SHOOT: Point = [300, 54];
/** Icebergs in the lagoon: x, waterline, scale, shape, flip. The fourth only floats in the changed picture. */
const BERGS: Array<[number, number, number, BergShape, boolean]> = [
  [212, 346, 0.44, 'peak', false],
  [318, 372, 0.46, 'chunk', true],
  [420, 350, 0.42, 'arch', false],
];
const BERG_EXTRA: [number, number, number, BergShape, boolean] = [500, 336, 0.46, 'peak', true];
const bergPts = (list: typeof BERGS): Point[] => list.map(([x, y, s]) => [x, y - 40 * s] as Point);
/** The seal's floe (x, waterline). */
const FLOE: Point = [626, 352];
/** Turf cabins (x, base, scale). The small one grows in the changed picture. */
const CABIN: [number, number, number] = [96, 488, 0.72];
const CABIN2: [number, number, number] = [724, 458, 0.44];
/** The roof puffin: left or right end of the big cabin's turf roof. */
const ROOF_A: Point = [CABIN[0] - 34, CABIN[1] - 96 * CABIN[2]];
const ROOF_B: Point = [CABIN[0] + 38, CABIN[1] - 94 * CABIN[2]];
/** The cocoa table (x, top y). */
const TABLE: Point = [510, 524];
/** Mug spots on the table; the fourth only appears in the changed picture. */
const MUGS: number[] = [444, 486, 528];
const MUG_EXTRA = 570;
const mugPts = (xs: number[]): Point[] => xs.map((x) => [x, TABLE[1] - 14] as Point);
/** Party lights (start, end, sag). */
const LIGHTS: [number, number, number, number, number] = [430, 398, 604, 402, 10];
/** Ember flying (body centre, scale). */
const EMBER: [number, number, number] = [446, 150, 0.56];

/** Characters (ground point, scale). */
const FLORA: [number, number, number] = [64, 594, 0.74];
const WADDLES: [number, number, number] = [196, 592, 0.86];
const LUNDI: [number, number, number] = [338, 590, 1.14];
const BISCOTTI: [number, number, number] = [646, 592, 0.8];
const TOCK: [number, number, number] = [748, 594, 0.64];

/** Bulb colours for the party lights, in their repeating order. */
const BULBS_A = ['#FF8FA6', '#FFD66B', '#7CC8FF', '#FF8FA6', '#FFD66B', '#7CC8FF', '#FF8FA6', '#FFD66B'];
const BULBS_B = ['#FF8FA6', '#7CC8FF', '#FF8FA6', '#7CC8FF', '#FF8FA6', '#7CC8FF', '#FF8FA6', '#7CC8FF'];

/** A shooting star with a soft streaming tail; (x, y) = its head. */
function shootingStar(x: number, y: number): string {
  return (
    path(`M${x - 8} ${y + 4}L${x - 104} ${y + 44}`, 'none', { ...stroke('#FFF6D6', 7), opacity: 0.5 }) +
    path(`M${x - 6} ${y - 2}L${x - 88} ${y + 28}M${x - 2} ${y + 8}L${x - 76} ${y + 50}`, 'none', { ...stroke('#FFFFFF', 3), opacity: 0.7 }) +
    star(x, y, 13, '#FFF1B8', { outline: '#F2C24E', width: 2.4 })
  );
}

/** A little wooden table with a snowy top; (x, top). */
function table(x: number, top: number): string {
  return (
    path(`M${x - 74} ${top + 8}V${top + 62}M${x + 74} ${top + 8}V${top + 62}`, 'none', stroke(IC.woodLine, 9)) +
    path(`M${x - 74} ${top + 8}V${top + 62}M${x + 74} ${top + 8}V${top + 62}`, 'none', stroke('#C79F8A', 5)) +
    rect(x - 92, top - 2, 184, 14, 5, '#D9B39E', stroke(IC.woodLine, 3)) +
    path(`M${x - 88} ${top - 2}Q${x - 60} ${top - 9} ${x - 30} ${top - 2}`, 'none', { ...stroke('#FFFFFF', 4), opacity: 0.85 })
  );
}

/* ------------------------------------------------------------------ level */

export const level3: Level = {
  id: 'ic-3',
  title: 'Dancing Lights',
  findCount: 5,
  bigCount: 11,
  differences: [
    {
      id: 'aurora',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'rect', x: 558, y: 40, w: 228, h: 188 },
      label: 'Green or pink lights?',
      say: 'The northern lights glow green… and pink!',
    },
    {
      id: 'ember',
      kind: 'direction',
      theme: 'left-right',
      hit: { type: 'ellipse', cx: EMBER[0], cy: EMBER[1], rx: 84, ry: 66 },
      label: 'Leaning left or right?',
      say: 'Ember swoops and leans one way… then the other way!',
    },
    {
      id: 'cabin',
      kind: 'size',
      theme: 'size',
      hit: { type: 'rect', x: CABIN2[0] - 56, y: CABIN2[1] - 86, w: 112, h: 102 },
      label: 'Small or bigger cabin?',
      say: 'A tiny turf cabin… and a bigger one!',
    },
    {
      id: 'moon',
      kind: 'shape',
      theme: 'shapes',
      hit: { type: 'circle', cx: MOON[0], cy: MOON[1], r: 48 },
      label: 'Round or crescent moon?',
      say: 'A round full moon… and a thin crescent moon!',
    },
    {
      id: 'puffin',
      kind: 'position',
      theme: 'position',
      hit: { type: 'rect', x: 30, y: CABIN[1] - 126, w: 134, h: 66 },
      label: 'Puffin left or right?',
      say: 'The roof puffin hops to the other end!',
    },
    {
      id: 'bergs',
      kind: 'count',
      theme: 'counting',
      hit: {
        type: 'poly',
        points: [
          [276, 294],
          [546, 294],
          [546, 382],
          [276, 382],
        ],
      },
      label: '3 icebergs and 4 icebergs',
      say: 'Three icebergs… and four icebergs!',
      count: { a: bergPts(BERGS), b: bergPts([...BERGS, BERG_EXTRA]) },
    },
    {
      id: 'shooting',
      kind: 'add',
      theme: 'nature',
      hit: { type: 'rect', x: SHOOT[0] - 116, y: SHOOT[1] - 22, w: 136, h: 82 },
      label: 'Shooting star or none?',
      say: 'Make a wish! A shooting star zooms by!',
    },
    {
      id: 'seal',
      kind: 'add',
      theme: 'nature',
      hit: { type: 'ellipse', cx: FLOE[0], cy: FLOE[1] - 24, rx: 54, ry: 40 },
      label: 'Seal or no seal?',
      say: 'A sleepy seal naps on the ice!',
    },
    {
      id: 'hat',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'ellipse', cx: WADDLES[0], cy: WADDLES[1] - 132 * WADDLES[2], rx: 48, ry: 40 },
      label: 'Coral or lilac hat?',
      say: "Waddles' woolly hat is coral… and lilac!",
    },
    {
      id: 'mugs',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 418, y: TABLE[1] - 62, w: 184, h: 68 },
      label: '3 mugs and 4 mugs',
      say: 'Three mugs of cocoa… and four mugs!',
      count: { a: mugPts(MUGS), b: mugPts([...MUGS, MUG_EXTRA]) },
    },
    {
      id: 'lights',
      kind: 'pattern',
      theme: 'patterns',
      hit: { type: 'rect', x: LIGHTS[0] + 4, y: 394, w: LIGHTS[2] - LIGHTS[0] - 2, h: 58 },
      label: 'Two or three light colours?',
      say: 'Pink, yellow, blue… then pink, blue, pink, blue!',
    },
  ],
  draw(c) {
    let s = defs(icelandDefs());

    /* the night sky and the dancing lights */
    s += sky('night', { stars: 50, seed: 9, starH: 280 });
    const main = c.on('aurora') ? 'pink' : 'green';
    s += auroraCurtain(-30, 840, 230, { height: 190, color: 'green', folds: 1.4, seed: 4 });
    s += auroraCurtain(566, 778, 210, { height: 170, color: main, folds: 1, seed: 6, phase: 1.5 });
    s += auroraCurtain(160, 560, 170, { height: 110, color: 'violet', folds: 1, seed: 2, phase: 0.5, opacity: 0.8 });
    s += nightCloud(420, 40, 0.4) + nightCloud(760, 260, 0.3, 0.45);
    s += moon(MOON[0], MOON[1], MOON[2], { phase: c.on('moon') ? 'crescent' : 'full', mood: 'sleepy' });
    if (c.on('shooting')) s += shootingStar(SHOOT[0], SHOOT[1]);
    s += star(430, 96, 5, '#FFF6D6') + star(214, 128, 4, '#FFF6D6') + star(710, 40, 5, '#FFF6D6');

    /* Ember swoops through the lights */
    s += g(ember(EMBER[0], EMBER[1], { s: EMBER[2], pose: 'fly', mood: 'joy', scarf: IC.wool[4], breath: 'sparkles' }), { transform: `rotate(${c.on('ember') ? 22 : -22} ${EMBER[0]} ${EMBER[1]})` });

    /* mountains, the glacier and the ice lagoon */
    s += farMountains(HZ, {
      time: 'night',
      seed: 12,
      peaks: [
        [190, 226, 130, 'table'],
        [400, 214, 110, 'cone'],
        [720, 230, 140, 'table'],
      ],
    });
    s += glacier(560, 262, 486, 650, HZ + 4, { time: 'night', wtop: 30 });
    s += sea(HZ, { time: 'night', seed: 5, wavelets: 7 });
    const bergs = c.on('bergs') ? [...BERGS, BERG_EXTRA] : BERGS;
    bergs.forEach(([x, y, k, shape, fl]) => (s += iceberg(x, y, k, { shape, time: 'night', flip: fl })));
    s += iceberg(FLOE[0], FLOE[1], 0.5, { shape: 'slab', time: 'night' });
    if (c.on('seal')) s += seal(FLOE[0] + 4, FLOE[1] - 14, 0.62, { mood: 'sleepy', color: '#B7B8D8' });

    /* the snowy shore and cosy turf cabins */
    s += snowField(SHORE, { time: 'night', seed: 6 });
    s += turfHouse(CABIN2[0], CABIN2[1], c.pick('cabin', CABIN2[2], 0.62), { time: 'night', lit: true, snow: true, wall: IC.walls[2], door: IC.doors[3], windows: 1, chimney: false });
    s += turfHouse(CABIN[0], CABIN[1], CABIN[2], { time: 'night', lit: true, snow: true, smoke: true, wall: IC.walls[0] });
    const roof = c.on('puffin') ? ROOF_B : ROOF_A;
    s += puffin(roof[0], roof[1], 0.66, { flip: c.on('puffin'), mood: 'joy', wings: 'up' });
    s += partyLights(LIGHTS[0], LIGHTS[1], LIGHTS[2], LIGHTS[3], LIGHTS[4], c.on('lights') ? BULBS_B : BULBS_A, { r: 8 });
    for (const [px, py] of [[LIGHTS[0], LIGHTS[1]], [LIGHTS[2], LIGHTS[3]]]) s += path(`M${px} 478V${py - 6}`, 'none', stroke(IC.woodLine, 8)) + path(`M${px} 478V${py - 6}`, 'none', stroke('#C79F8A', 4));
    s += lantern(430, 596, 0.8, { lit: true }) + lantern(592, 598, 0.7, { lit: true });

    /* the cocoa table */
    s += table(TABLE[0], TABLE[1]);
    const mugs = c.on('mugs') ? [...MUGS, MUG_EXTRA] : MUGS;
    const mugColors = [IC.brights[0], IC.brights[2], IC.brights[4], IC.brights[1]];
    mugs.forEach((x, i) => (s += cocoa(x, TABLE[1], 1.02, mugColors[i], { pattern: i % 2 ? 'dots' : 'stripe' })));

    /* everyone bundled up */
    s += tock(TOCK[0], TOCK[1], { s: TOCK[2], goggles: false, scarf: IC.wool[0], carry: 'none', mood: 'love', look: -1 });
    s += visitorHat('tock', TOCK[0], TOCK[1], TOCK[2], IC.wool[5], { pattern: 'stripe' });
    s += biscotti(BISCOTTI[0], BISCOTTI[1], { s: BISCOTTI[2], hat: false, scarf: IC.wool[5], carry: 'none', pose: 'wave', mood: 'joy' });
    s += visitorHat('biscotti', BISCOTTI[0], BISCOTTI[1], BISCOTTI[2], IC.wool[3], { pattern: 'dots' });
    s += flora(FLORA[0], FLORA[1], { s: FLORA[2], hat: false, scarf: IC.wool[1], carry: 'none', pose: 'cheer', mood: 'joy' });
    s += visitorHat('flora', FLORA[0], FLORA[1], FLORA[2], IC.wool[2], { pattern: 'zigzag', flaps: true });
    s += waddles(WADDLES[0], WADDLES[1], { s: WADDLES[2], helmet: false, scarf: IC.wool[3], pose: 'cheer', mood: 'joy' });
    s += visitorHat('waddles', WADDLES[0], WADDLES[1], WADDLES[2], c.pick('hat', IC.wool[4], IC.wool[2]), { pattern: 'zigzag' });
    s += lundi(LUNDI[0], LUNDI[1], { s: LUNDI[2], pose: 'hold', mood: 'love', holding: cocoa(0, -60, 1.3, IC.brights[3]), hat: IC.wool[5], hatPattern: 'dots', scarf: IC.wool[4], scarfStripe: '#FFFFFF' });

    s += sparkle(250, 250, 7, '#FFF3C8') + sparkle(740, 120, 6) + sparkle(40, 440, 6) + sparkle(790, 440, 6);
    return s;
  },
  sticker: {
    id: 'st-ic-3',
    name: 'Cocoa Under the Lights',
    draw: () =>
      defs(icelandDefs()) +
      auroraCurtain(14, 186, 120, { height: 90, color: 'green', folds: 0.8, seed: 3, rays: 4, opacity: 0.9 }) +
      lundi(100, 192, { s: 0.88, pose: 'hold', mood: 'love', holding: cocoa(0, -60, 1.3, IC.brights[3]), hat: IC.wool[5], hatPattern: 'dots', scarf: IC.wool[4], scarfStripe: '#FFFFFF', shadow: false }) +
      sparkle(30, 40, 8, '#FFF3C8') +
      sparkle(176, 48, 7),
  },
};
