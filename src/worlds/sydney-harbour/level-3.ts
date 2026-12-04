/**
 * Level 3 (finale) — New Year Fireworks.
 * A warm summer night on the harbour lawn. Fireworks burst over the big arch bridge, a golden
 * waterfall of sparks pours from its deck, the sail roofs glow in party colours, and little lit
 * boats bob on the water. Hopper, Shelby and Pinch share a picnic of lamingtons and pavlova,
 * a kookaburra watches from a lamp post, Splash leaps and Inky waves from the water.
 * Practises colours, counting, shapes, size, patterns, left & right, position, feelings and memory.
 */
import type { Level, Point } from '../../core/types.ts';
import { circle, defs, ellipse, path, rect, sparkle, stroke, url } from '../../art/kit.ts';
import { inky, pinch, shelby, splash } from '../coral-cove/characters.ts';
import { hopper, kookaburra } from './characters.ts';
import {
  bunting,
  ferry,
  firework,
  glitter,
  harbourBridge,
  harbourDefs,
  harbourSky,
  harbourWater,
  headland,
  lampPost,
  lamingtonPlate,
  lamingtonPoints,
  pavlova,
  propFace,
  picnicBlanket,
  reflection,
  rocket,
  sailHouse,
  seaWall,
  skyline,
  sparkler,
  splashDrops,
  yacht,
} from './props.ts';

/* ------------------------------------------------------------------ layout */

const HZ = 300;
const BRIDGE: [number, number, number] = [300, HZ + 2, 0.72];
const HOUSE: [number, number, number] = [688, 322, 0.55];

/** Fireworks: the big burst (colour) and the left one (round or heart). */
const BURST: [number, number, number] = [420, 92, 58];
const HEART: [number, number, number] = [150, 96, 50];
const MOON: [number, number, number] = [728, 72, 44];

/** Lit yachts under the bridge (2 or 3). */
const BOATS: Array<[number, number]> = [
  [136, 404],
  [262, 414],
  [200, 390],
];
const boatPts = (count: number): Point[] => BOATS.slice(0, count).map(([x, y]) => [x, y - 30] as Point);

/** The ferry crossing the middle of the harbour (direction). */
const FERRY: [number, number, number] = [500, 420, 0.6];

/** The sea wall and the picnic lawn. */
const WALL_TOP = 488;
const LAMP_L: [number, number, number] = [50, 520, 176];
const LAMP_R: [number, number, number] = [784, 520, 150];
const LAMP_M: [number, number, number] = [592, 520, 150];

const HOP: [number, number, number] = [350, 598, 0.94];
const SHELBY: [number, number, number] = [150, 594, 0.6];
const PINCH: [number, number, number] = [700, 590, 0.6];
const PLATE: [number, number, number] = [500, 568, 0.82];

/* ------------------------------------------------------------------ level */

export const level3: Level = {
  id: 'sy-3',
  title: 'New Year Fireworks',
  findCount: 5,
  bigCount: 11,
  differences: [
    {
      id: 'burst',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'circle', cx: BURST[0], cy: BURST[1], r: BURST[2] + 12 },
      label: 'Pink or gold firework?',
      say: 'A pink firework… and a golden firework!',
    },
    {
      id: 'kookaburra',
      kind: 'add',
      theme: 'memory',
      hit: { type: 'rect', x: 18, y: 262, w: 70, h: 78 },
      label: 'Kookaburra on the lamp?',
      say: 'A kookaburra came to watch the fireworks!',
    },
    {
      id: 'boats',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 100, y: 330, w: 196, h: 104 },
      label: '2 boats and 3 boats',
      say: 'Two little lit-up boats… and three!',
      count: { a: boatPts(2), b: boatPts(3) },
    },
    {
      id: 'waterfall',
      kind: 'size',
      theme: 'size',
      hit: { type: 'rect', x: 186, y: 186, w: 228, h: 134 },
      label: 'Short or long waterfall?',
      say: 'The sparkly waterfall is short… and long!',
    },
    {
      id: 'rocket',
      kind: 'direction',
      theme: 'left-right',
      hit: { type: 'rect', x: 458, y: 164, w: 134, h: 142 },
      label: 'Zooming left or right?',
      say: 'The rocket zooms this way… and that way!',
    },
    // big-kid set
    {
      id: 'heart',
      kind: 'shape',
      theme: 'shapes',
      hit: { type: 'circle', cx: HEART[0], cy: HEART[1], r: HEART[2] + 12 },
      label: 'Round or heart firework?',
      say: 'A round firework… and a heart firework!',
    },
    {
      id: 'lamingtons',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 416, y: 528, w: 190, h: 56 },
      label: '3 cakes and 4 cakes',
      say: 'Three little coconut cakes… and four!',
      count: { a: lamingtonPoints(PLATE[0], PLATE[1], PLATE[2], 3), b: lamingtonPoints(PLATE[0], PLATE[1], PLATE[2], 4) },
    },
    {
      id: 'sails',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'rect', x: 602, y: 192, w: 183, h: 134 },
      label: 'Pink or blue glowing roofs?',
      say: 'The sail roofs glow pink… and blue!',
    },
    {
      id: 'bunting',
      kind: 'pattern',
      theme: 'patterns',
      hit: { type: 'rect', x: 604, y: 350, w: 176, h: 66 },
      label: 'Which flag pattern?',
      say: 'Pink, yellow, pink, yellow… and pink, pink, blue!',
    },
    {
      id: 'pinch',
      kind: 'position',
      theme: 'position',
      hit: { type: 'rect', x: 640, y: 508, w: 120, h: 76 },
      label: 'Claws up or claws down?',
      say: 'Pinch holds his claws down… and way up high!',
    },
    {
      id: 'moon',
      kind: 'expression',
      theme: 'emotions',
      hit: { type: 'circle', cx: MOON[0], cy: MOON[1], r: MOON[2] + 4 },
      label: 'Sleepy or amazed moon?',
      say: 'The moon is sleepy… and then amazed!',
    },
  ],
  draw(c) {
    let s = defs(harbourDefs());

    /* starry night sky and the glowing city */
    s += harbourSky(HZ, { time: 'night', stars: 60, seed: 3 });
    s += firework(BURST[0], BURST[1], BURST[2], { color: c.pick('burst', '#FF8FC0', '#FFD45A'), shape: 'burst', glow: true });
    s += firework(HEART[0], HEART[1], HEART[2], { color: '#9FD3FF', shape: c.on('heart') ? 'heart' : 'ring', glow: true });
    s += firework(276, 52, 30, { color: '#C9AEFF', shape: 'star' });
    s += firework(612, 84, 52, { color: '#B8EBD0', shape: 'willow', glow: true });
    s += firework(40, 196, 24, { color: '#FFE38A', shape: 'ring' });
    s += circle(MOON[0], MOON[1], MOON[2] + 14, '#FFF4C8', { opacity: 0.25 });
    s += circle(MOON[0], MOON[1], MOON[2], '#FFF4C8', stroke('#E8C77A', 3.4)) + circle(MOON[0] - 16, MOON[1] - 18, 6, '#F6E3A6') + circle(MOON[0] + 20, MOON[1] + 16, 4, '#F6E3A6');
    s += propFace(MOON[0], MOON[1] + 4, 1.62, c.pick('moon', 'sleepy', 'surprised'));
    const rx = c.pick('rocket', 490, 560);
    s += rocket(530, 302, rx, 216, '#FFE38A');
    s += firework(rx, 196, 26, { color: '#FFB38A', shape: 'burst', glow: true });
    s += headland(-10, 210, HZ, { time: 'night', height: 34, seed: 4 });
    s += skyline(330, 810, HZ, { time: 'night', seed: 11, maxH: 96, tower: 560, towerH: 168 });
    s += harbourWater(HZ, { time: 'night', seed: 5, wavelets: 8 });
    s += reflection(BURST[0], HZ + 8, 90, '#FFB8D6', 12, 0.35) + reflection(612, HZ + 8, 80, '#B8EBD0', 12, 0.3);

    /* the bridge with lights and its firework waterfall */
    s += harbourBridge(BRIDGE[0], BRIDGE[1], BRIDGE[2], { time: 'night', lights: true, waterfall: c.pick('waterfall', 0.35, 1), approach: 100 });

    /* the sail roofs glowing in party colours */
    s += sailHouse(HOUSE[0], HOUSE[1], HOUSE[2], { time: 'night', glow: c.pick('sails', ['#FFB8D6', '#FFD1E6'], ['#9FD3FF', '#C4E4FF']) });

    /* lit boats */
    BOATS.slice(0, c.pick('boats', 2, 3)).forEach(([x, y], i) => {
      s += yacht(x, y, 0.42, { time: 'night', lights: true, hull: i === 1 ? '#FFB8D6' : '#FFFFFF', sail: i === 2 ? '#FFE38A' : undefined, flip: i === 1 });
      s += glitter(x, y + 6, { len: 40, w: 30, color: '#FFE9A0', seed: i + 2, opacity: 0.6 });
    });
    s += ferry(FERRY[0], FERRY[1], FERRY[2], { time: 'night', lit: true, wake: false });

    /* friends in the water */
    s += ellipse(76, 470, 40, 6, '#FFFFFF', { opacity: 0.35 }) + splashDrops(76, 470, 0.5, { color: '#E8F4FF' });
    s += splash(70, 434, { s: 0.38, pose: 'jump', mood: 'joy' });

    /* the sea wall with railing, the lawn and lamp posts */
    s += seaWall(-10, 810, WALL_TOP, 512, { time: 'night' });
    s += rect(-10, 510, 820, 100, 0, url('syGrassNight'));
    s += path('M-10 512Q200 500 400 514T810 510', 'none', { ...stroke('#3C6E73', 3), opacity: 0.5 });
    s += inky(256, 484, { s: 0.36, pose: 'cheer', mood: 'joy', shadow: false, bow: '#FFB8D6' });
    s += lampPost(LAMP_L[0], LAMP_L[1], LAMP_L[2], { lit: true, time: 'night' });
    if (c.on('kookaburra')) s += kookaburra(LAMP_L[0], LAMP_L[1] - LAMP_L[2] - 30, 0.66, { laugh: true });
    s += lampPost(LAMP_M[0], LAMP_M[1], LAMP_M[2], { lit: true, time: 'night' });
    s += lampPost(LAMP_R[0], LAMP_R[1], LAMP_R[2], { lit: true, time: 'night' });
    const flags = c.pick('bunting', ['#FFB8D6', '#FFE38A', '#FFB8D6', '#FFE38A', '#FFB8D6', '#FFE38A'], ['#FFB8D6', '#FFB8D6', '#9FD3FF', '#FFB8D6', '#FFB8D6', '#9FD3FF']);
    s += bunting(LAMP_M[0] + 8, LAMP_M[1] - LAMP_M[2] + 4, LAMP_R[0] - 8, LAMP_R[1] - LAMP_R[2] + 4, 30, flags, 24, '#C9B8FF');

    /* the picnic */
    s += picnicBlanket(470, 566, 250, 58, { color: '#C9AEFF', color2: '#FFFFFF', pattern: 'checks', time: 'night' });
    s += lamingtonPlate(PLATE[0], PLATE[1], PLATE[2], c.pick('lamingtons', 3, 4));
    s += pavlova(408, 574, 0.6);
    s += sparkler(560, 470, 0.7, { color: '#FFE38A', rot: 18 });

    /* Shelby, Hopper and Pinch */
    s += shelby(SHELBY[0], SHELBY[1], { s: SHELBY[2], pose: 'wave', mood: 'joy', scarf: '#FFB8D6' });
    s += hopper(HOP[0], HOP[1], { s: HOP[2], pose: 'cheer', mood: 'joy', bandana: '#FFE38A', pouch: 'star' });
    s += pinch(PINCH[0], PINCH[1], { s: PINCH[2], pose: c.on('pinch') ? 'cheer' : 'stand', mood: 'joy' });

    s += sparkle(250, 470, 6, '#FFF3B0') + sparkle(770, 470, 6, '#FFF3B0') + sparkle(30, 560, 6, '#FFF3B0') + sparkle(560, 260, 5, '#FFFFFF');
    s += path('M640 478q12 -4 24 0M200 470q12 -4 24 0', 'none', { ...stroke('#CFE3FF', 3), opacity: 0.6 });
    return s;
  },
  sticker: {
    id: 'st-sy-3',
    name: 'Sparkly New Year',
    draw: () =>
      defs(harbourDefs()) +
      ellipse(100, 100, 86, 86, url('sySkyNight')) +
      firework(64, 64, 30, { color: '#FF8FC0', shape: 'heart', glow: true }) +
      firework(146, 56, 26, { color: '#FFD45A', shape: 'burst' }) +
      path('M14 130H186A86 86 0 0 1 14 130Z', '#4D5FA8') +
      hopper(100, 182, { s: 0.58, pose: 'cheer', mood: 'love', bandana: '#FFE38A', pouch: 'star', shadow: false }) +
      sparkle(168, 120, 6, '#FFF3C8') +
      sparkle(34, 120, 6, '#FFF3C8'),
  },
};
