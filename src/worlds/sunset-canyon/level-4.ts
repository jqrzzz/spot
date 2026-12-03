/**
 * Level 4 — Geyser & Hot Springs Day.
 * A sunny morning in the geyser basin. The big geyser roars up out of its pale mineral mound,
 * rainbow-ringed hot springs steam all around, and a wooden boardwalk carries the friends across
 * the warm ground. Hoot scribbles in her field notebook, Bramble leaps for joy as the geyser
 * erupts, Juno points at the spray and Sage waves from the end of the walk, while a little bison
 * herd grazes on the meadow far beyond.
 */
import type { Level, Point } from '../../core/types.ts';
import { circle, darken, defs, ellipse, g, lighten, mix, n, path, rainbow, rect, shine, sparkle, stroke } from '../../art/kit.ts';
import { bisonHerd, bisonHerdPoints, bramble, hoot, juno, sage } from './characters.ts';
import {
  S,
  SPRING_RINGS,
  blossom,
  canyonDefs,
  desertFlower,
  desertGround,
  dshadow,
  farMesas,
  geyser,
  grassTuft,
  hotSpring,
  mesa,
  pebbles,
  pineRow,
  place,
  sandHill,
  sky,
  steam,
  streakCloud,
  sun,
  trailSign,
} from './props.ts';

/* ------------------------------------------------------------------ layout */

/** Boardwalk: back edge, front edge, bottom of the front beam; characters stand on FEET. */
const BW_TOP = 436;
const BW_FRONT = 482;
const BW_BEAM = 494;
const FEET = 468;
const PLANK_X0 = -8;
const PLANK_W = 30;
const PLANK_PITCH = 33;
const PLANKS = 26;
/** The plank that goes missing in the changed picture (x ≈ 487). */
const GAP_I = 15;
const RAIL_XS = [60, 220, 380, 540, 700];

/** The big geyser (x, base, scale) and the rainbow in its spray (centre, ground line, outer radius). */
const GEYSER: [number, number, number] = [440, 350, 1.1];
const BOW: [number, number, number] = [440, 250, 100];

/** Cast. */
const HOOT: [number, number, number] = [92, FEET, 1.05];
const BRAMBLE: [number, number, number] = [245, FEET - 46, 0.95];
const JUNO: [number, number, number] = [578, FEET, 0.92];
const SAGE: [number, number, number] = [722, FEET, 0.82];

/** The big rainbow pool in front of the boardwalk. */
const POOL: [number, number, number, number] = [430, 552, 150, 36];
const POOL_GREEN = ['#F7A07E', '#FFC77E', '#FFEB92', '#B6EBC4', '#9BE6B0', '#52C489'];

/** The far bison herd on the meadow (lead bison on the right). */
const HERD = { x: 758, y: 294, s: 0.56, spacing: 98 };

/* ------------------------------------------------------------------ local helpers */

/** A little cluster of mist puffs (white over a soft lilac shade). */
function mist(x: number, y: number, r: number, opacity = 0.9): string {
  const puffs: Array<[number, number, number]> = [
    [-r * 0.9, r * 0.2, r * 0.7],
    [0, -r * 0.25, r],
    [r * 0.95, r * 0.15, r * 0.75],
  ];
  return g(puffs.map(([dx, dy, rr]) => circle(x + dx, y + dy + 3, rr, '#E2D6EE')).join('') + puffs.map(([dx, dy, rr]) => circle(x + dx, y + dy, rr, '#FFFFFF')).join(''), { opacity });
}

/** Pale sinter terraces of the geyser basin: soft scalloped ledges stepping down the slope. */
function basin(): string {
  const crust = '#FFF3E4';
  const line = '#EBC9B0';
  let s = path('M150 600C120 500 170 380 300 336C380 310 540 312 640 336C760 366 830 450 810 600Z', crust, stroke(line, 4));
  // scalloped terrace steps
  const ledges: Array<[number, number, number]> = [
    [270, 380, 7],
    [250, 414, 9],
  ];
  for (const [x0, y, k] of ledges) {
    let d = `M${x0} ${y}`;
    const step = (810 - x0 - 120) / k;
    for (let i = 0; i < k; i++) d += `q${n(step / 2)} ${i % 2 ? 9 : 12} ${n(step)} 0`;
    s += path(d, 'none', { ...stroke(line, 3), opacity: 0.7 });
  }
  return s;
}

/** Warm orange-and-yellow runoff streams fanning out from the springs (bacterial mats). */
function runoff(d: string, w = 14): string {
  return path(d, 'none', { ...stroke('#FFC48A', w), opacity: 0.75 }) + path(d, 'none', { ...stroke('#FFE29A', w * 0.45), opacity: 0.9 });
}

/** A bubbling lilac mud pot (x, y centre). */
function mudPot(x: number, y: number, rx: number, ry: number): string {
  const mud = '#D6C6E4';
  const ml = darken(mud, 0.36);
  let s = ellipse(x, y, rx + 10, ry + 6, '#FFF0DE', stroke('#E2BFA6', 3));
  s += ellipse(x, y, rx, ry, mud, stroke(ml, 3));
  s += ellipse(x - rx * 0.3, y - ry * 0.35, rx * 0.25, ry * 0.2, '#FFFFFF', { opacity: 0.45 });
  for (const [bx, by, br] of [
    [x - rx * 0.4, y + 2, 7],
    [x + rx * 0.25, y - 3, 9],
    [x + rx * 0.6, y + 4, 5],
  ] as const)
    s += circle(bx, by - br * 0.4, br, lighten(mud, 0.25), stroke(ml, 2.2)) + circle(bx - br * 0.35, by - br * 0.75, br * 0.25, '#FFFFFF', { opacity: 0.8 });
  s += path(`M${n(x + rx * 0.25 - 16)} ${n(y - 22)}q4 -6 8 0M${n(x + rx * 0.25 + 6)} ${n(y - 26)}q4 -6 8 0`, 'none', { ...stroke(ml, 2.2), opacity: 0.55 });
  return s;
}

/** Small steaming vent in the crust. */
function vent(x: number, y: number): string {
  return ellipse(x, y, 16, 6, '#F2DCC8', stroke('#D9B49A', 2.6)) + ellipse(x, y - 1, 7, 2.6, '#C9A08A') + steam(x, y - 10, 0.55, 2, 0.75);
}

/** Back railing of the boardwalk (posts and two rails). */
function railing(): string {
  const L = S.woodLine;
  let s = '';
  for (const yy of [404, 421]) s += path(`M-10 ${yy}H810`, 'none', stroke(L, 9)) + path(`M-10 ${yy}H810`, 'none', stroke(yy === 404 ? lighten(S.wood, 0.12) : S.wood, 4.5));
  for (const px of RAIL_XS) s += rect(px - 6, 396, 12, BW_TOP - 392, 4, S.wood, stroke(L, 3)) + ellipse(px, 396, 6, 2.6, '#F2C9A0', stroke(L, 1.8));
  return s;
}

/** Plank boardwalk; with `gap` one plank is missing and steam curls up through the hole. */
function boardwalk(gap: boolean): string {
  const L = S.woodLine;
  // planks fan out a little towards the front so the walk reads as a floor
  const fx = (x: number): number => 400 + (x - 400) * 1.07;
  const H = BW_FRONT - BW_TOP;
  let s = rect(-10, BW_TOP - 2, 820, H + 4, 0, '#B88B74');
  for (let i = 0; i < PLANKS; i++) {
    const x = PLANK_X0 + i * PLANK_PITCH;
    const x1 = x + PLANK_W;
    if (gap && i === GAP_I) {
      s += path(`M${n(x + 2)} ${BW_TOP + 4}L${n(x1 - 2)} ${BW_TOP + 4}L${n(fx(x1) - 2)} ${BW_FRONT}L${n(fx(x) + 2)} ${BW_FRONT}Z`, '#9C7464');
      s += path(`M${x + 10} ${BW_FRONT - 6}q-6 -10 2 -18q8 -8 0 -18`, 'none', { ...stroke('#FFFFFF', 4), opacity: 0.85 });
      s += path(`M${x + 22} ${BW_FRONT - 3}q6 -10 -1 -18q-6 -8 1 -16`, 'none', { ...stroke('#FFFFFF', 3.4), opacity: 0.75 });
      continue;
    }
    const c = [S.wood, lighten(S.wood, 0.12), mix(S.wood, '#F2C9A0', 0.45)][i % 3];
    s += path(`M${n(x)} ${BW_TOP}L${n(x1)} ${BW_TOP}L${n(fx(x1))} ${BW_FRONT}L${n(fx(x))} ${BW_FRONT}Z`, c, stroke(L, 2.4));
    s += path(`M${n(x + 6)} ${BW_TOP + 6}L${n(fx(x) + 6.5)} ${BW_FRONT - 7}`, 'none', { ...stroke('#FFFFFF', 2.6), opacity: 0.45 });
    s += path(`M${n(x + 17 + (i % 3))} ${BW_TOP + 12 + (i % 3) * 4}q3 8 ${n((fx(x) - x) * 0.4)} ${14 + (i % 2) * 6}`, 'none', { ...stroke(L, 1.6), opacity: 0.35 });
    s += circle(x + 15, BW_TOP + 5, 1.6, L, { opacity: 0.6 }) + circle(fx(x + 15), BW_FRONT - 5, 1.7, L, { opacity: 0.6 });
  }
  // front beam and stubby stilts
  for (let x = 40; x < 800; x += 124) s += rect(x - 7, BW_BEAM - 4, 14, 22, 4, S.woodDeep, stroke(L, 3));
  s += rect(-10, BW_FRONT, 820, BW_BEAM - BW_FRONT, 3, S.woodDeep, stroke(L, 3));
  s += path(`M-10 ${BW_FRONT + 4}H810`, 'none', { ...stroke('#FFFFFF', 2.4), opacity: 0.35 });
  return s;
}

/** Hoot's field notebook and pencil (Hoot-local coordinates, held at chest height). */
function notebook(): string {
  const c = '#9CC9FF';
  const ln = darken(c, 0.38);
  let book = rect(-18, -22, 36, 42, 5, c, stroke(ln, 2.8)) + rect(-14, -18, 28, 34, 2, '#FFFDF5', stroke(ln, 1.8));
  book += path('M-10 -10H10M-10 -3H10M-10 4H6', 'none', { ...stroke('#C9BCDD', 1.8) });
  book += path('M-9 11l4 -6l3 4l3 -7l4 9', 'none', stroke('#E86F7E', 1.8));
  for (const sx of [-10, -2, 6, 14]) book += circle(sx - 2, -22, 2.4, 'none', stroke('#8C7FB8', 1.8));
  let a = g(book, { transform: 'translate(-2 -64) rotate(-8)' });
  // pencil
  a += path('M8 -54L22 -80', 'none', stroke('#B9825C', 7)) + path('M8 -54L22 -80', 'none', stroke('#FFD45C', 4.4)) + path('M8 -54l-2 6l5 -3z', '#5A4570') + circle(22.5, -81, 3, '#FF9FB4', stroke('#C76A86', 1.4));
  return a;
}

/** Little "boing" lines under a jumping character's feet. */
function jumpLines(x: number, y: number): string {
  const d = `M${x - 24} ${y + 6}q-5 9 -2 18M${x} ${y + 10}v16M${x + 24} ${y + 6}q5 9 2 18`;
  return path(d, 'none', stroke('#B5635C', 6)) + path(d, 'none', stroke('#FFFFFF', 3));
}

/** A little mountain bluebird perched on (x, y), facing left. */
function bluebird(x: number, y: number, s: number): string {
  const c = '#8EC5FF';
  const ln = darken(c, 0.42);
  let a = path('M14 -10L28 -4L16 -2Z', darken(c, 0.12), stroke(ln, 2.4));
  a += path('M-12 -14C-12 -26 0 -30 8 -26C18 -22 20 -10 14 -4C8 2 -6 2 -10 -4Z', c, stroke(ln, 2.8));
  a += path('M-10 -8C-6 -2 4 -2 8 -6C4 -12 -4 -14 -10 -8Z', '#FFC9A8');
  a += path('M0 -18C6 -20 14 -16 14 -8', 'none', { ...stroke(darken(c, 0.15), 3), opacity: 0.7 });
  a += path('M-16 -20L-22 -17L-16 -15Z', '#FFC35C', stroke(darken('#FFC35C', 0.35), 1.6));
  a += circle(-9, -20, 2.2, '#3D2C52') + circle(-8.3, -20.8, 0.8, '#FFFFFF');
  a += path('M-2 0v4M4 0v4', 'none', stroke('#B9825C', 2));
  a += shine(-4, -24, 3, 1.8, -20, 0.6);
  return place(a, x, y, s);
}

/** Small soaring birds (two-stroke "m" shapes). */
const bird = (x: number, y: number, s: number): string => path(`M${n(x - 10 * s)} ${n(y)}q${n(5 * s)} ${n(-7 * s)} ${n(10 * s)} 0q${n(5 * s)} ${n(-7 * s)} ${n(10 * s)} 0`, 'none', stroke('#8C6F9E', 3 * s));

/* ------------------------------------------------------------------ level */

const herdPts = (count: number): Point[] => bisonHerdPoints(HERD.x, HERD.y, { count, s: HERD.s, spacing: HERD.spacing });

export const level4: Level = {
  id: 'sc-4',
  title: 'Geyser & Hot Springs Day',
  findCount: 4,
  bigCount: 7,
  differences: [
    {
      id: 'rainbow',
      kind: 'add',
      theme: 'weather',
      hit: { type: 'rect', x: 328, y: 138, w: 224, h: 122 },
      label: 'Rainbow or no rainbow?',
      say: 'A rainbow shines in the geyser spray… and now it is gone!',
    },
    {
      id: 'hat',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'rect', x: 182, y: 228, w: 126, h: 72 },
      label: 'Pink hat or blue hat?',
      say: "Bramble's jumping hat is pink… and blue!",
    },
    {
      id: 'pool',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'rect', x: 352, y: 524, w: 156, h: 58 },
      label: 'Blue pool or green pool?',
      say: 'The middle of the hot spring is blue… and green!',
    },
    {
      id: 'hoot-hat',
      kind: 'shape',
      theme: 'shapes',
      hit: { type: 'rect', x: 32, y: 284, w: 120, h: 66 },
      label: 'Ranger hat or sun hat?',
      say: 'Hoot wears a pointy ranger hat… and a floppy sun hat!',
    },
    // big-kid extras
    {
      id: 'bison',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 560, y: 246, w: 222, h: 60 },
      label: '3 bison and 4 bison',
      say: 'Three bison far away… and four!',
      count: { a: herdPts(3), b: herdPts(4) },
    },
    {
      id: 'sage-tail',
      kind: 'direction',
      theme: 'left-right',
      hit: { type: 'rect', x: 656, y: 348, w: 128, h: 128 },
      label: 'Tail curls left or right?',
      say: "Sage's curly tail points one way… and the other way!",
    },
    {
      id: 'plank',
      kind: 'remove',
      theme: 'patterns',
      hit: { type: 'rect', x: 472, y: 428, w: 58, h: 64 },
      label: 'Plank or gap?',
      say: 'Plank, plank, plank… oops, one plank is missing!',
    },
  ],
  draw(c) {
    let s = defs(canyonDefs());

    /* sky */
    s += sky('day');
    s += sun(84, 80, 40, { mood: 'happy' });
    s += streakCloud(250, 58, 190) + streakCloud(660, 96, 170, { opacity: 0.92 }) + streakCloud(584, 38, 110, { opacity: 0.85 });
    s += bird(170, 132, 1) + bird(196, 118, 0.8) + bird(720, 166, 0.9);

    /* far land: mesas, a pine rim and the bison meadow */
    s += farMesas(272, { seed: 7, height: 74 });
    s += pineRow(548, 800, 284, { h: 36, seed: 5 });
    s += mesa(76, 322, 272, 132, { pines: 2, seed: 4 });
    s += desertGround(300, { seed: 14, wave: 8, tufts: 2, pebbles: 3 });
    s += sandHill(684, 312, 320, 34, { fill: '#D4EBBE', line: '#A3D196' });
    s += sandHill(560, 310, 200, 20, { fill: '#DDEFC7', line: '#A3D196' });
    s += bisonHerd(HERD.x, HERD.y, { count: c.pick('bison', 3, 4), s: HERD.s, spacing: HERD.spacing });

    /* the geyser basin */
    s += basin();
    s += runoff('M372 344C330 360 300 372 262 400') + runoff('M512 346C560 362 600 384 640 414', 12) + runoff('M440 352C446 380 432 404 446 432', 10);
    s += hotSpring(170, 390, 62, 15, { steam: 1 });
    s += hotSpring(652, 372, 52, 12, { steam: 1, colors: ['#F7A07E', '#FFC77E', '#FFEB92', '#B6EBC4', '#8FDDEA'] });
    s += vent(300, 376) + vent(560, 392);
    s += hotSpring(486, 400, 34, 9, { steam: 0, colors: ['#FFC77E', '#FFEB92', '#B6EBC4', '#8FDDEA'] });

    /* the rainbow sits behind the spray column; mist hides its feet */
    const [bx, by, br] = BOW;
    if (c.on('rainbow')) s += rainbow(bx, by, br, 7, undefined, 0.9);
    const [gx, gy, gs] = GEYSER;
    s += geyser(gx, gy, gs, { height: 200, drops: 4 });
    s += mist(bx - br + 18, by + 4, 20) + mist(bx + br - 18, by + 6, 20);

    /* the boardwalk */
    s += railing();
    s += boardwalk(c.on('plank'));
    s += bluebird(380, 398, 0.9);

    /* the friends on the boardwalk */
    const [hx, hy, hs] = HOOT;
    s += hoot(hx, hy, { s: hs, pose: 'hold', mood: 'happy', look: 1, holding: notebook(), hat: '#E9C489', hatStyle: c.pick('hoot-hat', 'ranger', 'sun'), hatBand: '#7FB5D9' });
    const [rx, ry, rs] = BRAMBLE;
    s += dshadow(rx, FEET + 2, 42, 7, 0.2) + jumpLines(rx, ry);
    s += bramble(rx, ry, { s: rs, pose: 'cheer', mood: 'joy', look: 1, shadow: false, hat: c.pick('hat', '#FF8FB1', '#7FB8FF'), bandana: '#FFD45C' });
    s += sparkle(rx - 78, ry - 120, 9, '#FFE38A') + sparkle(rx + 80, ry - 128, 8, '#FFE38A') + sparkle(rx + 70, ry - 70, 6, '#FFFFFF');
    const [jx, jy, js] = JUNO;
    s += juno(jx, jy, { s: js, pose: 'point', flip: true, mood: 'joy', look: 1, bandana: S.brights[2] });
    const [sx, sy, ss] = SAGE;
    s += sage(sx, sy, { s: ss, pose: 'wave', mood: 'joy', flip: c.on('sage-tail'), look: c.pick('sage-tail', -0.6, 0.6), pack: '#FF9F7A' });

    /* foreground: the big rainbow pool, runoff, a mud pot, vents and a trail sign */
    s += runoff('M560 572C620 580 660 590 700 610', 16) + runoff('M300 570C250 584 220 596 190 612', 12);
    const [px, py, prx, pry] = POOL;
    s += hotSpring(px, py, prx, pry, { steam: 2, colors: c.pick('pool', SPRING_RINGS, POOL_GREEN) });
    s += mudPot(706, 556, 50, 14);
    s += vent(612, 530) + vent(250, 528);
    s += trailSign(52, 596, 0.5, { boards: [{ symbol: 'drop', dir: 1 }, { symbol: 'mountain', dir: -1 }] });
    s += grassTuft(96, 590, 0.9) + grassTuft(132, 572, 0.7) + grassTuft(784, 520, 0.8);
    s += desertFlower(112, 598, 0.62, { kind: 'daisy', color: '#FFFFFF' }) + desertFlower(778, 600, 0.6, { kind: 'poppy' });
    s += blossom(150, 588, 6, S.flowers[2]);
    s += pebbles(8, 4, { x: 600, y: 584, w: 130, h: 10 });
    s += shine(300, 520, 10, 3, 0, 0.4);
    return s;
  },
  sticker: {
    id: 'st-sc-4',
    name: 'Geyser Jumper Bramble',
    draw: () =>
      defs(canyonDefs()) +
      rainbow(100, 112, 78, 6, undefined, 0.9) +
      geyser(100, 120, 0.62, { height: 120, drops: 2, steam: false }) +
      hotSpring(100, 178, 76, 16, { steam: 0 }) +
      dshadow(100, 186, 34, 6, 0.2) +
      jumpLines(100, 168) +
      bramble(100, 168, { s: 0.72, pose: 'cheer', mood: 'joy', shadow: false, hat: '#FF8FB1', bandana: '#FFD45C' }) +
      sparkle(30, 48, 8, '#FFE38A') +
      sparkle(172, 60, 7, '#FFE38A') +
      sparkle(176, 132, 6, '#FFFFFF'),
  },
};
