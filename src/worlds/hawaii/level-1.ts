/**
 * Level 1 — Sunrise at the Lava Lookout.
 * The world's first, gentlest picture. At sunrise Kiki the nēnē gosling welcomes her canyon
 * friends to the lookout on the crater rim. Far below, a safe lava lake glows and bubbles in its
 * pit, a tall plume of steam drifts up into the pink sky, little vents puff on the crater floor
 * and a broad shield volcano rests on the horizon. Bramble peers through his binoculars, Juno
 * points at the glow, giant tree ferns and an ʻōhiʻa tree in bloom frame the view.
 * Practises colours, counting, shapes, left & right and nature.
 */
import type { Level, Point } from '../../core/types.ts';
import { defs, path, sparkle, stroke, url } from '../../art/kit.ts';
import { bramble, juno } from '../sunset-canyon/characters.ts';
import { binoculars } from '../sunset-canyon/props.ts';
import { kiki } from './characters.ts';
import {
  H,
  calderaFloor,
  calderaWall,
  farVolcano,
  fernClump,
  flyingGoose,
  hawaiiDefs,
  hibiscusBush,
  islandSky,
  lavaLake,
  lavaRock,
  lookoutRail,
  lookoutSign,
  oceanSteam,
  ohia,
  steamVent,
  streakCloud,
  sun,
  treeFern,
} from './props.ts';

/* ------------------------------------------------------------------ layout */

const RIM = 250;
const FLOOR = 296;

/** The lava lake in its pit (x, y, rx, ry). */
const LAKE: [number, number, number, number] = [432, 354, 112, 20];
/** The fountain rises from here (scene). */
const FOUNT: Point = [448, 312];

/** Steam vents on the crater floor: [x, base]. The third only puffs in the changed picture. */
const VENTS: Point[] = [
  [186, 352],
  [238, 386],
  [278, 344],
];
const ventPts = (k: number): Point[] => VENTS.slice(0, k).map(([x, y]) => [x, y - 26] as Point);

/** The ʻōhiʻa tree on the right (x, base, h), crown to the left. */
const OHIA: [number, number, number] = [722, 452, 250];

const GOOSE: [number, number, number] = [692, 84, 0.72];
const JUNO: [number, number, number] = [124, 566, 0.88];
const KIKI: [number, number, number] = [318, 586, 1.08];
const BRAMBLE: [number, number, number] = [504, 590, 0.95];
const SIGN: [number, number, number] = [712, 566, 0.92];

/* ------------------------------------------------------------------ local helpers */

/** The grassy crater rim in front, with a wooden viewing deck. */
function rimAndDeck(): string {
  const top = 'M-10 404C120 420 230 452 400 456C580 458 700 432 810 414';
  let s = path(`${top}V610H-10Z`, url('hwHill'));
  s += path(top, 'none', stroke('#5FAE7E', 4));
  s += path('M40 470q14 -8 28 0M610 486q14 -8 28 0M740 470q12 -7 24 0', 'none', { ...stroke('#5FAE7E', 2.6), opacity: 0.5 });
  // deck
  const deck = 'M176 470H632L690 610H116Z';
  s += path(deck, url('hwWood'), stroke(H.woodLine, 3.6));
  for (let i = 1; i < 6; i++) {
    const t = i / 6;
    const y = 470 + 140 * t;
    s += path(`M${176 - 60 * t} ${y}H${632 + 58 * t}`, 'none', { ...stroke(H.woodLine, 2), opacity: 0.4 });
  }
  s += path('M190 478H620', 'none', { ...stroke('#FFFFFF', 3), opacity: 0.4 });
  return s;
}

/* ------------------------------------------------------------------ level */

export const level1: Level = {
  id: 'hw-1',
  title: 'Sunrise at the Lava Lookout',
  findCount: 3,
  bigCount: 6,
  differences: [
    {
      id: 'fountain',
      kind: 'add',
      theme: 'nature',
      hit: { type: 'circle', cx: FOUNT[0], cy: FOUNT[1], r: 64 },
      label: 'Lava fountain or no fountain?',
      say: 'Bloop! The lava lake splashes up a little fountain!',
    },
    {
      id: 'hat',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'rect', x: BRAMBLE[0] - 68, y: 398, w: 136, h: 72 },
      label: 'Pink or yellow sun hat?',
      say: "Bramble's sun hat is pink… and sunny yellow!",
    },
    {
      id: 'vents',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 148, y: 276, w: 172, h: 96 },
      label: '2 puffs of steam and 3 puffs',
      say: 'Two steamy puffs… and three steamy puffs!',
      count: { a: ventPts(2), b: ventPts(3) },
    },
    // big-kid set
    {
      id: 'blossoms',
      kind: 'color',
      theme: 'nature',
      hit: { type: 'rect', x: 628, y: 188, w: 158, h: 108 },
      label: 'Red or yellow blossoms?',
      say: 'The ʻōhiʻa tree has red pom-pom flowers… and yellow ones!',
    },
    {
      id: 'goose',
      kind: 'add',
      theme: 'nature',
      hit: { type: 'rect', x: GOOSE[0] - 56, y: GOOSE[1] - 52, w: 112, h: 96 },
      label: 'Flying goose or no goose?',
      say: "Honk! Kiki's auntie flies over to say hello!",
    },
    {
      id: 'juno',
      kind: 'direction',
      theme: 'left-right',
      hit: { type: 'rect', x: JUNO[0] - 76, y: 392, w: 152, h: 186 },
      label: 'Juno points left or right?',
      say: 'Juno points this way… and that way!',
    },
    // replay extra
    {
      id: 'sign',
      kind: 'shape',
      theme: 'shapes',
      hit: { type: 'rect', x: SIGN[0] - 46, y: 440, w: 92, h: 80 },
      label: 'Round or square sign?',
      say: 'A round sign… and a square sign!',
    },
  ],
  draw(c) {
    let s = defs(hawaiiDefs());

    /* ---------------- the pink sunrise sky */
    s += islandSky('sunset', { glow: [160, 210, 230] });
    s += sun(160, 214, 34, { setting: true, mood: 'sleepy' });
    s += streakCloud(330, 96, 220, { color: '#FFF3F6', opacity: 0.85 }) + streakCloud(560, 150, 150, { color: '#FFF3F6', opacity: 0.7 }) + streakCloud(90, 120, 120, { color: '#FFF3F6', opacity: 0.7 });
    if (c.on('goose')) s += flyingGoose(GOOSE[0], GOOSE[1], GOOSE[2], { flip: true });

    /* ---------------- the far shield volcano and the caldera */
    s += farVolcano(520, RIM + 2, 920, 72, { time: 'sunset', steam: 0 });
    s += calderaWall(RIM, FLOOR, { time: 'sunset', seed: 5 });
    s += calderaFloor(FLOOR, 440, { time: 'sunset', seed: 9 });
    s += lavaLake(LAKE[0], LAKE[1], LAKE[2], LAKE[3], { fountain: c.on('fountain') ? 0.78 : 0, seed: 4, bubbles: 4 });
    s += oceanSteam(LAKE[0] + 84, LAKE[1] - 10, 0.95, { lean: 22 });
    VENTS.slice(0, c.pick('vents', 2, 3)).forEach(([x, y]) => (s += steamVent(x, y, 0.95, { puffs: 2, time: 'sunset' })));

    /* ---------------- the lookout on the near rim */
    s += rimAndDeck();
    s += treeFern(40, 456, 240, { curls: 2, flip: true });
    s += ohia(OHIA[0], OHIA[1], OHIA[2], { blossom: c.pick('blossoms', H.lehua, '#FFD45C'), blossoms: 7, flip: true });
    s += lookoutRail(180, 628, 474, { posts: 6, h: 54 });
    s += lavaRock(660, 498, 70, 34, { time: 'sunset', moss: true });
    s += lookoutSign(SIGN[0], SIGN[1], SIGN[2], { shape: c.pick('sign', 'round', 'square'), symbol: 'volcano' });
    s += fernClump(30, 606, 1.1) + fernClump(240, 612, 0.8, { flip: true });
    s += hibiscusBush(764, 606, 0.82, { flowers: 3 });

    /* ---------------- the friends */
    s += juno(JUNO[0], JUNO[1], { s: JUNO[2], pose: 'point', mood: 'joy', hat: '#B9F0C9', hatStyle: 'sun', flip: c.on('juno') });
    s += kiki(KIKI[0], KIKI[1], { s: KIKI[2], pose: 'wave', mood: 'joy', bag: H.weave, look: 0.4 });
    s += bramble(BRAMBLE[0], BRAMBLE[1], {
      s: BRAMBLE[2],
      pose: 'hold',
      mood: 'happy',
      hat: c.pick('hat', '#FF9FB8', '#FFD45C'),
      hatStyle: 'sun',
      holding: binoculars(0, -62, 0.9, '#8C7FB8'),
    });

    s += sparkle(560, 260, 7, '#FFF6E0') + sparkle(300, 210, 6, '#FFF6E0') + sparkle(40, 300, 5, '#FFF6E0') + sparkle(470, 200, 5, '#FFF6E0');
    return s;
  },
  sticker: {
    id: 'st-hw-1',
    name: 'Lookout Kiki',
    draw: () =>
      defs(hawaiiDefs()) +
      farVolcano(100, 120, 190, 56, { glow: true, flow: true, color: '#C9BCE6', ridges: false }) +
      path('M18 124Q100 104 182 124Q176 170 100 176Q24 170 18 124Z', url('hwHill'), stroke('#5FAE7E', 3)) +
      kiki(100, 192, { s: 1.04, pose: 'wave', mood: 'joy', shadow: false }) +
      sparkle(30, 40, 8, '#FFF3C8') +
      sparkle(176, 50, 7) +
      sparkle(170, 150, 6),
  },
};

