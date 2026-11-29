/**
 * Level 6 — Glowing Jellyfish Night.
 * The Coral Cove finale: the reef by night. A full moon shines down through the surface, the
 * lighthouse beam sweeps the sky above, and a parade of glowing pastel jellyfish drifts by
 * while the whole cast — Shelby, Inky, Pinch, Marina, Coral and Splash — watches from the
 * softly glowing coral garden.
 */
import type { Level, Point } from '../../core/types.ts';
import { P, circle, defs, ellipse, heart, lighten, linear, n, path, radial, rect, sparkle, stroke, url } from '../../art/kit.ts';
import { coralFish, fishSchool, inky, marina, pinch, shelby, splash } from './characters.ts';
import {
  R,
  anemone,
  bubble,
  bubbleTrail,
  branchCoral,
  brainCoral,
  fanCoral,
  farReef,
  jellyfish,
  kelp,
  lighthouseIsland,
  moon,
  plankton,
  reefDefs,
  reefRock,
  sand,
  scallop,
  seaGrass,
  softGlow,
  spiralShell,
  starfish,
  tubeCoral,
} from './props.ts';

/* ------------------------------------------------------------------ layout */

/** Sea line (sky above, water below). */
const LINE = 140;
const SAND_Y = 462;
const MOON: [number, number, number] = [150, 74, 32];
const LIGHT: [number, number, number] = [640, LINE + 2, 0.46];

/** The jellyfish parade (bell centres); the fifth only drifts by in the changed picture. */
const PARADE: Array<[number, number, string]> = [
  [244, 258, '#FFB8D6'],
  [324, 238, '#C9AEFF'],
  [404, 256, '#9FD3FF'],
  [484, 236, '#FFE38A'],
];
const PARADE_EXTRA: [number, number, string] = [564, 254, '#A6EBCB'];
const PARADE_S = 0.56;

/** The big lone jelly on the right (colour difference). */
const BIG: [number, number, number] = [700, 262, 0.9];
/** The little jelly on the left (tentacle count difference). */
const LITTLE: [number, number, number] = [96, 236, 0.9];

const SHELBY: [number, number, number] = [400, 588, 1.18];
const STAR: [number, number, number] = [556, 534, 46];

/** Where the tentacle count badges go (mid-tentacle), matching jellyfish()'s tentacle layout. */
const tentaclePts = (count: number): Point[] => {
  const [x, y, s] = LITTLE;
  return Array.from({ length: count }, (_, i) => {
    const tx = -24 + (48 * i) / (count - 1);
    return [x + tx * s, y + 46 * s] as Point;
  });
};

/* ------------------------------------------------------------------ local helpers */

/** A glowing jellyfish whose halo colour stays fixed (so a colour change stays on the jelly). */
function glowJelly(x: number, y: number, s: number, color: string, halo: string, o: { tentacles?: number; mood?: 'happy' | 'joy' | 'calm' | 'love'; flip?: boolean; spots?: boolean; glowR?: number } = {}): string {
  return softGlow(x, y + 8 * s, (o.glowR ?? 80) * s, halo, 1.25) + jellyfish(x, y, s, color, { tentacles: o.tentacles ?? 4, mood: o.mood ?? 'happy', flip: o.flip, spots: o.spots ?? true });
}

/** Night sky with stars, a wavy sea line and the night water below it. */
function nightSea(): string {
  let s = rect(0, 0, 800, LINE + 20, 0, url('l6Sky'));
  // stars (fixed spots so nothing moves between pictures)
  const stars: Array<[number, number, number]> = [
    [40, 30, 6],
    [250, 26, 7],
    [312, 70, 5],
    [380, 30, 8],
    [470, 56, 5],
    [520, 22, 6],
    [770, 34, 7],
    [748, 96, 5],
    [60, 110, 5],
    [214, 112, 4],
  ];
  for (const [x, y, r] of stars) s += sparkle(x, y, r, '#FFF6CF', 0.95);
  for (const [x, y] of [
    [96, 40],
    [286, 104],
    [430, 90],
    [560, 110],
    [710, 120],
    [20, 70],
    [350, 120],
    [600, 30],
  ])
    s += circle(x, y, 1.8, '#FFFFFF', { opacity: 0.8 });
  return s;
}

function waterBody(): string {
  const k = 16;
  let d = `M-10 ${LINE}`;
  for (let i = 0; i < k; i++) d += `q${n(820 / k / 2)} ${i % 2 ? 6 : -6} ${n(820 / k)} 0`;
  let s = path(`${d}V610H-10Z`, url('rfNight'));
  s += path(`M-10 ${LINE - 2}H810V${LINE + 16}H-10Z`, '#9AA8EE', { opacity: 0.35 });
  s += path(d, 'none', stroke('#C9D2FF', 4));
  // moon glitter on the surface
  for (const [x, y, w] of [
    [126, LINE + 12, 30],
    [168, LINE + 22, 22],
    [140, LINE + 32, 16],
    [190, LINE + 10, 14],
  ])
    s += path(`M${n(x - w / 2)} ${n(y)}q${n(w / 2)} -4 ${n(w)} 0`, 'none', { ...stroke('#FFF6CF', 3), opacity: 0.75 });
  // the moonbeam slanting down through the water
  s += path(`M108 ${LINE + 6}L206 ${LINE + 6}L560 ${SAND_Y + 30}L270 ${SAND_Y + 30}Z`, url('l6Beam'), { opacity: 0.75 });
  return s;
}

/** A soft pastel glow placed behind a coral or anemone. */
const coralGlow = (x: number, y: number, r: number, color: string): string => softGlow(x, y, r, lighten(color, 0.3), 0.9);

/* ------------------------------------------------------------------ level */

export const level6: Level = {
  id: 'cc-6',
  title: 'Glowing Jellyfish Night',
  findCount: 5,
  differences: [
    {
      id: 'big-jelly',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'rect', x: 650, y: 206, w: 100, h: 150 },
      label: 'Pink jelly or mint jelly?',
      say: 'The big jellyfish glows pink… and mint green!',
    },
    {
      id: 'moon',
      kind: 'shape',
      theme: 'shapes',
      hit: { type: 'circle', cx: MOON[0], cy: MOON[1], r: 50 },
      label: 'Round moon or crescent moon?',
      say: 'A big round moon… and a little crescent moon!',
    },
    {
      id: 'shelby-face',
      kind: 'expression',
      theme: 'emotions',
      hit: { type: 'rect', x: 286, y: 380, w: 176, h: 176 },
      label: 'Sleepy or happy Shelby?',
      say: 'Shelby is sleepy… and wide awake and happy!',
    },
    {
      id: 'parade',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 197, y: 197, w: 412, h: 114 },
      label: '4 jellyfish and 5 jellyfish',
      say: 'Four glowing jellyfish… and five!',
      count: {
        a: PARADE.map(([x, y]) => [x, y - 6] as Point),
        b: [...PARADE, PARADE_EXTRA].map(([x, y]) => [x, y - 6] as Point),
      },
    },
    {
      id: 'star-face',
      kind: 'expression',
      theme: 'emotions',
      hit: { type: 'circle', cx: STAR[0], cy: 516, r: 62 },
      label: 'Smiling or heart eyes?',
      say: 'The starfish is smiling… and has heart eyes!',
    },
    // replay extras
    {
      id: 'lighthouse',
      kind: 'add',
      theme: 'nature',
      hit: { type: 'rect', x: 560, y: 18, w: 160, h: 72 },
      label: 'Light on or light off?',
      say: 'The lighthouse is shining… and now it is dark!',
    },
    {
      id: 'tentacles',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 50, y: 230, w: 94, h: 106 },
      label: '3 tentacles and 6 tentacles',
      say: 'Three wiggly tentacles… and six!',
      count: { a: tentaclePts(3), b: tentaclePts(6) },
    },
  ],
  draw(c) {
    let s = defs(
      reefDefs(),
      linear('l6Sky', [
        [0, '#34408F'],
        [0.6, '#4C55AE'],
        [1, '#7580D0'],
      ]),
      linear('l6Beam', [
        [0, '#FFFBE0', 0.5],
        [0.6, '#FFF6CF', 0.16],
        [1, '#FFF6CF', 0],
      ]),
      // the moon's own gradients (same ids as Frostlight's moon() expects)
      radial('fkGlow', [
        [0, '#FFF6CF', 0.95],
        [0.35, '#FFE39A', 0.55],
        [1, '#FFD27A', 0],
      ]),
      radial('fkMoon', [
        [0, '#FFFDF1'],
        [0.7, '#FFF2C6'],
        [1, '#FFE29A'],
      ]),
    );

    /* above the water */
    s += nightSea();
    s += moon(MOON[0], MOON[1], MOON[2], !c.on('moon'), '#34408F');
    s += lighthouseIsland(LIGHT[0], LIGHT[1], LIGHT[2], { lit: !c.on('lighthouse'), palms: 2, stripe: '#FF9DB4' });

    /* the water, the moonbeam and the far reef */
    s += waterBody();
    s += farReef(SAND_Y + 8, { color: '#7A8ED4', seed: 4, height: 66 });
    s += plankton(6, 26, { x: 30, y: 330, w: 740, h: 120 });
    s += plankton(9, 10, { x: 200, y: 160, w: 420, h: 36 }, '#FFE3F0');
    s += sand(SAND_Y, { night: true, seed: 6, wave: 14 });
    s += ellipse(400, 548, 190, 44, '#FFF6CF', { opacity: 0.16 });

    /* left reef garden */
    s += kelp(22, 560, 200, { seed: 3, color: '#8FD9C0' }) + kelp(758, 560, 210, { seed: 8, color: '#8FD9C0' });
    s += reefRock(64, 540, 150, 86, { moss: '#B9E9D6' });
    s += coralGlow(46, 450, 60, R.lilac) + fanCoral(46, 470, 0.66, R.lilac);
    s += coralGlow(116, 448, 44, R.coral) + branchCoral(116, 462, 0.56, R.coral);
    /* right reef garden */
    s += reefRock(736, 540, 150, 86, { holes: true, moss: '#C9D6FF' });
    s += coralGlow(742, 444, 46, R.lilac) + brainCoral(742, 464, 0.6, R.lilac);
    s += coralGlow(682, 450, 42, R.lemon) + tubeCoral(682, 466, 0.52, R.lemon, { tubes: 4 });
    s += seaGrass(212, 476, 0.6, R.mint, 4) + seaGrass(590, 478, 0.6, R.mint, 4, { flip: true });

    /* Splash leaps up to see the moon */
    s += splash(420, 150, { s: 0.5, pose: 'jump', mood: 'joy' });
    for (const [x, y, r] of [
      [352, LINE - 6, 5],
      [364, LINE - 18, 4],
      [342, LINE - 20, 3],
      [482, LINE - 10, 4],
    ])
      s += circle(x, y, r, '#FFFFFF', { opacity: 0.85 });

    /* the jellyfish */
    const [lx, ly, ls] = LITTLE;
    s += glowJelly(lx, ly, ls, '#FFC8E2', '#FFD9EC', { tentacles: c.pick('tentacles', 3, 6), mood: 'joy', glowR: 70, spots: false });
    const parade = c.on('parade') ? [...PARADE, PARADE_EXTRA] : PARADE;
    parade.forEach(([x, y, col], i) => (s += glowJelly(x, y, PARADE_S, col, lighten(col, 0.3), { tentacles: 4, mood: i % 2 ? 'calm' : 'happy', glowR: 76 })));
    const [bx, by, bs] = BIG;
    s += glowJelly(bx, by, bs, c.pick('big-jelly', '#FF9FC8', '#8EE6C2'), '#F4F0FF', { tentacles: 5, mood: 'joy', glowR: 62, flip: true });

    /* a little school of tiny fish and Coral the reef fish swim up to look */
    s += fishSchool(262, 362, { count: 3, colors: ['#FFE38A', '#9FD3FF', '#FFB8D6'], s: 0.8, seed: 5 });
    s += coralFish(574, 396, { s: 0.66, flip: true, mood: 'joy', look: -0.6 });
    s += bubbleTrail(612, 380, 3, 0.7, 4);

    /* the friends on the sand */
    s += marina(268, 548, { s: 0.7, mood: 'joy', flower: P.pink, look: 0.4 });
    s += inky(150, 588, { s: 0.82, pose: 'cheer', mood: 'joy', bow: R.brights[0] });
    s += shelby(SHELBY[0], SHELBY[1], { s: SHELBY[2], pose: c.pick('shelby-face', 'stand', 'wave'), mood: c.pick('shelby-face', 'sleepy', 'joy'), scarf: R.lilac, flip: true });
    s += starfish(STAR[0], STAR[1], STAR[2], R.coral, { rot: 8, mood: c.pick('star-face', 'happy', 'love') });
    if (c.on('star-face')) s += heart(STAR[0] - 28, STAR[1] - 50, 10, '#FF7F9E', stroke('#C2506E', 2.6)) + heart(STAR[0] + 4, STAR[1] - 64, 13, '#FF9DB4', stroke('#C2506E', 2.6)) + heart(STAR[0] + 34, STAR[1] - 48, 10, '#FF7F9E', stroke('#C2506E', 2.6));
    s += pinch(680, 588, { s: 0.78, pose: 'wave', mood: 'happy', flip: true });

    /* glowing anemones at the front corners, shells */
    s += coralGlow(36, 560, 54, R.coral) + anemone(36, 596, 0.74, R.coral);
    s += coralGlow(766, 562, 54, R.mint) + anemone(766, 598, 0.74, R.mint, { flip: true });
    s += scallop(222, 586, 0.6, R.peach, { rot: -10 }) + spiralShell(590, 580, 0.56, R.lilac) + scallop(732, 588, 0.5, P.pink, { rot: 12 });

    /* a few bubbles and twinkles */
    s += bubble(170, 360, 6, 0.8) + bubble(186, 338, 4, 0.8) + bubble(640, 170, 5, 0.75);
    s += sparkle(300, 330, 6, '#FFF6CF') + sparkle(530, 330, 7, '#FFF6CF') + sparkle(620, 196, 5, '#FFF6CF') + sparkle(160, 196, 5, '#FFF6CF');
    return s;
  },
  sticker: {
    id: 'st-cc-6',
    name: 'Moonbeam Jelly',
    draw: () =>
      defs(
        reefDefs(),
        radial('fkGlow', [
          [0, '#FFF6CF', 0.95],
          [0.35, '#FFE39A', 0.55],
          [1, '#FFD27A', 0],
        ]),
        radial('fkMoon', [
          [0, '#FFFDF1'],
          [0.7, '#FFF2C6'],
          [1, '#FFE29A'],
        ]),
      ) +
      softGlow(100, 92, 82, '#FFD9EC', 1.3) +
      moon(156, 40, 18, false, '#34408F') +
      jellyfish(96, 78, 1.18, '#FFB8D6', { tentacles: 5, mood: 'joy', spots: true }) +
      sparkle(36, 52, 9, '#FFF3C8') +
      sparkle(170, 140, 7, '#FFF3C8') +
      sparkle(30, 150, 6, '#FFF3C8') +
      bubble(160, 100, 6) +
      bubble(44, 104, 4),
  },
};
