/**
 * Level 2 — The Busy Bakery.
 * Inside Biscotti's bakery on a busy morning: shelves of loaves, pretzels and croissants under a
 * striped canopy, a warm brick oven, cupcakes in the glass case and a birthday cake with candles
 * on the counter. Ember, Waddles, Flora and Tock wait in a queue while Biscotti waves hello, and
 * through the big arched window you can see the street outside.
 */
import type { Level, Point } from '../../core/types.ts';
import { circle, darken, defs, ellipse, g, lighten, linear, n, path, radial, range, rect, shine, sparkle, stroke, url } from '../../art/kit.ts';
import { biscotti, ember, flora, tock, waddles } from './characters.ts';
import { T, castleTownDefs, clockFace, cloud, farTown, flowerPot, garland, loaf, sun } from './props.ts';

/* ------------------------------------------------------------------ layout */

const WALL_FOOT = 430;
const COUNTER_TOP = 372;
const COUNTER: [number, number] = [288, 656];
/** Arched shop window: left, top of the arch, width, sill y. */
const WIN = { x: 26, top: 58, w: 200, sill: 300 };
const WIN_D = `M${WIN.x} ${WIN.sill}V${WIN.top + WIN.w / 2}A${WIN.w / 2} ${WIN.w / 2} 0 0 1 ${WIN.x + WIN.w} ${WIN.top + WIN.w / 2}V${WIN.sill}Z`;
/** Shelf boards (y of each board top) and the shelf unit's sides. */
const SHELF_X: [number, number] = [282, 640];
const BOARDS = [132, 186, 240];
const CAKE: [number, number] = [442, COUNTER_TOP];
const BISCOTTI: [number, number, number] = [590, 436, 1.04];
const TOCK: [number, number, number] = [80, 590, 0.98];
const FLORA: [number, number, number] = [212, 590, 1.02];
const WADDLES: [number, number, number] = [358, 590, 1.04];
const EMBER: [number, number, number] = [504, 590, 0.92];

const candleXs = (k: number): number[] => range(k).map((i) => CAKE[0] + (i - (k - 1) / 2) * 15);
const candlePts = (k: number): Point[] => candleXs(k).map((x) => [x, CAKE[1] - 104] as Point);

/* ------------------------------------------------------------------ local helpers */

const ringD = (cx: number, cy: number, r: number): string => `M${n(cx - r)} ${n(cy)}a${n(r)} ${n(r)} 0 1 0 ${n(r * 2)} 0a${n(r)} ${n(r)} 0 1 0 ${n(-r * 2)} 0Z`;

/** Back wall: soft striped wallpaper above a panelled wainscot, with a timber beam on top. */
function room(): string {
  let s = rect(0, 0, 800, WALL_FOOT + 4, 0, url('ct2Wall'));
  let stripes = '';
  for (let x = 12; x < 800; x += 36) stripes += `M${x} 22V300`;
  s += path(stripes, 'none', { ...stroke('#FFFFFF', 10), opacity: 0.35 });
  let dots = '';
  for (let x = 30; x < 800; x += 36) for (let y = 48; y < 300; y += 44) dots += ringD(x, y + ((x / 36) % 2 ? 22 : 0), 2.6);
  s += path(dots, '#F6C9D6', { opacity: 0.5 });
  // wainscot
  s += rect(-4, 300, 808, WALL_FOOT - 300, 0, '#E9D8F6', stroke('#B3A0D6', 3));
  s += rect(-4, 296, 808, 10, 4, '#F6EEFF', stroke('#B3A0D6', 2.6));
  let panels = '';
  for (let x = 8; x < 800; x += 64) panels += `M${x + 6} 320H${x + 54}V414H${x + 6}Z`;
  s += path(panels, '#F2E8FC', { ...stroke('#C8B6E6', 2.4) });
  s += rect(-4, WALL_FOOT - 8, 808, 12, 3, '#D8C4F0', stroke('#B3A0D6', 2.6));
  // ceiling beam with brackets
  s += rect(-4, -4, 808, 26, 0, T.timber, stroke(T.timberLine, 3));
  s += path('M0 8H800', 'none', { ...stroke('#FFFFFF', 2.4), opacity: 0.25 });
  return s;
}

/** Checked tile floor in gentle perspective. */
function floor(): string {
  const vx = 400;
  const vy = 150;
  const rows = [WALL_FOOT, 446, 466, 492, 524, 562, 608];
  let s = rect(-4, WALL_FOOT, 808, 600 - WALL_FOOT + 4, 0, '#FFF3EA');
  const xAt = (j: number, y: number): number => vx + (j * 70 * (y - vy)) / (600 - vy);
  let dark = '';
  for (let i = 0; i < rows.length - 1; i++) {
    const y0 = rows[i];
    const y1 = rows[i + 1];
    for (let j = -12; j < 12; j++) {
      if ((i + j) % 2 === 0) continue;
      dark += `M${n(xAt(j, y0))} ${y0}L${n(xAt(j + 1, y0))} ${y0}L${n(xAt(j + 1, y1))} ${y1}L${n(xAt(j, y1))} ${y1}Z`;
    }
  }
  s += path(dark, '#F8D3E0');
  let grout = '';
  for (const y of rows) grout += `M-4 ${y}H804`;
  for (let j = -12; j <= 12; j++) grout += `M${n(xAt(j, WALL_FOOT))} ${WALL_FOOT}L${n(xAt(j, 608))} 608`;
  s += path(grout, 'none', { ...stroke('#D9B4C8', 1.6), opacity: 0.6 });
  s += rect(-4, WALL_FOOT, 808, 18, 0, '#B3A0D6', { opacity: 0.12 });
  return s;
}

/** Simple storybook house front seen through the window (cheap: a handful of shapes). */
function streetHouse(x: number, base: number, w: number, h: number, wall: string, roof: string, gable: 'step' | 'point'): string {
  const wl = darken(wall, 0.3);
  const top = base - h;
  let s = rect(x, top, w, h, 0, wall, stroke(wl, 2.4));
  if (gable === 'point') s += path(`M${x - 4} ${top + 2}L${x + w / 2} ${top - w * 0.55}L${x + w + 4} ${top + 2}Z`, roof, stroke(darken(roof, 0.3), 2.4));
  else {
    const st = w / 6;
    s += path(`M${x} ${top + 1}V${top - st}H${x + st}V${top - st * 2}H${x + st * 2}V${top - st * 3}H${x + w - st * 2}V${top - st * 2}H${x + w - st}V${top - st}H${x + w}V${top + 1}Z`, wall, stroke(wl, 2.4));
  }
  let wins = '';
  for (const [fx, fy] of [
    [0.28, 0.22],
    [0.72, 0.22],
    [0.28, 0.52],
  ])
    wins += `M${n(x + w * fx - 6)} ${n(top + h * fy)}h12v15h-12Z`;
  s += path(wins, '#DDF1FF', stroke(wl, 2));
  s += path(`M${n(x + w * 0.72 - 7)} ${base}V${n(base - 22)}Q${n(x + w * 0.72)} ${n(base - 30)} ${n(x + w * 0.72 + 7)} ${n(base - 22)}V${base}Z`, T.shutters[1], stroke(darken(T.shutters[1], 0.3), 2));
  return s;
}

/** What you see through the window: the street on a sunny or a rainy morning. */
function windowView(rainy: boolean): string {
  const { x, top, w, sill } = WIN;
  let v = rect(x - 6, top - 6, w + 12, sill - top + 12, 0, rainy ? url('ct2Rain') : url('ctSky'));
  if (rainy) v += cloud(86, 112, 0.62, { fill: '#E6E8F6', shade: '#C7CBE6' }) + cloud(186, 140, 0.48, { fill: '#EEF0FA', shade: '#CDD1EA' });
  else v += sun(178, 120, 17, 'happy') + cloud(82, 132, 0.36);
  v += farTown(214, { x, w, seed: 4, height: 34, color: rainy ? '#B3B8DC' : '#D3D7F3' });
  v += streetHouse(44, 262, 64, 58, rainy ? '#E3D3E3' : T.walls[1], T.roofs[0], 'step');
  v += streetHouse(124, 262, 70, 48, rainy ? '#D6E3DE' : T.walls[2], rainy ? '#8F9CCB' : T.roofs[1], 'point');
  v += rect(x - 6, 260, w + 12, 50, 0, rainy ? '#C9C3DF' : T.cobble);
  let st = '';
  for (let i = 0; i < 9; i++) st += `M${x + 4 + i * 24} ${266 + (i % 2) * 8}h16v6h-16Z`;
  v += path(st, 'none', { ...stroke(T.cobbleLine, 1.6), opacity: 0.45 });
  if (rainy) {
    let drops = '';
    for (let i = 0; i < 26; i++) {
      const dx = x + 8 + ((i * 47) % (w - 10));
      const dy = top + 30 + ((i * 71) % (sill - top - 50));
      drops += `M${dx} ${dy}l-5 13`;
    }
    v += path(drops, 'none', { ...stroke('#FFFFFF', 3), opacity: 0.85 });
    v += path('M66 286q10 -5 20 0M150 282q12 -5 24 0M108 294q8 -4 16 0', 'none', { ...stroke('#FFFFFF', 2.4), opacity: 0.8 });
  }
  // the shop's own striped awning, seen from under it
  let aw = '';
  let awB = '';
  const k = 8;
  for (let i = 0; i < k; i++) {
    const x0 = x + (w * i) / k;
    const d = `M${n(x0)} ${top - 4}H${n(x0 + w / k)}V${top + 34}A${n(w / k / 2)} ${n(w / k / 2)} 0 0 1 ${n(x0)} ${top + 34}Z`;
    if (i % 2) awB += d;
    else aw += d;
  }
  v += path(aw, '#FFE28A', stroke('#E2B44F', 2)) + path(awB, '#FFFFFF', stroke('#E2B44F', 2));
  return g(v, { 'clip-path': 'url(#ct2Win)' });
}

/** The arched shop window with its view, frame, sill and things cooling on the sill. */
function shopWindow(rainy: boolean): string {
  const { x, top, w, sill } = WIN;
  let s = windowView(rainy);
  if (!rainy) s += path(`M${x + 30} ${sill - 30}L${x + 110} ${top + 70}M${x + 46} ${sill - 20}L${x + 120} ${top + 96}`, 'none', { ...stroke('#FFFFFF', 5), opacity: 0.35 });
  s += path(WIN_D, 'none', stroke('#B3A0D6', 15)) + path(WIN_D, 'none', stroke('#FFFFFF', 10));
  s += path(`M${x + w / 2} ${top + 4}V${sill}M${x + 4} ${top + w / 2 + 22}H${x + w - 4}`, 'none', stroke('#FFFFFF', 6));
  s += rect(x - 12, sill - 4, w + 24, 13, 5, '#F6EEFF', stroke('#B3A0D6', 2.6));
  return s;
}

/** A pie cooling on the sill (centre x, sill y). */
function pie(x: number, y: number): string {
  let a = ellipse(x, y - 4, 30, 7, '#FFFFFF', stroke('#B9AED8', 2.2));
  a += path(`M${x - 26} ${y - 6}Q${x - 26} ${y - 26} ${x} ${y - 27}Q${x + 26} ${y - 26} ${x + 26} ${y - 6}Z`, T.bread, stroke(T.breadLine, 2.6));
  a += path(`M${x - 14} ${y - 18}L${x - 8} ${y - 12}M${x} ${y - 22}V${y - 14}M${x + 14} ${y - 18}L${x + 8} ${y - 12}`, 'none', stroke(T.breadLine, 2.2));
  a += path(`M${x - 4} ${y - 30}q-4 -8 0 -14M${x + 6} ${y - 30}q-4 -8 0 -14`, 'none', { ...stroke('#FFFFFF', 2.6), opacity: 0.85 });
  return a + shine(x - 12, y - 20, 5, 2.4, -20, 0.6);
}

/** Striped scalloped canopy over the bread shelves (two colours). */
function canopy(a: string, b: string): string {
  const x0 = SHELF_X[0] + 6;
  const x1 = SHELF_X[1] - 6;
  const bx0 = SHELF_X[0] - 22;
  const bx1 = SHELF_X[1] + 22;
  const yT = 34;
  const yB = 78;
  const k = 10;
  let pa = '';
  let pb = '';
  for (let i = 0; i < k; i++) {
    const t0 = i / k;
    const t1 = (i + 1) / k;
    const sx = bx0 + (bx1 - bx0) * t0;
    const sw = (bx1 - bx0) / k;
    const d = `M${n(x0 + (x1 - x0) * t0)} ${yT}L${n(x0 + (x1 - x0) * t1)} ${yT}L${n(sx + sw)} ${yB}A${n(sw / 2)} ${n(sw / 2)} 0 0 1 ${n(sx)} ${yB}Z`;
    if (i % 2) pb += d;
    else pa += d;
  }
  const la = a.toUpperCase() === '#FFFFFF' ? '#B9AED8' : darken(a, 0.3);
  let s = path(pa, a, stroke(la, 2.4)) + path(pb, b, stroke(b.toUpperCase() === '#FFFFFF' ? '#B9AED8' : darken(b, 0.3), 2.4));
  s += path(`M${x0} ${yT}H${x1}L${bx1} ${yB}H${bx0}Z`, 'none', stroke(la, 3.2));
  s += rect(x0 - 10, yT - 8, x1 - x0 + 20, 10, 5, T.woodDeep, stroke(T.woodLine, 2.6));
  s += path(`M${x0 + 10} ${yT + 7}H${x1 - 60}`, 'none', { ...stroke('#FFFFFF', 3), opacity: 0.45 });
  return s;
}

/** A wicker basket of baguettes standing up (on a shelf at y). */
function baguetteBasket(x: number, y: number, color: string = '#EBC08C'): string {
  const bl = darken(color, 0.4);
  let a = loaf(x - 10, y - 40, 0.62, 'baguette', T.bread, -76) + loaf(x + 10, y - 38, 0.62, 'baguette', T.bread, -102) + loaf(x, y - 44, 0.62, 'baguette', T.bread, -90);
  a += path(`M${x - 22} ${y - 24}L${x - 17} ${y}H${x + 17}L${x + 22} ${y - 24}Z`, color, stroke(bl, 2.6));
  a += path(`M${x - 20} ${y - 14}H${x + 20}M${x - 8} ${y - 24}V${y}M${x + 8} ${y - 24}V${y}`, 'none', { ...stroke(bl, 1.6), opacity: 0.5 });
  a += rect(x - 24, y - 27, 48, 6, 3, lighten(color, 0.2), stroke(bl, 2.2));
  return a;
}

/** The bread shelves on the back wall. */
function shelves(): string {
  const [x0, x1] = SHELF_X;
  let s = rect(x0, 80, x1 - x0, 220, 0, '#FCE9D8', stroke(T.woodLine, 2.6));
  s += rect(x0 + 8, 84, 30, 212, 0, '#F3D6BE', { opacity: 0.6 });
  // goods: top shelf loaves, middle shelf baskets + croissants, bottom shelf pretzels and buns
  const top = BOARDS[0];
  [304, 352, 400, 448, 496, 544, 592].forEach((lx, i) => (s += loaf(lx, top - 12, 0.86, i % 2 ? 'long' : 'round', i % 3 === 2 ? T.breadDeep : T.bread)));
  const mid = BOARDS[1];
  s += baguetteBasket(318, mid) + baguetteBasket(460, mid, '#E8B6C8') + baguetteBasket(602, mid);
  for (const cx of [376, 410, 516, 550]) s += loaf(cx, mid - 11, 0.8, 'croissant');
  s += loaf(393, mid - 24, 0.7, 'croissant') + loaf(533, mid - 24, 0.7, 'croissant');
  const bot = BOARDS[2];
  [306, 350, 394, 438, 482, 526, 570, 614].forEach((px, i) => (s += i % 2 ? loaf(px, bot - 12, 0.86, 'pretzel') : loaf(px, bot - 11, 0.74, 'round', '#F7D3A6')));
  // boards and side posts
  for (const by of BOARDS) s += rect(x0 - 4, by, x1 - x0 + 8, 9, 3, T.wood, stroke(T.woodLine, 2.4));
  s += rect(x0 - 8, 78, 12, 224, 4, T.wood, stroke(T.woodLine, 2.6)) + rect(x1 - 4, 78, 12, 224, 4, T.wood, stroke(T.woodLine, 2.6));
  return s;
}

/** A brick bread oven built into the right wall, with a warm fire. */
function oven(): string {
  const x0 = 660;
  const x1 = 806;
  const cx = (x0 + x1) / 2 - 6;
  let s = path(`M${x0 + 18} 0H${x1 - 4}V196H${x0 + 2}Z`, '#F3C9B6', stroke('#C98A78', 3));
  s += path(`M${x0 + 8} 196H${x1}V214H${x0}Z`, '#F7DACB', stroke('#C98A78', 2.6));
  s += path(`M${x0} ${WALL_FOOT}V280C${x0} 238 ${cx - 30} 214 ${cx} 214C${cx + 30} 214 ${x1} 238 ${x1} 280V${WALL_FOOT}Z`, '#F6BFA8', stroke('#C98A78', 3.4));
  let bricks = '';
  for (let row = 0; row < 8; row++) {
    const y = 236 + row * 24;
    for (let i = 0; i < 6; i++) {
      const bx = x0 + 8 + i * 26 + (row % 2 ? 13 : 0);
      if (bx > x1 - 18) continue;
      bricks += `M${bx} ${y}h16`;
    }
  }
  bricks += 'M690 40h18M736 64h18M700 110h18M750 140h16M712 170h18';
  s += path(bricks, 'none', { ...stroke('#D99C88', 2.4), opacity: 0.55 });
  // fire opening
  s += path(`M${cx - 40} 390V350A40 40 0 0 1 ${cx + 40} 350V390Z`, '#7E5A86', stroke('#C98A78', 4));
  s += ellipse(cx, 372, 34, 22, url('ct2Fire'));
  s += path(`M${cx - 22} 388C${cx - 26} 368 ${cx - 12} 362 ${cx - 10} 350C${cx - 2} 362 ${cx + 4} 352 ${cx + 4} 340C${cx + 16} 352 ${cx + 24} 368 ${cx + 20} 388Z`, '#FFB45C', stroke('#F2884A', 2));
  s += path(`M${cx - 10} 388C${cx - 12} 376 ${cx - 4} 372 ${cx} 362C${cx + 6} 372 ${cx + 12} 378 ${cx + 8} 388Z`, '#FFF1A8');
  s += path(`M${cx - 30} 390H${cx + 30}`, 'none', stroke('#A66A3A', 6));
  s += path(`M${cx - 48} 392H${cx + 48}`, 'none', stroke('#C98A78', 7));
  // log store under the oven mouth
  for (const [lx, ly] of [
    [cx - 20, 412],
    [cx + 8, 412],
    [cx - 6, 400],
  ])
    s += rect(lx - 13, ly - 7, 30, 13, 6, T.woodDeep, stroke(T.woodLine, 2.2)) + circle(lx + 15, ly - 0.5, 5.4, '#F2D2A8', stroke(T.woodLine, 2));
  s += path(`M${x0 + 14} 296Q${x0 + 10} 260 ${x0 + 30} 236`, 'none', { ...stroke('#FFFFFF', 4), opacity: 0.4 });
  // a rail of copper pans and a ladle on the hood
  s += rect(x0 + 22, 112, 112, 7, 3.5, T.brass, stroke(T.brassDeep, 2.2));
  for (const [px, r] of [
    [698, 15],
    [752, 19],
  ] as const) {
    s += path(`M${px} 118V${126}`, 'none', stroke(T.brassDeep, 2.4)) + rect(px - 3, 124, 6, 22, 3, '#E8A27A', stroke('#B8704E', 2));
    s += circle(px, 146 + r, r, '#F2B58E', stroke('#B8704E', 2.8)) + circle(px, 146 + r, r * 0.68, '#F7CDAE') + shine(px - r * 0.4, 146 + r * 0.6, r * 0.22, r * 0.12);
  }
  s += path('M726 118V176', 'none', stroke('#8D93B9', 3.4)) + ellipse(726, 182, 9, 7, '#E3E8F5', stroke('#8D93B9', 2.4)) + circle(726, 117, 3, T.brassDeep);
  return s;
}

/** A cupcake standing on (x, base). */
function cupcake(x: number, base: number, icing: string, top: 'cherry' | 'star' = 'cherry'): string {
  const il = darken(icing, 0.3);
  let a = path(`M${x - 11} ${base - 16}L${x - 8} ${base}H${x + 8}L${x + 11} ${base - 16}Z`, '#FFFFFF', stroke('#B9AED8', 2));
  a += path(`M${x - 5} ${base - 15}L${x - 4} ${base - 1}M${x} ${base - 15}V${base - 1}M${x + 5} ${base - 15}L${x + 4} ${base - 1}`, 'none', stroke('#E3D6F3', 1.6));
  a += path(`M${x - 13} ${base - 15}Q${x - 16} ${base - 24} ${x - 7} ${base - 25}Q${x - 6} ${base - 34} ${x + 2} ${base - 32}Q${x + 12} ${base - 32} ${x + 9} ${base - 24}Q${x + 16} ${base - 22} ${x + 13} ${base - 15}Z`, icing, stroke(il, 2));
  a += top === 'cherry' ? circle(x + 1, base - 34, 3.6, '#F2506E', stroke('#B23A54', 1.4)) : sparkle(x + 1, base - 35, 5, T.gold);
  return a;
}

/** Wooden counter with a glass cupcake case, the birthday cake and a bell. */
function counterFront(): string {
  const [x0, x1] = COUNTER;
  let s = rect(x0, COUNTER_TOP + 10, x1 - x0, 462 - COUNTER_TOP - 10, 4, '#CDEFE0', stroke('#5FA488', 3.4));
  let panels = '';
  for (let i = 0; i < 4; i++) {
    const px = x0 + 14 + i * ((x1 - x0 - 28) / 4);
    const pw = (x1 - x0 - 28) / 4 - 12;
    panels += `M${n(px + 4)} ${COUNTER_TOP + 26}H${n(px + pw - 4)}Q${n(px + pw)} ${COUNTER_TOP + 26} ${n(px + pw)} ${COUNTER_TOP + 30}V${COUNTER_TOP + 70}H${n(px)}V${COUNTER_TOP + 30}Q${n(px)} ${COUNTER_TOP + 26} ${n(px + 4)} ${COUNTER_TOP + 26}Z`;
  }
  s += path(panels, '#E3F7EC', stroke('#7FBFA4', 2.4));
  s += rect(x0 - 2, 448, x1 - x0 + 4, 14, 4, '#B4E2CC', stroke('#5FA488', 2.6));
  for (let i = 0; i < 4; i++) {
    const px = x0 + 14 + i * ((x1 - x0 - 28) / 4) + ((x1 - x0 - 28) / 4 - 12) / 2;
    s += path(`M${n(px)} ${COUNTER_TOP + 56}c-9 -7 -6 -15 0 -10c6 -5 9 3 0 10Z`, i % 2 ? '#FFB8D6' : '#FFE28A', stroke(i % 2 ? '#E07FA6' : '#E2B44F', 1.8));
  }
  s += rect(x0 - 8, COUNTER_TOP, x1 - x0 + 16, 14, 5, T.wood, stroke(T.woodLine, 3));
  s += path(`M${x0} ${COUNTER_TOP + 4}H${x1 - 40}`, 'none', { ...stroke('#FFFFFF', 2.6), opacity: 0.5 });
  return s;
}

/** Glass display case of cupcakes on the counter's left end. */
function cupcakeCase(): string {
  const x0 = COUNTER[0] + 8;
  const x1 = x0 + 98;
  const y0 = COUNTER_TOP - 70;
  let s = rect(x0, y0, x1 - x0, 70, 6, '#EAF6FF', stroke('#8FA6D9', 2.8));
  s += rect(x0 + 4, y0 + 34, x1 - x0 - 8, 5, 2, '#FFFFFF', stroke('#B9C7EA', 1.6));
  const ic = ['#FFB8D6', '#C9B4FF', '#FFE28A'];
  [0, 1, 2].forEach((i) => (s += cupcake(x0 + 20 + i * 29, y0 + 34, ic[i], i === 1 ? 'star' : 'cherry')));
  [0, 1, 2].forEach((i) => (s += cupcake(x0 + 20 + i * 29, COUNTER_TOP - 2, ic[(i + 1) % 3], i === 1 ? 'cherry' : 'star')));
  s += path(`M${x0 + 10} ${y0 + 60}L${x0 + 34} ${y0 + 8}M${x0 + 22} ${y0 + 62}L${x0 + 44} ${y0 + 16}`, 'none', { ...stroke('#FFFFFF', 3.4), opacity: 0.7 });
  s += rect(x0 - 3, y0 - 6, x1 - x0 + 6, 8, 4, '#FFFFFF', stroke('#8FA6D9', 2.4));
  return s;
}

/** The birthday cake on its stand, with `k` candles. */
function birthdayCake(k: number): string {
  const [x, base] = CAKE;
  let s = path(`M${x - 13} ${base}H${x + 13}L${x + 8} ${base - 12}H${x - 8}Z`, '#FFFFFF', stroke('#B9AED8', 2.4));
  s += ellipse(x, base - 14, 64, 6, '#FFFFFF', stroke('#B9AED8', 2.6));
  const tier = (w: number, h: number, b: number, sponge: string, icing: string): string => {
    const hw = w / 2;
    const t = b - h;
    let d = `M${x - hw} ${t + 8}V${t + 4}Q${x - hw} ${t - 2} ${x - hw + 6} ${t - 2}H${x + hw - 6}Q${x + hw} ${t - 2} ${x + hw} ${t + 4}V${t + 8}`;
    const drips = 6;
    for (let j = 0; j < drips; j++) d += `Q${n(x + hw - (w / drips) * (j + 0.5))} ${t + 22 - (j % 2) * 9} ${n(x + hw - (w / drips) * (j + 1))} ${t + 8}`;
    return rect(x - hw, t, w, h, 6, sponge, stroke(T.breadLine, 2.6)) + path(d + 'Z', icing, stroke(darken(icing, 0.3), 2.4));
  };
  s += tier(104, 38, base - 18, '#FFF0D6', '#FFB8D6');
  s += tier(72, 30, base - 56, '#FFF6E6', '#FFFFFF');
  let sprA = '';
  let sprB = '';
  for (let i = 0; i < 9; i++) {
    const sx = x - 44 + i * 11;
    const sy = base - 30 + (i % 2) * 6;
    if (i % 2) sprA += `M${sx} ${sy}l4 -3`;
    else sprB += `M${sx} ${sy}l4 2`;
  }
  s += path(sprA, 'none', stroke('#7FC8FF', 2.6)) + path(sprB, 'none', stroke('#FFD25C', 2.6));
  for (const hx of [x - 30, x, x + 30]) s += circle(hx, base - 56, 5, '#FF7A8C', stroke('#C94B60', 1.6));
  s += shine(x - 38, base - 44, 4, 2, -20, 0.6) + shine(x - 26, base - 76, 3, 1.8, -20, 0.6);
  // candles
  const top = base - 86;
  candleXs(k).forEach((cx, i) => {
    const col = [T.brights[2], T.brights[1], T.brights[4], T.brights[3]][i % 4];
    s += circle(cx, top - 32, 11, '#FFF3B0', { opacity: 0.45 });
    s += rect(cx - 4, top - 24, 8, 26, 3, '#FFFFFF', stroke(darken(col, 0.3), 2));
    s += path(`M${cx - 4} ${top - 16}l8 -5M${cx - 4} ${top - 6}l8 -5`, 'none', stroke(col, 2.6));
    s += path(`M${cx} ${top - 26}V${top - 24}`, 'none', stroke('#5E5383', 1.6));
    s += path(`M${cx} ${top - 42}C${cx + 6} ${top - 34} ${cx + 5} ${top - 27} ${cx} ${top - 27}C${cx - 5} ${top - 27} ${cx - 6} ${top - 34} ${cx} ${top - 42}Z`, '#FFC35C', stroke('#F29A4A', 1.6));
  });
  return s;
}

/** A tiny framed picture of the castle on the wall, centred on (x, y). */
function castlePicture(x: number, y: number): string {
  let a = rect(x - 17, y - 22, 34, 44, 4, '#DDF1FF', stroke(T.woodLine, 5)) + rect(x - 17, y - 22, 34, 44, 4, 'none', stroke(T.gold, 2.4));
  a += path(`M${x - 14} ${y + 19}V${y + 8}Q${x} ${y - 2} ${x + 14} ${y + 8}V${y + 19}Z`, '#AEE5A2');
  a += path(`M${x - 8} ${y + 6}V${y - 6}H${x - 4}V${y - 2}H${x + 4}V${y - 6}H${x + 8}V${y + 6}Z`, '#EEE8F8', stroke('#7E70A8', 1.4));
  a += path(`M${x - 10} ${y - 6}L${x - 6} ${y - 14}L${x - 2} ${y - 6}ZM${x + 2} ${y - 6}L${x + 6} ${y - 14}L${x + 10} ${y - 6}Z`, '#F39C8E', stroke('#CF6F6B', 1.2));
  return a + path(`M${x} ${y - 30}L${x - 14} ${y - 22}M${x} ${y - 30}L${x + 14} ${y - 22}`, 'none', stroke('#8E7BB8', 1.6)) + circle(x, y - 31, 2.4, T.gold);
}

/** A sack of flour standing on (x, base). */
function flourSack(x: number, base: number, s: number, tilt = 0): string {
  let a = path('M-26 0C-32 -20 -28 -44 -18 -56L-12 -62H12L18 -56C28 -44 32 -20 26 0Z', '#FFF6EA', stroke('#C9B08F', 3));
  a += path('M-14 -60Q0 -54 14 -60', 'none', stroke('#B98A55', 4)) + path('M-8 -64L-14 -76M8 -64L14 -76M0 -64V-78', 'none', stroke('#E8D6B8', 3.4));
  a += path('M0 -14V-40M0 -22l-8 -6M0 -28l-8 -6M0 -34l-6 -5M0 -22l8 -6M0 -28l8 -6M0 -34l6 -5', 'none', stroke('#E2B44F', 2.4));
  a += path('M-20 -12Q-24 -30 -16 -46', 'none', { ...stroke('#FFFFFF', 4), opacity: 0.7 });
  return ellipse(x, base, 30 * s, 5 * s, '#6E5B9C', { opacity: 0.14 }) + g(a, { transform: `translate(${n(x)} ${n(base)}) rotate(${tilt}) scale(${n(s)})` });
}

/* ------------------------------------------------------------------ level */

export const level2: Level = {
  id: 'ct-2',
  title: 'The Busy Bakery',
  findCount: 3,
  bigCount: 6,
  differences: [
    {
      id: 'canopy',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'rect', x: 252, y: 24, w: 418, h: 84 },
      label: 'Pink or blue stripes?',
      say: 'Pink stripes… and blue stripes!',
    },
    {
      id: 'candles',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 398, y: 236, w: 88, h: 64 },
      label: '3 candles and 4 candles',
      say: 'Three candles… and four candles on the cake!',
      count: { a: candlePts(3), b: candlePts(4) },
    },
    {
      id: 'helmet',
      kind: 'remove',
      theme: 'memory',
      hit: { type: 'rect', x: WADDLES[0] - 54, y: WADDLES[1] - 224, w: 110, h: 106 },
      label: 'Helmet on or helmet off?',
      say: 'Waddles has his helmet on… and off!',
    },
    // big-kid set
    {
      id: 'rain',
      kind: 'add',
      theme: 'weather',
      hit: { type: 'rect', x: 28, y: 60, w: 196, h: 238 },
      label: 'Sunny or rainy outside?',
      say: 'Sunshine outside… and pitter-patter rain!',
    },
    {
      id: 'hat',
      kind: 'size',
      theme: 'size',
      hit: { type: 'rect', x: BISCOTTI[0] - 42, y: BISCOTTI[1] - 200, w: 84, h: 66 },
      label: 'Tall hat or short hat?',
      say: 'Biscotti has a tall chef hat… and a short one!',
    },
    {
      id: 'flora',
      kind: 'direction',
      theme: 'left-right',
      hit: { type: 'rect', x: FLORA[0] - 78, y: 456, w: 156, h: 128 },
      label: 'Flora faces left or right?',
      say: 'Flora looks one way… and the other way!',
    },
  ],
  draw(c) {
    let s = defs(
      castleTownDefs(),
      linear('ct2Wall', [
        [0, '#FFF1E2'],
        [1, '#FFE3DA'],
      ]),
      linear('ct2Rain', [
        [0, '#A9B1D8'],
        [1, '#D9DCF0'],
      ]),
      radial('ct2Fire', [
        [0, '#FFF3B0', 0.95],
        [0.6, '#FFC36B', 0.7],
        [1, '#FF9F7A', 0.2],
      ]),
      `<clipPath id="ct2Win"><path d="${WIN_D}"/></clipPath>`,
    );

    /* the room */
    s += room();
    s += floor();
    s += shopWindow(c.on('rain'));
    s += pie(WIN.x + 52, WIN.sill - 4) + flowerPot(WIN.x + 156, WIN.sill - 3, 0.6, { kind: 'tulip', pot: '#9CC9FF', flowers: [T.tulips[0], T.tulips[1], T.tulips[3]] });
    s += garland(10, 26, 242, 26, 24, [T.flags[0], T.flags[1], T.flags[2], T.flags[3], T.flags[4], T.flags[5]], { size: 18 });
    s += clockFace(256, 118, 18, { hour: 8, minute: 0, rim: T.brass });
    s += path('M256 96V100', 'none', stroke(T.woodLine, 2.6));
    s += castlePicture(256, 196);

    /* bread shelves under the striped canopy, and the oven */
    s += shelves();
    s += canopy(c.pick('canopy', '#FF9DBB', '#8CC4FF'), '#FFFFFF');
    s += oven();

    /* Biscotti behind the counter, waving */
    s += biscotti(BISCOTTI[0], BISCOTTI[1], { s: BISCOTTI[2], pose: 'wave', mood: 'joy', hat: c.pick('hat', 'tall', 'short'), apronPattern: 'dots', apronAccent: T.brights[0], kerchief: T.brights[2], shadow: false });
    s += counterFront();
    s += cupcakeCase();
    s += birthdayCake(c.pick('candles', 3, 4));
    // service bell and a basket of buns on the counter
    s += ellipse(636, COUNTER_TOP + 2, 16, 4, '#E2A23A') + path(`M622 ${COUNTER_TOP}Q622 ${COUNTER_TOP - 20} 636 ${COUNTER_TOP - 20}Q650 ${COUNTER_TOP - 20} 650 ${COUNTER_TOP}Z`, T.gold, stroke(T.goldDeep, 2.4)) + circle(636, COUNTER_TOP - 23, 3, T.gold, stroke(T.goldDeep, 1.6)) + shine(630, COUNTER_TOP - 12, 3, 2);
    s += path(`M508 ${COUNTER_TOP}L512 ${COUNTER_TOP - 18}H556L560 ${COUNTER_TOP}Z`, '#EBC08C', stroke(darken('#EBC08C', 0.4), 2.4)) + loaf(522, COUNTER_TOP - 22, 0.6, 'round') + loaf(544, COUNTER_TOP - 22, 0.6, 'round') + loaf(533, COUNTER_TOP - 30, 0.6, 'croissant');

    /* flour sacks in the corner */
    s += flourSack(712, 596, 1.0, -6) + flourSack(766, 588, 0.86, 8);
    s += loaf(744, 600, 0.9, 'baguette', T.bread, -12);
    s += baguetteBasket(628, 588, '#EBC08C');

    /* the queue of friends */
    s += tock(TOCK[0], TOCK[1], { s: TOCK[2], mood: 'happy', look: 1, carry: 'none', vest: T.shutters[0], bowtie: T.brights[0] });
    const fl = c.on('flora');
    s += flora(FLORA[0], FLORA[1], { s: FLORA[2], mood: 'happy', look: 1, flip: fl, carry: 'basket', flowers: [T.brights[0], T.brights[1], '#FFFFFF', T.brights[3]], dress: '#C9B4FF' });
    s += waddles(WADDLES[0], WADDLES[1], { s: WADDLES[2], mood: 'joy', look: 1, helmet: c.on('helmet') ? false : undefined, plume: T.brights[0], tabard: '#8CC4FF', cape: false });
    s += ember(EMBER[0], EMBER[1], { s: EMBER[2], pose: 'cheer', mood: 'joy', breath: 'hearts', crown: true, look: 1 });

    s += sparkle(470, 220, 7, '#FFF3C8') + sparkle(560, 226, 5, '#FFF3C8') + sparkle(150, 352, 6, '#FFFFFF');
    return s;
  },
  sticker: {
    id: 'st-ct-2',
    name: 'Birthday Cake Biscotti',
    draw: () => {
      const cake =
        path('M-13 0H13L8 -12H-8Z', '#FFFFFF', stroke('#B9AED8', 2.4)) +
        ellipse(0, -14, 50, 5, '#FFFFFF', stroke('#B9AED8', 2.4)) +
        rect(-40, -50, 80, 34, 6, '#FFF0D6', stroke(T.breadLine, 2.6)) +
        path('M-40 -42V-46Q-40 -52 -34 -52H34Q40 -52 40 -46V-42Q34 -26 26 -42Q20 -32 12 -42Q6 -26 -2 -42Q-8 -32 -14 -42Q-22 -26 -28 -42Q-34 -32 -40 -42Z', '#FFB8D6', stroke('#E07FA6', 2.4)) +
        range(3)
          .map((i) => {
            const cx = -14 + i * 14;
            return rect(cx - 4, -74, 8, 22, 3, '#FFFFFF', stroke('#8F98C9', 2)) + path(`M${cx} -92C${cx + 6} -84 ${cx + 5} -77 ${cx} -77C${cx - 5} -77 ${cx - 6} -84 ${cx} -92Z`, '#FFC35C', stroke('#F29A4A', 1.6));
          })
          .join('');
      return (
        defs(castleTownDefs()) +
        circle(100, 104, 84, '#FFF3B0', { opacity: 0.4 }) +
        biscotti(78, 192, { s: 0.9, pose: 'wave', mood: 'joy', apronPattern: 'dots', apronAccent: T.brights[0], kerchief: T.brights[2], shadow: false }) +
        g(cake, { transform: 'translate(150 192) scale(0.78)' }) +
        sparkle(160, 60, 9, '#FFF3C8') +
        sparkle(26, 70, 7, '#FFF3C8') +
        sparkle(182, 130, 6)
      );
    },
  },
};
