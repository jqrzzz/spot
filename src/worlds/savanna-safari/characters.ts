/**
 * Savanna Safari — the cast.
 *
 *  - Kito   — a cuddly elephant calf with huge soft ears and a curly trunk (the main character).
 *  - Zuri   — a tall, gentle giraffe; her spots (count, colour, shape) are parameters.
 *  - Jabari — a fluffy lion cub with a little ruff and a tufted tail.
 *  - Ziggy  — a bouncy zebra foal; the number of body stripes is a parameter.
 *  - Kiko   — a curious meerkat who loves to keep a lookout.
 * Plus herds and flocks for counting: zebras, gazelles, flamingos, songbirds, butterflies,
 * and a few extra friends (a peeking hippo, a tortoise, a grown-up elephant).
 *
 * Every main character is drawn around its ground point (0, 0) and placed with `place()`.
 * Herd animals are side views facing right (flip to face left), also on their ground point.
 * All faces come from the shared `face()` so they match the rest of Little Wonder.
 */
import { P, circle, darken, ellipse, face, g, lighten, n, path, polar, puff, range, rect, rng, shine, stroke } from '../../art/kit.ts';
import type { Mood } from '../../art/kit.ts';
import { SV, gshadow, place, songbird, toScene } from './props.ts';

export { songbird };

export type Pose = 'stand' | 'wave' | 'hold' | 'cheer';

export interface SafariCharOpts {
  s?: number;
  mood?: Mood;
  /** Pupils: -1 looks left, 1 looks right. */
  look?: number;
  flip?: boolean;
  /** Something held in front (local coords, drawn over the body, under the arms). */
  holding?: string;
  shadow?: boolean;
  /** Safari bush hat colour, or false. */
  hat?: string | false;
  hatBand?: string;
  /** Neck bandana colour, or false. */
  scarf?: string | false;
  /** Little satchel bag (colour) worn across the body, or false. */
  bag?: string | false;
  /** Flower behind the ear (colour), or false. */
  flower?: string | false;
  /** Round glasses (frame colour), or false. */
  glasses?: string | false;
}

/* ------------------------------------------------------------------ accessories */

/** Safari bush hat sitting on a head top at (cx, top), half-width hw. */
export function safariHat(cx: number, top: number, hw: number, color: string = '#EED9A8', band: string = SV.coral): string {
  const ln = darken(color, 0.38);
  const brimY = top + hw * 0.26;
  return (
    path(`M${n(cx - hw * 1.42)} ${n(brimY + hw * 0.06)}Q${n(cx)} ${n(brimY - hw * 0.3)} ${n(cx + hw * 1.42)} ${n(brimY + hw * 0.06)}Q${n(cx + hw * 1.2)} ${n(brimY + hw * 0.3)} ${n(cx)} ${n(brimY + hw * 0.24)}Q${n(cx - hw * 1.2)} ${n(brimY + hw * 0.3)} ${n(cx - hw * 1.42)} ${n(brimY + hw * 0.06)}Z`, color, stroke(ln, 3.4)) +
    path(`M${n(cx - hw * 0.8)} ${n(brimY)}C${n(cx - hw * 0.84)} ${n(top - hw * 0.58)} ${n(cx + hw * 0.84)} ${n(top - hw * 0.58)} ${n(cx + hw * 0.8)} ${n(brimY)}Q${n(cx)} ${n(brimY + hw * 0.1)} ${n(cx - hw * 0.8)} ${n(brimY)}Z`, color, stroke(ln, 3.4)) +
    path(`M${n(cx - hw * 0.12)} ${n(top - hw * 0.3)}Q${n(cx)} ${n(top - hw * 0.18)} ${n(cx + hw * 0.12)} ${n(top - hw * 0.3)}`, 'none', { ...stroke(ln, 2.4), opacity: 0.5 }) +
    path(`M${n(cx - hw * 0.8)} ${n(brimY - hw * 0.12)}Q${n(cx)} ${n(brimY - hw * 0.02)} ${n(cx + hw * 0.8)} ${n(brimY - hw * 0.12)}`, 'none', stroke(band, hw * 0.2)) +
    path(`M${n(cx - hw * 0.5)} ${n(top - hw * 0.2)}Q${n(cx - hw * 0.3)} ${n(top - hw * 0.4)} ${n(cx)} ${n(top - hw * 0.42)}`, 'none', { ...stroke('#FFFFFF', 3), opacity: 0.55 })
  );
}

/** Five-petal flower centred on (x, y), petal radius r. */
export function flowerPin(x: number, y: number, r: number, color: string = SV.pink, center: string = SV.marigold): string {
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

/** Round glasses: lenses centred on (cx ± gap, y), radius r. */
export function roundGlasses(cx: number, y: number, gap: number, r: number, color: string): string {
  const ln = darken(color, 0.2);
  return (
    circle(cx - gap, y, r, '#FFFFFF', { ...stroke(ln, Math.max(3, r * 0.32)), 'fill-opacity': 0.25 }) +
    circle(cx + gap, y, r, '#FFFFFF', { ...stroke(ln, Math.max(3, r * 0.32)), 'fill-opacity': 0.25 }) +
    path(`M${n(cx - gap + r)} ${n(y - r * 0.2)}Q${n(cx)} ${n(y - r * 0.6)} ${n(cx + gap - r)} ${n(y - r * 0.2)}`, 'none', stroke(ln, Math.max(2, r * 0.22))) +
    path(`M${n(cx - gap - r * 0.5)} ${n(y - r * 0.4)}l${n(r * 0.3)} ${n(-r * 0.25)}M${n(cx + gap - r * 0.5)} ${n(y - r * 0.4)}l${n(r * 0.3)} ${n(-r * 0.25)}`, 'none', { ...stroke('#FFFFFF', 2), opacity: 0.9 })
  );
}

/** Neck bandana tied at the front, around a neck centred on (0, y) with half-width hw. */
export function bandana(y: number, hw: number, color: string, dots = '#FFFFFF'): string {
  const ln = darken(color, 0.34);
  return (
    path(`M${-hw} ${y - 4}Q0 ${y + 8} ${hw} ${y - 4}L${hw + 1} ${y + 6}Q0 ${y + 20} ${-hw - 1} ${y + 6}Z`, color, stroke(ln, 3.2)) +
    path(`M${-hw * 0.45} ${y + 8}L0 ${y + hw * 0.9 + 12}L${hw * 0.45} ${y + 8}Z`, color, stroke(ln, 3.2)) +
    circle(-hw * 0.5, y + 6, 2.2, dots) +
    circle(hw * 0.5, y + 6, 2.2, dots) +
    circle(0, y + hw * 0.45 + 12, 2.4, dots) +
    circle(-hw * 0.12, y + 18, 2, dots)
  );
}

/** Satchel bag: strap from the shoulder (sx, sy) to a bag hanging at (bx, by). */
export function satchel(sx: number, sy: number, bx: number, by: number, color: string): string {
  const ln = darken(color, 0.36);
  return (
    path(`M${sx} ${sy}L${bx} ${by - 10}`, 'none', stroke(ln, 7)) +
    path(`M${sx} ${sy}L${bx} ${by - 10}`, 'none', stroke(lighten(color, 0.2), 3.4)) +
    rect(bx - 15, by - 12, 30, 24, 7, color, stroke(ln, 3)) +
    path(`M${bx - 15} ${by - 4}Q${bx} ${by + 4} ${bx + 15} ${by - 4}`, 'none', stroke(ln, 2.6)) +
    circle(bx, by + 1, 3, SV.marigold, stroke(darken(SV.marigold, 0.35), 1.6))
  );
}

interface Head {
  /** Head centre and radius-ish size, eye line and the y of the head top. */
  cx: number;
  top: number;
  hw: number;
  eyeY: number;
  gap: number;
  /** Where a flower goes. */
  fx: number;
  fy: number;
}

/** Front accessories (glasses, flower, hat) for a head. */
function headwear(o: SafariCharOpts, h: Head): string {
  let a = '';
  if (o.glasses) a += roundGlasses(h.cx, h.eyeY, h.gap, h.gap * 0.74, o.glasses);
  if (o.flower) a += flowerPin(h.fx, h.fy, h.hw * 0.3, o.flower);
  if (o.hat) a += safariHat(h.cx, h.top, h.hw, o.hat, o.hatBand);
  return a;
}

/** A stroked limb from the shoulder to a round hand/paw. */
function limb(x0: number, y0: number, x1: number, y1: number, bend: number, fill: string, line: string, hand: string, w = 18, hr = 8): string {
  const d = `M${x0} ${y0}Q${n((x0 + x1) / 2 + bend)} ${n((y0 + y1) / 2)} ${x1} ${y1}`;
  return path(d, 'none', stroke(line, w)) + path(d, 'none', stroke(fill, w - 7)) + circle(x1, y1, hr, hand, stroke(line, 3));
}

/** Arm end points for a pose: [left, right] as [x0, y0, x1, y1, bend]. */
function armsFor(pose: string, sy: number, sx: number): Array<[number, number, number, number, number]> {
  switch (pose) {
    case 'wave':
      return [
        [-sx, sy, -sx - 12, sy + 30, -4],
        [sx, sy, sx + 38, sy - 46, 12],
      ];
    case 'cheer':
      return [
        [-sx, sy, -sx - 38, sy - 46, -12],
        [sx, sy, sx + 38, sy - 46, 12],
      ];
    case 'hold':
      return [
        [-sx, sy, -12, sy + 24, -8],
        [sx, sy, 12, sy + 24, 8],
      ];
    default:
      return [
        [-sx, sy, -sx - 12, sy + 30, -4],
        [sx, sy, sx + 12, sy + 30, 4],
      ];
  }
}

/** A small mood-matching mouth (for snouts where face()'s own mouth is hidden). */
function miniMouth(x: number, y: number, mood: Mood, k = 1): string {
  const st = { ...stroke(P.ink, 2.6 * k), fill: 'none' };
  switch (mood) {
    case 'joy':
    case 'silly':
      return path(`M${n(x - 7 * k)} ${n(y)}Q${n(x)} ${n(y + 12 * k)} ${n(x + 7 * k)} ${n(y)}Z`, P.ink, stroke(P.ink, 1.6 * k)) + ellipse(x, y + 5 * k, 3.6 * k, 2.2 * k, P.tongue);
    case 'surprised':
      return ellipse(x, y + 3 * k, 3.4 * k, 4.4 * k, P.ink);
    case 'sad':
    case 'grumpy':
      return path(`M${n(x - 6 * k)} ${n(y + 4 * k)}Q${n(x)} ${n(y - 2 * k)} ${n(x + 6 * k)} ${n(y + 4 * k)}`, 'none', st);
    default:
      return path(`M${n(x - 6 * k)} ${n(y)}Q${n(x)} ${n(y + 6 * k)} ${n(x + 6 * k)} ${n(y)}`, 'none', st);
  }
}

/* ------------------------------------------------------------------ Kito the elephant calf */

const ELE = { skin: '#BCC5EA', line: '#7A80B6', ear: '#FFC6D8', nail: '#FFF4E4', tuft: '#9AA2D6' };

export type Trunk = 'down' | 'up' | 'curl' | 'spray';

export interface KitoOpts extends SafariCharOpts {
  /** 'stand' | 'wave' | 'hold' | 'cheer' | 'sit'. */
  pose?: Pose | 'sit';
  /** Trunk shape: hanging down (default), raised up, curled, or spraying water. */
  trunk?: Trunk;
  /** Water colour of the spray. */
  spray?: string;
  /** Ears spread out (default) or flapping up. */
  ears?: 'out' | 'up';
  skin?: string;
  /** Inner-ear colour. */
  earColor?: string;
  /** Little tusks. */
  tusks?: boolean;
  /** Toenail colour. */
  nails?: string;
}

/**
 * Kito the elephant calf. Standing ≈ 190 wide (ears) × 190 tall at s = 1; 'sit' is ≈ 24
 * shorter. Ground point between the feet.
 */
export function kito(x: number, y: number, o: KitoOpts = {}): string {
  const s = o.s ?? 1;
  const skin = o.skin ?? ELE.skin;
  const L = o.skin ? darken(skin, 0.38) : ELE.line;
  const nail = o.nails ?? ELE.nail;
  const pose = o.pose ?? 'stand';
  const sit = pose === 'sit';
  const mood = o.mood ?? 'happy';
  const dy = sit ? 24 : 0;
  let a = o.shadow === false ? '' : gshadow(0, 0, 60, 10, 0.2);
  let b = '';
  // tail
  b += path('M-36 -46Q-54 -48 -58 -32', 'none', stroke(L, 7)) + path('M-36 -46Q-54 -48 -58 -32', 'none', stroke(skin, 3)) + ellipse(-58, -27, 4.5, 7, darken(skin, 0.2), stroke(L, 2));
  // legs (standing)
  if (!sit) {
    for (const lx of [-1, 1]) {
      const x0 = lx < 0 ? -34 : 6;
      b += path(`M${x0} -40V-6Q${x0} 2 ${x0 + 14} 2Q${x0 + 28} 2 ${x0 + 28} -6V-40Z`, skin, stroke(L, 3.5));
      for (const tx of [5, 14, 23]) b += path(`M${x0 + tx - 3.4} 1A3.4 3.4 0 0 1 ${x0 + tx + 3.4} 1Z`, nail, stroke(L, 1.8));
    }
  }
  // ears behind the head
  const earUp = o.ears === 'up';
  const earC = o.earColor ?? ELE.ear;
  for (const side of [-1, 1]) {
    const ear =
      path('M-30 -152C-66 -180 -104 -152 -98 -112C-94 -84 -60 -82 -36 -106Z', skin, stroke(L, 4)) +
      path('M-38 -144C-62 -162 -88 -144 -86 -116C-82 -96 -60 -96 -44 -112Z', earC) +
      path('M-70 -150Q-84 -142 -88 -124', 'none', { ...stroke('#FFFFFF', 3.4), opacity: 0.5 });
    b += g(ear, { transform: `${side > 0 ? 'scale(-1 1)' : ''}${earUp ? ' rotate(24 -34 -128)' : ''}` });
  }
  // body
  b += path('M-42 -30C-52 -72 -32 -106 0 -106C32 -106 52 -72 42 -30Q0 -14 -42 -30Z', skin, stroke(L, 4));
  b += ellipse(0, -58, 22, 24, lighten(skin, 0.35));
  b += shine(-26, -82, 8, 5, -30, 0.4);
  if (o.bag) b += satchel(-26, -96, 30, -50, o.bag);
  if (o.holding) b += o.holding;
  const armPose = sit ? 'stand' : pose;
  for (const [x0, y0, x1, y1, bd] of armsFor(armPose, -86, 32)) {
    b += limb(x0, y0, x1, y1, bd, skin, L, skin, 21, 9.5);
    b += circle(x1 - 3, y1 + 5, 2, nail) + circle(x1 + 3, y1 + 5, 2, nail);
  }
  if (o.scarf) b += bandana(-94, 34, o.scarf);
  // head
  b += path('M-44 -134C-46 -166 -24 -180 0 -180C24 -180 46 -166 44 -134C42 -110 24 -96 0 -96C-24 -96 -42 -110 -44 -134Z', skin, stroke(L, 4));
  b += path('M-4 -178Q-8 -192 2 -194M2 -179Q4 -192 12 -190M-10 -177Q-18 -186 -14 -192', 'none', stroke(darken(skin, 0.25), 3.2));
  b += shine(-20, -160, 10, 6, -25, 0.5);
  b += face({ x: 0, y: -142, s: 1.15, mood, look: o.look, gap: 19, blush: '#FF9DBA' });
  // trunk (covers face()'s own mouth; a small mouth is drawn beside it)
  const trunk = o.trunk ?? 'down';
  b += ellipse(0, -120, 14, 13, skin);
  if (o.tusks) b += path('M-14 -116Q-18 -104 -10 -98Q-10 -108 -6 -114ZM14 -116Q18 -104 10 -98Q10 -108 6 -114Z', '#FFFBEE', stroke(L, 2.4));
  let td: string;
  let tip: [number, number];
  let tipAng: number;
  if (trunk === 'up' || trunk === 'spray') {
    td = 'M2 -122C28 -112 56 -118 62 -142C66 -158 62 -170 54 -176';
    tip = [54, -176];
    tipAng = -130;
  } else if (trunk === 'curl') {
    td = 'M0 -126C0 -104 12 -94 24 -98C34 -102 32 -116 22 -116';
    tip = [22, -116];
    tipAng = 180;
  } else {
    td = 'M0 -126C0 -106 -2 -96 4 -88C10 -80 20 -80 24 -88';
    tip = [24, -88];
    tipAng = -60;
  }
  b += path(td, 'none', stroke(L, 23)) + path(td, 'none', stroke(skin, 16));
  b += ellipse(tip[0], tip[1], 9, 7, skin, { ...stroke(L, 3), transform: `rotate(${tipAng + 90} ${tip[0]} ${tip[1]})` });
  const [nx1, ny1] = polar(tip[0], tip[1], 3, tipAng + 90);
  const [nx2, ny2] = polar(tip[0], tip[1], 3, tipAng - 90);
  b += circle(nx1, ny1, 1.6, L) + circle(nx2, ny2, 1.6, L);
  if (trunk === 'down') b += path('M-7 -112q7 3 14 0M-6 -102q6 3 12 0', 'none', { ...stroke(L, 2.2), opacity: 0.55 });
  else if (trunk === 'curl') b += path('M-7 -112q7 3 14 0', 'none', { ...stroke(L, 2.2), opacity: 0.55 });
  else b += path('M22 -126q2 7 -1 13M38 -126q4 6 2 13', 'none', { ...stroke(L, 2.2), opacity: 0.55 });
  b += miniMouth(trunk === 'up' || trunk === 'spray' ? -10 : -20, trunk === 'up' || trunk === 'spray' ? -112 : -116, mood, 1.1);
  if (trunk === 'spray') {
    const sc = o.spray ?? '#9FDCF2';
    for (const [dx, dy2, r] of [
      [52, -196, 5],
      [64, -206, 4],
      [40, -210, 4.5],
      [74, -194, 3.5],
      [30, -198, 3.5],
      [58, -222, 3.5],
      [46, -230, 3],
      [70, -216, 3],
    ] as const)
      b += path(`M${dx} ${dy2 - r * 1.6}C${dx + r} ${dy2 - r * 0.2} ${dx + r} ${dy2 + r} ${dx} ${dy2 + r}C${dx - r} ${dy2 + r} ${dx - r} ${dy2 - r * 0.2} ${dx} ${dy2 - r * 1.6}Z`, sc, stroke(darken(sc, 0.3), 1.8));
  }
  b += headwear(o, { cx: 0, top: -180, hw: 42, eyeY: -142, gap: 19 * 1.15, fx: -38, fy: -166 });
  a += sit ? g(b, { transform: `translate(0 ${dy})` }) : b;
  if (sit) {
    for (const side of [-1, 1]) {
      a += ellipse(side * 24, -8, 18, 12, skin, stroke(L, 3.5)) + ellipse(side * 24, -6, 11, 7, lighten(skin, 0.3));
      for (const tx of [-9, 0, 9]) a += circle(side * 24 + tx, -18, 3, nail, stroke(L, 1.6));
    }
  }
  return place(a, x, y, s, o.flip);
}

/* ------------------------------------------------------------------ Zuri the giraffe */

const GIR = { coat: '#FFDA8E', line: '#BF8A50', spot: '#EE9A5C', cream: '#FFF3DA', hoof: '#9A6A56', mane: '#E79A6C', knob: '#C98A5E', ear: '#FFC2C8' };

export type SpotShape = 'patch' | 'round' | 'heart' | 'star';

export interface ZuriOpts extends SafariCharOpts {
  pose?: Pose;
  coat?: string;
  /** Number of spots (0–14). Default 10. Spots alternate body / neck. */
  spots?: number;
  spotColor?: string;
  spotShape?: SpotShape;
  /** Neck straight up, or tilted so her head leans to the right. */
  neck?: 'straight' | 'tilt';
  mane?: string;
  /** Bow on her left ossicone (colour), or false. */
  bow?: string | false;
}

/** Spot slots: [x, y, r, onNeck]. */
const ZURI_SPOTS: Array<[number, number, number, boolean]> = [
  [-22, -74, 12, false],
  [-6, -124, 9.5, true],
  [21, -84, 11, false],
  [7, -150, 9, true],
  [-26, -50, 9.5, false],
  [-6, -174, 8.5, true],
  [27, -58, 9.5, false],
  [6, -196, 7.5, true],
  [2, -102, 8, false],
  [-14, -30, 6, false],
  [14, -24, 6, false],
  [-32, -92, 6, false],
  [33, -100, 6, false],
  [0, -64, 7, false],
];

function spotShape(x: number, y: number, r: number, kind: SpotShape, color: string, seed: number): string {
  const ln = darken(color, 0.22);
  if (kind === 'round') return circle(x, y, r, color, stroke(ln, 1.8));
  if (kind === 'heart') return path(`M${n(x)} ${n(y + r * 0.95)}C${n(x - r * 1.4)} ${n(y + r * 0.05)} ${n(x - r * 1.05)} ${n(y - r * 1.05)} ${n(x)} ${n(y - r * 0.4)}C${n(x + r * 1.05)} ${n(y - r * 1.05)} ${n(x + r * 1.4)} ${n(y + r * 0.05)} ${n(x)} ${n(y + r * 0.95)}Z`, color, stroke(ln, 1.8));
  if (kind === 'star') {
    let d = '';
    for (let i = 0; i < 10; i++) {
      const [px, py] = polar(x, y, i % 2 ? r * 0.55 : r * 1.25, -90 + i * 36);
      d += `${i ? 'L' : 'M'}${n(px)} ${n(py)}`;
    }
    return path(d + 'Z', color, stroke(ln, 1.8));
  }
  const r2 = rng(seed);
  const pts = range(6).map((i) => polar(x, y, r * (0.85 + r2() * 0.35), i * 60 + r2() * 20));
  let d = `M${n((pts[0][0] + pts[1][0]) / 2)} ${n((pts[0][1] + pts[1][1]) / 2)}`;
  for (let i = 1; i <= 6; i++) {
    const p = pts[i % 6];
    const q = pts[(i + 1) % 6];
    d += `Q${n(p[0])} ${n(p[1])} ${n((p[0] + q[0]) / 2)} ${n((p[1] + q[1]) / 2)}`;
  }
  return path(d + 'Z', color, stroke(ln, 1.8));
}

/**
 * Zuri the giraffe (≈ 280 tall at s = 1 to the ossicone tips, ≈ 125 wide). Ground point
 * between her hooves. Her neck and head tilt together with `neck: 'tilt'`.
 */
export function zuri(x: number, y: number, o: ZuriOpts = {}): string {
  const s = o.s ?? 1;
  const coat = o.coat ?? GIR.coat;
  const L = o.coat ? darken(coat, 0.38) : GIR.line;
  const spotC = o.spotColor ?? GIR.spot;
  const kind = o.spotShape ?? 'patch';
  const count = Math.max(0, Math.min(14, o.spots ?? 10));
  const tilt = o.neck === 'tilt' ? 12 : 0;
  let a = o.shadow === false ? '' : gshadow(0, 0, 48, 9, 0.2);
  // tail
  a += path('M-28 -58Q-48 -56 -50 -34', 'none', stroke(L, 6)) + path('M-28 -58Q-48 -56 -50 -34', 'none', stroke(coat, 2.6)) + ellipse(-50, -30, 4.5, 7, o.mane ?? GIR.mane, stroke(L, 2));
  // legs
  for (const lx of [-14, 14]) {
    a += rect(lx - 9, -60, 18, 60, 8, coat, stroke(L, 3.5));
    a += path(`M${lx - 8} -10H${lx + 8}V-2Q${lx + 8} 1 ${lx + 5} 1H${lx - 5}Q${lx - 8} 1 ${lx - 8} -2Z`, GIR.hoof, stroke(darken(GIR.hoof, 0.3), 2.4));
  }
  // body
  a += path('M-38 -48C-47 -84 -28 -114 0 -114C28 -114 47 -84 38 -48Q0 -32 -38 -48Z', coat, stroke(L, 4));
  a += ellipse(0, -62, 15, 18, GIR.cream);
  const spots = ZURI_SPOTS.slice(0, count);
  spots.forEach(([sx, sy, r, neck], i) => {
    if (!neck) a += spotShape(sx, sy, r, kind, spotC, i + 3);
  });
  a += shine(-20, -92, 7, 4, -30, 0.45);
  if (o.bag) a += satchel(-22, -100, 26, -56, o.bag);
  if (o.holding) a += o.holding;
  for (const [x0, y0, x1, y1, bd] of armsFor(o.pose ?? 'stand', -96, 27)) a += limb(x0, y0, x1, y1, bd, coat, L, GIR.hoof, 18, 8);
  // neck + head group (tilts together)
  let h = '';
  h += path('M-21 -98C-20 -140 -17 -176 -15 -206H15C17 -176 20 -140 21 -98Z', coat) + path('M-21 -98C-20 -140 -17 -176 -15 -206M15 -206C17 -176 20 -140 21 -98', 'none', stroke(L, 4));
  // mane along the back of the neck
  const mane = o.mane ?? GIR.mane;
  let md = 'M-19 -110';
  for (let i = 0; i < 6; i++) md += `Q${n(-30 - (i % 2))} ${n(-118 - i * 16)} ${n(-18 + i * 0.5)} ${n(-126 - i * 16)}`;
  h += path(md + 'L-15 -206L-15 -110Z', mane, stroke(darken(mane, 0.3), 3));
  h += path('M-21 -98C-20 -140 -17 -176 -15 -206', 'none', stroke(L, 4));
  spots.forEach(([sx, sy, r, neck], i) => {
    if (neck) h += spotShape(sx, sy, r, kind, spotC, i + 3);
  });
  if (o.scarf) h += bandana(-114, 26, o.scarf);
  // ears
  for (const side of [-1, 1]) {
    h += path(`M${side * 22} -232Q${side * 48} -240 ${side * 52} -226Q${side * 44} -214 ${side * 24} -220Z`, coat, stroke(L, 3.4));
    h += path(`M${side * 27} -229Q${side * 42} -234 ${side * 45} -227Q${side * 40} -221 ${side * 28} -224Z`, GIR.ear);
  }
  // ossicones
  for (const side of [-1, 1]) {
    h += path(`M${side * 9} -248L${side * 12} -266`, 'none', stroke(L, 11)) + path(`M${side * 9} -248L${side * 12} -266`, 'none', stroke(coat, 6));
    h += circle(side * 12, -268, 6.5, GIR.knob, stroke(darken(GIR.knob, 0.3), 2.6));
  }
  // head + muzzle
  h += path('M-30 -222C-30 -246 -16 -256 0 -256C16 -256 30 -246 30 -222C30 -202 22 -190 0 -190C-22 -190 -30 -202 -30 -222Z', coat, stroke(L, 4));
  h += path('M-24 -206C-24 -198 -14 -191 0 -191C14 -191 24 -198 24 -206C24 -214 12 -216 0 -216C-12 -216 -24 -214 -24 -206Z', GIR.cream);
  h += spotShape(-18, -244, 4, kind, spotC, 1);
  h += shine(-16, -240, 7, 4, -25, 0.5);
  h += face({ x: 0, y: -226, s: 0.98, mood: o.mood ?? 'happy', look: o.look, gap: 14, blush: '#FFA2A8' });
  h += circle(-11, -198, 1.8, darken(GIR.cream, 0.45)) + circle(11, -198, 1.8, darken(GIR.cream, 0.45));
  if (o.bow) {
    const bw = o.bow;
    h += path('M-12 -262L-26 -272V-252Z', bw, stroke(darken(bw, 0.34), 2.4)) + path('M-12 -262L2 -272V-252Z', bw, stroke(darken(bw, 0.34), 2.4)) + circle(-12, -262, 4, lighten(bw, 0.2), stroke(darken(bw, 0.34), 2));
  }
  h += headwear(o, { cx: 0, top: -254, hw: 30, eyeY: -226, gap: 14 * 0.98, fx: 26, fy: -246 });
  a += tilt ? g(h, { transform: `rotate(${tilt} 0 -104)` }) : h;
  return place(a, x, y, s, o.flip);
}

/** Scene centres of Zuri's spots (for counting badges). Same args as zuri(). */
export function zuriSpotPoints(x: number, y: number, o: Pick<ZuriOpts, 's' | 'flip' | 'spots' | 'neck'> = {}): Array<[number, number]> {
  const s = o.s ?? 1;
  const tilt = o.neck === 'tilt' ? (12 * Math.PI) / 180 : 0;
  return ZURI_SPOTS.slice(0, Math.max(0, Math.min(14, o.spots ?? 10))).map(([sx, sy, , neck]) => {
    let lx = sx;
    let ly = sy;
    if (neck && tilt) {
      const dx = sx;
      const dy = sy + 104;
      lx = dx * Math.cos(tilt) - dy * Math.sin(tilt);
      ly = -104 + dx * Math.sin(tilt) + dy * Math.cos(tilt);
    }
    return toScene(x, y, s, o.flip, lx, ly);
  });
}

/* ------------------------------------------------------------------ Jabari the lion cub */

const LION = { fur: '#FFCB86', line: '#C88A55', cream: '#FFF2DC', mane: '#F4A26C', nose: '#E98A8A', ear: '#FFB8C4' };

export interface JabariOpts extends SafariCharOpts {
  /** 'stand' | 'wave' | 'hold' | 'cheer' | 'sit'. */
  pose?: Pose | 'sit';
  fur?: string;
  /** Ruff and tail-tuft colour. */
  mane?: string;
  /** Fluffy ruff around the face (default) or just a little tuft on top. */
  ruff?: 'fluffy' | 'tuft';
}

/** Jabari the lion cub (≈ 180 tall at s = 1 with his ruff, ≈ 130 wide with his tail). Ground point between his paws. */
export function jabari(x: number, y: number, o: JabariOpts = {}): string {
  const s = o.s ?? 1;
  const fur = o.fur ?? LION.fur;
  const L = o.fur ? darken(fur, 0.38) : LION.line;
  const mane = o.mane ?? LION.mane;
  const ml = darken(mane, 0.32);
  const pose = o.pose ?? 'stand';
  const sit = pose === 'sit';
  const dy = sit ? 22 : 0;
  let a = o.shadow === false ? '' : gshadow(0, 0, 54, 9, 0.2);
  let b = '';
  // tail
  const td = sit ? 'M-26 -40C-50 -44 -62 -34 -50 -30' : 'M-26 -32C-50 -28 -62 -44 -58 -66';
  b += path(td, 'none', stroke(L, 9)) + path(td, 'none', stroke(fur, 4.5));
  b += sit ? ellipse(-46, -30, 9, 7, mane, stroke(ml, 2.6)) : ellipse(-58, -72, 8, 10, mane, stroke(ml, 2.6));
  if (!sit) {
    for (const lx of [-1, 1]) {
      const x0 = lx < 0 ? -28 : 6;
      b += path(`M${x0} -34V-6Q${x0} 2 ${x0 + 11} 2Q${x0 + 22} 2 ${x0 + 22} -6V-34Z`, fur, stroke(L, 3.5));
      b += path(`M${x0 + 7} 1V-5M${x0 + 15} 1V-5`, 'none', stroke(L, 2));
    }
  }
  // body
  b += path('M-36 -26C-44 -62 -28 -92 0 -92C28 -92 44 -62 36 -26Q0 -12 -36 -26Z', fur, stroke(L, 4));
  b += ellipse(0, -50, 18, 22, LION.cream);
  b += shine(-22, -72, 7, 4, -30, 0.45);
  if (o.bag) b += satchel(-22, -84, 26, -40, o.bag);
  if (o.holding) b += o.holding;
  for (const [x0, y0, x1, y1, bd] of armsFor(sit ? 'stand' : pose, -76, 26)) {
    b += limb(x0, y0, x1, y1, bd, fur, L, fur, 18, 8.5);
    b += path(`M${x1 - 3} ${y1 + 5}v-3M${x1 + 3} ${y1 + 5}v-3`, 'none', stroke(L, 1.8));
  }
  // ruff
  if ((o.ruff ?? 'fluffy') === 'fluffy') {
    b += puff(
      range(12).map((i) => {
        const [px, py] = polar(0, -124, 40, i * 30 - 90);
        return [px, py, 15] as [number, number, number];
      }),
      mane,
      ml,
      4,
    );
  }
  if (o.scarf) b += bandana(-94, 26, o.scarf);
  // ears
  for (const side of [-1, 1]) b += circle(side * 30, -152, 12, fur, stroke(L, 3.5)) + circle(side * 30, -151, 6.5, LION.ear);
  // head
  b += path('M-38 -124C-38 -150 -20 -160 0 -160C20 -160 38 -150 38 -124C38 -102 22 -90 0 -90C-22 -90 -38 -102 -38 -124Z', fur, stroke(L, 4));
  b += path('M-6 -160Q-10 -172 0 -176Q-2 -168 4 -162M2 -160Q6 -172 14 -170', 'none', stroke(ml, 7)) + path('M-6 -160Q-10 -172 0 -176Q-2 -168 4 -162M2 -160Q6 -172 14 -170', 'none', stroke(mane, 3.5));
  b += ellipse(0, -106, 20, 13, LION.cream);
  b += shine(-18, -144, 8, 5, -25, 0.5);
  b += face({ x: 0, y: -128, s: 1.05, mood: o.mood ?? 'happy', look: o.look, gap: 15, blush: '#FF9F9A' });
  b += path('M-6 -120H6Q5 -115 0 -114Q-5 -115 -6 -120Z', LION.nose, stroke(darken(LION.nose, 0.3), 1.6));
  for (const side of [-1, 1]) b += circle(side * 14, -106, 1.5, L) + circle(side * 17, -101, 1.5, L) + circle(side * 12, -99, 1.5, L);
  b += headwear(o, { cx: 0, top: -160, hw: 38, eyeY: -128, gap: 15 * 1.05, fx: -30, fy: -152 });
  a += sit ? g(b, { transform: `translate(0 ${dy})` }) : b;
  if (sit) for (const side of [-1, 1]) a += ellipse(side * 18, -6, 15, 9, fur, stroke(L, 3.5)) + path(`M${side * 18 - 5} -2v-5M${side * 18 + 5} -2v-5`, 'none', stroke(L, 1.8));
  return place(a, x, y, s, o.flip);
}

/* ------------------------------------------------------------------ Ziggy the zebra foal */

const ZEB = { coat: '#FFFFFF', line: '#7C6E9E', stripe: '#6E5F92', muzzle: '#E6DAF4', hoof: '#6E5F92', ear: '#FFC6D6' };

export interface ZiggyOpts extends SafariCharOpts {
  /** 'stand' | 'wave' | 'hold' | 'cheer' | 'prance' (one knee up, arms up). */
  pose?: Pose | 'prance';
  /** Number of body stripe bands (0–6, each wraps both sides). Default 4. */
  stripes?: number;
  stripeColor?: string;
  /** Mane tuft colour (alternates with white). */
  mane?: string;
  /** Bow in the mane (colour), or false. */
  bow?: string | false;
}

/** Body half-width of Ziggy at local y (for stripes). */
const zigHalf = (yy: number): number => 46 * Math.sqrt(Math.max(0, 1 - ((yy + 70) / 42) ** 2));

/** Ziggy the zebra foal (≈ 220 tall at s = 1 to the ear tips, ≈ 110 wide). Ground point between his hooves. */
export function ziggy(x: number, y: number, o: ZiggyOpts = {}): string {
  const s = o.s ?? 1;
  const L = ZEB.line;
  const st = o.stripeColor ?? ZEB.stripe;
  const pose = o.pose ?? 'stand';
  const k = Math.max(0, Math.min(6, o.stripes ?? 4));
  let a = o.shadow === false ? '' : gshadow(0, 0, 50, 9, 0.2);
  // tail
  a += path('M-30 -54Q-50 -52 -50 -30', 'none', stroke(L, 6)) + path('M-30 -54Q-50 -52 -50 -30', 'none', stroke('#FFFFFF', 2.6)) + ellipse(-50, -26, 5, 8, st, stroke(darken(st, 0.3), 2));
  // legs
  const leg = (lx: number, bent: boolean) => {
    if (bent) {
      const art = rect(lx - 9, -54, 18, 34, 8, '#FFFFFF', stroke(L, 3.5)) + path(`M${lx - 8} -40H${lx + 8}`, 'none', stroke(st, 5)) + path(`M${lx - 8} -30H${lx + 8}V-22Q${lx + 8} -19 ${lx + 5} -19H${lx - 5}Q${lx - 8} -19 ${lx - 8} -22Z`, ZEB.hoof, stroke(darken(ZEB.hoof, 0.3), 2.4));
      return g(art, { transform: `rotate(28 ${lx} -50)` });
    }
    return rect(lx - 9, -54, 18, 54, 8, '#FFFFFF', stroke(L, 3.5)) + path(`M${lx - 8} -38H${lx + 8}M${lx - 8} -24H${lx + 8}`, 'none', stroke(st, 5)) + path(`M${lx - 8} -10H${lx + 8}V-2Q${lx + 8} 1 ${lx + 5} 1H${lx - 5}Q${lx - 8} 1 ${lx - 8} -2Z`, ZEB.hoof, stroke(darken(ZEB.hoof, 0.3), 2.4));
  };
  a += leg(-14, pose === 'prance') + leg(14, false);
  // body with wrap-around stripes
  const body = 'M-40 -40C-50 -80 -32 -110 0 -110C32 -110 50 -80 40 -40Q0 -26 -40 -40Z';
  a += path(body, '#FFFFFF', stroke(L, 4));
  for (const y0 of ziggyStripeYs(k)) {
    const th = k <= 3 ? 7 : k === 4 ? 6 : k === 5 ? 5 : 4.2;
    for (const side of [-1, 1]) {
      const e0 = zigHalf(y0 - th) - 1;
      const e1 = zigHalf(y0 + th) - 1;
      const tipX = side * zigHalf(y0) * 0.1;
      a += path(`M${n(side * e0)} ${n(y0 - th)}Q${n(side * zigHalf(y0) * 0.6)} ${n(y0 - th * 0.6)} ${n(tipX)} ${n(y0 + 2)}Q${n(side * zigHalf(y0) * 0.6)} ${n(y0 + th * 1.1)} ${n(side * e1)} ${n(y0 + th)}Z`, st);
    }
  }
  a += path(body, 'none', stroke(L, 4));
  a += shine(-18, -92, 7, 4, -30, 0.5);
  if (o.bag) a += satchel(-24, -98, 28, -52, o.bag);
  if (o.holding) a += o.holding;
  for (const [x0, y0, x1, y1, bd] of armsFor(pose === 'prance' ? 'cheer' : pose, -90, 28)) {
    a += limb(x0, y0, x1, y1, bd, '#FFFFFF', L, ZEB.hoof, 17, 7.5);
  }
  if (o.scarf) a += bandana(-106, 28, o.scarf);
  // ears
  for (const side of [-1, 1]) {
    a += path(`M${side * 12} -180Q${side * 22} -216 ${side * 30} -212Q${side * 34} -190 ${side * 26} -172Z`, '#FFFFFF', stroke(L, 3.4));
    a += path(`M${side * 17} -182Q${side * 24} -204 ${side * 28} -202Q${side * 29} -190 ${side * 24} -180Z`, ZEB.ear);
  }
  // mane (striped mohawk)
  const mane = o.mane ?? st;
  for (let i = 0; i < 5; i++) {
    const [mx, my] = [-6 + i * 3, -186 - Math.sin((i / 4) * Math.PI) * 6 - i * 1.5];
    a += ellipse(mx, my - 6, 7, 11, i % 2 ? '#FFFFFF' : mane, { ...stroke(L, 2.6), transform: `rotate(${-30 + i * 15} ${n(mx)} ${n(my)})` });
  }
  // head
  a += path('M-31 -146C-33 -176 -16 -190 0 -190C16 -190 33 -176 31 -146C29 -122 20 -108 0 -106C-20 -108 -29 -122 -31 -146Z', '#FFFFFF', stroke(L, 4));
  a += path('M-14 -184Q0 -176 14 -184M-18 -174Q0 -166 18 -174', 'none', stroke(st, 4.5));
  a += path('M-30 -156Q-22 -152 -20 -146M30 -156Q22 -152 20 -146', 'none', stroke(st, 4));
  a += ellipse(0, -126, 23, 18, ZEB.muzzle);
  a += circle(-8, -116, 1.8, darken(ZEB.muzzle, 0.4)) + circle(8, -116, 1.8, darken(ZEB.muzzle, 0.4));
  a += shine(-16, -172, 7, 4, -25, 0.5);
  a += face({ x: 0, y: -148, s: 1, mood: o.mood ?? 'happy', look: o.look, gap: 14, blush: '#FFA6C0' });
  if (o.bow) {
    const bw = o.bow;
    a += path('M10 -196L-4 -208V-186Z', bw, stroke(darken(bw, 0.34), 2.4)) + path('M10 -196L24 -208V-186Z', bw, stroke(darken(bw, 0.34), 2.4)) + circle(10, -196, 4.2, lighten(bw, 0.2), stroke(darken(bw, 0.34), 2));
  }
  a += headwear(o, { cx: 0, top: -188, hw: 31, eyeY: -148, gap: 14, fx: -26, fy: -178 });
  return place(a, x, y, s, o.flip);
}

/** Scene points of Ziggy's body stripes (one per band, left side) for counting badges. */
export function ziggyStripePoints(x: number, y: number, o: Pick<ZiggyOpts, 's' | 'flip' | 'stripes'> = {}): Array<[number, number]> {
  return ziggyStripeYs(Math.max(0, Math.min(6, o.stripes ?? 4))).map((y0) => toScene(x, y, o.s ?? 1, o.flip, -zigHalf(y0) * 0.55, y0));
}

/** Local y of each stripe band for a stripe count. */
function ziggyStripeYs(k: number): number[] {
  if (k <= 0) return [];
  if (k === 1) return [-74];
  const top = k <= 3 ? -96 : -100;
  const bot = k <= 3 ? -56 : -48;
  return range(k).map((i) => top + ((bot - top) * i) / (k - 1));
}

/* ------------------------------------------------------------------ Kiko the meerkat */

const MEER = { fur: '#F3D6A6', line: '#B28A5A', cream: '#FFF3DE', patch: '#D6B088', ear: '#9C7A56', tip: '#8A6A4E' };

export interface KikoOpts extends SafariCharOpts {
  /** 'stand' (paws together) | 'wave' | 'hold' | 'cheer' | 'lookout' (paw shading the eyes). */
  pose?: Pose | 'lookout';
  fur?: string;
}

/** Kiko the meerkat (≈ 160 tall at s = 1, ≈ 100 wide with the tail). Ground point between her feet. */
export function kiko(x: number, y: number, o: KikoOpts = {}): string {
  const s = o.s ?? 1;
  const fur = o.fur ?? MEER.fur;
  const L = o.fur ? darken(fur, 0.38) : MEER.line;
  const pose = o.pose ?? 'stand';
  let a = o.shadow === false ? '' : gshadow(0, 0, 40, 7, 0.2);
  // tail on the ground behind
  a += path('M-16 -14C-36 -10 -48 -2 -64 -3', 'none', stroke(L, 12)) + path('M-16 -14C-36 -10 -48 -2 -64 -3', 'none', stroke(fur, 6.5)) + path('M-56 -3H-64', 'none', stroke(MEER.tip, 6.5));
  // feet
  a += ellipse(-12, -4, 13, 6, fur, stroke(L, 3)) + ellipse(12, -4, 13, 6, fur, stroke(L, 3));
  // body
  a += path('M-24 -10C-34 -50 -28 -98 0 -102C28 -98 34 -50 24 -10Q0 0 -24 -10Z', fur, stroke(L, 4));
  a += path('M-12 -16C-18 -44 -14 -78 0 -82C14 -78 18 -44 12 -16Q0 -10 -12 -16Z', MEER.cream);
  a += path('M-8 -70q4 3 8 0M-6 -56q4 3 8 0M-8 -40q4 3 8 0', 'none', { ...stroke(darken(MEER.cream, 0.18), 2), opacity: 0.7 });
  a += shine(-16, -78, 5, 9, -15, 0.45);
  if (o.bag) a += satchel(-16, -90, 20, -40, o.bag);
  if (o.holding) a += o.holding;
  let arms: Array<[number, number, number, number, number]>;
  if (pose === 'stand') arms = [
    [-18, -84, -6, -62, -10],
    [18, -84, 6, -62, 10],
  ];
  else if (pose === 'lookout') arms = [
    [-18, -84, -4, -60, -10],
    [18, -84, 20, -146, 20],
  ];
  else arms = armsFor(pose, -84, 18);
  const handFirst = pose === 'lookout' ? [arms[0]] : arms;
  for (const [x0, y0, x1, y1, bd] of handFirst) a += limb(x0, y0, x1, y1, bd, fur, L, fur, 14, 6.5);
  if (o.scarf) a += bandana(-98, 18, o.scarf);
  // ears
  for (const side of [-1, 1]) a += circle(side * 27, -128, 7.5, MEER.ear, stroke(L, 3)) + circle(side * 27, -128, 3.4, '#FFC6C8');
  // head
  a += path('M-28 -124C-30 -150 -14 -160 0 -160C14 -160 30 -150 28 -124C26 -106 14 -96 0 -96C-14 -96 -26 -106 -28 -124Z', fur, stroke(L, 4));
  a += path('M-14 -108C-14 -102 -8 -97 0 -97C8 -97 14 -102 14 -108C14 -114 8 -116 0 -116C-8 -116 -14 -114 -14 -108Z', MEER.cream);
  a += path('M-10 -158Q-2 -150 0 -140Q2 -150 10 -158', 'none', { ...stroke(darken(fur, 0.12), 3), opacity: 0.6 });
  for (const side of [-1, 1]) a += ellipse(side * 12.5, -129, 10.5, 12, MEER.patch, { transform: `rotate(${side * 14} ${side * 12.5} -129)` });
  a += shine(-14, -148, 6, 3.5, -25, 0.5);
  a += face({ x: 0, y: -129, s: 0.9, mood: o.mood ?? 'happy', look: o.look, gap: 12, blush: '#FFA8A0' });
  a += ellipse(0, -101, 3.4, 2.4, '#7A5A4E');
  a += headwear(o, { cx: 0, top: -158, hw: 32, eyeY: -129, gap: 12 * 0.9, fx: -24, fy: -152 });
  if (pose === 'lookout') {
    const [x0, y0, x1, y1, bd] = arms[1];
    a += limb(x0, y0, x1, y1, bd, fur, L, fur, 14, 6.5);
    a += ellipse(x1 - 12, y1 + 2, 15, 6, fur, stroke(L, 3));
  }
  return place(a, x, y, s, o.flip);
}

/* ------------------------------------------------------------------ herd: zebras */

export interface ZebraOpts {
  /** Body stripes (0–9). Default 6. */
  stripes?: number;
  stripeColor?: string;
  flip?: boolean;
  /** Head down, nibbling grass. */
  graze?: boolean;
  sleepy?: boolean;
}

/** Grown-up zebra, side view facing right, hooves on (x, base). ≈ 130 wide × 140 tall at s = 1. */
export function zebra(x: number, base: number, s: number, o: ZebraOpts = {}): string {
  const L = ZEB.line;
  const st = o.stripeColor ?? ZEB.stripe;
  const k = Math.max(0, Math.min(9, o.stripes ?? 6));
  let a = gshadow(0, 0, 54, 7, 0.16);
  const leg = (lx: number, far: boolean) =>
    path(`M${lx} -48V-6`, 'none', stroke(L, 16)) + path(`M${lx} -48V-6`, 'none', stroke(far ? '#EDE8F6' : '#FFFFFF', 10.5)) + path(`M${lx - 5} -34h10M${lx - 5} -22h10`, 'none', { ...stroke(st, 4.5), 'stroke-linecap': 'butt' }) + rect(lx - 7.5, -10, 15, 10, 4, ZEB.hoof);
  a += leg(-24, true) + leg(30, true);
  // tail
  a += path('M-42 -70Q-54 -62 -52 -40', 'none', stroke(L, 5)) + ellipse(-52, -36, 4, 7, st);
  // body
  const body = 'M-46 -64C-46 -84 -26 -88 0 -88C26 -88 46 -84 46 -64C46 -46 28 -40 0 -40C-28 -40 -46 -46 -46 -64Z';
  a += path(body, '#FFFFFF', stroke(L, 3.5));
  for (let i = 0; i < k; i++) {
    const sx = k === 1 ? 0 : -36 + (66 * i) / (k - 1);
    const top = -64 - 22 * Math.sqrt(Math.max(0, 1 - (sx / 47) ** 2)) + 2;
    const bot = -64 + 16 * Math.sqrt(Math.max(0, 1 - (sx / 47) ** 2));
    a += path(`M${n(sx - 5.5)} ${n(top)}Q${n(sx + 1)} ${n((top + bot) / 2)} ${n(sx - 1)} ${n(bot + 2)}Q${n(sx + 7)} ${n((top + bot) / 2)} ${n(sx + 5.5)} ${n(top)}Z`, st);
  }
  a += path(body, 'none', stroke(L, 3.5));
  a += leg(-32, false) + leg(22, false);
  // neck + head
  let h = '';
  h += path('M22 -80C30 -100 40 -114 50 -120L64 -106C54 -98 46 -84 42 -62Z', '#FFFFFF', stroke(L, 3.5));
  h += path('M32 -88L44 -82M38 -100L52 -94M44 -110L58 -104', 'none', stroke(st, 4));
  h += path('M24 -84C30 -104 40 -118 50 -124', 'none', stroke(st, 7)) + path('M24 -84C30 -104 40 -118 50 -124', 'none', { ...stroke('#FFFFFF', 3), 'stroke-dasharray': '4 6' });
  h += path('M48 -128L46 -146L56 -132Z', '#FFFFFF', stroke(L, 2.6));
  h += ellipse(64, -114, 13, 22, '#FFFFFF', { ...stroke(L, 3.5), transform: 'rotate(-52 64 -114)' });
  h += ellipse(78, -104, 9, 8, ZEB.muzzle, { transform: 'rotate(-52 78 -104)' });
  h += path('M54 -122l6 -6M58 -116l6 -6', 'none', stroke(st, 3.4));
  h += o.sleepy ? path('M60 -122q3 3 6 0', 'none', stroke(P.ink, 2.2)) : circle(63, -121, 3, P.ink) + circle(64, -122, 1.1, '#FFFFFF');
  h += ellipse(68, -112, 3.4, 2.2, P.blush, { opacity: 0.6 }) + path('M78 -100q3 2 6 -1', 'none', stroke(P.ink, 1.8));
  a += o.graze ? g(h, { transform: 'rotate(58 36 -78)' }) : h;
  return place(a, x, base, s, !!o.flip);
}

/** Ground points of a herd (row with a little depth jitter). Sorted back to front. */
export function herdPoints(x: number, base: number, count: number, o: { s?: number; spacing?: number; seed?: number; flip?: boolean; depth?: number } = {}): Array<[number, number]> {
  const s = o.s ?? 1;
  const sp = (o.spacing ?? 110) * s;
  const r = rng(o.seed ?? 3);
  const dir = o.flip ? -1 : 1;
  return range(count)
    .map((i) => [x + dir * i * sp + (r() - 0.5) * sp * 0.2, base + (i % 2 ? -1 : 1) * (o.depth ?? 8) * s + (r() - 0.5) * 4 * s] as [number, number])
    .sort((p, q) => p[1] - q[1]);
}

/** A herd of `count` zebras walking from (x, base) along the row (right, or left when flipped). */
export function zebraHerd(x: number, base: number, o: { count?: number; s?: number; spacing?: number; seed?: number; flip?: boolean; stripes?: number; graze?: number[] } = {}): string {
  const s = o.s ?? 1;
  const r = rng((o.seed ?? 3) + 5);
  return herdPoints(x, base, o.count ?? 3, { ...o, spacing: o.spacing ?? 120 })
    .map(([px, py], i) => zebra(px, py, s * (0.94 + r() * 0.1), { flip: o.flip, stripes: o.stripes, graze: o.graze?.includes(i) }))
    .join('');
}

/** Body centres of a zebra herd (for counting badges). Same args as zebraHerd(). */
export const zebraHerdPoints = (x: number, base: number, o: { count?: number; s?: number; spacing?: number; seed?: number; flip?: boolean } = {}): Array<[number, number]> =>
  herdPoints(x, base, o.count ?? 3, { ...o, spacing: o.spacing ?? 120 }).map(([px, py]) => [px + (o.flip ? -10 : 10) * (o.s ?? 1), py - 70 * (o.s ?? 1)] as [number, number]);

/* ------------------------------------------------------------------ herd: gazelles */

export interface GazelleOpts {
  coat?: string;
  /** Side stripe colour. */
  stripe?: string;
  flip?: boolean;
  pose?: 'stand' | 'graze' | 'leap';
  horns?: boolean;
}

/** Slender gazelle, side view facing right, hooves on (x, base). ≈ 110 wide × 120 tall at s = 1. */
export function gazelle(x: number, base: number, s: number, o: GazelleOpts = {}): string {
  const coat = o.coat ?? '#F5C792';
  const L = darken(coat, 0.42);
  const stripeC = o.stripe ?? '#C98A5E';
  const pose = o.pose ?? 'stand';
  const leap = pose === 'leap';
  let a = '';
  const leg = (lx: number, far: boolean, front: boolean) => {
    const c = far ? darken(coat, 0.08) : coat;
    const d = leap ? (front ? `M${lx} -54Q${lx + 22} -50 ${lx + 34} -60` : `M${lx} -54Q${lx - 20} -48 ${lx - 36} -46`) : `M${lx} -54V-4`;
    return path(d, 'none', stroke(L, 9)) + path(d, 'none', stroke(c, 5));
  };
  a += leg(-24, true, false) + leg(28, true, true);
  // tail
  a += path('M-36 -72Q-44 -68 -44 -58', 'none', stroke('#7A5A4E', 5));
  // body
  const body = 'M-38 -68C-38 -84 -20 -88 0 -88C22 -88 38 -84 38 -68C38 -54 22 -50 0 -50C-20 -50 -38 -54 -38 -68Z';
  a += path(body, coat, stroke(L, 3.4));
  a += path('M-34 -60C-20 -52 20 -52 34 -60C26 -50 -26 -50 -34 -60Z', '#FFF6E6');
  a += path('M-30 -64Q0 -58 32 -66', 'none', stroke(stripeC, 5));
  a += ellipse(-34, -70, 6, 9, '#FFF6E6');
  a += path(body, 'none', stroke(L, 3.4));
  a += shine(-14, -80, 10, 3, -5, 0.5);
  a += leg(-30, false, false) + leg(22, false, true);
  // neck + head
  let h = '';
  h += path('M22 -80C28 -96 34 -108 40 -114L52 -104C46 -96 40 -84 36 -66Z', coat, stroke(L, 3.2));
  if (o.horns !== false) h += path('M44 -124C42 -140 46 -150 40 -160M50 -122C50 -138 54 -148 50 -158', 'none', stroke('#7A5A4E', 5)) + path('M42 -136h4M43 -146h4M50 -134h4M51 -144h4', 'none', { ...stroke('#C9A27A', 1.6), opacity: 0.9 });
  h += path('M40 -118L32 -130L44 -124Z', coat, stroke(L, 2.4));
  h += ellipse(54, -108, 10, 17, coat, { ...stroke(L, 3.2), transform: 'rotate(-56 54 -108)' });
  h += ellipse(66, -100, 6, 5, '#FFF6E6', { transform: 'rotate(-56 66 -100)' });
  h += path('M48 -114L64 -104', 'none', { ...stroke('#FFFFFF', 3), opacity: 0.8 });
  h += circle(53, -113, 2.6, P.ink) + circle(54, -114, 1, '#FFFFFF') + ellipse(57, -106, 3, 2, P.blush, { opacity: 0.6 });
  a += pose === 'graze' ? g(h, { transform: 'rotate(62 30 -72)' }) : h;
  if (!leap) a = gshadow(0, 0, 44, 6, 0.16) + a;
  else a = gshadow(0, 0, 36, 5, 0.1) + g(a, { transform: 'translate(0 -30) rotate(-12 0 -60)' });
  return place(a, x, base, s, !!o.flip);
}

/** A herd of `count` gazelles from (x, base). `leap` lists which ones are jumping (by index). */
export function gazelleHerd(x: number, base: number, o: { count?: number; s?: number; spacing?: number; seed?: number; flip?: boolean; leap?: number[]; graze?: number[]; coat?: string } = {}): string {
  const s = o.s ?? 1;
  const r = rng((o.seed ?? 4) + 2);
  return herdPoints(x, base, o.count ?? 4, { ...o, seed: o.seed ?? 4, spacing: o.spacing ?? 90 })
    .map(([px, py], i) => gazelle(px, py, s * (0.92 + r() * 0.12), { flip: o.flip, coat: o.coat, pose: o.leap?.includes(i) ? 'leap' : o.graze?.includes(i) ? 'graze' : 'stand' }))
    .join('');
}

/** Body centres of a gazelle herd (for counting badges). Same args as gazelleHerd(). */
export const gazelleHerdPoints = (x: number, base: number, o: { count?: number; s?: number; spacing?: number; seed?: number; flip?: boolean } = {}): Array<[number, number]> =>
  herdPoints(x, base, o.count ?? 4, { ...o, seed: o.seed ?? 4, spacing: o.spacing ?? 90 }).map(([px, py]) => [px + (o.flip ? -8 : 8) * (o.s ?? 1), py - 74 * (o.s ?? 1)] as [number, number]);

/* ------------------------------------------------------------------ flock: flamingos */

export interface FlamingoOpts {
  color?: string;
  flip?: boolean;
  /** Standing on one leg (default) or two. */
  legs?: 1 | 2;
  /** Head up (default) or down feeding in the water. */
  head?: 'up' | 'down';
  sleepy?: boolean;
}

/** Flamingo standing on (x, base) (its foot), facing right. ≈ 64 wide × 150 tall at s = 1. */
export function flamingo(x: number, base: number, s: number, o: FlamingoOpts = {}): string {
  const c = o.color ?? SV.flamingo;
  const L = darken(c, 0.4);
  const legC = darken(c, 0.12);
  let a = '';
  a += path('M0 0L-2 -40L2 -76', 'none', stroke(L, 6)) + path('M0 0L-2 -40L2 -76', 'none', stroke(legC, 3));
  a += path('M-6 0H8', 'none', stroke(L, 4));
  if ((o.legs ?? 1) === 2) a += path('M8 0L10 -40L6 -76', 'none', stroke(L, 6)) + path('M8 0L10 -40L6 -76', 'none', stroke(legC, 3)) + path('M4 0H16', 'none', stroke(L, 4));
  else a += path('M2 -76L-12 -52L4 -50', 'none', stroke(L, 6)) + path('M2 -76L-12 -52L4 -50', 'none', stroke(legC, 3));
  // body
  a += path('M-30 -86C-34 -96 -20 -106 0 -104C20 -102 28 -92 22 -82C16 -72 -6 -70 -20 -74C-26 -76 -38 -76 -44 -84C-38 -84 -34 -84 -30 -86Z', c, stroke(L, 3));
  a += path('M-24 -88C-14 -96 4 -96 12 -88C4 -82 -12 -80 -24 -88Z', lighten(c, 0.3), stroke(L, 2.2));
  a += path('M-40 -82l-6 4M-36 -78l-6 6', 'none', stroke(L, 2.2));
  // neck + head
  if (o.head === 'down') {
    a += path('M14 -96C40 -102 44 -72 36 -36C34 -24 34 -14 34 -10', 'none', stroke(L, 9)) + path('M14 -96C40 -102 44 -72 36 -36C34 -24 34 -14 34 -10', 'none', stroke(c, 5.5));
    a += circle(34, -10, 8, c, stroke(L, 2.6)) + path('M36 -4Q40 4 34 8Q32 2 30 0Z', '#FFF4EC', stroke(P.ink, 2)) + path('M34 8L33 4', 'none', stroke(P.ink, 3));
    a += path('M30 -12q3 2 6 0', 'none', stroke(P.ink, 2));
  } else {
    const nd = 'M14 -96C28 -104 26 -118 14 -126C2 -134 4 -150 20 -152';
    a += path(nd, 'none', stroke(L, 9)) + path(nd, 'none', stroke(c, 5.5));
    a += circle(22, -152, 9, c, stroke(L, 2.6));
    a += path('M29 -156Q42 -156 42 -142Q38 -146 30 -148Z', '#FFF4EC', stroke(P.ink, 2)) + path('M42 -142Q40 -146 37 -147', 'none', stroke(P.ink, 3.4));
    a += o.sleepy ? path('M19 -155q3 3 6 0', 'none', stroke(P.ink, 2)) : circle(22, -155, 2.6, P.ink) + circle(23, -156, 1, '#FFFFFF');
    a += ellipse(24, -148, 3, 2, P.blush, { opacity: 0.7 });
  }
  a += shine(-10, -98, 8, 3, -8, 0.55);
  return place(a, x, base, s, !!o.flip);
}

/** A flamingo flock standing from (x, base). `down` lists the ones feeding (by index). */
export function flamingoFlock(x: number, base: number, o: { count?: number; s?: number; spacing?: number; seed?: number; flip?: boolean; down?: number[]; color?: string; colors?: string[] } = {}): string {
  const s = o.s ?? 1;
  const r = rng((o.seed ?? 6) + 1);
  return herdPoints(x, base, o.count ?? 5, { ...o, seed: o.seed ?? 6, spacing: o.spacing ?? 52, depth: 6 })
    .map(([px, py], i) => flamingo(px, py, s * (0.9 + r() * 0.16), { flip: o.flip, head: o.down?.includes(i) ? 'down' : 'up', legs: i % 3 === 2 ? 2 : 1, color: o.colors ? o.colors[i % o.colors.length] : o.color }))
    .join('');
}

/** Body centres of a flamingo flock (for counting badges). Same args as flamingoFlock(). */
export const flamingoFlockPoints = (x: number, base: number, o: { count?: number; s?: number; spacing?: number; seed?: number; flip?: boolean } = {}): Array<[number, number]> =>
  herdPoints(x, base, o.count ?? 5, { ...o, seed: o.seed ?? 6, spacing: o.spacing ?? 52, depth: 6 }).map(([px, py]) => [px - (o.flip ? -6 : 6) * (o.s ?? 1), py - 88 * (o.s ?? 1)] as [number, number]);

/* ------------------------------------------------------------------ flock: birds in the sky */

/** Centres of a flock of flying birds led from (x, y). */
export function birdFlockPoints(x: number, y: number, o: { count?: number; s?: number; formation?: 'v' | 'line' | 'scatter'; seed?: number; flip?: boolean } = {}): Array<[number, number]> {
  const k = o.count ?? 5;
  const s = o.s ?? 1;
  const dir = o.flip ? -1 : 1;
  const r = rng(o.seed ?? 8);
  const f = o.formation ?? 'v';
  return range(k).map((i) => {
    if (f === 'line') return [x - dir * i * 56 * s, y + (i % 2 ? 8 : -4) * s] as [number, number];
    if (f === 'scatter') return [x - dir * (r() * 220) * s, y + (r() - 0.5) * 110 * s] as [number, number];
    const row = Math.ceil(i / 2);
    const side = i === 0 ? 0 : i % 2 ? -1 : 1;
    return [x - dir * row * 58 * s, y + side * row * 34 * s] as [number, number];
  });
}

/** A flock of flying songbirds (or simple far-away 'm' silhouettes) led from (x, y), flying right. */
export function birdFlock(x: number, y: number, o: { count?: number; s?: number; colors?: string[]; formation?: 'v' | 'line' | 'scatter'; seed?: number; flip?: boolean; style?: 'songbird' | 'silhouette'; color?: string } = {}): string {
  const s = o.s ?? 1;
  const cols = o.colors ?? SV.birds;
  return birdFlockPoints(x, y, o)
    .map(([px, py], i) => {
      if (o.style === 'silhouette') {
        const w = 14 * s;
        return path(`M${n(px - w)} ${n(py)}Q${n(px - w * 0.5)} ${n(py - w * 0.7)} ${n(px)} ${n(py)}Q${n(px + w * 0.5)} ${n(py - w * 0.7)} ${n(px + w)} ${n(py)}`, 'none', stroke(o.color ?? '#8A6E9E', 3.2 * s));
      }
      return songbird(px, py, s, { pose: 'fly', color: o.color ?? cols[i % cols.length], flip: o.flip });
    })
    .join('');
}

/* ------------------------------------------------------------------ butterflies */

/** Butterfly centred on (x, y). ≈ 44 wide at s = 1. */
export function butterfly(x: number, y: number, s: number, o: { color?: string; spots?: string; rot?: number; open?: boolean } = {}): string {
  const c = o.color ?? SV.marigold;
  const ln = darken(c, 0.4);
  const sp = o.spots ?? '#FFFFFF';
  const k = o.open === false ? 0.45 : 1;
  let a = '';
  for (const side of [-1, 1]) {
    a += ellipse(side * 12 * k, -8, 13 * k, 11, c, { ...stroke(ln, 2.4), transform: `rotate(${side * 20} ${side * 12 * k} -8)` });
    a += ellipse(side * 9 * k, 9, 9 * k, 8, lighten(c, 0.15), stroke(ln, 2.4));
    a += circle(side * 14 * k, -9, 3.4 * k, sp) + circle(side * 9 * k, 9, 2.4 * k, sp);
  }
  a += ellipse(0, 0, 3, 13, '#7A5A86') + path('M-1 -12Q-6 -22 -10 -22M1 -12Q6 -22 10 -22', 'none', stroke('#7A5A86', 1.8));
  return place(a, x, y, s, false, o.rot ?? 0);
}

/** Scatter of butterflies in a box; returns markup. Use butterflyPoints() for their centres. */
export function butterflies(seed: number, count: number, box: { x: number; y: number; w: number; h: number }, o: { s?: number; colors?: string[] } = {}): string {
  const cols = o.colors ?? [SV.marigold, SV.pink, SV.sky, SV.violet];
  const r = rng(seed + 4);
  return butterflyPoints(seed, count, box)
    .map(([bx, by], i) => butterfly(bx, by, (o.s ?? 1) * (0.8 + r() * 0.3), { color: cols[i % cols.length], rot: (r() - 0.5) * 40 }))
    .join('');
}

/** Centres of butterflies(seed, count, box). */
export function butterflyPoints(seed: number, count: number, box: { x: number; y: number; w: number; h: number }): Array<[number, number]> {
  const r = rng(seed);
  const out: Array<[number, number]> = [];
  let tries = 0;
  while (out.length < count && tries < count * 60) {
    tries++;
    const p: [number, number] = [box.x + r() * box.w, box.y + r() * box.h];
    if (out.some((q) => Math.hypot(q[0] - p[0], q[1] - p[1]) < 50)) continue;
    out.push(p);
  }
  return out;
}

/* ------------------------------------------------------------------ extra friends */

/** A hippo peeking out of the water; (x, y) = waterline centre. ≈ 120 wide × 70 tall above the water. */
export function hippoPeek(x: number, y: number, s: number, o: { color?: string; mood?: Mood; flower?: string | false; flip?: boolean; look?: number } = {}): string {
  const c = o.color ?? '#C9B6E6';
  const L = darken(c, 0.4);
  let a = '';
  for (const side of [-1, 1]) a += circle(side * 30, -58, 9, c, stroke(L, 3)) + circle(side * 30, -57, 4.4, '#FFB8CC');
  a += path('M-52 0C-54 -34 -32 -62 0 -62C32 -62 54 -34 52 0Z', c, stroke(L, 4));
  a += path('M-40 0C-42 -16 -24 -26 0 -26C24 -26 42 -16 40 0Z', lighten(c, 0.25));
  a += ellipse(-12, -14, 4, 3, L) + ellipse(12, -14, 4, 3, L);
  a += shine(-28, -46, 9, 5, -25, 0.5);
  a += face({ x: 0, y: -42, s: 0.95, mood: o.mood ?? 'happy', look: o.look, gap: 17, blush: '#FF9DB8' });
  if (o.flower) a += flowerPin(24, -62, 11, o.flower);
  a += path('M-70 2Q-58 -6 -46 2M46 2Q58 -6 70 2M-30 6Q0 12 30 6', 'none', { ...stroke('#FFFFFF', 3.4), opacity: 0.9 });
  return place(a, x, y, s, !!o.flip);
}

/** Little tortoise on (x, base) facing right. ≈ 115 wide × 55 tall at s = 1. `mood` sleepy/calm/joy closes its eye. */
export function tortoise(x: number, base: number, s: number, o: { shell?: string; skin?: string; mood?: Mood; flip?: boolean } = {}): string {
  const sh = o.shell ?? '#E9C07A';
  const sl = darken(sh, 0.4);
  const sk = o.skin ?? '#C9D99A';
  const kl = darken(sk, 0.42);
  let a = gshadow(0, 0, 44, 6);
  for (const lx of [-26, 18]) a += rect(lx - 7, -16, 14, 16, 6, sk, stroke(kl, 2.6));
  a += path('M-40 -14Q-50 -12 -50 -6', 'none', stroke(kl, 5));
  a += path('M30 -22C40 -26 56 -30 60 -20C62 -10 50 -8 40 -12Z', sk, stroke(kl, 2.8));
  a += path('M-40 -12C-42 -40 -20 -54 0 -54C22 -54 42 -40 40 -12Q0 -4 -40 -12Z', sh, stroke(sl, 3.4));
  a += path('M-12 -48L-6 -32H10L16 -48M-6 -32L-14 -14M10 -32L16 -14M-6 -32L-30 -28M10 -32L32 -28', 'none', { ...stroke(sl, 2.2), opacity: 0.6 });
  a += path('M-40 -12Q0 -2 40 -12', 'none', stroke(lighten(sh, 0.3), 5)) + path('M-42 -10Q0 0 42 -10', 'none', stroke(sl, 2.6));
  a += shine(-18, -42, 8, 4, -25, 0.5);
  const closed = o.mood === 'sleepy' || o.mood === 'calm' || o.mood === 'joy';
  a += closed ? path('M49 -22q3 3 6 0', 'none', stroke(P.ink, 1.8)) : circle(52, -21, 2.4, P.ink) + circle(53, -22, 0.9, '#FFFFFF');
  a += path('M54 -14q3 2 5 -1', 'none', stroke(P.ink, 1.6)) + ellipse(54, -16, 2.6, 1.6, P.blush, { opacity: 0.6 });
  return place(a, x, base, s, !!o.flip);
}

/** Grown-up elephant (side view facing right), feet on (x, base). ≈ 230 wide × 200 tall at s = 1. */
export function elephant(x: number, base: number, s: number, o: { skin?: string; flip?: boolean; trunk?: 'down' | 'up'; sleepy?: boolean; ear?: string } = {}): string {
  const skin = o.skin ?? '#B3BCE4';
  const L = darken(skin, 0.38);
  const far = darken(skin, 0.08);
  let a = gshadow(0, 0, 100, 10, 0.16);
  const leg = (lx: number, c: string) => path(`M${lx - 15} -70V-4Q${lx - 15} 2 ${lx} 2Q${lx + 15} 2 ${lx + 15} -4V-70Z`, c, stroke(L, 3.5)) + [-8, 0, 8].map((t) => path(`M${lx + t - 3} 1A3 3 0 0 1 ${lx + t + 3} 1Z`, ELE.nail, stroke(L, 1.4))).join('');
  a += leg(-50, far) + leg(46, far);
  a += path('M-90 -110Q-104 -100 -102 -76', 'none', stroke(L, 5)) + ellipse(-102, -72, 4, 7, darken(skin, 0.2));
  a += path('M-92 -100C-96 -150 -60 -170 -10 -170C40 -170 72 -150 74 -110C76 -76 56 -58 -10 -58C-70 -58 -90 -70 -92 -100Z', skin, stroke(L, 4));
  a += shine(-50, -150, 22, 7, -8, 0.4);
  a += leg(-66, skin) + leg(30, skin);
  // head, ear, trunk
  a += path('M52 -150C64 -176 104 -178 116 -150C124 -130 120 -104 104 -96C88 -90 66 -100 58 -112Z', skin, stroke(L, 4));
  const td = o.trunk === 'up' ? 'M112 -112C130 -116 142 -136 138 -160C136 -168 130 -170 128 -164' : 'M110 -110C122 -90 120 -60 112 -40C108 -30 118 -26 122 -32';
  a += path(td, 'none', stroke(L, 20)) + path(td, 'none', stroke(skin, 13.5));
  a += path('M40 -150C22 -160 18 -116 30 -96C40 -80 70 -86 74 -110C78 -134 60 -144 40 -150Z', skin, stroke(L, 4)) + path('M42 -140C30 -146 28 -116 36 -104C44 -92 62 -98 64 -112C66 -128 54 -136 42 -140Z', o.ear ?? '#F9C8DA');
  a += path('M106 -116Q110 -106 104 -98', 'none', stroke('#FFFBEE', 5));
  a += o.sleepy ? path('M88 -134q4 4 8 0', 'none', stroke(P.ink, 2.6)) : circle(92, -134, 3.6, P.ink) + circle(93.4, -135.4, 1.3, '#FFFFFF');
  a += ellipse(96, -122, 5, 3, P.blush, { opacity: 0.55 });
  return place(a, x, base, s, !!o.flip);
}

/* ------------------------------------------------------------------ re-exports */

export { P };

