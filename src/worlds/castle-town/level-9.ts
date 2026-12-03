/**
 * Level 9 — Café Street at Sunset.
 * Golden hour on the old café street: the sun sinks behind the far-off rooftops, strings of
 * lights twinkle on and Ember flies round lighting the lamps. Flora and Waddles sit at the café
 * tables chatting with Tock, Biscotti brings a tray of warm buns, a bicycle waits by the
 * timber house and the first windows begin to glow.
 * Practises colours, counting (lit windows), shapes, sizes, patterns, feelings and left & right.
 */
import type { Level, Point } from '../../core/types.ts';
import { circle, defs, ellipse, heart, path, rect, sparkle, stroke } from '../../art/kit.ts';
import { biscotti, ember, flora, pigeon, tock, waddles } from './characters.ts';
import {
  T,
  alps,
  bicycle,
  cafeTable,
  cake,
  castleTownDefs,
  cobbleRoad,
  cup,
  farTown,
  flowerPot,
  gableHouse,
  hills,
  moon,
  parasol,
  place,
  shopfront,
  sky,
  softGlow,
  streetLamp,
  stringLights,
  sun,
  sunsetCloud,
  timberHouse,
  timberHouseWindows,
  townWindow,
} from './props.ts';
import type { TimberHouseOpts } from './props.ts';

/* ------------------------------------------------------------------ layout */

const STREET = 412;

/** The café on the left (shopfront) and the timber house on the right. */
const CAFE: [number, number, number] = [118, STREET, 0.92];
const HOUSE: [number, number, number] = [706, STREET, 0.8];
const HOUSE_OPTS: TimberHouseOpts = { floors: 3, windows: 2, wall: T.walls[0], roof: T.roofs[4], shutters: T.shutters[0], closed: 'all', boxes: false, door: T.shutters[2], chimney: true };
/** Upper windows of the timber house (top floor first in timberLayout order: floor 1 then floor 2). */
const HOUSE_WINS = timberHouseWindows(HOUSE[0], HOUSE[1], HOUSE[2], HOUSE_OPTS).slice(0, 4);
/** Which upper windows are open and glowing (the others still have their shutters shut): three, then four. */
const LIT_A = [0, 1, 3];
const LIT_B = [0, 1, 2, 3];

/** Café tables: x, base, scale. */
const TABLE_A: [number, number, number] = [262, 520, 1.1];
const TABLE_B: [number, number, number] = [572, 530, 1.1];

/** The street lamp Ember is lighting. */
const LAMP: [number, number, number] = [436, 566, 1.5];
const LAMP_H = 141;
/** Scene centre of the lamp's lantern. */
const LANTERN: Point = [LAMP[0], LAMP[1] - (LAMP_H + 12) * LAMP[2]];

/** The setting sun and the (first) moon. */
const SUN: [number, number, number] = [404, 314, 40];
const MOON: [number, number, number] = [486, 92, 26];

/** Waddles sits at table B. */
const WADDLES: [number, number, number] = [576, 508, 0.94];

/** The bicycle parked by the timber house. */
const BIKE: [number, number, number] = [712, 478, 0.82];

/** A pigeon strutting on the pavement. */
const PIGEON: [number, number, number] = [352, 574, 1.15];

/** The big cake on Flora's table (local to the scene). */
const CAKE: Point = [300, TABLE_A[1] - 70 * TABLE_A[2]];

/* ------------------------------------------------------------------ local helpers */

/** Little floating hearts for a lovestruck friend. */
const lovelyHearts = (x: number, y: number): string =>
  heart(x - 36, y + 8, 12, '#FF7F9E', stroke('#C2506E', 2.6)) + heart(x - 2, y - 12, 15, '#FF9DB4', stroke('#C2506E', 2.6)) + heart(x + 32, y + 6, 11, '#FF7F9E', stroke('#C2506E', 2.4));

/** Warm flagstone pavement from y = top to the bottom of the picture, stones growing toward the viewer. */
function pavement(top: number): string {
  let s = rect(-10, top, 820, 620 - top, 0, '#E9CFDA');
  const tones = ['#F8E7E6', '#F3DCE5', '#FCEDE2'];
  let y = top;
  let row = 0;
  while (y < 600) {
    const h = 14 + ((y - top) / (600 - top)) * 26;
    const w = h * 2.6;
    let x = -10 - (row % 2 ? w / 2 : 0);
    let i = 0;
    while (x < 810) {
      s += rect(x + 2, y + 2, w - 4, h - 4, Math.min(8, h * 0.3), tones[(row + i) % 3], stroke('#D7B6CA', 1.4));
      x += w;
      i++;
    }
    y += h;
    row++;
  }
  return s + path(`M-10 ${top}H810`, 'none', { ...stroke('#C9A2BE', 3), opacity: 0.6 });
}

/* ------------------------------------------------------------------ level */

const litPts = (idx: number[]): Point[] => idx.map((i) => [HOUSE_WINS[i][0], HOUSE_WINS[i][1]] as Point);

export const level9: Level = {
  id: 'ct-9',
  title: 'Café Street at Sunset',
  findCount: 6,
  bigCount: 9,
  differences: [
    {
      id: 'parasol',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'rect', x: TABLE_A[0] - 98, y: 196, w: 196, h: 76 },
      label: 'Pink or yellow parasol?',
      say: 'A pink parasol… and a yellow parasol!',
    },
    {
      id: 'lamp',
      kind: 'add',
      theme: 'memory',
      hit: { type: 'circle', cx: LANTERN[0], cy: LANTERN[1], r: 70 },
      label: 'Lamp on or lamp off?',
      say: 'The street lamp is glowing… and the lamp is off!',
    },
    {
      id: 'windows',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: HOUSE[0] - 74, y: 194, w: 148, h: 140 },
      label: '3 and 4 glowing windows',
      say: 'Three glowing windows… and four!',
      count: { a: litPts(LIT_A), b: litPts(LIT_B) },
    },
    {
      id: 'waddles',
      kind: 'expression',
      theme: 'emotions',
      hit: { type: 'rect', x: WADDLES[0] - 56, y: 290, w: 102, h: 140 },
      label: 'Happy or heart eyes?',
      say: 'Waddles is happy… and Waddles has heart eyes!',
    },
    {
      id: 'cake',
      kind: 'size',
      theme: 'size',
      hit: { type: 'rect', x: CAKE[0] - 30, y: CAKE[1] - 60, w: 60, h: 64 },
      label: 'Big cake or small cake?',
      say: 'A big cake… and a small cake!',
    },
    {
      id: 'moon',
      kind: 'shape',
      theme: 'shapes',
      hit: { type: 'circle', cx: MOON[0], cy: MOON[1], r: 42 },
      label: 'Crescent or round moon?',
      say: 'A thin crescent moon… and a big round moon!',
    },
    // big-kid set
    {
      id: 'cloth',
      kind: 'pattern',
      theme: 'patterns',
      hit: { type: 'rect', x: TABLE_B[0] - 64, y: TABLE_B[1] - 90, w: 126, h: 58 },
      label: 'Checks or dots on the cloth?',
      say: 'A checked tablecloth… and a spotty one!',
    },
    {
      id: 'pigeon',
      kind: 'direction',
      theme: 'left-right',
      hit: { type: 'rect', x: PIGEON[0] - 44, y: PIGEON[1] - 58, w: 88, h: 62 },
      label: 'Pigeon faces left or right?',
      say: 'The pigeon looks to the right… and to the left!',
    },
    {
      id: 'bike',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'rect', x: BIKE[0] - 66, y: 394, w: 132, h: 72 },
      label: 'Blue or pink bike?',
      say: 'A blue bicycle… and a pink bicycle!',
    },
    // replay extra
    {
      id: 'awning',
      kind: 'pattern',
      theme: 'patterns',
      hit: { type: 'rect', x: 14, y: 296, w: 146, h: 58 },
      label: 'Wide or thin stripes?',
      say: 'Wide stripes on the awning… and thin stripes!',
    },
  ],
  draw(c) {
    let s = defs(castleTownDefs());

    /* the sunset sky, far hills and rooftops */
    s += sky('sunset');
    s += moon(MOON[0], MOON[1], MOON[2], { phase: c.pick('moon', 'crescent', 'full') });
    s += sunsetCloud(150, 70, 0.44) + sunsetCloud(640, 56, 0.36) + sunsetCloud(392, 170, 0.3, 0.85);
    s += sparkle(560, 136, 5, '#FFF6D0') + sparkle(380, 60, 4, '#FFF6D0') + sparkle(250, 120, 4, '#FFF6D0');
    s += alps(318, { mode: 'sunset', seed: 6, height: 110, peaks: [[240, 226, 120], [420, 214, 130], [600, 232, 120]] });
    s += softGlow(SUN[0], SUN[1], 130, '#FFE3A8', 0.6) + sun(SUN[0], SUN[1], SUN[2], 'calm');
    s += hills(340, { mode: 'sunset', seed: 4, color: '#E9B7C9', amp: 16, outline: false });
    s += farTown(362, { mode: 'sunset', seed: 11, height: 56, w: 330 }) + farTown(362, { mode: 'sunset', seed: 12, height: 56, x: 478, w: 330 });

    /* the street */
    s += pavement(STREET);
    s += cobbleRoad(404, STREET + 6, 404, 356, { w0: 250, w1: 40, tone: '#F7E4EA' });
    s += ellipse(400, 470, 320, 80, '#FFE9B8', { opacity: 0.22 });

    /* the café and the houses */
    s += gableHouse(552, STREET, 0.7, { gable: 'bell', wall: T.walls[1], shutters: T.shutters[4], boxes: false, lit: true, door: T.shutters[3] });
    s += timberHouse(HOUSE[0], HOUSE[1], HOUSE[2], HOUSE_OPTS);
    const lit = c.pick('windows', LIT_A, LIT_B);
    for (const i of lit) {
      const [wx, wy] = HOUSE_WINS[i];
      const ww = Math.min(40, (75 + 8 * (i < 2 ? 1 : 2)) * 0.48);
      s += place(townWindow(0, 0, ww, 32, { lit: true, shutters: T.shutters[0] }), wx, wy, HOUSE[2]);
    }
    s += shopfront(CAFE[0], CAFE[1], CAFE[2], { kind: 'cafe', awningA: T.brights[0], stripes: c.pick('awning', 6, 12), lit: true, goods: 5, trim: T.shutters[3], door: T.walls[4], boxes: [T.brights[0], '#FFFFFF', T.brights[1]] });

    /* strings of lights across the street */
    s += stringLights(222, 186, 520, 230, 46, 10, { lit: true, colors: ['#FFF2B0', '#FFD3E2', '#FFE7A8'] });
    s += stringLights(584, 246, 628, 214, 10, 2, { lit: true, colors: ['#FFF2B0', '#FFD3E2'] });

    /* the bicycle by the timber house */
    s += bicycle(BIKE[0], BIKE[1], BIKE[2], { basket: 'flowers', frame: c.pick('bike', T.brights[2], '#FF8FB8'), flowers: [T.brights[0], '#FFFFFF', T.brights[1], T.brights[3]] });

    /* the street lamp and Ember lighting it */
    const lampOn = !c.on('lamp');
    const ly = -LAMP_H - 12;
    const unlitGlass = lampOn ? '' : path(`M-8 ${ly - 14}L-10 ${ly + 10}H10L8 ${ly - 14}Z`, '#9A93D2', stroke('#5E5698', 2.6)) + path(`M0 ${ly - 14}V${ly + 10}`, 'none', stroke('#5E5698', 1.6)) + path(`M-5 ${ly - 8}L-6 ${ly + 4}`, 'none', { ...stroke('#FFFFFF', 2), opacity: 0.5 });
    s += place(streetLamp(0, 0, LAMP_H, { lit: lampOn, basket: [T.brights[0], '#FFFFFF', T.brights[3]] }) + unlitGlass, LAMP[0], LAMP[1], LAMP[2]);
    s += ember(330, 148, { pose: 'fly', s: 0.5, breath: 'sparkles', mood: 'joy' });

    /* table A: Flora sits behind it, the big cake on top */
    const [ax, ab, as] = TABLE_A;
    s += parasol(ax, ab - 70 * as, as, { a: c.pick('parasol', T.brights[0], T.brights[1]), b: '#FFFFFF', pole: 160 });
    s += flora(ax - 14, ab - 30, { s: 0.98, pose: 'wave', carry: 'none', mood: 'joy', hat: '#F5D3A8', look: -0.6, shadow: false });
    s += cafeTable(ax, ab, as, { cloth: '#FFFFFF', clothB: T.brights[2], pattern: 'stripes', cups: 1, cake: false, cupColor: T.brights[3] });
    s += cake(CAKE[0], CAKE[1] + 2, c.pick('cake', 0.92, 0.56), { layers: 2, icing: T.brights[0], stand: true });

    /* table B: Waddles sits behind it */
    const [bx, bb, bs] = TABLE_B;
    const [wx, wy, ws] = WADDLES;
    s += waddles(wx, wy, { s: ws, pose: 'wave', mood: c.pick('waddles', 'joy', 'love'), carry: 'none', shield: false, look: 0.6, shadow: false });
    if (c.on('waddles')) s += lovelyHearts(wx - 6, wy - 196 * ws);
    s += cafeTable(bx, bb, bs, { cloth: '#FFFFFF', clothB: T.brights[0], pattern: c.pick('cloth', 'check', 'dots'), cups: 0, cake: false, vase: T.brights[3] });
    s += cup(bx - 36, bb - 74 * bs, 1, { color: T.brights[2], steam: true }) + cup(bx + 34, bb - 74 * bs, 1, { color: T.brights[1] });

    /* friends on the pavement */
    s += biscotti(98, 588, { s: 0.96, carry: 'tray', buns: 3, mood: 'joy', apronPattern: 'stripes', apronAccent: T.brights[0] });
    s += tock(724, 590, { s: 0.98, pose: 'wave', flip: true, mood: 'joy', vest: T.shutters[3], bowtie: T.brights[0] });
    s += flowerPot(196, 586, 0.62, { kind: 'tulip', flowers: [T.tulips[0], T.tulips[1], T.tulips[3]] });
    s += pigeon(PIGEON[0], PIGEON[1], PIGEON[2], { flip: c.on('pigeon'), color: '#D8CDEE' });

    return s;
  },
  sticker: {
    id: 'st-ct-9',
    name: 'Sunset Cake Café',
    draw: () =>
      defs(castleTownDefs()) +
      circle(100, 100, 82, '#FFE6D6') +
      softGlow(100, 92, 70, '#FFF3C8', 1) +
      parasol(100, 150, 0.72, { a: T.brights[0], b: '#FFFFFF', pole: 90 }) +
      cafeTable(100, 186, 0.9, { cloth: '#FFFFFF', clothB: T.brights[2], pattern: 'check', cups: 2, cake: false, cupColor: T.brights[3] }) +
      cake(100, 126, 1.05, { layers: 2, icing: T.brights[0], stand: true }) +
      sparkle(32, 46, 9, '#FFF3C8') +
      sparkle(172, 40, 7) +
      sparkle(176, 160, 6, '#FFF3C8'),
  },
};
