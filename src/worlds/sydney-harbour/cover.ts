/** Sydney Harbour — cover, map backdrop and world medal. */
import type { Sticker } from '../../core/types.ts';
import { P, circle, darken, defs, ellipse, linear, path, polar, range, sparkle, stroke, url } from '../../art/kit.ts';
import { coralFish, inky, pinch, shelby, splash } from '../coral-cove/characters.ts';
import { hopper, kookaburra, pelicanRow, perchBranch } from './characters.ts';
import {
  beachSand,
  ferry,
  glitter,
  gulls,
  gumTree,
  harbourBridge,
  harbourDefs,
  harbourSky,
  harbourWater,
  headland,
  jacaranda,
  rockShelf,
  sailHouse,
  skyline,
  softCloud,
  splashDrops,
  sun,
  surfboard,
  waterTaxi,
  yacht,
} from './props.ts';
import { beachUmbrella, sandcastle, starfish } from '../coral-cove/props.ts';

/* ------------------------------------------------------------------ cover (800 × 600) */

/** Sunset over the harbour: the bridge, the sail roofs, Hopper and the reef friends on the beach. */
export function cover(): string {
  const HZ = 300;
  let s = defs(harbourDefs());
  s += harbourSky(HZ, { time: 'sunset' });
  s += sun(600, 146, 34, 'happy', 1.8);
  s += softCloud(120, 70, 0.8, '#FFF1F4', 0.9) + softCloud(690, 96, 0.7, '#FFE4EC', 0.85) + softCloud(380, 46, 0.5, '#FFFFFF', 0.7);
  s += gulls(300, 64, 3, { s: 1.1, seed: 2, spread: 1.4 });
  s += headland(-10, 170, HZ, { time: 'sunset', height: 34, seed: 3 });
  s += skyline(420, 810, HZ, { time: 'sunset', seed: 6, maxH: 92, tower: 760, towerH: 150 });
  s += harbourWater(HZ, { time: 'sunset', seed: 2, wavelets: 9 });
  s += glitter(600, HZ + 6, { len: 120, w: 70, color: '#FFE3A8', seed: 3, opacity: 0.7 });
  s += harbourBridge(250, HZ + 2, 0.68, { time: 'sunset', train: 3, trainColor: '#FFE08A', approach: 100 });
  s += sailHouse(642, 334, 0.56, { time: 'sunset' });

  /* boats */
  s += ferry(452, 392, 0.46, { time: 'sunset', wake: true });
  s += yacht(104, 380, 0.46, { sail: '#FFB8D6', jib: '#FFB8D6', hull: '#FFFFFF', time: 'sunset' });
  s += yacht(330, 360, 0.3, { sail: '#FFE38A', hull: '#9FD3FF', time: 'sunset' });

  /* Splash leaping and a fish jumping */
  s += ellipse(722, 470, 56, 8, '#FFFFFF', { opacity: 0.5 }) + splashDrops(722, 472, 0.7);
  s += splash(712, 412, { s: 0.52, pose: 'jump', mood: 'joy', flip: true });

  /* the beach */
  s += beachSand([
    [-10, 486],
    [180, 472],
    [420, 480],
    [640, 470],
    [810, 482],
  ]);
  s += rockShelf(60, 520, 220, 50, {});
  s += inky(70, 500, { s: 0.42, pose: 'wave', mood: 'joy', shadow: false, bow: '#FFB8D6' });
  s += surfboard(706, 560, 0.66, { color: '#9FD3FF', pattern: 'stripe', rot: 6 }) + surfboard(740, 566, 0.6, { color: '#FFB8D6', pattern: 'zigzag', rot: 12 });
  s += sandcastle(560, 586, 0.5, { towers: 3, flag: '#FF8FB1' });
  s += starfish(640, 588, 13, '#FF9DB4', { rot: 10 });

  /* the friends */
  s += shelby(210, 590, { s: 0.7, pose: 'wave', mood: 'joy', scarf: '#9FD3FF' });
  s += pinch(620, 566, { s: 0.5, pose: 'cheer', mood: 'joy' });
  s += hopper(398, 596, { s: 1.12, pose: 'wave', mood: 'joy', hat: '#FFE08A', hatBand: '#FF8FB1', bandana: '#9FD3FF', pouch: 'shell' });

  s += sparkle(470, 150, 8, '#FFF3C8') + sparkle(60, 200, 6) + sparkle(760, 210, 6, '#FFF3C8') + sparkle(300, 450, 6);
  return s;
}

/* ------------------------------------------------------------------ map backdrop (1200 × 800) */

/** A sunny day across the whole harbour, with a calm, open stretch of water in the middle for the level buttons. */
export function mapArt(): string {
  const W = 1200;
  const HZ = 230;
  let s = defs(harbourDefs());
  s += harbourSky(HZ, { w: W, time: 'day' });
  s += sun(1110, 70, 38, 'joy');
  s += softCloud(160, 60, 0.9) + softCloud(560, 46, 0.7, '#FFFFFF', 0.85) + softCloud(850, 90, 0.6, '#FFFFFF', 0.8);
  s += gulls(640, 120, 3, { s: 1.0, seed: 6, spread: 1.4 });
  s += headland(-10, 200, HZ, { time: 'day', height: 40, seed: 2 });
  s += skyline(560, 1010, HZ, { time: 'day', seed: 4, maxH: 90, tower: 740, towerH: 150 });
  s += headland(1000, 1210, HZ, { time: 'day', height: 34, seed: 7 });
  s += harbourWater(HZ, { w: W, h: 800, time: 'day', seed: 3, wavelets: 16 });
  s += harbourBridge(330, HZ + 2, 0.62, { time: 'day', train: 4, trainColor: '#FFE08A', approach: 130 });
  s += sailHouse(970, 262, 0.5, { time: 'day' });

  /* boats around the edges */
  s += ferry(1040, 400, 0.62, { wake: true, flip: true });
  s += yacht(90, 330, 0.5, { sail: '#FFB8D6', jib: '#FFB8D6', hull: '#FFFFFF' });
  s += yacht(1130, 560, 0.42, { spinnaker: '#FFE38A', hull: '#9FD3FF', flip: true });
  s += waterTaxi(170, 470, 0.5, { color: '#FFE08A', roof: '#FF8FB1' });

  /* Splash on the left, a fish leaping on the right */
  s += ellipse(96, 600, 54, 8, '#FFFFFF', { opacity: 0.5 }) + splashDrops(96, 602, 0.7);
  s += splash(88, 542, { s: 0.5, pose: 'jump', mood: 'joy' });
  s += coralFish(1150, 470, { s: 0.42, mood: 'joy', color: '#FFE38A', stripe: '#FFFFFF', flip: true });

  /* the beach along the bottom */
  s += beachSand(
    [
      [-10, 712],
      [240, 700],
      [600, 716],
      [960, 702],
      [1210, 714],
    ],
    { w: W, h: 800 },
  );
  s += gumTree(56, 760, 190, { time: 'day' });
  s += perchBranch(40, 640, 120, 628, {});
  s += kookaburra(92, 630, 0.6, { laugh: true });
  s += hopper(180, 782, { s: 0.6, pose: 'wave', mood: 'joy', hat: '#FFE08A', hatBand: '#FF8FB1', bandana: '#9FD3FF' });
  s += sandcastle(300, 770, 0.44, { towers: 3, flag: '#FF8FB1' });
  s += pelicanRow(470, 770, { count: 3, s: 0.56, seed: 2, mixed: true });
  s += starfish(700, 772, 12, '#FF9DB4', { rot: -6 });
  s += shelby(800, 784, { s: 0.48, pose: 'wave', mood: 'joy', scarf: '#FFB8D6' });
  s += beachUmbrella(930, 760, 0.62, { a: '#FFE38A', b: '#FFFFFF', panels: 6, tilt: -6 });
  s += pinch(1020, 776, { s: 0.42, pose: 'wave', mood: 'joy' });
  s += jacaranda(1140, 770, 170, { time: 'day', flip: true });

  s += sparkle(600, 420, 7) + sparkle(420, 560, 6) + sparkle(820, 520, 6) + sparkle(260, 300, 6, '#FFF3C8');
  return s;
}

/* ------------------------------------------------------------------ medal (200 × 200) */

function badgeArt(): string {
  const rib = (side: 1 | -1, col: string) =>
    path(`M${100 + side * 12} 140L${100 + side * 44} 192L${100 + side * 30} 186L${100 + side * 22} 198L${100 + side * 2} 148Z`, col, stroke(darken(col, 0.3), 3.5));
  const ring = range(18).map((i) => polar(100, 92, 74, i * 20));
  const scallops = ring.map(([x, y]) => circle(x, y, 12, P.gold, stroke(P.goldDeep, 4))).join('');
  const fill = ring.map(([x, y]) => circle(x, y, 10, P.gold)).join('');
  return (
    defs(
      harbourDefs(),
      linear('syBadgeFace', [
        [0, '#CDEBFF'],
        [0.6, '#FFE3EC'],
        [1, '#FFD7C2'],
      ]),
    ) +
    rib(-1, '#FF8FB1') +
    rib(1, '#7FC7E8') +
    scallops +
    circle(100, 92, 72, P.gold) +
    fill +
    circle(100, 92, 64, '#FFE89A', stroke(P.goldDeep, 4)) +
    circle(100, 92, 55, url('syBadgeFace'), stroke('#7FB6D8', 3.5)) +
    path('M46 108Q100 102 154 108Q150 136 100 146Q50 136 46 108Z', '#9FDCEB') +
    harbourBridge(80, 108, 0.14, { time: 'day', approach: 14, pylons: 'both' }) +
    sailHouse(132, 112, 0.13, { time: 'day', point: false }) +
    hopper(100, 146, { s: 0.36, pose: 'wave', mood: 'joy', hat: '#FFE08A', hatBand: '#FF8FB1', shadow: false }) +
    sparkle(36, 40, 8, '#FFF3C8') +
    sparkle(170, 128, 7) +
    sparkle(28, 122, 6) +
    ellipse(70, 52, 14, 7, '#FFFFFF', { opacity: 0.55, transform: 'rotate(-30 70 52)' })
  );
}

export const badge: Sticker = { id: 'badge-sy', name: 'Sydney Harbour Medal', draw: badgeArt };
