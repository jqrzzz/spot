/**
 * Level 4 — Safari Jeep Ride.
 * A bright morning drive across the golden grassland. Kito steers the safari jeep along a bumpy
 * dirt road that winds away to the far hills, while Kiko rides in the back snapping photos of
 * everything she sees: Zuri waving from beside a flat-topped acacia, a herd of gazelles leaping
 * across the road ahead and Jabari floating overhead in a striped hot-air balloon. A tortoise
 * takes his time crossing the track and a little signpost points the way.
 * Practises colours, counting (gazelles, bags, birds), patterns and left & right.
 */
import type { Level, Point } from '../../core/types.ts';
import { circle, defs, ellipse, n, path, sparkle, stroke } from '../../art/kit.ts';
import { birdFlock, gazelle, jabari, kiko, kito, tortoise, zebraHerd, ziggy, zuri } from './characters.ts';
import {
  JEEP_SEATS,
  SV,
  acacia,
  acaciaPoints,
  aloe,
  bigMountain,
  bloom,
  bush,
  camera,
  cloud,
  farPlain,
  farTrees,
  grassTuft,
  gshadow,
  haze,
  hotAirBalloon,
  jeep,
  mountains,
  savannaDefs,
  savannaGround,
  signpost,
  sky,
  sun,
  tallGrass,
  termiteMound,
  toScene,
} from './props.ts';

/* ------------------------------------------------------------------ layout */

const HORIZON = 304;

/** The jeep: x, wheel line, scale. */
const JEEP: [number, number, number] = [410, 534, 1.06];
/** Hot-air balloon (envelope centre) and scale. */
const BAL: [number, number, number] = [262, 118, 0.56];
/** Zuri on the far side of the road (ground point) and scale. */
const ZURI: [number, number, number] = [184, 470, 0.66];
/** Acacia behind Zuri: trunk foot and scale (one tier). */
const TREE: [number, number, number] = [72, 364, 0.6];
/** Signpost at the roadside. */
const SIGN: [number, number, number] = [706, 588, 0.74];
/** Gazelles leaping across the road (ground points, facing left); the fourth only in the changed picture. */
const GAZ: Array<[number, number]> = [
  [562, 364],
  [618, 354],
  [674, 364],
];
const GAZ_EXTRA: [number, number] = [730, 354];
const GAZ_S = 0.68;

/** The road's centre line (quadratic) and half-thickness from the near left to the far right. */
const ROAD = { p0: [-20, 566] as Point, p1: [430, 560] as Point, p2: [812, 346] as Point, h0: 74, h1: 6 };

/* ------------------------------------------------------------------ local helpers */

const roadAt = (t: number): [number, number, number] => {
  const { p0, p1, p2, h0, h1 } = ROAD;
  const u = 1 - t;
  return [u * u * p0[0] + 2 * u * t * p1[0] + t * t * p2[0], u * u * p0[1] + 2 * u * t * p1[1] + t * t * p2[1], h0 + (h1 - h0) * Math.pow(t, 0.85)];
};

/** A dusty track receding to the right, with tyre ruts, a grassy middle strip and pebbles. */
function road(): string {
  const N = 24;
  const top: string[] = [];
  const bot: string[] = [];
  const rutA: string[] = [];
  const rutB: string[] = [];
  for (let i = 0; i <= N; i++) {
    const [x, y, h] = roadAt(i / N);
    top.push(`${n(x)} ${n(y - h)}`);
    bot.push(`${n(x)} ${n(y + h)}`);
    rutA.push(`${n(x)} ${n(y - h * 0.42)}`);
    rutB.push(`${n(x)} ${n(y + h * 0.42)}`);
  }
  let s = path(`M${top.join('L')}L${bot.reverse().join('L')}Z`, SV.dirt);
  s += path(`M${top.join('L')}`, 'none', { ...stroke(SV.dirtDeep, 3.5), opacity: 0.8 });
  s += path(`M${[...bot].reverse().join('L')}`, 'none', { ...stroke(SV.dirtDeep, 3.5), opacity: 0.8 });
  s += path(`M${rutA.join('L')}`, 'none', { ...stroke(SV.dirtDeep, 5), 'stroke-dasharray': '16 12', opacity: 0.55 });
  s += path(`M${rutB.join('L')}`, 'none', { ...stroke(SV.dirtDeep, 6), 'stroke-dasharray': '18 12', opacity: 0.55 });
  // little pebbles and grass tufts along the middle strip
  for (const [t, dx, k] of [
    [0.08, -6, 1.2],
    [0.2, 10, 1.1],
    [0.62, 4, 0.8],
    [0.74, -4, 0.7],
    [0.86, 2, 0.5],
  ] as const) {
    const [x, y] = roadAt(t);
    s += ellipse(x + dx, y + 4 * k, 6 * k, 3.6 * k, '#FFF4DE', stroke(SV.dirtLine, 1.6));
  }
  return s;
}

/** Kiko's camera held up in both paws (jeep-local: drawn over the door top). */
function photoCamera(x: number, y: number, s: number): string {
  const fur = '#F3D6A6';
  const ln = '#B28A5A';
  return camera(x, y, s, SV.violet as never) + circle(x - 22 * s, y + 6 * s, 7 * s, fur, stroke(ln, 2.6)) + circle(x + 22 * s, y + 6 * s, 7 * s, fur, stroke(ln, 2.6));
}

/** A leaping gazelle (facing left) with no ground shadow: it is high in the air. */
const leaper = (x: number, y: number): string => gazelle(x, y, GAZ_S, { pose: 'leap', flip: true }).replace(gshadow(0, 0, 36, 5, 0.1), '');

/** Gazelle body centre for counting badges (leaping, facing left). */
const gazPt = ([x, y]: [number, number]): Point => [x + 2 * GAZ_S, y - 99 * GAZ_S];

/** Luggage bag centres on the jeep roof. */
const bagPts = (count: number): Point[] => Array.from({ length: count }, (_, i) => toScene(JEEP[0], JEEP[1], JEEP[2], false, -94 + i * 54, -206) as Point);

/** Jeep colour hit area (body + both roof posts + windscreen), from jeep-local points. */
const jeepHit = (): Point[] =>
  (
    [
      [-142, -22],
      [-142, -106],
      [-124, -106],
      [-124, -166],
      [-98, -166],
      [-98, -104],
      [60, -104],
      [60, -178],
      [108, -178],
      [108, -98],
      [144, -90],
      [150, -60],
      [150, -22],
    ] as Array<[number, number]>
  ).map(([lx, ly]) => toScene(JEEP[0], JEEP[1], JEEP[2], false, lx, ly) as Point);

/* ------------------------------------------------------------------ level */

export const level4: Level = {
  id: 'sa-4',
  title: 'Safari Jeep Ride',
  findCount: 4,
  bigCount: 7,
  differences: [
    {
      id: 'jeep',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'poly', points: jeepHit() },
      label: 'Teal jeep or coral jeep?',
      say: 'The jeep is teal… and coral orange!',
    },
    {
      id: 'balloon',
      kind: 'pattern',
      theme: 'patterns',
      hit: { type: 'rect', x: BAL[0] - 52, y: BAL[1] - 54, w: 104, h: 148 },
      label: 'Striped or ringed balloon?',
      say: 'The balloon has stripes going up… and rings going round!',
    },
    {
      id: 'gazelles',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 516, y: 210, w: 266, h: 124 },
      label: '3 gazelles and 4 gazelles',
      say: 'Three leaping gazelles… and four!',
      count: { a: GAZ.map(gazPt), b: [...GAZ, GAZ_EXTRA].map(gazPt) },
    },
    {
      id: 'zuri',
      kind: 'position',
      theme: 'position',
      hit: { type: 'rect', x: ZURI[0] - 46, y: ZURI[1] - 186, w: 106, h: 142 },
      label: 'Head straight or tilted?',
      say: 'Zuri holds her head up straight… and tilts it to say hello!',
    },
    // big-kid extras
    {
      id: 'sign',
      kind: 'direction',
      theme: 'left-right',
      hit: { type: 'rect', x: SIGN[0] - 48, y: SIGN[1] - 124, w: 96, h: 60 },
      label: 'Top arrow left or right?',
      say: 'The top arrow points one way… and then the other way!',
    },
    {
      id: 'bags',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: JEEP[0] - 132, y: JEEP[1] - 252, w: 158, h: 56 },
      label: '1 bag and 2 bags',
      say: 'One bag on the roof… and two bags!',
      count: { a: bagPts(1), b: bagPts(2) },
    },
    {
      id: 'birds',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 26, y: 212, w: 136, h: 60 },
      label: '1 bird and 3 birds',
      say: 'One little bird on the tree… and three birds!',
      count: {
        a: acaciaPoints(TREE[0], TREE[1], TREE[2], { tiers: 1, birds: 1 }).birds,
        b: acaciaPoints(TREE[0], TREE[1], TREE[2], { tiers: 1, birds: 3 }).birds,
      },
    },
  ],
  draw(c) {
    let s = defs(savannaDefs());

    /* sky */
    s += sky('day');
    s += sun(82, 78, 32, { mood: 'happy' });
    s += cloud(470, 70, 0.42) + cloud(650, 128, 0.32, { opacity: 0.9 }) + cloud(140, 196, 0.26, { opacity: 0.85 });
    s += birdFlock(600, 52, { count: 4, s: 0.8, style: 'silhouette', color: '#8A7AAE', formation: 'v', seed: 3 });
    s += hotAirBalloon(708, 196, 0.2, { colors: [SV.violet, SV.pink], pattern: 'zigzag' });
    s += hotAirBalloon(BAL[0], BAL[1], BAL[2], {
      colors: c.pick('balloon', [SV.coral, SV.marigold, SV.sky, SV.mint], [SV.sky, SV.coral, SV.marigold]),
      pattern: c.pick('balloon', 'gores', 'rings'),
      panels: 8,
      sandbags: 2,
      rider: jabari(0, 0, { s: 0.36, pose: 'wave', mood: 'joy', shadow: false }),
    });

    /* far landscape */
    s += mountains(HORIZON + 4, { height: 66, seed: 3, peaks: 4 });
    s += bigMountain(560, HORIZON + 6, 300, 112, { clouds: true });
    s += farPlain(HORIZON - 6, HORIZON + 26);
    s += farTrees(4, 6, HORIZON + 8, { s: 0.8 });
    s += haze(HORIZON + 6, { h: 44, opacity: 0.6 });
    s += zebraHerd(18, HORIZON + 22, { count: 2, s: 0.2, seed: 4, graze: [1] });

    /* ground, the road and the tree */
    s += savannaGround(HORIZON + 12, { seed: 5, wave: 8 });
    s += road();
    s += acacia(TREE[0], TREE[1], TREE[2], { tiers: 1, birds: c.pick('birds', 1, 3), birdColors: [SV.birds[0], SV.birds[2], SV.birds[4]] });
    s += acacia(486, HORIZON + 26, 0.3, { tiers: 2 });
    s += grassTuft(250, 382, 0.7, { seeds: true }) + grassTuft(590, 384, 0.5) + grassTuft(700, 380, 0.46, { flip: true, seeds: true });
    s += termiteMound(640, 476, 0.42, { spires: 2, holes: 1, bird: SV.birds[4] });

    /* Zuri waves for the camera */
    s += zuri(ZURI[0], ZURI[1], { s: ZURI[2], pose: 'wave', mood: 'joy', neck: c.on('zuri') ? 'tilt' : 'straight', scarf: SV.coral });
    s += bush(258, 470, 0.5, { berries: 3 });

    /* gazelles leaping across the road */
    const herd = c.on('gazelles') ? [...GAZ, GAZ_EXTRA] : GAZ;
    herd.forEach(([x, y]) => (s += leaper(x, y)));

    /* the jeep with Kito driving and Kiko taking photos */
    const [jx, jy, js] = JEEP;
    s += jeep(jx, jy, js, {
      color: c.pick('jeep', SV.teal, '#FF8F7A'),
      roofStripe: SV.marigold,
      spare: SV.violet,
      luggage: c.pick('bags', 1, 2),
      decalColors: [c.pick('jeep', SV.teal, '#FF8F7A'), '#FFFFFF', SV.marigold],
      driver: kito(0, 0, { s: 0.5, pose: 'wave', trunk: 'up', mood: 'joy', hat: '#F2DDAE', shadow: false }),
      passenger: kiko(0, 0, { s: 0.56, mood: 'happy', look: -0.6, shadow: false }),
    });
    const [cx, cy] = toScene(jx, jy, js, false, JEEP_SEATS.passenger[0] + 4, -110);
    s += photoCamera(cx, cy, 0.64);
    s += sparkle(cx + 26, cy - 22, 9, '#FFFFFF') + sparkle(cx + 40, cy - 8, 5, '#FFF3C8');
    // a puff of dust behind the back wheel
    for (const [dx, dy, r] of [
      [-176, -14, 16],
      [-196, -26, 12],
      [-210, -8, 10],
    ] as const) {
      const [px, py] = toScene(jx, jy, js, false, dx, dy);
      s += circle(px, py, r, '#FFF1D8', { opacity: 0.85 });
    }

    /* roadside: signpost, a tortoise crossing, plants and tall grass */
    s += signpost(SIGN[0], SIGN[1], SIGN[2], { boards: 2, icons: ['drop', 'house'], flip: c.on('sign') });
    s += tortoise(262, 594, 0.72, { mood: 'happy' });
    s += ziggy(84, 598, { s: 0.6, pose: 'wave', mood: 'joy', bow: SV.pink, look: 0.6 });
    s += aloe(612, 590, 0.6, { spikes: 2 });
    s += tallGrass(560, 812, 612, { h: 58, seed: 4, step: 30 });
    s += bloom(778, 588, 0.9, SV.pink) + bloom(560, 596, 0.8, SV.marigold, { kind: 'star' }) + bloom(30, 470, 0.7, '#FFFFFF');
    s += sparkle(160, 130, 6, '#FFFFFF') + sparkle(520, 180, 5, '#FFFFFF');
    return s;
  },
  sticker: {
    id: 'st-sa-4',
    name: 'Road Trip Kito',
    draw: () =>
      defs(savannaDefs()) +
      ellipse(104, 158, 90, 14, '#F6D6AC') +
      jeep(112, 162, 0.57, {
        luggage: 2,
        roofStripe: SV.marigold,
        spare: SV.violet,
        driver: kito(0, 0, { s: 0.5, pose: 'wave', trunk: 'up', mood: 'joy', hat: '#F2DDAE', shadow: false }),
        passenger: kiko(0, 0, { s: 0.56, mood: 'joy', shadow: false }),
      }) +
      sparkle(26, 52, 9, '#FFE38A') +
      sparkle(176, 40, 7, '#FFE38A') +
      sparkle(180, 120, 5, '#FFFFFF'),
  },
};
