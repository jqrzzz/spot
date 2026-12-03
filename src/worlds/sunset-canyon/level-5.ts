/**
 * Level 5 — Hot-Air Balloon Morning.
 * Sunrise over the launch field. The sun peeks up behind the far mesas and the sky fills with
 * patterned balloons: tiny ones drifting high, one rising past Hoot as she flies alongside, and
 * Juno's big striped balloon just lifting off with Juno waving from the basket. Dusty hangs on
 * to the tether rope, Bramble cheers, Sage waits in a basket on the ground, and one more balloon
 * lies flat on the grass, puffing up as the fan blows into it.
 */
import type { Level, Point } from '../../core/types.ts';
import { circle, darken, defs, ellipse, g, lighten, n, path, rect, sparkle, stroke } from '../../art/kit.ts';
import { bramble, butterflies, dusty, hoot, juno, quailFamily, sage } from './characters.ts';
import type { BalloonOpts } from './props.ts';
import {
  S,
  barrelCactus,
  canyonDefs,
  desertFlower,
  desertGround,
  dshadow,
  farMesas,
  flowerPatch,
  grassTuft,
  hotAirBalloon,
  pebbles,
  place,
  rockArch,
  sandHill,
  sky,
  streakCloud,
  sun,
} from './props.ts';

/* ------------------------------------------------------------------ layout */

const FIELD = 340;

/** Juno's big balloon (envelope centre, scale) and its stripe colours. */
const HERO: [number, number, number] = [450, 150, 1.55];
const HERO_COLOR = '#FF9FB4';
/** Gore stripe badge points: the middle of each coloured panel across the envelope. */
const gorePts = (k: number): Point[] => {
  const [x, y, s] = HERO;
  const total = 2 * k + 1;
  const out: Point[] = [];
  for (let i = 1; i < total; i += 2) {
    const u0 = Math.sin(-Math.PI / 2 + (i / total) * Math.PI);
    const u1 = Math.sin(-Math.PI / 2 + ((i + 1) / total) * Math.PI);
    out.push([n(x + ((u0 + u1) / 2) * 60 * s), n(y - 18 * s)]);
  }
  return out;
};

/** The balloon rising past Hoot on the left: envelope centre in each picture. */
const RISE_X = 150;
const RISE_Y: [number, number] = [116, 168];
const RISE_S = 0.62;

/** Tiny far-away balloons (x, y, scale, colour, pattern colour, pattern); the last one only drifts by in the changed picture. */
type Far = [number, number, number, string, string, BalloonOpts['pattern']];
const FAR: Far[] = [
  [650, 74, 0.3, '#FFE38A', '#FF9FB4', 'bands'],
  [714, 128, 0.25, '#B9F0C9', '#FFFFFF', 'gores'],
  [600, 132, 0.24, '#FFB8A0', '#FFFFFF', 'zigzag'],
];
const FAR_EXTRA: Far = [740, 62, 0.34, '#FF9FC8', '#FFFFFF', 'gores'];

/** The balloon waiting on the ground on the right (Sage in its basket). */
const GROUND: [number, number, number] = [700, 432, 0.92];
const groundCy = GROUND[1] - 119 * GROUND[2];

/** The balloon lying on its side while the fan blows into it (envelope centre, scale). */
const LIE: [number, number, number] = [206, 392, 1.0];

/** Cast on the field. */
const BRAMBLE: [number, number, number] = [372, 566, 1.0];
const DUSTY: [number, number, number] = [596, 566, 1.08];
const HOOT: [number, number, number] = [272, 216, 0.62];

/** The windsock pole (x, ground). */
const SOCK: [number, number] = [110, 594];

/* ------------------------------------------------------------------ local helpers */

/** The basket front of hotAirBalloon(), drawn again over a rider so the rider sits inside it. */
function basketFront(x: number, y: number, s: number, color: string = S.wood): string {
  const bl = darken(color, 0.4);
  const a =
    path('M-28 84H28L24 114Q0 119 -24 114Z', color, stroke(bl, 3)) +
    path('M-27 95H27M-25 105H25M-13 84L-12 116M0 84V117M13 84L12 116', 'none', { ...stroke(bl, 1.6), opacity: 0.55 }) +
    rect(-31, 79, 62, 9, 4.5, lighten(color, 0.1), stroke(bl, 3));
  return place(a, x, y, s);
}

/** A balloon with a rider standing in its basket (rider markup in balloon-local coordinates). */
function riderBalloon(x: number, y: number, s: number, o: BalloonOpts, rider: string): string {
  return hotAirBalloon(x, y, s, o) + place(rider, x, y, s) + basketFront(x, y, s, o.basket);
}

/**
 * A balloon tipped on its side on the grass, half puffed up while the fan blows into its mouth:
 * the real hotAirBalloon() turned a quarter turn (crown to the right, basket on its side at the
 * mouth) and squashed a little because it is not full yet.
 */
function lyingBalloon(dots: boolean): string {
  const [cx, cy, sc] = LIE;
  const art = hotAirBalloon(0, 0, 1, { color: '#FFE38A', stripe: '#7FC8FF', pattern: dots ? 'dots' : 'gores', stripes: dots ? 9 : 3, flame: false, sandbags: 0 });
  let a = dshadow(cx - 20 * sc, cy + 50 * sc * 0.78, 110 * sc, 8, 0.2);
  a += g(art, { transform: `translate(${cx} ${cy}) scale(${sc} ${n(sc * 0.78)}) rotate(90)` });
  // fabric folds near the mouth and the crown line pegged to the grass
  a += path(`M${n(cx - 40 * sc)} ${n(cy - 30 * sc)}q10 30 0 60M${n(cx - 20 * sc)} ${n(cy - 40 * sc)}q12 40 0 76`, 'none', { ...stroke(darken('#FFE38A', 0.4), 2.4), opacity: 0.3 });
  a += path(`M${n(cx + 72 * sc)} ${n(cy)}Q${n(cx + 92 * sc)} ${n(cy + 20 * sc)} ${n(cx + 86 * sc)} ${n(cy + 52 * sc)}`, 'none', stroke(S.woodLine, 2.4));
  a += rect(cx + 82 * sc, cy + 46 * sc, 8, 12, 2, S.wood, stroke(S.woodLine, 2));
  return a;
}

/** Inflator fan on (x, base), blowing to the right. */
function fan(x: number, base: number): string {
  const c = '#7FC8FF';
  const ln = darken(c, 0.4);
  let a = dshadow(x, base, 30, 5, 0.2);
  a += rect(x - 26, base - 10, 52, 10, 4, '#C9BCDD', stroke(S.stoneLine, 2.6));
  a += circle(x, base - 34, 27, c, stroke(ln, 3.4)) + circle(x, base - 34, 20, lighten(c, 0.45), stroke(ln, 2));
  let blades = '';
  for (let i = 0; i < 4; i++) {
    const ang = i * 90 + 20;
    blades += g(ellipse(0, -10, 6, 10, '#FFFFFF', stroke(ln, 1.8)), { transform: `translate(${x} ${base - 34}) rotate(${ang})` });
  }
  a += blades + circle(x, base - 34, 4, S.gold, stroke(S.goldDeep, 1.6));
  a += path(`M${x - 16} ${base - 34}H${x + 16}M${x} ${base - 50}V${base - 18}`, 'none', { ...stroke(ln, 1.6), opacity: 0.45 });
  // breeze lines into the balloon mouth
  a += path(`M${x + 32} ${base - 44}q8 -4 16 0t14 0M${x + 34} ${base - 30}q8 -4 16 0t14 0`, 'none', { ...stroke('#FFFFFF', 3.4), opacity: 0.9 });
  return a;
}

/** Striped windsock on a pole at (x, base) streaming to the right (dir 1) or the left (dir -1). */
function windsock(x: number, base: number, dir: 1 | -1): string {
  const top = base - 120;
  let a = dshadow(x, base, 14, 4, 0.2);
  a += rect(x - 4, top - 4, 8, 126, 3, '#EEE6F6', stroke(S.stoneLine, 2.6)) + circle(x, top - 6, 6, S.gold, stroke(S.goldDeep, 2));
  const L = 80;
  const pt = (t: number): [number, number] => [x + dir * (8 + t * L), top + 6 + t * t * 10];
  const hh = (t: number): number => 15 * (1 - 0.45 * t);
  const ln = darken('#FF8F8F', 0.36);
  for (let i = 0; i < 4; i++) {
    const t0 = i / 4;
    const t1 = (i + 1) / 4;
    const [ax, ay] = pt(t0);
    const [bx, by] = pt(t1);
    const col = i % 2 ? '#FFFFFF' : '#FF8F8F';
    a += path(`M${n(ax)} ${n(ay - hh(t0))}L${n(bx)} ${n(by - hh(t1))}L${n(bx)} ${n(by + hh(t1))}L${n(ax)} ${n(ay + hh(t0))}Z`, col, stroke(ln, 2.6));
  }
  const [mx, my] = pt(0);
  a += ellipse(mx, my, 4, hh(0), '#FFD6D6', stroke(ln, 2.6));
  a += path(`M${n(mx + dir * 6)} ${n(my - 9)}L${n(mx + dir * 40)} ${n(my - 6)}`, 'none', { ...stroke('#FFFFFF', 3), opacity: 0.55 });
  return a;
}

/** Little "whoa!" pop lines around a surprised head at (x, y). */
function popLines(x: number, y: number, r: number): string {
  let d = '';
  for (const [ang, len] of [
    [-172, 18],
    [-150, 17],
    [-128, 11],
    [-52, 11],
    [-30, 17],
    [-8, 18],
  ] as const) {
    const a = (ang * Math.PI) / 180;
    d += `M${n(x + Math.cos(a) * r)} ${n(y + Math.sin(a) * r)}l${n(Math.cos(a) * len)} ${n(Math.sin(a) * len)}`;
  }
  return path(d, 'none', stroke('#B5635C', 7)) + path(d, 'none', stroke('#FFE38A', 3.6));
}

/** The tether rope between two points, sagging a little. */
function rope(x0: number, y0: number, x1: number, y1: number, sag = 12): string {
  const d = `M${n(x0)} ${n(y0)}Q${n((x0 + x1) / 2)} ${n((y0 + y1) / 2 + sag)} ${n(x1)} ${n(y1)}`;
  return path(d, 'none', stroke(darken('#E9CFA4', 0.42), 6)) + path(d, 'none', stroke('#E9CFA4', 3));
}

/** Small soaring birds. */
const bird = (x: number, y: number, s: number): string => path(`M${n(x - 10 * s)} ${n(y)}q${n(5 * s)} ${n(-7 * s)} ${n(10 * s)} 0q${n(5 * s)} ${n(-7 * s)} ${n(10 * s)} 0`, 'none', stroke('#9C6F9E', 3 * s));

/* ------------------------------------------------------------------ level */

const farPts = (list: Far[]): Point[] => list.map(([x, y, s]) => [x, n(y - 4 * s)] as Point);

export const level5: Level = {
  id: 'sc-5',
  title: 'Hot-Air Balloon Morning',
  findCount: 5,
  bigCount: 7,
  differences: [
    {
      id: 'stripes',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'ellipse', cx: HERO[0], cy: HERO[1] - 12, rx: 104, ry: 114 },
      label: '3 stripes and 4 stripes',
      say: "Juno's balloon has three yellow stripes… and four!",
      count: { a: gorePts(3), b: gorePts(4) },
    },
    {
      id: 'ground-balloon',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'rect', x: 632, y: 250, w: 136, h: 134 },
      label: 'Mint or purple balloon?',
      say: "Sage's balloon is mint green… and purple!",
    },
    {
      id: 'windsock',
      kind: 'direction',
      theme: 'left-right',
      hit: { type: 'rect', x: 16, y: 457, w: 190, h: 58 },
      label: 'Wind blows left or right?',
      say: 'The windsock points one way… and the other way!',
    },
    {
      id: 'bramble-hat',
      kind: 'shape',
      theme: 'shapes',
      hit: { type: 'rect', x: 306, y: 360, w: 132, h: 72 },
      label: 'Cowboy hat or ranger hat?',
      say: 'Bramble wears a cowboy hat… and a pointy ranger hat!',
    },
    {
      id: 'far-balloons',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 576, y: 30, w: 188, h: 136 },
      label: '3 tiny balloons and 4',
      say: 'Three tiny balloons far away… and four!',
      count: { a: farPts(FAR), b: farPts([...FAR, FAR_EXTRA]) },
    },
    // big-kid extras
    {
      id: 'rising',
      kind: 'position',
      theme: 'position',
      hit: { type: 'rect', x: 96, y: 62, w: 108, h: 192 },
      label: 'Balloon high or low?',
      say: 'The blue balloon floats up high… and down low!',
    },
    {
      id: 'lying',
      kind: 'pattern',
      theme: 'patterns',
      hit: { type: 'rect', x: 136, y: 334, w: 156, h: 112 },
      label: 'Stripes or spots?',
      say: 'The puffy balloon on the grass has stripes… and spots!',
    },
    {
      id: 'dusty-face',
      kind: 'expression',
      theme: 'emotions',
      hit: { type: 'rect', x: 526, y: 394, w: 140, h: 104 },
      label: 'Laughing or surprised?',
      say: 'Dusty is laughing… and whoa, Dusty is surprised!',
    },
  ],
  draw(c) {
    let s = defs(canyonDefs());

    /* sunrise sky */
    s += sky('sunset', { glow: [118, 290, 250] });
    s += sun(118, 290, 54, { setting: true, mood: 'happy' });
    s += streakCloud(300, 214, 200, { color: '#FFE0EC' }) + streakCloud(600, 236, 170, { color: '#FFEBDC', opacity: 0.9 }) + streakCloud(250, 40, 130, { color: '#FFF1F4', opacity: 0.85 });
    s += bird(520, 300, 0.8) + bird(546, 290, 0.6) + bird(40, 220, 0.7);

    /* tiny far balloons drifting high */
    for (const [x, y, sc, col, st, pat] of c.on('far-balloons') ? [...FAR, FAR_EXTRA] : FAR) s += hotAirBalloon(x, y, sc, { color: col, stripe: st, pattern: pat, stripes: pat === 'gores' ? 3 : 2, flame: false });

    /* far land and the launch field */
    s += farMesas(FIELD, { time: 'sunset', seed: 3, height: 66 });
    s += desertGround(FIELD, { time: 'sunset', seed: 8, wave: 8, tufts: 0, pebbles: 2 });
    s += sandHill(560, 372, 420, 26, { fill: '#E7EFC4', line: '#B7D39A' });
    s += sandHill(160, 384, 380, 22, { fill: '#E7EFC4', line: '#B7D39A' });
    s += path('M-10 420Q200 404 400 416T810 410V610H-10Z', '#F0EBC4', { opacity: 0.55 });
    s += rockArch(318, 348, 150, 78, { time: 'sunset', seed: 4, bands: 2 });
    s += hotAirBalloon(586, 344, 0.34, { color: '#FFC35C', stripe: '#FFFFFF', pattern: 'dots', stripes: 5, flame: false });
    s += hotAirBalloon(40, 286, 0.22, { color: '#9CC9FF', stripe: '#FFE38A', pattern: 'gores', stripes: 2, flame: false });

    /* the balloon rising on the left, with Hoot flying alongside */
    s += hotAirBalloon(RISE_X, c.pick('rising', RISE_Y[0], RISE_Y[1]), RISE_S, { color: '#9CC9FF', stripe: '#FFFFFF', pattern: 'bands', stripes: 3, sandbags: 2 });
    const [ox, oy, os] = HOOT;
    s += hoot(ox, oy, { s: os, pose: 'fly', mood: 'joy', look: 1, shadow: false, bandana: '#FFC35C' });

    /* the balloon lying on the grass and its fan */
    s += lyingBalloon(c.on('lying'));
    s += fan(46, 444);

    /* Sage waits in the balloon on the ground */
    const [gx, gb, gs] = GROUND;
    s += dshadow(gx, gb, 40, 7, 0.22);
    s += riderBalloon(gx, groundCy, gs, { color: c.pick('ground-balloon', '#9EE0C2', '#C9B3FF'), stripe: '#FFFFFF', pattern: 'zigzag', stripes: 2, sandbags: 4 }, sage(0, 116, { s: 0.52, pose: 'wave', mood: 'joy', shadow: false }));

    /* Juno's balloon lifting off, tethered to Dusty */
    const [hx, hy, hs] = HERO;
    const k = c.pick('stripes', 3, 4);
    s += riderBalloon(hx, hy, hs, { color: HERO_COLOR, stripe: '#FFE38A', pattern: 'gores', stripes: k, flame: false, sandbags: 2 }, juno(0, 114, { s: 0.44, pose: 'cheer', mood: 'joy', shadow: false, bandana: S.brights[2] }));
    const [dx, dy, ds] = DUSTY;
    const paw: [number, number] = [dx - 8 * ds, dy - 50 * ds];
    s += rope(hx + 22 * hs, hy + 114 * hs, paw[0], paw[1], 14);
    s += rope(dx + 30 * ds, dy - 36 * ds, 690, 584, 6) + rect(684, 574, 12, 18, 3, S.wood, stroke(S.woodLine, 2.4));
    s += path('M672 590q14 -10 30 -2q10 8 -6 10q-20 2 -24 -8', 'none', stroke(darken('#E9CFA4', 0.42), 5)) + path('M672 590q14 -10 30 -2q10 8 -6 10q-20 2 -24 -8', 'none', stroke('#E9CFA4', 2.4));

    /* the friends on the field */
    const [bx, by, bs] = BRAMBLE;
    s += bramble(bx, by, { s: bs, pose: 'cheer', mood: 'joy', look: 1, hat: '#FFB45C', hatStyle: c.pick('bramble-hat', 'cowboy', 'ranger'), bandana: '#7FC8FF' });
    const surprised = c.on('dusty-face');
    s += dusty(dx, dy, { s: ds, pose: 'hold', mood: surprised ? 'surprised' : 'joy', look: -0.6, bandana: '#FF8FB1', holding: path('M-34 -64L-8 -50L36 -32', 'none', stroke(darken('#E9CFA4', 0.42), 6)) + path('M-34 -64L-8 -50L36 -32', 'none', stroke('#E9CFA4', 3)) });
    if (surprised) s += popLines(dx, dy - 112 * ds, 44 * ds);

    /* windsock, flowers and critters at the front */
    s += windsock(SOCK[0], SOCK[1], c.on('windsock') ? -1 : 1);
    s += quailFamily(262, 590, { count: 3, s: 0.5 });
    s += butterflies(500, 512, { count: 2, s: 0.34, spread: 0.5, seed: 3 });
    s += barrelCactus(760, 596, 0.62, { blooms: 3, crown: S.flowers[0] });
    s += flowerPatch(21, 6, { x: 440, y: 578, w: 110, h: 16 }, { s: 0.66 });
    s += grassTuft(184, 572, 0.9) + grassTuft(484, 556, 0.8) + grassTuft(728, 540, 0.8) + grassTuft(30, 600, 0.8);
    s += desertFlower(160, 598, 0.7, { kind: 'lupine' }) + desertFlower(36, 560, 0.6, { kind: 'poppy', color: '#FF8FB1' });
    s += pebbles(5, 4, { x: 300, y: 586, w: 100, h: 10 });
    s += sparkle(560, 60, 8, '#FFF6E0') + sparkle(380, 300, 6, '#FFF6E0') + sparkle(48, 110, 7, '#FFF6E0') + sparkle(250, 120, 6, '#FFFFFF');
    return s;
  },
  sticker: {
    id: 'st-sc-5',
    name: 'Sky-High Juno',
    draw: () =>
      defs(canyonDefs()) +
      streakCloud(52, 160, 90, { color: '#FFE0EC' }) +
      streakCloud(156, 176, 80, { color: '#FFEBDC' }) +
      riderBalloon(100, 76, 0.96, { color: HERO_COLOR, stripe: '#FFE38A', pattern: 'gores', stripes: 3, flame: false, sandbags: 2 }, juno(0, 114, { s: 0.44, pose: 'cheer', mood: 'joy', shadow: false, bandana: S.brights[2] })) +
      sparkle(26, 40, 8, '#FFE38A') +
      sparkle(176, 36, 7, '#FFE38A') +
      sparkle(170, 120, 6, '#FFFFFF'),
  },
};
