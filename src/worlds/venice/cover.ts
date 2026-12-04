/** Venice Canals — cover, map backdrop and world medal. */
import type { Sticker } from '../../core/types.ts';
import { P, circle, darken, defs, ellipse, linear, path, polar, range, stroke, url } from '../../art/kit.ts';
import { biscotti, ember, flora, tock, waddles } from '../castle-town/characters.ts';
import { gilda, gull } from './characters.ts';
import {
  VE,
  cloud,
  glitter,
  gondola,
  lanternBoat,
  lanternString,
  mooringPole,
  palazzo,
  ponte,
  ponteDeckY,
  ripples,
  skyline,
  sparkle,
  sun,
  veniceDefs,
  veniceSky,
  water,
} from './props.ts';

/* ------------------------------------------------------------------ cover (800×600) */

/** Golden hour on the canal: the whole gang out on the water and the bridge. */
export function cover(): string {
  let s = defs(veniceDefs());
  s += veniceSky('sunset');
  s += sun(402, 236, 40, 'happy');
  s += cloud(150, 92, 0.5, { fill: '#FFE7EE', opacity: 0.9 }) + cloud(640, 70, 0.42, { fill: '#FFE7EE', opacity: 0.85 });
  s += path('M500 140q6 -6 12 0q6 -6 12 0M534 120q5 -5 10 0q5 -5 10 0', 'none', { ...stroke('#9C7EC8', 2.4), opacity: 0.6 });

  /* the domed skyline and the golden water */
  s += skyline(304, { x: 160, w: 480, mode: 'sunset', height: 36, seed: 5, domes: [[330, 52, 88], [470, 40, 66]], tower: [560, 22, 130] });
  s += water(300, 600, { mode: 'sunset', seed: 4, ripples: 20 });
  s += glitter(402, 306, 460, { w: 90, color: '#FFF0B8', seed: 2, opacity: 0.8 });

  /* houses on both banks */
  s += palazzo(232, 372, 0.56, { floors: 4, wall: VE.walls[4], shutters: VE.shutters[1], boxes: [VE.carnival[0], '#FFFFFF'], chimneys: 2, shape: 'round' });
  s += palazzo(570, 372, 0.56, { floors: 4, wall: VE.walls[1], shutters: VE.shutters[2], boxes: [VE.carnival[1], '#FFFFFF'], chimneys: 2, flip: true });
  s += palazzo(70, 452, 0.86, { floors: 5, wall: VE.walls[0], shutters: VE.shutters[0], boxes: [VE.carnival[0], '#FFFFFF'], balcony: true, patch: true });
  s += palazzo(734, 452, 0.86, { floors: 5, wall: VE.walls[2], shutters: VE.shutters[3], boxes: [VE.carnival[1], VE.carnival[0]], flip: true });

  /* lanterns strung across the canal */
  s += lanternString(150, 150, 650, 150, 60, [VE.carnival[0], VE.carnival[1], VE.carnival[2], VE.carnival[3], VE.carnival[4], VE.carnival[5], VE.carnival[0]], { r: 12, lit: true });

  /* the bridge with Flora and Tock waving */
  const bx = 400;
  const by = 404;
  const bs = 0.96;
  s += ponte(bx, by, bs, { part: 'back', mode: 'sunset' });
  s += flora(bx - 72, ponteDeckY(by, bs, -72), { s: 0.56, pose: 'wave', mood: 'joy', carry: 'none', shadow: false });
  s += tock(bx + 70, ponteDeckY(by, bs, 70), { s: 0.56, pose: 'wave', mood: 'joy', goggles: 'up', shadow: false, flip: true });
  s += ponte(bx, by, bs, { part: 'front', mode: 'sunset', flowers: [VE.carnival[0], VE.carnival[1]] });

  /* striped poles */
  s += mooringPole(176, 500, 0.86, { b: VE.shutters[1], top: 'ball' }) + mooringPole(202, 494, 0.78, { b: VE.shutters[1], top: 'ball' });
  s += mooringPole(612, 500, 0.86, { b: VE.carnival[0], top: 'cone' }) + mooringPole(638, 494, 0.78, { b: VE.carnival[0], top: 'cone' });

  /* Ember and the gulls in the sky */
  s += ember(668, 236, { s: 0.52, pose: 'fly', mood: 'joy', breath: 'sparkles', crown: true, flip: true, shadow: false });
  s += gull(118, 236, 0.66, { pose: 'fly' }) + gull(172, 214, 0.56, { pose: 'fly' });

  /* Gilda rows Waddles and Biscotti */
  const passenger =
    waddles(-24, 0, { s: 0.5, pose: 'wave', mood: 'joy', shadow: false, shield: false, cape: VE.carnival[2] }) +
    biscotti(36, 0, { s: 0.46, pose: 'stand', mood: 'joy', carry: 'baguette', shadow: false });
  s += gondola(424, 560, 1.12, {
    cushion: '#E86F7E',
    lantern: true,
    lit: true,
    flowers: [VE.carnival[0], '#FFFFFF', VE.carnival[1]],
    passenger,
    rower: gilda(0, 0, { s: 0.62, pose: 'row', mood: 'joy', shadow: false, scarf: VE.carnival[0] }),
  });
  s += ripples(300, 586, 80, { opacity: 0.55 });
  s += sparkle(300, 300, 7, '#FFF6D0') + sparkle(520, 330, 6, '#FFF6D0') + sparkle(120, 330, 5, '#FFFFFF');
  return s;
}

/* ------------------------------------------------------------------ map backdrop (1200×800) */

/** A calm teal lagoon in the middle, the city along the top and boats and houses round the edges. */
export function mapArt(): string {
  let s = defs(veniceDefs());
  s += veniceSky('day', { w: 1200, h: 800 });
  s += cloud(200, 60, 0.46) + cloud(980, 48, 0.4, { opacity: 0.9 });
  s += skyline(196, { x: 0, w: 1200, mode: 'day', height: 42, seed: 11, domes: [[600, 70, 112], [520, 40, 64], [680, 40, 64], [950, 50, 80]], tower: [300, 24, 160] });
  s += water(194, 800, { w: 1200, mode: 'day', seed: 6, ripples: 34 });
  s += path(`M0 196H1200`, 'none', { ...stroke('#FFFFFF', 4), opacity: 0.5 });
  // calm middle: a few soft ripple lines
  s += path('M380 360Q480 340 580 360M640 470Q740 450 840 470M420 560Q520 540 620 560', 'none', { ...stroke('#FFFFFF', 4), opacity: 0.4 });

  // left edge: two tall houses on the water with poles and a sleeping gondola
  s += palazzo(40, 560, 0.92, { floors: 5, wall: VE.walls[2], shutters: VE.shutters[3], boxes: [VE.carnival[0], '#FFFFFF'], balcony: true });
  s += mooringPole(178, 640, 0.9, { b: VE.shutters[1] }) + mooringPole(204, 632, 0.8, { b: VE.shutters[1] });
  s += gondola(190, 770, 0.72, { cover: '#7FB8F0' });
  s += gull(150, 300, 0.7, { pose: 'fly' }) + gull(220, 270, 0.6, { pose: 'fly' });

  // right edge: houses, a little bridge and a lantern boat
  s += palazzo(1160, 560, 0.92, { floors: 5, wall: VE.walls[3], shutters: VE.shutters[2], boxes: [VE.carnival[1], VE.carnival[0]], flip: true });
  s += mooringPole(1022, 640, 0.9, { b: VE.carnival[0], top: 'cone' }) + mooringPole(996, 632, 0.8, { b: VE.carnival[0], top: 'cone' });
  s += lanternBoat(1010, 762, 0.8, { pole: 132, lanterns: [VE.carnival[0], VE.carnival[1], VE.carnival[2], VE.carnival[4]], passenger: tock(0, 0, { s: 0.42, pose: 'wave', mood: 'joy', shadow: false }) });
  s += ember(1040, 300, { s: 0.5, pose: 'fly', mood: 'joy', breath: 'sparkles', flip: true, shadow: false });

  // bottom middle: Gilda rows Waddles across the lagoon
  s += gondola(600, 772, 0.78, {
    cushion: '#E86F7E',
    passenger: waddles(0, 0, { s: 0.5, pose: 'wave', mood: 'joy', shadow: false, shield: false, cape: VE.carnival[2] }),
    rower: gilda(0, 0, { s: 0.62, pose: 'row', mood: 'happy', shadow: false }),
  });
  s += ripples(500, 790, 70, { opacity: 0.5 });
  s += sparkle(360, 300, 8, '#FFFFFF', 0.9) + sparkle(860, 620, 7, '#FFFFFF', 0.9) + sparkle(300, 660, 6, '#FFFFFF', 0.9);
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
      veniceDefs(),
      linear('vebFace', [
        [0, '#FFE6D8'],
        [0.55, '#FFD3C4'],
        [0.56, '#B4E8DE'],
        [1, '#8FD6CB'],
      ]),
    ) +
    rib(-1, VE.carnival[0]) +
    rib(1, '#7FC8F0') +
    scallops +
    circle(100, 92, 72, P.gold) +
    fill +
    circle(100, 92, 64, '#FFE89A', stroke(P.goldDeep, 4)) +
    circle(100, 92, 55, url('vebFace'), stroke('#C9867A', 3.5)) +
    skyline(100, { x: 52, w: 96, mode: 'sunset', height: 12, seed: 2, domes: [[110, 24, 36]], tower: [76, 8, 46] }) +
    path('M62 112Q80 108 98 112T134 112', 'none', { ...stroke('#FFFFFF', 2.4), opacity: 0.7 }) +
    gondola(102, 134, 0.27, { cushion: '#E86F7E', rower: gilda(0, 0, { s: 0.74, pose: 'row', mood: 'joy', shadow: false }) }) +
    sparkle(36, 40, 8, '#FFF3C8') +
    sparkle(170, 128, 7) +
    sparkle(28, 122, 6) +
    ellipse(70, 52, 14, 7, '#FFFFFF', { opacity: 0.55, transform: 'rotate(-30 70 52)' })
  );
}

export const badge: Sticker = { id: 'badge-ve', name: 'Venice Gondola Medal', draw: badgeArt };
