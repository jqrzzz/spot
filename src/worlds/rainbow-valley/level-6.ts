/**
 * Level 6 — Moonbeam Campout (a calm "goodnight" bonus picture).
 * Story: The valley friends camp out under a faint moonbow. Minty dozes in the glowing tent,
 * Tilly sips cocoa by the campfire, Pomi watches the sparks, Bo lights the way with a lantern
 * and a little telescope peeks at the stars. Themes: counting, colours, shapes, size, emotions,
 * nature and left & right.
 */
import type { Level, Point } from '../../core/types.ts';
import type { Mood } from '../../art/kit.ts';
import { P, circle, darken, defs, ellipse, face, g, heart, lighten, linear, n, path, radial, rainbow, rect, rng, scatter, shadow, shine, sparkle, star, stroke, url } from '../../art/kit.ts';
import { bo, puffcorn, tilly } from './characters.ts';
import { bush, candyTree, daisy, farTree, frog, glow, glowDef, meadowDots, mushroom, paperLantern, sparkles, tf, tufts, tulip } from './props.ts';

const MINTY = { coat: '#E8FFF3', line: '#6CC69A', mane: ['#FFE38F', '#FFB8D6', '#B3EECB'] as [string, string, string] };

const TENT = { x: 210, apex: 250, base: 450, half: 130 };
const MOON = { x: 636, y: 100 };
const FIRE = { x: 455, y: 512 };
const SCOPE = { x: 708, y: 400 };
const FLAG = { x: 238, y: 196 };
const SHOOT = { x: 214, y: 100 };
const MUSH = { x: 278, y: 574 };

const FIREFLIES: Point[] = [
  [64, 508],
  [124, 494],
  [180, 514],
];
const FIREFLY_4: Point = [112, 540];

/* ------------------------------------------------------------------ level-only helpers */

/** Friendly moon with a sleepy face. */
function sleepyMoon(x: number, y: number, r: number, mood: Mood = 'sleepy'): string {
  return (
    circle(x, y, r + 18, '#FFF8D6', { opacity: 0.22 }) +
    circle(x, y, r + 8, '#FFF8D6', { opacity: 0.3 }) +
    circle(x, y, r, '#FFF3B5', stroke('#E8C25A', 3.6)) +
    circle(x + r * 0.48, y - r * 0.42, r * 0.14, '#F7E39A') +
    circle(x - r * 0.55, y - r * 0.1, r * 0.1, '#F7E39A') +
    circle(x + r * 0.58, y + r * 0.3, r * 0.09, '#F7E39A') +
    shine(x - r * 0.42, y - r * 0.5, r * 0.22, r * 0.12) +
    face({ x, y: y - r * 0.06, s: r / 30, mood, blush: '#FFB39A' })
  );
}

/** Shooting star with a pastel rainbow tail, heading down-left. */
function shootingStar(x: number, y: number): string {
  const cols = ['#FFB8D6', '#FFE38F', '#A8E6FF'];
  let tail = '';
  cols.forEach((c, i) => {
    const o = (i - 1) * 8;
    tail += path(`M${n(x + 14 + o * 0.5)} ${n(y - 6 + o)}Q${n(x + 40)} ${n(y - 28 + o)} ${n(x + 72 + o * 0.3)} ${n(y - 46 + o * 0.6)}`, 'none', { ...stroke(c, 7), opacity: 0.85 });
  });
  return (
    tail +
    circle(x, y, 26, '#FFF6C9', { opacity: 0.25 }) +
    star(x, y, 22, P.lemon, { outline: P.lemonDeep, width: 3.4, inner: 0.52, rot: -12 }) +
    face({ x: x - 0.5, y: y - 1, s: 0.42, mood: 'joy', gap: 11 }) +
    sparkle(x + 30, y + 20, 6) +
    sparkle(x + 44, y - 4, 5)
  );
}

/** A glowing firefly. */
function firefly(x: number, y: number): string {
  return (
    circle(x, y, 22, '#FFF4A8', { opacity: 0.34 }) +
    circle(x, y, 13, '#FFF4A8', { opacity: 0.5 }) +
    ellipse(x - 6, y - 8, 6, 4, '#FFFFFF', { opacity: 0.85, transform: `rotate(-30 ${n(x - 6)} ${n(y - 8)})` }) +
    ellipse(x + 6, y - 8, 6, 4, '#FFFFFF', { opacity: 0.85, transform: `rotate(30 ${n(x + 6)} ${n(y - 8)})` }) +
    ellipse(x - 3, y - 3, 6, 5, '#B79BFF', stroke('#8F74D6', 1.8)) +
    circle(x + 4, y + 4, 7.5, '#FFF07A', stroke('#F2C04A', 2)) +
    circle(x + 2, y + 2, 2.4, '#FFFFFF', { opacity: 0.9 })
  );
}

/** Camping tent with a glowing doorway; the sleepy friend sits inside. */
function tent(fill: string, inside: string): string {
  const { x, apex, base, half } = TENT;
  const l = darken(fill, 0.32);
  const side = mix2(fill);
  const hem = lighten(fill, 0.5);
  let scallops = '';
  for (let i = 0; i < 9; i++) {
    const sx = x - half + 14 + i * ((half * 2 - 28) / 8);
    scallops += circle(sx, base - 8, 4, hem);
  }
  return (
    shadow(x, base + 4, half + 24, 10, 0.18) +
    path(`M${x} ${apex}L${x + half} ${base}L${x - half} ${base}Z`, fill, stroke(l, 4)) +
    path(`M${x} ${apex}L${x + half} ${base}L${x + half - 44} ${base}Z`, side) +
    path(`M${x} ${apex + 12}L${x - half + 30} ${base - 8}`, 'none', { ...stroke('#FFFFFF', 5), opacity: 0.35 }) +
    // glowing doorway
    path(`M${x} ${apex + 50}Q${x - 26} ${base - 70} ${x - 58} ${base}L${x + 58} ${base}Q${x + 26} ${base - 70} ${x} ${apex + 50}Z`, url('tentGlow'), stroke(l, 3)) +
    inside +
    // tied-back door flaps
    path(`M${x} ${apex + 50}Q${x - 30} ${base - 74} ${x - 70} ${base}L${x - 58} ${base}Q${x - 26} ${base - 70} ${x} ${apex + 50}Z`, lighten(fill, 0.25), stroke(l, 3)) +
    path(`M${x} ${apex + 50}Q${x + 30} ${base - 74} ${x + 70} ${base}L${x + 58} ${base}Q${x + 26} ${base - 70} ${x} ${apex + 50}Z`, lighten(fill, 0.25), stroke(l, 3)) +
    ellipse(x - 50, base - 40, 6, 4, P.gold, stroke(P.goldDeep, 1.8)) +
    ellipse(x + 50, base - 40, 6, 4, P.gold, stroke(P.goldDeep, 1.8)) +
    scallops +
    path(`M${x} ${apex}L${x + half} ${base}L${x - half} ${base}Z`, 'none', stroke(l, 4))
  );
}
const mix2 = (c: string): string => darken(c, 0.12);

/** Tent pole flag: a triangle pennant or a heart-shaped flag. */
function tentFlag(shape: 'triangle' | 'heart'): string {
  const { x, y } = FLAG;
  const f = '#FFE38F';
  const l = darken(f, 0.32);
  const art =
    shape === 'triangle'
      ? path(`M${x - 26} ${y - 18}L${x + 30} ${y}L${x - 26} ${y + 18}Z`, f, stroke(l, 3.4)) + path(`M${x - 20} ${y - 8}L${x - 4} ${y - 3}`, 'none', { ...stroke('#FFFFFF', 3), opacity: 0.7 })
      : heart(x + 2, y + 1, 25, f, { ...stroke(l, 3.4), transform: `rotate(90 ${x + 2} ${y + 1})` }) + circle(x - 6, y - 10, 3.4, '#fff', { opacity: 0.8 });
  return art;
}

/** Soft campfire with logs and a ring of stones. */
function campfire(x: number, y: number): string {
  let stones = '';
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * Math.PI * 2 + 0.2;
    const sx = x + Math.cos(a) * 56;
    const sy = y + Math.sin(a) * 16;
    if (Math.sin(a) < -0.3) continue; // back stones hidden behind the flames
    stones += ellipse(sx, sy, 14, 9, i % 2 ? '#CFC6E6' : '#BDB3DD', stroke('#958BBF', 2.6));
  }
  const log = (rot: number) => g(rect(-44, -8, 88, 16, 8, P.wood, stroke(P.woodDeep, 3)) + ellipse(40, 0, 5, 7, '#F6D7B5', stroke(P.woodDeep, 2)), { transform: tf(x, y - 6, 1, rot) });
  const flame = (fx: number, h: number, w: number, fill: string) =>
    path(`M${n(fx)} ${n(y - 10)}C${n(fx - w)} ${n(y - 10)} ${n(fx - w)} ${n(y - 10 - h * 0.55)} ${n(fx - w * 0.2)} ${n(y - 10 - h)}C${n(fx + w * 0.1)} ${n(y - 10 - h * 0.6)} ${n(fx + w)} ${n(y - 10 - h * 0.5)} ${n(fx + w * 0.8)} ${n(y - 18)}C${n(fx + w * 0.6)} ${n(y - 10)} ${n(fx + 4)} ${n(y - 10)} ${n(fx)} ${n(y - 10)}Z`, fill);
  return (
    glow(x, y - 30, 170, 'fireGlow') +
    shadow(x, y + 6, 70, 14, 0.18) +
    log(-14) +
    log(14) +
    flame(x - 4, 92, 34, '#FF9FA0') +
    flame(x + 2, 72, 26, '#FFC27A') +
    flame(x, 48, 16, '#FFEB99') +
    stones +
    sparkle(x - 30, y - 110, 6, '#FFE38F') +
    sparkle(x + 34, y - 96, 5, '#FFD0A0') +
    sparkle(x + 6, y - 130, 4.5, '#FFF3B5')
  );
}

/** Little star-gazing telescope on a tripod; dir 1 points up-right, -1 up-left. */
function telescope(dir: 1 | -1): string {
  const { x, y } = SCOPE;
  const tube =
    path('M-46 -9L40 -16L40 16L-46 9Z', '#C9B2FF', stroke('#8F74D6', 3.4)) +
    rect(36, -20, 18, 40, 6, '#B79BFF', stroke('#8F74D6', 3.2)) +
    ellipse(54, 0, 4, 16, '#E8F4FF', stroke('#8F74D6', 2.4)) +
    rect(-12, -14, 10, 27, 3, P.gold, stroke(P.goldDeep, 2.4)) +
    rect(-58, -7, 14, 14, 4, '#FFB8D6', stroke('#D98AB0', 2.6)) +
    path('M-38 -5L28 -11', 'none', { ...stroke('#FFFFFF', 3.4), opacity: 0.6 }) +
    star(18, 1, 6, P.lemon, { outline: P.lemonDeep, width: 1.6 });
  return (
    shadow(x, y + 78, 46, 7, 0.16) +
    path(`M${x} ${y + 4}L${x - 36} ${y + 76}M${x} ${y + 4}L${x + 36} ${y + 76}M${x} ${y + 4}L${x + 4} ${y + 80}`, 'none', stroke(P.woodDeep, 6)) +
    path(`M${x} ${y + 4}L${x - 36} ${y + 76}M${x} ${y + 4}L${x + 36} ${y + 76}M${x} ${y + 4}L${x + 4} ${y + 80}`, 'none', stroke(P.wood, 2.6)) +
    g(tube, { transform: `translate(${x} ${y}) scale(${dir} 1) rotate(-30)` }) +
    circle(x, y + 2, 6, P.gold, stroke(P.goldDeep, 2.4))
  );
}

/** Cocoa mug held by Tilly (local units around (0, -34)). */
function cocoa(): string {
  return (
    path('M11 -42q11 0 11 9q0 9 -11 9', 'none', stroke('#9C7EEB', 4)) +
    rect(-12, -48, 24, 28, 6, '#D8C6FF', stroke('#9C7EEB', 3)) +
    ellipse(0, -47, 10, 3, '#B9825C') +
    circle(-4, -49, 4, '#FFFFFF', stroke('#E4D6F2', 1.4)) +
    circle(4, -50, 3.6, '#FFD3E6', stroke('#E8B3CC', 1.4)) +
    heart(0, -33, 6, '#FF8FB1')
  );
}

/* ------------------------------------------------------------------ scene */

export function drawCampout(c: { on(id: string): boolean; pick<T>(id: string, a: T, b: T): T }): string {
  const d = defs(
    linear('sky', [
      [0, '#7D80D2'],
      [0.35, '#A797E2'],
      [0.62, '#CDAEEA'],
      [0.82, '#EFC0DE'],
      [1, '#F8D3DA'],
    ]),
    linear('far', [
      [0, '#A9A3DE'],
      [1, '#9E9BD6'],
    ]),
    linear('ground', [
      [0, '#93C9AE'],
      [0.5, '#82BDA2'],
      [1, '#73B097'],
    ]),
    radial('tentGlow', [
      [0, '#FFF6C9'],
      [0.6, '#FFE7A0'],
      [1, '#FFC98A'],
    ], 0.5, 0.75, 0.7),
    glowDef('fireGlow', '#FFE3A0', 0.55),
    glowDef('moonGlow', '#FFF6D0', 0.5),
  );

  // twinkly stars, kept away from the moon and the shooting star
  const r = rng(606);
  const starPts = scatter(61, 34, { x: 16, y: 14, w: 768, h: 250 }, 46).filter(
    ([x, y]) => Math.hypot(x - MOON.x, y - MOON.y) > 100 && Math.hypot(x - 242, y - 84) > 76 && Math.hypot(x - FLAG.x, y - FLAG.y) > 56 && !(x > TENT.x - 70 && x < TENT.x + 70 && y > 220),
  );
  const stars = starPts.map(([x, y]) => star(x, y, 3.5 + r() * 3.5, '#FFF6C9', { outline: '#FFF6C9', width: 2, rot: r() * 40, opacity: 0.75 + r() * 0.25 })).join('');

  const sky =
    `<rect width="800" height="600" fill="${url('sky')}"/>` +
    glow(MOON.x, MOON.y, 170, 'moonGlow') +
    stars +
    sparkles(66, { x: 300, y: 30, w: 220, h: 160 }, 5, '#FFFFFF', 7, 60) +
    // the faint moonbow
    rainbow(400, 430, 372, 11, P.rainbow, 0.32) +
    sleepyMoon(MOON.x, MOON.y, 66, c.pick('moon', 'joy', 'sleepy') as Mood) +
    (c.on('shooting-star') ? shootingStar(SHOOT.x, SHOOT.y) : '');

  const land =
    path('M0 360C90 334 200 338 300 352C400 330 520 334 620 350C700 336 760 338 800 342V430H0Z', url('far')) +
    farTree(320, 352, 0.62, '#C7B6F0') +
    farTree(344, 356, 0.48, '#B3C9EE') +
    farTree(560, 344, 0.58, '#E6B9DE') +
    farTree(586, 348, 0.44, '#C7B6F0') +
    path('M0 410C130 392 300 396 440 404C580 414 700 398 800 392V600H0Z', url('ground')) +
    meadowDots(91, { x: 20, y: 418, w: 760, h: 50 }, 14, ['#FFFFFF', '#FFD3E6', '#FFF1A8', '#E2D6FF'], 2.8, 34) +
    tufts(92, { x: 20, y: 470, w: 760, h: 110 }, 12, '#5EA486', 1, 56) +
    candyTree(52, 440, 1.15, '#A9D9BE', '#FFF3A0') +
    candyTree(774, 392, 0.95, '#C2B2F2', '#FFE3F1');

  // tent + flag
  const tentFill = c.pick('tent', '#FFB0CF', '#9FD0FF');
  const minty = puffcorn({ x: TENT.x + 2, y: TENT.base - 2, s: 0.5, pose: 'sit', mood: 'sleepy', ...MINTY, noShadow: true });
  const tentArt =
    // guy ropes and pegs
    path(`M${TENT.x - 96} ${TENT.base - 146 * 0.36 - 50}L${TENT.x - 156} ${TENT.base + 6}M${TENT.x + 96} ${TENT.base - 146 * 0.36 - 50}L${TENT.x + 156} ${TENT.base + 6}`, 'none', { ...stroke('#FFF3E4', 2.4), opacity: 0.9 }) +
    rect(TENT.x - 160, TENT.base - 2, 8, 14, 3, P.wood, stroke(P.woodDeep, 2)) +
    rect(TENT.x + 152, TENT.base - 2, 8, 14, 3, P.wood, stroke(P.woodDeep, 2)) +
    path(`M${TENT.x} ${TENT.apex + 2}V${FLAG.y - 24}`, 'none', stroke(P.woodDeep, 4.4)) +
    circle(TENT.x, FLAG.y - 26, 5, P.gold, stroke(P.goldDeep, 2)) +
    tentFlag(c.pick('flag', 'triangle', 'heart')) +
    tent(tentFill, minty);

  const fire = campfire(FIRE.x, FIRE.y);

  const tillyArt = tilly({ x: 352, y: 568, s: 1.1, pose: 'hold', held: cocoa(), mood: 'joy', look: 1, flower: '#FFB8D6' });

  const pomi = puffcorn({ x: 604, y: 568, s: 1.15, flip: true, pose: 'sit', mood: 'joy', look: -1, scarf: '#B79BFF' });

  const boArt = bo({ x: 520, y: 236, s: 1.05, mood: 'happy', look: -1, flip: true, carry: paperLantern(0, 46, 0.62, '#FFE38F') });

  const flies = (c.on('fireflies') ? [...FIREFLIES, FIREFLY_4] : FIREFLIES).map(([x, y]) => firefly(x, y)).join('');

  const foreground =
    bush(70, 604, 0.9, '#88C9A4', '#FFF3A0', 6) +
    mushroom(MUSH.x, MUSH.y, c.pick('mushroom', 0.5, 0.92), '#C9B2FF', '#FFFFFF', 'sleepy') +
    mushroom(404, 598, 0.4, '#FFB8D6') +
    frog(760, 592, 0.72, '#A4E8A0', 'sleepy') +
    daisy(500, 606, 0.6, '#FFFFFF') +
    tulip(684, 606, 0.62, '#FFB0CC') +
    tulip(708, 606, 0.5, '#FFE38F') +
    flies +
    sparkle(300, 470, 5, '#FFF3B5') +
    sparkle(770, 500, 6, '#FFF3B5');

  return d + sky + land + tentArt + telescope(c.pick('scope', 1, -1) as 1 | -1) + fire + tillyArt + pomi + boArt + foreground;
}

export const level6: Level = {
  id: 'rv-6',
  title: 'Moonbeam Campout',
  findCount: 5,
  differences: [
    {
      id: 'tent',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'poly', points: [[TENT.x, TENT.apex - 6], [TENT.x + TENT.half + 10, TENT.base + 8], [TENT.x - TENT.half - 10, TENT.base + 8]] },
      label: 'Pink tent, blue tent',
      say: 'A pink tent… and a blue tent!',
    },
    {
      id: 'shooting-star',
      kind: 'add',
      theme: 'nature',
      hit: { type: 'circle', cx: 242, cy: 84, r: 62 },
      label: 'Shooting star or no star?',
      say: 'Whoosh! A shooting star! Make a wish!',
    },
    {
      id: 'moon',
      kind: 'expression',
      theme: 'emotions',
      hit: { type: 'circle', cx: MOON.x, cy: MOON.y, r: 74 },
      label: 'Happy moon, sleepy moon',
      say: 'A happy moon… and a sleepy moon! Yawn!',
    },
    {
      id: 'fireflies',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 30, y: 466, w: 180, h: 100 },
      label: '3 fireflies and 4 fireflies',
      say: 'Three fireflies… and four fireflies!',
      count: { a: FIREFLIES, b: [...FIREFLIES, FIREFLY_4] },
    },
    {
      id: 'flag',
      kind: 'shape',
      theme: 'shapes',
      hit: { type: 'circle', cx: FLAG.x, cy: FLAG.y, r: 36 },
      label: 'Triangle flag or heart flag?',
      say: 'A triangle flag… and a heart flag!',
    },
    // ---- extra candidates
    {
      id: 'mushroom',
      kind: 'size',
      theme: 'size',
      hit: { type: 'circle', cx: MUSH.x, cy: MUSH.y - 38, r: 46 },
      label: 'Small mushroom, big mushroom',
      say: 'A small mushroom… and a big mushroom!',
    },
    {
      id: 'scope',
      kind: 'direction',
      theme: 'left-right',
      hit: { type: 'circle', cx: SCOPE.x, cy: SCOPE.y - 10, r: 66 },
      label: 'Looking left or right?',
      say: 'The telescope looks right… and left!',
    },
  ],
  draw: drawCampout,
  sticker: {
    id: 'st-rv-6',
    name: 'Sleepy Moon',
    draw: () =>
      circle(100, 100, 92, '#FFF6D0', { opacity: 0.25 }) +
      sleepyMoon(96, 96, 66, 'sleepy') +
      star(160, 40, 12, P.lemon, { outline: P.lemonDeep, width: 2.6 }) +
      star(34, 152, 9, '#FFE3F1', { outline: '#E58BB5', width: 2.2 }) +
      sparkle(40, 44, 9, '#B79BFF') +
      sparkle(166, 158, 8, '#9FD0FF'),
  },
};
