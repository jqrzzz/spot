/** Iceland’s Northern Lights — cover, map backdrop and world medal. */
import type { Sticker } from '../../core/types.ts';
import { P, circle, darken, defs, ellipse, linear, path, polar, range, stroke, url } from '../../art/kit.ts';
import { ember, waddles } from '../castle-town/characters.ts';
import { flyingPuffin, lundi, puffin } from './characters.ts';
import {
  IC,
  auroraCurtain,
  burrow,
  cairn,
  cliffLedge,
  cloud,
  farMountains,
  fence,
  fishingBoat,
  geyser,
  gull,
  horse,
  hotPool,
  iceberg,
  icelandDefs,
  lupineClump,
  meadow,
  moon,
  mossRock,
  seaCliff,
  seaStack,
  sea,
  sky,
  snowField,
  sparkle,
  star,
  steam,
  sun,
  thrift,
  turfHouse,
  visitorHat,
  waterfall,
} from './props.ts';

/* ------------------------------------------------------------------ cover (800×600) */

export function cover(): string {
  let s = defs(icelandDefs());
  s += sky('night', { stars: 46, seed: 4, starH: 300 });
  s += auroraCurtain(-30, 840, 236, { height: 190, color: 'green', folds: 1.6, seed: 2 });
  s += auroraCurtain(80, 640, 176, { height: 120, color: 'violet', folds: 1.1, seed: 5, phase: 1, opacity: 0.85 });
  s += auroraCurtain(420, 840, 260, { height: 140, color: 'pink', folds: 1, seed: 8, phase: 2, opacity: 0.8 });
  s += moon(694, 70, 26, { phase: 'crescent', mood: 'sleepy' });
  s += star(120, 70, 7, '#FFF6D6') + star(300, 40, 5, '#FFF6D6') + star(560, 96, 6, '#FFF6D6');
  s += farMountains(330, {
    time: 'night',
    seed: 6,
    peaks: [
      [150, 236, 140, 'table'],
      [420, 220, 120, 'cone'],
      [680, 244, 150, 'table'],
    ],
  });
  s += sea(330, { time: 'night', seed: 3, wavelets: 6 });
  s += iceberg(600, 372, 0.5, { shape: 'arch', time: 'night' }) + iceberg(730, 360, 0.34, { shape: 'peak', time: 'night', flip: true });
  s += snowField(392, { time: 'night', seed: 7 });
  // geyser and turf houses
  s += geyser(110, 470, 0.62, { state: 'erupt', time: 'night', height: 200 });
  s += turfHouse(300, 452, 0.62, { time: 'night', lit: true, snow: true, smoke: true, wall: IC.walls[0] });
  s += turfHouse(410, 440, 0.48, { time: 'night', lit: true, snow: true, wall: IC.walls[2], door: IC.doors[2], windows: 1 });
  s += puffin(520, 470, 0.66, { mood: 'joy', wings: 'up' }) + puffin(560, 476, 0.6, { flip: true, mood: 'happy' });
  // friends
  s += waddles(196, 584, { s: 0.94, helmet: false, scarf: IC.wool[0], pose: 'cheer', mood: 'joy' });
  s += visitorHat('waddles', 196, 584, 0.94, IC.wool[3], { pattern: 'zigzag' });
  s += ember(640, 584, { s: 0.86, scarf: IC.wool[1], mood: 'joy', breath: 'sparkles', flip: true });
  s += lundi(410, 590, { s: 1.4, pose: 'cheer', mood: 'joy', scarf: IC.wool[4], scarfStripe: '#FFFFFF', hat: IC.wool[2], hatPattern: 'zigzag' });
  s += sparkle(300, 300, 8, '#FFF3C8') + sparkle(530, 370, 7) + sparkle(80, 360, 6) + sparkle(760, 420, 8);
  return s;
}

/* ------------------------------------------------------------------ map backdrop (1200×800) */

export function mapArt(): string {
  let s = defs(icelandDefs());
  s += sky('day', { w: 1200, h: 300 });
  s += cloud(260, 60, 0.5) + cloud(820, 44, 0.42, { opacity: 0.9 });
  s += sun(1100, 66, 30, { mood: 'happy' });
  s += farMountains(214, {
    w: 1200,
    seed: 9,
    peaks: [
      [420, 130, 130, 'table'],
      [640, 118, 110, 'cone'],
      [860, 140, 150, 'table'],
    ],
  });
  s += sea(214, { w: 1200, h: 300, seed: 4, wavelets: 8 });
  s += fishingBoat(560, 252, 0.34, { hull: '#FF8F7A', floats: [IC.brights[2], IC.brights[4]] });
  s += seaStack(760, 262, 0.3, { shape: 'twin' });
  // a calm, wide meadow in the middle
  s += meadow(270, { w: 1220, h: 810, seed: 11, tufts: 10, flowers: ['#FFFFFF', IC.brights[1]] });
  s += path('M360 420Q480 396 600 420M620 560Q740 536 860 560M380 660Q500 640 620 660', 'none', { ...stroke('#FFFFFF', 4), opacity: 0.3 });

  // left edge: the puffin cliff with its waterfall
  s += seaCliff(
    [
      [-12, 210],
      [80, 214],
      [160, 236],
      [214, 270],
    ],
    520,
    { seed: 5, grass: 60 },
  );
  s += cliffLedge(60, 360, 80) + cliffLedge(150, 430, 64);
  s += waterfall(190, 288, 520, 24, { seed: 3 });
  s += burrow(50, 250, 0.9) + burrow(120, 262, 0.8);
  s += puffin(30, 232, 0.72, { mood: 'joy' }) + puffin(90, 238, 0.7, { flip: true }) + puffin(150, 252, 0.66, { fish: 2 });
  s += puffin(60, 360, 0.56, { mood: 'sleepy' });
  s += ellipse(150, 528, 170, 26, '#8FD8EC', stroke('#5FB3C4', 3)) + path('M70 528q10 -6 20 0t20 0M190 534q10 -6 20 0t20 0', 'none', { ...stroke('#FFFFFF', 3), opacity: 0.8 });
  s += lupineClump(60, 640, 1, { count: 5, seed: 3 }) + lupineClump(250, 760, 0.9, { count: 4, seed: 8 });
  s += cairn(160, 700, 0.9, {});
  s += lundi(120, 790, { s: 0.9, pose: 'wave', mood: 'joy', fish: 3, scarf: IC.wool[4], scarfStripe: '#FFFFFF' });
  s += flyingPuffin(300, 160, 0.8, { wings: 'up' });

  // right edge: the geyser valley with turf houses and horses
  s += geyser(1100, 420, 0.66, { state: 'erupt', height: 210 });
  s += steam(1010, 300, 0.8, { opacity: 0.6 });
  s += turfHouse(980, 330, 0.5, { smoke: true, wall: IC.walls[0] }) + turfHouse(1150, 316, 0.42, { wall: IC.walls[2], door: IC.doors[3], windows: 1 });
  s += hotPool(1060, 560, 90, 26, {});
  s += fence(900, 1210, 700, {});
  s += horse(1000, 700, 0.66, { mane: '#FFF1D6' }) + horse(1130, 690, 0.58, { coat: '#9C8DB8', mane: '#5E4E7A', graze: true, flip: true });
  s += lupineClump(930, 780, 0.9, { count: 4, seed: 6 }) + thrift(1160, 780, 1) + mossRock(860, 790, 90, 40, {});
  s += gull(470, 110, 0.7) + gull(520, 130, 0.56, { flip: true });
  s += sparkle(400, 300, 8) + sparkle(820, 330, 7) + sparkle(600, 740, 6);
  return s;
}

/* ------------------------------------------------------------------ medal */

function badgeArt(): string {
  const rib = (side: 1 | -1, col: string) =>
    path(`M${100 + side * 12} 140L${100 + side * 44} 192L${100 + side * 30} 186L${100 + side * 22} 198L${100 + side * 2} 148Z`, col, stroke(darken(col, 0.3), 3.5));
  const ring = (r: number, fill: string, line?: string) =>
    range(18)
      .map((i) => {
        const [x, y] = polar(100, 92, 74, i * 20);
        return circle(x, y, r, fill, line ? stroke(line, 4) : {});
      })
      .join('');
  return (
    defs(
      icelandDefs(),
      linear('icbFace', [
        [0, '#4A4F9E'],
        [0.55, '#6A71C0'],
        [1, '#A3ACEB'],
      ]),
    ) +
    rib(-1, '#FF8F7A') +
    rib(1, '#7FD3B0') +
    ring(12, P.gold, P.goldDeep) +
    circle(100, 92, 72, P.gold) +
    ring(10, P.gold) +
    circle(100, 92, 64, '#FFE89A', stroke(P.goldDeep, 4)) +
    circle(100, 92, 55, url('icbFace'), stroke('#4C5285', 3.5)) +
    auroraCurtain(48, 152, 96, { height: 46, color: 'green', folds: 0.8, seed: 3, rays: 4 }) +
    path('M47 112Q72 96 100 106Q128 96 153 112Q150 136 100 147Q50 136 47 112Z', '#EAF2FF') +
    lundi(100, 140, { s: 0.42, pose: 'cheer', mood: 'joy', scarf: '#FF8F7A', scarfStripe: '#FFFFFF', shadow: false }) +
    star(70, 62, 5, '#FFF6D6') +
    star(136, 70, 4, '#FFF6D6') +
    sparkle(36, 40, 8, '#FFF3C8') +
    sparkle(170, 128, 7) +
    sparkle(28, 122, 6) +
    ellipse(70, 52, 14, 7, '#FFFFFF', { opacity: 0.55, transform: 'rotate(-30 70 52)' })
  );
}

export const badge: Sticker = { id: 'badge-ic', name: 'Northern Lights Puffin Medal', draw: badgeArt };

