/**
 * Level 1 — Gondolas at Sunrise.
 * Early morning, looking straight down a quiet canal: tall pastel houses with shutters and flower
 * boxes line both sides, a stepped brick footbridge crosses the middle with the domed skyline and
 * the rising sun beyond, and a washing line hangs across between the top windows. Gilda rows her
 * gondola towards us with Waddles on the cushion, Flora and Biscotti cross the bridge with the
 * morning flowers and buns, gondolas sleep under their covers and striped poles stand in the water.
 */
import type { Level, Point } from '../../core/types.ts';
import { circle, defs, ellipse, path, stroke } from '../../art/kit.ts';
import { biscotti, flora, waddles } from '../castle-town/characters.ts';
import { gilda, gull } from './characters.ts';
import {
  VE,
  cloud,
  glitter,
  gondola,
  mistBand,
  mooringPole,
  morningSun,
  palazzo,
  palazzoWindows,
  ponte,
  ponteDeckY,
  quay,
  ripples,
  sagPath,
  sagPoint,
  skyline,
  sparkle,
  veniceDefs,
  veniceSky,
  washItem,
  water,
} from './props.ts';
import type { PalazzoOpts, WashItem } from './props.ts';

/* ------------------------------------------------------------------ layout */

const WATER_TOP = 304;
/** The footbridge across the middle: centre at the water line, scale. */
const BRIDGE: [number, number, number] = [400, 420, 1.08];
const QUAY_TOP = 394;

/** The houses, nearest last on each side: [x, base, scale, options]. */
type House = [number, number, number, PalazzoOpts];
const FAR: House[] = [
  [282, 318, 0.42, { floors: 4, wall: VE.walls[4], shape: 'round', simple: true, chimneys: 1, ground: 'door' }],
  [518, 318, 0.42, { floors: 4, wall: VE.walls[1], shape: 'ogee', simple: true, chimneys: 2, ground: 'door', flip: true }],
];
const MID: House[] = [
  [168, QUAY_TOP, 0.7, { floors: 5, wall: VE.walls[1], shutters: VE.shutters[0], boxes: [VE.carnival[0], '#FFFFFF'], ground: 'door', chimneys: 2, roof: 'altana' }],
  [632, QUAY_TOP, 0.7, { floors: 5, wall: VE.walls[3], shutters: VE.shutters[2], boxes: [VE.carnival[1], VE.carnival[0]], ground: 'door', chimneys: 2, shape: 'round', flip: true }],
];
const NEAR_L: House = [38, 548, 0.96, { floors: 5, wall: VE.walls[2], shutters: VE.shutters[3], boxes: [VE.carnival[1], '#FFFFFF'], balcony: true, chimneys: 2, patch: true }];
const NEAR_R: House = [764, 548, 0.96, { floors: 5, wall: VE.walls[5], shutters: VE.shutters[0], boxes: [VE.carnival[0], VE.carnival[3]], chimneys: 2, flip: true, windows: 3 }];
/** The right house's window whose shutters close in the changed picture: [floor, index] and its centre. */
const SHUT: [number, number] = [4, 2];
const shutAt: Point = palazzoWindows(NEAR_R[0], NEAR_R[1], NEAR_R[2], NEAR_R[3])[(SHUT[0] - 1) * 3 + SHUT[1]];

/** Gilda's gondola (centre, at the water line) and the sleeping gondola under its cover (left). */
const BOAT: [number, number, number] = [446, 560, 0.95];
const MOORED: [number, number, number] = [128, 578, 0.58];

/** Mooring poles: the left cluster (stripes change) and the right pair (the gull lands on the taller). */
const POLES_L: Array<[number, number, number]> = [
  [238, 482, 0.86],
  [262, 474, 0.78],
  [286, 480, 0.72],
];
const POLES_R: Array<[number, number, number]> = [
  [640, 500, 0.8],
  [674, 492, 0.7],
];
const POLE_H = 150;
const GULL_POLE = POLES_R[0];
const gullAt: Point = [GULL_POLE[0], GULL_POLE[1] - (POLE_H + 20) * GULL_POLE[2]];

/** The washing line between the two middle houses' top windows. */
const LINE = { x0: 236, y0: 158, x1: 564, y1: 154, sag: 30, k: 1.06 };
const WASH: WashItem[] = [
  { kind: 'shirt', color: '#FFFFFF', accent: '#7FB8F0' },
  { kind: 'towel', color: '#FFC9DA', accent: '#FF7F9E' },
  { kind: 'shorts', color: '#FFE08A', accent: '#FF9F7A' },
  { kind: 'sock', color: '#B8E8CF', accent: '#FFFFFF' },
  { kind: 'dress', color: '#6FB2F2', accent: '#FFFFFF' },
];
const washAt = (i: number): Point => sagPoint(LINE.x0, LINE.y0, LINE.x1, LINE.y1, LINE.sag, (i + 0.5) / WASH.length);
const washPts = (count: number): Point[] => WASH.slice(0, count).map((_, i) => {
  const [x, y] = washAt(i);
  return [x, y + 16 * LINE.k] as Point;
});

/** Flora and Biscotti on the bridge (scene x offsets from the bridge centre); Biscotti stands at the top or on a low step. */
const FLORA_DX = -78;
const BISCOTTI_DX: [number, number] = [26, 116];
const deckY = (dx: number): number => ponteDeckY(BRIDGE[1], BRIDGE[2], dx);

/** The two gulls bobbing on the water (bottom right). */
const SWIMMERS: Array<[number, number, number]> = [
  [652, 542, 0.74],
  [714, 558, 0.66],
];

/* ------------------------------------------------------------------ helpers */

function house([x, base, s, o]: House, extra: PalazzoOpts = {}): string {
  return palazzo(x, base, s, { ...o, ...extra, mode: 'morning' });
}

function poles(list: Array<[number, number, number]>, o: Parameters<typeof mooringPole>[3]): string {
  return list.map(([x, wl, s]) => mooringPole(x, wl, s, { h: POLE_H, ...o })).join('');
}

/* ------------------------------------------------------------------ level */

export const level1: Level = {
  id: 've-1',
  title: 'Gondolas at Sunrise',
  findCount: 3,
  bigCount: 6,
  differences: [
    {
      id: 'cover',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'ellipse', cx: MOORED[0] + 2, cy: MOORED[1] - 24, rx: 86, ry: 32 },
      label: 'Blue cover or pink cover?',
      say: 'The sleepy gondola has a blue blanket… and a pink one!',
    },
    {
      id: 'gull',
      kind: 'add',
      theme: 'nature',
      hit: { type: 'circle', cx: gullAt[0] - 4, cy: gullAt[1] - 16, r: 38 },
      label: 'Gull on the pole?',
      say: 'A little seagull lands on the pole to say good morning!',
    },
    {
      id: 'washing',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 252, y: 152, w: 298, h: 70 },
      label: '4 clothes and 5 clothes',
      say: 'Four clothes on the line… and five!',
      count: { a: washPts(4), b: washPts(5) },
    },
    {
      id: 'swimmers',
      kind: 'direction',
      theme: 'left-right',
      hit: { type: 'rect', x: 618, y: 504, w: 128, h: 72 },
      label: 'Gulls swim left or right?',
      say: 'The gulls paddle this way… and that way!',
    },
    {
      id: 'biscotti',
      kind: 'position',
      theme: 'position',
      hit: { type: 'rect', x: BRIDGE[0] + BISCOTTI_DX[0] - 44, y: deckY(BISCOTTI_DX[0]) - 104, w: BISCOTTI_DX[1] - BISCOTTI_DX[0] + 88, h: deckY(BISCOTTI_DX[1]) - deckY(BISCOTTI_DX[0]) + 108 },
      label: 'Top of the bridge or low step?',
      say: 'Biscotti stands right at the top… and down on a low step!',
    },
    {
      id: 'shutters',
      kind: 'shape',
      theme: 'memory',
      hit: { type: 'rect', x: shutAt[0] - 38, y: shutAt[1] - 34, w: 76, h: 70 },
      label: 'Window open or closed?',
      say: 'The shutters are open… and closed tight!',
    },
    {
      id: 'stripes',
      kind: 'pattern',
      theme: 'patterns',
      hit: { type: 'rect', x: 222, y: 326, w: 80, h: 160 },
      label: 'Twisty stripes or rings?',
      say: 'The poles have twisty stripes… and round rings!',
    },
  ],
  draw(c) {
    let s = defs(veniceDefs());
    s += veniceSky('morning');
    s += morningSun(410, 236, 24);
    s += cloud(318, 112, 0.42, { fill: '#FFF4F6', opacity: 0.9 }) + cloud(496, 92, 0.34, { fill: '#FFF4F6', opacity: 0.85 });
    s += path('M356 70q6 -6 12 0q6 -6 12 0M388 52q5 -5 10 0q5 -5 10 0M436 74q4 -4 8 0q4 -4 8 0', 'none', { ...stroke('#A08CC8', 2.4), opacity: 0.6 });

    /* the far end of the canal: skyline, far houses and misty water */
    s += skyline(306, { x: 220, w: 360, mode: 'morning', height: 28, seed: 3 });
    s += water(WATER_TOP, 600, { mode: 'morning', seed: 11, ripples: 18 });
    s += mistBand(250, 318, 300, 14, 0.5);
    for (const h of FAR) s += house(h);

    /* the bridge with its quays, Flora and Biscotti on the steps */
    s += quay(-10, BRIDGE[0] - 160, QUAY_TOP - 2, QUAY_TOP + 4, BRIDGE[1], { mode: 'morning', paving: false });
    s += quay(BRIDGE[0] + 160, 810, QUAY_TOP - 2, QUAY_TOP + 4, BRIDGE[1], { mode: 'morning', paving: false });
    for (const h of MID) s += house(h);
    s += glitter(410, 300, 410, { w: 70, color: '#FFF3C4', seed: 5, opacity: 0.7 });
    const [bx, by, bs] = BRIDGE;
    s += ponte(bx, by, bs, { part: 'back', mode: 'morning' });
    s += flora(bx + FLORA_DX, deckY(FLORA_DX), { s: 0.58, mood: 'happy', carry: 'basket', flowers: [VE.carnival[0], '#FFFFFF', VE.carnival[1]], shadow: false, look: 0.5 });
    const bdx = c.pick('biscotti', BISCOTTI_DX[0], BISCOTTI_DX[1]);
    s += biscotti(bx + bdx, deckY(bdx), { s: 0.55, mood: 'joy', carry: 'tray', shadow: false, flip: true });
    s += ponte(bx, by, bs, { part: 'front', mode: 'morning', flowers: [VE.carnival[0], VE.carnival[1]] });

    /* the washing line between the top windows */
    s += path(sagPath(LINE.x0, LINE.y0, LINE.x1, LINE.y1, LINE.sag), 'none', stroke('#8E7BC9', 2));
    const shown = c.on('washing') ? 5 : 4;
    for (let i = 0; i < shown; i++) {
      const [x, y] = washAt(i);
      s += washItem(x, y - 1, WASH[i], LINE.k);
    }

    /* the poles in the water */
    s += poles(POLES_L, { b: VE.shutters[1], top: 'ball', stripes: c.on('stripes') ? 'rings' : 'spiral' });
    s += poles(POLES_R, { b: VE.shutters[2], top: 'cone' });
    if (c.on('gull')) s += gull(gullAt[0], gullAt[1], 1, { flip: true, mood: 'happy' });

    /* the near houses */
    s += house(NEAR_L);
    const closed: Array<[number, number]> = c.on('shutters') ? [SHUT] : [];
    s += house(NEAR_R, { closed });

    /* the sleeping gondola under its cover */
    s += gondola(MOORED[0], MOORED[1], MOORED[2], { cover: c.pick('cover', '#7FB8F0', '#FF8FB0'), ferro: true });
    s += ripples(MOORED[0] + 30, MOORED[1] + 10, 60, { opacity: 0.5 });

    /* Gilda rows her gondola with Waddles on the cushion */
    const [gx, gy, gs] = BOAT;
    const passenger = waddles(0, 0, { s: 0.5, pose: 'wave', mood: 'joy', shadow: false, shield: false, cape: VE.carnival[2] });
    const rower = gilda(0, 0, { s: 0.62, pose: 'row', mood: 'happy', shadow: false, scarf: '#FF9F7A' });
    s += gondola(gx, gy, gs, { cushion: '#E86F7E', flowers: [VE.carnival[0], '#FFFFFF', VE.carnival[1]], passenger, rower });
    s += ripples(gx - 110, gy + 22, 70, { opacity: 0.55 });

    /* two gulls bobbing on the water */
    for (const [x, y, k] of SWIMMERS) s += gull(x, y, k, { pose: 'swim', flip: !c.on('swimmers'), mood: 'happy' });

    s += sparkle(560, 384, 6, '#FFF6D0') + sparkle(352, 380, 5, '#FFF6D0') + sparkle(470, 300, 5, '#FFFFFF');
    return s;
  },
  sticker: {
    id: 'st-ve-1',
    name: 'Gilda’s Gondola',
    draw: () =>
      defs(veniceDefs()) +
      circle(100, 100, 84, '#FFE9DE', { opacity: 0.9 }) +
      ellipse(100, 152, 92, 22, '#A3E2D8', { opacity: 0.95 }) +
      gondola(104, 150, 0.56, { cushion: '#E86F7E', rower: gilda(0, 0, { s: 0.7, pose: 'row', mood: 'joy', shadow: false, scarf: '#FF9F7A' }) }) +
      sparkle(166, 46, 8, '#FFD66B') +
      sparkle(36, 70, 6, '#FFD66B'),
  },
};
