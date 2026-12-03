/** Savanna Safari — cover, map backdrop and world medal. */
import type { Sticker } from '../../core/types.ts';
import { P, circle, darken, defs, ellipse, linear, path, polar, radial, range, sparkle, stroke, url } from '../../art/kit.ts';
import { birdFlock, butterflies, flamingoFlock, gazelleHerd, hippoPeek, jabari, kiko, kito, tortoise, zebraHerd, ziggy, zuri } from './characters.ts';
import {
  SV,
  acacia,
  aloe,
  baobab,
  basket,
  bigMountain,
  bigSun,
  bloom,
  bush,
  cloud,
  farPlain,
  farTrees,
  flowerPatch,
  grassTuft,
  haze,
  hotAirBalloon,
  jeep,
  kopje,
  kopjeTop,
  lake,
  lodge,
  mountains,
  savannaDefs,
  savannaGround,
  signpost,
  sky,
  streakCloud,
  sun,
  tallGrass,
  termiteMound,
  wateringHole,
} from './props.ts';

/* ------------------------------------------------------------------ cover (800×600) */

export function cover(): string {
  let s = defs(
    savannaDefs(),
    radial('svcSpot', [
      [0, '#FFF6D6', 0.75],
      [0.55, '#FFE9B8', 0.3],
      [1, '#FFE2A8', 0],
    ]),
  );
  // golden-hour sky with the big sun right behind Kito
  s += sky('sunset');
  s += streakCloud(150, 64, 170, { color: '#FFE3EE', shade: '#F6B4CF' }) + streakCloud(620, 44, 140, { color: '#FFE3EE', shade: '#F6B4CF' }) + streakCloud(470, 120, 90, { color: '#FFEBD8', shade: '#F7C0B4', opacity: 0.9 });
  s += bigSun(400, 286, 118, { bands: 3 });
  s += birdFlock(330, 150, { count: 5, s: 0.9, style: 'silhouette', color: '#9A6A8E', seed: 2 });
  s += hotAirBalloon(110, 118, 0.42, { colors: [SV.coral, SV.marigold, SV.sky, SV.mint], panels: 8 });
  s += hotAirBalloon(700, 150, 0.3, { pattern: 'rings', colors: [SV.pink, SV.violet, SV.marigold] });
  // far landscape
  s += mountains(318, { time: 'sunset', height: 70, seed: 5, peaks: 4 });
  s += bigMountain(640, 322, 380, 150, { time: 'sunset', clouds: true });
  s += farPlain(306, 360, { time: 'sunset' });
  s += farTrees(7, 7, 316, { time: 'sunset', s: 0.9 });
  s += haze(318, { h: 56, opacity: 0.5 });
  s += zebraHerd(210, 344, { count: 3, s: 0.3, seed: 2 }) + gazelleHerd(520, 340, { count: 3, s: 0.26, flip: true, seed: 3, leap: [1] });
  // golden grass
  s += savannaGround(340, { seed: 9, wave: 10 });
  s += ellipse(400, 470, 330, 120, url('svcSpot'));
  // acacia and termite mound on the right, flamingo lake on the left
  s += acacia(712, 380, 0.56, { tiers: 2, nests: 2, birds: 1 });
  s += termiteMound(590, 424, 0.42, { spires: 3, holes: 2 });
  s += lake(272, 394, 200, 34);
  s += flamingoFlock(212, 398, { count: 4, s: 0.34, spacing: 40, down: [2] });
  // the big baobab with its treehouse on the left
  s += baobab(84, 486, 0.74, { fruit: 3, bunting: [SV.coral, SV.marigold, SV.sky, SV.mint, SV.pink, SV.violet] });
  s += bush(196, 470, 0.7, { berries: 5 }) + aloe(250, 456, 0.6, { spikes: 2 });
  // Kiko keeps watch from a kopje on the right
  s += kopje(752, 520, 150, 120, { boulders: 5 });
  const [kx, ky] = kopjeTop(752, 520, 150, 120, 5);
  s += kiko(kx, ky + 4, { s: 0.62, pose: 'lookout', look: -1, mood: 'happy' });
  // the friends
  s += zuri(664, 560, { s: 0.9, pose: 'wave', neck: 'tilt', mood: 'joy', flip: true, scarf: SV.teal });
  s += kito(384, 566, { s: 1.06, pose: 'wave', trunk: 'up', mood: 'joy', hat: '#F2DDAE' });
  s += jabari(186, 574, { s: 0.86, pose: 'cheer', mood: 'joy' });
  s += ziggy(548, 586, { s: 0.74, pose: 'prance', mood: 'joy', stripes: 5, bow: SV.pink });
  // foreground details
  s += basket(282, 592, 0.55, { fill: 'mangoes', count: 3, band: SV.coral, pattern: 'zigzag' });
  s += tortoise(96, 592, 0.6, { mood: 'happy' });
  s += tallGrass(-10, 70, 610, { h: 70, seed: 3 }) + tallGrass(730, 810, 610, { h: 64, seed: 8 });
  s += bloom(26, 586, 0.9, SV.pink) + bloom(772, 590, 0.9, SV.marigold, { kind: 'star' }) + bloom(700, 596, 0.8, '#FFFFFF');
  s += sparkle(470, 240, 9, '#FFF6D8') + sparkle(318, 218, 7, '#FFF6D8') + sparkle(520, 196, 6, '#FFF6D8');
  return s;
}

/* ------------------------------------------------------------------ map backdrop (1200×800) */

export function mapArt(): string {
  let s = defs(savannaDefs());
  s += sky('day', { w: 1200, h: 800 });
  s += sun(1110, 70, 34, { mood: 'happy' });
  s += cloud(230, 70, 0.5) + cloud(760, 50, 0.4, { opacity: 0.9 }) + cloud(960, 120, 0.3, { opacity: 0.85 });
  s += hotAirBalloon(420, 92, 0.34, { colors: [SV.coral, SV.marigold, SV.sky, SV.mint] }) + hotAirBalloon(860, 140, 0.26, { pattern: 'zigzag', colors: [SV.violet, SV.pink] });
  s += birdFlock(600, 60, { count: 3, s: 0.7, style: 'silhouette', color: '#8A7AAE' });
  // horizon
  s += mountains(238, { w: 1200, height: 70, seed: 8, peaks: 5 });
  s += bigMountain(640, 242, 420, 130, { clouds: true });
  s += farPlain(226, 280, { w: 1200 });
  s += farTrees(3, 10, 236, { w: 1200, s: 0.9 });
  s += haze(240, { w: 1200, h: 50 });
  s += savannaGround(262, { w: 1200, h: 800, seed: 21, wave: 12, marks: 30 });

  // left edge: baobab + treehouse, acacia, zebras and a kopje
  s += acacia(250, 300, 0.48, { tiers: 1, birds: 1 });
  s += zebraHerd(320, 290, { count: 3, s: 0.3, seed: 6 });
  s += baobab(92, 610, 0.86, { fruit: 4, bunting: [SV.coral, SV.marigold, SV.sky, SV.mint, SV.pink, SV.violet] });
  s += kopje(250, 700, 180, 130, { boulders: 6, bush: SV.leafDeep });
  const [kx, ky] = kopjeTop(250, 700, 180, 130, 6);
  s += kiko(kx, ky + 4, { s: 0.6, pose: 'wave', mood: 'joy', hat: '#F2DDAE' });
  s += wateringHole(110, 760, 260, 70, { lilies: 3, ripples: 1 });
  s += hippoPeek(120, 770, 0.6, { flower: SV.pink });
  s += flamingoFlock(220, 790, { count: 3, s: 0.42, spacing: 40, down: [1] });
  s += grassTuft(380, 780, 1, { seeds: true }) + bloom(350, 790, 1, SV.pink) + bloom(410, 796, 0.9, SV.marigold, { kind: 'star' });

  // right edge: lodge, jeep, acacia, giraffe and a termite mound
  s += acacia(980, 302, 0.5, { tiers: 2, nests: 2 });
  s += gazelleHerd(1060, 296, { count: 3, s: 0.28, flip: true, seed: 2 });
  s += lodge(1080, 520, 0.62, { baskets: 2, bunting: [SV.coral, SV.marigold, SV.sky, SV.mint] });
  s += zuri(930, 560, { s: 0.7, pose: 'wave', mood: 'happy', flip: true });
  s += jeep(1060, 690, 0.62, { luggage: 1, driver: jabari(0, 0, { s: 0.5, mood: 'joy', pose: 'wave', shadow: false }) });
  s += termiteMound(860, 760, 0.6, { bird: SV.birds[2] }) + signpost(1160, 790, 0.6, { boards: 2 });
  s += basket(940, 790, 0.6, { fill: 'oranges', count: 3, band: SV.teal });

  // bottom centre friends (kept low so the middle stays open)
  s += kito(560, 790, { s: 0.6, pose: 'wave', mood: 'joy', trunk: 'up' });
  s += ziggy(680, 794, { s: 0.48, pose: 'cheer', mood: 'happy' });
  s += bush(760, 790, 0.6, { berries: 4 }) + aloe(480, 796, 0.55, { spikes: 2 });
  s += flowerPatch(4, 6, { x: 600, y: 720, w: 220, h: 40 }, undefined, { s: 0.7 });
  s += butterflies(9, 4, { x: 380, y: 600, w: 440, h: 80 }, { s: 0.55 });
  return s;
}

/* ------------------------------------------------------------------ medal */

function badgeArt(): string {
  const rib = (side: 1 | -1, col: string) => path(`M${100 + side * 12} 140L${100 + side * 44} 192L${100 + side * 30} 186L${100 + side * 22} 198L${100 + side * 2} 148Z`, col, stroke(darken(col, 0.3), 3.5));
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
      savannaDefs(),
      linear('svbFace', [
        [0, '#C9A6EE'],
        [0.4, '#FFA9C4'],
        [0.75, '#FFC08E'],
        [1, '#FFE2A0'],
      ]),
    ) +
    rib(-1, SV.coral) +
    rib(1, SV.teal) +
    scallops +
    circle(100, 92, 72, P.gold) +
    fill +
    circle(100, 92, 64, '#FFE89A', stroke(P.goldDeep, 4)) +
    circle(100, 92, 55, url('svbFace'), stroke('#E08A6A', 3.5)) +
    circle(100, 100, 40, url('svSunGlow')) +
    circle(100, 100, 34, url('svBigSun')) +
    path('M70 110H130M73 117H127', 'none', { ...stroke('#FFD9B4', 2.4), opacity: 0.8 }) +
    path('M47 118Q100 108 153 118Q146 140 100 147Q54 140 47 118Z', '#F7D78C') +
    path('M47 118Q100 108 153 118', 'none', { ...stroke('#E2B05E', 2.4) }) +
    acacia(136, 121, 0.15, { tiers: 1 }) +
    acacia(66, 119, 0.1, { tiers: 1 }) +
    kito(98, 141, { s: 0.33, pose: 'wave', mood: 'joy', trunk: 'up', shadow: false }) +
    sparkle(36, 40, 8, '#FFF3C8') +
    sparkle(164, 150, 7) +
    sparkle(28, 122, 6) +
    ellipse(70, 52, 14, 7, '#FFFFFF', { opacity: 0.55, transform: 'rotate(-30 70 52)' })
  );
}

export const badge: Sticker = { id: 'badge-sa', name: 'Savanna Safari Sunset Medal', draw: badgeArt };
