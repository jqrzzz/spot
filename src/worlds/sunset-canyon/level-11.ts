/**
 * Level 11 — Starry Desert Night Festival.
 * The grand finale of Sunset Canyon: a night festival under a huge starry sky. The Milky Way
 * sweeps over the silhouette mesas, a shooting star zips past, hot-air balloons glow like giant
 * lanterns and a string of party lights swings between two poles. Bramble, Juno, Dusty and Sage
 * dance around the bonfire while Hoot flies overhead with a paper lantern, a quail family does a
 * conga line and the jackrabbits sit up to watch the show.
 * Practises colours, counting (chicks, hares, stripes), shapes, sizes, patterns, position and
 * left & right.
 */
import type { Level, Point } from '../../core/types.ts';
import { P, circle, darken, defs, ellipse, g, lighten, n, path, rect, scatter, shine, sparkle, stroke, url } from '../../art/kit.ts';
import { bramble, dusty, hoot, jackrabbitPoints, jackrabbits, juno, quailFamily, quailPoints, sage } from './characters.ts';
import type { BalloonOpts } from './props.ts';
import {
  S,
  barrelCactus,
  campfire,
  canyonDefs,
  canyonSheet,
  desertFlower,
  desertGround,
  dshadow,
  farMesas,
  grassTuft,
  hotAirBalloon,
  moon,
  nightVeil,
  pebbles,
  pricklyPear,
  saguaro,
  sky,
  softGlow,
  starField,
} from './props.ts';

/* ------------------------------------------------------------------ layout */

const GROUND = 372;

const MOON: [number, number, number] = [300, 76, 30];

/** Special-shape balloon floating high on the left (round or heart) and the shooting star (head, trail length). */
const SKY_BALLOON: [number, number, number] = [110, 118, 0.66];
const SHOOT: [number, number, number] = [606, 96, 160];

/** Hoot flying overhead with a paper lantern. */
const HOOT: [number, number, number] = [494, 196, 0.8];
const HOOT_LANTERN: Point = [HOOT[0], HOOT[1] + 2];

/** The two tethered balloons glowing on the ground (envelope centre, scale). */
const LEFT_BALLOON: [number, number, number] = [116, 298, 0.9];
const RIGHT_BALLOON: [number, number, number] = [690, 298, 0.9];

/** Party lights: poles and the swag of bulbs. */
const POLE_L: Point = [200, 250];
const POLE_R: Point = [600, 250];
const SWAG: Point = [400, 342];
const BULBS = 11;
const BULB_COLS = ['#FF8FB1', '#FFD45C', '#7FC8FF'];

/** The bonfire and the dancers. */
const FIRE: [number, number] = [400, 512];
const BRAMBLE: [number, number, number] = [270, 552, 0.84];
const JUNO: [number, number, number] = [548, 556, 0.84];
const DUSTY: [number, number, number] = [340, 432, 0.66];
const SAGE: [number, number, number] = [480, 452, 0.7];

/** Quail conga line (mama facing right, chicks behind) and the row of jackrabbits watching. */
const QUAIL: [number, number, number] = [206, 580, 1.1];
const HARES: [number, number, number] = [664, 578, 0.62];
const HARE_OPTS = { s: HARES[2], spacing: 70, flip: true, pose: 'sit' as const };

/** Bramble's hands (local, before scaling) for the maracas. */
const HAND_UP_R: Point = [68, -116];
const HAND_UP_L: Point = [-68, -116];
const HAND_DOWN_L: Point = [-44, -44];

/* ------------------------------------------------------------------ local helpers */

/** Point on the party-light swag at t. */
function swagPoint(t: number): Point {
  const u = 1 - t;
  return [u * u * POLE_L[0] + 2 * u * t * SWAG[0] + t * t * POLE_R[0], u * u * POLE_L[1] + 2 * u * t * SWAG[1] + t * t * POLE_R[1]];
}

/** A hot-air balloon glowing like a lantern: warm halo, burner glow and a bright inner glow. */
function glowBalloon(x: number, y: number, s: number, o: BalloonOpts): string {
  return (
    softGlow(x, y - 2 * s, 104 * s, '#FFE6A8', 0.9) +
    hotAirBalloon(x, y, s, o) +
    ellipse(x, y + 10 * s, 50 * s, 54 * s, url('sn11Inner')) +
    softGlow(x, y + 66 * s, 16 * s, '#FFE07A', 1.3)
  );
}

/** Tether ropes from a basket to two pegs on the ground. */
function tethers(x: number, y: number, s: number): string {
  const by = y + 100 * s;
  const gy = y + 118 * s;
  let a = '';
  for (const side of [-1, 1]) {
    const px = x + side * 70 * s;
    a += path(`M${n(x + side * 24 * s)} ${n(by)}Q${n(x + side * 50 * s)} ${n(by + 4)} ${n(px)} ${n(gy)}`, 'none', stroke('#E9CFA4', 2));
    a += rect(px - 3, gy - 8, 6, 12, 2, S.wood, stroke(S.woodLine, 2));
  }
  return a;
}

/** Wooden light pole from the ground up to `top`, with a little cap ball. */
function pole(x: number, base: number, top: number): string {
  return (
    dshadow(x, base, 12, 3, 0.2) +
    rect(x - 5, top - 4, 10, base - top + 6, 4, S.wood, stroke(S.woodLine, 3)) +
    circle(x, top - 8, 6, '#FFD66B', stroke(S.goldDeep, 2)) +
    path(`M${n(x - 1.5)} ${n(top + 8)}V${n(base - 8)}`, 'none', { ...stroke('#FFFFFF', 2), opacity: 0.4 })
  );
}

/** A glowing party bulb hanging from (x, y). */
function bulb(x: number, y: number, color: string): string {
  const ln = darken(color, 0.34);
  return (
    softGlow(x, y + 17, 26, lighten(color, 0.3), 1.5) +
    rect(x - 5.5, y - 3, 11, 8, 2.5, '#8C7FB8', stroke(darken('#8C7FB8', 0.3), 1.6)) +
    path(`M${n(x)} ${n(y + 4)}C${n(x - 16)} ${n(y + 10)} ${n(x - 13)} ${n(y + 34)} ${n(x)} ${n(y + 35)}C${n(x + 13)} ${n(y + 34)} ${n(x + 16)} ${n(y + 10)} ${n(x)} ${n(y + 4)}Z`, color, stroke(ln, 2.4)) +
    ellipse(x - 4, y + 17, 3, 6.5, '#FFFFFF', { opacity: 0.75 })
  );
}

/** The swag of party lights; `swap` swaps two neighbouring bulbs (breaking the colour pattern). */
function partyLights(swap: boolean): string {
  let s = path(`M${POLE_L[0]} ${POLE_L[1]}Q${SWAG[0]} ${SWAG[1]} ${POLE_R[0]} ${POLE_R[1]}`, 'none', stroke('#5A4A7A', 2.6));
  const cols = Array.from({ length: BULBS }, (_, i) => BULB_COLS[i % BULB_COLS.length]);
  if (swap) [cols[5], cols[6]] = [cols[6], cols[5]];
  cols.forEach((col, i) => {
    const [x, y] = swagPoint((i + 0.5) / BULBS);
    s += bulb(x, y, col);
  });
  return s;
}

/** Round paper lantern (body centred on (x, y)) hanging on a cord from (x, y - r - 10). */
function paperLantern(x: number, y: number, r: number, color: string): string {
  const ln = darken(color, 0.34);
  return (
    softGlow(x, y, r * 2.4, lighten(color, 0.45), 1.2) +
    path(`M${n(x)} ${n(y - r - 10)}V${n(y - r)}`, 'none', stroke(P.inkSoft, 1.8)) +
    ellipse(x, y, r * 1.08, r, color, stroke(ln, 2.6)) +
    ellipse(x, y + 1, r * 0.62, r * 0.66, '#FFF7D6', { opacity: 0.6 }) +
    path(`M${n(x - r * 0.55)} ${n(y - r * 0.84)}Q${n(x - r * 0.9)} ${n(y)} ${n(x - r * 0.55)} ${n(y + r * 0.84)}M${n(x)} ${n(y - r)}V${n(y + r)}M${n(x + r * 0.55)} ${n(y - r * 0.84)}Q${n(x + r * 0.9)} ${n(y)} ${n(x + r * 0.55)} ${n(y + r * 0.84)}`, 'none', { ...stroke(ln, 1.5), opacity: 0.45 }) +
    rect(x - r * 0.52, y - r - 3, r * 1.04, 5, 2, '#C9925E', stroke(S.woodLine, 1.6)) +
    rect(x - r * 0.52, y + r - 2, r * 1.04, 5, 2, '#C9925E', stroke(S.woodLine, 1.6)) +
    path(`M${n(x)} ${n(y + r + 3)}v7`, 'none', stroke(ln, 2.4)) +
    shine(x - r * 0.45, y - r * 0.4, r * 0.18, r * 0.3, 20, 0.6)
  );
}

/** The Milky Way: a soft glowing band of light with a dusting of tiny stars along it. */
function milkyWay(): string {
  const d = 'M-40 286C140 220 300 150 470 110S700 30 840 -20';
  let s = path(d, 'none', { ...stroke('#E9DDFF', 160), opacity: 0.1 });
  s += path(d, 'none', { ...stroke('#F4ECFF', 96), opacity: 0.12 });
  s += path(d, 'none', { ...stroke('#FFFFFF', 44), opacity: 0.14 });
  const pts = scatter(41, 46, { x: 0, y: 0, w: 800, h: 300 }, 10).filter(([x, y]) => {
    const yc = 286 - (x + 40) * 0.36;
    return Math.abs(y - yc) < 46;
  });
  s += pts.map(([x, y], i) => circle(x, y, i % 3 ? 1.2 : 1.8, '#FFFFFF', { opacity: i % 2 ? 0.55 : 0.8 })).join('');
  return s;
}

const ROUND_ENV = 'M0 -72C44 -72 66 -40 64 -6C62 22 40 42 18 58L-18 58C-40 42 -62 22 -64 -6C-66 -40 -44 -72 0 -72Z';
const HEART_ENV = 'M0 60C-22 42 -74 12 -74 -28C-74 -60 -46 -78 -24 -74C-10 -72 -3 -64 0 -54C3 -64 10 -72 24 -74C46 -78 74 -60 74 -28C74 12 22 42 0 60Z';

/**
 * A special-shape festival balloon centred on its envelope at (x, y): a round envelope or a giant
 * heart, with a band of dots and a ribbon stripe. Same size as `hotAirBalloon` at the same scale.
 */
function shapeBalloon(x: number, y: number, s: number, heartShape: boolean, c: string, id: string): string {
  const ln = darken(c, 0.36);
  const wl = darken(S.wood, 0.4);
  const env = heartShape ? HEART_ENV : ROUND_ENV;
  let a = path(heartShape ? 'M-10 60L-24 86M10 60L24 86M-3 60L-8 86M3 60L8 86' : 'M-18 58L-24 86M18 58L24 86M-6 58L-8 86M6 58L8 86', 'none', stroke(S.woodLine, 2.2));
  a += path('M0 76C-6 70 -5 62 0 56C5 62 6 70 0 76Z', S.fire, stroke(darken(S.fire, 0.3), 1.6)) + circle(0, 70, 2.4, S.fireCore);
  a += path('M-28 84H28L24 114Q0 119 -24 114Z', S.wood, stroke(wl, 3));
  a += path('M-27 95H27M-25 105H25M-13 84L-12 116M0 84V117M13 84L12 116', 'none', { ...stroke(wl, 1.6), opacity: 0.55 });
  a += rect(-31, 79, 62, 9, 4.5, lighten(S.wood, 0.1), stroke(wl, 3));
  a += path(env, c);
  let marks = '';
  for (const [mx, my] of [
    [-48, -18],
    [-24, -12],
    [0, -10],
    [24, -12],
    [48, -18],
  ] as const)
    marks += circle(mx, my, 8, '#FFE38A', stroke(darken('#FFE38A', 0.25), 2));
  marks += path('M-90 18Q0 30 90 18', 'none', stroke('#FFB8D6', 9));
  a += `<clipPath id="${id}"><path d="${env}"/></clipPath>` + g(marks, { 'clip-path': url(id) });
  a += path(env, 'none', stroke(ln, 4));
  a += heartShape ? rect(-12, 52, 24, 9, 4, darken(c, 0.12), stroke(ln, 3)) : rect(-20, 54, 40, 9, 4, darken(c, 0.12), stroke(ln, 3));
  a += shine(-34, -44, 10, 18, 30, 0.5);
  return softGlow(x, y, 96 * s, '#FFE6A8', 0.8) + g(a, { transform: `translate(${n(x)} ${n(y)}) scale(${n(s)})` });
}

/** The special-shape balloon drifting high above on the left (round or heart). */
function skyBalloon(heartShape: boolean): string {
  const [x, y, s] = SKY_BALLOON;
  return shapeBalloon(x, y, s, heartShape, '#C6B3FF', 'sn11SkyEnv') + ellipse(x, y + 6 * s, 48 * s, 50 * s, url('sn11Inner'));
}

/** A bright shooting star with a long glowing tail, head at (x, y), tail going up and to the right. */
function bigShootingStar(x: number, y: number, len: number): string {
  const ang = (-28 * Math.PI) / 180;
  const tx = x + Math.cos(ang) * len;
  const ty = y + Math.sin(ang) * len;
  const mx = x + Math.cos(ang) * len * 0.55;
  const my = y + Math.sin(ang) * len * 0.55;
  return (
    path(`M${n(x)} ${n(y)}L${n(tx)} ${n(ty)}`, 'none', { ...stroke('#FFF3C4', 16), opacity: 0.25 }) +
    path(`M${n(x)} ${n(y)}L${n(mx)} ${n(my)}`, 'none', { ...stroke('#FFF3C4', 9), opacity: 0.6 }) +
    path(`M${n(x)} ${n(y)}L${n(x + (tx - x) * 0.3)} ${n(y + (ty - y) * 0.3)}`, 'none', { ...stroke('#FFFFFF', 4), opacity: 0.9 }) +
    softGlow(x, y, 26, '#FFF3C4', 1.2) +
    sparkle(x, y, 22, '#FFFFFF', 0.9) +
    circle(x, y, 8, '#FFF6D8', stroke('#F2C96A', 2.4))
  );
}

/** A festival maraca shaken in a hand at (x, y) (scene units), tilted by `rot`. */
function maraca(x: number, y: number, color: string, rot: number): string {
  const ln = darken(color, 0.34);
  const a =
    path('M0 6V24', 'none', stroke(S.woodLine, 7)) +
    path('M0 6V24', 'none', stroke('#F2C9A0', 3.6)) +
    ellipse(0, -8, 13, 16, color, stroke(ln, 2.6)) +
    path('M-10 -6Q0 0 10 -6', 'none', stroke('#FFFFFF', 3)) +
    circle(-5, -14, 2, '#FFFFFF') +
    circle(5, -14, 2, '#FFE38A') +
    shine(-6, -16, 3, 5, 20, 0.6);
  return g(a, { transform: `translate(${n(x)} ${n(y)}) rotate(${rot})` });
}

/** Fireflies: tiny glowing dots. */
function fireflies(seed: number, count: number, box: { x: number; y: number; w: number; h: number }): string {
  return scatter(seed, count, box, 46)
    .map(([x, y]) => softGlow(x, y, 9, '#FFF3A0', 1.2) + circle(x, y, 2.2, '#FFF6B8'))
    .join('');
}

/** A little hand drum for Dusty (held in front of his tummy). */
function handDrum(x: number, y: number): string {
  const c = '#FF9F7A';
  const ln = darken(c, 0.36);
  return (
    rect(x - 16, y - 6, 32, 24, 6, c, stroke(ln, 2.6)) +
    path(`M${x - 14} ${y + 2}L${x - 6} ${y + 14}L${x + 2} ${y + 2}L${x + 10} ${y + 14}`, 'none', stroke('#FFE38A', 2.4)) +
    ellipse(x, y - 6, 16, 5, '#FFF4E0', stroke(ln, 2.4))
  );
}

/* ------------------------------------------------------------------ level */

const quailOpts = (count: number) => ({ count, s: QUAIL[2], spacing: 35 });
const bramblePt = ([lx, ly]: Point): Point => [BRAMBLE[0] + lx * BRAMBLE[2], BRAMBLE[1] + ly * BRAMBLE[2]];

export const level11: Level = {
  id: 'sc-11',
  title: 'Starry Desert Night Festival',
  findCount: 6,
  bigCount: 11,
  differences: [
    {
      id: 'balloon',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'ellipse', cx: LEFT_BALLOON[0], cy: LEFT_BALLOON[1] - 6, rx: 64, ry: 70 },
      label: 'Pink or mint balloon?',
      say: 'The big glowing balloon is pink… and mint green!',
    },
    {
      id: 'shooting',
      kind: 'add',
      theme: 'nature',
      hit: { type: 'rect', x: 580, y: 16, w: 186, h: 106 },
      label: 'Shooting star or none?',
      say: 'Whoosh! A shooting star… make a wish!',
    },
    {
      id: 'fire',
      kind: 'size',
      theme: 'size',
      hit: { type: 'poly', points: [[352, 402], [448, 402], [470, 468], [470, 540], [330, 540], [330, 468]] },
      label: 'Small fire or big fire?',
      say: 'A little campfire… and a great big bonfire!',
    },
    {
      id: 'quail',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 18, y: 520, w: 154, h: 64 },
      label: '3 chicks and 4 chicks',
      say: 'Three chicks in the conga line… and four!',
      count: { a: quailPoints(QUAIL[0], QUAIL[1], quailOpts(3)), b: quailPoints(QUAIL[0], QUAIL[1], quailOpts(4)) },
    },
    {
      id: 'juno',
      kind: 'direction',
      theme: 'left-right',
      hit: { type: 'rect', x: 488, y: 390, w: 120, h: 170 },
      label: 'Juno faces left or right?',
      say: 'Juno dances this way… and that way!',
    },
    {
      id: 'heart',
      kind: 'shape',
      theme: 'shapes',
      hit: { type: 'circle', cx: SKY_BALLOON[0], cy: SKY_BALLOON[1] - 6, r: 56 },
      label: 'Round or heart balloon?',
      say: 'A round balloon… and a balloon shaped like a big heart!',
    },
    // big-kid extras
    {
      id: 'bramble',
      kind: 'position',
      theme: 'position',
      hit: { type: 'rect', x: 186, y: 396, w: 84, h: 140 },
      label: 'One arm up or both arms up?',
      say: 'Bramble waves one arm… and then both arms up high!',
    },
    {
      id: 'hares',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 626, y: 500, w: 146, h: 84 },
      label: '2 hares and 3 hares',
      say: 'Two jackrabbits watching the dance… and three!',
      count: { a: jackrabbitPoints(HARES[0], HARES[1], { ...HARE_OPTS, count: 2 }), b: jackrabbitPoints(HARES[0], HARES[1], { ...HARE_OPTS, count: 3 }) },
    },
    {
      id: 'stripes',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'ellipse', cx: RIGHT_BALLOON[0], cy: RIGHT_BALLOON[1] - 6, rx: 64, ry: 70 },
      label: '3 stripes and 4 stripes',
      say: 'Three yellow stripes… and four!',
      count: {
        a: [-0.5, 0, 0.5].map((u) => [n(RIGHT_BALLOON[0] + u * 64 * RIGHT_BALLOON[2]), RIGHT_BALLOON[1] - 6] as Point),
        b: [-0.6, -0.2, 0.2, 0.6].map((u) => [n(RIGHT_BALLOON[0] + u * 64 * RIGHT_BALLOON[2]), RIGHT_BALLOON[1] - 6] as Point),
      },
    },
    {
      id: 'lights',
      kind: 'pattern',
      theme: 'patterns',
      hit: { type: 'rect', x: 374, y: 282, w: 84, h: 66 },
      label: 'Light pattern mix-up',
      say: 'Pink, yellow, blue, pink, yellow, blue… oops, two lights swapped!',
    },
    {
      id: 'lantern',
      kind: 'remove',
      theme: 'memory',
      hit: { type: 'circle', cx: HOOT_LANTERN[0], cy: HOOT_LANTERN[1] + 30, r: 34 },
      label: 'Lantern or no lantern?',
      say: 'Hoot carries a little lantern… and then she does not!',
    },
  ],
  draw(c) {
    let s = defs(
      canyonDefs(),
      `<radialGradient id="sn11Inner" cx="0.5" cy="0.62" r="0.5"><stop offset="0" stop-color="#FFF6D2" stop-opacity="0.6"/><stop offset="0.55" stop-color="#FFEBB0" stop-opacity="0.25"/><stop offset="1" stop-color="#FFE2A0" stop-opacity="0"/></radialGradient>`,
      `<radialGradient id="sn11Warm" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#FFD9A0" stop-opacity="0.6"/><stop offset="0.55" stop-color="#FFC38A" stop-opacity="0.25"/><stop offset="1" stop-color="#FFB27A" stop-opacity="0"/></radialGradient>`,
    );

    /* ---------------- the huge starry sky */
    s += sky('night', { stars: 0 });
    s += milkyWay();

    /* ---------------- silhouette mesas and the desert floor */
    s += farMesas(GROUND - 22, { time: 'night', seed: 14, height: 120 });
    s += farMesas(GROUND - 6, { color: '#54498F', seed: 3, height: 70, haze: false });
    s += desertGround(GROUND, { time: 'night', seed: 44, wave: 8, tufts: 0, pebbles: 0 });
    s += nightVeil(0.28);
    s += starField(29, 64, { x: 10, y: 8, w: 780, h: 200 });
    s += moon(MOON[0], MOON[1], MOON[2], { full: true, mood: 'calm' });
    if (c.on('shooting')) s += bigShootingStar(SHOOT[0], SHOOT[1], SHOOT[2]);
    s += ellipse(FIRE[0], FIRE[1] - 20, 300, 110, url('sn11Warm'));

    /* ---------------- balloons glowing like lanterns */
    s += glowBalloon(214, 204, 0.22, { color: '#FFC38A', stripe: '#FFFFFF', pattern: 'bands', stripes: 2 });
    s += glowBalloon(706, 150, 0.2, { color: '#A98BFF', stripe: '#FFE38A', pattern: 'zigzag', stripes: 2 });
    s += skyBalloon(c.on('heart'));
    s += tethers(LEFT_BALLOON[0], LEFT_BALLOON[1], LEFT_BALLOON[2]);
    s += glowBalloon(LEFT_BALLOON[0], LEFT_BALLOON[1], LEFT_BALLOON[2], { color: c.pick('balloon', '#FF9FB4', '#8FE3BC'), stripe: '#FFF1C8', pattern: 'bands', stripes: 3, sandbags: 2 });
    s += tethers(RIGHT_BALLOON[0], RIGHT_BALLOON[1], RIGHT_BALLOON[2]);
    s += glowBalloon(RIGHT_BALLOON[0], RIGHT_BALLOON[1], RIGHT_BALLOON[2], { color: '#9CC9FF', stripe: '#FFE38A', pattern: 'gores', stripes: c.pick('stripes', 3, 4), sandbags: 2 });

    /* ---------------- desert plants at the edges */
    s += saguaro(28, 500, 178, { arms: 2, flowers: 3 });
    s += saguaro(784, 486, 150, { arms: 1, flowers: 2, flip: true });
    s += barrelCactus(118, 452, 0.5, { blooms: 3, crown: S.flowers[0] });
    s += pricklyPear(758, 470, 0.46, { pads: 5, flowers: 2, fruit: 1 });

    /* ---------------- party lights */
    s += pole(POLE_L[0], 404, POLE_L[1]) + pole(POLE_R[0], 404, POLE_R[1]);
    s += partyLights(c.on('lights'));

    /* ---------------- Hoot flies over with a paper lantern */
    if (!c.on('lantern')) s += path(`M${HOOT_LANTERN[0] - 6} ${HOOT_LANTERN[1] - 6}L${HOOT_LANTERN[0]} ${HOOT_LANTERN[1] + 12}`, 'none', stroke(P.inkSoft, 1.8)) + paperLantern(HOOT_LANTERN[0], HOOT_LANTERN[1] + 30, 14, '#FF9FB4');
    s += hoot(HOOT[0], HOOT[1], { s: HOOT[2], pose: 'fly', mood: 'joy', shadow: false });

    /* ---------------- dancers at the back of the fire */
    s += dusty(DUSTY[0], DUSTY[1], { s: DUSTY[2], pose: 'hold', mood: 'joy', bandana: S.brights[3], holding: handDrum(0, -46) });
    s += sage(SAGE[0], SAGE[1], { s: SAGE[2], pose: 'cheer', mood: 'joy', hat: '#FFE38A', hatStyle: 'sun' });

    /* ---------------- the bonfire */
    s += campfire(FIRE[0], FIRE[1], c.pick('fire', 0.78, 1.08), { flames: 5, glow: false, sparks: false });

    /* ---------------- dancers at the front */
    s += bramble(BRAMBLE[0], BRAMBLE[1], { s: BRAMBLE[2], pose: c.pick('bramble', 'wave', 'cheer'), mood: 'joy', hat: '#F28B7C', bandana: '#7FC8FF' });
    s += maraca(...bramblePt(HAND_UP_R), '#7FC8FF', 18);
    s += c.on('bramble') ? maraca(...bramblePt(HAND_UP_L), '#FFD45C', -18) : maraca(...bramblePt(HAND_DOWN_L), '#FFD45C', -24);
    s += juno(JUNO[0], JUNO[1], { s: JUNO[2], pose: 'wave', mood: 'joy', flower: S.flowers[0], bandana: S.brights[4], flip: c.on('juno') });

    /* ---------------- critters join the party */
    s += quailFamily(QUAIL[0], QUAIL[1], { ...quailOpts(c.pick('quail', 3, 4)), mood: 'joy', bows: ['#FF8FB1', '#7FC8FF', '#FFD45C', '#B79BFF'] });
    s += jackrabbits(HARES[0], HARES[1], { ...HARE_OPTS, count: c.pick('hares', 2, 3), colors: ['#E3CDB8', '#F2DCC8', '#D9C2AE'] });

    /* ---------------- little extras */
    s += pebbles(18, 5, { x: 300, y: 560, w: 200, h: 26 });
    s += grassTuft(320, 590, 0.9, '#9BA6D6') + grassTuft(470, 586, 0.8, '#9BA6D6') + grassTuft(600, 470, 0.7, '#9BA6D6');
    s += desertFlower(376, 594, 0.6, { kind: 'daisy', color: '#FFFFFF' }) + desertFlower(430, 596, 0.6, { kind: 'poppy', color: '#FF9FB4' });
    s += fireflies(5, 8, { x: 150, y: 330, w: 500, h: 70 });
    for (const [sx, sy, sr] of [[384, 392, 3], [418, 380, 2.6], [398, 366, 2.2], [430, 398, 2]] as const) s += circle(sx, sy, sr, S.fireCore, stroke(S.ember, 1.2));
    s += sparkle(40, 220, 7, '#FFF6D8') + sparkle(770, 240, 6, '#FFF6D8') + sparkle(250, 200, 5, '#FFF6D8');
    return s;
  },
  sticker: {
    id: 'st-sc-11',
    name: 'Maraca Bramble',
    draw: () =>
      canyonSheet() +
      shapeBalloon(100, 62, 0.74, true, '#FF9FB4', 'sn11StEnv') +
      bramble(100, 194, { s: 0.6, pose: 'cheer', mood: 'joy', hat: '#F28B7C', bandana: '#7FC8FF' }) +
      maraca(100 - 68 * 0.6, 194 - 116 * 0.6, '#FFD45C', -18) +
      maraca(100 + 68 * 0.6, 194 - 116 * 0.6, '#7FC8FF', 18) +
      sparkle(24, 36, 9, '#FFE38A') +
      sparkle(178, 40, 8, '#FFE38A') +
      sparkle(176, 150, 6, '#FFE38A') +
      sparkle(24, 150, 6, '#FFE38A'),
  },
};
