/**
 * Level 3 — Sunrise Above the Clouds (finale).
 * Dawn on the very top terrace of the mountain. The sun peeks up out of a pink-and-gold sea of
 * clouds, a rainbow arches over the valley and a great condor glides past the tall peak. Everyone
 * has come for a happy music party: Bongo beats a big drum, Snooze plays the pan pipes, Lulu
 * cheers in her pom-pom necklace, Luna dances, Pepper hops, Mango sings from a post and Zip zooms
 * between the flags, while two baby llamas frolic on the terrace and baskets of corn and potatoes
 * wait for the breakfast feast.
 * Practises weather, shapes, left & right, colours, counting, nature, matching, patterns, emotions
 * and size.
 */
import type { Level, Point } from '../../core/types.ts';
import { defs, sparkle } from '../../art/kit.ts';
import { bongo, luna, mango, pepper, snooze, zip } from '../rainforest-canopy/characters.ts';
import { condor, grazer, grazerPoint, lulu } from './characters.ts';
import {
  MC,
  TONES,
  basket,
  bunting,
  cloudSea,
  cloudSwirl,
  confetti,
  drum,
  farPeaks,
  lupine,
  meadow,
  morningStar,
  note,
  panPipes,
  peak,
  picchuDefs,
  picchuSky,
  pole,
  rainbow,
  sun,
  sunriseGlow,
  terraces,
} from './props.ts';

/* ------------------------------------------------------------------ layout */

const TIME = 'dawn';
const T = TONES[TIME];

const SUN: [number, number, number] = [610, 230, 42];
const STAR: Point = [98, 82];
const BOW: [number, number, number] = [338, 318, 150];
const CONDOR: [number, number, number] = [470, 92, 0.42];
/** The bunting: left pole, middle pole, right pole (x) and their tops. */
const POLES: Array<[number, number, number]> = [
  [34, 452, 300],
  [400, 440, 292],
  [740, 452, 300],
];
const DRUM: [number, number, number] = [170, 594, 1];
const BONGO: [number, number, number] = [86, 594, 0.7];
const SNOOZE: [number, number, number] = [262, 536, 0.6];
const LULU: [number, number, number] = [420, 594, 0.98];
const LUNA: [number, number, number] = [570, 598, 0.75];
const PEPPER: [number, number, number] = [704, 582, 0.7];
const MANGO: Point = [POLES[2][0] - 2, POLES[2][2] - 14];
/** The baby llamas frolicking on the upper terrace (x, ground y, scale, flip). The third only plays in the changed picture. */
const CRIAS: Array<[number, number, number, boolean]> = [
  [520, 446, 0.58, false],
  [588, 450, 0.58, true],
];
const CRIA_EXTRA: [number, number, number, boolean] = [656, 446, 0.58, true];
const criaPts = (list: typeof CRIAS): Point[] => list.map(([x, y, s]) => grazerPoint(x, y, s) as Point);
const CORN: [number, number, number] = [326, 452, 0.56];
const POTATO: [number, number, number] = [214, 446, 0.5];

/* ------------------------------------------------------------------ level */

export const level3: Level = {
  id: 'mc-3',
  title: 'Sunrise Above the Clouds',
  findCount: 5,
  bigCount: 11,
  differences: [
    {
      id: 'rainbow',
      kind: 'remove',
      theme: 'weather',
      hit: { type: 'rect', x: BOW[0] - BOW[2] - 4, y: BOW[1] - BOW[2] - 6, w: BOW[2] * 2 + 8, h: 120 },
      label: 'Rainbow or no rainbow?',
      say: 'A bright rainbow over the clouds… and now it is gone!',
    },
    {
      id: 'flags',
      kind: 'shape',
      theme: 'shapes',
      hit: { type: 'rect', x: POLES[1][0] + 14, y: 296, w: 320, h: 56 },
      label: 'Pointy or round flags?',
      say: 'Pointy party flags… and round party flags!',
    },
    {
      id: 'mango',
      kind: 'direction',
      theme: 'left-right',
      hit: { type: 'rect', x: MANGO[0] - 46, y: MANGO[1] - 100, w: 92, h: 98 },
      label: 'Mango looks left or right?',
      say: 'Mango sings this way… and that way!',
    },
    {
      id: 'drum',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'rect', x: DRUM[0] - 44, y: DRUM[1] - 76, w: 88, h: 66 },
      label: 'Pink or blue drum?',
      say: 'Boom boom! A pink drum… and a blue drum!',
    },
    {
      id: 'crias',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 478, y: 362, w: 216, h: 92 },
      label: '2 baby llamas and 3 baby llamas',
      say: 'Two baby llamas… and three baby llamas!',
      count: { a: criaPts(CRIAS), b: criaPts([...CRIAS, CRIA_EXTRA]) },
    },
    {
      id: 'star',
      kind: 'add',
      theme: 'nature',
      hit: { type: 'circle', cx: STAR[0], cy: STAR[1], r: 58 },
      label: 'Morning star or none?',
      say: 'A twinkly morning star says good morning!',
    },
    {
      id: 'pepper',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'rect', x: PEPPER[0] - 70, y: 466, w: 140, h: 118 },
      label: 'Green or orange frog?',
      say: 'Pepper is green… and now she is orange!',
    },
    {
      id: 'necklace',
      kind: 'add',
      theme: 'matching',
      hit: { type: 'ellipse', cx: LULU[0], cy: LULU[1] - 112, rx: 44, ry: 30 },
      label: 'Pom-pom necklace or none?',
      say: 'Lulu wears her pom-pom necklace for the party!',
    },
    {
      id: 'luna',
      kind: 'remove',
      theme: 'memory',
      hit: { type: 'rect', x: LUNA[0] - 50, y: 464, w: 100, h: 84 },
      label: 'Sun hat or no hat?',
      say: 'Luna wears a sun hat… and now she has none!',
    },
    {
      id: 'sun',
      kind: 'position',
      theme: 'position',
      hit: { type: 'rect', x: SUN[0] - 64, y: SUN[1] - 108, w: 128, h: 162 },
      label: 'Sun low or sun high?',
      say: 'The sun peeks over the clouds… and climbs up high!',
    },
    {
      id: 'basket',
      kind: 'size',
      theme: 'size',
      hit: { type: 'rect', x: CORN[0] - 46, y: CORN[1] - 74, w: 92, h: 82 },
      label: 'Big or small basket?',
      say: 'A little basket of corn… and a big basket of corn!',
    },
  ],
  draw(c) {
    let s = defs(picchuDefs());

    /* ---------------- dawn sky, the rising sun, rainbow and condor */
    s += picchuSky({ time: TIME, stars: 8, seed: 5 });
    if (c.on('star')) s += morningStar(STAR[0], STAR[1], 22);
    s += sunriseGlow(SUN[0], SUN[1] + 40, 230);
    s += sun(SUN[0], SUN[1] - (c.on('sun') ? 40 : 0), SUN[2], 'joy');
    s += farPeaks(300, { time: TIME, seed: 21, height: 120, peaks: 4 });
    if (!c.on('rainbow')) s += rainbow(BOW[0], BOW[1], BOW[2], 10, undefined, 0.85);
    s += peak(110, 352, 0.78, { time: TIME, terraces: true });
    s += cloudSea(298, { time: TIME, seed: 13, size: 30, swirls: 0 });
    s += cloudSwirl(560, 286, 0.5, { time: TIME }) + cloudSwirl(250, 300, 0.42, { time: TIME, flip: true });
    s += condor(CONDOR[0], CONDOR[1], CONDOR[2], {});

    /* ---------------- the top terrace */
    s += terraces(400, 610, 900, { rows: 2, rowH: 92, wallH: 30, inset: 24, bow: -6, time: TIME, tufts: true, seed: 8 });

    /* the bunting strung between three poles */
    s += pole(POLES[0][0], POLES[0][1], POLES[0][2], MC.weaves[0]) + pole(POLES[1][0], POLES[1][1], POLES[1][2], MC.weaves[2]) + pole(POLES[2][0], POLES[2][1], POLES[2][2], MC.weaves[4]);
    s += bunting(POLES[0][0], POLES[0][2], POLES[1][0], POLES[1][2], { flags: 8, sag: 16, colors: MC.weaves });
    s += bunting(POLES[1][0], POLES[1][2], POLES[2][0], POLES[2][2], { flags: 8, sag: 16, colors: [...MC.weaves].reverse(), shape: c.on('flags') ? 'leaf' : 'triangle' });
    s += mango(MANGO[0], MANGO[1], { s: 0.46, pose: 'cheer', mood: 'joy', flip: !c.on('mango') });

    /* baby llamas frolicking on the upper terrace */
    const crias = c.on('crias') ? [...CRIAS, CRIA_EXTRA] : CRIAS;
    crias.forEach(([x, y, k, fl], i) => (s += grazer(x, y, k, { flip: fl, head: 'up', mood: 'joy', color: ['#FFF6E8', '#EBC59C', '#F7E3CF'][i], tassel: MC.weaves[(i * 2) % 6] })));

    /* the breakfast baskets */
    s += basket(POTATO[0], POTATO[1], POTATO[2], { kind: 'potato', count: 7, band: MC.weaves[4] });
    s += basket(CORN[0], CORN[1], c.pick('basket', CORN[2], CORN[2] * 1.3), { kind: 'corn', count: 5, colors: [MC.corn, MC.cornPurple, MC.corn, MC.cornWhite, MC.corn], band: MC.weaves[0] });

    /* ---------------- the music party */
    s += lupine(16, 600, 0.7, MC.flowers[1]) + lupine(784, 600, 0.7, MC.flowers[0]);
    s += meadow(4, 220, 330, 590, { count: 3, dy: 6 }) + meadow(7, 480, 520, 592, { count: 2, dy: 4 });
    s += snooze(SNOOZE[0], SNOOZE[1], { s: SNOOZE[2], pose: 'hold', mood: 'happy', holding: panPipes(2, -66, 0.9, { tubes: 6, tie: MC.weaves[3] }), scarf: MC.weaves[1] });
    s += bongo(BONGO[0], BONGO[1], { s: BONGO[2], pose: 'cheer', mood: 'joy', onHead: 'flower', topper: MC.pink });
    s += drum(DRUM[0], DRUM[1], DRUM[2], { color: c.pick('drum', MC.pink, MC.blue), rim: MC.lemon });
    s += luna(LUNA[0], LUNA[1], { s: LUNA[2], pose: 'cheer', mood: 'joy', hat: c.on('luna') ? false : MC.pink, bow: MC.weaves[0] });
    s += pepper(PEPPER[0], PEPPER[1], { s: PEPPER[2], pose: 'wave', mood: 'joy', color: c.on('pepper') ? '#FFA45C' : undefined, bow: MC.weaves[5] });
    s += zip(506, 506, { s: 0.5, pose: 'hover', mood: 'joy', trail: true, flip: true });
    s += lulu(LULU[0], LULU[1], { s: LULU[2], pose: 'cheer', mood: 'joy', blanket: [MC.pink, MC.lemon, '#FFFFFF'], pattern: 'zigzag', tassels: [MC.weaves[1], MC.weaves[3]], necklace: c.on('necklace') ? [MC.weaves[0], MC.weaves[2], MC.weaves[3], MC.weaves[4], MC.weaves[5]] : false });

    /* music notes and confetti in the air */
    s += note(330, 380, 1, MC.weaves[0]) + note(214, 360, 0.9, MC.weaves[4], true) + note(632, 504, 0.9, MC.weaves[5]) + note(500, 400, 0.8, MC.weaves[3], true);
    s += confetti(3, 10, { x: 120, y: 336, w: 240, h: 40 }) + confetti(9, 8, { x: 450, y: 470, w: 200, h: 30 });
    s += sparkle(474, 230, 7, '#FFFFFF') + sparkle(150, 222, 6, '#FFFFFF') + sparkle(760, 380, 6);
    void T;
    return s;
  },
  sticker: {
    id: 'st-mc-3',
    name: 'Sunrise Party Lulu',
    draw: () =>
      defs(picchuDefs()) +
      sunriseGlow(100, 100, 96) +
      rainbow(100, 112, 84, 8, undefined, 0.9) +
      lulu(100, 192, { s: 0.7, pose: 'cheer', mood: 'joy', blanket: [MC.pink, MC.lemon, '#FFFFFF'], pattern: 'zigzag', necklace: [MC.weaves[0], MC.weaves[2], MC.weaves[3], MC.weaves[4], MC.weaves[5]], shadow: false }) +
      note(30, 140, 0.9, MC.weaves[0]) +
      note(166, 132, 0.9, MC.weaves[4], true) +
      sparkle(172, 40, 7, '#FFFFFF') +
      sparkle(30, 50, 6, '#FFFFFF'),
  },
};
