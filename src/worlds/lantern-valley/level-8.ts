/**
 * Level 8 — Snowy Hot Springs.
 * Snow drifts down on a winter evening high in the mountains. Suki soaks in the steaming rock
 * pool with a towel folded on her head and a pot of tea floating by, while Ren and Kumo, snug in
 * knitted snow hats, chat at the edge. Dumpling has built a snow-panda by the path, the bathhouse
 * windows glow and paper lanterns sway between the snowy cloud pines.
 * Practises colours, shapes, feelings, counting, patterns, left & right and the seasons.
 */
import type { Level, Point } from '../../core/types.ts';
import type { Mood } from '../../art/kit.ts';
import { circle, darken, defs, ellipse, face, g, lighten, linear, n, path, rect, rng, shine, sparkle, stroke, url } from '../../art/kit.ts';
import { duckling, dumpling, kumo, ren, sparrow, suki } from './characters.ts';
import {
  V,
  bambooFence,
  cloudPine,
  fallingSnow,
  gardenRock,
  hotSpringBack,
  hotSpringFront,
  house,
  lanternPole,
  lanternCenter,
  paperLantern,
  sagPoint,
  mistyMountains,
  moon,
  parasol,
  place,
  softGlow,
  steamCurl,
  swirlCloud,
  teacup,
  teapot,
  valleyDefs,
  valleySky,
} from './props.ts';
import type { LanternOpts } from './props.ts';

/* ------------------------------------------------------------------ layout */

/** Where the snowfield starts (behind the spring). */
const SNOW_Y = 300;
/** The hot spring: water centre and width. */
const SPRING: [number, number, number] = [400, 446, 330];
/** Suki bathing (water point), her floating tea tray and the visiting duckling. */
const SUKI: [number, number, number] = [372, 462, 0.9];
const TRAY: [number, number] = [492, 462];
const DUCK: [number, number, number] = [282, 474, 0.95];
/** Moon in the evening sky. */
const MOON: [number, number, number] = [96, 70, 40];
/** Big snowy cloud pine on the left (snow on it is a difference). */
const PINE: [number, number, number] = [110, 408, 0.9];
/** The lantern rope from the pine to the bathhouse. */
const ROPE: [number, number, number, number, number] = [142, 224, 578, 240, 6];
const ROPE_S = 0.8;
/** Lantern slots along the rope (the fourth, by the bathhouse, only hangs in the changed picture). */
const ROPE_T = [0.3, 0.44, 0.58, 0.72];
const ROPE_LANTERNS: LanternOpts[] = [V.lanterns[0], V.lanterns[2], V.lanterns[3], V.lanterns[4]].map((color, i) => ({ color, lit: true, glow: false, cord: 8, shape: i % 2 ? 'oval' : 'round', pattern: (['flower', 'none', 'dots', 'waves'] as const)[i] }));
const ropeHook = (i: number): Point => sagPoint(...ROPE, ROPE_T[i]);
const lanternPts = (count: number): Point[] => ROPE_T.slice(0, count).map((_, i) => lanternCenter(...ropeHook(i), ROPE_S, ROPE_LANTERNS[i]));
/** Bathhouse at the back right. */
const HOUSE: [number, number, number] = [652, 326, 0.58];
/** Ren and Kumo at the edges of the pool, the parasol, Dumpling and his snow-panda. */
const REN: [number, number, number] = [184, 462, 0.55];
const KUMO: [number, number, number] = [598, 530, 0.58];
const PARASOL: [number, number, number] = [714, 498, 0.76];
const SNOWPANDA: [number, number, number] = [76, 590, 1];
const DUMPLING: [number, number, number] = [292, 598, 0.58];

/* ------------------------------------------------------------------ local helpers */

/** Gentle wavy line from x0 to x1 around y (path commands, starting with M). */
function wavy(x0: number, x1: number, y: number, amp: number, seed: number, seg = 6): string {
  const r = rng(seed);
  const step = (x1 - x0) / seg;
  let d = `M${n(x0)} ${n(y + (r() - 0.5) * amp)}`;
  for (let i = 0; i < seg; i++) d += `Q${n(x0 + step * (i + 0.5))} ${n(y + (r() - 0.5) * amp * 2)} ${n(x0 + step * (i + 1))} ${n(y + (r() - 0.5) * amp)}`;
  return d;
}

/** Snowfield from a wavy edge at y to the bottom of the picture, with soft blue hollows. */
function snowField(y: number, seed: number, amp = 10): string {
  const edge = wavy(-10, 810, y, amp, seed, 5);
  return path(`${edge}V610H-10Z`, url('l8Snow')) + path(edge, 'none', { ...stroke('#FFFFFF', 4), opacity: 0.95 });
}

/** Knitted snow hat with a folded rib brim and a pompom, sitting on a head top at (cx, top). */
function snowHat(cx: number, top: number, hw: number, color: string, stripe: string): string {
  const ln = darken(color, 0.34);
  const dome = `M${n(cx - hw)} ${n(top + 2)}C${n(cx - hw)} ${n(top - hw * 1.35)} ${n(cx + hw)} ${n(top - hw * 1.35)} ${n(cx + hw)} ${n(top + 2)}Z`;
  let a = path(dome, color, stroke(ln, 3));
  a += path(`M${n(cx - hw * 0.92)} ${n(top - hw * 0.42)}Q${n(cx)} ${n(top - hw * 0.62)} ${n(cx + hw * 0.92)} ${n(top - hw * 0.42)}`, 'none', stroke(stripe, hw * 0.22));
  a += path(dome, 'none', stroke(ln, 3));
  a += path(`M${n(cx - hw * 0.5)} ${n(top - hw * 0.7)}Q${n(cx - hw * 0.2)} ${n(top - hw * 0.9)} ${n(cx + hw * 0.1)} ${n(top - hw * 0.92)}`, 'none', { ...stroke('#FFFFFF', 2.6), opacity: 0.5 });
  a += rect(cx - hw - 3, top - 4, hw * 2 + 6, hw * 0.46, hw * 0.2, lighten(color, 0.25), stroke(ln, 2.8));
  let ribs = '';
  for (let i = 1; i < 8; i++) ribs += `M${n(cx - hw - 3 + ((hw * 2 + 6) * i) / 8)} ${n(top - 1)}v${n(hw * 0.4 - 6)}`;
  a += path(ribs, 'none', { ...stroke(ln, 1.6), opacity: 0.45 });
  a += circle(cx, top - hw * 1.08, hw * 0.34, '#FFFFFF', stroke(V.snowLine, 2.6)) + circle(cx - hw * 0.1, top - hw * 1.16, hw * 0.12, '#FFFFFF');
  return a;
}

/** A snow-panda (snowman with panda ears and eye patches) on (x, base). ≈ 90 wide × 135 tall at s = 1. */
function snowPanda(x: number, base: number, s: number, mood: Mood, bunny: boolean): string {
  const ln = V.snowLine;
  const patch = '#6B5F86';
  let a = ellipse(0, 0, 46, 8, '#8E86C8', { opacity: 0.18 });
  // twig arms
  const arms = 'M-30 -52L-62 -74M-50 -66L-58 -84M30 -52L64 -70M52 -64L66 -56';
  a += path(arms, 'none', stroke(V.barkLine, 6)) + path(arms, 'none', stroke(V.bark, 3));
  a += circle(0, -38, 40, '#FFFFFF', stroke(ln, 3.4)) + ellipse(10, -20, 26, 12, '#E7E4F8', { opacity: 0.8 });
  a += circle(0, -46, 4.4, patch) + circle(0, -30, 4.4, patch);
  if (bunny) for (const k of [-1, 1]) a += ellipse(k * 16, -150, 12, 28, '#FFFFFF', { ...stroke(ln, 3.2), transform: `rotate(${k * 14} ${k * 16} -150)` }) + ellipse(k * 16, -148, 5.6, 18, '#FFC4D8', { transform: `rotate(${k * 14} ${k * 16} -148)` });
  else a += circle(-24, -128, 11, patch, stroke(darken(patch, 0.3), 2.6)) + circle(24, -128, 11, patch, stroke(darken(patch, 0.3), 2.6));
  a += circle(0, -100, 32, '#FFFFFF', stroke(ln, 3.4));
  a += ellipse(-12, -101, 8.5, 10.5, patch, { transform: 'rotate(30 -12 -101)' }) + ellipse(12, -101, 8.5, 10.5, patch, { transform: 'rotate(-30 12 -101)' });
  a += circle(-11, -102, 5.8, '#FFFFFF') + circle(11, -102, 5.8, '#FFFFFF');
  a += face({ x: 0, y: -102, s: 0.62, mood, gap: 18, blush: false });
  a += ellipse(-22, -88, 5, 3, '#FFB3C8', { opacity: 0.7 }) + ellipse(22, -88, 5, 3, '#FFB3C8', { opacity: 0.7 });
  a += path('M-4 -95Q0 -93 4 -95Q4 -91 0 -90Q-4 -91 -4 -95Z', patch);
  // a little knitted scarf
  a += path('M-26 -76Q0 -64 26 -76L28 -68Q0 -54 -28 -68Z', '#86DDB0', stroke(darken('#86DDB0', 0.32), 2.4)) + path('M12 -66L16 -44L26 -46L22 -68Z', '#86DDB0', stroke(darken('#86DDB0', 0.32), 2.4));
  a += shine(-14, -118, 9, 5, -30, 0.9) + shine(-18, -58, 10, 6, -30, 0.7);
  return place(a, x, base, s);
}

/** Puffy snow blanket on the bathhouse roof (house-local, 1 storey, before scaling) plus icicles. */
function roofSnow(): string {
  const cap = 'M-104 -112C-96 -136 -80 -160 -66 -166H66C80 -160 96 -136 104 -112Q94 -104 84 -114Q72 -102 60 -116Q46 -106 32 -118Q18 -108 4 -120Q-10 -108 -24 -118Q-38 -106 -52 -116Q-64 -104 -76 -114Q-90 -102 -104 -112Z';
  let a = path(cap, '#FFFFFF', stroke(V.snowLine, 3)) + path('M-80 -144Q-60 -164 -30 -164', 'none', { ...stroke('#FFFFFF', 4), opacity: 0.9 });
  a += path('M-74 -168Q0 -182 74 -168L72 -160H-72Z', '#FFFFFF', stroke(V.snowLine, 2.6));
  let ice = '';
  for (const [ix, len] of [
    [-112, 16],
    [-84, 10],
    [-58, 14],
    [58, 12],
    [86, 16],
    [112, 10],
  ] as const)
    ice += `M${ix - 4} -94L${ix} ${-94 + len}L${ix + 4} -94Z`;
  a += path(ice, '#EAF6FF', stroke('#A9CBEA', 1.8));
  return a;
}

/** A big folded bath towel (local to Suki's head, centred on its middle). */
function towel(color: string): string {
  const ln = darken(color, 0.34);
  const st = lighten(color, 0.6);
  return (
    path('M-36 -10Q-36 -16 -30 -16H30Q36 -16 36 -10V10Q36 16 30 16H-30Q-36 16 -36 10Z', color, stroke(ln, 2.8)) +
    path('M-36 -4H36M-36 3H36', 'none', stroke(st, 3)) +
    path('M30 16Q40 20 38 30L30 30Z', color, stroke(ln, 2.4)) +
    path('M-26 -16V16M26 -16V16', 'none', { ...stroke(ln, 1.6), opacity: 0.4 }) +
    path('M-28 -11Q-12 -15 4 -13', 'none', { ...stroke('#FFFFFF', 2.6), opacity: 0.6 })
  );
}

/** Floating wooden tray with a teapot and `cups` little cups (centre of the tray on the water). */
function teaTray(x: number, y: number, cups: number): string {
  let a = ellipse(x, y + 4, 56, 9, '#FFFFFF', { opacity: 0.55 });
  a += rect(x - 48, y - 8, 96, 12, 4, V.wood, stroke(V.woodLine, 2.6)) + path(`M${x - 42} ${y - 4}H${x + 42}`, 'none', { ...stroke('#FFFFFF', 2), opacity: 0.5 });
  a += teapot(x - 18, y - 6, 0.36, { color: '#FFB8C8', pattern: 'blossom', steam: true });
  for (let i = 0; i < cups; i++) a += teacup(x + 14 + i * 14, y - 6, 0.44, { color: ['#FFFFFF', '#E3F2FF', '#FFF2C8'][i] });
  return a;
}

/** Wooden wash bucket on the snow, on (x, base). */
function bucket(x: number, base: number): string {
  const c = V.wood;
  const ln = V.woodLine;
  let a = ellipse(x, base, 26, 5, '#8E86C8', { opacity: 0.18 });
  a += path(`M${x - 22} ${base - 34}L${x - 18} ${base}H${x + 18}L${x + 22} ${base - 34}Z`, c, stroke(ln, 2.6));
  a += path(`M${x - 21} ${base - 24}H${x + 21}M${x - 19} ${base - 8}H${x + 19}`, 'none', stroke(V.gold, 3.4));
  a += ellipse(x, base - 34, 22, 6, darken(c, 0.12), stroke(ln, 2.4)) + ellipse(x, base - 36, 18, 5, '#FFFFFF');
  a += path(`M${x - 12} ${base - 38}Q${x - 2} ${base - 50} ${x + 10} ${base - 40}`, '#9FD8F0', stroke('#6FAED0', 2));
  return a;
}

/* ------------------------------------------------------------------ level */

export const level8: Level = {
  id: 'lv-8',
  title: 'Snowy Hot Springs',
  findCount: 5,
  bigCount: 9,
  differences: [
    {
      id: 'duck',
      kind: 'add',
      theme: 'nature',
      hit: { type: 'circle', cx: 286, cy: 452, r: 36 },
      label: 'Duckling or no duckling?',
      say: 'A little duckling paddles over for a warm swim!',
    },
    {
      id: 'towel',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'rect', x: 334, y: 344, w: 84, h: 56 },
      label: 'Pink towel or blue towel?',
      say: "Suki's towel is pink… and blue!",
    },
    {
      id: 'moon',
      kind: 'shape',
      theme: 'shapes',
      hit: { type: 'circle', cx: MOON[0], cy: MOON[1], r: 46 },
      label: 'Round moon or crescent?',
      say: 'A big round moon… and a thin crescent moon!',
    },
    {
      id: 'pine',
      kind: 'remove',
      theme: 'seasons',
      hit: { type: 'rect', x: 18, y: 208, w: 178, h: 136 },
      label: 'Snowy pine or green pine?',
      say: 'This pine tree is covered in snow… and this one is green!',
    },
    {
      id: 'snowpanda',
      kind: 'shape',
      theme: 'shapes',
      hit: { type: 'rect', x: 36, y: 406, w: 78, h: 76 },
      label: 'Panda ears or bunny ears?',
      say: 'A snow-panda… and a snow-bunny!',
    },
    // big-kid set
    {
      id: 'lanterns',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 248, y: 226, w: 234, h: 104 },
      label: '3 lanterns and 4 lanterns',
      say: 'Three lanterns… and four glowing lanterns!',
      count: { a: lanternPts(3), b: lanternPts(4) },
    },
    {
      id: 'kumo',
      kind: 'position',
      theme: 'position',
      hit: { type: 'rect', x: 524, y: 402, w: 122, h: 96 },
      label: 'Wing up or wing down?',
      say: 'Kumo keeps his wings down… and lifts one up to wave!',
    },
    {
      id: 'ren',
      kind: 'direction',
      theme: 'left-right',
      hit: { type: 'rect', x: 126, y: 356, w: 112, h: 116 },
      label: 'Tail left or tail right?',
      say: "Ren's fluffy tail is on this side… and on that side!",
    },
    {
      id: 'parasol',
      kind: 'pattern',
      theme: 'patterns',
      hit: { type: 'rect', x: 656, y: 382, w: 126, h: 62 },
      label: 'Stripes or rings?',
      say: 'The paper umbrella has stripes… and rings!',
    },
  ],
  draw(c) {
    let s = defs(
      valleyDefs(),
      linear('l8Snow', [
        [0, '#FFFFFF'],
        [0.5, '#F6F2FF'],
        [1, '#E4DEF6'],
      ]),
      linear('l8Hill', [
        [0, '#FBF6FF'],
        [1, '#E9E1F6'],
      ]),
    );

    /* evening sky, moon, snowy peaks */
    s += valleySky({ time: 'sunset' });
    s += moon(MOON[0], MOON[1], MOON[2], { full: !c.on('moon'), mood: c.on('moon') ? false : 'calm' });
    for (const [x, y, r] of [
      [236, 40, 6],
      [520, 30, 5],
      [760, 60, 6],
      [380, 92, 4],
    ] as const)
      s += sparkle(x, y, r, '#FFF6D6', 0.9);
    s += mistyMountains(268, { time: 'sunset', seed: 5, layers: 1, height: 0.68 });
    s += swirlCloud(330, 64, 0.46, { opacity: 0.85, shade: '#F1DDF0' }) + swirlCloud(640, 92, 0.4, { opacity: 0.8, flip: true, shade: '#F1DDF0' });
    // soft snowy hills behind the spring
    s += path(`${wavy(-10, 810, 262, 18, 4, 4)}V320H-10Z`, url('l8Hill')) + path(wavy(-10, 810, 262, 18, 4, 4), 'none', { ...stroke('#FFFFFF', 3), opacity: 0.8 });
    s += cloudPine(530, 290, 0.32, { pads: 3, snow: true, shadow: false }) + cloudPine(300, 284, 0.28, { pads: 3, snow: true, shadow: false, flip: true });
    s += cloudPine(214, 300, 0.24, { pads: 3, snow: true, shadow: false }) + cloudPine(468, 286, 0.22, { pads: 2, snow: true, shadow: false, flip: true });

    /* the snowfield, bathhouse, fence and the right-hand pine */
    s += snowField(SNOW_Y, 7, 12);
    s += softGlow(HOUSE[0], HOUSE[1] - 50, 110, '#FFE7A0', 0.7);
    s += house(HOUSE[0], HOUSE[1], HOUSE[2], { lit: true, curtain: '#8EC8FF', windows: 'round', plants: false, lanterns: [V.lanterns[0], V.lanterns[0]] });
    s += place(roofSnow(), HOUSE[0], HOUSE[1], HOUSE[2]);
    s += cloudPine(770, 380, 0.56, { pads: 4, snow: true, flip: true });
    s += bambooFence(250, 470, 372, 52, { posts: 7 });
    s += path('M242 330q20 -8 40 -2t40 0t40 -2t40 0t40 -2t40 0t14 0', 'none', { ...stroke('#FFFFFF', 5) });

    /* the big snowy pine on the left, with sparrows on its branch */
    s += cloudPine(PINE[0], PINE[1], PINE[2], { pads: 4, snow: !c.on('pine') });
    s += sparrow(40, 300, 0.5, { scarf: '#FF9EC4' }) + sparrow(62, 296, 0.46, { flip: true });

    /* the lantern rope from the pine to the bathhouse */
    {
      const [x0, y0, x1, y1, sag] = ROPE;
      s += path(`M${x0} ${y0}Q${(x0 + x1) / 2} ${(y0 + y1) / 2 + sag * 2} ${x1} ${y1}`, 'none', stroke('#A98BB0', 2.6));
      for (let i = 0; i < c.pick('lanterns', 3, 4); i++) s += paperLantern(...ropeHook(i), ROPE_S, ROPE_LANTERNS[i]);
    }

    /* the hot spring with Suki, her tea tray and maybe a visiting duckling */
    const [wx, wy, ww] = SPRING;
    s += hotSpringBack(wx, wy, ww, { time: 'sunset', snow: true, steam: 0 });
    s += suki(SUKI[0], SUKI[1], { s: SUKI[2], pose: 'bathe', mood: 'calm', towel: false, water: '#D7F6F1' });
    s += place(g(towel(c.pick('towel', '#FF9EC4', '#8EC8FF')), { transform: 'translate(4 -104) rotate(-8)' }), SUKI[0], SUKI[1], SUKI[2]);
    s += teaTray(TRAY[0], TRAY[1], 2);
    if (c.on('duck')) s += duckling(DUCK[0], DUCK[1], DUCK[2], { swim: true, mood: 'joy' });
    s += hotSpringFront(wx, wy, ww, { time: 'sunset', snow: true, steam: 4 });
    s += steamCurl(320, 404, 0.7, { opacity: 0.6 }) + steamCurl(456, 410, 0.64, { flip: true, opacity: 0.6 });

    /* Ren and Kumo in their snow hats, the parasol and the bucket */
    s += parasol(PARASOL[0], PARASOL[1], PARASOL[2], { color: V.red, accent: '#FFF4D6', pattern: c.pick('parasol', 'panels', 'rings'), rot: 6 });
    s += kumo(KUMO[0], KUMO[1], { s: KUMO[2], pose: c.pick('kumo', 'stand', 'wave'), mood: 'happy', look: -0.6, flip: true, scarf: '#B9A2FF' });
    s += place(snowHat(34, -210, 22, '#B9A2FF', '#FFFFFF'), KUMO[0], KUMO[1], KUMO[2], true);
    const renFlip = c.on('ren');
    s += ren(REN[0], REN[1], { s: REN[2], pose: 'wave', mood: 'joy', scarf: '#FFD66B', flip: renFlip });
    s += place(snowHat(0, -150, 30, V.red, '#FFFFFF'), REN[0], REN[1], REN[2], renFlip);
    s += bucket(560, 556);
    s += lanternPole(760, 598, 110, { color: V.lanterns[1], lit: true, side: -1, shape: 'tall', pattern: 'waves', s: 0.6 });

    /* Dumpling and his snow-panda */
    s += snowPanda(SNOWPANDA[0], SNOWPANDA[1], SNOWPANDA[2], 'joy', c.on('snowpanda'));
    s += dumpling(DUMPLING[0], DUMPLING[1], { s: DUMPLING[2], pose: 'hold', mood: 'happy', look: -0.8, scarf: '#86DDB0', holding: circle(0, -52, 16, '#FFFFFF', stroke(V.snowLine, 3)) });
    s += place(snowHat(0, -154, 36, '#86DDB0', '#FFFFFF'), DUMPLING[0], DUMPLING[1], DUMPLING[2]);
    for (const [x, y, r] of [
      [370, 590, 11],
      [392, 592, 9],
      [382, 576, 9],
    ] as const)
      s += circle(x, y, r, '#FFFFFF', stroke(V.snowLine, 2.6));
    s += gardenRock(470, 598, 60, 24, { snow: true }) + gardenRock(190, 600, 54, 20, { snow: true, flip: true });

    /* falling snow over everything */
    s += fallingSnow(18, 46, { x: 10, y: 10, w: 780, h: 580 }, { big: 6 });
    return s;
  },
  sticker: {
    id: 'st-lv-8',
    name: 'Cosy Bath Suki',
    draw: () =>
      defs(valleyDefs()) +
      circle(100, 100, 84, '#E7F6FA', { opacity: 0.9 }) +
      hotSpringBack(100, 140, 140, { snow: true, steam: 0 }) +
      suki(100, 146, { pose: 'bathe', s: 0.78, mood: 'calm', towel: false, water: '#D7F6F1' }) +
      place(g(towel('#FF9EC4'), { transform: 'translate(4 -104) rotate(-8)' }), 100, 146, 0.78) +
      hotSpringFront(100, 140, 140, { snow: true, steam: 2 }) +
      sparkle(30, 44, 8) +
      sparkle(172, 52, 7) +
      circle(160, 24, 3, '#FFFFFF') +
      circle(40, 96, 2.6, '#FFFFFF'),
  },
};
