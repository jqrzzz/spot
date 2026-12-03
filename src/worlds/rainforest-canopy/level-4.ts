/**
 * Level 4 — Fruit Market in the Canopy.
 * High up in the treetops a big wooden deck becomes a market. Mango the toucan sells ripe mangoes
 * and passion fruit under a striped awning, Bongo the capybara runs the banana-and-papaya stall,
 * and Luna and Pepper swap fruit in the middle of the deck. Snooze naps hanging from the bunting
 * vine, parrots fly past and a rope ladder dangles down into the misty forest far below.
 * Practises colours, counting, memory, matching, patterns, left & right and big & small.
 */
import type { Level, Point } from '../../core/types.ts';
import { circle, darken, defs, ellipse, lighten, linear, n, path, rect, sparkle, stroke, url } from '../../art/kit.ts';
import { bongo, butterfly, luna, mango, parrot, pepper, snooze, zip } from './characters.ts';
import {
  J,
  bananaBunch,
  blossom,
  bromeliad,
  bunting,
  cacaoPod,
  farCanopy,
  fruitBasket,
  jshadow,
  jungleDefs,
  jungleSky,
  jungleTree,
  leaflet,
  liana,
  mangoFruit,
  mist,
  mountains,
  orchid,
  papaya,
  passionFruit,
  place,
  ropeLadder,
  sagPoint,
  sun,
} from './props.ts';

/* ------------------------------------------------------------------ layout */

/** The market deck: back edge, front edge (characters stand between them). */
const DECK_BACK = 392;
const DECK_FRONT = 500;

/** Mango's stall (left): awning span and counter. */
const STALL_L = { x0: 64, x1: 300, top: 238, bottom: 298, counter: 404 };
/** Bongo's fruit rack (right). */
const RACK = { x0: 566, x1: 740, bar: 268 };

/** Mango's pyramid of mangoes on the counter (count difference): bottom row of 3, then 1 or 2 on top. */
const PILE_X = 122;
const PILE_Y = 404;
const PILE_R = 17;
const pileSpots = (count: number): Point[] => {
  const row: Point[] = [-36, 0, 36].map((dx) => [PILE_X + dx, PILE_Y - 14] as Point);
  const top: Point[] = count > 4 ? [[PILE_X - 18, PILE_Y - 40], [PILE_X + 18, PILE_Y - 40]] : [[PILE_X, PILE_Y - 40]];
  return [...row, ...top];
};

/** The liana strung between the two trees: the bunting hangs from it and so does Snooze. */
const LIANA: [number, number, number, number] = [54, 112, 746, 104];
const LIANA_SAG = 22;
const SNOOZE_T = 0.636;
const SNOOZE_S = 0.7;

const MANGO: [number, number, number] = [204, 438, 0.74];
const BONGO: [number, number, number] = [640, 474, 0.64];
const LUNA: [number, number, number] = [350, 494, 0.78];
const PEPPER: [number, number, number] = [470, 496, 0.62];

/** The flying parrot (direction difference). */
const PARROT: [number, number] = [600, 60];

/** Bunting flags on the liana (drawn 1.5× so the flags are big). */
const BUNT_K = 1.5;
const BUNT_FLAGS = 11;



/* ------------------------------------------------------------------ local helpers */

/** A striped market awning with a scalloped valance. */
function awning(x0: number, x1: number, top: number, bottom: number, stripe: string, k = 8): string {
  const base = '#FFF8EC';
  const ln = darken(stripe, 0.42);
  const inset = 20;
  const vy = bottom - 18;
  const tx = (t: number): number => x0 + inset + (x1 - x0 - 2 * inset) * t;
  const bx = (t: number): number => x0 + (x1 - x0) * t;
  let s = '';
  // roof panel (slight arch on top)
  const roof = `M${n(tx(0))} ${top + 6}Q${n((x0 + x1) / 2)} ${top - 12} ${n(tx(1))} ${top + 6}L${n(bx(1))} ${vy}H${n(bx(0))}Z`;
  s += path(roof, base);
  for (let i = 0; i < k; i += 2) {
    const t0 = i / k;
    const t1 = (i + 1) / k;
    const arch = (t: number): number => top + 6 - 18 * 4 * t * (1 - t) * 0.5;
    s += path(`M${n(tx(t0))} ${n(arch(t0))}L${n(tx(t1))} ${n(arch(t1))}L${n(bx(t1))} ${vy}L${n(bx(t0))} ${vy}Z`, stripe);
  }
  s += path(roof, 'none', stroke(ln, 3.6));
  // valance: one scallop per stripe
  for (let i = 0; i < k; i++) {
    const l = bx(i / k);
    const r = bx((i + 1) / k);
    const w = r - l;
    s += path(`M${n(l)} ${vy}H${n(r)}V${vy + 6}A${n(w / 2)} ${n(w * 0.36)} 0 0 1 ${n(l)} ${vy + 6}Z`, i % 2 ? base : stripe, stroke(ln, 3));
  }
  s += path(`M${n(tx(0.08))} ${top + 10}Q${n(x0 + 30)} ${top + 30} ${n(x0 + 24)} ${vy - 8}`, 'none', { ...stroke('#FFFFFF', 4), opacity: 0.5 });
  s += circle((x0 + x1) / 2, top - 6, 6, J.lemon, stroke(darken(J.lemon, 0.34), 2.6));
  return s;
}

/** A wooden pole from (x, y0) down to (x, y1). */
const pole = (x: number, y0: number, y1: number, w = 9): string =>
  path(`M${x} ${y0}V${y1}`, 'none', stroke(J.woodLine, w + 5)) + path(`M${x} ${y0}V${y1}`, 'none', stroke(J.wood, w)) + path(`M${x - w * 0.22} ${y0 + 6}V${y1 - 6}`, 'none', { ...stroke('#FFFFFF', 2.4), opacity: 0.4 });

/** The market counter: a plank box with a leafy garland. */
function counter(x0: number, x1: number, top: number, base: number): string {
  let s = jshadow((x0 + x1) / 2, base, (x1 - x0) / 2 + 8, 7);
  s += rect(x0, top, x1 - x0, base - top, 6, url('rnWood'), stroke(J.woodLine, 4));
  let planks = '';
  for (let x = x0 + 26; x < x1 - 10; x += 26) planks += `M${x} ${top + 14}V${base - 4}`;
  s += path(planks, 'none', { ...stroke(J.woodLine, 2.4), opacity: 0.45 });
  s += rect(x0 - 8, top - 6, x1 - x0 + 16, 14, 6, lighten(J.wood, 0.25), stroke(J.woodLine, 3.6));
  // garland of leaves and little flowers across the front
  let gl = path(`M${x0 + 4} ${top + 14}Q${(x0 + x1) / 2} ${top + 40} ${x1 - 4} ${top + 14}`, 'none', stroke(J.vineLine, 3));
  for (let i = 0; i <= 8; i++) {
    const t = i / 8;
    const x = x0 + 4 + (x1 - x0 - 8) * t;
    const y = top + 14 + 26 * 4 * t * (1 - t) * 0.5 + 0.5;
    gl += leaflet(x, y, 7, i % 2 ? 150 : 210, i % 2 ? J.leaf : J.leafDeep);
    if (i % 2 === 0) gl += blossom(x, y + 2, 4.6, J.flowers[(i / 2) % J.flowers.length]);
  }
  s += gl;
  s += path(`M${x0 + 8} ${top + 2}H${x1 - 30}`, 'none', { ...stroke('#FFFFFF', 3), opacity: 0.5 });
  return s;
}

/** A thatched leaf roof on a frame of poles (Bongo's fruit rack), with the hanging bar. */
function rackRoof(x0: number, x1: number, bar: number): string {
  const roof = J.leafDeep;
  const rl = darken(roof, 0.4);
  const top = bar - 58;
  const d = `M${x0 - 20} ${bar - 8}Q${(x0 + x1) / 2} ${top - 30} ${x1 + 20} ${bar - 8}Q${x1 + 8} ${bar + 2} ${x1 - 6} ${bar - 4}Q${x1 - 22} ${bar + 6} ${x1 - 40} ${bar - 2}Q${(x0 + x1) / 2} ${bar + 8} ${x0 + 40} ${bar - 2}Q${x0 + 22} ${bar + 6} ${x0 + 6} ${bar - 4}Q${x0 - 8} ${bar + 2} ${x0 - 20} ${bar - 8}Z`;
  let s = path(d, roof, stroke(rl, 4));
  let rows = '';
  for (const [yy, hw] of [
    [bar - 22, (x1 - x0) / 2 + 4],
    [bar - 42, (x1 - x0) / 2 - 30],
  ] as Array<[number, number]>) {
    const k = Math.round(hw / 14);
    const cx = (x0 + x1) / 2;
    for (let i = 0; i < k; i++) {
      const a = cx - hw + (2 * hw * i) / k;
      const b = cx - hw + (2 * hw * (i + 1)) / k;
      rows += `M${n(a)} ${yy}Q${n((a + b) / 2)} ${yy + 10} ${n(b)} ${yy}`;
    }
  }
  s += path(rows, 'none', { ...stroke(rl, 2.4), opacity: 0.55 });
  s += path(`M${x0 + 10} ${bar - 20}Q${x0 + 40} ${top - 6} ${(x0 + x1) / 2 - 10} ${top - 14}`, 'none', { ...stroke('#FFFFFF', 4), opacity: 0.35 });
  return s;
}

/** A wooden fruit crate on (x, base), w wide, h tall. */
function crate(x: number, base: number, w: number, h: number): string {
  const hw = w / 2;
  let s = jshadow(x, base, hw + 6, 6);
  s += rect(x - hw, base - h, w, h, 5, url('rnWood'), stroke(J.woodLine, 3.6));
  s += path(`M${x - hw + 4} ${base - h * 0.5}H${x + hw - 4}`, 'none', stroke(J.woodLine, 3));
  s += path(`M${x - hw + 10} ${base - h + 4}V${base - 4}M${x + hw - 10} ${base - h + 4}V${base - 4}`, 'none', { ...stroke(J.woodLine, 2.4), opacity: 0.5 });
  s += path(`M${x - hw + 6} ${base - h + 6}H${x + hw - 16}`, 'none', { ...stroke('#FFFFFF', 2.6), opacity: 0.45 });
  return s;
}

/** The big plank deck, the back railing and the braces underneath. */
function marketDeck(): string {
  let s = '';
  // braces under the deck to the two trunks
  const braces = `M60 ${DECK_FRONT + 10}L150 ${DECK_FRONT + 110}M250 ${DECK_FRONT + 10}L170 ${DECK_FRONT + 110}M740 ${DECK_FRONT + 10}L650 ${DECK_FRONT + 110}M550 ${DECK_FRONT + 10}L630 ${DECK_FRONT + 110}`;
  s += path(braces, 'none', stroke(J.woodLine, 14)) + path(braces, 'none', stroke(J.woodDeep, 7));
  // floor
  s += rect(-10, DECK_BACK, 820, DECK_FRONT - DECK_BACK, 0, url('r4Floor'));
  let seams = '';
  let y = DECK_BACK + 10;
  let gap = 12;
  let row = 0;
  while (y < DECK_FRONT - 6) {
    seams += `M-10 ${n(y)}H810`;
    const off = row % 2 ? 0 : 60;
    for (let x = 40 + off; x < 800; x += 150) seams += `M${x} ${n(y)}v${n(gap)}`;
    y += gap;
    gap += 4;
    row++;
  }
  s += path(seams, 'none', { ...stroke(J.woodLine, 2.4), opacity: 0.32 });
  s += path(`M-10 ${DECK_BACK + 2}H810`, 'none', { ...stroke('#FFFFFF', 3), opacity: 0.45 });
  // front beam
  s += rect(-10, DECK_FRONT, 820, 20, 0, J.woodDeep, stroke(J.woodLine, 4));
  let ends = '';
  for (let x = 30; x < 800; x += 60) ends += `M${x} ${DECK_FRONT + 5}v10`;
  s += path(ends, 'none', { ...stroke(J.woodLine, 2.4), opacity: 0.5 });
  s += path(`M-10 ${DECK_FRONT + 5}H810`, 'none', { ...stroke(lighten(J.woodDeep, 0.4), 3), opacity: 0.6 });
  return s;
}

/** The rope-and-post railing along the back of the deck. */
function backRail(): string {
  let posts = '';
  for (const x of [20, 330, 430, 530, 780]) posts += `M${x} ${DECK_BACK + 6}V${DECK_BACK - 40}`;
  let s = path(posts, 'none', stroke(J.woodLine, 10)) + path(posts, 'none', stroke(J.wood, 5));
  const rope = `M0 ${DECK_BACK - 34}Q175 ${DECK_BACK - 20} 330 ${DECK_BACK - 34}Q380 ${DECK_BACK - 26} 430 ${DECK_BACK - 34}Q480 ${DECK_BACK - 26} 530 ${DECK_BACK - 34}Q655 ${DECK_BACK - 20} 800 ${DECK_BACK - 34}`;
  s += path(rope, 'none', stroke(J.ropeLine, 6)) + path(rope, 'none', stroke(J.rope, 3));
  return s;
}

/* ------------------------------------------------------------------ level */

const PINK = '#FF9FC0';
const MINT = '#86DDB0';

export const level4: Level = {
  id: 'ra-4',
  title: 'Fruit Market in the Canopy',
  findCount: 4,
  bigCount: 7,
  differences: [
    {
      id: 'awning',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'rect', x: STALL_L.x0 - 6, y: STALL_L.top - 20, w: STALL_L.x1 - STALL_L.x0 + 12, h: STALL_L.bottom - STALL_L.top + 34 },
      label: 'Pink or green stripes?',
      say: 'The stall has pink stripes… and green stripes!',
    },
    {
      id: 'mangoes',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: PILE_X - 62, y: PILE_Y - 70, w: 106, h: 76 },
      label: '4 mangoes and 5 mangoes',
      say: 'Four ripe mangoes… and five!',
      count: { a: pileSpots(4), b: pileSpots(5) },
    },
    {
      id: 'cap',
      kind: 'remove',
      theme: 'memory',
      hit: { type: 'rect', x: 450, y: 110, w: 104, h: 78 },
      label: 'Sleeping cap or no cap?',
      say: 'Snooze naps in his sleeping cap… and now his cap is gone!',
    },
    {
      id: 'fruit',
      kind: 'shape',
      theme: 'matching',
      hit: { type: 'rect', x: BONGO[0] - 44, y: BONGO[1] - 66, w: 88, h: 64 },
      label: 'Bananas or papaya?',
      say: 'Bongo is holding bananas… and a papaya!',
    },
    // big-kid extras
    {
      id: 'bunting',
      kind: 'pattern',
      theme: 'patterns',
      hit: { type: 'rect', x: 242, y: 112, w: 128, h: 66 },
      label: 'Flag pattern mix-up',
      say: 'Pink, yellow, green… oops, the flags are mixed up!',
    },
    {
      id: 'parrot',
      kind: 'direction',
      theme: 'left-right',
      hit: { type: 'circle', cx: PARROT[0], cy: PARROT[1], r: 48 },
      label: 'Parrot flies left or right?',
      say: 'The parrot flies this way… and that way!',
    },
    {
      id: 'basket',
      kind: 'size',
      theme: 'size',
      hit: { type: 'rect', x: LUNA[0] - 44, y: LUNA[1] - 84, w: 88, h: 86 },
      label: 'Big or small basket?',
      say: 'Luna carries a big basket… and a little one!',
    },
  ],
  draw(c) {
    let s = defs(
      jungleDefs(),
      linear('r4Floor', [
        [0, '#E2B48A'],
        [0.4, '#F0C79C'],
        [1, '#F6D3AA'],
      ]),
    );

    /* ---------------- sky and the misty forest far below */
    s += jungleSky();
    s += sun(400, 50, 24, 'happy');
    s += mountains(286, { peaks: 4, height: 116, falls: 1, seed: 6 });
    s += mist(284, { h: 50 });
    s += farCanopy(326, { depth: 0, height: 40, emergents: 2, seed: 5 });
    s += mist(342, { h: 40, opacity: 0.8 });
    s += farCanopy(366, { depth: 1, height: 30, size: 32, seed: 2 });

    /* ---------------- the two great trees holding up the market */
    s += jungleTree(14, 760, 770, { w: 300, vines: 2, seed: 3, flowers: J.orchid });
    s += jungleTree(800, 760, 760, { w: 290, vines: 1, seed: 8, leaf: '#6CC995' });

    /* ---------------- under the deck: lower treetops, mist, the rope ladder and a basket on a rope */
    s += farCanopy(574, { depth: 2, height: 26, size: 30, seed: 9 });
    s += mist(560, { h: 46, opacity: 0.9, seed: 4 });
    s += marketDeck();
    s += ropeLadder(300, DECK_FRONT + 14, 110, { rungs: 4 });
    s += path(`M612 ${DECK_FRONT + 18}V548`, 'none', stroke(J.ropeLine, 3)) + fruitBasket(612, 590, 0.4, { fruits: ['banana', 'mango', 'papaya'], handle: true });
    s += bromeliad(724, DECK_FRONT + 56, 0.36, { flower: J.orchid }) + orchid(110, DECK_FRONT + 64, 0.42, { blooms: 3, color: J.lilac });

    /* ---------------- the liana with its bunting, and parrots up in the leaves */
    const [lx0, ly0, lx1, ly1] = LIANA;
    s += liana(lx0, ly0, lx1, ly1, { sag: LIANA_SAG, leaves: 0, thick: 7, color: '#B9CF7E' });
    const flagCols = [PINK, J.lemon, MINT];
    const flags = Array.from({ length: BUNT_FLAGS }, (_, i) => flagCols[i % 3]);
    if (c.on('bunting')) [flags[3], flags[4]] = [flags[4], flags[3]];
    s += place(bunting(lx0 / BUNT_K, ly0 / BUNT_K + 3, lx1 / BUNT_K, ly1 / BUNT_K + 3, { flags: BUNT_FLAGS, colors: flags, sag: LIANA_SAG / BUNT_K }), 0, 0, BUNT_K);
    for (const t of [0.04, 0.32, 0.5, 0.96]) {
      const [px, py] = sagPoint(lx0, ly0, lx1, ly1, t, LIANA_SAG);
      s += leaflet(px, py + 2, 9, t > 0.5 ? 160 : 200, t === 0.5 ? J.leafDeep : J.vine);
    }
    s += parrot(PARROT[0], PARROT[1], 0.64, { pose: 'fly', flip: c.on('parrot'), color: '#8FDC8A', head: J.coral, wing: J.lemon });
    s += parrot(224, 54, 0.5, { pose: 'fly', color: J.coral, head: J.lemon, wing: '#8FDC8A' });

    /* ---------------- Snooze naps hanging from the liana */
    const [sx, sy] = sagPoint(lx0, ly0, lx1, ly1, SNOOZE_T, LIANA_SAG);
    s += snooze(sx, sy - 3, { s: SNOOZE_S, mood: 'sleepy', zzz: true, cap: c.on('cap') ? false : J.lilac });

    /* ---------------- back railing */
    s += backRail();

    /* ---------------- Mango's mango stall (left) */
    s += pole(STALL_L.x0 + 20, STALL_L.bottom - 20, 444) + pole(STALL_L.x1 - 20, STALL_L.bottom - 20, 444);
    s += awning(STALL_L.x0, STALL_L.x1, STALL_L.top, STALL_L.bottom, c.pick('awning', PINK, MINT));
    s += mango(MANGO[0], MANGO[1], { s: MANGO[2], pose: 'wave', mood: 'joy', scarf: J.lemon });
    s += counter(STALL_L.x0 + 18, STALL_L.x1 - 18, STALL_L.counter, 460);
    s += ellipse(PILE_X, PILE_Y - 2, 62, 9, J.leafDeep, stroke(J.leafLine, 3)) + path(`M${PILE_X - 54} ${PILE_Y - 2}H${PILE_X + 54}`, 'none', { ...stroke(J.leafLight, 2), opacity: 0.8 });
    pileSpots(c.pick('mangoes', 4, 5)).forEach(([x, y], i) => (s += mangoFruit(x, y, PILE_R, { rot: i % 2 ? 12 : -12, leaf: i >= 3 })));

    /* ---------------- Bongo's banana and papaya stall (right) */
    s += pole(RACK.x0, RACK.bar - 10, 456) + pole(RACK.x1, RACK.bar - 10, 456);
    s += path(`M${RACK.x0 - 8} ${RACK.bar}H${RACK.x1 + 8}`, 'none', stroke(J.woodLine, 12)) + path(`M${RACK.x0 - 8} ${RACK.bar}H${RACK.x1 + 8}`, 'none', stroke(J.wood, 6));
    for (const [bx, k] of [
      [596, 5],
      [712, 4],
    ] as Array<[number, number]>)
      s += path(`M${bx} ${RACK.bar}V${RACK.bar + 12}`, 'none', stroke(J.ropeLine, 3)) + bananaBunch(bx, RACK.bar + 20, 0.6, { count: k });
    s += path(`M654 ${RACK.bar}V${RACK.bar + 10}`, 'none', stroke(J.ropeLine, 3)) + papaya(654, RACK.bar + 36, 0.56, {});
    s += rackRoof(RACK.x0, RACK.x1, RACK.bar);
    s += crate(704, 476, 72, 42) + papaya(690, 436, 0.48, { cut: true, rot: -10 }) + papaya(718, 440, 0.46, { rot: 70 });
    s += bongo(BONGO[0], BONGO[1], {
      s: BONGO[2],
      flip: true,
      mood: 'happy',
      hat: '#FFEFC4',
      pose: 'hold',
    });
    // what Bongo is holding out (drawn over his paws)
    s += c.on('fruit') ? papaya(BONGO[0] - 2, BONGO[1] - 34, 0.74, { cut: true, rot: -14 }) : bananaBunch(BONGO[0], BONGO[1] - 50, 0.56, { count: 5 });
    s += crate(574, 488, 66, 36) + cacaoPod(560, 448, 0.44, { rot: -60 }) + cacaoPod(589, 450, 0.44, { rot: 60, color: '#FFD27A' });

    /* ---------------- a basket of passion fruit and cacao waiting at the front */
    s += fruitBasket(76, 496, 0.56, { fruits: ['passion', 'cacao', 'passion', 'passion', 'cacao', 'passion'] });
    s += passionFruit(132, 488, 11) + passionFruit(150, 492, 10, { cut: true });
    /* ---------------- Luna and Pepper swap fruit in the middle */
    const basketS = c.pick('basket', 0.74, 0.42);
    s += luna(LUNA[0], LUNA[1], {
      s: LUNA[2],
      pose: 'hold',
      mood: 'joy',
      bow: J.orchid,
      holding: fruitBasket(0, -14 + (0.74 - basketS) * 30, basketS, { fruits: ['passion', 'mango', 'passion', 'papaya', 'passion'], handle: true }),
    });
    s += pepper(PEPPER[0], PEPPER[1], { s: PEPPER[2], pose: 'wave', mood: 'happy', holding: mangoFruit(30, -40, 16, { rot: -20 }) });

    /* ---------------- Zip, flowers and sparkles */
    s += zip(146, 168, { s: 0.5, pose: 'hover', trail: true });
    s += butterfly(440, 560, 0.62, { color: J.lemon, pattern: 'spots', rot: -14 }) + butterfly(176, 548, 0.5, { color: J.orchid, pattern: 'eyes', rot: 18 }) + butterfly(760, 470, 0.5, { color: J.blue, pattern: 'stripes', rot: -20 });
    s += sparkle(442, 360, 7) + sparkle(536, 330, 5) + sparkle(300, 200, 6) + sparkle(690, 330, 5) + sparkle(520, 590, 5) + sparkle(250, 580, 6);
    return s;
  },
  sticker: {
    id: 'st-ra-4',
    name: 'Treetop Fruit Basket',
    draw: () =>
      defs(jungleDefs()) +
      circle(100, 104, 84, '#FFF1D6', { opacity: 0.9 }) +
      fruitBasket(100, 182, 1.15, { fruits: ['mango', 'banana', 'passion', 'papaya', 'mango', 'cacao', 'mango'], handle: true }) +
      leaflet(30, 160, 16, -60, J.leafDeep) +
      leaflet(170, 160, 16, 60, J.leaf) +
      sparkle(38, 60, 9, '#FFF3C8') +
      sparkle(168, 52, 8) +
      sparkle(174, 116, 6),
  },
};
