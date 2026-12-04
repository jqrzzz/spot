/**
 * Level 3 — Moon Festival on the Wall (finale).
 * An autumn full-moon night up on the wall. A giant moon rises over the dark ridges, red and gold
 * maple leaves twirl down, lanterns glow along a rope to the watchtower and everyone gathers for
 * the festival: Dumpling nibbles a mooncake at the low table, Suki waves by the lantern pole, Jinjin
 * cheers with her stripy tail swishing, Ren minds a glowing rabbit lantern and Kumo glides across
 * the starry sky.
 * Practises feelings, seasons, left & right, counting, position, shapes, size, sequences & memory.
 */
import type { Level, Point } from '../../core/types.ts';
import { circle, defs, face, sparkle, url } from '../../art/kit.ts';
import { dumpling, kumo, ren, suki } from '../lantern-valley/characters.ts';
import type { LanternOpts } from '../lantern-valley/props.ts';
import { lanternCenter, lanternPole, lanternString, lanternStringPoints, mooncake, moon, skyStars, teapot } from '../lantern-valley/props.ts';
import { jinjin, jinjinStripePoints } from './characters.ts';
import {
  GW,
  battlement,
  bunnyLantern,
  deckFloor,
  fallingLeaves,
  farRange,
  hill,
  lowTable,
  mapleLeaf,
  mapleTree,
  mooncakePlate,
  mooncakePoints,
  shootingStar,
  tuft,
  wallDefs,
  wallRibbon,
  wallSky,
  watchtower,
} from './props.ts';

/* ------------------------------------------------------------------ layout */

const T = 'night' as const;

/** The parapet behind the wall walk (foot of its face). */
const PARAPET = 468;

const MOON: [number, number, number] = [226, 158, 100];
const KUMO = { x: 438, high: 84, low: 150, s: 0.44 };
const SHOOT: [number, number, number] = [676, 80, 0.8];

/** Big watchtower with its pavilion and lanterns (x, base, scale). */
const TOWER: [number, number, number] = [566, PARAPET, 1.08];
/** The maple tree whose leaves change colour, behind the parapet on the right. */
const MAPLE: [number, number, number] = [712, PARAPET - 22, 0.92];

/** Lantern pole at the left (x, base, height, lantern scale) and the rope from its arm to the tower. */
const POLE = { x: 26, base: 484, h: 240, s: 0.74 };
const ARM: Point = [POLE.x + 44, POLE.base - POLE.h - 6];
const ROPE_A: Point = [POLE.x + 46, POLE.base - POLE.h - 8];
const ROPE_B: Point = [TOWER[0] - 48 * TOWER[2], TOWER[1] - 208 * TOWER[2]];
const ROPE_SAG = 44;
const ROPE_S = 0.6;
const ropeLanterns = (mixed: boolean): LanternOpts[] => {
  const cols = mixed ? [GW.red, GW.gold, GW.gold, GW.red, GW.red, GW.gold] : [GW.red, GW.gold, GW.red, GW.gold, GW.red, GW.gold];
  return cols.map((color) => ({ color, lit: true, glow: false, shape: 'round' as const }));
};
const ROPE_PTS = lanternStringPoints(ROPE_A[0], ROPE_A[1], ROPE_B[0], ROPE_B[1], ROPE_SAG, ropeLanterns(false), { s: ROPE_S });
/** Where the pole's own lantern hangs (paper body centre of the round one). */
const POLE_LANTERN = lanternCenter(ARM[0], ARM[1], POLE.s, { shape: 'round', cord: 10 });

/** Festival table, its mooncake plate and the teapot. */
const TABLE = { x: 316, base: 590, w: 204 };
const TOP = TABLE.base - 44;
const PLATE: [number, number, number] = [270, TOP + 6, 0.92];
const POT = { x: 386, base: TOP + 2, big: 0.66, small: 0.42 };

/** Friends (ground point, scale). */
const SUKI: [number, number, number] = [90, 572, 0.6];
const DUMP: [number, number, number] = [166, 586, 0.72];
const JIN: [number, number, number] = [484, 590, 1.1];
const REN: [number, number, number] = [676, 560, 0.56];
/** Rabbit lantern on wheels (x, base, scale). */
const BUNNY: [number, number, number] = [738, 576, 0.74];

const JIN_POSE = { s: JIN[2], flip: true, pose: 'cheer' as const };
const stripePts = (k: number): Point[] => jinjinStripePoints(JIN[0], JIN[1], { ...JIN_POSE, stripes: k });
/** Box around all of Jinjin's tail stripes (both versions), padded. */
const STRIPE_BOX = (() => {
  const p = stripePts(5);
  const xs = p.map(([x]) => x);
  const ys = p.map(([, y]) => y);
  const pad = 22;
  return { x: Math.min(...xs) - pad, y: Math.min(...ys) - pad, w: Math.max(...xs) - Math.min(...xs) + pad * 2, h: Math.max(...ys) - Math.min(...ys) + pad * 2 };
})();

/* ------------------------------------------------------------------ level */

export const level3: Level = {
  id: 'gw-3',
  title: 'Moon Festival on the Wall',
  findCount: 5,
  bigCount: 11,
  differences: [
    {
      id: 'moon',
      kind: 'expression',
      theme: 'emotions',
      hit: { type: 'circle', cx: MOON[0] - 6, cy: MOON[1] + 6, r: 70 },
      label: 'Sleepy or smiling moon?',
      say: 'The moon is sleepy… then it wakes up smiling!',
    },
    {
      id: 'maple',
      kind: 'color',
      theme: 'seasons',
      hit: { type: 'rect', x: MAPLE[0] - 80 * MAPLE[2], y: MAPLE[1] - 164 * MAPLE[2], w: 160 * MAPLE[2], h: 114 * MAPLE[2] },
      label: 'Red or golden maple tree?',
      say: 'Autumn leaves can be red… or golden yellow!',
    },
    {
      id: 'bunny',
      kind: 'direction',
      theme: 'left-right',
      hit: { type: 'rect', x: BUNNY[0] - 46, y: BUNNY[1] - 86, w: 92, h: 92 },
      label: 'Bunny looks left or right?',
      say: 'The bunny lantern looks this way… and that way!',
    },
    {
      id: 'mooncakes',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: PLATE[0] - 58, y: PLATE[1] - 54, w: 116, h: 60 },
      label: '3 mooncakes and 5 mooncakes',
      say: 'Three mooncakes… and five mooncakes! Yum!',
      count: { a: mooncakePoints(PLATE[0], PLATE[1], PLATE[2], 3), b: mooncakePoints(PLATE[0], PLATE[1], PLATE[2], 5) },
    },
    {
      id: 'kumo',
      kind: 'position',
      theme: 'position',
      hit: { type: 'rect', x: KUMO.x - 64, y: KUMO.high - 46, w: 146, h: KUMO.low - KUMO.high + 76 },
      label: 'Kumo flies high or low?',
      say: 'Kumo flies up high… and then down low!',
    },
    {
      id: 'star',
      kind: 'add',
      theme: 'nature',
      hit: { type: 'rect', x: SHOOT[0] - 128, y: SHOOT[1] - 60, w: 152, h: 82 },
      label: 'Shooting star or no star?',
      say: 'Whoosh! A shooting star zooms by. Make a wish!',
    },
    {
      id: 'lantern-shape',
      kind: 'shape',
      theme: 'shapes',
      hit: { type: 'rect', x: ARM[0] - 30, y: ARM[1] + 4, w: 60, h: 98 },
      label: 'Round or tall lantern?',
      say: 'A round lantern… and a tall one!',
    },
    {
      id: 'teapot',
      kind: 'size',
      theme: 'size',
      hit: { type: 'rect', x: POT.x - 46, y: POT.base - 52, w: 92, h: 58 },
      label: 'Big or small teapot?',
      say: 'A big teapot… and a little one!',
    },
    {
      id: 'lanterns',
      kind: 'pattern',
      theme: 'sequences',
      hit: { type: 'rect', x: ROPE_PTS[2][0] - 26, y: Math.min(ROPE_PTS[2][1], ROPE_PTS[3][1]) - 30, w: ROPE_PTS[3][0] - ROPE_PTS[2][0] + 52, h: Math.abs(ROPE_PTS[3][1] - ROPE_PTS[2][1]) + 60 },
      label: 'Red-gold lantern pattern',
      say: 'Red, gold, red, gold… oops, the pattern got mixed up!',
    },
    {
      id: 'stripes',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', ...STRIPE_BOX },
      label: '2 stripes and 5 stripes',
      say: 'Jinjin’s tail has two stripes… and five!',
      count: { a: stripePts(2), b: stripePts(5) },
    },
    {
      id: 'snack',
      kind: 'remove',
      theme: 'memory',
      hit: { type: 'circle', cx: DUMP[0], cy: DUMP[1] - 52 * DUMP[2], r: 32 },
      label: 'Mooncake or empty paws?',
      say: 'Dumpling had a mooncake… and gobbled it up!',
    },
  ],
  draw(c) {
    let s = defs(wallDefs());

    /* night sky, the giant moon, stars and Kumo */
    s += wallSky({ time: T });
    s += skyStars(7, 30, { x: 10, y: 10, w: 780, h: 250 });
    s += moon(MOON[0], MOON[1], MOON[2], { full: true, mood: false });
    s += face({ x: MOON[0] - 6, y: MOON[1] - 2, s: 2.3, gap: 13, mood: c.pick('moon', 'sleepy', 'happy'), blush: '#FFB3A7' });
    if (c.on('star')) s += shootingStar(SHOOT[0], SHOOT[1], SHOOT[2]);
    s += kumo(KUMO.x, c.pick('kumo', KUMO.high, KUMO.low), { s: KUMO.s, pose: 'fly', mood: 'joy' });

    /* the dark ridges with the wall winding over them */
    s += farRange(372, { time: T, seed: 4, height: 0.7 });
    s += hill(
      [
        [-20, 372],
        [130, 352],
        [290, 372],
        [460, 350],
        [640, 372],
        [820, 350],
      ],
      { layer: 'back', time: T },
    );
    s += hill(
      [
        [-20, 400],
        [150, 384],
        [330, 396],
        [500, 380],
        [660, 394],
        [820, 380],
      ],
      { layer: 'mid', time: T },
    );
    s += wallRibbon(
      [
        [-20, 390],
        [90, 376],
        [210, 386],
        [330, 390],
        [450, 374],
      ],
      { h: 12, time: T },
    );
    s += watchtower(92, 378, 0.26, { time: T, windows: 1, lit: true, shadow: false });
    s += mapleTree(400, 410, 0.46, { color: GW.amber, shadow: false }) + mapleTree(250, 408, 0.38, { color: GW.maple, shadow: false });

    /* the maple behind the parapet, the parapet, the deck and the tower */
    s += mapleTree(MAPLE[0], MAPLE[1], MAPLE[2], { color: c.pick('maple', GW.maple, GW.gold), shadow: false });
    s += battlement(-10, 810, PARAPET, { time: T, h: 44 });
    s += deckFloor(PARAPET, 600, { time: T, vx: 380 });
    s += watchtower(TOWER[0], TOWER[1], TOWER[2], { time: T, windows: 2, lit: true, roof: '#7F92DA', lanterns: [GW.red, GW.red, GW.gold, GW.gold] });

    /* lanterns: the pole (with a soft fixed glow) and the rope to the tower */
    s += circle(POLE_LANTERN[0], POLE_LANTERN[1] + 8, 58, url('lvLanternGlow'));
    s += lanternPole(POLE.x, POLE.base, POLE.h, { s: POLE.s, color: GW.red, lit: true, glow: false, shape: c.pick('lantern-shape', 'round', 'tall'), pattern: 'flower' });
    s += lanternString(ROPE_A[0], ROPE_A[1], ROPE_B[0], ROPE_B[1], ROPE_SAG, ropeLanterns(c.on('lanterns')), { s: ROPE_S, rope: '#B7A2D6' });

    /* falling leaves */
    s += fallingLeaves(31, 7, { x: 300, y: 250, w: 360, h: 110 }, { s: 0.9 });

    /* the festival table */
    s += lowTable(TABLE.x, TABLE.base, TABLE.w, { color: '#E7A07E', cloth: GW.red });
    s += mooncakePlate(PLATE[0], PLATE[1], PLATE[2], { count: c.pick('mooncakes', 3, 5) });
    s += teapot(POT.x, POT.base, c.pick('teapot', POT.big, POT.small), { color: '#9FD3C0', pattern: 'blossom' });

    /* friends */
    s += suki(SUKI[0], SUKI[1], { s: SUKI[2], pose: 'wave', mood: 'joy', scarf: GW.brights[3] });
    s += dumpling(DUMP[0], DUMP[1], { s: DUMP[2], pose: 'sit', mood: 'happy', look: 0.6, scarf: GW.brights[2], holding: c.on('snack') ? undefined : mooncake(0, -50, 46, { pattern: 'flower' }) });
    s += ren(REN[0], REN[1], { s: REN[2], pose: 'cheer', mood: 'joy', look: 0.6, scarf: GW.amber });
    s += bunnyLantern(BUNNY[0], BUNNY[1], BUNNY[2], { lit: true, mood: 'joy', flip: !c.on('bunny') });
    s += jinjin(JIN[0], JIN[1], { ...JIN_POSE, mood: 'joy', stripes: c.pick('stripes', 2, 5), scarf: GW.red });

    /* leaves on the deck and a few sparkles */
    s += mapleLeaf(590, 590, 1, GW.maple, 30) + mapleLeaf(40, 590, 0.9, GW.gold, -20) + mapleLeaf(262, 596, 0.8, GW.amber, 70);
    s += tuft(16, 470, 0.7, '#7C8FCF') + tuft(786, 474, 0.7, '#7C8FCF');
    s += sparkle(360, 40, 7, '#FFF3C8') + sparkle(560, 130, 6, '#FFFFFF') + sparkle(780, 210, 6, '#FFF3C8') + sparkle(20, 120, 5, '#FFFFFF');
    return s;
  },
  sticker: {
    id: 'st-gw-3',
    name: 'Moon Festival Jinjin',
    draw: () => defs(wallDefs()) + moon(118, 74, 56, { full: true, mood: 'sleepy' }) + mooncakePlate(150, 192, 0.62, { count: 4 }) + jinjin(78, 192, { s: 0.68, pose: 'cheer', mood: 'joy', shadow: false }) + sparkle(30, 36, 8, '#FFF3C8') + sparkle(186, 120, 7, '#FFFFFF'),
  },
};
