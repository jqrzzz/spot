/** Hawaii’s Volcanoes — cover, map backdrop and world medal. */
import type { Sticker } from '../../core/types.ts';
import { P, circle, darken, defs, ellipse, linear, path, polar, radial, range, sparkle, stroke, url } from '../../art/kit.ts';
import { bramble, dusty, juno, sage } from '../sunset-canyon/characters.ts';
import { shelby } from '../coral-cove/characters.ts';
import { honu, honuGroup, kiki } from './characters.ts';
import {
  H,
  blackSand,
  fernClump,
  flyingGoose,
  hawaiiDefs,
  hibiscus,
  hibiscusBush,
  islandCloud,
  islandSky,
  lavaDelta,
  lavaRock,
  outrigger,
  palmTree,
  rainbowFalls,
  sea,
  shaveIce,
  shieldVolcano,
  sun,
  surfboard,
  tidePool,
  treeFern,
} from './props.ts';

/* ------------------------------------------------------------------ cover (800×600) */

export function cover(): string {
  let s = defs(
    hawaiiDefs(),
    radial('hwcSpot', [
      [0, '#FFFFFF', 0.45],
      [0.6, '#FFF4F0', 0.18],
      [1, '#FFF4F0', 0],
    ]),
  );
  s += islandSky('day');
  s += sun(706, 70, 32, { mood: 'happy' });
  s += islandCloud(150, 66, 0.8) + islandCloud(470, 44, 0.6, { opacity: 0.9 });
  s += flyingGoose(576, 120, 0.5, { flip: true });

  // the landmark: a broad shield volcano whose gentle lava flow steams into the sea
  s += shieldVolcano(420, 334, 720, 176, { flows: 2, glow: true, steam: 3, seed: 4 });
  s += rainbowFalls(84, 196, 334, 24, { cliff: 190 });
  s += sea(332, { seed: 3 });
  s += lavaDelta(588, 338, 0.9, { lean: 12 });
  s += outrigger(300, 372, 0.5, { color: H.brights[0], paddle: true });
  s += ellipse(400, 470, 340, 120, url('hwcSpot'));

  // the black-sand beach
  s += blackSand(418, { seed: 9, wave: 12 });
  s += palmTree(46, 520, 350, { lean: 26, coconuts: 3, flip: true });
  s += palmTree(760, 500, 320, { lean: 30, coconuts: 2, flip: true });
  s += treeFern(150, 486, 160, { curls: 1, fronds: 7 });
  s += honuGroup(690, 470, { count: 2, s: 0.5, spacing: 160, flowers: [H.flowers[0], false] });
  s += surfboard(640, 520, 0.62, { color: H.brights[2], pattern: 'flower', rot: -8 }) + surfboard(676, 526, 0.58, { color: H.brights[1], pattern: 'dots', rot: 6 });
  s += lavaRock(118, 574, 96, 40, { moss: true });
  s += tidePool(764, 574, 40, 11, { seed: 4 });

  // the friends
  s += sage(122, 596, { s: 0.78, pose: 'cheer', mood: 'joy', hat: '#FFC35C', hatStyle: 'sun' });
  s += juno(236, 590, { s: 0.92, pose: 'wave', mood: 'joy', hat: '#B9F0C9', hatStyle: 'sun' });
  s += kiki(400, 592, { s: 1.32, pose: 'wave', mood: 'joy', bag: H.weave, look: 0.2 });
  s += bramble(562, 592, { s: 0.96, pose: 'hold', mood: 'happy', hat: '#FF9FB8', hatStyle: 'sun', holding: shaveIce(0, -40, 0.7) });
  s += dusty(690, 596, { s: 0.8, pose: 'wave', mood: 'joy', hat: '#FFD45C', hatStyle: 'sun' });
  s += fernClump(20, 608, 1) + hibiscusBush(786, 610, 0.7, { flowers: 2 });

  s += sparkle(330, 470, 8) + sparkle(470, 450, 6) + sparkle(250, 420, 5, '#FFFFFF') + sparkle(620, 300, 6, '#FFFFFF');
  return s;
}

/* ------------------------------------------------------------------ map backdrop (1200×800) */

export function mapArt(): string {
  let s = defs(hawaiiDefs());
  s += islandSky('day', { w: 1200, h: 800 });
  s += sun(1110, 52, 26, { mood: 'happy' });
  s += islandCloud(220, 50, 0.6) + islandCloud(820, 40, 0.5, { opacity: 0.9 });
  // far volcanoes along the top, with a gentle glowing flow
  s += shieldVolcano(600, 190, 900, 120, { flows: 1, glow: true, steam: 2, seed: 7 });
  s += rainbowFalls(140, 90, 196, 20, { cliff: 170 });
  s += lavaDelta(812, 196, 0.6, { lean: 8 });
  // a calm middle: a wide quiet bay with a few soft ripples
  s += sea(190, { w: 1200, h: 800, seed: 5, wavelets: 8 });
  s += blackSand(610, { w: 1200, h: 800, seed: 11, wave: 16, glints: 30 });
  s += path('M330 330Q450 300 570 330M650 430Q770 400 890 430', 'none', { ...stroke('#FFFFFF', 4), opacity: 0.35 });

  // left edge
  s += palmTree(50, 640, 440, { lean: 30, coconuts: 3, flip: true });
  s += treeFern(150, 700, 230, { curls: 2, fronds: 7 });
  s += lavaRock(70, 760, 150, 64, { moss: true });
  s += tidePool(250, 740, 60, 15, { seed: 2 });
  s += kiki(330, 790, { s: 0.92, pose: 'wave', mood: 'joy', bag: H.weave });
  s += juno(170, 792, { s: 0.7, pose: 'wave', mood: 'happy', hat: '#B9F0C9', hatStyle: 'sun' });
  s += shelby(130, 420, { pose: 'swim', s: 0.5, mood: 'happy' });
  s += fernClump(26, 800, 1.1);

  // right edge
  s += palmTree(1156, 620, 420, { lean: 30, coconuts: 2, flip: true });
  s += surfboard(1040, 700, 0.7, { color: H.brights[0], pattern: 'flower', rot: -6 }) + surfboard(1084, 706, 0.66, { color: H.brights[4], pattern: 'stripe', rot: 6 });
  s += honu(930, 760, 0.62, { mood: 'sleepy', flower: H.flowers[1] }) + honu(800, 784, 0.56, { mood: 'happy' });
  s += bramble(1100, 792, { s: 0.72, pose: 'wave', mood: 'joy', hat: '#FF9FB8', hatStyle: 'sun' });
  s += outrigger(1000, 300, 0.42, { color: H.brights[1] });
  s += hibiscusBush(1180, 806, 0.9, { flowers: 3 });

  s += sparkle(600, 660, 7) + sparkle(460, 700, 5) + sparkle(760, 640, 6) + sparkle(380, 260, 6, '#FFFFFF');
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
      hawaiiDefs(),
      linear('hwbFace', [
        [0, '#FFE3EC'],
        [0.55, '#FFD3C4'],
        [1, '#BDEBEF'],
      ]),
    ) +
    rib(-1, '#FF8F6B') +
    rib(1, '#7FD3D8') +
    scallops +
    circle(100, 92, 72, P.gold) +
    fill +
    circle(100, 92, 64, '#FFE89A', stroke(P.goldDeep, 4)) +
    circle(100, 92, 55, url('hwbFace'), stroke('#C98A9E', 3.5)) +
    shieldVolcano(100, 112, 104, 46, { flows: 1, glow: true, forest: false, seed: 2 }) +
    path('M47 112H153Q150 126 140 134H60Q50 126 47 112Z', '#9FDDE8') +
    path('M58 120q8 -4 16 0t16 0M110 122q8 -4 16 0t16 0', 'none', { ...stroke('#FFFFFF', 2.4), opacity: 0.9 }) +
    path('M60 134Q100 124 140 134Q130 146 100 147Q70 146 60 134Z', H.sand, stroke(H.sandDeep, 2.4)) +
    honu(86, 140, 0.26, { mood: 'sleepy' }) +
    hibiscus(130, 132, 9, H.flowers[0]) +
    sparkle(36, 40, 8, '#FFF3C8') +
    sparkle(170, 128, 7) +
    sparkle(28, 122, 6) +
    ellipse(70, 52, 14, 7, '#FFFFFF', { opacity: 0.55, transform: 'rotate(-30 70 52)' })
  );
}

export const badge: Sticker = { id: 'badge-hw', name: 'Lava Glow Medal', draw: badgeArt };
