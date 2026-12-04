/**
 * Level 2 — Riverboat at Golden Hour.
 * Late afternoon on the river: the sky turns peach and pink behind a long stone bridge with
 * candelabra lamps, and the tower peeks over the rooftops. A glass-roofed riverboat glides past
 * with Tock waving from the back deck, ducklings paddle by the bridge piers, and on the quay Coco
 * holds her paint palette next to the green book stalls while Flora and Waddles watch the boat.
 * Practises colours, position, counting, shapes, left & right, memory and feelings.
 */
import type { Level, Point } from '../../core/types.ts';
import { defs, heart, sparkle, stroke } from '../../art/kit.ts';
import { ducklingLine, ducklingPoints, flora, swanGroup, tock, waddles } from '../castle-town/characters.ts';
import { coco, sparrow } from './characters.ts';
import { E, type Picture, archBridge, bookStall, eiffelDefs, eiffelTower, heartCloud, parapet, parisSky, river, riverboat, rooftops, sun, sunsetCloud } from './props.ts';

/* ------------------------------------------------------------------ layout */

/** Far rooftops, the bridge's water line and the near parapet's top. */
const ROOFS = 236;
const WATER = 300;
const PARAPET = 488;
/** The tower behind the bridge (x, base, scale). */
const TOWER: [number, number, number] = [180, 244, 0.44];
/** The sun sinking toward the rooftops: x, high y, low y, radius. */
const SUN: [number, number, number, number] = [610, 82, 176, 32];
/** The riverboat (water line x, y, scale). */
const BOAT: [number, number, number] = [440, 412, 0.72];
/** The duckling line in front of the bridge (leader at x, water line y). */
const DUCKS: [number, number, number] = [222, 362, 0.9];
const DUCK_OPTS = { s: DUCKS[2], gap: 44, swim: true };
/** Book stalls on the parapet (x, base, scale). */
const STALL_L: [number, number, number] = [86, PARAPET + 2, 0.92];
const STALL_R: [number, number, number] = [712, PARAPET + 2, 0.92];
/** Prints pinned inside the left stall's lid (two or three). */
const PRINTS_2: Picture[] = ['tower', 'flowers'];
const PRINTS_3: Picture[] = ['tower', 'boat', 'flowers'];
const printPts = (k: number): Point[] => {
  const [x, base, s] = STALL_L;
  return range3(k).map((i) => [x + ((k === 3 ? -46 + i * 34 : -40 + i * 48) + 14) * s, base - 81 * s] as Point);
};
const range3 = (k: number): number[] => Array.from({ length: k }, (_, i) => i);
/** Characters on the quay (ground point, scale). */
const COCO: [number, number, number] = [212, 594, 0.9];
const FLORA: [number, number, number] = [392, 594, 0.9];
const WADDLES: [number, number, number] = [556, 580, 0.7];

/** Three little hearts floating up from someone in love. */
const loveHearts = (x: number, y: number): string => heart(x - 36, y + 8, 13, '#FF7F9E', stroke('#C2506E', 2.4)) + heart(x - 2, y - 12, 16, '#FF9DB4', stroke('#C2506E', 2.6)) + heart(x + 30, y + 6, 12, '#FF7F9E', stroke('#C2506E', 2.2));

/* ------------------------------------------------------------------ level */

export const level2: Level = {
  id: 'et-2',
  title: 'Riverboat at Golden Hour',
  findCount: 4,
  bigCount: 8,
  differences: [
    {
      id: 'boat',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'rect', x: 270, y: 364, w: 348, h: 57 },
      label: 'Lilac boat or yellow boat?',
      say: 'The riverboat is lilac… and sunny yellow!',
    },
    {
      id: 'sun',
      kind: 'position',
      theme: 'position',
      hit: { type: 'rect', x: 550, y: 24, w: 120, h: 210 },
      label: 'Sun up high or down low?',
      say: 'The sun is up high… and sinking down low!',
    },
    {
      id: 'ducklings',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 64, y: 308, w: 186, h: 66 },
      label: '3 ducklings and 4 ducklings',
      say: 'Three little ducklings… and four!',
      count: {
        a: ducklingPoints(DUCKS[0], DUCKS[1], 3, DUCK_OPTS),
        b: ducklingPoints(DUCKS[0], DUCKS[1], 4, DUCK_OPTS),
      },
    },
    {
      id: 'cloud',
      kind: 'shape',
      theme: 'shapes',
      hit: { type: 'rect', x: 324, y: 32, w: 112, h: 88 },
      label: 'Round cloud or heart cloud?',
      say: 'A puffy round cloud… and a heart-shaped cloud!',
    },
    {
      id: 'stall',
      kind: 'add',
      theme: 'memory',
      hit: { type: 'rect', x: 640, y: 380, w: 144, h: 76 },
      label: 'Open or shut book stall?',
      say: 'The book stall is open… and shut tight!',
    },
    {
      id: 'waddles',
      kind: 'direction',
      theme: 'left-right',
      hit: { type: 'rect', x: 490, y: 432, w: 134, h: 153 },
      label: 'Waddles looks left or right?',
      say: 'Waddles looks this way… and that way!',
    },
    {
      id: 'hat',
      kind: 'remove',
      theme: 'memory',
      hit: { type: 'rect', x: 340, y: 454, w: 104, h: 68 },
      label: 'Hat or no hat?',
      say: 'Flora wears her sun hat… and now she does not!',
    },
    {
      id: 'coco',
      kind: 'expression',
      theme: 'emotions',
      hit: { type: 'rect', x: 156, y: 404, w: 104, h: 136 },
      label: 'Happy or heart eyes?',
      say: 'Coco is happy… and Coco has heart eyes!',
    },
    // replay extra
    {
      id: 'prints',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 32, y: 388, w: 110, h: 58 },
      label: '2 pictures and 3 pictures',
      say: 'Two little paintings… and three!',
      count: { a: printPts(2), b: printPts(3) },
    },
  ],
  draw(c) {
    let s = defs(eiffelDefs());

    /* golden-hour sky */
    s += parisSky('sunset');
    s += sun(SUN[0], c.pick('sun', SUN[1], SUN[2]), SUN[3], 'happy');
    s += sunsetCloud(70, 112, 0.5) + sunsetCloud(760, 60, 0.42, 0.9) + sunsetCloud(250, 40, 0.34, 0.85);
    s += c.on('cloud') ? heartCloud(380, 76, 0.62) : sunsetCloud(380, 78, 0.62);
    s += sparkle(470, 130, 6, '#FFF3C8') + sparkle(120, 60, 5, '#FFF3C8');

    /* the tower over the rooftops, then the long bridge */
    s += eiffelTower(TOWER[0], TOWER[1], TOWER[2]);
    s += rooftops(ROOFS, { mode: 'sunset', seed: 7, height: 62 });
    s += river(WATER, PARAPET + 6, { mode: 'sunset', seed: 3, ripples: 22 });
    s += archBridge(-20, 820, WATER, {
      arches: 4,
      deck: 84,
      lamps: 4,
      globes: 3,
      medallions: E.gold,
    });

    /* on the water: ducklings, swans and the riverboat */
    s += ducklingLine(DUCKS[0], DUCKS[1], c.pick('ducklings', 3, 4), {
      ...DUCK_OPTS,
      colors: ['#FFE58A', '#FFEFB0'],
    });
    s += swanGroup(726, 352, 2, { s: 0.44, gap: 120, flip: true });
    s += riverboat(BOAT[0], BOAT[1], BOAT[2], {
      hull: c.pick('boat', '#B9A2FF', '#FFD96B'),
      awning: ['#FF9DBB', '#FFFFFF'],
      ring: E.brights[0],
      deck: tock(-150, -34, {
        s: 0.46,
        mood: 'joy',
        pose: 'wave',
        goggles: 'up',
        bowtie: E.brights[0],
      }),
    });

    /* the near quay with its book stalls */
    s += parapet(PARAPET, { seed: 6 });
    s += bookStall(STALL_L[0], STALL_L[1], STALL_L[2], {
      prints: c.on('prints') ? PRINTS_3 : PRINTS_2,
      books: [E.books[0], E.books[2], E.books[4], E.books[1], E.books[5]],
    });
    s += bookStall(STALL_R[0], STALL_R[1], STALL_R[2], {
      lid: c.pick('stall', 'open', 'closed'),
      prints: ['sun', 'heart', 'moon'],
      books: [E.books[3], E.books[6], E.books[1], E.books[0]],
      color: '#9ED8C4',
    });

    /* friends on the quay */
    s += coco(COCO[0], COCO[1], {
      s: COCO[2],
      pose: 'hold',
      mood: c.pick('coco', 'happy', 'love'),
      palette: true,
      bow: '#FF9DB4',
      look: 0.5,
    });
    if (c.on('coco')) s += loveHearts(COCO[0] - 6, COCO[1] - 168 * COCO[2]);
    s += flora(FLORA[0], FLORA[1], {
      s: FLORA[2],
      carry: 'basket',
      hat: c.on('hat') ? false : '#FFE3A8',
      mood: 'happy',
      look: 0.3,
    });
    s += sparrow(466, 588, 0.95, { pose: 'peck' });
    s += waddles(WADDLES[0], WADDLES[1], {
      s: WADDLES[2],
      pose: 'wave',
      mood: 'joy',
      cape: '#B9A2FF',
      tabard: '#FFB3CC',
      carry: 'none',
      shield: false,
      flip: c.on('waddles'),
    });

    return s;
  },
  sticker: {
    id: 'st-et-2',
    name: 'Riverboat Ride',
    draw: () =>
      defs(eiffelDefs()) +
      riverboat(100, 150, 0.4, {
        hull: '#B9A2FF',
        awning: ['#FF9DBB', '#FFFFFF'],
        deck: tock(-150, -34, {
          s: 0.9,
          mood: 'joy',
          pose: 'wave',
          bowtie: E.brights[0],
        }),
      }) +
      coco(146, 188, {
        s: 0.6,
        pose: 'hold',
        mood: 'joy',
        palette: true,
        bow: '#FF9DB4',
        shadow: false,
      }) +
      sparkle(34, 44, 8, '#FFF3C8') +
      sparkle(168, 52, 6),
  },
};
