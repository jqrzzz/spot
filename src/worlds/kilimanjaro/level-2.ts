/**
 * Level 2 — Misty Monkey Forest.
 * Late afternoon in the cloud forest on the mountain's slopes. Soft mist drifts between the
 * mossy trees, a waterfall tumbles into a clear pool and the snowy top glows pink through a gap
 * in the leaves. A troop of colobus monkeys sits along a branch, Kibo swings from another, and
 * down at the little camp the tents are glowing. Jabari warms his paws by the fire while Kiko
 * keeps watch from a mossy rock.
 * Practises counting, colours, nature, left and right, size, patterns, shapes and memory.
 */
import type { Level, Point } from '../../core/types.ts';
import { defs, ellipse, n, path, stroke } from '../../art/kit.ts';
import { butterflies, jabari, kiko } from '../savanna-safari/characters.ts';
import { chameleon, colobusPoint, colobusSit, kibo, turaco } from './characters.ts';
import {
  KI,
  SV,
  branchSeat,
  campfire,
  canopyWall,
  domeTent,
  fern,
  forestTree,
  impatiens,
  kettle,
  kiliDefs,
  kiliMountain,
  kiliSheet,
  kiliSky,
  lantern,
  liana,
  mist,
  moon,
  mossBlob,
  mossRock,
  mushroom,
  savannaGround,
  steppingStones,
  stream,
  waterfall,
  wisp,
} from './props.ts';

/* ------------------------------------------------------------------ layout */

const FLOOR = 336;
/** The waterfall: centre x, top y, width, height. */
const FALL: [number, number, number, number] = [464, 196, 50, 140];
/** The big left tree (trunk foot, scale, branch length) that Kibo swings from. */
const LTREE: [number, number, number, number] = [86, 476, 1.0, 252];
/** The right tree (flipped) whose branch holds the troop. */
const RTREE: [number, number, number, number] = [738, 452, 0.78, 250];
/** Troop seats along the right branch (t along the branch, scale, mood, baby); the fourth only in the changed picture. */
const TROOP: Array<[number, number, 'happy' | 'joy' | 'sleepy', boolean]> = [
  [0.18, 0.62, 'happy', false],
  [0.42, 0.66, 'joy', false],
  [0.88, 0.62, 'sleepy', false],
  [0.65, 0.46, 'joy', true],
];
const troopSeat = (t: number): [number, number] => branchSeat(RTREE[0], RTREE[1], RTREE[2], RTREE[3], t, true);
const troopPts = (count: number): Point[] =>
  TROOP.slice(0, count).map(([t, k]) => {
    const [x, y] = troopSeat(t);
    const [px, py] = colobusPoint(x, y, k);
    return [n(px), n(py)] as Point;
  });
/** Kibo swings from the left branch at this point along it. */
const KIBO_T = 0.8;
const MOON: [number, number, number] = [676, 66, 26];

export const level2: Level = {
  id: 'ki-2',
  title: 'Misty Monkey Forest',
  findCount: 4,
  bigCount: 8,
  differences: [
    {
      id: 'monkeys',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 566, y: 236, w: 62, h: 122 },
      label: '3 monkeys and 4 monkeys',
      say: 'Three monkeys on the branch… and a baby makes four!',
      count: { a: troopPts(3), b: troopPts(4) },
    },
    {
      id: 'rainbow',
      kind: 'add',
      theme: 'weather',
      hit: { type: 'rect', x: 398, y: 262, w: 142, h: 76 },
      label: 'Rainbow or no rainbow?',
      say: 'The waterfall makes a little rainbow in the spray!',
    },
    {
      id: 'lantern',
      kind: 'remove',
      theme: 'memory',
      hit: { type: 'rect', x: 428, y: 476, w: 84, h: 104 },
      label: 'Lantern or no lantern?',
      say: 'A glowing lantern lights up the camp… and now it is gone!',
    },
    {
      id: 'chameleon',
      kind: 'color',
      theme: 'nature',
      hit: { type: 'rect', x: 134, y: 234, w: 122, h: 82 },
      label: 'Green or pink chameleon?',
      say: 'Chameleons can change colour. Green… and now pink!',
    },
    {
      id: 'tail',
      kind: 'position',
      theme: 'position',
      hit: { type: 'rect', x: 318, y: 304, w: 68, h: 204 },
      label: 'Tail up or tail down?',
      say: 'Kibo curls his long white tail up high… and lets it hang down!',
    },
    {
      id: 'turaco',
      kind: 'direction',
      theme: 'left-right',
      hit: { type: 'rect', x: 342, y: 104, w: 72, h: 132 },
      label: 'Facing left or facing right?',
      say: 'The turaco bird looks one way… and then the other way!',
    },
    {
      id: 'mushroom',
      kind: 'size',
      theme: 'size',
      hit: { type: 'rect', x: 188, y: 510, w: 86, h: 75 },
      label: 'Big or small mushroom?',
      say: 'A tiny mushroom… and a great big mushroom!',
    },
    {
      id: 'tent',
      kind: 'pattern',
      theme: 'patterns',
      hit: { type: 'rect', x: 514, y: 374, w: 114, h: 64 },
      label: 'Spots or no spots?',
      say: 'The little tent is plain… and now it has polka dots!',
    },
    {
      id: 'moon',
      kind: 'shape',
      theme: 'shapes',
      hit: { type: 'circle', cx: MOON[0], cy: MOON[1], r: 40 },
      label: 'Round moon or thin moon?',
      say: 'Look up! A round moon… and a thin crescent moon!',
    },
  ],
  draw(c) {
    let s = defs(kiliDefs());

    /* sunset sky, the moon and the glowing peak far away */
    s += kiliSky('sunset');
    s += moon(MOON[0], MOON[1], MOON[2], { full: !c.on('moon'), mood: false });
    s += kiliMountain(430, 250, 400, 170, { time: 'sunset', glow: true, mawenzi: false, forest: false, seed: 8 });
    s += wisp(300, 150, 160, { opacity: 0.8 }) + wisp(560, 120, 120, { opacity: 0.7 });

    /* misty layers of faraway treetops */
    s += canopyWall(250, FLOOR + 20, { color: '#D8C7D6', seed: 3, r: 30 });
    s += mist(258, 50, { opacity: 0.8 });
    s += canopyWall(292, FLOOR + 30, { color: '#BFCFB4', seed: 9, r: 36 });
    s += mist(300, 40, { opacity: 0.7 });
    s += wisp(560, 262, 220, { opacity: 0.85 }) + wisp(140, 232, 200, { opacity: 0.7 });

    /* the forest floor */
    s += savannaGround(FLOOR, { seed: 5, wave: 6, fill: 'url(#kiForestFloorDusk)', line: '#A5BE86', marks: 20 });

    /* the waterfall, its pool and the stream */
    s += waterfall(FALL[0], FALL[1], FALL[2], FALL[3], { rainbow: c.on('rainbow') });
    s += stream(
      [
        [FALL[0], FALL[1] + FALL[3] + 18],
        [FALL[0] - 20, 410],
        [FALL[0] - 70, 480],
        [FALL[0] - 60, 540],
        [FALL[0] - 100, 612],
      ],
      44,
      110,
    );
    s += steppingStones([
      [FALL[0] - 96, 470],
      [FALL[0] - 66, 482],
      [FALL[0] - 36, 494],
    ]);

    /* the right tree with the troop on its branch */
    s += forestTree(RTREE[0], RTREE[1], RTREE[2], { branch: RTREE[3], flip: true, beards: 4, flowers: KI.pink });
    for (const [t, k, mood, baby] of TROOP.slice(0, c.pick('monkeys', 3, 4))) {
      const [x, y] = troopSeat(t);
      s += colobusSit(x, y, k, { mood, baby, flip: t > 0.5, tail: baby ? 'curl' : 'down' });
    }

    /* the camp */
    s += domeTent(572, 450, 0.76, { color: KI.mint, trim: KI.lemon, dots: c.on('tent') ? '#FFFFFF' : false });
    s += domeTent(700, 474, 0.84, { color: KI.coral, trim: KI.lemon, door: 'lit' });
    s += campfire(606, 566, 0.7, { lit: true }) + kettle(650, 572, 0.8, KI.sky);

    /* the left tree with Kibo swinging from its branch */
    s += forestTree(LTREE[0], LTREE[1], LTREE[2], { branch: LTREE[3], beards: 5 });
    s += chameleon(...branchSeat(LTREE[0], LTREE[1], LTREE[2], LTREE[3], 0.36), 0.9, { color: c.pick('chameleon', '#8ED67C', '#FF9FC8') });
    const [kx, ky] = branchSeat(LTREE[0], LTREE[1], LTREE[2], LTREE[3], KIBO_T);
    s += ellipse(kx, LTREE[1] + 14, 44, 9, '#6E5A8E', { opacity: 0.16 });
    s += kibo(kx, ky + 4, { s: 0.8, pose: 'hang', mood: 'joy', flip: true, tail: c.pick('tail', 'up', 'down') });
    s += liana(36, 252, 170, { seed: 3 }) + liana(196, 262, 64, { sway: 10, seed: 5 });

    /* the turaco on the cliff top */
    s += turaco(378, 182, 0.9, { flip: c.on('turaco') });

    /* plants, mushrooms and friends on the forest floor */
    s += fern(520, 596, 0.9) + fern(770, 590, 0.8, { flip: true }) + fern(300, 604, 0.7, { flip: true }) + fern(250, 470, 0.55);
    s += impatiens(470, 600, 0.9, { color: KI.pink }) + impatiens(740, 560, 0.7, { color: KI.coral });
    s += mossRock(150, 598, 120, 60, {});
    s += kiko(150, 556, { s: 0.68, pose: 'lookout', mood: 'happy' });
    s += mushroom(232, 576, c.pick('mushroom', 1.0, 1.9), '#FF9F9A');
    s += mushroom(712, 586, 0.8, '#FFD27A') + mushroom(736, 592, 0.6, '#FF9F9A');
    /* a lantern glowing on a flat stone by the stream */
    s += mossRock(474, 566, 64, 22, { moss: false });
    if (!c.on('lantern')) s += lantern(474, 548 - 66 * 0.86, 0.86, { lit: true, color: KI.marigold });
    s += jabari(530, 598, { s: 0.68, pose: 'sit', mood: 'joy', scarf: KI.sky });
    s += butterflies(6, 2, { x: 260, y: 380, w: 100, h: 40 }, { s: 0.5, colors: [SV.marigold, KI.pink] });
    return s;
  },
  sticker: {
    id: 'st-ki-2',
    name: 'Treetop Swing Kibo',
    draw: () =>
      kiliSheet() +
      path('M14 34Q100 22 186 30', 'none', stroke(KI.barkLine, 18)) +
      path('M14 34Q100 22 186 30', 'none', stroke(KI.bark, 11)) +
      mossBlob(40, 26, 14, 7, 3) +
      mossBlob(164, 24, 12, 6, 5) +
      kibo(100, 30, { s: 0.74, pose: 'hang', mood: 'joy', tail: 'up' }),
  },
};
