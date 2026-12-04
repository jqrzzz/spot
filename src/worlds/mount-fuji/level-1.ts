/**
 * Level 1 — Mirror Lake Morning.
 * A fresh spring morning on the lake at the foot of Mount Fuji. The snowy mountain is mirrored in
 * the still water, cherry blossoms frame the shore and petals drift over the lake. Ren rows a
 * little boat while Goldie peeks up to say hello; on the shore Dumpling has a dango picnic, Pon
 * the tanuki pup waves in his straw hat and Kumo the crane wades by the reeds.
 * Practises counting, colours, patterns, size, memory, weather and nature.
 */
import type { Level, Point } from '../../core/types.ts';
import { defs, ellipse, sparkle, stroke } from '../../art/kit.ts';
import { blossomTree, reeds, sun, swirlCloud, teacup, teapot } from '../lantern-valley/props.ts';
import { duckling, dumpling, goldie, kumo, ren } from '../lantern-valley/characters.ts';
import { pon } from './characters.ts';
import {
  F,
  blossomBranch,
  dangoPlate,
  foothills,
  fuji,
  fujiDefs,
  fujiReflection,
  fujiSky,
  lake,
  meadowBits,
  petalDrift,
  picnicMat,
  ripples,
  rowBoat,
  shore,
  streakCloud,
  tower,
} from './props.ts';

/* ------------------------------------------------------------------ layout */

const WL = 302;
const SHORE = 478;
/** The mountain: x, base (just under the water line), width, height. */
const FUJI: [number, number, number, number] = [430, WL + 4, 780, 234];

/** Rowing boats: [x, waterline, scale, flip]. The third one only rows in in the changed picture. */
const BOATS: Array<[number, number, number, boolean]> = [
  [618, 446, 0.66, false],
  [716, 372, 0.44, true],
  [590, 372, 0.5, false],
];
const boatPts = (count: number): Point[] => BOATS.slice(0, count).map(([x, y, s]) => [x, y - 16 * s] as Point);

const TREE: [number, number, number] = [112, 516, 0.8];
const GOLDIE: [number, number, number] = [300, 432, 0.56];
const MAT: [number, number, number] = [200, 552, 250];
const DUMPLING: [number, number, number] = [150, 548, 0.7];
const SUN: [number, number] = [688, 100];
const PON: [number, number, number] = [432, 592, 0.92];
const KUMO: [number, number, number] = [704, 578, 0.72];

/* ------------------------------------------------------------------ level */

export const level1: Level = {
  id: 'mf-1',
  title: 'Mirror Lake Morning',
  findCount: 3,
  bigCount: 6,
  differences: [
    {
      id: 'boats',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 548, y: 338, w: 222, h: 126 },
      label: '2 boats and 3 boats',
      say: 'Two rowing boats… and three rowing boats!',
      count: { a: boatPts(2), b: boatPts(3) },
    },
    {
      id: 'hat',
      kind: 'add',
      theme: 'memory',
      hit: { type: 'ellipse', cx: PON[0], cy: 434, rx: 62, ry: 34 },
      label: 'Straw hat or no hat?',
      say: 'Pon pops on his straw sun hat!',
    },
    {
      id: 'blossom',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'rect', x: 15, y: 312, w: 208, h: 142 },
      label: 'Pink or white blossoms?',
      say: 'The cherry tree is pink… and snowy white!',
    },
    {
      id: 'goldie',
      kind: 'add',
      theme: 'nature',
      hit: { type: 'circle', cx: GOLDIE[0], cy: GOLDIE[1] - 12, r: 52 },
      label: 'Goldie peeks or hides?',
      say: 'Peekaboo! Goldie pops up to say hello.',
    },
    {
      id: 'cloud',
      kind: 'add',
      theme: 'weather',
      hit: { type: 'rect', x: 316, y: 22, w: 228, h: 100 },
      label: 'Cloud hat or no cloud?',
      say: 'Mount Fuji wears a fluffy cloud hat!',
    },
    {
      id: 'mat',
      kind: 'pattern',
      theme: 'patterns',
      hit: { type: 'rect', x: 70, y: 516, w: 260, h: 68 },
      label: 'Stripy or checked mat?',
      say: 'The picnic mat has stripes… and checks!',
    },
    // replay extra
    {
      id: 'sun',
      kind: 'size',
      theme: 'size',
      hit: { type: 'circle', cx: SUN[0], cy: SUN[1], r: 80 },
      label: 'Big sun or little sun?',
      say: 'The morning sun is big… and then little!',
    },
  ],
  draw(c) {
    let s = defs(fujiDefs());

    /* sky and the mountain */
    s += fujiSky();
    s += sun(SUN[0], SUN[1], c.pick('sun', 34, 24), 'calm');
    s += streakCloud(160, 150, 200) + streakCloud(640, 186, 150, { opacity: 0.8 }) + swirlCloud(110, 66, 0.42, { opacity: 0.85 });
    s += fuji(FUJI[0], FUJI[1], FUJI[2], FUJI[3], { snow: 0.34, cloudCap: c.on('cloud') });

    /* the far shore and the lake */
    s += foothills(WL + 2, { h: 28, seed: 6 });
    s += tower(128, WL, 0.4, { soft: '#CDE6F4' });
    s += lake(WL, SHORE + 20);
    s += fujiReflection(FUJI[0], WL + 2, FUJI[2], FUJI[3], { squash: 0.46 });
    s += ripples(11, 7, { x: 30, y: WL + 24, w: 740, h: 140 });
    s += petalDrift(3, 9, { x: 220, y: WL + 30, w: 520, h: 130 });

    /* boats on the water (back to front) */
    const boats = BOATS.slice(0, c.pick('boats', 2, 3));
    if (boats.length > 2) s += rowBoat(BOATS[2][0], BOATS[2][1], BOATS[2][2], { color: F.brights[5], rim: '#FFFFFF', rider: duckling(0, -12, 1.1, { mood: 'joy', swim: false }) });
    s += rowBoat(BOATS[1][0], BOATS[1][1], BOATS[1][2], { color: F.brights[4], flip: BOATS[1][3] });
    s += rowBoat(BOATS[0][0], BOATS[0][1], BOATS[0][2], { color: F.brights[0], rider: ren(0, -14, { s: 0.52, pose: 'cheer', mood: 'joy', shadow: false }) });
    if (c.on('goldie')) s += goldie(GOLDIE[0], GOLDIE[1], { s: GOLDIE[2], pose: 'peek', mood: 'joy', water: '#B4E3F8' });

    /* the shore */
    s += shore(SHORE, { seed: 5 });
    s += reeds(318, SHORE + 18, 0.6, { count: 4 }) + reeds(560, SHORE + 14, 0.5, { count: 3, flip: true });
    s += blossomTree(TREE[0], TREE[1], TREE[2], { flowers: 6, falling: 0, blossom: c.pick('blossom', '#FFC4D8', '#FFFFFF') });
    s += petalDrift(17, 4, { x: 30, y: 470, w: 50, h: 100 });
    s += meadowBits(8, { x: 20, y: 506, w: 760, h: 80 }, { tufts: 9, flowers: 9 });
    s += petalDrift(9, 6, { x: 260, y: 490, w: 420, h: 90 });

    /* Dumpling's picnic */
    s += picnicMat(MAT[0], MAT[1], MAT[2], { color: '#FFB8D0', pattern: c.pick('mat', 'stripes', 'checks') });
    s += teapot(52, 572, 0.42, { color: '#A9DDF6', pattern: 'dots' }) + teacup(232, 570, 0.6, { color: '#FFFFFF' });
    s += dangoPlate(276, 552, 0.8, { skewers: [['#FFB8CE', '#FFFDF6', '#A9E0A6'], ['#FFB8CE', '#FFFDF6', '#A9E0A6']] });
    s += dumpling(DUMPLING[0], DUMPLING[1], { s: DUMPLING[2], pose: 'sit', mood: 'joy', flower: '#FFC4D8' });

    /* Kumo by the reeds and Pon waving hello */
    s += kumo(KUMO[0], KUMO[1], { s: KUMO[2], pose: 'stand', mood: 'happy', look: -0.6, oneLeg: true });
    s += pon(PON[0], PON[1], { s: PON[2], pose: 'wave', mood: 'joy', hat: c.on('hat') ? F.straw : false, hatBand: F.brights[0], scarf: F.brights[2] });

    /* framing blossom branch and sparkles */
    s += blossomBranch(-12, 12, 0.92, { flowers: 7 });
    s += sparkle(520, 470, 7) + sparkle(380, 340, 6) + sparkle(760, 300, 6) + sparkle(250, 470, 5);
    return s;
  },
  sticker: {
    id: 'st-mf-1',
    name: 'Straw Hat Pon',
    draw: () =>
      defs(fujiDefs()) +
      fuji(134, 132, 156, 84, { snow: 0.42, drips: 5 }) +
      ellipse(100, 178, 94, 22, '#B7E7A4', stroke('#7CCB8A', 3)) +
      blossomBranch(2, 18, 0.42, { flowers: 5, buds: false }) +
      pon(84, 190, { s: 0.9, pose: 'wave', mood: 'joy', hat: F.straw, hatBand: F.brights[0], scarf: F.brights[2], shadow: false }) +
      sparkle(178, 36, 8, '#FFF3C8') +
      sparkle(26, 150, 6),
  },
};
