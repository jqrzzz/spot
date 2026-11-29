/**
 * Level 5 — Kelp Forest Submarine.
 * Deep in a cool blue kelp forest, Shelby peeks out of the front window of a little yellow
 * submarine as it hums along with its headlight shining. Splash the dolphin races alongside,
 * tiny fish swirl between the swaying kelp, a striped float bobs on its mooring rope and big
 * sea fans wave on the sand. Practises counting (portholes, fish), colours and position.
 */
import type { Level, Point } from '../../core/types.ts';
import { circle, darken, defs, ellipse, face, g, lighten, linear, n, path, range, rect, rng, shine, sparkle, stroke, url } from '../../art/kit.ts';
import { coralFish, fishSchool, marina, pinch, schoolPoints, splash, tinyFish } from './characters.ts';
import {
  R,
  anchor,
  anemone,
  brainCoral,
  bubble,
  bubbleTrail,
  bubbles,
  fanCoral,
  kelp,
  lightRays,
  place,
  reefDefs,
  reefRock,
  sand,
  scallop,
  seaGrass,
  spiralShell,
  starfish,
  submarine,
  surface,
  tubeCoral,
  urchin,
} from './props.ts';

/* ------------------------------------------------------------------ layout */

const SURF = 34;
const FLOOR = 504;

/** Submarine centre and scale. */
const SUB: [number, number, number] = [360, 258, 1.42];
const subPt = (lx: number, ly: number): Point => [SUB[0] + lx * SUB[2], SUB[1] + ly * SUB[2]];

/** Porthole centres (local to the sub). The changed picture has only the first two. */
const PORTS_L: Array<[number, number]> = [
  [-46, -2],
  [-14, -2],
  [18, -2],
];
const portPts = (k: number): Point[] => PORTS_L.slice(0, k).map(([x, y]) => subPt(x, y));

/** The fish school (leader position). */
const SCHOOL: { x: number; y: number; s: number; spread: number; seed: number } = { x: 250, y: 136, s: 1.6, spread: 0.8, seed: 4 };
const schoolPts = (k: number): Point[] => schoolPoints(SCHOOL.x, SCHOOL.y, k, { s: SCHOOL.s, spread: SCHOOL.spread, seed: SCHOOL.seed });

/** Splash racing alongside. */
const SPLASH: [number, number, number] = [300, 452, 1.3];

/** Mooring float and its anchor. */
const FLOAT: [number, number, number] = [574, 104, 26];
const ANCHOR: [number, number] = [566, 548];

/** Big sea fan on the right. */
const FAN: [number, number, number] = [690, 548, 1.12];

/* ------------------------------------------------------------------ local helpers */

/** Shelby's head peeking out of the sub's round window (drawn around the window centre). */
function shelbyPeek(): string {
  const skin = '#A9E8C4';
  const L = '#4F9C80';
  return (
    // a flipper pressed to the glass
    ellipse(-12, 13, 7, 4.5, skin, { ...stroke(L, 2), transform: 'rotate(-30 -12 13)' }) +
    path('M-15 -1C-15 -13 -7 -18 1 -18C10 -18 16 -11 15 -1C14 9 8 14 0 14C-8 14 -15 9 -15 -1Z', skin, stroke(L, 2.4)) +
    circle(-9, -10, 1.6, lighten(skin, 0.45)) +
    circle(9, -13, 1.3, lighten(skin, 0.45)) +
    face({ x: 1, y: -2, s: 0.4, mood: 'joy', look: 1, gap: 13 }) +
    ellipse(12, 13, 7, 4.5, skin, { ...stroke(L, 2), transform: 'rotate(30 12 13)' })
  );
}

/** Tall periscope rising out of the sub's tower (drawn behind the sub). */
function periscope(): string {
  const col = lighten(R.lemon, 0.15);
  const ln = darken(R.lemon, 0.36);
  const fin = R.coral;
  const fl = darken(fin, 0.34);
  const d = 'M12 -60V-122H30';
  const a =
    path(d, 'none', stroke(ln, 12)) +
    path(d, 'none', stroke(col, 6.5)) +
    rect(28, -131, 14, 18, 4, fin, stroke(fl, 3)) +
    ellipse(42, -122, 3, 6, '#CFF6F6', stroke(fl, 2)) +
    path('M9 -112V-80', 'none', { ...stroke('#FFFFFF', 2.4), opacity: 0.6 });
  return place(a, SUB[0], SUB[1], SUB[2]);
}

/** The headlight beam fanning out ahead of the sub, with sparkly motes caught in it. */
function headBeam(): string {
  const a =
    path('M92 -6L236 -62Q254 0 236 56L92 6Z', url('k5Beam')) +
    path('M96 -3L210 -32Q222 0 210 28L96 3Z', url('k5Beam'), { opacity: 0.8 }) +
    circle(102, 0, 22, '#FFF6B8', { opacity: 0.35 }) +
    circle(102, 0, 13, '#FFF9D6', { opacity: 0.55 });
  let motes = '';
  for (const [mx, my, mr] of [
    [140, -12, 2.4],
    [164, 16, 2],
    [188, -28, 2.6],
    [206, 6, 2],
    [222, -12, 1.8],
    [186, 32, 1.6],
  ] as const)
    motes += circle(mx, my, mr, '#FFFFFF', { opacity: 0.85 });
  return place(a + motes, SUB[0], SUB[1], SUB[2]) + sparkle(subPt(172, -6)[0], subPt(172, -6)[1], 8, '#FFFDE8');
}

/** Headlight lamp on the sub's nose (lit or dark). */
function lamp(lit: boolean): string {
  const [x, y] = subPt(98, 2);
  return (
    circle(x, y, 10, lit ? '#FFF4A6' : '#C9D4E8', stroke(darken(R.lemon, 0.36), 3.4)) +
    circle(x - 3, y - 3, 3, '#FFFFFF', { opacity: lit ? 0.95 : 0.6 })
  );
}

/** Round mooring float with a white band, its rope running down to the anchor. */
function mooringFloat(x: number, y: number, r: number, color: string): string {
  const ln = darken(color, 0.34);
  return (
    circle(x, y, r, color, stroke(ln, 3.6)) +
    path(`M${n(x - r + 1)} ${n(y - 4)}Q${n(x)} ${n(y + 5)} ${n(x + r - 1)} ${n(y - 4)}L${n(x + r - 2)} ${n(y + 6)}Q${n(x)} ${n(y + 15)} ${n(x - r + 2)} ${n(y + 6)}Z`, '#FFFFFF', stroke(ln, 2.4)) +
    circle(x, y, r, 'none', stroke(ln, 3.6)) +
    rect(x - 6, y + r - 3, 12, 8, 3, lighten(color, 0.3), stroke(ln, 2.6)) +
    shine(x - r * 0.4, y - r * 0.45, r * 0.3, r * 0.17, -35, 0.7)
  );
}

/** A soft, outline-free kelp silhouette far away in the blue. */
function farKelp(x: number, base: number, h: number, seed: number, color: string): string {
  const r = rng(seed);
  let d = `M${n(x)} ${n(base)}`;
  let px = x;
  const steps = 5;
  for (let i = 1; i <= steps; i++) {
    const nx = x + Math.sin(i * 1.2 + seed) * 16;
    d += `Q${n(px + (i % 2 ? 12 : -12))} ${n(base - (h * (i - 0.5)) / steps)} ${n(nx)} ${n(base - (h * i) / steps)}`;
    px = nx;
  }
  let leaves = '';
  for (let i = 0; i < 5; i++) {
    const t = 0.2 + i * 0.16;
    const ly = base - h * t;
    const lx = x + Math.sin(t * steps * 1.2 + seed) * 12;
    const side = i % 2 ? 1 : -1;
    const len = 26 + r() * 12;
    leaves += ellipse(lx + side * len * 0.5, ly - len * 0.35, len * 0.55, 7, color, { transform: `rotate(${n(side * -38)} ${n(lx + side * len * 0.5)} ${n(ly - len * 0.35)})` });
  }
  return path(d, 'none', stroke(color, 9)) + leaves;
}

/** A ring of tiny fish swirling around (cx, cy). */
function fishSwirl(cx: number, cy: number, rad: number, count: number, colors: string[]): string {
  return range(count)
    .map((i) => {
      const ang = (360 / count) * i;
      const t = (ang * Math.PI) / 180;
      const x = cx + Math.cos(t) * rad;
      const y = cy + Math.sin(t) * rad * 0.62;
      // swim clockwise: tangent direction
      return place(tinyFish(0, 0, 0.78, colors[i % colors.length], { stripe: '#FFFFFF' }), x, y, 1, false, ang + 90);
    })
    .join('');
}

/* ------------------------------------------------------------------ level */

export const level5: Level = {
  id: 'cc-5',
  title: 'Kelp Forest Submarine',
  findCount: 5,
  differences: [
    {
      id: 'headlight',
      kind: 'remove',
      theme: 'memory',
      hit: { type: 'rect', x: 478, y: 160, w: 246, h: 190 },
      label: 'Light on and light off',
      say: 'The headlight is shining… and now it is off!',
    },
    {
      id: 'fan',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'rect', x: 604, y: 384, w: 172, h: 168 },
      label: 'Purple fan and pink fan',
      say: 'The big sea fan is purple… and pink!',
    },
    {
      id: 'periscope',
      kind: 'remove',
      theme: 'position',
      hit: { type: 'rect', x: 354, y: 60, w: 84, h: 106 },
      label: 'Periscope up and down',
      say: 'The periscope pops up… and hides away!',
    },
    {
      id: 'fish',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 106, y: 46, w: 188, h: 152 },
      label: '4 fish and 3 fish',
      say: 'Four little fish… and three little fish!',
      count: { a: schoolPts(4), b: schoolPts(3) },
    },
    {
      id: 'splash-flipper',
      kind: 'position',
      theme: 'position',
      hit: { type: 'rect', x: 282, y: 392, w: 106, h: 128 },
      label: 'Flipper up and flipper down',
      say: 'Splash waves a flipper up high… and tucks it down low!',
    },
    // replay extras
    {
      id: 'portholes',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 262, y: 224, w: 156, h: 64 },
      label: '3 windows and 2 windows',
      say: 'Three round windows… and two round windows!',
      count: { a: portPts(3), b: portPts(2) },
    },
    {
      id: 'float',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'circle', cx: FLOAT[0], cy: FLOAT[1], r: 44 },
      label: 'Pink float and yellow float',
      say: 'The bobbing float is pink… and yellow!',
    },
  ],
  draw(c) {
    let s = defs(
      reefDefs(),
      linear('k5Water', [
        [0, '#C6F0F4'],
        [0.22, '#8FD0E8'],
        [0.6, '#6AAEDF'],
        [1, '#6A9CD8'],
      ]),
      linear(
        'k5Beam',
        [
          [0, '#FFF6B8', 0.85],
          [0.55, '#FFF8CC', 0.42],
          [1, '#FFFBE0', 0.08],
        ],
        0,
        0,
        1,
        0,
      ),
      linear('k5Sand', [
        [0, '#F6E6CF'],
        [0.5, '#EED8BC'],
        [1, '#DCC2A6'],
      ]),
    );

    /* deep cool water */
    s += rect(0, 0, 800, 600, 0, url('k5Water'));
    s += surface(SURF, { seed: 6 });
    s += lightRays(12, 6, { h: 500, top: SURF, opacity: 0.55 });

    /* far kelp forest in the blue */
    for (const [x, h, sd] of [
      [130, 360, 1],
      [204, 300, 2],
      [440, 340, 3],
      [520, 280, 4],
      [640, 360, 5],
      [716, 300, 6],
    ] as const)
      s += farKelp(x, FLOOR + 10, h, sd, '#8CC0E2');
    for (const [x, h, sd] of [
      [168, 260, 7],
      [480, 240, 8],
      [596, 250, 9],
    ] as const)
      s += farKelp(x, FLOOR + 10, h, sd, '#9CCCE6');

    /* mooring rope from the float to the anchor (behind everything in the middle) */
    s += path(`M${FLOAT[0]} ${FLOAT[1] + FLOAT[2] + 4}Q${FLOAT[0] + 22} 330 ${ANCHOR[0] + 6} ${ANCHOR[1] - 68}`, 'none', stroke('#B58A62', 5)) +
      path(`M${FLOAT[0]} ${FLOAT[1] + FLOAT[2] + 4}Q${FLOAT[0] + 22} 330 ${ANCHOR[0] + 6} ${ANCHOR[1] - 68}`, 'none', { ...stroke('#F2D3A6', 2.4), 'stroke-dasharray': '5 4' });

    /* sea floor */
    s += path(`M-10 ${FLOOR}Q200 ${FLOOR - 18} 400 ${FLOOR - 4}T810 ${FLOOR - 10}V610H-10Z`, '#9FC6E4', { opacity: 0.6 });
    s += sand(FLOOR + 10, { seed: 14, wave: 12 });

    /* back-row kelp (slightly cooler green) */
    s += kelp(118, FLOOR + 14, 380, { seed: 4, color: '#7FCFA6', sway: 14 });
    s += kelp(470, FLOOR + 14, 300, { seed: 7, color: '#7FCFA6', sway: 12, leaves: 6 });
    s += kelp(612, FLOOR + 14, 330, { seed: 2, color: '#86D6B0', sway: 14, leaves: 7 });

    /* reef on the sand: left */
    s += reefRock(150, FLOOR + 40, 170, 82, { moss: R.mint, holes: true });
    s += brainCoral(118, FLOOR + 6, 0.6, R.peach);
    s += tubeCoral(212, FLOOR + 14, 0.62, R.lemon, { tubes: 5 });
    s += fanCoral(56, FLOOR + 30, 0.95, '#9FD3FF');

    /* reef on the sand: right */
    s += reefRock(520, FLOOR + 42, 120, 56, { moss: '#C9F2DC' });
    s += anchor(ANCHOR[0], ANCHOR[1], 0.56, { rope: false, rot: 8 });

    /* the swirling school and the float */
    s += fishSwirl(706, 128, 54, 8, ['#FFE38A', '#FFB8D6', '#A6EBCB', '#C9AEFF']);
    s += mooringFloat(FLOAT[0], FLOAT[1], FLOAT[2], c.pick('float', '#FF9DB4', '#FFE38A'));

    /* the little school leading the way */
    s += fishSchool(SCHOOL.x, SCHOOL.y, { count: c.pick('fish', 4, 3), colors: ['#9FD3FF', '#FFB8D6', '#A6EBCB', '#FFE38A'], s: SCHOOL.s, spread: SCHOOL.spread, seed: SCHOOL.seed });

    /* the submarine */
    if (c.on('periscope') === false) s += periscope();
    if (!c.on('headlight')) s += headBeam();
    s += bubbleTrail(subPt(-122, 8)[0], subPt(-122, 8)[1] + 10, 4, 1, 3);
    s += submarine(SUB[0], SUB[1], SUB[2], { color: R.lemon, fin: R.coral, portholes: 0, periscope: false, light: false, window: shelbyPeek() });
    for (const [px, py] of portPts(c.pick('portholes', 3, 2))) {
      const r = 13 * SUB[2];
      const ln = darken(R.lemon, 0.36);
      s += circle(px, py, r + 4, lighten(R.lemon, 0.35), stroke(ln, 4)) + circle(px, py, r - 2, '#BDEFF2', stroke(ln, 3)) + path(`M${n(px - r * 0.55)} ${n(py - r * 0.1)}Q${n(px - r * 0.45)} ${n(py - r * 0.55)} ${n(px)} ${n(py - r * 0.6)}`, 'none', { ...stroke('#FFFFFF', 3), opacity: 0.85 });
    }
    s += lamp(!c.on('headlight'));

    /* Splash racing alongside */
    s += splash(SPLASH[0], SPLASH[1], { s: SPLASH[2], pose: c.pick('splash-flipper', 'wave', 'swim'), mood: 'joy' });
    s += bubble(SPLASH[0] - 162, SPLASH[1] - 22, 6) + bubble(SPLASH[0] - 180, SPLASH[1] - 6, 4) + bubble(SPLASH[0] - 196, SPLASH[1] - 26, 5);

    /* front kelp, framing the picture */
    s += kelp(26, FLOOR + 90, 520, { seed: 3, sway: 16 });
    s += kelp(780, FLOOR + 90, 500, { seed: 8, sway: 14 });

    /* big sea fan */
    s += fanCoral(FAN[0], FAN[1], FAN[2], c.pick('fan', R.lilac, '#FF9DC4'));

    /* front sand friends */
    s += marina(110, 590, { s: 0.74, mood: 'happy', flower: R.brights[0] });
    s += seaGrass(196, 588, 0.85, R.mint, 5);
    s += starfish(256, 566, 20, R.coral, { rot: 14 });
    s += scallop(330, 576, 0.7, R.peach, { rot: -10 });
    s += pinch(436, 590, { s: 0.66, pose: 'wave', mood: 'happy', claw: '#FFB89A' });
    s += spiralShell(520, 580, 0.7, R.lilac);
    s += urchin(592, 590, 0.55, R.lilacDeep);
    s += anemone(758, 600, 0.78, R.coral);
    s += starfish(650, 576, 16, R.lemon, { rot: -18, dots: false });

    /* a friendly reef fish nosing around the kelp */
    s += coralFish(520, 418, { s: 0.6, flip: true, mood: 'happy', color: '#C9AEFF', stripe: '#FFF3FB', fin: '#FFB8D6', stripes: 2 });

    s += bubbles(31, 10, { x: 40, y: 190, w: 160, h: 240 }, { min: 3, max: 7, opacity: 0.8 });
    s += bubble(470, 70, 6) + bubble(492, 52, 4) + bubble(660, 330, 5, 0.8);
    s += sparkle(60, 70, 7) + sparkle(640, 60, 6);
    return s;
  },
  sticker: {
    id: 'st-cc-5',
    name: 'Captain Shelby',
    draw: () =>
      defs(
        reefDefs(),
        linear(
          'k5sBeam',
          [
            [0, '#FFF3A6', 0.9],
            [1, '#FFF8CC', 0.05],
          ],
          0,
          0,
          1,
          0,
        ),
      ) +
      circle(100, 104, 84, '#CDEFF6', stroke('#8CC0E2', 4)) +
      path('M168 104L196 82V126Z', url('k5sBeam')) +
      kelp(36, 182, 120, { seed: 2, leaves: 3, sway: 8 }) +
      submarine(92, 108, 0.74, { color: R.lemon, fin: R.coral, portholes: 2, periscope: true, light: false, window: shelbyPeek() }) +
      circle(165, 109, 7, '#FFF4A6', stroke(darken(R.lemon, 0.36), 2.6)) +
      bubble(28, 70, 6) +
      bubble(40, 52, 4) +
      bubble(154, 44, 5) +
      sparkle(170, 166, 8) +
      g(starfish(140, 170, 13, R.coral, { rot: 12 })),
  },
};
