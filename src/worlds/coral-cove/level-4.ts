/**
 * Level 4 — Inky's Secret Sea Cave.
 * Behind a curtain of sea grass, Inky the octopus has turned a glowing sea cave into a cosy
 * home and art studio: shells strung along the walls, starfish pictures in shell frames, a
 * pearl lamp and an easel where Inky is busy painting. Marina and Coral have come to visit,
 * Pinch peeks in at the doorway and jellyfish glow softly in the water outside.
 * Practises counting (arms, stripes), colours, shapes and feelings.
 */
import type { Level, Point } from '../../core/types.ts';
import { circle, darken, defs, ellipse, g, lighten, linear, n, path, radial, range, rect, shine, sparkle, stroke, url } from '../../art/kit.ts';
import { coralFish, inky, marina, pinch, tinyFish } from './characters.ts';
import {
  R,
  anemone,
  bubble,
  bubbleTrail,
  bubbles,
  farReef,
  jellyfish,
  kelp,
  pearl,
  reefDefs,
  reefRock,
  sand,
  scallop,
  seaGrass,
  shell,
  softGlow,
  spiralShell,
  sshadow,
  starfish,
  tubeCoral,
  urchin,
  water,
} from './props.ts';
import type { ShellKind } from './props.ts';

/* ------------------------------------------------------------------ layout */

/** Rock outline (outer) and the cave mouth (inner opening). */
const ROCK = 'M14 572C-2 330 92 90 300 68C360 62 430 60 490 68C700 92 752 300 730 572Z';
const MOUTH = 'M98 566C88 330 180 150 372 146C566 142 654 330 646 566Z';

/** Inky: ground point x, y and scale. */
const INKY: [number, number, number] = [372, 570, 1.36];
const INKY_COLOR = '#C9A6FF';

/** Scene points of Inky's arm tips (for counting badges); pose 'wave' raises the last arm. */
function inkyTips(count: number): Point[] {
  const [x, y, s] = INKY;
  return range(count).map((i) => {
    if (i === count - 1) return [n(x + 74 * s), n(y - 112 * s)] as Point;
    const t = i / (count - 1);
    const ex = -78 + 156 * t;
    const ey = -8 - (i % 2 === 0 ? 0 : 6);
    return [n(x + (ex + (i % 2 === 0 ? 2 : 0)) * s), n(y + ey * s - 4)] as Point;
  });
}

const MARINA: [number, number, number] = [216, 572, 0.98];
const LAMP: [number, number] = [128, 560];
const PEARL: [number, number, number] = [LAMP[0], 368, 21];
const PIC_A: [number, number, number, number] = [252, 292, 88, 84]; // starfish picture (cx, cy, w, h)
const WALL_SHELL: [number, number] = [494, 252];
const FISH: [number, number, number] = [366, 320, 1.0];
const stripePts = (k: number): Point[] => ([[-24, 2], [-26, -6, 14]][k - 2] ?? []).map((sx) => [FISH[0] + sx * FISH[2], FISH[1]] as Point);
const EASEL: [number, number] = [528, 566];
const JELLY: [number, number, number] = [76, 146, 0.8];
const PINCH: [number, number, number] = [700, 606, 1.46];

/* ------------------------------------------------------------------ local helpers */

/** The cave: big lumpy rock with a warm, glowing room inside. */
function grotto(): string {
  let s = sshadow(372, 572, 380, 16, 0.2);
  s += path(ROCK, url('c4Rock'), stroke(R.rockLine, 4.5));
  // rock texture: soft ledges, pits and a shine from the upper left
  s += path('M60 300Q90 250 140 214M610 150Q680 200 704 270M200 92Q260 76 320 74', 'none', { ...stroke('#FFFFFF', 6), opacity: 0.35 });
  s += path('M40 450Q60 400 70 360M690 360Q710 420 712 480M440 84Q520 86 580 110', 'none', { ...stroke(R.rockDeep, 3.5), opacity: 0.45 });
  for (const [x, y, rx, ry] of [
    [54, 400, 9, 12],
    [44, 470, 6, 8],
    [700, 420, 8, 11],
    [688, 330, 6, 8],
    [250, 100, 7, 5],
    [520, 96, 9, 6],
    [612, 130, 6, 4.5],
  ] as const)
    s += ellipse(x, y, rx, ry, R.rockLine, { opacity: 0.35 });
  // soft lighter patches and barnacles so the big rock never looks flat
  for (const [x, y, rx, ry] of [
    [60, 300, 16, 26],
    [690, 250, 14, 22],
    [150, 140, 22, 12],
    [600, 120, 20, 10],
  ] as const)
    s += ellipse(x, y, rx, ry, '#FFFFFF', { opacity: 0.16 });
  for (const [x, y] of [
    [70, 520],
    [84, 500],
    [674, 512],
    [690, 492],
    [700, 516],
  ] as const)
    s += circle(x, y, 6, '#EDE9FF', stroke(R.rockLine, 2.4)) + circle(x, y, 2.2, R.rockLine, { opacity: 0.6 });
  s += starfish(58, 410, 20, R.peach, { rot: -16 }) + starfish(694, 380, 18, R.lemon, { rot: 20 });
  s += scallop(686, 168, 0.55, R.coral, { rot: 30 }) + spiralShell(46, 232, 0.6, R.mint, { rot: -20 });
  // moss caps and little reef dwellers on top of the cave
  s += path('M170 120C220 82 300 70 372 68C450 66 540 76 600 112Q560 104 520 108Q470 96 420 102Q372 92 320 102Q270 96 230 112Q200 110 170 120Z', R.mint, stroke(R.mintDeep, 3));
  s += tubeCoral(252, 98, 0.5, R.lemon, { tubes: 4 }) + anemone(470, 92, 0.6, R.coral) + seaGrass(560, 108, 0.6, R.kelp, 4) + seaGrass(330, 84, 0.5, R.mint, 3);
  // the room inside
  s += path(MOUTH, url('c4Den'), stroke(darken(R.rock, 0.42), 4.5));
  s += path(MOUTH, 'none', { ...stroke('#8E7CCB', 16), opacity: 0.18 });
  // back-wall rock bumps
  s += path('M150 330Q200 300 236 316M520 300Q570 290 610 330M300 196Q340 184 380 190', 'none', { ...stroke('#FFFFFF', 4), opacity: 0.35 });
  // sandy floor of the room with a woven sea-grass rug
  s += path('M100 500Q370 468 644 500L646 566H98Z', url('c4Floor'));
  s += path('M100 500Q370 468 644 500', 'none', { ...stroke('#E7BF95', 3), opacity: 0.7 });
  return s;
}

/** Woven round rug on the cave floor. */
function rug(cx: number, cy: number, rx: number, ry: number): string {
  let s = ellipse(cx, cy, rx, ry, '#B8E8C4', stroke('#5CAE86', 3.5));
  s += ellipse(cx, cy, rx * 0.78, ry * 0.72, 'none', { ...stroke('#FFFFFF', 4), 'stroke-dasharray': '10 8', opacity: 0.8 });
  s += ellipse(cx, cy, rx * 0.5, ry * 0.45, '#FFD6E2', stroke('#E59AB1', 3));
  return s;
}

/** Pearl lamp: a twisty coral stand, an open clam and a big pearl that glows when lit. */
function pearlLamp(x: number, base: number, lit: boolean): string {
  const [px, py, pr] = PEARL;
  let s = '';
  if (lit) {
    s += softGlow(px, py - 4, 68, '#FFE27A', 2.4);
    for (const ang of [-150, -120, -90, -60, -30, 180, 0]) {
      const a = (ang * Math.PI) / 180;
      s += path(`M${n(px + Math.cos(a) * 30)} ${n(py - 4 + Math.sin(a) * 30)}L${n(px + Math.cos(a) * 50)} ${n(py - 4 + Math.sin(a) * 50)}`, 'none', { ...stroke('#FFE27A', 5), opacity: 0.9 });
    }
  }
  s += sshadow(x, base, 30, 6, 0.25);
  // base + twisty stem
  s += path(`M${x - 26} ${base}Q${x - 24} ${base - 16} ${x} ${base - 18}Q${x + 24} ${base - 16} ${x + 26} ${base}Z`, R.coral, stroke(R.coralDeep, 3.5));
  const stem = `M${x} ${base - 16}C${x - 18} ${base - 60} ${x + 18} ${base - 100} ${x - 4} ${base - 140}C${x - 12} ${base - 156} ${x} ${base - 166} ${x} ${py + 16}`;
  s += path(stem, 'none', stroke(darken(R.peach, 0.34), 13)) + path(stem, 'none', stroke(R.peach, 7));
  s += path(`M${x - 6} ${base - 60}Q${x - 20} ${base - 76} ${x - 26} ${base - 92}`, 'none', stroke(darken(R.peach, 0.34), 9)) + path(`M${x - 6} ${base - 60}Q${x - 20} ${base - 76} ${x - 26} ${base - 92}`, 'none', stroke(R.peach, 4));
  s += circle(x - 26, base - 94, 6, lighten(R.peach, 0.45), stroke(darken(R.peach, 0.34), 2.6));
  // clam cradle: back half (open lid) and front bowl
  const cl = darken('#FFC9DA', 0.32);
  s += path(`M${px - 34} ${py + 6}C${px - 40} ${py - 34} ${px - 16} ${py - 50} ${px} ${py - 50}C${px + 16} ${py - 50} ${px + 40} ${py - 34} ${px + 34} ${py + 6}Z`, '#FFC9DA', stroke(cl, 3.5));
  for (const dx of [-20, -8, 8, 20]) s += path(`M${px} ${py + 2}L${px + dx} ${py - 40}`, 'none', { ...stroke(cl, 2), opacity: 0.45 });
  s += lit ? pearl(px, py - 4, pr, '#FFEC8A') + circle(px, py - 4, pr - 6, '#FFFBE0', { opacity: 0.9 }) : pearl(px, py - 4, pr, '#D9D2EE');
  s += path(`M${px - 36} ${py + 2}C${px - 30} ${py + 22} ${px + 30} ${py + 22} ${px + 36} ${py + 2}Q${px} ${py + 10} ${px - 36} ${py + 2}Z`, '#FFDCE6', stroke(cl, 3.5));
  s += shine(px - 22, py + 8, 6, 2.6, -10, 0.6);
  if (lit) s += sparkle(px - 30, py - 40, 7, '#FFFBE0') + sparkle(px + 32, py - 30, 6, '#FFFBE0') + sparkle(px + 4, py - 64, 5, '#FFFBE0');
  return s;
}

/** A picture in a shell-trimmed frame hanging from a little pin. */
function picture(cx: number, cy: number, w: number, h: number, content: string, frame: string, bg: string): string {
  const fl = darken(frame, 0.34);
  const x0 = cx - w / 2;
  const y0 = cy - h / 2;
  let s = path(`M${cx - 20} ${y0 + 2}L${cx} ${y0 - 18}L${cx + 20} ${y0 + 2}`, 'none', stroke(R.woodLine, 2.6)) + circle(cx, y0 - 18, 4, R.gold, stroke(R.goldDeep, 2));
  s += rect(x0 + 4, y0 + 6, w, h, 10, '#6C5AA8', { opacity: 0.18 });
  s += rect(x0, y0, w, h, 10, frame, stroke(fl, 3.5));
  s += rect(x0 + 9, y0 + 9, w - 18, h - 18, 6, bg, stroke(fl, 2.6));
  s += content;
  for (const [fx, fy] of [
    [x0 + 4, y0 + 4],
    [x0 + w - 4, y0 + 4],
    [x0 + 4, y0 + h - 4],
    [x0 + w - 4, y0 + h - 4],
  ])
    s += circle(fx, fy, 6, lighten(frame, 0.4), stroke(fl, 2.4));
  return s;
}

/** Sea-grass curtain hanging down one side of the cave mouth, tied back with a pearl string. */
function curtain(side: -1 | 1): string {
  const cx = 372;
  const m = (x: number) => n(cx + side * (x - cx));
  const top = [
    [112, 330],
    [130, 270],
    [160, 220],
    [200, 186],
    [236, 168],
  ];
  const tie: [number, number] = [118, 388];
  let s = '';
  // the curtain silhouette
  const d = `M${m(top[0][0])} ${top[0][1]}C${m(108)} 300 ${m(170)} 190 ${m(236)} 168C${m(214)} 240 ${m(170)} 330 ${m(tie[0] + 12)} ${tie[1]}C${m(150)} 420 ${m(168)} 456 ${m(176)} 490L${m(162)} 480L${m(150)} 494L${m(138)} 480L${m(124)} 494L${m(112)} 480L${m(104)} 490C${m(100)} 450 ${m(102)} 420 ${m(tie[0] - 8)} ${tie[1]}C${m(104)} 370 ${m(104)} 350 ${m(top[0][0])} ${top[0][1]}Z`;
  s += path(d, url('c4Grass'), stroke(R.kelpLine, 3.5));
  // blades
  s += path(`M${m(130)} 280Q${m(150)} 340 ${m(124)} 386M${m(162)} 228Q${m(170)} 320 ${m(130)} 388M${m(200)} 192Q${m(190)} 300 ${m(136)} 390M${m(116)} 400Q${m(130)} 440 ${m(124)} 484M${m(130)} 400Q${m(150)} 440 ${m(150)} 486M${m(140)} 398Q${m(166)} 440 ${m(168)} 482`, 'none', { ...stroke(R.kelpDeep, 2.4), opacity: 0.6 });
  s += path(`M${m(150)} 214Q${m(150)} 280 ${m(126)} 340`, 'none', { ...stroke('#FFFFFF', 3), opacity: 0.45 });
  // pearl string tie-back
  s += path(`M${m(98)} ${tie[1] - 2}Q${m(122)} ${tie[1] + 10} ${m(142)} ${tie[1] - 4}`, 'none', stroke('#E59AB1', 4));
  for (const k of [0, 1, 2, 3]) s += pearl(m(100 + k * 13), tie[1] + 2 + (k === 1 || k === 2 ? 3 : 0), 4.6);
  s += scallop(m(144), tie[1] - 4, 0.42, R.coral);
  return s;
}

/** Shell bunting strung along the top of the cave room. */
function shellGarland(): string {
  const x0 = 200;
  const x1 = 544;
  const y = 190;
  const sag = 40;
  const at = (t: number): [number, number] => [x0 + (x1 - x0) * t, y + 4 * sag * t * (1 - t) * 0.5 + 0];
  let s = path(`M${x0} ${y}Q${(x0 + x1) / 2} ${y + sag} ${x1} ${y}`, 'none', stroke('#B57C55', 2.6));
  s += circle(x0, y, 4, R.gold, stroke(R.goldDeep, 2)) + circle(x1, y, 4, R.gold, stroke(R.goldDeep, 2));
  const items: Array<[number, string, 'scallop' | 'spiral' | 'pearl']> = [
    [0.1, R.coral, 'scallop'],
    [0.22, R.lemon, 'pearl'],
    [0.34, R.lilac, 'spiral'],
    [0.46, '#9FD3FF', 'scallop'],
    [0.58, R.peach, 'pearl'],
    [0.7, R.mint, 'scallop'],
    [0.82, P_PINK, 'spiral'],
    [0.92, R.lemon, 'pearl'],
  ];
  for (const [t, col, kind] of items) {
    const [x, yy] = at(t);
    if (kind === 'pearl') s += pearl(x, yy + 7, 5.5);
    else if (kind === 'scallop') s += scallop(x, yy + 13, 0.5, col, { rot: 180 });
    else s += spiralShell(x, yy + 12, 0.46, col, { rot: 90 });
  }
  return s;
}
const P_PINK = '#FFB8D6';

/** Inky's easel with a painting of a sunny island. */
function easel(x: number, base: number): string {
  const wl = R.woodLine;
  let s = sshadow(x, base, 44, 6, 0.22);
  s += path(`M${x - 34} ${base}L${x - 6} ${base - 190}M${x + 34} ${base}L${x + 6} ${base - 190}M${x} ${base - 150}L${x + 6} ${base - 4}`, 'none', stroke(wl, 9)) + path(`M${x - 34} ${base}L${x - 6} ${base - 190}M${x + 34} ${base}L${x + 6} ${base - 190}M${x} ${base - 150}L${x + 6} ${base - 4}`, 'none', stroke(R.wood, 4.5));
  s += rect(x - 46, base - 92, 92, 10, 4, R.wood, stroke(wl, 3));
  // canvas
  const cx0 = x - 42;
  const cy0 = base - 186;
  s += rect(cx0, cy0, 84, 92, 4, '#FFFDF6', stroke('#CDB9A0', 3));
  s += rect(cx0 + 6, cy0 + 6, 72, 48, 2, '#BFEAFB');
  s += circle(cx0 + 60, cy0 + 20, 9, R.lemon, stroke(R.lemonDeep, 2));
  s += path(`M${cx0 + 6} ${cy0 + 54}V${cy0 + 44}Q${cx0 + 24} ${cy0 + 38} ${cx0 + 42} ${cy0 + 44}T${cx0 + 78} ${cy0 + 44}V${cy0 + 54}Z`, '#8FDDE3');
  s += path(`M${cx0 + 14} ${cy0 + 46}Q${cx0 + 30} ${cy0 + 32} ${cx0 + 46} ${cy0 + 46}Z`, '#FFE2B8', stroke('#E7BF95', 1.6));
  s += path(`M${cx0 + 30} ${cy0 + 40}Q${cx0 + 28} ${cy0 + 26} ${cx0 + 34} ${cy0 + 18}`, 'none', stroke(R.woodDeep, 2.6)) + path(`M${cx0 + 34} ${cy0 + 18}q-10 -2 -14 6M${cx0 + 34} ${cy0 + 18}q10 -4 14 4M${cx0 + 34} ${cy0 + 18}q-2 -8 -10 -10`, 'none', stroke('#6FD6A4', 3));
  s += path(`M${cx0 + 10} ${cy0 + 64}Q${cx0 + 30} ${cy0 + 58} ${cx0 + 50} ${cy0 + 64}T${cx0 + 74} ${cy0 + 62}`, 'none', stroke('#FF9DB4', 4));
  s += path(`M${cx0 + 12} ${cy0 + 76}Q${cx0 + 36} ${cy0 + 70} ${cx0 + 70} ${cy0 + 78}`, 'none', stroke('#C9AEFF', 4));
  return s;
}

/** Paintbrush held at (x, y) pointing up-right, with a pink tip. */
function brush(x: number, y: number): string {
  return g(
    path('M-4 18L-2 -20H2L4 18Z', R.lemon, stroke(R.lemonDeep, 2.4)) + rect(-3.5, -30, 7, 11, 2, '#C8CEE8', stroke('#7F86B0', 2)) + path('M-3.5 -30Q-4 -40 0 -48Q4 -40 3.5 -30Z', '#FF7F9E', stroke('#C9566F', 2)),
    { transform: `translate(${x} ${y}) rotate(48)` },
  );
}

/** Little "pop!" surprise lines around a head centred on (x, y). */
function popLines(x: number, y: number): string {
  let d = '';
  for (const ang of [-155, -130, -50, -25]) {
    const a = (ang * Math.PI) / 180;
    d += `M${n(x + Math.cos(a) * 70)} ${n(y + Math.sin(a) * 70)}L${n(x + Math.cos(a) * 84)} ${n(y + Math.sin(a) * 84)}`;
  }
  return path(d, 'none', stroke('#7A5FC0', 5)) + path(d, 'none', stroke('#FFFFFF', 1.6));
}

/** Little paint pots and a palette by the easel. */
function paintPots(x: number, base: number): string {
  let s = '';
  [
    ['#FF7F9E', -22],
    ['#7FC8FF', 0],
    ['#FFC35C', 22],
  ].forEach(([col, dx]) => {
    const px = x + Number(dx);
    const c = String(col);
    s += sshadow(px, base, 13, 3, 0.2) + path(`M${px - 11} ${base - 22}L${px - 9} ${base}H${px + 9}L${px + 11} ${base - 22}Z`, '#E9F6FF', stroke('#8EA6C8', 2.6)) + ellipse(px, base - 22, 11, 4, c, stroke(darken(c, 0.3), 2.2));
  });
  return s;
}

/** Wall-shell colour pair and kind for the shell difference. */
const wallShell = (kind: ShellKind): string => shell(WALL_SHELL[0], WALL_SHELL[1], 1.55, kind === 'scallop' ? R.peach : R.lilac, kind, kind === 'scallop' ? 0 : -8);

/* ------------------------------------------------------------------ level */

export const level4: Level = {
  id: 'cc-4',
  title: "Inky's Secret Sea Cave",
  findCount: 5,
  differences: [
    {
      id: 'lamp',
      kind: 'remove',
      theme: 'memory',
      hit: { type: 'ellipse', cx: LAMP[0], cy: 400, rx: 70, ry: 128 },
      label: 'Lamp on or lamp off?',
      say: 'The pearl lamp is glowing… and the lamp is off!',
    },
    {
      id: 'jelly',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'circle', cx: JELLY[0], cy: JELLY[1] + 18, r: 58 },
      label: 'Pink jelly and mint jelly',
      say: 'A pink jellyfish… and a mint green jellyfish!',
    },
    {
      id: 'picture',
      kind: 'shape',
      theme: 'symmetry',
      hit: { type: 'rect', x: PIC_A[0] - 40, y: PIC_A[1] - 38, w: 80, h: 76 },
      label: 'Starfish with 5 or 6 arms?',
      say: 'This starfish has five arms… and this one has six!',
    },
    {
      id: 'stripes',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'ellipse', cx: FISH[0] + 4, cy: FISH[1], rx: 62, ry: 44 },
      label: '2 stripes and 3 stripes',
      say: 'Coral has two stripes… and three stripes!',
      count: { a: stripePts(2), b: stripePts(3) },
    },
    {
      id: 'arms',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 248, y: 470, w: 250, h: 104 },
      label: '8 arms and 7 arms',
      say: 'Let’s count Inky’s arms. Eight… and seven!',
      count: { a: inkyTips(8), b: inkyTips(7) },
    },
    // replay extras
    {
      id: 'shell',
      kind: 'shape',
      theme: 'shapes',
      hit: { type: 'circle', cx: WALL_SHELL[0] - 2, cy: WALL_SHELL[1] + 2, r: 46 },
      label: 'Scallop or spiral shell?',
      say: 'A fan-shaped scallop… and a curly spiral shell!',
    },
    {
      id: 'pinch',
      kind: 'expression',
      theme: 'emotions',
      hit: { type: 'ellipse', cx: PINCH[0], cy: PINCH[1] - 86, rx: 84, ry: 64 },
      label: 'Happy Pinch or surprised?',
      say: 'Pinch is laughing… and Pinch is surprised!',
    },
  ],
  draw(c) {
    let s = defs(
      reefDefs(),
      radial('c4Den', [
        [0, '#FFF1DD'],
        [0.45, '#FAD9E6'],
        [0.8, '#D9C3F0'],
        [1, '#B5A0E2'],
      ], 0.5, 0.62, 0.62),
      linear('c4Rock', [
        [0, '#DCD8F8'],
        [0.6, '#C2BAEC'],
        [1, '#A79DDD'],
      ]),
      linear('c4Floor', [
        [0, '#FCE3C6'],
        [1, '#F4CDA4'],
      ]),
      linear('c4Grass', [
        [0, '#A6EBCB'],
        [1, '#7FD3A8'],
      ], 0, 0, 1, 0),
    );

    // the sea outside
    s += water({ surface: 34, rays: 4, seed: 6 });
    s += farReef(470, { color: '#A3D8E3', seed: 7, height: 60 });
    s += sand(536, { seed: 14, wave: 10 });
    s += kelp(28, 560, 280, { seed: 4 }) + kelp(772, 560, 300, { seed: 9, color: R.mint });

    // outside jellies (behind the rock edge) with their own soft glow
    s += softGlow(JELLY[0], JELLY[1] + 10, 52, '#FFF3E0', 1.1);
    s += jellyfish(JELLY[0], JELLY[1], JELLY[2], c.pick('jelly', '#FFB8D6', '#9FEBC6'), { tentacles: 4, spots: true, mood: 'happy' });
    s += softGlow(748, 196, 46, '#EDE4FF', 1.1);
    s += jellyfish(748, 186, 0.66, R.lilac, { tentacles: 3, mood: 'sleepy', flip: true });
    s += bubbles(5, 6, { x: 150, y: 20, w: 520, h: 30 }, { min: 3, max: 6, opacity: 0.8 });

    // the cave and its glowing room
    s += grotto();
    s += circle(372, 380, 230, url('rfGlow'), { opacity: 0.35 });
    s += shellGarland();

    // wall art
    const arms = c.pick('picture', 5, 6);
    s += picture(PIC_A[0], PIC_A[1], PIC_A[2], PIC_A[3], starfish(PIC_A[0], PIC_A[1] + 2, 31, R.coral, { arms, mood: 'happy' }), R.gold, '#DDF6FA');
    s += wallShell(c.pick('shell', 'scallop', 'spiral'));

    // curtains, lamp and easel
    s += curtain(-1) + curtain(1);
    s += rug(380, 540, 190, 24);
    s += pearlLamp(LAMP[0], LAMP[1], !c.on('lamp'));
    s += easel(EASEL[0], EASEL[1]);
    s += paintPots(584, 562);

    // the friends
    s += coralFish(FISH[0], FISH[1], { s: FISH[2], stripes: c.pick('stripes', 2, 3), mood: 'joy', bow: R.lemon });
    s += marina(MARINA[0], MARINA[1], { s: MARINA[2], mood: 'love', flower: R.brights[1] });
    s += inky(INKY[0], INKY[1], { s: INKY[2], arms: c.pick('arms', 8, 7), pose: 'wave', mood: 'joy', color: INKY_COLOR, bow: R.brights[0] });
    s += brush(INKY[0] + 74 * INKY[2] + 6, INKY[1] - 112 * INKY[2] - 4);

    // Pinch peeking in at the doorway, behind a little rock
    s += pinch(PINCH[0], PINCH[1], { s: PINCH[2], pose: 'hold', mood: c.pick('pinch', 'joy', 'surprised'), look: -1 });
    if (c.on('pinch')) s += popLines(PINCH[0], PINCH[1] - 58);
    s += reefRock(714, 634, 180, 58, { moss: R.mint });

    // foreground
    s += seaGrass(40, 600, 0.9, R.kelp, 5) + urchin(560, 600, 0.45, R.lilacDeep) + scallop(470, 588, 0.6, R.coral, { rot: -10 }) + starfish(270, 590, 16, R.lemon, { rot: 14 });
    s += tinyFish(660, 52, 0.7, '#9FD3FF') + tinyFish(690, 66, 0.6, R.lemon);
    s += bubbleTrail(306, 420, 3, 0.8, 4) + bubble(470, 140, 5, 0.9);
    s += sparkle(250, 470, 6, '#FFFBE0') + sparkle(470, 300, 5, '#FFFBE0');
    return s;
  },
  sticker: {
    id: 'st-cc-4',
    name: 'Artist Inky',
    draw: () =>
      defs(reefDefs()) +
      circle(100, 104, 90, url('rfGlow'), { opacity: 0.8 }) +
      inky(92, 182, { s: 1.0, pose: 'wave', mood: 'joy', bow: R.brights[0], shadow: false }) +
      brush(92 + 74 + 6, 182 - 112 - 4) +
      starfish(160, 160, 20, R.coral, { rot: 10 }) +
      scallop(34, 168, 0.7, R.peach, { rot: -12 }) +
      sparkle(40, 60, 8, '#FFF3C8') +
      sparkle(176, 44, 6),
  },
};
