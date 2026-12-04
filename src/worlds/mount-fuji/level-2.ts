/**
 * Level 2 — Pink Fields Express.
 * A golden late afternoon in the moss-phlox fields at the foot of Mount Fuji. Stripes of pink,
 * lilac and white flowers swing across the hills, a sleek fast train glides past on its
 * embankment, a hot-air balloon drifts by and Kumo flies over the fields. Suki waves her
 * pinwheel, Ren cheers the train and Pon the tanuki pup jumps for joy beside a heart-shaped
 * flower bed and a pole of fluttering carp streamers.
 * Practises counting, size, patterns, left and right, shapes, colours and nature.
 */
import type { Level } from '../../core/types.ts';
import { circle, defs, ellipse, sparkle, stroke } from '../../art/kit.ts';
import { moon, sun } from '../lantern-valley/props.ts';
import { butterfly, kumo, ren, suki } from '../lantern-valley/characters.ts';
import { pon, ponTailPoints } from './characters.ts';
import {
  F,
  carpPoints,
  carpStreamers,
  fastTrain,
  flowerField,
  foothills,
  fuji,
  fujiDefs,
  fujiSky,
  hotAirBalloon,
  phloxBed,
  pinwheel,
  railTrack,
  shore,
  streakCloud,
  trainCarPoints,
} from './props.ts';

/* ------------------------------------------------------------------ layout */

const T = 'sunset' as const;
/** The mountain: x, base, width, height. */
const FUJI: [number, number, number, number] = [440, 304, 720, 222];
const RAIL = 338;
/** The train: lead nose x, rail y, scale. */
const TRAIN: [number, number, number] = [104, RAIL, 0.54];
const BALLOON: [number, number, number] = [606, 106, 0.74];
const KUMO: [number, number, number] = [240, 124, 0.44];
const MOON: [number, number, number] = [88, 78, 22];
const BED: [number, number, number] = [520, 424, 130];
const CARP: [number, number, number] = [722, 566, 0.78];
const SUKI: [number, number, number] = [150, 590, 0.8];
const PON: [number, number, number] = [344, 594, 1.16];
const REN: [number, number, number] = [598, 590, 0.74];

/* ------------------------------------------------------------------ level */

export const level2: Level = {
  id: 'mf-2',
  title: 'Pink Fields Express',
  findCount: 4,
  bigCount: 8,
  differences: [
    {
      id: 'train',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 92, y: 290, w: 530, h: 58 },
      label: '4 train cars and 5 cars',
      say: 'The train has four cars… and then five cars!',
      count: { a: trainCarPoints(TRAIN[0], TRAIN[1], TRAIN[2], 2), b: trainCarPoints(TRAIN[0], TRAIN[1], TRAIN[2], 3) },
    },
    {
      id: 'snow',
      kind: 'size',
      theme: 'seasons',
      hit: { type: 'rect', x: 316, y: 78, w: 240, h: 120 },
      label: 'Big or small snow cap?',
      say: 'Mount Fuji has lots of snow… and a little snow!',
    },
    {
      id: 'balloon',
      kind: 'pattern',
      theme: 'patterns',
      hit: { type: 'rect', x: 566, y: 60, w: 84, h: 118 },
      label: 'Stripes or spots balloon?',
      say: 'The balloon has stripes… and big round spots!',
    },
    {
      id: 'kumo',
      kind: 'direction',
      theme: 'left-right',
      hit: { type: 'rect', x: 172, y: 70, w: 136, h: 96 },
      label: 'Flying left or right?',
      say: 'Kumo flies one way… and then the other way!',
    },
    {
      id: 'carp',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 612, y: 362, w: 124, h: 152 },
      label: '3 carp and 4 carp',
      say: 'Three carp streamers… and four carp streamers!',
      count: { a: carpPoints(CARP[0], CARP[1], CARP[2], 3, true), b: carpPoints(CARP[0], CARP[1], CARP[2], 4, true) },
    },
    {
      id: 'bed',
      kind: 'shape',
      theme: 'shapes',
      hit: { type: 'ellipse', cx: BED[0], cy: BED[1], rx: 84, ry: 48 },
      label: 'Heart or star flowers?',
      say: 'The flower bed is a heart… and a star!',
    },
    // replay extras
    {
      id: 'pinwheel',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'circle', cx: SUKI[0] + 64 * SUKI[2], cy: SUKI[1] - 176 * SUKI[2], r: 40 },
      label: 'Pink or blue pinwheel?',
      say: 'Suki’s pinwheel is pink… and then blue!',
    },
    {
      id: 'moon',
      kind: 'add',
      theme: 'nature',
      hit: { type: 'circle', cx: MOON[0], cy: MOON[1], r: 58 },
      label: 'Moon or no moon?',
      say: 'A little moon peeps out early!',
    },
    {
      id: 'tail',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: PON[0] + 14, y: PON[1] - 110, w: 100, h: 92 },
      label: '3 tail stripes and 4 stripes',
      say: 'Pon has three tail stripes… and four tail stripes!',
      count: { a: ponTailPoints(PON[0], PON[1], { s: PON[2], tailRings: 3 }), b: ponTailPoints(PON[0], PON[1], { s: PON[2], tailRings: 4 }) },
    },
  ],
  draw(c) {
    let s = defs(fujiDefs());

    /* golden sky */
    s += fujiSky({ time: T });
    s += sun(694, 214, 30, 'happy');
    if (c.on('moon')) s += moon(MOON[0], MOON[1], MOON[2], { full: false });
    s += streakCloud(330, 58, 170, { color: '#FFF1F4' }) + streakCloud(744, 112, 120, { color: '#FFE9DE', opacity: 0.8 }) + streakCloud(110, 214, 150, { color: '#FFEFF2', opacity: 0.85 });

    /* the mountain */
    s += fuji(FUJI[0], FUJI[1], FUJI[2], FUJI[3], { time: T, snow: c.pick('snow', 0.36, 0.2), drips: 7 });
    s += hotAirBalloon(BALLOON[0], BALLOON[1], BALLOON[2], { color: F.brights[1], color2: '#FFF3D6', pattern: c.pick('balloon', 'stripes', 'dots') });
    s += kumo(KUMO[0], KUMO[1], { s: KUMO[2], pose: 'fly', mood: 'happy', flip: c.on('kumo') });

    /* foothills, the railway and the fast train */
    s += foothills(FUJI[1], { h: 30, seed: 8, time: T });
    s += shore(FUJI[1] - 2, { time: T, wave: 3, seed: 2, edge: '#F4E8D6' });
    s += railTrack(RAIL, { time: T, bank: 24 });
    s += fastTrain(TRAIN[0], TRAIN[1], TRAIN[2], { cars: c.pick('train', 2, 3), stripe: '#FF8FB1', stripe2: F.brights[2] });

    /* the phlox fields */
    s += flowerField(366, 600, { bands: 7, seed: 4, colors: ['#FFC6DF', '#EE7DB6', '#FFFFFF', '#C9A6FF', '#FF9EC8', '#FFFFFF', '#EE7DB6'] });
    s += phloxBed(BED[0], BED[1], BED[2], { shape: c.pick('bed', 'heart', 'star'), color: '#F06AAE' });
    s += carpStreamers(CARP[0], CARP[1], CARP[2], { count: c.pick('carp', 3, 4), flip: true });

    /* friends in the flowers */
    const wheel = c.pick('pinwheel', [F.brights[0], '#FFFFFF', '#FF6F9C', '#FFC6DF'], [F.brights[2], '#FFFFFF', '#5C9DF0', '#BFE3FF']);
    s += suki(SUKI[0], SUKI[1], { s: SUKI[2], pose: 'wave', mood: 'joy', look: 1, scarf: F.brights[4], holding: pinwheel(64, -176, 1.3, { colors: wheel, rot: 8 }) });
    s += ren(REN[0], REN[1], { s: REN[2], pose: 'cheer', mood: 'joy', flip: true, look: -1, flower: '#FFE38A' });
    s += pon(PON[0], PON[1], { s: PON[2], pose: 'cheer', mood: 'joy', bag: F.brights[3], tailRings: c.pick('tail', 3, 4) });

    /* butterflies and sparkles */
    s += butterfly(258, 448, 0.8, { wing: '#FFE38A', rot: -12 }) + butterfly(530, 540, 0.7, { wing: '#BFE3FF', rot: 14 });
    s += sparkle(500, 330, 7, '#FFF6D6') + sparkle(250, 300, 6, '#FFF6D6') + sparkle(780, 380, 6) + sparkle(30, 420, 6);
    return s;
  },
  sticker: {
    id: 'st-mf-2',
    name: 'Pinwheel Suki',
    draw: () =>
      defs(fujiDefs()) +
      ellipse(100, 178, 84, 20, '#FFC6DF', stroke('#EE7DB6', 3)) +
      ellipse(100, 182, 60, 11, '#FF9EC8') +
      [26, 50, 150, 174].map((x, i) => circle(x, 176 + (i % 2) * 6, 5, i % 2 ? '#FFFFFF' : '#EE7DB6', stroke('#D66AA3', 1.6))).join('') +
      suki(86, 186, { s: 0.8, pose: 'wave', mood: 'joy', scarf: F.brights[4], shadow: false, holding: pinwheel(64, -176, 1.3, { colors: [F.brights[0], '#FFFFFF', '#FF6F9C', '#FFC6DF'], rot: 8 }) }) +
      sparkle(176, 96, 8, '#FFF3C8') +
      sparkle(26, 58, 6),
  },
};
