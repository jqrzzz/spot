/**
 * Level 1 — Sunrise at the Canyon Rim.
 * The very first Sunset Canyon picture: dawn breaks pink and gold over the far mesas. Bramble the
 * bison calf stands at the canyon rim waving good morning to the sun, Juno the kit fox sits beside
 * him and Hoot the owl stretches on her boulder, while a striped hot-air balloon rises from the
 * canyon and the river glints far, far below. Practises colours, counting, shapes and position.
 */
import type { Level, Point } from '../../core/types.ts';
import { circle, defs, ellipse, n, path, polar, range, rect, sparkle, stroke, url } from '../../art/kit.ts';
import { bisonHerd, bramble, hoot, juno, quailFamily } from './characters.ts';
import {
  S,
  backpack,
  boulder,
  canteen,
  canyonDefs,
  desertFlower,
  desertGround,
  farMesas,
  flowerPatch,
  grassTuft,
  hoodoo,
  hotAirBalloon,
  lookoutTower,
  mesa,
  pebbles,
  pine,
  river,
  sky,
  streakCloud,
  sun,
  waterfall,
} from './props.ts';

/* ------------------------------------------------------------------ layout */

/** Sun: centre x, y, radius. */
const SUN: [number, number, number] = [596, 210, 44];
/** The big balloon rising out of the canyon: envelope centre x, y, scale. */
const BALLOON: [number, number, number] = [172, 128, 0.72];
/** Far rim (top of the gorge wall), the river far below, and the near rim we stand on. */
const FAR_RIM = 352;
const RIVER_Y = 448;
const NEAR_RIM = 480;
/** Pines at the rim: x, base, height. The third only grows in the changed picture. */
const PINES: Array<[number, number, number]> = [
  [62, 516, 192],
  [142, 500, 140],
];
const PINE_EXTRA: [number, number, number] = [200, 514, 112];
const pinePts = (list: Array<[number, number, number]>): Point[] => list.map(([x, b, h]) => [x, n(b - h * 0.52)] as Point);
/** The friends. */
const BRAMBLE: [number, number, number] = [418, 588, 1.08];
const JUNO: [number, number, number] = [274, 580, 0.86];
const ROCK: [number, number, number, number] = [688, 584, 116, 52];
const HOOT: [number, number, number] = [688, 536, 0.86];
/** The little waterfall pouring down the far gorge wall. */
const FALL: [number, number, number] = [548, FAR_RIM - 2, 30];

/* ------------------------------------------------------------------ local helpers */

/** Golden sunbeams around the sun (drawn behind the sun disc). */
function sunRays(x: number, y: number, r: number): string {
  const d = range(12)
    .map((i) => {
      const [ax, ay] = polar(x, y, r * 1.24, i * 30 + 15);
      const [bx, by] = polar(x, y, r * 1.72, i * 30 + 15);
      return `M${n(ax)} ${n(ay)}L${n(bx)} ${n(by)}`;
    })
    .join('');
  return path(d, 'none', stroke('#F29A62', r * 0.24)) + path(d, 'none', stroke('#FFD66B', r * 0.15));
}

/** A tiny far-away bird (a soft "v"). */
const bird = (x: number, y: number, s = 1): string => path(`M${n(x - 9 * s)} ${n(y - 4 * s)}Q${n(x - 4 * s)} ${n(y - 6 * s)} ${x} ${n(y + 1 * s)}Q${n(x + 4 * s)} ${n(y - 6 * s)} ${n(x + 9 * s)} ${n(y - 4 * s)}`, 'none', stroke('#8E6A9A', 2.6 * s));

/** The pale plateau of the far rim, between the horizon mesas and the gorge. */
function farPlateau(): string {
  let s = path(`M-10 300Q200 292 400 298T810 296V${FAR_RIM + 10}H-10Z`, '#F7BFAE');
  s += path('M-10 300Q200 292 400 298T810 296', 'none', { ...stroke('#E79A9E', 3), opacity: 0.6 });
  for (const [x, y, w] of [
    [120, 318, 60],
    [330, 326, 46],
    [470, 314, 54],
    [740, 322, 50],
  ])
    s += path(`M${x} ${y}q${n(w / 2)} -5 ${w} 0`, 'none', { ...stroke('#E79A9E', 2.6), opacity: 0.45 });
  return s;
}

/** The far wall of the gorge stepping down from the far rim to the river: an upper cliff, a narrow terrace, a lower cliff and a talus slope. */
function gorgeWall(): string {
  const top = FAR_RIM;
  const terrace = top + 50;
  const bottom = RIVER_Y + 8;
  const edge = `M-10 ${top}L60 ${top + 2}L140 ${top - 1}L260 ${top + 3}L380 ${top}L500 ${top + 2}L620 ${top - 1}L720 ${top + 2}L810 ${top}`;
  let s = path(`${edge}V${bottom}H-10Z`, url('snRockSunset'));
  // strata on the upper cliff
  for (const [y, c, w] of [
    [top + 13, '#FFC6AA', 6],
    [top + 27, '#E57F90', 5],
    [top + 40, '#FFB2A2', 6],
  ] as Array<[number, string, number]>)
    s += path(`M-10 ${y}Q200 ${y - 4} 400 ${y + 1}T810 ${y - 2}`, 'none', { ...stroke(c, w), opacity: 0.75 });
  // buttresses and gullies in soft shade (light from the upper left)
  for (const [x, w] of [
    [90, 40],
    [250, 54],
    [430, 36],
    [590, 30],
  ])
    s += path(`M${x} ${top + 4}L${x + w * 0.6} ${top + 4}L${x + w} ${terrace}L${x + w * 0.2} ${terrace}Z`, '#B5566E', { opacity: 0.13 });
  // the terrace with tiny shrubs
  const tEdge = `M-10 ${terrace}Q160 ${terrace - 4} 330 ${terrace + 1}T660 ${terrace - 1}T820 ${terrace}`;
  s += path(`${tEdge}V${terrace + 9}H-10Z`, '#FFCDB4');
  s += path(tEdge, 'none', { ...stroke('#C98078', 2.6), opacity: 0.8 });
  for (const [x, r] of [
    [34, 5],
    [48, 4],
    [180, 5],
    [372, 4.5],
    [386, 3.5],
    [610, 5],
  ])
    s += circle(x, terrace - r + 2, r, '#B4D9A8', stroke('#6E9E7E', 1.8));
  // lower cliff
  for (const [y, c, w] of [
    [terrace + 18, '#E57F90', 5],
    [terrace + 31, '#FFC6AA', 5],
  ] as Array<[number, string, number]>)
    s += path(`M-10 ${y}Q220 ${y + 3} 420 ${y - 1}T810 ${y + 1}`, 'none', { ...stroke(c, w), opacity: 0.7 });
  // talus slope down to the water
  s += path(`M-10 ${RIVER_Y - 8}Q200 ${RIVER_Y - 14} 420 ${RIVER_Y - 12}T820 ${RIVER_Y - 18}V${bottom}H-10Z`, '#FFC9B4', { opacity: 0.9 });
  s += path(edge, 'none', stroke('#A5566E', 3.5));
  s += path(`M-10 ${top + 3}L810 ${top + 3}`, 'none', { ...stroke('#FFFFFF', 3), opacity: 0.35 });
  // the morning haze settling in the gorge
  s += rect(-10, top + 24, 820, bottom - top, 0, url('snHaze'), { opacity: 0.7 });
  return s;
}

/** A rocky spur jutting in from the right, hiding where the river comes from. */
function rockSpur(): string {
  const d = `M820 ${FAR_RIM + 6}L700 ${FAR_RIM + 10}Q684 ${FAR_RIM + 10} 686 ${FAR_RIM + 22}L690 ${FAR_RIM + 44}L674 ${FAR_RIM + 48}L668 ${RIVER_Y - 18}Q662 ${RIVER_Y - 4} 640 ${RIVER_Y}L820 ${RIVER_Y + 20}Z`;
  let s = path(d, url('snRockSunset'), stroke('#A5566E', 3.5));
  s += path(`M700 ${FAR_RIM + 24}L820 ${FAR_RIM + 22}M694 ${FAR_RIM + 38}L820 ${FAR_RIM + 36}M676 ${RIVER_Y - 30}L820 ${RIVER_Y - 30}`, 'none', { ...stroke('#FFC6AA', 5), opacity: 0.7 });
  s += path(`M698 ${FAR_RIM + 14}L686 ${FAR_RIM + 24}L690 ${FAR_RIM + 44}`, 'none', { ...stroke('#FFFFFF', 3), opacity: 0.45 });
  s += pine(744, FAR_RIM + 10, 34, { shadow: false }) + pine(770, FAR_RIM + 8, 26, { shadow: false });
  return s;
}

/** The rocky lip of the near rim (the edge we stand on). */
function rimLip(): string {
  let s = '';
  for (const [x, y, rx, ry] of [
    [40, NEAR_RIM + 6, 30, 10],
    [250, NEAR_RIM + 2, 24, 8],
    [520, NEAR_RIM + 4, 34, 10],
    [612, NEAR_RIM - 2, 20, 7],
    [780, NEAR_RIM + 2, 26, 9],
  ])
    s += ellipse(x, y, rx, ry, '#F7C0A4', stroke('#C98078', 3)) + ellipse(x - rx * 0.35, y - ry * 0.35, rx * 0.3, ry * 0.25, '#FFFFFF', { opacity: 0.5 });
  return s;
}

/* ------------------------------------------------------------------ level */

export const level1: Level = {
  id: 'sc-1',
  title: 'Sunrise at the Canyon Rim',
  findCount: 3,
  bigCount: 5,
  differences: [
    {
      id: 'balloon',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'rect', x: BALLOON[0] - 54, y: BALLOON[1] - 62, w: 108, h: 108 },
      label: 'Pink or blue balloon?',
      say: 'A pink balloon… and a blue balloon!',
    },
    {
      id: 'hat',
      kind: 'remove',
      theme: 'memory',
      hit: { type: 'rect', x: BRAMBLE[0] - 72, y: 350, w: 144, h: 80 },
      label: 'Hat or no hat?',
      say: 'Bramble has his cowboy hat… and no hat at all!',
    },
    {
      id: 'pines',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 18, y: 318, w: 222, h: 206 },
      label: '2 pine trees and 3 pine trees',
      say: 'Two pine trees… and three pine trees!',
      count: { a: pinePts(PINES), b: pinePts([...PINES, PINE_EXTRA]) },
    },
    // big-kid extras
    {
      id: 'hoot',
      kind: 'position',
      theme: 'position',
      hit: { type: 'rect', x: 598, y: 410, w: 180, h: 132 },
      label: 'Wings up or wings down?',
      say: 'Hoot keeps her wings down… and stretches them up high!',
    },
    {
      id: 'rays',
      kind: 'shape',
      theme: 'shapes',
      hit: { type: 'circle', cx: SUN[0], cy: SUN[1], r: 84 },
      label: 'Sun with rays or no rays?',
      say: 'The sun shines with golden rays… and without them!',
    },
    // replay extra
    {
      id: 'waterfall',
      kind: 'add',
      theme: 'nature',
      hit: { type: 'rect', x: FALL[0] - 34, y: FAR_RIM - 16, w: 68, h: 128 },
      label: 'Waterfall or no waterfall?',
      say: 'Look! A little waterfall splashes into the river!',
    },
  ],
  draw(c) {
    let s = defs(canyonDefs());

    /* ---------------- dawn sky */
    s += sky('sunset', { glow: [SUN[0], SUN[1] + 10, 280] });
    if (!c.on('rays')) s += sunRays(SUN[0], SUN[1], SUN[2]);
    s += sun(SUN[0], SUN[1], SUN[2], { setting: true, mood: 'joy' });
    s += streakCloud(390, 92, 230, { color: '#FFE3EE' }) + streakCloud(712, 70, 150, { color: '#FFEBDC' }) + streakCloud(300, 186, 120, { color: '#FFF0E6', opacity: 0.9 }) + streakCloud(40, 44, 140, { color: '#FFE0EC', opacity: 0.85 });
    s += bird(318, 128) + bird(342, 116, 0.8) + bird(726, 132, 0.9) + bird(448, 40, 0.7);
    s += sparkle(500, 44, 7, '#FFF6E0') + sparkle(770, 200, 6, '#FFF6E0') + sparkle(28, 160, 5, '#FFF6E0');

    /* ---------------- the far side: horizon mesas, plateau and buttes */
    s += farMesas(296, { time: 'sunset', seed: 7, height: 58 });
    s += farPlateau();
    s += mesa(122, 362, 290, 128, { time: 'sunset', seed: 4, pines: 0, top: 0.62 });
    s += lookoutTower(66, 236, 0.2, { roof: '#7FB5D9', flag: '#FFC35C' }) + pine(104, 236, 26, { shadow: false }) + pine(124, 236, 20, { shadow: false });
    s += hoodoo(392, 360, 64, { time: 'sunset', stack: 3 }) + hoodoo(420, 358, 44, { time: 'sunset', stack: 2 });
    s += mesa(718, 360, 200, 104, { time: 'sunset', seed: 9, top: 0.42 });
    s += bisonHerd(520, 334, { count: 3, s: 0.18, spacing: 120 });

    /* ---------------- the gorge, the waterfall and the river far below */
    s += gorgeWall();
    if (c.on('waterfall')) s += waterfall(FALL[0], FALL[1], RIVER_Y - 6, FALL[2], { mist: false });
    s += river(
      [
        [664, RIVER_Y - 12, 3],
        [600, RIVER_Y - 8, 7],
        [470, RIVER_Y - 2, 10],
        [300, RIVER_Y + 6, 13],
        [120, RIVER_Y + 12, 15],
        [-20, RIVER_Y + 16, 16],
      ],
      { dir: 'across', seed: 5, bank: '#C98078' },
    );
    s += rockSpur();

    /* ---------------- the balloon rising out of the canyon */
    s += hotAirBalloon(BALLOON[0], BALLOON[1], BALLOON[2], { color: c.pick('balloon', '#FF9FB4', '#8FCBFF'), stripe: '#FFE38A', stripes: 3, sandbags: 2 });

    /* ---------------- the near rim */
    s += desertGround(NEAR_RIM, { time: 'sunset', seed: 12, wave: 8, tufts: 0, pebbles: 5 });
    s += rimLip();

    // pines at the rim (back to front)
    const pines = c.on('pines') ? [...PINES, PINE_EXTRA] : PINES;
    for (const [x, b, h] of pines) s += pine(x, b, h, { cones: h > 150 ? 3 : 2, tiers: h > 150 ? 4 : 3 });
    s += grassTuft(110, 528, 0.9) + grassTuft(16, 540, 0.8);

    // Hoot on her boulder
    s += boulder(ROCK[0], ROCK[1], ROCK[2], ROCK[3], { color: '#F7C0A4', flower: S.flowers[2] });
    s += hoot(HOOT[0], HOOT[1], { s: HOOT[2], pose: c.pick('hoot', 'stand', 'fly'), mood: c.pick('hoot', 'happy', 'joy'), shadow: !c.on('hoot') });

    // Juno sits and watches the sunrise
    s += juno(JUNO[0], JUNO[1], { s: JUNO[2], pose: 'sit', mood: 'calm', bandana: S.brights[1] });

    // Bramble waves good morning to the sun
    s += backpack(522, 566, 0.72, S.brights[2]) + canteen(552, 584, 0.6, '#FF9F7A');
    s += bramble(BRAMBLE[0], BRAMBLE[1], { s: BRAMBLE[2], pose: 'wave', mood: 'joy', hat: c.on('hat') ? false : '#F28B7C', bandana: '#7FC8FF' });

    // the quail family out for a morning walk, and wildflowers
    s += quailFamily(146, 594, { count: 3, s: 0.5 });
    s += flowerPatch(4, 4, { x: 568, y: 578, w: 70, h: 14 }, { s: 0.6 });
    s += desertFlower(782, 592, 0.7, { kind: 'lupine' }) + desertFlower(764, 596, 0.6, { kind: 'poppy', color: S.flowers[0] }) + desertFlower(330, 598, 0.6, { kind: 'daisy', color: S.flowers[1] });
    s += pebbles(8, 4, { x: 200, y: 586, w: 60, h: 10 });
    s += sparkle(250, 360, 6, '#FFF6E0') + sparkle(640, 330, 6, '#FFF6E0');
    return s;
  },
  sticker: {
    id: 'st-sc-1',
    name: 'Good Morning Bramble',
    draw: () =>
      defs(canyonDefs()) +
      circle(100, 104, 88, url('snGlowPink')) +
      sun(154, 50, 24, { setting: true, mood: 'joy' }) +
      bramble(94, 188, { s: 0.88, pose: 'wave', mood: 'joy', hat: '#F28B7C', bandana: '#7FC8FF' }) +
      sparkle(30, 52, 8, '#FFE38A') +
      sparkle(176, 120, 7, '#FFE38A') +
      sparkle(24, 140, 6, '#FFE38A'),
  },
};
