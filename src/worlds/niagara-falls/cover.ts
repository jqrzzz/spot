/** Niagara Falls — cover, map backdrop and world medal. */
import type { Sticker } from '../../core/types.ts';
import { P, circle, darken, defs, ellipse, linear, path, polar, range, sparkle, stroke, url } from '../../art/kit.ts';
import { bramble, dusty, hoot, juno, sage } from '../sunset-canyon/characters.ts';
import { chip, gullFlock, raincoat } from './characters.ts';
import {
  N,
  bench,
  cloud,
  farTrees,
  floralClock,
  gorgeRiver,
  hedge,
  horseshoeFalls,
  lampPost,
  lawn,
  mist,
  niagaraDefs,
  nfSky,
  parkTree,
  peaches,
  picnicBasket,
  picnicBlanket,
  railing,
  ripples,
  sprayPlume,
  sprayRainbow,
  sun,
  tourBoat,
  tulipRow,
  umbrella,
  viewingTower,
} from './props.ts';

/* ------------------------------------------------------------------ cover (800×600) */

/** The friends at the lookout railing above the gorge, the great falls roaring behind them. */
export function cover(): string {
  let s = defs(niagaraDefs());
  s += nfSky('day');
  s += sun(96, 70, 30, { mood: 'happy' });
  s += cloud(560, 46, 0.42) + cloud(260, 58, 0.34, { opacity: 0.9 });
  s += gullFlock(390, 64, { count: 3, s: 0.56, pose: 'fly', seed: 2 });
  s += farTrees(168, { seed: 3, h: 30 });
  s += viewingTower(700, 194, 168, { soft: true });

  // the horseshoe falls across the gorge, with mist and a big rainbow
  s += horseshoeFalls(40, 760, [236, 182, 236], [350, 316, 350], { river: 22, seed: 4 });
  s += sprayPlume(400, 330, 320, 190, { opacity: 0.45 });
  s += mist(40, 760, 346, { h: 84, seed: 3, opacity: 0.9 });
  s += sprayRainbow(400, 350, 196, { opacity: 0.85 });
  s += gorgeRiver(344, { seed: 5, wavelets: 10 });
  s += tourBoat(600, 412, 0.4, { flag: N.brights[0], trim: N.brights[2], roof: N.brights[2], ring: N.brights[5], riders: '' });

  // the lookout lawn and railing
  s += lawn(436, { seed: 6, tufts: 8, dots: 14 });
  s += parkTree(30, 446, 150, { blossom: N.flowers[0], seed: 3 }) + parkTree(778, 444, 136, { seed: 5, flip: true });
  s += railing(-10, 810, 476, { h: 50, posts: 7 });

  // the friends, in raincoats for the spray
  s += sage(82, 590, { s: 0.7, pose: 'wave', mood: 'joy', holding: raincoat('sage', N.coats[4]) });
  s += bramble(196, 594, { s: 0.76, pose: 'cheer', mood: 'joy', holding: raincoat('bramble', N.coats[0]) });
  s += dusty(306, 592, { s: 0.7, pose: 'wave', mood: 'joy', holding: raincoat('dusty', N.coats[2]) });
  s += chip(412, 594, { s: 1, pose: 'wave', mood: 'joy', rainHat: N.coats[0], hatBand: N.brights[0], look: 0.3 });
  s += umbrella(552, 512, 0.66, { color: N.brights[3], pattern: 'stripes' });
  s += juno(518, 592, { s: 0.74, pose: 'wave', mood: 'joy', holding: raincoat('juno', N.coats[1]) });
  s += hoot(650, 590, { s: 0.7, pose: 'cheer', mood: 'joy', holding: raincoat('hoot', N.coats[3]) });

  s += sparkle(250, 250, 9) + sparkle(560, 220, 8) + sparkle(130, 330, 6) + sparkle(690, 330, 7) + sparkle(760, 520, 6, '#FFF3C8');
  return s;
}

/* ------------------------------------------------------------------ map backdrop (1200×800) */

/**
 * The world map: the falls and rainbow across the top, a calm open lawn in the middle for the
 * three level buttons, the tower and a park corner down the left, the flower clock and lamps down
 * the right, and the river with the little boat, Chip and a picnic along the bottom.
 */
export function mapArt(): string {
  const W = { w: 1200, h: 800 };
  let s = defs(niagaraDefs());
  s += nfSky('day', W);
  s += cloud(120, 60, 0.42) + cloud(1060, 50, 0.38, { opacity: 0.9 });
  s += gullFlock(170, 120, { count: 3, s: 0.6, pose: 'fly', seed: 5 });
  s += farTrees(132, { ...W, seed: 5, h: 32 });

  // the falls across the top, with spray and a rainbow
  s += horseshoeFalls(260, 940, [176, 128, 176], [262, 236, 262], { river: 18, seed: 2 });
  s += sprayPlume(600, 252, 320, 140, { opacity: 0.45 });
  s += mist(250, 950, 258, { h: 60, seed: 6 });
  s += sprayRainbow(600, 266, 150, { opacity: 0.8 });
  s += gorgeRiver(256, { ...W, h: 300, seed: 4, wavelets: 8 });

  // the calm open lawn for the buttons
  s += lawn(290, { ...W, seed: 9, tufts: 12, dots: 18, wave: 8 });

  // left edge: the tower and a park corner
  s += viewingTower(96, 340, 250, { soft: true });
  s += parkTree(40, 470, 150, { blossom: N.flowers[0], seed: 2 }) + parkTree(150, 520, 120, { seed: 6 });
  s += tulipRow(20, 200, 590, N.flowers, { count: 6, s: 0.9 });
  s += bench(110, 640, 0.9, { color: N.brights[2] });

  // right edge: the flower clock, hedge and lamp posts
  s += hedge(1000, 1190, 380, 34, { flowers: N.flowers[1] });
  s += floralClock(1080, 460, 100, 42, { hour: 3, markers: ['#FFFFFF', '#FF8FB1'] });
  s += lampPost(1170, 610, 0.9, { basket: N.flowers[0] });
  s += parkTree(1150, 360, 120, { seed: 8, flip: true });
  s += sage(1030, 640, { s: 0.6, pose: 'wave', mood: 'joy' });

  // bottom edge: river, boat, Chip and a picnic
  s += path('M-10 712Q300 690 600 706T1210 700V810H-10Z', url('nfRiver'), stroke(N.riverLine, 3));
  s += path('M80 734q14 -6 28 0M420 748q14 -6 28 0M980 740q14 -6 28 0M760 770q14 -6 28 0', 'none', { ...stroke('#FFFFFF', 3), opacity: 0.8 });
  s += tourBoat(640, 760, 0.42, { flag: N.brights[0], trim: N.brights[2], roof: N.brights[2], ring: N.brights[5], riders: '' });
  s += ripples(880, 762, 60, { rings: 2, opacity: 0.6 });
  s += chip(872, 752, { s: 0.62, pose: 'swim', mood: 'joy', rainHat: N.coats[0], hatBand: N.brights[0] });
  s += picnicBlanket(330, 660, 170, 58, { color: N.brights[2], skew: 18 });
  s += picnicBasket(276, 660, 0.5, { cloth: N.brights[0] });
  s += peaches(350, 652, 10, 3);
  s += bramble(450, 680, { s: 0.5, pose: 'wave', mood: 'joy' });
  s += hoot(530, 676, { s: 0.48, pose: 'cheer', mood: 'joy' });
  s += juno(1080, 684, { s: 0.5, pose: 'wave', mood: 'joy', flip: true });
  s += dusty(960, 680, { s: 0.48, pose: 'lookout', mood: 'happy' });

  s += sparkle(380, 200, 9) + sparkle(820, 190, 8) + sparkle(600, 120, 7) + sparkle(1120, 260, 7, '#FFF3C8') + sparkle(60, 300, 6);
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
      niagaraDefs(),
      linear('nbFace', [
        [0, '#BFE8FA'],
        [0.6, '#E2F6FF'],
        [1, '#9FDCEE'],
      ]),
    ) +
    rib(-1, N.brights[0]) +
    rib(1, N.brights[2]) +
    scallops +
    circle(100, 92, 72, P.gold) +
    fill +
    circle(100, 92, 64, '#FFE89A', stroke(P.goldDeep, 4)) +
    circle(100, 92, 55, url('nbFace')) +
    // a mini horseshoe falls with mist, a rainbow and the river below
    horseshoeFalls(54, 146, [80, 70, 80], [114, 108, 114], { river: 10, streaks: 8, seed: 2 }) +
    sprayRainbow(100, 112, 34, { band: 4, opacity: 0.9, mistFeet: false }) +
    ellipse(70, 112, 20, 8, '#FFFFFF', { opacity: 0.8 }) +
    ellipse(130, 112, 20, 8, '#FFFFFF', { opacity: 0.8 }) +
    path('M48.8 112A55 55 0 0 0 151.2 112Z', url('nfRiver')) +
    path('M60 124q8 -4 16 0M124 126q8 -4 16 0', 'none', { ...stroke('#FFFFFF', 2.4), opacity: 0.85 }) +
    chip(100, 144, { s: 0.4, pose: 'swim', mood: 'joy', rainHat: N.coats[0], hatBand: N.brights[0], shadow: false }) +
    circle(100, 92, 55, 'none', stroke('#5FB3C4', 3.5)) +
    sparkle(36, 40, 8, '#FFF3C8') +
    sparkle(170, 128, 7) +
    sparkle(28, 122, 6) +
    ellipse(70, 52, 14, 7, '#FFFFFF', { opacity: 0.55, transform: 'rotate(-30 70 52)' })
  );
}

export const badge: Sticker = { id: 'badge-nf', name: 'Niagara Rainbow Medal', draw: badgeArt };
