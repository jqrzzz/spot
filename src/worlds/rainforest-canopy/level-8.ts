/**
 * Level 8 — Rope-Bridge Village.
 * High in the canopy three treehouses are joined by swaying rope bridges and rope ladders.
 * It is washing day: blankets flap on the line between the trunks, bunting and lanterns
 * brighten the decks, and parrots wheel overhead. The friends are busy crossing between
 * houses: Luna strolls over one bridge, Snooze dangles under the other, Pepper climbs a
 * ladder, Mango flies past, Zip sips from a heliconia, and Bongo lights the way below.
 * Practises colours, counting (blankets, parrots), left & right, position, patterns and size.
 */
import type { Level, Point } from '../../core/types.ts';
import { defs, n, path, rect, sparkle, stroke } from '../../art/kit.ts';
import { bongo, butterfly, luna, mango, parrot, pepper, snooze, zip } from './characters.ts';
import {
  J,
  blanket,
  bridgePoints,
  bromeliad,
  bunting,
  farCanopy,
  fern,
  forestFloor,
  fruitBasket,
  grassTuft,
  heliconia,
  jungleDefs,
  jungleSky,
  jungleTree,
  lantern,
  mist,
  monstera,
  mountains,
  mushrooms,
  place,
  ropeBridge,
  ropeLadder,
  sagPoint,
  sun,
  treehouse,
} from './props.ts';

/* ------------------------------------------------------------------ layout */

const GROUND = 470;

/** Treehouses: deck centre and scale. */
const HA: [number, number, number] = [118, 300, 0.66];
const HB: [number, number, number] = [400, 256, 0.6];
const HC: [number, number, number] = [686, 316, 0.66];
const deckEdge = (h: [number, number, number], side: -1 | 1): number => h[0] + side * 112 * h[2];

/** Rope bridges between the decks: x0, y0, x1, y1, sag, planks. */
const AB: [number, number, number, number, number, number] = [deckEdge(HA, 1), HA[1] - 2, deckEdge(HB, -1), HB[1] - 2, 14, 8];
const BC: [number, number, number, number, number, number] = [deckEdge(HB, 1), HB[1] - 2, deckEdge(HC, -1), HC[1] - 2, 14, 8];

/** Luna strolls across the left bridge; Snooze dangles under the right one (plank index). */
const LUNA_PLANK = 4;
const LUNA_S = 0.7;
const SNOOZE_PLANK = 3;
const SNOOZE_S = 0.5;

/** The rope ladder down from house C, and where Pepper is on it (feet y): top or bottom. */
const LADDER: [number, number, number] = [636, HC[1] + 6, GROUND + 10 - (HC[1] + 6)];
const PEPPER_Y: [number, number] = [410, 486];
const PEPPER_S = 0.44;

/** The washing line between trunks A and B, and its blanket colours. */
const LINE: [number, number, number, number, number] = [104, 398, 380, 386, 12];
const BLANKETS: Array<[string[], 'stripes' | 'zigzag' | 'diamonds']> = [
  [[J.coral, J.lemon, J.teal], 'stripes'],
  [[J.lilac, J.orchid, J.lemon], 'zigzag'],
  [['#9FD3FF', J.coral, J.lemon], 'diamonds'],
  [[J.teal, J.mango, J.lilac], 'stripes'],
];
const lineTs = (count: number): number[] => Array.from({ length: count }, (_, i) => 0.16 + (0.68 * i) / (count - 1));
const BLANKET_W = 46;
const BLANKET_H = 56;

/** The blanket airing over house C's railing (pattern difference): top centre, size. */
const AIRING: [number, number, number, number] = [738, HC[1] - 26, 62, 88];

/** Mango flying between the houses. */
const MANGO: [number, number, number] = [566, 126, 0.48];

/** Parrots wheeling overhead: [x, y, body, head, wing]; the fourth joins in the changed picture. */
const PARROTS: Array<[number, number, string, string, string]> = [
  [372, 70, '#8FDC8A', J.coral, J.lemon],
  [314, 44, J.coral, J.lemon, '#8FDC8A'],
  [306, 102, '#FFD66B', '#8FDC8A', J.coral],
  [248, 72, '#8FDC8A', J.lemon, J.coral],
];
const PARROT_S = 0.54;

/** Bongo on the forest floor, holding a lantern up high in his right paw. */
const BONGO: [number, number, number] = [462, 590, 0.76];
const LAMP_SIZE: [number, number] = [1.4, 0.74];

/* ------------------------------------------------------------------ local helpers */

/**
 * A woven blanket hanging from its top centre (x, y), w × h: two pink bands and a big pattern
 * field of zigzags or diamonds in the middle.
 */
function airingBlanket(x: number, y: number, w: number, h: number, pattern: 'zigzag' | 'diamonds'): string {
  const ln = '#C9A27A';
  const hw = w / 2;
  const cols = ['#5FB8F0', '#FFB347', '#A98BFF'];
  let a = rect(-hw, 0, w, h, 6, '#FFF4E0', stroke(ln, 3.4));
  a += rect(-hw + 3, 6, w - 6, 8, 2, '#FF7FAE') + rect(-hw + 3, h - 14, w - 6, 8, 2, '#FF7FAE');
  const top = 20;
  const field = h - 40;
  if (pattern === 'zigzag') {
    for (let r = 0; r < 3; r++) {
      const yy = top + ((r + 0.5) * field) / 3;
      let d = `M${n(-hw + 6)} ${n(yy + 5)}`;
      for (let j = 0; j < 4; j++) d += `L${n(-hw + 6 + ((j + 0.5) * (w - 12)) / 4)} ${n(yy - 5)}L${n(-hw + 6 + ((j + 1) * (w - 12)) / 4)} ${n(yy + 5)}`;
      a += path(d, 'none', stroke(cols[r], 5));
    }
  } else {
    for (let r = 0; r < 2; r++)
      for (let j = 0; j < 3; j++) {
        const cx = -hw + ((j + 0.5) * w) / 3;
        const cy = top + ((r + 0.5) * field) / 2;
        const k = Math.min(w / 6 - 1, field / 4 - 1);
        a += path(`M${n(cx)} ${n(cy - k)}L${n(cx + k)} ${n(cy)}L${n(cx)} ${n(cy + k)}L${n(cx - k)} ${n(cy)}Z`, cols[(r + j) % 3]);
      }
  }
  a += rect(-hw, 0, w, h, 6, 'none', stroke(ln, 3.4));
  let f = '';
  for (let i = 0; i < Math.round(w / 9); i++) f += `M${n(-hw + 5 + i * 9)} ${n(h)}v9`;
  a += path(f, 'none', stroke(ln, 2.6));
  return place(a, x, y);
}

/** A clothes peg on a line at (x, y). */
const peg = (x: number, y: number, color: string): string => rect(x - 3, y - 7, 6, 13, 2.5, color, stroke('#B08A5A', 1.8));

/** The washing line with `count` blankets evenly spaced along it. */
function washingLine(count: number): string {
  const [x0, y0, x1, y1, sag] = LINE;
  let s = path(`M${x0} ${y0}Q${n((x0 + x1) / 2)} ${n((y0 + y1) / 2 + sag * 2)} ${x1} ${y1}`, 'none', stroke(J.ropeLine, 3));
  lineTs(count).forEach((t, i) => {
    const [bx, by] = sagPoint(x0, y0, x1, y1, t, sag);
    const [colors, pattern] = BLANKETS[i];
    s += blanket(bx, by, BLANKET_W, BLANKET_H, { colors, pattern, rot: i % 2 ? 3 : -3 });
    s += peg(bx - BLANKET_W / 2 + 7, by + 1, J.lemon) + peg(bx + BLANKET_W / 2 - 7, by + 1, J.coral);
  });
  return s;
}

const blanketPts = (count: number): Point[] => {
  const [x0, y0, x1, y1, sag] = LINE;
  return lineTs(count).map((t) => {
    const [bx, by] = sagPoint(x0, y0, x1, y1, t, sag);
    return [bx, by + BLANKET_H / 2] as Point;
  });
};

const flockPts = (count: number): Point[] => PARROTS.slice(0, count).map(([x, y]) => [x, y] as Point);

/** Plank top of a bridge at plank index i. */
function plankTop(b: [number, number, number, number, number, number], i: number): Point {
  const [x0, y0, x1, y1, sag, planks] = b;
  const [px, py] = bridgePoints(x0, y0, x1, y1, planks, sag)[i];
  return [px, py - 6];
}

/* ------------------------------------------------------------------ level */

export const level8: Level = {
  id: 'ra-8',
  title: 'Rope-Bridge Village',
  findCount: 5,
  bigCount: 9,
  differences: [
    {
      id: 'roof',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'rect', x: 340, y: 138, w: 120, h: 76 },
      label: 'Green or yellow roof?',
      say: 'The middle treehouse has a green roof… and a yellow roof!',
    },
    {
      id: 'snooze',
      kind: 'remove',
      theme: 'memory',
      hit: { type: 'rect', x: 492, y: 270, w: 78, h: 128 },
      label: 'Snooze or no Snooze?',
      say: 'Snooze hangs under the bridge… and now he is gone!',
    },
    {
      id: 'mango',
      kind: 'direction',
      theme: 'left-right',
      hit: { type: 'circle', cx: MANGO[0], cy: MANGO[1], r: 62 },
      label: 'Mango flies left or right?',
      say: 'Mango flies this way… and that way!',
    },
    {
      id: 'laundry',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 112, y: 378, w: 276, h: 98 },
      label: '3 blankets and 4 blankets',
      say: 'Three blankets on the washing line… and four!',
      count: { a: blanketPts(3), b: blanketPts(4) },
    },
    {
      id: 'pepper',
      kind: 'position',
      theme: 'position',
      hit: { type: 'rect', x: 596, y: 336, w: 80, h: 160 },
      label: 'Pepper up or down the ladder?',
      say: 'Pepper is high up the ladder… and low down!',
    },
    // big-kid extras
    {
      id: 'parrots',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 210, y: 16, w: 200, h: 114 },
      label: '3 parrots and 4 parrots',
      say: 'Three parrots fly by… and four!',
      count: { a: flockPts(3), b: flockPts(4) },
    },
    {
      id: 'luna-hat',
      kind: 'add',
      theme: 'memory',
      hit: { type: 'rect', x: 222, y: 152, w: 94, h: 80 },
      label: 'Explorer hat or no hat?',
      say: 'Luna has no hat… and now she wears an explorer hat!',
    },
    {
      id: 'blanket',
      kind: 'pattern',
      theme: 'patterns',
      hit: { type: 'rect', x: AIRING[0] - 38, y: AIRING[1] - 6, w: 76, h: AIRING[3] + 20 },
      label: 'Zigzags or diamonds?',
      say: 'The blanket has zigzags… and diamonds!',
    },
    {
      id: 'lantern',
      kind: 'size',
      theme: 'size',
      hit: { type: 'rect', x: 466, y: 476, w: 106, h: 102 },
      label: 'Big or small lantern?',
      say: "Bongo's lantern is big… and small!",
    },
  ],
  draw(c) {
    let s = defs(jungleDefs());

    /* ---------------- sky and distance */
    s += jungleSky();
    s += sun(470, 54, 26, 'happy');
    s += mountains(268, { peaks: 4, height: 140, falls: 2, seed: 9 });
    s += mist(264, { h: 56 });
    s += farCanopy(306, { depth: 0, height: 44, emergents: 2, seed: 5 });
    s += mist(322, { h: 44, opacity: 0.8, seed: 6 });
    s += farCanopy(352, { depth: 1, height: 34, size: 32, seed: 12 });
    s += forestFloor(GROUND, { seed: 5, wave: 10, tufts: false });

    /* ---------------- the three trees */
    s += jungleTree(64, 600, 640, { w: 300, vines: 2, seed: 2 });
    s += jungleTree(736, 600, 630, { w: 290, vines: 2, seed: 6, flip: true, leaf: '#6CC995' });
    s += jungleTree(HB[0], 600, 500, { w: 230, vines: 0, seed: 9, flowers: J.orchid });

    /* parrots wheel overhead */
    PARROTS.slice(0, c.pick('parrots', 3, 4)).forEach(([x, y, body, head, wing]) => (s += parrot(x, y, PARROT_S, { pose: 'fly', color: body, head, wing, mood: 'joy' })));

    /* ---------------- the washing line under the left bridge */
    s += washingLine(c.pick('laundry', 3, 4));

    /* ---------------- the treehouses */
    s += treehouse(HA[0], HA[1], HA[2], { windows: 2, bunting: [J.coral, J.lemon, J.teal, J.lilac, J.orchid], ladder: true, flag: J.lemon, flowerBox: J.orchid, lantern: 'unlit' });
    s += treehouse(HB[0], HB[1], HB[2], { windows: 3, roof: c.pick('roof', J.leafDeep, '#F4C95E'), door: '#9FD3FF', flag: J.coral, lantern: 'unlit' });
    s += treehouse(HC[0], HC[1], HC[2], { windows: 2, bunting: [J.lemon, J.orchid, '#9FD3FF', J.mango, J.leaf], walls: '#FFE2C4', door: J.lilac, flag: J.orchid, flip: true });
    s += airingBlanket(AIRING[0], AIRING[1], AIRING[2], AIRING[3], c.pick('blanket', 'zigzag', 'diamonds'));

    /* ---------------- rope bridges, with bunting along the right one */
    s += ropeBridge(AB[0], AB[1], AB[2], AB[3], { sag: AB[4], planks: AB[5] });
    s += ropeBridge(BC[0], BC[1], BC[2], BC[3], { sag: BC[4], planks: BC[5] });
    const BK = 0.66;
    s += place(bunting(0, 0, (BC[2] - BC[0] - 8) / BK, (BC[3] - BC[1]) / BK, { flags: 8, sag: 12, colors: J.brights, shape: 'leaf' }), BC[0] + 4, BC[1] - 52, BK);

    /* Luna strolls over the left bridge */
    const [lx, ly] = plankTop(AB, LUNA_PLANK);
    s += luna(lx, ly + 2, { s: LUNA_S, pose: 'wave', mood: 'joy', hat: c.on('luna-hat') ? '#9FD3FF' : false, bag: J.coral, shadow: false });

    /* Snooze dangles under the right bridge */
    if (!c.on('snooze')) {
      const [sx, sy] = plankTop(BC, SNOOZE_PLANK);
      s += snooze(sx, sy + 2, { s: SNOOZE_S, mood: 'calm', scarf: J.teal });
    }

    /* Pepper climbs down the ladder from house C */
    s += ropeLadder(LADDER[0], LADDER[1], LADDER[2], { rungs: 7 });
    s += pepper(LADDER[0], c.pick('pepper', PEPPER_Y[0], PEPPER_Y[1]), { s: PEPPER_S, pose: 'cheer', mood: 'joy', shadow: false, bag: J.lemon });

    /* Mango flies between the houses */
    s += mango(MANGO[0], MANGO[1], { s: MANGO[2], pose: 'fly', mood: 'joy', flip: c.on('mango') });

    /* ---------------- the forest floor */
    s += monstera(20, 606, 0.5, { leaves: 4 }) + bromeliad(220, 596, 0.5, { flower: J.orchid });
    s += heliconia(780, 600, 0.6, { bracts: 5, flip: true });
    s += zip(726, 468, { s: 0.6, pose: 'sip', flip: true, mood: 'happy' });
    s += fruitBasket(334, 596, 0.56, { fruits: ['mango', 'banana', 'passion', 'papaya'] });
    s += mushrooms(600, 590, 0.7, { color: J.lilac });
    const lamp = lantern(78, -130, c.pick('lantern', LAMP_SIZE[0], LAMP_SIZE[1]), { color: J.mango, lit: true, cord: 8 });
    s += bongo(BONGO[0], BONGO[1], { s: BONGO[2], pose: 'wave', mood: 'joy', holding: lamp, onHead: 'none' });
    s += fern(160, 604, 0.45, { fronds: 5, color: J.teal }) + grassTuft(400, 600, 0.6) + grassTuft(660, 600, 0.6, { flip: true });
    s += butterfly(560, 430, 0.6, { color: J.orchid, pattern: 'spots', rot: -14 }) + butterfly(250, 520, 0.55, { color: J.lemon, pattern: 'eyes', rot: 12 });
    s += sparkle(300, 150, 6) + sparkle(640, 230, 5) + sparkle(560, 420, 5);
    return s;
  },
  sticker: {
    id: 'st-ra-8',
    name: 'Treetop Hideaway',
    draw: () =>
      defs(jungleDefs()) +
      treehouse(100, 152, 0.64, { windows: 2, bunting: [J.coral, J.lemon, J.teal, J.lilac, J.orchid], flag: J.coral, flowerBox: J.orchid }) +
      sparkle(26, 48, 8) +
      sparkle(176, 40, 7),
  },
};
