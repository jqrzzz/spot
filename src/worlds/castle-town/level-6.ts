/**
 * Level 6 — Clock Tower Workshop.
 * Inside Tock's workshop at the foot of the clock tower: the great gears of the tower turn under
 * the beams, and the walls tick with clocks of every shape — a big round wall clock, a cuckoo
 * clock with pine-cone weights, a sunburst clock, a square one and a tall grandfather clock with
 * a swinging pendulum. Tock waves his screwdriver beside the workbench, gears lie ready on the
 * floor, tools hang on the rack, and Ember peeks in through the open window to watch.
 */
import type { Level, Point } from '../../core/types.ts';
import { P, circle, darken, defs, ellipse, g, heart, lighten, linear, n, path, polar, rect, shine, stroke, url } from '../../art/kit.ts';
import { ember, tock } from './characters.ts';
import { T, castleTownDefs, cloud, place, sparkle, star } from './props.ts';

/* ------------------------------------------------------------------ layout */

const FLOOR = 480;
const WIN = { x0: 34, x1: 188, top: 64, sill: 300 };
const EMBER: [number, number, number] = [112, 384, 1.06];
const CUCKOO: [number, number] = [300, 160];
const BIG: [number, number, number] = [470, 134, 72];
const SQUARE: [number, number] = [612, 100];
const SUNBURST: [number, number] = [616, 240];
const GRANDPA: [number, number] = [744, FLOOR + 6];
const RACK = { x: 36, y: 318, w: 152, h: 96 };
const BENCH = { x0: 206, x1: 478, top: 436 };
const TOCK: [number, number, number] = [572, 584, 1.2];

/** Gears leaning on the floor in front of the bench; the fourth only in the changed picture. */
const GEARS: Array<[number, number, number, string, number]> = [
  [86, 548, 30, T.brass, 10],
  [150, 566, 22, T.slate, 8],
  [206, 556, 26, T.brights[5], 9],
];
const GEAR_EXTRA: [number, number, number, string, number] = [266, 556, 25, T.brights[4], 9];
const gearPts = (list: typeof GEARS): Point[] => list.map(([x, y]) => [x, y] as Point);

/* ------------------------------------------------------------------ local helpers */

/** Circle as path commands (many small dots share one <path>). */
const dot = (x: number, y: number, r: number): string => `M${n(x - r)} ${n(y)}a${n(r)} ${n(r)} 0 1 0 ${n(r * 2)} 0a${n(r)} ${n(r)} 0 1 0 ${n(-r * 2)} 0Z`;

/** A cog wheel centred on (cx, cy): `teeth` square-ish teeth, spoke holes and a hub. */
function cog(cx: number, cy: number, r: number, teeth: number, color: string, rot = 0): string {
  const ln = darken(color, 0.38);
  const root = r * 0.8;
  const step = 360 / teeth;
  let d = '';
  for (let i = 0; i < teeth; i++) {
    const a = rot + i * step;
    const pts: Array<[number, number]> = [
      [root, a - step * 0.5],
      [root, a - step * 0.26],
      [r, a - step * 0.17],
      [r, a + step * 0.17],
      [root, a + step * 0.26],
    ];
    for (const [rad, ang] of pts) {
      const [px, py] = polar(cx, cy, rad, ang);
      d += `${d ? 'L' : 'M'}${n(px)} ${n(py)}`;
    }
  }
  let holes = '';
  for (let j = 0; j < 5; j++) {
    const [hx, hy] = polar(cx, cy, r * 0.47, rot + j * 72 + 18);
    holes += dot(hx, hy, r * 0.14);
  }
  return (
    path(d + 'Z', color, stroke(ln, Math.max(2, r * 0.08))) +
    circle(cx, cy, r * 0.66, 'none', { ...stroke(lighten(color, 0.35), Math.max(1.4, r * 0.06)) }) +
    path(holes, darken(color, 0.22), stroke(ln, Math.max(1.2, r * 0.04))) +
    circle(cx, cy, r * 0.2, lighten(color, 0.25), stroke(ln, Math.max(1.6, r * 0.06))) +
    circle(cx, cy, r * 0.07, ln) +
    path(`M${n(cx - r * 0.62)} ${n(cy - r * 0.2)}A${n(r * 0.66)} ${n(r * 0.66)} 0 0 1 ${n(cx - r * 0.2)} ${n(cy - r * 0.62)}`, 'none', { ...stroke('#FFFFFF', Math.max(1.4, r * 0.07)), opacity: 0.55 })
  );
}

/** One clock hand as a filled shape: from a short tail through the centre to an arrow tip. */
function hand(x: number, y: number, len: number, w: number, deg: number, color: string): string {
  const t = ((deg - 90) * Math.PI) / 180;
  const ux = Math.cos(t);
  const uy = Math.sin(t);
  const px = -uy;
  const py = ux;
  const at = (along: number, side: number): string => `${n(x + ux * along + px * side)} ${n(y + uy * along + py * side)}`;
  const d = `M${at(-len * 0.18, -w * 0.6)}L${at(len * 0.62, -w * 0.5)}L${at(len * 0.68, -w * 1.35)}L${at(len, 0)}L${at(len * 0.68, w * 1.35)}L${at(len * 0.62, w * 0.5)}L${at(-len * 0.18, w * 0.6)}Z`;
  return path(d, color, stroke(darken(color, 0.2), 1.2));
}

/** A light clock dial (few elements): face, tick marks in one path, chunky hands and a hub. */
function dial(x: number, y: number, r: number, o: { hour?: number; minute?: number; face?: string; ring?: string; hands?: string; ticks?: 4 | 12; bold?: boolean } = {}): string {
  const face = o.face ?? T.cream;
  const ink = o.hands ?? P.ink;
  const hour = o.hour ?? 10;
  const minute = o.minute ?? 10;
  let ticks = '';
  const k = o.ticks ?? 12;
  for (let i = 0; i < k; i++) {
    const big = k === 4 || i % 3 === 0;
    const [ax, ay] = polar(x, y, r * (big ? 0.7 : 0.78), -90 + (360 / k) * i);
    const [bx, by] = polar(x, y, r * 0.88, -90 + (360 / k) * i);
    ticks += `M${n(ax)} ${n(ay)}L${n(bx)} ${n(by)}`;
  }
  let a = circle(x, y, r, face, stroke(o.ring ?? darken(face, 0.3), Math.max(1.6, r * 0.06)));
  a += path(ticks, 'none', stroke(lighten(ink, 0.25), Math.max(1.4, r * 0.07)));
  const bold = o.bold ? 1.7 : 1;
  a += hand(x, y, r * 0.52, Math.max(1.6, r * 0.075 * bold), (hour % 12) * 30 + minute * 0.5, ink);
  a += hand(x, y, r * 0.78, Math.max(1.2, r * 0.05 * bold), minute * 6, ink);
  a += circle(x, y, Math.max(2, r * 0.09), T.gold, stroke(darken(T.gold, 0.4), Math.max(1, r * 0.03)));
  a += path(`M${n(x - r * 0.64)} ${n(y - r * 0.24)}A${n(r * 0.68)} ${n(r * 0.68)} 0 0 1 ${n(x - r * 0.24)} ${n(y - r * 0.64)}`, 'none', { ...stroke('#FFFFFF', Math.max(1.4, r * 0.06)), opacity: 0.7 });
  return a;
}

/** The big round wall clock with a brass rim. */
function bigClock(x: number, y: number, r: number, hour: number, minute: number): string {
  let a = circle(x + 4, y + 6, r + 10, '#6E5B9C', { opacity: 0.12 });
  a += circle(x, y, r + 10, T.brass, stroke(T.brassDeep, 4)) + circle(x, y, r + 4, 'none', { ...stroke('#FFF3C8', 3), opacity: 0.8 });
  a += dial(x, y, r, { hour, minute, face: '#FFFBF0', ring: T.brassDeep, bold: true });
  for (const deg of [0, 90, 180, 270]) {
    const [px, py] = polar(x, y, r * 0.6, deg - 90);
    a += circle(px, py, r * 0.05, T.brights[0]);
  }
  return a;
}

/** A clock in a square wooden frame, or the same clock in a round frame. */
function frameClock(x: number, y: number, round: boolean): string {
  const wood = '#C98F6A';
  const wl = darken(wood, 0.36);
  let a = '';
  if (round) a += circle(x + 3, y + 5, 42, '#6E5B9C', { opacity: 0.12 }) + circle(x, y, 42, wood, stroke(wl, 3.4)) + circle(x, y, 35, 'none', { ...stroke(lighten(wood, 0.35), 2.4) });
  else a += rect(x - 39, y - 37, 82, 82, 8, '#6E5B9C', { opacity: 0.12 }) + rect(x - 42, y - 42, 84, 84, 9, wood, stroke(wl, 3.4)) + rect(x - 35, y - 35, 70, 70, 6, 'none', { ...stroke(lighten(wood, 0.35), 2.4) });
  a += dial(x, y, 28, { hour: 4, minute: 0, face: '#EAF6FF', ring: wl, ticks: 4 });
  a += path(`M${n(x)} ${n(y - 42)}V${n(y - 56)}`, 'none', stroke(wl, 2.4)) + circle(x, y - 58, 3.6, T.brass, stroke(T.brassDeep, 1.6));
  return a;
}

/** A sunburst clock: golden rays round a small dial. */
function sunburstClock(x: number, y: number): string {
  let rays = '';
  for (let i = 0; i < 16; i++) {
    const a0 = i * 22.5;
    const long = i % 2 === 0 ? 50 : 40;
    const [ax, ay] = polar(x, y, 24, a0 - 6);
    const [bx, by] = polar(x, y, long, a0);
    const [cx, cy] = polar(x, y, 24, a0 + 6);
    rays += `M${n(ax)} ${n(ay)}L${n(bx)} ${n(by)}L${n(cx)} ${n(cy)}Z`;
  }
  let a = path(rays, T.gold, stroke(T.goldDeep, 2.4));
  a += circle(x, y, 26, T.brass, stroke(T.brassDeep, 3)) + dial(x, y, 20, { hour: 2, minute: 0, face: '#FFF8EE', ticks: 4 });
  return a;
}

/** A little heart-shaped clock. */
function heartClock(x: number, y: number): string {
  return heart(x, y + 2, 26, T.brights[0], stroke(darken(T.brights[0], 0.36), 3)) + dial(x, y - 2, 13, { hour: 5, minute: 0, face: '#FFF8EE', ticks: 4 });
}

/** The cuckoo clock: carved roof, dial, a little door (or the cuckoo popping out), pendulum and pine-cone weights. */
function cuckooClock(x: number, y: number, out: boolean): string {
  const wood = '#B7825E';
  const wl = darken(wood, 0.4);
  const light = '#D9A57E';
  let a = '';
  // chains + pine-cone weights + pendulum (behind the case)
  a += path(`M${x - 22} ${y + 40}V${y + 112}M${x + 22} ${y + 40}V${y + 134}`, 'none', { ...stroke('#8D93B9', 2.4), 'stroke-dasharray': '3 2.4' });
  const cone = (cx: number, cy: number): string =>
    path(`M${cx - 9} ${cy}C${cx - 10} ${cy + 18} ${cx - 4} ${cy + 26} ${cx} ${cy + 28}C${cx + 4} ${cy + 26} ${cx + 10} ${cy + 18} ${cx + 9} ${cy}Z`, '#C98F6A', stroke(wl, 2.4)) +
    path(`M${cx - 8} ${cy + 7}Q${cx} ${cy + 11} ${cx + 8} ${cy + 7}M${cx - 7} ${cy + 15}Q${cx} ${cy + 19} ${cx + 7} ${cy + 15}`, 'none', stroke(wl, 1.6)) +
    rect(cx - 10, cy - 4, 20, 6, 3, T.brass, stroke(T.brassDeep, 1.6));
  a += cone(x - 22, y + 112) + cone(x + 22, y + 134);
  a += path(`M${x} ${y + 40}V${y + 96}`, 'none', stroke(T.brassDeep, 3)) + path(`M${x} ${y + 92}C${x - 14} ${y + 102} ${x - 10} ${y + 122} ${x} ${y + 128}C${x + 10} ${y + 122} ${x + 14} ${y + 102} ${x} ${y + 92}Z`, T.leaf, stroke(T.leafLine, 2.4));
  // case
  a += rect(x - 44, y - 40, 88, 84, 6, wood, stroke(wl, 3.4));
  a += path(`M${x - 38} ${y - 32}V${y + 36}`, 'none', { ...stroke('#FFFFFF', 3), opacity: 0.3 });
  a += rect(x - 50, y + 40, 100, 10, 4, light, stroke(wl, 2.6));
  // carved roof
  a += path(`M${x - 60} ${y - 34}L${x} ${y - 86}L${x + 60} ${y - 34}`, 'none', stroke(wl, 16)) + path(`M${x - 60} ${y - 34}L${x} ${y - 86}L${x + 60} ${y - 34}`, 'none', stroke('#9C6C4E', 10));
  a += path(`M${x - 44} ${y - 40}L${x} ${y - 78}L${x + 44} ${y - 40}Z`, light, stroke(wl, 2.6));
  // little carved leaves along the eaves + a bird finial
  let leaves = '';
  for (const t of [0.2, 0.45, 0.7]) {
    leaves += dot(x - 60 * (1 - t) - 2, y - 34 - 52 * t + 10, 5) + dot(x + 60 * (1 - t) + 2, y - 34 - 52 * t + 10, 5);
  }
  a += path(leaves, T.leaf, stroke(T.leafLine, 1.8));
  a += path(`M${x - 8} ${y - 92}C${x - 8} ${y - 102} ${x + 4} ${y - 104} ${x + 8} ${y - 96}L${x + 14} ${y - 98}L${x + 10} ${y - 92}C${x + 8} ${y - 86} ${x - 4} ${y - 86} ${x - 8} ${y - 92}Z`, '#9C6C4E', stroke(wl, 2));
  // the door (closed) or the open door with the cuckoo
  const dy = y - 58;
  if (out) {
    a += rect(x - 10, dy - 12, 20, 24, 3, '#5E4A6E', stroke(wl, 2.4));
    a += rect(x - 26, dy - 12, 14, 24, 3, light, stroke(wl, 2.4));
    // the cuckoo on its spring arm
    a += path(`M${x} ${dy + 4}L${x + 12} ${dy + 2}`, 'none', stroke('#8D93B9', 3));
    a += path(`M${x + 6} ${dy + 6}C${x + 4} ${dy - 8} ${x + 18} ${dy - 18} ${x + 32} ${dy - 12}L${x + 46} ${dy - 14}L${x + 36} ${dy - 4}C${x + 34} ${dy + 8} ${x + 18} ${dy + 12} ${x + 6} ${dy + 6}Z`, '#FFE27A', stroke('#D29A36', 2.4));
    a += path(`M${x + 8} ${dy}L${x - 4} ${dy - 6}L${x + 2} ${dy + 6}Z`, '#FFC35C', stroke('#D29A36', 2));
    a += path(`M${x + 14} ${dy - 2}Q${x + 20} ${dy + 4} ${x + 26} ${dy}`, 'none', stroke('#D29A36', 2));
    a += circle(x + 30, dy - 9, 2.4, P.ink) + circle(x + 30.8, dy - 9.8, 0.8, '#FFFFFF');
    a += path(`M${x + 38} ${dy - 22}q4 -6 8 -2M${x + 44} ${dy - 28}q5 -5 9 0`, 'none', stroke(P.inkSoft, 2));
  } else {
    a += rect(x - 10, dy - 12, 20, 24, 3, light, stroke(wl, 2.4)) + circle(x + 5, dy, 2, T.brass);
  }
  a += dial(x, y, 26, { hour: 7, minute: 30, face: T.cream, ring: wl });
  return a;
}

/** The tall grandfather clock standing on (x, base), its pendulum swung by `swing` degrees. */
function grandfatherClock(x: number, base: number, swing: number): string {
  const wood = '#A9765A';
  const wl = darken(wood, 0.4);
  const light = '#C99474';
  let a = ellipse(x, base, 58, 8, '#6E5B9C', { opacity: 0.16 });
  // base + trunk + hood
  a += rect(x - 46, base - 66, 92, 66, 6, wood, stroke(wl, 3.4));
  a += rect(x - 40, base - 300, 80, 238, 4, wood, stroke(wl, 3.4));
  a += path(`M${x - 34} ${base - 292}V${base - 74}`, 'none', { ...stroke('#FFFFFF', 3.4), opacity: 0.25 });
  // trunk window with the pendulum
  const wy0 = base - 254;
  const wy1 = base - 92;
  const win = `M${x - 33} ${wy1}V${wy0 + 33}A33 33 0 0 1 ${x + 33} ${wy0 + 33}V${wy1}Z`;
  a += path(win, '#5E4A6E', stroke(wl, 3));
  const piv: [number, number] = [x, wy0 + 8];
  const L = 100;
  const [bx, by] = polar(piv[0], piv[1], L, 90 - swing);
  let pend = path(`M${piv[0]} ${piv[1]}L${n(bx)} ${n(by)}`, 'none', stroke(T.brassDeep, 5)) + path(`M${piv[0]} ${piv[1]}L${n(bx)} ${n(by)}`, 'none', stroke(T.gold, 2.4));
  pend += circle(bx, by, 13, T.gold, stroke(T.goldDeep, 3)) + circle(bx - 4, by - 4, 4.2, '#FFF3C8', { opacity: 0.8 });
  a += `<clipPath id="ct6Pend"><path d="${win}"/></clipPath>` + g(pend, { 'clip-path': url('ct6Pend') });
  a += circle(piv[0], piv[1], 4, T.brass, stroke(T.brassDeep, 1.6));
  a += path(win, 'none', stroke(wl, 3)) + path(`M${x - 22} ${wy0 + 26}Q${x - 18} ${wy0 + 12} ${x - 6} ${wy0 + 8}`, 'none', { ...stroke('#FFFFFF', 3), opacity: 0.5 });
  // hood with arched top, finials and dial
  a += rect(x - 46, base - 304, 92, 10, 4, light, stroke(wl, 2.6));
  a += path(`M${x - 44} ${base - 300}V${base - 366}Q${x - 44} ${base - 400} ${x} ${base - 402}Q${x + 44} ${base - 400} ${x + 44} ${base - 366}V${base - 300}Z`, wood, stroke(wl, 3.4));
  a += circle(x - 40, base - 372, 5, T.brass, stroke(T.brassDeep, 1.6)) + circle(x + 40, base - 372, 5, T.brass, stroke(T.brassDeep, 1.6));
  a += star(x, base - 412, 9, T.gold, { outline: T.goldDeep, width: 2 });
  a += dial(x, base - 344, 32, { hour: 12, minute: 0, face: '#FFF8EE', ring: wl });
  a += rect(x - 50, base - 6, 100, 8, 4, light, stroke(wl, 2.4));
  return a;
}

/** A pegboard tool rack with painted tool outlines; the hammer may be missing. */
function toolRack(x: number, y: number, w: number, h: number, hammer: boolean): string {
  const board = '#EBC9A2';
  const bl = darken(board, 0.38);
  let a = rect(x + 3, y + 5, w, h, 8, '#6E5B9C', { opacity: 0.12 }) + rect(x, y, w, h, 8, board, stroke(bl, 3));
  let holes = '';
  for (let yy = y + 12; yy < y + h - 6; yy += 14) for (let xx = x + 12; xx < x + w - 6; xx += 14) holes += dot(xx, yy, 1.6);
  a += path(holes, darken(board, 0.2));
  const ghost = { ...stroke(darken(board, 0.16), 2.2), 'stroke-dasharray': '4 3' };
  // hammer (left) — its painted outline always shows
  const hx = x + 34;
  const hy = y + 18;
  const hammerHead = `M${hx - 20} ${hy}H${hx + 18}Q${hx + 24} ${hy} ${hx + 24} ${hy + 6}V${hy + 12}Q${hx + 24} ${hy + 18} ${hx + 18} ${hy + 18}H${hx - 14}L${hx - 26} ${hy + 10}Z`;
  const hammerHandle = `M${hx - 5} ${hy + 18}H${hx + 5}V${hy + 70}Q${hx} ${hy + 76} ${hx - 5} ${hy + 70}Z`;
  a += path(hammerHead + hammerHandle, 'none', ghost);
  if (hammer) {
    a += path(hammerHandle, '#E3AE7E', stroke(T.woodLine, 2.4)) + path(hammerHead, '#B9B3D9', stroke('#6F6A9E', 2.6));
    a += path(`M${hx - 14} ${hy + 5}H${hx + 14}`, 'none', { ...stroke('#FFFFFF', 2.4), opacity: 0.6 });
  }
  // wrench
  const wx = x + 86;
  a += path(`M${wx - 4} ${y + 30}V${y + 82}Q${wx} ${y + 88} ${wx + 4} ${y + 82}V${y + 30}`, '#C9D0EA', stroke('#6F6A9E', 2.4));
  a += path(`M${wx - 12} ${y + 14}A13 13 0 1 0 ${wx + 12} ${y + 14}L${wx + 6} ${y + 22}H${wx - 6}Z`, '#C9D0EA', stroke('#6F6A9E', 2.4));
  // screwdriver
  const sx = x + 124;
  a += rect(sx - 6, y + 14, 12, 30, 5, T.brights[0], stroke(darken(T.brights[0], 0.34), 2.2)) + path(`M${sx} ${y + 44}V${y + 82}`, 'none', stroke('#6F6A9E', 4)) + path(`M${sx} ${y + 44}V${y + 82}`, 'none', stroke('#DDE2F5', 2));
  // three pegs
  a += path(`M${hx} ${y + 10}v6M${wx} ${y + 6}v6M${sx} ${y + 8}v6`, 'none', stroke('#6F6A9E', 3));
  return a;
}

/** Workbench (top at `top`) from x0 to x1, standing on the floor. */
function workbench(x0: number, x1: number, top: number): string {
  const wood = '#D9A57E';
  const wl = darken(wood, 0.4);
  let a = ellipse((x0 + x1) / 2, FLOOR + 66, (x1 - x0) / 2 + 10, 10, '#6E5B9C', { opacity: 0.14 });
  a += rect(x0 + 10, top + 10, 16, FLOOR + 60 - top, 4, '#B7825E', stroke(wl, 3)) + rect(x1 - 26, top + 10, 16, FLOOR + 60 - top, 4, '#B7825E', stroke(wl, 3));
  a += rect(x0 + 14, FLOOR + 20, x1 - x0 - 28, 10, 4, '#B7825E', stroke(wl, 2.6));
  a += rect(x0 + 4, top + 12, x1 - x0 - 8, 50, 4, wood, stroke(wl, 3));
  a += rect((x0 + x1) / 2 - 40, top + 22, 80, 30, 5, lighten(wood, 0.2), stroke(wl, 2.4)) + circle((x0 + x1) / 2, top + 37, 4, T.brass, stroke(T.brassDeep, 1.6));
  a += rect(x0 - 6, top, x1 - x0 + 12, 16, 5, '#E7B98F', stroke(wl, 3)) + path(`M${x0 + 4} ${top + 5}H${x1 - 40}`, 'none', { ...stroke('#FFFFFF', 3), opacity: 0.45 });
  return a;
}

/** A twin-bell alarm clock standing on (x, base). */
function alarmClock(x: number, base: number, color: string): string {
  const cl = darken(color, 0.36);
  let a = path(`M${x - 18} ${base}l6 -10M${x + 18} ${base}l-6 -10`, 'none', stroke(cl, 4));
  a += path(`M${x - 26} ${base - 38}a12 12 0 0 1 16 -14ZM${x + 26} ${base - 38}a12 12 0 0 0 -16 -14Z`, T.gold, stroke(T.goldDeep, 2.4));
  a += circle(x, base - 26, 22, color, stroke(cl, 3)) + dial(x, base - 26, 16, { hour: 7, minute: 0, ticks: 4 });
  a += path(`M${x} ${base - 48}V${base - 54}`, 'none', stroke(cl, 3)) + circle(x, base - 56, 3, T.gold, stroke(T.goldDeep, 1.4));
  return a;
}

/** The little clock Tock is mending: an open case showing its gears. */
function openClock(x: number, base: number): string {
  let a = path(`M${x - 34} ${base}V${base - 44}Q${x - 34} ${base - 74} ${x} ${base - 76}Q${x + 34} ${base - 74} ${x + 34} ${base - 44}V${base}Z`, '#8E6AB8', stroke(darken('#8E6AB8', 0.36), 3));
  a += path(`M${x - 24} ${base - 6}V${base - 42}Q${x - 24} ${base - 64} ${x} ${base - 66}Q${x + 24} ${base - 64} ${x + 24} ${base - 42}V${base - 6}Z`, '#4E4170', stroke(darken('#8E6AB8', 0.36), 2.4));
  a += cog(x - 6, base - 40, 15, 10, T.brass, 8) + cog(x + 12, base - 20, 10, 8, '#C9D0EA', 20);
  a += rect(x - 38, base - 4, 76, 8, 4, '#B7825E', stroke(T.woodLine, 2.2));
  return a;
}

/** A desk magnifier lamp on (x, base) whose lens hangs over to the left. */
function magnifier(x: number, base: number): string {
  let a = ellipse(x, base - 3, 20, 6, '#6E64A6', stroke('#4E4683', 2.4));
  a += path(`M${x} ${base - 6}L${x + 8} ${base - 60}L${x - 30} ${base - 92}`, 'none', stroke('#4E4683', 7)) + path(`M${x} ${base - 6}L${x + 8} ${base - 60}L${x - 30} ${base - 92}`, 'none', stroke('#8E86C8', 3.4));
  a += circle(x + 8, base - 60, 5, T.brass, stroke(T.brassDeep, 1.6));
  a += circle(x - 40, base - 98, 20, '#DDF4FF', { ...stroke('#4E4683', 4), 'fill-opacity': 0.7 }) + shine(x - 46, base - 104, 7, 4, -30, 0.8);
  return a;
}

/** A coil spring lying on the bench. */
function spring(x: number, y: number): string {
  let d = `M${x} ${y}`;
  for (let i = 0; i < 6; i++) d += `q3 -10 6 0`;
  return path(d, 'none', stroke('#6F6A9E', 4)) + path(d, 'none', stroke('#C9D0EA', 1.8));
}

/** A little wooden toolbox with a handle, standing on (x, base). */
function toolbox(x: number, base: number): string {
  const c = T.brights[5];
  const cl = darken(c, 0.36);
  let a = ellipse(x, base, 44, 6, '#6E5B9C', { opacity: 0.16 });
  a += path(`M${x - 22} ${base - 34}V${base - 50}H${x + 22}V${base - 34}`, 'none', stroke('#6F6A9E', 5));
  a += path(`M${x - 34} ${base - 32}L${x - 30} ${base}H${x + 30}L${x + 34} ${base - 32}Z`, c, stroke(cl, 3));
  a += rect(x - 38, base - 38, 76, 10, 4, lighten(c, 0.2), stroke(cl, 2.6)) + rect(x - 8, base - 26, 16, 10, 3, T.brass, stroke(T.brassDeep, 1.8));
  a += path(`M${x - 24} ${base - 20}V${base - 6}`, 'none', { ...stroke('#FFFFFF', 3), opacity: 0.45 });
  a += path(`M${x + 12} ${base - 38}l10 -16`, 'none', stroke('#6F6A9E', 4)) + rect(x + 18, base - 66, 10, 16, 4, T.brights[2], stroke(darken(T.brights[2], 0.34), 2));
  return a;
}

/** Ember's little paws resting on the window sill. */
function paws(x: number, y: number, color: string): string {
  const ln = darken(color, 0.4);
  let a = '';
  for (const px of [x - 26, x + 26]) a += ellipse(px, y, 13, 9, color, stroke(ln, 3)) + path(`M${px - 5} ${y - 3}v6M${px + 1} ${y - 4}v6M${px + 7} ${y - 3}v6`, 'none', { ...stroke(ln, 1.8), opacity: 0.6 });
  return a;
}

/* ------------------------------------------------------------------ level */

export const level6: Level = {
  id: 'ct-6',
  title: 'Clock Tower Workshop',
  findCount: 5,
  bigCount: 8,
  differences: [
    {
      id: 'cuckoo',
      kind: 'add',
      theme: 'memory',
      hit: { type: 'rect', x: CUCKOO[0] - 32, y: CUCKOO[1] - 98, w: 92, h: 66 },
      label: 'Cuckoo out or door shut?',
      say: 'Cuckoo! The little bird pops out… and hides away!',
    },
    {
      id: 'ember',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'rect', x: WIN.x0 + 12, y: 186, w: WIN.x1 - WIN.x0 - 24, h: 126 },
      label: 'Green or pink dragon?',
      say: 'Ember is mint green… and pink!',
    },
    {
      id: 'pendulum',
      kind: 'position',
      theme: 'left-right',
      hit: { type: 'rect', x: GRANDPA[0] - 36, y: GRANDPA[1] - 250, w: 72, h: 162 },
      label: 'Pendulum left or right?',
      say: 'Tick… the pendulum swings this way… tock… and that way!',
    },
    {
      id: 'goggles',
      kind: 'position',
      theme: 'position',
      hit: { type: 'rect', x: TOCK[0] - 62, y: TOCK[1] - 180, w: 124, h: 96 },
      label: 'Goggles up or down?',
      say: 'Tock has his goggles up… and down over his eyes!',
    },
    {
      id: 'gears',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 50, y: 512, w: 248, h: 76 },
      label: '3 gears and 4 gears',
      say: 'Three gears… and four gears!',
      count: { a: gearPts(GEARS), b: gearPts([...GEARS, GEAR_EXTRA]) },
    },
    // big-kid extras
    {
      id: 'hands',
      kind: 'direction',
      theme: 'sequences',
      hit: { type: 'circle', cx: BIG[0], cy: BIG[1], r: BIG[2] - 6 },
      label: "9 o'clock or half past 3?",
      say: "The big clock says nine o'clock… and half past three!",
    },
    {
      id: 'frame',
      kind: 'shape',
      theme: 'shapes',
      hit: { type: 'rect', x: SQUARE[0] - 50, y: SQUARE[1] - 66, w: 100, h: 116 },
      label: 'Square clock or round clock?',
      say: 'A square clock… and a round clock!',
    },
    {
      id: 'hammer',
      kind: 'remove',
      theme: 'memory',
      hit: { type: 'rect', x: RACK.x + 4, y: RACK.y + 8, w: 64, h: 84 },
      label: 'Hammer or no hammer?',
      say: 'The hammer hangs on the rack… and now it is missing!',
    },
  ],
  draw(c) {
    let s = defs(
      castleTownDefs(),
      linear('ct6Wall', [
        [0, '#FFF1E2'],
        [1, '#F6DCC6'],
      ]),
      linear('ct6Floor', [
        [0, '#E2AE84'],
        [1, '#D29870'],
      ]),
      linear('ct6Beam', [
        [0, '#FFF6C8', 0.55],
        [1, '#FFF6C8', 0],
      ]),
      `<clipPath id="ct6Win"><path d="M${WIN.x0} ${WIN.sill}V${WIN.top + 77}A77 77 0 0 1 ${WIN.x1} ${WIN.top + 77}V${WIN.sill}Z"/></clipPath>`,
    );
    const winD = `M${WIN.x0} ${WIN.sill}V${WIN.top + 77}A77 77 0 0 1 ${WIN.x1} ${WIN.top + 77}V${WIN.sill}Z`;

    /* the wall: warm plaster over the tower's stones, with a wooden wainscot */
    s += rect(0, 0, 800, FLOOR + 4, 0, url('ct6Wall'));
    let stones = '';
    for (const [x, y, w] of [
      [230, 250, 46],
      [380, 236, 38],
      [520, 260, 44],
      [214, 40, 40],
      [560, 30, 52],
      [660, 330, 36],
      [470, 300, 40],
      [12, 330, 18],
    ])
      stones += `M${x} ${y}h${w}a8 8 0 0 1 8 8v8a8 8 0 0 1 -8 8h-${w}a8 8 0 0 1 -8 -8v-8a8 8 0 0 1 8 -8Z`;
    s += path(stones, '#F3D6BE', { ...stroke('#D9B49A', 2), opacity: 0.8 });
    s += rect(0, FLOOR - 70, 800, 74, 0, '#E9BE98', stroke('#B98463', 3));
    let panels = '';
    for (let x = 10; x < 800; x += 86) panels += `M${x + 6} ${FLOOR - 58}h70a6 6 0 0 1 6 6v38a6 6 0 0 1 -6 6h-70a6 6 0 0 1 -6 -6v-38a6 6 0 0 1 6 -6Z`;
    s += path(panels, '#F1CCA8', stroke('#C99474', 2.2));

    /* the floor */
    s += rect(0, FLOOR, 800, 130, 0, url('ct6Floor'));
    let planks = '';
    for (let y = FLOOR + 22; y < 600; y += 26 + (y - FLOOR) * 0.15) planks += `M0 ${n(y)}H800`;
    for (const [x, y] of [
      [120, FLOOR + 10],
      [400, FLOOR + 30],
      [660, FLOOR + 12],
      [260, FLOOR + 62],
      [560, FLOOR + 70],
      [80, FLOOR + 96],
      [720, FLOOR + 100],
    ])
      planks += `M${x} ${y}v${16 + (y - FLOOR) * 0.1}`;
    s += path(planks, 'none', { ...stroke('#B57C55', 2.4), opacity: 0.55 });
    s += path(`M0 ${FLOOR}H800`, 'none', stroke('#A06A48', 4));

    /* sunbeam from the window */
    s += path(`M${WIN.x0 + 20} ${WIN.sill}L${WIN.x1} ${WIN.sill - 60}L${WIN.x1 + 300} ${FLOOR + 110}L${WIN.x0 + 150} ${FLOOR + 120}Z`, url('ct6Beam'));

    /* the beams and the tower's great gears overhead */
    s += cog(150, -6, 70, 16, '#E9C27E', 6) + cog(258, 46, 42, 12, T.slate, 14) + cog(660, 6, 58, 14, '#E9C27E', 2) + cog(742, 64, 30, 10, T.brights[5], 10);
    s += rect(-10, 0, 820, 22, 0, '#A9765A', stroke('#7A4E3A', 3)) + path('M0 8H800', 'none', { ...stroke('#C99474', 3), opacity: 0.7 });
    for (const x of [150, 660]) s += circle(x, -6, 8, T.brass, stroke(T.brassDeep, 2));

    /* the open window, with Ember peeking in */
    let view = rect(WIN.x0, WIN.top, WIN.x1 - WIN.x0, WIN.sill - WIN.top, 0, url('ctSky'));
    view += cloud(92, 110, 0.36) + cloud(168, 150, 0.26, { opacity: 0.9 });
    view += path(`M${WIN.x0} 262L${WIN.x0 + 30} 236L${WIN.x0 + 60} 262V300H${WIN.x0}ZM${WIN.x1 - 64} 268L${WIN.x1 - 34} 240L${WIN.x1 - 4} 268V300H${WIN.x1 - 64}Z`, '#F39C8E', stroke('#CF6F6B', 2.4));
    view += ember(EMBER[0], EMBER[1], { s: EMBER[2], mood: 'joy', look: 0.6, color: c.pick('ember', undefined, '#FFB8D6'), wings: 'folded' });
    s += g(view, { 'clip-path': url('ct6Win') });
    s += path(winD, 'none', stroke('#A9765A', 14)) + path(winD, 'none', stroke('#E7B98F', 8));
    // open shutters
    s += rect(WIN.x0 - 30, WIN.top + 70, 22, WIN.sill - WIN.top - 74, 5, T.shutters[1], stroke(darken(T.shutters[1], 0.34), 2.6)) + rect(WIN.x1 + 8, WIN.top + 70, 22, WIN.sill - WIN.top - 74, 5, T.shutters[1], stroke(darken(T.shutters[1], 0.34), 2.6));
    s += rect(WIN.x0 - 12, WIN.sill - 4, WIN.x1 - WIN.x0 + 24, 14, 5, '#E7B98F', stroke('#A9765A', 3));
    s += paws(EMBER[0], WIN.sill - 2, c.pick('ember', '#A8E6C8', '#FFB8D6'));

    /* clocks of every shape */
    s += cuckooClock(CUCKOO[0], CUCKOO[1], c.on('cuckoo'));
    s += bigClock(BIG[0], BIG[1], BIG[2], c.pick('hands', 9, 3), c.pick('hands', 0, 30));
    s += frameClock(SQUARE[0], SQUARE[1], c.on('frame'));
    s += sunburstClock(SUNBURST[0], SUNBURST[1]);
    s += heartClock(392, 262);
    s += grandfatherClock(GRANDPA[0], GRANDPA[1], c.pick('pendulum', -11, 11));

    /* shelf with an hourglass and jars */
    s += rect(456, 286, 104, 10, 4, '#C99474', stroke('#8A5638', 2.6));
    s += path('M470 286l6 -4v-10l-6 -4v-6h20v6l-6 4v10l6 4Z', '#FFF3C8', stroke('#B98A3E', 2.2)) + path('M474 272h12l-6 6Z', '#F2C66E');
    s += rect(500, 258, 22, 28, 6, '#DDF4FF', stroke('#8FA6D9', 2.4)) + rect(498, 252, 26, 8, 3, T.brights[0], stroke(darken(T.brights[0], 0.3), 2));
    s += rect(530, 264, 20, 22, 6, '#DDF4FF', stroke('#8FA6D9', 2.4)) + rect(528, 258, 24, 8, 3, T.brights[4], stroke(darken(T.brights[4], 0.3), 2));
    s += path(`M504 276h14M506 270h10M534 278h12`, 'none', stroke('#8D93B9', 2.4));

    /* the tool rack */
    s += toolRack(RACK.x, RACK.y, RACK.w, RACK.h, !c.on('hammer'));

    /* the workbench and its bits */
    s += workbench(BENCH.x0, BENCH.x1, BENCH.top);
    s += alarmClock(248, BENCH.top, T.brights[2]);
    s += openClock(336, BENCH.top);
    s += magnifier(440, BENCH.top);
    s += spring(380, BENCH.top - 4) + cog(286, BENCH.top - 8, 9, 8, T.brass, 0) + cog(404, BENCH.top - 7, 7, 7, '#C9D0EA', 0);

    s += toolbox(392, 590);

    /* gears waiting on the floor */
    for (const [x, y, r, col, teeth] of c.on('gears') ? [...GEARS, GEAR_EXTRA] : GEARS) s += ellipse(x, y + r - 2, r * 0.9, 5, '#6E5B9C', { opacity: 0.16 }) + cog(x, y, r, teeth, col, x * 0.3);

    /* Tock */
    s += ellipse(TOCK[0], TOCK[1] - 4, 120, 18, T.brights[3], { opacity: 0.35 });
    s += tock(TOCK[0], TOCK[1], { s: TOCK[2], pose: 'wave', carry: 'screwdriver', mood: 'joy', goggles: c.pick('goggles', 'up', 'down'), vest: T.shutters[1] });

    s += sparkle(560, 196, 7, '#FFF3C8') + sparkle(410, 300, 5, '#FFF3C8') + sparkle(210, 200, 6, '#FFF3C8');
    return s;
  },
  sticker: {
    id: 'st-ct-6',
    name: 'Cuckoo Clock',
    draw: () =>
      defs(castleTownDefs()) +
      circle(100, 100, 84, '#FFF1E2', { opacity: 0.95 }) +
      cog(40, 150, 26, 10, T.brass, 6) +
      cog(164, 60, 20, 9, T.slate, 4) +
      place(cuckooClock(0, 0, true), 100, 82, 0.7) +
      sparkle(160, 150, 7, '#FFF3C8') +
      sparkle(36, 52, 6, '#FFF3C8'),
  },
};
