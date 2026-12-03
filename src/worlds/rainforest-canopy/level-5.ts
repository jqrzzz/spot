/**
 * Level 5 — Riverboat Ride.
 * A little wooden boat glides down the misty river with Bongo the capybara at the helm. Fish leap
 * out of the water in front of the bow, Pepper floats past on a giant lily pad, parrots line the
 * branches that hang over the river, Snooze dangles from the other bank and Mango flies alongside.
 * On the grassy bank Luna the jaguar cub waves hello.
 * Practises colours, counting, position, shapes, nature and left & right.
 */
import type { Level, Point } from '../../core/types.ts';
import { circle, darken, defs, ellipse, lighten, linear, n, path, rect, sparkle, stroke, url } from '../../art/kit.ts';
import { bongo, butterfly, luna, mango, parrot, pepper, riverFish, snooze, zip } from './characters.ts';
import {
  J,
  blossom,
  branch,
  branchPoint,
  bromeliad,
  farCanopy,
  fern,
  grassTuft,
  heliconia,
  jshadow,
  jungleDefs,
  jungleSky,
  leafCanopy,
  lilyPad,
  mist,
  mountains,
  place,
  ripples,
  rock,
  riverBoat,
  sun,
  vine,
  waterLily,
} from './props.ts';

/* ------------------------------------------------------------------ layout */

/** Far bank line: the river runs from here to the bottom of the picture. */
const BANK = 300;

/** The boat: waterline centre and scale (bow to the right). */
const BOAT: [number, number, number] = [404, 452, 1.16];
/** Bongo inside the boat (boat-local) and his scale there. */
const HELM: [number, number, number] = [-30, -16, 0.56];

/** The pennant pole at the stern (scene): x, pole top, pole bottom. */
const POLE: [number, number, number] = [296, 252, 396];

/** Left overhanging branch with the parrots. */
const LBR: [number, number, number, number] = [-20, 172, 296, 194];
const LBR_THICK = 28;
const PARROT_T = [0.28, 0.52, 0.76];
const PARROT_COLS: Array<[string, string, string]> = [
  ['#8FDC8A', J.coral, J.lemon],
  [J.coral, J.lemon, '#8FDC8A'],
  ['#FFD66B', '#8FDC8A', J.coral],
];

/** Right overhanging branch with Snooze. */
const RBR: [number, number, number, number] = [822, 120, 600, 136];

/** Mango flying alongside (body centre). */
const MANGO_AT: [number, number, number] = [516, 214, 0.5];

/** Jumping fish in front of the boat; the third only leaps in the changed picture. */
const FISH: Array<[number, number, string, boolean]> = [
  [272, 528, J.mango, false],
  [474, 522, J.coral, true],
  [374, 546, J.lilac, false],
];
const FISH_S = 0.92;

/** Giant lily pads (centre, radius). Pepper rides the big one; the flower blooms on the other. */
const PEPPER_PAD: [number, number, number] = [118, 432, 74];
const FLOWER_PAD: [number, number, number] = [150, 548, 52];

const LUNA: [number, number, number] = [692, 520, 0.86];

const fishPts = (count: number): Point[] =>
  FISH.slice(0, count)
    .map(([x, y]) => [x + 2, y - 4] as Point)
    .sort((p, q) => p[0] - q[0]);
const parrotPts = (count: number): Point[] =>
  PARROT_T.slice(0, count).map((t) => {
    const [x, y] = branchPoint(LBR[0], LBR[1], LBR[2], LBR[3], t, { thick: LBR_THICK });
    return [x + 2, y - 40] as Point;
  });

/* ------------------------------------------------------------------ local helpers */

/**
 * A flat giant lily pad centred on (x, y), r = half-width, with a notch cut at `notch` degrees.
 * (Local version: the arc runs the long way round the centre, so the pad stays centred on its veins.)
 */
function pad(x: number, y: number, r: number, o: { color?: string; flower?: string | false; notch?: number } = {}): string {
  const color = o.color ?? '#8FD89A';
  const ln = darken(color, 0.42);
  const ry = r * 0.38;
  const notch = o.notch ?? 70;
  const at = (deg: number, k = 1): string => `${n(Math.cos((deg * Math.PI) / 180) * r * k)} ${n(Math.sin((deg * Math.PI) / 180) * ry * k)}`;
  let a = ellipse(0, 4, r * 1.04, ry * 1.1, '#FFFFFF', { opacity: 0.35 });
  a += path(`M0 0L${at(notch)}A${n(r)} ${n(ry)} 0 1 0 ${at(notch + 22)}Z`, color, stroke(ln, 3.4));
  let veins = '';
  for (let i = 0; i < 8; i++) veins += `M0 0L${at(notch + 40 + i * 37, 0.9)}`;
  a += path(veins, 'none', { ...stroke(lighten(color, 0.35), 2), opacity: 0.8 });
  a += ellipse(-r * 0.4, -ry * 0.35, r * 0.22, ry * 0.18, '#FFFFFF', { opacity: 0.35 });
  if (o.flower) a += waterLily(r * 0.3, -ry * 0.2, Math.max(0.5, r / 70), o.flower);
  return place(a, x, y);
}

/** A little ship's wheel centred on (x, y), radius r. */
function shipWheel(x: number, y: number, r: number): string {
  const ln = J.woodLine;
  let spokes = '';
  let knobs = '';
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4;
    spokes += `M${n(x)} ${n(y)}L${n(x + Math.cos(a) * r * 1.32)} ${n(y + Math.sin(a) * r * 1.32)}`;
    knobs += circle(x + Math.cos(a) * r * 1.38, y + Math.sin(a) * r * 1.38, r * 0.16, J.wood, stroke(ln, 2));
  }
  return (
    path(spokes, 'none', stroke(ln, 5)) +
    path(spokes, 'none', stroke(J.wood, 2.4)) +
    knobs +
    circle(x, y, r, 'none', stroke(ln, 7)) +
    circle(x, y, r, 'none', stroke(J.wood, 3.4)) +
    circle(x, y, r * 0.24, J.coral, stroke(darken(J.coral, 0.36), 2))
  );
}

/** The near (right) grassy bank. */
function nearBank(): string {
  const d = `M540 610C560 540 610 470 680 440C730 418 770 400 812 392V610Z`;
  let s = path(d, url('rnGround'));
  s += path(`M540 610C560 540 610 470 680 440C730 418 770 400 812 392`, 'none', stroke(J.soil, 10)) + path(`M540 610C560 540 610 470 680 440C730 418 770 400 812 392`, 'none', { ...stroke(J.soilLine, 3), opacity: 0.8 });
  s += path(`M556 606C574 548 618 488 684 458`, 'none', { ...stroke('#FFFFFF', 4), opacity: 0.6 });
  return s;
}

/** The far bank: a strip of soft bushes along the water's edge. */
function farBank(): string {
  let s = '';
  const puffs: Array<[number, number, number]> = [];
  for (let x = -20; x < 830; x += 46) puffs.push([x, BANK - 6 + ((x * 7) % 13) - 6, 28 + ((x * 13) % 9)]);
  const tones = ['#8FD3A6', '#9EDCB0', '#86CDB4'];
  s += puffs.map(([x, y, r]) => circle(x, y, r + 2, '#6FB98C')).join('');
  s += puffs.map(([x, y, r], i) => circle(x, y, r - 1, tones[(i * 2) % 3])).join('');
  s += puffs.map(([x, y, r]) => ellipse(x - r * 0.3, y - r * 0.4, r * 0.4, r * 0.2, '#C2EDC8', { opacity: 0.7 })).join('');
  s += path(`M-10 ${BANK + 14}H810`, 'none', stroke(J.soil, 8));
  return s;
}

/** Soft wake lines trailing behind the boat. */
function wake(x: number, y: number): string {
  return path(`M${x - 150} ${y + 4}q-30 -6 -60 2M${x - 150} ${y + 18}q-40 -2 -70 10M${x + 150} ${y + 6}q20 -4 34 2`, 'none', { ...stroke('#FFFFFF', 4), opacity: 0.8 });
}

/* ------------------------------------------------------------------ level */

const BLUE = '#9FCBFF';

export const level5: Level = {
  id: 'ra-5',
  title: 'Riverboat Ride',
  findCount: 5,
  bigCount: 7,
  differences: [
    {
      id: 'boat',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'rect', x: BOAT[0] - 140, y: BOAT[1] - 62, w: 280, h: 82 },
      label: 'Brown boat or blue boat?',
      say: 'A wooden brown boat… and a bright blue boat!',
    },
    {
      id: 'pepper',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'circle', cx: PEPPER_PAD[0], cy: PEPPER_PAD[1] - 44, r: 60 },
      label: 'Green or pink frog?',
      say: 'Pepper is green… and pink!',
    },
    {
      id: 'fish',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 222, y: 482, w: 292, h: 102 },
      label: '2 fish and 3 fish',
      say: 'Two jumping fish… and three!',
      count: { a: fishPts(2), b: fishPts(3) },
    },
    {
      id: 'luna',
      kind: 'position',
      theme: 'position',
      hit: { type: 'rect', x: LUNA[0] + 4, y: LUNA[1] - 130, w: 76, h: 116 },
      label: 'Paw up or paw down?',
      say: 'Luna waves her paw up high… and puts it down!',
    },
    {
      id: 'mango',
      kind: 'direction',
      theme: 'left-right',
      hit: { type: 'ellipse', cx: MANGO_AT[0], cy: MANGO_AT[1], rx: 72, ry: 60 },
      label: 'Mango flies left or right?',
      say: 'Mango flies this way… and that way!',
    },
    // big-kid extras
    {
      id: 'lily',
      kind: 'add',
      theme: 'nature',
      hit: { type: 'circle', cx: FLOWER_PAD[0] + 14, cy: FLOWER_PAD[1] - 8, r: 40 },
      label: 'Flower or no flower?',
      say: 'A pink water lily blooms… and then it is gone!',
    },
    {
      id: 'parrots',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 40, y: 104, w: 222, h: 118 },
      label: '2 parrots and 3 parrots',
      say: 'Two parrots on the branch… and three!',
      count: { a: parrotPts(2), b: parrotPts(3) },
    },
    {
      id: 'flag',
      kind: 'shape',
      theme: 'shapes',
      hit: { type: 'rect', x: POLE[0] - 6, y: POLE[1] - 4, w: 80, h: 58 },
      label: 'Triangle or square flag?',
      say: 'A triangle flag… and a square flag!',
    },
  ],
  draw(c) {
    let s = defs(
      jungleDefs(),
      linear('r5Water', [
        [0, '#CDF6EE'],
        [0.4, '#A6E2E6'],
        [1, '#86CDE0'],
      ]),
    );

    /* ---------------- sky, distant hills and a far waterfall */
    s += jungleSky();
    s += sun(420, 56, 26, 'happy');
    s += mountains(BANK - 34, { peaks: 4, height: 130, falls: 2, seed: 9 });
    s += mist(BANK - 40, { h: 56 });
    s += farCanopy(BANK - 10, { depth: 0, height: 40, emergents: 2, seed: 4, bottom: BANK + 20 });
    s += farBank();
    s += heliconia(560, BANK + 12, 0.4, { bracts: 4, color: J.orchid, leaves: false }) + grassTuft(34, BANK + 14, 0.7, { color: J.teal }) + grassTuft(640, BANK + 14, 0.6) + grassTuft(458, BANK + 14, 0.55, { flip: true });

    /* ---------------- the river */
    s += rect(-10, BANK + 14, 820, 600 - BANK, 0, url('r5Water'));
    for (const [x, y, w] of [
      [60, 330, 40],
      [240, 350, 54],
      [520, 340, 46],
      [700, 362, 40],
      [610, 404, 30],
      [40, 520, 36],
      [500, 600 - 30, 40],
      [250, 410, 30],
    ] as Array<[number, number, number]>)
      s += path(`M${x} ${y}q${n(w / 2)} -6 ${w} 0`, 'none', { ...stroke('#FFFFFF', 3), opacity: 0.7 });
    s += path(`M-10 ${BANK + 18}H810`, 'none', { ...stroke('#FFFFFF', 4), opacity: 0.55 });

    /* ---------------- overhanging trees: leafy fringes, vines, branches */
    s += leafCanopy({ w: 330, depth: 86, seed: 5, vines: 2 });
    s += place(leafCanopy({ w: 290, depth: 80, seed: 11, vines: 1 }), 800, 0, 1, true);
    s += vine(330, -6, 120, { seed: 4, flowers: J.lemon });
    s += branch(LBR[0], LBR[1], LBR[2], LBR[3], { thick: LBR_THICK, leaves: 6, flowers: J.orchid });
    PARROT_T.slice(0, c.pick('parrots', 2, 3)).forEach((t, i) => {
      const [x, y] = branchPoint(LBR[0], LBR[1], LBR[2], LBR[3], t, { thick: LBR_THICK });
      const [col, head, wing] = PARROT_COLS[i];
      s += parrot(x, y + 2, 0.66, { pose: 'perch', color: col, head, wing, flip: i === 1 });
    });
    s += branch(RBR[0], RBR[1], RBR[2], RBR[3], { thick: 24, leaves: 5, flowers: J.lemon });
    const [snx, sny] = branchPoint(RBR[0], RBR[1], RBR[2], RBR[3], 0.62, { thick: 24 });
    s += snooze(snx, sny + 1, { s: 0.52, mood: 'calm', scarf: J.coral });

    /* ---------------- Mango flies alongside */
    s += mango(MANGO_AT[0], MANGO_AT[1], { s: MANGO_AT[2], pose: 'fly', mood: 'joy', flip: c.on('mango') });

    /* ---------------- lily pads, Pepper and the water lily */
    s += ripples(258, 452, 1.1, 1) + pad(258, 448, 34) + pad(54, 560, 40, { notch: 30 }) + pad(230, 588, 30, { notch: 110 });
    s += waterLily(44, 352, 0.6, J.lilac) + pad(70, 362, 28, { notch: 120 });
    const [px, py, pr] = PEPPER_PAD;
    s += ripples(px, py + 6, 1.7, 2);
    s += lilyPad(px, py, pr, { rim: true });
    s += pepper(px, py - 6, { s: 0.68, mood: 'joy', pose: 'wave', bow: J.orchid, shadow: false, color: c.pick('pepper', '#9BE39A', '#FFB3CB'), spots: 5 });
    const [fx, fy, fr] = FLOWER_PAD;
    s += pad(fx, fy, fr, { notch: 60 });
    if (!c.on('lily')) s += waterLily(fx + 14, fy - 10, 1.6, J.orchid);

    /* ---------------- the boat with Bongo at the helm */
    const [bx, by, bs] = BOAT;
    s += wake(bx, by);
    const [hx, hy, hs] = HELM;
    const helm =
      bongo(hx, hy, { s: hs, pose: 'hold', mood: 'joy', hat: J.lemon, shadow: false }) +
      shipWheel(hx + 2, hy - 28, 17);
    s += riverBoat(bx, by, bs, { roof: false, flag: false, cargo: 'fruit', hull: c.pick('boat', J.wood, BLUE), stripe: c.pick('boat', J.coral, J.lemon), passenger: helm });
    // the pennant at the stern
    const [fpx, ftop, fbot] = POLE;
    s += path(`M${fpx} ${fbot}V${ftop}`, 'none', stroke(J.woodLine, 8)) + path(`M${fpx} ${fbot}V${ftop}`, 'none', stroke(J.wood, 4)) + circle(fpx, ftop - 2, 5, J.lemon, stroke(darken(J.lemon, 0.34), 2));
    const flagC = J.orchid;
    const flagD = c.on('flag') ? `M${fpx + 3} ${ftop + 4}H${fpx + 64}V${ftop + 46}H${fpx + 3}Z` : `M${fpx + 3} ${ftop + 4}L${fpx + 68} ${ftop + 25}L${fpx + 3} ${ftop + 46}Z`;
    s += path(flagD, flagC, stroke(darken(flagC, 0.34), 3)) + path(`M${fpx + 10} ${ftop + 12}L${fpx + 10} ${ftop + 36}`, 'none', { ...stroke('#FFFFFF', 3), opacity: 0.5 });

    /* ---------------- leaping fish */
    FISH.slice(0, c.pick('fish', 2, 3)).forEach(([x, y, col, flip]) => (s += riverFish(x, y, FISH_S, { color: col, jump: true, flip, mood: 'joy' })));

    /* ---------------- the near bank with Luna waving */
    s += nearBank();
    s += heliconia(770, 430, 0.62, { bracts: 5 }) + fern(600, 560, 0.5, { color: J.leafDeep, fronds: 5 }) + bromeliad(752, 548, 0.5, { flower: J.orchid });
    s += jshadow(LUNA[0] + 4, LUNA[1], 40, 8);
    s += luna(LUNA[0], LUNA[1], { s: LUNA[2], pose: c.pick('luna', 'wave', 'stand'), mood: 'joy', scarf: J.teal });
    s += grassTuft(640, 532, 0.7) + grassTuft(770, 600, 0.8, { flip: true }) + grassTuft(560, 600, 0.6);
    s += ripples(598, 404, 1.3, 2) + rock(598, 406, 66, 32, { flowers: J.lemon });
    s += zip(604, 372, { s: 0.48, pose: 'perch', flip: true });

    /* ---------------- flowers, butterflies, sparkles */
    s += blossom(660, 590, 7, J.lemon) + blossom(688, 580, 6, J.orchid) + blossom(720, 594, 6, J.lilac);
    s += butterfly(514, 318, 0.5, { color: J.lemon, pattern: 'spots', rot: 14 }) + butterfly(218, 262, 0.48, { color: J.blue, pattern: 'eyes', rot: -12 });
    s += sparkle(340, 470, 6) + sparkle(560, 478, 7) + sparkle(200, 380, 5) + sparkle(660, 300, 5);
    return s;
  },
  sticker: {
    id: 'st-ra-5',
    name: 'Captain Bongo',
    draw: () =>
      defs(jungleDefs()) +
      circle(100, 108, 84, '#DFF7F4', { opacity: 0.95 }) +
      riverBoat(100, 160, 0.74, { roof: false, flag: J.orchid, cargo: 'fruit', passenger: bongo(-20, -16, { s: 0.56, pose: 'wave', mood: 'joy', hat: J.lemon, shadow: false }) }) +
      sparkle(32, 56, 9, '#FFF3C8') +
      sparkle(172, 64, 8) +
      sparkle(168, 120, 6),
  },
};
