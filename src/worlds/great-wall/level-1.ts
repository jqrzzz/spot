/**
 * Level 1 — Walking the Wall.
 * A fresh morning on top of the Great Wall. The wall walk runs away from us between its
 * battlements to a big square watchtower, and beyond it the wall snakes up and down the green
 * ridges to little towers on the peaks. Jinjin the golden pheasant chick waves hello, Dumpling
 * has a picnic on a gingham blanket, Ren strides along with her satchel, Kumo glides past and the
 * swallows swoop over the hills.
 * Practises colours, counting, shapes, left & right and memory.
 */
import type { Level, Point } from '../../core/types.ts';
import { defs, sparkle } from '../../art/kit.ts';
import { dumpling, kumo, ren } from '../lantern-valley/characters.ts';
import { softCloud, steamedDumpling, steamer, sun, teacup, teapot } from '../lantern-valley/props.ts';
import { jinjin, swallowFlock, swallowPoints } from './characters.ts';
import { GW, bush, farRange, hill, picnicBlanket, roundTree, tuft, walkway, wallDefs, wallRibbon, wallSky, watchtower, wildflowers } from './props.ts';
import type { WalkwayOpts } from './props.ts';

/* ------------------------------------------------------------------ layout */

const WALK: WalkwayOpts = { near: [330, 680], nearW: 820, far: [512, 352], farW: 74, bend: 40, wallH: 116 };
/** The big watchtower the walk runs into (x, base, scale). */
const TOWER: [number, number, number] = [512, 352, 1.2];
/** Little towers on the ridges: [x, base, scale]. The far-left one is the "missing tower". */
const PEAK_L: [number, number, number] = [268, 290, 0.5];
const PEAK_FAR: [number, number, number] = [100, 230, 0.32];
const PEAK_R: [number, number, number] = [706, 292, 0.44];

/** The wall over the ridges (front edge of the walkway), left and right of the big tower. */
const RIB_L1: Point[] = [
  [480, 330],
  [420, 334],
  [356, 312],
  [300, 270],
  [262, 262],
];
const RIB_L2: Point[] = [
  [262, 262],
  [214, 262],
  [170, 230],
  [118, 214],
  [70, 218],
  [20, 204],
  [-20, 198],
];
const RIB_R: Point[] = [
  [548, 330],
  [600, 334],
  [652, 300],
  [706, 270],
  [760, 262],
  [820, 248],
];

const SUN: [number, number, number] = [104, 92, 38];
const KUMO: [number, number, number] = [702, 132, 0.46];
const SWALLOWS = { x: 200, y: 146, s: 0.95, gap: 56, seed: 4 };

const JIN: [number, number, number] = [566, 590, 1];
const DUMP: [number, number, number] = [232, 560, 0.72];
const REN: [number, number, number] = [380, 482, 0.48];
const BLANKET = { x: 300, y: 578, wn: 232, wf: 182, depth: 56 };
/** Stack of bamboo steamers by the right parapet (x, base, scale); one more basket in the changed picture. */
const STEAM: [number, number, number] = [680, 592, 0.9];
const steamPts = (tiers: number): Point[] => Array.from({ length: tiers }, (_, i) => [STEAM[0], STEAM[1] - (i + 0.5) * 22 * STEAM[2]] as Point);

/* ------------------------------------------------------------------ level */

export const level1: Level = {
  id: 'gw-1',
  title: 'Walking the Wall',
  findCount: 3,
  bigCount: 6,
  differences: [
    {
      id: 'blanket',
      kind: 'color',
      theme: 'colors',
      hit: {
        type: 'poly',
        points: [
          [BLANKET.x - BLANKET.wn / 2 - 10, BLANKET.y + 2],
          [BLANKET.x + BLANKET.wn / 2 + 10, BLANKET.y + 2],
          [BLANKET.x + BLANKET.wf / 2 + 10, BLANKET.y - BLANKET.depth - 10],
          [BLANKET.x - BLANKET.wf / 2 - 10, BLANKET.y - BLANKET.depth - 10],
        ],
      },
      label: 'Pink or mint blanket?',
      say: 'The picnic blanket is pink… and minty green!',
    },
    {
      id: 'roof',
      kind: 'shape',
      theme: 'shapes',
      hit: { type: 'rect', x: TOWER[0] - 94, y: 40, w: 188, h: 124 },
      label: 'Roof or no roof on top?',
      say: 'The big tower has a little roof on top… and now it does not!',
    },
    {
      id: 'kumo',
      kind: 'direction',
      theme: 'left-right',
      hit: { type: 'rect', x: KUMO[0] - 78, y: KUMO[1] - 60, w: 156, h: 96 },
      label: 'Kumo flies left or right?',
      say: 'Kumo flies this way… and that way!',
    },
    {
      id: 'steamers',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: STEAM[0] - 44, y: STEAM[1] - 96, w: 88, h: 76 },
      label: '2 baskets and 3 baskets',
      say: 'Two steamer baskets… and three!',
      count: { a: steamPts(2), b: steamPts(3) },
    },
    {
      id: 'scarf',
      kind: 'add',
      theme: 'memory',
      hit: { type: 'circle', cx: JIN[0] + 10, cy: JIN[1] - 72, r: 42 },
      label: 'Scarf or no scarf?',
      say: 'Jinjin pops on her cosy little scarf!',
    },
    {
      id: 'swallows',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: SWALLOWS.x - 42, y: SWALLOWS.y - 58, w: 3 * SWALLOWS.gap + 78, h: 108 },
      label: '3 swallows and 4 swallows',
      say: 'Three swallows… and four swallows!',
      count: { a: swallowPoints(SWALLOWS.x, SWALLOWS.y, { ...SWALLOWS, count: 3 }), b: swallowPoints(SWALLOWS.x, SWALLOWS.y, { ...SWALLOWS, count: 4 }) },
    },
    // replay extra
    {
      id: 'tower',
      kind: 'remove',
      theme: 'memory',
      hit: { type: 'circle', cx: PEAK_FAR[0], cy: PEAK_FAR[1] - 30, r: 40 },
      label: 'Far tower or no tower?',
      say: 'A tiny far-away tower… and now it is gone!',
    },
  ],
  draw(c) {
    let s = defs(wallDefs());

    /* sky */
    s += wallSky();
    s += sun(SUN[0], SUN[1], SUN[2], 'happy');
    s += softCloud(330, 72, 0.9) + softCloud(560, 52, 0.7, '#FFFFFF', 0.85) + softCloud(760, 90, 0.6, '#FFFFFF', 0.8);
    s += swallowFlock(SWALLOWS.x, SWALLOWS.y, { ...SWALLOWS, count: c.pick('swallows', 3, 4) });
    s += kumo(KUMO[0], KUMO[1], { s: KUMO[2], pose: 'fly', mood: 'joy', flip: c.on('kumo') });

    /* far mountains and ridges with the wall snaking over them */
    s += farRange(262, { seed: 5, height: 1 });
    s += hill(
      [
        [-20, 250],
        [120, 232],
        [260, 262],
        [420, 280],
        [600, 262],
        [820, 238],
      ],
      { layer: 'back' },
    );
    s += hill(
      [
        [-20, 212],
        [110, 228],
        [200, 270],
        [266, 276],
        [360, 330],
        [440, 350],
        [520, 352],
        [600, 344],
        [706, 284],
        [820, 266],
      ],
      { layer: 'mid' },
    );
    s += wallRibbon(RIB_L2, { h: 14 });
    if (!c.on('tower')) s += watchtower(PEAK_FAR[0], PEAK_FAR[1], PEAK_FAR[2], { windows: 1 });
    s += wallRibbon(RIB_L1, { h: 22 });
    s += watchtower(PEAK_L[0], PEAK_L[1], PEAK_L[2], { windows: 1 });
    s += wallRibbon(RIB_R, { h: 20 });
    s += watchtower(PEAK_R[0], PEAK_R[1], PEAK_R[2], { windows: 1 });

    /* near hillsides with trees */
    s += hill(
      [
        [-20, 330],
        [120, 330],
        [260, 360],
        [420, 380],
      ],
      { layer: 'near' },
    );
    s += hill(
      [
        [600, 380],
        [700, 344],
        [820, 330],
      ],
      { layer: 'near' },
    );
    s += roundTree(60, 380, 0.7) + roundTree(170, 360, 0.5, { color: '#9EDDA8' }) + roundTree(340, 366, 0.42);
    s += roundTree(770, 402, 0.78, { fruit: '#FFB8C8' }) + roundTree(640, 380, 0.44, { color: '#9EDDA8' });
    s += bush(100, 470, 0.7) + bush(740, 500, 0.8, '#9AD7A0');

    /* the big watchtower and the wall walk */
    s += watchtower(TOWER[0], TOWER[1], TOWER[2], { windows: 2, roof: c.on('roof') ? false : GW.roof });
    s += walkway(WALK);

    /* picnic */
    s += picnicBlanket(BLANKET.x, BLANKET.y, BLANKET.wn, BLANKET.wf, BLANKET.depth, { color: c.pick('blanket', GW.brights[0], GW.brights[4]) });
    s += teapot(350, 556, 0.42, { color: '#9FD3C0', pattern: 'blossom', steam: true }) + teacup(396, 562, 0.6, { color: '#FFFFFF' }) + teacup(304, 570, 0.6, { color: '#FFFFFF' });
    s += dumpling(DUMP[0], DUMP[1], { s: DUMP[2], pose: 'sit', mood: 'joy', holding: steamedDumpling(0, -40, 1.1), scarf: GW.brights[2] });
    s += steamer(STEAM[0], STEAM[1], STEAM[2], { tiers: c.pick('steamers', 2, 3), steam: false });

    /* friends on the walk */
    s += ren(REN[0], REN[1], { s: REN[2], pose: 'wave', mood: 'happy', bag: GW.brights[1] });
    s += jinjin(JIN[0], JIN[1], { s: JIN[2], pose: 'wave', mood: 'joy', scarf: c.on('scarf') ? GW.brights[3] : false });

    s += wildflowers(770, 596, 0.8) + tuft(28, 590, 1);
    s += sparkle(420, 250, 7) + sparkle(740, 220, 6) + sparkle(46, 300, 6);
    return s;
  },
  sticker: {
    id: 'st-gw-1',
    name: 'Hello Jinjin',
    draw: () => defs(wallDefs()) + watchtower(60, 150, 0.5, { roof: GW.roof, shadow: false }) + jinjin(112, 192, { s: 0.92, pose: 'wave', mood: 'joy', shadow: false }) + sparkle(170, 40, 9, '#FFF3C8') + sparkle(30, 30, 7),
  },
};
