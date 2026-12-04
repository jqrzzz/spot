/** Mount Kilimanjaro — cover, map backdrop and world medal. */
import type { Sticker } from '../../core/types.ts';
import { P, circle, darken, defs, ellipse, linear, path, polar, radial, range, rect, sparkle, stroke, url } from '../../art/kit.ts';
import { butterflies, jabari, kiko, kito, ziggy, zuri } from '../savanna-safari/characters.ts';
import { colobusSit, giraffe, hyrax, kibo, turaco } from './characters.ts';
import {
  KI,
  SV,
  acacia,
  bananaPlant,
  bloom,
  branchSeat,
  cairn,
  coffeeBush,
  domeTent,
  farBird,
  farPlain,
  farTrees,
  fern,
  flowerPatch,
  forestTree,
  glacier,
  grassTuft,
  groundsel,
  haze,
  impatiens,
  kiliDefs,
  kiliMountain,
  kiliSun,
  liana,
  lobelia,
  mushroom,
  savannaGround,
  snowballs,
  snowDrift,
  tintedCloud,
  trail,
  trailSign,
} from './props.ts';

/** The warm peach sky of the postcard. */
function coverSky(w: number, h: number): string {
  return rect(0, 0, w, h, 0, url('kiCoverSky'));
}

const coverDefs = (): string =>
  defs(
    kiliDefs(),
    linear('kiCoverSky', [
      [0, '#FFC9B4'],
      [0.35, '#FFDCC6'],
      [0.7, '#FFEEDD'],
      [1, '#FFF6EA'],
    ]),
    radial('kiCoverSpot', [
      [0, '#FFFFFF', 0.55],
      [0.6, '#FFFBEF', 0.2],
      [1, '#FFF8E8', 0],
    ]),
  );

/* ------------------------------------------------------------------ cover (800×600) */

export function cover(): string {
  let s = coverDefs();
  s += coverSky(800, 600);
  s += kiliSun(92, 84, 36, { mood: 'happy' });
  s += tintedCloud(250, 60, 0.46) + tintedCloud(690, 52, 0.52, 'day', 0.95);
  s += farBird(560, 118, 0.8) + farBird(586, 104, 0.6);

  /* the great mountain with its cloud ring */
  s += kiliMountain(430, 372, 840, 300, { time: 'day', clouds: true, seed: 5 });

  /* golden plain at its foot */
  s += farPlain(356, 400, { seed: 3 });
  s += farTrees(4, 8, 368, { s: 0.8 });
  s += haze(366, { h: 30 });
  s += ellipse(400, 520, 360, 160, url('kiCoverSpot'));
  s += savannaGround(400, { seed: 6, wave: 12 });

  /* acacia and a giraffe peeking in */
  s += giraffe(110, 452, 0.68, { reach: 4 });
  s += acacia(700, 448, 0.78, { tiers: 2, nests: 1, birds: 1 });
  s += trail({ x0: 430, y0: 404, x1: 420, y1: 612, w0: 16, w1: 190, bend: 50, seed: 4, pebbles: 8 });
  s += trailSign(560, 488, 0.62, { icons: ['peak', 'tent', 'drop'] });
  s += bananaPlant(30, 560, 0.8, {});
  s += coffeeBush(770, 556, 0.72, { cherries: 6 });

  /* the friends ready for the trail */
  s += ziggy(150, 590, { s: 0.74, pose: 'wave', mood: 'joy', bow: SV.pink });
  s += zuri(640, 560, { s: 0.68, pose: 'stand', mood: 'joy', spots: 10, scarf: KI.violet, flip: true });
  s += kito(270, 592, { s: 0.86, pose: 'cheer', mood: 'joy', trunk: 'up', hat: '#FFB8D6', hatBand: KI.lemon });
  s += kiko(530, 588, { s: 0.62, pose: 'wave', mood: 'happy' });
  s += jabari(712, 594, { s: 0.74, pose: 'sit', mood: 'joy', scarf: KI.sky });
  s += kibo(408, 592, { s: 1.12, pose: 'wave', mood: 'joy', hat: '#F7D88A', hatBand: KI.sky, backpack: KI.coral });

  s += bloom(334, 596, 0.8, SV.pink) + bloom(470, 598, 0.8, '#FFFFFF', { kind: 'star' }) + bloom(596, 600, 0.7, KI.violet);
  s += grassTuft(60, 600, 0.8) + grassTuft(780, 598, 0.8, { flip: true });
  s += butterflies(3, 3, { x: 260, y: 300, w: 300, h: 60 }, { s: 0.55, colors: [SV.marigold, SV.pink, KI.sky] });
  s += sparkle(338, 104, 8, '#FFFFFF') + sparkle(520, 76, 6, '#FFFFFF');
  return s;
}

/* ------------------------------------------------------------------ map backdrop (1200×800) */

export function mapArt(): string {
  let s = coverDefs();
  s += coverSky(1200, 800);
  s += kiliSun(1110, 70, 34, { mood: 'happy' });
  s += tintedCloud(160, 64, 0.5) + tintedCloud(880, 48, 0.4, 'day', 0.9);
  s += farBird(300, 120, 0.8) + farBird(330, 106, 0.6) + farBird(960, 140, 0.7);

  /* the mountain far away across the top, pale and calm */
  s += kiliMountain(600, 262, 980, 230, { time: 'day', clouds: true, seed: 3, line: 0.45 });
  s += farPlain(250, 300, { w: 1200, seed: 5, color: '#E6EDB4' });
  s += farTrees(6, 12, 262, { w: 1200, s: 0.7, color: '#A9D19C' });
  s += haze(262, { w: 1200, h: 40 });
  /* a soft green meadow in the middle, kept open for the level buttons */
  s += savannaGround(300, { w: 1200, h: 800, seed: 9, wave: 14, fill: 'url(#kiMeadow)', line: '#8FBF7E', marks: 14 });
  s += path('M380 420Q480 400 580 420M640 560Q760 540 860 560M330 640Q430 620 530 640', 'none', { ...stroke('#FFFFFF', 4), opacity: 0.4 });

  /* left edge: the misty cloud forest with its monkeys and camp */
  s += forestTree(70, 760, 1.15, { branch: 150, beards: 5, flowers: KI.pink });
  const [bx, by] = branchSeat(70, 760, 1.15, 150, 0.7);
  s += colobusSit(bx, by, 0.66, { mood: 'joy', tail: 'down' });
  s += liana(24, 470, 150, { seed: 2 });
  s += turaco(40, 330, 0.8, {});
  s += domeTent(250, 742, 0.7, { color: KI.mint, trim: KI.lemon, door: 'lit' });
  s += fern(160, 790, 1) + impatiens(320, 790, 0.9, { color: KI.pink }) + mushroom(200, 776, 1.1, '#FF9F9A');
  s += kito(380, 790, { s: 0.7, pose: 'wave', mood: 'joy', hat: '#FFB8D6', hatBand: KI.lemon });
  s += ziggy(110, 600, { s: 0.6, pose: 'stand', mood: 'happy', bow: SV.pink });

  /* right edge: the snowy summit with glacier, groundsels and a snowball pile */
  s += glacier(1110, 470, 200, 80, { icicles: 4, flip: true, seed: 5 });
  s += snowDrift(1080, 520, 260, 40);
  s += path('M900 800C900 700 980 640 1090 610C1150 594 1210 600 1210 600V810H900Z', 'url(#kiSnowGround)', { ...stroke(KI.snowLine, 3), opacity: 1 });
  s += groundsel(1140, 640, 0.82, { heads: 3, spikes: 1 });
  s += groundsel(980, 720, 0.6, { heads: 2 });
  s += lobelia(1060, 700, 0.6, {});
  s += cairn(1150, 760, 0.8, { stones: 5 });
  s += snowballs(1030, 784, 0.9, { count: 5 });
  s += kibo(860, 786, { s: 0.9, pose: 'wave', mood: 'joy', flip: true, hat: KI.coral, hatKind: 'beanie', hatBand: '#FFFFFF', scarf: KI.lemon, scarfStripe: KI.coral });
  s += zuri(1060, 470, { s: 0.52, pose: 'stand', mood: 'joy', spots: 8, scarf: KI.violet, flip: true });
  s += hyrax(940, 600, 0.5, { mood: 'joy' }) + hyrax(964, 606, 0.46, { flip: true, color: '#D8C2AE' });

  /* bottom middle: the trail starts here */
  s += trailSign(560, 780, 0.6, { icons: ['peak', 'tent', 'drop'] });
  s += jabari(660, 794, { s: 0.6, pose: 'sit', mood: 'joy', scarf: KI.sky });
  s += kiko(740, 792, { s: 0.55, pose: 'lookout', mood: 'happy' });
  s += flowerPatch(8, 8, { x: 440, y: 740, w: 90, h: 40 }, [SV.pink, '#FFFFFF', KI.violet, SV.marigold]);
  s += butterflies(9, 3, { x: 420, y: 330, w: 360, h: 60 }, { s: 0.5, colors: [SV.marigold, SV.pink, KI.sky] });
  s += sparkle(780, 360, 7, '#FFFFFF') + sparkle(430, 300, 6, '#FFFFFF');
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
      kiliDefs(),
      linear('kiBadgeFace', [
        [0, '#D4ECFF'],
        [0.6, '#FFE3D4'],
        [1, '#FFD2BE'],
      ]),
    ) +
    rib(-1, KI.coral) +
    rib(1, KI.sky) +
    scallops +
    circle(100, 92, 72, P.gold) +
    fill +
    circle(100, 92, 64, '#FFE89A', stroke(P.goldDeep, 4)) +
    circle(100, 92, 55, url('kiBadgeFace'), stroke('#8E80D8', 3.5)) +
    kiliSun(142, 58, 10, { mood: false, rays: true }) +
    kiliMountain(104, 124, 124, 76, { mawenzi: false, forest: true, heath: true, glaciers: 4, seed: 2, line: 0.5 }) +
    path('M48 124Q100 112 152 124Q142 144 100 147Q58 144 48 124Z', '#EDF7C8', stroke('#A7CC8E', 2.4)) +
    groundsel(140, 132, 0.2, { heads: 2 }) +
    kibo(72, 140, { s: 0.27, pose: 'wave', mood: 'joy', hat: '#F7D88A', hatBand: KI.sky, shadow: false }) +
    sparkle(36, 40, 8, '#FFF3C8') +
    sparkle(170, 128, 7) +
    sparkle(28, 122, 6) +
    ellipse(70, 52, 14, 7, '#FFFFFF', { opacity: 0.55, transform: 'rotate(-30 70 52)' })
  );
}

export const badge: Sticker = { id: 'badge-ki', name: 'Kilimanjaro Summit Medal', draw: badgeArt };
