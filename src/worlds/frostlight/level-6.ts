/**
 * Level 6 — Aurora Igloo Sleepover.
 * A calm, magical night: the big friendly igloo is cut open so we can peek inside, where
 * Luma, Pip and Pebble snuggle into blankets and sleeping bags under warm hanging lanterns.
 * Mochi naps in the soft snow outside, and aurora ribbons ripple over the moon and stars.
 * Themes: shapes, colours, counting, feelings, symmetry, weather and left & right.
 */
import type { Level, Point } from '../../core/types.ts';
import { P, circle, darken, defs, ellipse, g, lighten, linear, n, path, radial, rect, sparkle, star, stroke, url } from '../../art/kit.ts';
import { luma, mochi, pebble, pip } from './characters.ts';
import {
  F,
  aurora,
  crystalCluster,
  crystalTree,
  fallingSnow,
  farPine,
  frostDefs,
  glow,
  groundSparkles,
  lantern,
  moon,
  mug,
  pine,
  skyStars,
  snowBank,
  snowCloud,
  snowflake,
} from './props.ts';

/* igloo geometry */
const IX = 400;
const IB = 488; // igloo base on the snow
const ORX = 292;
const ORY = 272;
const IRX = 244;
const IRY = 226;
const FLOOR = 482; // where the friends sit

/* the friends inside */
const LU: Point = [254, FLOOR];
const PI: Point = [400, FLOOR];
const PE: Point = [548, FLOOR];

/* big gold stars (top right): 3 and 4 */
const STARS: Point[] = [
  [604, 70],
  [656, 44],
  [706, 74],
  [752, 46],
];

/* sky snowflake (right) with one short arm */
const FLAKE: Point = [702, 234];

/* Mochi napping outside (bottom left) */
const MO: Point = [140, 570];

/** y of the outer/inner dome edge at x (upper half-ellipse), or null outside. */
const domeY = (x: number, rx: number, ry: number): number => IB - ry * Math.sqrt(Math.max(0, 1 - ((x - IX) / rx) ** 2));

/** The igloo shell: ice blocks, cut-open front showing the warm inside. */
function igloo(): string {
  let s = '';
  // outer dome
  const outer = `M${IX - ORX} ${IB}A${ORX} ${ORY} 0 0 1 ${IX + ORX} ${IB}Z`;
  s += ellipse(IX, IB + 4, ORX + 20, 20, '#8E7CD6', { opacity: 0.2 });
  s += path(outer, url('l6Ice'), stroke(F.wallLine, 4.5));
  // block rows (horizontal) and staggered joints on the shell
  let rows = '';
  const rowYs = [452, 412, 372, 334, 298, 264, 236];
  rowYs.forEach((y, i) => {
    const hw = ORX * Math.sqrt(Math.max(0, 1 - ((IB - y) / ORY) ** 2));
    rows += `M${n(IX - hw + 4)} ${y}L${n(IX + hw - 4)} ${y}`;
    const prev = i === 0 ? IB : rowYs[i - 1];
    const step = 58;
    const off = i % 2 ? step / 2 : 0;
    for (let x = IX - 600 + off; x < IX + 600; x += step) {
      const top = domeY(x, ORX, ORY);
      if (top > y - 4) continue;
      rows += `M${n(x)} ${y + 2}L${n(x)} ${prev - 2}`;
    }
  });
  s += path(rows, 'none', { ...stroke(F.wallShade, 3), opacity: 0.9 });
  // shine along the top-left of the dome
  s += path(`M${IX - 250} ${IB - 120}Q${IX - 230} ${IB - 236} ${IX - 90} ${IB - 262}`, 'none', { ...stroke('#FFFFFF', 9), opacity: 0.7 });
  // cut face (ice thickness)
  const inner = `M${IX - IRX - 16} ${IB}A${IRX + 16} ${IRY + 16} 0 0 1 ${IX + IRX + 16} ${IB}Z`;
  s += path(inner, '#F2FAFF', stroke(F.iceLine, 3.5));
  // warm inside
  const room = `M${IX - IRX} ${IB}A${IRX} ${IRY} 0 0 1 ${IX + IRX} ${IB}Z`;
  s += path(room, url('l6Room'), stroke('#E7A77A', 3));
  // faint inner blocks on the back wall
  let back = '';
  [440, 396, 352, 310].forEach((y, i) => {
    const hw = IRX * Math.sqrt(Math.max(0, 1 - ((IB - y) / IRY) ** 2));
    back += `M${n(IX - hw + 10)} ${y}Q${IX} ${y - 14} ${n(IX + hw - 10)} ${y}`;
    for (let k = -3; k <= 3; k++) {
      const x = IX + k * 64 + (i % 2 ? 32 : 0);
      if (Math.abs(x - IX) > hw - 26) continue;
      back += `M${x} ${y + 3 - (i === 0 ? 0 : 0)}L${x} ${y + 34}`;
    }
  });
  s += path(back, 'none', { ...stroke('#F2B98C', 2.6), opacity: 0.55 });
  s += ellipse(IX, 400, 210, 130, url('fkGlow'), { opacity: 0.55 });
  return s;
}

/** Little entrance tunnel on the left of the igloo. */
function tunnel(): string {
  const x = IX - ORX + 4;
  return (
    path(`M${x - 88} ${IB}Q${x - 90} ${IB - 92} ${x - 20} ${IB - 96}Q${x + 30} ${IB - 96} ${x + 40} ${IB - 60}V${IB}Z`, url('l6Ice'), stroke(F.wallLine, 4)) +
    path(`M${x - 84} ${IB - 40}H${x + 38}M${x - 40} ${IB - 40}V${IB}M${x - 60} ${IB - 90}V${IB - 40}M${x} ${IB - 94}V${IB - 40}`, 'none', { ...stroke(F.wallShade, 3), opacity: 0.9 }) +
    path(`M${x - 76} ${IB}Q${x - 76} ${IB - 62} ${x - 40} ${IB - 62}Q${x - 6} ${IB - 62} ${x - 6} ${IB}Z`, url('l6Door'), stroke(F.wallLine, 3.5)) +
    ellipse(x - 41, IB - 8, 30, 10, url('fkGlow'), { opacity: 0.7 }) +
    path(`M${x - 80} ${IB - 92}Q${x - 70} ${IB - 102} ${x - 30} ${IB - 100}`, 'none', { ...stroke('#FFFFFF', 6), opacity: 0.8 })
  );
}

/** A round sleeping bag tucked around a friend sitting at (x, base). */
function sleepingBag(x: number, base: number, w: number, h: number, color: string, deco: 'stars' | 'dots'): string {
  const ln = darken(color, 0.3);
  const lt = lighten(color, 0.45);
  const top = base - h;
  let s = path(`M${x - w} ${base}Q${x - w - 6} ${top + 12} ${x - w + 10} ${top + 4}Q${x} ${top - 8} ${x + w - 10} ${top + 4}Q${x + w + 6} ${top + 12} ${x + w} ${base}Z`, color, stroke(ln, 3.5));
  // turned-down top band
  s += path(`M${x - w + 2} ${top + 22}Q${x - w - 2} ${top + 4} ${x - w + 12} ${top + 2}Q${x} ${top - 8} ${x + w - 12} ${top + 2}Q${x + w + 2} ${top + 4} ${x + w - 2} ${top + 22}Q${x} ${top + 12} ${x - w + 2} ${top + 22}Z`, lt, stroke(ln, 3));
  // zip and quilting
  s += path(`M${x + w * 0.55} ${top + 24}V${base - 4}`, 'none', { ...stroke(ln, 2.4), opacity: 0.6 });
  s += path(`M${x - w + 6} ${top + 46}Q${x} ${top + 38} ${x + w - 6} ${top + 46}`, 'none', { ...stroke(ln, 2.2), opacity: 0.35 });
  if (deco === 'stars') {
    s += star(x - w * 0.45, top + 40, 7, '#FFFFFF', { outline: '#FFFFFF', width: 2, opacity: 0.85 }) + star(x + w * 0.1, top + 56, 6, '#FFFFFF', { outline: '#FFFFFF', width: 2, opacity: 0.85 });
  } else {
    s += circle(x - w * 0.5, top + 38, 4, '#FFFFFF', { opacity: 0.8 }) + circle(x - w * 0.15, top + 54, 4, '#FFFFFF', { opacity: 0.8 }) + circle(x + w * 0.25, top + 36, 4, '#FFFFFF', { opacity: 0.8 });
  }
  s += path(`M${x - w + 10} ${top + 30}Q${x - w + 4} ${top + 50} ${x - w + 8} ${base - 8}`, 'none', { ...stroke('#FFFFFF', 4), opacity: 0.5 });
  return s;
}

/** Patchwork quilt over a lap. */
function quilt(x: number, base: number, w: number, h: number): string {
  const top = base - h;
  const cols = ['#FFD3A8', '#C9B6FF', '#A8E6CF', '#FFB8D6'];
  let patches = '';
  const pw = (w * 2) / 4;
  for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) patches += rect(x - w + i * pw, top + j * (h / 2), pw, h / 2, 0, cols[(i + j * 2) % 4]);
  const clip = `M${x - w} ${base}Q${x - w - 4} ${top + 4} ${x - w + 12} ${top}Q${x} ${top - 8} ${x + w - 12} ${top}Q${x + w + 4} ${top + 4} ${x + w} ${base}Z`;
  return (
    `<clipPath id="l6QuiltClip"><path d="${clip}"/></clipPath>` +
    g(patches + path(`M${x - w} ${top + h / 2}H${x + w}M${x - w + pw} ${top - 8}V${base}M${x} ${top - 8}V${base}M${x + pw} ${top - 8}V${base}`, 'none', { stroke: '#FFFFFF', 'stroke-width': 2.4, 'stroke-dasharray': '5 5', opacity: 0.85 }), { 'clip-path': 'url(#l6QuiltClip)' }) +
    path(clip, 'none', stroke('#C98AA6', 3.5))
  );
}

/** Hanging lantern on a string from the dome ceiling. */
function hangLantern(x: number, y: number, color: string): string {
  const top = domeY(x, IRX, IRY);
  return path(`M${x} ${n(top)}V${y - 10}`, 'none', stroke('#B98A6A', 2.4)) + lantern(x, y, 0.82, { color, glowR: 56 });
}

/** Fairy lights along the inside of the dome. */
function domeLights(): string {
  let d = '';
  let dots = '';
  const cols = ['#FFE07A', '#FFB0CF', '#A8E6FF', '#C9B6FF'];
  for (let i = 0; i <= 12; i++) {
    const t = 200 - i * (220 / 12); // angle degrees along the upper arc
    const a = (t * Math.PI) / 180;
    const x = IX + Math.cos(a) * (IRX - 18);
    const y = IB - 40 + -Math.abs(Math.sin(a)) * (IRY - 40);
    d += `${i ? 'L' : 'M'}${n(x)} ${n(y)}`;
    dots += circle(x, y + 6, 9, url('fkGlow')) + circle(x, y + 6, 4.2, cols[i % 4], stroke(darken(cols[i % 4], 0.3), 1.4));
  }
  return path(d, 'none', { ...stroke('#C99A78', 2), opacity: 0.8 }) + dots;
}

/** Big gold counting star with a soft halo. */
const bigStar = ([x, y]: Point): string => glow(x, y, 34, 'fkGlow', 0.9) + star(x, y, 21, '#FFE27A', { outline: P.goldDeep, width: 3.6, inner: 0.52 }) + circle(x - 5, y - 6, 3.4, '#FFFFFF', { opacity: 0.8 });

export const level6: Level = {
  id: 'fk-6',
  title: 'Aurora Igloo Sleepover',
  findCount: 5,
  differences: [
    {
      id: 'moon',
      kind: 'shape',
      theme: 'shapes',
      hit: { type: 'circle', cx: 110, cy: 92, r: 60 },
      label: 'Thin moon and round moon',
      say: 'A thin, curvy moon… and a big round moon!',
    },
    {
      id: 'bag',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'rect', x: 482, y: 394, w: 132, h: 96 },
      label: 'Pink bag and mint bag',
      say: "Pebble's sleeping bag is pink… and minty green!",
    },
    {
      id: 'stars',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 572, y: 18, w: 210, h: 88 },
      label: '3 stars and 4 stars',
      say: 'Three golden stars… and four golden stars!',
      count: { a: STARS.slice(0, 3), b: STARS },
    },
    {
      id: 'pip-face',
      kind: 'expression',
      theme: 'emotions',
      hit: { type: 'circle', cx: PI[0], cy: PI[1] - 106, r: 74 },
      label: 'Sleepy Pip and happy Pip',
      say: 'Pip is sleepy… and Pip is wide awake and happy!',
    },
    {
      id: 'flake',
      kind: 'shape',
      theme: 'symmetry',
      hit: { type: 'circle', cx: FLAKE[0], cy: FLAKE[1], r: 72 },
      label: '6 arms and 5 arms',
      say: 'Snowflakes match on both sides… this one lost an arm!',
    },
    // replay extras
    {
      id: 'cloud',
      kind: 'add',
      theme: 'weather',
      hit: { type: 'circle', cx: 400, cy: 104, r: 84 },
      label: 'Snow cloud or clear sky?',
      say: 'Here comes a fluffy snow cloud!',
    },
    {
      id: 'mochi',
      kind: 'direction',
      theme: 'left-right',
      hit: { type: 'rect', x: 56, y: 436, w: 170, h: 148 },
      label: 'Mochi faces left or right',
      say: 'Mochi turned the other way to sleep!',
    },
  ],
  draw(c) {
    let s = defs(
      frostDefs(),
      linear('l6sky', [
        [0, '#4E5BB8'],
        [0.3, '#7479CF'],
        [0.58, '#A895DD'],
        [0.8, '#E6B4D8'],
      ]),
      linear('l6Ice', [
        [0, '#F6FBFF'],
        [0.6, '#DCEEFF'],
        [1, '#BBD6F4'],
      ]),
      radial(
        'l6Room',
        [
          [0, '#FFF2D2'],
          [0.55, '#FFD7AE'],
          [1, '#F3AE8C'],
        ],
        0.5,
        0.75,
        0.7,
      ),
      linear('l6Door', [
        [0, '#FFC98A'],
        [1, '#FFE8B8'],
      ]),
      linear('l6Snow', [
        [0, '#F4F2FF'],
        [0.6, '#E7E5FA'],
        [1, '#D6D4F4'],
      ]),
    );
    s += rect(0, 0, 800, 600, 0, url('l6sky'));
    s += skyStars(66, 26, { x: 180, y: 12, w: 370, h: 190 }) + skyStars(67, 8, { x: 20, y: 170, w: 160, h: 120 }) + skyStars(68, 6, { x: 590, y: 130, w: 190, h: 60 });
    s += aurora(
      'l6au1',
      [
        [-20, 40],
        [160, 14],
        [340, 60],
        [540, 22],
        [820, 56],
      ],
      130,
      ['#9EF2D6', '#C6B3FF'],
      0.55,
    );
    s += aurora(
      'l6au2',
      [
        [-20, 110],
        [200, 88],
        [420, 128],
        [620, 84],
        [820, 112],
      ],
      100,
      ['#FFC3E1', '#A9D8FF'],
      0.42,
    );
    // moon (thin or round) with a sleepy face when round
    s += moon(110, 92, 42, c.on('moon'), '');
    // counting stars
    (c.on('stars') ? STARS : STARS.slice(0, 3)).forEach((p) => (s += bigStar(p)));
    if (c.on('cloud')) s += snowCloud(400, 92, 0.78, true, '#F7F5FF', '#D3CDF4');
    // sky snowflake with one short arm
    s += glow(FLAKE[0], FLAKE[1], 66, 'fkGlowBlue', 0.45) + snowflake(FLAKE[0], FLAKE[1], 58, { color: '#E4F3FF', line: '#5677CC', width: 9, glowId: false, tipColor: '#FFC6E2', missing: c.on('flake') ? [1] : [] });

    // far hills with tiny pines
    s += path('M0 330Q140 300 280 318T560 312T800 322V460H0Z', '#A99FE0');
    for (const [x, h] of [
      [24, 46],
      [52, 60],
      [84, 40],
      [716, 44],
      [746, 58],
      [776, 42],
    ] as const)
      s += farPine(x, 326, h, '#828CD0', '#E6E2FF');

    // snowfield
    s += path('M0 468Q200 452 400 470T800 462V600H0Z', url('l6Snow')) + path('M0 468Q200 452 400 470T800 462', 'none', { ...stroke('#A9A6E2', 3.5), opacity: 0.7 });
    s += pine(38, 486, 190) + crystalTree(764, 482, 176, 'lilac', { seed: 61 });

    // the igloo
    s += igloo();
    s += tunnel();
    s += domeLights();
    // floor rug
    s += ellipse(IX, FLOOR + 2, 214, 22, '#F7C6D9', stroke('#D58FAE', 3)) + ellipse(IX, FLOOR + 2, 190, 15, 'none', { ...stroke('#FFFFFF', 2.4), 'stroke-dasharray': '6 6', opacity: 0.8 });
    s += hangLantern(326, 300, '#9C86DA') + hangLantern(474, 300, '#F29AC0');

    // Luma with a blanket shawl and cocoa
    s += luma(LU[0], LU[1], { s: 0.9, pose: 'hold', mood: 'calm', scarf: '#B3EECB', holding: mug(0, -66, 0.8, '#9CC9FF', { marsh: 3, steam: false }), shadow: false });
    s += path(`M${LU[0] - 52} ${FLOOR}Q${LU[0] - 58} ${FLOOR - 32} ${LU[0] - 30} ${FLOOR - 36}Q${LU[0]} ${FLOOR - 42} ${LU[0] + 30} ${FLOOR - 36}Q${LU[0] + 58} ${FLOOR - 32} ${LU[0] + 52} ${FLOOR}Z`, '#C9B6FF', stroke('#8F7BD0', 3.5));
    s += path(`M${LU[0] - 44} ${FLOOR - 24}Q${LU[0]} ${FLOOR - 32} ${LU[0] + 44} ${FLOOR - 24}M${LU[0] - 46} ${FLOOR - 14}Q${LU[0]} ${FLOOR - 24} ${LU[0] + 46} ${FLOOR - 14}`, 'none', { ...stroke('#FFFFFF', 3), opacity: 0.6 });

    // Pip under a patchwork quilt
    s += pip(PI[0], PI[1], { s: 1.02, pose: c.pick('pip-face', 'hold', 'cheer'), mood: c.pick('pip-face', 'sleepy', 'joy'), scarf: P.pinkDeep, shadow: false });
    s += quilt(PI[0], FLOOR + 2, 62, 44);

    // Pebble snug in a sleeping bag with a nightcap
    s += pebble(PE[0], PE[1], { s: 1.0, mood: 'calm', hat: '#9CC9FF', hatStripe: '#FFFFFF', shadow: false });
    s += sleepingBag(PE[0], FLOOR + 2, 56, 74, c.pick('bag', '#FFA8CB', '#8EE0BC'), 'stars');

    // front snow lip of the cut-open floor
    {
      let d = `M${IX - IRX - 18} ${IB + 14}V${IB - 2}`;
      const segs = 8;
      const w = (2 * IRX + 36) / segs;
      for (let i = 0; i < segs; i++) d += `Q${n(IX - IRX - 18 + (i + 0.5) * w)} ${IB - 14} ${n(IX - IRX - 18 + (i + 1) * w)} ${IB - 2}`;
      d += `V${IB + 14}Z`;
      s += path(d, url('fkSnow'), stroke(F.snowLine, 3.5));
      s += path(`M${IX - 200} ${IB - 4}Q${IX - 100} ${IB - 10} ${IX} ${IB - 4}`, 'none', { ...stroke('#FFFFFF', 4), opacity: 0.8 });
    }

    // outside: mugs on a snowy step, sleepy glow
    s += ellipse(560, 548, 150, 26, url('fkGlow'), { opacity: 0.4 });
    s += mug(486, 552, 0.8, '#FFB0CF', { marsh: 2 }) + mug(530, 556, 0.8, '#B3EECB', { marsh: 3 });
    s += lantern(620, 516, 0.8, { color: '#9C86DA', hook: false, glowR: 50 });

    // Mochi napping in the snow (bottom left)
    s += mochi(MO[0], MO[1], { s: 0.86, mood: 'sleepy', hat: '#FFCF5C', scarf: false, flip: c.on('mochi') });

    // foreground framing
    s += snowBank([
      [806, 600, 56],
      [740, 618, 40],
    ]);
    s += crystalCluster(770, 590, 0.86, 'blue');
    s += path('M236 600Q262 566 318 572Q356 560 392 586Q404 594 408 600Z', url('fkSnow'), stroke(F.snowLine, 3.5));
    s += crystalCluster(330, 586, 0.6, 'pink');
    s += groundSparkles(64, 8, { x: 250, y: 520, w: 420, h: 60 });
    s += g(sparkle(268, 214, 8, '#FFFFFF') + sparkle(540, 232, 7, '#FFFFFF'));
    s += fallingSnow(69, 18, { x: 20, y: 150, w: 760, h: 300 }, { big: 4, opacity: 0.7 });
    return s;
  },
  sticker: {
    id: 'st-fk-6',
    name: 'Sleepy Pebble',
    draw: () =>
      defs(frostDefs()) +
      glow(100, 100, 92, 'fkGlowLilac', 0.9) +
      moon(150, 50, 24, false, '') +
      pebble(100, 176, { s: 1.06, mood: 'sleepy', hat: '#9CC9FF', hatStripe: '#FFFFFF', shadow: false }) +
      sleepingBag(100, 186, 62, 84, '#FFA8CB', 'stars') +
      sparkle(34, 60, 9) +
      sparkle(44, 120, 6) +
      sparkle(170, 110, 7),
  },
};
