/**
 * Level 2 — Dragon Kites at Sunset.
 * A windy golden evening up on the wall walk. Over the battlements the wall rolls away across the
 * ridges into the sunset, swirly clouds race by and the sky fills with kites: Jinjin flies a long
 * wiggly dragon kite from her reel, Ren a little smiley kite and Suki a butterfly kite, while a
 * fish kite tied to the watchtower swims in the breeze. A paper parasol shades a tiny tea table.
 * Practises left & right, colours, size, patterns, feelings, wind & weather, shapes and counting.
 */
import type { Level, Point } from '../../core/types.ts';
import { defs, face, n, path, sparkle, stroke } from '../../art/kit.ts';
import { ren, sparrow, suki } from '../lantern-valley/characters.ts';
import { kite, parasol, sun, swirlCloud, teacup, teapot } from '../lantern-valley/props.ts';
import { jinjin } from './characters.ts';
import {
  GW,
  battlement,
  deckFloor,
  dragonKite,
  dragonKitePoints,
  fallingLeaves,
  farRange,
  flowerPot,
  hill,
  kiteReel,
  lowTable,
  pinwheel,
  roundTree,
  shapeKite,
  tuft,
  wallDefs,
  wallRibbon,
  wallSky,
  watchtower,
  windStreak,
} from './props.ts';

/* ------------------------------------------------------------------ layout */

const T = 'sunset' as const;

/** The parapet behind the wall walk (foot of the parapet face; its cap top is 53 higher). */
const PARAPET = 452;
const CAP = PARAPET - 53;

/** The big watchtower at the left end of the walk (x, base, scale). */
const TOWER: [number, number, number] = [60, 486, 0.86];
/** Little bird perched on the tower's battlements. */
const BIRD: [number, number, number] = [94, 486 - 178 * 0.86, 1.1];

/** Kites. */
const FISH: [number, number, number] = [124, 96, 0.58];
const DRAGON: [number, number, number] = [196, 214, 0.72];
const SHAPE: [number, number, number] = [482, 188, 0.8];
const BUTTER: [number, number, number] = [730, 166, 0.56];

const CLOUD = { x: 420, y: 78, big: 1, small: 0.6 };
const SUN: [number, number, number] = [622, 228, 58];

/** Flower pot on the parapet with the pinwheel. */
const POT: [number, number] = [352, CAP];

/** Friends on the walk (ground point, scale). */
const JIN: [number, number, number] = [262, 586, 0.92];
const REN: [number, number, number] = [452, 556, 0.6];
const SUKI: [number, number, number] = [586, 566, 0.64];

/** Parasol over the tea table (grip point, scale). */
const PARASOL: [number, number, number] = [716, 550, 0.84];

/** Hand points (scene) for the strings. */
const at = (c: [number, number, number], lx: number, ly: number): Point => [n(c[0] + lx * c[2]), n(c[1] + ly * c[2])];
const JIN_REEL = at(JIN, 0, -30);
const REN_PAW = at(REN, 62, -110);
const SUKI_PAW = at(SUKI, 64, -112);

/** A kite string from the kite (x0, y0) down to a paw (x1, y1), bowing gently with the wind. */
function kiteLine([x0, y0]: Point, [x1, y1]: Point, bow = 14): string {
  const d = `M${n(x0)} ${n(y0)}Q${n((x0 + x1) / 2 + bow)} ${n((y0 + y1) / 2 + 16)} ${n(x1)} ${n(y1)}`;
  return path(d, 'none', { ...stroke('#A47FA0', 3.4), opacity: 0.3 }) + path(d, 'none', stroke('#FFFFFF', 2));
}

const dragonPts = (segments: number): Point[] => dragonKitePoints(DRAGON[0], DRAGON[1], DRAGON[2], { segments });

/* ------------------------------------------------------------------ level */

export const level2: Level = {
  id: 'gw-2',
  title: 'Dragon Kites at Sunset',
  findCount: 4,
  bigCount: 8,
  differences: [
    {
      id: 'fish',
      kind: 'direction',
      theme: 'left-right',
      hit: { type: 'rect', x: FISH[0] - 82, y: FISH[1] - 36, w: 164, h: 72 },
      label: 'Fish kite swims left or right?',
      say: 'The fish kite swims this way… and that way!',
    },
    {
      id: 'crest',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'circle', cx: JIN[0] - 14 * JIN[2], cy: JIN[1] - 160 * JIN[2], r: 40 },
      label: 'Gold or pink crest?',
      say: 'Jinjin has a golden crest… and a pink one!',
    },
    {
      id: 'cloud',
      kind: 'size',
      theme: 'size',
      hit: { type: 'rect', x: CLOUD.x - 96, y: CLOUD.y - 46, w: 192, h: 90 },
      label: 'Big or small swirly cloud?',
      say: 'A big puffy cloud… and a little one!',
    },
    {
      id: 'parasol',
      kind: 'pattern',
      theme: 'patterns',
      hit: { type: 'rect', x: PARASOL[0] - 66, y: PARASOL[1] - 146 * PARASOL[2], w: 132, h: 66 },
      label: 'Stripy or dotty parasol?',
      say: 'The parasol has stripes… and now it has dots!',
    },
    {
      id: 'sun',
      kind: 'expression',
      theme: 'emotions',
      hit: { type: 'circle', cx: SUN[0], cy: SUN[1], r: 50 },
      label: 'Happy or sleepy sun?',
      say: 'The sun smiles… then gets sleepy at bedtime!',
    },
    {
      id: 'pinwheel',
      kind: 'add',
      theme: 'weather',
      hit: { type: 'rect', x: POT[0] - 30, y: POT[1] - 92, w: 60, h: 60 },
      label: 'Pinwheel or no pinwheel?',
      say: 'A pinwheel spins in the wind!',
    },
    {
      id: 'kite-shape',
      kind: 'shape',
      theme: 'shapes',
      hit: { type: 'rect', x: SHAPE[0] - 46, y: SHAPE[1] - 46, w: 92, h: 86 },
      label: 'Star or heart kite?',
      say: 'Ren flies a star kite… and a heart kite!',
    },
    {
      id: 'dragon',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: DRAGON[0] + 98, y: DRAGON[1] - 44, w: 98, h: 76 },
      label: '5 circles and 6 circles',
      say: 'The dragon has five circles… and six!',
      count: { a: dragonPts(5), b: dragonPts(6) },
    },
    // replay extra
    {
      id: 'bird',
      kind: 'remove',
      theme: 'nature',
      hit: { type: 'circle', cx: BIRD[0] - 6, cy: BIRD[1] - 16, r: 34 },
      label: 'Little bird or no bird?',
      say: 'A little sparrow sat on the tower… and flew away!',
    },
  ],
  draw(c) {
    let s = defs(wallDefs());

    /* sky: sunset, wind and clouds */
    s += wallSky({ time: T });
    s += sun(SUN[0], SUN[1], SUN[2], false) + face({ x: SUN[0], y: SUN[1] - 4, s: 1.9, gap: 12, mood: c.pick('sun', 'happy', 'sleepy'), blush: '#FF9F8F' });
    s += swirlCloud(CLOUD.x, CLOUD.y, c.pick('cloud', CLOUD.big, CLOUD.small), { fill: '#FFF8F0', shade: '#FADCE4', line: '#E7B4C4' });
    s += swirlCloud(712, 56, 0.48, { flip: true, fill: '#FFF8F0', shade: '#FADCE4', line: '#E7B4C4', opacity: 0.95 });
    s += swirlCloud(250, 40, 0.36, { fill: '#FFF8F0', shade: '#FADCE4', line: '#E7B4C4', opacity: 0.9 });
    s += windStreak(214, 128, 110) + windStreak(560, 124, 90, { opacity: 0.75 }) + windStreak(330, 268, 96, { opacity: 0.7 }) + windStreak(20, 186, 70, { opacity: 0.7 }) + windStreak(680, 300, 80, { opacity: 0.7 });

    /* the ridges beyond the parapet, with the wall rolling away over them */
    s += farRange(350, { time: T, seed: 11, height: 0.62 });
    s += hill(
      [
        [-20, 352],
        [140, 330],
        [300, 350],
        [470, 336],
        [640, 356],
        [820, 330],
      ],
      { layer: 'back', time: T },
    );
    s += hill(
      [
        [-20, 380],
        [120, 372],
        [260, 360],
        [400, 372],
        [520, 352],
        [660, 368],
        [820, 356],
      ],
      { layer: 'mid', time: T },
    );
    s += wallRibbon(
      [
        [150, 376],
        [250, 362],
        [330, 366],
        [420, 374],
        [520, 354],
        [600, 362],
        [700, 370],
        [820, 358],
      ],
      { h: 12, time: T },
    );
    s += watchtower(520, 356, 0.28, { time: T, windows: 1, shadow: false });
    s += roundTree(300, 380, 0.3, { color: '#9FD49A', shadow: false }) + roundTree(660, 388, 0.34, { color: '#A7D7A0', shadow: false });

    /* the parapet, the wall walk floor and the tower */
    s += battlement(-10, 810, PARAPET, { time: T, h: 46 });
    s += deckFloor(PARAPET, 600, { time: T, vx: 420 });
    s += watchtower(TOWER[0], TOWER[1], TOWER[2], { time: T, windows: 2, roof: GW.roof, lanterns: [GW.red, GW.gold] });
    if (!c.on('bird')) s += sparrow(BIRD[0], BIRD[1], BIRD[2], { mood: 'happy', flip: true });

    /* pot of flowers on the parapet (with the pinwheel) */
    if (c.on('pinwheel')) s += pinwheel(POT[0] + 2, POT[1] - 64, 0.72, { color: GW.brights[2], accent: GW.brights[5], rot: 12 });
    s += flowerPot(POT[0], POT[1], 0.8, { color: '#F7B2C4' });

    /* strings, then the kites */
    const fishLine: Point = [TOWER[0] + 62 * TOWER[2], TOWER[1] - 214 * TOWER[2]];
    s += kiteLine([FISH[0], FISH[1]], fishLine, -10);
    s += kiteLine([DRAGON[0], DRAGON[1] + 16 * DRAGON[2]], JIN_REEL, -18);
    s += kiteLine([SHAPE[0], SHAPE[1] + 16 * SHAPE[2]], REN_PAW, 10);
    s += kiteLine([BUTTER[0], BUTTER[1] + 6], SUKI_PAW, -16);
    s += kite(FISH[0], FISH[1], FISH[2], { shape: 'fish', color: '#FF9C8A', accent: '#FFF1C8', flip: c.on('fish'), mood: 'joy' });
    s += dragonKite(DRAGON[0], DRAGON[1], DRAGON[2], { segments: c.pick('dragon', 5, 6), color: GW.brights[0], accent: GW.gold, head: '#8FDDB4', wave: 22 });
    s += shapeKite(SHAPE[0], SHAPE[1], SHAPE[2], { shape: c.pick('kite-shape', 'star', 'heart'), color: GW.brights[5], accent: GW.brights[0], bows: 3 });
    s += kite(BUTTER[0], BUTTER[1], BUTTER[2], { shape: 'butterfly', color: GW.brights[3], accent: GW.brights[2], bows: 2, bowColor: GW.brights[0] });

    /* the tea corner under the parasol */
    s += parasol(PARASOL[0], PARASOL[1], PARASOL[2], { color: '#7FC8FF', accent: '#FFFFFF', pattern: c.pick('parasol', 'panels', 'dots') });
    s += lowTable(PARASOL[0], 592, 116, { color: '#E7A07E', s: 0.8 });
    s += teapot(PARASOL[0] - 20, 554, 0.38, { color: '#FFC6D3', pattern: 'dots' }) + teacup(PARASOL[0] + 26, 556, 0.54, { color: '#FFFFFF' });

    /* the friends */
    s += ren(REN[0], REN[1], { s: REN[2], pose: 'wave', mood: 'joy', look: 0.6, scarf: GW.brights[4] });
    s += suki(SUKI[0], SUKI[1], { s: SUKI[2], pose: 'wave', mood: 'happy', look: 0.4, bow: GW.brights[0] });
    s += jinjin(JIN[0], JIN[1], {
      s: JIN[2],
      pose: 'hold',
      mood: 'joy',
      crest: c.pick('crest', '#FFC93F', '#FF8FB0'),
      holding: kiteReel(0, -30, 0.9),
    });

    s += tuft(176, 462, 0.8) + tuft(548, 460, 0.7) + tuft(372, 596, 0.9) + tuft(786, 474, 0.8);
    s += fallingLeaves(23, 7, { x: 250, y: 290, w: 300, h: 60 }, { colors: ['#FFC4D8', '#FFFFFF', '#FFE38A'], s: 0.5 });
    s += sparkle(560, 40, 6, '#FFFFFF') + sparkle(40, 270, 6, '#FFF3C8') + sparkle(360, 140, 5, '#FFFFFF') + sparkle(776, 270, 5, '#FFF3C8');
    return s;
  },
  sticker: {
    id: 'st-gw-2',
    name: 'Wiggly Dragon Kite',
    draw: () => defs(wallDefs()) + dragonKite(46, 78, 0.58, { segments: 5, color: GW.brights[0], accent: GW.gold, head: '#8FDDB4', wave: 22 }) + kiteLine([46, 92], [118, 176], -12) + jinjin(122, 194, { s: 0.6, pose: 'hold', mood: 'joy', shadow: false, holding: kiteReel(0, -30, 0.9) }) + sparkle(176, 30, 9, '#FFF3C8') + sparkle(26, 150, 7, '#FFFFFF'),
  },
};
