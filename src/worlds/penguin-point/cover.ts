/** Penguin Point — cover, map backdrop and world medal. */
import type { Sticker } from '../../core/types.ts';
import { P, circle, darken, defs, ellipse, linear, path, polar, radial, range, sparkle, stroke, url } from '../../art/kit.ts';
import { breeze, colonyChick, emperor, flip, krillSwarm, pemberton, penguinColony, puddle, skuaFlock, squish } from './characters.ts';
import {
  PN,
  antennaMast,
  bay,
  cloud,
  crates,
  farBergs,
  farRange,
  fishBucket,
  fishingHole,
  greenhouse,
  iceFloe,
  iceShelf,
  iceberg,
  icebreaker,
  kayak,
  midnightSun,
  pebbles,
  polarDefs,
  polarSky,
  researchHut,
  ripples,
  shoreRock,
  skis,
  snowDrift,
  snowFlag,
  snowGround,
  snowTractor,
  snowballs,
  solarPanels,
  streakCloud,
  sunGlitter,
  weatherVane,
  whaleTail,
  windsock,
} from './props.ts';

/* ------------------------------------------------------------------ cover (800×600) */

export function cover(): string {
  let s = defs(
    polarDefs(),
    radial('pcSpot', [
      [0, '#FFFFFF', 0.7],
      [0.6, '#F4FBFF', 0.25],
      [1, '#F4FBFF', 0],
    ]),
  );
  const hz = 236;
  s += polarSky(hz);
  s += streakCloud(250, 84, 260) + streakCloud(560, 120, 180, { opacity: 0.8 }) + cloud(110, 70, 0.42) + cloud(720, 58, 0.36, { opacity: 0.9 });
  s += midnightSun(270, hz - 22, 30, { mood: 'calm' });
  s += farRange(hz, { seed: 3, height: 84 });
  s += bay(hz, { wavelets: 10, seed: 6 });
  s += sunGlitter(270, hz + 2, { len: 96, w: 44 });
  s += farBergs(hz, { seed: 4, count: 3 });
  s += skuaFlock(330, 120, { count: 3, s: 0.5, seed: 2 });

  // the bay: an arched iceberg, a little icebreaker and a whale tail far out
  s += iceberg(452, 252, 0.26, { shape: 'twin', under: false });
  s += iceberg(112, 338, 0.78, { shape: 'arch' });
  s += whaleTail(514, 302, 0.3, { drops: 2 });
  s += icebreaker(388, 296, 0.42, { smoke: 2, pennant: PN.brights[0] });

  // the research station on a snowy ice point (right)
  s += iceShelf(536, 830, 318, 368, { seed: 5 });
  s += antennaMast(790, 320, 150, { stripes: 4, lit: false });
  s += greenhouse(584, 322, 0.4, { plants: [PN.brights[0], PN.brights[1], PN.brights[3]] });
  s += researchHut(704, 328, 0.5, { portholes: 3, chimney: 2, sign: 'fish', lamp: 'off' });

  // Breeze says hello between the ice
  s += breeze(214, 412, { s: 0.5, pose: 'swim', mood: 'joy', spout: true });
  s += iceFloe(500, 384, 118, { lumps: 1, seed: 5 });
  s += emperor(486, 384, 0.42) + emperor(516, 386, 0.4, { flip: true, flippers: 'up' });
  s += kayak(694, 420, 0.5, { color: PN.brights[1], rider: colonyChick(0, 4, 1, { mood: 'joy' }) });
  s += ripples(360, 424, 40, { rings: 2, opacity: 0.6 });

  // snowy shore in front
  s += ellipse(400, 520, 360, 120, url('pcSpot'));
  s += snowGround(452, { seed: 7, wave: 12 });
  s += penguinColony(96, 500, { count: 7, s: 0.48, rows: 2, seed: 4 });
  s += snowFlag(28, 566, 0.62, { pattern: 'heart', color: PN.brights[0] });
  s += snowFlag(748, 510, 0.58, { pattern: 'fish', shape: 'banner', color: PN.brights[2] });
  s += fishingHole(694, 546, 42, { rod: true });
  s += fishBucket(752, 596, 0.56, { fish: 3 });
  s += snowballs(218, 596, 0.5, { count: 6 });

  // the friends
  s += squish(126, 600, { s: 0.6, mood: 'joy', pose: 'wave', bow: PN.brights[0] });
  s += puddle(296, 590, { s: 0.98, pose: 'cheer', mood: 'joy' });
  s += flip(414, 594, { s: 1.22, pose: 'wave', mood: 'joy', backpack: PN.lemon, binoculars: PN.slate });
  s += pemberton(578, 598, { s: 0.86, pose: 'hold', mood: 'happy', marks: 3 });

  s += sparkle(470, 470, 9) + sparkle(520, 500, 6) + sparkle(330, 470, 7) + sparkle(98, 420, 7) + sparkle(640, 470, 6);
  return s;
}

/* ------------------------------------------------------------------ map backdrop (1200×800) */

export function mapArt(): string {
  let s = defs(
    polarDefs(),
    linear('pmIce', [
      [0, '#F2FAFE'],
      [0.6, '#E8F5FB'],
      [1, '#DCEEF8'],
    ]),
  );
  const hz = 128;
  s += polarSky(hz, { w: 1200 });
  s += cloud(260, 44, 0.4) + streakCloud(820, 60, 240, { opacity: 0.85 });
  s += farRange(hz, { w: 1200, seed: 8, height: 70, peaks: 8 });
  s += midnightSun(1060, hz - 16, 26, { mood: 'calm' });
  s += bay(hz, { w: 1200, h: 800, wavelets: 18, seed: 3 });
  s += farBergs(hz, { w: 1200, seed: 2, count: 5 });
  s += skuaFlock(560, 70, { count: 3, s: 0.45, seed: 6 });

  // top: icebergs and the ship in the open water (their bottoms tuck behind the ice edge)
  s += iceberg(110, 216, 0.6, { shape: 'arch' });
  s += iceberg(470, 172, 0.3, { shape: 'table', snow: true });
  s += icebreaker(700, 200, 0.36, { smoke: 2 });
  s += iceberg(950, 214, 0.5, { shape: 'twin' });
  s += whaleTail(330, 200, 0.32, { drops: 2 });

  // the big frozen bay (calm, open centre for the level path)
  const edge = 'M-10 250C120 226 260 236 380 226C520 214 700 232 840 222C960 214 1060 236 1100 280C1130 330 1110 420 1130 520C1150 620 1180 700 1210 720V810H-10Z';
  s += path(edge, url('pmIce'));
  s += path(edge, 'none', { ...stroke('#FFFFFF', 12), opacity: 0.6, transform: 'translate(0 -5)' });
  s += path(edge, 'none', stroke(PN.snowLine, 4));
  s += path('M320 360Q440 340 560 362M640 520Q760 500 880 520M300 640Q420 622 540 640M720 380l26 10l18 -8M430 470l20 8l24 -6', 'none', { ...stroke('#CFE6F4', 4), opacity: 0.9 });

  // right: an open lead of water with Breeze, floes and krill
  s += breeze(1150, 420, { s: 0.42, pose: 'swim', mood: 'happy', spout: true, flip: true });
  s += iceFloe(1150, 600, 110, { seed: 2 });
  s += krillSwarm(1160, 520, { count: 6, s: 0.55, seed: 3 });
  s += kayak(1120, 320, 0.42, { color: PN.brights[0] });

  // left edge: the research station
  s += researchHut(146, 420, 0.56, { portholes: 3, chimney: 2, sign: 'star', antenna: true });
  s += antennaMast(34, 400, 170, { stripes: 4 });
  s += greenhouse(120, 560, 0.5, { plants: [PN.brights[0], PN.brights[4], PN.brights[1]] });
  s += solarPanels(296, 330, 0.42, { panels: 2 });
  s += weatherVane(276, 494, 0.5, { figure: 'penguin' });
  s += snowTractor(110, 700, 0.5, { color: PN.lemon, flag: PN.brights[2] });
  s += crates(236, 640, 0.42, { count: 3 });
  s += windsock(46, 620, 0.5, {});
  s += pemberton(270, 790, { s: 0.48, pose: 'wave', mood: 'joy' });

  // bottom & right corners: the colony, Flip, Puddle, Squish and a fishing hole
  s += penguinColony(980, 780, { count: 7, s: 0.5, rows: 2, seed: 2 });
  s += snowDrift(860, 790, 140, 40) + shoreRock(1080, 716, 84, 48, {});
  s += flip(420, 790, { s: 0.52, pose: 'wave', mood: 'joy' });
  s += puddle(480, 792, { s: 0.48, pose: 'cheer', mood: 'joy' });
  s += fishingHole(620, 760, 34, { fish: 1 });
  s += squish(760, 792, { s: 0.42, mood: 'happy' });
  s += skis(354, 770, 0.38, {});
  s += snowFlag(560, 790, 0.5, { pattern: 'dots', color: PN.brights[4] }) + snowFlag(1180, 800, 0.5, { color: PN.brights[1], pattern: 'star' }) + snowFlag(300, 250, 0.4, { color: PN.brights[0], pattern: 'heart', mound: false });
  s += snowballs(1010, 790, 0.4, { count: 3 }) + pebbles(340, 700, 0.5, { count: 4 });
  s += sparkle(600, 300, 8) + sparkle(820, 440, 6) + sparkle(400, 560, 6) + sparkle(940, 360, 7);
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
      polarDefs(),
      linear('pbFace', [
        [0, '#CFEFFB'],
        [0.52, '#EAF8FF'],
        [0.53, '#8FDCE6'],
        [1, '#BDF0EE'],
      ]),
    ) +
    rib(-1, PN.hut) +
    rib(1, '#7FD3E0') +
    scallops +
    circle(100, 92, 72, P.gold) +
    fill +
    circle(100, 92, 64, '#FFE89A', stroke(P.goldDeep, 4)) +
    circle(100, 92, 55, url('pbFace'), stroke('#5FB3C4', 3.5)) +
    iceberg(76, 110, 0.24, { shape: 'peak', foam: false, under: false, glint: false }) +
    iceberg(128, 112, 0.16, { shape: 'arch', foam: false, under: false, glint: false }) +
    path('M54 128Q100 112 146 128Q138 142 100 146Q62 142 54 128Z', '#FFFFFF', stroke(PN.snowLine, 2.6)) +
    snowFlag(134, 128, 0.28, { pattern: 'fish', color: PN.brights[0], mound: false }) +
    flip(98, 136, { s: 0.42, pose: 'wave', mood: 'joy', shadow: false }) +
    sparkle(36, 40, 8, '#FFF3C8') +
    sparkle(170, 128, 7) +
    sparkle(28, 122, 6) +
    ellipse(70, 52, 14, 7, '#FFFFFF', { opacity: 0.55, transform: 'rotate(-30 70 52)' })
  );
}

export const badge: Sticker = { id: 'badge-pp', name: 'Penguin Point Snow Medal', draw: badgeArt };
