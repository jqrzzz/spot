/** Taj Mahal — cover, map backdrop and world medal. */
import type { Sticker } from '../../core/types.ts';
import { P, circle, cloud, darken, defs, ellipse, linear, path, polar, radial, range, sparkle, stroke, url } from '../../art/kit.ts';
import { butterflies, dumpling, goldie, kumo, ren, suki } from '../lantern-valley/characters.ts';
import { mira, parakeets } from './characters.ts';
import {
  T,
  cypress,
  farBirds,
  flowerBed,
  fountain,
  garlandSwag,
  greatGate,
  haze,
  kiteReel,
  lawn,
  lilyPad,
  marigoldBasket,
  mangoBasket,
  patang,
  pavilion,
  peacockFeather,
  petalRangoli,
  planter,
  poolPoint,
  reflectingPool,
  rug,
  softGlow,
  sun,
  sweetsPlate,
  tajDefs,
  tajMahal,
  tajReflection,
  tajSky,
  treeLine,
} from './props.ts';

/** A little mango held in two paws (Dumpling's local coords). */
const mango = (): string =>
  path('M-12 -44C-14 -56 -4 -62 6 -60C14 -58 16 -48 12 -40C8 -32 -8 -32 -12 -44Z', '#FFC44D', stroke('#D98A2B', 2.6)) +
  path('M2 -61Q8 -70 16 -66Q10 -60 2 -61Z', T.leaf, stroke(T.leafLine, 1.8));

/* ------------------------------------------------------------------ cover (800×600) */

/**
 * A pink sunrise over the garden: the landmark and its reflection at the end of the long pool,
 * Mira dancing at the front with her fan open, the friends gathered round and Kumo flying in.
 */
export function cover(): string {
  const depth = (y: number) => (y - 262) / 338;
  const rowX = (off: number, y: number) => 400 + off * depth(y);
  let s = defs(
    tajDefs(),
    radial('tmCoverSpot', [
      [0, '#FFF6EE', 0.8],
      [0.55, '#FFEFF4', 0.3],
      [1, '#FFEFF4', 0],
    ]),
  );
  s += tajSky({ time: 'dawn' });
  s += softGlow(650, 150, 120, '#FFF1B8', 0.9) + sun(650, 150, 34, 'joy', { glow: false });
  s += cloud(150, 170, 0.6, { fill: '#FFF4F7', shade: '#F6CFE0' }) + cloud(560, 232, 0.46, { fill: '#FFF4F7', shade: '#F6CFE0' });
  s += kumo(186, 96, { pose: 'fly', s: 0.4, mood: 'joy' });
  s += parakeets(490, 100, { count: 3, fly: true, s: 0.66, gap: 52 });
  s += farBirds(3, 3, { x: 690, y: 210, w: 90, h: 40 }, '#B58BB8');
  // far garden and the landmark
  s += haze(300, { time: 'dawn', h: 70 });
  s += treeLine(318, { time: 'dawn', wall: true, seed: 4 });
  s += lawn(318, { time: 'dawn', seed: 3, tufts: 10, flowers: 10 });
  s += tajMahal(400, 316, 0.6, { time: 'dawn', flowers: '#FF9EC4' });
  s += ellipse(400, 470, 330, 140, url('tmCoverSpot'));
  // the pool with its reflection and fountains
  s += reflectingPool(400, 322, 600, { time: 'dawn', wTop: 24, wBot: 112, id: 'tmCoverPool', reflection: tajReflection(400, 322, 0.6, '#FFFFFF', { opacity: 0.45, squash: 0.6 }) });
  for (const t of [0.08, 0.26]) {
    const [x, y, k] = poolPoint(400, 322, 600, t, { wTop: 24, wBot: 112 });
    s += fountain(x, y, k * 1.5, { time: 'dawn', h: 84 });
  }
  s += lilyPad(452, 584, 0.46, { flower: '#FFC4D8', rot: -10 });
  // cypress rows and flower beds
  for (const y of [334, 362, 404]) {
    const k = depth(y) * 1.24;
    s += cypress(rowX(-300, y), y, k, { time: 'dawn' }) + cypress(rowX(300, y), y, k, { time: 'dawn' });
  }
  s += flowerBed(146, 410, 150, 44, { flower: '#FF9EC4', flower2: '#FFFFFF', time: 'dawn' }) + flowerBed(656, 410, 150, 44, { flower: '#FFD45C', flower2: '#C9B3FF', time: 'dawn' });
  // marigold swags in the top corners
  s += garlandSwag(-12, 4, 250, 8, 34, { count: 15, s: 1.1, tassel: true }) + garlandSwag(550, 8, 812, 4, 34, { count: 15, s: 1.1, tassel: true });
  // friends
  s += suki(66, 560, { s: 0.62, pose: 'hold', mood: 'joy', holding: marigoldBasket(0, -30, 0.8) });
  s += goldie(408, 566, { s: 0.6, pose: 'peek', mood: 'joy', look: -1, flip: true, water: '#B9E7F4', flower: '#FFC4D8' });
  s += mira(236, 594, { s: 1.0, pose: 'dance', mood: 'joy', garland: T.marigold });
  s += ren(722, 566, { s: 0.66, pose: 'wave', mood: 'joy', flip: true, hat: '#A98BFF' });
  s += dumpling(588, 594, { s: 0.8, pose: 'sit', mood: 'joy', look: -1, holding: mango() });
  s += butterflies(11, 2, { x: 470, y: 470, w: 90, h: 40 }, { s: 0.6 });
  s += sparkle(320, 250, 8, '#FFFFFF') + sparkle(520, 290, 6, '#FFFFFF') + sparkle(90, 290, 6, '#FFFFFF');
  return s;
}

/* ------------------------------------------------------------------ map backdrop (1200×800) */

/** The garden seen from the gate: a calm open lawn in the middle, decorated edges. */
export function mapArt(): string {
  let s = defs(tajDefs());
  s += tajSky({ time: 'dawn', w: 1200, h: 800 });
  s += softGlow(1080, 92, 90, '#FFF1B8', 0.9) + sun(1080, 92, 28, 'happy', { glow: false });
  s += cloud(250, 150, 0.55, { fill: '#FFF4F7', shade: '#F6CFE0' }) + cloud(830, 120, 0.5, { fill: '#FFF4F7', shade: '#F6CFE0' });
  s += kumo(140, 110, { pose: 'fly', s: 0.36, mood: 'joy' });
  s += parakeets(880, 196, { count: 2, fly: true, s: 0.6, gap: 50 });
  s += patang(980, 190, 0.6, { color: T.brights[0], accent: '#FFFFFF', pattern: 'half', tail: T.marigoldYellow, line: [1104, 729], rot: 10 });
  s += haze(250, { time: 'dawn', w: 1200, h: 60 });
  s += treeLine(262, { time: 'dawn', wall: true, w: 1200, seed: 8, height: 0.9 });
  s += lawn(262, { time: 'dawn', w: 1200, h: 800, seed: 5, wave: 6, tufts: 14, flowers: 16 });
  s += tajMahal(600, 262, 0.42, { time: 'dawn' });
  // left edge: the red sandstone gate, cypresses, pavilion and Suki
  s += greatGate(92, 470, 0.5, { time: 'dawn' });
  s += cypress(214, 470, 0.62, { time: 'dawn' }) + cypress(28, 560, 0.7, { time: 'dawn' });
  s += pavilion(150, 712, 0.7, { garland: T.marigold });
  s += suki(270, 770, { s: 0.6, pose: 'hold', mood: 'joy', holding: marigoldBasket(0, -30, 0.8) });
  s += planter(40, 790, 0.7, { flower: '#FF9EC4' });
  // right edge: cypresses, Ren with his kite reel, a flower bed
  s += cypress(990, 470, 0.62, { time: 'dawn' }) + cypress(1172, 560, 0.7, { time: 'dawn' });
  s += flowerBed(1086, 560, 150, 44, { flower: '#FFD45C', flower2: '#FF9EC4', time: 'dawn' });
  s += ren(1104, 760, { s: 0.62, pose: 'hold', mood: 'joy', look: -1, flip: true, holding: kiteReel(0, -50, 0.9) });
  s += planter(1166, 790, 0.7, { flower: '#C9B3FF' });
  // bottom: Mira by the petal pattern, Dumpling's picnic and a lily pool with Goldie
  s += petalRangoli(470, 760, 76, { shape: 'flower' });
  s += mira(360, 792, { s: 0.72, pose: 'dance', mood: 'joy', garland: T.marigold });
  s += ellipse(760, 770, 96, 26, '#9FD8EE', stroke('#FFFDFB', 6)) + lilyPad(712, 770, 0.4, { flower: '#FFC4D8' });
  s += goldie(782, 774, { pose: 'peek', s: 0.4, mood: 'joy', water: '#B9E7F4' });
  s += rug(930, 776, 170, 40, { color: '#FF9EC4', border: '#FFD45C', pattern: 'diamonds' });
  s += dumpling(910, 790, { s: 0.6, pose: 'sit', mood: 'joy', holding: sweetsPlate(0, -38, 0.7, { count: 4 }) }) + mangoBasket(990, 776, 0.5);
  // top corners: marigold swags
  s += garlandSwag(-12, 6, 380, 10, 40, { count: 22, s: 1.1, tassel: true }) + garlandSwag(820, 10, 1212, 6, 40, { count: 22, s: 1.1, tassel: true });
  s += butterflies(3, 3, { x: 320, y: 420, w: 560, h: 160 }, { s: 0.5 });
  return s;
}

/* ------------------------------------------------------------------ world medal (200×200) */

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
      tajDefs(),
      linear('tmBadgeFace', [
        [0, '#FFE3EE'],
        [0.6, '#FFD3E4'],
        [1, '#D9C8F6'],
      ]),
    ) +
    rib(-1, '#FF9EC4') +
    rib(1, '#58C6C0') +
    scallops +
    circle(100, 92, 72, P.gold) +
    fill +
    circle(100, 92, 64, '#FFE89A', stroke(P.goldDeep, 4)) +
    circle(100, 92, 55, url('tmBadgeFace'), stroke('#C98BB8', 3.5)) +
    peacockFeather(60, 96, 0.5, { rot: -34 }) +
    peacockFeather(140, 96, 0.5, { rot: 34 }) +
    path('M46 118Q100 106 154 118Q146 142 100 147Q54 142 46 118Z', '#C8EDC4', stroke('#8CC79A', 2)) +
    tajMahal(100, 124, 0.17, { time: 'day' }) +
    sparkle(36, 40, 8, '#FFF3C8') +
    sparkle(170, 128, 7) +
    sparkle(28, 122, 6) +
    sparkle(150, 56, 6, '#FFFFFF') +
    ellipse(70, 52, 14, 7, '#FFFFFF', { opacity: 0.55, transform: 'rotate(-30 70 52)' })
  );
}

export const badge: Sticker = { id: 'badge-tm', name: 'Taj Mahal Peacock Medal', draw: badgeArt };
