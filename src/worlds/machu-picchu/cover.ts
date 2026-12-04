/** Machu Picchu — cover, map backdrop and world medal. */
import type { Sticker } from '../../core/types.ts';
import { P, circle, cloud, darken, defs, ellipse, linear, path, polar, radial, range, sparkle, stroke, url } from '../../art/kit.ts';
import { bongo, luna, mango, pepper, snooze, zip } from '../rainforest-canopy/characters.ts';
import { condor, grazer, lulu } from './characters.ts';
import {
  MC,
  TONES,
  basket,
  boulder,
  citadel,
  cloudPuff,
  cloudSea,
  cloudSwirl,
  farPeaks,
  foldedStack,
  loom,
  lupine,
  marketStall,
  meadow,
  panPipes,
  peak,
  picchuDefs,
  picchuSky,
  saddle,
  stoneHouse,
  sun,
  terraces,
  textile,
  yarnBall,
} from './props.ts';

const T = TONES.day;

/* ------------------------------------------------------------------ cover (800×600) */

export function cover(): string {
  let s = defs(
    picchuDefs(),
    radial('mcCoverSpot', [
      [0, '#FFFFFF', 0.55],
      [0.55, '#F6FFF4', 0.2],
      [1, '#F2FFF0', 0],
    ]),
  );
  s += picchuSky({ time: 'day' });
  s += sun(706, 78, 32, 'happy');
  s += cloud(110, 60, 0.4, { opacity: 0.95 }) + cloud(420, 44, 0.3, { opacity: 0.9 });
  s += farPeaks(282, { seed: 3, height: 150, peaks: 5 });
  s += peak(150, 330, 0.62, { kind: 'broad', flip: true });
  s += peak(540, 320, 1.0, { terraces: true });
  s += cloudSea(288, { seed: 6, size: 30, swirls: 0 });
  s += saddle(400, 296, 330, { depth: 230 });
  s += citadel(400, 330, 0.52, { smoke: 1 });
  s += cloudSwirl(120, 310, 0.6) + cloudSwirl(720, 318, 0.54, { flip: true });
  s += condor(270, 150, 0.4, {});
  s += mango(640, 200, { s: 0.48, pose: 'fly', mood: 'joy', flip: true });

  // the green terraces and a soft spotlight on the stage
  s += terraces(400, 540, 900, { rows: 2, rowH: 70, wallH: 30, inset: 40, bow: -6, seed: 4 });
  s += ellipse(400, 480, 300, 150, url('mcCoverSpot'));
  s += grazer(90, 404, 0.56, { head: 'down' }) + grazer(190, 410, 0.56, { flip: true, color: '#C99B7A' });
  s += grazer(700, 404, 0.56, { flip: true, head: 'down', color: '#EBC59C', blanket: MC.weaves[4] });
  const lawn = 'M-10 548Q140 532 280 540Q420 550 560 538Q690 528 810 544V610H-10Z';
  s += path(lawn, T.grass) + path(lawn.replace(/V610H-10Z$/, ''), 'none', stroke(T.grassLine, 3.4));
  s += lupine(30, 596, 0.9, MC.flowers[1]) + lupine(58, 600, 0.7, MC.flowers[0]) + lupine(770, 596, 0.86, MC.flowers[3]);
  s += meadow(2, 250, 330, 580, { count: 3, dy: 6 }) + meadow(5, 470, 540, 584, { count: 3, dy: 6 });

  // the friends
  s += bongo(162, 594, { s: 0.8, pose: 'wave', mood: 'joy', onHead: 'bird', topper: MC.lemon });
  s += pepper(282, 592, { s: 0.58, pose: 'cheer', mood: 'joy', bow: MC.weaves[0] });
  s += luna(632, 590, { s: 0.74, pose: 'wave', mood: 'joy', bow: MC.weaves[0] });
  s += zip(520, 400, { s: 0.6, pose: 'hover', mood: 'joy', trail: true, flip: true });
  s += lulu(410, 594, { s: 1.16, pose: 'wave', mood: 'joy', blanket: [MC.pink, MC.lemon, '#FFFFFF'], pattern: 'zigzag', tassels: [MC.weaves[1], MC.weaves[3]], necklace: [MC.weaves[0], MC.weaves[2], MC.weaves[3], MC.weaves[4], MC.weaves[5]] });

  s += sparkle(300, 440, 8) + sparkle(560, 470, 7) + sparkle(340, 230, 6, '#FFFFFF') + sparkle(760, 450, 6);
  return s;
}

/* ------------------------------------------------------------------ map backdrop (1200×800) */

export function mapArt(): string {
  let s = defs(
    picchuDefs(),
    linear('mcMapGrass', [
      [0, '#D9F5C6'],
      [1, '#BFEBA9'],
    ]),
  );
  s += picchuSky({ w: 1200, h: 800, time: 'day' });
  s += sun(1110, 56, 28, 'happy');
  s += cloud(230, 46, 0.4, { opacity: 0.95 }) + cloud(820, 36, 0.32, { opacity: 0.9 });
  // the mountain city sits along the top edge
  s += farPeaks(196, { w: 1200, seed: 9, height: 120, peaks: 7 });
  s += peak(700, 230, 0.7, { terraces: true });
  s += peak(170, 236, 0.5, { kind: 'broad', flip: true });
  s += cloudSea(200, { w: 1200, seed: 14, size: 28, swirls: 0 });
  s += saddle(600, 204, 300, { depth: 160 });
  s += citadel(600, 226, 0.38, {});
  s += condor(420, 96, 0.34, {});

  // a calm open meadow in the middle, with a faint winding path
  s += path('M-10 250Q300 226 600 246Q900 262 1210 240V810H-10Z', url('mcMapGrass'));
  s += path('M-10 250Q300 226 600 246Q900 262 1210 240', 'none', stroke(T.grassLine, 3.4));
  s += path('M330 380Q450 350 570 380M650 520Q770 490 890 520M380 640Q500 610 620 640', 'none', { ...stroke('#FFFFFF', 4), opacity: 0.45 });
  s += cloudPuff(1020, 300, 0.4, { opacity: 0.85 }) + cloudPuff(170, 330, 0.34, { opacity: 0.8 });

  // left edge: farming terraces, a stone house and the llamas
  s += stoneHouse(110, 420, 0.7, { windows: 1 });
  s += terraces(150, 640, 380, { rows: 2, rowH: 50, wallH: 24, inset: 30, bow: -4, seed: 6 });
  s += grazer(90, 520, 0.6, { head: 'down', color: '#FFF6E8' }) + grazer(230, 528, 0.6, { flip: true, color: '#C99B7A', blanket: MC.weaves[0] }) + grazer(160, 596, 0.64, { color: '#EBC59C', head: 'up' });
  s += boulder(330, 640, 70, 36, { moss: true });
  s += lulu(150, 784, { s: 0.92, pose: 'wave', mood: 'joy', blanket: [MC.pink, MC.lemon, '#FFFFFF'], pattern: 'zigzag', tassels: [MC.weaves[1], MC.weaves[3]] });
  s += bongo(330, 790, { s: 0.7, pose: 'wave', mood: 'happy', onHead: 'flower', topper: MC.pink });
  s += lupine(30, 796, 0.9, MC.flowers[1]) + lupine(56, 798, 0.7, MC.flowers[0]) + lupine(430, 796, 0.8, MC.flowers[3]);

  // right edge: the weaving market
  s += marketStall(1060, 480, 0.8, { w: 200, awning: [MC.weaves[0], '#FFFFFF'] });
  s += basket(1020, 480 - 62 * 0.8, 0.5, { kind: 'corn', count: 5 }) + basket(1100, 480 - 62 * 0.8, 0.5, { kind: 'potato', count: 7 });
  s += textile(880, 330, 70, 84, { colors: [MC.weaves[4], MC.weaves[2], MC.weaves[0], '#FFFFFF'], pattern: 'diamonds' });
  s += path('M830 330L930 330', 'none', stroke(MC.ropeLine, 3));
  s += loom(1150, 650, 0.6, { colors: [MC.weaves[3], MC.weaves[1], MC.weaves[5], '#FFFFFF'], woven: 0.6, pattern: 'zigzag' });
  s += foldedStack(940, 640, 0.7, { count: 3 });
  s += luna(1030, 790, { s: 0.7, pose: 'wave', mood: 'joy', bow: MC.weaves[0] });
  s += pepper(880, 794, { s: 0.6, pose: 'hold', mood: 'happy', holding: panPipes(4, -66, 0.9, { tubes: 6 }) });
  s += snooze(760, 796, { s: 0.5, pose: 'stand', mood: 'sleepy', zzz: true, scarf: MC.weaves[5] });
  s += lupine(1170, 796, 0.9, MC.flowers[0]) + lupine(1146, 798, 0.7, MC.flowers[2]);
  s += yarnBall(1110, 780, 16, MC.weaves[4], { tail: true });

  // flyers
  s += mango(230, 140, { s: 0.44, pose: 'fly', mood: 'joy' });
  s += zip(980, 170, { s: 0.5, pose: 'hover', mood: 'joy', trail: true, flip: true });

  s += meadow(3, 470, 700, 780, { count: 6, dy: 10 });
  s += sparkle(600, 320, 7, '#FFFFFF') + sparkle(480, 520, 6) + sparkle(760, 600, 6);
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
      picchuDefs(),
      linear('mcBadgeFace', [
        [0, '#D6EEFF'],
        [0.6, '#E9F7FF'],
        [1, '#F4FFF0'],
      ]),
    ) +
    rib(-1, MC.weaves[0]) +
    rib(1, MC.weaves[4]) +
    scallops +
    circle(100, 92, 72, P.gold) +
    fill +
    circle(100, 92, 64, '#FFE89A', stroke(P.goldDeep, 4)) +
    circle(100, 92, 55, url('mcBadgeFace'), stroke('#7FB8D8', 3.5)) +
    path('M62 92L84 52L96 66L106 58L138 92Z', '#A8E39A', stroke('#5FAF7E', 3)) +
    path('M84 52L90 62L96 66Z', '#FFFFFF') +
    path('M46 118Q100 92 154 118Q150 140 100 146Q50 140 46 118Z', '#BDEBAA', stroke('#6CC283', 3)) +
    path('M56 126Q100 110 144 126', 'none', stroke('#6CC283', 2.4)) +
    cloudPuff(66, 96, 0.2) +
    lulu(100, 140, { s: 0.36, pose: 'wave', mood: 'joy', blanket: [MC.pink, MC.lemon, '#FFFFFF'], pattern: 'zigzag', shadow: false }) +
    sparkle(36, 40, 8, '#FFF3C8') +
    sparkle(170, 128, 7) +
    sparkle(28, 122, 6) +
    ellipse(70, 52, 14, 7, '#FFFFFF', { opacity: 0.55, transform: 'rotate(-30 70 52)' })
  );
}

export const badge: Sticker = { id: 'badge-mc', name: 'Machu Picchu Llama Medal', draw: badgeArt };
