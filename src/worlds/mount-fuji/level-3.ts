/**
 * Level 3 — Summer Festival Night (the finale).
 * A warm summer night on the lake shore. Fireworks bloom over the dark lake in every colour (one
 * even makes a heart!) and shimmer back from the water, while the moon rests just above Mount
 * Fuji's snowy summit. Strings of glowing lanterns hang overhead and two little stalls sell
 * shaved ice and candy apples. Ren rows a lantern boat, Goldie leaps for joy, Dumpling waves his
 * candy floss, Pon hugs a festival treat and Suki cheers at every bang.
 * Practises colours, shapes, counting, left and right, sequences, size and memory.
 */
import type { Level } from '../../core/types.ts';
import { defs, ellipse, sparkle, stroke } from '../../art/kit.ts';
import { lanternString, lanternStringPoints, moon } from '../lantern-valley/props.ts';
import type { LanternOpts } from '../lantern-valley/props.ts';
import { dumpling, goldie, ren, suki } from '../lantern-valley/characters.ts';
import { pon } from './characters.ts';
import {
  F,
  candyApple,
  candyFloss,
  festivalStall,
  foothills,
  fuji,
  fujiDefs,
  fujiReflection,
  fujiSky,
  lake,
  lakeFirework,
  lightStreak,
  meadowBits,
  ripples,
  rowBoat,
  shavedIce,
  shore,
  stallGoodsPoints,
  stars,
  tower,
} from './props.ts';

/* ------------------------------------------------------------------ layout */

const T = 'night' as const;
const WL = 296;
const SHORE = 404;
/** The mountain: x, base, width, height. */
const FUJI: [number, number, number, number] = [400, WL + 2, 680, 196];
const MOON: [number, number, number] = [400, 62, 28];
/** Fireworks: x, y, radius. */
const BIG: [number, number, number] = [150, 198, 58];
const HEART: [number, number, number] = [640, 196, 50];
const BOAT: [number, number, number] = [452, 382, 0.56];
const GOLDIE: [number, number, number] = [300, 372, 0.5];
const STALL_L: [number, number, number] = [116, 572, 0.78];
const STALL_R: [number, number, number] = [684, 572, 0.78];
const DUMPLING: [number, number, number] = [278, 592, 0.7];
const PON: [number, number, number] = [414, 596, 1.08];
const SUKI: [number, number, number] = [548, 590, 0.7];

/** Lantern strings across the top: [x0, y0, x1, y1, sag]. */
const STRING_L: [number, number, number, number, number] = [-10, 16, 330, 16, 36];
const STRING_R: [number, number, number, number, number] = [470, 16, 810, 16, 36];
const LS = 0.7;
const leftLanterns = (count: number): LanternOpts[] =>
  [F.red, F.gold, '#FF9EC4', '#A9C8FF', F.red].slice(0, count).map((color) => ({ color, lit: true, glow: false, shape: 'round' as const }));
const rightLanterns = (odd: boolean): LanternOpts[] =>
  ['#FF9EC4', F.gold, odd ? '#5C8CF0' : '#FF9EC4', F.gold, '#FF9EC4'].map((color) => ({ color, lit: true, glow: false, shape: 'oval' as const }));
const SEQ = lanternStringPoints(...STRING_R, rightLanterns(false), { s: LS })[2];

/* ------------------------------------------------------------------ level */

export const level3: Level = {
  id: 'mf-3',
  title: 'Summer Festival Night',
  findCount: 5,
  bigCount: 11,
  differences: [
    {
      id: 'big',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'rect', x: 84, y: 132, w: 132, h: 250 },
      label: 'Pink or green firework?',
      say: 'The big firework is pink… and then green!',
    },
    {
      id: 'moon',
      kind: 'shape',
      theme: 'shapes',
      hit: { type: 'circle', cx: MOON[0], cy: MOON[1], r: 40 },
      label: 'Round or crescent moon?',
      say: 'A round full moon… and a thin crescent moon!',
    },
    {
      id: 'awning',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'rect', x: 586, y: 406, w: 194, h: 60 },
      label: 'Red or blue curtain?',
      say: 'The candy apple stall is red… and blue!',
    },
    {
      id: 'heart',
      kind: 'shape',
      theme: 'shapes',
      hit: { type: 'rect', x: 584, y: 138, w: 112, h: 240 },
      label: 'Ring or heart firework?',
      say: 'Pop! A round ring… and a heart firework!',
    },
    {
      id: 'goldie',
      kind: 'add',
      theme: 'nature',
      hit: { type: 'ellipse', cx: GOLDIE[0] - 8, cy: GOLDIE[1] - 10, rx: 64, ry: 52 },
      label: 'Goldie jumps or hides?',
      say: 'Splash! Goldie jumps up to see the fireworks.',
    },
    // replay extras
    {
      id: 'boat',
      kind: 'direction',
      theme: 'left-right',
      hit: { type: 'rect', x: 396, y: 304, w: 112, h: 96 },
      label: 'Rowing left or right?',
      say: 'Ren rows one way… and then the other way!',
    },
    {
      id: 'lanterns',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 20, y: 28, w: 290, h: 94 },
      label: '4 lanterns and 5 lanterns',
      say: 'Four glowing lanterns… and five glowing lanterns!',
      count: { a: lanternStringPoints(...STRING_L, leftLanterns(4), { s: LS }), b: lanternStringPoints(...STRING_L, leftLanterns(5), { s: LS }) },
    },
    {
      id: 'treat',
      kind: 'shape',
      theme: 'memory',
      hit: { type: 'circle', cx: PON[0], cy: PON[1] - 52 * PON[2], r: 48 },
      label: 'Candy apple or shaved ice?',
      say: 'Pon has a candy apple… and then a shaved ice!',
    },
    {
      id: 'floss',
      kind: 'size',
      theme: 'size',
      hit: { type: 'circle', cx: DUMPLING[0] + 64 * DUMPLING[2], cy: DUMPLING[1] - 168 * DUMPLING[2], r: 38 },
      label: 'Big or small candy floss?',
      say: 'Dumpling’s candy floss is big… and then small!',
    },
    {
      id: 'ice',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 44, y: 466, w: 144, h: 62 },
      label: '3 shaved ices and 4 ices',
      say: 'Three shaved ices… and four shaved ices!',
      count: { a: stallGoodsPoints(STALL_L[0], STALL_L[1], STALL_L[2], 'ice', 3), b: stallGoodsPoints(STALL_L[0], STALL_L[1], STALL_L[2], 'ice', 4) },
    },
    {
      id: 'pattern',
      kind: 'color',
      theme: 'sequences',
      hit: { type: 'circle', cx: SEQ[0], cy: SEQ[1] + 4, r: 40 },
      label: 'Pink or blue lantern?',
      say: 'Pink, yellow, pink, yellow… one lantern turned blue!',
    },
  ],
  draw(c) {
    let s = defs(fujiDefs());

    /* night sky, the moon and the mountain */
    s += fujiSky({ time: T });
    s += stars(5, 26, { x: 20, y: 110, w: 760, h: 150 });
    s += moon(MOON[0], MOON[1], MOON[2], { full: !c.on('moon') });
    s += fuji(FUJI[0], FUJI[1], FUJI[2], FUJI[3], { time: T, snow: 0.3 });
    s += foothills(WL + 2, { h: 28, seed: 9, time: T });
    s += tower(752, WL, 0.4, { soft: '#5E62AC' });

    /* the lake with the mountain and the fireworks mirrored in it */
    s += lake(WL, SHORE + 20, { time: T });
    s += fujiReflection(FUJI[0], WL + 2, FUJI[2], FUJI[3], { time: T, squash: 0.5, opacity: 0.45 });
    s += lakeFirework(512, 206, 42, WL, { style: 'willow', color: '#FFE38A', color2: '#FFC46B', rays: 14 });
    s += lakeFirework(292, 214, 30, WL, { style: 'burst', color: '#A9C8FF', color2: '#FFFFFF', rays: 12 });
    const big = c.pick('big', ['#FF8FB8', '#FFD0E2'], ['#7FE0A8', '#D8F79A']);
    s += lakeFirework(BIG[0], BIG[1], BIG[2], WL, { style: 'peony', color: big[0], color2: big[1], rays: 18, trail: true });
    s += lakeFirework(HEART[0], HEART[1], HEART[2], WL, { style: 'ring', color: '#FF7FA8', color2: '#FFD0E0', rays: 16, heart: c.on('heart') });
    s += ripples(13, 8, { x: 40, y: WL + 16, w: 720, h: 96 }, '#9EA4EA', 0.55);
    s += lightStreak(120, WL + 30, SHORE - 6, '#FFD98A', 16, 0.3) + lightStreak(690, WL + 30, SHORE - 6, '#FFB3CE', 16, 0.3);

    /* Ren's lantern boat and Goldie */
    s += rowBoat(BOAT[0], BOAT[1], BOAT[2], { color: F.brights[2], rim: '#FFFFFF', lantern: F.gold, time: T, flip: c.on('boat'), rider: ren(0, -14, { s: 0.56, pose: 'wave', mood: 'joy', shadow: false }) });
    if (c.on('goldie')) s += goldie(GOLDIE[0], GOLDIE[1], { s: GOLDIE[2], pose: 'jump', mood: 'joy', water: '#7C82D0' });

    /* the festival shore */
    s += shore(SHORE, { time: T, seed: 3, wave: 6 });
    s += meadowBits(12, { x: 20, y: 440, w: 760, h: 140 }, { tufts: 8, flowers: 6, time: T });
    s += festivalStall(STALL_L[0], STALL_L[1], STALL_L[2], { goods: 'ice', count: c.pick('ice', 3, 4), awning: '#7FB8FF', roof: '#F2A7C4', lantern: F.red, lit: true, colors: ['#FF8FB1', '#9BE3B4', '#FFD45C', '#B9A4FF'] });
    s += festivalStall(STALL_R[0], STALL_R[1], STALL_R[2], { goods: 'apples', count: 5, awning: c.pick('awning', F.red, '#6FA8F0'), trim: F.gold, roof: '#9DB6F2', lantern: F.gold, lit: true, colors: ['#F26A7E', '#FF9E5C'] });

    /* friends watching the show */
    s += dumpling(DUMPLING[0], DUMPLING[1], { s: DUMPLING[2], pose: 'wave', mood: 'joy', look: -0.6, holding: candyFloss(64, -98, 1, { size: c.pick('floss', 'big', 'small') }) });
    s += suki(SUKI[0], SUKI[1], { s: SUKI[2], pose: 'wave', mood: 'joy', look: 0.6, flower: '#FFC4D8' });
    const treat = c.on('treat') ? shavedIce(0, -12, 0.98, { syrup: '#9BE3B4', cup: F.brights[0], spoon: false }) : candyApple(0, -12, 1.12, { color: '#F26A7E' });
    s += pon(PON[0], PON[1], { s: PON[2], pose: 'hold', mood: 'joy', scarf: F.brights[0], holding: treat });

    /* lantern strings overhead and fireflies */
    s += lanternString(...STRING_L, leftLanterns(c.pick('lanterns', 4, 5)), { s: LS, rope: '#B7A6D8' });
    s += lanternString(...STRING_R, rightLanterns(c.on('pattern')), { s: LS, rope: '#B7A6D8' });
    s += sparkle(360, 470, 5, '#FFF3A8') + sparkle(470, 440, 4, '#FFF3A8') + sparkle(230, 450, 4, '#FFF3A8') + sparkle(620, 520, 5, '#FFF3A8');
    return s;
  },
  sticker: {
    id: 'st-mf-3',
    name: 'Heart Firework',
    draw: () =>
      defs(fujiDefs()) +
      ellipse(100, 100, 92, 92, '#3F4392', stroke('#2F3172', 4)) +
      lakeFirework(100, 76, 54, 200, { heart: true, color: '#FF7FA8', color2: '#FFD0E0', reflect: false }) +
      fuji(100, 176, 150, 62, { time: 'night', snow: 0.4, drips: 5 }) +
      ellipse(100, 178, 76, 12, '#575AAE') +
      sparkle(30, 40, 7, '#FFF3C8') +
      sparkle(170, 150, 6, '#FFF3C8'),
  },
};
