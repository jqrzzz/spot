/**
 * Level 3 — Santa's Toy Workshop.
 * Story: in the bright wooden workshop Santa checks his picture list while Sprout hammers and
 * Clover (a second elf in lilac) paints a rocking horse at the long workbench. The shelves are
 * full of teddies, drums, balls and building blocks, a little toy train chugs across the floor,
 * Comet guards the toy sack, and snow falls past the round window.
 */
import type { Level, Point } from '../../core/types.ts';
import { P, circle, darken, defs, ellipse, face, g, heart, lighten, linear, n, path, rect, shine, sparkle, star, stroke, url } from '../../art/kit.ts';
import { elf, reindeer, santa } from './characters.ts';
import { X, bunting, candyCane, fallingSnow, farPine, holly, lshadow, place, present, stringLights, wreath, xmasDefs } from './props.ts';

/* ---------------------------------------------------------------- layout */

const FLOOR = 470;
const SHELF_TOP = 150; // upper shelves, both sides
const SHELF_LOW = 244; // short lower shelves at the outer edges
const WIN: [number, number, number] = [400, 118, 66];

/* train: engine at the right, carriages trail to the left */
const TRAIN_Y = 566;
const ENGINE_X = 574;
const CAR_GAP = 74;
const carX = (i: number): number => ENGINE_X - 84 - i * CAR_GAP;
const carCentre = (i: number): Point => [carX(i), TRAIN_Y - 30];
const CAR_COLORS = [X.blue, X.gold, X.green, '#FF9DC9'];

/* building blocks on the lower right shelf: bottom row of 3, top row of 2 */
const BLK = 34;
const BLOCKS_X = 706;

/* ---------------------------------------------------------------- local toys */

/** Cuddly teddy bear sitting on (x, base). `s` 1 ≈ 86 tall. */
function teddy(x: number, base: number, s: number, bowColor: string): string {
  const fur = '#E3B07E';
  const ln = '#A8714C';
  const pad = '#FFE6CC';
  let a = lshadow(0, 0, 36, 5, 0.2);
  // legs
  a += ellipse(-20, -10, 15, 12, fur, stroke(ln, 3.4)) + ellipse(20, -10, 15, 12, fur, stroke(ln, 3.4));
  a += ellipse(-24, -9, 8, 7, pad) + ellipse(24, -9, 8, 7, pad);
  // body
  a += ellipse(0, -30, 28, 26, fur, stroke(ln, 3.6)) + ellipse(0, -26, 16, 15, pad);
  // arms
  a += ellipse(-28, -34, 10, 15, fur, { ...stroke(ln, 3.4), transform: 'rotate(20 -28 -34)' }) + ellipse(28, -34, 10, 15, fur, { ...stroke(ln, 3.4), transform: 'rotate(-20 28 -34)' });
  // head
  a += circle(-22, -82, 11, fur, stroke(ln, 3.4)) + circle(22, -82, 11, fur, stroke(ln, 3.4));
  a += circle(-22, -82, 5.5, pad) + circle(22, -82, 5.5, pad);
  a += circle(0, -66, 26, fur, stroke(ln, 3.6));
  a += ellipse(0, -58, 11, 8, pad) + ellipse(0, -62, 4.4, 3.2, P.ink);
  a += face({ x: 0, y: -70, s: 0.62, mood: 'happy', gap: 14 });
  a += shine(-12, -80, 7, 4, -30, 0.45);
  // big neck bow
  const bl = darken(bowColor, 0.34);
  a +=
    path('M0 -42C-12 -56 -30 -54 -28 -40C-27 -28 -12 -32 0 -42Z', bowColor, stroke(bl, 3)) +
    path('M0 -42C12 -56 30 -54 28 -40C27 -28 12 -32 0 -42Z', bowColor, stroke(bl, 3)) +
    path('M-4 -40L-12 -22L-2 -26ZM4 -40L12 -22L2 -26Z', bowColor, stroke(bl, 2.6)) +
    circle(0, -42, 6.5, lighten(bowColor, 0.2), stroke(bl, 2.6)) +
    shine(-18, -46, 4, 2.4);
  return place(a, x, base, s);
}

/** Drum standing on (x, base): body w × h. Pattern 'zig' = zig-zag band, 'dots' = big spots. */
function drum(x: number, base: number, w: number, h: number, pattern: 'zig' | 'dots'): string {
  const body = X.red;
  const ln = X.redDeep;
  const hw = w / 2;
  const top = base - h;
  const ry = w * 0.16;
  let a = lshadow(x, base, hw + 6, 6, 0.22);
  a += path(`M${x - hw} ${top}V${base - ry * 0.3}Q${x} ${base + ry * 1.3} ${x + hw} ${base - ry * 0.3}V${top}Z`, body, stroke(ln, 3.6));
  // pattern band between the rims
  const y0 = top + 14;
  const y1 = base - 12;
  if (pattern === 'zig') {
    const k = 6;
    const step = w / k;
    let d = `M${n(x - hw + 2)} ${n(y1)}`;
    for (let i = 0; i < k; i++) d += `L${n(x - hw + step * (i + 0.5))} ${n(y0)}L${n(x - hw + step * (i + 1) - (i === k - 1 ? 2 : 0))} ${n(y1)}`;
    d += 'Z';
    a += path(d, X.gold, stroke(X.goldDeep, 2.6));
  } else {
    const r = (y1 - y0) * 0.32;
    for (let i = 0; i < 4; i++) {
      const cx = x - hw + (w / 4) * (i + 0.5);
      const cy = i % 2 === 0 ? y0 + r + 2 : y1 - r - 2;
      a += circle(cx, cy, r, X.gold, stroke(X.goldDeep, 2.6));
    }
    for (let i = 0; i < 3; i++) a += circle(x - hw + (w / 4) * (i + 1), (y0 + y1) / 2, r * 0.55, '#FFFFFF', { opacity: 0.9 });
  }
  // rims
  a += path(`M${x - hw} ${base - ry * 0.3 - 6}Q${x} ${base + ry * 1.3 - 6} ${x + hw} ${base - ry * 0.3 - 6}`, 'none', stroke('#FFFFFF', 8));
  a += ellipse(x, top, hw, ry, '#FFF7EA', stroke(ln, 3.6));
  a += ellipse(x, top, hw - 4, ry - 3, '#FFFFFF');
  a += ellipse(x, top + 6, hw + 1, ry, 'none', stroke('#FFFFFF', 5));
  a += ellipse(x, top, hw, ry, 'none', stroke(ln, 3.4));
  a += shine(x - hw * 0.62, top + h * 0.45, 4, h * 0.22, -6, 0.4);
  // drumsticks resting on top
  a += path(`M${x - hw * 0.5} ${top - 4}L${x + hw * 0.5} ${top - 14}`, 'none', stroke(X.woodDeep, 7)) + path(`M${x - hw * 0.5} ${top - 4}L${x + hw * 0.5} ${top - 14}`, 'none', stroke(X.wood, 3.5)) + circle(x + hw * 0.5, top - 14, 5.5, X.gold, stroke(X.goldDeep, 2));
  a += path(`M${x - hw * 0.2} ${top + 6}L${x + hw * 0.7} ${top - 2}`, 'none', stroke(X.woodDeep, 7)) + path(`M${x - hw * 0.2} ${top + 6}L${x + hw * 0.7} ${top - 2}`, 'none', stroke(X.wood, 3.5)) + circle(x + hw * 0.7, top - 2, 5.5, X.gold, stroke(X.goldDeep, 2));
  return g(a);
}

/** Toy block (square, rounded) with a little symbol, centred at (x, y). */
function block(x: number, y: number, size: number, color: string, sym: 'star' | 'heart' | 'dot'): string {
  const ln = darken(color, 0.34);
  const h = size / 2;
  let a = rect(x - h, y - h, size, size, 6, color, stroke(ln, 3.2));
  a += rect(x - h + 5, y - h + 5, size - 10, size - 10, 4, lighten(color, 0.35));
  const sc = darken(color, 0.12);
  if (sym === 'star') a += star(x, y, size * 0.24, '#FFFFFF', { outline: sc, width: 2 });
  else if (sym === 'heart') a += heart(x, y, size * 0.22, '#FFFFFF', stroke(sc, 2));
  else a += circle(x, y, size * 0.17, '#FFFFFF', stroke(sc, 2));
  return a;
}

/** Beach-ball style toy ball centred at (x, y). */
function ball(x: number, y: number, r: number, c1: string, c2: string): string {
  return (
    lshadow(x, y + r, r * 0.9, 4, 0.2) +
    circle(x, y, r, '#FFFFFF', stroke(darken(c1, 0.35), 3.2)) +
    path(`M${n(x - r * 0.98)} ${n(y - r * 0.15)}Q${x} ${n(y - r * 0.75)} ${n(x + r * 0.98)} ${n(y - r * 0.15)}Q${n(x + r * 0.7)} ${n(y - r * 0.78)} ${x} ${n(y - r + 1)}Q${n(x - r * 0.7)} ${n(y - r * 0.78)} ${n(x - r * 0.98)} ${n(y - r * 0.15)}Z`, c1) +
    path(`M${n(x - r * 0.98)} ${n(y + r * 0.15)}Q${x} ${n(y + r * 0.75)} ${n(x + r * 0.98)} ${n(y + r * 0.15)}Q${n(x + r * 0.7)} ${n(y + r * 0.78)} ${x} ${n(y + r - 1)}Q${n(x - r * 0.7)} ${n(y + r * 0.78)} ${n(x - r * 0.98)} ${n(y + r * 0.15)}Z`, c2) +
    circle(x, y, r, 'none', stroke(darken(c1, 0.35), 3.2)) +
    shine(x - r * 0.4, y - r * 0.42, r * 0.26, r * 0.15)
  );
}

/** Spinning top standing on (x, base). */
function spinTop(x: number, base: number, s: number): string {
  const a =
    lshadow(0, 0, 18, 4, 0.2) +
    path('M0 0L-30 -30Q-32 -42 -20 -46H20Q32 -42 30 -30Z', '#FF9DC9', stroke(darken('#FF9DC9', 0.34), 3.2)) +
    path('M-28 -36H28', 'none', stroke('#FFFFFF', 5)) +
    path('M-18 -22H18', 'none', stroke(X.gold, 5)) +
    rect(-14, -54, 28, 10, 4, X.blue, stroke(darken(X.blue, 0.34), 2.8)) +
    rect(-4, -70, 8, 18, 3, X.wood, stroke(X.woodDeep, 2.6)) +
    shine(-16, -40, 5, 3);
  return place(a, x, base, s);
}

/** Little sailboat toy standing on (x, base). */
function toyBoat(x: number, base: number, s: number): string {
  const a =
    lshadow(0, 0, 30, 4, 0.2) +
    path('M0 -18V-80', 'none', stroke(X.woodDeep, 4)) +
    path('M3 -76L34 -26H3Z', '#FFFFFF', stroke('#CFC6E6', 3)) +
    path('M-3 -66L-26 -28H-3Z', X.redSoft, stroke(X.red, 3)) +
    path('M3 -80L18 -74L3 -68Z', X.red) +
    path('M-38 -20H38L28 0H-28Z', X.blue, stroke(darken(X.blue, 0.34), 3.2)) +
    circle(-14, -10, 3.4, '#FFFFFF') +
    circle(0, -10, 3.4, '#FFFFFF') +
    circle(14, -10, 3.4, '#FFFFFF');
  return place(a, x, base, s);
}

/** Plush star with a smile, standing on its two bottom points at (x, base). */
function plushStar(x: number, base: number, r: number): string {
  const cy = base - r * 0.82;
  return lshadow(x, base, r * 0.8, 4, 0.2) + star(x, cy, r, X.gold, { outline: X.goldDeep, width: 3.4, inner: 0.56 }) + face({ x, y: cy - 2, s: r / 60, mood: 'joy', gap: 12 }) + shine(x - r * 0.3, cy - r * 0.4, 4, 2.6);
}

/** Wooden rocking horse standing on (x, base), facing right (flip faces left). `s` 1 ≈ 116 wide. */
function rockingHorse(x: number, base: number, s: number, flip: boolean): string {
  const body = '#FFF1E0';
  const ln = '#B9825C';
  const mane = '#F47C8C';
  let a = lshadow(0, 0, 54, 5, 0.22);
  // rocker
  a += path('M-60 -14Q0 10 60 -14', 'none', stroke(darken(X.red, 0.3), 12)) + path('M-60 -14Q0 10 60 -14', 'none', stroke(X.red, 7));
  // legs
  a += path('M-30 -46L-38 -10M-18 -46L-20 -6M18 -46L20 -6M30 -46L38 -10', 'none', stroke(ln, 9)) + path('M-30 -46L-38 -10M-18 -46L-20 -6M18 -46L20 -6M30 -46L38 -10', 'none', stroke(body, 5));
  // tail
  a += path('M-38 -60C-56 -60 -62 -42 -56 -28C-52 -40 -46 -48 -36 -50Z', mane, stroke(darken(mane, 0.3), 2.8));
  // body
  a += path('M-40 -56C-40 -72 -20 -74 0 -72C22 -72 40 -72 40 -56C40 -42 22 -40 0 -40C-22 -40 -40 -42 -40 -56Z', body, stroke(ln, 3.6));
  // dapples
  a += circle(-24, -56, 4, '#FFC8B0') + circle(-12, -50, 3, '#FFC8B0') + circle(20, -50, 3.6, '#FFC8B0');
  // saddle
  a += path('M-14 -72Q0 -66 14 -72L16 -54Q0 -48 -16 -54Z', X.blue, stroke(darken(X.blue, 0.34), 3)) + path('M0 -52V-36', 'none', stroke(darken(X.blue, 0.34), 2.6));
  // neck + head
  a += path('M24 -66L36 -98C38 -106 46 -110 54 -106L68 -96Q74 -90 68 -84L56 -80L44 -60Z', body, stroke(ln, 3.6));
  a += path('M30 -70L38 -100Q44 -112 34 -110Q26 -104 22 -84Z', mane, stroke(darken(mane, 0.3), 2.8));
  a += path('M42 -104L44 -118L52 -106Z', body, stroke(ln, 3));
  a += circle(52, -96, 3.2, P.ink) + circle(53, -97.4, 1.1, '#fff');
  a += ellipse(62, -86, 2, 1.4, P.ink, { opacity: 0.7 });
  a += path('M56 -82Q50 -90 42 -86', 'none', stroke(X.red, 2.6));
  // handle
  a += path('M38 -94H30', 'none', stroke(X.goldDeep, 6)) + circle(28, -94, 4, X.gold, stroke(X.goldDeep, 2));
  a += shine(-24, -66, 8, 3.5, -10, 0.55);
  return place(a, x, base, s, flip);
}

/** Toy train engine standing on (x, base) facing right. */
function engine(x: number, base: number): string {
  const c = X.red;
  const ln = X.redDeep;
  let a = '';
  a += rect(-42, -40, 84, 28, 7, c, stroke(ln, 3.6)); // chassis
  a += rect(-42, -84, 38, 48, 7, c, stroke(ln, 3.6)); // cab
  a += rect(-50, -92, 54, 12, 5, X.blue, stroke(darken(X.blue, 0.34), 3)); // roof
  a += rect(-34, -76, 22, 18, 4, '#FFF3C8', stroke(ln, 2.6));
  a += rect(-2, -62, 44, 26, 12, X.gold, stroke(X.goldDeep, 3.4)); // boiler
  a += rect(18, -82, 14, 22, 3, X.blue, stroke(darken(X.blue, 0.34), 3)); // funnel
  a += rect(14, -88, 22, 8, 3, X.blue, stroke(darken(X.blue, 0.34), 3));
  a += path('M42 -14L54 -4H38Z', X.gold, stroke(X.goldDeep, 2.6)); // cow-catcher
  a += circle(40, -50, 5, '#FFF3C8', stroke(X.goldDeep, 2.4));
  for (const wx of [-26, 4, 28]) a += circle(wx, -8, wx === -26 ? 13 : 10, '#5E4A7A', stroke(darken('#5E4A7A', 0.3), 2.6)) + circle(wx, -8, 3.6, X.gold);
  a += shine(-30, -74, 4, 2.6) + shine(6, -54, 6, 3);
  // puff of steam
  a += circle(22, -100, 7, '#FFFFFF', { opacity: 0.9 }) + circle(12, -112, 9, '#FFFFFF', { opacity: 0.85 }) + circle(-2, -122, 6.5, '#FFFFFF', { opacity: 0.75 });
  return place(a, x, base);
}

/** One train carriage standing on (x, base), with a little load. */
function carriage(x: number, base: number, color: string, load: number): string {
  const ln = darken(color, 0.34);
  let a = '';
  a += path('M-38 -18H-46', 'none', stroke('#5E4A7A', 4)); // coupling
  if (load === 0) a += present(0, -42, 34, 26, '#FF9DC9', '#FFFFFF', { shadow: false, pattern: 'dots' });
  else if (load === 1) a += ball(0, -54, 16, X.red, X.blue);
  else if (load === 2) a += plushStar(0, -40, 20);
  else a += present(0, -42, 30, 28, X.gold, X.red, { shadow: false });
  a += rect(-32, -42, 64, 30, 7, color, stroke(ln, 3.4));
  a += rect(-24, -36, 48, 8, 4, lighten(color, 0.4));
  for (const wx of [-18, 18]) a += circle(wx, -8, 9.5, '#5E4A7A', stroke(darken('#5E4A7A', 0.3), 2.6)) + circle(wx, -8, 3.2, X.gold);
  return place(a, x, base);
}

/** Train track along the floor. */
function track(x0: number, x1: number, y: number): string {
  let a = '';
  for (let x = x0 + 6; x < x1; x += 24) a += rect(x, y - 6, 12, 16, 3, X.woodDeep, { opacity: 0.85 });
  a += path(`M${x0} ${y - 2}H${x1}M${x0} ${y + 6}H${x1}`, 'none', stroke('#B4A4D8', 4));
  return a;
}

/** Hammer gripped at (hx, hy), tilted by `rot` degrees. */
function hammer(hx: number, hy: number, rot: number): string {
  const a =
    path('M0 14L0 -40', 'none', stroke(X.woodDeep, 10)) +
    path('M0 14L0 -40', 'none', stroke(X.wood, 5.5)) +
    rect(-22, -56, 44, 20, 6, '#A99BD0', stroke('#6E5B8C', 3.2)) +
    rect(-22, -56, 12, 20, 4, '#C9BEE8', stroke('#6E5B8C', 2.4)) +
    shine(4, -50, 6, 2.6, 0);
  return place(a, hx, hy, 1, false, rot);
}

/** Paintbrush gripped at (hx, hy), tilted by `rot` degrees, with a pink tip. */
function paintbrush(hx: number, hy: number, rot: number): string {
  const pink = '#FF9DC9';
  const a =
    path('M0 16L0 -30', 'none', stroke(darken(X.green, 0.34), 9)) +
    path('M0 16L0 -30', 'none', stroke(X.green, 5)) +
    rect(-6, -42, 12, 13, 3, '#E2DCF2', stroke('#9C8BBE', 2.4)) +
    path('M-6 -42Q-6 -58 0 -66Q6 -58 6 -42Z', pink, stroke(darken(pink, 0.3), 2.4));
  return place(a, hx, hy, 1, false, rot);
}

/** A small hand drawn over a held tool (matches the elf's own hand). */
const elfHand = (x: number, y: number, s: number, tunic: string): string => circle(x, y, 6.5 * s, '#FFE0CC', stroke(darken(tunic, 0.34), 3 * s));

/** Paint pot standing on (x, base). */
function paintPot(x: number, base: number, color: string): string {
  return (
    rect(x - 14, base - 24, 28, 24, 5, '#E8E2F6', stroke('#9C8BBE', 2.8)) +
    ellipse(x, base - 24, 14, 5, color, stroke(darken(color, 0.3), 2.4)) +
    path(`M${x - 13} ${base - 22}Q${x - 8} ${base - 12} ${x - 4} ${base - 20}`, 'none', stroke(color, 4))
  );
}

/** Santa's picture list: a paper scroll with tiny toy pictures and green ticks (local coords). */
function santaList(): string {
  let a = path('M-34 -78H34V-14Q30 -2 18 0H-34Z', '#FFFDF4', stroke('#D9C7A8', 3));
  a += path('M-34 -14Q-24 -6 -14 -14V0H-34Z', '#F1E6CF', stroke('#D9C7A8', 2.4));
  a += rect(-38, -86, 76, 12, 6, '#F1E6CF', stroke('#C9B28E', 3));
  const rows = [-64, -48, -32, -16];
  const tick = (y: number) => path(`M12 ${y}L17 ${y + 5}L26 ${y - 6}`, 'none', stroke(X.greenDeep, 3.4));
  // teddy head
  a += circle(-22, rows[0] - 5, 3, '#E3B07E') + circle(-14, rows[0] - 5, 3, '#E3B07E') + circle(-18, rows[0], 6, '#E3B07E');
  // ball
  a += circle(-18, rows[1], 6, X.red) + path(`M-24 ${rows[1]}H-12`, 'none', stroke('#FFFFFF', 2.4));
  // star
  a += star(-18, rows[2], 7, X.gold, { outline: X.goldDeep, width: 1.6 });
  // little train
  a += rect(-26, rows[3] - 6, 16, 8, 2, X.blue) + circle(-22, rows[3] + 3, 2.6, '#5E4A7A') + circle(-14, rows[3] + 3, 2.6, '#5E4A7A');
  for (const y of rows) a += path(`M-6 ${y}H6`, 'none', { ...stroke('#C9B28E', 2.4), opacity: 0.7 });
  a += tick(rows[0]) + tick(rows[1]) + tick(rows[2]);
  a += rect(13, rows[3] - 6, 12, 12, 3, 'none', stroke('#C9B28E', 2.2));
  return a;
}

/** Toy sack standing on (x, base) with toys poking out. */
function toySack(x: number, base: number): string {
  const c = '#C9A2F0';
  const ln = darken(c, 0.34);
  let a = lshadow(x, base, 66, 9, 0.22);
  a += candyCane(x - 22, base - 96, 64, { flip: true });
  a += ball(x + 22, base - 116, 18, X.green, X.gold);
  a += present(x - 2, base - 84, 34, 30, X.gold, X.red, { shadow: false });
  a += path(`M${x - 52} ${base - 92}C${x - 76} ${base - 50} ${x - 68} ${base} ${x} ${base}C${x + 68} ${base} ${x + 76} ${base - 50} ${x + 52} ${base - 92}Q${x} ${base - 80} ${x - 52} ${base - 92}Z`, c, stroke(ln, 4));
  a += path(`M${x - 52} ${base - 92}Q${x} ${base - 104} ${x + 52} ${base - 92}Q${x} ${base - 80} ${x - 52} ${base - 92}Z`, lighten(c, 0.3), stroke(ln, 3));
  a += star(x - 18, base - 40, 10, '#FFFFFF', { opacity: 0.7 }) + star(x + 22, base - 56, 7, '#FFFFFF', { opacity: 0.7 }) + star(x + 14, base - 22, 6, '#FFFFFF', { opacity: 0.7 });
  a += shine(x - 40, base - 60, 8, 16, -10, 0.35);
  return a;
}

/** A wall shelf (board + brackets) from x0 to x1 with its top at y. */
function shelf(x0: number, x1: number, y: number): string {
  let a = '';
  for (const bx of [x0 + 26, x1 - 26]) a += path(`M${bx} ${y + 10}V${y + 36}L${bx - 18} ${y + 10}Z`, X.woodDeep, stroke(darken(X.woodDeep, 0.3), 2.4));
  a += rect(x0, y, x1 - x0, 12, 4, '#D9A06F', stroke(darken(X.woodDeep, 0.3), 3));
  a += rect(x0 + 4, y + 2, x1 - x0 - 8, 3, 1.5, '#F3C99E');
  return a;
}

/** Round window with a snowy night view. */
function roundWindow(cx: number, cy: number, r: number): string {
  let a = circle(cx, cy, r, url('xmNight'));
  a += circle(cx - r * 0.42, cy - r * 0.42, 12, '#FFF7D6', { opacity: 0.95 }) + circle(cx - r * 0.42, cy - r * 0.42, 22, '#FFF7D6', { opacity: 0.25 });
  for (const [sx, sy] of [
    [0.2, -0.55],
    [0.5, -0.25],
    [-0.1, -0.2],
    [0.62, 0.05],
  ])
    a += sparkle(cx + sx * r, cy + sy * r, 5, '#FFF8D8');
  // hills cut to the circle
  const dy = r * 0.36;
  const dx = Math.sqrt(r * r - dy * dy);
  a += farPine(cx - r * 0.35, cy + dy + 4, 40, '#8E98D6', '#EDEAFF') + farPine(cx - r * 0.14, cy + dy + 2, 28, '#8E98D6', '#EDEAFF') + farPine(cx + r * 0.4, cy + dy + 6, 34, '#8E98D6', '#EDEAFF');
  a += path(`M${n(cx - dx)} ${n(cy + dy)}Q${n(cx - r * 0.3)} ${n(cy + dy - 14)} ${cx} ${n(cy + dy)}T${n(cx + dx)} ${n(cy + dy - 4)}A${r} ${r} 0 0 1 ${n(cx - dx)} ${n(cy + dy)}Z`, '#F8F6FF');
  a += fallingSnow(31, 9, { x: cx - r * 0.6, y: cy - r * 0.6, w: r * 1.2, h: r * 1.0 }, { big: 3 });
  // frame
  a += circle(cx, cy, r, 'none', stroke(X.woodDeep, 20)) + circle(cx, cy, r, 'none', stroke(X.wood, 14));
  a += path(`M${cx} ${cy - r}V${cy + r}M${cx - r} ${cy}H${cx + r}`, 'none', stroke(X.wood, 8));
  a += circle(cx, cy, r - 8, 'none', stroke(X.woodDeep, 2.4)) + circle(cx, cy, r + 10, 'none', stroke(darken(X.woodDeep, 0.2), 3));
  a += holly(cx, cy + r + 4, 1.1);
  return a;
}

/** Warm wooden plank wall + floor. */
function workshopRoom(): string {
  let a = rect(0, 0, 800, FLOOR + 10, 0, url('x3Wall'));
  for (let x = 0; x <= 800; x += 64) a += path(`M${x} 0V${FLOOR}`, 'none', { ...stroke('#D9A774', 2.6), opacity: 0.55 });
  for (let x = 32; x < 800; x += 64) for (const y of [60, 300]) a += circle(x - 26, y + ((x / 32) % 3) * 14, 2.2, '#C98F5E', { opacity: 0.5 });
  a += rect(0, FLOOR, 800, 600 - FLOOR, 0, url('xmFloor'));
  for (let y = FLOOR + 30; y < 600; y += 38) a += path(`M0 ${y}H800`, 'none', { ...stroke(X.woodDeep, 2), opacity: 0.22 });
  a += rect(0, FLOOR - 8, 800, 14, 0, '#E6B98C', stroke('#C48E62', 2.5));
  return a;
}

/** The long workbench (top at y = 372) from x0 to x1, with drawers in front. */
function workbench(x0: number, x1: number): string {
  const top = 372;
  let a = lshadow((x0 + x1) / 2, FLOOR + 8, (x1 - x0) / 2 + 10, 8, 0.2);
  a += rect(x0 + 6, top + 16, x1 - x0 - 12, FLOOR + 4 - top - 16, 6, '#E7B486', stroke('#B9825C', 3.6));
  const dw = (x1 - x0 - 12) / 4;
  for (let i = 0; i < 4; i++) {
    const dx = x0 + 6 + i * dw;
    a += rect(dx + 8, top + 30, dw - 16, 30, 6, '#F3C99E', stroke('#B9825C', 2.8)) + rect(dx + dw / 2 - 10, top + 41, 20, 7, 3.5, X.gold, stroke(X.goldDeep, 2));
    a += rect(dx + 8, top + 68, dw - 16, 24, 6, '#F3C99E', stroke('#B9825C', 2.8)) + rect(dx + dw / 2 - 10, top + 76, 20, 7, 3.5, X.gold, stroke(X.goldDeep, 2));
  }
  a += rect(x0 - 8, top, x1 - x0 + 16, 20, 6, '#D9A06F', stroke('#9C6A44', 3.6));
  a += rect(x0 - 2, top + 3, x1 - x0 + 4, 4, 2, '#F6D2AA');
  return a;
}

/* ---------------------------------------------------------------- level */

export const level3: Level = {
  id: 'xm-3',
  title: "Santa's Toy Workshop",
  findCount: 4,
  differences: [
    {
      id: 'hat',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'ellipse', cx: 566, cy: 236, rx: 70, ry: 48 },
      label: 'Pink hat and green hat',
      say: 'Clover the elf wears a pink hat… and a green hat!',
    },
    {
      id: 'train',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 210, y: 474, w: 418, h: 108 },
      label: '3 carriages and 4 carriages',
      say: 'Choo choo! Three carriages… and four carriages!',
      count: { a: [0, 1, 2].map(carCentre), b: [0, 1, 2, 3].map(carCentre) },
    },
    {
      id: 'horse',
      kind: 'direction',
      theme: 'left-right',
      hit: { type: 'rect', x: 326, y: 252, w: 156, h: 136 },
      label: 'Horse looks left and right',
      say: 'The rocking horse looks this way… and that way!',
    },
    {
      id: 'drum',
      kind: 'pattern',
      theme: 'patterns',
      hit: { type: 'rect', x: 40, y: 166, w: 112, h: 90 },
      label: 'Zig-zags and spots',
      say: 'The drum has zig-zags… and big round spots!',
    },
    // replay extras
    {
      id: 'blocks',
      kind: 'pattern',
      theme: 'patterns',
      hit: { type: 'rect', x: BLOCKS_X - 2, y: SHELF_LOW - 2 * BLK - 18, w: 70, h: BLK + 22 },
      label: 'Red block and blue block',
      say: 'Red, blue, red, blue… one block changed colour!',
    },
    {
      id: 'bow',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'circle', cx: 72, cy: 112, r: 36 },
      label: 'Red bow and blue bow',
      say: "Teddy's bow is red… and blue!",
    },
  ],
  draw(c) {
    let s = defs(
      xmasDefs(),
      linear('x3Wall', [
        [0, '#FBE3C4'],
        [1, '#F2CDA2'],
      ]),
    );
    s += workshopRoom();

    // bunting + round window
    s += bunting(0, 12, 330, 30, 26, ['#F47C8C', '#FFD66B', '#7ACFA0', '#8EC5FF', '#B79BFF', '#FF9DC9', '#F47C8C']);
    s += bunting(470, 30, 800, 12, 26, ['#FF9DC9', '#B79BFF', '#8EC5FF', '#7ACFA0', '#FFD66B', '#F47C8C', '#FF9DC9']);
    s += roundWindow(WIN[0], WIN[1], WIN[2]);

    // ---- upper shelves
    s += shelf(18, 300, SHELF_TOP) + shelf(500, 782, SHELF_TOP);
    s += teddy(72, SHELF_TOP, 0.98, c.pick('bow', X.red, X.blue));
    s += ball(150, SHELF_TOP - 24, 24, X.red, X.blue);
    s += toyBoat(240, SHELF_TOP, 0.92);
    s += spinTop(548, SHELF_TOP, 1);
    s += plushStar(630, SHELF_TOP, 34);
    s += present(720, SHELF_TOP, 56, 42, X.green, X.red, { pattern: 'stars' });
    s += stringLights(22, SHELF_TOP + 14, 296, SHELF_TOP + 14, 6, 8, X.baubles, { bulb: 4.5 });
    s += stringLights(504, SHELF_TOP + 14, 778, SHELF_TOP + 14, 6, 8, X.baubles, { bulb: 4.5 });

    // ---- lower outer shelves
    s += shelf(18, 172, SHELF_LOW) + shelf(628, 782, SHELF_LOW);
    s += drum(96, SHELF_LOW, 86, 56, c.on('drum') ? 'dots' : 'zig');
    // block tower: red / blue alternating
    const bc = (i: number) => (i % 2 === 0 ? X.red : X.blue);
    const by0 = SHELF_LOW - BLK / 2 - 1;
    const syms: Array<'star' | 'heart' | 'dot'> = ['star', 'heart', 'dot', 'heart', 'star'];
    for (let i = 0; i < 3; i++) s += block(BLOCKS_X - BLK + i * BLK, by0, BLK, bc(i), syms[i]);
    s += block(BLOCKS_X - BLK / 2, by0 - BLK, BLK, bc(1), syms[3]);
    s += block(BLOCKS_X + BLK / 2, by0 - BLK, BLK, c.on('blocks') ? X.blue : X.red, syms[4]);

    s += wreath(724, 336, 36, { bow: X.red, lights: true, berries: 6 });

    // ---- elves behind the bench
    s += elf(236, 400, { s: 1.2, pose: 'hold', mood: 'joy', look: 1 });
    s += hammer(250, 359, 38) + elfHand(250.4, 359.2, 1.2, X.green) + elfHand(221.6, 359.2, 1.2, X.green);
    s += elf(586, 400, { s: 1.2, pose: 'hold', mood: 'happy', flip: true, look: -1, tunic: X.plum, hat: c.pick('hat', '#FF9DC9', X.green), stripe: '#FFFFFF' });

    // ---- workbench and what's on it
    s += workbench(176, 628);
    s += paintPot(196, 372, '#FF9DC9') + paintPot(226, 372, X.blue);
    s += paintbrush(572, 359, -40) + elfHand(571.6, 359.2, 1.2, X.plum) + elfHand(600.4, 359.2, 1.2, X.plum);
    s += rockingHorse(404, 372, 0.96, c.on('horse'));
    s += block(300, 355, 30, X.gold, 'star') + block(510, 355, 30, X.green, 'heart');
    s += stringLights(176, 392, 628, 392, 8, 12, X.baubles, { bulb: 5 });

    // ---- floor: rug, track and train
    s += ellipse(420, 548, 300, 40, url('xmRug'), { opacity: 0.9 }) + ellipse(420, 548, 284, 32, 'none', { ...stroke('#FFFFFF', 3), 'stroke-dasharray': '2 9', opacity: 0.8 });
    s += track(150, 690, TRAIN_Y + 4);
    const cars = c.on('train') ? 4 : 3;
    for (let i = cars - 1; i >= 0; i--) s += carriage(carX(i), TRAIN_Y, CAR_COLORS[i], i);
    s += engine(ENGINE_X, TRAIN_Y);

    // ---- Santa with his list (left)
    const glasses = circle(-12.6, -134, 9.5, 'none', stroke(X.goldDeep, 2.6)) + circle(12.6, -134, 9.5, 'none', stroke(X.goldDeep, 2.6)) + path('M-3 -135H3', 'none', stroke(X.goldDeep, 2.4));
    s += santa(108, 584, { s: 1.2, pose: 'hold', mood: 'happy', look: 1, holding: santaList() });
    s += place(glasses, 108, 584, 1.2);

    // ---- right: Comet and the toy sack
    s += place(toySack(0, 0), 742, 590, 0.8);
    s += reindeer(674, 590, { s: 0.96, pose: 'hold', mood: 'joy', scarf: X.red, holding: present(0, -36, 38, 30, '#FF9DC9', X.gold, { shadow: false, pattern: 'dots' }) });

    // sparkle on the fresh paint
    s += sparkle(352, 286, 7, '#FFFFFF') + sparkle(466, 300, 6, '#FFFFFF');
    return s;
  },
  sticker: {
    id: 'st-xm-3',
    name: 'Rocky the Rocking Horse',
    draw: () =>
      defs(xmasDefs()) +
      circle(100, 104, 84, url('xmWarm'), { opacity: 0.8 }) +
      rockingHorse(96, 168, 1.42, false) +
      star(40, 64, 14, X.gold, { outline: X.goldDeep, width: 3 }) +
      sparkle(158, 48, 10, '#FFE58A') +
      sparkle(30, 132, 7, '#FFE58A'),
  },
};
