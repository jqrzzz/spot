/** Mount Fuji — cover, map backdrop and world medal. */
import type { Sticker } from '../../core/types.ts';
import { P, circle, darken, defs, ellipse, linear, path, polar, range, sparkle, stroke, url } from '../../art/kit.ts';
import { blossom, blossomTree, swirlCloud, sun } from '../lantern-valley/props.ts';
import { butterfly, dumpling, goldie, kumo, ren, suki } from '../lantern-valley/characters.ts';
import { pon } from './characters.ts';
import {
  F,
  blossomBranch,
  carpStreamers,
  festivalStall,
  flowerField,
  foothills,
  fuji,
  fujiDefs,
  fujiReflection,
  fujiSky,
  hotAirBalloon,
  lake,
  meadowBits,
  petalDrift,
  ripples,
  rowBoat,
  shore,
  streakCloud,
  tower,
} from './props.ts';

/* ------------------------------------------------------------------ cover (800×600) */

export function cover(): string {
  let s = defs(fujiDefs());
  const wl = 318;
  s += fujiSky();
  s += sun(690, 92, 30, 'calm');
  s += streakCloud(170, 120, 200) + swirlCloud(560, 64, 0.5, { opacity: 0.9 });
  s += fuji(410, wl + 8, 700, 262, { snow: 0.34 });
  s += foothills(wl + 6, { h: 30, seed: 4 });
  s += tower(118, wl + 2, 0.46, { soft: '#CDE6F4' });
  s += lake(wl, 470);
  s += fujiReflection(410, wl + 6, 700, 262, { squash: 0.52 });
  s += ripples(7, 6, { x: 40, y: wl + 20, w: 720, h: 120 });
  s += rowBoat(590, 404, 0.62, { color: F.brights[0], rider: ren(0, -14, { s: 0.42, pose: 'wave', mood: 'joy', shadow: false }) });
  s += rowBoat(230, 372, 0.4, { color: F.brights[4], flip: true });
  s += goldie(338, 438, { s: 0.5, pose: 'peek', mood: 'joy', water: '#A9DDF6' });
  s += petalDrift(5, 8, { x: 60, y: 340, w: 680, h: 110 });
  s += shore(470, { seed: 6 });
  s += blossomTree(58, 520, 0.92, { flowers: 6, falling: 4 });
  s += blossomTree(752, 516, 0.86, { flowers: 6, falling: 4, flip: true, blossom: '#FFD3E2' });
  s += meadowBits(4, { x: 20, y: 500, w: 760, h: 90 }, { tufts: 8, flowers: 10 });
  s += blossomBranch(-10, 18, 0.95, { flowers: 6 });
  s += dumpling(232, 592, { s: 0.82, pose: 'cheer', mood: 'joy', flower: '#FFC4D8' });
  s += kumo(598, 592, { s: 0.74, pose: 'wave', mood: 'happy' });
  s += pon(408, 596, { s: 1.12, pose: 'wave', mood: 'joy', hat: F.straw, bag: F.brights[2] });
  s += butterfly(500, 450, 0.7, { wing: '#FFE38A' }) + butterfly(140, 400, 0.6, { wing: '#D8C6FF', rot: 20 });
  s += sparkle(300, 360, 6) + sparkle(520, 350, 7) + sparkle(470, 470, 6);
  return s;
}

/* ------------------------------------------------------------------ map backdrop (1200×800) */

export function mapArt(): string {
  let s = defs(fujiDefs());
  const wl = 262;
  // sky and the mountain along the top
  s += fujiSky({ w: 1200, h: 800 });
  s += sun(1096, 82, 34, 'happy');
  s += streakCloud(240, 96, 230) + streakCloud(960, 168, 170, { opacity: 0.85 }) + swirlCloud(110, 52, 0.5, { opacity: 0.9 });
  s += fuji(600, wl + 4, 940, 232, { snow: 0.34 });
  s += foothills(wl + 2, { x0: -20, x1: 1220, h: 32, seed: 5 });
  s += tower(176, wl, 0.5, { soft: '#CDE6F4' });
  s += hotAirBalloon(900, 70, 0.5, { color: F.brights[0], pattern: 'stripes' });

  // a calm lake in the middle with the mountain mirrored in it, then a soft meadow
  s += lake(wl, 600, { w: 1200 });
  s += fujiReflection(600, wl + 4, 940, 232, { squash: 0.42, opacity: 0.4 });
  s += ripples(4, 10, { x: 80, y: wl + 30, w: 1040, h: 240 }, '#FFFFFF', 0.55);
  s += shore(560, { w: 1200, h: 800, seed: 8, wave: 16 });
  s += flowerField(722, 800, { w: 1200, bands: 4, swing: 0.6, seed: 3 });

  // left edge: cherry blossoms, the tanuki pup and friends
  s += blossomBranch(-14, 10, 1.1, { flowers: 7 });
  s += blossomTree(86, 640, 1.08, { flowers: 6, falling: 4 });
  s += carpStreamers(250, 700, 0.62);
  s += rowBoat(250, 470, 0.6, { color: F.brights[0], rider: ren(0, -14, { s: 0.52, pose: 'wave', mood: 'joy', shadow: false }) });
  s += goldie(390, 560, { s: 0.48, pose: 'peek', mood: 'joy', water: '#A9DDF6' });
  s += dumpling(170, 790, { s: 0.7, pose: 'wave', mood: 'joy', flower: '#FFC4D8' });
  s += pon(330, 796, { s: 0.92, pose: 'wave', mood: 'joy', hat: F.straw, bag: F.brights[2] });
  s += petalDrift(12, 10, { x: 40, y: 300, w: 380, h: 300 });

  // right edge: the festival corner and the fast train
  s += festivalStall(1086, 690, 0.66, { goods: 'apples', count: 5, lantern: F.gold, colors: ['#F26A7E', '#FF9E5C'] });
  s += suki(930, 786, { s: 0.7, pose: 'cheer', mood: 'joy' });
  s += kumo(1110, 794, { s: 0.6, pose: 'wave', mood: 'happy', flip: true });
  s += rowBoat(980, 460, 0.48, { color: F.brights[4], flip: true });
  s += butterfly(760, 700, 0.7, { wing: '#FFE38A' }) + butterfly(460, 690, 0.6, { wing: '#D8C6FF', rot: 20 });
  s += sparkle(600, 420, 8) + sparkle(470, 360, 6) + sparkle(760, 380, 7) + sparkle(640, 640, 6);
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
      fujiDefs(),
      linear('mfMedalFace', [
        [0, '#BFE3FF'],
        [0.66, '#FFE6F0'],
        [0.67, '#B4E3F8'],
        [1, '#8CCBEE'],
      ]),
    ) +
    rib(-1, F.brights[0]) +
    rib(1, '#8FB8F0') +
    scallops +
    circle(100, 92, 72, P.gold) +
    fill +
    circle(100, 92, 64, '#FFE89A', stroke(P.goldDeep, 4)) +
    circle(100, 92, 55, url('mfMedalFace'), stroke('#6F9FD8', 3.5)) +
    fuji(100, 112, 96, 64, { snow: 0.4, drips: 5 }) +
    path('M49 113Q62 102 76 110Q90 101 104 110Q120 100 136 109Q146 104 151 112Z', '#A6DDBA') +
    path('M66 124H92M108 124H134M80 134H120', 'none', { ...stroke('#FFFFFF', 3), opacity: 0.75 }) +
    blossom(52, 62, 11, '#FFC4D8', { center: F.gold }) +
    blossom(66, 46, 8, '#FFFFFF', { center: F.gold, rot: 20 }) +
    blossom(150, 70, 9, '#FFC4D8', { center: F.gold, rot: 10 }) +
    sparkle(36, 40, 8, '#FFF3C8') +
    sparkle(170, 128, 7) +
    sparkle(28, 122, 6) +
    ellipse(74, 50, 12, 6, '#FFFFFF', { opacity: 0.5, transform: 'rotate(-30 74 50)' })
  );
}

export const badge: Sticker = { id: 'badge-mf', name: 'Mount Fuji Blossom Medal', draw: badgeArt };
