/**
 * Level 2 — Carnival in the Square.
 * A bright carnival noon in a little campo ringed by pastel houses: bunting zigzags overhead, a
 * big paper lantern hangs in the middle, confetti flutters everywhere and pigeons peck around the
 * old stone well. Gilda twirls in her mask and cape, Waddles shows off his gelato and his swishy
 * cape, Tock sips cocoa at the café under a striped parasol and Ember swoops over the rooftops in
 * her own sparkly mask, while the mask stall shows off its shiny wares.
 */
import type { Level, Point } from '../../core/types.ts';
import { circle, defs, heart, path, stroke } from '../../art/kit.ts';
import { biscotti, ember, pigeonFlock, pigeonPoints, tock, waddles } from '../castle-town/characters.ts';
import { parasol } from '../castle-town/props.ts';
import { castCloak, castMask, gilda, gildaFace } from './characters.ts';
import {
  VE,
  cafeChair,
  cafeTable,
  campoPaving,
  carnivalMask,
  cloud,
  confetti,
  frittelle,
  garland,
  gelato,
  lantern,
  maskStall,
  palazzo,
  skyline,
  sparkle,
  veniceDefs,
  veniceSky,
  wellHead,
} from './props.ts';
import type { PalazzoOpts } from './props.ts';

/* ------------------------------------------------------------------ layout */

const BASE = 300;

/** The houses round the square: [x, scale, options]. */
const HOUSES: Array<[number, number, PalazzoOpts]> = [
  [66, 0.66, { w: 190, floors: 4, wall: VE.walls[0], shutters: VE.shutters[0], boxes: [VE.carnival[0], '#FFFFFF'], ground: 'door', chimneys: 2 }],
  [214, 0.62, { w: 150, floors: 3, wall: VE.walls[3], shutters: VE.shutters[2], boxes: [VE.carnival[1], VE.carnival[0]], ground: 'arcade', roof: 'altana', chimneys: 1, shape: 'round' }],
  [400, 0.66, { w: 210, floors: 4, wall: VE.walls[1], shutters: VE.shutters[1], boxes: [VE.carnival[0], '#FFFFFF', VE.carnival[2]], balcony: true, ground: 'arcade', windows: 4, chimneys: 3 }],
  [588, 0.62, { w: 150, floors: 3, wall: VE.walls[4], shutters: VE.shutters[4], boxes: [VE.carnival[4], '#FFFFFF'], ground: 'door', shape: 'round', chimneys: 2, flip: true }],
  [734, 0.66, { w: 190, floors: 4, wall: VE.walls[2], shutters: VE.shutters[0], boxes: [VE.carnival[1], '#FFFFFF'], ground: 'arcade', chimneys: 2, flip: true }],
];

/** Bunting across the square, and the big paper lantern hanging under its middle. */
const BUNT = { x0: 36, y0: 126, x1: 764, y1: 126, sag: 74 };
const LANTERN: [number, number] = [400, 262];

/** The mask stall (left), the well (middle) and the café (right). */
const STALL: [number, number, number] = [134, 452, 0.84];
const WELL: [number, number, number] = [400, 476, 0.78];
const TABLE: [number, number, number] = [724, 508, 0.7];
const TOCK: [number, number, number] = [664, 486, 0.72];
const PARASOL_POLE = 196;

/** Biscotti with her frittelle (bottom left), Gilda, Waddles and Ember flying over the rooftops. */
const BISCOTTI: [number, number, number] = [76, 578, 0.8];
const GILDA: [number, number, number] = [262, 584, 0.86];
const WADDLES: [number, number, number] = [558, 584, 0.8];
const EMBER: [number, number, number] = [588, 274, 0.56];
/** Waddles's raised paw, where the gelato cone sits. */
const GELATO: Point = [WADDLES[0] - 68 * WADDLES[2], WADDLES[1] - 106 * WADDLES[2]];

/** The pigeons pecking in front of the well. */
const FLOCK = { x: 386, y: 566, s: 0.95, spread: 0.9, colors: ['#B4ACE0', '#A8C6EE', '#C6AEE6', '#B4ACE0'] };
const flockPts = (count: number): Point[] => pigeonPoints(FLOCK.x, FLOCK.y, count, { s: FLOCK.s, spread: FLOCK.spread }) as Point[];

const gildaHead: Point = gildaFace(GILDA[0], GILDA[1], GILDA[2]);
const tockEyes: Point = [TOCK[0], TOCK[1] - 92 * TOCK[2]];

/* ------------------------------------------------------------------ level */

export const level2: Level = {
  id: 've-2',
  title: 'Carnival in the Square',
  findCount: 4,
  bigCount: 8,
  differences: [
    {
      id: 'cape',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'rect', x: BISCOTTI[0] - 54, y: BISCOTTI[1] - 76, w: 108, h: 82 },
      label: 'Blue cape or pink cape?',
      say: 'Biscotti swishes a blue cape… and a pink one!',
    },
    {
      id: 'pigeons',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 278, y: 516, w: 214, h: 66 },
      label: '3 pigeons and 4 pigeons',
      say: 'Three pigeons pecking… and four!',
      count: { a: flockPts(3), b: flockPts(4) },
    },
    {
      id: 'ember',
      kind: 'direction',
      theme: 'left-right',
      hit: { type: 'rect', x: EMBER[0] - 62, y: EMBER[1] - 72, w: 124, h: 118 },
      label: 'Ember flies left or right?',
      say: 'Ember swoops one way… and back the other way!',
    },
    {
      id: 'gelato',
      kind: 'add',
      theme: 'matching',
      hit: { type: 'circle', cx: GELATO[0], cy: GELATO[1] - 40, r: 44 },
      label: 'Gelato or no gelato?',
      say: 'Waddles has a yummy gelato!',
    },
    {
      id: 'hat',
      kind: 'remove',
      theme: 'memory',
      hit: { type: 'circle', cx: gildaHead[0] - 2, cy: gildaHead[1] - 40, r: 40 },
      label: 'Hat on or hat off?',
      say: 'Gilda wears her straw hat… and now her ears pop out!',
    },
    {
      id: 'lantern',
      kind: 'size',
      theme: 'size',
      hit: { type: 'circle', cx: LANTERN[0], cy: LANTERN[1], r: 38 },
      label: 'Big lantern or small lantern?',
      say: 'A small paper lantern… and a great big one!',
    },
    {
      id: 'tock',
      kind: 'expression',
      theme: 'emotions',
      hit: { type: 'rect', x: TOCK[0] - 56, y: tockEyes[1] - 54, w: 112, h: 96 },
      label: 'Happy or heart eyes?',
      say: 'Tock loves his hot cocoa so much!',
    },
    {
      id: 'bunting',
      kind: 'shape',
      theme: 'shapes',
      hit: { type: 'poly', points: [[28, 118], [400, 152], [772, 118], [772, 166], [400, 206], [28, 166]] },
      label: 'Pointy flags or round flags?',
      say: 'The flags are pointy triangles… and round like little moons!',
    },
    {
      id: 'parasol',
      kind: 'pattern',
      theme: 'patterns',
      hit: { type: 'rect', x: TABLE[0] - 60, y: TABLE[1] - (70 + PARASOL_POLE + 50) * TABLE[2], w: 120, h: 58 },
      label: 'Wide stripes or thin stripes?',
      say: 'The parasol has wide stripes… and thin stripes!',
    },
  ],
  draw(c) {
    let s = defs(veniceDefs());
    s += veniceSky('day');
    s += cloud(150, 52, 0.5, { opacity: 0.9 }) + cloud(560, 40, 0.42, { opacity: 0.85 });

    /* the far skyline peeking between the houses, then the houses round the square */
    s += skyline(BASE, { mode: 'day', height: 40, seed: 7, domes: [[505, 54, 92], [140, 40, 70]], tower: [298, 24, 150] });
    for (const [x, k, o] of HOUSES) s += palazzo(x, BASE, k, o);
    s += campoPaving(BASE, { seed: 6 });

    /* bunting and the big paper lantern */
    s += garland(BUNT.x0, BUNT.y0, BUNT.x1, BUNT.y1, BUNT.sag, [...VE.carnival, ...VE.carnival, ...VE.carnival], { shape: c.pick('bunting', 'triangle', 'round'), size: 24 });
    const lr = c.pick('lantern', 19, 28);
    s += path(`M${LANTERN[0]} 165V${LANTERN[1] - lr}`, 'none', stroke('#6E64A6', 2));
    s += lantern(LANTERN[0], LANTERN[1], lr, { color: VE.carnival[0], stripe: VE.gold });

    /* the mask stall */
    s += maskStall(STALL[0], STALL[1], STALL[2], { awning: [VE.carnival[3], '#FFFFFF'], masks: [VE.carnival[0], VE.carnival[1], VE.carnival[2], VE.carnival[4], VE.carnival[5], VE.carnival[3]], goods: 'glass' });

    /* the café: Tock behind his table under the parasol */
    s += cafeChair(TABLE[0] + 62, TABLE[1] - 6, 0.64, { color: '#6E64A6', cushion: VE.carnival[1], flip: true });
    s += castCloak('tock', TOCK[0], TOCK[1], TOCK[2], { color: VE.carnival[0], lining: VE.gold });
    s += tock(TOCK[0], TOCK[1], { s: TOCK[2], pose: 'stand', mood: c.pick('tock', 'happy', 'love'), goggles: false, bowtie: VE.carnival[1], shadow: false });
    // his mask pushed up on his forehead so he can see his cocoa
    s += carnivalMask(TOCK[0], tockEyes[1] - 34 * TOCK[2], 0.62, { color: VE.carnival[4], pattern: 'half', accent: VE.carnival[1], gap: 15 * 0.62 });
    s += cafeTable(TABLE[0], TABLE[1], TABLE[2], { cloth: '#FFFFFF', clothB: VE.carnival[2], pattern: 'check', cups: 2, cake: true, parasol: false });
    s += parasol(TABLE[0], TABLE[1] - 70 * TABLE[2], TABLE[2], { a: VE.carnival[2], b: '#FFFFFF', panels: c.pick('parasol', 6, 10), pole: PARASOL_POLE });
    if (c.on('tock')) s += heart(TOCK[0] - 44, tockEyes[1] - 26, 13, '#FF7F9E', stroke('#C2506E', 2.4)) + heart(TOCK[0], tockEyes[1] - 44, 15, '#FF9DB4', stroke('#C2506E', 2.4)) + heart(TOCK[0] + 44, tockEyes[1] - 24, 13, '#FF7F9E', stroke('#C2506E', 2.4));

    /* the well */
    s += wellHead(WELL[0], WELL[1], WELL[2], { band: 'arches', ribbon: VE.carnival[0], flowers: [VE.carnival[1], '#FFFFFF', VE.carnival[0], '#FFFFFF', VE.carnival[2]] });

    /* Ember swooping over the rooftops in her mask */
    const eflip = c.on('ember');
    s += ember(EMBER[0], EMBER[1], { s: EMBER[2], pose: 'fly', mood: 'joy', flip: eflip, breath: 'sparkles', crown: true, shadow: false });
    s += castMask('ember', EMBER[0], EMBER[1] + 56 * EMBER[2], EMBER[2], { color: VE.carnival[5], pattern: 'dots', feather: VE.carnival[0], flip: eflip });

    /* Gilda twirls in her mask and cape */
    s += gilda(GILDA[0], GILDA[1], { s: GILDA[2], pose: 'cheer', mood: 'joy', hat: !c.on('hat'), ribbon: VE.carnival[1], mask: { color: VE.carnival[0], pattern: 'stars', feather: VE.carnival[2], sparkle: true }, cape: VE.carnival[3], tail: 'low' });

    /* Waddles with his cape and (sometimes) a gelato */
    const [wx, wy, ws] = WADDLES;
    s += waddles(wx, wy, { s: ws, pose: 'wave', mood: 'joy', shield: false, cape: VE.carnival[3], flip: true });
    s += castMask('waddles', wx, wy, ws, { color: VE.carnival[1], pattern: 'diamonds', accent: VE.carnival[0], feather: VE.carnival[4], flip: true });
    if (c.on('gelato')) s += gelato(GELATO[0], GELATO[1], 1.2 * ws, [VE.carnival[0], '#FFF1C4', '#B3EECB']);

    /* the pigeons */
    s += pigeonFlock(FLOCK.x, FLOCK.y, c.on('pigeons') ? 4 : 3, { s: FLOCK.s, spread: FLOCK.spread, colors: FLOCK.colors });

    /* Biscotti with a plate of frittelle */
    const [bx, by, bs] = BISCOTTI;
    s += castCloak('biscotti', bx, by, bs, { color: c.pick('cape', VE.carnival[2], VE.carnival[0]), lining: VE.gold });
    s += biscotti(bx, by, { s: bs, pose: 'hold', mood: 'joy', hat: 'short', holding: frittelle(0, -50, 1, { count: 6 }), shadow: true });
    s += castMask('biscotti', bx, by, bs, { color: VE.carnival[4], pattern: 'dots', accent: '#FFFFFF' });

    /* confetti everywhere */
    s += confetti(21, 70, { x: 10, y: 20, w: 780, h: 300 }, VE.carnival, { size: 1.1 });
    s += confetti(33, 34, { x: 10, y: 330, w: 780, h: 250 }, VE.carnival, { size: 1.2, opacity: 0.9 });
    s += sparkle(48, 230, 8, '#FFF3C8') + sparkle(760, 250, 7, '#FFF3C8') + sparkle(330, 60, 6, '#FFFFFF');
    return s;
  },
  sticker: {
    id: 'st-ve-2',
    name: 'Sparkly Mask',
    draw: () =>
      defs(veniceDefs()) +
      circle(100, 100, 82, '#FFE6F0', { opacity: 0.9 }) +
      confetti(5, 16, { x: 28, y: 30, w: 144, h: 140 }, VE.carnival, { size: 1.3 }) +
      carnivalMask(104, 110, 1.36, { color: VE.carnival[0], pattern: 'stars', accent: VE.gold, feather: VE.carnival[2], gem: VE.carnival[3], stick: true, sparkle: true }) +
      sparkle(160, 46, 9, '#FFD66B') +
      sparkle(40, 150, 7, '#FFD66B'),
  },
};
