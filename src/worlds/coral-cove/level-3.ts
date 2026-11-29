/**
 * Level 3 — Sandcastle Splash Day.
 * A split view at the edge of a sunny little island. Above the waterline: a sandcastle, a
 * striped beach umbrella, a palm tree, a bucket and a beach ball, while Splash the dolphin
 * leaps out of the sea. Below the waterline: Shelby swims by in her goggles, Marina bobs
 * between the sea grass in a sun hat, and a little school of fish zips past.
 * Practises colours, counting (towers, fish) and left & right.
 */
import type { HitShape, Level, Point } from '../../core/types.ts';
import { P, circle, darken, defs, ellipse, linear, n, path, sparkle, stroke, url } from '../../art/kit.ts';
import { fishSchool, marina, schoolPoints, shelby, splash } from './characters.ts';
import {
  R,
  beachBall,
  beachUmbrella,
  bucket,
  branchCoral,
  brainCoral,
  bubble,
  bubbleTrail,
  bubbles,
  lightRays,
  palm,
  place,
  reefDefs,
  reefRock,
  sailboat,
  sand,
  sandcastle,
  scallop,
  seaGrass,
  seaView,
  softCloud,
  spiralShell,
  starfish,
  sun,
  tubeCoral,
} from './props.ts';

/* ------------------------------------------------------------------ layout */

/** The waterline between the beach (above) and the shallow water (below). */
const WL = 236;

/** Sandcastle: x, base, scale. */
const CASTLE: [number, number, number] = [326, 218, 1.1];
/** Local tower slots of props.sandcastle (x, height) — used for counting badges. */
const TOWER_SLOTS: Array<[number, number]> = [
  [0, 96],
  [-50, 70],
  [50, 70],
  [-86, 50],
];
const towerPts = (count: number): Point[] =>
  TOWER_SLOTS.slice(0, count).map(([tx, th]) => [CASTLE[0] + tx * CASTLE[2], CASTLE[1] - (th - 14) * CASTLE[2]] as Point);

/** Beach umbrella: x, base, scale. */
const UMB: [number, number, number] = [132, 214, 0.62];

/** Splash the dolphin, leaping above the water. */
const SPL: [number, number, number] = [660, 146, 0.72];

/** Shelby swimming (shell centre) and scale. */
const SHEL: [number, number, number] = [214, 404, 1.15];
/** Shelby's head centre in local swim coordinates (see characters.shelbySwim). */
const HEAD: [number, number] = [110, -22];
const headScene = (): Point => [SHEL[0] + HEAD[0] * SHEL[2], SHEL[1] + HEAD[1] * SHEL[2]];

/** Marina's ground point and scale. */
const MAR: [number, number, number] = [714, 568, 1.05];

/** Little fish school. */
const FISH = { x: 600, y: 346, s: 1.35, seed: 5 };
const fishPts = (count: number): Point[] => schoolPoints(FISH.x, FISH.y, count, { s: FISH.s, seed: FISH.seed }).map(([x, y]) => [n(x), n(y)] as Point);

function fishHit(): HitShape {
  const pts = fishPts(4);
  const xs = pts.map((p) => p[0]);
  const ys = pts.map((p) => p[1]);
  const x0 = Math.min(...xs) - 40;
  const x1 = Math.max(...xs) + 36;
  const y0 = Math.min(...ys) - 28;
  const y1 = Math.max(...ys) + 28;
  return { type: 'rect', x: Math.round(x0), y: Math.round(y0), w: Math.round(x1 - x0), h: Math.round(y1 - y0) };
}

/* ------------------------------------------------------------------ local helpers */

/** Swim goggles worn over Shelby's eyes, in her local swim coordinates. */
function eyeGoggles(strap: string): string {
  const ln = darken(strap, 0.34);
  const [hx, hy] = HEAD;
  const ey = hy - 3;
  const lx = hx - 6;
  const rx = hx + 17;
  const band = `M${hx - 31} ${ey + 4}Q${hx - 20} ${ey - 2} ${lx - 11} ${ey}`;
  const band2 = `M${rx + 11} ${ey}Q${hx + 30} ${ey - 2} ${hx + 33} ${ey + 3}`;
  let a = '';
  for (const d of [band, band2]) a += path(d, 'none', stroke(ln, 9)) + path(d, 'none', stroke(strap, 5));
  a += path(`M${lx + 11} ${ey}Q${(lx + rx) / 2} ${ey - 5} ${rx - 11} ${ey}`, 'none', stroke(ln, 3.4));
  for (const cx of [lx, rx]) {
    a += circle(cx, ey, 12.5, '#BDEFFF', { ...stroke(strap, 4.5), 'fill-opacity': 0.55 });
    a += circle(cx, ey, 14.8, 'none', stroke(ln, 2.2));
    a += path(`M${cx - 7} ${ey - 3}Q${cx - 5} ${ey - 8} ${cx} ${ey - 9}`, 'none', { ...stroke('#FFFFFF', 3), opacity: 0.9 });
  }
  return a;
}

/** The sandy island beach above the water, with a wet strip at the shore. */
function beach(): string {
  const top = 'M-10 202Q90 184 210 194T420 200Q490 206 548 232';
  let s = path(`${top}L560 ${WL + 20}H-10Z`, url('l3Beach'));
  s += path('M420 200Q490 206 548 232L556 244H430Q470 228 420 206Z', '#F3CFA0', { opacity: 0.5 });
  s += path(top, 'none', { ...stroke(R.sandLine, 4), opacity: 0.75 });
  s += path('M24 212q14 -5 28 0M250 210q12 -4 24 0M470 220q10 -4 20 0', 'none', { ...stroke(R.sandDeep, 3), opacity: 0.7 });
  for (const [x, y] of [
    [36, 222],
    [96, 226],
    [224, 222],
    [404, 222],
    [450, 228],
    [500, 230],
  ])
    s += circle(x, y, 1.8, R.sandLine, { opacity: 0.55 });
  return s;
}

/** The sea seen from the side: a wavy waterline and the bright shallow water below it. */
function underwater(): string {
  const k = 16;
  let d = `M-10 ${WL}`;
  for (let i = 0; i < k; i++) d += `q${n(820 / k / 2)} ${i % 2 ? 6 : -6} ${n(820 / k)} 0`;
  let s = path(`${d}V610H-10Z`, url('rfWater'));
  s += path(`M-10 ${WL - 2}H810V${WL + 16}H-10Z`, '#E6FFFB', { opacity: 0.5 });
  s += lightRays(11, 5, { w: 800, h: 330, top: WL + 4, opacity: 0.8 });
  // the island's sandy flank going down under the water
  s += path(`M-10 ${WL + 4}H552C520 262 470 282 380 296C250 314 120 322 -10 330Z`, '#E6DFC4', { opacity: 0.7 });
  s += path('M552 240C520 262 470 282 380 296C250 314 120 322 -10 330', 'none', { ...stroke('#C9B696', 3), opacity: 0.6 });
  s += path(d, 'none', stroke('#FFFFFF', 5));
  return s;
}

/** A ring of splashing water where a jumper left the sea: foam, curling spray and droplets. */
function splashRing(x: number, y: number): string {
  let s = ellipse(x, y + 2, 70, 10, '#FFFFFF', { opacity: 0.6 });
  s += path(`M${x - 60} ${y}q-6 -22 -24 -30M${x - 40} ${y - 2}q-2 -26 -14 -40M${x + 40} ${y - 2}q2 -26 14 -40M${x + 60} ${y}q6 -22 24 -30`, 'none', { ...stroke('#FFFFFF', 5), opacity: 0.9 });
  for (const [dx, dy, r] of [
    [-86, -40, 4.5],
    [-58, -52, 5],
    [-30, -36, 3.5],
    [30, -38, 3.5],
    [58, -54, 5],
    [88, -40, 4],
  ])
    s += circle(x + dx, y + dy, r, '#F4FFFD', stroke('#7FCFE0', 2));
  return s;
}

/* ------------------------------------------------------------------ level */

const fish3 = fishPts(3);
const fish4 = fishPts(4);

export const level3: Level = {
  id: 'cc-3',
  title: 'Sandcastle Splash Day',
  findCount: 4,
  differences: [
    {
      id: 'umbrella',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'ellipse', cx: 124, cy: 114, rx: 70, ry: 46 },
      label: 'Pink umbrella and blue one',
      say: 'The umbrella is pink… and blue!',
    },
    {
      id: 'splash-dir',
      kind: 'direction',
      theme: 'left-right',
      hit: { type: 'circle', cx: SPL[0], cy: SPL[1], r: 100 },
      label: 'Splash jumps left or right',
      say: 'Splash jumps this way… and that way!',
    },
    {
      id: 'towers',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 207, y: 82, w: 205, h: 140 },
      label: '3 towers and 4 towers',
      say: 'Three sandcastle towers… and four!',
      count: { a: towerPts(3), b: towerPts(4) },
    },
    {
      id: 'goggles',
      kind: 'add',
      theme: 'matching',
      hit: { type: 'circle', cx: n(headScene()[0] + 4), cy: n(headScene()[1] - 2), r: 52 },
      label: 'Goggles or no goggles?',
      say: 'Shelby put on her swimming goggles!',
    },
    // replay extras
    {
      id: 'marina',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'ellipse', cx: MAR[0] + 2, cy: MAR[1] - 98, rx: 58, ry: 110 },
      label: 'Pink seahorse and purple one',
      say: 'Marina is pink… and purple!',
    },
    {
      id: 'fish',
      kind: 'count',
      theme: 'counting',
      hit: fishHit(),
      label: '3 fish and 4 fish',
      say: 'Three little fish… and four little fish!',
      count: { a: fish3, b: fish4 },
    },
  ],
  draw(c) {
    let s = defs(
      reefDefs(),
      linear('l3Beach', [
        [0, '#FFF2D8'],
        [0.6, '#FFE3B8'],
        [1, '#F5CD9A'],
      ]),
    );

    /* ---------------- above the water */
    s += seaView(118, { h: WL + 10, seed: 6 });
    s += sun(238, 46, 24, 'happy');
    s += softCloud(520, 44, 0.55) + softCloud(745, 78, 0.42, '#FFFFFF', 0.85) + softCloud(392, 24, 0.36, '#FFFFFF', 0.75);
    s += sailboat(482, 124, 0.3, { sail: '#FFFFFF', stripe: R.coral, flag: R.gold });
    s += beach();
    s += palm(34, 210, 150, { lean: 30, coconuts: 3 });
    s += beachUmbrella(UMB[0], UMB[1], UMB[2], { a: c.pick('umbrella', R.coral, '#7FC8FF'), b: '#FFFFFF', panels: 6 });
    s += beachBall(180, 216, 14);
    s += sandcastle(CASTLE[0], CASTLE[1], CASTLE[2], { towers: c.pick('towers', 3, 4), flag: R.brights[2] });
    s += bucket(448, 226, 0.66, '#A98BFF', { sand: true });
    s += starfish(470, 222, 11, R.coral, { rot: 14 }) + scallop(510, 230, 0.4, R.lilac, { rot: -10 });

    /* ---------------- below the water */
    s += underwater();
    s += sand(522, { seed: 13, wave: 14 });
    s += bubbles(17, 9, { x: 30, y: 270, w: 140, h: 200 }, { min: 3, max: 7, opacity: 0.8 });

    // sea grass and corals on the floor
    s += reefRock(84, 566, 150, 70, { moss: R.mint });
    s += branchCoral(44, 520, 0.7, R.coral) + tubeCoral(118, 524, 0.55, R.lemon, { tubes: 4 });
    s += seaGrass(176, 556, 0.9, R.mint, 5) + seaGrass(430, 560, 0.8, R.kelp, 5, { flip: true });
    s += brainCoral(520, 580, 0.66, R.lilac);
    s += seaGrass(612, 572, 0.95, R.mint, 6) + seaGrass(778, 566, 1.0, R.kelp, 5, { flip: true });
    s += seaGrass(470, 300, 0.55, '#B9E6C4', 4) + seaGrass(300, 312, 0.5, '#B9E6C4', 4, { flip: true });
    s += starfish(266, 568, 20, R.coral, { rot: 8 }) + starfish(316, 584, 13, R.lemon, { rot: -18 });
    s += scallop(370, 586, 0.62, R.peach, { rot: -10 }) + spiralShell(580, 590, 0.55, R.lilac) + scallop(220, 590, 0.5, P.pink, { rot: 14 });

    // Shelby swimming, with or without goggles
    s += shelby(SHEL[0], SHEL[1], { pose: 'swim', s: SHEL[2], mood: 'joy', shellPattern: 'scutes' });
    if (c.on('goggles')) s += place(eyeGoggles(R.coral), SHEL[0], SHEL[1], SHEL[2]);
    s += bubbleTrail(398, 312, 3, 0.8, 4);

    // the fish school
    s += fishSchool(FISH.x, FISH.y, { count: c.pick('fish', 3, 4), colors: [R.lemon, '#9FD3FF', R.coral, R.lilac], s: FISH.s, seed: FISH.seed });

    // Marina in her sun hat (pink or purple)
    s += marina(MAR[0], MAR[1], { s: MAR[2], mood: 'happy', hat: R.lemon, ...c.pick('marina', { color: '#FFC2DD', fin: '#C9AEFF' }, { color: '#CDB8FF', fin: '#FFB8D6' }) });
    s += bubble(752, 380, 6) + bubble(762, 360, 4);

    /* ---------------- Splash leaps over it all */
    s += splashRing(SPL[0] + 10, WL);
    s += splash(SPL[0], SPL[1], { s: SPL[2], pose: 'jump', mood: 'joy', flip: c.on('splash-dir') });

    s += sparkle(180, 168, 6) + sparkle(560, 110, 7) + sparkle(780, 420, 6) + sparkle(30, 470, 5);
    return s;
  },
  sticker: {
    id: 'st-cc-3',
    name: 'Goggles Shelby',
    draw: () =>
      defs(reefDefs()) +
      circle(100, 100, 86, '#CFF6F2', { opacity: 0.7 }) +
      bubble(160, 46, 9) +
      bubble(176, 70, 6) +
      bubble(146, 26, 5) +
      place(shelby(0, 0, { pose: 'swim', s: 1, mood: 'joy', shadow: false }) + eyeGoggles(R.coral), 86, 98, 0.74) +
      starfish(44, 168, 13, R.lemon, { rot: 10 }) +
      sparkle(30, 50, 8) +
      sparkle(176, 150, 6),
  },
};
