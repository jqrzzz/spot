/**
 * Level 1 — Good Morning, Coral Cove.
 * The very first peek under the waves: a bright, sunny reef just below the surface, with the
 * lighthouse island and the sun above the waterline. Shelby the sea turtle waves hello in the
 * middle of the sand, Inky and Pinch say good morning beside her, Coral swims by and a little
 * school of fish zips past. Big, bold differences for the youngest explorers.
 */
import type { Level, Point } from '../../core/types.ts';
import { P, defs, ellipse, n, path, radial, rect, sparkle, stroke, url } from '../../art/kit.ts';
import { coralFish, inky, pinch, shelby, tinyFish } from './characters.ts';
import {
  R,
  anemone,
  brainCoral,
  branchCoral,
  bubble,
  bubbleTrail,
  bubbles,
  fanCoral,
  farReef,
  kelp,
  lightRays,
  lighthouseIsland,
  reefDefs,
  reefRock,
  sailboat,
  sand,
  scallop,
  seaGrass,
  softCloud,
  spiralShell,
  starfish,
  sun,
  tubeCoral,
  urchin,
} from './props.ts';

/* ------------------------------------------------------------------ layout */

const LINE = 150; // the waterline
/** A little line of fish swimming right; the leader is first, the extra one joins at the back. */
const FISH: Array<[number, number, string]> = [
  [652, 244, '#9FD3FF'],
  [566, 258, R.lemon],
  [480, 244, '#9FD3FF'],
  [394, 258, R.lemon],
];
const FISH_S = 1.6;
const fishPts = (count: number): Point[] => FISH.slice(0, count).map(([x, y]) => [x + 4, y] as Point);
const STAR: [number, number] = [290, 540];
const BRAIN: [number, number] = [640, 438];
const BOAT: [number, number] = [250, LINE + 2];

/* ------------------------------------------------------------------ local helpers */

/** Sky band above, the wavy waterline seen from the side and bright water below. */
function splitSea(w: number, h: number, line: number, seed: number): string {
  let s = rect(0, 0, w, line + 20, 0, url('rfSky'));
  const k = Math.round(w / 50);
  let d = `M-10 ${line}`;
  for (let i = 0; i < k; i++) d += `q${n((w + 20) / k / 2)} ${i % 2 ? 7 : -7} ${n((w + 20) / k)} 0`;
  s += path(`${d}V${h + 10}H-10Z`, url('rfWater'));
  s += path(`M-10 ${line - 2}H${w + 10}V${line + 14}H-10Z`, '#E6FFFB', { opacity: 0.55 });
  s += path(d, 'none', stroke('#FFFFFF', 5));
  s += lightRays(seed, 6, { w, h: h * 0.78, top: line + 4, opacity: 0.85 });
  return s;
}

/* ------------------------------------------------------------------ level */

export const level1: Level = {
  id: 'cc-1',
  title: 'Good Morning, Coral Cove',
  findCount: 3,
  differences: [
    {
      id: 'shelby-hat',
      kind: 'add',
      theme: 'matching',
      hit: { type: 'ellipse', cx: 400, cy: 368, rx: 82, ry: 54 },
      label: 'Sun hat and no hat',
      say: 'Shelby has a sunny hat… and no hat!',
    },
    {
      id: 'starfish',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'circle', cx: STAR[0], cy: STAR[1], r: 44 },
      label: 'Yellow star and pink star',
      say: 'A yellow starfish… and a pink starfish!',
    },
    {
      id: 'school',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 352, y: 212, w: 342, h: 80 },
      label: '3 fish and 4 fish',
      say: 'Three little fish… and four little fish!',
      count: { a: fishPts(3), b: fishPts(4) },
    },
    // replay extras
    {
      id: 'sailboat',
      kind: 'add',
      theme: 'nature',
      hit: { type: 'circle', cx: 250, cy: 114, r: 52 },
      label: 'Boat and no boat',
      say: 'Look up! A little sailboat came by.',
    },
    {
      id: 'brain-coral',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'circle', cx: BRAIN[0], cy: BRAIN[1] - 24, r: 54 },
      label: 'Purple coral and green coral',
      say: 'The round coral is purple… and green!',
    },
  ],
  draw(c) {
    let s = defs(
      reefDefs(),
      radial('c1Spot', [
        [0, '#FFFFFF', 0.6],
        [0.5, '#F2FFFB', 0.25],
        [1, '#E8FFFA', 0],
      ]),
    );
    s += splitSea(800, 600, LINE, 11);

    // above the water
    s += sun(84, 64, 32, 'joy');
    s += softCloud(330, 52, 0.62) + softCloud(500, 34, 0.42, '#FFFFFF', 0.85);
    s += lighthouseIsland(656, LINE + 4, 0.56, { palms: 2, stripes: 3 });
    if (c.on('sailboat')) s += sailboat(BOAT[0], BOAT[1], 0.64, { flag: R.gold, stripe: R.coral, sail: '#FFFFFF' });

    // depth: far reef and a soft spotlight on the stage
    s += farReef(436, { color: '#A3D8E3', seed: 3, height: 70 });
    s += ellipse(400, 430, 320, 200, url('c1Spot'));
    s += sand(474, { seed: 5, wave: 14 });

    // left reef garden
    s += kelp(30, 540, 360, { seed: 3 }) + kelp(84, 510, 260, { seed: 6, color: R.mint });
    s += reefRock(118, 524, 190, 108, { moss: R.mint });
    s += fanCoral(70, 436, 0.92, R.lilac) + branchCoral(150, 428, 0.84, R.coral) + tubeCoral(208, 440, 0.62, R.lemon, { tubes: 4 });
    s += seaGrass(262, 484, 0.7, R.mint, 4);

    // right reef garden
    s += kelp(772, 540, 350, { seed: 8 }) + kelp(726, 500, 250, { seed: 1, color: R.mint });
    s += reefRock(694, 522, 196, 100, { moss: '#C9F2DC', holes: true });
    s += branchCoral(752, 426, 0.8, '#9FD3FF', { flip: true }) + tubeCoral(718, 430, 0.58, R.coral, { tubes: 5 });
    s += brainCoral(BRAIN[0], BRAIN[1], 0.88, c.pick('brain-coral', R.lilac, R.mint));
    s += urchin(520, 512, 0.5, R.lilacDeep);

    // swimmers
    s += coralFish(176, 272, { s: 0.98, mood: 'joy', color: '#FF9DC4', stripe: '#E9DEFF', fin: '#C9AEFF', stripes: 3 });
    for (const [fx, fy, col] of FISH.slice(0, c.pick('school', 3, 4))) s += tinyFish(fx, fy, FISH_S, col);
    s += bubbleTrail(250, 230, 3, 0.9, 4);

    // the friends on the sand
    s += inky(180, 588, { s: 0.98, pose: 'wave', mood: 'joy', bow: R.brights[0] });
    s += shelby(400, 572, { s: 1.3, pose: 'wave', mood: 'joy', scarf: '#7FC8FF', hat: c.on('shelby-hat') ? false : R.lemon });
    s += pinch(618, 590, { s: 0.86, pose: 'wave', mood: 'happy' });

    // shells and starfish
    s += starfish(STAR[0], STAR[1], 32, c.pick('starfish', R.lemon, R.coral), { rot: 10 });
    s += scallop(486, 586, 0.72, R.peach, { rot: -12 }) + spiralShell(720, 560, 0.7, R.lilac) + scallop(42, 588, 0.6, P.pink, { rot: 10 });
    s += anemone(762, 600, 0.7, R.coral);

    // sparkle and fizz
    s += bubbles(9, 10, { x: 300, y: 170, w: 120, h: 130 }, { min: 3, max: 7, opacity: 0.85 });
    s += bubble(110, 196, 6, 0.85) + bubble(126, 176, 4, 0.85) + bubble(700, 214, 7, 0.85) + bubble(716, 190, 4.5, 0.85);
    s += sparkle(300, 330, 8) + sparkle(500, 360, 6) + sparkle(84, 360, 6);
    return s;
  },
  sticker: {
    id: 'st-cc-1',
    name: 'Hello Shelby',
    draw: () =>
      defs(reefDefs()) +
      ellipse(100, 190, 70, 10, '#5E6FB8', { opacity: 0.16 }) +
      shelby(100, 190, { s: 0.92, pose: 'wave', mood: 'joy', hat: R.lemon, scarf: '#7FC8FF', shadow: false }) +
      starfish(30, 180, 16, R.coral, { rot: 12 }) +
      bubble(164, 84, 8) +
      bubble(176, 60, 5) +
      sparkle(32, 46, 9) +
      sparkle(172, 140, 7),
  },
};
