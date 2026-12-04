/**
 * Level 3 — The Twinkling Tower (finale).
 * A warm summer night on the terrace across from the tower. The tower glows gold and twinkles
 * all over, fireworks pop in the sky and a little crescent moon smiles down. Coco paints the
 * tower at her easel in her smock, Waddles gasps at the fireworks, Tock waves from beside the café
 * tables under the string lights, and Ember loops over the rooftops.
 * Practises counting, colours, shapes, matching, patterns, feelings, size, left & right and memory.
 */
import type { Level, Point } from '../../core/types.ts';
import { defs, sparkle, star, stroke } from '../../art/kit.ts';
import { ember, tock, waddles } from '../castle-town/characters.ts';
import { cafeChair, cafeTable, cake } from '../castle-town/props.ts';
import { coco } from './characters.ts';
import { E, easel, eiffelDefs, eiffelTower, firework, lampPost, moon, parapet, parisHouse, parisSky, rooftops, stringLights } from './props.ts';

/* ------------------------------------------------------------------ layout */

/** The terrace edge (parapet top) and the tower beyond it (x, base, scale). */
const TERRACE = 392;
const TOWER: [number, number, number] = [336, 398, 0.64];
/** Firework bursts over the right of the sky, spread evenly for the count shown. */
const BURST_COLS = ['#FF8FB1', '#8FE3C9', '#FFD66B', '#C9A8FF'];
const burstPts = (k: number): Point[] => Array.from({ length: k }, (_, i) => [506 + (228 * i) / Math.max(1, k - 1), i % 2 ? 132 : 70] as Point);
const MOON: [number, number, number] = [72, 70, 30];
/** Ember loops over the rooftops (body centre, scale). */
const EMBER: [number, number, number] = [194, 196, 0.6];
/** The lamp post on the left (x, base, height to the lamp). */
const LAMP: [number, number, number] = [72, 548, 196];
/** Coco's easel (x, base, scale). */
const EASEL: [number, number, number] = [134, 570, 1];
/** Characters (ground point, scale). */
const COCO: [number, number, number] = [240, 588, 1];
const WADDLES: [number, number, number] = [358, 592, 0.9];
const TOCK: [number, number, number] = [478, 590, 0.72];
/** Café tables (x, base, scale): A carries the cake, B stands under the awning. */
const TABLE_A: [number, number, number] = [570, 562, 0.9];
const TABLE_B: [number, number, number] = [710, 558, 0.96];
/** The café house (x, base, scale). */
const CAFE: [number, number, number] = [702, 446, 0.8];

/** Little "wow!" stars popping around a surprised face. */
const wowStars = (x: number, y: number): string => star(x - 36, y + 2, 12, '#FFE27A', stroke('#E2A23A', 2.2)) + star(x + 32, y - 10, 12, '#FFE27A', stroke('#E2A23A', 2.2)) + star(x - 4, y - 34, 10, '#FFF3B0', stroke('#E2A23A', 2));

/* ------------------------------------------------------------------ level */

export const level3: Level = {
  id: 'et-3',
  title: 'The Twinkling Tower',
  findCount: 5,
  bigCount: 11,
  differences: [
    {
      id: 'fireworks',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 460, y: 24, w: 318, h: 148 },
      label: '3 fireworks and 4 fireworks',
      say: 'Pop, pop, pop! Three fireworks… and four!',
      count: { a: burstPts(3), b: burstPts(4) },
    },
    {
      id: 'awning',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'rect', x: 618, y: 370, w: 166, h: 56 },
      label: 'Pink or mint awning?',
      say: 'The café awning is pink… and minty green!',
    },
    {
      id: 'painting',
      kind: 'shape',
      theme: 'matching',
      hit: { type: 'rect', x: 88, y: 428, w: 92, h: 90 },
      label: 'Tower or heart painting?',
      say: 'Coco paints the tower… and a big heart!',
    },
    {
      id: 'moon',
      kind: 'shape',
      theme: 'nature',
      hit: { type: 'rect', x: 30, y: 28, w: 84, h: 84 },
      label: 'Round moon or crescent?',
      say: 'A round full moon… and a thin crescent moon!',
    },
    {
      id: 'cloth',
      kind: 'pattern',
      theme: 'patterns',
      hit: { type: 'rect', x: 650, y: 478, w: 122, h: 58 },
      label: 'Checks or dots?',
      say: 'A checked tablecloth… and a spotty one!',
    },
    // replay extras
    {
      id: 'waddles',
      kind: 'expression',
      theme: 'emotions',
      hit: { type: 'rect', x: 304, y: 400, w: 98, h: 112 },
      label: 'Happy or surprised?',
      say: 'Waddles is happy… and Waddles says wow!',
    },
    {
      id: 'cake',
      kind: 'size',
      theme: 'size',
      hit: { type: 'rect', x: 546, y: 400, w: 58, h: 96 },
      label: 'Tall cake or short cake?',
      say: 'A tall cake with three layers… and a short little cake!',
    },
    {
      id: 'lamp',
      kind: 'add',
      theme: 'memory',
      hit: { type: 'rect', x: 16, y: 286, w: 112, h: 92 },
      label: 'Lamp on or lamp off?',
      say: 'The lamp is glowing… and switched off!',
    },
    {
      id: 'ember',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'rect', x: 134, y: 146, w: 122, h: 108 },
      label: 'Mint or pink Ember?',
      say: 'Ember is minty green… and pink!',
    },
    {
      id: 'tock',
      kind: 'direction',
      theme: 'left-right',
      hit: { type: 'rect', x: 412, y: 470, w: 122, h: 115 },
      label: 'Tock looks left or right?',
      say: 'Tock looks this way… and that way!',
    },
    {
      id: 'smock',
      kind: 'remove',
      theme: 'memory',
      hit: { type: 'rect', x: 204, y: 504, w: 74, h: 81 },
      label: 'Smock or no smock?',
      say: 'Coco wears her painting smock… and now she does not!',
    },
  ],
  draw(c) {
    let s = defs(eiffelDefs());

    /* night sky, moon and fireworks */
    s += parisSky('night', { seed: 12, stars: 40 });
    s += moon(MOON[0], MOON[1], MOON[2], {
      phase: c.pick('moon', 'crescent', 'full'),
      mood: 'happy',
    });
    burstPts(c.pick('fireworks', 3, 4)).forEach(
      ([x, y], i) =>
        (s += firework(x, y, i % 2 ? 31 : 36, BURST_COLS[i], {
          rays: 12,
          inner: '#FFFFFF',
        })),
    );

    /* Ember loops over the rooftops */
    s += ember(EMBER[0], EMBER[1], {
      s: EMBER[2],
      pose: 'fly',
      mood: 'joy',
      color: c.pick('ember', '#9FE3C2', '#FFB3D1'),
      breath: 'sparkles',
    });

    /* the city and the twinkling tower beyond the terrace */
    s += rooftops(TERRACE + 6, { mode: 'night', seed: 5, height: 58 });
    s += eiffelTower(TOWER[0], TOWER[1], TOWER[2], {
      lit: true,
      twinkles: 18,
      seed: 4,
    });
    s += parapet(TERRACE, { mode: 'night', seed: 8 });

    /* the café across the terrace */
    s += parisHouse(CAFE[0], CAFE[1], CAFE[2], {
      w: 190,
      floors: 2,
      cols: 3,
      lit: true,
      mode: 'night',
      ground: 'cafe',
      awning: c.pick('awning', ['#FF9DBB', '#FFFFFF'], ['#7FD8B0', '#FFFFFF']) as [string, string],
      flowers: ['#FF9DBB', '#FFE27A', '#FFFFFF'],
    });

    /* string lights from the lamp to the café */
    s += lampPost(LAMP[0], LAMP[1], LAMP[2], {
      lit: c.pick('lamp', true, false),
      globes: 3,
    });
    s += stringLights(LAMP[0] + 4, LAMP[1] - LAMP[2] + 4, CAFE[0] - 76, CAFE[1] - 104, 30, 14, { colors: ['#FFE27A', '#FF9DBB', '#9FE3C2', '#C9A8FF'], lit: true, r: 5 });

    /* Coco at her easel */
    s += easel(EASEL[0], EASEL[1], EASEL[2], {
      picture: c.pick('painting', 'tower', 'heart'),
      bg: c.pick('painting', '#C9D4FF', '#FFE6EE'),
      pot: E.paints[1],
    });
    s += coco(COCO[0], COCO[1], {
      s: COCO[2],
      pose: 'paint',
      flip: true,
      mood: 'joy',
      smock: c.on('smock') ? false : '#CFE6FF',
      poms: '#FFB3D1',
      bow: '#FFD66B',
      brush: E.paints[0],
    });

    /* friends on the terrace */
    s += waddles(WADDLES[0], WADDLES[1], {
      s: WADDLES[2],
      pose: 'cheer',
      mood: c.pick('waddles', 'joy', 'surprised'),
      cape: '#9FB8FF',
      tabard: '#FFB3CC',
      carry: 'none',
      shield: false,
    });
    if (c.on('waddles')) s += wowStars(WADDLES[0], WADDLES[1] - 170 * WADDLES[2]);
    s += cafeChair(TABLE_A[0] - 70, TABLE_A[1] + 4, 0.8, {
      cushion: '#FFB3CC',
    });
    s += tock(TOCK[0], TOCK[1], {
      s: TOCK[2],
      pose: 'wave',
      mood: 'joy',
      goggles: 'up',
      bowtie: E.brights[0],
      vest: '#B9A2FF',
      flip: c.on('tock'),
    });

    /* café tables */
    s += cafeTable(TABLE_A[0], TABLE_A[1], TABLE_A[2], {
      cloth: '#FFFFFF',
      pattern: 'plain',
      cups: 2,
      cake: false,
    });
    s += cake(TABLE_A[0] + 2, TABLE_A[1] - 70 * TABLE_A[2] + 2, 1.2, {
      layers: c.pick('cake', 3, 1),
      stand: true,
      icing: '#FFB3CC',
    });
    s += cafeChair(TABLE_B[0] + 66, TABLE_B[1] + 8, 0.8, {
      cushion: '#9FE3C2',
      flip: true,
    });
    s += cafeTable(TABLE_B[0], TABLE_B[1], TABLE_B[2], {
      cloth: '#FFFFFF',
      clothB: '#FF9DBB',
      pattern: c.pick('cloth', 'check', 'dots'),
      cups: 2,
      cake: false,
      vase: '#FFE27A',
    });

    s += sparkle(420, 250, 7, '#FFF3B0') + sparkle(250, 330, 6, '#FFF3B0') + sparkle(452, 340, 5);
    return s;
  },
  sticker: {
    id: 'st-et-3',
    name: 'Twinkly Tower',
    draw: () =>
      defs(eiffelDefs()) +
      firework(48, 52, 24, '#FF8FB1', { rays: 10, inner: '#FFFFFF' }) +
      firework(160, 64, 20, '#8FE3C9', { rays: 10, inner: '#FFFFFF' }) +
      eiffelTower(100, 188, 0.34, { lit: true, twinkles: 10, seed: 3 }) +
      sparkle(36, 150, 8, '#FFF3B0') +
      sparkle(170, 150, 7, '#FFF3B0'),
  },
};
