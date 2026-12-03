/**
 * Level 3 — Cherry Blossom Picnic.
 * Two great cherry trees are in full bloom and petals drift down like pink snow. Under a string
 * of paper lanterns the friends have spread a gingham blanket: a teapot and cups, a peach
 * basket and a plate of mooncakes. Dumpling nibbles a mooncake, Ren sips his tea, Kumo keeps
 * cool with a paper fan, Suki shelters under her parasol, and a mama duck parades her ducklings past.
 * Practises counting, colours, patterns, sizes, shapes and left & right.
 */
import type { Level, Point } from '../../core/types.ts';
import { circle, darken, defs, ellipse, n, path, polar, range, shine, sparkle, stroke } from '../../art/kit.ts';
import { butterflies, dumpling, ducklingLine, ducklingPoints, kumo, ren, sparrow, suki } from './characters.ts';
import {
  V,
  blossom,
  blossomTree,
  fallingPetals,
  flowerBush,
  grassTuft,
  handFan,
  lanternString,
  lanternStringPoints,
  meadow,
  mistyMountains,
  mooncake,
  parasol,
  peachBasket,
  place,
  swirlCloud,
  teaTerraces,
  teacup,
  teapot,
  valleyDefs,
  valleySky,
} from './props.ts';
import type { LanternOpts } from './props.ts';

/* ------------------------------------------------------------------ layout */

const GROUND = 304;

/** The picnic blanket (a trapezoid in perspective): back-left, back-right, front-right, front-left. */
const BLK: [Point, Point, Point, Point] = [
  [288, 424],
  [550, 424],
  [606, 542],
  [224, 542],
];

/** The lantern string between the two trees; the second lantern breaks the pattern. */
const STRING: [number, number, number, number, number] = [188, 176, 614, 170, 26];
const LAN_S = 0.74;
const lanterns = (broken: boolean): LanternOpts[] =>
  [V.red, broken ? V.lanterns[4] : V.lanterns[2], V.red, V.lanterns[2], V.red].map((color, i) => ({ color, shape: i % 2 ? 'oval' : 'round', pattern: i % 2 ? 'stripes' : 'flower' }));

/** The duck family parading along the front (mama's ground point, scale). */
const DUCKS: [number, number, number] = [382, 579, 0.92];
const DUCK_GAP = 48;
const duckPts = (count: number): Point[] => ducklingPoints(DUCKS[0], DUCKS[1], count, { s: DUCKS[2], gap: DUCK_GAP, mama: true }).map(([x, y]) => [x, y - 18] as Point);

const REN: [number, number, number] = [198, 470, 0.74];
const BASKET: [number, number] = [276, 446];
const TEAPOT: [number, number, number] = [398, 482, 0.9];
const KUMO: [number, number, number] = [444, 404, 0.6];
const DUMP: [number, number, number] = [506, 538, 0.94];
const SUKI: [number, number, number] = [668, 552, 0.8];
const BIRD: [number, number, number] = [688, 186, 1];

/* ------------------------------------------------------------------ local helpers */

const lerp = (a: number, b: number, t: number): number => a + (b - a) * t;

/** The gingham picnic blanket: crossing translucent bands make the checks, with a scalloped hem. */
function blanket(color: string): string {
  const [tl, tr, br, bl] = BLK;
  const ln = darken(color, 0.34);
  const at = (u: number, v: number): Point => {
    const top: Point = [lerp(tl[0], tr[0], u), tl[1]];
    const bot: Point = [lerp(bl[0], br[0], u), bl[1]];
    return [lerp(top[0], bot[0], v), lerp(top[1], bot[1], v)];
  };
  const quad = (u0: number, u1: number, v0: number, v1: number): string => {
    const p = [at(u0, v0), at(u1, v0), at(u1, v1), at(u0, v1)];
    return `M${p.map(([x, y]) => `${n(x)} ${n(y)}`).join('L')}Z`;
  };
  const C = 9;
  const R = 6;
  const rowV = (j: number): number => (j / R) ** 1.15;
  let cols = '';
  let rows = '';
  for (let i = 0; i < C; i += 2) cols += quad(i / C, (i + 1) / C, 0, 1);
  for (let j = 0; j < R; j += 2) rows += quad(0, 1, rowV(j), rowV(j + 1));
  const outline = `M${tl[0]} ${tl[1]}L${tr[0]} ${tr[1]}L${br[0]} ${br[1]}L${bl[0]} ${bl[1]}Z`;
  let s = path(`M${tl[0] + 6} ${tl[1] + 8}L${tr[0] + 8} ${tr[1] + 8}L${br[0] + 6} ${br[1] + 10}L${bl[0] + 10} ${bl[1] + 10}Z`, '#6F64B0', { opacity: 0.14 });
  s += path(outline, '#FFF6F8');
  s += path(cols, color, { opacity: 0.38 }) + path(rows, color, { opacity: 0.38 });
  // front hem: little scallops along the front edge
  let hem = `M${bl[0]} ${bl[1]}`;
  const k = 16;
  for (let i = 1; i <= k; i++) {
    const x = lerp(bl[0], br[0], i / k);
    const mx = lerp(bl[0], br[0], (i - 0.5) / k);
    hem += `Q${n(mx)} ${bl[1] + 12} ${n(x)} ${bl[1]}`;
  }
  s += path(`${hem}Z`, color, stroke(ln, 2.6));
  s += path(outline, 'none', stroke(ln, 3));
  s += path(`M${tl[0] + 10} ${tl[1] + 6}L${lerp(tl[0], tr[0], 0.4)} ${tl[1] + 6}`, 'none', { ...stroke('#FFFFFF', 3), opacity: 0.6 });
  return s;
}

/** A round paper fan on a stick, handle end at (x, y), rising upward. ≈ 60 wide × 90 tall at s = 1. */
function roundFan(x: number, y: number, s: number, color: string, rot = 0): string {
  const ln = darken(color, 0.36);
  const cy = -58;
  const r = 30;
  let a = path('M0 0V-30', 'none', stroke(V.woodLine, 7)) + path('M0 0V-30', 'none', stroke(V.wood, 3.6));
  a += circle(0, cy, r, color, stroke(ln, 3));
  a += path(
    range(8)
      .map((i) => {
        const [ex, ey] = polar(0, cy, r - 3, 90 + (i - 3.5) * 22);
        return `M0 ${cy + r - 2}L${n(ex)} ${n(ey)}`;
      })
      .join(''),
    'none',
    { ...stroke(ln, 1.4), opacity: 0.35 },
  );
  a += blossom(-6, cy - 4, 11, '#FFFFFF', { rot: 12 }) + blossom(12, cy + 10, 7, '#FFFFFF', { rot: 30 });
  a += circle(0, cy, r, 'none', stroke(ln, 3)) + shine(-12, cy - 14, 8, 4, -30, 0.6);
  return place(a, x, y, s, false, rot);
}

/** A little plate of mooncakes (decoration). */
function mooncakePlate(x: number, y: number): string {
  let a = ellipse(x, y + 2, 40, 11, '#6F64B0', { opacity: 0.14 });
  a += ellipse(x, y, 38, 11, '#FFFFFF', stroke('#B9AFD6', 2.6)) + ellipse(x, y - 1, 28, 7, '#EEF6FF');
  a += path(`M${x - 30} ${y - 3}Q${x} ${y + 7} ${x + 30} ${y - 3}`, 'none', { ...stroke('#8EC8FF', 2.4), opacity: 0.7 });
  a += mooncake(x - 14, y - 1, 13) + mooncake(x + 14, y - 1, 13, { pattern: 'petals' }) + mooncake(x, y + 5, 13, { pattern: 'swirl' });
  return a;
}

/* ------------------------------------------------------------------ level */

const changedLantern = (): Point => lanternStringPoints(STRING[0], STRING[1], STRING[2], STRING[3], STRING[4], lanterns(false), { s: LAN_S })[1];

export const level3: Level = {
  id: 'lv-3',
  title: 'Cherry Blossom Picnic',
  findCount: 4,
  bigCount: 6,
  differences: [
    {
      id: 'ducklings',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 116, y: 522, w: 214, h: 63 },
      label: '3 ducklings and 4 ducklings',
      say: 'Three fluffy ducklings… and four!',
      count: { a: duckPts(3), b: duckPts(4) },
    },
    {
      id: 'parasol',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'rect', x: 570, y: 374, w: 156, h: 80 },
      label: 'Pink or blue parasol?',
      say: "Suki's paper parasol is pink… and blue!",
    },
    {
      id: 'bird',
      kind: 'add',
      theme: 'nature',
      hit: { type: 'circle', cx: BIRD[0], cy: BIRD[1] - 20, r: 40 },
      label: 'Bird or no bird?',
      say: 'A little sparrow has come to the picnic!',
    },
    {
      id: 'basket',
      kind: 'size',
      theme: 'size',
      hit: { type: 'rect', x: 228, y: 352, w: 96, h: 104 },
      label: 'Big basket or little basket?',
      say: 'A big peach basket… and a little one!',
    },
    {
      id: 'teapot',
      kind: 'direction',
      theme: 'left-right',
      hit: { type: 'rect', x: 336, y: 396, w: 128, h: 94 },
      label: 'Spout left or spout right?',
      say: 'The teapot spout points this way… and that way!',
    },
    {
      id: 'lantern',
      kind: 'pattern',
      theme: 'patterns',
      hit: { type: 'rect', x: changedLantern()[0] - 32, y: changedLantern()[1] - 42, w: 64, h: 86 },
      label: 'Yellow or blue lantern?',
      say: 'Red, yellow, red, yellow… oh, a blue one broke the pattern!',
    },
    // replay extra
    {
      id: 'fan',
      kind: 'shape',
      theme: 'shapes',
      hit: { type: 'rect', x: 428, y: 290, w: 84, h: 92 },
      label: 'Round fan or folding fan?',
      say: 'Kumo has a round fan… and a folding fan!',
    },
  ],
  draw(c) {
    let s = defs(valleyDefs());

    /* sky, far peaks and the tea hills */
    s += valleySky();
    s += swirlCloud(400, 70, 0.6) + swirlCloud(250, 120, 0.4, { flip: true, opacity: 0.9 }) + swirlCloud(560, 120, 0.42, { opacity: 0.9 });
    s += mistyMountains(GROUND, { seed: 14, height: 0.8 });
    s += teaTerraces(586, GROUND + 6, 190, { rows: 2 }) + teaTerraces(250, GROUND + 6, 170, { rows: 2 });
    s += meadow(GROUND, { seed: 21, wave: 8, flowers: 22 });

    /* the two blossom trees and the lantern string between them */
    s += blossomTree(92, 446, 1.22, { flowers: 12, falling: 0 });
    s += blossomTree(726, 438, 1.1, { flowers: 11, falling: 0, flip: true, blossom: '#FFD0E0' });
    s += lanternString(STRING[0], STRING[1], STRING[2], STRING[3], STRING[4], lanterns(c.on('lantern')), { s: LAN_S });
    if (c.on('bird')) s += sparrow(BIRD[0], BIRD[1], BIRD[2], { color: '#E6BC98', mood: 'joy' });

    /* the blanket and the picnic */
    s += blanket('#FF9EC4');
    // Kumo stands behind the blanket with a paper fan
    const [kx, ky, ks] = KUMO;
    const fan = c.on('fan') ? handFan(58, -100, 0.74, { color: '#8EC8FF', pattern: 'blossom', rot: 24 }) : roundFan(56, -96, 0.9, '#8EC8FF', 24);
    s += kumo(kx, ky, { s: ks, pose: 'hold', mood: 'calm', holding: fan, shadow: false });
    // Ren with his teacup, and the peach basket
    const [rx, ry, rs] = REN;
    s += ren(rx, ry, { s: rs, pose: 'hold', mood: 'happy', holding: teacup(0, -40, 1.05, { color: '#FFE38A', steam: true }), flower: '#FFFFFF' });
    s += peachBasket(BASKET[0], BASKET[1], c.pick('basket', 0.86, 0.6), { count: 4 });
    // the tea things
    s += teacup(548, 470, 0.74, { color: '#FFFFFF', tea: '#C8E6A0' });
    s += teapot(TEAPOT[0], TEAPOT[1], TEAPOT[2], { color: '#9FD3C0', pattern: 'blossom', steam: true, flip: c.on('teapot') });
    s += mooncakePlate(318, 508);
    // Dumpling with his mooncake
    const [dx, dy, ds] = DUMP;
    s += dumpling(dx, dy, { s: ds, pose: 'sit', mood: 'joy', holding: mooncake(0, -36, 17, { pattern: 'flower' }), flower: '#FFC4D8' });
    s += teacup(578, 510, 0.72, { color: '#FFC4D8' });

    /* Suki under her parasol (held behind her) */
    const [sx, sy, ss] = SUKI;
    s += parasol(sx - 2, sy - 44 * ss, 0.95, { color: c.pick('parasol', '#FF9EC4', '#8EC8FF'), pattern: 'petals', rot: -12 });
    s += suki(sx, sy, { s: ss, pose: 'hold', mood: 'happy', scarf: '#FFE38A' });

    /* the duck family parading past */
    s += ducklingLine(DUCKS[0], DUCKS[1], { count: c.pick('ducklings', 3, 4), s: DUCKS[2], gap: DUCK_GAP, mama: true });

    /* front flowers, petals and butterflies */
    s += flowerBush(34, 604, 0.64, { flowers: 5, flower: '#FFE38A' }) + flowerBush(770, 606, 0.66, { flowers: 6, flower: '#FF9EC4', flip: true });
    s += grassTuft(470, 598, 0.9) + grassTuft(600, 594, 0.9) + grassTuft(720, 590, 0.8);
    s += fallingPetals(11, 22, { x: 20, y: 200, w: 760, h: 330 });
    s += butterflies(5, 2, { x: 560, y: 250, w: 90, h: 60 }, { s: 0.55 });
    s += sparkle(260, 320, 6) + sparkle(560, 330, 6) + sparkle(150, 500, 5);
    return s;
  },
  sticker: {
    id: 'st-lv-3',
    name: 'Picnic Parasol Suki',
    draw: () => {
      let a = defs(valleyDefs());
      a += circle(100, 106, 84, '#FFE6EF');
      a += fallingPetals(4, 8, { x: 20, y: 30, w: 160, h: 140 });
      a += parasol(96, 150, 0.9, { color: '#FF9EC4', pattern: 'petals', rot: -12 });
      a += suki(100, 186, { s: 0.86, pose: 'hold', mood: 'joy', scarf: '#FFE38A' });
      return a;
    },
  },
};
