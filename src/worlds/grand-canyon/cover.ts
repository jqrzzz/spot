/** Grand Canyon — cover, map backdrop and world medal. */
import type { Sticker } from '../../core/types.ts';
import { circle, darken, defs, ellipse, g, linear, path, polar, range, rect, sparkle, stroke, url } from '../../art/kit.ts';
import { bramble, hoot, juno, sage } from '../sunset-canyon/characters.ts';
import { condor, mule, ringo } from './characters.ts';
import {
  G,
  S,
  agave,
  canyonVista,
  cloud,
  cottonwood,
  desertFlower,
  grandDefs,
  grandSky,
  grassTuft,
  innerTube,
  juniper,
  pine,
  pool,
  railing,
  restHouse,
  ridge,
  rimGround,
  stoneWall,
  strataColor,
  streakCloud,
  sun,
  terraces,
  trailSign,
  viewer,
  waterTap,
} from './props.ts';

/* ------------------------------------------------------------------ cover (800 × 600) */

export function cover(): string {
  let s = defs(grandDefs());
  s += grandSky('morning', { glow: [640, 110, 200] });
  s += sun(640, 96, 34, { mood: 'joy' });
  s += streakCloud(220, 70, 200, { color: '#FFF4F6' }) + cloud(420, 54, 0.4) + streakCloud(740, 170, 110, { opacity: 0.8 });
  // the vast canyon, rows of temples to the far rim
  s += canyonVista({ hz: 200, gorge: 392, rows: 3, time: 'morning', mist: true, seed: 22, gorgeW: 13 });
  s += ridge({ rim: 404, base: 520, floor: 540, time: 'morning', fade: 0.05, seed: 41, saddle: 0.4, temples: [{ x: 120, hw: 110, level: 0.78 }, { x: 330, hw: 70, cap: 'point', level: 0.94 }, { x: 560, hw: 120, cap: 'dome', level: 0.74 }, { x: 790, hw: 90 }] });
  // condors on the morning air
  s += condor(186, 250, 0.46, { tilt: -6, mood: 'joy' }) + condor(330, 196, 0.3, { flip: true, tilt: 6 }) + condor(560, 290, 0.36, { flip: true, tilt: 4 });
  // the rim lookout
  s += rimGround(500, { time: 'morning', seed: 6, wave: 6, stones: 7 });
  s += stoneWall(380, 810, 470, 46, { seed: 3 });
  s += railing(420, 810, 470, 46);
  s += pine(40, 560, 300, { cones: 3, tiers: 5 }) + pine(130, 520, 170, { tiers: 4, cones: 2 });
  s += viewer(730, 580, 0.9, { color: '#7FC8FF', tilt: -4 });
  // the friends
  s += juno(610, 590, { s: 0.74, pose: 'sit', mood: 'joy', bandana: S.brights[4] });
  s += hoot(520, 474, { s: 0.5, pose: 'wave', mood: 'joy', shadow: false });
  s += ringo(390, 592, { s: 1.05, pose: 'cheer', item: 'binoculars', mood: 'joy', bandana: S.brights[0] });
  s += bramble(220, 592, { s: 0.86, pose: 'wave', mood: 'joy', hat: '#8FBF6E', hatStyle: 'ranger', hatBand: '#FFD66B', bandana: '#7FC8FF', pack: '#FF9F7A' });
  s += grassTuft(300, 590, 0.8) + grassTuft(520, 596, 0.7) + desertFlower(470, 596, 0.55, { kind: 'poppy', color: S.flowers[0] }) + desertFlower(292, 598, 0.55, { kind: 'lupine' });
  s += sparkle(470, 170, 7) + sparkle(110, 330, 6) + sparkle(720, 330, 6) + sparkle(300, 120, 5);
  return s;
}

/* ------------------------------------------------------------------ map backdrop (1200 × 800) */

export function mapArt(): string {
  let s = defs(grandDefs());
  s += grandSky('day', { w: 1200, h: 800 });
  s += sun(1110, 60, 30, { mood: 'happy' });
  s += streakCloud(320, 46, 180) + cloud(720, 40, 0.36) + streakCloud(960, 84, 120, { opacity: 0.85 });
  // the canyon across the top: temples fading to the far rim, the river far below
  s += canyonVista({ w: 1200, hz: 104, gorge: 262, rows: 3, time: 'day', seed: 5, gorgeW: 10 });
  s += ridge({ w: 1200, rim: 250, base: 330, floor: 350, time: 'day', fade: 0.06, seed: 17, saddle: 0.36, temples: [{ x: 420, hw: 70, cap: 'point', level: 0.9 }, { x: 640, hw: 90, cap: 'dome', level: 0.8 }, { x: 860, hw: 64, level: 0.76 }] });
  s += condor(470, 170, 0.36, { tilt: -6, mood: 'joy' }) + condor(780, 150, 0.28, { flip: true, tilt: 6 });
  // a big calm rim plateau in the middle
  s += rimGround(318, { w: 1200, h: 800, time: 'day', seed: 12, wave: 10, stones: 10, needles: 14 });
  s += path('M380 440Q500 420 620 440M660 560Q780 540 900 560M360 660Q480 640 600 660', 'none', { ...stroke('#FFFFFF', 4), opacity: 0.45 });

  // top-left: the stone lookout with a viewing scope, Ringo and pines
  s += pine(60, 360, 170, { tiers: 4, cones: 2 });
  s += stoneWall(-10, 330, 336, 40, { seed: 5 });
  s += railing(110, 330, 336, 40, { gap: 110 });
  s += pine(24, 470, 250, { cones: 3, tiers: 5 });
  s += viewer(260, 460, 0.76, { color: '#FFD75E' });
  s += ringo(160, 500, { s: 0.74, pose: 'wave', mood: 'joy', bandana: S.brights[0], item: 'map' });

  // left edge: juniper, a tall agave and Bramble
  s += juniper(70, 620, 0.8, { berries: 4 }) + agave(230, 640, 0.56, { stalk: true });
  s += bramble(130, 770, { s: 0.7, pose: 'wave', mood: 'joy', hat: '#8FBF6E', hatStyle: 'ranger', hatBand: '#FFD66B', bandana: '#7FC8FF' });
  s += grassTuft(250, 760, 0.8) + grassTuft(40, 700, 0.7);

  // top-right: the trail rest house, a water tap and a pack mule
  s += pine(1170, 400, 200, { tiers: 5, cones: 2 }) + pine(940, 360, 110, { tiers: 3 });
  s += restHouse(1060, 420, 0.68, { roof: '#7FB5D9' });
  s += waterTap(1150, 470, 0.7);
  s += trailSign(900, 470, 0.56, { boards: [{ symbol: 'mountain', dir: 1 }, { symbol: 'drop', dir: -1 }] });
  s += mule(1030, 560, { s: 0.56, flip: true, bags: '#FF8FB0', load: G.brights[3], hat: '#7FC8FF', mood: 'joy' });
  s += hoot(916, 380, { s: 0.48, pose: 'wave', mood: 'happy', shadow: false });

  // bottom-right: the turquoise falls pool with a picnic
  s += cottonwood(1150, 690, 200, { seed: 6 });
  s += terraces(980, 650, 220, { steps: 1, drop: 30, falls: 2, seed: 3 });
  s += pool(980, 712, 170, 36, { ripples: 2 });
  s += innerTube(950, 716, 0.52, { color: '#FFD45C', rider: juno(0, 10, { s: 0.7, pose: 'cheer', mood: 'joy', shadow: false }) });
  s += sage(780, 770, { s: 0.6, pose: 'cheer', mood: 'joy', bandana: G.brights[2] });

  // bottom middle: flowers
  s += desertFlower(440, 780, 0.6, { kind: 'poppy', color: S.flowers[0] }) + desertFlower(470, 784, 0.55, { kind: 'lupine' }) + desertFlower(640, 784, 0.6, { kind: 'daisy', color: S.flowers[1] });
  s += grassTuft(380, 770, 0.8) + grassTuft(700, 780, 0.8) + grassTuft(340, 520, 0.6) + grassTuft(860, 520, 0.6);
  s += sparkle(600, 380, 6) + sparkle(330, 600, 5) + sparkle(880, 420, 5) + sparkle(560, 720, 5);
  return s;
}

/* ------------------------------------------------------------------ medal (200 × 200) */

function badgeArt(): string {
  const rib = (side: 1 | -1, col: string) =>
    path(`M${100 + side * 12} 140L${100 + side * 44} 192L${100 + side * 30} 186L${100 + side * 22} 198L${100 + side * 2} 148Z`, col, stroke(darken(col, 0.3), 3.5));
  const scallops = range(18)
    .map((i) => {
      const [x, y] = polar(100, 92, 74, i * 20);
      return circle(x, y, 12, G.gold, stroke(G.goldDeep, 4));
    })
    .join('');
  const fill = range(18)
    .map((i) => {
      const [x, y] = polar(100, 92, 74, i * 20);
      return circle(x, y, 10, G.gold);
    })
    .join('');
  // the little canyon inside the medal: sky, layered walls, a green river and a condor
  const inner =
    rect(40, 30, 120, 130, 0, url('gcbFace')) +
    path('M40 96L58 90L66 74L84 74L88 86L104 84L110 70L128 70L134 86L160 92V160H40Z', strataColor('supai')) +
    path('M40 96L58 90L66 74L84 74L88 86L104 84L110 70L128 70L134 86L160 92', 'none', stroke(G.rockLine, 2.6)) +
    path('M40 108H160', 'none', { ...stroke(strataColor('coconino'), 6) }) +
    path('M40 120L74 116L84 104L96 104L104 118L160 122V160H40Z', strataColor('redwall'), stroke(G.rockLine, 2.4)) +
    path('M40 138Q70 130 100 136T160 134V160H40Z', strataColor('tonto'), stroke(G.rockLine, 2.2)) +
    path('M58 160Q86 146 100 142Q118 138 140 160Z', '#8E5E78') +
    path('M76 160Q92 150 100 146Q112 142 124 160', 'none', stroke(G.river, 6)) +
    condor(100, 58, 0.26, { mood: 'joy', tilt: -4 }) +
    pine(52, 98, 26, { tiers: 2, shadow: false }) +
    pine(150, 100, 22, { tiers: 2, shadow: false });
  return (
    defs(
      grandDefs(),
      linear('gcbFace', [
        [0, '#BFE6FB'],
        [0.7, '#FFE6D8'],
        [1, '#FFD9C4'],
      ]),
      `<clipPath id="gcbClip"><circle cx="100" cy="92" r="55"/></clipPath>`,
    ) +
    rib(-1, '#E8765F') +
    rib(1, '#7FC8FF') +
    scallops +
    circle(100, 92, 72, G.gold) +
    fill +
    circle(100, 92, 64, '#FFE89A', stroke(G.goldDeep, 4)) +
    g(inner, { 'clip-path': url('gcbClip') }) +
    circle(100, 92, 55, 'none', stroke('#C7836E', 3.5)) +
    sparkle(36, 40, 8, '#FFF3C8') +
    sparkle(170, 128, 7) +
    sparkle(28, 122, 6) +
    ellipse(70, 52, 14, 7, '#FFFFFF', { opacity: 0.45, transform: 'rotate(-30 70 52)' })
  );
}

export const badge: Sticker = { id: 'badge-gc', name: 'Grand Canyon Condor Medal', draw: badgeArt };
