/** Jingle Bell Village — cover, map backdrop and world medal. */
import type { Sticker } from '../../core/types.ts';
import { P, circle, darken, defs, ellipse, g, linear, n, path, polar, radial, range, rect, sparkle, star, stroke, url } from '../../art/kit.ts';
import { elf, ginger, pebble, pip, reindeer, santa, luma, mochi, bunny } from './characters.ts';
import {
  F,
  X,
  bell,
  bigStar,
  candyCane,
  fallingSnow,
  farPine,
  glow,
  holly,
  lantern,
  lightsHouse,
  moon,
  mountains,
  pine,
  present,
  skyStars,
  sleigh,
  snowBank,
  snowman,
  stringLights,
  xmasDefs,
  xmasTree,
} from './props.ts';

/* ------------------------------------------------------------------ cover (800×600) */

export function cover(): string {
  let s = defs(
    xmasDefs(),
    linear('jcSky', [
      [0, '#7E86DC'],
      [0.38, '#AFA2EA'],
      [0.66, '#EEBEDF'],
      [0.82, '#FFD9CF'],
    ]),
    linear('jcFront', [
      [0, '#FFFFFF'],
      [0.5, '#F6F0FF'],
      [1, '#E2D8F6'],
    ]),
    radial('jcTreeGlow', [
      [0, '#FFF3C8', 0.9],
      [0.45, '#FFD6E4', 0.45],
      [1, '#E8D4FF', 0],
    ]),
  );
  s += rect(0, 0, 800, 600, 0, url('jcSky'));
  s += skyStars(9, 36, { x: 14, y: 10, w: 772, h: 220 });
  s += moon(694, 84, 38, false, '');
  // sleigh flying across the moonlit sky
  s += g(sleigh(0, 0, 0.36, X.red, { load: present(-40, -96, 40, 30, X.blue, X.gold, { shadow: false }) + present(-6, -100, 34, 36, X.green, X.red, { shadow: false }) }), { transform: 'translate(560 112) rotate(-8)' });
  s += path('M440 150Q500 140 520 124', 'none', { ...stroke('#FFFFFF', 3), 'stroke-dasharray': '2 10', opacity: 0.8 });
  s += bigStar(120, 76, 16);

  s += mountains(
    [
      [90, 236, 150],
      [300, 226, 140],
      [560, 232, 150],
      [760, 222, 140],
    ],
    320,
    '#C9C2EE',
    '#F4F1FF',
  );
  for (const [x, h] of [
    [40, 50],
    [70, 66],
    [104, 46],
    [690, 48],
    [724, 62],
    [760, 44],
  ] as const)
    s += farPine(x, 330, h, '#9AA6DE', '#F1EEFF');
  s += path('M0 330Q200 300 400 318T800 314V600H0Z', url('fkSnow')) + path('M0 330Q200 300 400 318T800 314', 'none', { ...stroke(F.snowLine, 3.5), opacity: 0.6 });
  // village houses
  s += lightsHouse(150, 360, 0.62, { wall: '#FFD3C2', roof: '#B7A3F0' }) + lightsHouse(652, 356, 0.6, { wall: '#C9EEDC', roof: X.red });
  s += stringLights(0, 250, 250, 272, 16, 9);
  s += stringLights(550, 270, 800, 246, 16, 9);

  // the big village tree
  s += circle(400, 290, 230, url('jcTreeGlow'));
  const T: [number, number, number] = [400, 452, 330];
  s += xmasTree(T[0], T[1], T[2], {
    topper: 'star',
    lights: true,
    seed: 11,
    garland: X.gold,
    snowy: true,
    pot: false,
    ornaments: [
      [360, 400, X.red, 'ball', 13],
      [446, 392, X.blue, 'ball', 13],
      [400, 350, X.plum, 'heart', 12],
      [370, 300, X.gold, 'star', 12],
      [432, 296, X.red, 'ball', 11],
      [400, 236, X.blue, 'ball', 10],
      [330, 428, X.gold, 'bell', 12],
      [474, 424, '#FF9DC9', 'drop', 11],
    ],
  });
  s += present(334, 468, 54, 40, X.blue, X.gold, { pattern: 'dots' }) + present(468, 470, 60, 46, X.red, '#FFFFFF', { pattern: 'stripes' }) + present(404, 476, 40, 30, X.green, X.red);

  // foreground snow and friends
  s += path('M0 470Q170 446 330 470T640 466T800 458V600H0Z', url('jcFront')) + path('M0 470Q170 446 330 470T640 466T800 458', 'none', { ...stroke(F.snowLine, 4), opacity: 0.75 });
  s += ellipse(400, 560, 280, 28, url('fkGlow'), { opacity: 0.3 });
  s += santa(400, 584, { s: 0.86, pose: 'wave', mood: 'joy', sack: '#C9A2F0' });
  s += reindeer(246, 580, { s: 0.98, pose: 'cheer', mood: 'joy' });
  s += elf(560, 584, { s: 0.92, pose: 'wave', mood: 'joy', hat: X.red });
  s += ginger(130, 586, { s: 0.84, pose: 'cheer', mood: 'joy' });
  s += pip(686, 588, { s: 0.88, pose: 'hold', mood: 'happy', scarf: X.red, hat: X.green, flip: true, holding: present(0, -30, 30, 24, X.gold, X.red, { shadow: false }) });
  s += candyCane(40, 592, 96) + candyCane(762, 592, 100, { flip: true, stripe: X.green });
  s += holly(52, 500, 1.1, -10) + holly(752, 492, 1.1, 12);
  s += fallingSnow(5, 30, { x: 10, y: 10, w: 780, h: 560 }, { big: 5, opacity: 0.85 });
  return s;
}

/* ------------------------------------------------------------------ map backdrop (1200×800) */

export function mapArt(): string {
  let s = defs(
    xmasDefs(),
    linear('jmSky', [
      [0, '#B4C0F2'],
      [0.18, '#D9CFF6'],
      [0.32, '#FBE3EE'],
      [0.45, '#F7F6FF'],
      [1, '#ECE8FA'],
    ]),
    linear('jmSnow', [
      [0, '#FBFAFF'],
      [1, '#ECE8FA'],
    ]),
  );
  s += rect(0, 0, 1200, 800, 0, url('jmSky'));
  s += skyStars(41, 22, { x: 20, y: 10, w: 1160, h: 140 });
  s += moon(1090, 70, 32, false, '');
  s += bigStar(110, 70, 14);
  s += mountains(
    [
      [120, 150, 160],
      [360, 136, 170],
      [860, 140, 170],
      [1100, 150, 160],
    ],
    250,
    '#D8D2F4',
    '#FAFAFF',
  );
  s += g(xmasTree(600, 246, 150, { topper: 'star', lights: true, seed: 4, pot: false, snowy: true, shadow: false }), { opacity: 0.9 });
  s += path('M0 250Q300 222 600 244T1200 240V800H0Z', url('jmSnow')) + path('M0 250Q300 222 600 244T1200 240', 'none', { ...stroke('#CFCBEE', 3), opacity: 0.6 });
  s += path('M300 470Q420 440 540 470M640 360Q760 330 880 360M360 640Q480 610 600 640', 'none', { ...stroke('#E2DEF5', 5), opacity: 0.8 });
  s += g(
    [
      [520, 400],
      [700, 520],
      [480, 560],
      [760, 300],
      [420, 320],
    ]
      .map(([x, y]) => sparkle(x, y, 7, '#FFFFFF', 0.9))
      .join(''),
  );
  // left edge: houses, pine with lights, snow-friend, Ginger
  s += lightsHouse(130, 380, 0.9, { wall: '#FFD3C2', roof: '#B7A3F0' }) + pine(250, 330, 150, { lights: true, seed: 8 }) + pine(40, 600, 220, { topStar: true });
  s += snowman(80, 780, 0.62, { buttons: 3, hat: X.red, scarf: X.green, mood: 'joy' });
  s += ginger(250, 790, { s: 0.85, pose: 'wave', mood: 'joy' });
  s += candyCane(330, 790, 90);
  // right edge: house, Santa's sleigh with presents, reindeer, elf
  s += lightsHouse(1080, 380, 0.9, { wall: '#C9EEDC', roof: X.red }) + pine(960, 330, 140, { lights: true, seed: 9 }) + pine(1170, 640, 220, { topStar: true });
  s += sleigh(1010, 760, 0.62, X.red, { load: present(-40, -96, 46, 36, X.blue, X.gold, { shadow: false }) + present(0, -100, 40, 42, X.green, X.red, { shadow: false }) });
  s += reindeer(860, 790, { s: 0.8, pose: 'wave', mood: 'joy' });
  s += elf(300, 300, { s: 0.6, pose: 'wave', mood: 'happy' });
  s += luma(920, 300, { s: 0.55, pose: 'hold', mood: 'calm', specs: true, holding: lantern(56, -92, 0.9) });
  s += snowBank([
    [-10, 800, 60],
    [1210, 800, 60],
  ]);
  s += stringLights(0, 196, 300, 216, 14, 10) + stringLights(900, 216, 1200, 196, 14, 10);
  s += fallingSnow(17, 30, { x: 10, y: 10, w: 1180, h: 780 }, { big: 5, opacity: 0.7 });
  return s;
}

/* ------------------------------------------------------------------ medal */

function badgeArt(): string {
  const rib = (side: 1 | -1, col: string) =>
    path(`M${100 + side * 12} 140L${100 + side * 44} 192L${100 + side * 30} 186L${100 + side * 22} 198L${100 + side * 2} 148Z`, col, stroke(darken(col, 0.3), 3.5));
  const rays = range(16)
    .map((i) => {
      const [x1, y1] = polar(100, 92, 72, i * 22.5);
      const [x2, y2] = polar(100, 92, 84, i * 22.5 + 11.25);
      const [x3, y3] = polar(100, 92, 72, i * 22.5 + 22.5);
      return `${i ? 'L' : 'M'}${n(x1)} ${n(y1)}L${n(x2)} ${n(y2)}L${n(x3)} ${n(y3)}`;
    })
    .join('');
  return (
    defs(
      xmasDefs(),
      radial('jbFace', [
        [0, '#FFF6F2'],
        [0.7, '#FFDCE3'],
        [1, '#F6B9C6'],
      ]),
    ) +
    rib(-1, X.red) +
    rib(1, X.green) +
    path(rays + 'Z', P.gold, stroke(P.goldDeep, 4)) +
    circle(100, 92, 66, '#FFE89A', stroke(P.goldDeep, 4)) +
    circle(100, 92, 56, url('jbFace'), stroke('#D98A9C', 3.5)) +
    xmasTree(100, 142, 92, {
      topper: 'star',
      pot: false,
      shadow: false,
      ornaments: [
        [88, 124, X.red, 'ball', 6],
        [112, 120, X.blue, 'ball', 6],
        [100, 104, X.gold, 'ball', 5.5],
      ],
    }) +
    bell(60, 70, 0.6) +
    bell(142, 74, 0.55, '#FFB0C8') +
    star(36, 38, 9, '#FFF3C8', { outline: P.goldDeep, width: 2.4 }) +
    sparkle(170, 128, 7) +
    sparkle(28, 122, 6) +
    ellipse(76, 52, 14, 7, '#FFFFFF', { opacity: 0.55, transform: 'rotate(-30 76 52)' })
  );
}

export const badge: Sticker = { id: 'badge-xm', name: 'Jingle Bell Star Medal', draw: badgeArt };

// keep these imported helpers referenced for future tweaks without lint noise
void glow;
void mochi;
void bunny;
void pebble;
