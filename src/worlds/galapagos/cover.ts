/** Galápagos Islands — cover, map backdrop and world medal. */
import type { Sticker } from '../../core/types.ts';
import { P, circle, cloud, darken, defs, ellipse, linear, path, polar, range, sparkle, stroke, url } from '../../art/kit.ts';
import { shelby } from '../coral-cove/characters.ts';
import { mango, zip } from '../rainforest-canopy/characters.ts';
import { booby, boobyCrowd, frigatebird, galPenguin, littleTortoise, marineIguana, ray, redCrab, seaLion, tito } from './characters.ts';
import {
  GA,
  beach,
  cactusTree,
  farIslands,
  galapagosDefs,
  islandFlower,
  islandSky,
  islandSun,
  lavaCactus,
  lavaRocks,
  sea,
  seaStack,
  streakCloud,
  sunGlitter,
  volcanoIsland,
} from './props.ts';

/* ------------------------------------------------------------------ cover (800×600) */

export function cover(): string {
  let s = defs(galapagosDefs());
  // bright island sky, the big green volcano and the split rock out at sea
  s += islandSky({ time: 'day' });
  s += islandSun(718, 74, 34, { mood: 'happy' });
  s += cloud(170, 70, 0.52) + streakCloud(470, 52, 150, { opacity: 0.8 });
  s += farIslands(300, { time: 'day', count: 2, seed: 4, height: 18 });
  s += volcanoIsland(400, 302, 0.95, { time: 'day', cap: true, cones: 2 });
  s += sea(300, { time: 'day', seed: 3, wavelets: 7 });
  s += sunGlitter(700, 300, { len: 70, w: 60, color: '#FFFFFF', opacity: 0.7 });
  s += seaStack(694, 306, 0.5, { time: 'day' });
  s += frigatebird(196, 150, 0.62, { pouch: 1, mood: 'joy' });
  s += zip(590, 150, { s: 0.5, pose: 'hover', mood: 'joy', flip: true, trail: true });

  // the white beach, black lava on the left with an iguana and crabs, a tree cactus
  s += beach(410, { time: 'day', seed: 6, wave: 10 });
  s += lavaRocks(86, 410, 230, 240, { time: 'day', pools: 1, seed: 5 });
  s += cactusTree(52, 418, 0.86, { pads: 8, flowers: 4 });
  s += marineIguana(140, 420, 0.52, { mood: 'happy', patch: '#FF8F7A' });
  s += redCrab(52, 486, 0.6, { claws: 'up', mood: 'joy' }) + redCrab(176, 520, 0.5, { flip: true, mood: 'happy' });
  s += lavaCactus(212, 436, 0.46, { count: 2 });

  // sea lion with her ball and a pup on the right
  s += seaLion(700, 476, 0.62, { pose: 'sit', mood: 'joy', ball: [GA.red, GA.lemon, GA.blue], flip: true });
  s += seaLion(740, 560, 0.4, { pose: 'lie', mood: 'sleepy', flip: true });

  // the booby dance and Tito front and centre
  s += boobyCrowd(596, 588, { count: 3, s: 0.78, spread: 1.15, seed: 2, lifts: [0, 2], wingsUp: [1] });
  s += tito(330, 590, { s: 1.0, pose: 'wave', mood: 'joy', smile: false, flower: GA.flowers[0], plate: ['#E6D0A0', '#F5C9A0', '#E6D0A0'] });
  s += mango(296, 410, { s: 0.42, pose: 'wave', mood: 'joy', shadow: false });
  s += islandFlower(250, 590, 8, GA.flowers[1]) + islandFlower(470, 586, 7, GA.flowers[2]) + islandFlower(780, 520, 7, '#FFFFFF');

  s += sparkle(296, 260, 8, '#FFFFFF') + sparkle(520, 230, 6, '#FFFFFF') + sparkle(620, 360, 6, '#FFFFFF');
  return s;
}

/* ------------------------------------------------------------------ map backdrop (1200×800) */

export function mapArt(): string {
  let s = defs(galapagosDefs());
  // open turquoise sea all over, with a soft sky strip at the very top
  s += islandSky({ w: 1200, h: 800, time: 'day' });
  s += sea(118, { w: 1200, h: 800, time: 'day', seed: 9, wavelets: 0 });
  s += islandSun(1124, 52, 28, { mood: 'happy' });
  s += cloud(260, 44, 0.42) + streakCloud(760, 40, 160, { opacity: 0.8 });
  s += farIslands(118, { w: 1200, time: 'day', count: 3, seed: 7, height: 16 });

  // a calm, open middle: just a few gentle wave lines
  s += path('M360 300q30 -10 60 0t60 0M700 360q30 -10 60 0t60 0M430 520q30 -10 60 0t60 0M760 600q30 -10 60 0t60 0', 'none', { ...stroke('#FFFFFF', 4), opacity: 0.45 });

  // top-left: the green volcano island; top-right: the split rock with frigatebirds
  s += volcanoIsland(170, 210, 0.6, { time: 'day', cap: true, cones: 1 });
  s += seaStack(1060, 226, 0.56, { time: 'day' });
  s += frigatebird(900, 150, 0.46, { pouch: 1 }) + frigatebird(1150, 300, 0.32, { pouch: 0.6, flip: true });

  // bottom-left: black lava with iguanas, crabs and a tree cactus
  s += lavaRocks(150, 660, 340, 180, { time: 'day', pools: 2, seed: 8 });
  s += cactusTree(70, 670, 0.8, { pads: 7, flowers: 3 });
  s += marineIguana(190, 668, 0.5, { mood: 'sleepy', patch: '#FF8F7A' }) + marineIguana(270, 712, 0.42, { flip: true, mood: 'happy', patch: '#8FD3A0' });
  s += redCrab(110, 740, 0.56, { claws: 'up', mood: 'joy' }) + redCrab(300, 770, 0.46, { flip: true });

  // bottom-right: a little white beach with the booby dance, a sea lion and Tito
  s += path('M820 800C840 720 920 690 1010 684C1100 680 1170 700 1210 720V810H810Z', url('gaSand'), stroke(GA.sandDeep, 4));
  s += path('M826 760C850 712 920 694 1010 690', 'none', { ...stroke('#FFFFFF', 6), opacity: 0.8 });
  s += boobyCrowd(960, 770, { count: 3, s: 0.6, spread: 1.1, lifts: [1], wingsUp: [2] });
  s += seaLion(1110, 742, 0.46, { pose: 'sit', mood: 'happy', flip: true });
  s += littleTortoise(870, 790, 0.5, { mood: 'happy' });

  // swimmers around the edges
  s += shelby(90, 420, { pose: 'swim', s: 0.5, mood: 'happy' });
  s += ray(1100, 480, 0.5, { color: '#7FA8E8', mood: 'happy', rot: -8, flip: true });
  s += galPenguin(380, 720, 0.7, { pose: 'swim', mood: 'joy' }) + galPenguin(640, 760, 0.6, { pose: 'swim', mood: 'happy', flip: true });
  s += seaLion(560, 160, 0.36, { pose: 'swim', mood: 'joy' });
  s += booby(1180, 400, 0.5, { flip: true, mood: 'happy' });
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
  return (
    defs(
      galapagosDefs(),
      linear('gaBadgeFace', [
        [0, '#DDF6F2'],
        [0.55, '#B6ECE4'],
        [1, '#8FDCD8'],
      ]),
    ) +
    rib(-1, GA.blue) +
    rib(1, GA.red) +
    scallops +
    circle(100, 92, 72, P.gold) +
    fill +
    circle(100, 92, 64, '#FFE89A', stroke(P.goldDeep, 4)) +
    circle(100, 92, 55, url('gaBadgeFace'), stroke('#5FB3C4', 3.5)) +
    volcanoIsland(96, 98, 0.18, { time: 'day', cap: false, cones: 0, foam: false }) +
    path('M48 112Q100 100 152 112Q146 136 100 144Q54 136 48 112Z', '#FFF2DA') +
    tito(92, 136, { s: 0.3, pose: 'stand', mood: 'joy', flower: GA.flowers[0], shadow: false }) +
    sparkle(36, 40, 8, '#FFF3C8') +
    sparkle(170, 128, 7) +
    sparkle(28, 122, 6) +
    ellipse(70, 52, 14, 7, '#FFFFFF', { opacity: 0.55, transform: 'rotate(-30 70 52)' })
  );
}

export const badge: Sticker = { id: 'badge-ga', name: 'Galápagos Tortoise Medal', draw: badgeArt };
