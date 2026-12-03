/**
 * Level 3 — Tulip Windmill Fields.
 * Out in the countryside beyond the town: stripes of colourful tulips run all the way to the
 * snowy alps, two windmills turn in the breeze, a row of ducklings paddles along the ditch and
 * Flora the hedgehog picks tulips while her bicycle waits with a basket full of flowers.
 */
import type { Level, Point } from '../../core/types.ts';
import { darken, defs, ellipse, g, n, path, rainbow, rect, sparkle, stroke, url } from '../../art/kit.ts';
import { ducklingLine, ducklingPoints, flora } from './characters.ts';
import { T, alps, bicycle, castleTownDefs, cloud, hills, sun, timberHouse, tulip, tulipField, windmill, windmillHub } from './props.ts';

/* ------------------------------------------------------------------ layout */

const HORIZON = 244;
const DITCH: [number, number] = [418, 452];
const BIG: [number, number, number] = [620, 414, 0.95];
const SMALL: [number, number, number] = [118, 306, 0.5];
const BIG_HUB = windmillHub(BIG[0], BIG[1], BIG[2]);
const SMALL_HUB = windmillHub(SMALL[0], SMALL[1], SMALL[2]);
const RAINBOW: [number, number, number] = [360, HORIZON - 4, 124];
const HEART_CLOUD: [number, number] = [714, 76];
const BIKE: [number, number, number] = [152, 590, 1.15];
const FLORA: [number, number, number] = [450, 592, 1.3];
const DUCKS: [number, number, number] = [750, 438, 0.95];
const DUCK_GAP = 44;

const duckPts = (k: number): Point[] => ducklingPoints(DUCKS[0], DUCKS[1], k, { s: DUCKS[2], gap: DUCK_GAP, swim: true }).map(([x, y]) => [x + 4, y - 10] as Point);

/* ------------------------------------------------------------------ local helpers */

const ringD = (cx: number, cy: number, r: number): string => `M${n(cx - r)} ${n(cy)}a${n(r)} ${n(r)} 0 1 0 ${n(r * 2)} 0a${n(r)} ${n(r)} 0 1 0 ${n(-r * 2)} 0Z`;
const lineOf = (c: string): string => (c.toUpperCase() === '#FFFFFF' || c.toUpperCase() === '#FFF4F8' ? '#B9AED8' : darken(c, 0.32));

/** Tulip head outline (closed cup with three points) centred on (hx, hy), scale k — same shape as tulip(). */
const headD = (hx: number, hy: number, k: number): string =>
  `M${n(hx - 10 * k)} ${n(hy - 12 * k)}C${n(hx - 12 * k)} ${n(hy - 2 * k)} ${n(hx - 8 * k)} ${n(hy + 6 * k)} ${n(hx)} ${n(hy + 6 * k)}C${n(hx + 8 * k)} ${n(hy + 6 * k)} ${n(hx + 12 * k)} ${n(hy - 2 * k)} ${n(hx + 10 * k)} ${n(hy - 12 * k)}L${n(hx + 5 * k)} ${n(hy - 7 * k)}L${n(hx)} ${n(hy - 16 * k)}L${n(hx - 5 * k)} ${n(hy - 7 * k)}Z`;

/**
 * A row of tulips standing on `base` from x0 to x1, batched into a handful of paths (stems,
 * leaves, one path per head colour, shines). Looks like tulipRow() at a fraction of the cost.
 */
function tulipBed(x0: number, x1: number, base: number, k: number, gap: number, colors: string[], o: { leaves?: boolean; seed?: number } = {}): string {
  let stems = '';
  let leaves = '';
  let shines = '';
  const heads = new Map<string, string>();
  const count = Math.floor((x1 - x0) / gap) + 1;
  const sd = o.seed ?? 3;
  for (let i = 0; i < count; i++) {
    const x = x0 + i * gap + (((i * 7 + sd) % 5) - 2) * gap * 0.06;
    const lean = (((i * 13 + sd * 3) % 7) - 3) * 1.3 * k;
    const hx = x + lean;
    const hy = base - 46 * k;
    stems += `M${n(x)} ${base}Q${n(x + lean * 0.2)} ${n(base - 24 * k)} ${n(hx)} ${n(hy + 4 * k)}`;
    if (o.leaves !== false && i % 2 === 0) leaves += `M${n(x - 1)} ${n(base - 2 * k)}C${n(x - 14 * k)} ${n(base - 10 * k)} ${n(x - 16 * k)} ${n(base - 26 * k)} ${n(x - 12 * k)} ${n(base - 34 * k)}C${n(x - 6 * k)} ${n(base - 24 * k)} ${n(x - 2 * k)} ${n(base - 14 * k)} ${n(x - 1)} ${n(base - 2 * k)}ZM${n(x + 1)} ${n(base - 4 * k)}C${n(x + 12 * k)} ${n(base - 12 * k)} ${n(x + 14 * k)} ${n(base - 22 * k)} ${n(x + 12 * k)} ${n(base - 28 * k)}C${n(x + 6 * k)} ${n(base - 20 * k)} ${n(x + 3 * k)} ${n(base - 12 * k)} ${n(x + 1)} ${n(base - 4 * k)}Z`;
    const col = colors[i % colors.length];
    heads.set(col, (heads.get(col) ?? '') + headD(hx, hy, k));
    if (k > 0.45) shines += ringD(hx - 5 * k, hy - 4 * k, 2.4 * k);
  }
  let s = path(stems, 'none', stroke(T.leafLine, 5 * k + 0.6)) + path(stems, 'none', stroke(T.leaf, 2.4 * k));
  if (leaves) s += path(leaves, T.leaf, stroke(T.leafLine, Math.max(1.4, 2.2 * k)));
  for (const [col, d] of heads) s += path(d, col, stroke(lineOf(col), Math.max(1.4, 2.4 * k)));
  if (shines) s += path(shines, '#FFFFFF', { opacity: 0.55 });
  return s;
}

/** A soft heart-shaped cloud centred on (x, y), ≈ 100 wide at s = 1. */
function heartCloud(x: number, y: number, s: number): string {
  const d = (dy: number) =>
    `M0 ${38 + dy}C-30 ${22 + dy} -62 ${4 + dy} -58 ${-18 + dy}C-54 ${-40 + dy} -22 ${-44 + dy} 0 ${-20 + dy}C22 ${-44 + dy} 54 ${-40 + dy} 58 ${-18 + dy}C62 ${4 + dy} 30 ${22 + dy} 0 ${38 + dy}Z`;
  const a = path(d(6), '#E4ECFF') + path(d(0), '#FFFFFF') + ellipse(-30, -22, 12, 6, '#FFFFFF', { opacity: 0.9, transform: 'rotate(-25 -30 -22)' }) + ellipse(34, -8, 9, 4, '#E4ECFF', { opacity: 0.8 });
  return g(a, { transform: `translate(${n(x)} ${n(y)}) scale(${n(s)})` });
}

/** The ditch: a strip of water with grassy banks, reeds and shimmer. */
function ditch(): string {
  const [t, b] = DITCH;
  let s = path(`M-10 ${t}Q200 ${t - 6} 400 ${t}T810 ${t}V${b}Q600 ${b + 6} 400 ${b}T-10 ${b}Z`, url('ctWater'));
  s += path(`M-10 ${t}Q200 ${t - 6} 400 ${t}T810 ${t}`, 'none', stroke(T.grassLine, 4));
  s += path(`M-10 ${t + 4}Q200 ${t - 2} 400 ${t + 4}T810 ${t + 4}`, 'none', { ...stroke('#E3FAFC', 4), opacity: 0.7 });
  s += path('M40 436q12 -4 24 0M200 444q14 -4 28 0M330 432q12 -4 24 0M470 442q14 -4 28 0', 'none', { ...stroke('#FFFFFF', 3), opacity: 0.75 });
  // reeds and cattails
  let reeds = '';
  let tails = '';
  for (const [rx, h] of [
    [512, 40],
    [522, 52],
    [532, 36],
    [782, 44],
    [792, 34],
  ] as const) {
    reeds += `M${rx} ${b + 2}Q${rx - 2} ${b - h * 0.5} ${rx + 2} ${b - h}`;
    if (h > 38) tails += `M${rx + 2} ${b - h + 2}v-14`;
  }
  s += path(reeds, 'none', stroke(T.leafLine, 4)) + path(reeds, 'none', stroke(T.leaf, 2));
  s += path(tails, 'none', stroke('#8A5638', 7)) + path(tails, 'none', stroke('#B57C55', 4));
  return s;
}

/** A simple wooden field fence from x0 to x1 standing on base. */
function fence(x0: number, x1: number, base: number): string {
  let d = '';
  for (let x = x0; x <= x1; x += 44) d += `M${x} ${base}V${base - 34}`;
  d += `M${x0 - 6} ${base - 26}H${x1 + 6}M${x0 - 6} ${base - 12}H${x1 + 6}`;
  return path(d, 'none', stroke(T.woodLine, 7)) + path(d, 'none', stroke(T.wood, 3.6));
}

/** A little pastel butterfly at (x, y). */
function butterfly(x: number, y: number, s: number, color: string, rot = 0): string {
  const ln = darken(color, 0.32);
  const a =
    path('M0 0C-8 -16 -22 -16 -20 -4C-19 4 -8 4 0 0ZM0 0C8 -16 22 -16 20 -4C19 4 8 4 0 0Z', color, stroke(ln, 2)) +
    path('M0 1C-6 6 -14 12 -10 16C-6 18 -2 10 0 1ZM0 1C6 6 14 12 10 16C6 18 2 10 0 1Z', '#FFF3C8', stroke(ln, 1.8)) +
    path('M0 -6V8M0 -6L-4 -14M0 -6L4 -14', 'none', stroke('#5E5383', 2));
  return g(a, { transform: `translate(${n(x)} ${n(y)}) rotate(${rot}) scale(${n(s)})` });
}

/* ------------------------------------------------------------------ level */

export const level3: Level = {
  id: 'ct-3',
  title: 'Tulip Windmill Fields',
  findCount: 4,
  bigCount: 6,
  differences: [
    {
      id: 'sails',
      kind: 'pattern',
      theme: 'patterns',
      hit: { type: 'circle', cx: BIG_HUB[0], cy: BIG_HUB[1], r: 116 },
      label: 'Criss-cross or striped sails?',
      say: 'Criss-cross sails… and stripy sails!',
    },
    {
      id: 'ducklings',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 594, y: 391, w: 184, h: 67 },
      label: '3 ducklings and 4 ducklings',
      say: 'Three ducklings… and four ducklings!',
      count: { a: duckPts(3), b: duckPts(4) },
    },
    {
      id: 'rainbow',
      kind: 'add',
      theme: 'weather',
      hit: { type: 'rect', x: RAINBOW[0] - RAINBOW[2] - 4, y: RAINBOW[1] - RAINBOW[2] - 6, w: RAINBOW[2] * 2 + 8, h: RAINBOW[2] + 6 },
      label: 'Rainbow or no rainbow?',
      say: 'Look, a rainbow over the fields!',
    },
    {
      id: 'bike',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'rect', x: BIKE[0] - 92, y: BIKE[1] - 104, w: 184, h: 98 },
      label: 'Blue bike or pink bike?',
      say: 'A blue bicycle… and a pink bicycle!',
    },
    // big-kid set
    {
      id: 'cloud',
      kind: 'shape',
      theme: 'shapes',
      hit: { type: 'ellipse', cx: HEART_CLOUD[0], cy: HEART_CLOUD[1] + 2, rx: 62, ry: 50 },
      label: 'Puffy cloud or heart cloud?',
      say: 'A puffy cloud… and a heart-shaped cloud!',
    },
    {
      id: 'small-sails',
      kind: 'position',
      theme: 'shapes',
      hit: { type: 'circle', cx: SMALL_HUB[0], cy: SMALL_HUB[1], r: 66 },
      label: 'Sails like + or like x?',
      say: 'The little windmill’s sails make a plus… and an x!',
    },
    // replay extra
    {
      id: 'hat',
      kind: 'remove',
      theme: 'memory',
      hit: { type: 'rect', x: FLORA[0] - 66, y: FLORA[1] - 186, w: 132, h: 70 },
      label: 'Sun hat or no sun hat?',
      say: 'Flora wears her sun hat… and now she doesn’t!',
    },
  ],
  draw(c) {
    let s = defs(castleTownDefs());

    /* sky */
    s += rect(0, 0, 800, 600, 0, url('ctSky'));
    s += sun(78, 74, 32, 'happy');
    s += cloud(256, 62, 0.42) + cloud(512, 40, 0.32, { opacity: 0.92 });
    s += c.on('cloud') ? heartCloud(HEART_CLOUD[0], HEART_CLOUD[1], 0.86) : cloud(HEART_CLOUD[0] + 4, HEART_CLOUD[1] + 4, 0.56);
    s += path('M420 40q6 -6 12 0q6 -6 12 0M452 58q5 -5 10 0q5 -5 10 0M168 128q5 -5 10 0q5 -5 10 0', 'none', stroke('#8E7BB8', 2.6));

    /* far away: alps, the rainbow, rolling hills and striped fields */
    s += alps(HORIZON, { seed: 9, height: 150, peaks: [[40, 120, 130], [210, 140, 150], [420, 110, 170], [640, 132, 160], [800, 116, 140]] });
    if (c.on('rainbow')) s += rainbow(RAINBOW[0], RAINBOW[1], RAINBOW[2], 9, undefined, 0.9);
    s += hills(HORIZON + 6, { seed: 3, trees: 6, amp: 18 });
    s += tulipField(-40, 266, 880, 84, { seed: 4, slant: 0, colors: [T.tulips[0], T.tulips[1], T.tulips[3], T.tulips[2], T.tulips[5]] });
    s += timberHouse(292, 300, 0.26, { wall: T.plaster, roof: T.roofs[1], boxes: false, shutters: T.shutters[2], chimney: true, smoke: true });

    /* the little windmill on the left */
    s += windmill(SMALL[0], SMALL[1], SMALL[2], { sails: 4, angle: c.pick('small-sails', 0, 45), body: T.walls[3], roof: T.roofs[0], sailPattern: 'cloth', balcony: false });

    /* middle field: rows of tulips (one colour per row) */
    s += rect(-10, 348, 820, DITCH[0] - 340, 0, url('ctGrass'));
    s += tulipBed(-6, 806, 362, 0.3, 10, [T.tulips[3]], { leaves: false, seed: 1 });
    s += tulipBed(-6, 806, 380, 0.36, 12, [T.tulips[1]], { leaves: false, seed: 2 });
    s += tulipBed(-6, 806, 402, 0.42, 14, [T.tulips[5]], { leaves: false, seed: 4 });

    /* the big windmill */
    s += windmill(BIG[0], BIG[1], BIG[2], { sails: 4, angle: 20, body: '#FFE3D6', roof: T.roofs[2], door: T.shutters[0], sailPattern: c.pick('sails', 'lattice', 'striped') });

    /* the ditch with the ducklings */
    s += ditch();
    s += ducklingLine(DUCKS[0], DUCKS[1], c.pick('ducklings', 3, 4), { s: DUCKS[2], gap: DUCK_GAP, swim: true });

    /* near field */
    s += path(`M-10 ${DITCH[1]}Q200 ${DITCH[1] + 6} 400 ${DITCH[1]}T810 ${DITCH[1]}V610H-10Z`, url('ctGrass'));
    s += path(`M-10 ${DITCH[1]}Q200 ${DITCH[1] + 6} 400 ${DITCH[1]}T810 ${DITCH[1]}`, 'none', stroke(T.grassDeep, 3.4));
    s += fence(18, 290, DITCH[1] + 6);
    s += tulipBed(-6, 806, 486, 0.52, 20, [T.tulips[0]], { seed: 5 });
    s += tulipBed(4, 806, 518, 0.64, 25, [T.tulips[1]], { seed: 6 });
    s += tulipBed(-6, 806, 556, 0.8, 32, [T.tulips[3]], { seed: 7 });

    /* the bicycle and Flora picking tulips */
    s += bicycle(BIKE[0], BIKE[1], BIKE[2], { frame: c.pick('bike', '#7FB8F0', '#F28DB2'), seat: '#8E6AB8', basket: 'flowers', flowers: [T.tulips[0], T.tulips[1], '#FFFFFF', T.tulips[3]] });
    const picked = tulip(57, -78, 0.72, T.tulips[5], { leaves: false, lean: 6 });
    s += flora(FLORA[0], FLORA[1], { s: FLORA[2], pose: 'wave', mood: 'joy', hat: c.on('hat') ? false : '#F5D3A8', carry: 'basket', flowers: [T.tulips[0], T.tulips[3], T.tulips[1], T.tulips[5], '#FFFFFF'], dress: '#FFC9DA', dressDots: '#FFFFFF', holding: picked });

    /* big tulips at the front corners */
    s += tulipBed(586, 800, 610, 1.2, 36, [T.tulips[2], T.tulips[0]], { seed: 8 });
    s += tulipBed(8, 44, 612, 1.1, 36, [T.tulips[1]], { seed: 9 });

    /* butterflies and twinkles */
    s += butterfly(596, 522, 0.9, '#C9B4FF', -12) + butterfly(300, 404, 0.7, '#FFB8D6', 10);
    s += sparkle(330, 192, 6, '#FFF3C8') + sparkle(520, 312, 5) + sparkle(260, 560, 6);
    return s;
  },
  sticker: {
    id: 'st-ct-3',
    name: 'Tulip Windmill',
    draw: () =>
      defs(castleTownDefs()) +
      ellipse(100, 186, 76, 10, '#6E5B9C', { opacity: 0.14 }) +
      windmill(100, 184, 0.58, { sails: 4, angle: 20, body: '#FFE3D6', roof: T.roofs[2], door: T.shutters[0], sailPattern: 'striped', balcony: true }) +
      tulipBed(40, 160, 196, 0.62, 20, [T.tulips[0], T.tulips[1], T.tulips[3]], { seed: 2 }) +
      sparkle(34, 44, 8, '#FFF3C8') +
      sparkle(172, 42, 7),
  },
};
