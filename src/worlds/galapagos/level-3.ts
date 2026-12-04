/**
 * Level 3 — Snorkel Lagoon Party (the finale).
 * A bright midday at a clear turquoise lagoon, seen half above and half below the water. Up top,
 * Tito floats on a raft with his snorkel mask, Bongo paddles beside him, Luna and a little
 * penguin wait on the black lava rocks with the snorkel gear and Zip zips about. Down below, sea
 * turtles glide, a ray flaps by, a sea lion twirls, a marine iguana nibbles seaweed and fish of
 * every colour join the party.
 * Practises noticing, colours, counting, position, feelings, shapes, patterns, left & right,
 * big & small and matching.
 */
import type { Level, Point } from '../../core/types.ts';
import { circle, cloud, darken, defs, ellipse, heart, n, path, rect, stroke } from '../../art/kit.ts';
import { coralFish, fishSchool, shelby } from '../coral-cove/characters.ts';
import { bubble, sand, seaGrass, starfish } from '../coral-cove/props.ts';
import { bongo, luna, zip } from '../rainforest-canopy/characters.ts';
import { frigatebird, galPenguin, marineIguana, ray, seaLion, tito } from './characters.ts';
import {
  GA,
  galapagosDefs,
  place,
  islandSky,
  islandSun,
  lagoon,
  lavaBoulder,
  lavaRocks,
  pencilUrchin,
  raft,
  seaLettuce,
  snorkelGear,
  sparkle,
  streakCloud,
  volcanoIsland,
} from './props.ts';

/* ------------------------------------------------------------------ layout */

/** The water line splitting the picture. */
const LINE = 236;

/** Tito on his raft (raft waterline centre, raft width; Tito scale). */
const RAFT: [number, number, number] = [372, 242, 210];
const TITO_S = 0.5;

/** The little penguin: standing on the rock, or swimming just below it. */
const PEN_ROCK: [number, number] = [246, 156];
const PEN_SWIM: [number, number] = [246, 300];

/** The snorkel gear on the rock (fins that match or not). */
const GEAR: [number, number, number] = [56, 156, 0.8];

/** The frigatebird gliding overhead (body centre, scale). */
const FRIGATE: [number, number, number] = [524, 70, 0.56];

/** The little cloud that changes shape (centre). */
const CLOUD: [number, number] = [362, 50];

/** The ray that changes colour (body centre, scale). */
const RAY: [number, number, number] = [626, 318, 0.62];

/** The big sea turtle (shell centre, scale) and her bubbles. */
const TURTLE: [number, number, number] = [292, 394, 0.72];
const BUBBLES: Array<[number, number, number]> = [
  [390, 350, 11],
  [404, 314, 14],
  [392, 274, 17],
];

/** The baby turtle that pops in. */
const BABY: [number, number, number] = [450, 498, 0.4];

/** The school of tiny fish that turns round (leader). */
const SCHOOL: [number, number] = [104, 452];

/** The reef fish that are counted (5 slots, the 5th only in the changed picture). */
const FISH: Array<[number, number, boolean]> = [
  [600, 436, false],
  [680, 424, true],
  [638, 480, false],
  [714, 472, true],
  [568, 486, false],
];
const FISH_COLORS = ['#FFB347', '#FF7FAE', '#6FD6A4', '#A98BFF', '#FFE070'];

/** The starfish on the sea floor (centre). */
const STAR: [number, number] = [736, 556];

const fishPts = (count: number): Point[] => FISH.slice(0, count).map(([x, y]) => [x, y] as Point);

/** The big turtle's own shell pattern (turtle-local, drawn over a plain shell): bold plate lines or big spots. */
function shellArt(x: number, y: number, s: number, dots: boolean): string {
  const shell = '#F2B880';
  const ln = darken(shell, 0.4);
  let a = '';
  if (dots)
    for (const [dx, dy, r] of [
      [0, -42, 9],
      [-36, -30, 8],
      [36, -30, 8],
      [-18, -6, 8],
      [20, -6, 8],
      [-58, -4, 6],
      [58, -4, 6],
    ] as const)
      a += circle(dx, dy, r, '#FFF1D6', stroke(ln, 2.4));
  else a += path('M-26 -50L-14 -26L14 -26L26 -50M-14 -26L-20 6M14 -26L20 6M-14 -26L-48 -22M14 -26L48 -22M-48 -22L-70 -6M48 -22L68 -6M-48 -22L-56 10M48 -22L54 10', 'none', stroke(ln, 4.4));
  return place(a, x, y, s);
}

/** A fluffy heart-shaped cloud centred on (x, y), half-width r (same shading as the kit cloud). */
const heartCloud = (x: number, y: number, r: number): string =>
  heart(x, y + 6, r, '#E4ECFF') + heart(x, y, r, '#FFFFFF') + ellipse(x - r * 0.44, y - r * 0.34, r * 0.3, r * 0.14, '#FFFFFF', { opacity: 0.9, transform: `rotate(-30 ${n(x - r * 0.44)} ${n(y - r * 0.34)})` });

/* ------------------------------------------------------------------ level */

export const level3: Level = {
  id: 'ga-3',
  title: 'Snorkel Lagoon Party',
  findCount: 5,
  bigCount: 11,
  differences: [
    {
      id: 'baby',
      kind: 'add',
      theme: 'nature',
      hit: { type: 'rect', x: BABY[0] - 46, y: BABY[1] - 34, w: 104, h: 64 },
      label: 'Baby turtle or no turtle?',
      say: 'A baby sea turtle swims along… and now it has paddled away!',
    },
    {
      id: 'ray',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'ellipse', cx: RAY[0], cy: RAY[1], rx: 76, ry: 44 },
      label: 'Blue or pink ray?',
      say: 'The ray is blue… and pink!',
    },
    {
      id: 'fish',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 532, y: 400, w: 216, h: 110 },
      label: '4 fish and 5 fish',
      say: 'Four fishy friends… and five!',
      count: { a: fishPts(4), b: fishPts(5) },
    },
    {
      id: 'penguin',
      kind: 'position',
      theme: 'position',
      hit: { type: 'rect', x: 202, y: 96, w: 92, h: 238 },
      label: 'On the rock or in the water?',
      say: 'The little penguin stands on the rock… and now it is swimming!',
    },
    {
      id: 'tito',
      kind: 'expression',
      theme: 'emotions',
      hit: { type: 'rect', x: 300, y: 110, w: 176, h: 130 },
      label: 'Sleepy or happy Tito?',
      say: 'Tito is having a sleepy float… and now he is waving hello!',
    },
    // big-kid extras
    {
      id: 'frigate',
      kind: 'remove',
      theme: 'nature',
      hit: { type: 'rect', x: FRIGATE[0] - 76, y: FRIGATE[1] - 30, w: 150, h: 60 },
      label: 'Flying bird or no bird?',
      say: 'A frigatebird glides over the lagoon… and now it has flown away!',
    },
    {
      id: 'cloud',
      kind: 'shape',
      theme: 'shapes',
      hit: { type: 'rect', x: CLOUD[0] - 54, y: CLOUD[1] - 34, w: 108, h: 76 },
      label: 'Puffy or heart cloud?',
      say: 'A puffy cloud… and a heart-shaped cloud!',
    },
    {
      id: 'shell',
      kind: 'pattern',
      theme: 'patterns',
      hit: { type: 'ellipse', cx: TURTLE[0], cy: TURTLE[1] - 14, rx: 58, ry: 34 },
      label: 'Lines or dots on the shell?',
      say: 'The turtle’s shell has lines… and dots!',
    },
    {
      id: 'school',
      kind: 'direction',
      theme: 'left-right',
      hit: { type: 'rect', x: SCHOOL[0] - 80, y: SCHOOL[1] - 60, w: 160, h: 120 },
      label: 'Fish swim left or right?',
      say: 'The little fish swim this way… and that way!',
    },
    {
      id: 'star',
      kind: 'size',
      theme: 'size',
      hit: { type: 'circle', cx: STAR[0], cy: STAR[1], r: 30 },
      label: 'Big or small starfish?',
      say: 'A big starfish… and a small one!',
    },
    {
      id: 'fins',
      kind: 'color',
      theme: 'matching',
      hit: { type: 'rect', x: 76, y: 110, w: 76, h: 62 },
      label: 'Same or different fins?',
      say: 'The flippers match… and now one is a different colour!',
    },
  ],
  draw(c) {
    let s = defs(galapagosDefs());

    /* ---------------- above the water: bright midday sky, the island and the sea */
    s += islandSky({ time: 'day' });
    s += islandSun(744, 58, 30, { mood: 'happy' });
    s += streakCloud(130, 40, 150, { opacity: 0.85 }) + streakCloud(660, 130, 120, { opacity: 0.7 });
    s += c.on('cloud') ? heartCloud(CLOUD[0], CLOUD[1] + 4, 40) : cloud(CLOUD[0], CLOUD[1] + 2, 0.64);
    s += volcanoIsland(610, LINE + 2, 0.5, { time: 'day', cap: true, cones: 1 });
    s += rect(-2, LINE - 26, 804, 30, 0, '#8FE3DC');
    if (!c.on('frigate')) s += frigatebird(FRIGATE[0], FRIGATE[1], FRIGATE[2], { pouch: 0.8 });

    /* ---------------- below the water: the clear lagoon, sunbeams and the sandy floor */
    s += lagoon(LINE, { rays: 5, seed: 8 });

    /* ---------------- the black lava shore on the left (its foot under the water) */
    s += lavaRocks(134, 150, 330, 470, { time: 'day', pools: 1, seed: 3 });
    s += rect(-12, LINE + 4, 320, 380, 0, '#6CCAD8', { opacity: 0.5 });
    s += seaLettuce(262, 410, 0.55, { flip: true }) + pencilUrchin(40, 300, 0.55, { color: '#FFB0C8' }) + seaLettuce(200, 520, 0.6);
    s += path(`M-10 ${LINE}q20 -6 40 0t40 0t40 0t40 0t40 0t40 0t40 0`, 'none', stroke('#FFFFFF', 5));
    s += sand(548, { seed: 6, wave: 14 });
    s += lavaBoulder(64, 600, 150, 70, { time: 'day' }) + lavaBoulder(158, 604, 90, 46, { time: 'day', flip: true });

    /* ---------------- sea floor plants and critters */
    s += seaLettuce(30, 556, 0.8) + seaLettuce(356, 566, 0.7, { flip: true }) + seaLettuce(560, 560, 0.6);
    s += seaGrass(612, 580, 0.8, '#8FD3A0', 5) + seaGrass(270, 586, 0.7, '#A6EBCB', 4, { flip: true });
    s += pencilUrchin(640, 566, 0.7, { color: GA.coral }) + pencilUrchin(300, 574, 0.6, { color: '#FF9E9E' });
    s += starfish(STAR[0], STAR[1], c.pick('star', 26, 14), '#FF9F7A', { rot: 12, mood: 'happy' });
    s += marineIguana(130, 532, 0.48, { pose: 'swim', mood: 'happy', color: '#9C97C0' });

    /* ---------------- the sea turtle, her bubbles and the baby */
    s += shelby(TURTLE[0], TURTLE[1], { pose: 'swim', s: TURTLE[2], mood: 'joy', shell: '#F2B880', shellPattern: 'plain' });
    s += shellArt(TURTLE[0], TURTLE[1], TURTLE[2], c.on('shell'));
    for (const [bx, by, br] of BUBBLES) s += bubble(bx, by, br);
    if (!c.on('baby')) s += shelby(BABY[0], BABY[1], { pose: 'swim', s: BABY[2], mood: 'happy', shell: '#9FD8A8' });

    /* ---------------- the ray, the sea lion and the fish */
    s += ray(RAY[0], RAY[1], RAY[2], { color: c.pick('ray', '#7FA8E8', '#F59AC2'), mood: 'happy', rot: -6 });
    s += seaLion(424, 440, 0.5, { pose: 'swim', mood: 'joy', flip: true });
    s += fishSchool(SCHOOL[0], SCHOOL[1], { count: 5, s: 1, spread: 0.85, seed: 3, flip: c.on('school'), colors: ['#FFE070', '#FFB347'] });
    FISH.slice(0, c.pick('fish', 4, 5)).forEach(([fx, fy, fl], i) => (s += coralFish(fx, fy, { s: 0.48, flip: fl, color: FISH_COLORS[i], stripes: 2, mood: i % 2 ? 'joy' : 'happy' })));

    /* ---------------- the little penguin: on the rock, or swimming below it */
    s += c.on('penguin') ? galPenguin(PEN_SWIM[0], PEN_SWIM[1], 0.82, { pose: 'swim', mood: 'joy', rot: 10, flip: true }) : galPenguin(PEN_ROCK[0], PEN_ROCK[1], 0.86, { mood: 'happy', flip: true });

    /* ---------------- Luna and the snorkel gear on the rock */
    s += snorkelGear(GEAR[0], GEAR[1], GEAR[2], { mask: GA.brights[0], fins: GA.brights[2], fins2: c.pick('fins', GA.brights[2], GA.brights[1]) });
    s += luna(166, 154, { s: 0.52, mood: 'happy', pose: 'wave', flower: GA.flowers[0] });

    /* ---------------- Tito floating on his raft, Bongo paddling beside him */
    const awake = c.on('tito');
    s += raft(RAFT[0], RAFT[1], RAFT[2], {
      top: tito(-6, -8, { s: TITO_S, pose: awake ? 'wave' : 'stand', mood: awake ? 'joy' : 'sleepy', mask: GA.brights[0], shadow: false }),
    });
    s += bongo(548, 246, { s: 0.6, pose: 'swim', mood: 'joy', flip: true, onHead: 'flower', topper: GA.flowers[1] });
    s += zip(560, 120, { s: 0.48, pose: 'hover', mood: 'joy', flip: true });

    /* ---------------- glints on the water */
    s += sparkle(300, 214, 6, '#FFFFFF') + sparkle(700, 226, 6, '#FFFFFF') + sparkle(470, 300, 5, '#FFFFFF');
    s += ellipse(760, 380, 4, 4, '#FFFFFF', { opacity: 0.6 }) + ellipse(520, 400, 3, 3, '#FFFFFF', { opacity: 0.6 });
    return s;
  },
  sticker: {
    id: 'st-ga-3',
    name: 'Snorkel Buddy Tito',
    draw: () =>
      defs(galapagosDefs()) +
      ellipse(100, 108, 86, 84, '#D8F6F4', { opacity: 0.95 }) +
      tito(86, 170, { s: 0.5, pose: 'wave', mood: 'joy', mask: GA.brights[0] }) +
      bubble(170, 60, 9) +
      bubble(156, 36, 6) +
      sparkle(34, 56, 8, '#FFE58A'),
  },
};
