/**
 * Level 1 — Rainbow Boat Ride.
 * A fresh morning at the foot of the great horseshoe falls. The friends from Sunset Canyon ride
 * the little viewing boat into the misty spray in their bright raincoats: Bramble cheers, Juno
 * shelters under her umbrella, Dusty holds on tight and Hoot perches on the cabin roof, while Chip the beaver kit swims
 * alongside in his rain hat. A big rainbow arches through the mist, gulls wheel overhead and the
 * viewing tower stands soft and tall beyond the falls.
 * Practises colours, counting, left & right, position and weather.
 */
import type { Level, Point } from '../../core/types.ts';
import { circle, defs, sparkle } from '../../art/kit.ts';
import { bramble, dusty, hoot, juno } from '../sunset-canyon/characters.ts';
import { chip, gullFlock, gullPoints, raincoat } from './characters.ts';
import type { Tri } from './props.ts';
import { N, cloud, farTrees, gorgeRiver, gorgeWall, horseshoeFalls, mist, niagaraDefs, nfSky, parkTree, ripples, sprayPlume, sprayRainbow, sun, tourBoat, umbrella, viewingTower } from './props.ts';

/* ------------------------------------------------------------------ layout */

const HZ = 150;
const FALLS: [number, number] = [120, 880];
const BRINK: Tri = [292, 176, 292];
const BASE: Tri = [452, 404, 452];
const WATER = 446;

/** The little viewing boat (waterline centre x, y, scale) and its riders (deck-local x, scale). */
const BOAT: [number, number, number] = [330, 548, 1.12];
const DUSTY_X = -36;
const BRAMBLE_X = 30;
const JUNO_X = 140;
const RIDER_S = 0.7;
const toScene = (lx: number, ly: number): Point => [BOAT[0] + lx * BOAT[2], BOAT[1] + ly * BOAT[2]];

/** Chip swimming alongside (waterline point, scale). */
const CHIP: [number, number, number] = [664, 566, 1.1];

/** Gulls (flock centre) and the little extra rainbow in the spray. */
const GULLS: [number, number] = [404, 76];
const GULL_O = { s: 0.86, spread: 1.15, seed: 4, pose: 'fly' as const };
const RAIN2: [number, number, number] = [706, 352, 56];

/** The tree on the cliff top that blossoms. */
const TREE: [number, number, number] = [116, 202, 100];

/* ------------------------------------------------------------------ level */

const [bx, by] = toScene(BRAMBLE_X, -40);
/** Juno's umbrella, gripped in her raised paw (boat-local grip, scale). */
const UMB: [number, number, number] = [JUNO_X + 37, -113, 0.72];
const [ux, uy] = toScene(UMB[0], UMB[1] - 104 * UMB[2]);
const UW = 58 * UMB[2] * BOAT[2];
const [fx, fy] = toScene(-140, -236);

export const level1: Level = {
  id: 'nf-1',
  title: 'Rainbow Boat Ride',
  findCount: 3,
  bigCount: 6,
  differences: [
    {
      id: 'poncho',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'rect', x: bx - 46, y: by - 84, w: 92, h: 80 },
      label: 'Yellow or pink raincoat?',
      say: "Bramble's raincoat is sunny yellow… and pink!",
    },
    {
      id: 'hat',
      kind: 'add',
      theme: 'weather',
      hit: { type: 'rect', x: CHIP[0] - 72, y: 382, w: 144, h: 92 },
      label: 'Rain hat or no hat?',
      say: 'Chip pops on his rain hat to stay dry!',
    },
    {
      id: 'rainbow',
      kind: 'add',
      theme: 'weather',
      hit: { type: 'rect', x: RAIN2[0] - RAIN2[2] - 16, y: RAIN2[1] - RAIN2[2] - 12, w: RAIN2[2] * 2 + 32, h: RAIN2[2] + 24 },
      label: 'One rainbow or two?',
      say: 'Look in the spray… a second little rainbow!',
    },
    {
      id: 'gulls',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: GULLS[0] - 108, y: GULLS[1] - 46, w: 210, h: 92 },
      label: '2 gulls and 3 gulls',
      say: 'Two gulls… and three gulls flying by!',
      count: { a: gullPoints(GULLS[0], GULLS[1], { ...GULL_O, count: 2 }), b: gullPoints(GULLS[0], GULLS[1], { ...GULL_O, count: 3 }) },
    },
    {
      id: 'umbrella',
      kind: 'pattern',
      theme: 'patterns',
      hit: { type: 'rect', x: ux - UW - 8, y: uy - 54 * UMB[2] * BOAT[2] - 10, w: UW * 2 + 16, h: 54 * UMB[2] * BOAT[2] + 22 },
      label: 'Stripes or spots umbrella?',
      say: "Juno's umbrella has stripes… and spots!",
    },
    {
      id: 'flag',
      kind: 'direction',
      theme: 'left-right',
      hit: { type: 'rect', x: fx - 74, y: fy - 30, w: 148, h: 62 },
      label: 'Flag blows left or right?',
      say: 'The wind blows the flag this way… and that way!',
    },
    // replay extra
    {
      id: 'tree',
      kind: 'color',
      theme: 'nature',
      hit: { type: 'rect', x: TREE[0] - 50, y: TREE[1] - 112, w: 100, h: 92 },
      label: 'Green or pink tree?',
      say: 'The tree on the cliff bursts into pink blossom!',
    },
  ],
  draw(c) {
    let s = defs(niagaraDefs());

    /* ---------------- morning sky, far parkland and the tower */
    s += nfSky('day');
    s += sun(78, 62, 30, { mood: 'happy' });
    s += cloud(590, 54, 0.46) + cloud(250, 120, 0.3, { opacity: 0.85 });
    s += gullFlock(GULLS[0], GULLS[1], { ...GULL_O, count: c.pick('gulls', 2, 3) });
    s += farTrees(HZ, { seed: 6, h: 30 });
    s += viewingTower(742, 172, 154, { soft: true });

    /* ---------------- the great horseshoe falls, mist and rainbows */
    s += horseshoeFalls(FALLS[0], FALLS[1], BRINK, BASE, { river: 24, seed: 3 });
    s += sprayPlume(470, 380, 260, 220, { opacity: 0.42 });
    s += mist(150, 810, BASE[1] + 40, { h: 104, seed: 8, opacity: 0.9 });
    s += sprayRainbow(430, 438, 196, { opacity: 0.82 });
    if (c.on('rainbow')) s += sprayRainbow(RAIN2[0], RAIN2[1], RAIN2[2], { opacity: 0.9 });

    /* ---------------- the left gorge wall with its parkland trees */
    s += gorgeWall('left', 176, 204, 470, { slope: 40, seed: 3 });
    s += parkTree(36, 204, 112);
    s += parkTree(TREE[0], TREE[1], TREE[2], { color: c.on('tree') ? '#F7A8CB' : undefined, blossom: c.on('tree') ? '#FFFFFF' : false, seed: 4 });

    /* ---------------- the river */
    s += gorgeRiver(WATER, { seed: 9, wavelets: 16 });
    s += mist(186, 820, WATER + 18, { h: 46, seed: 2, opacity: 0.75 });

    /* ---------------- Chip swims alongside in his rain hat */
    s += ripples(CHIP[0] + 10, CHIP[1] + 14, 92, { rings: 2, opacity: 0.6 });
    s += chip(CHIP[0], CHIP[1], { s: CHIP[2], pose: 'swim', mood: 'joy', look: -0.7, rainHat: c.on('hat') ? false : N.coats[0], hatBand: N.brights[0] });

    /* ---------------- the boat and its riders in raincoats */
    const k = RIDER_S;
    const riders =
      dusty(DUSTY_X, -40, { s: k * 0.94, pose: 'hold', mood: 'happy', look: 1, holding: raincoat('dusty', N.coats[1]), shadow: false }) +
      bramble(BRAMBLE_X, -40, { s: k, pose: 'cheer', mood: 'joy', holding: raincoat('bramble', c.pick('poncho', N.coats[0], N.coats[2])), shadow: false }) +
      umbrella(UMB[0], UMB[1], UMB[2], { color: N.brights[3], pattern: c.pick('umbrella', 'stripes', 'dots') }) +
      juno(JUNO_X, -40, { s: k, pose: 'wave', mood: 'joy', holding: raincoat('juno', N.coats[4]), shadow: false });
    const roofRider = hoot(-84, -150, { s: 0.5, pose: 'wave', mood: 'joy', holding: raincoat('hoot', N.coats[3]), shadow: false, look: -0.6 });
    s += tourBoat(BOAT[0], BOAT[1], BOAT[2], { riders, roofRider, flag: N.brights[0], flagDir: c.pick('flag', 1, -1), trim: N.brights[2], roof: N.brights[2], ring: N.brights[5] });

    /* ---------------- sparkles in the spray */
    s += sparkle(300, 300, 8) + sparkle(560, 260, 9) + sparkle(640, 420, 6) + sparkle(250, 420, 6) + sparkle(760, 520, 7) + sparkle(90, 520, 6);
    s += circle(60, 560, 3, '#FFFFFF', { opacity: 0.8 }) + circle(560, 590, 2.6, '#FFFFFF', { opacity: 0.8 });
    return s;
  },
  sticker: {
    id: 'st-nf-1',
    name: 'Splashy Chip',
    draw: () =>
      defs(niagaraDefs()) +
      circle(100, 100, 84, '#C8ECFB') +
      sprayRainbow(100, 128, 72, { opacity: 0.95, mistFeet: false }) +
      `<path d="M16 128A84 84 0 0 0 184 128Z" fill="#8FD3EC"/>` +
      chip(100, 150, { s: 0.74, pose: 'swim', mood: 'joy', rainHat: N.coats[0], hatBand: N.brights[0] }) +
      sparkle(170, 50, 9, '#FFF3C8') +
      sparkle(30, 62, 7) +
      sparkle(176, 150, 6),
  },
};
