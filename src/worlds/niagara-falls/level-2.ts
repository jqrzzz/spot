/**
 * Level 2 — Flower Clock Picnic.
 * A golden late afternoon in the park above the falls. The giant flower clock blooms on its bank,
 * the falls send up a soft plume of spray beyond the trees and the viewing tower glows in the warm
 * light. Chip shows his treasure from the river bank, Sage waves hello, Hoot flies a kite and Dusty
 * keeps a lookout, while the gulls hope for picnic crumbs.
 * Practises shapes, counting, position, left & right, colours and matching.
 */
import type { Level } from '../../core/types.ts';
import { circle, defs, sparkle } from '../../art/kit.ts';
import { butterflies, dusty, hoot, sage } from '../sunset-canyon/characters.ts';
import { chip, gullFlock, gullPoints } from './characters.ts';
import {
  N,
  bench,
  cloud,
  farTrees,
  floralClock,
  grapes,
  hedge,
  juiceCup,
  kite,
  lampPost,
  lawn,
  niagaraDefs,
  nfSky,
  parkTree,
  peachPoints,
  peaches,
  picnicBasket,
  picnicBlanket,
  sandwich,
  sprayPlume,
  sprayRainbow,
  sun,
  tulipRow,
  viewingTower,
} from './props.ts';

/* ------------------------------------------------------------------ layout */

const HZ = 196;
/** The flower clock (centre, radii). */
const CLOCK: [number, number, number, number] = [404, 318, 178, 72];
/** The kite (centre) and the paw holding its string. */
const KITE: [number, number] = [602, 104];
const HOOT: [number, number, number] = [612, 556, 0.74];
/** Picnic: blanket centre, peach pile. */
const BLANKET: [number, number] = [200, 506];
const PEACH: [number, number, number] = [198, 494, 20];
/** Gulls standing on the lawn hoping for crumbs. */
const GULLS: [number, number] = [700, 420];
const GULL_O = { s: 0.74, spread: 0.72, seed: 2, pose: 'stand' as const };
/** The tulip bed in front of the hedge. */
const TULIPS: [number, number, number] = [80, 230, 262];
/** Lamp post with a hanging flower basket. */
const LAMP: [number, number, number] = [722, 334, 1.06];
/** Characters. */
const CHIP: [number, number, number] = [392, 570, 0.88];
const SAGE: [number, number, number] = [500, 566, 0.74];
const DUSTY: [number, number, number] = [92, 396, 0.66];

export const level2: Level = {
  id: 'nf-2',
  title: 'Flower Clock Picnic',
  findCount: 4,
  bigCount: 8,
  differences: [
    {
      id: 'kite',
      kind: 'shape',
      theme: 'shapes',
      hit: { type: 'rect', x: KITE[0] - 50, y: KITE[1] - 48, w: 100, h: 94 },
      label: 'Diamond or heart kite?',
      say: "Hoot's kite is a diamond… and a heart!",
    },
    {
      id: 'sage-hat',
      kind: 'add',
      theme: 'matching',
      hit: { type: 'rect', x: SAGE[0] - 46, y: SAGE[1] - 132, w: 92, h: 58 },
      label: 'Sun hat or no hat?',
      say: 'Sage pops on a sun hat for the sunshine!',
    },
    {
      id: 'hands',
      kind: 'position',
      theme: 'position',
      hit: { type: 'ellipse', cx: CLOCK[0], cy: CLOCK[1], rx: CLOCK[2] * 0.6, ry: CLOCK[3] * 0.9 },
      label: 'Clock hands up or down?',
      say: 'The flower clock hands point up… and down!',
    },
    {
      id: 'gulls',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: GULLS[0] - 86, y: GULLS[1] - 74, w: 166, h: 92 },
      label: '2 gulls and 3 gulls',
      say: 'Two gulls… and three gulls waiting for crumbs!',
      count: { a: gullPoints(GULLS[0], GULLS[1], { ...GULL_O, count: 2 }), b: gullPoints(GULLS[0], GULLS[1], { ...GULL_O, count: 3 }) },
    },
    {
      id: 'dusty',
      kind: 'direction',
      theme: 'left-right',
      hit: { type: 'rect', x: DUSTY[0] - 50, y: DUSTY[1] - 104, w: 100, h: 100 },
      label: 'Dusty looks left or right?',
      say: 'Dusty looks this way… and that way!',
    },
    {
      id: 'chip-item',
      kind: 'shape',
      theme: 'matching',
      hit: { type: 'rect', x: CHIP[0] - 58, y: CHIP[1] - 104, w: 104, h: 86 },
      label: 'Stick or leaf?',
      say: 'Chip holds a stick… and then a leaf!',
    },
    {
      id: 'peaches',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: PEACH[0] - 2.4 * PEACH[2], y: PEACH[1] - 2.4 * PEACH[2], w: 6.9 * PEACH[2], h: 3.7 * PEACH[2] },
      label: '3 peaches and 4 peaches',
      say: 'Three peaches… and four peaches for the picnic!',
      count: { a: peachPoints(PEACH[0], PEACH[1], PEACH[2], 3), b: peachPoints(PEACH[0], PEACH[1], PEACH[2], 4) },
    },
    {
      id: 'tulips',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'rect', x: TULIPS[0] - 14, y: TULIPS[2] - 44, w: TULIPS[1] - TULIPS[0] + 28, h: 56 },
      label: 'Pink or yellow tulips?',
      say: 'The tulips are pink… and sunny yellow!',
    },
    // replay extra
    {
      id: 'basket',
      kind: 'remove',
      theme: 'nature',
      hit: { type: 'rect', x: LAMP[0] - 36, y: LAMP[1] - 156 * LAMP[2], w: 100, h: 94 },
      label: 'Flower basket or none?',
      say: 'A basket of flowers hangs on the lamp post!',
    },
  ],
  draw(c) {
    let s = defs(niagaraDefs());

    /* ---------------- golden sky, the far falls and the tower */
    s += nfSky('sunset');
    s += sun(496, 150, 30, { mood: 'happy', setting: true });
    s += cloud(330, 70, 0.4, { opacity: 0.9 }) + cloud(120, 48, 0.3, { opacity: 0.8 });
    s += sprayPlume(300, HZ - 4, 220, 96, { time: 'sunset', opacity: 0.7 });
    s += sprayRainbow(300, HZ - 2, 62, { time: 'sunset', opacity: 0.7, mistFeet: false });
    s += farTrees(HZ, { time: 'sunset', seed: 11, h: 28 });
    s += viewingTower(604, 206, 150, { soft: true, time: 'sunset' });

    /* ---------------- the park lawn, trees and the hedge */
    s += lawn(HZ + 6, { time: 'sunset', seed: 4 });
    s += parkTree(36, 296, 150, { time: 'sunset', seed: 2 });
    s += parkTree(770, 270, 132, { time: 'sunset', seed: 5, flip: true });
    s += hedge(196, 616, 250, 30, { time: 'sunset', flowers: N.flowers[1] });
    s += tulipRow(TULIPS[0], TULIPS[1], TULIPS[2], c.on('tulips') ? ['#FFD45C', '#FFE07A'] : ['#FF8FB1', '#FFA9C9'], { count: 7, s: 0.9 });

    /* ---------------- the giant flower clock */
    s += floralClock(CLOCK[0], CLOCK[1], CLOCK[2], CLOCK[3], { hour: c.pick('hands', 12, 6), minute: c.pick('hands', 0, 30), markers: ['#FFFFFF', '#FF8FB1', '#FFE07A'] });
    s += butterflies(CLOCK[0] - 150, CLOCK[1] - 70, { count: 2, s: 0.5, spread: 1, seed: 3 });

    /* ---------------- lamp post, bench and the lookout */
    s += lampPost(LAMP[0], LAMP[1], LAMP[2], { basket: c.on('basket') ? false : N.flowers[0] });
    s += bench(612, 392, 0.8, { color: N.brights[2] });
    s += dusty(DUSTY[0], DUSTY[1], { s: DUSTY[2], pose: 'lookout', mood: 'happy', flip: c.on('dusty'), look: c.on('dusty') ? -1 : 1, bandana: N.brights[2] });

    /* ---------------- gulls hoping for crumbs */
    s += gullFlock(GULLS[0], GULLS[1], { ...GULL_O, count: c.pick('gulls', 2, 3), flips: [true, false, true] });

    /* ---------------- the picnic */
    s += picnicBlanket(BLANKET[0], BLANKET[1], 250, 92, { color: N.brights[2], skew: 26 });
    s += picnicBasket(104, 500, 0.74, { cloth: N.brights[0] });
    s += peaches(PEACH[0], PEACH[1], PEACH[2], c.pick('peaches', 3, 4));
    s += grapes(112, 524, 0.6);
    s += sandwich(176, 540, 0.7, { rot: -8 }) + sandwich(300, 532, 0.62, { rot: 10 });
    s += juiceCup(150, 478, 0.6, N.brights[1]) + juiceCup(334, 478, 0.6, N.brights[3]);

    /* ---------------- the friends, and Hoot's kite high in the sky */
    s += kite(KITE[0], KITE[1], 0.94, { shape: c.pick('kite', 'diamond', 'heart'), color: N.brights[0], color2: N.brights[1], rot: -14, line: [HOOT[0] + 40, HOOT[1] - 88] });
    s += chip(CHIP[0], CHIP[1], { s: CHIP[2], pose: 'hold', mood: 'joy', item: c.pick('chip-item', 'stick', 'leaf'), scarf: N.brights[1] });
    s += sage(SAGE[0], SAGE[1], { s: SAGE[2], pose: 'wave', mood: 'joy', hat: c.on('sage-hat') ? N.coats[5] : false, hatStyle: 'sun', hatBand: N.brights[0] });
    s += hoot(HOOT[0], HOOT[1], { s: HOOT[2], pose: 'wave', mood: 'happy', look: 0.6, flip: false });

    /* ---------------- golden sparkles */
    s += sparkle(250, 136, 7, '#FFF3C8') + sparkle(470, 150, 6) + sparkle(36, 410, 6) + sparkle(760, 500, 7, '#FFF3C8');
    s += circle(560, 470, 2.6, '#FFFFFF', { opacity: 0.7 });
    return s;
  },
  sticker: {
    id: 'st-nf-2',
    name: 'Clockwork Chip',
    draw: () =>
      defs(niagaraDefs()) +
      circle(100, 100, 84, '#FFE9C4') +
      floralClock(100, 120, 72, 32, { hour: 3, minute: 0, markers: ['#FFFFFF', '#FF8FB1'] }) +
      chip(100, 176, { s: 0.6, pose: 'hold', mood: 'joy', item: 'leaf', shadow: false }) +
      sparkle(166, 46, 9, '#FFF3C8') +
      sparkle(30, 60, 7) +
      sparkle(176, 150, 6),
  },
};
