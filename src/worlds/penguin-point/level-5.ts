/**
 * Level 5 — Fishing Holes.
 * Supper time on the frozen bay. The sky turns rosy behind the mountains while everyone fishes
 * through round holes in the flat sea ice: silver fish leap out of the biggest hole, Flip waits
 * for a nibble on his line, Puddle carries a bucket of fish, and Squish pops up through a hole of
 * his own. Over by the snowdrift the penguin colony waits — very hungrily — for supper, and a
 * trail of footprints crosses the snow.
 * Practises counting, colours, feelings, position, shapes, left & right and size.
 */
import type { Level, Point } from '../../core/types.ts';
import { circle, defs, ellipse, g, heart, n, path, sparkle, stroke } from '../../art/kit.ts';
import { colonyChick, emperor, flip, pemberton, puddle, squish } from './characters.ts';
import {
  PN,
  antennaMast,
  farRange,
  fish,
  fishBucket,
  fishingHole,
  icon,
  moon,
  place,
  podHut,
  polarDefs,
  polarSky,
  skyStars,
  snowDrift,
  snowFlag,
  snowGround,
  sledge,
  snowballs,
  softGlow,
  streakCloud,
} from './props.ts';

/* ------------------------------------------------------------------ layout */

const HZ = 150;
const T = 'sunset' as const;

/** The big hole where fish leap out (centre, radius). */
const LEAP: [number, number, number] = [290, 334, 62];
/** Fish leaping out of it (offset from the hole centre, rotation); the third only in the changed picture. */
const LEAPERS: Array<[number, number, number]> = [
  [-62, -40, -38],
  [64, -44, 38],
  [2, -84, -4],
];
const leapPts = (count: number): Point[] => LEAPERS.slice(0, count).map(([dx, dy]) => [LEAP[0] + dx, LEAP[1] + dy] as Point);
/** Squish's hole. */
const SQ: [number, number, number] = [504, 284, 50];
/** Front-left hole with a planted rod (small or big). */
const ROD: [number, number] = [150, 500];
/** Flip's hole, front right, and Flip. */
const FH: [number, number, number] = [584, 482, 54];
const FLIP: [number, number, number] = [702, 572, 1];
const PUD: [number, number, number] = [296, 584, 0.98];
const BUCKET: [number, number, number] = [372, 576, 1.05];
const MOON: [number, number, number] = [566, 66, 38];

/** The hungry colony (ground point, scale, chick?, faces left?) — the last one joins in the changed picture. */
const COLONY: Array<[number, number, number, boolean, boolean]> = [
  [620, 236, 0.72, false, true],
  [670, 232, 0.58, true, true],
  [718, 236, 0.72, false, false],
  [596, 290, 0.84, false, true],
  [644, 294, 0.66, true, true],
  [692, 292, 0.84, false, true],
];
const COLONY_EXTRA: [number, number, number, boolean, boolean] = [740, 294, 0.84, false, true];

/** The footprint trail (from, to) and number of prints. */
const TRAIL: [number, number, number, number, number] = [398, 196, 452, 540, 9];

const colonyPts = (extra: boolean): Point[] => [...COLONY, ...(extra ? [COLONY_EXTRA] : [])].map(([x, y, s, chick]) => [x, y - (chick ? 24 : 40) * s] as Point);

/* ------------------------------------------------------------------ local helpers */

/** The near half of a fishing hole's snowy rim, drawn over whoever pops up through the hole. */
function holeFront(x: number, y: number, r: number): string {
  const ry = r * 0.42;
  const R = r + 12;
  const RY = ry + 9;
  const d = `M${n(-R)} 2A${n(R)} ${n(RY)} 0 0 0 ${n(R)} 2L${n(r)} 0A${n(r)} ${n(ry)} 0 0 1 ${n(-r)} 0Z`;
  return place(path(d, '#FFF7F5') + path(`M${n(-R)} 2A${n(R)} ${n(RY)} 0 0 0 ${n(R)} 2`, 'none', stroke('#C2AED6', 3)) + path(`M${n(r)} 0A${n(r)} ${n(ry)} 0 0 1 ${n(-r)} 0`, 'none', stroke(PN.iceLine, 3)), x, y, 1);
}

/** A trail of penguin footprints (three-toed, toes pointing the way they walked), growing nearer the front. */
function trail(x0: number, y0: number, x1: number, y1: number, count: number, reverse: boolean): string {
  const ang = (Math.atan2(y1 - y0, x1 - x0) * 180) / Math.PI + (reverse ? 180 : 0);
  let s = '';
  for (let i = 0; i < count; i++) {
    const t = i / (count - 1);
    const side = i % 2 ? 1 : -1;
    const k = 0.9 + t * 0.7;
    const px = x0 + (x1 - x0) * t + side * 7 * k;
    const py = y0 + (y1 - y0) * t;
    const foot = path('M-7 0H5M5 0L-1 -7M5 0L-1 7', 'none', stroke('#C9B2DE', 3.4)) + circle(-8, 0, 2.6, '#C9B2DE');
    s += g(foot, { transform: `translate(${n(px)} ${n(py)}) rotate(${n(ang)}) scale(${n(k)})` });
  }
  return s;
}

/** Flip's rod (Flip-local, tip at -150,-150) — drawn as `holding` so his flippers grip it. */
const flipRod = (): string => path('M-6 -40L-150 -150', 'none', stroke(PN.woodLine, 7)) + path('M-6 -40L-150 -150', 'none', stroke(PN.wood, 3.4)) + circle(-14, -46, 6, PN.brights[2], stroke(PN.blueDeep, 2.4));

/** Little thought bubble with a fish in it, over the hungry colony. */
function thought(x: number, y: number): string {
  return (
    circle(x - 30, y + 40, 4, '#FFFFFF', stroke('#C2AED6', 2)) +
    circle(x - 20, y + 28, 6, '#FFFFFF', stroke('#C2AED6', 2)) +
    ellipse(x, y, 30, 20, '#FFFFFF', stroke('#C2AED6', 2.6)) +
    icon('fish', x, y, 14, '#9FB8E6') +
    circle(x + 4, y - 3, 1.8, '#FFFFFF')
  );
}

/* ------------------------------------------------------------------ level */

export const level5: Level = {
  id: 'pp-5',
  title: 'Fishing Holes',
  findCount: 5,
  bigCount: 7,
  differences: [
    {
      id: 'leap',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 210, y: 222, w: 162, h: 146 },
      label: '2 fish and 3 fish',
      say: 'Two fish jump out… and three!',
      count: { a: leapPts(2), b: leapPts(3) },
    },
    {
      id: 'bucket',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'rect', x: 332, y: 494, w: 80, h: 90 },
      label: 'Blue or pink bucket?',
      say: 'The fish bucket is blue… and pink!',
    },
    {
      id: 'squish',
      kind: 'expression',
      theme: 'emotions',
      hit: { type: 'rect', x: 444, y: 140, w: 110, h: 118 },
      label: 'Smiling or heart eyes?',
      say: 'Squish is smiling… and has heart eyes for the fish!',
    },
    {
      id: 'goggles',
      kind: 'position',
      theme: 'position',
      hit: { type: 'rect', x: 652, y: 404, w: 100, h: 84 },
      label: 'Goggles up or down?',
      say: "Flip's goggles are up on his head… and down over his eyes!",
    },
    {
      id: 'colony',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 566, y: 176, w: 210, h: 128 },
      label: '6 penguins and 7 penguins',
      say: 'Six hungry penguins… and seven!',
      count: { a: colonyPts(false), b: colonyPts(true) },
    },
    // big-kid extras
    {
      id: 'moon',
      kind: 'shape',
      theme: 'shapes',
      hit: { type: 'circle', cx: MOON[0], cy: MOON[1], r: 50 },
      label: 'Crescent or round moon?',
      say: 'A thin crescent moon… and a big round moon!',
    },
    {
      id: 'trail',
      kind: 'direction',
      theme: 'left-right',
      hit: {
        type: 'poly',
        points: [
          [380, 182],
          [418, 182],
          [478, 556],
          [432, 562],
        ],
      },
      label: 'Footprints go up or down?',
      say: 'The footprints walk this way… and that way!',
    },
    {
      id: 'hole',
      kind: 'size',
      theme: 'size',
      hit: { type: 'rect', x: 76, y: 396, w: 154, h: 146 },
      label: 'Big hole or small hole?',
      say: 'A little fishing hole… and a big one!',
    },
  ],
  draw(c) {
    let s = defs(polarDefs());

    /* ---------------- rosy supper-time sky */
    s += polarSky(HZ, { time: T });
    s += skyStars(5, 10, { x: 420, y: 14, w: 360, h: 70 });
    s += softGlow(300, HZ, 170, '#FFE6C8', 1.2);
    s += streakCloud(250, 64, 240, { color: '#FFF0F2', shade: '#F3D3E4' }) + streakCloud(500, 104, 180, { color: '#FFF0F2', shade: '#F3D3E4', opacity: 0.85 });
    s += moon(MOON[0], MOON[1], MOON[2], { phase: c.pick('moon', 'crescent', 'full'), mood: c.on('moon') ? 'sleepy' : false });

    /* ---------------- far mountains, the station and the flat sea ice */
    s += farRange(HZ + 4, { time: T, seed: 4, height: 60 });
    s += snowGround(HZ, { time: T, wave: 3, seed: 12, foam: false });
    s += antennaMast(40, 186, 86, { stripes: 3, lit: true, dish: false });
    s += podHut(100, 188, 0.4, { color: PN.lemon, lit: true, windows: 2 });
    s += snowFlag(156, 190, 0.34, { color: PN.brights[0], pattern: 'heart' });

    /* footprints from the station */
    s += trail(TRAIL[0], TRAIL[1], TRAIL[2], TRAIL[3], TRAIL[4], c.on('trail'));

    /* ---------------- the hungry colony */
    s += snowDrift(680, 220, 230, 44, { time: T });
    const members = [...COLONY, ...(c.on('colony') ? [COLONY_EXTRA] : [])];
    members
      .slice()
      .sort((a, b) => a[1] - b[1])
      .forEach(([x, y, k, chick, fl]) => (s += chick ? colonyChick(x, y, k * 1.3, { flip: fl, mood: 'joy' }) : emperor(x, y, k, { flip: fl, flippers: 'up' })));
    s += thought(722, 150);

    /* ---------------- Professor Pemberton counts the catch */
    s += pemberton(108, 332, { s: 0.6, pose: 'hold', mood: 'happy', marks: 3, cap: PN.peach });

    /* a sledge loaded with fish crates */
    s += sledge(712, 386, 0.62, { load: 2, loadColors: [PN.blue, PN.hut] });

    /* ---------------- Squish pops up */
    s += fishingHole(SQ[0], SQ[1], SQ[2], { time: T });
    const love = c.on('squish');
    s += squish(SQ[0], SQ[1] + 2, { s: 0.96, pose: 'peek', mood: love ? 'love' : 'happy', bow: PN.brights[3] });
    if (love) s += heart(SQ[0] - 42, 178, 11, '#FF7F9E', stroke('#C2506E', 2.6)) + heart(SQ[0] - 4, 156, 13, '#FF9DB4', stroke('#C2506E', 2.6)) + heart(SQ[0] + 36, 174, 11, '#FF7F9E', stroke('#C2506E', 2.6));
    s += holeFront(SQ[0], SQ[1] + 2, SQ[2]);

    /* ---------------- the leaping hole */
    s += fishingHole(LEAP[0], LEAP[1], LEAP[2], { time: T });
    s += path(`M${LEAP[0] - 40} ${LEAP[1] - 2}q-14 -10 -20 -24M${LEAP[0] + 40} ${LEAP[1] - 2}q14 -10 20 -24`, 'none', { ...stroke('#FFFFFF', 3), opacity: 0.9 });
    LEAPERS.slice(0, c.pick('leap', 2, 3)).forEach(([dx, dy, rot], i) => {
      const [x, y] = [LEAP[0] + dx, LEAP[1] + dy];
      s += fish(x, y, 1.22, ['#B8C6F4', '#C9B8F4', '#A9D4F4'][i], { rot, mood: 'joy' });
      s += circle(x - 26, y + 18, 3.4, '#E8FBFF', stroke('#7FC6DE', 1.4)) + circle(x - 32, y + 4, 2.4, '#E8FBFF', stroke('#7FC6DE', 1.4));
    });

    /* ---------------- front left: a planted rod and a bucket of fish */
    s += fishingHole(ROD[0], ROD[1], c.pick('hole', 38, 54), { time: T, rod: true, bobber: PN.brights[1] });
    s += fishBucket(42, 570, 0.86, { color: PN.mint, fish: 4 });
    s += snowballs(236, 590, 0.5, { count: 3, time: T });

    /* ---------------- Puddle brings a fish, next to the bucket */
    s += fishBucket(BUCKET[0], BUCKET[1], BUCKET[2], { color: c.pick('bucket', PN.blue, PN.pink), fish: 3 });
    s += puddle(PUD[0], PUD[1], { s: PUD[2], pose: 'hold', mood: 'joy', earmuffs: PN.brights[0], bow: false, holding: fish(0, -34, 0.9, '#B8C6F4', { rot: -14 }) });

    /* ---------------- Flip fishes in the front-right hole */
    s += fishingHole(FH[0], FH[1], FH[2], { time: T });
    const tip: [number, number] = [FLIP[0] - 150 * FLIP[2], FLIP[1] - 150 * FLIP[2]];
    s += path(`M${n(tip[0])} ${n(tip[1])}Q${n(tip[0] - 14)} ${n(tip[1] + 40)} ${FH[0] + 6} ${FH[1] - 4}`, 'none', stroke('#8F8AB8', 1.8));
    s += circle(FH[0] + 6, FH[1] - 4, 6, PN.brights[0], stroke('#C25A74', 2)) + path(`M${FH[0]} ${FH[1] - 4}H${FH[0] + 12}`, 'none', stroke('#FFFFFF', 2));
    s += path(`M${FH[0] - 20} ${FH[1] + 4}q10 -5 20 0t20 0`, 'none', { ...stroke('#FFFFFF', 2.4), opacity: 0.7 });
    s += flip(FLIP[0], FLIP[1], { s: FLIP[2], pose: 'hold', mood: 'happy', look: -1, goggles: c.pick('goggles', 'up', 'down'), holding: flipRod(), scarf: PN.hut });

    s += sparkle(160, 270, 6, '#FFFFFF') + sparkle(560, 390, 7, '#FFFFFF') + sparkle(770, 410, 6, '#FFFFFF') + sparkle(520, 560, 6, '#FFFFFF');
    return s;
  },
  sticker: {
    id: 'st-pp-5',
    name: 'Peekaboo Squish',
    draw: () =>
      defs(polarDefs()) +
      fishingHole(100, 150, 70, { rim: true }) +
      squish(100, 152, { s: 1.15, pose: 'peek', mood: 'joy', bow: PN.brights[3] }) +
      holeFront(100, 152, 70) +
      fish(170, 70, 1.1, '#C3CDF4', { rot: 30, mood: 'joy' }) +
      sparkle(34, 52, 9) +
      sparkle(30, 120, 6),
  },
};
