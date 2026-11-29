/**
 * Level 2 — Gingerbread Baking Day.
 * A warm pastel kitchen on a snowy morning: Ginger stirs the big mixing bowl, Sprout shows off a
 * tray of fresh cookies, Pebble rolls out dough in a pretty apron, and a gingerbread house with
 * gumdrops waits on the table. The oven glows, snow falls past the frosty window.
 * Themes: counting, colours, shapes, matching and weather.
 */
import type { Level, Point } from '../../core/types.ts';
import { P, circle, darken, defs, ellipse, g, heart, lighten, linear, n, path, puff, radial, rect, shine, sparkle, star, stroke, url } from '../../art/kit.ts';
import { elf, ginger, pebble } from './characters.ts';
import { X, bow, candyCane, cookie, farPine, fallingSnow, gingerCookie, holly, lshadow, place, room, snowman, stringLights, wreath, xmasDefs } from './props.ts';
import type { CookieShape } from './props.ts';

/* ------------------------------------------------------------------ layout */

const OVEN: [number, number, number, number] = [98, 578, 164, 272]; // centre x, base, width, height
const OVEN_WIN: [number, number] = [98, 458]; // centre of the oven door window
const WIN: [number, number, number, number] = [404, 122, 236, 160]; // frosty window cx, cy, w, h
const TABLE_TOP = 452; // back edge of the table top
const TABLE_FRONT = 526; // front edge (cloth starts to hang)
const TABLE_X = 192;

const GINGER: [number, number, number] = [384, 498, 1.5];
const ELF: [number, number, number] = [560, 494, 1.2];
const PEBBLE: [number, number, number] = [714, 488, 1.4];

const HOUSE: [number, number, number] = [262, 510, 1.08]; // gingerbread house centre x, base, scale
const TRAY: [number, number, number, number] = [556, 486, 196, 90]; // cx, cy, w, h

/** Cookie slots on the tray: [x, y, shape, icing]; the sixth slot is the counting difference. */
const COOKIES: Array<[number, number, CookieShape | 'man', string]> = [
  [494, 465, 'star', '#FFE07A'],
  [556, 465, 'heart', '#FFB8D6'],
  [618, 465, 'tree', '#B3EECB'],
  [494, 508, 'round', '#C9DEFF'],
  [556, 508, 'bell', '#FFFFFF'],
  [618, 505, 'man', '#FFFFFF'],
];
const cookieAt = (i: number): Point => [COOKIES[i][0], COOKIES[i][1]];

/* ------------------------------------------------------------------ local props */

/** A friendly rounded pastel oven standing on (x, base) with a glowing door window. */
function oven(x: number, base: number, w: number, h: number, bake: 'star' | 'heart'): string {
  const hw = w / 2;
  const top = base - h;
  const body = '#BFE6F2';
  const bl = '#6FA3BE';
  let a = lshadow(x, base + 2, hw + 8, 9, 0.24);
  // little feet
  a += rect(x - hw + 10, base - 6, 20, 12, 5, '#8DB6CC', stroke(bl, 3)) + rect(x + hw - 30, base - 6, 20, 12, 5, '#8DB6CC', stroke(bl, 3));
  // body
  a += rect(x - hw, top, w, h - 4, 18, body, stroke(bl, 4.5));
  a += path(`M${n(x - hw + 12)} ${n(top + 14)}V${n(base - 30)}`, 'none', { ...stroke('#FFFFFF', 5), opacity: 0.55 });
  // stovetop with two burners and a little red kettle
  a += rect(x - hw - 6, top - 10, w + 12, 18, 7, '#E9F6FB', stroke(bl, 4));
  // control panel with knobs and a heart clock
  a += rect(x - hw + 10, top + 16, w - 20, 38, 10, '#E9F6FB', stroke(bl, 3));
  for (const k of [-54, -30, 30, 54]) a += circle(x + k, top + 35, 7.5, '#FFFFFF', stroke(bl, 2.6)) + path(`M${n(x + k)} ${n(top + 30)}V${n(top + 35)}`, 'none', stroke(bl, 2.4));
  a += circle(x, top + 35, 13, '#FFF7EA', stroke(X.redDeep, 3)) + path(`M${n(x)} ${n(top + 35)}V${n(top + 27)}M${n(x)} ${n(top + 35)}H${n(x + 6)}`, 'none', stroke(P.ink, 2.2));
  // door
  const dt = top + 70;
  a += rect(x - hw + 10, dt, w - 20, base - dt - 18, 14, '#D9F0F8', stroke(bl, 3.6));
  a += rect(x - 46, dt + 8, 92, 9, 4.5, X.gold, stroke(X.goldDeep, 2.6));
  // window with warm glow and the cookie that is baking
  const [wx, wy] = [x, dt + 82];
  a += rect(wx - 64, wy - 54, 128, 108, 18, '#6E5B8C', stroke(bl, 4));
  a += rect(wx - 60, wy - 50, 120, 100, 15, url('l2Oven'));
  a += circle(wx, wy + 4, 58, url('xmWarm'), { opacity: 0.9 });
  a += path(`M${n(wx - 54)} ${n(wy + 38)}H${n(wx + 54)}`, 'none', stroke('#B6A0C8', 4)) + path(`M${n(wx - 54)} ${n(wy + 38)}H${n(wx + 54)}`, 'none', { ...stroke('#FFFFFF', 1.4), 'stroke-dasharray': '3 6', opacity: 0.6 });
  a += cookie(wx, wy - 2, 40, bake, '#FFB8D6');
  a += path(`M${n(wx - 52)} ${n(wy - 38)}L${n(wx - 32)} ${n(wy - 45)}`, 'none', { ...stroke('#FFFFFF', 4), opacity: 0.45 });
  a += rect(wx - 60, wy - 50, 120, 100, 15, 'none', { ...stroke('#FFFFFF', 2), opacity: 0.5 });
  // drawer
  a += rect(x - hw + 18, base - 18 - 4, w - 36, 2, 1, bl, { opacity: 0.4 });
  return g(a);
}

/** A striped oven mitt hanging from a hook at (x, y). */
function mitt(x: number, y: number, s: number, color: string): string {
  const ln = darken(color, 0.34);
  return (
    path(`M${n(x)} ${n(y - 8)}V${n(y + 2)}`, 'none', stroke(X.woodDeep, 3)) +
    place(
      path('M-12 0H12V30C22 26 28 34 22 42C18 50 10 50 8 58C4 70 -14 70 -16 58Z', color, stroke(ln, 3)) +
        path('M-12 14H12M-14 30H8M-15 46H10', 'none', { ...stroke('#FFFFFF', 4), opacity: 0.8 }) +
        rect(-15, -2, 30, 12, 5, '#FFFFFF', stroke(ln, 2.6)),
      x,
      y + 4,
      s,
    )
  );
}

/** Little red kettle (sits on the stovetop). */
function kettle(x: number, base: number): string {
  const c = X.red;
  const ln = X.redDeep;
  return (
    path(`M${x + 22} ${base - 22}Q${x + 38} ${base - 30} ${x + 40} ${base - 44}`, 'none', stroke(ln, 9)) +
    path(`M${x + 22} ${base - 22}Q${x + 38} ${base - 30} ${x + 40} ${base - 44}`, 'none', stroke(c, 4.5)) +
    path(`M${x - 28} ${base}Q${x - 32} ${base - 40} ${x} ${base - 42}Q${x + 32} ${base - 40} ${x + 28} ${base}Z`, c, stroke(ln, 3.5)) +
    path(`M${x - 16} ${base - 40}Q${x} ${base - 66} ${x + 16} ${base - 40}`, 'none', stroke(ln, 4)) +
    circle(x, base - 46, 5, X.gold, stroke(X.goldDeep, 2)) +
    shine(x - 14, base - 28, 6, 4) +
    path(`M${x + 40} ${base - 52}C${x + 34} ${base - 62} ${x + 46} ${base - 66} ${x + 40} ${base - 78}`, 'none', { ...stroke('#FFFFFF', 4), opacity: 0.8 })
  );
}

/** Daylight snowy view behind the frosty window (drawn inside the pane rectangle). */
function windowView(cx: number, cy: number, w: number, h: number, withSnowman: boolean): string {
  const x0 = cx - w / 2;
  const y0 = cy - h / 2;
  let a = rect(x0, y0, w, h, 12, url('l2Day'));
  a += circle(x0 + 44, y0 + 34, 18, '#FFF7D6', { opacity: 0.9 }) + circle(x0 + 44, y0 + 34, 30, '#FFF7D6', { opacity: 0.35 });
  a += path(`M${x0} ${y0 + h * 0.62}Q${cx - 40} ${y0 + h * 0.48} ${cx + 30} ${y0 + h * 0.6}T${x0 + w} ${y0 + h * 0.54}V${y0 + h - 12}H${x0}Z`, '#E4E6FA');
  for (const [px, ph] of [
    [x0 + 30, 52],
    [x0 + 58, 40],
    [x0 + w - 36, 56],
    [x0 + w - 70, 38],
  ] as const)
    a += farPine(px, y0 + h * 0.66, ph, '#8FCBB4', '#FFFFFF');
  a += path(`M${x0} ${y0 + h - 34}Q${cx - 30} ${y0 + h - 50} ${cx + 40} ${y0 + h - 36}T${x0 + w} ${y0 + h - 40}V${y0 + h - 8}H${x0}Z`, '#FFFFFF');
  if (withSnowman) a += snowman(cx + 62, y0 + h - 30, 0.42, { hat: X.red, scarf: X.green, mood: 'joy', buttons: 3 });
  a += fallingSnow(28, 14, { x: x0 + 8, y: y0 + 8, w: w - 16, h: h - 40 }, { big: 4, opacity: 0.95 });
  return a;
}

/** Frosty window with a wooden frame, frost in the corners and a little holly sill. */
function frostyWindow(cx: number, cy: number, w: number, h: number, withSnowman: boolean): string {
  const x0 = cx - w / 2;
  const y0 = cy - h / 2;
  const frame = '#F6E3CF';
  const fl = '#C99A78';
  let a = windowView(cx, cy, w, h, withSnowman);
  // frost curls in the corners
  const frost = (fx: number, fy: number, sx: number, sy: number) =>
    path(`M${fx} ${fy + sy * 46}Q${fx + sx * 8} ${fy + sy * 10} ${fx + sx * 46} ${fy}L${fx} ${fy}Z`, '#FFFFFF', { opacity: 0.75 }) +
    path(`M${fx + sx * 6} ${fy + sy * 30}q${sx * 8} ${-sy * 6} ${sx * 4} ${-sy * 14}M${fx + sx * 22} ${fy + sy * 14}q${sx * 6} ${-sy * 2} ${sx * 10} ${-sy * 8}`, 'none', { ...stroke('#FFFFFF', 2.4), opacity: 0.9 });
  a += frost(x0 + 4, y0 + 4, 1, 1) + frost(x0 + w - 4, y0 + 4, -1, 1) + frost(x0 + 4, y0 + h - 4, 1, -1) + frost(x0 + w - 4, y0 + h - 4, -1, -1);
  a += rect(x0, y0, w, h, 12, 'none', stroke(frame, 14)) + rect(x0 - 7, y0 - 7, w + 14, h + 14, 16, 'none', stroke(fl, 3)) + rect(x0 + 7, y0 + 7, w - 14, h - 14, 8, 'none', { ...stroke(fl, 2), opacity: 0.5 });
  a += path(`M${cx} ${y0}V${y0 + h}M${x0} ${cy}H${x0 + w}`, 'none', stroke(fl, 9)) + path(`M${cx} ${y0}V${y0 + h}M${x0} ${cy}H${x0 + w}`, 'none', stroke(frame, 5));
  // curtains tied back
  for (const sx of [-1, 1]) {
    const ex = cx + sx * (w / 2 + 6);
    a += path(`M${ex - sx * 30} ${y0 - 20}H${ex + sx * 22}Q${ex + sx * 18} ${cy + 10} ${ex + sx * 28} ${y0 + h + 12}Q${ex + sx * 4} ${y0 + h + 18} ${ex - sx * 6} ${y0 + h + 8}Q${ex - sx * 2} ${cy + 30} ${ex - sx * 22} ${cy - 4}Q${ex - sx * 32} ${y0 + 20} ${ex - sx * 30} ${y0 - 20}Z`, '#FFC2CB', stroke('#E58C9C', 3.4));
    a += path(`M${ex - sx * 18} ${y0 - 10}Q${ex - sx * 20} ${cy - 20} ${ex - sx * 10} ${cy}`, 'none', { ...stroke('#FFFFFF', 3), opacity: 0.6 });
    a += bow(ex + sx * 6, cy + 18, 0.5, X.red);
  }
  a += rect(x0 - 40, y0 - 30, w + 80, 14, 7, X.wood, stroke(X.woodDeep, 3.4));
  // sill
  a += rect(x0 - 18, y0 + h + 6, w + 36, 16, 6, '#FFF1E2', stroke(fl, 3.4));
  return g(a);
}

/** Shelf with jars of sprinkles, candy canes and a cookie jar. */
function shelf(x0: number, y: number, w: number): string {
  let a = '';
  const jar = (jx: number, base: number, jw: number, jh: number, lid: string, fill: string) =>
    rect(jx - jw / 2, base - jh, jw, jh, 10, '#F4FBFF', stroke('#9EB6D9', 3)) +
    rect(jx - jw / 2 + 4, base - jh * 0.62, jw - 8, jh * 0.62 - 4, 7, fill) +
    rect(jx - jw / 2 - 2, base - jh - 10, jw + 4, 12, 5, lid, stroke(darken(lid, 0.3), 2.6)) +
    path(`M${jx - jw / 2 + 7} ${base - jh + 8}V${base - 12}`, 'none', { ...stroke('#FFFFFF', 3), opacity: 0.8 });
  // jar of rainbow sprinkles
  a += jar(x0 + 36, y, 44, 58, X.red, '#FFE3EC');
  const sp = ['#FF8FAE', '#7ACFA0', '#FFD66B', '#8EC5FF', '#B79BFF'];
  for (let i = 0; i < 12; i++) {
    const sx = x0 + 22 + (i % 4) * 9;
    const sy = y - 30 + Math.floor(i / 4) * 9;
    a += path(`M${sx} ${sy}l4 ${i % 2 ? 3 : -3}`, 'none', stroke(sp[i % 5], 3));
  }
  // jar of candy canes
  a += rect(x0 + 72, y - 50, 44, 50, 10, '#F4FBFF', stroke('#9EB6D9', 3));
  a += candyCane(x0 + 84, y - 18, 56, { width: 7 }) + candyCane(x0 + 98, y - 16, 62, { width: 7, flip: true, stripe: X.green }) + candyCane(x0 + 108, y - 18, 50, { width: 7 });
  a += rect(x0 + 72, y - 50, 44, 50, 10, '#DDF0FF', { opacity: 0.35 }) + path(`M${x0 + 79} ${y - 42}V${y - 10}`, 'none', { ...stroke('#FFFFFF', 3), opacity: 0.8 });
  // round cookie jar
  a += path(`M${x0 + 140} ${y}Q${x0 + 128} ${y - 30} ${x0 + 140} ${y - 58}H${x0 + 196}Q${x0 + 208} ${y - 30} ${x0 + 196} ${y}Z`, '#FFE6D6', stroke('#D99A82', 3));
  a += rect(x0 + 136, y - 70, 64, 14, 6, X.green, stroke(X.greenLine, 2.6)) + circle(x0 + 168, y - 74, 6, X.red, stroke(X.redDeep, 2));
  a += gingerCookie(x0 + 168, y - 28, 0.5, { mood: 'joy' });
  // the shelf board
  a += rect(x0, y, w, 12, 5, X.wood, stroke(X.woodDeep, 3.4));
  a += path(`M${x0 + 20} ${y + 12}l10 16h8M${x0 + w - 20} ${y + 12}l-10 16h-8`, 'none', stroke(X.woodDeep, 4));
  return a;
}

/** Gingerbread house standing on (x, base); `roof` is the icing colour on the roof. */
function gingerHouse(x: number, base: number, roof: string): string {
  const L = X.gingerLine;
  const rl = darken(roof, 0.25);
  let a = lshadow(x, base, 72, 8, 0.22);
  // walls
  a += rect(x - 54, base - 74, 108, 74, 6, url('xmGinger'), stroke(L, 4));
  // roof slab with icing on top
  a += path(`M${x - 70} ${base - 66}L${x} ${base - 138}L${x + 70} ${base - 66}Z`, url('xmGinger'), stroke(L, 4));
  a += path(
    `M${x - 64} ${base - 74}L${x} ${base - 134}L${x + 64} ${base - 74}Q${x + 58} ${base - 62} ${x + 50} ${base - 72}Q${x + 42} ${base - 60} ${x + 34} ${base - 72}Q${x + 26} ${base - 62} ${x + 18} ${base - 76}Q${x + 6} ${base - 62} ${x - 4} ${base - 76}Q${x - 14} ${base - 62} ${x - 22} ${base - 74}Q${x - 32} ${base - 60} ${x - 40} ${base - 72}Q${x - 50} ${base - 60} ${x - 64} ${base - 74}Z`,
    roof,
    stroke(rl, 3),
  );
  a += path(`M${x - 40} ${base - 96}Q${x - 30} ${base - 104} ${x - 22} ${base - 116}`, 'none', { ...stroke('#FFFFFF', 4), opacity: 0.6 });
  // gumdrops along the roof
  const gum = (gx: number, gy: number, c: string) => path(`M${gx - 9} ${gy + 6}Q${gx - 10} ${gy - 10} ${gx} ${gy - 10}Q${gx + 10} ${gy - 10} ${gx + 9} ${gy + 6}Z`, c, stroke(darken(c, 0.3), 2.2)) + circle(gx - 3, gy - 4, 2, '#fff', { opacity: 0.8 });
  a += gum(x - 40, base - 98, '#FF8FAE') + gum(x - 20, base - 114, '#7ACFA0') + gum(x + 20, base - 114, '#FFD66B') + gum(x + 40, base - 98, '#8EC5FF');
  a += star(x, base - 142, 12, X.gold, { outline: X.goldDeep, width: 3 });
  // icing trims on the walls
  a += path(`M${x - 52} ${base - 20}Q${x - 44} ${base - 12} ${x - 36} ${base - 20}Q${x - 28} ${base - 12} ${x - 20} ${base - 20}M${x + 20} ${base - 20}Q${x + 28} ${base - 12} ${x + 36} ${base - 20}Q${x + 44} ${base - 12} ${x + 52} ${base - 20}`, 'none', stroke('#FFFFFF', 3));
  // door with candy-cane frame
  a += path(`M${x - 16} ${base}V${base - 32}Q${x} ${base - 50} ${x + 16} ${base - 32}V${base}Z`, '#FFB8D6', stroke(L, 3.4));
  a += path(`M${x - 16} ${base}V${base - 32}Q${x} ${base - 50} ${x + 16} ${base - 32}V${base}`, 'none', { ...stroke('#FFFFFF', 4), 'stroke-dasharray': '5 5' });
  a += circle(x + 8, base - 18, 2.6, X.gold);
  // windows
  for (const sx of [-1, 1]) {
    a += rect(x + sx * 36 - 11, base - 60, 22, 22, 5, url('fkWindow'), stroke('#FFFFFF', 3.4));
    a += path(`M${x + sx * 36} ${base - 60}V${base - 38}M${x + sx * 36 - 11} ${base - 49}H${x + sx * 36 + 11}`, 'none', stroke('#FFFFFF', 2.4));
  }
  // candy canes by the corners
  a += candyCane(x - 64, base + 2, 52, { width: 7 }) + candyCane(x + 64, base + 2, 52, { width: 7, flip: true, stripe: X.green });
  return a;
}

/** Big mixing bowl with batter and a wooden spoon standing on (x, base). */
function mixingBowl(x: number, base: number, w: number): string {
  const hw = w / 2;
  const top = base - w * 0.48;
  const c = '#9FD3F2';
  const ln = '#5B95C6';
  let a = lshadow(x, base, hw * 0.8, 7, 0.24);
  // batter + spoon behind the front rim
  a += ellipse(x, top, hw, 14, '#F7E2C4', stroke(ln, 3.6));
  a += ellipse(x - 6, top + 2, hw * 0.7, 8, '#EFD0A8');
  a += path(`M${x - 20} ${top}Q${x - 6} ${top - 8} ${x + 8} ${top}`, 'none', { ...stroke('#FFFFFF', 3), opacity: 0.7 });
  a += path(`M${x + 14} ${top + 2}L${x + 46} ${top - 74}`, 'none', stroke(X.woodDeep, 10)) + path(`M${x + 14} ${top + 2}L${x + 46} ${top - 74}`, 'none', stroke(X.wood, 5.5));
  // bowl body
  a += path(`M${x - hw} ${top}Q${x - hw + 4} ${base - 4} ${x - hw * 0.45} ${base}H${x + hw * 0.45}Q${x + hw - 4} ${base - 4} ${x + hw} ${top}Q${x} ${top + 22} ${x - hw} ${top}Z`, c, stroke(ln, 4));
  a += path(`M${x - hw + 8} ${top + 22}Q${x} ${top + 40} ${x + hw - 8} ${top + 22}`, 'none', stroke('#FFFFFF', 7));
  for (const dx of [-36, -12, 12, 36]) a += circle(x + dx, top + 30 + Math.abs(dx) * -0.08, 3.6, X.red);
  a += shine(x - hw * 0.62, top + 16, 6, 10, -10, 0.55);
  return a;
}

/** Baking tray with cookies (the count is the difference). */
function cookieTray(count: number): string {
  const [cx, cy, w, h] = TRAY;
  let a = lshadow(cx, cy + h / 2 + 2, w / 2, 7, 0.22);
  a += rect(cx - w / 2, cy - h / 2, w, h, 12, '#DDE3F2', stroke('#8E98C2', 3.6));
  a += rect(cx - w / 2 + 6, cy - h / 2 + 6, w - 12, h - 12, 8, '#EEF1FA', stroke('#B9C0DE', 2));
  COOKIES.slice(0, count).forEach(([x, y, shape, icing]) => {
    a += shape === 'man' ? gingerCookie(x, y, 0.74, { mood: 'joy' }) : cookie(x, y, 22, shape, icing);
  });
  return a;
}

/** Pebble's baking apron (local coords, drawn over the penguin's belly). */
function apron(color: string): string {
  const ln = darken(color, 0.32);
  return (
    path('M-22 -64Q-32 -80 -30 -100M22 -64Q32 -80 30 -100', 'none', stroke(ln, 7)) +
    path('M-22 -64Q-32 -80 -30 -100M22 -64Q32 -80 30 -100', 'none', stroke(color, 3.4)) +
    path('M-24 -68H24Q28 -50 30 -34Q34 -14 26 -6Q0 4 -26 -6Q-34 -14 -30 -34Q-28 -50 -24 -68Z', color, stroke(ln, 3.6)) +
    path('M-21 -61H21', 'none', { ...stroke(lighten(color, 0.5), 3.4), 'stroke-dasharray': '4 5' }) +
    path('M-10 -34C-22 -44 -14 -56 -4 -48L0 -44L4 -48C14 -56 22 -44 10 -34L0 -24Z', lighten(color, 0.55), stroke(ln, 2.6)) +
    path('M-26 -12Q0 -4 26 -12', 'none', { ...stroke(lighten(color, 0.5), 4), 'stroke-dasharray': '2 6' })
  );
}

/** Puffy white chef hat sitting on a head top at (x, y), half-width hw. */
function chefHat(x: number, y: number, hw: number): string {
  const ln = '#B9B3E6';
  return (
    puff(
      [
        [x - hw * 0.7, y - hw * 0.95, hw * 0.62],
        [x, y - hw * 1.25, hw * 0.72],
        [x + hw * 0.7, y - hw * 0.95, hw * 0.62],
        [x, y - hw * 0.7, hw * 0.7],
      ],
      '#FFFFFF',
      ln,
      3.6,
    ) +
    rect(x - hw * 0.92, y - hw * 0.62, hw * 1.84, hw * 0.7, hw * 0.18, '#FFFFFF', stroke(ln, 3.6)) +
    path(`M${x - hw * 0.4} ${y - hw * 0.52}V${y - hw * 0.06}M${x + hw * 0.4} ${y - hw * 0.52}V${y - hw * 0.06}`, 'none', { ...stroke('#E6E0F6', 3) }) +
    ellipse(x - hw * 0.45, y - hw * 1.25, hw * 0.2, hw * 0.12, '#F2EEFF', { transform: `rotate(-30 ${n(x - hw * 0.45)} ${n(y - hw * 1.25)})` })
  );
}

/** Rolling pin lying on a round of dough with a cutter shape pressed in. */
function rollingPin(x: number, y: number): string {
  let a = ellipse(x, y + 6, 70, 16, '#F7DDB8', stroke('#D6A97A', 3));
  a += star(x + 38, y + 6, 9, 'none', { outline: '#D6A97A', width: 2.4 }) + path(`M${x - 46} ${y + 6}q5 -8 10 0q5 8 10 0`, 'none', stroke('#D6A97A', 2.4));
  a += rect(x - 50, y - 16, 100, 22, 11, X.wood, stroke(X.woodDeep, 3.4));
  a += path(`M${x - 40} ${y - 10}H${x + 30}`, 'none', { ...stroke('#FFFFFF', 3), opacity: 0.5 });
  for (const sx of [-1, 1]) a += rect(x + sx * 50 + (sx < 0 ? -24 : 0), y - 10, 24, 10, 5, X.red, stroke(X.redDeep, 2.6));
  return a;
}

/* ------------------------------------------------------------------ the level */

export const level2: Level = {
  id: 'xm-2',
  title: 'Gingerbread Baking Day',
  findCount: 4,
  differences: [
    {
      id: 'chef-hat',
      kind: 'add',
      theme: 'matching',
      hit: { type: 'ellipse', cx: GINGER[0], cy: 258, rx: 66, ry: 52 },
      label: 'Chef hat or no hat?',
      say: 'Ginger put on a puffy chef hat!',
    },
    {
      id: 'apron',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'rect', x: PEBBLE[0] - 52, y: 338, w: 104, h: 114 },
      label: 'Pink apron and mint apron',
      say: "Pebble's apron is pink… and mint green!",
    },
    {
      id: 'cookies',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 466, y: 438, w: 182, h: 98 },
      label: '5 cookies and 6 cookies',
      say: 'Five yummy cookies… and six!',
      count: { a: [0, 1, 2, 3, 4].map(cookieAt), b: [0, 1, 2, 3, 4, 5].map(cookieAt) },
    },
    {
      id: 'oven-cookie',
      kind: 'shape',
      theme: 'shapes',
      hit: { type: 'circle', cx: OVEN_WIN[0], cy: OVEN_WIN[1], r: 56 },
      label: 'Star or heart cookie?',
      say: 'A star cookie is baking… and a heart cookie!',
    },
    // replay extras
    {
      id: 'snowman',
      kind: 'add',
      theme: 'weather',
      hit: { type: 'ellipse', cx: WIN[0] + 62, cy: 120, rx: 52, ry: 66 },
      label: 'Snowman and no snowman',
      say: 'A snowman is waving through the window!',
    },
    {
      id: 'roof',
      kind: 'color',
      theme: 'colors',
      hit: {
        type: 'poly',
        points: [
          [HOUSE[0] - 76 * HOUSE[2], HOUSE[1] - 62 * HOUSE[2]],
          [HOUSE[0], HOUSE[1] - 162 * HOUSE[2]],
          [HOUSE[0] + 76 * HOUSE[2], HOUSE[1] - 62 * HOUSE[2]],
        ],
      },
      label: 'White roof and pink roof',
      say: 'The roof icing is snowy white… and pink!',
    },
  ],
  draw(c) {
    let s = defs(
      xmasDefs(),
      linear('l2Day', [
        [0, '#A9C8F5'],
        [0.6, '#D8E4FB'],
        [1, '#FBEAF3'],
      ]),
      linear('l2Cloth', [
        [0, '#FFD0DA'],
        [1, '#F7B3C3'],
      ]),
      linear('l2Top', [
        [0, '#FFE3EA'],
        [1, '#FFD3DD'],
      ]),
      radial('l2Oven', [
        [0, '#FFE9A8'],
        [0.6, '#FFB878'],
        [1, '#E98A78'],
      ]),
    );
    // walls, floor
    s += room(470, { wallpaper: 'stripes' });
    s += rect(0, 300, 800, 170, 0, '#FFFFFF', { opacity: 0.28 });
    // little tile band at the bottom of the wall
    for (let x = 0; x < 800; x += 40) s += rect(x + 2, 404, 36, 30, 5, x % 80 === 0 ? '#D8F2E4' : '#FFFFFF', { opacity: 0.8, ...stroke('#E7D6CA', 1.6) });
    // lights along the ceiling
    s += stringLights(-10, 18, 270, 22, 12, 7) + stringLights(530, 22, 810, 18, 12, 7);
    // frosty window
    s += frostyWindow(WIN[0], WIN[1], WIN[2], WIN[3], c.on('snowman'));
    s += holly(WIN[0], WIN[1] - WIN[3] / 2 - 22, 1.1);
    // wreath on the left wall
    s += wreath(104, 146, 44, { bow: X.red, berries: 6 });
    s += path('M104 90V102', 'none', stroke(X.woodDeep, 3)) + circle(104, 88, 4, X.gold, stroke(X.goldDeep, 2));
    // shelf on the right wall
    s += shelf(570, 230, 214);
    s += sparkle(760, 110, 10, '#FFFFFF') + sparkle(250, 76, 8, '#FFFFFF');

    // warm glow from the oven
    s += circle(OVEN[0], 450, 160, url('xmWarm'), { opacity: 0.4 });
    s += mitt(212, 214, 0.8, '#FF9DBB');

    // the friends behind the table
    s += ginger(GINGER[0], GINGER[1], { s: GINGER[2], pose: 'hold', mood: 'joy', bowTie: X.green, look: 1 });
    if (c.on('chef-hat')) s += chefHat(GINGER[0], GINGER[1] - 132 * GINGER[2], 42);
    s += elf(ELF[0], ELF[1], { s: ELF[2], pose: 'cheer', mood: 'joy' });
    s += pebble(PEBBLE[0], PEBBLE[1], { s: PEBBLE[2], pose: 'stand', mood: 'happy', hat: X.red, look: -1, holding: apron(c.pick('apron', '#FF9DBB', '#7FD9AE')) });

    // the oven on the left
    s += oven(OVEN[0], OVEN[1], OVEN[2], OVEN[3], c.pick('oven-cookie', 'star', 'heart'));
    s += kettle(OVEN[0] - 30, OVEN[1] - OVEN[3] - 10);
    s += path(`M${OVEN[0] + 34} ${OVEN[1] - OVEN[3] - 10}h36`, 'none', stroke('#6FA3BE', 4));

    // the table with a gingham cloth
    const HEM = 576;
    s += path(`M${TABLE_X} ${TABLE_TOP}H806V${TABLE_FRONT}H${TABLE_X - 10}Z`, url('l2Top'), stroke('#E58C9C', 3.4));
    let top = '';
    for (let x = TABLE_X + 16; x < 800; x += 36) top += `M${x} ${TABLE_TOP + 3}l-6 ${TABLE_FRONT - TABLE_TOP - 6}`;
    for (const y of [TABLE_TOP + 24, TABLE_TOP + 50]) top += `M${TABLE_X - 2} ${y}H804`;
    s += path(top, 'none', { ...stroke('#FFFFFF', 8), opacity: 0.35 });
    let cloth = `M${TABLE_X - 10} ${TABLE_FRONT}H806V${HEM}`;
    for (let x = 806; x > TABLE_X - 10; x -= 40) cloth += `Q${x - 20} ${HEM + 18} ${Math.max(TABLE_X - 10, x - 40)} ${HEM}`;
    cloth += 'Z';
    s += path(cloth, url('l2Cloth'), stroke('#E58C9C', 3.4));
    let check = '';
    for (let x = TABLE_X + 10; x < 800; x += 36) check += `M${x} ${TABLE_FRONT + 3}V${HEM + 4}`;
    for (let y = TABLE_FRONT + 18; y < HEM; y += 26) check += `M${TABLE_X - 8} ${y}H804`;
    s += path(check, 'none', { ...stroke('#FFFFFF', 9), opacity: 0.32 });
    s += path(`M${TABLE_X - 10} ${TABLE_FRONT}H806`, 'none', stroke('#FFFFFF', 5)) + path(`M${TABLE_X - 10} ${TABLE_FRONT + 4}H806`, 'none', { ...stroke('#E58C9C', 2), opacity: 0.6 });
    for (const hx of [300, 480, 660]) s += path(`M${hx} ${HEM - 10}c-12 -10 -8 -22 0 -15c8 -7 12 5 0 15z`, '#FFFFFF', { opacity: 0.8 });

    // things on the table
    s += place(gingerHouse(0, 0, c.pick('roof', '#FFFFFF', '#FF9DC4')), HOUSE[0], HOUSE[1], HOUSE[2]);
    s += mixingBowl(GINGER[0] + 4, 516, 156);
    s += cookieTray(c.on('cookies') ? 6 : 5);
    s += rollingPin(PEBBLE[0] + 4, 500);
    // a little dusting of flour
    for (const [fx, fy, fr] of [
      [470, 520, 4],
      [478, 514, 2.6],
      [664, 518, 3.2],
      [676, 512, 2.4],
      [336, 518, 3],
      [774, 520, 3.4],
    ] as const)
      s += circle(fx, fy, fr, '#FFFFFF', { opacity: 0.85 });
    return s;
  },
  sticker: {
    id: 'st-xm-2',
    name: 'Chef Ginger',
    draw: () =>
      defs(xmasDefs()) +
      circle(100, 104, 86, url('xmWarm'), { opacity: 0.8 }) +
      ginger(100, 190, { s: 1.0, pose: 'cheer', mood: 'joy', bowTie: X.green }) +
      chefHat(100, 190 - 132, 30) +
      sparkle(34, 70, 9) +
      sparkle(168, 92, 8) +
      heart(40, 150, 9, '#FF9DBB'),
  },
};
