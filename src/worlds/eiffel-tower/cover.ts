/** Eiffel Tower — cover, map backdrop and world medal. */
import type { Sticker } from '../../core/types.ts';
import { P, circle, darken, defs, ellipse, linear, path, polar, radial, range, rect, sparkle, stroke, url } from '../../art/kit.ts';
import { biscotti, ducklingLine, ember, flora, tock, waddles } from '../castle-town/characters.ts';
import { cafeChair, cafeTable, carousel } from '../castle-town/props.ts';
import { coco, sparrowFlock } from './characters.ts';
import {
  E,
  balloonBunch,
  boxTree,
  cloud,
  easel,
  eiffelDefs,
  eiffelTower,
  gravelPath,
  heartCloud,
  lampPost,
  lawn,
  macaronStand,
  parisHouse,
  parisSky,
  picnicBlanket,
  river,
  riverboat,
  rooftops,
  sun,
  sunsetCloud,
  teapot,
  treeAlley,
} from './props.ts';

/* ------------------------------------------------------------------ cover (800×600) */

export function cover(): string {
  let s = defs(
    eiffelDefs(),
    radial('etCoverSpot', [
      [0, '#FFFFFF', 0.55],
      [0.55, '#FFF6EC', 0.2],
      [1, '#FFF6EC', 0],
    ]),
  );
  // golden-hour sky, the sun going down behind the city
  s += parisSky('sunset');
  s += sun(668, 214, 40, 'happy');
  s += sunsetCloud(130, 92, 0.56) + sunsetCloud(600, 70, 0.42, 0.9) + heartCloud(724, 120, 0.4, { opacity: 0.95 });
  s += ember(176, 214, {
    s: 0.56,
    pose: 'fly',
    mood: 'joy',
    breath: 'hearts',
    color: '#FFC2DA',
  });
  s += rooftops(432, { mode: 'sunset', seed: 3, height: 70 });

  // the tower at the end of the park lawn
  s += eiffelTower(400, 452, 0.86, {
    twinkles: 6,
    sparkleColor: '#FFF3C8',
    seed: 2,
  });
  s += lawn(444, {
    vx: 400,
    vy: 300,
    stripes: 14,
    seed: 3,
    daisies: 10,
    tufts: 8,
  });
  s += ellipse(400, 540, 360, 120, url('etCoverSpot'));
  s +=
    gravelPath(
      [
        [-10, 470],
        [330, 446],
        [362, 446],
        [-10, 530],
      ],
      { seed: 4, pebbles: 8 },
    ) +
    gravelPath(
      [
        [810, 470],
        [470, 446],
        [438, 446],
        [810, 530],
      ],
      { seed: 6, pebbles: 8 },
    );
  s += treeAlley(16, 500, 150, 318, 448, 36, 5);
  s += treeAlley(784, 500, 150, 482, 448, 36, 5, { blossom: '#FFC2DA' });

  // a picnic with balloons
  s += picnicBlanket(456, 556, 250, 66, { colors: [E.brights[0], '#FFFFFF'] });
  s += balloonBunch(358, 520, [E.brights[2], E.brights[1], E.brights[4], E.brights[3]], { len: 96, spread: 0.8, seed: 3, r: 18 });
  s += macaronStand(430, 552, 0.8, { count: 6 }) + teapot(506, 556, 0.78, { color: '#A9DDFF', steam: true });

  // Coco paints the tower; the friends say hello
  s += easel(112, 566, 0.98, { picture: 'tower', pot: E.paints[2] });
  s += coco(222, 590, {
    s: 1.16,
    pose: 'paint',
    flip: true,
    mood: 'joy',
    smock: '#CFE6FF',
    bow: '#8FC8FF',
  });
  s += waddles(612, 592, {
    s: 0.82,
    pose: 'wave',
    mood: 'joy',
    cape: '#FFB3CC',
    tabard: '#8CC4FF',
    carry: 'none',
    shield: false,
    flip: true,
  });
  s += biscotti(722, 594, {
    s: 0.84,
    carry: 'tray',
    buns: 3,
    mood: 'happy',
    look: -0.4,
  });
  s += sparrowFlock(330, 594, 2, { s: 0.8, seed: 2 });

  s += sparkle(300, 150, 8, '#FFF3C8') + sparkle(520, 250, 7, '#FFF3C8') + sparkle(60, 300, 6) + sparkle(760, 330, 6);
  return s;
}

/* ------------------------------------------------------------------ map backdrop (1200×800) */

export function mapArt(): string {
  let s = defs(eiffelDefs());
  s += parisSky('day', { w: 1200, h: 800 });
  s += sun(1110, 66, 30, 'happy');
  s += cloud(300, 60, 0.42) + cloud(820, 46, 0.34, { opacity: 0.9 }) + cloud(1000, 150, 0.26, { opacity: 0.85 });
  s += rooftops(236, { w: 1200, seed: 11, height: 54 });
  s += eiffelTower(600, 242, 0.44);
  // a calm park lawn in the middle with soft mown curves
  s += lawn(232, {
    w: 1200,
    h: 800,
    vx: 600,
    vy: 120,
    stripes: 22,
    seed: 5,
    daisies: 26,
    tufts: 16,
  });
  s += path('M330 380Q460 350 590 380M660 520Q800 490 930 520M300 620Q440 590 580 620', 'none', { ...stroke('#FFFFFF', 4), opacity: 0.35 });

  // top corners: Ember and a kite in the breeze
  s += ember(230, 150, {
    pose: 'fly',
    s: 0.48,
    mood: 'joy',
    breath: 'hearts',
    color: '#FFC2DA',
  });
  s += balloonBunch(962, 560, [E.brights[2], E.brights[1], E.brights[4]], {
    len: 96,
    spread: 0.6,
    seed: 5,
    r: 16,
  });

  // left edge: clipped trees, the carousel, the picnic and Coco at her easel
  s += boxTree(40, 400, 150, { seed: 2 }) + boxTree(110, 330, 96, { seed: 4 }) + boxTree(170, 292, 64, { seed: 5 });
  s += carousel(150, 520, 0.44, {
    a: '#FF9DBB',
    b: '#FFFFFF',
    topper: E.brights[1],
  });
  s += picnicBlanket(200, 700, 230, 70, { colors: [E.brights[0], '#FFFFFF'] });
  s += balloonBunch(128, 676, [E.brights[0], E.brights[2], E.brights[1]], {
    len: 86,
    spread: 0.7,
    seed: 2,
    r: 17,
  });
  s += macaronStand(196, 698, 0.7, { count: 6 }) + teapot(262, 700, 0.66, { color: '#A9DDFF' });
  s += easel(330, 760, 0.62, { picture: 'flowers', pot: E.paints[0] });
  s += coco(70, 800, {
    s: 0.74,
    pose: 'wave',
    mood: 'joy',
    brush: E.paints[0],
  });
  s += waddles(420, 800, {
    s: 0.6,
    pose: 'cheer',
    mood: 'joy',
    cape: '#FFB3CC',
    tabard: '#8CC4FF',
    carry: 'none',
    shield: false,
  });

  // bottom middle: the river with a little bridge, a riverboat and ducklings
  s += river(726, 812, { x: 470, w: 330, seed: 4, ripples: 10 });
  s += rect(462, 716, 346, 14, 6, E.stone, stroke(E.stoneLine, 3)) + rect(462, 728, 346, 6, 0, P.ink, { opacity: 0.08 });
  s += riverboat(640, 794, 0.36, {
    hull: '#B9A2FF',
    awning: ['#FF9DBB', '#FFFFFF'],
  });
  s += ducklingLine(530, 780, 3, { s: 0.42, swim: true });

  // right edge: the café, its tables and the friends
  s += boxTree(1162, 400, 150, { blossom: '#FFC2DA', seed: 6 }) + boxTree(1090, 330, 96, { blossom: '#FFC2DA', seed: 7 }) + boxTree(1030, 292, 64, { blossom: '#FFC2DA', seed: 8 });
  s += parisHouse(1110, 620, 0.62, {
    w: 180,
    floors: 2,
    ground: 'cafe',
    awning: ['#FF9DBB', '#FFFFFF'],
    flowers: ['#FF9DBB', '#FFE27A'],
  });
  s += lampPost(960, 640, 150, {
    globes: 3,
    basket: ['#FF9DBB', '#FFE27A', '#FFFFFF'],
  });
  s +=
    cafeChair(890, 720, 0.52, { cushion: '#FFB3CC' }) +
    cafeTable(950, 728, 0.56, {
      cloth: '#FFFFFF',
      clothB: '#FF9DBB',
      pattern: 'check',
    }) +
    cafeChair(1010, 720, 0.52, { flip: true, cushion: '#9FE3C2' });
  s += biscotti(1080, 800, { s: 0.6, carry: 'tray', buns: 2, mood: 'happy' });
  s += flora(870, 800, {
    s: 0.6,
    carry: 'basket',
    hat: '#FFE3A8',
    mood: 'joy',
  });
  s += tock(1160, 800, {
    s: 0.56,
    pose: 'wave',
    mood: 'joy',
    goggles: 'up',
    flip: true,
  });
  s += sparrowFlock(760, 560, 3, { s: 0.5, seed: 4 });
  s += sparkle(500, 300, 7) + sparkle(720, 640, 6, '#FFF3C8') + sparkle(380, 470, 6, '#FFF3C8');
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
      eiffelDefs(),
      linear('etBadgeFace', [
        [0, '#E4DEFF'],
        [0.6, '#FFE4EF'],
        [1, '#FFEFD8'],
      ]),
    ) +
    rib(-1, '#B9A2FF') +
    rib(1, '#FF9DBB') +
    scallops +
    circle(100, 92, 72, P.gold) +
    fill +
    circle(100, 92, 64, '#FFE89A', stroke(P.goldDeep, 4)) +
    circle(100, 92, 55, url('etBadgeFace'), stroke('#A886E8', 3.5)) +
    path('M50 124Q100 112 150 124Q140 142 100 146Q60 142 50 124Z', '#B9EDA9') +
    eiffelTower(116, 128, 0.18, {
      twinkles: 4,
      sparkleColor: '#FFF3C8',
      seed: 3,
    }) +
    coco(76, 142, {
      s: 0.36,
      pose: 'wave',
      mood: 'joy',
      brush: E.paints[0],
      shadow: false,
    }) +
    sparkle(36, 40, 8, '#FFF3C8') +
    sparkle(170, 128, 7) +
    sparkle(28, 122, 6) +
    ellipse(70, 52, 14, 7, '#FFFFFF', {
      opacity: 0.55,
      transform: 'rotate(-30 70 52)',
    })
  );
}

export const badge: Sticker = {
  id: 'badge-et',
  name: 'Eiffel Tower Medal',
  draw: badgeArt,
};
