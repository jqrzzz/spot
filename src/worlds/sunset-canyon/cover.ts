/** Sunset Canyon — cover, map backdrop and world medal. */
import type { Sticker } from '../../core/types.ts';
import { P, circle, darken, defs, ellipse, linear, path, polar, range, rect, sparkle, stroke, url } from '../../art/kit.ts';
import { bisonHerd, bramble, butterflies, dusty, hoot, jackrabbit, juno, quailFamily, sage } from './characters.ts';
import {
  S,
  barrelCactus,
  boulder,
  campfire,
  canyonDefs,
  coveredWagon,
  desertFlower,
  desertGround,
  farMesas,
  flowerPatch,
  geyser,
  grassTuft,
  hoodoo,
  hotAirBalloon,
  hotSpring,
  logCabin,
  lookoutTower,
  marshmallowStick,
  mesa,
  pebbles,
  pine,
  pineRow,
  place,
  pricklyPear,
  raft,
  railFence,
  river,
  rockArch,
  saguaro,
  sky,
  streakCloud,
  sun,
  tent,
  trailSign,
  tumbleweed,
} from './props.ts';

/* ------------------------------------------------------------------ cover (800×600) */

export function cover(): string {
  let s = defs(canyonDefs());
  // sunset sky, clouds and balloons
  s += sky('sunset', { glow: [470, 220, 300] });
  s += sun(470, 202, 48, { setting: true, mood: 'calm' });
  s += streakCloud(170, 150, 250, { color: '#FFE0EC' }) + streakCloud(640, 92, 210, { color: '#FFEBDC' }) + streakCloud(420, 52, 150, { color: '#FFF1F4', opacity: 0.9 });
  s += hotAirBalloon(116, 104, 0.62, { color: '#FF9FB4', stripe: '#FFE38A', stripes: 3 });
  s += hotAirBalloon(318, 64, 0.36, { color: '#9CC9FF', stripe: '#FFFFFF', pattern: 'bands', stripes: 2, flame: false });
  s += hotAirBalloon(712, 168, 0.44, { color: '#FFE38A', stripe: '#A98BFF', pattern: 'zigzag', stripes: 2 });
  // far land
  s += farMesas(300, { time: 'sunset', seed: 12, height: 50 });
  // mid-ground rocks
  s += mesa(138, 392, 330, 172, { time: 'sunset', pines: 0, seed: 3 });
  s += lookoutTower(206, 222, 0.27, { roof: '#7FB5D9', flag: '#FFC35C' }) + pine(118, 222, 30, { shadow: false }) + pine(90, 222, 24, { shadow: false });
  s += rockArch(642, 392, 250, 168, { time: 'sunset' });
  s += hoodoo(778, 404, 118, { time: 'sunset', stack: 3 });
  s += desertGround(386, { time: 'sunset', seed: 5, wave: 10, tufts: 0, pebbles: 0 });
  // the river winding out from under the arch
  s += river(
    [
      [640, 398, 4],
      [580, 414, 8],
      [470, 432, 12],
      [320, 446, 15],
      [150, 452, 17],
      [-20, 456, 19],
    ],
    { dir: 'across', seed: 3 },
  );
  s += bisonHerd(604, 404, { count: 2, s: 0.22, spacing: 120 });
  s += quailFamily(292, 492, { count: 3, s: 0.56 });
  s += tumbleweed(592, 446, 14, { motion: true, rot: 20 });
  s += butterflies(236, 424, { count: 3, s: 0.34, spread: 0.6, seed: 6 });

  // left: tall saguaro, Sage toasting a marshmallow at the campfire
  s += saguaro(44, 566, 236, { arms: 3, flowers: 3 });
  s += grassTuft(96, 566, 1) + desertFlower(18, 590, 0.8, { kind: 'lupine' });
  s += campfire(252, 588, 0.6, { flames: 3 });
  s += sage(150, 578, { s: 0.9, pose: 'hold', mood: 'joy', holding: marshmallowStick(-8, -38, 0.8, { rot: -16, count: 2, toast: 'golden', len: 120 }) });
  // the friends
  s += juno(344, 566, { s: 0.92, pose: 'cheer', mood: 'joy', bandana: S.brights[1] });
  s += bramble(468, 584, { s: 1.08, pose: 'wave', mood: 'joy', hat: '#F28B7C', bandana: '#7FC8FF' });
  s += dusty(598, 584, { s: 0.86, pose: 'wave', mood: 'happy', burrow: true });
  // right: Hoot on a boulder, prickly pear and barrel cactus
  s += boulder(722, 560, 112, 56, { color: '#F7C0A4' });
  s += hoot(722, 512, { s: 0.74, pose: 'wave', mood: 'happy' });
  s += pricklyPear(770, 600, 0.6, { pads: 6, flowers: 2, fruit: 1 }) + barrelCactus(682, 600, 0.55, { blooms: 3 });
  s += flowerPatch(11, 7, { x: 330, y: 588, w: 230, h: 10 }, { s: 0.6 });
  s += pebbles(4, 5, { x: 520, y: 590, w: 100, h: 8 });
  s += sparkle(560, 340, 9, '#FFF6E0') + sparkle(388, 312, 7, '#FFF6E0') + sparkle(30, 300, 6, '#FFF6E0');
  return s;
}

/* ------------------------------------------------------------------ map backdrop (1200×800) */

export function mapArt(): string {
  let s = defs(canyonDefs());
  s += sky('day', { w: 1200, h: 260, glow: [1080, 70, 180] });
  s += sun(1092, 62, 32, { mood: 'happy' });
  s += streakCloud(300, 70, 190) + streakCloud(760, 50, 150, { opacity: 0.85 });
  s += hotAirBalloon(560, 74, 0.42, { color: '#FF9FB4', stripe: '#FFE38A', stripes: 3 });
  s += hotAirBalloon(900, 116, 0.32, { color: '#B9F0C9', stripe: '#A98BFF', pattern: 'dots', stripes: 5 });
  s += farMesas(196, { w: 1200, seed: 11, height: 70 });
  s += pineRow(380, 860, 210, { h: 30, seed: 9 });
  // a big calm sandy plain in the middle
  s += desertGround(200, { w: 1200, h: 800, seed: 21, wave: 16, tufts: 4, pebbles: 6 });
  s += path('M320 360Q450 336 580 360M660 470Q790 446 920 470M330 590Q460 566 590 590', 'none', { ...stroke('#FFFFFF', 4), opacity: 0.4 });

  // top-left: a mesa reaching off the edge, a log cabin and pines
  s += mesa(110, 284, 360, 170, { pines: 2, seed: 5 });
  s += pine(258, 330, 92, { cones: 2 }) + pine(296, 342, 66);
  s += logCabin(120, 380, 0.62, { smoke: true, flowers: S.flowers[0] });
  s += juno(240, 420, { s: 0.6, pose: 'wave', mood: 'joy', bandana: S.brights[1] });
  s += railFence(20, 220, 420, { posts: 4, h: 40 });
  // left edge: saguaros, campfire, Bramble and Sage
  s += saguaro(54, 640, 220, { arms: 2, flowers: 2 }) + saguaro(170, 560, 120, { arms: 1 });
  s += campfire(150, 712, 0.55, { flames: 3 }) + tent(64, 772, 0.55, { color: '#9ED8A6', flag: '#FF8FB1' });
  s += bramble(250, 760, { s: 0.74, pose: 'wave', mood: 'joy', hat: '#F28B7C', bandana: '#7FC8FF' });
  s += sage(110, 790, { s: 0.6, pose: 'cheer', mood: 'joy' });
  s += quailFamily(470, 780, { count: 4, s: 0.6, flip: true });
  s += flowerPatch(5, 6, { x: 300, y: 760, w: 140, h: 30 }, { s: 0.7 });

  // top-right: the arch, hoodoos and the lookout tower
  s += rockArch(1050, 300, 280, 180, { seed: 3 });
  s += hoodoo(1176, 320, 140, { stack: 4 }) + hoodoo(910, 288, 84, { stack: 2 });
  s += lookoutTower(1130, 470, 0.5, { roof: '#7FB5D9' });
  s += hoot(1040, 460, { s: 0.54, pose: 'wave', mood: 'happy' });
  s += trailSign(950, 470, 0.5, { boards: [{ symbol: 'tent', dir: -1 }, { symbol: 'balloon', dir: 1 }] });
  // right edge: geyser + hot spring, Dusty's burrow, prickly pears
  s += hotSpring(1070, 560, 90, 26, { steam: 2 });
  s += geyser(1150, 600, 0.5, { height: 180 });
  s += dusty(940, 640, { s: 0.6, pose: 'lookout', burrow: true });
  s += pricklyPear(1150, 700, 0.6, { pads: 7, flowers: 3, fruit: 1 }) + barrelCactus(1050, 690, 0.5);
  s += jackrabbit(830, 700, 0.5, { pose: 'hop' });
  // bottom-right: the river with a raft
  s += river(
    [
      [700, 830, 40],
      [860, 788, 36],
      [1000, 760, 34],
      [1110, 770, 34],
      [1220, 750, 36],
    ],
    { dir: 'across', seed: 4 },
  );
  s += raft(1000, 770, 0.38, { color: '#FFC35C', paddles: 2 });
  s += coveredWagon(640, 280, 0.34, { patches: ['#FF8FB1'] });
  s += butterflies(640, 700, { count: 3, s: 0.34, spread: 0.8, seed: 2 });
  s += tumbleweed(760, 300, 12, { motion: true });
  return s;
}

/* ------------------------------------------------------------------ medal */

function badgeArt(): string {
  const rib = (side: 1 | -1, col: string) =>
    path(`M${100 + side * 12} 140L${100 + side * 44} 192L${100 + side * 30} 186L${100 + side * 22} 198L${100 + side * 2} 148Z`, col, stroke(darken(col, 0.3), 3.5));
  const scallops = range(18)
    .map((i) => {
      const [x, y] = polar(100, 92, 74, i * 20);
      return circle(x, y, 12, P.gold, stroke(P.goldDeep, 4));
    })
    .join('');
  const fill = range(18)
    .map((i) => {
      const [x, y] = polar(100, 92, 74, i * 20);
      return circle(x, y, 10, P.gold);
    })
    .join('');
  const inner =
    rect(30, 20, 140, 150, 0, url('sbFace')) +
    sun(100, 72, 16, { setting: true, mood: false, glow: 2.6 }) +
    path('M40 124L48 104H66L72 116L84 110L90 124Z', '#EAA6BA') +
    path('M112 124L118 108H130L134 98H150L158 124Z', '#EAA6BA') +
    place(mesa(0, 0, 120, 70, { time: 'sunset', bands: 2, shadow: false }), 62, 124, 0.42) +
    place(rockArch(0, 0, 120, 92, { time: 'sunset', bands: 2 }), 140, 124, 0.42) +
    rect(30, 121, 140, 60, 0, '#FFDABB') +
    path('M30 122Q100 117 170 122', 'none', stroke('#E8A48E', 2.4)) +
    hotAirBalloon(136, 54, 0.17, { color: '#FF9FB4', stripe: '#FFE38A', stripes: 2 }) +
    hotAirBalloon(66, 62, 0.11, { color: '#9CC9FF', stripe: '#FFFFFF', pattern: 'bands', stripes: 2, flame: false }) +
    place(saguaro(0, 0, 150, { arms: 2, shadow: false, flowers: 1 }), 54, 150, 0.4) +
    bramble(100, 172, { s: 0.4, mood: 'joy', pose: 'wave', hat: '#F28B7C', bandana: '#7FC8FF', shadow: false });
  return (
    defs(
      canyonDefs(),
      linear('sbFace', [
        [0, '#B9A6EC'],
        [0.45, '#FFB8C2'],
        [1, '#FFE0A8'],
      ]),
      `<clipPath id="sbClip"><circle cx="100" cy="92" r="54"/></clipPath>`,
    ) +
    rib(-1, '#F28B7C') +
    rib(1, '#7FC8FF') +
    scallops +
    circle(100, 92, 72, P.gold) +
    fill +
    circle(100, 92, 64, '#FFE89A', stroke(P.goldDeep, 4)) +
    `<g clip-path="url(#sbClip)">${inner}</g>` +
    circle(100, 92, 55, 'none', stroke('#D9826E', 3.5)) +
    sparkle(36, 40, 8, '#FFF3C8') +
    sparkle(170, 128, 7) +
    sparkle(28, 122, 6) +
    ellipse(70, 52, 14, 7, '#FFFFFF', { opacity: 0.5, transform: 'rotate(-30 70 52)' })
  );
}

export const badge: Sticker = { id: 'badge-sc', name: 'Sunset Canyon Ranger Medal', draw: badgeArt };
