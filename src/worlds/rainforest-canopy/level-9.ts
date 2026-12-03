/**
 * Level 9 — Ancient Stone Steps.
 * Deep in the jungle, morning sunbeams slant through the leaves onto two flights of old, mossy
 * stone steps. They climb to a little terrace with low walls, crumbly pillars and a simple stone
 * gateway. Explorers Luna (in her sun hat) and Mango (satchel and binoculars) have come to look
 * around: a bird's nest sits on a broken pillar, leaf-cutter ants march past with their leaves,
 * vines dangle from the canopy and a parrot keeps watch. Just old stonework and nature, with no
 * carvings and no symbols.
 * Practises shapes, position, size, counting (ants, eggs), left & right, colours and emotions.
 */
import type { Level, Point } from '../../core/types.ts';
import { darken, defs, ellipse, heart, lighten, linear, n, path, polar, rect, sparkle, stroke, url } from '../../art/kit.ts';
import { antPoints, antTrail, butterfly, explorerHat, luna, mango, parrot, zip } from './characters.ts';
import {
  J,
  bromeliad,
  farCanopy,
  fern,
  forestFloor,
  grassTuft,
  heliconia,
  jshadow,
  jungleDefs,
  jungleSky,
  jungleTree,
  leafCanopy,
  mist,
  monstera,
  mountains,
  mushrooms,
  nest,
  orchid,
  rock,
  ruinPillar,
  signpost,
  stoneSteps,
  stoneWall,
  vine,
} from './props.ts';

/* ------------------------------------------------------------------ layout */

const GROUND = 470;

/** Lower flight of steps (centre x, base, scale, steps, width) and the upper flight on top of it. */
const LOWER: [number, number, number, number, number] = [400, 598, 1.2, 5, 330];
const STEP_H = 24;
const lowerTop = LOWER[1] - LOWER[2] * (LOWER[3] * STEP_H + 6);
/** Top surface y of lower step i (0 = bottom). */
const stepTop = (i: number): number => LOWER[1] - LOWER[2] * ((i + 1) * STEP_H + 6);
const UPPER: [number, number, number, number, number] = [400, lowerTop, 0.8, 4, 220];
const TERRACE = UPPER[1] - UPPER[2] * (UPPER[3] * STEP_H + 6);

/** The stone gateway at the top of the stairs: centre x, pillar half-spacing, pillar scale. */
const GATE: [number, number, number] = [400, 48, 0.56];
const GATE_TOP = TERRACE - 3 * 40 * GATE[2];

/** The two low walls either side of the gateway: centre x, width, height. */
const WALL_L: [number, number, number] = [256, 108, 46];
const WALL_R: [number, number, number] = [544, 108, 46];
const WALL_TOP = TERRACE - WALL_L[2];

/** The tall pillar on the left (size difference: 4 or 3 blocks). */
const PILLAR: [number, number, number] = [70, 548, 0.84];
/** The broken pillar on the right with the nest. */
const BROKEN: [number, number, number] = [694, 524, 0.9];
const NEST: [number, number, number] = [696, BROKEN[1] - 3 * 40 * BROKEN[2] + 4, 1.5];
/** Egg slots in the nest (local), left to right. */
const EGGS: Point[] = [
  [-8, -15],
  [8, -15],
  [-23, -11],
  [23, -11],
];

/** The explorers. */
const LUNA: [number, number, number] = [318, stepTop(1), 0.8];
const HAT_STEP: [number, number] = [450, stepTop(2)];
const MANGO: [number, number, number] = [WALL_L[0], WALL_TOP + 2, 0.64];
const PARROT: [number, number, number] = [WALL_R[0] + 4, WALL_TOP + 2, 0.64];

/** Leaf-cutter ants marching along the front towards the steps. */
const ANTS: [number, number, number, number, number] = [34, 586, 190, 574, 0.86];
const ANT_LEAVES = [J.leaf, J.orchid, J.lime, J.leafDeep, J.lemon];

/** The vine dangling from the canopy on the right. */
const VINE: [number, number, number] = [742, 30, 250];

const SIGN: [number, number, number] = [184, 528, 0.95];
const FLY: [number, number] = [118, 246];

/* ------------------------------------------------------------------ local helpers */

/** Soft slanting sunbeams from the upper left. */
function sunbeams(): string {
  let s = '';
  for (const [x, w, op] of [
    [150, 60, 0.3],
    [270, 40, 0.24],
    [360, 70, 0.2],
    [520, 46, 0.18],
  ])
    s += path(`M${x} -10L${x + w} -10L${n(x + w + 260)} 610L${n(x + 260 - w * 0.4)} 610Z`, url('ra9Beam'), { opacity: op });
  return s;
}

/** The top of the gateway: a round arch of fitted stones or a flat stone lintel, resting on the pillars at y. */
function gateTop(cx: number, y: number, shape: 'arch' | 'flat'): string {
  const ln = J.stoneLine;
  let s = '';
  if (shape === 'arch') {
    const R = 72;
    const r = 46;
    const k = 7;
    for (let i = 0; i < k; i++) {
      const a0 = 180 + (180 * i) / k;
      const a1 = 180 + (180 * (i + 1)) / k;
      const [ox0, oy0] = polar(cx, y, R, a0);
      const [ox1, oy1] = polar(cx, y, R, a1);
      const [ix1, iy1] = polar(cx, y, r, a1);
      const [ix0, iy0] = polar(cx, y, r, a0);
      s += path(`M${n(ox0)} ${n(oy0)}A${R} ${R} 0 0 1 ${n(ox1)} ${n(oy1)}L${n(ix1)} ${n(iy1)}A${r} ${r} 0 0 0 ${n(ix0)} ${n(iy0)}Z`, i % 2 ? J.stone : lighten(J.stone, 0.25), stroke(ln, 3.2));
    }
    s += path(`M${cx - 58} ${y - 24}A62 62 0 0 1 ${cx - 14} ${y - 60}`, 'none', { ...stroke('#FFFFFF', 3), opacity: 0.45 });
    s += path(`M${cx - 44} ${y - 58}q10 -16 30 -16q16 -6 26 4q-12 8 -24 6q-18 6 -32 6Z`, J.moss, stroke(J.mossDeep, 2.4));
  } else {
    for (let i = 0; i < 3; i++) s += rect(cx - 74 + i * (148 / 3), y - 28, 148 / 3, 28, 6, i % 2 ? J.stone : lighten(J.stone, 0.25), stroke(ln, 3.2));
    s += path(`M${cx - 66} ${y - 20}h30`, 'none', { ...stroke('#FFFFFF', 3), opacity: 0.5 });
    s += path(`M${cx - 40} ${y - 26}q10 -10 24 -4q14 -8 26 0q-26 8 -50 4Z`, J.moss, stroke(J.mossDeep, 2.4));
  }
  return s;
}

/** A row of eggs (drawn before the nest so its rim hides their lower halves). */
function eggs(count: number): string {
  const [x, y, s] = NEST;
  let a = '';
  for (const [ex, ey] of EGGS.slice(0, count)) {
    const cx = x + ex * s;
    const cy = y + ey * s;
    a += ellipse(cx, cy, 8.5 * s, 12.5 * s, '#BDE7F2', stroke(darken('#BDE7F2', 0.36), 2.6)) + ellipse(cx - 3 * s, cy - 4 * s, 2 * s, 3 * s, '#FFFFFF', { opacity: 0.8 });
  }
  return a;
}

/* ------------------------------------------------------------------ level */

const antPts = (count: number): Point[] => antPoints(ANTS[0], ANTS[1], ANTS[2], ANTS[3], count, ANTS[4]).map(([x, y]) => [x, y] as Point);
const eggPts = (count: number): Point[] => EGGS.slice(0, count).map(([x, y]) => [NEST[0] + x * NEST[2], NEST[1] + y * NEST[2] - 4] as Point);

export const level9: Level = {
  id: 'ra-9',
  title: 'Ancient Stone Steps',
  findCount: 6,
  bigCount: 9,
  differences: [
    {
      id: 'gate',
      kind: 'shape',
      theme: 'shapes',
      hit: { type: 'rect', x: GATE[0] - 82, y: GATE_TOP - 84, w: 164, h: 96 },
      label: 'Round arch or flat top?',
      say: 'The stone gate has a round arch… and a flat top!',
    },
    {
      id: 'hat',
      kind: 'position',
      theme: 'position',
      hit: { type: 'rect', x: 266, y: 382, w: 218, h: 128 },
      label: 'Hat on Luna or on the step?',
      say: "Luna's sun hat is on her head… and on the step!",
    },
    {
      id: 'pillar',
      kind: 'size',
      theme: 'size',
      hit: { type: 'rect', x: 28, y: 396, w: 84, h: 70 },
      label: 'Tall or short pillar?',
      say: 'A tall stone pillar… and a short one!',
    },
    {
      id: 'ants',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 18, y: 526, w: 196, h: 58 },
      label: '4 ants and 5 ants',
      say: 'Four busy ants carry leaves… and five!',
      count: { a: antPts(4), b: antPts(5) },
    },
    {
      id: 'vine',
      kind: 'remove',
      theme: 'nature',
      hit: { type: 'rect', x: 708, y: 20, w: 70, h: 284 },
      label: 'Vine or no vine?',
      say: 'A long vine hangs down… and now it is gone!',
    },
    {
      id: 'butterfly',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'circle', cx: FLY[0], cy: FLY[1], r: 42 },
      label: 'Blue or orange butterfly?',
      say: 'The butterfly is blue… and orange!',
    },
    // big-kid extras
    {
      id: 'parrot',
      kind: 'add',
      theme: 'nature',
      hit: { type: 'rect', x: 504, y: 248, w: 76, h: 118 },
      label: 'Parrot or no parrot?',
      say: 'A parrot sits on the wall… and now it is gone!',
    },
    {
      id: 'sign',
      kind: 'direction',
      theme: 'left-right',
      hit: { type: 'rect', x: 124, y: 388, w: 120, h: 86 },
      label: 'Arrows point left or right?',
      say: 'The arrows point this way… and that way!',
    },
    {
      id: 'eggs',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 634, y: 360, w: 124, h: 84 },
      label: '2 eggs and 4 eggs',
      say: 'Two eggs in the nest… and four!',
      count: { a: eggPts(2), b: eggPts(4) },
    },
    {
      id: 'mango',
      kind: 'expression',
      theme: 'emotions',
      hit: { type: 'rect', x: 180, y: 150, w: 124, h: 118 },
      label: 'Laughing or heart eyes?',
      say: 'Mango is laughing… and has heart eyes!',
    },
  ],
  draw(c) {
    let s = defs(
      jungleDefs(),
      linear('ra9Beam', [
        [0, '#FFFDE8', 1],
        [0.7, '#FFFDE8', 0.4],
        [1, '#FFFDE8', 0],
      ]),
    );

    /* ---------------- misty jungle backdrop */
    s += jungleSky();
    s += mountains(250, { peaks: 3, height: 130, falls: 2, seed: 13 });
    s += mist(246, { h: 60 });
    s += farCanopy(296, { depth: 0, height: 46, emergents: 3, seed: 21 });
    s += mist(312, { h: 50, opacity: 0.85, seed: 7 });
    s += farCanopy(346, { depth: 1, height: 36, size: 34, seed: 14 });
    s += mist(372, { h: 40, opacity: 0.7, seed: 9 });
    s += forestFloor(GROUND, { seed: 17, wave: 8, tufts: false });

    /* framing trees and big leaves behind the stones */
    s += jungleTree(-30, 600, 620, { w: 250, vines: 1, seed: 11 });
    s += jungleTree(842, 600, 600, { w: 260, vines: 1, seed: 15, leaf: '#6CC995' });
    s += monstera(30, 486, 0.56, { leaves: 4 });
    s += heliconia(778, 478, 0.6, { bracts: 5, flip: true });

    /* ---------------- the terrace stonework */
    s += ruinPillar(164, TERRACE + 6, 0.62, { blocks: 3, broken: true, vine: true, flower: J.orchid });
    s += ruinPillar(636, TERRACE + 6, 0.62, { blocks: 2 });
    s += stoneWall(WALL_L[0], TERRACE, WALL_L[1], WALL_L[2], { seed: 3 });
    s += stoneWall(WALL_R[0], TERRACE, WALL_R[1], WALL_R[2], { seed: 6, flowers: J.lemon });
    // the gateway: two pillars and a round arch or flat top
    s += ruinPillar(GATE[0] - GATE[1], TERRACE + 2, GATE[2], { blocks: 3, moss: false }) + ruinPillar(GATE[0] + GATE[1], TERRACE + 2, GATE[2], { blocks: 3, moss: false });
    s += gateTop(GATE[0], GATE_TOP + 2, c.pick('gate', 'arch', 'flat'));
    // the two flights of steps
    s += stoneSteps(UPPER[0], UPPER[1], UPPER[2], { steps: UPPER[3], w: UPPER[4] });
    s += stoneSteps(LOWER[0], LOWER[1], LOWER[2], { steps: LOWER[3], w: LOWER[4], flowers: J.orchid });

    /* ---------------- explorers on the wall and the steps */
    s += mango(MANGO[0], MANGO[1], { s: MANGO[2], mood: c.pick('mango', 'joy', 'love'), bag: J.coral, binoculars: '#9FD3FF', shadow: false, flip: true });
    if (c.on('mango')) s += heart(214, 178, 10, '#FF7F9E', stroke('#C2506E', 2.4)) + heart(244, 166, 8, '#FF9DB4', stroke('#C2506E', 2.2));
    if (!c.on('parrot')) s += parrot(PARROT[0], PARROT[1], PARROT[2], { color: '#8FDC8A', head: J.coral, wing: J.lemon, flip: true, mood: 'happy' });

    const hatOn = !c.on('hat');
    s += luna(LUNA[0], LUNA[1], { s: LUNA[2], pose: 'wave', mood: 'joy', hat: hatOn ? '#FFEFC4' : false, bag: J.teal, look: 0.6 });
    if (!hatOn) {
      const hw = 34.4 * LUNA[2];
      s += jshadow(HAT_STEP[0], HAT_STEP[1], hw * 1.3, 4) + explorerHat(HAT_STEP[0], HAT_STEP[1] - hw * 0.4, hw, '#FFEFC4');
    }

    /* ---------------- left: the tall pillar, the signpost and the ant trail */
    s += ruinPillar(PILLAR[0], PILLAR[1], PILLAR[2], { blocks: c.pick('pillar', 4, 3) });
    s += signpost(SIGN[0], SIGN[1], SIGN[2], { boards: 2, dirs: c.pick('sign', ['left', 'right'], ['right', 'left']), icons: ['leaf', 'flower'] });
    s += fern(236, 604, 0.4, { fronds: 5, color: J.teal });
    s += antTrail(ANTS[0], ANTS[1], ANTS[2], ANTS[3], c.pick('ants', 4, 5), { s: ANTS[4], leaves: ANT_LEAVES });

    /* ---------------- right: the broken pillar and its nest */
    s += ruinPillar(BROKEN[0], BROKEN[1], BROKEN[2], { blocks: 3, broken: true });
    s += eggs(c.pick('eggs', 2, 4)) + nest(NEST[0], NEST[1], NEST[2], { eggs: 0 });
    s += zip(598, 404, { s: 0.56, pose: 'hover', mood: 'joy' });
    s += rock(590, 600, 74, 36, { flowers: J.orchid });
    s += mushrooms(532, 598, 0.7, { count: 3, color: J.coral });
    s += orchid(704, 606, 0.5, { blooms: 3, color: J.lilac }) + bromeliad(772, 604, 0.5, { flower: J.lemon, flip: true });
    s += grassTuft(276, 600, 0.6) + grassTuft(640, 530, 0.5, { flip: true });

    /* ---------------- canopy, vines, sunbeams, butterflies */
    s += leafCanopy({ depth: 70, seed: 5, vines: 2 });
    if (!c.on('vine')) s += vine(VINE[0], VINE[1], VINE[2], { seed: 4, flowers: J.orchid, leaves: 8 });
    s += sunbeams();
    s += butterfly(FLY[0], FLY[1], 1.1, { color: c.pick('butterfly', '#9FD3FF', '#FFB347'), pattern: 'spots', rot: -14 });
    s += butterfly(480, 200, 0.6, { color: J.lemon, pattern: 'eyes', rot: 16 });
    s += sparkle(320, 150, 6) + sparkle(560, 180, 5) + sparkle(430, 110, 7);
    return s;
  },
  sticker: {
    id: 'st-ra-9',
    name: 'Explorer Luna',
    draw: () =>
      defs(jungleDefs()) +
      stoneSteps(100, 196, 0.8, { steps: 2, w: 210 }) +
      luna(100, 154, { s: 0.8, pose: 'wave', mood: 'joy', hat: '#FFEFC4', bag: J.teal }) +
      sparkle(26, 52, 8) +
      sparkle(176, 62, 7),
  },
};
