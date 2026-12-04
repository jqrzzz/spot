/**
 * Taj Mahal 3 (finale) — Moonlit Garden Party.
 *
 * Night in the garden: the marble building glows pink-white under a big full moon, fireworks
 * pop in the sky, lantern strings sway between lamp posts and fireflies drift over the lawns.
 * Everybody is here: Dumpling and Suki picnic on a rug, Ren watches from the walkway, Kumo
 * dances by the trees, Goldie splashes in the long pool and Mira waves at the front.
 *
 * Layout: the same one-point garden as picture 1 (vanishing point (400, 244)) seen at night;
 * the sky (y 0–300) holds the moon, two fireworks, a shooting star and the lantern strings.
 */
import type { Level } from '../../core/types.ts';
import { defs, face, n, path, star, stroke } from '../../art/kit.ts';
import { dumpling, goldie, kumo, ren, suki } from '../lantern-valley/characters.ts';
import { mira } from './characters.ts';
import {
  T,
  clayCup,
  cushion,
  cypress,
  domeLantern,
  fireflies,
  firework,
  fountain,
  haze,
  lampPost,
  lanternChain,
  lanternChainPoints,
  lawn,
  moon,
  poolPoint,
  reflectingPool,
  rug,
  skyStars,
  softGlow,
  sweetsPlate,
  tajDefs,
  tajMahal,
  tajReflection,
  tajSky,
  treeLine,
  walkway,
} from './props.ts';
import type { Pt } from './props.ts';

const depth = (y: number): number => (y - 244) / 356;
const rowX = (off: number, y: number): number => n(400 + off * depth(y));

const POOL = { cx: 400, top: 306, bottom: 600, wTop: 22, wBot: 120 } as const;
const poolAt = (t: number) => poolPoint(POOL.cx, POOL.top, POOL.bottom, t, POOL);

const MOON: Pt = [96, 96];

/** Right lantern string (rope from a lamp post to beyond the edge); its lanterns are counted. */
const ROPE_R = [566, 176, 780, 160, 30] as const;
const ROPE_L = [-12, 160, 234, 176, 30] as const;
const LANTERN_S = 0.8;
const LANTERN_CORD = 10;
const R_COLORS = ['#FF9EC4', '#FFD45C', '#A98BFF', '#7FC8FF', '#6FD6A4'];

const FOUNTAIN = poolAt(0.44);

export const level3: Level = {
  id: 'tm-3',
  title: 'Moonlit Garden Party',
  findCount: 5,
  bigCount: 11,
  differences: [
    {
      id: 'firework',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'circle', cx: 258, cy: 86, r: 66 },
      label: 'Pink or blue firework?',
      say: 'Pop! The firework is pink in one picture and blue in the other!',
    },
    {
      id: 'rug',
      kind: 'pattern',
      theme: 'patterns',
      hit: { type: 'rect', x: 26, y: 494, w: 248, h: 80 },
      label: 'Stripes or dots?',
      say: 'The picnic rug has stripes in one picture and dots in the other.',
    },
    {
      id: 'goldie',
      kind: 'position',
      theme: 'position',
      hit: { type: 'rect', x: 318, y: 462, w: 164, h: 122 },
      label: 'Goldie jumps or peeks?',
      say: 'Goldie leaps up high in one picture and peeks out in the other!',
    },
    {
      id: 'lanterns',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 562, y: 168, w: 223, h: 96 },
      label: '4 lanterns and 5 lanterns',
      say: 'Four lanterns, or five? Let us count the glowing lanterns!',
      count: {
        a: lanternChainPoints(...ROPE_R, 4, { s: LANTERN_S, cord: LANTERN_CORD }),
        b: lanternChainPoints(...ROPE_R, 5, { s: LANTERN_S, cord: LANTERN_CORD }),
      },
    },
    {
      id: 'shooting-star',
      kind: 'add',
      theme: 'nature',
      hit: { type: 'rect', x: 640, y: 20, w: 145, h: 88 },
      label: 'A shooting star',
      say: 'Whoosh! A shooting star zooms across the sky. Make a wish!',
    },
    {
      id: 'mira',
      kind: 'direction',
      theme: 'left-right',
      hit: { type: 'rect', x: 552, y: 428, w: 218, h: 156 },
      label: 'Waving left or right wing?',
      say: 'Mira waves with one wing in one picture and the other wing in the other!',
    },
    {
      id: 'fountain',
      kind: 'size',
      theme: 'size',
      hit: { type: 'rect', x: 350, y: 334, w: 100, h: 114 },
      label: 'Tall or short fountain?',
      say: 'The fountain splashes up tall in one picture and short in the other.',
    },
    {
      id: 'kumo',
      kind: 'shape',
      theme: 'shapes',
      hit: { type: 'rect', x: 676, y: 280, w: 109, h: 136 },
      label: 'Wings up or wings down?',
      say: "Kumo's wings are down in one picture and up for a dance in the other!",
    },
    {
      id: 'moon',
      kind: 'expression',
      theme: 'emotions',
      hit: { type: 'circle', cx: MOON[0], cy: MOON[1] + 2, r: 60 },
      label: 'Sleepy or surprised moon?',
      say: 'The moon is sleepy in one picture and surprised by the fireworks in the other!',
    },
    {
      id: 'burst',
      kind: 'shape',
      theme: 'shapes',
      hit: { type: 'circle', cx: 566, cy: 92, r: 62 },
      label: 'Ring or burst firework?',
      say: 'One firework makes a ring of dots in one picture and a starburst in the other.',
    },
    {
      id: 'lamp',
      kind: 'remove',
      theme: 'memory',
      hit: { type: 'rect', x: 210, y: 316, w: 122, h: 116 },
      label: 'Lamp on or off?',
      say: 'The little lamp is glowing in one picture and dark in the other.',
    },
  ],
  draw: (c) => {
    let s = defs(tajDefs());
    // night sky
    s += tajSky({ time: 'night' });
    s += skyStars(31, 34, { x: 10, y: 10, w: 780, h: 250 });
    s += moon(MOON[0], MOON[1], 66, { mood: false });
    s += face({ x: MOON[0] - 2, y: MOON[1] - 4, s: 1.7, gap: 14, mood: c.pick('moon', 'sleepy', 'surprised'), blush: '#FFB3A7' });
    s += firework(258, 86, 58, { style: 'burst', rays: 12, color: c.pick('firework', '#FF7FB0', '#7FC8FF'), color2: c.pick('firework', '#FFE38A', '#FFFFFF') });
    s += firework(566, 92, 54, { style: c.pick('burst', 'ring', 'burst'), rays: 14, color: '#B9F0C8', color2: '#FFD45C', trail: true });
    s += firework(452, 26, 22, { style: 'peony', rays: 10, color: '#FFB3C8', color2: '#FFFFFF' });
    if (c.on('shooting-star')) {
      s += path('M656 96L744 40L760 58Z', '#FFF6D6', { opacity: 0.6 }) + path('M676 88L748 46', 'none', { ...stroke('#FFFFFF', 4), opacity: 0.95 }) + path('M690 64L734 40M708 96L748 70', 'none', { ...stroke('#FFF6D6', 2.4), opacity: 0.8 });
      s += star(754, 48, 20, '#FFE38A', { outline: '#F2B65A', width: 2.8, rot: 10 });
    }
    // far garden and the glowing landmark
    s += haze(286, { time: 'night', h: 70 });
    s += treeLine(302, { time: 'night', wall: true, seed: 17 });
    s += lawn(302, { time: 'night', seed: 12, tufts: 12, flowers: 10 });
    s += softGlow(400, 180, 230, '#FFD9EC', 0.55);
    s += tajMahal(400, 300, 0.56, { time: 'night', glow: true, lit: true });
    // lamp posts with lantern strings
    s += lanternChain(...ROPE_L, ['#FFD45C', '#FF9EC4', '#7FC8FF', '#FFA94D'], { s: LANTERN_S, cord: LANTERN_CORD });
    s += lanternChain(...ROPE_R, R_COLORS.slice(0, c.pick('lanterns', 4, 5)), { s: LANTERN_S, cord: LANTERN_CORD });
    s += lampPost(234, 330, 150, { time: 'night', lantern: false }) + lampPost(566, 330, 150, { time: 'night', lantern: false });
    // walkways, pool, reflection and fountains
    for (const sx of [-1, 1]) {
      const pts: Array<[number, number]> = [
        [rowX(sx * 220, 308), 308],
        [rowX(sx * 150, 308), 308],
        [rowX(sx * 150, 600), 600],
        [rowX(sx * 220, 600), 600],
      ];
      s += walkway(sx < 0 ? pts : [pts[1], pts[0], pts[3], pts[2]], { time: 'night', joints: 7 });
    }
    s += reflectingPool(POOL.cx, POOL.top, POOL.bottom, {
      time: 'night',
      wTop: POOL.wTop,
      wBot: POOL.wBot,
      id: 'tm3Pool',
      reflection: tajReflection(400, 306, 0.56, '#FFE3F1', { opacity: 0.42, squash: 0.62 }),
    });
    [0.08, 0.22].forEach((t) => {
      const [x, y, k] = poolAt(t);
      s += fountain(x, y, k * 1.55, { time: 'night', h: 80 });
    });
    s += fountain(FOUNTAIN[0], FOUNTAIN[1], FOUNTAIN[2] * 1.7, { time: 'night', h: c.pick('fountain', 104, 50) });
    // cypress pairs by the far end
    [318, 356].forEach((y) => {
      const k = depth(y) * 1.22;
      s += cypress(rowX(-262, y), y, k, { time: 'night' }) + cypress(rowX(262, y), y, k, { time: 'night' });
    });
    // the little lamp on the left lawn
    s += lampPost(232, 418, 76, { time: 'night', side: 1, lit: !c.on('lamp'), color: c.pick('lamp', '#FFA94D', '#8A79B8'), s: 1.1 });
    // Kumo dancing by the trees, Ren on the walkway
    s += kumo(732, 412, { s: 0.5, pose: c.pick('kumo', 'stand', 'cheer'), mood: 'joy', flip: true, scarf: '#FF9EC4' });
    s += ren(548, 452, { s: 0.52, pose: 'wave', mood: 'joy', flip: true, hat: '#A98BFF' });
    // Goldie in the pool
    s += c.on('goldie') ? goldie(400, 566, { s: 0.6, pose: 'peek', mood: 'joy', water: '#7F86CF', flower: '#FFC4D8' }) : goldie(402, 516, { s: 0.6, pose: 'jump', mood: 'joy', flower: '#FFC4D8' });
    // picnic on the left lawn
    s += rug(150, 538, 236, 62, { color: '#A98BFF', border: '#FFD45C', accent: '#FFFFFF', pattern: c.pick('rug', 'stripes', 'dots'), tassels: true });
    s += suki(54, 512, { s: 0.6, pose: 'hold', mood: 'joy', holding: domeLantern(0, -62, 0.9, { color: '#FFD45C', lit: true, cord: 0, glow: false }) });
    s += cushion(110, 556, 0.8, { color: '#FF9EC4' });
    s += dumpling(110, 552, { s: 0.6, pose: 'sit', mood: 'joy', look: 1, holding: sweetsPlate(0, -38, 0.7, { count: 5, color: '#FF9EC4' }) });
    s += sweetsPlate(206, 540, 0.8, { count: 6 }) + clayCup(244, 548, 0.8, { drink: '#FFB3C8' }) + clayCup(172, 552, 0.8);
    // Mira at the front
    s += mira(660, 586, { s: 0.76, pose: 'wave', mood: 'joy', garland: T.marigold, flip: c.on('mira') });
    // fireflies over the lawns
    s += fireflies(5, 7, { x: 20, y: 330, w: 200, h: 120 }) + fireflies(8, 6, { x: 600, y: 330, w: 180, h: 70 }) + fireflies(13, 4, { x: 300, y: 560, w: 200, h: 30 });
    return s;
  },
  sticker: {
    id: 'st-tm-3',
    name: 'Moonlight Lantern',
    draw: () => defs(tajDefs()) + domeLantern(100, 4, 2.3, { color: '#FF9EC4', lit: true, cord: 8, glow: true }),
  },
};
