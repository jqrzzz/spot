/** Great Wall of China — cover, map backdrop and world medal. */
import type { Sticker } from '../../core/types.ts';
import { P, circle, darken, defs, ellipse, linear, path, polar, range, sparkle, stroke, url } from '../../art/kit.ts';
import { dumpling, goldie, kumo, ren, suki } from '../lantern-valley/characters.ts';
import { koiPond, softCloud, steamer, sun, teacup, teapot } from '../lantern-valley/props.ts';
import { JINJIN_WAVE_TIP, jinjin, swallowFlock } from './characters.ts';
import {
  GW,
  bush,
  dragonKite,
  farRange,
  hill,
  mapleTree,
  picnicBlanket,
  pinwheel,
  roundTree,
  shapeKite,
  tuft,
  wallDefs,
  wallRibbon,
  wallSky,
  watchtower,
  wildflowers,
  windStreak,
} from './props.ts';

/** A kite string from (x0, y0) down to (x1, y1), bowing gently with the wind. */
function kiteLine(x0: number, y0: number, x1: number, y1: number, bow = 14): string {
  const d = `M${x0} ${y0}Q${(x0 + x1) / 2 + bow} ${(y0 + y1) / 2 + 16} ${x1} ${y1}`;
  return path(d, 'none', { ...stroke('#A493C9', 3.4), opacity: 0.3 }) + path(d, 'none', stroke('#FFFFFF', 2));
}

/* ------------------------------------------------------------------ cover (800×600) */

export function cover(): string {
  let s = defs(wallDefs());
  s += wallSky();
  s += sun(84, 78, 36, 'joy');
  s += softCloud(300, 70, 0.8) + softCloud(560, 46, 0.6, '#FFFFFF', 0.85) + softCloud(760, 196, 0.5, '#FFFFFF', 0.8);
  s += swallowFlock(196, 166, { count: 3, s: 0.7, gap: 44, seed: 2 });
  s += kumo(704, 104, { s: 0.42, pose: 'fly', mood: 'joy', flip: true });

  // the far ridges, the wall snaking over them and little towers on the peaks
  s += farRange(300, { seed: 9, height: 0.9 });
  s += hill(
    [
      [-20, 300],
      [120, 270],
      [260, 300],
      [420, 318],
      [600, 288],
      [820, 300],
    ],
    { layer: 'back' },
  );
  s += hill(
    [
      [-20, 320],
      [110, 286],
      [230, 320],
      [380, 352],
      [520, 340],
      [640, 300],
      [820, 330],
    ],
    { layer: 'mid' },
  );
  s += wallRibbon(
    [
      [-20, 312],
      [60, 300],
      [112, 282],
      [180, 300],
      [260, 330],
      [360, 350],
      [460, 346],
      [560, 326],
      [640, 296],
      [720, 300],
      [820, 316],
    ],
    { h: 18 },
  );
  s += watchtower(112, 286, 0.4, { windows: 1 }) + watchtower(642, 300, 0.46, { windows: 1, roof: GW.roof });
  s += roundTree(300, 360, 0.42, { color: '#9EDDA8' }) + roundTree(520, 364, 0.38) + mapleTree(760, 352, 0.5, { color: GW.amber });

  // the big wall walk across the front
  const front: Array<[number, number]> = [
    [-20, 470],
    [140, 452],
    [320, 466],
    [500, 450],
    [660, 462],
    [820, 450],
  ];
  s += hill(
    [
      [-20, 420],
      [200, 400],
      [420, 414],
      [620, 396],
      [820, 410],
    ],
    { layer: 'near' },
  );
  s += wallRibbon(front, { h: 96, deck: 44, merlon: 34 });
  s += watchtower(676, 440, 0.94, { windows: 2, roof: GW.roof, lanterns: [GW.red, GW.gold] });

  // the dragon kite Jinjin is flying
  const tip: [number, number] = [404 + JINJIN_WAVE_TIP[0] * 1.2, 456 + JINJIN_WAVE_TIP[1] * 1.2];
  s += kiteLine(420, 152, tip[0], tip[1], -20);
  s += dragonKite(420, 136, 0.78, { segments: 7, color: GW.brights[0], accent: GW.gold });
  s += windStreak(250, 236, 90, { opacity: 0.75 }) + windStreak(24, 330, 70, { opacity: 0.7 });

  // friends on the wall walk
  s += dumpling(214, 458, { s: 0.74, pose: 'wave', mood: 'joy', scarf: GW.brights[2] });
  s += ren(548, 450, { s: 0.62, pose: 'cheer', mood: 'joy', scarf: GW.brights[4] });
  s += jinjin(404, 456, { s: 1.2, pose: 'wave', mood: 'joy', scarf: GW.brights[3] });

  // the green slope below the wall
  s += hill(
    [
      [-20, 560],
      [200, 548],
      [420, 566],
      [620, 552],
      [820, 560],
    ],
    { layer: 'near' },
  );
  s += bush(60, 600, 0.9) + bush(746, 604, 0.9, '#9AD7A0');
  s += wildflowers(170, 596, 0.9) + wildflowers(612, 598, 0.8, { flip: true }) + tuft(400, 596, 1) + tuft(300, 590, 0.8);
  s += sparkle(320, 210, 8, '#FFFFFF') + sparkle(740, 260, 7, '#FFF3C8') + sparkle(40, 220, 6, '#FFFFFF');
  return s;
}

/* ------------------------------------------------------------------ map backdrop (1200×800) */

export function mapArt(): string {
  let s = defs(
    wallDefs(),
    linear('gwmMeadow', [
      [0, '#D6F2C4'],
      [0.5, '#C6EDB6'],
      [1, '#B5E3A6'],
    ]),
  );
  s += wallSky({ w: 1200, h: 800 });
  s += sun(1112, 64, 30, 'happy');
  s += softCloud(250, 56, 0.6) + softCloud(760, 40, 0.5, '#FFFFFF', 0.85);
  s += swallowFlock(560, 70, { count: 3, s: 0.5, gap: 36, seed: 6 });

  // far mountains and the wall winding all along the ridges at the top
  s += farRange(250, { w: 1200, seed: 3, height: 0.9 });
  s += hill(
    [
      [-20, 250],
      [160, 222],
      [360, 252],
      [600, 236],
      [820, 256],
      [1040, 226],
      [1220, 248],
    ],
    { layer: 'back' },
  );
  s += hill(
    [
      [-20, 276],
      [160, 236],
      [330, 270],
      [480, 286],
      [620, 254],
      [800, 282],
      [1020, 240],
      [1220, 270],
    ],
    { layer: 'mid' },
  );
  s += wallRibbon(
    [
      [-20, 266],
      [80, 248],
      [160, 232],
      [250, 250],
      [340, 270],
      [470, 282],
      [560, 262],
      [620, 248],
      [700, 262],
      [820, 278],
      [940, 256],
      [1020, 236],
      [1110, 248],
      [1220, 262],
    ],
    { h: 16 },
  );
  s += watchtower(160, 236, 0.36, { windows: 1 }) + watchtower(620, 252, 0.34, { windows: 1, roof: GW.roof }) + watchtower(1020, 240, 0.38, { windows: 1 });

  // the calm open meadow in the middle (room for the level path)
  const edge = 'M-10 330C160 300 360 318 600 306C840 296 1020 318 1210 300V810H-10Z';
  s += path(edge, url('gwmMeadow'));
  s += path(edge, 'none', { ...stroke('#EDFADF', 6), opacity: 0.9 });
  s += path('M330 420Q420 404 510 420M700 520Q790 504 880 520M380 640Q470 624 560 640M760 380q20 -8 40 0', 'none', { ...stroke('#A6DB98', 4), opacity: 0.8 });

  // kites in the sky
  s += kiteLine(300, 120, 150 + JINJIN_WAVE_TIP[0] * 0.92, 760 + JINJIN_WAVE_TIP[1] * 0.92, -30);
  s += dragonKite(300, 104, 0.6, { segments: 6, color: GW.brights[0], accent: GW.gold });
  s += kiteLine(920, 150, 1100 + 62 * 0.5, 600 - 110 * 0.5, 20);
  s += shapeKite(920, 140, 0.56, { shape: 'star', color: GW.brights[5], accent: GW.brights[0] });
  s += kumo(840, 110, { s: 0.36, pose: 'fly', mood: 'joy' });

  // left edge: a big watchtower, trees, and Jinjin flying the dragon kite
  s += roundTree(40, 430, 0.8) + mapleTree(230, 370, 0.56, { color: GW.maple });
  s += watchtower(110, 560, 0.78, { windows: 2, roof: GW.roof, lanterns: [GW.red, GW.gold] });
  s += bush(30, 640, 0.9) + bush(250, 470, 0.6, '#9AD7A0');
  s += jinjin(150, 760, { s: 0.92, pose: 'wave', mood: 'joy', scarf: GW.brights[3] });
  s += wildflowers(40, 790, 1) + wildflowers(270, 790, 0.8, { flip: true }) + tuft(320, 760, 1);
  s += pinwheel(300, 690, 0.7, { rot: 20 });

  // right edge: a picnic, the koi pond with Goldie, and friends
  s += roundTree(1160, 420, 0.86, { fruit: '#FFB8C8' }) + mapleTree(980, 372, 0.5, { color: GW.amber });
  s += picnicBlanket(1040, 720, 220, 180, 54, { color: GW.brights[0] });
  s += teapot(1010, 694, 0.46, { color: '#9FD3C0', pattern: 'blossom' }) + teacup(1060, 698, 0.6) + steamer(1110, 704, 0.6, { tiers: 2 });
  s += dumpling(950, 712, { s: 0.6, pose: 'sit', mood: 'joy', scarf: GW.brights[2] });
  s += ren(1100, 600, { s: 0.5, pose: 'wave', mood: 'happy', bag: GW.brights[1] });
  s += koiPond(860, 760, 110, 40, { lilies: 3, seed: 4 });
  s += goldie(860, 760, { pose: 'peek', s: 0.5, mood: 'joy', water: '#BFE7F7' });
  s += suki(1158, 772, { s: 0.5, pose: 'cheer', mood: 'joy', flip: true });
  s += bush(1180, 520, 0.7, '#9AD7A0') + wildflowers(760, 796, 0.8) + tuft(700, 780, 0.9);

  s += sparkle(600, 180, 7, '#FFFFFF') + sparkle(420, 360, 6, '#FFFFFF') + sparkle(820, 440, 6, '#FFFFFF') + sparkle(1180, 180, 6, '#FFF3C8');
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
      wallDefs(),
      linear('gwbFace', [
        [0, '#DDF1FF'],
        [0.6, '#E9F8F0'],
        [1, '#F2FBE6'],
      ]),
    ) +
    rib(-1, GW.red) +
    rib(1, GW.roof) +
    scallops +
    circle(100, 92, 72, P.gold) +
    fill +
    circle(100, 92, 64, '#FFE89A', stroke(P.goldDeep, 4)) +
    circle(100, 92, 55, url('gwbFace'), stroke('#7FB7C9', 3.5)) +
    ellipse(70, 70, 18, 8, '#FFFFFF', { opacity: 0.8 }) +
    path('M48 112Q76 96 102 104Q128 112 152 106A55 55 0 0 1 48 112Z', '#A6DE9C') +
    wallRibbon(
      [
        [50, 110],
        [74, 100],
        [100, 104],
        [126, 110],
        [150, 104],
      ],
      { h: 8 },
    ) +
    watchtower(76, 106, 0.24, { windows: 1, roof: GW.roof, shadow: false }) +
    jinjin(124, 136, { s: 0.38, pose: 'wave', mood: 'joy', shadow: false }) +
    sparkle(36, 40, 8, '#FFF3C8') +
    sparkle(170, 128, 7) +
    sparkle(28, 122, 6) +
    ellipse(66, 46, 12, 6, '#FFFFFF', { opacity: 0.55, transform: 'rotate(-30 66 46)' })
  );
}

export const badge: Sticker = { id: 'badge-gw', name: 'Great Wall Watchtower Medal', draw: badgeArt };
