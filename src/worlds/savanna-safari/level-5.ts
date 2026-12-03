/**
 * Level 5 — Meerkat Lookout.
 * Sunrise on the savanna, and Kiko's whole family is on watch. Dad stands tallest on top of the
 * kopje rocks, Mum and Kiko's brother keep guard on the boulders below, and Kiko has climbed to
 * the very tip of the termite mound with her binoculars. The littlest meerkat pops up out of the
 * burrow in the sand, where a trail of tiny footprints leads away past a sleepy tortoise. Aloes
 * bloom and butterflies flutter up into the pink morning sky.
 * Practises counting (butterflies, flower spikes, mound holes), colours, shapes, left & right.
 */
import type { Level, Point } from '../../core/types.ts';
import { circle, defs, ellipse, g, path, sparkle, stroke } from '../../art/kit.ts';
import { birdFlock, butterfly, kiko, tortoise } from './characters.ts';
import {
  SV,
  acacia,
  aloe,
  bigSun,
  binoculars,
  bloom,
  farPlain,
  farTrees,
  footprints,
  grassTuft,
  haze,
  hotAirBalloon,
  kopje,
  kopjeTop,
  moundHolePoints,
  mountains,
  savannaDefs,
  savannaGround,
  sky,
  streakCloud,
  tallGrass,
  termiteMound,
} from './props.ts';

/* ------------------------------------------------------------------ layout */

const HORIZON = 330;

/** The kopje rock pile: centre x, base, width, height, boulders. */
const KOP: [number, number, number, number, number] = [212, 486, 300, 200, 5];
/** Termite mound: x, base, scale. Kiko stands on its tip. */
const MOUND: [number, number, number] = [622, 494, 1.1];
const KIKO_S = 0.88;
/** Dad meerkat's scale (he stands on the kopje top). */
const DAD_S = 1.06;
/** The burrow in the sand (hole centre). */
const BURROW: [number, number] = [330, 548];
/** Aloe at the front left. */
const ALOE: [number, number, number] = [64, 566, 0.82];
/** Tortoise at the front right. */
const TORT: [number, number, number] = [712, 576, 1.04];
/** The trail of footprints in the sand. */
const TRAIL = { x: 434, y: 552, dx: 40, dy: -4, s: 1.4 };
/** Butterflies (centre, colour); the fourth only in the changed picture. */
const FLY: Array<[number, number, string]> = [
  [462, 396, SV.marigold],
  [520, 372, SV.pink],
  [540, 430, SV.sky],
];
const FLY_EXTRA: [number, number, string] = [478, 446, SV.violet];
const FLY_S = 1.02;

/* ------------------------------------------------------------------ local helpers */

/** A sandy burrow entrance; when `baby` is set, the littlest meerkat pops out of it. */
function burrow(x: number, y: number, baby: boolean): string {
  let s = ellipse(x, y + 2, 62, 22, '#F2CC98', stroke('#D9A971', 3));
  s += ellipse(x, y - 2, 40, 13, '#8A5E4E', stroke('#6E4A40', 2.6));
  s += ellipse(x, y + 1, 30, 8, '#6E4A40', { opacity: 0.6 });
  if (baby) s += `<clipPath id="svL5Burrow"><rect x="${x - 80}" y="${y - 140}" width="160" height="${148}"/></clipPath>` + g(kiko(x, y + 40, { s: 0.62, pose: 'cheer', mood: 'joy', shadow: false }), { 'clip-path': 'url(#svL5Burrow)' });
  // the front lip of sand hides the lower body
  s += path(`M${x - 64} ${y + 2}Q${x - 50} ${y + 2} ${x - 38} ${y + 6}Q${x} ${y + 16} ${x + 38} ${y + 6}Q${x + 50} ${y + 2} ${x + 64} ${y + 2}Q${x + 62} ${y + 26} ${x} ${y + 30}Q${x - 62} ${y + 26} ${x - 64} ${y + 2}Z`, '#F7DAAE', stroke('#D9A971', 3));
  s += path(`M${x - 40} ${y + 18}Q${x - 20} ${y + 23} ${x} ${y + 22}`, 'none', { ...stroke('#FFFFFF', 3), opacity: 0.6 });
  s += ellipse(x - 70, y + 18, 6, 3, '#F7DAAE', stroke('#D9A971', 1.8)) + ellipse(x + 74, y + 14, 5, 2.6, '#F7DAAE', stroke('#D9A971', 1.8));
  return s;
}

const flyPt = ([x, y]: [number, number, string]): Point => [x, y];

/* ------------------------------------------------------------------ level */

const [kx, kb, kw, kh, kn] = KOP;
const [dadX, dadY] = kopjeTop(kx, kb, kw, kh, kn);
const [mx, mb, ms] = MOUND;
/** Kiko stands on the mound's tallest spire tip. */
const KIKO: [number, number] = [mx + 6 * ms, mb - 158 * ms];

export const level5: Level = {
  id: 'sa-5',
  title: 'Meerkat Lookout',
  findCount: 5,
  bigCount: 7,
  differences: [
    {
      id: 'baby',
      kind: 'add',
      theme: 'nature',
      hit: { type: 'circle', cx: BURROW[0], cy: BURROW[1] - 40, r: 66 },
      label: 'Baby peeking or empty hole?',
      say: 'The littlest meerkat pops up out of the burrow… peekaboo!',
    },
    {
      id: 'dad',
      kind: 'position',
      theme: 'position',
      hit: { type: 'rect', x: dadX - 44, y: dadY - 184, w: 132, h: 150 },
      label: 'Paw over eyes or waving?',
      say: 'Dad shades his eyes with his paw… and gives a big wave!',
    },
    {
      id: 'butterflies',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 428, y: 344, w: 144, h: 128 },
      label: '3 butterflies and 4 butterflies',
      say: 'Three fluttering butterflies… and four!',
      count: { a: FLY.map(flyPt), b: [...FLY, FLY_EXTRA].map(flyPt) },
    },
    {
      id: 'tortoise',
      kind: 'direction',
      theme: 'left-right',
      hit: { type: 'rect', x: TORT[0] - 66, y: TORT[1] - 62, w: 132, h: 70 },
      label: 'Tortoise faces left or right?',
      say: 'The tortoise is heading one way… and then the other way!',
    },
    {
      id: 'binoculars',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'circle', cx: KIKO[0], cy: KIKO[1] - 62, r: 46 },
      label: 'Purple or coral binoculars?',
      say: 'Kiko has purple binoculars… and coral orange ones!',
    },
    // big-kid extras
    {
      id: 'spikes',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: ALOE[0] - 46, y: ALOE[1] - 130, w: 96, h: 102 },
      label: '1 flower spike and 3 spikes',
      say: 'The aloe has one flower spike… and three!',
      count: {
        a: [[ALOE[0] + 4 * ALOE[2], ALOE[1] - 116 * ALOE[2]]],
        b: [
          [ALOE[0] + 4 * ALOE[2], ALOE[1] - 116 * ALOE[2]],
          [ALOE[0] - 26 * ALOE[2], ALOE[1] - 98 * ALOE[2]],
          [ALOE[0] + 30 * ALOE[2], ALOE[1] - 92 * ALOE[2]],
        ],
      },
    },
    {
      id: 'holes',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: mx - 36, y: mb - 102, w: 76, h: 92 },
      label: '1 hole and 3 holes',
      say: 'One little hole in the mound… and three holes!',
      count: { a: moundHolePoints(mx, mb, ms, 1), b: [...moundHolePoints(mx, mb, ms, 3)] },
    },
    {
      id: 'tracks',
      kind: 'shape',
      theme: 'nature',
      hit: { type: 'rect', x: TRAIL.x - 26, y: TRAIL.y - 38, w: TRAIL.dx * TRAIL.s * 3 + 52, h: 71 },
      label: 'Paw prints or bird prints?',
      say: 'Little paw prints in the sand… and bird footprints!',
    },
  ],
  draw(c) {
    let s = defs(savannaDefs());

    /* dawn sky with the sun just rising between the lookouts */
    s += sky('dawn');
    s += streakCloud(150, 92, 190, { color: '#FFE6EE', shade: '#F5BCD2' }) + streakCloud(640, 70, 160, { color: '#FFE6EE', shade: '#F5BCD2' }) + streakCloud(430, 150, 110, { color: '#FFF0DE', shade: '#F7C9B8', opacity: 0.9 });
    s += bigSun(460, HORIZON + 6, 64, { bands: 2, mood: 'calm' });
    s += birdFlock(330, 104, { count: 3, s: 0.8, style: 'silhouette', color: '#A27A9E', seed: 5 });
    s += hotAirBalloon(712, 118, 0.22, { colors: [SV.coral, SV.marigold, SV.sky], panels: 6 });
    s += mountains(HORIZON + 4, { time: 'dawn', height: 60, seed: 11, peaks: 5 });
    s += farPlain(HORIZON - 4, HORIZON + 24, { time: 'dawn' });
    s += farTrees(9, 6, HORIZON + 6, { time: 'dawn', s: 0.8 });
    s += haze(HORIZON + 6, { h: 40, opacity: 0.5 });

    /* golden ground and a pale sandy patch in front */
    s += savannaGround(HORIZON + 14, { time: 'dawn', seed: 13, wave: 8 });
    s += ellipse(470, 566, 330, 62, '#FCE7C6', { opacity: 0.85 });
    s += acacia(748, 430, 0.52, { tiers: 2, nests: 2 });
    s += grassTuft(300, 356, 0.5) + grassTuft(560, 470, 0.6, { seeds: true }) + grassTuft(420, 352, 0.4, { flip: true });

    /* the kopje with Dad on top, Mum and brother on the boulders */
    s += kopje(kx, kb, kw, kh, { boulders: kn, bush: SV.leafDeep });
    s += kiko(136, 382, { s: 0.9, pose: 'stand', mood: 'calm', flower: SV.pink, fur: '#F6DDB4' });
    s += kiko(dadX, dadY + 4, { s: DAD_S, pose: c.pick('dad', 'lookout', 'wave'), mood: 'happy', look: 1, hat: '#F2DDAE', hatBand: SV.teal, fur: '#EBC890' });
    s += kiko(296, 398, { s: 0.72, pose: 'lookout', mood: 'happy', look: -1, flip: true, scarf: SV.teal });

    /* Kiko on the tip of the termite mound with her binoculars */
    s += termiteMound(mx, mb, ms, { spires: 3, holes: c.pick('holes', 1, 3) });
    s += kiko(KIKO[0], KIKO[1], {
      s: KIKO_S,
      pose: 'hold',
      mood: 'joy',
      holding: binoculars(0, -70, 1.7, c.pick('binoculars', '#9C7EEB', '#FF8F7A')),
      bag: SV.teal,
    });

    /* butterflies flutter up from the flowers */
    const flock = c.on('butterflies') ? [...FLY, FLY_EXTRA] : FLY;
    flock.forEach(([x, y, col], i) => (s += butterfly(x, y, FLY_S, { color: col, rot: i % 2 ? 14 : -12 })));

    /* the burrow, footprints and the front plants */
    s += burrow(BURROW[0], BURROW[1], c.on('baby'));
    s += footprints(TRAIL.x, TRAIL.y, { kind: c.pick('tracks', 'paw', 'bird'), count: 4, dx: TRAIL.dx, dy: TRAIL.dy, s: TRAIL.s, color: '#C98A64' });
    s += aloe(ALOE[0], ALOE[1], ALOE[2], { spikes: c.pick('spikes', 1, 3) });
    s += aloe(258, 588, 0.5, { spikes: 1, flower: SV.marigold, flip: true });
    s += tortoise(TORT[0], TORT[1], TORT[2], { mood: 'sleepy', flip: c.on('tortoise') });
    s += tallGrass(-10, 130, 612, { h: 54, seed: 6, step: 30 }) + tallGrass(770, 812, 612, { h: 60, seed: 2 });
    s += bloom(170, 596, 0.9, SV.pink) + bloom(200, 588, 0.75, '#FFFFFF', { kind: 'star' }) + bloom(618, 594, 0.85, SV.violet, { kind: 'cup' }) + bloom(786, 556, 0.8, SV.marigold);
    s += sparkle(360, 230, 7, '#FFFFFF') + sparkle(560, 250, 6, '#FFFFFF') + sparkle(720, 160, 8, '#FFF3C8');
    s += circle(440, 300, 2.4, '#FFFFFF', { opacity: 0.8 });
    return s;
  },
  sticker: {
    id: 'st-sa-5',
    name: 'Lookout Kiko',
    draw: () =>
      defs(savannaDefs()) +
      termiteMound(96, 194, 0.64, { spires: 3, holes: 2 }) +
      kiko(100, 98, { s: 0.6, pose: 'lookout', mood: 'happy', look: 1, hat: '#F2DDAE', hatBand: SV.teal }) +
      butterfly(160, 70, 0.8, { color: SV.pink, rot: 12 }) +
      sparkle(38, 46, 9, '#FFE38A') +
      sparkle(170, 130, 6, '#FFE38A'),
  },
};
