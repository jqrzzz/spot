/**
 * Level 6 — Rainy Season Shower.
 * Soft rain clouds drift over the forest and a gentle shower patters down. Pepper the tree frog
 * strolls along under a leaf umbrella, Bongo the capybara soaks happily in a big puddle, Luna
 * shelters under a monstera, and Snooze sleeps right through it all on his branch while Mango
 * keeps him company. Leaf-cutter ants carry their leaves like little umbrellas, mushrooms pop up
 * after the rain and, far away, a rainbow is just starting to show.
 * Practises colours, weather, counting, feelings, big & small and left & right.
 */
import type { Level, Point } from '../../core/types.ts';
import { circle, darken, defs, ellipse, face, lighten, linear, n, path, rect, sparkle, stroke, url } from '../../art/kit.ts';
import { antTrail, bongo, luna, mango, pepper, snooze, zip } from './characters.ts';
import {
  J,
  P,
  blossom,
  branch,
  branchPoint,
  bromeliad,
  farCanopy,
  forestFloor,
  grassTuft,
  heliconia,
  jshadow,
  jungleDefs,
  jungleTree,
  log,
  mist,
  monstera,
  mushrooms,
  place,
  rainCloud,
  rainDropPoints,
  rainShower,
  rainbow,
  raindrop,
  ripples,
  sun,
  waterLily,
} from './props.ts';

/* ------------------------------------------------------------------ layout */

const GROUND = 392;

/** Rain clouds: the counting cloud, the face cloud and a little one in front of the sun. */
const CLOUD_A: [number, number, number] = [356, 100, 1];
const CLOUD_B: [number, number, number] = [544, 84, 1.25];
const CLOUD_C: [number, number, number] = [700, 104, 0.66];

/** The rainbow peeking out on the right (ground-line centre, radius, band). */
const BOW: [number, number, number, number] = [636, 326, 140, 13];

/** Snooze's branch from the left tree. */
const BR: [number, number, number, number] = [-10, 198, 262, 214];

const PEPPER: [number, number, number] = [282, 530, 0.95];
const BONGO: [number, number, number] = [598, 500, 1];
const LUNA: [number, number, number] = [92, 476, 0.7];

/** The puddle that changes size (bottom left). */
const PUDDLE: [number, number] = [138, 552];

/** Mushrooms after the rain (bottom right). */
const SHROOM: [number, number, number] = [714, 580, 1.6];

/** Leaf-cutter ants marching along the bottom. */
const ANTS: [number, number, number] = [352, 512, 582];

const dropPts = (count: number): Point[] => rainDropPoints(CLOUD_A[0], CLOUD_A[1], CLOUD_A[2], count).map(([x, y]) => [x, y] as Point);
/** Cap centres of the mushrooms (same slots as props' mushrooms()). */
const shroomPts = (count: number): Point[] => {
  const [x, base, s] = SHROOM;
  const slots: Array<[number, number]> = [
    [0, 1],
    [22, 0.7],
    [-20, 0.6],
  ];
  return slots
    .slice(0, count)
    .map(([mx, sc]) => [x + mx * s, base - (34 * sc + 22 * sc * 0.3) * s] as Point)
    .sort((p, q) => p[0] - q[0]);
};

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

/** A shallow rain puddle centred on (x, y) with a couple of ripple rings. */
function puddle(x: number, y: number, rx: number, ry: number, rings = 1): string {
  let s = ellipse(x, y + 2, rx + 4, ry + 3, '#7CC08A', { opacity: 0.45 });
  s += ellipse(x, y, rx, ry, url('r6Puddle'), stroke('#79BFD6', 3));
  s += path(`M${n(x - rx * 0.6)} ${n(y - ry * 0.3)}q${n(rx * 0.2)} -4 ${n(rx * 0.4)} 0`, 'none', { ...stroke('#FFFFFF', 3), opacity: 0.8 });
  for (let i = 0; i < rings; i++) s += ellipse(x + rx * 0.2, y + 1, 10 + i * 10, 3 + i * 3, 'none', { ...stroke('#FFFFFF', 2.4), opacity: 0.85 - i * 0.2 });
  return s;
}

/** A tiny splash crown where a drop lands. */
const splash = (x: number, y: number): string =>
  path(`M${x - 8} ${y}q-2 -8 -6 -10M${x} ${y - 2}v-10M${x + 8} ${y}q2 -8 6 -10`, 'none', { ...stroke('#FFFFFF', 2.6), opacity: 0.9 });

/* ------------------------------------------------------------------ level */

const LEAF_GREEN = '#7FD18D';
const LEAF_PINK = '#FF9FC8';

export const level6: Level = {
  id: 'ra-6',
  title: 'Rainy Season Shower',
  findCount: 5,
  bigCount: 8,
  differences: [
    {
      id: 'umbrella',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'rect', x: PEPPER[0] - 70, y: PEPPER[1] - 210, w: 130, h: 126 },
      label: 'Green or pink umbrella?',
      say: 'Pepper has a green leaf umbrella… and a pink one!',
    },
    {
      id: 'rainbow',
      kind: 'remove',
      theme: 'weather',
      hit: { type: 'rect', x: 488, y: 178, w: 294, h: 132 },
      label: 'Rainbow or no rainbow?',
      say: 'A rainbow is peeking out… and now it is hiding!',
    },
    {
      id: 'hat',
      kind: 'add',
      theme: 'weather',
      hit: { type: 'circle', cx: BONGO[0] + 20, cy: BONGO[1] - 96, r: 48 },
      label: 'Lily pad hat or no hat?',
      say: 'Bongo has no hat… and then a lily pad hat!',
    },
    {
      id: 'drops',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: CLOUD_A[0] - 70, y: CLOUD_A[1] + 24, w: 140, h: 68 },
      label: '3 raindrops and 5 raindrops',
      say: 'Three big raindrops… and five!',
      count: { a: dropPts(3), b: dropPts(5) },
    },
    {
      id: 'mushrooms',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: SHROOM[0] - 62, y: SHROOM[1] - 92, w: 130, h: 96 },
      label: '2 mushrooms and 3 mushrooms',
      say: 'Two little mushrooms… and three!',
      count: { a: shroomPts(2), b: shroomPts(3) },
    },
    // big-kid extras
    {
      id: 'cloud',
      kind: 'expression',
      theme: 'emotions',
      hit: { type: 'circle', cx: CLOUD_B[0], cy: CLOUD_B[1] + 6, r: 52 },
      label: 'Sleepy or surprised cloud?',
      say: 'The cloud is sleepy… and surprised to see the rainbow!',
    },
    {
      id: 'puddle',
      kind: 'size',
      theme: 'size',
      hit: { type: 'ellipse', cx: PUDDLE[0], cy: PUDDLE[1], rx: 86, ry: 30 },
      label: 'Big or small puddle?',
      say: 'A big splashy puddle… and a small one!',
    },
    {
      id: 'ants',
      kind: 'direction',
      theme: 'left-right',
      hit: { type: 'rect', x: ANTS[0] - 26, y: ANTS[2] - 56, w: ANTS[1] - ANTS[0] + 52, h: 58 },
      label: 'Ants march left or right?',
      say: 'The ants march this way… and that way!',
    },
  ],
  draw(c) {
    let s = defs(
      jungleDefs(),
      linear('r6Sky', [
        [0, '#B7C3EC'],
        [0.45, '#D3E3F3'],
        [1, '#E9F8EA'],
      ]),
      linear('r6Puddle', [
        [0, '#D8F6F4'],
        [1, '#A2DCE6'],
      ]),
    );

    /* ---------------- soft rainy sky, the sun peeking out and the rainbow */
    s += rect(-2, -2, 804, 604, 0, url('r6Sky'));
    s += sun(732, 70, 24, 'happy');
    if (!c.on('rainbow')) s += rainbow(BOW[0], BOW[1], BOW[2], BOW[3], P.rainbow, 0.78);
    s += mist(250, { h: 70, opacity: 0.7 });
    s += farCanopy(318, { depth: 0, height: 42, emergents: 2, seed: 8 });
    s += mist(330, { h: 44, opacity: 0.75, seed: 6 });
    s += farCanopy(362, { depth: 1, height: 30, size: 32, seed: 3 });

    /* ---------------- the clouds */
    s += rainCloud(CLOUD_C[0], CLOUD_C[1], CLOUD_C[2], { drops: 0, mood: false });
    s += rainCloud(CLOUD_A[0], CLOUD_A[1], CLOUD_A[2], { drops: c.pick('drops', 3, 5), mood: false });
    s += rainCloud(CLOUD_B[0], CLOUD_B[1], CLOUD_B[2], { drops: 4, mood: false, drop: '#B8D8FF' });
    s += face({ x: CLOUD_B[0], y: CLOUD_B[1] + 4, s: 1.8, mood: c.pick('cloud', 'sleepy', 'surprised'), gap: 17, blush: '#FFB8D0' });

    /* ---------------- the forest floor */
    s += forestFloor(GROUND, { seed: 7, wave: 12, tufts: false });

    /* ---------------- the left tree, Snooze asleep on his branch and Mango beside him */
    s += jungleTree(-34, 600, 560, { w: 280, vines: 1, seed: 6, flowers: J.lilac });
    s += branch(BR[0], BR[1], BR[2], BR[3], { thick: 24, leaves: 6, flowers: J.orchid });
    const [snx, sny] = branchPoint(BR[0], BR[1], BR[2], BR[3], 0.7, { thick: 24 });
    s += snooze(snx, sny + 1, { s: 0.6, mood: 'sleepy', zzz: true });
    const [mgx, mgy] = branchPoint(BR[0], BR[1], BR[2], BR[3], 0.3, { thick: 24 });
    s += mango(mgx, mgy + 2, { s: 0.46, mood: 'happy', shadow: false, pose: 'stand', scarf: J.lemon });

    /* ---------------- the gentle shower (behind the friends) */
    s += rainShower(4, 70, { x: 10, y: 140, w: 780, h: 390 }, { len: 18, slant: 5, opacity: 0.6 });

    /* ---------------- Luna under the monstera */
    s += monstera(64, 500, 0.62, { leaves: 5 });
    s += jshadow(LUNA[0] + 4, LUNA[1], 36, 7);
    s += luna(LUNA[0], LUNA[1], { s: LUNA[2], mood: 'calm', pose: 'stand', scarf: J.coral });

    /* ---------------- the puddle that changes size, and a fallen log */
    s += puddle(PUDDLE[0], PUDDLE[1], c.pick('puddle', 74, 44), c.pick('puddle', 18, 11), 1);
    s += log(470, 452, 130, { mushrooms: 2 });
    s += puddle(404, 502, 34, 8, 1) + splash(396, 500);
    s += grassTuft(352, 478, 0.6) + grassTuft(578, 462, 0.55, { flip: true }) + grassTuft(186, 470, 0.5);
    s += blossom(368, 470, 6, J.lemon) + blossom(384, 462, 5, J.orchid) + blossom(560, 458, 6, J.lilac) + blossom(176, 462, 5, J.lemon);

    /* ---------------- Pepper strolls under her leaf umbrella */
    s += puddle(PEPPER[0] + 4, PEPPER[1] + 2, 56, 12, 0);
    s += pepper(PEPPER[0], PEPPER[1], { s: PEPPER[2], mood: 'joy', umbrella: c.pick('umbrella', LEAF_GREEN, LEAF_PINK), shadow: false });
    s += splash(PEPPER[0] - 50, PEPPER[1] + 4) + splash(PEPPER[0] + 56, PEPPER[1] + 6);

    /* ---------------- Bongo soaks in the big puddle */
    const [bx, by, bs] = BONGO;
    s += puddle(bx, by + 6, 134, 30, 0);
    s += ripples(bx - 70, by + 10, 1.1, 2) + ripples(bx + 96, by + 12, 0.8, 1);
    const padHat = pad(-8, -90, 38, { flower: J.orchid });
    s += bongo(bx, by, { s: bs, pose: 'swim', mood: 'calm', onHead: c.on('hat') ? padHat : 'none' });

    /* ---------------- the ants march by with their leaf umbrellas */
    const [ax0, ax1, ay] = ANTS;
    s += c.on('ants') ? antTrail(ax1, ay, ax0, ay, 4, { s: 0.9 }) : antTrail(ax0, ay, ax1, ay, 4, { s: 0.9 });

    /* ---------------- mushrooms, plants and Zip sheltering under a heliconia */
    s += mushrooms(SHROOM[0], SHROOM[1], SHROOM[2], { count: c.pick('mushrooms', 2, 3), color: J.coral });
    s += heliconia(770, 470, 0.66, { bracts: 5 }) + bromeliad(420, 600, 0.5, { flower: J.orchid });
    s += zip(752, 324, { s: 0.46, pose: 'perch', flip: true });
    s += grassTuft(220, 600, 0.8) + grassTuft(560, 600, 0.7, { flip: true }) + grassTuft(36, 600, 0.8);

    /* ---------------- a few big drops in front and sparkles where the sun breaks through */
    for (const [x, y] of [
      [196, 300],
      [420, 230],
      [640, 380],
      [330, 330],
      [70, 360],
    ] as Array<[number, number]>)
      s += raindrop(x, y, 6, '#B8D8FF');
    s += sparkle(640, 150, 7) + sparkle(780, 170, 6) + sparkle(620, 250, 5);
    return s;
  },
  sticker: {
    id: 'st-ra-6',
    name: 'Umbrella Pepper',
    draw: () =>
      defs(jungleDefs()) +
      circle(100, 106, 84, '#E3F1FF', { opacity: 0.95 }) +
      pepper(98, 188, { s: 0.86, mood: 'joy', umbrella: LEAF_GREEN, shadow: false }) +
      raindrop(36, 60, 9, '#9FD3FF') +
      raindrop(168, 130, 8, '#9FD3FF') +
      raindrop(30, 140, 7, '#9FD3FF') +
      sparkle(164, 44, 8, '#FFF3C8'),
  },
};
