/**
 * Level 7 — Carousel Fair.
 * The fair has come to Castle Town! A twinkling merry-go-round spins in the middle of the meadow
 * with Biscotti, Waddles and Ember riding the painted horses. Flora sells party balloons, Tock
 * has found the candy-floss cart, the ducklings march past, a big wheel turns behind the tents
 * and hot-air balloons drift overhead under strings of lights and bunting.
 * Practises colours, counting (balloons), shapes, sizes, patterns, feelings and left & right.
 */
import type { Level, Point } from '../../core/types.ts';
import { circle, darken, defs, ellipse, heart, lighten, n, path, rect, shine, sparkle, star, stroke } from '../../art/kit.ts';
import { biscotti, ducklingLine, ember, flora, pigeon, tock, waddles } from './characters.ts';
import {
  T,
  alps,
  carousel,
  carouselHorse,
  castleTownDefs,
  cloud,
  farTown,
  flag,
  garland,
  hills,
  hotAirBalloon,
  meadow,
  sky,
  stringLights,
  sun,
  tshadow,
} from './props.ts';

/* ------------------------------------------------------------------ layout */

/** The carousel: centre x, base and scale. */
const CX = 400;
const CB = 508;
const CS = 1.35;
const APEX_Y = CB - 282 * CS;
const RIM_Y = CB - 204 * CS;
const RIM_L = CX - 156 * CS;
const RIM_R = CX + 156 * CS;

/** The three front horses (local carousel x, local body y) and their riders. */
const HORSES: Array<[number, number]> = [
  [-90, -104],
  [0, -86],
  [90, -104],
];
const HS = 1.12 * CS;
const horseAt = (i: number): [number, number] => [CX + HORSES[i][0] * CS, CB + HORSES[i][1] * CS];

/** Hot-air balloons (envelope centre, scale). */
const BIG_BALLOON: [number, number, number] = [148, 128, 0.6];
const RIGHT_BALLOON: [number, number, number] = [654, 96, 0.44];
const FAR_BALLOON: [number, number, number] = [540, 66, 0.34];

/** Flora the balloon seller and her bunch of party balloons. */
const FLORA: [number, number, number] = [104, 586, 1];
const HAND: Point = [161, 494];
const BUNCH: Array<[number, number, string]> = [
  [122, 382, '#FF7F9E'],
  [166, 366, '#7FC8FF'],
  [210, 386, '#FFD25C'],
  [146, 422, '#A98BFF'],
  [196, 426, '#6FD6A4'],
];

/** Tock and his candy floss (flipped, waving with his left wing). */
const TOCK: [number, number, number] = [716, 588, 1.02];
const FLOSS: Point = [636, 418];

/** The duckling parade. */
const DUCKS: [number, number, number, number] = [556, 576, 3, 0.74];
const DUCK_GAP = 46;

/** Poles holding the lights and bunting. */
const POLE_L: Point = [30, 228];
const POLE_R: Point = [770, 228];

/* ------------------------------------------------------------------ local helpers */

/** A shiny party balloon centred on (x, y) with its little knot below. */
function partyBalloon(x: number, y: number, color: string, r = 19): string {
  const ln = darken(color, 0.34);
  return (
    path(`M${n(x - 4)} ${n(y + r * 1.18 + 5)}L${n(x)} ${n(y + r * 1.18 - 2)}L${n(x + 4)} ${n(y + r * 1.18 + 5)}Z`, color, stroke(ln, 2.2)) +
    ellipse(x, y, r, r * 1.18, color, stroke(ln, 3)) +
    shine(x - r * 0.4, y - r * 0.45, r * 0.22, r * 0.36, 20, 0.7) +
    circle(x - r * 0.18, y - r * 0.85, r * 0.08, '#FFFFFF', { opacity: 0.8 })
  );
}

/** A puffy cloud of candy floss on a stick: fluff centred on (x, y), stick down to (sx, sy). */
function candyFloss(x: number, y: number, r: number, color: string, sx: number, sy: number): string {
  const ln = darken(color, 0.3);
  const puffs: Array<[number, number, number]> = [
    [-0.45, 0.12, 0.62],
    [0.45, 0.12, 0.62],
    [0, -0.32, 0.7],
    [0, 0.3, 0.62],
    [-0.2, -0.05, 0.6],
  ];
  let a = path(`M${n(sx)} ${n(sy)}L${n(x)} ${n(y + r * 0.4)}`, 'none', stroke('#B9AED8', 6)) + path(`M${n(sx)} ${n(sy)}L${n(x)} ${n(y + r * 0.4)}`, 'none', stroke('#FFFFFF', 3));
  a += puffs.map(([dx, dy, k]) => circle(x + dx * r, y + dy * r, r * k + 1.8, ln)).join('');
  a += puffs.map(([dx, dy, k]) => circle(x + dx * r, y + dy * r, r * k - 1.2, color)).join('');
  a += path(`M${n(x - r * 0.5)} ${n(y - r * 0.1)}q${n(r * 0.2)} ${n(-r * 0.3)} ${n(r * 0.45)} ${n(-r * 0.2)}M${n(x + r * 0.05)} ${n(y + r * 0.35)}q${n(r * 0.2)} ${n(-r * 0.25)} ${n(r * 0.42)} ${n(-r * 0.12)}`, 'none', { ...stroke(lighten(color, 0.5), 2.4), opacity: 0.9 });
  a += shine(x - r * 0.35, y - r * 0.45, r * 0.2, r * 0.12, -30, 0.7);
  return a;
}

/** A striped fairground tent standing on (x, base): w wide, h tall to the peak. */
function tent(x: number, base: number, w: number, h: number, ca: string, cb: string): string {
  const hw = w / 2;
  const eave = base - h * 0.42;
  const top = base - h;
  const cl = darken(ca, 0.32);
  let a = tshadow(x, base, hw + 10, 7);
  // walls with an open doorway
  a += rect(x - hw + 8, eave, w - 16, base - eave, 0, '#FFF6F0', stroke('#C9B4D8', 3));
  for (let i = 0; i < 6; i++) {
    const sx = x - hw + 8 + ((w - 16) * i) / 6;
    if (i % 2 === 0) a += rect(sx, eave, (w - 16) / 6, base - eave, 0, lighten(ca, 0.35));
  }
  a += rect(x - hw + 8, eave, w - 16, base - eave, 0, 'none', stroke(cl, 3));
  a += path(`M${n(x - 20)} ${n(base)}V${n(eave + 22)}Q${n(x)} ${n(eave + 8)} ${n(x + 20)} ${n(eave + 22)}V${n(base)}Z`, '#8B7FC8', stroke(cl, 2.8));
  a += path(`M${n(x - 20)} ${n(eave + 22)}Q${n(x - 30)} ${n(eave + 50)} ${n(x - 22)} ${n(base - 4)}`, 'none', stroke(ca, 6));
  // roof
  const k = 8;
  for (let i = 0; i < k; i++) {
    const x0 = x - hw - 8 + ((w + 16) * i) / k;
    const x1 = x - hw - 8 + ((w + 16) * (i + 1)) / k;
    const c = i % 2 ? cb : ca;
    a += path(`M${n(x)} ${n(top)}L${n(x0)} ${n(eave)}Q${n((x0 + x1) / 2)} ${n(eave + 10)} ${n(x1)} ${n(eave)}Z`, c, stroke(darken(c === '#FFFFFF' ? '#C9B4D8' : c, 0.25), 2.4));
  }
  a += path(`M${n(x - hw * 0.7)} ${n(eave - 10)}L${n(x - 8)} ${n(top + 16)}`, 'none', { ...stroke('#FFFFFF', 3.4), opacity: 0.45 });
  a += flag(x, top + 2, { color: T.flags[2], pole: 26, len: 28 });
  return a;
}

/** The candy-floss cart standing on (x, base): a wagon with a striped roof and a bowl of pink fluff. */
function flossCart(x: number, base: number): string {
  const body = '#FFC7DC';
  const bl = darken(body, 0.32);
  let a = tshadow(x, base, 74, 7);
  // roof on two poles
  a += path(`M${x - 56} ${base - 44}V${base - 150}M${x + 56} ${base - 44}V${base - 150}`, 'none', stroke(T.woodLine, 6)) + path(`M${x - 56} ${base - 44}V${base - 150}M${x + 56} ${base - 44}V${base - 150}`, 'none', stroke('#FFFFFF', 2.6));
  // bowl with fluff
  a += circle(x - 16, base - 96, 18, '#FFD9E8', stroke('#E59ABB', 2.6)) + circle(x + 8, base - 102, 20, '#FFD9E8', stroke('#E59ABB', 2.6)) + circle(x + 28, base - 94, 15, '#DCEBFF', stroke('#9FB8E6', 2.6));
  a += path(`M${x - 40} ${base - 86}H${x + 40}L${x + 32} ${base - 70}H${x - 32}Z`, '#E3E8F5', stroke('#8D93B9', 2.8));
  // wagon body
  a += rect(x - 66, base - 72, 132, 46, 8, body, stroke(bl, 3.4));
  a += rect(x - 58, base - 64, 116, 30, 6, lighten(body, 0.4), stroke(bl, 2.2));
  for (let i = 0; i < 5; i++) a += circle(x - 44 + i * 22, base - 49, 5, i % 2 ? T.brights[2] : T.brights[1], stroke(darken(i % 2 ? T.brights[2] : T.brights[1], 0.3), 1.8));
  for (const wx of [-42, 42]) a += circle(x + wx, base - 18, 17, '#FFFFFF', stroke('#6E64A6', 5)) + circle(x + wx, base - 18, 5, T.gold, stroke(T.goldDeep, 1.8)) + path(`M${x + wx - 12} ${base - 18}H${x + wx + 12}M${x + wx} ${base - 30}V${base - 6}`, 'none', stroke('#B9AED8', 2));
  // scalloped striped roof
  const top = base - 176;
  const eave = base - 146;
  for (let i = 0; i < 6; i++) {
    const x0 = x - 78 + 26 * i;
    const c = i % 2 ? '#FFFFFF' : T.brights[0];
    a += path(`M${x - 60 + 20 * i} ${top}H${x - 40 + 20 * i}L${x0 + 26} ${eave}H${x0}Z`, c);
    a += path(`M${x0} ${eave}A13 13 0 0 0 ${x0 + 26} ${eave}Z`, c, stroke(darken(c === '#FFFFFF' ? '#E59ABB' : c, 0.25), 2.2));
  }
  a += path(`M${x - 60} ${top}H${x + 60}L${x + 78} ${eave}H${x - 78}Z`, 'none', stroke(darken(T.brights[0], 0.3), 3));
  a += circle(x, top - 14, 13, '#FFD9E8', stroke('#E59ABB', 2.6)) + circle(x - 8, top - 8, 9, '#FFD9E8') + path(`M${x} ${top}V${top - 4}`, 'none', stroke('#B9AED8', 3));
  return a;
}

/** A striped popcorn tub tipped over on the grass at (x, base), spilling popcorn to the right. */
function spiltPopcorn(x: number, base: number): string {
  let a = tshadow(x + 10, base, 34, 4);
  const pops: Array<[number, number]> = [
    [24, -6],
    [34, -4],
    [44, -7],
    [30, -12],
    [54, -4],
    [40, -14],
  ];
  for (const [px, py] of pops) a += circle(x + px, base + py, 5, '#FFF6D8', stroke('#E2B85C', 1.8)) + circle(x + px - 1.5, base + py - 1.5, 1.6, '#FFFFFF');
  let tub = path('M-12 -16L12 -16L9 16H-9Z', '#FFFFFF', stroke('#D9849A', 2.4));
  tub += path('M-5 -16L-4 16M4 -16L3 16', 'none', stroke(T.brights[0], 5));
  tub += path('M-12 -16L12 -16L9 16H-9Z', 'none', stroke('#D9849A', 2.4)) + ellipse(0, -16, 12, 3.4, '#FFF6D8', stroke('#D9849A', 2));
  a += `<g transform="translate(${x} ${base - 9}) rotate(-78)">${tub}</g>`;
  return a;
}

/** A tall striped pole with a gold knob (holds the lights). */
const lightPole = (x: number, top: number, base: number): string =>
  tshadow(x, base, 12, 3) + path(`M${x} ${base}V${top}`, 'none', stroke('#6E64A6', 8)) + path(`M${x} ${base}V${top}`, 'none', { ...stroke('#FFFFFF', 4), 'stroke-dasharray': '8 8' }) + circle(x, top - 4, 7, T.gold, stroke(T.goldDeep, 2.4));

/** One horse of the carousel with its gold pole and (optionally) a rider sitting on it. */
function ride(i: number, color: string, mane: string, saddle: string, rider = ''): string {
  const [hx, hy] = horseAt(i);
  const pole = `M${n(hx)} ${n(CB - 190 * CS)}V${n(CB - 30 * CS)}`;
  return path(pole, 'none', stroke(T.goldDeep, 6.5)) + path(pole, 'none', { ...stroke(T.gold, 3.6), 'stroke-dasharray': '6 4' }) + rider + carouselHorse(hx, hy, HS, { color, mane, saddle });
}

/** Points along the bunting from a pole to the carousel's rim. */
const BUNT_L = { x0: POLE_L[0], y0: POLE_L[1] + 26, x1: RIM_L + 6, y1: RIM_Y + 8, sag: 26 };
const BUNT_R = { x0: RIM_R - 6, y0: RIM_Y + 8, x1: POLE_R[0], y1: POLE_R[1] + 26, sag: 26 };
const BUNT_COLS = [T.flags[0], T.flags[1], T.flags[2], T.flags[0], T.flags[1], T.flags[2]];
/** In the changed picture the pattern on the right string breaks. */
const BUNT_COLS_B = [T.flags[0], T.flags[1], T.flags[2], T.flags[2], T.flags[0], T.flags[1]];

/* ------------------------------------------------------------------ level */

const bunchPts = (k: number): Point[] => BUNCH.slice(0, k).map(([x, y]) => [x, y] as Point);

export const level7: Level = {
  id: 'ct-7',
  title: 'Carousel Fair',
  findCount: 5,
  bigCount: 8,
  differences: [
    {
      id: 'balloon',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'ellipse', cx: BIG_BALLOON[0], cy: BIG_BALLOON[1] - 4, rx: 54, ry: 54 },
      label: 'Pink or blue balloon?',
      say: 'The big balloon is pink… and blue!',
    },
    {
      id: 'bunch',
      kind: 'count',
      theme: 'counting',
      hit: {
        type: 'poly',
        points: [
          [92, 330],
          [238, 330],
          [238, 462],
          [192, 462],
          [184, 502],
          [150, 502],
          [146, 462],
          [92, 462],
        ],
      },
      label: '4 balloons and 5 balloons',
      say: 'Four party balloons… and five!',
      count: { a: bunchPts(4), b: bunchPts(5) },
    },
    {
      id: 'topper',
      kind: 'shape',
      theme: 'shapes',
      hit: { type: 'circle', cx: CX, cy: APEX_Y - 36, r: 36 },
      label: 'Star or heart on top?',
      say: 'A star on top… and a heart on top!',
    },
    {
      id: 'goggles',
      kind: 'position',
      theme: 'position',
      hit: { type: 'ellipse', cx: TOCK[0], cy: TOCK[1] - 106, rx: 50, ry: 40 },
      label: 'Goggles up or goggles down?',
      say: 'Tock wears his goggles up… and down over his eyes!',
    },
    {
      id: 'horse',
      kind: 'color',
      theme: 'colors',
      hit: {
        type: 'poly',
        points: [
          [448, 346],
          [470, 332],
          [530, 336],
          [552, 300],
          [600, 296],
          [604, 344],
          [572, 356],
          [574, 428],
          [450, 428],
          [440, 380],
        ],
      },
      label: 'White or lilac horse?',
      say: 'A white horse… and a lilac horse!',
    },
    // big-kid set
    {
      id: 'ducklings',
      kind: 'direction',
      theme: 'left-right',
      hit: { type: 'rect', x: 440, y: 524, w: 150, h: 58 },
      label: 'Ducklings go left or right?',
      say: 'The ducklings march to the right… and to the left!',
    },
    {
      id: 'bunting',
      kind: 'pattern',
      theme: 'patterns',
      hit: { type: 'rect', x: 620, y: 230, w: 150, h: 70 },
      label: 'Flag pattern mix-up',
      say: 'Pink, blue, yellow… oops, the flag pattern is mixed up!',
    },
    {
      id: 'floss',
      kind: 'size',
      theme: 'size',
      hit: { type: 'circle', cx: FLOSS[0], cy: FLOSS[1], r: 40 },
      label: 'Big or small candy floss?',
      say: 'A big candy floss… and a small one!',
    },
    // replay extra
    {
      id: 'far-balloon',
      kind: 'add',
      theme: 'memory',
      hit: { type: 'rect', x: FAR_BALLOON[0] - 32, y: FAR_BALLOON[1] - 34, w: 64, h: 76 },
      label: 'Tiny balloon or empty sky?',
      say: 'Look, a tiny balloon far away!',
    },
  ],
  draw(c) {
    let s = defs(castleTownDefs());

    /* sky, sun and the countryside far away */
    s += sky('day');
    s += sun(62, 60, 26, 'happy');
    s += cloud(318, 58, 0.36) + cloud(756, 168, 0.3, { opacity: 0.9 }) + cloud(250, 240, 0.28, { opacity: 0.8 });
    s += alps(300, { seed: 5, height: 120, peaks: [[120, 196, 130], [330, 214, 130], [560, 190, 150], [760, 206, 130]] });
    s += hills(336, { seed: 3, trees: 5, amp: 22 });
    s += farTown(360, { seed: 6, height: 44 });
    s += meadow(398, { seed: 8, wave: 10, flowers: [T.brights[0], '#FFFFFF', T.brights[1]] });

    /* hot-air balloons */
    const [bx, by, bs] = BIG_BALLOON;
    s += hotAirBalloon(bx, by, bs, { colors: c.pick('balloon', [T.brights[0], '#FFFFFF', T.brights[1]], ['#7FC8FF', '#FFFFFF', T.brights[1]]), gores: 6, sandbags: 2 });
    s += hotAirBalloon(RIGHT_BALLOON[0], RIGHT_BALLOON[1], RIGHT_BALLOON[2], { colors: [T.brights[4], '#FFFFFF'], pattern: 'hearts', flag: T.flags[0] });
    if (c.on('far-balloon')) s += hotAirBalloon(FAR_BALLOON[0], FAR_BALLOON[1], FAR_BALLOON[2], { colors: [T.brights[3], '#FFF4C8'], pattern: 'zigzag' });


    /* light poles + strings of lights to the carousel top */
    s += lightPole(POLE_L[0], POLE_L[1], 470) + lightPole(POLE_R[0], POLE_R[1], 470);
    s += stringLights(POLE_L[0], POLE_L[1], CX - 8, APEX_Y + 6, 46, 9, { lit: true, colors: ['#FFF2B0', '#FFD3E2', '#D3EBFF'] });
    s += stringLights(CX + 8, APEX_Y + 6, POLE_R[0], POLE_R[1], 46, 9, { lit: true, colors: ['#D3EBFF', '#FFF2B0', '#FFD3E2'] });

    /* tent and cart */
    s += tent(108, 448, 172, 168, T.brights[3], '#FFFFFF');
    s += flossCart(724, 486);

    /* the carousel */
    s += carousel(CX, CB, CS, { a: T.brights[0], b: '#FFFFFF', horses: [], lit: true, topper: false, panels: 10 });
    const topY = APEX_Y - 34;
    s += path(`M${CX} ${n(APEX_Y - 10)}V${n(topY + 10)}`, 'none', stroke(T.goldDeep, 4));
    s += c.on('topper') ? heart(CX, topY, 24, '#FF7F9E', stroke('#C2506E', 3.4)) + shine(CX - 9, topY - 7, 5, 3) : star(CX, topY, 26, T.gold, { outline: T.goldDeep, width: 3.4, inner: 0.5 }) + shine(CX - 7, topY - 8, 4, 2.6);

    /* the riders */
    const [h0x, h0y] = horseAt(0);
    const [h1x, h1y] = horseAt(1);
    const [h2x, h2y] = horseAt(2);
    s += ride(0, '#FFE3EE', T.brights[3], T.brights[2], biscotti(h0x - 6, h0y + 14, { s: 0.52, pose: 'wave', mood: 'joy', hat: 'short', shadow: false }));
    s += ride(2, c.pick('horse', '#FFFFFF', '#D8C6FF'), T.brights[0], T.brights[1], ember(h2x - 6, h2y + 14, { s: 0.55, pose: 'cheer', mood: 'joy', shadow: false, wings: 'folded' }));
    s += ride(1, '#E3F0FF', T.brights[1], T.brights[0], waddles(h1x - 6, h1y + 16, { s: 0.56, pose: 'cheer', mood: 'joy', shadow: false, shield: false, cape: T.brights[0] }));

    /* bunting from the poles to the carousel */
    s += garland(BUNT_L.x0, BUNT_L.y0, BUNT_L.x1, BUNT_L.y1, BUNT_L.sag, BUNT_COLS, { size: 26 });
    s += garland(BUNT_R.x0, BUNT_R.y0, BUNT_R.x1, BUNT_R.y1, BUNT_R.sag, c.pick('bunting', BUNT_COLS, BUNT_COLS_B), { size: 26 });

    /* Flora the balloon seller */
    s += flora(FLORA[0], FLORA[1], { s: FLORA[2], pose: 'wave', carry: 'none', mood: 'happy', hat: '#F5D3A8' });
    const k = c.pick('bunch', 4, 5);
    let strings = '';
    for (const [x, y] of BUNCH.slice(0, k)) strings += `M${HAND[0]} ${HAND[1]}Q${n((x + HAND[0]) / 2 + 6)} ${n((y + HAND[1]) / 2)} ${x} ${n(y + 27)}`;
    s += path(strings, 'none', stroke('#8E7BB8', 1.6));
    s += BUNCH.slice(0, k).map(([x, y, col]) => partyBalloon(x, y, col)).join('');

    /* Tock with his candy floss */
    s += tock(TOCK[0], TOCK[1], { s: TOCK[2], pose: 'wave', flip: true, mood: 'joy', goggles: c.pick('goggles', 'up', 'down'), vest: T.shutters[2], bowtie: T.brights[1] });
    const fr = c.pick('floss', 32, 20);
    s += candyFloss(FLOSS[0], FLOSS[1] + (32 - fr) * 0.6, fr, '#FFB8D6', TOCK[0] - 75, TOCK[1] - 106);

    /* the duckling parade and a couple of pigeons */
    const [dx, dy, dk, ds] = DUCKS;
    s += c.on('ducklings') ? ducklingLine(dx - (dk - 1) * DUCK_GAP * ds, dy, dk, { s: ds, gap: DUCK_GAP, flip: true }) : ducklingLine(dx, dy, dk, { s: ds, gap: DUCK_GAP });
    s += spiltPopcorn(212, 576);
    s += pigeon(306, 570, 0.72, { pose: 'peck', flip: true }) + pigeon(350, 584, 0.68, { flip: true });

    /* twinkles */
    s += sparkle(CX - 190, RIM_Y - 30, 8, '#FFF3C8') + sparkle(CX + 196, RIM_Y - 20, 7, '#FFF3C8') + sparkle(CX + 70, APEX_Y - 10, 6) + sparkle(CX - 80, APEX_Y + 4, 6);
    return s;
  },
  sticker: {
    id: 'st-ct-7',
    name: 'Merry-Go-Waddles',
    draw: () =>
      defs(castleTownDefs()) +
      circle(100, 104, 84, '#FFE6EE') +
      circle(100, 104, 84, 'none', { ...stroke('#FF9FB8', 6), 'stroke-dasharray': '2 12' }) +
      path('M100 16V188', 'none', stroke(T.goldDeep, 8)) +
      path('M100 16V188', 'none', { ...stroke(T.gold, 4.6), 'stroke-dasharray': '7 5' }) +
      waddles(90, 140, { s: 0.62, pose: 'cheer', mood: 'joy', shadow: false, shield: false, cape: T.brights[0] }) +
      carouselHorse(100, 126, 1.7, { color: '#E3F0FF', mane: T.brights[1], saddle: T.brights[0] }) +
      sparkle(30, 46, 9, '#FFF3C8') +
      sparkle(172, 60, 8) +
      sparkle(168, 164, 7, '#FFF3C8'),
  },
};
