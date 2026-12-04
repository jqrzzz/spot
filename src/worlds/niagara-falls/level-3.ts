/**
 * Level 3 — Rainbow Lights Night (finale).
 * The last night of the trip. From the lookout terrace the friends watch the great falls glow in
 * bands of rainbow light while fireworks burst over the gorge, the viewing tower and the arch
 * bridge twinkle, searchlights sweep the spray and a little night boat bobs on the river. Chip
 * cheers in his cosy scarf, Juno holds a glowing balloon and sleepy gulls doze on the railing.
 * Practises counting, shapes, colours, patterns, left & right, position and memory.
 */
import type { Level, Point } from '../../core/types.ts';
import { circle, defs, sparkle } from '../../art/kit.ts';
import { bramble, hoot, juno, sage } from '../sunset-canyon/characters.ts';
import { chip, gull } from './characters.ts';
import {
  N,
  archBridge,
  farTrees,
  firework,
  gorgeRiver,
  horseshoeFalls,
  lampPost,
  mist,
  moon,
  niagaraDefs,
  nfSky,
  nightBoat,
  partyBalloon,
  railing,
  spotBeam,
  stringLights,
  terrace,
  twinkles,
  viewingTower,
} from './props.ts';

/* ------------------------------------------------------------------ layout */

const HZ = 236;
const MOON: [number, number, number] = [84, 78, 28];
/** The extra firework that bursts in one picture. */
const FW: [number, number, number] = [612, 86, 42];
/** The big firework that changes size. */
const FW_BIG: [number, number, number] = [288, 98, 56];
/** The lit viewing tower (x, base, height) and its pod centre. */
const TOWER: [number, number, number] = [736, 338, 252];
const POD_Y = TOWER[1] - 262 * (TOWER[2] / 300);
/** The searchlight at the foot of the falls (lamp x, y, beam length), swinging left or right. */
const BEAM: [number, number, number] = [118, 398, 186];
/** The night boat on the river. */
const BOAT: [number, number, number] = [318, 386, 0.72];
/** The terrace railing (base y, height) and the sleepy gulls on it. */
const RAIL: [number, number] = [458, 56];
const GULL_S = 0.74;
const GULL_X = [604, 656, 708];
const gullFeet = (count: number): Point[] => GULL_X.slice(0, count).map((x) => [x, RAIL[0] - RAIL[1] + 2] as Point);
const gullCentres = (count: number): Point[] => gullFeet(count).map(([x, y]) => [x, y - 28 * GULL_S] as Point);
/** The friends on the terrace (x, ground y, scale). */
const SAGE: [number, number, number] = [104, 588, 0.78];
const BRAMBLE: [number, number, number] = [238, 590, 0.76];
const CHIP: [number, number, number] = [384, 594, 1.02];
const JUNO: [number, number, number] = [532, 590, 0.76];
const HOOT: [number, number, number] = [686, 576, 0.76];
/** Juno's balloon: its top, held in her raised paw. */
const BAL_S = 1.36;
const BALLOON: Point = [JUNO[0] - 53 * JUNO[2], JUNO[1] - 104 * JUNO[2] - 96 * BAL_S];

export const level3: Level = {
  id: 'nf-3',
  title: 'Rainbow Lights Night',
  findCount: 5,
  bigCount: 11,
  differences: [
    {
      id: 'firework',
      kind: 'add',
      theme: 'counting',
      hit: { type: 'circle', cx: FW[0], cy: FW[1], r: FW[2] + 10 },
      label: 'Two fireworks or three?',
      say: 'Pop! One more firework bursts in the sky!',
    },
    {
      id: 'moon',
      kind: 'shape',
      theme: 'shapes',
      hit: { type: 'circle', cx: MOON[0], cy: MOON[1], r: MOON[2] + 12 },
      label: 'Round moon or crescent?',
      say: 'The moon is a thin crescent… and round and full!',
    },
    {
      id: 'boat',
      kind: 'remove',
      theme: 'memory',
      hit: { type: 'rect', x: BOAT[0] - 58, y: BOAT[1] - 80, w: 116, h: 92 },
      label: 'Night boat or no boat?',
      say: 'A little night boat bobs on the river!',
    },
    {
      id: 'bramble-hat',
      kind: 'add',
      theme: 'matching',
      hit: { type: 'rect', x: BRAMBLE[0] - 48, y: BRAMBLE[1] - 166 * BRAMBLE[2] - 22, w: 96, h: 60 },
      label: 'Hat or no hat?',
      say: 'Bramble pops on a party hat!',
    },
    {
      id: 'tower',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'rect', x: TOWER[0] - 48, y: POD_Y - 30, w: 96, h: 64 },
      label: 'Pink or green tower top?',
      say: 'The tower top glows pink… and minty green!',
    },
    {
      id: 'gulls',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: GULL_X[0] - 34, y: RAIL[0] - RAIL[1] - 50, w: GULL_X[2] - GULL_X[0] + 68, h: 60 },
      label: '2 gulls and 3 gulls',
      say: 'Two sleepy gulls… and three sleepy gulls!',
      count: { a: gullCentres(2), b: gullCentres(3) },
    },
    {
      id: 'balloon',
      kind: 'shape',
      theme: 'shapes',
      hit: { type: 'rect', x: BALLOON[0] - 30 * BAL_S, y: BALLOON[1] - 6, w: 60 * BAL_S, h: 50 * BAL_S + 10 },
      label: 'Heart or star balloon?',
      say: "Juno's glowing balloon is a heart… and a star!",
    },
    {
      id: 'beam',
      kind: 'direction',
      theme: 'left-right',
      hit: { type: 'rect', x: BEAM[0] - 102, y: BEAM[1] - BEAM[2] - 18, w: 204, h: BEAM[2] + 28 },
      label: 'Light points left or right?',
      say: 'The searchlight swings this way… and that way!',
    },
    {
      id: 'scarf',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'rect', x: CHIP[0] - 50, y: CHIP[1] - 110 * CHIP[2], w: 100, h: 62 },
      label: 'Blue or orange scarf?',
      say: "Chip's cosy scarf is blue… and orange!",
    },
    {
      id: 'burst',
      kind: 'size',
      theme: 'size',
      hit: { type: 'circle', cx: FW_BIG[0], cy: FW_BIG[1], r: FW_BIG[2] + 8 },
      label: 'Big or small firework?',
      say: 'The pink firework is big… and then small!',
    },
    {
      id: 'hoot',
      kind: 'position',
      theme: 'position',
      hit: { type: 'rect', x: HOOT[0] - 88, y: HOOT[1] - 40 - 150 * HOOT[2], w: 176, h: 150 * HOOT[2] + 46 },
      label: 'Hoot flies or stands?',
      say: 'Hoot stands on the terrace… then flies up high!',
    },
  ],
  draw(c) {
    let s = defs(niagaraDefs());

    /* ---------------- starry sky, the moon and fireworks */
    s += nfSky('night', { stars: 46, starH: 0.42, seed: 9 });
    s += moon(MOON[0], MOON[1], MOON[2], { full: c.on('moon'), mood: 'sleepy' });
    s += firework(FW_BIG[0], FW_BIG[1], c.on('burst') ? 34 : FW_BIG[2], { color: N.lights[0], color2: '#FFF3B0' });
    s += firework(466, 62, 40, { color: N.lights[4], style: 'ring', rot: 10 });
    if (c.on('firework')) s += firework(FW[0], FW[1], FW[2], { color: N.lights[2], color2: '#FFFFFF', style: 'star', rot: 8 });

    /* ---------------- far bank, bridge and the lit tower */
    s += farTrees(HZ, { time: 'night', seed: 7, h: 26 });
    s += archBridge(-12, 196, 248, { rise: 56, color: '#8F86CE', soft: true, lights: N.lights });
    s += viewingTower(TOWER[0], TOWER[1], TOWER[2], { lit: true, pod: c.pick('tower', '#FFB8D6', '#A8F0C8'), time: 'night' });

    /* ---------------- the falls glowing in rainbow bands */
    s += horseshoeFalls(172, 690, [266, 232, 266], [358, 334, 358], { time: 'night', lights: N.lights, lightOpacity: 0.5, river: 14, seed: 6 });
    s += mist(170, 700, 356, { h: 66, seed: 4, time: 'night', opacity: 0.7 });
    s += gorgeRiver(350, { time: 'night', seed: 3, wavelets: 10 });
    s += spotBeam(BEAM[0], BEAM[1], BEAM[2], c.on('beam') ? -116 : -64, N.lights[1], { w: 30 });
    s += spotBeam(560, 392, 150, -98, N.lights[5], { w: 26 });
    if (!c.on('boat')) s += nightBoat(BOAT[0], BOAT[1], BOAT[2], { light: '#FFE69A' });

    /* ---------------- the lookout terrace, railing and lights */
    s += terrace(RAIL[0] - 8, { time: 'night' });
    s += railing(0, 800, RAIL[0], { h: RAIL[1], posts: 6, time: 'night' });
    s += gullFeet(c.pick('gulls', 2, 3))
      .map(([x, y], i) => gull(x, y, GULL_S, { pose: 'stand', mood: 'sleepy', flip: i === 1 }))
      .join('');
    s += lampPost(26, 600, 1.02, { lit: true }) + lampPost(774, 600, 1.02, { lit: true });
    s += stringLights(30, 416, 400, 420, 34, 7, N.lights, { bulb: 6 }) + stringLights(400, 420, 770, 416, 34, 7, N.lights.slice().reverse(), { bulb: 6 });

    /* ---------------- the friends */
    s += sage(SAGE[0], SAGE[1], { s: SAGE[2], pose: 'wave', mood: 'joy', pattern: 'spots' });
    s += bramble(BRAMBLE[0], BRAMBLE[1], { s: BRAMBLE[2], pose: 'cheer', mood: 'joy', hat: c.on('bramble-hat') ? N.brights[3] : false, hatStyle: 'sun', hatBand: N.lights[2] });
    s += chip(CHIP[0], CHIP[1], { s: CHIP[2], pose: 'cheer', mood: 'joy', scarf: c.pick('scarf', N.brights[2], N.brights[5]), scarfStripe: '#FFFFFF' });
    s += partyBalloon(BALLOON[0], BALLOON[1], BAL_S, { color: N.lights[0], shape: c.pick('balloon', 'heart', 'star'), string: 50 });
    s += juno(JUNO[0], JUNO[1], { s: JUNO[2], pose: 'wave', mood: 'joy', flip: true, look: 0.4 });
    s += c.on('hoot')
      ? hoot(HOOT[0], HOOT[1] - 40, { s: HOOT[2], pose: 'fly', mood: 'joy', look: -0.6, shadow: false })
      : hoot(HOOT[0], HOOT[1], { s: HOOT[2], pose: 'wave', mood: 'joy', look: -0.6 });

    /* ---------------- twinkles */
    s += twinkles(5, 12, { x: 20, y: 140, w: 760, h: 90 }, '#FFF3C8');
    s += sparkle(380, 180, 8, '#FFF3C8') + sparkle(40, 520, 6) + sparkle(770, 470, 6);
    return s;
  },
  sticker: {
    id: 'st-nf-3',
    name: 'Firework Chip',
    draw: () =>
      defs(niagaraDefs()) +
      circle(100, 100, 84, '#3E3A86') +
      firework(62, 62, 34, { color: N.lights[0] }) +
      firework(146, 58, 28, { color: N.lights[4], style: 'star' }) +
      chip(100, 182, { s: 0.6, pose: 'cheer', mood: 'joy', scarf: N.brights[2], scarfStripe: '#FFFFFF', shadow: false }) +
      sparkle(170, 128, 7, '#FFF3C8') +
      sparkle(30, 130, 6),
  },
};
