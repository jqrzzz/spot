/**
 * Level 2 — The Watering Hole.
 * A hot, bright afternoon and everybody comes to drink. The far bank — an acacia, Ziggy, Kiko
 * and Kito's mum — shines upside down in the still water, flamingos wade on their long legs,
 * a hippo peeks up between the lily pads, Zuri leans down for a sip and Kito sprays himself
 * a cool shower. Jabari sits at the edge and watches the fun.
 * Practises counting, position, nature, weather and spotting what is there and what is not.
 */
import type { Level, Point } from '../../core/types.ts';
import { circle, cloud, darken, defs, ellipse, g, lighten, n, path, stroke } from '../../art/kit.ts';
import { birdFlock, butterflies, elephant, flamingo, hippoPeek, jabari, kiko, kito, zebraHerd, ziggy, zuri } from './characters.ts';
import {
  SV,
  acacia,
  aloe,
  bigMountain,
  bloom,
  bush,
  farPlain,
  farTrees,
  footprints,
  grassTuft,
  haze,
  mountains,
  reeds,
  savannaDefs,
  savannaGround,
  savannaSheet,
  sky,
  sun,
  tallGrass,
  waterLily,
  wateringHole,
} from './props.ts';

/* ------------------------------------------------------------------ layout */

const HORIZON = 252;
const GROUND = 284;
/** The watering hole: centre x, centre y, width, height (the water ellipse). */
const POND: [number, number, number, number] = [410, 452, 540, 158];
/** Far edge of the water (the mirror line for the reflections). */
const FAR = POND[1] - POND[3] / 2;

/** Flamingos wading in the water: x, foot y, scale, head down, two legs, facing left. The fifth only wades in in the changed picture. */
const FLAMINGOS: Array<[number, number, number, boolean, boolean, boolean]> = [
  [482, 456, 0.6, false, false, true],
  [512, 446, 0.57, true, true, true],
  [542, 460, 0.61, false, false, false],
  [570, 448, 0.58, false, true, false],
  [446, 468, 0.64, false, true, true],
];
const flamingoPts = (count: number): Point[] => FLAMINGOS.slice(0, count).map(([x, y, k, , , flip]) => [n(x - (flip ? -6 : 6) * k), n(y - 88 * k)] as Point);

/** The hippo peeking up (waterline centre, scale). */
const HIPPO: [number, number, number] = [334, 466, 0.86];
/** Kito on the right bank (ground point, scale), facing the water. */
const KITO: [number, number, number] = [692, 594, 1.0];
/** Zuri on the left bank. */
const ZURI: [number, number, number] = [92, 560, 0.94];
/** Sun high on the right. */
const SUN: [number, number, number] = [716, 80, 40];

/** Lily pads at the front of the pool: x, y, scale, flower colour; the fourth only floats in the changed picture. */
const LILIES: Array<[number, number, number, string | false, number]> = [
  [190, 468, 1.0, '#FFB8D6', 10],
  [258, 486, 0.85, false, -20],
  [178, 496, 0.75, false, 30],
  [226, 498, 1.15, '#FFFFFF', -8],
];
const lilyPts = (count: number): Point[] => LILIES.slice(0, count).map(([x, y]) => [x, y - 2] as Point);

/* ------------------------------------------------------------------ local helpers */

/** Teardrop of water centred on (x, y), radius r. */
function drop(x: number, y: number, r: number, color = '#9FDCF2'): string {
  return path(`M${n(x)} ${n(y - r * 1.6)}C${n(x + r)} ${n(y - r * 0.2)} ${n(x + r)} ${n(y + r)} ${n(x)} ${n(y + r)}C${n(x - r)} ${n(y + r)} ${n(x - r)} ${n(y - r * 0.2)} ${n(x)} ${n(y - r * 1.6)}Z`, color, stroke(darken(color, 0.3), 1.8)) + circle(x - r * 0.3, y, r * 0.28, '#FFFFFF', { opacity: 0.8 });
}

/** Kito's shower: a fountain of drops from his trunk tip (tx, ty) arching over his head. */
function shower(tx: number, ty: number): string {
  let s = path(`M${tx} ${ty - 6}Q${tx - 6} ${ty - 60} ${tx + 34} ${ty - 70}`, 'none', { ...stroke('#C9EEFA', 9), opacity: 0.9 }) + path(`M${tx} ${ty - 6}Q${tx - 6} ${ty - 60} ${tx + 34} ${ty - 70}`, 'none', { ...stroke('#FFFFFF', 3), opacity: 0.8 });
  for (const [dx, dy, r] of [
    [-16, -40, 5.5],
    [-8, -70, 6],
    [14, -84, 5],
    [36, -80, 6],
    [52, -64, 5.5],
    [60, -40, 5],
    [-10, -92, 4.5],
    [28, -100, 4.5],
    [70, -18, 4.5],
    [4, -104, 4],
    [48, -94, 4],
  ] as const)
    s += drop(tx + dx, ty + dy, r);
  return s;
}

/** Ripple rings on the water. */
function ripples(x: number, y: number, w: number, opacity = 0.8): string {
  return ellipse(x, y, w, w * 0.28, 'none', { ...stroke('#FFFFFF', 2.6), opacity }) + ellipse(x, y, w * 1.7, w * 0.46, 'none', { ...stroke('#FFFFFF', 2), opacity: opacity * 0.55 });
}

/** Flip markup upside down around the line y = my (for reflections). */
const mirror = (art: string, my: number): string => g(art, { transform: `translate(0 ${n(my * 2)}) scale(1 -1)` });

/** A little dragonfly centred on (x, y). */
function dragonfly(x: number, y: number, s: number, color: string): string {
  const ln = darken(color, 0.38);
  const a =
    ellipse(-9, -6, 11, 4.5, '#FFFFFF', { ...stroke(lighten(ln, 0.3), 1.6), opacity: 0.85, transform: 'rotate(-20 -9 -6)' }) +
    ellipse(9, -6, 11, 4.5, '#FFFFFF', { ...stroke(lighten(ln, 0.3), 1.6), opacity: 0.85, transform: 'rotate(20 9 -6)' }) +
    ellipse(-8, 2, 9, 3.6, '#FFFFFF', { ...stroke(lighten(ln, 0.3), 1.6), opacity: 0.85, transform: 'rotate(14 -8 2)' }) +
    ellipse(8, 2, 9, 3.6, '#FFFFFF', { ...stroke(lighten(ln, 0.3), 1.6), opacity: 0.85, transform: 'rotate(-14 8 2)' }) +
    path('M0 0V22', 'none', stroke(ln, 5)) +
    path('M0 0V22', 'none', stroke(color, 2.6)) +
    circle(0, -4, 4.5, color, stroke(ln, 1.8)) +
    circle(-1.5, -5.5, 1.3, '#FFFFFF');
  return g(a, { transform: `translate(${n(x)} ${n(y)}) scale(${n(s)})` });
}

/* ------------------------------------------------------------------ level */

export const level2: Level = {
  id: 'sa-2',
  title: 'The Watering Hole',
  findCount: 3,
  bigCount: 6,
  differences: [
    {
      id: 'hippo',
      kind: 'remove',
      theme: 'nature',
      hit: { type: 'rect', x: 266, y: 398, w: 136, h: 86 },
      label: 'Hippo or no hippo?',
      say: 'Peekaboo! A hippo pops up… and hides under the water!',
    },
    {
      id: 'trunk',
      kind: 'position',
      theme: 'position',
      hit: { type: 'rect', x: 606, y: 296, w: 124, h: 230 },
      label: 'Trunk up or trunk down?',
      say: 'Kito sprays a shower with his trunk up… and puts his trunk down!',
    },
    {
      id: 'flamingos',
      kind: 'count',
      theme: 'counting',
      hit: {
        type: 'poly',
        points: [
          [414, 346],
          [596, 346],
          [596, 472],
          [482, 472],
          [482, 534],
          [414, 534],
        ],
      },
      label: '4 flamingos and 5 flamingos',
      say: 'Four pink flamingos… and five!',
      count: { a: flamingoPts(4), b: flamingoPts(5) },
    },
    {
      id: 'zuri',
      kind: 'position',
      theme: 'position',
      hit: { type: 'rect', x: 40, y: 284, w: 140, h: 212 },
      label: 'Head bent or head up?',
      say: 'Zuri bends down for a drink… and stands up tall!',
    },
    {
      id: 'sun',
      kind: 'add',
      theme: 'weather',
      hit: { type: 'circle', cx: SUN[0] - 6, cy: SUN[1] + 6, r: 58 },
      label: 'Sunny or cloudy?',
      say: 'The sun is shining… and now a cloud hides it!',
    },
    {
      id: 'lilies',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'circle', cx: LILIES[3][0], cy: LILIES[3][1] - 4, r: 30 },
      label: '3 lily pads and 4 lily pads',
      say: 'Three lily pads… and four lily pads!',
      count: { a: lilyPts(3), b: lilyPts(4) },
    },
  ],
  draw(c) {
    let s = defs(savannaDefs());

    /* bright afternoon sky */
    s += sky('day');
    s += cloud(150, 70, 0.62) + cloud(440, 46, 0.46, { opacity: 0.95 });
    s += sun(SUN[0], SUN[1], SUN[2], { mood: 'happy' });
    s += birdFlock(330, 120, { count: 3, s: 0.8, style: 'silhouette', color: '#8A7AAE', seed: 4 });
    if (c.on('sun')) s += cloud(SUN[0] - 10, SUN[1] + 22, 0.7);

    /* far landscape */
    s += mountains(HORIZON, { height: 64, seed: 6, peaks: 4 });
    s += bigMountain(190, HORIZON + 2, 320, 110, { clouds: true });
    s += farPlain(HORIZON - 6, GROUND + 4, { seed: 2 });
    s += farTrees(9, 7, HORIZON, { s: 0.85 });
    s += haze(HORIZON + 2, { h: 40 });
    s += zebraHerd(560, 272, { count: 3, s: 0.24, seed: 5, flip: true });
    s += savannaGround(GROUND, { seed: 13, wave: 10 });

    /* the far bank: everything here shines upside down in the water */
    const bank =
      acacia(452, FAR - 6, 0.56, { tiers: 2, nests: 2, birds: 1 }) +
      bush(232, FAR - 2, 0.56, { berries: 3 }) +
      elephant(590, FAR + 4, 0.42, { flip: true }) +
      ziggy(334, FAR + 2, { s: 0.5, pose: 'wave', mood: 'joy', stripes: 4 }) +
      kiko(398, FAR, { s: 0.42, pose: 'cheer', mood: 'happy' });
    s += bank;
    s += aloe(752, 352, 0.5, { spikes: 2 }) + grassTuft(700, 340, 0.7) + grassTuft(40, 330, 0.7, { flip: true }) + bloom(120, 344, 0.7, SV.violet) + bloom(150, 352, 0.6, '#FFFFFF', { kind: 'star' });

    /* the watering hole with its reflections */
    s += wateringHole(POND[0], POND[1], POND[2], POND[3], { reflect: bank, mirrorY: FAR, clipId: 'l2Pond', glints: true });

    /* wading flamingos with their own reflections */
    const flock = FLAMINGOS.slice(0, c.pick('flamingos', 4, 5)).sort((p, q) => p[1] - q[1]);
    let birds = '';
    let refl = '';
    for (const [x, y, k, down, two, flip] of flock) {
      const f = flamingo(x, y, k, { head: down ? 'down' : 'up', legs: two ? 2 : 1, flip });
      birds += f;
      refl += g(mirror(f, y), { opacity: 0.32 });
    }
    s += `<clipPath id="l2Flock"><ellipse cx="${POND[0]}" cy="${POND[1]}" rx="${POND[2] / 2 - 2}" ry="${POND[3] / 2 - 2}"/></clipPath>`;
    s += g(refl, { 'clip-path': 'url(#l2Flock)' });
    for (const [x, y, k] of flock) s += ripples(x + 2, y + 2, 16 * k * 2, 0.7);
    s += birds;

    /* lily pads and the hippo */
    for (const [x, y, k, flower, rot] of LILIES.slice(0, c.pick('lilies', 3, 4))) s += waterLily(x, y, k, { flower, rot });
    if (c.on('hippo')) s += ripples(HIPPO[0], HIPPO[1] - 8, 26) + ripples(HIPPO[0] - 30, HIPPO[1] + 4, 12, 0.7) + circle(HIPPO[0] + 10, HIPPO[1] - 18, 4, '#FFFFFF', { opacity: 0.8 }) + circle(HIPPO[0] + 20, HIPPO[1] - 30, 3, '#FFFFFF', { opacity: 0.8 });
    else s += hippoPeek(HIPPO[0], HIPPO[1], HIPPO[2], { mood: 'joy', flower: SV.pink });
    s += dragonfly(372, 380, 0.9, SV.sky) + dragonfly(156, 404, 0.8, SV.violet);

    /* reeds at the corners of the pool */
    s += reeds(142, 470, 0.9, { count: 5 }) + reeds(650, 486, 0.86, { count: 4, flip: true });

    /* Zuri leans down for a drink */
    s += zuri(ZURI[0], ZURI[1], { s: ZURI[2], pose: 'stand', neck: c.pick('zuri', 'tilt', 'straight'), mood: 'happy', spots: 10, scarf: SV.coral });

    /* Jabari dips a paw at the front */
    s += jabari(446, 598, { s: 0.62, pose: 'sit', mood: 'joy', look: -1 });

    /* Kito showers himself */
    s += kito(KITO[0], KITO[1], { s: KITO[2], pose: 'stand', trunk: c.pick('trunk', 'spray', 'down'), mood: 'joy', flip: true });
    if (!c.on('trunk')) s += shower(KITO[0] - 56, KITO[1] - 178);

    /* the muddy front bank */
    s += footprints(536, 572, { kind: 'elephant', count: 3, dx: 46, dy: 4, s: 0.7, color: '#C08A62' });
    s += grassTuft(300, 598, 0.9, { seeds: true }) + grassTuft(590, 600, 0.8, { flip: true });
    s += tallGrass(-14, 40, 612, { h: 70, seed: 6 }) + tallGrass(760, 814, 612, { h: 66, seed: 2 });
    s += bloom(214, 596, 0.9, SV.pink) + bloom(250, 600, 0.8, SV.marigold, { kind: 'star' }) + bloom(770, 560, 0.8, '#FFFFFF');
    s += butterflies(5, 2, { x: 150, y: 300, w: 140, h: 40 }, { s: 0.6, colors: [SV.marigold, SV.pink] });
    return s;
  },
  sticker: {
    id: 'st-sa-2',
    name: 'Peekaboo Hippo',
    draw: () =>
      savannaSheet() +
      ellipse(100, 128, 88, 38, '#A8E3EC', stroke('#4F9DBB', 4)) +
      path('M30 126H70M128 136H164', 'none', { ...stroke('#FFFFFF', 4), opacity: 0.8 }) +
      waterLily(46, 142, 1.1, { flower: '#FFB8D6' }) +
      waterLily(158, 118, 0.9, { flower: false, rot: 30 }) +
      hippoPeek(100, 132, 1.35, { mood: 'joy', flower: SV.pink }) +
      circle(150, 76, 5, '#FFFFFF', stroke('#9FDCF2', 2)) +
      circle(160, 60, 3.5, '#FFFFFF', stroke('#9FDCF2', 2)),
  },
};
