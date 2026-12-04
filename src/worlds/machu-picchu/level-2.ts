/**
 * Level 2 — Weaving Market Day.
 * A golden afternoon on the grassy plaza of the stone city. Freshly woven blankets dry on a line
 * between two poles, a stall under a striped awning sells baskets of mountain corn and potatoes,
 * and Luna the jaguar cub watches a blanket grow on the wooden loom. Pepper the tree frog plays a
 * tune, Lulu the baby llama carries a big ball of yarn, Snooze the sloth naps beside a pile of folded
 * blankets, and a curious llama peeks over the hill. The tall peak and the clouds watch it all.
 * Practises colours, nature, music, size, counting, emotions, left & right and patterns.
 */
import type { Level, Point } from '../../core/types.ts';
import { cloud, defs, path, sparkle, stroke } from '../../art/kit.ts';
import { luna, pepper, snooze } from '../rainforest-canopy/characters.ts';
import { grazer, lulu } from './characters.ts';
import {
  MC,
  TONES,
  basket,
  cloudSea,
  cloudSwirl,
  farPeaks,
  foldedStack,
  guitar,
  loom,
  lupine,
  marketStall,
  meadow,
  panPipes,
  peak,
  picchuDefs,
  picchuSky,
  pole,
  sagPoint,
  stackPoints,
  saddle,
  stoneHouse,
  sun,
  terraces,
  textile,
  yarnBall,
} from './props.ts';

/* ------------------------------------------------------------------ layout */

const TIME = 'sunset';
const T = TONES[TIME];

/** The washing line of blankets: left pole top, right pole top, sag. */
const LINE: [number, number, number, number, number] = [250, 150, 640, 142, 14];
const linePt = (t: number): Point => sagPoint(LINE[0], LINE[1], LINE[2], LINE[3], t, LINE[4]) as Point;
const BLANKETS: Array<[number, number, number]> = [
  [0.2, 84, 100],
  [0.5, 88, 108],
  [0.8, 84, 100],
];

const STALL: [number, number, number] = [600, 470, 0.85];
const TABLE_Y = STALL[1] - 62 * STALL[2];
const CORN: [number, number, number] = [550, TABLE_Y, 0.7];
const POTATO: [number, number, number] = [652, TABLE_Y, 0.7];
const LOOM: [number, number, number] = [100, 478, 0.82];
const LUNA: [number, number, number] = [212, 522, 0.68];
const PEPPER: [number, number, number] = [334, 596, 0.78];
const LULU: [number, number, number] = [462, 592, 0.96];
const STACK: [number, number, number] = [598, 592, 0.9];
const SNOOZE: [number, number, number] = [716, 594, 0.76];
const LLAMA: [number, number, number] = [722, 336, 0.6];

/* ------------------------------------------------------------------ level */

export const level2: Level = {
  id: 'mc-2',
  title: 'Weaving Market Day',
  findCount: 4,
  bigCount: 8,
  differences: [
    {
      id: 'colour',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'rect', x: linePt(0.5)[0] - 52, y: linePt(0.5)[1] - 6, w: 104, h: 128 },
      label: 'Pink or blue blanket?',
      say: 'The big blanket is pink… and blue!',
    },
    {
      id: 'llama',
      kind: 'add',
      theme: 'nature',
      hit: { type: 'rect', x: LLAMA[0] - 54, y: LLAMA[1] - 86, w: 98, h: 92 },
      label: 'Llama on the hill or none?',
      say: 'A curious llama peeks over the hill!',
    },
    {
      id: 'tune',
      kind: 'shape',
      theme: 'music',
      hit: { type: 'rect', x: PEPPER[0] - 46, y: PEPPER[1] - 92, w: 92, h: 80 },
      label: 'Pan pipes or little guitar?',
      say: 'Pepper plays the pan pipes… and a little guitar!',
    },
    {
      id: 'weave',
      kind: 'size',
      theme: 'size',
      hit: { type: 'rect', x: LOOM[0] - 44, y: 370, w: 88, h: 86 },
      label: 'Long or short weaving?',
      say: 'The weaving on the loom is short… and long!',
    },
    {
      id: 'stack',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: STACK[0] - 50, y: 496, w: 100, h: 88 },
      label: '3 blankets and 4 blankets',
      say: 'Three folded blankets… and four folded blankets!',
      count: { a: stackPoints(STACK[0], STACK[1], STACK[2], 3), b: stackPoints(STACK[0], STACK[1], STACK[2], 4) },
    },
    {
      id: 'corn',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'rect', x: CORN[0] - 40, y: CORN[1] - 76, w: 80, h: 62 },
      label: 'Yellow or purple corn?',
      say: 'Sunny yellow corn… and purple corn!',
    },
    {
      id: 'snooze',
      kind: 'expression',
      theme: 'emotions',
      hit: { type: 'rect', x: 660, y: 420, w: 124, h: 156 },
      label: 'Sleeping or wide awake?',
      say: 'Snooze is fast asleep… and now he is wide awake!',
    },
    {
      id: 'luna',
      kind: 'direction',
      theme: 'left-right',
      hit: { type: 'rect', x: LUNA[0] - 52, y: LUNA[1] - 126, w: 104, h: 134 },
      label: 'Luna turns left or right?',
      say: 'Luna turns this way… and that way!',
    },
    // replay extra
    {
      id: 'pattern',
      kind: 'pattern',
      theme: 'patterns',
      hit: { type: 'rect', x: linePt(0.8)[0] - 50, y: linePt(0.8)[1] - 6, w: 100, h: 120 },
      label: 'Zig-zags or diamonds?',
      say: 'Zig-zag stripes… and pretty diamonds!',
    },
  ],
  draw(c) {
    let s = defs(picchuDefs());

    /* ---------------- golden afternoon sky, far ranges and the peak */
    s += picchuSky({ time: TIME });
    s += sun(704, 112, 28, 'happy');
    s += cloud(470, 56, 0.34, { opacity: 0.95 }) + cloud(84, 46, 0.28, { opacity: 0.9 });
    s += farPeaks(270, { time: TIME, seed: 7, height: 140, peaks: 5 });
    s += peak(150, 324, 0.74, { time: TIME, terraces: true });
    s += cloudSea(286, { time: TIME, seed: 9, size: 28, swirls: 0 });
    s += cloudSwirl(64, 300, 0.42, { time: TIME });

    /* ---------------- the hill behind the plaza with its terraces */
    s += saddle(640, 278, 300, { time: TIME, depth: 160, spread: 110 });
    s += terraces(640, 352, 420, { rows: 2, rowH: 30, wallH: 16, inset: 30, bow: -4, time: TIME, tufts: false, seed: 5 });
    if (c.on('llama')) s += grazer(LLAMA[0], LLAMA[1], LLAMA[2], { flip: true, color: '#EBC59C', head: 'up', mood: 'happy', tassel: MC.weaves[0] });

    /* ---------------- the plaza */
    const plaza = 'M-10 356Q200 344 400 352Q600 360 810 348V610H-10Z';
    s += path(plaza, T.grass) + path(plaza.replace(/V610H-10Z$/, ''), 'none', stroke(T.grassLine, 3.4));
    s += path('M360 610C380 520 420 440 430 360L470 360C480 440 520 520 560 610Z', '#F6E3C9', { opacity: 0.85 });
    s += path('M392 560h40M412 500h34M430 440h26M440 396h20M470 520h30M466 456h26', 'none', { ...stroke('#D9BFA2', 3), opacity: 0.7 });
    s += stoneHouse(300, 358, 0.78, { time: TIME, windows: 2 });
    s += stoneHouse(522, 350, 0.64, { time: TIME, flip: true, windows: 1 });

    /* ---------------- blankets drying on the line */
    s += pole(LINE[0], 366, LINE[1], MC.weaves[1]) + pole(LINE[2], 356, LINE[3], MC.weaves[4]);
    s += path(`M${LINE[0]} ${LINE[1]}Q${(LINE[0] + LINE[2]) / 2} ${(LINE[1] + LINE[3]) / 2 + LINE[4] * 2} ${LINE[2]} ${LINE[3]}`, 'none', stroke(MC.ropeLine, 3));
    const cols: string[][] = [
      [MC.weaves[3], MC.weaves[2], MC.weaves[5], '#FFFFFF'],
      c.on('colour') ? [MC.weaves[4], MC.weaves[2], MC.weaves[0], '#FFFFFF'] : [MC.weaves[0], MC.weaves[2], MC.weaves[4], '#FFFFFF'],
      [MC.weaves[5], MC.weaves[1], MC.weaves[3], '#FFFFFF'],
    ];
    const pats = ['stripes', 'diamonds', c.pick('pattern', 'zigzag', 'diamonds')] as const;
    BLANKETS.forEach(([t, w, h], i) => {
      const [bx, by] = linePt(t);
      s += textile(bx, by - 2, w, h, { colors: cols[i], pattern: pats[i], pegs: true });
    });

    /* ---------------- the market stall */
    s += marketStall(STALL[0], STALL[1], STALL[2], { w: 240, awning: [MC.weaves[0], '#FFFFFF'], cloth: [MC.weaves[1], MC.weaves[4], MC.weaves[0], '#FFFFFF'] });
    s += basket(CORN[0], CORN[1], CORN[2], { kind: 'corn', count: 5, colors: c.pick('corn', [MC.corn], [MC.cornPurple]), band: MC.weaves[3] });
    s += basket(POTATO[0], POTATO[1], POTATO[2], { kind: 'potato', count: 7, colors: [MC.potatoPurple, MC.potatoRed, MC.potatoGold], band: MC.weaves[4] });

    /* ---------------- the loom corner */
    s += loom(LOOM[0], LOOM[1], LOOM[2], { woven: c.pick('weave', 0.32, 0.72), colors: [MC.weaves[4], MC.weaves[0], MC.weaves[2], '#FFFFFF'], pattern: 'zigzag' });
    s += basket(40, 512, 0.5, { kind: 'yarn', count: 5 });
    s += luna(LUNA[0], LUNA[1], { s: LUNA[2], pose: 'wave', mood: 'joy', flip: c.on('luna'), look: c.pick('luna', -0.6, 0.6) });

    /* ---------------- the front of the plaza */
    s += lupine(24, 596, 0.8, MC.flowers[0]) + lupine(52, 600, 0.7, MC.flowers[1]);
    s += meadow(3, 110, 250, 584, { count: 4, dy: 8 }) + meadow(8, 560, 660, 586, { count: 3, dy: 6 });
    s += foldedStack(STACK[0], STACK[1], STACK[2], { count: c.pick('stack', 3, 4), colors: [MC.weaves[4], MC.weaves[0], MC.weaves[3], MC.weaves[1]] });
    s += snooze(SNOOZE[0], SNOOZE[1], { s: SNOOZE[2], pose: c.pick('snooze', 'stand', 'wave'), mood: c.pick('snooze', 'sleepy', 'joy'), zzz: !c.on('snooze'), scarf: MC.weaves[5] });

    /* ---------------- the friends */
    const tune = c.on('tune') ? guitar(6, -64, 0.7, { rot: -28, color: MC.thatch }) : panPipes(4, -66, 0.92, { tubes: 6, tie: MC.weaves[0] });
    s += pepper(PEPPER[0], PEPPER[1], { s: PEPPER[2], pose: 'hold', mood: 'happy', holding: tune, bow: MC.weaves[1] });
    s += lulu(LULU[0], LULU[1], { s: LULU[2], pose: 'hold', mood: 'joy', holding: yarnBall(0, -68, 20, MC.weaves[0], { tail: true }), blanket: [MC.weaves[4], MC.weaves[2], '#FFFFFF'], pattern: 'diamonds', necklace: [MC.weaves[0], MC.weaves[2], MC.weaves[3], MC.weaves[5]] });

    s += sparkle(390, 300, 6, '#FFFFFF') + sparkle(560, 520, 6) + sparkle(260, 470, 5) + sparkle(30, 420, 6);
    return s;
  },
  sticker: {
    id: 'st-mc-2',
    name: 'Woolly Weaver Lulu',
    draw: () =>
      defs(picchuDefs()) +
      textile(56, 22, 70, 86, { colors: [MC.weaves[0], MC.weaves[2], MC.weaves[4], '#FFFFFF'], pattern: 'diamonds' }) +
      textile(150, 30, 62, 78, { colors: [MC.weaves[3], MC.weaves[1], MC.weaves[5], '#FFFFFF'], pattern: 'zigzag' }) +
      lulu(100, 192, { s: 0.72, pose: 'hold', mood: 'joy', holding: yarnBall(0, -68, 20, MC.weaves[0], { tail: true }), blanket: [MC.weaves[4], MC.weaves[2], '#FFFFFF'], pattern: 'diamonds', shadow: false }) +
      yarnBall(166, 178, 14, MC.weaves[4]) +
      sparkle(178, 128, 7) +
      sparkle(22, 140, 6),
  },
};
