/**
 * Level 9 — Covered Wagon Trail.
 * Golden hour on the old wagon trail: the sun sinks behind the far mesas, the wind pump creaks
 * and long shadows stretch across the sand. Bramble pulls a colourful covered wagon with a
 * patchwork canvas along the dusty track while Juno rides up front. A quail family hurries
 * across, tumbleweeds bounce by, Hoot rests on the ranch fence and Dusty pops up to wave.
 * Practises colours, counting (chicks, tumbleweeds, fence rails), shapes, patterns, size,
 * position and left & right.
 */
import type { Level, Point } from '../../core/types.ts';
import { circle, darken, defs, path, rect, sparkle, stroke } from '../../art/kit.ts';
import { bramble, dusty, hoot, juno, quailFamily, quailPoints } from './characters.ts';
import {
  S,
  barrelCactus,
  canyonDefs,
  coveredWagon,
  desertFlower,
  desertGround,
  farMesas,
  flowerPatch,
  grassTuft,
  hoodoo,
  hotAirBalloon,
  pebbles,
  place,
  pricklyPear,
  railFence,
  rockArch,
  saguaro,
  sky,
  streakCloud,
  sun,
  trail,
  tumbleweed,
  windPump,
} from './props.ts';

/* ------------------------------------------------------------------ layout */

/** The covered wagon: base point (between the wheels) and scale. */
const WAGON: [number, number, number] = [400, 490, 1.1];
/** Wagon-local point → scene. */
const wp = (lx: number, ly: number): [number, number] => [WAGON[0] + lx * WAGON[2], WAGON[1] + ly * WAGON[2]];

/** Patchwork patches along the canvas (wagon-local centres). */
const PATCH_X = [-78, -39, 0, 39, 78];
const PATCH_Y = -130;
const PINK = '#FF9FC0';
const BLUE = '#8FD0FF';

const BRAMBLE: [number, number, number] = [650, 530, 0.9];

/** Quail family crossing the trail, walking left. */
const QUAIL = { x: 400, y: 574, s: 1.05, flip: true, spacing: 32 };

/** Tumbleweeds bouncing along on the left (the third only rolls in in the changed picture). */
const WEEDS: Array<[number, number, number, number]> = [
  [70, 552, 22, 8],
  [140, 570, 18, -6],
  [206, 536, 22, 12],
];
const weedPts = (count: number): Point[] => WEEDS.slice(0, count).map(([x, y]) => [x, y] as Point);

/** Ranch fence on the left, and the counting rails. */
const FENCE = { x0: 34, x1: 250, base: 424, h: 58, posts: 4 };
const railPts = (rails: number): Point[] => Array.from({ length: rails }, (_, r) => [FENCE.x0 + 30, FENCE.base - FENCE.h * (0.3 + r * (0.5 / Math.max(1, rails - 1)))] as Point);

/** The saguaro that grows (size) behind the fence. */
const CACTUS = { x: 92, base: 362 };

/** The wind pump against the setting sun. */
const PUMP: [number, number] = [684, 392];

const DUSTY: [number, number, number] = [726, 598, 0.8];

/* ------------------------------------------------------------------ local helpers */

/** A sewn-on canvas patch (wagon-local), with dashed stitches. */
function patch(lx: number, ly: number, color: string, rot: number): string {
  const ln = darken(color, 0.34);
  return g0(
    rect(-13, -13, 26, 26, 4, color, stroke(ln, 2.6)) + rect(-8.5, -8.5, 17, 17, 2.5, 'none', { ...stroke('#FFFFFF', 1.6), 'stroke-dasharray': '2.4 2.6' }) + circle(-6, -6, 2, '#FFFFFF', { opacity: 0.6 }),
    `translate(${lx} ${ly}) rotate(${rot})`,
  );
}

const g0 = (inner: string, transform: string): string => `<g transform="${transform}">${inner}</g>`;

/** A soft long golden-hour shadow stretching to the right of something standing at (x, y). */
const longShadow = (x: number, y: number, len: number, w: number): string =>
  path(`M${x - w} ${y}Q${x + len * 0.5} ${y - 4} ${x + len} ${y + 3}Q${x + len * 0.5} ${y + 9} ${x - w} ${y + 6}Z`, '#B9708A', { opacity: 0.16 });

/** A few birds heading home. */
function birds(): string {
  let d = '';
  for (const [x, y, w] of [
    [318, 96, 12],
    [344, 82, 9],
    [366, 104, 10],
  ])
    d += `M${x - w} ${y}q${w / 2} ${-w * 0.6} ${w} 0q${w / 2} ${-w * 0.6} ${w} 0`;
  return path(d, 'none', { ...stroke('#8B5E86', 2.6), opacity: 0.55 });
}

/* ------------------------------------------------------------------ level */

export const level9: Level = {
  id: 'sc-9',
  title: 'Covered Wagon Trail',
  findCount: 6,
  bigCount: 9,
  differences: [
    {
      id: 'wagon',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'rect', x: 278, y: 386, w: 252, h: 60 },
      label: 'Blue or pink wagon?',
      say: 'The wagon is blue… and pink!',
    },
    {
      id: 'quail',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 364, y: 500, w: 240, h: 85 },
      label: '3 chicks and 5 chicks',
      say: 'Three fluffy quail chicks… and five!',
      count: { a: quailPoints(QUAIL.x, QUAIL.y, { ...QUAIL, count: 3 }), b: quailPoints(QUAIL.x, QUAIL.y, { ...QUAIL, count: 5 }) },
    },
    {
      id: 'balloon',
      kind: 'add',
      theme: 'memory',
      hit: { type: 'rect', x: 110, y: 64, w: 82, h: 112 },
      label: 'Balloon or no balloon?',
      say: 'A hot-air balloon floats by… and now it is gone!',
    },
    {
      id: 'hat',
      kind: 'shape',
      theme: 'shapes',
      hit: { type: 'rect', x: BRAMBLE[0] - 58, y: 344, w: 116, h: 64 },
      label: 'Cowboy hat or sun hat?',
      say: 'Bramble wears a cowboy hat… and a floppy sun hat!',
    },
    {
      id: 'weeds',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 40, y: 506, w: 194, h: 79 },
      label: '2 tumbleweeds and 3',
      say: 'Two tumbleweeds… and three tumbleweeds!',
      count: { a: weedPts(2), b: weedPts(3) },
    },
    {
      id: 'pump',
      kind: 'direction',
      theme: 'left-right',
      hit: { type: 'rect', x: PUMP[0] - 96, y: 204, w: 194, h: 72 },
      label: 'Wind vane left or right?',
      say: 'The wind vane points this way… and that way!',
    },
    // big-kid set
    {
      id: 'patches',
      kind: 'pattern',
      theme: 'patterns',
      hit: { type: 'rect', x: 380, y: 318, w: 84, h: 56 },
      label: 'Patch pattern mix-up',
      say: 'Pink, blue, pink, blue… oops, the patches are mixed up!',
    },
    {
      id: 'rails',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 18, y: 372, w: 248, h: 58 },
      label: '2 fence rails and 3 rails',
      say: 'The fence has two rails… and three rails!',
      count: { a: railPts(2), b: railPts(3) },
    },
    {
      id: 'cactus',
      kind: 'size',
      theme: 'size',
      hit: { type: 'rect', x: CACTUS.x - 52, y: 214, w: 104, h: 142 },
      label: 'Tall or short cactus?',
      say: 'A tall cactus… and a short cactus!',
    },
    // replay extra
    {
      id: 'dusty',
      kind: 'position',
      theme: 'position',
      hit: { type: 'rect', x: 678, y: 480, w: 100, h: 90 },
      label: 'Dusty looks out or cheers?',
      say: 'Dusty shades his eyes… and cheers hooray!',
    },
  ],
  draw(c) {
    let s = defs(canyonDefs());

    /* ---------------- golden-hour sky */
    s += sky('sunset', { glow: [478, 252, 260] });
    s += sun(478, 252, 54, { setting: true, mood: 'calm' });
    s += streakCloud(330, 150, 240, { color: '#FFE0EC' }) + streakCloud(700, 96, 170, { color: '#FFEBDC' }) + streakCloud(250, 220, 150, { color: '#FFF1F4', opacity: 0.85 });
    s += birds();
    if (!c.on('balloon')) s += hotAirBalloon(150, 108, 0.5, { color: '#9CC9FF', stripe: '#FFE38A', stripes: 3, sandbags: 2 });

    /* ---------------- far mesas and the far trail country */
    s += farMesas(332, { time: 'sunset', seed: 17, height: 72 });
    s += rockArch(486, 346, 120, 74, { time: 'sunset', seed: 7, bands: 2 });
    s += hoodoo(560, 350, 64, { time: 'sunset', stack: 3 }) + hoodoo(278, 352, 50, { time: 'sunset', stack: 2, flip: true });
    s += desertGround(350, { time: 'sunset', seed: 23, wave: 10, tufts: 4, pebbles: 6 });

    /* ---------------- the growing saguaro, the wind pump and the fence */
    s += saguaro(CACTUS.x, CACTUS.base, c.pick('cactus', 126, 82), { arms: 2, flowers: 2 });
    s += saguaro(356, 372, 74, { arms: 1, shadow: false }) + saguaro(612, 376, 64, { arms: 2, shadow: false, flip: true });
    s += windPump(PUMP[0], PUMP[1], 156, { blades: 12, tail: '#6FB8F0', flip: c.on('pump') });
    s += railFence(FENCE.x0, FENCE.x1, FENCE.base, { posts: FENCE.posts, rails: c.pick('rails', 2, 3), h: FENCE.h });
    s += hoot(FENCE.x0 + (FENCE.x1 - FENCE.x0) * 0.667, FENCE.base - FENCE.h - 4, { s: 0.4, mood: 'happy', shadow: false });
    s += grassTuft(30, 430, 0.9) + grassTuft(262, 432, 0.8);

    /* ---------------- the dusty trail */
    s += trail(
      [
        [-20, 462, 22],
        [180, 474, 26],
        [400, 486, 30],
        [600, 498, 32],
        [820, 490, 32],
      ],
      { dir: 'across', color: '#FFE6CC', line: '#E8A48E' },
    );
    s += pebbles(5, 5, { x: 150, y: 470, w: 160, h: 16 }, ['#F7C2B4', '#FFD3B8', S.stone]);

    /* ---------------- the wagon, Juno up front, Bramble pulling */
    s += longShadow(WAGON[0] - 120, WAGON[1] - 2, 340, 10);
    s += coveredWagon(WAGON[0], WAGON[1], WAGON[2], { wood: c.pick('wagon', '#7FB5D9', '#F59BB4'), wheel: '#E58C72', spokes: 8 });
    const cols = [PINK, BLUE, PINK, BLUE, PINK];
    if (c.on('patches')) [cols[2], cols[3]] = [cols[3], cols[2]];
    s += place(PATCH_X.map((lx, i) => patch(lx, PATCH_Y + (i % 2 ? -6 : 4), cols[i], i % 2 ? 6 : -5)).join(''), WAGON[0], WAGON[1], WAGON[2]);
    const [jx, jy] = wp(92, -92);
    s += juno(jx, jy, { s: 0.48, pose: 'sit', mood: 'joy', shadow: false, bandana: S.brights[4] });
    // harness rope from the shaft to Bramble's hooves
    const [tx, ty] = wp(170, -36);
    const rope = `M${tx} ${ty}Q${tx + 26} ${ty + 22} ${BRAMBLE[0] - 8} ${BRAMBLE[1] - 46}`;
    s += path(rope, 'none', stroke(S.woodLine, 6)) + path(rope, 'none', stroke('#E9CFA4', 2.8));
    s += longShadow(BRAMBLE[0], BRAMBLE[1] - 2, 120, 40);
    s += bramble(BRAMBLE[0], BRAMBLE[1], { s: BRAMBLE[2], pose: 'hold', mood: 'joy', hat: '#F7B267', hatStyle: c.pick('hat', 'cowboy', 'sun'), bandana: '#FF7F9E' });

    /* ---------------- the foreground */
    s += quailFamily(QUAIL.x, QUAIL.y, { count: c.pick('quail', 3, 5), s: QUAIL.s, flip: QUAIL.flip, spacing: QUAIL.spacing });
    WEEDS.slice(0, c.pick('weeds', 2, 3)).forEach(([x, y, r, rot], i) => (s += tumbleweed(x, y, r, { rot, motion: true, seed: 3 + i * 4 })));
    s += flowerPatch(9, 4, { x: 250, y: 560, w: 110, h: 26 }, { s: 0.75 });
    s += pricklyPear(632, 600, 0.5, { pads: 5, flowers: 2, fruit: 1 }) + barrelCactus(786, 600, 0.5, { blooms: 3 });
    s += c.on('dusty') ? dusty(DUSTY[0], DUSTY[1], { s: DUSTY[2], pose: 'cheer', mood: 'joy', burrow: true }) : dusty(DUSTY[0], DUSTY[1], { s: DUSTY[2], pose: 'lookout', mood: 'happy', burrow: true });
    s += desertFlower(18, 600, 0.8, { kind: 'lupine' });

    s += sparkle(60, 40, 7, '#FFF6E0') + sparkle(470, 40, 6, '#FFF6E0') + sparkle(770, 220, 6, '#FFF6E0');
    return s;
  },
  sticker: {
    id: 'st-sc-9',
    name: 'Patchwork Wagon',
    draw: () => {
      let s = defs(canyonDefs());
      s += circle(100, 100, 86, '#FFE0C8', { opacity: 0.95 });
      s += coveredWagon(82, 158, 0.64, { wood: '#7FB5D9', wheel: '#E58C72' });
      s += place([-78, -39, 0, 39, 78].map((lx, i) => patch(lx, PATCH_Y + (i % 2 ? -6 : 4), i % 2 ? BLUE : PINK, i % 2 ? 6 : -5)).join(''), 82, 158, 0.64);
      s += juno(82 + 92 * 0.64, 158 - 92 * 0.64, { s: 0.3, pose: 'sit', mood: 'joy', shadow: false, bandana: S.brights[4] });
      s += sparkle(40, 50, 8, '#FFFFFF') + sparkle(160, 44, 6, '#FFFFFF');
      return s;
    },
  },
};
