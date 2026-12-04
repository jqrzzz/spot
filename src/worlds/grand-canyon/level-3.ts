/**
 * Level 3 — Turquoise Falls Fiesta (the finale).
 * Golden evening deep in a red side canyon, where a big blue-green waterfall tumbles into a
 * string of turquoise pools. Bunting and glowing paper lanterns hang between the cliffs, Juno and
 * Dusty bob about on swim rings, Ringo cheers with a slice of melon, Sage waves from the bank,
 * Hoot joins the party and Bramble guards a picnic with a candle-lit cake under the cottonwoods.
 * Practises colours, counting, shapes, seasons, memory, position, left & right, patterns,
 * feelings and size.
 */
import type { Level, Point } from '../../core/types.ts';
import { defs, sparkle } from '../../art/kit.ts';
import { bramble, dusty, hoot, juno, sage } from '../sunset-canyon/characters.ts';
import { frog, ringo, trout } from './characters.ts';
import {
  G,
  S,
  balloon,
  bigFall,
  boulder,
  cake,
  cascade,
  cottonwood,
  cupcake,
  fern,
  garland,
  garlandPoint,
  grandDefs,
  grandSky,
  grassTuft,
  innerTube,
  lemonade,
  melonSlice,
  moon,
  paperLantern,
  picnicBlanket,
  pool,
  rimGround,
  sandwich,
  strataWall,
  streakCloud,
  terraces,
} from './props.ts';

/* ------------------------------------------------------------------ layout */

const BANK = 528;
const RED = ['#F7C3A8', '#F2A28E', '#EC8C80', '#E7797A', '#DE6F7C', '#D86A80'];
const RED_BACK = ['#F6C9B4', '#F1B09E', '#EB9C92', '#E58D8F', '#DE8590'];

const LEFT_WALL: ReadonlyArray<readonly [number, number]> = [
  [-10, 30],
  [120, 44],
  [200, 96],
  [236, 190],
  [246, 290],
  [226, 380],
  [170, 460],
  [-10, 480],
];
const RIGHT_WALL: ReadonlyArray<readonly [number, number]> = [
  [810, 24],
  [690, 36],
  [606, 92],
  [566, 190],
  [556, 290],
  [580, 380],
  [640, 450],
  [810, 470],
];
const BACK_WALL: ReadonlyArray<readonly [number, number]> = [
  [180, 162],
  [280, 150],
  [350, 158],
  [460, 146],
  [540, 156],
  [620, 166],
  [620, 400],
  [180, 400],
];

/** Lantern cord between the cliffs. */
const CORD: [number, number, number, number, number] = [30, 112, 772, 104, 46];
const LANTERN_T = [0.16, 0.34, 0.66, 0.84];
const BUNTING: [number, number, number, number, number] = [196, 104, 604, 100, 20];

/** Melon slices on the picnic blanket (the fourth only in the changed picture). */
const MELONS: Point[] = [
  [574, 554],
  [612, 562],
  [650, 568],
];
const MELON_EXTRA: Point = [688, 572];
const melonPts = (list: Point[]): Point[] => list.map(([x, y]) => [x, y - 12] as Point);

const MOON: [number, number, number] = [400, 64, 36];
const SMALL_FALL: [number, number, number, number] = [204, 260, 22, 110];
const JUNO_TUBE: [number, number, number] = [340, 486, 0.82];
const DUSTY_TUBE: [number, number, number] = [470, 478, 0.74];
const RINGO: [number, number, number] = [112, 590, 1.44];
const HOOT_A: Point = [598, 452];
const HOOT_B: Point = [570, 506];
const FROG: [number, number, number] = [284, 410, 1.5];
const BALLOON: [number, number] = [556, 196];
const TROUT: [number, number, number] = [496, 330, 0.84];

/* ------------------------------------------------------------------ level */

export const level3: Level = {
  id: 'gc-3',
  title: 'Turquoise Falls Fiesta',
  findCount: 5,
  bigCount: 11,
  differences: [
    {
      id: 'falls',
      kind: 'add',
      theme: 'nature',
      hit: { type: 'rect', x: 176, y: 246, w: 56, h: 136 },
      label: 'Little waterfall or none?',
      say: 'A little waterfall spills down the cliff!',
    },
    {
      id: 'tube',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'rect', x: 272, y: 452, w: 136, h: 70 },
      label: 'Pink or yellow swim ring?',
      say: "Juno's swim ring is pink… and sunny yellow!",
    },
    {
      id: 'melons',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 546, y: 518, w: 172, h: 62 },
      label: '3 melons and 4 melons',
      say: 'Three slices of melon… and four slices!',
      count: { a: melonPts(MELONS), b: melonPts([...MELONS, MELON_EXTRA]) },
    },
    {
      id: 'moon',
      kind: 'shape',
      theme: 'shapes',
      hit: { type: 'circle', cx: MOON[0], cy: MOON[1] + 2, r: 50 },
      label: 'Round moon or crescent?',
      say: 'A round full moon… and a thin crescent moon!',
    },
    {
      id: 'tree',
      kind: 'color',
      theme: 'seasons',
      hit: { type: 'rect', x: 618, y: 238, w: 167, h: 132 },
      label: 'Green or golden leaves?',
      say: 'Summer green leaves… and golden autumn leaves!',
    },
    {
      id: 'trout',
      kind: 'remove',
      theme: 'memory',
      hit: { type: 'rect', x: TROUT[0] - 50, y: 284, w: 100, h: 88 },
      label: 'Leaping fish or no fish?',
      say: 'A trout leaps out of the pool… and now it is gone!',
    },
    {
      id: 'hoot',
      kind: 'position',
      theme: 'position',
      hit: { type: 'rect', x: 530, y: 382, w: 112, h: 126 },
      label: 'On the rock or on the sand?',
      say: 'Hoot sits up on the rock… and down on the sand!',
    },
    {
      id: 'frog',
      kind: 'direction',
      theme: 'left-right',
      hit: { type: 'circle', cx: FROG[0], cy: FROG[1] - 26, r: 40 },
      label: 'Facing left or right?',
      say: 'The little frog looks this way… and that way!',
    },
    {
      id: 'stripes',
      kind: 'pattern',
      theme: 'patterns',
      hit: { type: 'rect', x: 424, y: 466, w: 92, h: 58 },
      label: 'Stripy or plain ring?',
      say: "Dusty's ring has white stripes… and no stripes!",
    },
    {
      id: 'ringo',
      kind: 'expression',
      theme: 'emotions',
      hit: { type: 'circle', cx: RINGO[0], cy: RINGO[1] - 162, r: 56 },
      label: 'Calm or surprised Ringo?',
      say: 'Ringo smiles calmly… and then he says oh!',
    },
    // replay extra
    {
      id: 'balloon',
      kind: 'size',
      theme: 'size',
      hit: { type: 'rect', x: BALLOON[0] - 34, y: BALLOON[1] - 40, w: 68, h: 116 },
      label: 'Big or small balloon?',
      say: 'A small balloon… and a big balloon!',
    },
  ],
  draw(c) {
    let s = defs(grandDefs());

    /* ---------------- golden evening sky and moon */
    s += grandSky('sunset', { glow: [400, 130, 240] });
    s += moon(MOON[0], MOON[1], MOON[2], { full: !c.on('moon'), mood: 'calm' });
    s += streakCloud(300, 40, 130, { color: '#FFE6EC', opacity: 0.85 }) + streakCloud(530, 30, 110, { color: '#FFE6EC', opacity: 0.8 });
    s += sparkle(250, 30, 5, '#FFF4C2') + sparkle(560, 70, 4, '#FFF4C2');

    /* ---------------- the side canyon: back wall, big falls, cliffs */
    s += strataWall(BACK_WALL, { top: 146, bottom: 400, time: 'sunset', colors: RED_BACK, outline: 3.5, seed: 3, streaks: 8 });
    s += bigFall(400, 156, 352, 92, { seed: 4 });
    s += strataWall(LEFT_WALL, { top: 30, bottom: 480, time: 'sunset', colors: RED, seed: 6, streaks: 10 });
    s += strataWall(RIGHT_WALL, { top: 24, bottom: 470, time: 'sunset', colors: RED, seed: 7, streaks: 10 });
    // little waterfall from a crack in the left cliff
    if (c.on('falls')) s += cascade(SMALL_FALL[0], SMALL_FALL[1], SMALL_FALL[2], SMALL_FALL[3]) + `<ellipse cx="${SMALL_FALL[0]}" cy="${SMALL_FALL[1] + SMALL_FALL[3] + 4}" rx="20" ry="6" fill="#FFFFFF" opacity="0.8"/>`;
    // ferns dripping from the walls
    s += fern(236, 200, 0.7, { hang: true }) + fern(566, 210, 0.7, { hang: true, flip: true }) + fern(190, 118, 0.6, { hang: true }) + fern(610, 120, 0.6, { hang: true, flip: true });

    /* ---------------- pools and travertine terraces */
    s += pool(400, 368, 168, 30, { ripples: 2 });
    s += terraces(400, 410, 330, { steps: 2, drop: 34, falls: 3, seed: 5 });
        s += frog(FROG[0], FROG[1], FROG[2], { flip: c.on('frog'), mood: 'joy', color: '#B9E3A4' });

    /* ---------------- cottonwoods and the picnic bank (right) */
    s += cottonwood(40, 500, 250, { seed: 4 });
        s += cottonwood(704, 432, 180, { seed: 7, color: c.pick('tree', G.leaf, '#FFD36B') });

    /* ---------------- party decorations across the canyon */
    s += garland(BUNTING[0], BUNTING[1], BUNTING[2], BUNTING[3], BUNTING[4], [G.brights[0], G.brights[1], G.brights[2], G.brights[3], G.brights[4], G.brights[5], G.brights[0], G.brights[1], G.brights[2], G.brights[3]], 20);
    s += `<path d="M${CORD[0]} ${CORD[1]}Q${(CORD[0] + CORD[2]) / 2} ${(CORD[1] + CORD[3]) / 2 + CORD[4] * 2} ${CORD[2]} ${CORD[3]}" fill="none" stroke="#8E6A7E" stroke-width="2.6"/>`;
    LANTERN_T.forEach((t, i) => {
      const [lx, ly] = garlandPoint(CORD[0], CORD[1], CORD[2], CORD[3], CORD[4], t);
      s += paperLantern(lx, ly + 18, 0.8, G.brights[(i * 2 + 1) % 6], { lit: true, string: 22 });
    });
    s += balloon(BALLOON[0], BALLOON[1], c.pick('balloon', 0.8, 1.25), G.brights[3], { len: c.pick('balloon', 90, 58), dx: 6 });
    s += balloon(276, 250, 0.8, G.brights[1], { len: 100, dx: -6 }) + balloon(306, 236, 0.74, G.brights[4], { len: 110, dx: -20 });

    /* ---------------- the swimming pool with the swim rings */
    s += pool(380, 500, 230, 36, { ripples: 3 });
    if (!c.on('trout')) s += trout(TROUT[0], TROUT[1], TROUT[2], { rot: -20, splash: true });
    const junoRider = juno(0, 10, { s: 0.72, pose: 'cheer', mood: 'joy', shadow: false, flower: G.brights[0] });
    s += innerTube(JUNO_TUBE[0], JUNO_TUBE[1], JUNO_TUBE[2], { color: c.pick('tube', '#FF8FB0', '#FFD45C'), rider: junoRider });
    const dustyRider = dusty(0, 12, { s: 0.86, pose: 'wave', mood: 'joy', shadow: false, hat: '#FFB3C7', hatStyle: 'sun', hatBand: G.brights[2] });
    s += innerTube(DUSTY_TUBE[0], DUSTY_TUBE[1], DUSTY_TUBE[2], { color: '#7FC8FF', stripe: c.on('stripes') ? false : '#FFFFFF', rider: dustyRider, flip: true });

    /* ---------------- the bank: picnic, cake and friends */
    s += rimGround(BANK, { time: 'sunset', seed: 11, wave: 4, stones: 6, needles: 6 });
    s += boulder(602, 478, 74, 40, { color: '#F7D2BC', flower: false });
    s += hoot(...(c.on('hoot') ? HOOT_B : HOOT_A), { s: 0.5, pose: 'cheer', mood: 'joy', shadow: c.on('hoot') });
    s += bramble(706, 548, { s: 0.7, pose: 'cheer', mood: 'joy', hat: '#FFD36B', hatStyle: 'sun', hatBand: G.brights[0], bandana: G.brights[2] });
    s += picnicBlanket(640, 566, 250, 66, { color: G.brights[0], checks: 8 });
    s += cake(738, 560, 0.62, { candles: 3, color: '#FFC6DA' });
    for (const [mx, my] of c.on('melons') ? [...MELONS, MELON_EXTRA] : MELONS) s += melonSlice(mx, my, 1.2);
    s += lemonade(774, 592, 0.66) + cupcake(560, 586, 0.8, G.brights[2]) + sandwich(596, 588, 0.7);

    s += sage(246, 598, { s: 0.6, pose: 'wave', mood: 'joy', bandana: G.brights[0] });
    // Ringo cheering on the sand with a slice of melon
    s += ringo(RINGO[0], RINGO[1], { s: RINGO[2], pose: 'cheer', item: 'melon', mood: c.pick('ringo', 'calm', 'surprised'), bandana: G.brights[3], bandanaDots: true, look: 0.4 });
    s += grassTuft(220, 590, 0.8) + grassTuft(420, 596, 0.7) + grassTuft(30, 594, 0.7);
    s += sparkle(330, 556, 6) + sparkle(470, 560, 5) + sparkle(150, 300, 5) + sparkle(650, 300, 5) + sparkle(400, 210, 6, '#FFFFFF');
    s += `<g opacity="0.9">${sparkle(36, 160, 5, S.flowers[1])}${sparkle(770, 190, 5, S.flowers[1])}</g>`;
    return s;
  },
  sticker: {
    id: 'st-gc-3',
    name: 'Fiesta Ringo',
    draw: () =>
      defs(grandDefs()) +
      pool(100, 178, 80, 14, { ripples: 1, glints: false }) +
      ringo(100, 176, { s: 0.86, pose: 'cheer', item: 'melon', mood: 'joy', bandana: G.brights[3], bandanaDots: true, shadow: false }) +
      paperLantern(30, 18, 0.62, G.brights[1], { lit: true }) +
      paperLantern(170, 26, 0.56, G.brights[2], { lit: true }) +
      sparkle(168, 120, 7, '#FFE38A'),
  },
};
