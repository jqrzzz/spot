/**
 * Level 7 — Penguin Colony Huddle.
 * A soft, snowy afternoon out on the sea ice. A big emperor colony huddles shoulder to shoulder
 * against the gentle snowfall, the grown-ups in a warm dome with fluffy chicks tucked in among
 * them. Right in the middle, Flip and Puddle are bundled up in scarves and bobble beanies. A dad
 * keeps his chick warm on his toes, skuas circle overhead, one skua eyes the snowball pile on a
 * big snow drift, and a far iceberg sits frozen into the ice.
 * Practises counting (chicks, skuas, snowballs), colours, shapes, feelings, weather and nature.
 */
import type { Level, Point } from '../../core/types.ts';
import { P, cloud, darken, defs, ellipse, g, linear, path, radial, shine, sparkle, stroke, url } from '../../art/kit.ts';
import { colonyChick, emperor, flip, puddle, skua } from './characters.ts';
import {
  PN,
  farRange,
  footprints,
  groundSparkles,
  iceberg,
  place,
  podHut,
  antennaMast,
  polarDefs,
  polarSheet,
  pshadow,
  shoreRock,
  snowballPoints,
  snowballs,
  snowDrift,
  snowFlag,
  snowfall,
  snowGround,
  softGlow,
  sun,
} from './props.ts';

/* ------------------------------------------------------------------ layout */

/** Far horizon (mountains stand on it) and the near edge of the flat sea-ice plain. */
const HZ = 206;
const PLAIN = 228;

/** The pale sun that peeks out from behind the snow cloud in one picture. */
const SUN: [number, number, number] = [118, 92, 30];
/** The far iceberg frozen into the sea ice: x, base, scale. */
const BERG: [number, number, number] = [92, 284, 0.5];

/** The huddle rows, back to front: [ground y, scale, x positions]. */
const ROWS: Array<[number, number, number[]]> = [
  [322, 0.66, [276, 308, 340, 372, 404, 436, 468, 500, 532]],
  [348, 0.76, [222, 258, 294, 330, 366, 402, 438, 474, 510, 546, 582]],
  [380, 0.88, [180, 216, 252, 288, 324, 360, 396, 432, 468, 504, 540, 576, 612, 648]],
  [418, 1.0, [156, 236, 278, 320, 482, 524, 566, 610, 668]],
];
/** Fluffy chicks peeking out between the grown-ups (ground x, y, scale). */
const HUDDLE_CHICKS: Array<[number, number, number]> = [
  [198, 424, 0.92],
  [632, 426, 0.92],
  [362, 384, 0.8],
  [448, 386, 0.8],
];
/** The grown-up in the front row who turns round (facing front or showing his back). */
const TURN: [number, number, number] = [194, 446, 1.06];
/** The dad keeping a chick warm on his toes. */
const DAD: [number, number, number] = [584, 520, 1.36];
/** Big grown-up on the left of Flip. */
const BIGL: [number, number, number] = [236, 512, 1.32];

/** Flip and Puddle, snug in the middle. */
const FLIP: [number, number, number] = [344, 548, 1.06];
const PUD: [number, number, number] = [458, 552, 1.05];

/** The row of chicks in the front right; the fourth only waddles up in the changed picture. */
const CHICK_ROW: Array<[number, number, number]> = [
  [670, 572, 1.2],
  [716, 580, 1.2],
  [758, 568, 1.12],
];
const CHICK_EXTRA: [number, number, number] = [708, 530, 1.06];

/** The snow drift behind the chicks. */
const DRIFT: [number, number, number, number] = [700, 556, 220, 62];
/** The snowy rock on the left, the skua standing on it and the snowball pile at its foot. */
const ROCK: [number, number, number, number] = [62, 592, 176, 150];
const PERCH: [number, number, number] = [54, 448, 1.08];
const BALLS: [number, number, number] = [122, 584, 1.42];

/** Skuas circling in the sky; the third only flies by in the changed picture. */
const SKUAS: Array<[number, number, number, boolean]> = [
  [552, 78, 0.96, true],
  [628, 112, 0.92, false],
];
const SKUA_EXTRA: [number, number, number, boolean] = [698, 70, 1.02, true];

const chickPt = ([x, y, s]: readonly [number, number, number]): Point => [x, y - 22 * s];

/* ------------------------------------------------------------------ local helpers */

const EMP = { back: '#565C8C', gold: '#FFD38E', feet: '#7E84AE' };

/** A grown-up emperor seen from behind (all dark back, a hint of gold behind the head). */
function emperorBack(x: number, y: number, s: number): string {
  const back = EMP.back;
  const L = darken(back, 0.38);
  let a = pshadow(0, 0, 26, 5, 0.2);
  a += ellipse(-8, -3, 8, 4, EMP.feet) + ellipse(8, -3, 8, 4, EMP.feet);
  for (const sx of [-1, 1]) a += path(`M${sx * 18} -50Q${sx * 30} -34 ${sx * 26} -18Q${sx * 20} -28 ${sx * 16} -40Z`, back, stroke(L, 2.6));
  a += path('M0 -80C16 -80 24 -64 24 -40C24 -12 16 0 0 0C-16 0 -24 -12 -24 -40C-24 -64 -16 -80 0 -80Z', back, stroke(L, 3));
  // gold ear patches peeking round the sides of the head, a soft neck crease and a tail tip
  a += ellipse(-19, -61, 3.4, 6.5, EMP.gold, { transform: 'rotate(12 -19 -61)' }) + ellipse(19, -61, 3.4, 6.5, EMP.gold, { transform: 'rotate(-12 19 -61)' });
  a += path('M-14 -52Q0 -46 14 -52', 'none', { ...stroke(L, 2.4), opacity: 0.6 });
  a += path('M-5 -4L0 4L5 -4Z', back, stroke(L, 2));
  a += path('M-10 -38Q-8 -20 -4 -10', 'none', { ...stroke('#7A80AE', 3), opacity: 0.6 });
  a += shine(-12, -66, 5, 3, -30, 0.35);
  return place(a, x, y, s);
}

/** A grown-up at the very back of the huddle: only the top of him shows, so skip feet and flippers. */
function emperorTop(x: number, y: number, s: number, sleepy: boolean): string {
  const L = darken(EMP.back, 0.38);
  let a = path('M0 -80C16 -80 24 -64 24 -40C24 -12 16 0 0 0C-16 0 -24 -12 -24 -40C-24 -64 -16 -80 0 -80Z', EMP.back, stroke(L, 3));
  a += path('M0 -58C11 -58 16 -40 16 -28C16 -10 8 -4 0 -4C-8 -4 -16 -10 -16 -28C-16 -40 -11 -58 0 -58Z', '#FFFFFF');
  a += path('M-12 -56Q0 -46 12 -56Q11 -48 0 -44Q-11 -48 -12 -56ZM-16 -66Q-13 -72 -10 -66Q-11 -57 -14 -58Q-17 -60 -16 -66ZM16 -66Q13 -72 10 -66Q11 -57 14 -58Q17 -60 16 -66Z', EMP.gold);
  a += sleepy ? path('M-9 -68q3 3 6 0M3 -68q3 3 6 0', 'none', stroke('#FFFFFF', 2)) : path('M-8 -68a2.6 2.6 0 1 0 5.2 0a2.6 2.6 0 1 0 -5.2 0ZM3 -68a2.6 2.6 0 1 0 5.2 0a2.6 2.6 0 1 0 -5.2 0Z', P.ink, stroke('#FFFFFF', 1.4));
  a += path('M-3.5 -63L3.5 -63L0 -54Z', '#4A4F7C', stroke(L, 1.6));
  return place(a, x, y, s);
}

/** Soft grey-lilac snow cloud (a kit cloud in snowy tones). */
const snowCloud = (x: number, y: number, s: number): string => cloud(x, y, s, { fill: '#F4F2FB', shade: '#D9DCF0' });

/* ------------------------------------------------------------------ level */

export const level7: Level = {
  id: 'pp-7',
  title: 'Penguin Colony Huddle',
  findCount: 5,
  bigCount: 8,
  differences: [
    {
      id: 'flip-hat',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'rect', x: 296, y: 348, w: 96, h: 82 },
      label: 'Pink hat or green hat?',
      say: "Flip's cosy hat is pink… and green!",
    },
    {
      id: 'sun',
      kind: 'add',
      theme: 'weather',
      hit: { type: 'circle', cx: SUN[0], cy: SUN[1], r: 66 },
      label: 'Sun peeking or no sun?',
      say: 'The sun is hiding… and now it peeks out!',
    },
    {
      id: 'chicks',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 638, y: 466, w: 146, h: 118 },
      label: '3 chicks and 4 chicks',
      say: 'Three fluffy chicks… and four!',
      count: { a: CHICK_ROW.map(chickPt), b: [...CHICK_ROW, CHICK_EXTRA].map(chickPt) },
    },
    {
      id: 'skuas',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 508, y: 42, w: 240, h: 94 },
      label: '2 skuas and 3 skuas',
      say: 'Two skuas flying… and three!',
      count: { a: SKUAS.map(([x, y]) => [x, y] as Point), b: [...SKUAS, SKUA_EXTRA].map(([x, y]) => [x, y] as Point) },
    },
    {
      id: 'puddle',
      kind: 'expression',
      theme: 'emotions',
      hit: { type: 'rect', x: 404, y: 396, w: 114, h: 160 },
      label: 'Sleepy or cheering Puddle?',
      say: 'Puddle is snoozing… and now she is cheering!',
    },
    // big-kid set
    {
      id: 'snowballs',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 26, y: 494, w: 154, h: 91 },
      label: '3 snowballs and 4 snowballs',
      say: 'Three snowballs… and four!',
      count: { a: snowballPoints(BALLS[0], BALLS[1], BALLS[2], 3), b: snowballPoints(BALLS[0], BALLS[1], BALLS[2], 4) },
    },
    {
      id: 'berg',
      kind: 'shape',
      theme: 'shapes',
      hit: { type: 'rect', x: 30, y: 196, w: 126, h: 96 },
      label: 'Pointy or round iceberg?',
      say: 'A pointy iceberg… and a round one!',
    },
    {
      id: 'turn',
      kind: 'direction',
      theme: 'position',
      hit: { type: 'rect', x: 160, y: 354, w: 66, h: 96 },
      label: 'Facing front or back?',
      say: 'One penguin turned around to show his back!',
    },
    // replay extra
    {
      id: 'toes',
      kind: 'add',
      theme: 'nature',
      hit: { type: 'rect', x: 546, y: 446, w: 78, h: 82 },
      label: 'Chick on toes or no chick?',
      say: 'Emperor dads keep their chicks warm on their toes!',
    },
  ],
  draw(c) {
    let s = defs(
      polarDefs(),
      linear('pp7Sky', [
        [0, '#A9BEEA'],
        [0.55, '#D3DCF4'],
        [1, '#F2EDF6'],
      ]),
      radial('pp7Warm', [
        [0, '#FFFFFF', 0.55],
        [0.7, '#FFF4F2', 0.18],
        [1, '#FFF4F2', 0],
      ]),
    );

    /* soft snowy sky */
    s += `<rect x="-10" y="-10" width="820" height="${HZ + 26}" fill="${url('pp7Sky')}"/>`;
    if (c.on('sun')) s += sun(SUN[0], SUN[1], SUN[2], { mood: 'calm' });
    s += snowCloud(176, 112, 0.72) + snowCloud(392, 66, 0.5) + snowCloud(760, 150, 0.46);
    s += snowfall(21, 28, { x: 10, y: 8, w: 780, h: HZ - 20 }, { opacity: 0.85 });

    /* the far shore, a frozen-in iceberg and a tiny research station far away */
    s += farRange(HZ, { seed: 11, height: 70, peaks: 5 });
    s += snowGround(PLAIN, { seed: 5, wave: 6, foam: false, texture: false });
    s += iceberg(BERG[0], BERG[1], BERG[2], { shape: c.pick('berg', 'peak', 'dome'), under: false, foam: false, stripe: false });
    s += path(`M${BERG[0] - 62} ${BERG[1] + 2}Q${BERG[0]} ${BERG[1] + 10} ${BERG[0] + 62} ${BERG[1] + 2}`, 'none', { ...stroke('#D3E5F3', 5), opacity: 0.9 });
    s += iceberg(726, 262, 0.34, { shape: 'table', under: false, foam: false });
    s += antennaMast(704, 254, 64, { stripes: 3, guy: false, dish: false });
    s += podHut(742, 258, 0.3, { color: PN.lemon, windows: 1 });
    s += footprints(690, 300, 560, 322, 9, { color: '#C6DBEC' });
    // latecomers waddling in to join the huddle
    for (const [x, y, sc, fl] of [[700, 298, 0.46, true], [736, 292, 0.42, true], [662, 304, 0.5, true]] as const) s += emperor(x, y, sc, { flip: fl, flippers: x === 736 ? 'up' : 'down' });
    s += groundSparkles(8, 6, { x: 40, y: 250, w: 720, h: 50 });

    /* soft wind-carved ripples in the foreground snow */
    s += path('M196 584q30 -10 60 0M268 596q24 -8 48 0M520 574q28 -9 56 0M480 594q20 -7 40 0M600 478q22 -7 44 0M120 470q20 -6 40 0', 'none', { ...stroke('#D3E7F5', 4), opacity: 0.8 });

    /* warm soft light around the huddle */
    s += ellipse(410, 420, 330, 150, url('pp7Warm'));
    s += pshadow(410, 432, 270, 30, 0.12);

    /* the huddle: back rows first */
    ROWS.slice(0, 3).forEach(([y, sc, xs], ri) => {
      xs.forEach((x, i) => {
        const yy = y + ((i * 7 + ri * 3) % 5) - 2;
        const sleepy = (i * 3 + ri) % 4 === 0;
        s += ri === 0 ? emperorTop(x, yy, sc, sleepy) : emperor(x, yy, sc, { flip: (i + ri) % 2 === 1, sleepy });
        // a little cap of fresh snow on some heads
        if ((i + ri) % 3 === 0) s += path(`M${x - 11 * sc} ${yy - 75 * sc}Q${x} ${yy - 86 * sc} ${x + 11 * sc} ${yy - 75 * sc}Q${x} ${yy - 72 * sc} ${x - 11 * sc} ${yy - 75 * sc}Z`, '#FFFFFF', stroke('#C9DCEE', 1.6));
      });
    });
    for (const [x, y, sc] of HUDDLE_CHICKS.slice(2)) s += colonyChick(x, y, sc, { mood: 'happy' });
    const [fy, fsc, fxs] = ROWS[3];
    fxs.forEach((x, i) => (s += emperor(x, fy + (i % 2) * 3, fsc, { flip: i % 2 === 0, sleepy: i === 3 })));
    for (const [x, y, sc] of HUDDLE_CHICKS.slice(0, 2)) s += colonyChick(x, y, sc, { mood: 'calm' });
    s += c.on('turn') ? emperorBack(TURN[0], TURN[1], TURN[2]) : emperor(TURN[0], TURN[1], TURN[2], { flip: true });

    /* the big grown-ups at the front and the dad with his chick on his toes */
    s += emperor(BIGL[0], BIGL[1], BIGL[2], { flippers: 'up' });
    s += emperor(DAD[0], DAD[1], DAD[2], { flip: true });
    if (c.on('toes')) s += colonyChick(DAD[0] + 2, DAD[1] + 4, 1.04, { mood: 'joy' });

    /* Flip and Puddle, bundled up in the middle */
    s += softGlow(400, 470, 120, '#FFF6E8', 0.7);
    s += flip(FLIP[0], FLIP[1], { s: FLIP[2], mood: 'joy', goggles: false, look: 0.6, hat: c.pick('flip-hat', PN.brights[0], PN.brights[4]), hatStripe: '#FFFFFF', scarf: PN.brights[2], scarfStripe: '#FFFFFF' });
    s += puddle(PUD[0], PUD[1], {
      s: PUD[2],
      pose: c.pick('puddle', 'stand', 'cheer'),
      mood: c.pick('puddle', 'sleepy', 'joy'),
      bow: false,
      hat: PN.lilac,
      hatStripe: '#FFFFFF',
      scarf: PN.brights[1],
      scarfStripe: '#FFFFFF',
      mittens: PN.brights[0],
    });

    /* the snowy rock with a skua on top, eyeing the snowball pile */
    s += shoreRock(ROCK[0], ROCK[1], ROCK[2], ROCK[3]);
    s += skua(PERCH[0], PERCH[1], PERCH[2], { pose: 'stand', mood: 'happy' });
    s += snowballs(BALLS[0], BALLS[1], BALLS[2], { count: c.pick('snowballs', 3, 4) });

    /* the snow drift behind the chicks */
    s += snowDrift(DRIFT[0], DRIFT[1], DRIFT[2], DRIFT[3]);

    /* the chicks in the front row on the right */
    const row = c.on('chicks') ? [...CHICK_ROW, CHICK_EXTRA] : CHICK_ROW;
    row
      .slice()
      .sort((p, q) => p[1] - q[1])
      .forEach(([x, y, sc], i) => (s += colonyChick(x, y, sc, { mood: i % 2 ? 'joy' : 'happy', flip: x > 700 })));

    /* a little expedition flag stuck in the snow */
    s += snowFlag(552, 590, 0.5, { color: PN.brights[3], pattern: 'snowflake', shape: 'swallow' });

    /* skuas wheeling overhead */
    const birds = c.on('skuas') ? [...SKUAS, SKUA_EXTRA] : SKUAS;
    for (const [x, y, sc, up] of birds) s += skua(x, y, sc, { wingsUp: up, flip: true });

    /* gentle snow falling in front of everything */
    s += g(snowfall(33, 18, { x: 20, y: 150, w: 760, h: 300 }, { opacity: 0.8 }), { opacity: 0.9 });
    s += sparkle(300, 300, 6) + sparkle(520, 296, 5) + sparkle(400, 570, 6) + sparkle(222, 566, 5) + sparkle(618, 588, 4);
    return s;
  },
  sticker: {
    id: 'st-pp-7',
    name: 'Huddle Buddies',
    draw: () =>
      polarSheet() +
      softGlow(100, 112, 90, '#FFF6E8', 1) +
      flip(78, 184, { s: 0.92, mood: 'joy', goggles: false, hat: PN.brights[0], hatStripe: '#FFFFFF', scarf: PN.brights[2], scarfStripe: '#FFFFFF' }) +
      puddle(138, 188, { s: 0.84, mood: 'calm', bow: false, hat: PN.lilac, hatStripe: '#FFFFFF', scarf: PN.brights[1], scarfStripe: '#FFFFFF' }) +
      sparkle(26, 46, 8) +
      sparkle(178, 64, 7) +
      sparkle(168, 30, 5),
  },
};
