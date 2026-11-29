/**
 * Level 6 — Paint & Pattern Art Class.
 * Story: it's art day at the Academy! Plinky paints a big smiley friend on her easel, Tumtum
 * mixes a rainbow of paint pots, Lolo paints stripes and little Fizz watches from the sunny
 * window sill. Finished pictures dry on a washing line.
 */
import type { Level, Point } from '../../core/types.ts';
import { P, circle, darken, defs, ellipse, face, g, heart, lighten, line, linear, n, path, puff, radial, rect, shine, sparkle, star, stroke, url, cloud, rainbow } from '../../art/kit.ts';
import { fizz, lolo, plinky, tumtum } from './characters.ts';
import { bunting, checkerFloor, dust, patternDef, sagPoint } from './props.ts';

/* ---------------------------------------------------------------- local art */

/** A paintbrush pointing along `deg` (0 = up) from its handle end (x, y). */
function brush(x: number, y: number, deg: number, tip: string, len = 70, handle = P.wood): string {
  const hl = darken(handle, 0.4);
  return g(
    line(0, 0, 0, -len * 0.62, hl, 9) +
      line(0, 0, 0, -len * 0.62, handle, 4.5) +
      rect(-5.5, -len * 0.74, 11, 14, 3, '#D9D3EC', stroke('#9C8BBE', 2.5)) +
      path(`M-6 ${-len * 0.74}Q-9 ${-len * 0.9} 0 ${-len - 4}Q9 ${-len * 0.9} 6 ${-len * 0.74}Z`, tip, stroke(darken(tip, 0.35), 2.5)),
    { transform: `translate(${n(x)} ${n(y)}) rotate(${n(deg)})` },
  );
}

/** Tip point of `brush()`. */
function brushTip(x: number, y: number, deg: number, len = 70): Point {
  const a = (deg * Math.PI) / 180;
  const d = len * 0.88;
  return [n(x + Math.sin(a) * d), n(y - Math.cos(a) * d)];
}

const JAR_X = 474;
const JAR_Y = 226;
const BRUSH_COLS = ['#FF8FB8', '#FFD24D', '#7FC4FF', '#8FDDA8'];
const angles = (k: number): number[] => (k === 3 ? [-22, 0, 22] : [-27, -9, 9, 27]);

/** Glass jar with brushes on the window sill. */
function brushJar(k: number): string {
  const a = angles(k);
  const brushes = a.map((d, i) => brush(JAR_X, JAR_Y - 10, d, BRUSH_COLS[i % BRUSH_COLS.length], 74)).join('');
  return (
    brushes +
    path(`M${JAR_X - 22} ${JAR_Y - 44}L${JAR_X - 20} ${JAR_Y - 4}Q${JAR_X} ${JAR_Y + 4} ${JAR_X + 20} ${JAR_Y - 4}L${JAR_X + 22} ${JAR_Y - 44}Z`, '#DDF3FF', { ...stroke('#8FB9E0', 3.5), opacity: 0.92 }) +
    path(`M${JAR_X - 20} ${JAR_Y - 20}Q${JAR_X} ${JAR_Y - 14} ${JAR_X + 20} ${JAR_Y - 20}L${JAR_X + 20} ${JAR_Y - 4}Q${JAR_X} ${JAR_Y + 4} ${JAR_X - 20} ${JAR_Y - 4}Z`, '#B8E2FF', { opacity: 0.85 }) +
    ellipse(JAR_X, JAR_Y - 44, 22, 5, '#EEF8FF', stroke('#8FB9E0', 3)) +
    rect(JAR_X - 14, JAR_Y - 38, 5, 26, 2.5, '#fff', { opacity: 0.7 })
  );
}

/** A paint pot: a little tub brimming with paint, a drip down the front. (x, y) = bottom centre. */
function paintPot(x: number, y: number, color: string): string {
  const lc = darken(color, 0.38);
  return (
    ellipse(x, y + 2, 22, 5, P.ink, { opacity: 0.12 }) +
    path(`M${x - 18} ${y - 38}L${x - 15} ${y - 4}Q${x} ${y + 2} ${x + 15} ${y - 4}L${x + 18} ${y - 38}Z`, color, stroke(lc, 3.5)) +
    path(`M${x - 17} ${y - 24}Q${x} ${y - 18} ${x + 17} ${y - 24}`, 'none', stroke(lighten(color, 0.45), 4)) +
    ellipse(x, y - 38, 18, 6, lighten(color, 0.2), stroke(lc, 3)) +
    ellipse(x - 4, y - 39, 8, 2.5, lighten(color, 0.55)) +
    path(`M${x + 6} ${y - 34}Q${x + 7} ${y - 22} ${x + 10} ${y - 20}Q${x + 13} ${y - 22} ${x + 12} ${y - 33}Z`, lighten(color, 0.1), stroke(lc, 2.2)) +
    rect(x - 12, y - 32, 4, 20, 2, '#fff', { opacity: 0.55 })
  );
}

/** A paint splat on the floor. */
function splat(x: number, y: number, r: number, color: string): string {
  const lc = darken(color, 0.25);
  const blobs: Array<[number, number, number]> = [
    [x, y, r],
    [x - r * 0.75, y - r * 0.2, r * 0.5],
    [x + r * 0.7, y - r * 0.32, r * 0.55],
    [x + r * 0.45, y + r * 0.45, r * 0.45],
    [x - r * 0.45, y + r * 0.42, r * 0.42],
    [x + r * 0.05, y - r * 0.62, r * 0.42],
  ];
  return (
    g(puff(blobs, color, lc, 3), { transform: `translate(${n(x)} ${n(y)}) scale(1 0.55) translate(${n(-x)} ${n(-y)})` }) +
    ellipse(x - r * 1.35, y - r * 0.45, r * 0.16, r * 0.1, color, stroke(lc, 2)) +
    ellipse(x + r * 1.4, y + r * 0.1, r * 0.13, r * 0.08, color, stroke(lc, 2)) +
    ellipse(x - r * 0.25, y - r * 0.12, r * 0.3, r * 0.1, '#fff', { opacity: 0.45 })
  );
}

/** Wooden A-frame easel. (cx, top) = top of the mast; legs land on floorY. */
function easel(cx: number, top: number, floorY: number, ledgeY: number, half: number): string {
  const wl = P.woodDeep;
  const leg = (x1: number, y1: number, x2: number, y2: number) => line(x1, y1, x2, y2, darken(wl, 0.15), 13) + line(x1, y1, x2, y2, P.wood, 7);
  return (
    ellipse(cx, floorY + 4, half + 30, 9, P.ink, { opacity: 0.12 }) +
    leg(cx, top + 20, cx, floorY - 30) +
    leg(cx - 8, top, cx - half, floorY) +
    leg(cx + 8, top, cx + half, floorY) +
    circle(cx, top + 4, 8, P.wood, stroke(wl, 3)) +
    rect(cx - half * 0.9, ledgeY, half * 1.8, 14, 5, P.wood, stroke(wl, 3.5)) +
    // a crossbar near the floor
    line(cx - half * 0.76, floorY - 60, cx + half * 0.76, floorY - 60, darken(wl, 0.15), 10) +
    line(cx - half * 0.76, floorY - 60, cx + half * 0.76, floorY - 60, P.wood, 5)
  );
}

/** Painted canvas frame. */
function canvasBoard(x: number, y: number, w: number, h: number, inner: string): string {
  return (
    rect(x + 6, y + 8, w, h, 6, P.ink, { opacity: 0.12 }) +
    rect(x, y, w, h, 6, '#FFFDF8', stroke('#D8C2A6', 5)) +
    inner +
    rect(x, y, w, h, 6, 'none', stroke('#D8C2A6', 5))
  );
}

/** A clearly sad face: worried brows (inner ends raised), a frown and a tear. */
function sadFace(x: number, y: number, s: number): string {
  const gap = 14 * s;
  const sw = 2.8 * s;
  const eye = (ex: number) => ellipse(ex, y + 1 * s, 5.6 * s, 7 * s, P.ink) + circle(ex + 1.8 * s, y - 2 * s, 2.4 * s, '#fff');
  return (
    ellipse(x - gap - 9 * s, y + 9.5 * s, 6.8 * s, 4.2 * s, P.blush, { opacity: 0.45 }) +
    ellipse(x + gap + 9 * s, y + 9.5 * s, 6.8 * s, 4.2 * s, P.blush, { opacity: 0.45 }) +
    eye(x - gap) +
    eye(x + gap) +
    path(`M${n(x - gap - 6 * s)} ${n(y - 10 * s)}L${n(x - gap + 5 * s)} ${n(y - 15 * s)}M${n(x + gap + 6 * s)} ${n(y - 10 * s)}L${n(x + gap - 5 * s)} ${n(y - 15 * s)}`, 'none', stroke(P.ink, sw)) +
    path(`M${n(x - 8 * s)} ${n(y + 18 * s)}Q${n(x)} ${n(y + 10 * s)} ${n(x + 8 * s)} ${n(y + 18 * s)}`, 'none', stroke(P.ink, sw)) +
    path(`M${n(x + gap + 1 * s)} ${n(y + 8 * s)}Q${n(x + gap - 3 * s)} ${n(y + 14 * s)} ${n(x + gap + 1 * s)} ${n(y + 16 * s)}Q${n(x + gap + 5 * s)} ${n(y + 14 * s)} ${n(x + gap + 1 * s)} ${n(y + 8 * s)}Z`, '#8FCBFF', stroke('#5B95E6', 1.5 * s))
  );
}

/** The face painting (left easel). */
function facePainting(sad: boolean): string {
  const x = 56;
  const y = 112;
  const w = 162;
  const h = 154;
  const cx = x + w / 2;
  const cy = y + h / 2 + 4;
  const inner =
    rect(x + 4, y + 4, w - 8, h - 8, 4, '#E2F3FF') +
    path(`M${x + 4} ${y + h - 34}Q${cx} ${y + h - 56} ${x + w - 4} ${y + h - 30}V${y + h - 4}H${x + 4}Z`, '#C9EEC9') +
    star(x + 22, y + 24, 9, '#FFE27A', { width: 2 }) +
    star(x + w - 22, y + 26, 7, '#FFB8D6', { width: 2 }) +
    // a painted monster friend
    path(`M${cx - 34} ${cy - 40}Q${cx - 46} ${cy - 70} ${cx - 30} ${cy - 74}Q${cx - 24} ${cy - 58} ${cx - 18} ${cy - 50}Z`, '#B79BFF', stroke('#7E60D8', 3.5)) +
    path(`M${cx + 34} ${cy - 40}Q${cx + 46} ${cy - 70} ${cx + 30} ${cy - 74}Q${cx + 24} ${cy - 58} ${cx + 18} ${cy - 50}Z`, '#B79BFF', stroke('#7E60D8', 3.5)) +
    circle(cx, cy, 56, '#FFE48A', stroke('#DDA22C', 4)) +
    shine(cx - 24, cy - 26, 14, 8, -35, 0.55) +
    (sad ? sadFace(cx, cy - 8, 2.05) : face({ x: cx, y: cy - 8, s: 2.05, mood: 'joy', gap: 14 })) +
    // brush-stroke marks
    path(`M${x + 14} ${y + 64}q8 -8 16 0`, 'none', stroke('#9CC9FF', 4)) +
    path(`M${x + w - 30} ${y + 74}q8 -8 16 0`, 'none', stroke('#FF9FC6', 4));
  return canvasBoard(x, y, w, h, inner);
}

/** Lolo's stripe painting: pink, yellow, pink, yellow… one stripe may break the pattern. */
const STRIPE = { x: 566, y: 172, w: 144, h: 116 };
function stripePainting(broken: boolean): string {
  const { x, y, w, h } = STRIPE;
  const sw = (w - 8) / 6;
  const cols = ['#FF9FC6', '#FFE27A', '#FF9FC6', broken ? '#FF9FC6' : '#FFE27A', '#FF9FC6', '#FFE27A'];
  let stripes = '';
  cols.forEach((col, i) => {
    const sx = x + 4 + i * sw;
    stripes += rect(sx + 2, y + 10, sw - 4, h - 20, 6, col, stroke(darken(col, 0.18), 2.5));
  });
  return canvasBoard(x, y, w, h, rect(x + 4, y + 4, w - 8, h - 8, 4, '#FFF7FB') + stripes + sparkle(x + w - 14, y + 16, 7, '#fff'));
}

/** A picture pinned to the drying line with two clothes pegs. */
function hangingPicture(px: number, py: number, art: string, paper: string, tilt: number): string {
  const peg = (x: number) => rect(x - 4, py - 10, 8, 20, 3, '#FFB8D6', stroke(P.pinkDeep, 2.2));
  return g(
    rect(px - 32 + 3, py + 4, 64, 72, 4, P.ink, { opacity: 0.1 }) +
      rect(px - 32, py, 64, 72, 4, paper, stroke('#D8C2A6', 3)) +
      art +
      peg(px - 20) +
      peg(px + 20),
    { transform: `rotate(${tilt} ${px} ${py})` },
  );
}

/** Painter's palette held in a hand. */
const palette =
  (deg: number): ((hx: number, hy: number) => string) =>
  (hx, hy) =>
    g(
      path('M-34 -6Q-36 -30 -8 -32Q22 -34 34 -16Q42 0 26 6Q14 8 14 18Q12 30 -8 28Q-32 26 -34 -6Z', '#F3D3AE', stroke(P.woodDeep, 3.5)) +
        circle(-18, -14, 6.5, '#FF7FB0') +
        circle(-2, -22, 6.5, '#FFD24D') +
        circle(16, -20, 6.5, '#7FC4FF') +
        circle(26, -6, 6, '#8FDDA8') +
        circle(-20, 8, 6, '#B79BFF') +
        ellipse(2, 8, 6, 5, '#E3BE94'),
      { transform: `translate(${n(hx)} ${n(hy)}) rotate(${deg})` },
    );

/** Painter's beret for Plinky (local coords). */
const BERET =
  ellipse(-6, -214, 46, 16, '#FF7FB0', { ...stroke('#C24E86', 4), transform: 'rotate(-10 -6 -214)' }) +
  path('M-46 -206Q-8 -196 34 -222', 'none', stroke('#E8609A', 4)) +
  path('M-8 -228Q-6 -246 4 -244', 'none', stroke('#C24E86', 6)) +
  ellipse(-22, -222, 12, 5, '#fff', { opacity: 0.45, transform: 'rotate(-14 -22 -222)' });

/** Window with a sunny sky view. */
function bigWindow(): string {
  const x = 288;
  const y = 44;
  const w = 220;
  const h = 170;
  const r = w / 2;
  const top = `M${x} ${y + h}V${y + r}A${r} ${r * 0.62} 0 0 1 ${x + w} ${y + r}V${y + h}Z`;
  return (
    path(top, '#FFFFFF', stroke('#C9A7E8', 16)) +
    path(top, url('view6')) +
    rainbow(x + w / 2 + 30, y + h + 30, 120, 13, P.rainbow, 0.85) +
    cloud(x + 58, y + 92, 0.42) +
    cloud(x + 170, y + 128, 0.36) +
    circle(x + 170, y + 66, 18, '#FFE27A', stroke(P.goldDeep, 3)) +
    path(`M${x} ${y + h - 30}Q${x + 60} ${y + h - 52} ${x + 120} ${y + h - 34}Q${x + 180} ${y + h - 54} ${x + w} ${y + h - 36}V${y + h}H${x}Z`, '#B8EBA6') +
    path(`M${x + w / 2} ${y + 34}V${y + h}M${x} ${y + 120}H${x + w}`, 'none', stroke('#FFFFFF', 8)) +
    path(top, 'none', stroke('#B48CD9', 4)) +
    path(`M${x + w / 2} ${y + 34}V${y + h}M${x} ${y + 120}H${x + w}`, 'none', { ...stroke('#C9A7E8', 2), opacity: 0.8 }) +
    path(`M${x + 24} ${y + 60}L${x + 60} ${y + 26}M${x + 26} ${y + 84}L${x + 80} ${y + 30}`, 'none', { ...stroke('#fff', 6), opacity: 0.5 }) +
    // sill
    rect(x - 22, y + h, w + 44, 18, 7, '#F7B5D2', stroke('#E07FAE', 3.5))
  );
}

const BRUSH_A: Point[] = angles(3).map((d) => brushTip(JAR_X, JAR_Y - 10, d, 74));
const BRUSH_B: Point[] = angles(4).map((d) => brushTip(JAR_X, JAR_Y - 10, d, 74));

/* ---------------------------------------------------------------- the level */

export const level6: Level = {
  id: 'mp-6',
  title: 'Paint & Pattern Art Class',
  findCount: 5,
  differences: [
    {
      id: 'painting-face',
      kind: 'expression',
      theme: 'emotions',
      hit: { type: 'circle', cx: 137, cy: 186, r: 70 },
      label: 'Happy face and sad face',
      say: 'The painted friend is happy… and sad! Can you make a happy face?',
    },
    {
      id: 'pot',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'circle', cx: 460, cy: 422, r: 34 },
      label: 'Green pot and pink pot',
      say: 'A green paint pot… and a pink paint pot!',
    },
    {
      id: 'brushes',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'circle', cx: JAR_X, cy: 176, r: 54 },
      label: '3 brushes and 4 brushes',
      say: 'One, two, three brushes… and four brushes!',
      count: { a: BRUSH_A, b: BRUSH_B },
    },
    {
      id: 'stripes',
      kind: 'pattern',
      theme: 'patterns',
      hit: { type: 'rect', x: STRIPE.x - 6, y: STRIPE.y - 6, w: STRIPE.w + 12, h: STRIPE.h + 12 },
      label: 'Yellow stripe or pink stripe',
      say: 'Pink, yellow, pink, yellow… one stripe broke the pattern!',
    },
    {
      id: 'picture',
      kind: 'shape',
      theme: 'shapes',
      hit: { type: 'circle', cx: 660, cy: 88, r: 46 },
      label: 'Heart picture, star picture',
      say: 'A picture of a heart… and a picture of a star!',
    },
    // Extra candidates (replays)
    {
      id: 'splat',
      kind: 'size',
      theme: 'size',
      hit: { type: 'circle', cx: 96, cy: 512, r: 60 },
      label: 'Big splat and little splat',
      say: 'Splish! A big paint splat… and a little one!',
    },
    {
      id: 'beret',
      kind: 'add',
      theme: 'memory',
      hit: { type: 'circle', cx: 222, cy: 342, r: 54 },
      label: 'Beret or no beret',
      say: 'Plinky wears an artist hat… in one picture!',
    },
  ],
  draw(c) {
    return (
      defs(
        linear('wall6', [
          [0, '#FFF1D6'],
          [1, '#FFE3EC'],
        ]),
        linear('view6', [
          [0, '#A9DBFF'],
          [1, '#E3F4FF'],
        ]),
        radial('rug6', [
          [0, '#E9FFF6'],
          [1, '#BDEFE0'],
        ]),
        radial('sun6', [
          [0, '#FFF8D6', 0.8],
          [1, '#FFF8D6', 0],
        ]),
        patternDef('wp6', 56, 56, circle(14, 14, 4, '#FFC9DD', { opacity: 0.6 }) + circle(42, 42, 4, '#C9E4FF', { opacity: 0.6 }) + circle(42, 14, 2.5, '#fff', { opacity: 0.8 })),
      ) +
      // wall
      rect(0, 0, 800, 400, 0, url('wall6')) +
      rect(0, 0, 800, 400, 0, url('wp6')) +
      rect(0, 0, 800, 10, 0, '#B79BFF') +
      // chair rail with rainbow handprints
      rect(0, 330, 800, 70, 0, '#FFD9E8') +
      rect(0, 326, 800, 10, 4, '#F7B5D2', stroke('#E07FAE', 2.5)) +
      // floor
      checkerFloor({ top: 398, bottom: 600, vx: 400, vy: 160, spacing: 96, rows: [398, 430, 470, 520, 600], base: '#FFEFD9', alt: '#FFE0C2' }) +
      rect(0, 392, 800, 12, 0, '#E7B98F', stroke(P.woodDeep, 3)) +
      // sunlight pool
      ellipse(400, 250, 260, 200, url('sun6')) +
      // bunting
      bunting(16, 22, 276, 24, 12, 8, P.rainbow, 24) +
      // window
      bigWindow() +
      // drying line with pictures
      path(`M520 28Q652 ${28 + 28} 784 28`, 'none', stroke(P.inkSoft, 2.5)) +
      circle(520, 28, 5, P.woodDeep) +
      circle(784, 28, 5, P.woodDeep) +
      (() => {
        const [x1, y1] = sagPoint(520, 28, 784, 28, 14, 0.18);
        const [x2, y2] = sagPoint(520, 28, 784, 28, 14, 0.53);
        const [x3, y3] = sagPoint(520, 28, 784, 28, 14, 0.86);
        return (
          hangingPicture(x1, y1, circle(x1, y1 + 30, 15, '#FFD24D', stroke(P.goldDeep, 3)) + path(`M${x1 - 22} ${y1 + 62}Q${x1} ${y1 + 48} ${x1 + 22} ${y1 + 62}`, 'none', stroke(P.grassDeep, 5)), '#EAF6FF', -4) +
          hangingPicture(
            x2,
            y2,
            c.on('picture') ? star(x2, y2 + 38, 27, '#FFD24D', { outline: P.goldDeep, width: 3.5 }) : heart(x2, y2 + 38, 25, '#FF7FB0', stroke('#C24E86', 3.5)),
            '#FFF4FA',
            2,
          ) +
          hangingPicture(x3, y3, rainbow(x3, y3 + 56, 26, 6, P.rainbow.slice(0, 4)) + cloud(x3 - 14, y3 + 56, 0.14) + cloud(x3 + 14, y3 + 56, 0.14), '#FFFBEA', 5)
        );
      })() +
      // wall splats
      splat(560, 352, 14, '#C6B3FF') +
      splat(36, 300, 12, '#A3D8F7') +
      // rug
      ellipse(470, 556, 220, 36, url('rug6'), stroke('#7FCFB9', 4)) +
      ellipse(470, 556, 190, 26, 'none', { ...stroke('#FFB8D6', 4), 'stroke-dasharray': '1 14' }) +
      // floor splat (size)
      splat(96, 514, c.pick('splat', 34, 16), '#8FD0FF') +
      // left easel + face painting
      easel(137, 96, 480, 266, 74) +
      facePainting(c.on('painting-face')) +
      // right easel + stripes painting
      easel(638, 156, 470, 288, 70) +
      stripePainting(c.on('stripes')) +
      // Fizz on the window sill, and the brush jar
      fizz({ x: 340, y: 222, s: 0.6, mood: 'happy', armL: 'cheer', armR: 'down', holdL: (x, y) => brush(x, y, -18, '#FF8FB8', 50), shadow: false, look: 1 }) +
      brushJar(c.pick('brushes', 3, 4)) +
      // Tumtum behind the paint table
      tumtum({ x: 444, y: 468, s: 0.9, mood: 'joy', armL: 'up', armR: 'up', holdL: (x, y) => brush(x, y, -24, '#FFD24D', 64), holdR: (x, y) => brush(x, y, 24, '#7FC4FF', 64), shadow: false }) +
      // paint table
      rect(318, 438, 254, 20, 8, '#C9B3FF', stroke('#8E73CF', 4)) +
      path('M334 458V546M556 458V546', 'none', stroke('#8E73CF', 12)) +
      path('M334 458V546M556 458V546', 'none', stroke('#C9B3FF', 6)) +
      rect(322, 456, 246, 16, 4, '#B79BFF', stroke('#8E73CF', 3)) +
      ['#FF8F9F', '#FFB27F', '#FFE27A', c.pick('pot', '#8FDDA8', '#FF8FC8'), '#7FC4FF', '#B79BFF']
        .map((col, i) => paintPot(346 + i * 38, 442, col))
        .join('') +
      // Plinky painting, holding a palette
      plinky({ x: 222, y: 572, s: 1.0, mood: 'happy', look: -1, armL: 'up', armR: 'hold', holdL: (x, y) => brush(x, y, -30, '#FF8FB8', 66), holdR: palette(-8), front: c.on('beret') ? BERET : '' }) +
      // Lolo by the stripes
      lolo({ x: 712, y: 580, s: 0.98, mood: 'wink', armL: 'wave', armR: 'down', holdL: (x, y) => brush(x, y, -20, '#FFE27A', 62) }) +
      dust(61, 10, { x: 280, y: 480, w: 380, h: 100 }, ['#fff'], 4, 7, 0.8) +
      sparkle(250, 90, 8, '#fff') +
      sparkle(530, 300, 7, '#FFD66B') +
      heart(30, 380, 8, '#FF9FC6', { opacity: 0.8 })
    );
  },
  sticker: {
    id: 'st-mp-6',
    name: 'Painter Plinky',
    draw: () =>
      splat(100, 182, 40, '#BDEFE0') +
      plinky({ x: 100, y: 186, s: 0.66, mood: 'joy', armL: 'up', armR: 'hold', holdL: (x, y) => brush(x, y, -30, '#FF8FB8', 66), holdR: palette(-8), front: BERET, shadow: false }) +
      sparkle(168, 60, 8, '#FFD66B') +
      sparkle(32, 120, 6, '#FFD66B'),
  },
};

export default level6;
