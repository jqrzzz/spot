/**
 * Level 3 — Cocoa Under the Stars (finale).
 * Night on the very top of the volcano, high above a sea of clouds. Silver observatory domes sit
 * on the summit, the Milky Way spills across the sky, shooting stars zip by and, far away, a
 * gentle lava flow glows on a neighbouring volcano. Kiki throws a cosy cocoa party for all her
 * canyon friends on a woven mat under a string of glowing paper lanterns.
 * Practises shapes, counting, colours, sizes, left & right, feelings, music and position.
 */
import type { Level, Point } from '../../core/types.ts';
import { defs, heart, path, sparkle, star, stroke, url } from '../../art/kit.ts';
import { bramble, hoot, juno, sage } from '../sunset-canyon/characters.ts';
import { campLantern } from '../sunset-canyon/props.ts';
import { kiki } from './characters.ts';
import {
  H,
  cinderCone,
  cloudSea,
  cocoaMug,
  cocoaPot,
  farVolcano,
  flyingGoose,
  garlandPoint,
  hawaiiDefs,
  islandSky,
  lavaGlow,
  lavaRibbon,
  milkyWay,
  moon,
  observatory,
  paperLantern,
  shootingStar,
  telescope,
  ukulele,
  wovenBasket,
  wovenMat,
} from './props.ts';

/* ------------------------------------------------------------------ layout */

const MOON: [number, number, number] = [690, 84, 40];
/** The extra shooting star (head, trail length) and the one that is always there. */
const SHOOT: [number, number, number] = [478, 150, 120];
const SHOOT_FIXED: [number, number, number] = [176, 84, 110];

/** The faraway volcano peeking over the cloud sea, and its glowing flows. */
const FAR: [number, number, number, number] = [176, 330, 420, 124];
const FLOWS: Array<Array<[number, number]>> = [
  [
    [190, 212],
    [208, 244],
    [226, 276],
    [244, 314],
  ],
  [
    [162, 214],
    [144, 246],
    [124, 278],
    [104, 314],
  ],
];
const flowPts = (k: number): Point[] => FLOWS.slice(0, k).map((f) => f[1] as Point);

/** The summit observatories: [x, base, s]. */
const DOME_SMALL: [number, number, number] = [548, 276, 0.7];
const DOME_BIG: [number, number, number] = [680, 280, 0.88];

/** Kiki's auntie gliding by in the night sky: two spots. */
const GOOSE_A: Point = [300, 150];
const GOOSE_B: Point = [394, 72];

/** The lantern string between two posts: x0, y0, x1, y1, sag. */
const STRING: [number, number, number, number, number] = [34, 330, 520, 320, 18];
const LANTERN_T = [0.16, 0.33, 0.5, 0.67];
const LANTERN_C = [H.brights[1], '#FF9F7A', H.brights[4], '#FF7F9E'];
const LANTERN_S = 1.3;
const lanternPts = (k: number): Point[] =>
  LANTERN_T.slice(0, k).map((t) => {
    const [x, y] = garlandPoint(STRING[0], STRING[1], STRING[2], STRING[3], STRING[4], t);
    return [Math.round(x), Math.round(y + 26 * LANTERN_S)] as Point;
  });

const MAT: [number, number, number] = [392, 528, 300];
const POT: [number, number] = [326, 548];
const UKE: [number, number] = [456, 556];

const SAGE: [number, number, number] = [64, 594, 0.84];
const BRAMBLE: [number, number, number] = [180, 594, 1.1];
/** Little love hearts that pop up around Bramble's head: [x, y, size]. */
const HEARTS: Array<[number, number, number]> = [
  [110, 458, 12],
  [128, 428, 10],
  [234, 428, 10],
  [246, 462, 11],
];
const KIKI: [number, number, number] = [392, 514, 1.0];
const JUNO: [number, number, number] = [530, 524, 0.84];
const TELESCOPE: [number, number, number] = [652, 558, 0.84];
const HOOT: [number, number, number] = [740, 592, 0.9];

/* ------------------------------------------------------------------ local helpers */

/** The rounded summit plateau in front, cinder-dark with a few stones. */
function summitGround(): string {
  const top = 'M-10 436C120 418 260 410 400 416C540 422 680 420 810 404';
  let s = path(`${top}V610H-10Z`, url('hwRockNight'));
  s += path(top, 'none', stroke('#3F3678', 3.6));
  s += path('M30 470q20 -8 40 0M600 470q18 -7 36 0M720 520q16 -6 32 0M260 590q18 -7 36 0', 'none', { ...stroke('#3F3678', 2.4), opacity: 0.4 });
  s += path('M-10 446C140 428 280 420 400 426', 'none', { ...stroke('#FFFFFF', 3), opacity: 0.18 });
  return s;
}

/** A simple wooden post for the lantern string. */
function post(x: number, top: number, base: number): string {
  return path(`M${x} ${top}V${base}`, 'none', stroke(H.woodLine, 11)) + path(`M${x} ${top}V${base}`, 'none', stroke(H.wood, 5.5)) + path(`M${x - 8} ${top}H${x + 8}`, 'none', stroke(H.woodLine, 6));
}

/** An extra-bright shooting star with a thick glowing trail. */
function brightShootingStar(x: number, y: number, len: number, angle: number): string {
  const a = (angle * Math.PI) / 180;
  const tx = x + Math.cos(a) * len;
  const ty = y + Math.sin(a) * len;
  return path(`M${x} ${y}L${tx.toFixed(1)} ${ty.toFixed(1)}`, 'none', { ...stroke('#FFF3C4', 12), opacity: 0.35 }) + shootingStar(x, y, len, { angle }) + star(x, y, 13, '#FFE9A8', { outline: '#F2C96A', width: 2.6 });
}

/* ------------------------------------------------------------------ level */

export const level3: Level = {
  id: 'hw-3',
  title: 'Cocoa Under the Stars',
  findCount: 5,
  bigCount: 11,
  differences: [
    {
      id: 'moon',
      kind: 'shape',
      theme: 'shapes',
      hit: { type: 'circle', cx: MOON[0], cy: MOON[1], r: 54 },
      label: 'Round or crescent moon?',
      say: 'A big round moon… and a thin crescent moon!',
    },
    {
      id: 'lanterns',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 90, y: 334, w: 306, h: 70 },
      label: '3 lanterns and 4 lanterns',
      say: 'Three glowing lanterns… and four glowing lanterns!',
      count: { a: lanternPts(3), b: lanternPts(4) },
    },
    {
      id: 'roof',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'rect', x: DOME_SMALL[0] - 44, y: 192, w: 88, h: 60 },
      label: 'Silver or pink dome?',
      say: 'The little dome is silver… and pink!',
    },
    {
      id: 'shooting',
      kind: 'add',
      theme: 'nature',
      hit: { type: 'rect', x: SHOOT[0] - 24, y: 64, w: 136, h: 110 },
      label: 'One more shooting star?',
      say: 'Whoosh! Another shooting star — make a wish!',
    },
    {
      id: 'pot',
      kind: 'size',
      theme: 'size',
      hit: { type: 'rect', x: POT[0] - 50, y: 440, w: 104, h: 118 },
      label: 'Big or small cocoa pot?',
      say: 'A little cocoa pot… and a big one for everybody!',
    },
    // big-kid set
    {
      id: 'dome',
      kind: 'add',
      theme: 'nature',
      hit: { type: 'rect', x: DOME_BIG[0] - 70, y: 158, w: 130, h: 100 },
      label: 'Open or closed dome?',
      say: 'The big dome opens up so its telescope can peek at the stars!',
    },
    {
      id: 'telescope',
      kind: 'direction',
      theme: 'left-right',
      hit: { type: 'rect', x: TELESCOPE[0] - 72, y: 452, w: 144, h: 112 },
      label: 'Telescope left or right?',
      say: 'The telescope points this way… and that way!',
    },
    {
      id: 'bramble',
      kind: 'expression',
      theme: 'emotions',
      hit: { type: 'rect', x: 92, y: 414, w: 170, h: 96 },
      label: 'Laughing or heart eyes?',
      say: 'Bramble is laughing… and he loves his cocoa!',
    },
    {
      id: 'ukulele',
      kind: 'remove',
      theme: 'music',
      hit: { type: 'rect', x: UKE[0] - 58, y: 512, w: 160, h: 72 },
      label: 'Ukulele or no ukulele?',
      say: 'Strum, strum! The ukulele is ready for a song.',
    },
    {
      id: 'goose',
      kind: 'position',
      theme: 'position',
      hit: { type: 'rect', x: 250, y: 30, w: 190, h: 160 },
      label: 'Where is the flying goose?',
      say: 'Auntie goose glides low… and then up high by the stars!',
    },
    // replay extra
    {
      id: 'flows',
      kind: 'count',
      theme: 'nature',
      hit: { type: 'rect', x: 94, y: 204, w: 160, h: 110 },
      label: '1 lava flow and 2 lava flows',
      say: 'Far away, one glowing lava river… and two!',
      count: { a: flowPts(1), b: flowPts(2) },
    },
  ],
  draw(c) {
    let s = defs(hawaiiDefs());

    /* ---------------- the starry sky */
    s += islandSky('night', { stars: 46, starDepth: 0.55, seed: 9 });
    s += milkyWay(0, 300, 620, 0, { width: 84, seed: 5 });
    s += moon(MOON[0], MOON[1], MOON[2], { full: !c.on('moon'), mood: 'happy' });
    s += shootingStar(SHOOT_FIXED[0], SHOOT_FIXED[1], SHOOT_FIXED[2], { angle: -24 });
    if (c.on('shooting')) s += brightShootingStar(SHOOT[0], SHOOT[1], SHOOT[2], -32);
    s += flyingGoose(...(c.pick('goose', GOOSE_A, GOOSE_B) as [number, number]), 0.62, { flip: true });

    /* ---------------- the faraway glowing volcano and the cloud sea */
    s += lavaGlow(FAR[0], FAR[1] - FAR[3], 110, 0.75);
    s += farVolcano(FAR[0], FAR[1], FAR[2], FAR[3], { time: 'night', glow: true, ridges: false });
    FLOWS.slice(0, c.pick('flows', 1, 2)).forEach((f) => (s += lavaRibbon(f, 10, { crust: '#7E5A9E' })));
    s += cloudSea(318, { time: 'night', seed: 6 });
    s += lavaGlow(176, 338, 90, 0.5);

    /* ---------------- the summit and its observatories */
    s += cinderCone(620, 440, 560, 178, { time: 'night', seed: 3 });
    s += observatory(DOME_SMALL[0], DOME_SMALL[1], DOME_SMALL[2], { lit: true, color: '#E4E0F8', dome: c.on('roof') ? '#FFB3CB' : undefined });
    s += observatory(DOME_BIG[0], DOME_BIG[1], DOME_BIG[2], { lit: true, open: c.on('dome') });
    s += summitGround();

    /* ---------------- the lantern string */
    s += post(STRING[0], STRING[1] - 4, 480) + post(STRING[2], STRING[3] - 4, 452);
    s += path(`M${STRING[0]} ${STRING[1]}Q${(STRING[0] + STRING[2]) / 2} ${(STRING[1] + STRING[3]) / 2 + STRING[4] * 2} ${STRING[2]} ${STRING[3]}`, 'none', stroke('#3F3678', 2.4));
    LANTERN_T.slice(0, c.pick('lanterns', 3, 4)).forEach((t, i) => {
      const [x, y] = garlandPoint(STRING[0], STRING[1], STRING[2], STRING[3], STRING[4], t);
      s += paperLantern(x, y, LANTERN_S, LANTERN_C[i]);
    });

    /* ---------------- the cocoa party */
    s += wovenMat(MAT[0], MAT[1], MAT[2], { border: H.brights[0] });
    s += juno(JUNO[0], JUNO[1], { s: JUNO[2], pose: 'sit', mood: 'sleepy', look: -0.5, bandana: H.brights[4] });
    s += kiki(KIKI[0], KIKI[1], { s: KIKI[2], pose: 'sit', mood: 'joy', flower: '#FFFFFF', holding: cocoaMug(0, -36, 0.8, H.brights[1], { marsh: 3 }) });
    s += cocoaPot(POT[0], POT[1], c.pick('pot', 0.78, 1.14));
    s += wovenBasket(500, 572, 0.6);
    s += cocoaMug(380, 578, 0.62, H.brights[4]);
    if (!c.on('ukulele')) s += ukulele(UKE[0], UKE[1], 1, { rot: 74 });
    s += campLantern(250, 572, 0.6, { lit: true });

    /* ---------------- the friends */
    s += sage(SAGE[0], SAGE[1], { s: SAGE[2], pose: 'point', mood: 'joy', look: 0.6, flip: false });
    s += bramble(BRAMBLE[0], BRAMBLE[1], { s: BRAMBLE[2], pose: 'hold', mood: c.pick('bramble', 'joy', 'love'), bandana: '#FFD45C', holding: cocoaMug(0, -40, 1.1, '#FF8FB1', { steam: false }) });
    if (c.on('bramble')) HEARTS.forEach(([x, y, r]) => (s += heart(x, y, r, '#FF7F9E', stroke('#C94F72', 2))));
    s += telescope(TELESCOPE[0], TELESCOPE[1], TELESCOPE[2], { flip: c.on('telescope'), angle: 34 });
    s += hoot(HOOT[0], HOOT[1], { s: HOOT[2], pose: 'wave', mood: 'happy', glasses: '#B9A6F2' });

    s += sparkle(560, 360, 6, '#FFF6D8') + sparkle(760, 380, 5, '#FFF6D8') + sparkle(20, 420, 5, '#FFF6D8');
    return s;
  },
  sticker: {
    id: 'st-hw-3',
    name: 'Starry Cocoa Kiki',
    draw: () =>
      defs(hawaiiDefs()) +
      moon(146, 54, 26, { full: true, mood: 'sleepy' }) +
      sparkle(40, 40, 8, '#FFF3C8') +
      sparkle(70, 80, 5, '#FFF3C8') +
      kiki(100, 190, { s: 1.08, pose: 'sit', mood: 'joy', shadow: false, holding: cocoaMug(0, -36, 0.8, H.brights[0], { marsh: 3 }) }),
  },
};
