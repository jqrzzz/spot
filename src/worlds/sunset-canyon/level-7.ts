/**
 * Level 7 — Rope Bridge Adventure.
 * A wobbly rope bridge swings across a deep red-rock gorge. Juno, Bramble and Sage cross it
 * carefully, one plank at a time, while Hoot flaps alongside to cheer them on. Far below, a
 * waterfall spills out of the end of the gorge and the river runs past leaping fish; Dusty keeps
 * lookout from his burrow on the rim and a trail sign shows the way to camp.
 * Practises colours, counting (cactus arms, fish, quail chicks), feelings, patterns and left & right.
 */
import type { Level, Point } from '../../core/types.ts';
import { P, circle, darken, defs, ellipse, lighten, n, path, rainbow, rect, shine, sparkle, stroke, url } from '../../art/kit.ts';
import { bramble, butterflies, dusty, hoot, jackrabbit, jackrabbitPoints, jackrabbits, juno, sage } from './characters.ts';
import {
  S,
  boulder,
  bridgePoint,
  canyonDefs,
  canyonWall,
  desertFlower,
  desertGround,
  dshadow,
  farMesas,
  flowerPatch,
  grassTuft,
  hoodoo,
  hotAirBalloon,
  mesa,
  pebbles,
  pine,
  place,
  pricklyPear,
  ropeBridge,
  river,
  saguaro,
  saguaroTips,
  sandHill,
  sky,
  streakCloud,
  sun,
  tent,
  trailSign,
  waterfall,
} from './props.ts';

/* ------------------------------------------------------------------ layout */

/** Rim heights of the two near canyon walls. */
const RIM_L = 300;
const RIM_R = 290;

/** The rope bridge: walkway ends, sag, plank count and handrail height. */
const BR = { x0: 150, y0: RIM_L, x1: 656, y1: RIM_R, sag: 56, planks: 17, rail: 56 };
const onBridge = (t: number): [number, number] => {
  const [x, y] = bridgePoint(BR.x0, BR.y0, BR.x1, BR.y1, BR.sag, t);
  return [x, y + 3];
};
const JUNO = onBridge(0.235);
const BRAMBLE = onBridge(0.5);
const SAGE = onBridge(0.765);

/** Trail sign on the left rim. */
const SIGN: [number, number, number] = [104, RIM_L + 2, 0.5];

/** Big saguaro on the near left bank (arm counting). */
const SAG: [number, number, number] = [74, 598, 218];

/** Leaping fish in the river below. */
const FISH: Array<[number, number, number, boolean]> = [
  [378, 546, -14, false],
  [448, 494, 16, true],
  [432, 538, 12, true],
];
const fishPts = (count: number): Point[] => FISH.slice(0, count).map(([x, y]) => [x, y - 4] as Point);

/** Jackrabbits sitting on the near right bank, led from the left, facing left. */
const RABBITS = { x: 604, y: 578, s: 0.7, flip: true, spacing: 70, pose: 'sit' as const };

/** Dusty's burrow on the left rim. */
const DUSTY: [number, number, number] = [50, RIM_L + 2, 0.58];

/** Hoot flying alongside. */
const HOOT: [number, number, number] = [560, 178, 0.62];

/* ------------------------------------------------------------------ local helpers */

type BridgeGeo = { x0: number; y0: number; x1: number; y1: number; sag: number; planks: number; rail: number };

/** The front handrail, hangers and posts of `ropeBridge()` again, so they can be drawn over the walkers. */
function bridgeFront(b: BridgeGeo = BR): string {
  const { x0, y0, x1, y1, sag, planks: k, rail } = b;
  const rope = '#E9CFA4';
  const rl = darken(rope, 0.42);
  const railC = (dy: number) => `M${n(x0)} ${n(y0 + dy)}Q${n((x0 + x1) / 2)} ${n((y0 + y1) / 2 + sag * 1.2 + dy)} ${n(x1)} ${n(y1 + dy)}`;
  let hang = '';
  for (let i = 1; i < k; i += 2) {
    const t = i / k;
    const [px, py] = bridgePoint(x0, y0, x1, y1, sag, t);
    const ry = y0 + (y1 - y0) * t + 2.4 * sag * t * (1 - t) - rail;
    hang += `M${n(px)} ${n(py)}L${n(px)} ${n(ry)}`;
  }
  let s = path(hang, 'none', stroke(rl, 3.2)) + path(hang, 'none', stroke(rope, 1.4));
  s += path(railC(-rail), 'none', stroke(rl, 6)) + path(railC(-rail), 'none', stroke(rope, 3));
  for (const [px, py] of [
    [x0, y0],
    [x1, y1],
  ])
    s += rect(px - 7, py - rail - 16, 14, rail + 34, 5, S.wood, stroke(S.woodLine, 3)) + ellipse(px, py - rail - 16, 7, 3, '#F2C9A0', stroke(S.woodLine, 2)) + circle(px, py - rail, 5, rope, stroke(rl, 2));
  return s;
}

/** Dusty's burrow with nobody home: just two shy eyes peeking out of the dark hole. */
function emptyBurrow(x: number, y: number, s: number): string {
  let a = dshadow(0, 0, 66, 8, 0.22);
  a += ellipse(0, -40, 36, 10, darken(S.sandDeep, 0.5));
  a += circle(-8, -41, 2.6, '#FFF6D8') + circle(8, -41, 2.6, '#FFF6D8');
  a += path('M-66 2C-62 -26 -44 -40 -32 -42Q0 -30 32 -42C44 -40 62 -26 66 2Z', url('snSand'), stroke(S.sandLine, 4));
  a += path('M-48 -16q6 -4 12 0M30 -12q6 -4 12 0M-8 -10q5 -3 10 0', 'none', { ...stroke(S.sandLine, 2.4), opacity: 0.6 }) + ellipse(-30, -6, 5, 3, S.stone, stroke(S.stoneLine, 2)) + ellipse(40, -4, 4, 2.6, '#FFD3B8', stroke(darken('#FFD3B8', 0.32), 2));
  return place(a, x, y, s);
}

/** A pastel trout leaping out of the water in an arc, with a splash ring under it. */
function leapFish(x: number, y: number, rot: number, flip: boolean, color: string): string {
  const ln = darken(color, 0.38);
  let a = '';
  a += path('M-24 4L-38 -8L-35 13Z', lighten(color, 0.15), stroke(ln, 3));
  a += path('M-26 4C-20 -12 4 -17 22 -5C12 7 -10 13 -26 4Z', color, stroke(ln, 3.2));
  a += path('M-4 -12Q2 -22 10 -11Z', lighten(color, 0.2), stroke(ln, 2.4));
  a += path('M-18 2Q0 -6 16 -2', 'none', { ...stroke('#FFB8D6', 3.2), opacity: 0.9 });
  a += circle(12, -5, 2.8, P.ink) + circle(13, -6, 1, '#FFFFFF');
  a += shine(-6, -8, 6, 2.4, -10, 0.6);
  const splash =
    ellipse(0, 26, 20, 5, '#FFFFFF', { opacity: 0.7 }) +
    path('M-16 24q-6 -8 -4 -14M16 24q6 -8 4 -14', 'none', stroke('#FFFFFF', 3)) +
    circle(-22, 10, 2.6, '#FFFFFF') +
    circle(24, 8, 2.2, '#FFFFFF');
  return place(splash, x, y + 6) + place(a, x, y, 1, flip, rot);
}

/** A narrow footpath zig-zagging down the right canyon wall, with little stone steps. */
function switchback(): string {
  const pts: Array<[number, number]> = [
    [796, 312],
    [676, 352],
    [784, 392],
    [664, 434],
    [770, 474],
    [690, 506],
  ];
  const d = pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x} ${y}`).join('');
  let s = path(d, 'none', { ...stroke(S.rockLine, 14), opacity: 0.35 }) + path(d, 'none', stroke('#FFE7CC', 9));
  s += path(d, 'none', { ...stroke('#E8A98E', 2), 'stroke-dasharray': '3 9' });
  return s;
}

/** A few soft little birds gliding high over the gorge. */
function birds(): string {
  let d = '';
  for (const [x, y, w] of [
    [196, 112, 12],
    [222, 98, 9],
    [432, 132, 10],
  ])
    d += `M${x - w} ${y}q${w / 2} ${-w * 0.6} ${w} 0q${w / 2} ${-w * 0.6} ${w} 0`;
  return path(d, 'none', { ...stroke('#7E6E96', 2.6), opacity: 0.6 });
}

/* ------------------------------------------------------------------ level */

export const level7: Level = {
  id: 'sc-7',
  title: 'Rope Bridge Adventure',
  findCount: 5,
  bigCount: 8,
  differences: [
    {
      id: 'hat',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'rect', x: BRAMBLE[0] - 50, y: BRAMBLE[1] - 146, w: 100, h: 62 },
      label: 'Pink hat or blue hat?',
      say: "Bramble's hat is pink… and blue!",
    },
    {
      id: 'arms',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 96, y: 464, w: 74, h: 92 },
      label: '2 cactus arms and 3 arms',
      say: 'The cactus has two arms… and three arms!',
      count: {
        a: saguaroTips(SAG[0], SAG[1], SAG[2], 2).slice(1),
        b: saguaroTips(SAG[0], SAG[1], SAG[2], 3).slice(1),
      },
    },
    {
      id: 'dusty',
      kind: 'remove',
      theme: 'memory',
      hit: { type: 'circle', cx: DUSTY[0], cy: DUSTY[1] - 50, r: 34 },
      label: 'Dusty pops up or hides?',
      say: 'Dusty pops up… and hides in his burrow!',
    },
    {
      id: 'fish',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 330, y: 462, w: 156, h: 122 },
      label: '2 fish and 3 fish',
      say: 'Two leaping fish… and three!',
      count: { a: fishPts(2), b: fishPts(3) },
    },
    {
      id: 'balloon',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'rect', x: 690, y: 44, w: 76, h: 104 },
      label: 'Yellow or mint balloon?',
      say: 'The hot-air balloon is yellow… and mint green!',
    },
    // big-kid set
    {
      id: 'juno',
      kind: 'position',
      theme: 'position',
      hit: { type: 'rect', x: JUNO[0] - 50, y: JUNO[1] - 118, w: 100, h: 122 },
      label: 'Juno sits or stands?',
      say: 'Juno sits down on the bridge… and stands up tall!',
    },
    {
      id: 'rabbits',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: RABBITS.x - 38, y: 488, w: 170, h: 96 },
      label: '2 jackrabbits and 3',
      say: 'Two jackrabbits… and three jackrabbits!',
      count: { a: jackrabbitPoints(RABBITS.x, RABBITS.y, { ...RABBITS, count: 2 }), b: jackrabbitPoints(RABBITS.x, RABBITS.y, { ...RABBITS, count: 3 }) },
    },
    {
      id: 'sage',
      kind: 'direction',
      theme: 'left-right',
      hit: { type: 'rect', x: SAGE[0] - 56, y: SAGE[1] - 98, w: 112, h: 102 },
      label: 'Tail curls left or right?',
      say: "Sage's curly tail is on this side… and that side!",
    },
    // replay extra
    {
      id: 'hoot',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'rect', x: 498, y: 100, w: 124, h: 74 },
      label: 'Brown or lilac Hoot?',
      say: 'Hoot is sandy brown… and lilac!',
    },
  ],
  draw(c) {
    let s = defs(canyonDefs());

    /* ---------------- sky */
    s += sky('day', { glow: [86, 80, 120] });
    s += sun(86, 80, 38, { mood: 'happy' });
    s += streakCloud(316, 66, 220) + streakCloud(616, 150, 140, { opacity: 0.9 }) + streakCloud(250, 172, 110, { opacity: 0.8 });
    s += hotAirBalloon(420, 44, 0.2, { color: '#B79BFF', stripe: '#FFFFFF', pattern: 'bands', stripes: 2, flame: false });
    s += hotAirBalloon(722, 84, 0.46, { color: c.pick('balloon', '#FFE38A', '#9FE6C4'), stripe: '#FF9FB4', stripes: 3, sandbags: 2 });
    s += birds();

    /* ---------------- far end of the gorge: mesas, hoodoos, the waterfall and the river */
    s += farMesas(420, { seed: 7, height: 78 });
    s += mesa(470, 446, 190, 86, { seed: 4, bands: 2, top: 0.72 });
    s += desertGround(438, { seed: 12, wave: 6, tufts: 0, pebbles: 3, ripples: false });
    s += river(
      [
        [470, 444, 9],
        [452, 478, 16],
        [420, 520, 30],
        [402, 562, 52],
        [414, 640, 68],
      ],
      { seed: 5 },
    );
    s += waterfall(470, 362, 446, 30);
    s += rainbow(470, 440, 44, 4.5, P.rainbow, 0.55);
    s += hoodoo(318, 470, 84, { stack: 3 }) + hoodoo(296, 466, 56, { stack: 2, flip: true });
    s += hoodoo(576, 466, 70, { stack: 3, flip: true });

    /* ---------------- the near canyon walls */
    s += canyonWall('left', 292, 644, 644 - RIM_L, { seed: 3, bands: 5 });
    s += canyonWall('right', 528, 640, 640 - RIM_R, { seed: 6, bands: 5 });
    // ledge plants on the cliff faces
    s += pricklyPear(200, 412, 0.26, { pads: 4, flowers: 1, fruit: 0 });
    s += grassTuft(626, 410, 0.7) + desertFlower(608, 410, 0.6, { kind: 'lupine' });
    s += switchback();
    s += jackrabbit(712, 420, 0.42, { pose: 'hop', flip: true });

    /* ---------------- left rim: Dusty's lookout and the trail sign */
    s += c.on('dusty') ? emptyBurrow(DUSTY[0], DUSTY[1], DUSTY[2]) : dusty(DUSTY[0], DUSTY[1], { s: DUSTY[2], pose: 'lookout', mood: 'happy', burrow: true });
    s += trailSign(SIGN[0], SIGN[1], SIGN[2], {
      boards: [
        { symbol: 'tent', dir: 1 },
        { symbol: 'drop', dir: -1 },
      ],
    });

    /* ---------------- right rim: a little camp in the pines */
    s += pine(794, RIM_R + 2, 74);
    s += pine(690, RIM_R + 2, 92, { cones: 2 });
    s += tent(742, RIM_R + 2, 0.46, { color: '#9ED8A6', flag: '#FF8FB1' });

    /* ---------------- the bridge and the walkers */
    s += ropeBridge(BR.x0, BR.y0, BR.x1, BR.y1, { sag: BR.sag, planks: BR.planks, rail: BR.rail, posts: false });
    s += juno(JUNO[0], JUNO[1], { s: 0.62, pose: c.pick('juno', 'sit', 'stand'), mood: 'happy', bandana: S.brights[3], shadow: false, look: 0.4 });
    s += bramble(BRAMBLE[0], BRAMBLE[1], { s: 0.72, pose: 'wave', mood: 'joy', hat: c.pick('hat', '#F28B7C', '#7FC8FF'), bandana: '#FFC35C', shadow: false });
    s += sage(SAGE[0], SAGE[1], { s: 0.66, pose: 'cheer', mood: 'joy', shadow: false, pack: S.brights[0], flip: c.on('sage') });
    s += bridgeFront();

    /* ---------------- Hoot flies alongside */
    s += hoot(HOOT[0], HOOT[1], { s: HOOT[2], pose: 'fly', mood: 'joy', color: c.pick('hoot', '#D7AE8A', '#C9B4F0'), shadow: false });

    /* ---------------- the near river banks */
    s += sandHill(110, 652, 560, 150);
    s += sandHill(700, 652, 470, 138);
    s += saguaro(SAG[0], SAG[1], SAG[2], { arms: c.pick('arms', 2, 3), flowers: 3 });
    s += boulder(206, 594, 84, 44, { color: '#F7C0A4', flower: S.flowers[0] });
    s += flowerPatch(4, 5, { x: 250, y: 566, w: 80, h: 26 }, { s: 0.7 });
    s += pricklyPear(770, 600, 0.5, { pads: 6, flowers: 2, fruit: 1 });
    s += jackrabbits(RABBITS.x, RABBITS.y, { ...RABBITS, count: c.pick('rabbits', 2, 3), colors: ['#E3CDB8', '#F2D9C4', '#D9C2B0'] });
    s += pebbles(8, 4, { x: 488, y: 586, w: 50, h: 10 });

    /* ---------------- leaping fish */
    FISH.slice(0, c.pick('fish', 2, 3)).forEach(([x, y, rot, flip], i) => (s += leapFish(x, y, rot, flip, ['#FFB89A', '#B79BFF', '#FFD45C'][i])));

    s += butterflies(212, 470, { count: 2, s: 0.3, spread: 0.5, seed: 3 });
    s += sparkle(160, 36, 7, '#FFFFFF') + sparkle(470, 30, 6, '#FFFFFF') + sparkle(600, 44, 5, '#FFFFFF');
    return s;
  },
  sticker: {
    id: 'st-sc-7',
    name: 'Bridge Buddy Bramble',
    draw: () => {
      const b: BridgeGeo = { x0: 34, y0: 160, x1: 166, y1: 160, sag: 14, planks: 7, rail: 44 };
      const cliff = (flip: boolean) =>
        place(
          path('M-8 32V8C-8 -2 0 -6 12 -6H40C50 -6 54 2 52 12L48 32Z', '#F6AE8C', stroke('#B5635C', 3.5)) +
            path('M-6 4H48', 'none', { ...stroke('#FFE3C6', 6) }) +
            path('M-6 18Q20 14 50 20', 'none', { ...stroke('#EE9886', 4), opacity: 0.8 }),
          flip ? 186 : 14,
          166,
          1,
          flip,
        );
      let s = defs(canyonDefs());
      s += circle(100, 102, 86, '#CDEEFB', { opacity: 0.95 });
      s += path('M30 150C50 136 70 146 100 140C130 134 150 146 170 150V160H30Z', '#FFD3B8');
      s += cliff(false) + cliff(true);
      s += ropeBridge(b.x0, b.y0, b.x1, b.y1, { sag: b.sag, planks: b.planks, rail: b.rail, posts: false });
      const [bx, by] = bridgePoint(b.x0, b.y0, b.x1, b.y1, b.sag, 0.5);
      s += bramble(bx, by + 3, { s: 0.74, pose: 'wave', mood: 'joy', hat: '#F28B7C', bandana: '#FFC35C', shadow: false });
      s += bridgeFront(b);
      s += hoot(160, 66, { s: 0.3, pose: 'fly', mood: 'joy', shadow: false });
      s += sparkle(36, 52, 8, '#FFFFFF') + sparkle(56, 28, 5, '#FFFFFF');
      return s;
    },
  },
};
