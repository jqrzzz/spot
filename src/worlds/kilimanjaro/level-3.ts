/**
 * Level 3 — Sunrise on the Snowy Summit.
 * The big finale! Everybody has climbed to the very top of the mountain in time for sunrise.
 * The sun peeps up over a sea of pink clouds, the jagged little sister peak pokes through,
 * glaciers sparkle and giant groundsels stand like friendly umbrellas in the snow. Pennants
 * flutter between two poles, Ziggy flies a kite, Jabari plays a drum, the rock hyraxes come to
 * watch and Kibo cheers in his bobble hat while Kito, Zuri and Kiko join the snowy celebration.
 * Practises feelings, counting, shapes, position, colours, music, size, patterns, left and
 * right and nature.
 */
import type { Level, Point } from '../../core/types.ts';
import { defs, ellipse, n, path, stroke } from '../../art/kit.ts';
import type { Mood } from '../../art/kit.ts';
import { jabari, kiko, kito, ziggy, zuri } from '../savanna-safari/characters.ts';
import { hyrax, kibo } from './characters.ts';
import {
  KI,
  SV,
  bigSun,
  boulder,
  cairn,
  cloudSea,
  glacier,
  groundsel,
  handDrum,
  kiliDefs,
  kiliSheet,
  kiliSky,
  kite,
  lobelia,
  mawenzi,
  mug,
  pennants,
  picnicMat,
  pole,
  scree,
  snowDrift,
  snowField,
  snowball,
  snowballs,
  sparkle,
  streakCloud,
  thermos,
} from './props.ts';

/* ------------------------------------------------------------------ layout */

const SNOW = 318;
const SUN: [number, number, number] = [590, 202, 74];
const KITE: [number, number, number] = [192, 100, 0.9];
const ZIGGY: [number, number, number] = [204, 482, 0.64];
/** Rock hyraxes on a snowy boulder: x, foot y, scale, colour, flip, mood. The fourth only comes to watch in the changed picture. */
const HYRAXES: Array<[number, number, number, string, boolean, Mood]> = [
  [38, 400, 0.6, '#CDB49E', false, 'happy'],
  [72, 392, 0.56, '#D8C2AE', true, 'joy'],
  [104, 402, 0.6, '#C4A892', false, 'happy'],
  [136, 394, 0.58, '#D8C2AE', true, 'joy'],
];
const hyraxPts = (count: number): Point[] => HYRAXES.slice(0, count).map(([x, y, k]) => [n(x), n(y - 36 * k)] as Point);
/** Pennant string between two poles: x, foot y, top y. */
const POLE_L: [number, number, number] = [214, 444, 300];
const POLE_R: [number, number, number] = [636, 436, 296];

export const level3: Level = {
  id: 'ki-3',
  title: 'Sunrise on the Snowy Summit',
  findCount: 5,
  bigCount: 11,
  differences: [
    {
      id: 'sun',
      kind: 'expression',
      theme: 'emotions',
      hit: { type: 'circle', cx: SUN[0], cy: SUN[1] - 4, r: 76 },
      label: 'Smiling or surprised sun?',
      say: 'The sun smiles at everybody… and then looks so surprised!',
    },
    {
      id: 'hyraxes',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 104, y: 342, w: 60, h: 62 },
      label: '3 hyraxes and 4 hyraxes',
      say: 'Three furry hyraxes on the rock… and one more makes four!',
      count: { a: hyraxPts(3), b: hyraxPts(4) },
    },
    {
      id: 'kite',
      kind: 'shape',
      theme: 'shapes',
      hit: { type: 'rect', x: 146, y: 46, w: 118, h: 102 },
      label: 'Diamond kite or star kite?',
      say: 'Ziggy flies a diamond kite… and now a star kite!',
    },
    {
      id: 'trunk',
      kind: 'position',
      theme: 'position',
      hit: { type: 'rect', x: 552, y: 400, w: 92, h: 106 },
      label: 'Trunk up or trunk down?',
      say: 'Kito lifts his trunk to cheer… and lets it swing down!',
    },
    {
      id: 'beanie',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'rect', x: 362, y: 354, w: 96, h: 80 },
      label: 'Red hat or green hat?',
      say: 'Kibo’s bobble hat keeps him warm. What colour is it?',
    },
    {
      id: 'drum',
      kind: 'add',
      theme: 'music',
      hit: { type: 'rect', x: 284, y: 506, w: 68, h: 79 },
      label: 'Drum or no drum?',
      say: 'Boom-boom! Jabari brings a drum to the party!',
    },
    {
      id: 'mat',
      kind: 'pattern',
      theme: 'patterns',
      hit: { type: 'rect', x: 16, y: 520, w: 160, h: 58 },
      label: 'Checks or stripes?',
      say: 'The picnic blanket has checks… and then stripes!',
    },
    {
      id: 'neck',
      kind: 'position',
      theme: 'position',
      hit: { type: 'rect', x: 658, y: 290, w: 98, h: 140 },
      label: 'Neck straight or neck bent?',
      say: 'Zuri stands up tall… and bends her neck to say hello!',
    },
    {
      id: 'cairn',
      kind: 'size',
      theme: 'size',
      hit: { type: 'rect', x: 256, y: 330, w: 96, h: 102 },
      label: 'Big or small stone pile?',
      say: 'The pile of stones at the top is small… and then big!',
    },
    {
      id: 'kiko',
      kind: 'direction',
      theme: 'left-right',
      hit: { type: 'rect', x: 658, y: 450, w: 126, h: 135 },
      label: 'Looking left or looking right?',
      say: 'Kiko looks one way… and then turns the other way!',
    },
    {
      id: 'flowers',
      kind: 'remove',
      theme: 'nature',
      hit: { type: 'rect', x: 428, y: 172, w: 64, h: 92 },
      label: 'Flowers or no flowers?',
      say: 'The giant groundsel has a tall spike of yellow flowers… and then none!',
    },
  ],
  draw(c) {
    let s = defs(kiliDefs());

    /* dawn sky and the sun peeping over a sea of clouds */
    s += kiliSky('dawn');
    s += streakCloud(300, 66, 200, { opacity: 0.7 }) + streakCloud(700, 96, 150, { opacity: 0.6 });
    s += bigSun(SUN[0], SUN[1], SUN[2], { mood: c.pick('sun', 'joy', 'surprised'), bands: 3 });
    s += mawenzi(746, 304, 170, 110, { time: 'dawn', snow: true });
    s += cloudSea(256, { time: 'dawn', h: 336, rows: 3, seed: 6 });

    /* the summit snow field with glaciers */
    s += snowField(SNOW, { time: 'dawn', seed: 9, wave: 8 });
    s += glacier(110, 372, 236, 84, { icicles: 6, time: 'dawn', seed: 3 });
    s += glacier(764, 370, 170, 70, { icicles: 4, flip: true, time: 'dawn', seed: 7 });
    s += snowDrift(420, 392, 220, 26, { dawn: true });

    /* the summit cairn */
    s += cairn(304, 420, c.pick('cairn', 0.62, 0.92), { stones: 5 });

    /* pennants strung between two poles */
    s += pole(POLE_L[0], POLE_L[1], POLE_L[2], KI.lemon) + pole(POLE_R[0], POLE_R[1], POLE_R[2], KI.lemon);
    s += pennants(POLE_L[0], POLE_L[2] + 6, POLE_R[0], POLE_R[2] + 6, { count: 9, patterns: ['plain', 'dot', 'stripe', 'half'], sag: 30, size: 30 });

    /* giant groundsels and lobelias */
    s += groundsel(486, 404, 0.7, { heads: 2, spikes: c.on('flowers') ? 0 : 1, snowy: true });
    s += groundsel(792, 492, 0.6, { heads: 3, snowy: true });
    s += lobelia(632, 426, 0.46, {});
    s += scree(520, 470, 80, { seed: 5 });

    /* hyraxes on a snowy boulder */
    s += boulder(84, 420, 150, 42, { color: '#DCD2EA', lichen: false });
    for (const [x, y, k, color, flip, mood] of HYRAXES.slice(0, c.pick('hyraxes', 3, 4))) s += hyrax(x, y, k, { color, flip, mood });

    /* Zuri at the back in her scarf */
    s += zuri(700, 474, { s: 0.64, pose: 'stand', mood: 'joy', spots: 10, scarf: KI.violet, neck: c.pick('neck', 'straight', 'tilt') });

    /* Ziggy flies a kite */
    const [hx, hy] = [ZIGGY[0] - 66 * ZIGGY[2], ZIGGY[1] - 136 * ZIGGY[2]];
    s += path(`M${n(hx)} ${n(hy)}Q${n(hx + 34)} ${n((hy + KITE[1]) / 2 + 20)} ${n(KITE[0] - 2)} ${n(KITE[1] + 40 * KITE[2])}`, 'none', { ...stroke('#8C7AA8', 1.8), opacity: 0.9 });
    s += kite(KITE[0], KITE[1], KITE[2], { shape: c.pick('kite', 'diamond', 'star'), color: KI.coral, color2: KI.lemon, rot: 8 });
    s += ziggy(ZIGGY[0], ZIGGY[1], { s: ZIGGY[2], pose: 'wave', mood: 'joy', flip: true, stripes: 5, bow: SV.pink });

    /* the cocoa picnic */
    s += picnicMat(96, 532, 150, 38, { pattern: c.pick('mat', 'checks', 'stripes'), colors: ['#FFE9C8', KI.coral, KI.sky] });
    s += thermos(62, 548, 0.8, KI.violet) + mug(104, 548, 0.9, KI.coral, { steam: true }) + mug(138, 552, 0.9, KI.sky, { steam: true });

    /* Kito cheers with his trunk */
    s += kito(582, 554, { s: 0.78, pose: 'cheer', mood: 'joy', trunk: c.pick('trunk', 'up', 'down'), scarf: KI.mint });

    /* Kiko by the groundsel */
    s += kiko(722, 580, { s: 0.8, pose: 'wave', mood: 'happy', flip: c.on('kiko') });

    /* Jabari plays a drum */
    s += jabari(262, 586, { s: 0.7, pose: 'sit', mood: 'joy', scarf: KI.coral });
    if (c.on('drum')) s += handDrum(318, 580, 0.9, KI.sky);

    /* a pile of snowballs ready for the fun */
    s += snowballs(486, 594, 0.8, { count: 5, dawn: true });

    /* Kibo cheering in his bobble hat */
    s += kibo(410, 588, { s: 0.98, pose: 'cheer', mood: 'joy', hat: c.pick('beanie', KI.coral, KI.mint), hatKind: 'beanie', hatBand: '#FFFFFF', scarf: KI.lemon, scarfStripe: KI.coral });
    s += snowball(366, 594, 9);

    /* sparkles in the crisp air */
    s += sparkle(400, 150, 8, '#FFFFFF') + sparkle(240, 270, 6, '#FFFFFF') + sparkle(460, 300, 7, '#FFFFFF');
    return s;
  },
  sticker: {
    id: 'st-ki-3',
    name: 'Snowy Summit Kibo',
    draw: () => kiliSheet() + ellipse(100, 180, 90, 22, '#FFFFFF', stroke(KI.snowLine, 3)) + snowballs(160, 186, 0.7, { count: 4 }) + sparkle(36, 50, 9, '#FFE27A') + sparkle(168, 70, 7, '#7FC8FF') + kibo(96, 188, { s: 0.8, pose: 'cheer', mood: 'joy', hat: KI.coral, hatKind: 'beanie', hatBand: '#FFFFFF', scarf: KI.lemon, scarfStripe: KI.coral }),
  },
};
