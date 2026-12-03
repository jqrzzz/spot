/**
 * Level 8 — Seahorse Race Day.
 * The big reef race! Marina and two seahorse friends, goggles pushed up, zoom through striped
 * coral-arch gates towards a finish line made of pearls. Crowds of little fish cheer from two
 * coral grandstands, Pinch waves a pennant from the sand, Splash loops overhead and a golden
 * trophy shell waits for the winner.
 */
import type { Level, Point } from '../../core/types.ts';
import { circle, darken, defs, ellipse, face, lighten, n, path, puff, range, rect, shine, sparkle, star, stroke, url } from '../../art/kit.ts';
import type { Mood } from '../../art/kit.ts';
import { coralFish, fishSchool, marina, pinch, splash, sunHat } from './characters.ts';
import {
  R,
  anemone,
  bubble,
  bubbleTrail,
  farReef,
  kelp,
  pearl,
  place,
  reefDefs,
  sand,
  scallop,
  seaGrass,
  spiralShell,
  sshadow,
  starfish,
  urchin,
  water,
} from './props.ts';

/* ------------------------------------------------------------------ layout */

const SAND_Y = 452;

/** Grandstands: [x0, x1]. Fans sit in a back row and a front row. */
const STANDS: Array<[number, number]> = [
  [18, 334],
  [466, 782],
];
const BACK_ROW_Y = 175;
const FRONT_ROW_Y = 234;
const BACK_TOP = 192;
const FRONT_TOP = 252;
const frontXs = (x0: number): number[] => range(6).map((i) => x0 + 40 + i * 47);
const backXs = (x0: number): number[] => range(6).map((i) => x0 + 58 + i * 42);
/** The cheering fan whose fins go up or down (left stand, front row). */
const FIN_FAN: [number, number] = [frontXs(STANDS[0][0])[1], FRONT_ROW_Y];
/** The fan who may wear a sun hat (right stand, front row). */
const HAT_FAN: [number, number] = [frontXs(STANDS[1][0])[4], FRONT_ROW_Y];
const FAN_S = 0.9;

/** Coral arch gates: centre x, base, half-width, height. */
const ARCH_BASE = 484;
const ARCH1: [number, number, number, number] = [262, ARCH_BASE, 64, 178];
const ARCH2: [number, number, number, number] = [448, ARCH_BASE, 64, 178];
const FINISH: [number, number, number, number] = [700, ARCH_BASE, 50, 186];

/** Racers: [x, ground y, scale]. */
const RACER3: [number, number, number] = [262, 462, 0.6];
const RACER2: [number, number, number] = [448, 458, 0.64];
const MARINA: [number, number, number] = [574, 434, 0.78];

/** Pinch and his pennant. */
const PINCH: [number, number, number] = [80, 590, 0.9];

const STAR: [number, number, number] = [394, 534, 36];
const TROPHY: [number, number] = [596, 584];
const SPLASH: [number, number, number] = [400, 106, 0.52];

/** Pearls on the finish strand. */
const pearlPts = (count: number): Point[] => {
  const [cx, base, , h] = FINISH;
  const top = base - h + 16;
  const end = SAND_Y - 8;
  const step = (end - top - 14) / count;
  return range(count).map((i) => [cx, top + 14 + step * (i + 0.5)] as Point);
};

/* ------------------------------------------------------------------ local helpers */

/** A cheering fan fish seen from the front, centred on (x, y). */
function fanFish(x: number, y: number, s: number, color: string, o: { up?: boolean; pom?: string | false; mood?: Mood } = {}): string {
  const ln = darken(color, 0.36);
  const fin = lighten(color, 0.3);
  const up = o.up ?? true;
  let a = path('M-9 -15Q-3 -34 11 -15Z', fin, stroke(ln, 2.6));
  for (const side of [-1, 1]) {
    const fx = side * 24;
    const fy = up ? -12 : 8;
    const rot = up ? side * -40 : side * 26;
    a += ellipse(fx, fy, 12, 6.5, fin, { ...stroke(ln, 2.6), transform: `rotate(${rot} ${fx} ${fy})` });
    if (o.pom) {
      const px = side * 33;
      const py = up ? -24 : 16;
      a += puff(
        [
          [px, py, 6],
          [px + 5, py - 3, 4.5],
          [px - 5, py - 3, 4.5],
          [px + 4, py + 4, 4.5],
          [px - 4, py + 4, 4.5],
        ],
        o.pom,
        darken(o.pom, 0.3),
        2.4,
      );
    }
  }
  a += ellipse(0, 0, 21, 19, color, stroke(ln, 3));
  a += ellipse(0, 9, 13, 7, lighten(color, 0.5));
  a += shine(-10, -9, 5, 3, -30, 0.6);
  a += face({ x: 0, y: -3, s: 0.56, mood: o.mood ?? 'joy', gap: 14 });
  return place(a, x, y, s);
}

/** A coral grandstand from x0 to x1 with two rows of cheering fans. */
function grandstand(x0: number, x1: number, rock: string, trim: string, fans: string[], seed: number, special: string = ''): string {
  const ln = darken(rock, 0.38);
  const moods: Mood[] = ['joy', 'happy', 'wink', 'joy', 'love', 'happy'];
  let a = '';
  // pillars down to the sand
  for (const px of [x0 + 54, x1 - 54]) a += sshadow(px, SAND_Y + 6, 34, 6) + path(`M${px - 22} ${SAND_Y + 6}L${px - 18} 300H${px + 18}L${px + 22} ${SAND_Y + 6}Z`, darken(rock, 0.08), stroke(ln, 3.6)) + path(`M${px - 12} 312V${SAND_Y - 6}`, 'none', { ...stroke('#FFFFFF', 3), opacity: 0.35 });
  // back row of fans, then the back tier
  backXs(x0).forEach((fx, i) => (a += fanFish(fx, BACK_ROW_Y, 0.78, fans[(i + seed + 3) % fans.length], { up: i % 2 === 0, mood: moods[(i + seed + 2) % moods.length] })));
  a += rect(x0 + 26, BACK_TOP, x1 - x0 - 52, 62, 16, lighten(rock, 0.12), stroke(ln, 3.6));
  for (let x = x0 + 44; x < x1 - 34; x += 26) a += circle(x, BACK_TOP + 2, 7, trim, stroke(darken(trim, 0.32), 2.4));
  // front row of fans, then the front tier
  frontXs(x0).forEach((fx, i) => {
    if (special && i === (x0 < 400 ? 1 : 4)) return;
    a += fanFish(fx, FRONT_ROW_Y, FAN_S, fans[(i + seed) % fans.length], { up: i % 2 === 1, pom: i % 3 === 0 ? R.lemon : false, mood: moods[(i + seed) % moods.length] });
  });
  a += special;
  a += path(`M${x0} ${FRONT_TOP + 14}Q${x0} ${FRONT_TOP} ${x0 + 16} ${FRONT_TOP}H${x1 - 16}Q${x1} ${FRONT_TOP} ${x1} ${FRONT_TOP + 14}V${FRONT_TOP + 52}Q${(x0 + x1) / 2} ${FRONT_TOP + 74} ${x0} ${FRONT_TOP + 52}Z`, rock, stroke(ln, 3.8));
  for (let x = x0 + 18; x < x1 - 8; x += 28) a += circle(x, FRONT_TOP + 2, 8, trim, stroke(darken(trim, 0.32), 2.4));
  // dotted texture and a shine
  for (let i = 0; i < 9; i++) a += circle(x0 + 30 + i * ((x1 - x0 - 60) / 8), FRONT_TOP + 34 + (i % 2) * 10, 3, darken(rock, 0.14), { opacity: 0.7 });
  a += path(`M${x0 + 14} ${FRONT_TOP + 18}V${FRONT_TOP + 40}`, 'none', { ...stroke('#FFFFFF', 4), opacity: 0.5 });
  return a;
}

/** Point and outward normal at distance `d` along an arch's centre line. */
function archAt(cx: number, base: number, hw: number, h: number, d: number): [number, number, number, number] {
  const top = base - h + hw;
  const leg = base - top;
  const arc = Math.PI * hw;
  if (d <= leg) return [cx - hw, base - d, -1, 0];
  if (d <= leg + arc) {
    const th = Math.PI + (d - leg) / hw;
    const nx = Math.cos(th);
    const ny = Math.sin(th);
    return [cx + hw * nx, top + hw * ny, nx, ny];
  }
  return [cx + hw, top + (d - leg - arc), 1, 0];
}

/** A coral arch gate with a stripy or spotty band and little polyps along the outside. */
function coralArch(arch: [number, number, number, number], color: string, accent: string, pattern: 'stripes' | 'spots'): string {
  const [cx, base, hw, h] = arch;
  const ln = darken(color, 0.34);
  const top = base - h + hw;
  const d = `M${cx - hw} ${base}V${top}A${hw} ${hw} 0 0 1 ${cx + hw} ${top}V${base}`;
  const len = 2 * (base - top) + Math.PI * hw;
  let a = sshadow(cx - hw, base, 24, 5) + sshadow(cx + hw, base, 24, 5);
  // polyps along the outside edge
  for (let dd = 12; dd < len - 8; dd += 24) {
    const [px, py, nx, ny] = archAt(cx, base, hw, h, dd);
    a += circle(px + nx * 15, py + ny * 15, 5.5, lighten(color, 0.4), stroke(ln, 2.4));
  }
  a += path(d, 'none', { ...stroke(ln, 32), 'stroke-linecap': 'butt' });
  a += path(d, 'none', { ...stroke(color, 24), 'stroke-linecap': 'butt' });
  if (pattern === 'stripes') a += path(d, 'none', { ...stroke(accent, 24), 'stroke-dasharray': '10 12', 'stroke-linecap': 'butt' });
  else
    for (let dd = 10, i = 0; dd < len - 6; dd += 15, i++) {
      const [px, py, nx, ny] = archAt(cx, base, hw, h, dd);
      const off = i % 2 ? 5 : -5;
      a += circle(px + nx * off, py + ny * off, 4.2, accent);
    }
  a += path(`M${cx - hw - 6} ${base - 16}V${top}`, 'none', { ...stroke('#FFFFFF', 3.4), opacity: 0.45 });
  // little rocks at the feet
  for (const fx of [cx - hw, cx + hw]) a += path(`M${fx - 22} ${base + 2}Q${fx - 20} ${base - 14} ${fx} ${base - 14}Q${fx + 20} ${base - 14} ${fx + 22} ${base + 2}Z`, '#DCD8F8', stroke(R.rockLine, 3));
  return a;
}

/** Golden trophy cup topped with a pearly shell, its foot on (x, base). */
function trophy(x: number, base: number, s: number): string {
  const gl = R.goldDeep;
  let a = sshadow(0, 0, 40, 6, 0.2);
  a += rect(-30, -16, 60, 16, 6, url('rfGold'), stroke(gl, 3.2));
  a += path('M-10 -16L-7 -40H7L10 -16Z', url('rfGold'), stroke(gl, 3.2));
  for (const side of [-1, 1]) {
    const hd = `M${side * 34} -96C${side * 66} -98 ${side * 62} -56 ${side * 24} -58`;
    a += path(hd, 'none', stroke(gl, 11)) + path(hd, 'none', stroke(R.gold, 5.5));
  }
  a += path('M-40 -100Q-40 -44 0 -40Q40 -44 40 -100Z', url('rfGold'), stroke(gl, 3.6));
  a += ellipse(0, -100, 40, 8, '#FFF0A8', stroke(gl, 3.2));
  a += star(0, -70, 13, '#FFFFFF', { outline: '#F2C04A', width: 2.6, inner: 0.48 });
  a += shine(-24, -78, 5, 11, -10, 0.6);
  a += scallop(0, -118, 1.05, '#FFC7DD');
  return place(a, x, base, s);
}

/** Pennant on a pole held at (hx, hy): `up` holds it high, otherwise it is lowered. */
function pennant(hx: number, hy: number, up: boolean, color: string): string {
  const ln = darken(color, 0.34);
  const [ux, uy] = up ? [0.06, -1] : [0.98, 0.18];
  const len = up ? 96 : 76;
  const sx = hx - ux * 12;
  const sy = hy - uy * 12;
  const tx = hx + ux * len;
  const ty = hy + uy * len;
  let a = path(`M${n(sx)} ${n(sy)}L${n(tx)} ${n(ty)}`, 'none', stroke(R.woodLine, 7)) + path(`M${n(sx)} ${n(sy)}L${n(tx)} ${n(ty)}`, 'none', stroke(R.wood, 3.5));
  a += circle(tx, ty, 5, R.gold, stroke(R.goldDeep, 2.2));
  const fl = up ? 36 : 32;
  const bx = tx - ux * (fl + 4);
  const by = ty - uy * (fl + 4);
  const ax = tx - ux * 4;
  const ay = ty - uy * 4;
  const [nx, ny] = up ? [uy, -ux] : [-uy, ux];
  const reach = up ? 60 : 42;
  const mx = (ax + bx) / 2;
  const my = (ay + by) / 2;
  const tipX = mx + nx * reach;
  const tipY = my + ny * reach;
  a += path(`M${n(ax)} ${n(ay)}Q${n(mx + nx * reach * 0.5 + 6)} ${n(my + ny * reach * 0.5 - 6)} ${n(tipX)} ${n(tipY)}Q${n(mx + nx * reach * 0.5 - 4)} ${n(my + ny * reach * 0.5 + 8)} ${n(bx)} ${n(by)}Z`, color, stroke(ln, 3));
  a += path(`M${n(ax + nx * 8)} ${n(ay + ny * 8 + 4)}L${n(mx + nx * reach * 0.55)} ${n(my + ny * reach * 0.55)}`, 'none', { ...stroke('#FFFFFF', 2.6), opacity: 0.55 });
  return a;
}

/** Three speed streaks trailing behind something at (x, y). */
const speedLines = (x: number, y: number): string =>
  path(`M${x} ${y}h-34M${x + 8} ${y + 16}h-44M${x} ${y + 32}h-30`, 'none', { ...stroke('#FFFFFF', 4), opacity: 0.75 });

/* ------------------------------------------------------------------ level */

const FANS = ['#FFB8D6', '#FFE38A', '#9FD3FF', '#A6EBCB', '#C9AEFF', '#FFB89A'];

export const level8: Level = {
  id: 'cc-8',
  title: 'Seahorse Race Day',
  findCount: 5,
  bigCount: 9,
  differences: [
    {
      id: 'racer',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'rect', x: 406, y: 330, w: 84, h: 140 },
      label: 'Green or purple seahorse?',
      say: 'A green seahorse… and a purple seahorse!',
    },
    {
      id: 'splash',
      kind: 'direction',
      theme: 'left-right',
      hit: { type: 'rect', x: 312, y: 40, w: 176, h: 136 },
      label: 'Leaping left or right?',
      say: 'Splash leaps one way… and the other way!',
    },
    {
      id: 'flag',
      kind: 'position',
      theme: 'position',
      hit: {
        type: 'poly',
        points: [
          [76, 384],
          [166, 384],
          [166, 500],
          [224, 500],
          [224, 585],
          [108, 585],
          [108, 500],
          [76, 500],
        ],
      },
      label: 'Flag up or flag down?',
      say: 'Pinch holds the flag up high… and down low!',
    },
    {
      id: 'pearls',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 672, y: 298, w: 56, h: 156 },
      label: '5 pearls and 6 pearls',
      say: 'Five pearls on the finish line… and six!',
      count: { a: pearlPts(5), b: pearlPts(6) },
    },
    {
      id: 'trophy',
      kind: 'size',
      theme: 'size',
      hit: { type: 'rect', x: 532, y: 444, w: 128, h: 141 },
      label: 'Big trophy or small trophy?',
      say: 'A big golden trophy… and a little one!',
    },
    // big-kid extras
    {
      id: 'arch',
      kind: 'pattern',
      theme: 'patterns',
      hit: { type: 'rect', x: 178, y: 282, w: 168, h: 208 },
      label: 'Stripes or spots?',
      say: 'This arch has stripes… and this one has spots!',
    },
    {
      id: 'hat',
      kind: 'add',
      theme: 'memory',
      hit: { type: 'ellipse', cx: HAT_FAN[0], cy: HAT_FAN[1] - 26, rx: 52, ry: 34 },
      label: 'Sun hat or no hat?',
      say: 'One little fan wears a sun hat!',
    },
    {
      id: 'star-arms',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'circle', cx: STAR[0], cy: STAR[1], r: 48 },
      label: '5 arms and 6 arms',
      say: 'The starfish has five arms… and six arms!',
      count: {
        a: range(5).map((i) => [STAR[0] + Math.cos(((-90 + i * 72) * Math.PI) / 180) * 25, STAR[1] + Math.sin(((-90 + i * 72) * Math.PI) / 180) * 25] as Point),
        b: range(6).map((i) => [STAR[0] + Math.cos(((-90 + i * 60) * Math.PI) / 180) * 25, STAR[1] + Math.sin(((-90 + i * 60) * Math.PI) / 180) * 25] as Point),
      },
    },
    {
      id: 'fins',
      kind: 'position',
      theme: 'position',
      hit: { type: 'circle', cx: FIN_FAN[0], cy: FIN_FAN[1] - 6, r: 47 },
      label: 'Fins up or fins down?',
      say: 'This fan cheers with fins up… and fins down!',
    },
  ],
  draw(c) {
    let s = defs(reefDefs());
    s += water({ surface: 30, seed: 11, rays: 5 });
    s += farReef(SAND_Y + 6, { color: '#A7DCE6', seed: 3, height: 70 });
    s += sand(SAND_Y, { seed: 21, wave: 10 });

    /* tiny fish and Coral swimming above the stands */
    s += fishSchool(170, 96, { count: 4, colors: ['#FFE38A', '#9FD3FF', '#FFB8D6'], s: 0.7, seed: 4 });
    s += coralFish(640, 100, { s: 0.6, flip: true, mood: 'joy', bow: R.brights[3] });
    s += bubbleTrail(592, 98, 3, 0.6, 2);

    /* Splash loops overhead */
    const [spx, spy, sps] = SPLASH;
    s += splash(spx, spy, { s: sps, pose: 'jump', mood: 'joy', flip: c.on('splash') });

    /* the coral grandstands full of cheering fans */
    const [lx0, lx1] = STANDS[0];
    const [rx0, rx1] = STANDS[1];
    s += grandstand(lx0, lx1, '#FFC4D6', R.lemon, FANS, 0, fanFish(FIN_FAN[0], FIN_FAN[1], 1.02, '#9FD3FF', { up: !c.on('fins'), pom: R.coral, mood: 'joy' }));
    let hatFan = fanFish(HAT_FAN[0], HAT_FAN[1], FAN_S, '#FFE38A', { up: false, mood: 'happy' });
    if (c.on('hat')) hatFan += sunHat(HAT_FAN[0], HAT_FAN[1] - 19 * FAN_S - 4, 27, '#FF9DC4');
    s += grandstand(rx0, rx1, '#C9C2F2', '#A6EBCB', FANS, 2, hatFan);

    /* kelp at the edges */
    s += kelp(16, 600, 250, { seed: 4, leaves: 5 }) + kelp(786, 600, 240, { seed: 6, leaves: 5 });

    /* the race course: two coral arches and the finish gate */
    s += coralArch(ARCH1, '#FF9DB4', '#FFFFFF', c.pick('arch', 'stripes', 'spots'));
    s += coralArch(ARCH2, '#9FD3FF', '#FFFFFF', 'stripes');
    s += coralArch(FINISH, R.lemon, '#FFFFFF', 'spots');
    const [fx, , , fh] = FINISH;
    const strandTop = ARCH_BASE - fh + 16;
    s += path(`M${fx} ${strandTop}V${SAND_Y - 6}`, 'none', stroke('#D9C7EA', 2.4));
    pearlPts(c.pick('pearls', 5, 6)).forEach(([px, py], i) => (s += pearl(px, py, 12, i % 2 ? '#FFC7DD' : R.pearl)));
    s += sparkle(fx + 22, strandTop + 26, 7, '#FFFFFF') + sparkle(fx - 20, strandTop + 70, 5, '#FFFFFF');

    /* the racers, goggles on, zooming right */
    const [r3x, r3y, r3s] = RACER3;
    s += speedLines(r3x - 44, r3y - 92) + bubbleTrail(r3x - 46, r3y - 6, 2, 0.6, 6);
    s += marina(r3x, r3y, { s: r3s, color: '#FFE38A', belly: '#FFF6DA', fin: '#FFB89A', crest: '#FFB89A', mood: 'happy', goggles: '#7FC8FF', look: 1 });
    const [r2x, r2y, r2s] = RACER2;
    s += speedLines(r2x - 46, r2y - 96);
    s += marina(r2x, r2y, { s: r2s, color: c.pick('racer', '#A6EBCB', '#C9AEFF'), belly: '#F2FFF6', fin: c.pick('racer', '#9FD3FF', '#FFB8D6'), crest: c.pick('racer', '#9FD3FF', '#FFB8D6'), mood: 'joy', goggles: '#FF9DB4', look: 1 });
    const [mx, my, ms] = MARINA;
    s += speedLines(mx - 50, my - 110) + bubbleTrail(mx - 58, my - 20, 3, 0.7, 9);
    s += marina(mx, my, { s: ms, mood: 'joy', goggles: '#FFD66B', look: 1 });

    /* sand details and the trophy on its rock */
    s += seaGrass(180, 478, 0.55, R.mint, 4) + seaGrass(540, 480, 0.55, R.kelp, 4, { flip: true });
    s += urchin(734, 560, 0.62, R.lilacDeep) + scallop(286, 576, 0.62, R.peach, { rot: -8 }) + spiralShell(482, 584, 0.6, R.lilac);
    s += starfish(STAR[0], STAR[1], STAR[2], R.peach, { arms: c.pick('star-arms', 5, 6), rot: 6, mood: 'happy' });
    s += path(`M${TROPHY[0] - 58} ${TROPHY[1] + 4}Q${TROPHY[0] - 58} ${TROPHY[1] - 22} ${TROPHY[0] - 30} ${TROPHY[1] - 22}H${TROPHY[0] + 30}Q${TROPHY[0] + 58} ${TROPHY[1] - 22} ${TROPHY[0] + 58} ${TROPHY[1] + 4}Z`, url('rfRock'), stroke(R.rockLine, 3.6));
    s += trophy(TROPHY[0], TROPHY[1] - 20, c.pick('trophy', 0.84, 0.58));
    s += sparkle(TROPHY[0] - 74, TROPHY[1] - 40, 7, '#FFF3B0') + sparkle(TROPHY[0] + 74, TROPHY[1] - 30, 6, '#FFF3B0');
    s += anemone(784, 604, 0.6, R.coral, { flip: true });

    /* Pinch waves the pennant */
    const [px, py, ps] = PINCH;
    const flagUp = !c.on('flag');
    s += pinch(px, py, { s: ps, pose: flagUp ? 'wave' : 'stand', mood: 'joy' });
    const hand: [number, number] = flagUp ? [px + 70 * ps, py - 112 * ps] : [px + 62 * ps, py - 70 * ps];
    s += pennant(hand[0], hand[1], flagUp, '#FF8FB8');

    s += bubble(140, 330, 6, 0.85) + bubble(360, 280, 5, 0.8) + bubble(530, 300, 7, 0.85) + bubble(610, 230, 5, 0.8);
    s += sparkle(352, 210, 6, '#FFFFFF', 0.9) + sparkle(446, 236, 5, '#FFFFFF', 0.9);
    return s;
  },
  sticker: {
    id: 'st-cc-8',
    name: 'Racing Marina',
    draw: () =>
      defs(reefDefs()) +
      trophy(140, 186, 0.78) +
      speedLines(46, 70) +
      marina(84, 190, { s: 0.98, mood: 'joy', goggles: '#FFD66B', look: 1 }) +
      sparkle(176, 40, 9, '#FFE38A') +
      sparkle(30, 150, 6, '#FFE38A') +
      bubble(160, 66, 6),
  },
};
