/**
 * Level 10 — Snowy Alpine Village.
 * Winter evening in the mountain village below the pink alpenglow peaks: timber chalets wear thick
 * snow roofs, their windows glow warm and a chimney puffs smoke. Flora leads a line of skating
 * ducklings across the frozen pond, Waddles (in his cosy scarf) pulls a sledge of firewood, a
 * top-hatted snowman keeps watch and Ember warms her paws by a crackling fire. Hot-air balloons
 * drift past the peaks and a little cable car hums up the mountain.
 * Practises shapes, counting (ducklings, pines), colours, patterns, position and left & right.
 */
import type { Level, Point } from '../../core/types.ts';
import { circle, darken, defs, ellipse, g, heart, lighten, linear, n, path, puff, radial, range, rect, rng, shine, sparkle, stroke, url } from '../../art/kit.ts';
import { duckling, ember, flora, waddles } from './characters.ts';
import { T, alps, castleTownDefs, cup, hills, hotAirBalloon, moon, nightStars, place, signpost, softGlow, streetLamp, sunsetCloud, timberHouse, tshadow } from './props.ts';
import type { TimberHouseOpts } from './props.ts';

/* ------------------------------------------------------------------ palette & layout */

const SNOW = '#FFFFFF';
const SNOW_LINE = '#B9AED8';
const SNOW_SHADE = '#E9E2F8';
const PINE = '#7CC6A2';
const PINE_LINE = '#3F8E68';

/** Chalets: [x, base, scale]. */
const CHALET_A: [number, number, number] = [112, 452, 0.8];
const CHALET_B: [number, number, number] = [330, 370, 0.54];
const CHALET_C: [number, number, number] = [700, 404, 0.74];

/** Hot-air balloon over the left peaks (envelope centre). */
const BALLOON: [number, number, number] = [100, 84, 0.5];

/** Cable-car wire from the mountain station down to the valley (off to the right). */
const WIRE: [Point, Point] = [
  [612, 112],
  [812, 156],
];

/** Snowy pines on the hill; the fourth only grows in the changed picture. */
const PINES: Array<[number, number, number]> = [
  [424, 336, 74],
  [458, 326, 90],
  [494, 338, 70],
  [530, 330, 80],
];

/** The frozen pond: centre, radii. */
const POND: [number, number, number, number] = [500, 468, 190, 38];
const FLORA: [number, number, number] = [494, 476, 0.62];
const DUCK_X0 = 556;
const DUCK_GAP = 34;
const DUCK_Y = 470;
const DUCK_S = 0.85;
const DUCK_SCARVES = ['#FF7F9E', '#7FC8FF', '#A98BFF', '#6FD6A4'];

const SIGN: [number, number, number] = [206, 452, 0.72];
const SLEDGE: [number, number, number] = [96, 576, 1.05];
const WADDLES: [number, number, number] = [246, 588, 0.86];
const SNOWMAN: [number, number, number] = [400, 584, 0.85];
const FIRE: [number, number] = [606, 586];
const EMBER: [number, number, number] = [704, 592, 0.8];

const duckXs = (count: number): number[] => range(count).map((i) => DUCK_X0 + i * DUCK_GAP);
const duckPts = (count: number): Point[] => duckXs(count).map((x, i) => [x, DUCK_Y - 24 + (i % 2 ? 2 : 0)] as Point);
const pinePts = (count: number): Point[] => PINES.slice(0, count).map(([x, base, h]) => [x, base - h * 0.45] as Point);

/* ------------------------------------------------------------------ local helpers */

/** A snowy pine: three green tiers, each with a cap of snow, on a little trunk. */
function snowPine(x: number, base: number, h: number): string {
  let s = tshadow(x, base, h * 0.3, h * 0.05);
  s += rect(x - 4, base - 12, 8, 13, 2, T.woodDeep, stroke(T.woodLine, 2.4));
  for (let i = 0; i < 3; i++) {
    const yb = base - 8 - i * h * 0.26;
    const yt = yb - h * 0.44;
    const hw = h * 0.36 * (1 - i * 0.24);
    s += path(`M${n(x - hw)} ${n(yb)}L${n(x - 3)} ${n(yt + 3)}Q${n(x)} ${n(yt - 2)} ${n(x + 3)} ${n(yt + 3)}L${n(x + hw)} ${n(yb)}Q${n(x)} ${n(yb + 7)} ${n(x - hw)} ${n(yb)}Z`, PINE, stroke(PINE_LINE, 2.6));
    // snow cap with a wavy lower edge
    const sy = yt + (yb - yt) * 0.5;
    const sw = hw * 0.55;
    s += path(`M${n(x - sw)} ${n(sy)}L${n(x - 3)} ${n(yt + 3)}Q${n(x)} ${n(yt - 2)} ${n(x + 3)} ${n(yt + 3)}L${n(x + sw)} ${n(sy)}Q${n(x + sw * 0.5)} ${n(sy + 6)} ${n(x)} ${n(sy)}Q${n(x - sw * 0.5)} ${n(sy + 6)} ${n(x - sw)} ${n(sy)}Z`, SNOW, stroke(SNOW_LINE, 2));
  }
  s += path(`M${n(x - h * 0.12)} ${n(base - h * 0.3)}L${n(x - h * 0.05)} ${n(base - h * 0.55)}`, 'none', { ...stroke('#FFFFFF', 2.4), opacity: 0.5 });
  return s;
}

/**
 * A timber chalet: the town's timberHouse with a thick snow roof, snowy chimney cap and sills,
 * a row of icicles and (optionally) a wooden balcony across the upper floor.
 */
function chalet(x: number, base: number, s: number, o: TimberHouseOpts & { balcony?: boolean } = {}): string {
  const W = o.w ?? 150;
  const floors = o.floors ?? 2;
  const k = o.windows ?? 2;
  const hwTop = W / 2 + 8 * (floors - 1);
  const roofH = hwTop * 1.05 + 18;
  const top = -floors * 84;
  const ex = hwTop + 16;
  const A: Point = [-ex, top + 10];
  const B: Point = [0, top - roofH];
  const C: Point = [ex, top + 10];
  const L = Math.hypot(ex, roofH + 10);
  const nx = (roofH + 10) / L;
  const ny = ex / L;
  const d = 9;
  const band = `M${n(A[0] - nx * d)} ${n(A[1] - ny * d)}L0 ${n(B[1] - (d * L) / ex)}L${n(C[0] + nx * d)} ${n(C[1] - ny * d)}`;
  const drips: Array<[number, number, number]> = [];
  [0.14, 0.3, 0.46, 0.62, 0.78, 0.92].forEach((t, j) => {
    for (const side of [-1, 1]) {
      const end = side < 0 ? A : C;
      const px = end[0] + (B[0] - end[0]) * t;
      const py = end[1] + (B[1] - end[1]) * t;
      drips.push([px + side * nx, py - ny + 3, [5, 6.5, 4.5, 6, 5, 4][j]]);
    }
  });
  let a = '';
  // icicles under the eaves
  let ice = '';
  for (const side of [-1, 1]) {
    const end = side < 0 ? A : C;
    [0.05, 0.11, 0.17, 0.23].forEach((t, j) => {
      const px = end[0] + (B[0] - end[0]) * t - side * nx * 14;
      const py = end[1] + (B[1] - end[1]) * t + ny * 14;
      const len = [14, 9, 12, 7][j];
      ice += `M${n(px - 3.4)} ${n(py)}L${n(px)} ${n(py + len)}L${n(px + 3.4)} ${n(py)}Z`;
    });
  }
  a += path(ice, '#E4F4FF', stroke('#9DCBF0', 1.8));
  // the snow blanket on the roof (one clean outline)
  a += path(band, 'none', stroke(SNOW_LINE, 20.4)) + drips.map(([cx, cy, r]) => circle(cx, cy, r + 2.2, SNOW_LINE)).join('');
  a += path(band, 'none', stroke(SNOW, 16)) + drips.map(([cx, cy, r]) => circle(cx, cy, r, SNOW)).join('');
  a += circle(0, B[1] - (d * L) / ex - 4, 9, SNOW, stroke(SNOW_LINE, 2.2));
  // snowy chimney cap
  if (o.chimney !== false) {
    const cx = hwTop * 0.5;
    const cy = top - roofH * 0.45;
    a += rect(cx - 16, cy - 53, 32, 9, 4.5, SNOW, stroke(SNOW_LINE, 2.2));
  }
  // snow on the window sills
  const doorX = (o.doorSide ?? 'right') === 'right' ? W / 2 - 34 : -W / 2 + 34;
  for (let f = 1; f < floors; f++) {
    const hw = W / 2 + 8 * f;
    const bw = (hw * 2) / k;
    const ww = Math.min(40, bw * 0.48);
    for (let i = 0; i < k; i++) {
      const wx = -hw + bw * (i + 0.5);
      const wy = -f * 84 - 84 + 27;
      a += rect(wx - ww / 2 - 6, wy + 11, ww + 12, 6, 3, SNOW, stroke(SNOW_LINE, 1.8));
    }
  }
  a += rect(-doorX * 0.75 - 26, -36, 52, 6, 3, SNOW, stroke(SNOW_LINE, 1.8));
  if (o.balcony) {
    const bw = W / 2 + 14;
    let slats = '';
    for (let xx = -bw + 8; xx <= bw - 6; xx += 12) slats += rect(xx - 3.5, -111, 7, 22, 2.5, T.wood, stroke(T.woodLine, 1.8)) + circle(xx, -103, 1.6, T.woodLine);
    a += path(`M${-bw + 6} -84L${-bw + 14} -76M${bw - 6} -84L${bw - 14} -76`, 'none', stroke(T.woodLine, 4));
    a += slats + rect(-bw, -91, bw * 2, 8, 3, T.woodDeep, stroke(T.woodLine, 2.4)) + rect(-bw, -115, bw * 2, 7, 3.5, T.woodDeep, stroke(T.woodLine, 2.4));
    a += rect(-bw - 2, -120, bw * 2 + 4, 6, 3, SNOW, stroke(SNOW_LINE, 1.8));
  }
  return timberHouse(x, base, s, { boxes: false, ...o }) + place(a, x, base, s, !!o.flip);
}

/** Big curly puffs of chimney smoke rising from the chimney top (x, y). */
function chimneySmoke(x: number, y: number): string {
  const puffs: Array<[number, number, number]> = [
    [x, y - 6, 10],
    [x + 7, y - 17, 11],
    [x + 3, y - 30, 13],
    [x + 10, y - 44, 14],
    [x + 4, y - 58, 15],
    [x + 16, y - 70, 17],
    [x + 26, y - 78, 12],
  ];
  return g(puff(puffs, '#FFFFFF', '#D9CCF0', 3) + circle(x - 1, y - 32, 4, '#FFFFFF') + circle(x + 7, y - 62, 5, '#FFFFFF') + circle(x + 13, y - 74, 4, '#FFFFFF'), { opacity: 0.94 });
}

/** A wooden sledge standing on (x, base), curled runners at the front (right), loaded with firewood. */
function sledge(x: number, base: number, s: number, color: string): string {
  const cl = darken(color, 0.34);
  let a = tshadow(-4, 0, 70, 7);
  // firewood load
  const log = (lx: number, ly: number, len: number): string =>
    rect(lx, ly - 7, len, 14, 7, T.wood, stroke(T.woodLine, 2.4)) + path(`M${lx + 8} ${ly - 2}H${lx + len - 16}`, 'none', { ...stroke(T.woodLine, 1.6), opacity: 0.5 }) + circle(lx + len - 6, ly, 7, '#F6D7B0', stroke(T.woodLine, 2.4)) + circle(lx + len - 6, ly, 3.4, 'none', stroke(T.woodDeep, 1.4));
  a += log(-50, -46, 58) + log(-36, -46, 58) + log(-44, -59, 58);
  a += rect(-48, -48, 6, 22, 2, '#E86F7E', stroke(darken('#E86F7E', 0.3), 1.8));
  // posts + runners
  a += path('M-44 -2V-22M-8 -2V-22M26 -2V-22', 'none', stroke(T.woodLine, 6)) + path('M-44 -2V-22M-8 -2V-22M26 -2V-22', 'none', stroke(T.wood, 2.8));
  const runner = 'M-62 -2H42Q62 -2 62 -18Q62 -32 50 -30Q42 -28 46 -20';
  a += path(runner, 'none', stroke('#8D93B9', 7)) + path(runner, 'none', stroke('#E3E8F5', 3.4));
  // painted body + back rail
  a += path('M-60 -36Q-72 -54 -58 -66', 'none', stroke(cl, 8.4)) + path('M-60 -36Q-72 -54 -58 -66', 'none', stroke(color, 4.4));
  a += rect(-64, -38, 114, 18, 6, color, stroke(cl, 3));
  a += rect(-66, -42, 118, 8, 4, lighten(color, 0.3), stroke(cl, 2.6));
  a += heart(-6, -29, 5.4, '#FFFFFF', stroke(lighten(cl, 0.2), 1.4)) + circle(-30, -29, 2.6, '#FFFFFF') + circle(18, -29, 2.6, '#FFFFFF') + circle(36, -29, 2, '#FFFFFF') + circle(-46, -29, 2, '#FFFFFF');
  a += path('M-56 -32H-20', 'none', { ...stroke('#FFFFFF', 2.4), opacity: 0.5 });
  return place(a, x, base, s);
}

/** A friendly snowman standing on (x, base) with a twig smile, carrot nose, scarf and a hat. */
function snowman(x: number, base: number, s: number, hat: 'top' | 'bobble'): string {
  const ball = (cy: number, r: number): string =>
    circle(0, cy, r, SNOW_SHADE, stroke(SNOW_LINE, 3.4)) + circle(-r * 0.1, cy - r * 0.1, r * 0.8, SNOW) + shine(-r * 0.42, cy - r * 0.46, r * 0.22, r * 0.12, -35, 0.9);
  let a = tshadow(0, 0, 56, 9);
  // twig arms (behind the middle)
  const arms = 'M-24 -118L-64 -150M-52 -141L-58 -160M-46 -136L-68 -134M24 -118L64 -146M52 -137L60 -156M46 -133L68 -132';
  a += path(arms, 'none', stroke(T.woodLine, 6)) + path(arms, 'none', stroke(T.woodDeep, 3));
  a += ball(-44, 46) + ball(-114, 34);
  for (const by of [-126, -110, -94]) a += circle(0, by, 4.4, '#5E5383') + circle(-1.2, by - 1.4, 1.2, '#FFFFFF', { opacity: 0.7 });
  a += ball(-168, 27);
  // scarf
  const sc = '#7FC8FF';
  const sl = darken(sc, 0.32);
  a += path('M8 -140L16 -100L28 -104L20 -142Z', sc, stroke(sl, 2.6)) + path('M12 -118L24 -121M14 -108L26 -111', 'none', stroke('#FFFFFF', 3));
  a += path('M-28 -148Q0 -134 28 -148L28 -138Q0 -124 -28 -138Z', sc, stroke(sl, 2.6)) + path('M-14 -142V-132M0 -139V-129M14 -142V-132', 'none', stroke('#FFFFFF', 3));
  // face + carrot nose
  a += ellipse(-16, -166, 5, 3, '#FF8FB1', { opacity: 0.5 }) + ellipse(16, -166, 5, 3, '#FF8FB1', { opacity: 0.5 });
  for (const ex of [-9, 9]) a += ellipse(ex, -178, 3.4, 4.2, '#5E5383') + circle(ex + 1.2, -179.6, 1.2, '#FFFFFF');
  for (const [mx, my] of [
    [-9, -158],
    [-4.5, -155],
    [0, -154],
    [4.5, -155],
    [9, -158],
  ])
    a += circle(mx, my, 1.9, '#5E5383');
  a += path('M0 -170L24 -164L0 -160Z', '#FFA25C', stroke('#D9783A', 2)) + path('M8 -166L10 -163M15 -165L16 -163', 'none', stroke('#D9783A', 1.4));
  // hat
  if (hat === 'top') {
    const hc = '#7B6CC0';
    const hl = darken(hc, 0.32);
    let h = ellipse(0, -191, 32, 7, hc, stroke(hl, 3));
    h += path('M-19 -192L-22 -240Q0 -245 22 -240L19 -192Z', hc, stroke(hl, 3));
    h += path('M-20.5 -201L-21.3 -212Q0 -215 21.3 -212L20.5 -201Q0 -198 -20.5 -201Z', '#FF7F9E', stroke(darken('#FF7F9E', 0.3), 2));
    h += path('M-14 -218L-16 -236', 'none', { ...stroke('#FFFFFF', 3), opacity: 0.35 }) + circle(12, -207, 4.4, '#FFF4C8', stroke(T.goldDeep, 1.6));
    a += g(h, { transform: 'rotate(-6 0 -192)' });
  } else {
    const hc = '#6FD6A4';
    const hl = darken(hc, 0.34);
    a += path('M-27 -184C-28 -222 28 -222 27 -184Z', hc, stroke(hl, 3));
    a += path('M-24 -196Q0 -206 24 -196M-18 -208Q0 -216 18 -208', 'none', stroke('#FFFFFF', 4));
    a += rect(-30, -192, 60, 13, 6.5, lighten(hc, 0.3), stroke(hl, 2.6)) + path('M-22 -190V-181M-12 -190V-181M-2 -190V-181M8 -190V-181M18 -190V-181', 'none', { ...stroke(hl, 1.6), opacity: 0.6 });
    a += puff(
      [
        [0, -224, 9],
        [-6, -218, 7],
        [6, -218, 7],
      ],
      '#FF9DBB',
      darken('#FF9DBB', 0.3),
      2.4,
    );
  }
  return place(a, x, base, s);
}

/** A crackling campfire in a ring of stones on (x, base), glowing warm. */
function firePit(x: number, base: number): string {
  let a = softGlow(0, -38, 70, '#FFD48A', 1.3);
  const stone = (i: number): string => {
    const ang = (i * 36 * Math.PI) / 180;
    return ellipse(Math.cos(ang) * 36, -6 + Math.sin(ang) * 9, 10, 7, i % 2 ? '#E3DCF4' : '#D3C9EA', stroke('#7E70A8', 2.4));
  };
  a += tshadow(0, 2, 48, 8);
  for (const i of [5, 6, 7, 8, 9]) a += stone(i);
  a += path('M-24 -6L20 -24M-22 -24L24 -6', 'none', stroke(T.woodLine, 12)) + path('M-24 -6L20 -24M-22 -24L24 -6', 'none', stroke(T.wood, 7));
  a += path('M-18 -16C-28 -30 -22 -42 -14 -48C-14 -38 -10 -32 -6 -26Z', '#FF9F7A', stroke('#F2884A', 2.2)) + path('M18 -16C28 -30 22 -40 16 -46C16 -36 12 -30 6 -26Z', '#FF9F7A', stroke('#F2884A', 2.2));
  a += path('M0 -78C16 -60 24 -42 18 -26C14 -14 8 -10 0 -10C-8 -10 -14 -14 -18 -26C-24 -42 -12 -56 0 -78Z', '#FFB45C', stroke('#F2884A', 2.6));
  a += path('M0 -54C8 -44 12 -32 8 -22C6 -16 3 -14 0 -14C-3 -14 -6 -16 -8 -22C-12 -32 -6 -42 0 -54Z', '#FFE38A');
  for (const i of [0, 1, 2, 3, 4]) a += stone(i);
  a += circle(-12, -92, 2.6, '#FFD66B') + circle(14, -102, 2.2, '#FFD66B') + circle(2, -116, 1.8, '#FFE9A3');
  return place(a, x, base, 1);
}

/** Skating boots with silver blades over a character's feet at local (±fx, 0). */
function skates(fx: number, color: string): string {
  let a = '';
  for (const side of [-1, 1]) {
    const cx = side * fx;
    a += path(`M${cx - 10} 1V-11Q${cx - 10} -16 ${cx - 5} -16H${cx + 2}Q${cx + 6} -16 ${cx + 6} -11V-6Q${cx + 12} -6 ${cx + 12} 0V1Z`, color, stroke(darken(color, 0.34), 2.2));
    a += path(`M${cx - 6} -12H${cx + 3}M${cx - 6} -8H${cx + 3}`, 'none', stroke('#FFFFFF', 1.6));
    a += path(`M${cx - 7} 1V5M${cx + 8} 1V5`, 'none', stroke('#8D93B9', 2)) + path(`M${cx - 13} 5H${cx + 12}Q${cx + 17} 5 ${cx + 16} 0`, 'none', stroke('#8D93B9', 2.6));
  }
  return a;
}

/** Fluffy earmuffs on a head whose ears sit at local (±ex, ey). */
function earmuffs(ex: number, ey: number, color: string): string {
  const cl = darken(color, 0.3);
  return (
    path(`M${-ex} ${ey}Q0 ${ey - ex * 1.6} ${ex} ${ey}`, 'none', stroke(cl, 6)) +
    path(`M${-ex} ${ey}Q0 ${ey - ex * 1.6} ${ex} ${ey}`, 'none', stroke('#FFFFFF', 2.6)) +
    puff(
      [
        [-ex, ey, 8],
        [-ex - 3, ey + 4, 6],
        [-ex + 3, ey + 4, 6],
      ],
      color,
      cl,
      2.2,
    ) +
    puff(
      [
        [ex, ey, 8],
        [ex - 3, ey + 4, 6],
        [ex + 3, ey + 4, 6],
      ],
      color,
      cl,
      2.2,
    )
  );
}

/** A duckling on skates with a little scarf, facing left (following Flora). */
function skaterDuck(x: number, y: number, s: number, scarf: string): string {
  const sl = darken(scarf, 0.32);
  const extra =
    path('M-12 3H11Q15 3 14 -1', 'none', stroke('#8D93B9', 2.4)) +
    path('M-5 0V3M5 0V3', 'none', stroke('#8D93B9', 1.8)) +
    path('M-4 -25Q5 -19 15 -24', 'none', stroke(sl, 6.4)) +
    path('M-4 -25Q5 -19 15 -24', 'none', stroke(scarf, 3.8)) +
    path('M-1 -22L-8 -12', 'none', stroke(sl, 5.6)) +
    path('M-1 -22L-8 -12', 'none', stroke(scarf, 3));
  return duckling(x, y, s, { flip: true, mood: 'joy' }) + place(extra, x, y, s, true);
}

/** The frozen pond: a snowy bank, shiny ice and curly skate trails. */
function frozenPond(cx: number, cy: number, rx: number, ry: number): string {
  let s = ellipse(cx, cy + 5, rx + 16, ry + 10, SNOW, stroke('#C9BEE6', 3.4));
  s += ellipse(cx, cy, rx, ry, url('ct10Ice'), stroke('#9DB8E6', 3));
  s += path(`M${cx - rx * 0.78} ${cy - ry * 0.2}Q${cx - rx * 0.5} ${cy - ry * 0.62} ${cx - rx * 0.12} ${cy - ry * 0.66}M${cx + rx * 0.2} ${cy - ry * 0.7}Q${cx + rx * 0.4} ${cy - ry * 0.72} ${cx + rx * 0.5} ${cy - ry * 0.6}`, 'none', { ...stroke('#FFFFFF', 4), opacity: 0.85 });
  s += path(`M${cx - rx * 0.7} ${cy + ry * 0.4}C${cx - rx * 0.4} ${cy + ry * 0.8} ${cx - rx * 0.1} ${cy - ry * 0.1} ${cx - rx * 0.3} ${cy + ry * 0.1}C${cx - rx * 0.5} ${cy + ry * 0.3} ${cx - rx * 0.2} ${cy + ry * 0.7} ${cx + rx * 0.2} ${cy + ry * 0.5}`, 'none', { ...stroke('#8FA6D9', 1.8), opacity: 0.55 });
  s += sparkle(cx - rx * 0.62, cy - ry * 0.3, 6) + sparkle(cx + rx * 0.66, cy - ry * 0.1, 5);
  return s;
}

/** The little cable car: mountain station, two wires and the cabin at t (0 top … 1 valley). */
function cableCar(t: number): string {
  const [[x0, y0], [x1, y1]] = WIRE;
  let s = '';
  // mountain station
  s += rect(584, 100, 40, 32, 4, T.warmStone, stroke(T.warmStoneLine, 2.6)) + rect(594, 110, 12, 12, 3, url('ctLit'), stroke(T.warmStoneLine, 2));
  s += path('M578 103L604 84L630 103Z', T.roofs[0], stroke(darken(T.roofs[0], 0.34), 2.6)) + path('M580 101L604 83L628 101', 'none', stroke(SNOW, 4));
  s += circle(x0, y0, 7, '#B3A7D6', stroke('#6E64A6', 2.4));
  // wires
  s += path(`M${x0} ${y0}L${x1} ${y1}`, 'none', stroke('#6E64A6', 2.4)) + path(`M${x0} ${y0 + 8}L${x1} ${y1 + 8}`, 'none', { ...stroke('#6E64A6', 1.6), opacity: 0.7 });
  // cabin
  const px = x0 + (x1 - x0) * t;
  const py = y0 + (y1 - y0) * t;
  const cc = '#FF7F9E';
  const cl = darken(cc, 0.34);
  s += path(`M${n(px)} ${n(py + 2)}V${n(py + 16)}`, 'none', stroke('#6E64A6', 3));
  s += rect(px - 10, py - 4, 20, 8, 3, '#B3A7D6', stroke('#6E64A6', 2));
  s += rect(px - 21, py + 16, 42, 34, 8, cc, stroke(cl, 2.8));
  s += rect(px - 23, py + 12, 46, 8, 4, lighten(cc, 0.3), stroke(cl, 2.4)) + rect(px - 22, py + 9, 44, 5, 2.5, SNOW, stroke(SNOW_LINE, 1.4));
  s += rect(px - 16, py + 22, 13, 13, 3, url('ctLit'), stroke(cl, 2)) + rect(px + 3, py + 22, 13, 13, 3, url('ctLit'), stroke(cl, 2));
  s += rect(px - 21, py + 40, 42, 4, 2, '#FFFFFF', { opacity: 0.8 });
  s += path(`M${n(px - 17)} ${n(py + 20)}V${n(py + 36)}`, 'none', { ...stroke('#FFFFFF', 2), opacity: 0.4 });
  return s;
}

/** Wavy snowy ground from y down to the bottom. */
function snowGround(y: number): string {
  const r = rng(31);
  let d = `M-10 ${y}`;
  for (let i = 0; i < 8; i++) {
    const x0 = -10 + i * 103;
    d += `Q${n(x0 + 51)} ${n(y - 10 + r() * 14)} ${n(x0 + 103)} ${n(y + (r() - 0.5) * 8)}`;
  }
  return path(`${d}V610H-10Z`, url('ct10Snow')) + path(d, 'none', { ...stroke('#C9BEE6', 3.4), opacity: 0.9 });
}

/** A round bush wearing a blanket of snow on (x, base). */
function snowBush(x: number, base: number, w: number, h: number): string {
  const hw = w / 2;
  return (
    tshadow(x, base, hw, 5) +
    puff(
      [
        [x - hw * 0.5, base - h * 0.4, h * 0.42],
        [x + hw * 0.5, base - h * 0.4, h * 0.42],
        [x, base - h * 0.6, h * 0.48],
      ],
      PINE,
      PINE_LINE,
      2.6,
    ) +
    puff(
      [
        [x - hw * 0.4, base - h * 0.66, h * 0.26],
        [x + hw * 0.1, base - h * 0.86, h * 0.3],
        [x + hw * 0.5, base - h * 0.62, h * 0.22],
      ],
      SNOW,
      SNOW_LINE,
      2,
    )
  );
}

/** A few slow snowflakes. */
function snowfall(seed: number, count: number, box: { x: number; y: number; w: number; h: number }): string {
  const r = rng(seed);
  let s = '';
  for (let i = 0; i < count; i++) {
    const x = box.x + r() * box.w;
    const y = box.y + r() * box.h;
    s += i % 5 === 0 ? sparkle(x, y, 4 + r() * 2, '#FFFFFF', 0.9) : circle(x, y, 1.6 + r() * 1.6, '#FFFFFF', { opacity: 0.85 });
  }
  return s;
}

/* ------------------------------------------------------------------ level */

export const level10: Level = {
  id: 'ct-10',
  title: 'Snowy Alpine Village',
  findCount: 6,
  bigCount: 10,
  differences: [
    {
      id: 'hat',
      kind: 'shape',
      theme: 'shapes',
      hit: { type: 'rect', x: 354, y: 370, w: 92, h: 70 },
      label: 'Top hat or bobble hat?',
      say: 'The snowman wears a tall top hat… and a cosy bobble hat!',
    },
    {
      id: 'sledge',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'rect', x: 20, y: 498, w: 152, h: 86 },
      label: 'Red sledge or blue sledge?',
      say: 'The sledge is red… and blue!',
    },
    {
      id: 'ducks',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 532, y: 418, w: 160, h: 64 },
      label: '3 ducklings and 4 ducklings',
      say: 'Three little skaters… and four little skaters!',
      count: { a: duckPts(3), b: duckPts(4) },
    },
    {
      id: 'smoke',
      kind: 'add',
      theme: 'weather',
      hit: { type: 'rect', x: 120, y: 146, w: 74, h: 102 },
      label: 'Chimney smoke or none?',
      say: 'Puffs of smoke from the chimney… and no smoke at all!',
    },
    {
      id: 'shutters',
      kind: 'remove',
      theme: 'memory',
      hit: { type: 'rect', x: 628, y: 268, w: 144, h: 62 },
      label: 'Shutters open or closed?',
      say: 'The shutters are open… and shut tight with little hearts!',
    },
    {
      id: 'cable',
      kind: 'position',
      theme: 'position',
      hit: {
        type: 'poly',
        points: [
          [612, 100],
          [784, 136],
          [784, 214],
          [612, 186],
        ],
      },
      label: 'Cable car high or low?',
      say: 'The cable car is high up the mountain… and low down!',
    },
    // big-kid extras
    {
      id: 'balloon',
      kind: 'pattern',
      theme: 'patterns',
      hit: { type: 'circle', cx: BALLOON[0], cy: BALLOON[1], r: 44 },
      label: 'Stripes or hearts balloon?',
      say: 'A stripy balloon… and a balloon covered in hearts!',
    },
    {
      id: 'pines',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 394, y: 236, w: 168, h: 112 },
      label: '3 pine trees and 4 pine trees',
      say: 'Three snowy pine trees… and four!',
      count: { a: pinePts(3), b: pinePts(4) },
    },
    {
      id: 'wings',
      kind: 'shape',
      theme: 'shapes',
      hit: { type: 'rect', x: 626, y: 494, w: 158, h: 70 },
      label: 'Wings open or folded?',
      say: "Ember's wings are spread wide… and tucked in snug!",
    },
    {
      id: 'signs',
      kind: 'direction',
      theme: 'left-right',
      hit: { type: 'rect', x: 160, y: 346, w: 92, h: 94 },
      label: 'Which way do the signs point?',
      say: 'The signs point this way… and that way!',
    },
  ],
  draw(c) {
    let s = defs(
      castleTownDefs(),
      linear('ct10Snow', [
        [0, '#FFFFFF'],
        [0.6, '#F6F1FF'],
        [1, '#E9E1F8'],
      ]),
      linear('ct10Ice', [
        [0, '#EAF7FF'],
        [0.6, '#CDE6F8'],
        [1, '#BFCFF2'],
      ]),
      radial('ct10Dusk', [
        [0, '#FFE6BC', 0.9],
        [0.6, '#FFD3C2', 0.35],
        [1, '#FFD3C2', 0],
      ]),
    );

    /* ---------------- sunset sky over the peaks */
    s += rect(-2, -2, 804, 604, 0, url('ctSunset'));
    s += nightStars(14, 9, { x: 160, y: 10, w: 620, h: 46 });
    s += ellipse(400, 300, 420, 120, url('ct10Dusk'));
    s += moon(470, 52, 15, { phase: 'crescent' });
    s += sunsetCloud(214, 46, 0.36) + sunsetCloud(566, 58, 0.28) + sunsetCloud(392, 132, 0.3);
    s += hotAirBalloon(300, 72, 0.28, { colors: [T.brights[2], '#FFFFFF'], pattern: 'zigzag', flame: true });

    /* ---------------- alps in the alpenglow */
    s += g(
      alps(300, {
        mode: 'sunset',
        seed: 5,
        peaks: [
          [140, 138, 120],
          [340, 116, 130],
          [560, 128, 120],
          [770, 130, 120],
        ],
      }),
      { opacity: 0.55 },
    );
    s += alps(300, {
      mode: 'sunset',
      seed: 9,
      peaks: [
        [40, 176, 130],
        [232, 110, 150],
        [430, 152, 140],
        [640, 96, 170],
        [840, 168, 120],
      ],
    });

    // the hot-air balloon over the left peaks
    s += hotAirBalloon(BALLOON[0], BALLOON[1], BALLOON[2], {
      colors: [T.brights[0], '#FFFFFF', T.brights[1]],
      pattern: c.pick('balloon', 'stripes', 'hearts'),
      gores: 6,
      sandbags: 2,
      flame: true,
      flag: T.flags[2],
    });

    // the cable car up the mountain
    s += cableCar(c.pick('cable', 0.18, 0.66));

    /* ---------------- snowy hills, pines and the village */
    s += hills(324, { color: '#F4EFFF', amp: 20, bumps: 4, seed: 12 });
    s += snowPine(24, 338, 58) + snowPine(62, 330, 70) + snowPine(760, 336, 60) + snowPine(788, 344, 46) + snowPine(236, 334, 48);
    PINES.slice(0, c.pick('pines', 3, 4)).forEach(([x, base, h]) => (s += snowPine(x, base, h)));

    s += snowGround(366);
    // distant chalet with its own little smoke
    s += chalet(CHALET_B[0], CHALET_B[1], CHALET_B[2], { wall: T.walls[3], roof: T.roofs[2], lit: true, shutters: T.shutters[2], pattern: 'diamond', smoke: true, door: T.shutters[4] });

    s += snowBush(266, 380, 56, 28);
    // chalet A: the cosy one with the smoking chimney
    if (c.on('smoke')) s += chimneySmoke(CHALET_A[0] + 41.5 * CHALET_A[2], CHALET_A[1] - 261 * CHALET_A[2]);
    s += chalet(CHALET_A[0], CHALET_A[1], CHALET_A[2], { wall: T.walls[0], roof: T.roofs[0], lit: true, shutters: T.shutters[0], door: T.shutters[5], curtain: '#FFC2D6', pattern: 'cross' });
    // woodpile by the wall
    s += rect(20, 430, 34, 20, 3, T.woodDeep, stroke(T.woodLine, 2.4));
    for (const [lx, ly] of [
      [26, 446],
      [37, 446],
      [48, 446],
      [31, 436],
      [42, 436],
    ] as const)
      s += circle(lx, ly, 5.4, '#F6D7B0', stroke(T.woodLine, 2));
    s += rect(17, 424, 40, 7, 3.5, SNOW, stroke(SNOW_LINE, 1.6));

    // chalet C: the big one with the balcony and the lights
    s += chalet(CHALET_C[0], CHALET_C[1], CHALET_C[2], { wall: T.walls[1], roof: T.roofs[1], lit: true, closed: c.on('shutters'), shutters: T.shutters[3], pattern: 'braces', door: T.shutters[0], attic: 'heart', balcony: true, flip: true });
    // skis leaning on the wall
    s += g(rect(-4, -84, 8, 88, 4, T.brights[2], stroke(darken(T.brights[2], 0.34), 2)) + path('M-4 -76Q0 -90 4 -76', 'none', stroke('#FFFFFF', 2)), { transform: 'translate(640 402) rotate(-10)' });
    s += g(rect(-4, -84, 8, 88, 4, T.brights[0], stroke(darken(T.brights[0], 0.34), 2)), { transform: 'translate(650 402) rotate(-4)' });

    // lamp by the pond
    s += streetLamp(590, 420, 96, { lit: true });
    s += rect(578, 297, 24, 5, 2.5, SNOW, stroke(SNOW_LINE, 1.4));

    /* ---------------- the frozen pond */
    s += frozenPond(POND[0], POND[1], POND[2], POND[3]);

    // signpost to the cocoa hut, the peaks and the bakery
    s += signpost(SIGN[0], SIGN[1], SIGN[2], { boards: [T.brights[1], T.brights[2], T.brights[0]], icons: ['cup', 'star', 'heart'], flip: c.on('signs') });
    s += circle(SIGN[0], SIGN[1] - 135 * SIGN[2], 5, SNOW, stroke(SNOW_LINE, 1.6));

    // Flora leads the skating ducklings
    s += flora(FLORA[0], FLORA[1], { s: FLORA[2], pose: 'cheer', carry: 'none', mood: 'joy', scarf: '#7FC8FF', dress: '#C9B4FF' });
    s += place(skates(13, '#FFFFFF') + earmuffs(22, -102, '#FFB8D6'), FLORA[0], FLORA[1], FLORA[2]);
    duckXs(c.pick('ducks', 3, 4)).forEach((x, i) => (s += skaterDuck(x, DUCK_Y + (i % 2 ? 2 : 0), DUCK_S, DUCK_SCARVES[i])));

    /* ---------------- the front: sledge, Waddles, snowman, campfire, Ember */
    s += path('M26 574Q-2 566 -12 552M40 582Q6 576 -12 566', 'none', { ...stroke('#CFC4EA', 3), opacity: 0.8 });
    s += sledge(SLEDGE[0], SLEDGE[1], SLEDGE[2], c.pick('sledge', '#F2707F', '#6FA8F0'));
    const [wx, wy, ws] = WADDLES;
    const hand: Point = [wx - 46 * ws, wy - 38 * ws];
    const ropeStart: Point = [SLEDGE[0] + 60 * SLEDGE[2], SLEDGE[1] - 22 * SLEDGE[2]];
    s += path(`M${n(ropeStart[0])} ${n(ropeStart[1])}Q${n((ropeStart[0] + hand[0]) / 2)} ${n(hand[1] + 16)} ${n(hand[0])} ${n(hand[1])}`, 'none', stroke(T.woodLine, 4)) + path(`M${n(ropeStart[0])} ${n(ropeStart[1])}Q${n((ropeStart[0] + hand[0]) / 2)} ${n(hand[1] + 16)} ${n(hand[0])} ${n(hand[1])}`, 'none', stroke('#F3D9B8', 1.8));
    s += waddles(wx, wy, { s: ws, pose: 'wave', mood: 'joy', scarf: '#FF7F9E', shield: false, cape: '#A98BFF', look: 0.3 });

    s += snowman(SNOWMAN[0], SNOWMAN[1], SNOWMAN[2], c.pick('hat', 'top', 'bobble'));

    // a stump with a mug of cocoa, and snowy bushes
    s += tshadow(508, 590, 26, 5) + path('M488 590V566Q508 558 528 566V590Q508 596 488 590Z', T.woodDeep, stroke(T.woodLine, 2.6)) + ellipse(508, 566, 20, 6, '#F6D7B0', stroke(T.woodLine, 2.4)) + ellipse(508, 566, 10, 3, 'none', stroke(T.woodDeep, 1.4));
    s += cup(510, 566, 1, { color: T.brights[0], steam: true });
    s += snowBush(770, 404, 50, 30);
    s += firePit(FIRE[0], FIRE[1]);
    s += ember(EMBER[0], EMBER[1], { s: EMBER[2], pose: 'hold', mood: 'joy', flip: true, wings: c.pick('wings', 'open', 'folded'), scarf: '#FFC35C' });

    // drifting snow and twinkles
    s += snowfall(7, 34, { x: 20, y: 20, w: 760, h: 330 });
    s += sparkle(320, 520, 6, '#FFFFFF') + sparkle(760, 448, 6, '#FFFFFF') + sparkle(30, 380, 5, '#FFFFFF');
    return s;
  },
  sticker: {
    id: 'st-ct-10',
    name: 'Toasty Ember',
    draw: () =>
      defs(castleTownDefs()) +
      circle(100, 108, 88, '#FFF1E6', { opacity: 0.9 }) +
      circle(100, 108, 88, 'none', { ...stroke('#FFD4E2', 4), opacity: 0.8 }) +
      firePit(62, 180) +
      ember(132, 186, { s: 0.74, pose: 'hold', mood: 'joy', flip: true, scarf: '#FFC35C', shadow: false }) +
      sparkle(36, 52, 9, '#FFFFFF') +
      sparkle(170, 46, 7, '#FFFFFF') +
      sparkle(26, 118, 6, '#FFFFFF') +
      circle(60, 30, 3, '#FFFFFF') +
      circle(150, 84, 2.6, '#FFFFFF'),
  },
};
