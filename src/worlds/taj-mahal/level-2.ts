/**
 * Taj Mahal 2 — Kites over the River.
 *
 * A bright, breezy festival day on the terrace across the river: the white building shines on
 * the far bank, painted boats drift past, fighter kites dance in the sky and everything is hung
 * with marigolds. Mira dances by a big petal pattern on the floor, Suki carries a basket of
 * marigolds, Dumpling shares sweets, Ren flies his kite and Kumo sails overhead.
 *
 * Layout: sky band (y 0–230) with kites and Kumo; the far bank with the landmark (base 250);
 * the river (254–334) with boats; the near terrace behind a little balustrade (rail at 336).
 */
import type { Level } from '../../core/types.ts';
import { cloud, defs, n, path, stroke } from '../../art/kit.ts';
import { dumpling, goldie, kumo, ren, suki } from '../lantern-valley/characters.ts';
import { mira, parakeet } from './characters.ts';
import {
  T,
  balustrade,
  clayCup,
  cushion,
  farBirds,
  garlandSwag,
  haze,
  kiteReel,
  mangoBasket,
  marigold,
  lawn,
  marigoldBasket,
  marigoldStrand,
  patang,
  pavilion,
  petalRangoli,
  riverBand,
  riverBoat,
  rug,
  sweetsPlate,
  tajDefs,
  tajMahal,
  tajSky,
  treeLine,
  walkway,
} from './props.ts';
import type { Pt } from './props.ts';

const RAIL_Y = 336;
const POSTS = [40, 160, 280, 400, 520, 640, 760];

/** Boats on the river: water-line points, the third one only in the changed picture. */
const BOATS: Array<{ x: number; color: string; canopy: string }> = [
  { x: 522, color: '#7FC8FF', canopy: '#FF9EC4' },
  { x: 626, color: '#FFB35C', canopy: '#A98BFF' },
  { x: 730, color: '#6FD6A4', canopy: '#FFD45C' },
];
const BOAT_Y = 302;
const BOAT_S = 0.44;

const PAV = { x: 110, base: 446, s: 0.8 } as const;
/** Parakeet perches: the pavilion's two little corner domes. */
const PERCH: [Pt, Pt] = [
  [n(PAV.x - 82 * PAV.s), n(PAV.base - 172 * PAV.s)],
  [n(PAV.x + 82 * PAV.s), n(PAV.base - 172 * PAV.s)],
];

const REN = { x: 718, y: 590, s: 0.76 } as const;
/** Ren's reel, held in both paws. */
const REEL: Pt = [REN.x, n(REN.y - 50 * REN.s)];

export const level2: Level = {
  id: 'tm-2',
  title: 'Kites over the River',
  findCount: 4,
  bigCount: 8,
  differences: [
    {
      id: 'rangoli',
      kind: 'shape',
      theme: 'shapes',
      hit: { type: 'ellipse', cx: 462, cy: 512, rx: 106, ry: 46 },
      label: 'Flower or star?',
      say: 'The petal pattern is a flower in one picture and a star in the other!',
    },
    {
      id: 'fan',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'rect', x: 102, y: 388, w: 240, h: 168 },
      label: 'Green or purple tail?',
      say: "Mira's dancing tail is green in one picture and purple in the other!",
    },
    {
      id: 'boats',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 466, y: 250, w: 318, h: 72 },
      label: '2 boats and 3 boats',
      say: 'Two boats, or three boats? Let us count them!',
      count: {
        a: BOATS.slice(0, 2).map((b) => [b.x, BOAT_Y - 14] as Pt),
        b: BOATS.map((b) => [b.x, BOAT_Y - 14] as Pt),
      },
    },
    {
      id: 'goldie',
      kind: 'add',
      theme: 'memory',
      hit: { type: 'rect', x: 222, y: 232, w: 130, h: 106 },
      label: 'Goldie jumps',
      say: 'Splash! Goldie jumps out of the river!',
    },
    {
      id: 'kumo',
      kind: 'direction',
      theme: 'left-right',
      hit: { type: 'rect', x: 196, y: 64, w: 148, h: 112 },
      label: 'Kumo flies left or right?',
      say: 'Kumo flies one way in one picture and the other way in the other.',
    },
    {
      id: 'kite',
      kind: 'pattern',
      theme: 'patterns',
      hit: { type: 'rect', x: 56, y: 100, w: 100, h: 116 },
      label: 'Half white or striped kite?',
      say: 'One kite is half white in one picture and striped in the other.',
    },
    {
      id: 'big-kite',
      kind: 'size',
      theme: 'size',
      hit: { type: 'rect', x: 682, y: 110, w: 96, h: 130 },
      label: 'Big kite or little kite?',
      say: 'The green kite is big in one picture and little in the other!',
    },
    {
      id: 'parakeet',
      kind: 'position',
      theme: 'position',
      hit: { type: 'rect', x: 22, y: 254, w: 178, h: 62 },
      label: 'Parakeet on which side?',
      say: 'The parakeet sits on one side of the roof, then on the other side!',
    },
    {
      id: 'swag',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'rect', x: 404, y: 334, w: 112, h: 58 },
      label: 'Orange or pink flowers?',
      say: 'The garland on the railing is orange in one picture and pink in the other.',
    },
  ],
  draw: (c) => {
    let s = defs(tajDefs());
    // sky with clouds and kites
    s += tajSky({ time: 'day' });
    s += cloud(200, 196, 0.55) + cloud(632, 184, 0.62) + cloud(470, 40, 0.42);
    s += farBirds(9, 3, { x: 330, y: 160, w: 120, h: 40 });
    // the far bank and the landmark
    s += haze(232, { time: 'day', h: 60 });
    s += treeLine(252, { time: 'day', seed: 21, height: 0.8 });
    s += lawn(246, { time: 'day', h: 262, tufts: 0, flowers: 0, wave: 2 });
    s += tajMahal(420, 250, 0.4, { time: 'day' });
    // the river and boats
    s += riverBand(294, { width: 80, time: 'day', seed: 7 });
    BOATS.forEach((b, i) => {
      if (i < 2 || c.on('boats')) s += riverBoat(b.x, BOAT_Y, BOAT_S, { color: b.color, canopy: b.canopy, flip: i === 1, oar: i !== 1, lantern: i === 1 ? '#FF7F9E' : false });
    });
    if (c.on('goldie')) s += goldie(286, 290, { s: 0.5, pose: 'jump', mood: 'joy', flip: true });
    // kites (and Kumo sailing between them)
    s += patang(106, 152, 0.84, { color: T.brights[0], accent: '#FFFFFF', pattern: c.pick('kite', 'half', 'band'), tail: T.marigoldYellow, line: [-10, 300], rot: -12 });
    s += patang(612, 74, 0.7, { color: T.brights[3], accent: T.marigoldYellow, pattern: 'dot', tail: '#FF9EC4', rot: 8 });
    s += path('M730 178Q770 214 812 236', 'none', { ...stroke('#FFFFFF', 1.8), opacity: 0.9 });
    s += patang(730, 166, c.pick('big-kite', 0.62, 0.9), { color: T.brights[4], accent: '#FFFFFF', pattern: 'eye', tail: '#7FC8FF', rot: 10 });
    s += kumo(270, 118, { s: 0.42, pose: 'fly', flip: c.pick('kumo', false, true), mood: 'joy' });
    // marigold swags along the top
    s += garlandSwag(-12, 4, 400, 4, 42, { count: 18, s: 1.2 }) + garlandSwag(400, 4, 812, 4, 42, { count: 18, s: 1.2 });
    s += marigoldStrand(400, 4, 4, { r: 8 });
    // near terrace
    s += walkway(
      [
        [-10, 356],
        [810, 356],
        [810, 610],
        [-10, 610],
      ],
      { time: 'day', joints: 6, color: '#FCEBDD' },
    );
    s += balustrade(-10, 810, RAIL_Y, POSTS);
    for (let i = 0; i < POSTS.length - 1; i++) {
      const pink = i === 3 && c.on('swag');
      s += garlandSwag(POSTS[i] + 9, RAIL_Y + 4, POSTS[i + 1] - 9, RAIL_Y + 4, 20, {
        count: 9,
        s: 1.15,
        colors: pink ? ['#FF9EC4', '#FFFFFF'] : [T.marigold, T.marigoldYellow],
      });
    }
    // the pavilion with its garland, and the parakeet on one of its little domes
    s += pavilion(PAV.x, PAV.base, PAV.s, { garland: T.marigold });
    const [px, py] = PERCH[c.pick('parakeet', 0, 1)];
    s += parakeet(px, py, 0.6, { flip: c.on('parakeet') });
    s += clayCup(26, 468, 0.8) + clayCup(46, 474, 0.8, { drink: '#FFB3C8' });
    // floor petal pattern, a rug and baskets
    s += rug(616, 574, 190, 44, { color: '#FF9EC4', border: '#FFD45C', accent: '#FFFFFF', pattern: 'diamonds', tassels: true });
    s += marigoldBasket(540, 452, 0.62) + mangoBasket(672, 452, 0.6);
    [
      [330, 404, '#FFA94D'],
      [588, 396, '#FFD45C'],
      [262, 380, '#FF9EC4'],
      [762, 410, '#FFA94D'],
      [404, 590, '#FFD45C'],
    ].forEach(([fx, fy, fc]) => (s += marigold(fx as number, fy as number, 6, fc as string)));
    s += petalRangoli(462, 512, 92, { shape: c.pick('rangoli', 'flower', 'star'), petals: 8 });
    // friends
    s += suki(66, 590, { s: 0.74, pose: 'hold', mood: 'joy', holding: marigoldBasket(0, -30, 0.8) });
    s += mira(222, 590, { s: 0.9, pose: 'dance', mood: 'joy', fan: c.pick('fan', '#9EDCB8', '#C9B3FF'), garland: T.marigold });
    s += cushion(598, 590, 1, { color: '#A98BFF', trim: '#FFD45C' });
    s += dumpling(598, 580, { s: 0.7, pose: 'sit', mood: 'happy', look: 1, holding: sweetsPlate(0, -38, 0.7, { count: 4 }) });
    // Ren's kite string runs from his reel up to the purple kite
    s += path(`M612 82Q${n((612 + REEL[0]) / 2 + 24)} ${n((82 + REEL[1]) / 2)} ${REEL[0]} ${REEL[1]}`, 'none', { ...stroke('#FFFFFF', 1.8), opacity: 0.9 });
    s += ren(REN.x, REN.y, { s: REN.s, pose: 'hold', mood: 'joy', look: -1, holding: kiteReel(0, -50, 0.9) });
    return s;
  },
  sticker: {
    id: 'st-tm-2',
    name: 'Sky Dancer Kite',
    draw: () => defs(tajDefs()) + patang(100, 92, 1.45, { color: T.brights[0], accent: '#FFFFFF', pattern: 'half', tail: T.marigoldYellow, rot: -8 }),
  },
};
