/**
 * Level 2 — Koi Pond Bridge.
 * A sunny afternoon in the water garden. The red arched bridge curves over the koi pond, with
 * paper lanterns perched on its posts. Dumpling flies a kite from the very top of the arch
 * while Ren waves and Kumo watches the water. Below them the koi swim round and round between
 * the lily pads, a paper boat drifts by, and Goldie pops up to say hello.
 * Practises colours, counting koi, left & right, shapes and feelings.
 */
import type { Level, Point } from '../../core/types.ts';
import { darken, defs, ellipse, heart, lighten, path, sparkle, stroke } from '../../art/kit.ts';
import { butterflies, dumpling, goldie, koiGroup, koiPoints, kumo, ren, sparrows } from './characters.ts';
import {
  V,
  archBridge,
  bridgeDeckPoint,
  cloudPine,
  flowerBush,
  gardenRock,
  grassTuft,
  house,
  kite,
  koiPond,
  lilyPad,
  meadow,
  mistyMountains,
  moonGate,
  paperLantern,
  place,
  reeds,
  ripples,
  steppingStones,
  swirlCloud,
  valleyDefs,
  valleySky,
} from './props.ts';

/* ------------------------------------------------------------------ layout */

const GROUND = 270;
/** The pond (centre, radii) and the bridge across it (middle of the feet, scale). */
const POND: [number, number, number, number] = [400, 474, 252, 104];
const BRIDGE: [number, number, number] = [400, 450, 1.3];
const POSTS = 7;

/** Deck points where the friends stand. */
const deck = (t: number): Point => bridgeDeckPoint(BRIDGE[0], BRIDGE[1], BRIDGE[2], t);

/** Post `i` of the bridge: top-of-cap point (matches archBridge()'s railing posts). */
function postTop(i: number): Point {
  const t = 0.02 + (0.96 * i) / (POSTS - 1);
  const u = 1 - t;
  const px = u * u * u * -170 + 3 * u * u * t * -110 + 3 * u * t * t * 110 + t * t * t * 170;
  const py = 3 * u * u * t * -84 + 3 * u * t * t * -84;
  const end = i === 0 || i === POSTS - 1;
  const [bx, base, s] = BRIDGE;
  return [bx + px * s, base + (py - (end ? 54 : 47)) * s];
}
/** Lanterns sitting on the posts: post index and colour; the left one changes colour. */
const POST_LANTERNS: Array<[number, string]> = [
  [0, V.red],
  [1, V.lanterns[2]],
  [5, V.lanterns[2]],
  [6, V.red],
];
const LANTERN_S = 0.78;

/** The koi swimming round in front of the bridge. */
const KOI: [number, number] = [272, 510];
const KOI_R = 58;
const KOI_RY = 26;

const GOLDIE: [number, number, number] = [470, 534, 0.9];
const BOAT: [number, number, number] = [602, 508, 0.86];
const KITE: [number, number, number] = [626, 112, 0.6];

/* ------------------------------------------------------------------ local helpers */

/** Origami paper boat floating on the water line at (x, y). ≈ 90 wide × 56 tall at s = 1. */
function paperBoat(x: number, y: number, s: number, color: string): string {
  const ln = darken(color, 0.36);
  const light = lighten(color, 0.45);
  let a = ellipse(0, 4, 52, 8, '#FFFFFF', { opacity: 0.55 });
  a += path('M-46 -12L46 -12L30 8L-30 8Z', color, stroke(ln, 3));
  a += path('M-46 -12L-18 -12L-30 8Z', light, stroke(ln, 2.4)) + path('M46 -12L18 -12L30 8Z', darken(color, 0.08), stroke(ln, 2.4));
  a += path('M-18 -12L0 -48L18 -12Z', light, stroke(ln, 3)) + path('M0 -48L18 -12L6 -12Z', color, stroke(ln, 2.2));
  a += path('M-12 -16L-2 -38', 'none', { ...stroke('#FFFFFF', 2.6), opacity: 0.7 });
  a += path('M-58 8q8 -6 16 0M42 8q8 -6 16 0', 'none', { ...stroke('#FFFFFF', 2.6), opacity: 0.9 });
  return place(a, x, y, s);
}

/** A paper lantern perched on top of a post cap at (x, y). */
function postLantern(x: number, y: number, color: string): string {
  const s = LANTERN_S;
  // round lantern, no cord: its bottom cap sits on the post cap
  return paperLantern(x, y - 66 * s, s, { color, cord: 0, tassel: false, glow: false, pattern: 'dots', ribs: 3 });
}

/* ------------------------------------------------------------------ level */

export const level2: Level = {
  id: 'lv-2',
  title: 'Koi Pond Bridge',
  findCount: 3,
  bigCount: 6,
  differences: [
    {
      id: 'boat',
      kind: 'add',
      theme: 'memory',
      hit: { type: 'circle', cx: BOAT[0], cy: BOAT[1] - 14, r: 52 },
      label: 'Paper boat or no boat?',
      say: 'A little paper boat sails across the pond!',
    },
    {
      id: 'lantern',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'rect', x: 150, y: 316, w: 64, h: 76 },
      label: 'Red lantern or blue lantern?',
      say: 'The lantern on the bridge post is red… and blue!',
    },
    {
      id: 'koi',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'ellipse', cx: KOI[0], cy: KOI[1], rx: 96, ry: 50 },
      label: '3 koi and 4 koi',
      say: 'Three koi swimming round… and four!',
      count: { a: koiPoints(KOI[0], KOI[1], 3, { radius: KOI_R, ry: KOI_RY }), b: koiPoints(KOI[0], KOI[1], 4, { radius: KOI_R, ry: KOI_RY }) },
    },
    {
      id: 'kumo',
      kind: 'direction',
      theme: 'left-right',
      hit: { type: 'rect', x: 440, y: 246, w: 132, h: 130 },
      label: 'Kumo looks left or right?',
      say: 'Kumo looks this way… and that way!',
    },
    {
      id: 'goldie',
      kind: 'expression',
      theme: 'emotions',
      hit: { type: 'ellipse', cx: GOLDIE[0], cy: GOLDIE[1] - 44, rx: 66, ry: 66 },
      label: 'Smiling or heart eyes?',
      say: 'Goldie is smiling… and she has heart eyes!',
    },
    {
      id: 'kite',
      kind: 'shape',
      theme: 'shapes',
      hit: { type: 'rect', x: 574, y: 64, w: 104, h: 162 },
      label: 'Diamond or butterfly kite?',
      say: 'A diamond kite… and a butterfly kite!',
    },
  ],
  draw(c) {
    let s = defs(valleyDefs());

    /* sky and far valley */
    s += valleySky();
    s += swirlCloud(160, 76, 0.62) + swirlCloud(420, 48, 0.46, { flip: true, opacity: 0.92 }) + swirlCloud(746, 150, 0.44, { opacity: 0.9 });
    s += sparrows(300, 132, { count: 3, fly: true, s: 0.5, seed: 3 });
    s += mistyMountains(GROUND, { seed: 9, height: 0.62 });
    s += meadow(GROUND, { seed: 12, wave: 6, flowers: 18 });

    /* the far garden: a little house, a moon gate and pines */
    s += house(118, 330, 0.44, { roof: '#79C2A8', lanterns: [V.lanterns[0], V.lanterns[2]] });
    s += moonGate(680, 334, 0.42, { flowers: 4 });
    s += cloudPine(44, 456, 0.72, { pads: 4 });
    s += cloudPine(772, 452, 0.66, { pads: 3, flip: true });
    s += steppingStones(
      [
        [700, 372],
        [664, 392],
        [690, 414],
      ],
      0.42,
    );

    /* the pond, its lilies and the bridge */
    const [px, py, prx, pry] = POND;
    s += koiPond(px, py, prx, pry, { lilies: 0, seed: 6 });
    s += ripples(4, 5, { x: 200, y: 390, w: 400, h: 40 });
    s += lilyPad(214, 436, 0.62, { rot: 20 }) + lilyPad(352, 556, 0.8, { flower: '#FFC4D8', rot: 60 }) + lilyPad(570, 556, 0.72, { rot: 10 }) + lilyPad(626, 446, 0.6, { flower: '#FFFFFF', rot: 40 });
    s += reeds(164, 470, 0.72, { count: 5 }) + reeds(646, 470, 0.66, { count: 4, flip: true });
    s += archBridge(BRIDGE[0], BRIDGE[1], BRIDGE[2], { posts: POSTS });
    POST_LANTERNS.forEach(([i, col], k) => {
      const [lx, ly] = postTop(i);
      s += postLantern(lx, ly, k === 0 ? c.pick('lantern', col, V.lanterns[4]) : col);
    });

    /* the friends on the bridge: Ren waving, Dumpling with the kite, Kumo watching */
    const [rx, ry] = deck(0.29);
    s += ren(rx, ry, { s: 0.62, pose: 'wave', mood: 'joy', scarf: '#86DDB0', flip: true });
    const [dx, dy] = deck(0.5);
    const kiteHand: [number, number] = [dx + 68 * 0.66, dy - 116 * 0.66];
    s += kite(KITE[0], KITE[1], KITE[2], { shape: c.pick('kite', 'diamond', 'butterfly'), color: '#FF9EC4', accent: '#FFE38A', bows: 3, line: kiteHand, rot: -8 });
    s += dumpling(dx, dy, { s: 0.66, pose: 'wave', mood: 'joy', bow: '#FF7F9E' });
    const [kx, ky] = deck(0.71);
    s += kumo(kx, ky, { s: 0.56, mood: 'happy', flip: c.on('kumo'), scarf: '#FFAE6B' });

    /* in the water: the koi, Goldie and the paper boat */
    s += koiGroup(KOI[0], KOI[1], { count: c.pick('koi', 3, 4), radius: KOI_R, ry: KOI_RY, s: 0.56 });
    const love = c.on('goldie');
    s += goldie(GOLDIE[0], GOLDIE[1], { pose: 'peek', s: GOLDIE[2], mood: love ? 'love' : 'joy', water: '#B7E9EF' });
    if (love) {
      const [gx, gy] = GOLDIE;
      s += heart(gx - 42, gy - 72, 12, '#FF7F9E', stroke('#C2506E', 2.4)) + heart(gx + 2, gy - 90, 15, '#FF9DB4', stroke('#C2506E', 2.4)) + heart(gx + 44, gy - 70, 12, '#FF7F9E', stroke('#C2506E', 2.4));
    }
    if (c.on('boat')) s += paperBoat(BOAT[0], BOAT[1], BOAT[2], '#FFE38A');

    /* front bank */
    s += flowerBush(70, 604, 0.7, { flowers: 6, flower: '#FF9EC4' }) + flowerBush(736, 606, 0.66, { flowers: 5, flower: '#FFE38A', flip: true });
    s += gardenRock(140, 600, 70, 36, { moss: '#B8E8B4' }) + gardenRock(672, 598, 60, 30, { flip: true });
    s += grassTuft(220, 598, 0.9) + grassTuft(560, 598, 0.9) + grassTuft(420, 600, 0.8);
    s += butterflies(8, 2, { x: 90, y: 360, w: 80, h: 60 }, { s: 0.55 });
    s += sparkle(300, 470, 6) + sparkle(520, 460, 5) + sparkle(390, 520, 5);
    return s;
  },
  sticker: {
    id: 'st-lv-2',
    name: 'Hello Goldie',
    draw: () => {
      let a = defs(valleyDefs());
      a += ellipse(100, 140, 90, 48, '#B7E9EF', stroke(V.waterLine, 4));
      a += goldie(100, 132, { pose: 'peek', s: 1.2, mood: 'love', water: '#B7E9EF' });
      a += lilyPad(40, 160, 0.72, { flower: '#FFC4D8', rot: 20 }) + lilyPad(158, 166, 0.62, { rot: 50 });
      a += heart(56, 42, 10, '#FF7F9E', stroke('#C2506E', 2.4)) + heart(146, 36, 12, '#FF9DB4', stroke('#C2506E', 2.4));
      a += sparkle(30, 90, 8, '#FFF3C8') + sparkle(176, 92, 7, '#FFF3C8');
      return a;
    },
  },
};
