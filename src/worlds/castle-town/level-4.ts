/**
 * Level 4 — Market Square Fountain.
 * Market morning in the old town square: four striped stalls sell cheese, bread, flowers and
 * fruit around a tall tiered fountain, bunting flutters between the gable houses and the castle
 * watches from its hill far away. Biscotti sells warm buns, Waddles goes shopping with his
 * basket, Flora picks flowers, Tock and Ember choose fruit, and the pigeons peck up the crumbs.
 */
import type { Level, Point } from '../../core/types.ts';
import { circle, defs, ellipse, heart, n, path, rect, rng, stroke } from '../../art/kit.ts';
import { biscotti, ember, flora, pigeon, tock, waddles } from './characters.ts';
import {
  T,
  basket,
  castle,
  castleTownDefs,
  cloud,
  crate,
  flag,
  flowerPot,
  fountain,
  gableHouse,
  garland,
  hill,
  hills,
  hotAirBalloon,
  marketStall,
  sky,
  sparkle,
  sun,
  timberHouse,
  townTree,
  tulip,
} from './props.ts';

/* ------------------------------------------------------------------ layout */

const GROUND = 352;
const STALL_Y = 450;
const STALL_S = 0.6;
const FOUNT: [number, number, number] = [400, 488, 0.92];
const FRUIT_STALL = 714;

/** The pigeons pecking up crumbs in front of the fountain; the fourth only lands in the changed picture. */
type Bird = [number, number, boolean, 'stand' | 'peck', string];
const PIGEONS: Bird[] = [
  [356, 576, false, 'peck', '#B8B0E0'],
  [420, 592, true, 'stand', '#A9C6EC'],
  [474, 572, false, 'peck', '#C9B0DC'],
];
const PIGEON_EXTRA: Bird = [420, 538, true, 'stand', '#A9C6EC'];
const PIGEON_S = 0.9;
const pigeonPts = (list: Bird[]): Point[] => list.map(([x, y]) => [x, y - 18 * PIGEON_S] as Point);

/** The right-hand bunting (pointy or swallowtail flags). */
const BUNT: [number, number, number, number, number] = [474, 236, 728, 198, 30];
const BUNT_COLS = [T.flags[0], T.flags[2], T.flags[1], T.flags[4], T.flags[3], T.flags[5]];

const WADDLES: [number, number, number] = [262, 594, 0.98];
const BALLOON: [number, number] = [716, 96];
const FLORA: [number, number, number] = [566, 592, 0.92];

/* ------------------------------------------------------------------ local helpers */

/** Rounded-rectangle path commands (so many stones can share one <path>). */
function rr(x: number, y: number, w: number, h: number, r: number): string {
  const k = Math.min(r, w / 2, h / 2);
  return `M${n(x + k)} ${n(y)}H${n(x + w - k)}Q${n(x + w)} ${n(y)} ${n(x + w)} ${n(y + k)}V${n(y + h - k)}Q${n(x + w)} ${n(y + h)} ${n(x + w - k)} ${n(y + h)}H${n(x + k)}Q${n(x)} ${n(y + h)} ${n(x)} ${n(y + h - k)}V${n(y + k)}Q${n(x)} ${n(y)} ${n(x + k)} ${n(y)}Z`;
}

/**
 * The cobbled square from y down to the bottom: the same look as the world's cobbles() but with
 * every stone of one tone in one path, so the busy market stays light for phones.
 */
function plaza(y: number, seed: number): string {
  const mortar = '#D9CCE6';
  const tones = [T.cobble, '#F1EBF4', '#E3D7EA'];
  let s = rect(-10, y, 820, 620 - y, 0, mortar);
  const r = rng(seed);
  const bands: string[][] = [
    ['', '', ''],
    ['', '', ''],
  ];
  let glints = '';
  let yy = y + 2;
  let row = 0;
  while (yy < 604) {
    const t = (yy - y) / (600 - y);
    const h = 10 + t * 18;
    const sw = h * 1.9;
    const band = t < 0.45 ? 0 : 1;
    let xx = -10 - (row % 2 ? sw / 2 : 0) - r() * 6;
    while (xx < 810) {
      const w = sw * (0.8 + r() * 0.35);
      bands[band][Math.floor(r() * 3)] += rr(xx + 1.5, yy + 1.2, w - 3, h - 2.4, Math.min(h * 0.45, 8));
      if (r() > 0.84) glints += `M${n(xx + w * 0.2)} ${n(yy + h * 0.34)}a${n(w * 0.14)} ${n(h * 0.12)} 0 1 0 ${n(w * 0.28)} 0a${n(w * 0.14)} ${n(h * 0.12)} 0 1 0 ${n(-w * 0.28)} 0Z`;
      xx += w;
    }
    yy += h;
    row++;
  }
  bands.forEach((b, bi) => b.forEach((d, i) => (s += path(d, tones[i], { stroke: T.cobbleLine, 'stroke-width': bi ? 2 : 1.3, 'stroke-opacity': 0.24 }))));
  s += path(glints, '#FFFFFF', { opacity: 0.4 });
  s += path(`M-10 ${y}H810`, 'none', { ...stroke(T.cobbleLine, 3.5), opacity: 0.5 });
  return s;
}

/** A bucket of tulips standing on (x, base). */
function tulipBucket(x: number, base: number, s: number, colors: string[]): string {
  let a = '';
  colors.forEach((c, i) => (a += tulip(x - 10 + i * 10, base - 20 * s, s * 0.5, c, { lean: (i - 1) * 5, leaves: false })));
  a += path(`M${n(x - 13 * s)} ${n(base - 22 * s)}L${n(x - 10 * s)} ${n(base)}H${n(x + 10 * s)}L${n(x + 13 * s)} ${n(base - 22 * s)}Z`, '#C9D3F2', stroke('#8F98C9', 2.4));
  return a;
}

/* ------------------------------------------------------------------ level */

export const level4: Level = {
  id: 'ct-4',
  title: 'Market Square Fountain',
  findCount: 4,
  bigCount: 7,
  differences: [
    {
      id: 'canopy',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'rect', x: FRUIT_STALL - 66, y: 312, w: 132, h: 98 },
      label: 'Pink or green awning?',
      say: 'The fruit stall has a pink awning… and a green one!',
    },
    {
      id: 'balloon',
      kind: 'add',
      theme: 'memory',
      hit: { type: 'rect', x: BALLOON[0] - 46, y: BALLOON[1] - 54, w: 92, h: 128 },
      label: 'Balloon or no balloon?',
      say: 'A hot-air balloon floats over the town!',
    },
    {
      id: 'pigeons',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 326, y: 480, w: 180, h: 104 },
      label: '3 pigeons and 4 pigeons',
      say: 'Three pigeons… and four pigeons!',
      count: { a: pigeonPts(PIGEONS), b: pigeonPts([...PIGEONS, PIGEON_EXTRA]) },
    },
    {
      id: 'flora-hat',
      kind: 'add',
      theme: 'matching',
      hit: { type: 'rect', x: FLORA[0] - 50, y: 456, w: 100, h: 62 },
      label: 'Sun hat or no hat?',
      say: 'Flora is wearing her straw sun hat!',
    },
    // big-kid extras
    {
      id: 'waddles-face',
      kind: 'expression',
      theme: 'emotions',
      hit: { type: 'rect', x: WADDLES[0] - 50, y: 388, w: 100, h: 104 },
      label: 'Happy or heart eyes?',
      say: 'Waddles is happy… and has heart eyes for the buns!',
    },
    {
      id: 'bunting',
      kind: 'shape',
      theme: 'patterns',
      hit: { type: 'rect', x: BUNT[0], y: 196, w: BUNT[2] - BUNT[0], h: 80 },
      label: 'Pointy or notched flags?',
      say: 'Pointy little flags… and flags with a notch!',
    },
    {
      id: 'flag',
      kind: 'direction',
      theme: 'left-right',
      hit: { type: 'rect', x: 544, y: 94, w: 112, h: 62 },
      label: 'Flag flies left or right?',
      say: 'The roof flag flies this way… and that way!',
    },
  ],
  draw(c) {
    let s = defs(castleTownDefs());
    s += sky('day');
    s += sun(84, 72, 30, 'happy');
    s += cloud(330, 58, 0.5) + cloud(520, 84, 0.42) + cloud(632, 40, 0.34, { opacity: 0.9 });
    if (c.on('balloon')) s += hotAirBalloon(BALLOON[0], BALLOON[1], 0.52, { colors: [T.brights[3], '#FFFFFF', T.brights[1]], gores: 6, sandbags: 2 });

    /* far away: soft hills and the castle on its hill */
    s += hills(300, { seed: 5, amp: 20, trees: 3 });
    s += hill(404, 318, 300, 74);
    s += castle(404, 254, 0.3, { gate: 'open', banner: T.brights[0], bannerEmblem: 'heart', towers: 2 });

    /* the houses around the square */
    s += gableHouse(46, GROUND, 0.8, { gable: 'step', wall: T.walls[1], shutters: T.shutters[0] });
    s += timberHouse(172, GROUND + 2, 0.62, { wall: T.plaster, roof: T.roofs[0], shutters: T.shutters[2], pattern: 'diamond', boxes: false, sign: 'pretzel' });
    s += townTree(282, GROUND + 4, 120, { shape: 'poplar' }) + townTree(526, GROUND + 4, 112, { shape: 'poplar' });
    s += gableHouse(600, GROUND, 0.78, { gable: 'bell', wall: T.walls[2], shutters: T.shutters[4] });
    s += flag(600, 142, { color: T.flags[3], shape: 'pennant', pole: 32, len: 46, flip: c.on('flag') });
    s += gableHouse(690, GROUND, 0.82, { gable: 'neck', wall: T.walls[4] });
    s += gableHouse(772, GROUND, 0.76, { gable: 'step', wall: T.walls[3], shutters: T.shutters[5] });

    /* the cobbled square, with a ring of pale paving round the fountain */
    s += plaza(GROUND - 2, 4);
    s += ellipse(FOUNT[0], FOUNT[1] - 4, 156, 34, '#F6F0F8', { ...stroke(T.cobbleLine, 2.4), 'stroke-opacity': 0.35 });

    /* bunting across the square */
    s += garland(94, 198, 330, 236, 30, [T.flags[1], T.flags[0], T.flags[2], T.flags[3], T.flags[4], T.flags[5]], { size: 24 });
    s += garland(BUNT[0], BUNT[1], BUNT[2], BUNT[3], BUNT[4], BUNT_COLS, { size: 24, shape: c.on('bunting') ? 'swallowtail' : 'triangle' });

    /* market stalls */
    s += marketStall(86, STALL_Y, STALL_S, { goods: 'cheese', canopyA: T.brights[1], count: 4 });
    s += marketStall(210, STALL_Y, STALL_S, { goods: 'bread', canopyA: T.brights[2], count: 5 });
    s += marketStall(590, STALL_Y, STALL_S, { goods: 'flowers', canopyA: T.brights[3], count: 1, cloth: T.brights[3] });
    s += tulipBucket(554, STALL_Y - 42, 1, [T.tulips[0], T.tulips[1], T.tulips[5]]) + tulipBucket(626, STALL_Y - 42, 1, [T.tulips[3], T.tulips[4], T.tulips[0]]);
    s += marketStall(FRUIT_STALL, STALL_Y, STALL_S, { goods: 'fruit', canopyA: c.pick('canopy', T.brights[0], T.brights[4]), cloth: '#FFD9E2', count: 4 });

    /* the fountain */
    s += fountain(FOUNT[0], FOUNT[1], FOUNT[2], { tiers: 3, top: 'bird', topColor: T.brights[2], coins: 4, jets: 3 });

    /* crates and pots */
    s += crate(36, 536, 0.62, { goods: 'apples' }) + flowerPot(772, 540, 0.62, { kind: 'tulip', flowers: [T.tulips[0], T.tulips[1], T.tulips[3]] });
    s += crate(764, 486, 0.5, { goods: 'oranges' });

    /* pigeons */
    for (const [x, y, flip, pose, col] of c.on('pigeons') ? [...PIGEONS, PIGEON_EXTRA] : PIGEONS) s += pigeon(x, y, PIGEON_S, { flip, pose, color: col });

    /* the friends out shopping */
    s += biscotti(122, 592, { s: 0.9, carry: 'tray', buns: 3, mood: 'joy' });
    s += waddles(WADDLES[0], WADDLES[1], { s: WADDLES[2], pose: 'hold', mood: c.pick('waddles-face', 'happy', 'love'), shield: false, look: -0.5, holding: basket(0, -14, 0.66, { goods: 'bread' }) });
    if (c.on('waddles-face')) s += heart(WADDLES[0] - 31, 424, 12, '#FF7F9E', stroke('#C2506E', 2.6)) + heart(WADDLES[0] + 3, 410, 15, '#FF9DB4', stroke('#C2506E', 2.6)) + heart(WADDLES[0] + 35, 426, 12, '#FF7F9E', stroke('#C2506E', 2.6));
    s += flora(FLORA[0], FLORA[1], { s: FLORA[2], mood: 'happy', hat: c.on('flora-hat') ? '#F5D3A8' : false, carry: 'basket', look: 0.4 });
    s += tock(686, 594, { s: 0.84, pose: 'wave', mood: 'joy' });
    s += ember(224, 128, { s: 0.56, pose: 'fly', mood: 'joy', breath: 'sparkles' });
    s += sparkle(474, 300, 7) + sparkle(330, 372, 6);
    return s;
  },
  sticker: {
    id: 'st-ct-4',
    name: 'Market Day Waddles',
    draw: () =>
      defs(castleTownDefs()) +
      circle(100, 104, 84, '#FFF3E0', { opacity: 0.9 }) +
      garland(22, 46, 178, 46, 22, [T.flags[0], T.flags[2], T.flags[1], T.flags[4], T.flags[3]], { size: 18 }) +
      waddles(96, 194, { s: 0.84, pose: 'hold', mood: 'love', shield: false, holding: basket(0, -14, 0.66, { goods: 'bread' }) }) +
      pigeon(160, 194, 0.72, { pose: 'peck', color: '#B8B0E0' }) +
      heart(34, 120, 9, '#FF7F9E', stroke('#C2506E', 2.4)) +
      heart(160, 112, 11, '#FF9DB4', stroke('#C2506E', 2.4)) +
      sparkle(40, 160, 7, '#FFF3C8'),
  },
};

