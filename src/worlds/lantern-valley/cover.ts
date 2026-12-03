/** Lantern Festival Valley — cover, map backdrop and world medal. */
import type { Sticker } from '../../core/types.ts';
import { P, circle, darken, defs, ellipse, g, linear, path, polar, radial, range, sparkle, stroke, url } from '../../art/kit.ts';
import { butterflies, dumpling, duckling, ducklingLine, goldie, kumo, ren, sparrow, suki } from './characters.ts';
import {
  V,
  archBridge,
  bamboo,
  bambooFence,
  blossom,
  blossomTree,
  bridgeDeckPoint,
  cloudPine,
  fallingPetals,
  firework,
  flowerBush,
  foodStall,
  gardenRock,
  grassTuft,
  hotSpringBack,
  hotSpringFront,
  house,
  kite,
  koiPond,
  lanternPole,
  lanternString,
  meadow,
  mistyMountains,
  moon,
  mountain,
  paperLantern,
  reeds,
  sagPoint,
  steamedDumpling,
  steppingStones,
  sun,
  swirlCloud,
  teaTerraces,
  valleyDefs,
  valleySky,
} from './props.ts';

const L7 = V.lanterns;

/** A held lantern on a little stick (local coords for the 'hold' pose: paws meet near (0, -46)). */
function lanternStick(color: string, k = 1): string {
  return path(`M6 -44L${66 * k} ${-108 * k}`, 'none', stroke(V.woodLine, 6)) + path(`M6 -44L${66 * k} ${-108 * k}`, 'none', stroke(V.wood, 3)) + paperLantern(66 * k, -108 * k, 0.55 * k, { color, lit: true, cord: 8, pattern: 'flower' });
}

/* ------------------------------------------------------------------ cover (800×600) */

export function cover(): string {
  let s = defs(
    valleyDefs(),
    radial('lcSpot', [
      [0, '#FFF6E0', 0.75],
      [0.55, '#FFF0E8', 0.3],
      [1, '#FFF0E8', 0],
    ]),
  );
  s += valleySky({ time: 'sunset' });
  s += moon(668, 98, 40, { mood: 'calm' });
  s += firework(560, 70, 34, { style: 'peony', color: '#FFFFFF', color2: '#FFE38A' }) + firework(752, 176, 24, { color: '#FFE0EC', color2: '#FFFFFF', rays: 10 });
  s += swirlCloud(470, 120, 0.62, { opacity: 0.9 }) + swirlCloud(120, 200, 0.5, { opacity: 0.85, flip: true });
  s += kumo(236, 150, { pose: 'fly', s: 0.42, mood: 'joy' });
  // the valley
  s += mistyMountains(318, { time: 'sunset', seed: 7, height: 0.9 });
  s += teaTerraces(650, 344, 300, { rows: 4, time: 'sunset' });
  s += house(176, 348, 0.5, { roof: '#79C2A8', lanterns: [L7[0], L7[2]], lit: true, storeys: 2 });
  s += house(318, 338, 0.4, { lanterns: [L7[3], L7[4]], lit: true, windows: 'square' });
  s += meadow(336, { time: 'sunset', seed: 3, wave: 10, flowers: 18 });
  s += ellipse(420, 470, 340, 150, url('lcSpot'));
  // kites with strings down to the friends
  s += kite(448, 190, 0.56, { shape: 'fish', color: '#FF9EC4', accent: '#FFFFFF', line: [505, 396] });
  s += kite(150, 238, 0.5, { color: '#FFD66B', accent: '#8EC8FF', line: [190, 340], rot: -10, bows: 2 });
  // edges: bamboo and blossom trees
  s += bamboo(22, 560, 360, { stalks: 3, seed: 4 }) + bamboo(784, 560, 330, { stalks: 3, seed: 8, flip: true });
  s += blossomTree(96, 470, 0.92, { flowers: 10, falling: 4, lanterns: [L7[1], L7[5]] });
  s += blossomTree(724, 452, 0.8, { blossom: '#FFE0EC', flowers: 8, falling: 3, flip: true });
  s += foodStall(250, 446, 0.42, { curtain: '#8EC8FF', baskets: 2, bowls: 1, lanterns: [L7[0], L7[2]], lit: true });
  // koi pond with the red bridge
  s += koiPond(470, 500, 196, 60, { time: 'sunset', lilies: 3, seed: 5 });
  s += archBridge(470, 506, 0.62, { lanterns: [L7[2], L7[0], L7[4]] });
  s += goldie(612, 452, { pose: 'jump', s: 0.42, mood: 'joy', spots: 3 });
  s += reeds(650, 528, 0.66, { flip: true });
  const [rx, ry] = bridgeDeckPoint(470, 506, 0.62, 0.5);
  s += ren(rx, ry + 2, { s: 0.56, pose: 'wave', mood: 'joy', scarf: '#86DDB0' });
  // hot spring with Suki
  s += hotSpringBack(706, 548, 170, { time: 'sunset', steam: 0 });
  s += suki(706, 556, { pose: 'bathe', s: 0.58, mood: 'calm', towel: '#FF9EC4', water: '#D9F5F2' });
  s += hotSpringFront(706, 548, 170, { time: 'sunset', steam: 2 });
  // the friends up front
  s += kumo(318, 596, { s: 0.6, mood: 'happy', scarf: '#FFAE6B', oneLeg: true });
  s += ducklingLine(560, 594, { count: 3, s: 0.56 });
  s += dumpling(168, 594, { s: 1.0, pose: 'hold', mood: 'joy', scarf: '#F47C86', holding: lanternStick(L7[0]) });
  s += flowerBush(40, 600, 0.6, { flowers: 5 }) + grassTuft(290, 596, 1) + grassTuft(470, 600, 0.9);
  // the festival lantern string across the top, with sparrows on the rope
  const lan = [L7[0], L7[2], L7[3], L7[1], L7[4], L7[5], L7[6]].map((color, i) => ({ color, lit: true, shape: (['round', 'oval', 'round', 'tall', 'round', 'oval', 'round'] as const)[i], pattern: (['none', 'stripes', 'flower', 'none', 'dots', 'waves', 'none'] as const)[i] }));
  s += lanternString(-10, 24, 810, 34, 44, lan, { s: 0.56 });
  for (const t of [0.19, 0.22, 0.25]) {
    const [px, py] = sagPoint(-10, 24, 810, 34, 44, t);
    s += sparrow(px, py + 2, 0.5, { flip: t > 0.2 });
  }
  s += fallingPetals(5, 9, { x: 20, y: 220, w: 760, h: 300 });
  s += butterflies(6, 2, { x: 420, y: 330, w: 200, h: 60 }, { s: 0.55 });
  s += sparkle(420, 300, 8, '#FFF6D6') + sparkle(600, 240, 6, '#FFF6D6') + sparkle(140, 260, 6, '#FFF6D6');
  return s;
}

/* ------------------------------------------------------------------ map backdrop (1200×800) */

export function mapArt(): string {
  let s = defs(valleyDefs());
  s += valleySky({ w: 1200, h: 800 });
  s += sun(1110, 56, 28, 'happy');
  s += swirlCloud(290, 64, 0.55) + swirlCloud(820, 46, 0.45, { opacity: 0.9 });
  s += kite(560, 60, 0.42, { shape: 'fish', color: '#FF9EC4', accent: '#FFFFFF' }) + kite(700, 76, 0.4, { color: '#86DDB0', accent: '#FFD66B', bows: 2 });
  s += mistyMountains(214, { w: 1200, seed: 11, height: 0.72 });
  s += teaTerraces(1010, 236, 300, { rows: 4 });
  s += house(150, 244, 0.44, { lanterns: [L7[0], L7[2]], storeys: 2 }) + house(286, 236, 0.34, { roof: '#79C2A8', lanterns: [L7[3]] });
  s += meadow(222, { w: 1200, h: 800, seed: 9, wave: 12, flowers: 30 });
  // a soft, calm middle: just a few far stepping stones and grass
  s += steppingStones(
    [
      [520, 420],
      [600, 440],
      [680, 420],
    ],
    0.5,
  );
  // left edge: bamboo grove, blossom, Kumo and a lantern pole
  s += bamboo(30, 760, 470, { stalks: 4, seed: 2 }) + bamboo(112, 730, 330, { stalks: 2, seed: 6 });
  s += blossomTree(80, 470, 0.8, { flowers: 9, falling: 4 });
  s += lanternPole(176, 520, 120, { color: L7[0], lit: true });
  s += kumo(70, 640, { s: 0.6, pose: 'wave', mood: 'joy' });
  s += flowerBush(170, 690, 0.6, { flowers: 5 });
  // right edge: blossom tree, food stall, Ren
  s += blossomTree(1124, 470, 0.86, { blossom: '#FFE0EC', flowers: 9, flip: true, lanterns: [L7[1], L7[4]] });
  s += bamboo(1180, 760, 420, { stalks: 3, seed: 9, flip: true });
  s += foodStall(1040, 610, 0.5, { curtain: '#8EC8FF', baskets: 2, bowls: 1, lanterns: [L7[0], L7[2]], sign: L7[0] });
  s += ren(1150, 660, { s: 0.58, pose: 'wave', mood: 'happy', flip: true });
  s += cloudPine(940, 400, 0.5, { pads: 3 });
  // bottom-left: koi pond with the bridge and Goldie
  s += koiPond(330, 730, 220, 70, { lilies: 3, seed: 4 });
  s += archBridge(330, 738, 0.62, { lanterns: [L7[2], L7[0], L7[4]] });
  s += goldie(470, 690, { pose: 'peek', s: 0.42, mood: 'joy', water: '#A6E3EC' });
  s += reeds(120, 790, 0.8) + gardenRock(560, 790, 90, 50, { moss: '#B8E8B4' });
  // bottom-right: hot spring with Suki, Dumpling with a snack
  s += hotSpringBack(880, 740, 200, { steam: 0 });
  s += suki(880, 748, { pose: 'bathe', s: 0.6, mood: 'calm', towel: '#FF9EC4', water: '#D9F5F2' });
  s += hotSpringFront(880, 740, 200, { steam: 2 });
  s += dumpling(700, 790, { s: 0.7, pose: 'sit', mood: 'joy', holding: steamedDumpling(0, -34, 0.7) });
  s += ducklingLine(620, 680, { count: 3, s: 0.46, mama: true });
  s += bambooFence(1000, 1160, 790, 50);
  // top corners: lantern strings
  s += lanternString(-10, 18, 380, 30, 22, [L7[0], L7[2], L7[3], L7[4]].map((color) => ({ color, lit: true })), { s: 0.5 });
  s += lanternString(820, 30, 1210, 18, 22, [L7[5], L7[1], L7[6], L7[0]].map((color) => ({ color, lit: true })), { s: 0.5 });
  s += fallingPetals(13, 10, { x: 40, y: 260, w: 1120, h: 460 });
  s += butterflies(3, 3, { x: 300, y: 300, w: 600, h: 260 }, { s: 0.55 });
  return s;
}

/* ------------------------------------------------------------------ medal */

function badgeArt(): string {
  const rib = (side: 1 | -1, col: string) =>
    path(`M${100 + side * 12} 140L${100 + side * 44} 192L${100 + side * 30} 186L${100 + side * 22} 198L${100 + side * 2} 148Z`, col, stroke(darken(col, 0.3), 3.5));
  const ring = range(18).map((i) => polar(100, 92, 74, i * 20));
  return (
    defs(
      valleyDefs(),
      linear('lbFace', [
        [0, '#D9C2F2'],
        [0.5, '#FFD3DA'],
        [1, '#FFE8C8'],
      ]),
    ) +
    rib(-1, V.red) +
    rib(1, '#86DDB0') +
    ring.map(([x, y]) => circle(x, y, 12, P.gold, stroke(P.goldDeep, 4))).join('') +
    circle(100, 92, 72, P.gold) +
    ring.map(([x, y]) => circle(x, y, 10, P.gold)).join('') +
    circle(100, 92, 64, '#FFE89A', stroke(P.goldDeep, 4)) +
    circle(100, 92, 55, url('lbFace'), stroke('#D98FA8', 3.5)) +
    mountain(76, 128, 90, 70, { fill: '#EDE6FB', snow: 0.3 }) +
    mountain(130, 128, 80, 52, { fill: '#E0EAFB', snow: 0.28 }) +
    path('M48 124Q100 112 152 124Q142 144 100 147Q58 144 48 124Z', '#C9EDB4') +
    g(blossom(0, 0, 10, V.blossom), { transform: 'translate(52 74)' }) +
    blossom(150, 68, 8, '#FFE0EC', { rot: 20 }) +
    paperLantern(66, 44, 0.36, { color: V.red, lit: true, cord: 6 }) +
    paperLantern(134, 42, 0.32, { color: V.lanterns[2], lit: true, cord: 6, shape: 'oval' }) +
    dumpling(100, 140, { s: 0.42, pose: 'cheer', mood: 'joy', shadow: false }) +
    duckling(146, 140, 0.34) +
    sparkle(36, 40, 8, '#FFF3C8') +
    sparkle(170, 128, 7) +
    sparkle(28, 122, 6) +
    ellipse(70, 52, 14, 7, '#FFFFFF', { opacity: 0.5, transform: 'rotate(-30 70 52)' })
  );
}

export const badge: Sticker = { id: 'badge-lv', name: 'Lantern Valley Blossom Medal', draw: badgeArt };
