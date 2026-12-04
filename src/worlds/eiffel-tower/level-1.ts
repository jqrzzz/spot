/**
 * Level 1 — Picnic Under the Tower.
 * A sunny morning on the long park lawn at the foot of the tower. Coco the poodle pup waves
 * hello with her paintbrush beside a gingham picnic blanket laid with a macaron stand, a cake, a
 * teapot and a basket with party balloons tied to its handle. Biscotti brings a tray of fresh
 * buns, Waddles flies a kite, Ember swoops over the lawn, a little carousel turns by the clipped
 * trees and sparrows hop about looking for crumbs.
 * Practises counting, colours, patterns, size, left & right and weather.
 */
import type { Level, Point } from '../../core/types.ts';
import { defs, sparkle } from '../../art/kit.ts';
import { biscotti, ember, waddles } from '../castle-town/characters.ts';
import { basket, cake, carousel, cup, fruit, loaf, T } from '../castle-town/props.ts';
import { coco, sparrow, sparrowFlock } from './characters.ts';
import { E, balloonBunch, balloonBunchPoints, cloud, eiffelDefs, eiffelTower, gravelPath, kite, lawn, macaronStand, parisSky, picnicBlanket, rooftops, sun, teapot, treeAlley } from './props.ts';

/* ------------------------------------------------------------------ layout */

const HZ = 330;
/** The tower (x, base, scale). */
const TOWER: [number, number, number] = [420, 334, 0.62];
/** Picnic blanket centre, width, depth. */
const BLANKET: [number, number, number, number] = [420, 506, 360, 112];
/** The basket on the blanket; the balloon strings are tied to the top of its handle. */
const BASKET: [number, number, number] = [300, 474, 0.9];
const KNOT: Point = [BASKET[0], BASKET[1] - 52 * BASKET[2]];
const BALLOON_COLS = [E.brights[0], E.brights[2], E.brights[1], E.brights[4], E.brights[3]];
const BAL = { len: 104, spread: 0.92, seed: 6, r: 19 };
const balloonPts = (k: number): Point[] => balloonBunchPoints(KNOT[0], KNOT[1], k, BAL);
/** The carousel (x, base, scale). */
const CAROUSEL: [number, number, number] = [94, 414, 0.46];
/** Characters (ground point, scale). */
const COCO: [number, number, number] = [156, 578, 1.12];
const WADDLES: [number, number, number] = [578, 452, 0.74];
const BISCOTTI: [number, number, number] = [690, 590, 1.04];
/** Ember swoops over the lawn (body centre, scale). */
const EMBER: [number, number, number] = [236, 174, 0.74];
/** Waddles' raised wing (kite string) for pose 'wave' (local (68, -108)). */
const PAW: Point = [WADDLES[0] + 68 * WADDLES[2], WADDLES[1] - 108 * WADDLES[2]];
const KITE: [number, number, number] = [712, 118, 0.9];

/* ------------------------------------------------------------------ level */

export const level1: Level = {
  id: 'et-1',
  title: 'Picnic Under the Tower',
  findCount: 3,
  bigCount: 6,
  differences: [
    {
      id: 'blanket',
      kind: 'pattern',
      theme: 'patterns',
      hit: {
        type: 'poly',
        points: [
          [260, 444],
          [580, 444],
          [610, 570],
          [230, 570],
        ],
      },
      label: 'Checks or stripes?',
      say: 'A checked picnic blanket… and a stripy one!',
    },
    {
      id: 'balloons',
      kind: 'count',
      theme: 'counting',
      hit: {
        type: 'poly',
        points: [
          [200, 290],
          [404, 290],
          [404, 372],
          [314, 432],
          [288, 432],
          [206, 386],
        ],
      },
      label: '4 balloons and 5 balloons',
      say: 'Four party balloons… and five!',
      count: { a: balloonPts(4), b: balloonPts(5) },
    },
    {
      id: 'poms',
      kind: 'color',
      theme: 'colors',
      hit: {
        type: 'poly',
        points: [
          [90, 446],
          [104, 430],
          [126, 414],
          [132, 390],
          [184, 390],
          [234, 436],
          [234, 476],
          [226, 536],
          [214, 584],
          [90, 584],
        ],
      },
      label: 'Pink or lilac pom-poms?',
      say: "Coco's fluffy pom-poms are pink… and lilac!",
    },
    {
      id: 'kite',
      kind: 'add',
      theme: 'weather',
      hit: {
        type: 'poly',
        points: [
          [662, 64],
          [764, 64],
          [764, 214],
          [722, 220],
          [668, 256],
          [640, 386],
          [614, 386],
          [622, 320],
          [640, 256],
          [662, 210],
        ],
      },
      label: 'Kite or no kite?',
      say: 'Whoosh! Waddles flies a kite in the breeze!',
    },
    {
      id: 'carousel',
      kind: 'color',
      theme: 'colors',
      hit: {
        type: 'poly',
        points: [
          [16, 258],
          [172, 258],
          [172, 338],
          [111, 338],
          [111, 408],
          [76, 408],
          [76, 338],
          [16, 338],
        ],
      },
      label: 'Pink or mint carousel?',
      say: 'The carousel roof is pink… and minty green!',
    },
    // replay extras
    {
      id: 'hat',
      kind: 'size',
      theme: 'size',
      hit: { type: 'rect', x: 652, y: 378, w: 78, h: 80 },
      label: 'Tall hat or short hat?',
      say: "Biscotti's chef hat is tall… and short!",
    },
    {
      id: 'ember',
      kind: 'direction',
      theme: 'left-right',
      hit: { type: 'rect', x: 156, y: 102, w: 158, h: 140 },
      label: 'Ember flies left or right?',
      say: 'Ember flies this way… and that way!',
    },
  ],
  draw(c) {
    let s = defs(eiffelDefs());

    /* sky, sun and the city far away */
    s += parisSky('day');
    s += sun(78, 76, 30, 'happy');
    s += cloud(250, 74, 0.44) + cloud(590, 52, 0.36, { opacity: 0.95 }) + cloud(780, 150, 0.3, { opacity: 0.9 });
    s += rooftops(HZ + 2, { seed: 4, height: 48 });

    /* the tower at the end of the lawn, framed by clipped tree alleys */
    s += eiffelTower(TOWER[0], TOWER[1], TOWER[2]);
    s += lawn(HZ, {
      vx: TOWER[0],
      vy: 160,
      stripes: 16,
      seed: 8,
      daisies: 14,
      tufts: 14,
    });
    s +=
      gravelPath(
        [
          [-10, 352],
          [282, 334],
          [318, 334],
          [-10, 410],
        ],
        { seed: 2, pebbles: 10 },
      ) +
      gravelPath(
        [
          [810, 356],
          [552, 334],
          [520, 334],
          [810, 412],
        ],
        { seed: 5, pebbles: 10 },
      );
    s += treeAlley(18, 380, 120, 300, 336, 34, 6);
    s += treeAlley(782, 384, 120, 540, 336, 34, 6, { blossom: '#FFC2DA' });

    /* Ember swoops over the lawn */
    s += ember(EMBER[0], EMBER[1], {
      s: EMBER[2],
      pose: 'fly',
      mood: 'joy',
      color: '#FFC2DA',
      breath: 'hearts',
      flip: c.on('ember'),
    });

    /* the little carousel */
    s += carousel(CAROUSEL[0], CAROUSEL[1], CAROUSEL[2], {
      a: c.pick('carousel', '#FF9DBB', '#7FD8B0'),
      b: '#FFFFFF',
      horses: ['#FFFFFF', '#FFE3EE', '#E3F0FF'],
      topper: E.brights[1],
    });

    /* Waddles flies a kite (behind the picnic) */
    if (c.on('kite'))
      s += kite(KITE[0], KITE[1], KITE[2], {
        colors: [E.brights[2], E.brights[1]],
        sx: PAW[0],
        sy: PAW[1],
        rot: -14,
      });
    s += waddles(WADDLES[0], WADDLES[1], {
      s: WADDLES[2],
      pose: 'wave',
      mood: 'joy',
      cape: '#FFB3CC',
      tabard: '#8CC4FF',
      carry: 'none',
      shield: false,
    });

    /* the picnic */
    const [bx, by, bw, bh] = BLANKET;
    s += picnicBlanket(bx, by, bw, bh, {
      colors: [E.brights[0], '#FFFFFF'],
      pattern: c.pick('blanket', 'check', 'stripes'),
    });
    s += basket(BASKET[0], BASKET[1], BASKET[2], {
      goods: 'bread',
      cloth: '#FFE3A8',
    });
    s += balloonBunch(KNOT[0], KNOT[1], BALLOON_COLS.slice(0, c.pick('balloons', 4, 5)), BAL);
    s += macaronStand(360, 492, 0.86, { count: 6 });
    s += cake(432, 484, 1.2, { layers: 3, stand: true, icing: '#FFB3CC' });
    s += teapot(506, 488, 0.86, { color: '#A9DDFF', steam: true });
    s += cup(380, 532, 0.95, { color: E.brights[3] }) + cup(474, 536, 0.95, { color: E.brights[4], steam: true });
    s += loaf(306, 530, 0.9, 'baguette', T.bread, -12);
    s += fruit(540, 520, 8.5, 'strawberry') + fruit(556, 532, 8.5, 'strawberry') + fruit(528, 538, 8.5, 'strawberry');

    /* sparrows looking for crumbs */
    s += sparrowFlock(256, 594, 2, { s: 0.9, seed: 3 }) + sparrow(512, 594, 1.05, { pose: 'peck', flip: true });

    /* the friends */
    s += coco(COCO[0], COCO[1], {
      s: COCO[2],
      pose: 'wave',
      mood: 'joy',
      poms: c.pick('poms', '#FFB3D1', '#C7B2FF'),
      bow: '#8FC8FF',
      brush: E.paints[0],
      look: 0.4,
    });
    s += biscotti(BISCOTTI[0], BISCOTTI[1], {
      s: BISCOTTI[2],
      carry: 'tray',
      buns: 3,
      mood: 'happy',
      apronAccent: E.brights[2],
      kerchief: E.brights[0],
      look: -0.4,
      hat: c.pick('hat', 'tall', 'short'),
    });

    s += sparkle(160, 300, 7) + sparkle(640, 290, 6) + sparkle(36, 470, 6, '#FFF3C8') + sparkle(772, 470, 7, '#FFF3C8');
    return s;
  },
  sticker: {
    id: 'st-et-1',
    name: 'Picnic Coco',
    draw: () =>
      defs(eiffelDefs()) +
      picnicBlanket(100, 168, 176, 50, { colors: [E.brights[0], '#FFFFFF'] }) +
      balloonBunch(150, 132, [E.brights[2], E.brights[1], E.brights[4]], {
        len: 74,
        spread: 0.6,
        r: 15,
        seed: 2,
      }) +
      coco(88, 186, {
        s: 0.94,
        pose: 'wave',
        mood: 'joy',
        brush: E.paints[0],
        shadow: false,
      }) +
      macaronStand(156, 176, 0.62, { count: 6 }) +
      sparkle(30, 40, 8, '#FFF3C8') +
      sparkle(176, 40, 6),
  },
};
