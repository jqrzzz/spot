/**
 * Level 11 — The Grand Castle Ball.
 * The grand finale of Castle Town: a starry night at the castle, every window aglow, fireworks
 * bursting over the towers, bunting and string lights swinging from the turrets. Over the moat
 * bridge, the whole cast dances in the courtyard: Waddles twirls Flora, Biscotti brings buns for
 * the grand cake, Tock conducts with a baton and Ember loops overhead trailing sparkles, while
 * crowned swans glide by and ducklings dance in a row.
 * Practises colours, counting (fireworks, swans, balloons), shapes, patterns, size, position and
 * left & right.
 */
import type { Level, Point } from '../../core/types.ts';
import { circle, darken, defs, ellipse, face, heart, lighten, linear, n, path, polar, radial, rect, rng, shine, sparkle, star, stroke, url } from '../../art/kit.ts';
import { biscotti, ducklingLine, ember, flora, swan, tock, waddles } from './characters.ts';
import { T, blossom, bridge, cake, canal, castle, castleTownDefs, castleWall, cup, garland, loaf, nightStars, place, softGlow, streetLamp, stringLights, tshadow } from './props.ts';

/* ------------------------------------------------------------------ layout */

const CASTLE: [number, number, number] = [400, 300, 0.78];
const MOAT_TOP = 300;
const MOAT_BOTTOM = 350;

/** Moon in the top-left corner: centre and radius in each picture. */
const MOON: [number, number] = [56, 60];

/** Ember flying (body centre). */
const EMBER: [number, number, number] = [170, 160, 0.66];

/** Firework bursts over the right towers; the fourth only bursts in the changed picture. */
const FIREWORKS: Array<[number, number, number, string]> = [
  [612, 62, 34, '#FF8FB8'],
  [712, 50, 30, '#FFD66B'],
  [740, 134, 28, '#7FE0B8'],
  [646, 140, 30, '#C9A2FF'],
];

/** Swans gliding in the moat (water line); the third swims in only in the changed picture. */
const SWANS: Array<[number, number]> = [
  [562, 344],
  [632, 340],
  [700, 344],
];
const SWAN_S = 0.54;

/** Party balloons tied to the left lamp post. */
const LAMP_L: [number, number, number] = [52, 520, 170];
const LAMP_R: [number, number, number] = [752, 520, 170];
const TIE: Point = [54, 436];
const BALLOONS: Array<[number, number, string]> = [
  [88, 350, '#FF8FB8'],
  [134, 338, '#FFD66B'],
  [106, 396, '#7FC8FF'],
  [154, 388, '#B79BFF'],
];
const BALLOON_R = 22;

/** The dancers, the cake table and the band. */
const WADDLES: [number, number, number] = [170, 588, 0.8];
const FLORA: [number, number, number] = [276, 584, 0.8];
const TABLE: [number, number] = [405, 520];
const BISCOTTI: [number, number, number] = [530, 588, 0.8];
const TOCK: [number, number, number] = [650, 588, 0.8];

const fireworkPts = (count: number): Point[] => FIREWORKS.slice(0, count).map(([x, y]) => [x, y] as Point);
const swanPts = (count: number): Point[] => SWANS.slice(0, count).map(([x, y]) => [x + 2, y - 16] as Point);
const balloonPts = (count: number): Point[] => BALLOONS.slice(0, count).map(([x, y]) => [x, y] as Point);

/* ------------------------------------------------------------------ local helpers */

/** A full party moon with a happy face (its glow is drawn separately so only the disc changes size). */
function partyMoon(x: number, y: number, r: number): string {
  return (
    circle(x, y, r, url('ctMoon'), stroke('#E8C77A', Math.max(2.4, r * 0.1))) +
    circle(x + r * 0.36, y + r * 0.34, r * 0.13, '#F6E3A6', { opacity: 0.8 }) +
    circle(x - r * 0.42, y + r * 0.42, r * 0.09, '#F6E3A6', { opacity: 0.8 }) +
    shine(x - r * 0.42, y - r * 0.44, r * 0.26, r * 0.14) +
    face({ x, y: y - r * 0.08, s: r / 40, mood: 'joy', blush: '#FFB3A6' })
  );
}

/** A chunky firework burst: a soft halo, thick rays with white cores and glittering tips. */
function burst(x: number, y: number, r: number, color: string): string {
  let rays = '';
  let tips = '';
  for (let i = 0; i < 14; i++) {
    const ang = (360 / 14) * i + 8;
    const [ax, ay] = polar(x, y, r * 0.3, ang);
    const [bx, by] = polar(x, y, r * 0.8, ang);
    const [tx, ty] = polar(x, y, r, ang);
    rays += `M${n(ax)} ${n(ay)}L${n(bx)} ${n(by)}`;
    tips += `M${n(tx)} ${n(ty)}h0.01`;
  }
  return (
    circle(x, y, r * 1.08, color, { opacity: 0.42 }) +
    path(rays, 'none', stroke(color, r * 0.17)) +
    path(rays, 'none', { ...stroke('#FFFFFF', r * 0.06), opacity: 0.85 }) +
    path(tips, 'none', stroke(lighten(color, 0.45), r * 0.17)) +
    circle(x, y, r * 0.2, lighten(color, 0.5)) +
    sparkle(x, y, r * 0.28, '#FFFFFF')
  );
}

/** A round party balloon centred on (x, y) with a curly string down to the tie point. */
function partyBalloon(x: number, y: number, r: number, color: string, tie: Point): string {
  const cl = darken(color, 0.32);
  const by = y + r * 1.12;
  return (
    path(`M${n(x)} ${n(by + 4)}Q${n((x + tie[0]) / 2 + 12)} ${n((by + tie[1]) / 2)} ${n(tie[0])} ${n(tie[1])}`, 'none', stroke('#D9D2F0', 1.8)) +
    path(`M${n(x)} ${n(y - r * 1.12)}C${n(x + r * 1.15)} ${n(y - r * 1.12)} ${n(x + r * 1.1)} ${n(y + r * 0.7)} ${n(x)} ${n(by)}C${n(x - r * 1.1)} ${n(y + r * 0.7)} ${n(x - r * 1.15)} ${n(y - r * 1.12)} ${n(x)} ${n(y - r * 1.12)}Z`, color, stroke(cl, 2.6)) +
    path(`M${n(x - 4)} ${n(by + 5)}L${n(x)} ${n(by - 1)}L${n(x + 4)} ${n(by + 5)}Z`, color, stroke(cl, 1.8)) +
    shine(x - r * 0.38, y - r * 0.42, r * 0.22, r * 0.36, 20, 0.6) +
    circle(x + r * 0.4, y + r * 0.3, r * 0.08, '#FFFFFF', { opacity: 0.7 })
  );
}

/** The banquet table: a round top with a scalloped cloth (dots or stripes) standing on y = top. */
function banquetTable(x: number, top: number, pattern: 'dots' | 'stripes'): string {
  const cloth = '#FFF4FA';
  const cl = '#C9A9D9';
  const acc = '#F59DBE';
  const hem = 588;
  let d = `M${x - 86} ${top}L${x - 92} ${hem - 6}`;
  for (let i = 0; i < 8; i++) d += `Q${n(x - 92 + 23 * (i + 0.5))} ${hem + 6} ${n(x - 92 + 23 * (i + 1))} ${hem - 6}`;
  d += `L${x + 86} ${top}Z`;
  let s = tshadow(x, hem, 104, 8, 0.25);
  s += path(d, cloth, stroke(cl, 3));
  if (pattern === 'dots') {
    let dots = '';
    for (let row = 0; row < 3; row++)
      for (let i = 0; i < 7; i++) {
        const dx = x - 72 + i * 24 + (row % 2 ? 12 : 0);
        if (dx > x + 80) continue;
        dots += `M${n(dx)} ${top + 18 + row * 20}h0.01`;
      }
    s += path(dots, 'none', stroke(acc, 11));
  } else {
    let st = '';
    for (let i = 0; i < 8; i++) st += `M${n(x - 82 + i * 23.4)} ${top + 6}L${n(x - 86 + i * 24.4)} ${hem - 8}`;
    s += path(st, 'none', { ...stroke(acc, 9), 'stroke-linecap': 'butt' });
  }
  s += path(d, 'none', stroke(cl, 3));
  s += ellipse(x, top, 90, 12, cloth, stroke(cl, 3)) + ellipse(x, top + 2, 76, 7, '#FFFFFF', { opacity: 0.6 });
  s += path(`M${x - 78} ${top + 12}Q${x - 82} ${top + 40} ${x - 80} ${top + 60}`, 'none', { ...stroke('#FFFFFF', 4), opacity: 0.5 });
  return s;
}

/** A conductor's baton held from (x, y) (wing tip) pointing up and to the right. */
const baton = (x: number, y: number): string => path(`M${x - 4} ${y + 6}L${x + 22} ${y - 26}`, 'none', stroke('#6E64A6', 4.4)) + path(`M${x - 4} ${y + 6}L${x + 22} ${y - 26}`, 'none', stroke('#FFFFFF', 2)) + circle(x + 23, y - 27, 3.2, T.gold, stroke(T.goldDeep, 1.4));

/** A floating music note (single or beamed pair). */
function note(x: number, y: number, s: number, color: string, pair = false): string {
  const cl = darken(color, 0.3);
  let a = ellipse(0, 0, 6, 4.6, color, { ...stroke(cl, 2), transform: 'rotate(-20)' }) + path('M5 -2V-24', 'none', stroke(cl, 2.6));
  if (pair) a += ellipse(16, -4, 6, 4.6, color, { ...stroke(cl, 2), transform: 'rotate(-20 16 -4)' }) + path('M21 -6V-28M5 -24L21 -28', 'none', stroke(cl, 2.6)) + path('M5 -24L21 -28', 'none', stroke(cl, 4));
  else a += path('M5 -24Q12 -20 12 -12', 'none', stroke(cl, 2.4));
  return place(a, x, y, s);
}

/** A lily pad with a floating candle-lantern for the moat. */
function lilyLantern(x: number, y: number, color: string): string {
  return (
    softGlow(x, y - 12, 26, '#FFF0B0', 1) +
    ellipse(x, y, 20, 6, '#7FC6A2', stroke('#3F8E68', 2.2)) +
    path(`M${x} ${y}L${x + 14} ${y - 4}`, 'none', stroke('#3F8E68', 1.8)) +
    blossom(x - 8, y - 4, 4.2, color) +
    rect(x + 1, y - 18, 10, 14, 3, url('ctLit'), stroke('#C79A5A', 1.8)) +
    path(`M${x + 6} ${y - 18}V${y - 22}`, 'none', stroke('#C79A5A', 1.6))
  );
}

/** The castle courtyard: lilac flagstones in gentle perspective and a round dance floor with a ring of lights. */
function courtyard(top: number): string {
  let s = rect(-10, top, 820, 620 - top, 0, url('ct11Yard'));
  let d = '';
  let y = top + 10;
  let k = 0;
  while (y < 610) {
    d += `M-10 ${n(y)}H810`;
    k++;
    y += 12 + k * 4;
  }
  for (let i = -10; i <= 10; i++) d += `M${n(400 + i * 34)} ${top}L${n(400 + i * 92)} 610`;
  s += path(d, 'none', { ...stroke('#6F66B4', 1.6), opacity: 0.35 });
  s += path(`M-10 ${top}H810`, 'none', stroke('#B7B1E2', 4));
  // dance floor
  s += ellipse(400, 552, 372, 76, url('ct11Floor'), stroke('#8F86D4', 3));
  s += ellipse(400, 552, 340, 62, 'none', { ...stroke('#FFFFFF', 2.4), 'stroke-dasharray': '2 14', opacity: 0.7 });
  let ring = '';
  for (let i = 0; i < 30; i++) {
    const a = (i / 30) * Math.PI * 2;
    const rx = 356 * Math.cos(a);
    const ry = 69 * Math.sin(a);
    if (ry > 40) continue;
    ring += `M${n(400 + rx)} ${n(552 + ry)}h0.01`;
  }
  s += path(ring, 'none', stroke('#FFE38A', 7)) + path(ring, 'none', stroke('#FFFFFF', 2.6));
  return s;
}

/** Little confetti squiggles drifting over the courtyard. */
function confetti(seed: number, count: number, box: { x: number; y: number; w: number; h: number }): string {
  const r = rng(seed);
  const cols = ['#FF8FB8', '#FFD66B', '#7FC8FF', '#7FE0B8', '#B79BFF'];
  const ds = cols.map(() => '');
  for (let i = 0; i < count; i++) {
    const x = box.x + r() * box.w;
    const y = box.y + r() * box.h;
    const t = r();
    ds[i % cols.length] += t < 0.5 ? `M${n(x - 4)} ${n(y)}q2 -4 4 0t4 0` : `M${n(x)} ${n(y)}l${n(3 + r() * 3)} ${n(-2 - r() * 3)}`;
  }
  return ds.map((d, i) => path(d, 'none', stroke(cols[i], 3))).join('');
}

/* ------------------------------------------------------------------ level */

export const level11: Level = {
  id: 'ct-11',
  title: 'The Grand Castle Ball',
  findCount: 6,
  bigCount: 11,
  differences: [
    {
      id: 'cake',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'rect', x: 348, y: 388, w: 114, h: 126 },
      label: 'Pink cake or blue cake?',
      say: 'The grand cake is pink… and blue!',
    },
    {
      id: 'gate',
      kind: 'shape',
      theme: 'shapes',
      hit: { type: 'rect', x: 362, y: 230, w: 76, h: 76 },
      label: 'Gate open or closed?',
      say: 'The castle gate is wide open… and shut tight!',
    },
    {
      id: 'swans',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 524, y: 280, w: 212, h: 74 },
      label: '2 swans and 3 swans',
      say: 'Two swans in the moat… and three swans!',
      count: { a: swanPts(2), b: swanPts(3) },
    },
    {
      id: 'fireworks',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 570, y: 14, w: 210, h: 164 },
      label: '3 fireworks and 4 fireworks',
      say: 'Three fireworks… and four fireworks! Pop!',
      count: { a: fireworkPts(3), b: fireworkPts(4) },
    },
    {
      id: 'tunic',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'rect', x: 136, y: 506, w: 70, h: 78 },
      label: 'Purple tunic or green tunic?',
      say: "Waddles' party tunic is purple… and green!",
    },
    {
      id: 'ember',
      kind: 'direction',
      theme: 'left-right',
      hit: { type: 'rect', x: 106, y: 88, w: 130, h: 114 },
      label: 'Ember flies left or right?',
      say: 'Ember zooms this way… and that way!',
    },
    // big-kid extras
    {
      id: 'roof',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'rect', x: 250, y: 86, w: 82, h: 82 },
      label: 'Pink roof or green roof?',
      say: 'The tower roof is pink… and green!',
    },
    {
      id: 'cloth',
      kind: 'pattern',
      theme: 'patterns',
      hit: { type: 'rect', x: 316, y: 530, w: 178, h: 56 },
      label: 'Dotty or stripy tablecloth?',
      say: 'The tablecloth has dots… and stripes!',
    },
    {
      id: 'balloons',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 44, y: 306, w: 142, h: 134 },
      label: '3 balloons and 4 balloons',
      say: 'Three party balloons… and four!',
      count: { a: balloonPts(3), b: balloonPts(4) },
    },
    {
      id: 'goggles',
      kind: 'position',
      theme: 'position',
      hit: { type: 'rect', x: 606, y: 470, w: 88, h: 70 },
      label: 'Goggles up or down?',
      say: "Tock's goggles are up on his head… and down over his eyes!",
    },
    {
      id: 'moon',
      kind: 'size',
      theme: 'size',
      hit: { type: 'circle', cx: MOON[0], cy: MOON[1], r: 40 },
      label: 'Big moon or small moon?',
      say: 'A big round moon… and a little moon!',
    },
  ],
  draw(c) {
    let s = defs(
      castleTownDefs(),
      linear('ct11Yard', [
        [0, '#9C95D6'],
        [1, '#837BC4'],
      ]),
      radial('ct11Floor', [
        [0, '#F1E9FF'],
        [0.7, '#D8CEF6'],
        [1, '#C3B8EE'],
      ]),
      radial('ct11Warm', [
        [0, '#FFF1C2', 0.75],
        [0.5, '#FFE3B0', 0.3],
        [1, '#FFE3B0', 0],
      ]),
    );

    /* ---------------- the starry night sky */
    s += rect(-2, -2, 804, 604, 0, url('ctNight'));
    s += nightStars(21, 34, { x: 10, y: 8, w: 780, h: 230 });
    s += circle(MOON[0], MOON[1], 62, url('ctGlow'), { opacity: 0.55 });
    s += partyMoon(MOON[0], MOON[1], c.pick('moon', 26, 17));
    s += burst(214, 46, 22, '#7FC8FF') + burst(470, 26, 16, '#FFA57A');
    FIREWORKS.slice(0, c.pick('fireworks', 3, 4)).forEach(([x, y, r, col], i) => {
      if (i < 2) s += path(`M${x - 4} ${y + r + 8}Q${x - 14} ${y + r + 40} ${x - 8} ${y + r + 70}`, 'none', { ...stroke(lighten(col, 0.3), 2.6), 'stroke-dasharray': '2 7', opacity: 0.8 });
      s += burst(x, y, r, col);
    });

    /* ---------------- the castle, its walls and the moat */
    s += castleWall(-10, 262, MOAT_TOP, 64, { lit: true, flags: [T.flags[0], T.flags[2], T.flags[1]], slits: 2 });
    s += castleWall(538, 810, MOAT_TOP, 64, { lit: true, flags: [T.flags[3], T.flags[4], T.flags[5]], slits: 2 });
    s += circle(CASTLE[0], 190, 200, url('ct11Warm'), { opacity: 0.55 });
    s += castle(CASTLE[0], CASTLE[1], CASTLE[2], {
      lit: true,
      gate: c.pick('gate', 'open', 'closed'),
      banner: T.brights[3],
      bannerEmblem: 'heart',
      roofs: [T.roofs[0], c.pick('roof', T.roofs[5], T.roofs[3]), T.roofs[5], T.roofs[2], T.roofs[2]],
      flags: [T.flags[2], T.flags[0], T.flags[1], T.flags[4], T.flags[3]],
      flagShape: 'swallowtail',
      ivy: true,
    });
    if (!c.on('gate')) s += softGlow(CASTLE[0], 276, 30, '#FFE9A3', 0.9);
    // bunting across the curtain wall and string lights from the turrets
    s += garland(300, 214, 500, 214, 12, [T.flags[0], T.flags[2], T.flags[1], T.flags[4], T.flags[3], T.flags[5], T.flags[0], T.flags[2]], { size: 15 });
    s += stringLights(60, 318, 282, 198, 24, 9, { lit: true, colors: ['#FFF2B0', '#FFC2D6', '#C9F0FF'], r: 5 });
    s += stringLights(518, 198, 740, 318, 24, 9, { lit: true, colors: ['#FFF2B0', '#C9F0FF', '#FFC2D6'], r: 5 });

    s += canal(MOAT_TOP, MOAT_BOTTOM, { mode: 'night', wallH: 8, near: true, seed: 4 });
    s += lilyLantern(110, 336, T.brights[0]) + lilyLantern(196, 326, T.brights[1]) + lilyLantern(266, 342, T.brights[3]);
    SWANS.slice(0, c.pick('swans', 2, 3)).forEach(([x, y], i) => (s += swan(x, y, SWAN_S, { crown: i === 0, bow: i === 1 ? T.brights[0] : i === 2 ? T.brights[2] : false, flip: true })));
    s += bridge(CASTLE[0], MOAT_BOTTOM, 0.48, { mode: 'night', lit: true, lamps: 2, flowers: [T.brights[0], T.brights[1]] });

    /* ---------------- the courtyard */
    s += courtyard(MOAT_BOTTOM + 6);
    s += circle(LAMP_L[0], 430, 90, url('ct11Warm'), { opacity: 0.7 }) + circle(LAMP_R[0], 430, 90, url('ct11Warm'), { opacity: 0.7 });
    s += streetLamp(LAMP_L[0], LAMP_L[1], LAMP_L[2], { lit: true, banner: T.brights[0] });
    s += streetLamp(LAMP_R[0], LAMP_R[1], LAMP_R[2], { lit: true, banner: T.brights[3], flip: true });

    // party balloons tied to the left lamp post
    BALLOONS.slice(0, c.pick('balloons', 3, 4)).forEach(([x, y, col]) => (s += partyBalloon(x, y, BALLOON_R, col, TIE)));
    s += circle(TIE[0], TIE[1], 3.4, T.gold, stroke(T.goldDeep, 1.4));

    // ducklings dancing in a row at the back
    s += ducklingLine(690, 428, 3, { s: 0.6, gap: 40, colors: ['#FFE58A', '#FFD9A8', '#FFE58A'], mood: 'joy' });
    s += note(704, 400, 0.9, '#FFC2D6', true) + note(596, 420, 0.8, '#C9F0FF');

    // the grand cake on the banquet table
    s += circle(TABLE[0], 470, 110, url('ct11Warm'), { opacity: 0.6 });
    s += banquetTable(TABLE[0], TABLE[1], c.pick('cloth', 'dots', 'stripes'));
    const blue = c.on('cake');
    s += cake(TABLE[0], TABLE[1] - 4, 1.7, { layers: 3, stand: true, candles: 3, icing: blue ? '#7FC8FF' : '#FF8FB8', sponge: blue ? '#E3F2FF' : '#FFE6EE' });
    s += cup(TABLE[0] - 64, TABLE[1] + 2, 0.9, { color: T.brights[1], steam: true }) + cup(TABLE[0] + 64, TABLE[1] + 2, 0.9, { color: T.brights[4], steam: true });
    s += loaf(TABLE[0] - 46, TABLE[1] - 4, 0.5, 'croissant') + loaf(TABLE[0] + 48, TABLE[1] - 4, 0.5, 'pretzel');

    // Waddles twirls Flora
    const [wx, wy, ws] = WADDLES;
    s += waddles(wx, wy, { s: ws, pose: 'wave', mood: 'joy', shield: false, cape: '#FF7F9E', emblem: 'heart', emblemColor: '#FFFFFF', tabard: c.pick('tunic', '#C9B4FF', '#8FE0B6'), look: 0.6 });
    const [fx, fy, fs] = FLORA;
    s += flora(fx, fy, { s: fs, pose: 'wave', carry: 'none', mood: 'love', flip: true, dress: '#FFB8D6', dressDots: '#FFFFFF', flower: T.brights[1], look: -0.6 });
    s += heart(226, 474, 7, '#FF8FB8', stroke(darken('#FF8FB8', 0.3), 1.6)) + heart(244, 458, 5, '#FFC2D6', stroke(darken('#FFC2D6', 0.3), 1.4)) + sparkle(212, 456, 6, '#FFF3C8');

    // Biscotti brings buns, Tock conducts
    s += biscotti(BISCOTTI[0], BISCOTTI[1], { s: BISCOTTI[2], carry: 'tray', buns: 3, mood: 'joy', kerchief: T.brights[3], apronPattern: 'dots' });
    const [tx, ty, ts] = TOCK;
    s += tock(tx, ty, { s: ts, pose: 'wave', mood: 'joy', goggles: c.pick('goggles', 'up', 'down'), bowtie: T.brights[0], vest: '#7FB8F0' });
    s += baton(tx + 74 * ts, ty - 104 * ts);
    s += note(748, 470, 0.9, T.gold) + note(726, 520, 0.7, '#FFC2D6', true);

    // Ember loops overhead trailing sparkles
    s += ember(EMBER[0], EMBER[1], { s: EMBER[2], pose: 'fly', mood: 'joy', crown: true, breath: 'sparkles', flip: c.on('ember') });

    s += confetti(5, 30, { x: 30, y: 440, w: 740, h: 40 });
    s += sparkle(330, 470, 6, '#FFF3C8') + sparkle(480, 440, 7, '#FFF3C8') + sparkle(590, 480, 5, '#FFF3C8') + star(560, 196, 6, '#FFF3C8');
    return s;
  },
  sticker: {
    id: 'st-ct-11',
    name: 'Waltzing Waddles',
    draw: () =>
      defs(castleTownDefs()) +
      circle(100, 104, 90, '#4C55A8', { opacity: 0.92 }) +
      burst(46, 50, 22, '#FF8FB8') +
      burst(158, 40, 18, '#FFD66B') +
      waddles(66, 190, { s: 0.62, pose: 'wave', mood: 'joy', shield: false, cape: '#FF7F9E', emblem: 'heart', emblemColor: '#FFFFFF', tabard: '#C9B4FF', shadow: false }) +
      flora(144, 188, { s: 0.62, pose: 'wave', carry: 'none', mood: 'love', flip: true, dress: '#FFB8D6', flower: T.brights[1], shadow: false }) +
      heart(104, 98, 8, '#FF8FB8', stroke(darken('#FF8FB8', 0.3), 1.8)) +
      sparkle(100, 72, 7, '#FFF3C8') +
      sparkle(176, 120, 6, '#FFFFFF'),
  },
};

