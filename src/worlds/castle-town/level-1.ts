/**
 * Level 1 — Good Morning, Castle Town.
 * The world's first picture: a sunny morning on the cobbled lane below the hilltop castle.
 * Waddles the duckling knight waves hello, Biscotti the baker mouse opens her bakery with a
 * fresh baguette, pigeons potter about on the cobbles and the flower boxes are in bloom.
 */
import type { Level, Point } from '../../core/types.ts';
import { circle, darken, defs, ellipse, lighten, mix, n, path, polar, radial, rect, rng, sparkle, stroke, url } from '../../art/kit.ts';
import { biscotti, ember, pigeonFlock, pigeonPoints, waddles } from './characters.ts';
import {
  T,
  alps,
  bakery,
  bench,
  crate,
  castle,
  castleTownDefs,
  cloud,
  cobbleRoad,
  farTown,
  flowerPot,
  gableHouse,
  garland,
  hangingSign,
  hill,
  hills,
  hotAirBalloon,
  meadow,
  place,
  smoke,
  streetLamp,
  sun,
  timberHouse,
  timberHouseWindows,
  townTree,
} from './props.ts';

/* ------------------------------------------------------------------ layout */

const STREET = 440;
const SUN: [number, number, number] = [84, 82, 34];
const BALLOON: [number, number, number] = [622, 112, 0.46];
const CASTLE: [number, number, number] = [404, 238, 0.46];
const TIMBER: [number, number, number] = [116, 450, 0.86];
const BAKERY: [number, number, number] = [650, 452, 0.84];
const LAMP: [number, number, number] = [228, 548, 200];
const WADDLES: [number, number, number] = [404, 588, 1.12];
const BISCOTTI: [number, number, number] = [690, 588, 1.04];
const PIGEONS: [number, number, number] = [154, 572, 1.3];
const PIGEON_COLS = ['#BFD0F4', '#F6C9DA', '#D9C8FF'];
/** Upper-floor windows of the timber house (for the shutters hit area). */
const WINS = timberHouseWindows(TIMBER[0], TIMBER[1], TIMBER[2], { floors: 2 });

const pigeonPts = (k: number): Point[] => pigeonPoints(PIGEONS[0], PIGEONS[1], k, { s: PIGEONS[2], seed: 4, spread: 0.9 }).map(([x, y]) => [x, y - 6] as Point);

/* ------------------------------------------------------------------ cheap batched helpers */

/** A circle as path commands (so many circles can share one <path>). */
const ringD = (cx: number, cy: number, r: number): string => `M${n(cx - r)} ${n(cy)}a${n(r)} ${n(r)} 0 1 0 ${n(r * 2)} 0a${n(r)} ${n(r)} 0 1 0 ${n(-r * 2)} 0Z`;
const lineOf = (c: string): string => (c.toUpperCase() === '#FFFFFF' ? '#B9AED8' : darken(c, 0.3));

type Bloom = [x: number, y: number, r: number, color: string];

/** Many five-petal blossoms batched into one pair of paths per colour (looks like blossom(), far fewer elements). */
function blossoms(list: Bloom[], center: string = T.gold): string {
  const by = new Map<string, { out: string; inn: string; w: number }>();
  let mid = '';
  let midW = 1;
  for (const [x, y, r, col] of list) {
    let e = by.get(col);
    if (!e) {
      e = { out: '', inn: '', w: Math.max(1.2, r * 0.16) };
      by.set(col, e);
    }
    for (let i = 0; i < 5; i++) {
      const [px, py] = polar(x, y, r * 0.95, -90 + i * 72);
      e.out += ringD(px, py, r * 0.72);
      e.inn += ringD(px, py, r * 0.5);
    }
    mid += ringD(x, y, r * 0.42);
    midW = Math.max(1, r * 0.12);
  }
  let s = '';
  for (const [col, e] of by) s += path(e.out, col, stroke(lineOf(col), e.w)) + path(e.inn, col);
  return s + path(mid, center, stroke(darken(center, 0.3), midW));
}

/** Window flower boxes ([cx, top, w] in local units), batched like flowerBox() but with a handful of elements. */
function boxes(list: Array<[number, number, number]>, colors: string[], boxColor: string = T.wood): string {
  const bl = darken(boxColor, 0.36);
  let trail = '';
  let leafOut = '';
  let leafIn = '';
  let wood = '';
  let groove = '';
  const blooms: Bloom[] = [];
  for (const [cx, top, w] of list) {
    const count = Math.max(2, Math.round(w / 11));
    for (let i = 0; i < count; i += 2) trail += `M${n(cx - w / 2 + 4 + (i * (w - 8)) / Math.max(1, count - 1))} ${n(top + 4)}q-3 8 1 14`;
    for (let i = 0; i < count; i++) {
      const fx = cx - w / 2 + 5 + (i * (w - 10)) / Math.max(1, count - 1);
      leafOut += ringD(fx, top - 2, 6.4);
      leafIn += ringD(fx, top - 2, 4.4);
      blooms.push([fx, top - 5 - (i % 2) * 3, 4.2, colors[i % colors.length]]);
    }
    wood += `M${n(cx - w / 2 + 3)} ${n(top)}H${n(cx + w / 2 - 3)}Q${n(cx + w / 2)} ${n(top)} ${n(cx + w / 2)} ${n(top + 3)}V${n(top + 9)}Q${n(cx + w / 2)} ${n(top + 12)} ${n(cx + w / 2 - 3)} ${n(top + 12)}H${n(cx - w / 2 + 3)}Q${n(cx - w / 2)} ${n(top + 12)} ${n(cx - w / 2)} ${n(top + 9)}V${n(top + 3)}Q${n(cx - w / 2)} ${n(top)} ${n(cx - w / 2 + 3)} ${n(top)}Z`;
    groove += `M${n(cx - w / 2 + 4)} ${n(top + 6)}H${n(cx + w / 2 - 4)}`;
  }
  return (
    path(trail, 'none', stroke(T.leafLine, 4)) +
    path(trail, 'none', stroke(T.leaf, 2)) +
    path(leafOut, T.leafLine) +
    path(leafIn, T.leaf) +
    blossoms(blooms) +
    path(wood, boxColor, stroke(bl, 2.6)) +
    path(groove, 'none', { ...stroke(bl, 1.6), opacity: 0.5 })
  );
}

/** Flower boxes for a two-storey timberHouse (default width), in local units. */
const timberBoxes = (colors: string[]): string =>
  boxes(
    [
      [-41.5, -120, 50],
      [41.5, -120, 50],
    ],
    colors,
  );
/** Flower boxes for a default gableHouse (first-floor windows + the ground-floor window), in local units. */
const gableBoxes = (colors: string[]): string =>
  boxes(
    [
      [-25, -68, 34],
      [25, -68, 34],
      [24, -14, 34],
    ],
    colors,
  );
/** Flower boxes for the bakery's upper windows, in local units. */
const bakeryBoxes = (colors: string[]): string =>
  boxes(
    [
      [-52, -144, 44],
      [52, -144, 44],
    ],
    colors,
  );

const roundRectD = (x: number, y: number, w: number, h: number, r: number): string =>
  `M${n(x + r)} ${n(y)}H${n(x + w - r)}Q${n(x + w)} ${n(y)} ${n(x + w)} ${n(y + r)}V${n(y + h - r)}Q${n(x + w)} ${n(y + h)} ${n(x + w - r)} ${n(y + h)}H${n(x + r)}Q${n(x)} ${n(y + h)} ${n(x)} ${n(y + h - r)}V${n(y + r)}Q${n(x)} ${n(y)} ${n(x + r)} ${n(y)}Z`;

/** Cobbled street from y to the bottom: like cobbles(), but each tone is one batched path. */
function lane(y: number, seed: number): string {
  const base = T.cobble;
  const mortar = '#D9CCE6';
  const ln = T.cobbleLine;
  let s = rect(-10, y, 820, 620 - y, 0, mortar);
  const r = rng(seed);
  const tones = [base, lighten(base, 0.3), mix(base, mortar, 0.25)];
  const near = ['', '', ''];
  const far = ['', '', ''];
  let hi = '';
  let yy = y + 2;
  let row = 0;
  while (yy < 604) {
    const t = Math.min(1, Math.max(0, (yy - y) / (600 - y)));
    const rh = 9 + t * 16;
    const sw = rh * 1.9;
    let xx = -10 - (row % 2 ? sw / 2 : 0) - r() * 6;
    while (xx < 810) {
      const ww = sw * (0.8 + r() * 0.35);
      const k = Math.floor(r() * 3);
      const d = roundRectD(xx + 1.5, yy + 1.2, ww - 3, rh - 2.4, Math.min(rh * 0.45, 8));
      if (t < 0.45) far[k] += d;
      else near[k] += d;
      if (r() > 0.82) hi += `M${n(xx + ww * 0.32 - ww * 0.16)} ${n(yy + rh * 0.34)}a${n(ww * 0.16)} ${n(rh * 0.12)} 0 1 0 ${n(ww * 0.32)} 0a${n(ww * 0.16)} ${n(rh * 0.12)} 0 1 0 ${n(-ww * 0.32)} 0Z`;
      xx += ww;
    }
    yy += rh;
    row++;
  }
  tones.forEach((c, i) => {
    s += path(far[i], c, { stroke: ln, 'stroke-width': 1.3, 'stroke-opacity': 0.22 });
    s += path(near[i], c, { stroke: ln, 'stroke-width': 2, 'stroke-opacity': 0.22 });
  });
  s += path(hi, '#FFFFFF', { opacity: 0.4 });
  s += path(`M-10 ${y}H810`, 'none', { ...stroke(ln, 3.5), opacity: 0.55 });
  return s;
}

/* ------------------------------------------------------------------ scene bits */

/** A hanging basket of flowers on a curly bracket that sticks out of a lamp post at (x, y). */
function hangingBasket(x: number, y: number): string {
  const iron = '#6E64A6';
  const bx = x + 30;
  const by = y + 34;
  let a = path(`M${x} ${y}H${x + 36}M${x + 4} ${y}Q${x + 6} ${y + 14} ${x + 20} ${y}`, 'none', stroke(iron, 3.6)) + circle(x + 38, y, 3.4, iron);
  a += path(`M${bx} ${y}L${bx - 16} ${by - 6}M${bx} ${y}L${bx + 16} ${by - 6}`, 'none', stroke('#8E7BB8', 1.8));
  let trail = '';
  for (const dx of [-14, -2, 12]) trail += `M${bx + dx} ${by + 4}q-4 10 1 18`;
  a += path(trail, 'none', stroke(T.leafLine, 4.4)) + path(trail, 'none', stroke(T.leaf, 2.2));
  a += path(ringD(bx - 12, by - 6, 8) + ringD(bx + 12, by - 6, 8) + ringD(bx, by - 10, 8), T.leafLine) + path(ringD(bx - 12, by - 6, 6) + ringD(bx + 12, by - 6, 6) + ringD(bx, by - 10, 6), T.leaf);
  a += blossoms([
    [bx - 14, by - 8, 6, T.brights[0]],
    [bx, by - 14, 6, '#FFFFFF'],
    [bx + 14, by - 8, 6, T.brights[3]],
    [bx - 7, by - 2, 6, T.brights[1]],
    [bx + 8, by - 2, 6, T.brights[0]],
  ]);
  a += path(`M${bx - 22} ${by - 4}Q${bx} ${by + 30} ${bx + 22} ${by - 4}Z`, '#EBC08C', stroke(darken('#EBC08C', 0.4), 2.6));
  a += path(`M${bx - 18} ${by + 4}Q${bx} ${by + 12} ${bx + 18} ${by + 4}`, 'none', { ...stroke(darken('#EBC08C', 0.4), 1.6), opacity: 0.55 });
  return a;
}

/** A pot of tulips at the foot of a wall. */
const doorPlants = (x: number, base: number, flip = false): string =>
  flowerPot(x, base, 0.58, { kind: 'tulip', flowers: flip ? [T.tulips[3], T.tulips[0], T.tulips[1]] : [T.tulips[0], T.tulips[1], T.tulips[3]] });

/* ------------------------------------------------------------------ level */

export const level1: Level = {
  id: 'ct-1',
  title: 'Good Morning, Castle Town',
  findCount: 3,
  bigCount: 5,
  differences: [
    {
      id: 'awning',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'rect', x: 548, y: 340, w: 146, h: 58 },
      label: 'Pink or mint awning?',
      say: 'The bakery awning is pink… and minty green!',
    },
    {
      id: 'balloon',
      kind: 'add',
      theme: 'memory',
      hit: { type: 'ellipse', cx: BALLOON[0], cy: BALLOON[1] + 6, rx: 50, ry: 66 },
      label: 'Balloon or no balloon?',
      say: 'A hot-air balloon floats by!',
    },
    {
      id: 'pigeons',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 18, y: 508, w: 222, h: 76 },
      label: '2 pigeons and 3 pigeons',
      say: 'Two pigeons… and three pigeons!',
      count: { a: pigeonPts(2), b: pigeonPts(3) },
    },
    // big-kid set
    {
      id: 'biscotti',
      kind: 'expression',
      theme: 'emotions',
      hit: { type: 'rect', x: 624, y: 414, w: 160, h: 150 },
      label: 'Sleepy or wide-awake Biscotti?',
      say: 'Biscotti is wide awake… and still a bit sleepy!',
    },
    {
      id: 'basket',
      kind: 'add',
      theme: 'nature',
      hit: { type: 'rect', x: 234, y: 388, w: 80, h: 84 },
      label: 'Flower basket or no basket?',
      say: 'A basket of flowers hangs on the lamp post!',
    },
    // replay extra
    {
      id: 'shutters',
      kind: 'shape',
      theme: 'matching',
      hit: { type: 'rect', x: WINS[0][0] - 40, y: WINS[0][1] - 28, w: WINS[1][0] - WINS[0][0] + 80, h: 58 },
      label: 'Shutters open or shut?',
      say: 'The shutters are open… and shut tight!',
    },
  ],
  draw(c) {
    let s = defs(
      castleTownDefs(),
      radial('ct1Spot', [
        [0, '#FFFFFF', 0.5],
        [0.6, '#FFF8F0', 0.18],
        [1, '#FFF8F0', 0],
      ]),
    );

    /* sky: the morning sun, clouds and (sometimes) a balloon */
    s += rect(0, 0, 800, 600, 0, url('ctSky'));
    s += sun(SUN[0], SUN[1], SUN[2], 'happy');
    s += cloud(282, 66, 0.5) + cloud(540, 46, 0.38, { opacity: 0.92 }) + cloud(760, 196, 0.3, { opacity: 0.85 });
    if (c.on('balloon')) s += hotAirBalloon(BALLOON[0], BALLOON[1], BALLOON[2], { colors: [T.brights[0], '#FFFFFF', T.brights[1]], gores: 6, sandbags: 2, flag: T.flags[2] });

    /* far away: alps, hills and the town roofs */
    s += alps(262, { seed: 5, height: 150, peaks: [[70, 150, 140], [250, 120, 150], [560, 128, 160], [760, 150, 140]] });
    s += hills(284, { seed: 7, trees: 5, amp: 22 });
    s += farTown(338, { x: 150, w: 500, seed: 3, height: 62 });

    /* the castle on its hill, with the lane winding up to the gate */
    s += meadow(330, { seed: 2, wave: 10, flowers: false });
    s += hill(CASTLE[0], 356, 440, 118, { seed: 6 });
    s += blossoms([
      [262, 334, 3.4, T.brights[0]],
      [300, 322, 3.4, '#FFFFFF'],
      [338, 300, 3.4, T.brights[1]],
      [326, 344, 3.4, T.brights[3]],
      [478, 306, 3.4, T.brights[0]],
      [500, 336, 3.4, '#FFFFFF'],
      [520, 344, 3.4, T.brights[1]],
      [460, 280, 3.4, T.brights[3]],
    ]);
    s += cobbleRoad(404, 470, CASTLE[0] + 2, CASTLE[1] - 6, { w0: 170, w1: 24, bend: -70 });
    s += townTree(274, 316, 60, { shape: 'round', fruit: '#FF7F86', fruits: 4 }) + townTree(540, 312, 70, { shape: 'poplar' }) + townTree(566, 320, 46, { shape: 'round' });
    s += castle(CASTLE[0], CASTLE[1], CASTLE[2], { gate: 'open', banner: T.brights[0], bannerEmblem: 'heart', roofs: [T.roofs[0], T.roofs[2], T.roofs[2], T.roofs[1], T.roofs[1]] });
    s += ember(486, 120, { pose: 'fly', s: 0.3, mood: 'joy', breath: 'hearts' });

    /* the street: houses on the left */
    s += gableHouse(2, 452, 0.76, { gable: 'step', wall: T.walls[3], shutters: T.shutters[2], boxes: false });
    s += timberHouse(TIMBER[0], TIMBER[1], TIMBER[2], {
      wall: T.plaster,
      roof: T.roofs[0],
      pattern: 'cross',
      shutters: T.shutters[0],
      closed: c.on('shutters'),
      boxes: false,
      door: T.shutters[1],
      smoke: true,
    });
    s += place(timberBoxes([T.brights[0], '#FFFFFF', T.brights[1]]), TIMBER[0], TIMBER[1], TIMBER[2]);
    s += gableHouse(258, 444, 0.64, { gable: 'neck', wall: T.walls[1], shutters: false, boxes: false, door: T.shutters[3] });
    s += place(gableBoxes([T.brights[3], '#FFFFFF']), 258, 444, 0.64);

    /* the street: houses on the right, and the bakery */
    s += gableHouse(524, 444, 0.64, { gable: 'bell', wall: T.walls[2], shutters: T.shutters[4], boxes: false, door: T.shutters[0] });
    s += place(gableBoxes([T.brights[0], '#FFFFFF']), 524, 444, 0.64);
    s += gableHouse(806, 456, 0.76, { gable: 'point', wall: T.walls[4], shutters: T.shutters[3], boxes: false, door: T.shutters[2] });
    s += smoke(BAKERY[0] + 59 * BAKERY[2], BAKERY[1] - 314 * BAKERY[2], 0.7);
    s += bakery(BAKERY[0], BAKERY[1], BAKERY[2], {
      awningA: c.pick('awning', T.brights[0], '#6FD6A4'),
      wall: T.walls[0],
      trim: '#9CC9FF',
      roof: T.roofs[5],
      goods: 6,
      shutters: T.shutters[0],
      boxes: false,
      sign: false,
    });
    s += place(bakeryBoxes([T.brights[0], '#FFFFFF', T.brights[3]]), BAKERY[0], BAKERY[1], BAKERY[2]);
    s += hangingSign(BAKERY[0] + 100 * BAKERY[2], BAKERY[1] - 118 * BAKERY[2], 0.66, { icon: 'pretzel', shape: 'round' });

    /* bunting across the lane */
    s += garland(186, 286, 300, 318, 20, [T.flags[0], T.flags[1], T.flags[2], T.flags[3]], { size: 17 });
    s += garland(496, 318, 586, 274, 18, [T.flags[4], T.flags[2], T.flags[0]], { size: 17 });

    /* the cobbled lane, with a soft patch of morning light */
    s += lane(STREET, 9);
    s += ellipse(420, 530, 300, 70, url('ct1Spot'));

    /* lamp post with its hanging basket, plants by the doors */
    s += streetLamp(LAMP[0], LAMP[1], LAMP[2], { color: '#6E64A6' });
    if (c.on('basket')) s += hangingBasket(LAMP[0] + 2, LAMP[1] - 146);
    s += doorPlants(186, 462) + doorPlants(580, 466, true) + doorPlants(772, 470);
    s += flowerPot(312, 460, 0.52, { kind: 'daisy', pot: T.roofs[4], flowers: ['#FFFFFF', T.brights[1], '#FFFFFF'] });
    s += bench(300, 506, 0.56, { color: T.shutters[1] }) + crate(584, 512, 0.62, { goods: 'apples' });

    /* friends: pigeons, Waddles waving and Biscotti opening up */
    s += pigeonFlock(PIGEONS[0], PIGEONS[1], c.pick('pigeons', 2, 3), { s: PIGEONS[2], seed: 4, spread: 0.9, colors: PIGEON_COLS });
    s += waddles(WADDLES[0], WADDLES[1], { s: WADDLES[2], pose: 'wave', mood: 'joy', cape: '#FF9DBB', tabard: '#8CC4FF', plume: T.brights[0] });
    const awake = !c.on('biscotti');
    s += biscotti(BISCOTTI[0], BISCOTTI[1], { s: BISCOTTI[2], carry: 'baguette', pose: awake ? 'wave' : 'stand', mood: awake ? 'happy' : 'sleepy', apronPattern: 'stripes', apronAccent: T.brights[0], kerchief: T.brights[3] });

    /* morning twinkles */
    s += sparkle(150, 160, 7, '#FFF3C8') + sparkle(470, 300, 6) + sparkle(330, 228, 6, '#FFF3C8');
    return s;
  },
  sticker: {
    id: 'st-ct-1',
    name: 'Good Morning Waddles',
    draw: () =>
      defs(castleTownDefs()) +
      sun(142, 58, 30, 'happy') +
      ellipse(100, 182, 70, 10, '#6E5B9C', { opacity: 0.16 }) +
      waddles(96, 186, { s: 0.84, pose: 'wave', mood: 'joy', cape: '#FF9DBB', tabard: '#8CC4FF', plume: T.brights[0], shadow: false }) +
      sparkle(34, 60, 9, '#FFF3C8') +
      sparkle(176, 128, 7) +
      sparkle(26, 140, 6, '#FFF3C8'),
  },
};
