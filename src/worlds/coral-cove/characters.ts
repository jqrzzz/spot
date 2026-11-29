/**
 * Coral Cove — the reef cast.
 *
 *  - Shelby — a chunky, kind sea turtle with a peachy shell (the main character).
 *  - Inky   — a friendly little octopus with curly arms (arm count is a parameter).
 *  - Coral  — a round pastel reef fish with soft stripes and frilly fins.
 *  - Pinch  — a cheerful crab with big round claws.
 *  - Marina — a dreamy seahorse with a curly tail and a little crest.
 *  - Splash — a playful dolphin.
 * Plus small schools of tiny fish.
 *
 * Every character is drawn around a local anchor and placed with `place()`. Standing
 * characters (Shelby, Inky, Pinch, Marina) use their ground point (0,0); swimming ones
 * (Coral, Splash, Shelby's 'swim' pose, tiny fish) use their body centre. All faces come
 * from the shared `face()` so they match the rest of Little Wonder.
 */
import { circle, darken, ellipse, face, g, lighten, n, path, polar, range, rng, shine, stroke } from '../../art/kit.ts';
import type { Mood } from '../../art/kit.ts';
import { R, place, sshadow } from './props.ts';

export type Pose = 'stand' | 'wave' | 'hold' | 'cheer' | 'swim';

export interface ReefCharOpts {
  s?: number;
  mood?: Mood;
  look?: number;
  flip?: boolean;
  pose?: Pose;
  /** Something held in front (local coords, drawn over the body, under the arms). */
  holding?: string;
  shadow?: boolean;
  /** Sun hat colour, or false/undefined for none. */
  hat?: string | false;
  /** Flower behind the ear (colour), or none. */
  flower?: string | false;
  /** Swim goggles pushed up on the forehead (strap colour), or none. */
  goggles?: string | false;
}

/* ------------------------------------------------------------------ accessories */

/** Floppy sun hat sitting on a head top at (cx, top), half-width hw. */
export function sunHat(cx: number, top: number, hw: number, color: string, band: string = '#FFFFFF'): string {
  const ln = darken(color, 0.32);
  return (
    path(`M${n(cx - hw * 1.55)} ${n(top + hw * 0.32)}Q${n(cx)} ${n(top - hw * 0.12)} ${n(cx + hw * 1.55)} ${n(top + hw * 0.32)}Q${n(cx)} ${n(top + hw * 0.62)} ${n(cx - hw * 1.55)} ${n(top + hw * 0.32)}Z`, color, stroke(ln, 3.4)) +
    path(`M${n(cx - hw * 0.78)} ${n(top + hw * 0.22)}C${n(cx - hw * 0.8)} ${n(top - hw * 0.62)} ${n(cx + hw * 0.8)} ${n(top - hw * 0.62)} ${n(cx + hw * 0.78)} ${n(top + hw * 0.22)}Z`, color, stroke(ln, 3.4)) +
    path(`M${n(cx - hw * 0.78)} ${n(top + hw * 0.08)}Q${n(cx)} ${n(top + hw * 0.2)} ${n(cx + hw * 0.78)} ${n(top + hw * 0.08)}`, 'none', stroke(band, hw * 0.16)) +
    flower(cx + hw * 0.55, top + hw * 0.02, hw * 0.2, R.brights[0]) +
    path(`M${n(cx - hw * 0.4)} ${n(top - hw * 0.3)}Q${n(cx - hw * 0.1)} ${n(top - hw * 0.45)} ${n(cx + hw * 0.15)} ${n(top - hw * 0.42)}`, 'none', { ...stroke('#FFFFFF', 3), opacity: 0.55 })
  );
}

/** Five-petal tropical flower centred on (x, y), petal radius r. */
export function flower(x: number, y: number, r: number, color: string = R.brights[0], center: string = R.lemon): string {
  const ln = darken(color, 0.3);
  let a = '';
  for (let i = 0; i < 5; i++) {
    const [px, py] = polar(x, y, r * 0.95, -90 + i * 72);
    a += circle(px, py, r * 0.72, color, stroke(ln, Math.max(1.4, r * 0.16)));
  }
  for (let i = 0; i < 5; i++) {
    const [px, py] = polar(x, y, r * 0.95, -90 + i * 72);
    a += circle(px, py, r * 0.5, color);
  }
  return a + circle(x, y, r * 0.42, center, stroke(darken(center, 0.3), Math.max(1.2, r * 0.12)));
}

/** Swim goggles pushed up on a forehead: lenses centred on (cx ± gap, y), strap half-width hw. */
export function goggles(cx: number, y: number, gap: number, r: number, strap: string, hw: number): string {
  const ln = darken(strap, 0.34);
  return (
    path(`M${n(cx - hw)} ${n(y + 2)}Q${n(cx)} ${n(y - 6)} ${n(cx + hw)} ${n(y + 2)}`, 'none', stroke(ln, 8)) +
    path(`M${n(cx - hw)} ${n(y + 2)}Q${n(cx)} ${n(y - 6)} ${n(cx + hw)} ${n(y + 2)}`, 'none', stroke(strap, 4.5)) +
    [cx - gap, cx + gap].map((lx) => circle(lx, y, r, '#CFF6F6', stroke(strap, r * 0.4)) + circle(lx, y, r * 1.2, 'none', stroke(ln, 2.4)) + circle(lx - r * 0.3, y - r * 0.3, r * 0.25, '#FFFFFF', { opacity: 0.9 })).join('') +
    path(`M${n(cx - gap + r)} ${n(y)}H${n(cx + gap - r)}`, 'none', stroke(ln, 3))
  );
}

/** Head accessories for a head centred on (cx, cy) with radius hr. */
function headwear(o: Pick<ReefCharOpts, 'hat' | 'flower' | 'goggles'>, cx: number, cy: number, hr: number): string {
  let front = '';
  if (o.flower) front += flower(cx + hr * 0.72, cy - hr * 0.62, hr * 0.26, o.flower);
  if (o.goggles) front += goggles(cx, cy - hr * 0.55, hr * 0.42, hr * 0.22, o.goggles, hr * 0.98);
  if (o.hat) front += sunHat(cx, cy - hr * 0.92, hr * 0.92, o.hat);
  return front;
}

/** A flipper limb from the shoulder (x0,y0) to (x1,y1), ending in a rounded paddle. */
function flipperLimb(x0: number, y0: number, x1: number, y1: number, bend: number, fill: string, line: string, w = 18, len = 14): string {
  const d = `M${x0} ${y0}Q${(x0 + x1) / 2 + bend} ${(y0 + y1) / 2} ${x1} ${y1}`;
  const ang = (Math.atan2(y1 - (y0 + y1) / 2, x1 - ((x0 + x1) / 2 + bend)) * 180) / Math.PI;
  return path(d, 'none', stroke(line, w)) + path(d, 'none', stroke(fill, w - 7)) + ellipse(x1, y1, len, len * 0.6, fill, { ...stroke(line, 3), transform: `rotate(${n(ang)} ${n(x1)} ${n(y1)})` });
}

function armsFor(pose: Pose, sy: number, sx: number): Array<[number, number, number, number, number]> {
  switch (pose) {
    case 'wave':
      return [
        [-sx, sy, -sx - 14, sy + 30, -4],
        [sx, sy, sx + 36, sy - 46, 12],
      ];
    case 'cheer':
      return [
        [-sx, sy, -sx - 36, sy - 46, -12],
        [sx, sy, sx + 36, sy - 46, 12],
      ];
    case 'hold':
      return [
        [-sx, sy, -12, sy + 24, -8],
        [sx, sy, 12, sy + 24, 8],
      ];
    default:
      return [
        [-sx, sy, -sx - 14, sy + 30, -4],
        [sx, sy, sx + 14, sy + 30, 4],
      ];
  }
}

/* ------------------------------------------------------------------ Shelby the sea turtle */

const TURTLE = { skin: '#A9E8C4', skinLine: '#4F9C80', shell: '#F6B783', belly: '#FFF2C9', bellyLine: '#E1BE84' };

export type ShellPattern = 'scutes' | 'dots' | 'plain';

export interface ShelbyOpts extends ReefCharOpts {
  /** Shell colour. */
  shell?: string;
  shellPattern?: ShellPattern;
  skin?: string;
  /** Neck scarf / bandana colour, or none. */
  scarf?: string | false;
}

/**
 * Shelby the sea turtle. Standing poses (≈ 165 tall at s = 1) use the ground point;
 * pose 'swim' draws a side view (≈ 200 wide, nose to the right) around the shell centre.
 */
export function shelby(x: number, y: number, o: ShelbyOpts = {}): string {
  if (o.pose === 'swim') return shelbySwim(x, y, o);
  const s = o.s ?? 1;
  const skin = o.skin ?? TURTLE.skin;
  const L = o.skin ? darken(skin, 0.4) : TURTLE.skinLine;
  const shell = o.shell ?? TURTLE.shell;
  const sl = darken(shell, 0.36);
  let a = o.shadow === false ? '' : sshadow(0, 0, 58, 10, 0.22);
  // feet
  a += ellipse(-22, -7, 17, 9, skin, stroke(L, 3.5)) + ellipse(22, -7, 17, 9, skin, stroke(L, 3.5));
  // shell (behind the body)
  a += path('M-52 -26C-66 -70 -48 -124 0 -126C48 -124 66 -70 52 -26Q0 -10 -52 -26Z', shell, stroke(sl, 4));
  const pat = o.shellPattern ?? 'scutes';
  if (pat === 'scutes') {
    a += path('M-44 -44L-55 -42M-45 -68L-58 -70M-40 -92L-52 -98M-28 -108L-34 -118M44 -44L55 -42M45 -68L58 -70M40 -92L52 -98M28 -108L34 -118', 'none', { ...stroke(sl, 3), opacity: 0.75 });
  } else if (pat === 'dots') {
    for (const [dx, dy] of [
      [-52, -60],
      [-50, -86],
      [-36, -112],
      [52, -60],
      [50, -86],
      [36, -112],
      [-48, -36],
      [48, -36],
    ])
      a += circle(dx, dy, 4.2, lighten(shell, 0.55));
  }
  a += shine(-40, -100, 9, 5, -40, 0.45);
  // belly plate
  a += path('M-38 -22C-46 -56 -34 -98 0 -100C34 -98 46 -56 38 -22Q0 -10 -38 -22Z', TURTLE.belly, stroke(TURTLE.bellyLine, 3.5));
  a += path('M-38 -44H38M-40 -66H40M-32 -86H32M0 -100V-16', 'none', { ...stroke(TURTLE.bellyLine, 2.6), opacity: 0.75 });
  if (o.holding) a += o.holding;
  for (const [x0, y0, x1, y1, b] of armsFor(o.pose ?? 'stand', -80, 36)) a += flipperLimb(x0, y0, x1, y1, b, skin, L, 18, 15);
  // scarf
  if (o.scarf) {
    const sc = o.scarf;
    a += path('M-30 -100Q0 -88 30 -100L32 -90Q0 -76 -32 -90Z', sc, stroke(darken(sc, 0.32), 3.2)) + path('M14 -90L24 -66L34 -72L26 -94Z', sc, stroke(darken(sc, 0.32), 3.2));
  }
  // head
  const hw = headwear(o, 0, -132, 34);
  a += path('M-36 -128C-38 -154 -20 -168 0 -168C20 -168 38 -154 36 -128C34 -106 18 -96 0 -96C-18 -96 -34 -106 -36 -128Z', skin, stroke(L, 4));
  a += circle(-22, -150, 3, lighten(skin, 0.45)) + circle(20, -156, 2.4, lighten(skin, 0.45)) + circle(26, -146, 2, lighten(skin, 0.45));
  a += shine(-16, -154, 9, 5, -25, 0.5);
  a += face({ x: 0, y: -130, s: 0.95, mood: o.mood ?? 'happy', look: o.look, gap: 15 });
  a += hw;
  return place(a, x, y, s, o.flip);
}

function shelbySwim(x: number, y: number, o: ShelbyOpts): string {
  const s = o.s ?? 1;
  const skin = o.skin ?? TURTLE.skin;
  const L = o.skin ? darken(skin, 0.4) : TURTLE.skinLine;
  const shell = o.shell ?? TURTLE.shell;
  const sl = darken(shell, 0.36);
  let a = '';
  // back flippers + tail
  a += path('M-66 14Q-96 20 -104 36Q-84 40 -60 26Z', skin, stroke(L, 3.5)) + path('M-80 0L-96 4L-80 10Z', skin, stroke(L, 3));
  // far front flipper
  a += path('M14 14Q-6 48 -40 60Q-30 40 -4 18Z', darken(skin, 0.08), stroke(L, 3.5));
  // belly
  a += path('M-78 8Q0 36 74 10L70 22Q0 46 -74 20Z', TURTLE.belly, stroke(TURTLE.bellyLine, 3));
  // shell dome
  a += path('M-82 12C-80 -40 -40 -62 0 -62C42 -62 80 -40 78 12Q0 24 -82 12Z', shell, stroke(sl, 4));
  const pat = o.shellPattern ?? 'scutes';
  if (pat === 'scutes') {
    a += path('M-26 -48L-14 -24L14 -24L26 -48M-14 -24L-20 6M14 -24L20 6M-14 -24L-48 -22M14 -24L48 -22M-48 -22L-70 -6M48 -22L68 -6M-48 -22L-56 10M48 -22L54 10', 'none', { ...stroke(sl, 3), opacity: 0.75 });
  } else if (pat === 'dots') {
    for (const [dx, dy, r] of [
      [0, -40, 6],
      [-34, -30, 5],
      [34, -30, 5],
      [-20, -8, 4.5],
      [20, -8, 4.5],
      [-58, -4, 4],
      [56, -4, 4],
      [0, 4, 4],
    ])
      a += circle(dx, dy, r, lighten(shell, 0.55));
  }
  a += path('M-78 10Q0 22 76 10', 'none', stroke(lighten(shell, 0.3), 5)) + path('M-82 12Q0 24 78 12', 'none', stroke(sl, 4));
  a += shine(-30, -44, 18, 7, -12, 0.45);
  // head + neck
  a += path('M66 0Q80 -8 92 -14', 'none', stroke(L, 30)) + path('M66 0Q80 -8 92 -14', 'none', stroke(skin, 22));
  const hx = 110;
  const hy = -22;
  const hw = headwear(o, hx, hy, 30);
  a += path(`M${hx - 30} ${hy + 2}C${hx - 30} ${hy - 24} ${hx - 12} ${hy - 32} ${hx + 4} ${hy - 32}C${hx + 26} ${hy - 32} ${hx + 36} ${hy - 14} ${hx + 32} ${hy + 4}C${hx + 28} ${hy + 22} ${hx + 10} ${hy + 28} ${hx - 6} ${hy + 26}C${hx - 22} ${hy + 24} ${hx - 30} ${hy + 16} ${hx - 30} ${hy + 2}Z`, skin, stroke(L, 4));
  a += shine(hx - 12, hy - 20, 8, 4.5, -25, 0.5);
  a += face({ x: hx + 4, y: hy - 2, s: 0.8, mood: o.mood ?? 'happy', look: o.look ?? 1, gap: 13 });
  a += hw;
  // near front flipper (sweeping back)
  a += path('M30 10Q10 50 -34 70Q-30 48 6 12Z', skin, stroke(L, 3.5)) + path('M18 22Q4 44 -20 56', 'none', { ...stroke(lighten(skin, 0.4), 2.6), opacity: 0.8 });
  return place(a, x, y, s, o.flip);
}

/* ------------------------------------------------------------------ Inky the octopus */

export interface InkyOpts extends ReefCharOpts {
  color?: string;
  /** Total number of arms (3–10, default 8). Raised arms count too. */
  arms?: number;
  /** Light spots on the head. */
  spots?: boolean;
  /** Bow on the head (colour), or none. */
  bow?: string | false;
}

/** Inky the octopus (≈ 130 tall at s = 1; ground point between the arm curls). */
export function inky(x: number, y: number, o: InkyOpts = {}): string {
  const s = o.s ?? 1;
  const color = o.color ?? '#C9A6FF';
  const L = darken(color, 0.36);
  const sucker = lighten(color, 0.55);
  const count = Math.max(3, Math.min(10, o.arms ?? 8));
  const pose = o.pose ?? 'stand';
  const raised: number[] = [];
  if (pose === 'wave') raised.push(count - 1);
  if (pose === 'cheer') raised.push(0, count - 1);
  const held: number[] = pose === 'hold' ? [Math.floor(count / 2) - 1, Math.floor(count / 2)] : [];
  let back = '';
  let front = '';
  const arm = (d: string, tipX: number, tipY: number, frontArm: boolean, curl: number): string => {
    const curlD = `M${n(tipX)} ${n(tipY)}a${n(6 * curl)} 6 0 1 ${curl > 0 ? 1 : 0} ${n(10 * curl)} -4`;
    let out = path(d, 'none', stroke(L, 16)) + path(curlD, 'none', stroke(L, 11));
    out += path(d, 'none', stroke(frontArm ? color : darken(color, 0.1), 9.5)) + path(curlD, 'none', stroke(frontArm ? color : darken(color, 0.1), 5));
    return out;
  };
  for (let i = 0; i < count; i++) {
    const t = count === 1 ? 0.5 : i / (count - 1);
    const sx = -30 + 60 * t;
    const side = t < 0.5 ? -1 : 1;
    const isFront = i % 2 === 0;
    if (raised.includes(i)) {
      const ex = side * 74;
      const ey = -112;
      const d = `M${n(sx)} -48Q${n(side * 70)} -54 ${n(ex)} ${n(ey)}`;
      front += arm(d, ex, ey, true, -side);
      front += circle(side * 66, -72, 3, sucker) + circle(side * 70, -88, 2.6, sucker);
      continue;
    }
    if (held.includes(i)) {
      const ex = side * 14;
      const d = `M${n(sx)} -44Q${n(side * 34)} -24 ${n(ex)} -28`;
      front += arm(d, ex, -28, true, side);
      continue;
    }
    const ex = -78 + 156 * t;
    const ey = -8 - (isFront ? 0 : 6);
    const bend = (t - 0.5) * 30;
    const d = `M${n(sx)} -44Q${n(sx + bend)} -10 ${n(ex)} ${n(ey)}`;
    const part = arm(d, ex, ey, isFront, side);
    if (isFront) front += part + circle((sx + ex) / 2 + bend * 0.4, -20, 2.8, sucker) + circle(ex - side * 6, ey - 2, 2.4, sucker);
    else back += part;
  }
  let a = o.shadow === false ? '' : sshadow(0, 0, 70, 10, 0.2);
  a += back;
  // head dome
  a += path('M-44 -40C-54 -94 -28 -128 0 -128C28 -128 54 -94 44 -40Q0 -26 -44 -40Z', color, stroke(L, 4));
  if (o.spots !== false) a += circle(-24, -104, 5, sucker) + circle(-30, -88, 3.4, sucker) + circle(26, -100, 4, sucker) + circle(14, -116, 3, sucker);
  a += shine(-18, -110, 12, 6, -30, 0.5);
  if (o.holding) a += o.holding;
  a += front;
  a += face({ x: 0, y: -70, s: 1, mood: o.mood ?? 'happy', look: o.look, gap: 16 });
  if (o.bow) {
    const b = o.bow;
    a += path('M30 -118L14 -132V-108Z', b, stroke(darken(b, 0.34), 2.8)) + path('M30 -118L46 -132V-108Z', b, stroke(darken(b, 0.34), 2.8)) + circle(30, -118, 5, lighten(b, 0.2), stroke(darken(b, 0.34), 2.4));
  }
  const hw = headwear(o, 0, -92, 40);
  a += hw;
  return place(a, x, y, s, o.flip);
}

/* ------------------------------------------------------------------ Coral the reef fish */

export interface FishOpts {
  s?: number;
  mood?: Mood;
  look?: number;
  /** true = faces left. */
  flip?: boolean;
  color?: string;
  stripe?: string;
  /** Number of stripes (0–4). */
  stripes?: number;
  fin?: string;
  bow?: string | false;
  flower?: string | false;
}

/** Coral, a round pastel reef fish centred on (x, y), facing right. ≈ 120 wide × 80 tall at s = 1. */
export function coralFish(x: number, y: number, o: FishOpts = {}): string {
  const s = o.s ?? 1;
  const color = o.color ?? '#FF9DC4';
  const L = darken(color, 0.36);
  const fin = o.fin ?? '#FF9DC0';
  const fl = darken(fin, 0.34);
  const stripe = o.stripe ?? '#E9DEFF';
  const count = Math.max(0, Math.min(4, o.stripes ?? 3));
  let a = '';
  // tail
  a += path('M-36 0C-50 -10 -58 -26 -66 -28C-72 -14 -66 -4 -62 0C-66 4 -72 14 -66 28C-58 26 -50 10 -36 0Z', fin, stroke(fl, 3.5));
  a += path('M-46 -6L-60 -18M-46 6L-60 18', 'none', { ...stroke(fl, 2), opacity: 0.6 });
  // dorsal frill
  a += path('M-24 -30C-22 -50 -2 -56 10 -50C6 -46 12 -42 18 -36Z', fin, stroke(fl, 3.5)) + path('M-14 -36L-10 -48M-2 -38L2 -50', 'none', { ...stroke(fl, 2), opacity: 0.6 });
  // belly fin
  a += path('M-6 32C-4 44 6 48 14 44C10 40 10 36 12 32Z', fin, stroke(fl, 3));
  // body
  const body = 'M-40 0C-40 -26 -16 -38 8 -38C34 -38 54 -20 54 0C54 20 34 38 8 38C-16 38 -40 26 -40 0Z';
  a += path(body, color, stroke(L, 4));
  // stripes follow the body outline (half-height of an ellipse centred x=7, rx 47, ry 38)
  const hh = (xx: number) => 38 * Math.sqrt(Math.max(0, 1 - ((xx - 7) / 47) ** 2)) - 1.5;
  const slots = [[-22], [-24, 2], [-26, -6, 14], [-30, -14, 2, 18]][Math.max(0, count - 1)] ?? [];
  if (count > 0)
    for (const sx of slots) {
      const w = 6;
      const x0 = sx - w;
      const x1 = sx + w;
      a += path(`M${n(x0)} ${n(-hh(x0))}Q${n(sx - w * 1.8)} 0 ${n(x0)} ${n(hh(x0))}L${n(x1)} ${n(hh(x1))}Q${n(sx + w * 0.2)} 0 ${n(x1)} ${n(-hh(x1))}Z`, stripe, stroke(lighten(L, 0.2), 2.4));
    }
  a += path(body, 'none', stroke(L, 4));
  a += shine(-6, -26, 12, 5, -10, 0.55);
  // side fin
  a += path('M4 8C-6 14 -10 24 -4 28C4 26 12 18 12 10Z', fin, stroke(fl, 3));
  a += face({ x: 24, y: -6, s: 0.72, mood: o.mood ?? 'happy', look: o.look ?? 0.6, gap: 12 });
  if (o.bow) {
    const b = o.bow;
    a += path('M8 -40L-6 -52V-30Z', b, stroke(darken(b, 0.34), 2.6)) + path('M8 -40L22 -52V-30Z', b, stroke(darken(b, 0.34), 2.6)) + circle(8, -40, 4.4, lighten(b, 0.2), stroke(darken(b, 0.34), 2.2));
  }
  if (o.flower) a += flower(30, -34, 7, o.flower);
  return place(a, x, y, s, o.flip);
}

/* ------------------------------------------------------------------ Pinch the crab */

export interface PinchOpts extends ReefCharOpts {
  color?: string;
  /** Claw colour (defaults to the body colour). */
  claw?: string;
}

/** Pinch the crab (≈ 120 tall at s = 1 with claws up; ground point between the legs). */
export function pinch(x: number, y: number, o: PinchOpts = {}): string {
  const s = o.s ?? 1;
  const color = o.color ?? '#FF9E8E';
  const L = darken(color, 0.36);
  const claw = o.claw ?? color;
  const cl = darken(claw, 0.36);
  let a = o.shadow === false ? '' : sshadow(0, 0, 60, 9, 0.2);
  // legs (3 each side)
  for (const sx of [-1, 1]) {
    for (let i = 0; i < 3; i++) {
      const d = `M${sx * (24 + i * 4)} ${-30 + i * 6}Q${sx * (52 + i * 6)} ${-34 + i * 8} ${sx * (54 + i * 4)} -2`;
      a += path(d, 'none', stroke(L, 10)) + path(d, 'none', stroke(color, 5));
    }
  }
  // eye stalks with little pearls on top (antennae-like)
  for (const sx of [-1, 1]) a += path(`M${sx * 14} -62L${sx * 18} -80`, 'none', stroke(L, 8)) + path(`M${sx * 14} -62L${sx * 18} -80`, 'none', stroke(color, 4)) + circle(sx * 18, -82, 5, lighten(color, 0.5), stroke(L, 2.6));
  // body
  a += path('M-50 -34C-52 -58 -28 -70 0 -70C28 -70 52 -58 50 -34C48 -18 28 -12 0 -12C-28 -12 -48 -18 -50 -34Z', color, stroke(L, 4));
  a += path('M-30 -20Q0 -12 30 -20', 'none', { ...stroke(lighten(color, 0.4), 4), opacity: 0.8 });
  a += shine(-26, -56, 10, 5, -25, 0.5);
  if (o.holding) a += o.holding;
  // claws
  const pose = o.pose ?? 'stand';
  const clawAt: Array<[number, number, number]> = pose === 'cheer' ? [[-66, -104, -1], [66, -104, 1]] : pose === 'wave' ? [[-62, -70, -1], [70, -112, 1]] : pose === 'hold' ? [[-46, -26, -1], [46, -26, 1]] : [[-62, -70, -1], [62, -70, 1]];
  for (const [cx, cy, side] of clawAt) {
    const d = `M${side * 44} -42Q${side * 62} -44 ${cx} ${cy + 14}`;
    a += path(d, 'none', stroke(L, 12)) + path(d, 'none', stroke(color, 6.5));
    // pincer: big round with a notch on top
    a += g(
      path('M0 14C-16 14 -20 -2 -16 -12C-14 -18 -8 -20 -4 -16L0 -6L4 -18C10 -22 18 -16 18 -4C18 8 12 14 0 14Z', claw, stroke(cl, 3.5)) + shine(-9, -4, 3.4, 2, -30, 0.55),
      { transform: `translate(${cx} ${cy}) rotate(${side * 10}) scale(${side} 1)` },
    );
  }
  const hw = headwear(o, 0, -48, 34);
  a += face({ x: 0, y: -44, s: 0.92, mood: o.mood ?? 'happy', look: o.look, gap: 15 });
  a += hw;
  return place(a, x, y, s, o.flip);
}

/* ------------------------------------------------------------------ Marina the seahorse */

export interface MarinaOpts extends ReefCharOpts {
  color?: string;
  belly?: string;
  fin?: string;
  /** Little crown/crest tint. */
  crest?: string;
}

/** Marina the seahorse (≈ 160 tall at s = 1; ground point at the bottom of her tail curl). Faces right. */
export function marina(x: number, y: number, o: MarinaOpts = {}): string {
  const s = o.s ?? 1;
  const color = o.color ?? '#FFC2DD';
  const L = darken(color, 0.38);
  const belly = o.belly ?? '#FFF0D6';
  const fin = o.fin ?? '#C9AEFF';
  const fl = darken(fin, 0.34);
  let a = o.shadow === false ? '' : sshadow(0, 0, 30, 6, 0.18);
  // curly tail
  const tail = 'M-6 -52C-14 -26 -10 -6 8 -4C24 -2 28 -20 16 -26C6 -30 0 -20 8 -14';
  a += path(tail, 'none', stroke(L, 20)) + path(tail, 'none', stroke(color, 13));
  for (const [tx, ty] of [
    [-11, -38],
    [-10, -22],
    [-2, -9],
  ])
    a += path(`M${tx - 5} ${ty}h10`, 'none', { ...stroke(L, 2), opacity: 0.45 });
  // back fin
  a += path('M-26 -92C-46 -96 -52 -76 -46 -64C-40 -66 -34 -70 -28 -70Z', fin, stroke(fl, 3.2)) + path('M-30 -88L-44 -82M-30 -78L-44 -72', 'none', { ...stroke(fl, 2), opacity: 0.6 });
  // body
  const body = 'M-22 -118C-34 -96 -32 -70 -18 -52C-8 -40 12 -42 20 -58C30 -80 24 -104 10 -118Z';
  a += path(body, color, stroke(L, 4));
  a += path('M-4 -104C10 -96 16 -78 12 -62C6 -50 -6 -50 -12 -60C-4 -76 -6 -92 -4 -104Z', belly);
  a += path('M-2 -96H12M0 -84H16M0 -72H15M-4 -60H10', 'none', { ...stroke(darken(belly, 0.2), 2.2), opacity: 0.8 });
  a += path(body, 'none', stroke(L, 4));
  // head + snout
  a += path('M14 -142L44 -138Q50 -136 48 -130Q46 -124 40 -126L14 -128Z', color, stroke(L, 3.5)) + ellipse(46, -132, 3, 5, L, { opacity: 0.25 });
  a += circle(0, -138, 28, color, stroke(L, 4));
  // crest
  const crest = o.crest ?? fin;
  a += path('M-14 -162L-10 -178L-2 -166L4 -182L10 -164L18 -174L18 -158Z', crest, stroke(darken(crest, 0.34), 3));
  a += circle(0, -138, 27, color);
  a += shine(-12, -154, 8, 4.5, -25, 0.5);
  a += face({ x: 2, y: -138, s: 0.78, mood: o.mood ?? 'happy', look: o.look ?? 0.5, gap: 12 });
  const hw = headwear(o, 0, -138, 28);
  a += hw;
  if (o.holding) a += o.holding;
  return place(a, x, y, s, o.flip);
}

/* ------------------------------------------------------------------ Splash the dolphin */

export interface SplashOpts extends Omit<ReefCharOpts, 'pose'> {
  color?: string;
  belly?: string;
  /** 'swim' (level, default), 'jump' (arched up), 'wave' (flipper raised). */
  pose?: 'swim' | 'jump' | 'wave';
}

/** Splash the dolphin, centred on its body, facing right. ≈ 230 wide at s = 1. */
export function splash(x: number, y: number, o: SplashOpts = {}): string {
  const s = o.s ?? 1;
  const color = o.color ?? '#9CC9FF';
  const L = darken(color, 0.38);
  const belly = o.belly ?? '#EAF5FF';
  const pose = o.pose ?? 'swim';
  let a = '';
  // tail flukes
  a += path('M-92 -6Q-112 -16 -126 -40Q-110 -38 -98 -28Q-104 -8 -92 -6ZM-92 -6Q-110 6 -130 4Q-120 -6 -102 -14Z', color, stroke(L, 3.5));
  // far flipper
  a += path('M16 18Q4 40 -14 44Q-6 30 2 16Z', darken(color, 0.1), stroke(L, 3));
  // body
  const body = 'M-94 -8C-74 -34 -30 -52 18 -50C54 -48 78 -34 88 -16C96 -16 116 -12 122 -6C124 0 116 4 104 4C92 6 84 10 72 18C40 36 -20 34 -62 16C-78 10 -88 2 -94 -8Z';
  a += path(body, color, stroke(L, 4));
  a += path('M-70 10C-40 26 20 30 66 14C80 10 96 4 112 2C116 0 118 -2 118 -4C108 -2 94 0 84 2C50 14 -20 18 -70 10Z', belly);
  a += path(body, 'none', stroke(L, 4));
  // dorsal fin
  a += path('M-14 -46Q-12 -76 -34 -86Q-24 -66 -42 -44Z', color, stroke(L, 3.5));
  a += shine(-10, -38, 26, 6, -6, 0.45);
  // blowhole
  a += path('M44 -46q4 -4 8 0', 'none', stroke(L, 2.6));
  a += face({ x: 66, y: -18, s: 0.74, mood: o.mood ?? 'joy', look: o.look ?? 0.8, gap: 12 });
  // near flipper
  if (pose === 'wave') a += path('M24 8Q36 -26 56 -40Q60 -20 38 10Z', color, stroke(L, 3.5));
  else a += path('M24 10Q14 36 -6 46Q2 28 10 12Z', color, stroke(L, 3.5));
  const hw = headwear(o, 60, -22, 30);
  a += hw;
  if (o.holding) a += o.holding;
  return place(a, x, y, s, o.flip, pose === 'jump' ? (o.flip ? 24 : -24) : 0);
}

/* ------------------------------------------------------------------ tiny fish & schools */

/** One tiny fish centred on (x, y), facing right (≈ 40 wide at s = 1). */
export function tinyFish(x: number, y: number, s: number, color: string = R.brights[2], o: { flip?: boolean; stripe?: string | false; tail?: string } = {}): string {
  const L = darken(color, 0.38);
  const tail = o.tail ?? color;
  let a = path('M-12 0L-24 -10Q-22 0 -24 10Z', tail, stroke(darken(tail, 0.38), 2.6));
  a += path('M-14 0C-14 -10 -4 -14 4 -14C14 -14 22 -6 22 0C22 6 14 14 4 14C-4 14 -14 10 -14 0Z', color, stroke(L, 2.8));
  if (o.stripe !== false) a += path('M-2 -12Q-6 0 -2 12', 'none', stroke(o.stripe ?? lighten(color, 0.6), 4));
  a += path('M-14 0C-14 -10 -4 -14 4 -14C14 -14 22 -6 22 0C22 6 14 14 4 14C-4 14 -14 10 -14 0Z', 'none', stroke(L, 2.8));
  a += circle(11, -3, 3.4, L) + circle(12.2, -4.2, 1.2, '#FFFFFF') + path('M14 5Q17 7 19 4', 'none', stroke(L, 1.8));
  a += shine(0, -8, 5, 2, -10, 0.6);
  return place(a, x, y, s, !!o.flip);
}

/** Scene centres of the fish in a school (for count badges and hit areas). Same options as fishSchool. */
export function schoolPoints(x: number, y: number, count: number, o: { s?: number; spread?: number; seed?: number; flip?: boolean } = {}): Array<[number, number]> {
  const sp = (o.spread ?? 1) * (o.s ?? 1);
  const dir = o.flip ? -1 : 1;
  const r = rng(o.seed ?? 7);
  // tidy arrowhead formation behind the leader, with a little jitter
  return range(count).map((i) => {
    const row = Math.ceil(i / 2);
    const side = i === 0 ? 0 : i % 2 ? -1 : 1;
    return [x + dir * (-row * 34 * sp + (r() - 0.5) * 8 * sp), y + side * row * 22 * sp + (r() - 0.5) * 6 * sp] as [number, number];
  });
}

/** A small school of `count` tiny fish led from (x, y), swimming right (flip to swim left). `colors` cycles per fish. */
export function fishSchool(x: number, y: number, o: { count?: number; color?: string; colors?: string[]; s?: number; spread?: number; seed?: number; flip?: boolean; stripe?: string | false } = {}): string {
  const s = o.s ?? 1;
  return schoolPoints(x, y, o.count ?? 5, o)
    .map(([px, py], i) => tinyFish(px, py, s * (i === 0 ? 1.08 : 1), o.colors ? o.colors[i % o.colors.length] : (o.color ?? R.brights[2]), { stripe: o.stripe, flip: o.flip }))
    .join('');
}
