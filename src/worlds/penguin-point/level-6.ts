/**
 * Level 6 — Snow Tractor Delivery.
 * Midnight in summer, and the sun has only dipped to sit on the edge of the sea. The little
 * snow tractor rumbles up to the research station hauling a sledge of supply crates, with
 * Puddle cheering in the cab. Flip waves by the mailbox, Squish waves from the snow, and a
 * weather balloon floats up past the windsock, the signpost, the mailbox and the fuel drums.
 * Practises colours, counting, weather, position, patterns and size.
 */
import type { Level, Point } from '../../core/types.ts';
import { circle, defs, g, linear, path, rect, sparkle, stroke } from '../../art/kit.ts';
import { flip, puddle, skuaFlock, squish } from './characters.ts';
import {
  PN,
  antennaMast,
  beacon,
  bay,
  cloud,
  drums,
  farBergs,
  farRange,
  iceberg,
  mailbox,
  midnightSun,
  pebbles,
  polarDefs,
  researchHut,
  signpost,
  skis,
  snowDrift,
  snowGround,
  snowTractor,
  streakCloud,
  sunGlitter,
  weatherBalloon,
  windsock,
} from './props.ts';
import type { SignBoard } from './props.ts';

/* ------------------------------------------------------------------ layout */

const HZ = 236;
const LAND = 298;
const SUN: [number, number, number] = [150, 202, 36];

/** The tractor (ground point under its tracks) and the crates on its sledge. */
const TRACTOR: [number, number, number] = [270, 522, 1];
const cratePts = (count: number): Point[] => Array.from({ length: count }, (_, i) => [TRACTOR[0] + (-206 + i * 40) * TRACTOR[2], TRACTOR[1] - 48 * TRACTOR[2]] as Point);

const HUT: [number, number, number] = [634, 432, 0.82];
const SIGN: [number, number, number] = [480, 462, 0.7];
const BOARDS: SignBoard[] = [
  { color: PN.blue, dir: 'right', icon: 'home' },
  { color: PN.pink, dir: 'left', icon: 'fish' },
  { color: PN.mint, dir: 'right', icon: 'snowflake' },
];
const signPts = (count: number): Point[] => Array.from({ length: count }, (_, i) => [SIGN[0], SIGN[1] + (-160 + i * 34) * SIGN[2]] as Point);

/* ------------------------------------------------------------------ local helpers */

/** Tractor tracks pressed into the snow behind the sledge. */
function tracks(): string {
  let d = '';
  for (let x = -10; x < 40; x += 14) d += `M${x} 524h8M${x + 4} 534h8`;
  return path('M-10 522Q20 520 40 520M-10 536Q20 534 40 534', 'none', { ...stroke('#E2CFE0', 7), opacity: 0.8 }) + path(d, 'none', { ...stroke('#CDB8D8', 2.4), opacity: 0.8 });
}

/** Puddle cheering in the cab window (driver-local coordinates, clipped to the window). */
function cabPuddle(): string {
  return `<g clip-path="url(#pp6Cab)">${puddle(0, 24, { s: 0.44, pose: 'cheer', mood: 'joy', shadow: false, earmuffs: PN.brights[2], bow: PN.pink })}</g>`;
}

/* ------------------------------------------------------------------ level */

export const level6: Level = {
  id: 'pp-6',
  title: 'Snow Tractor Delivery',
  findCount: 5,
  bigCount: 8,
  differences: [
    {
      id: 'tractor',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'rect', x: 174, y: 344, w: 204, h: 134 },
      label: 'Coral or mint tractor?',
      say: 'The snow tractor is coral… and mint green!',
    },
    {
      id: 'balloon',
      kind: 'add',
      theme: 'weather',
      hit: { type: 'rect', x: 560, y: 46, w: 100, h: 160 },
      label: 'Balloon or no balloon?',
      say: 'A weather balloon floats up… and now it is gone!',
    },
    {
      id: 'crates',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 40, y: 444, w: 124, h: 64 },
      label: '2 crates and 3 crates',
      say: 'Two crates on the sledge… and three!',
      count: { a: cratePts(2), b: cratePts(3) },
    },
    {
      id: 'windsock',
      kind: 'shape',
      theme: 'weather',
      hit: { type: 'rect', x: 424, y: 222, w: 78, h: 88 },
      label: 'Windy or still windsock?',
      say: 'The windsock blows out straight… and hangs down sleepy!',
    },
    {
      id: 'mailbox',
      kind: 'position',
      theme: 'position',
      hit: { type: 'rect', x: 496, y: 436, w: 100, h: 90 },
      label: 'Mailbox flag up or down?',
      say: 'The mailbox flag is up… and down!',
    },
    // big-kid extras
    {
      id: 'drums',
      kind: 'pattern',
      theme: 'patterns',
      hit: { type: 'rect', x: 670, y: 450, w: 112, h: 62 },
      label: 'Drum colour pattern',
      say: 'Blue, coral, blue… oops, the drum pattern changed!',
    },
    {
      id: 'signpost',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 438, y: 330, w: 84, h: 82 },
      label: '2 signs and 3 signs',
      say: 'Two arrows on the signpost… and three!',
      count: { a: signPts(2), b: signPts(3) },
    },
    {
      id: 'beacon',
      kind: 'size',
      theme: 'size',
      hit: { type: 'rect', x: 394, y: 422, w: 72, h: 163 },
      label: 'Tall or short beacon?',
      say: 'A tall marker beacon… and a short one!',
    },
  ],
  draw(c) {
    let s = defs(
      polarDefs(),
      linear('pp6Sky', [
        [0, '#93C6F0'],
        [0.5, '#D7D2F4'],
        [0.85, '#FFD6C6'],
        [1, '#FFE6C4'],
      ]),
      `<clipPath id="pp6Cab"><rect x="-32" y="-28" width="64" height="46" rx="6"/></clipPath>`,
    );

    /* ---------------- the midnight sky and the sun skimming the sea */
    s += rect(-10, -10, 820, HZ + 20, 0, 'url(#pp6Sky)');
    s += skuaFlock(300, 64, { count: 3, s: 0.42, seed: 7 });
    s += streakCloud(380, 84, 230, { color: '#FFF6F4', shade: '#EBD9F0' }) + streakCloud(250, 150, 160, { color: '#FFF6F4', shade: '#F6D8DA', opacity: 0.85 }) + cloud(720, 60, 0.34, { shade: '#EADFF6' });
    s += farRange(HZ, { seed: 11, height: 74, time: 'sunset' });
    s += midnightSun(SUN[0], SUN[1], SUN[2], { mood: 'calm' });
    s += bay(HZ, { time: 'sunset', wavelets: 6, seed: 3 });
    s += sunGlitter(SUN[0], HZ, { len: 60, w: 52 });
    s += farBergs(HZ, { seed: 2, count: 2, time: 'sunset' });
    s += iceberg(350, 268, 0.3, { shape: 'arch', time: 'sunset', glint: false }) + iceberg(742, 262, 0.26, { shape: 'twin', time: 'sunset', glint: false });

    /* weather balloon on its way up */
    if (!c.on('balloon')) s += weatherBalloon(610, 92, 0.74, { color: PN.pink, mood: 'joy', string: 60, box: PN.lemon });

    /* ---------------- the snowy plateau */
    s += snowGround(LAND, { wave: 10, seed: 15 });

    /* the research station */
    s += antennaMast(774, 430, 176, { stripes: 4, dish: true });
    s += researchHut(HUT[0], HUT[1], HUT[2], { portholes: 3, chimney: 2, sign: 'fish', lamp: 'on', dish: true });
    s += windsock(434, 324, 0.72, { color: PN.hut, droop: c.pick('windsock', 0, 1) });
    s += signpost(SIGN[0], SIGN[1], SIGN[2], { boards: BOARDS.slice(0, c.pick('signpost', 2, 3)), top: 'star' });
    s += drums(726, 504, 0.8, { count: 3, colors: c.on('drums') ? [PN.blue, PN.hut, PN.hut] : [PN.blue, PN.hut, PN.blue] });
    s += skis(44, 392, 0.5, { color: PN.brights[3] });
    s += beacon(132, 372, 0.55, { color: PN.hut, lit: true });

    /* ---------------- the delivery */
    s += tracks();
    s += snowTractor(TRACTOR[0], TRACTOR[1], TRACTOR[2], {
      color: c.pick('tractor', PN.hut, PN.mint),
      sled: c.pick('crates', 2, 3),
      driver: cabPuddle(),
      flag: PN.brights[4],
      beacon: PN.lemon,
      puffs: 3,
    });

    /* ---------------- the front: beacon, mailbox, Squish */
    s += beacon(430, 588, c.pick('beacon', 1, 0.7), { color: PN.brights[3], stripes: 4, lit: true });
    s += snowDrift(430, 598, 74, 24, { sparkle: false });
    s += mailbox(536, 590, 1.02, { color: PN.blue, flag: c.pick('mailbox', 'up', 'down'), letters: c.pick('mailbox', 2, 0) });
    s += flip(632, 562, { s: 0.74, pose: 'wave', mood: 'joy', look: -1, scarf: PN.lemon, backpack: PN.mint });
    s += squish(236, 594, { s: 0.55, pose: 'wave', mood: 'joy', bow: PN.brights[0] });
    s += pebbles(740, 592, 0.7, { count: 5 }) + pebbles(30, 590, 0.5, { count: 3 });

    s += g(sparkle(370, 560, 6) + sparkle(700, 540, 7) + sparkle(110, 420, 6) + sparkle(520, 270, 5));
    return s;
  },
  sticker: {
    id: 'st-pp-6',
    name: 'Tractor Puddle',
    draw: () =>
      defs(polarDefs(), `<clipPath id="pp6Cab"><rect x="-32" y="-28" width="64" height="46" rx="6"/></clipPath>`) +
      circle(100, 104, 86, '#FFE9DC', { opacity: 0.9 }) +
      snowTractor(102, 178, 0.8, { color: PN.hut, driver: cabPuddle(), flag: PN.brights[4], puffs: 2, sled: false }) +
      sparkle(28, 62, 8) +
      sparkle(176, 40, 6),
  },
};
