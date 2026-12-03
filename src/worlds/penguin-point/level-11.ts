/**
 * Level 11 — Southern Lights Party.
 * The grand finale of Penguin Point: a night party under huge curtains of southern lights.
 * The research station glows with every window lit, bunting swings from the hut's antenna,
 * the colony dances on a little ice rink, and the whole gang celebrates with mugs of cocoa:
 * Flip cheers, Puddle bounces, Squish sips, Professor Pemberton toasts the sky beside his
 * telescope, and Breeze spouts a fountain of joy in the starry bay.
 * Practises counting, colours, shapes, sizes, patterns, position, left & right and nature.
 */
import type { Level, Point } from '../../core/types.ts';
import { circle, darken, defs, ellipse, lighten, n, path, rect, shine, sparkle, star, stroke, url } from '../../art/kit.ts';
import { breeze, colonyChick, emperor, flip, pemberton, puddle, squish } from './characters.ts';
import {
  PN,
  antennaMast,
  aurora,
  bay,
  beacon,
  bunting,
  farBergs,
  farRange,
  footprints,
  greenhouse,
  groundSparkles,
  moon,
  mug,
  place,
  polarDefs,
  polarSky,
  pshadow,
  researchHut,
  sledge,
  snowDrift,
  softGlow,
  spout,
  telescope,
  weatherBalloon,
} from './props.ts';

/* ------------------------------------------------------------------ layout */

const HZ = 246;
const SNOW_LINE = '#7E89C6';
const SHADE = '#A9B3E3';

/** Top edge of the snow: higher under the station on the left, a deeper bay on the right. */
const GROUND: Point[] = [
  [-10, 312],
  [120, 306],
  [260, 316],
  [380, 334],
  [500, 346],
  [620, 352],
  [720, 348],
  [810, 354],
];

const MOON: [number, number, number] = [722, 70, 28];
const BALLOON: [number, number, number] = [104, 112, 0.62];
const HUT: [number, number, number] = [150, 374, 0.8];
/** The hut's whip antenna tip (bunting is tied there) and the far bunting pole. */
const TIE: Point = [236, 222];
const POLE: [number, number] = [566, 362];
const POLE_TOP = 232;
const SAG = 14;
const FLAGS = 12;

/** Breeze at the surface (waterline under her back) and her blowhole. */
const BREEZE: [number, number, number] = [714, 322, 0.82];
const BLOW: Point = [BREEZE[0] - 42 * BREEZE[2], BREEZE[1] - 48 * BREEZE[2]];

/** The ice rink and its dancers: [x, ground y, scale, chick?, flip?]. The last dancer only joins in the changed picture. */
const RINK: [number, number, number, number] = [492, 390, 118, 30];
const DANCERS: Array<[number, number, number, boolean, boolean]> = [
  [432, 378, 0.66, false, false],
  [496, 374, 0.84, true, true],
  [560, 378, 0.66, false, true],
  [462, 410, 0.74, false, true],
  [530, 412, 0.9, true, false],
  [592, 404, 0.74, false, false],
];
const dancerPts = (count: number): Point[] => DANCERS.slice(0, count).map(([x, y, s, chick]) => [x, y - (chick ? 22 : 40) * s] as Point);

/** Cocoa table: centre x, floor y, and the mug slots on top. */
const TABLE: [number, number] = [520, 566];
const MUG_X = [464, 502, 540, 578];
const MUG_Y = 500;
const MUG_COLS = [PN.hut, PN.blue, PN.mint, PN.pink];
const mugPts = (count: number): Point[] => MUG_X.slice(0, count).map((x) => [x, MUG_Y] as Point);

const SQUISH: [number, number, number] = [98, 586, 0.74];
const PUD: [number, number, number] = [222, 568, 0.88];
const FLIP: [number, number, number] = [338, 584, 1];
const PEMB: [number, number, number] = [656, 592, 0.8];
const SCOPE: [number, number] = [738, 480];

/* ------------------------------------------------------------------ local helpers */

/** Smooth curve through points (quadratic midpoints). */
function smooth(pts: Point[]): string {
  let d = `M${n(pts[0][0])} ${n(pts[0][1])}`;
  for (let i = 1; i < pts.length - 1; i++) {
    const mx = (pts[i][0] + pts[i + 1][0]) / 2;
    const my = (pts[i][1] + pts[i + 1][1]) / 2;
    d += `Q${n(pts[i][0])} ${n(pts[i][1])} ${n(mx)} ${n(my)}`;
  }
  const last = pts[pts.length - 1];
  return d + `L${n(last[0])} ${n(last[1])}`;
}

/** Moonlit snow from the shore down, with a foam line, soft drifts and twinkles. */
function ground(): string {
  const top = smooth(GROUND);
  let s = path(top, 'none', { ...stroke('#9FB0E6', 10), opacity: 0.55, transform: 'translate(0 -5)' });
  s += path(`${top}V610H-10Z`, url('ppSnowNight'));
  s += path(top, 'none', { ...stroke(SNOW_LINE, 4), opacity: 0.9 });
  for (const [x, y, w] of [
    [60, 450, 90],
    [300, 476, 70],
    [700, 420, 80],
    [460, 590, 70],
    [150, 600, 60],
  ] as const)
    s += path(`M${x - w / 2} ${y}q${w / 2} -12 ${w} 0`, 'none', { ...stroke(SHADE, 4), opacity: 0.7 });
  s += groundSparkles(21, 10, { x: 20, y: 360, w: 760, h: 220 }, '#E3E8FF');
  return s;
}

/** A little ice rink: a glossy oval of night ice with streaks of reflected aurora. */
function rink(): string {
  const [x, y, rx, ry] = RINK;
  let s = ellipse(x, y + 4, rx + 8, ry + 8, '#8E99D2', { opacity: 0.45 });
  s += ellipse(x, y, rx, ry, '#C9D4F6', stroke('#7F8CCB', 3.4));
  s += ellipse(x - 10, y - 4, rx * 0.82, ry * 0.6, '#DCE6FF', { opacity: 0.8 });
  s += path(`M${x - 90} ${y - 6}Q${x - 40} ${y - 16} ${x + 10} ${y - 10}M${x + 30} ${y + 8}Q${x + 70} ${y + 2} ${x + 100} ${y + 8}`, 'none', { ...stroke('#A8F2D2', 4), opacity: 0.7 });
  s += path(`M${x - 70} ${y + 12}Q${x - 30} ${y + 6} ${x + 4} ${y + 14}`, 'none', { ...stroke('#FFC6E4', 3.4), opacity: 0.7 });
  // snowy lip around the rink
  s += path(`M${x - rx - 4} ${y + 4}A${rx + 4} ${ry + 4} 0 0 0 ${x + rx + 4} ${y + 4}`, 'none', { ...stroke('#EEF1FF', 6), opacity: 0.9 });
  return s;
}

/** A dancing colony member: adults wiggle their flippers up, chicks bounce with joy. */
function dancer(x: number, y: number, s: number, chick: boolean, fl: boolean, i: number): string {
  const bounce = `M${n(x - 14 * s)} ${n(y + 2)}q${n(-6 * s)} -6 ${n(-2 * s)} -12M${n(x + 14 * s)} ${n(y + 2)}q${n(6 * s)} -6 ${n(2 * s)} -12`;
  const marks = path(bounce, 'none', { ...stroke('#FFFFFF', 2.4), opacity: 0.8 });
  if (chick) return marks + colonyChick(x, y, s, { mood: 'joy', flip: fl });
  return marks + emperor(x, y, s, { flip: fl, flippers: i % 2 ? 'down' : 'up' });
}

/** A floating music note (drawn shapes, no text). */
function note(x: number, y: number, s: number, color: string, double = false): string {
  const ln = darken(color, 0.35);
  let a = ellipse(0, 0, 7, 5, color, { ...stroke(ln, 2), transform: 'rotate(-22)' }) + path('M6 -2V-26', 'none', stroke(ln, 2.6));
  if (double) a += ellipse(20, -6, 7, 5, color, { ...stroke(ln, 2), transform: 'rotate(-22 20 -6)' }) + path('M26 -8V-32M6 -26L26 -32', 'none', stroke(ln, 2.6)) + path('M6 -22L26 -28', 'none', stroke(ln, 2.6));
  else a += path('M6 -26Q16 -20 14 -10', 'none', stroke(ln, 2.6));
  return place(a, x, y, s);
}

/** A shooting star with a tapering sparkly trail, heading down to the left. */
function shootingStar(x: number, y: number): string {
  let s = path(`M${x + 6} ${y - 6}L${x + 118} ${y - 52}L${x + 112} ${y - 40}Z`, '#FFF6D6', { opacity: 0.85 });
  s += path(`M${x + 8} ${y - 2}L${x + 96} ${y - 30}`, 'none', { ...stroke('#FFFFFF', 3), opacity: 0.8 });
  s += softGlow(x, y, 22, '#FFF3B0', 1.2);
  s += star(x, y, 13, '#FFE38A', { outline: '#F2B65A', width: 3, rot: -12 });
  s += sparkle(x + 52, y - 30, 5, '#FFFFFF') + sparkle(x + 90, y - 34, 4, '#FFFFFF');
  return s;
}

/** The cocoa table: a plank on two crates, a big cocoa pot and `count` mugs on top. */
function cocoaTable(count: number): string {
  const [x, base] = TABLE;
  const ln = PN.woodLine;
  let s = pshadow(x, base, 84, 8);
  for (const cx of [x - 52, x + 52]) s += rect(cx - 20, base - 44, 40, 44, 6, PN.lilac, stroke(PN.lilacDeep, 3)) + path(`M${cx - 14} ${base - 30}H${cx + 14}M${cx - 14} ${base - 14}H${cx + 14}`, 'none', { ...stroke(PN.lilacDeep, 2), opacity: 0.4 });
  s += rect(x - 84, base - 56, 168, 14, 6, PN.wood, stroke(ln, 3.2));
  s += path(`M${x - 76} ${base - 51}H${x + 76}`, 'none', { ...stroke('#FFFFFF', 2.6), opacity: 0.55 });
  // tablecloth scallops
  for (let i = 0; i < 7; i++) s += path(`M${x - 84 + i * 24} ${base - 42}q12 12 24 0`, PN.pink, stroke(PN.pinkDeep, 2.2));
  // the big cocoa pot at the back of the table
  const px = x + 2;
  const py = base - 52;
  s += path(`M${px + 20} ${py - 30}Q${px + 36} ${py - 34} ${px + 38} ${py - 46}`, 'none', stroke(darken(PN.hut, 0.36), 7)) + path(`M${px + 20} ${py - 30}Q${px + 36} ${py - 34} ${px + 38} ${py - 46}`, 'none', stroke(PN.hut, 3.5));
  s += path(`M${px - 22} ${py}V${py - 40}Q${px - 22} ${py - 52} ${px} ${py - 52}Q${px + 22} ${py - 52} ${px + 22} ${py - 40}V${py}Z`, PN.hut, stroke(darken(PN.hut, 0.36), 3.2));
  s += path(`M${px - 18} ${py - 34}H${px + 18}`, 'none', { ...stroke(lighten(PN.hut, 0.5), 4) });
  s += ellipse(px, py - 52, 16, 5, darken(PN.hut, 0.12), stroke(darken(PN.hut, 0.36), 2.6)) + circle(px, py - 58, 5, PN.lemon, stroke(PN.lemonDeep, 2));
  s += path(`M${px - 22} ${py - 22}Q${px - 36} ${py - 22} ${px - 34} ${py - 38}`, 'none', stroke(darken(PN.hut, 0.36), 3.2));
  s += shine(px - 10, py - 42, 3.4, 8, 10, 0.6);
  s += path(`M${px - 4} ${py - 66}q-6 -8 0 -14t0 -14M${px + 8} ${py - 66}q-6 -8 0 -14t0 -14`, 'none', { ...stroke('#FFFFFF', 3), opacity: 0.85 });
  // mugs of cocoa
  for (let i = 0; i < count; i++) s += mug(MUG_X[i], MUG_Y, 0.95, MUG_COLS[i], { steam: i % 2 === 0, marsh: 1 + (i % 2) });
  return s;
}

/** A tall pole for the bunting, with a little lantern on top. */
function bunPole(x: number, base: number, top: number): string {
  return path(`M${x} ${base}V${top}`, 'none', stroke(PN.woodLine, 8)) + path(`M${x} ${base}V${top}`, 'none', stroke(PN.wood, 4)) + softGlow(x, top - 6, 18, PN.glow, 1.4) + circle(x, top - 6, 7, PN.lamp, stroke(PN.lemonDeep, 2.4));
}

/* ------------------------------------------------------------------ level */

const PINK = PN.brights[0];
const BLUE = PN.brights[2];

export const level11: Level = {
  id: 'pp-11',
  title: 'Southern Lights Party',
  findCount: 6,
  bigCount: 11,
  differences: [
    {
      id: 'star',
      kind: 'add',
      theme: 'nature',
      hit: { type: 'rect', x: 330, y: 34, w: 146, h: 78 },
      label: 'Shooting star or no star?',
      say: 'Whoosh! A shooting star… make a wish!',
    },
    {
      id: 'mugs',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 444, y: 470, w: 168, h: 60 },
      label: '3 mugs and 4 mugs',
      say: 'Three mugs of cocoa… and four!',
      count: { a: mugPts(3), b: mugPts(4) },
    },
    {
      id: 'hat',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'rect', x: 290, y: 398, w: 96, h: 76 },
      label: 'Pink or blue bobble hat?',
      say: "Flip's party hat is pink… and blue!",
    },
    {
      id: 'spout',
      kind: 'size',
      theme: 'size',
      hit: { type: 'rect', x: 618, y: 174, w: 122, h: 118 },
      label: 'Big spout or small spout?',
      say: 'Breeze blows a little spout… and a big splashy one!',
    },
    {
      id: 'dancers',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 404, y: 312, w: 224, h: 112 },
      label: '5 dancers and 6 dancers',
      say: 'Five dancing penguins… and six!',
      count: { a: dancerPts(5), b: dancerPts(6) },
    },
    {
      id: 'squish',
      kind: 'remove',
      theme: 'memory',
      hit: { type: 'circle', cx: 74, cy: 497, r: 34 },
      label: 'Party hat or no hat?',
      say: 'Squish wears a party hat… and now he does not!',
    },
    // big-kid extras
    {
      id: 'balloon',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'circle', cx: BALLOON[0], cy: BALLOON[1], r: 40 },
      label: 'White or lilac balloon?',
      say: 'The weather balloon is white… and lilac!',
    },
    {
      id: 'moon',
      kind: 'shape',
      theme: 'shapes',
      hit: { type: 'circle', cx: MOON[0], cy: MOON[1], r: 40 },
      label: 'Crescent or full moon?',
      say: 'A crescent moon… and a round full moon!',
    },
    {
      id: 'puddle',
      kind: 'position',
      theme: 'position',
      hit: { type: 'rect', x: 172, y: 436, w: 98, h: 144 },
      label: 'Standing or hopping?',
      say: 'Puddle stands still… and hops up high!',
    },
    {
      id: 'bunting',
      kind: 'pattern',
      theme: 'patterns',
      hit: { type: 'rect', x: 366, y: 232, w: 124, h: 58 },
      label: 'Bunting pattern mix-up',
      say: 'Pink, blue, pink, blue… oops, the pattern is mixed up!',
    },
    {
      id: 'telescope',
      kind: 'direction',
      theme: 'left-right',
      hit: { type: 'rect', x: 698, y: 388, w: 80, h: 98 },
      label: 'Telescope left or right?',
      say: 'The telescope looks this way… and that way!',
    },
  ],
  draw(c) {
    let s = defs(polarDefs());

    /* ---------------- the night sky and the southern lights */
    s += polarSky(HZ, { time: 'night', stars: 46, seed: 7 });
    s += aurora({ top: 10, height: 200, colors: ['violet', 'green', 'pink'], seed: 5, streaks: false });
    s += aurora({ top: 64, height: 130, colors: ['green'], seed: 11 });
    s += moon(MOON[0], MOON[1], MOON[2], { phase: c.pick('moon', 'crescent', 'full') });
    if (c.on('star')) s += shootingStar(352, 92);
    s += farRange(HZ, { time: 'night', seed: 9, height: 56 });
    s += bay(HZ, { time: 'night', wavelets: 7, seed: 5 });
    s += farBergs(HZ, { time: 'night', seed: 6, count: 3 });
    // the southern lights shimmer on the water
    s += path('M300 266H420M470 274H560M340 288H430M520 296H600', 'none', { ...stroke('#8DF2C9', 4), opacity: 0.35 }) + path('M380 280H460M560 266H640M260 300H330', 'none', { ...stroke('#FF9FD0', 3.4), opacity: 0.3 });

    /* ---------------- Breeze spouts for joy in the bay */
    s += ellipse(BREEZE[0] - 30, BREEZE[1] + 4, 150, 16, '#7F9AD0', { opacity: 0.35 });
    s += breeze(BREEZE[0], BREEZE[1], { s: BREEZE[2], pose: 'swim', mood: 'joy', freckles: 3, flip: true, color: '#A2B3EA' });
    s += spout(BLOW[0], BLOW[1] + 2, c.pick('spout', 0.5, 0.86), { color: '#F4F7FF' });

    /* ---------------- the snowy point and the glowing station */
    s += ground();
    s += weatherBalloon(BALLOON[0], BALLOON[1], BALLOON[2], { color: c.pick('balloon', '#FFFFFF', PN.lilac), string: 70, box: PN.hut });
    s += antennaMast(30, 352, 214, { lit: true, stripes: 4 });
    s += softGlow(HUT[0], HUT[1] - 60, 150, PN.glow, 0.7);
    s += researchHut(HUT[0], HUT[1], HUT[2], { lit: true, portholes: 3, chimney: 2, sign: 'star', lamp: 'on', icicles: 5, dish: true });
    s += greenhouse(318, 352, 0.46, { glow: true, plants: [PN.brights[0], PN.brights[1], PN.brights[3]] });
    s += beacon(372, 386, 0.5, { lit: true, color: PN.brights[3] });
    s += footprints(150, 392, 300, 450, 7, { color: '#AEB9E6' });
    s += sledge(66, 424, 0.56, { load: 3, loadColors: [PN.hut, PN.lemon, PN.mint] });

    /* ---------------- bunting from the hut's antenna to the lantern pole */
    s += bunPole(POLE[0], POLE[1], POLE_TOP);
    const cols = Array.from({ length: FLAGS }, (_, i) => (i % 2 ? BLUE : PINK));
    if (c.on('bunting')) for (const i of [5, 6, 7, 8]) cols[i] = cols[i] === PINK ? BLUE : PINK;
    s += bunting(TIE[0], TIE[1], POLE[0], POLE_TOP + 4, SAG, cols, 24);

    /* ---------------- the colony dances on the ice rink */
    s += rink();
    const dancers = DANCERS.slice(0, c.pick('dancers', 5, 6));
    dancers.forEach(([x, y, k, chick, fl], i) => (s += dancer(x, y, k, chick, fl, i)));
    s += note(414, 326, 0.9, PN.lemon) + note(452, 300, 0.8, PN.pink, true) + note(520, 312, 0.7, PN.mint);

    /* ---------------- the party in front */
    s += cocoaTable(c.pick('mugs', 3, 4));
    s += telescope(SCOPE[0], SCOPE[1], 0.7, { color: PN.lilac, angle: 50, flip: c.on('telescope') });
    s += pemberton(PEMB[0], PEMB[1], { s: PEMB[2], pose: 'hold', mood: 'joy', clipboard: false, holding: mug(0, -80, 1.5, PN.blue, { marsh: 2 }), bowTie: PINK, look: 0.6 });
    s += squish(SQUISH[0], SQUISH[1], { s: SQUISH[2], pose: 'hold', mood: 'joy', holding: mug(-34, -30, 1.15, PN.lemon), hat: c.on('squish') ? false : PN.brights[1], hatStripe: '#FFFFFF', scarf: PN.brights[4], scarfStripe: '#FFFFFF' });
    s += puddle(PUD[0], PUD[1], { s: PUD[2], pose: c.pick('puddle', 'stand', 'hop'), mood: 'joy', earmuffs: PN.mint, bow: PINK, mittens: PINK });
    s += flip(FLIP[0], FLIP[1], { s: FLIP[2], pose: 'cheer', mood: 'joy', goggles: false, hat: c.pick('hat', PN.pink, PN.blue), hatStripe: '#FFFFFF', scarf: PN.brights[4], scarfStripe: '#FFFFFF' });

    s += snowDrift(774, 380, 56, 14, { time: 'night' }) + beacon(778, 380, 0.46, { lit: true, color: PN.brights[0] });
    s += sparkle(300, 380, 6, '#FFF3C8') + sparkle(440, 470, 5) + sparkle(30, 520, 6) + sparkle(780, 560, 6) + sparkle(250, 290, 5);
    s += sparkle(250, 30, 6, '#FFF8DC') + sparkle(560, 50, 7, '#FFF8DC') + sparkle(620, 130, 5, '#FFF8DC') + sparkle(190, 170, 5, '#FFF8DC') + sparkle(778, 150, 6, '#FFF8DC');
    return s;
  },
  sticker: {
    id: 'st-pp-11',
    name: 'Cocoa Party Puddle',
    draw: () =>
      defs(polarDefs()) +
      circle(100, 100, 86, url('ppSkyNight')) +
      path('M30 70C60 40 100 66 130 48S168 50 172 60L176 110C140 96 100 118 60 100S30 104 24 112Z', url('ppAuroraGreen')) +
      path('M40 92C80 74 120 96 160 80L164 120C120 132 80 112 36 126Z', url('ppAuroraPink')) +
      path('M52 62V88M76 56V84M124 58V84M148 54V80', 'none', { ...stroke('#C8FFE8', 3), opacity: 0.3 }) +
      sparkle(40, 50, 6, '#FFF8DC') +
      sparkle(160, 44, 7, '#FFF8DC') +
      sparkle(150, 96, 4, '#FFF8DC') +
      path('M22 150Q100 128 178 150A86 86 0 0 1 22 150Z', url('ppSnowNight')) +
      puddle(96, 176, { s: 1.12, pose: 'cheer', mood: 'joy', earmuffs: PN.mint, bow: PINK, mittens: PINK }) +
      mug(152, 154, 1.1, PN.hut, { marsh: 2 }) +
      sparkle(178, 120, 6),
  },
};

