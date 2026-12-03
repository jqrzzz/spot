/**
 * Level 8 — Icebreaker Ship Day.
 * Hooray, the supply ship is here! A bright coral icebreaker pushes through the pack ice on a
 * sunny day, chunks of ice tumbling at its bow and signal pennants strung from bow to stern.
 * On the shore the whole gang waves under a string of bunting: Squish, Flip, Puddle and
 * Professor Pemberton. Kayaks and crates wait on the snow, a windsock shows the breeze, and two
 * curious whales come up to watch.
 * Practises colours, counting (funnels, crates), left & right, patterns and nature.
 */
import type { Level, Point } from '../../core/types.ts';
import { defs, ellipse, g, path, range, rect, sparkle, stroke } from '../../art/kit.ts';
import { breeze, emperor, flip, pemberton, puddle, skua, squish } from './characters.ts';
import {
  PN,
  bay,
  bunting,
  cratePoints,
  crates,
  drums,
  fishBucket,
  sledge,
  farBergs,
  iceFloe,
  iceShelf,
  icebreaker,
  kayak,
  place,
  polarDefs,
  polarSheet,
  polarSky,
  pshadow,
  ripples,
  snowDrift,
  snowGround,
  streakCloud,
  sun,
  wavyEdge,
  windsock,
} from './props.ts';

/* ------------------------------------------------------------------ layout */

/** Sea horizon, the lower edge of the pack ice and the shore line. */
const HZ = 172;
const PACK = 262;
const SHORE = 424;

/** The icebreaker: x, waterline, scale. Bow to the right. */
const SHIP: [number, number, number] = [438, 322, 0.92];
const [SX, SW, SS] = SHIP;
/** Ship-local → scene. */
const sp = (lx: number, ly: number): Point => [SX + lx * SS, SW + ly * SS];

/** Breeze surfacing on the left, and her mum surfacing on the right to watch the ship. */
const BREEZE: [number, number, number] = [104, 384, 0.72];
const MUM: [number, number, number] = [742, 322, 0.5];

/** Kayaks pulled up on the snow (x, waterline-anchor y, scale). */
const KAYAK_A: [number, number, number] = [104, 456, 0.74];
const KAYAK_B: [number, number, number] = [150, 486, 0.7];

/** The crate stack on the right. */
const CRATES: [number, number, number] = [640, 560, 0.66];
/** The windsock on the far right. */
const SOCK: [number, number, number] = [712, 462, 0.8];

/** Bunting posts and the string between them. */
const POST_L: [number, number] = [232, 446];
const POST_R: [number, number] = [604, 446];
const POST_H = 108;
const BUNT_SAG = 16;
const BUNT_COLORS = [PN.brights[0], PN.lemon, PN.blue, PN.brights[0], PN.lemon, PN.blue, PN.brights[0], PN.lemon, PN.blue];
/** The two flags that swap colours in the changed picture (indices into BUNT_COLORS). */
const SWAP: [number, number] = [1, 2];
const BUNT_SIZE = 34;

/** The cast on the shore (ground points). */
const SQUISH: [number, number, number] = [92, 586, 0.62];
const FLIP: [number, number, number] = [268, 590, 1.0];
const PUD: [number, number, number] = [386, 586, 0.86];
const PEM: [number, number, number] = [510, 596, 0.8];

/* ------------------------------------------------------------------ local helpers */

/** The band of pack ice between the horizon and PACK, with cracks and a broken lead behind the ship. */
function packIce(): string {
  const edge = wavyEdge(810, -10, PACK, 10, 7, 10);
  let s = path(`M-10 ${HZ + 14}H810${edge.replace(/^M/, 'L')}Z`, '#F4FCFE');
  // a soft turquoise shadow under the lip of the ice, then the lip itself
  s += path(edge, 'none', { ...stroke('#D2F3F7', 10), transform: 'translate(0 -6)' });
  s += path(edge, 'none', stroke('#7FCBDC', 4));
  s += path(`M-10 ${HZ + 14}H810`, 'none', { ...stroke('#D2F3F7', 6), opacity: 0.9 });
  // shading bands and cracks in the ice sheet
  s += path('M20 214q60 -8 120 2M300 206q50 -6 110 0M560 220q70 -6 140 2M640 200q40 -4 90 0M120 240q40 -6 90 0', 'none', { ...stroke('#D2F3F7', 5), opacity: 0.9 });
  s += path('M380 232l16 6l10 -6l16 8M520 236l14 -8l12 4l14 -6M700 238l12 6l14 -4', 'none', { ...stroke('#A6E2EC', 2.4), opacity: 0.9 });
  // the lead of open water the ship cut through the ice, full of broken floes
  s += path(`M-10 ${PACK - 40}C90 ${PACK - 44} 200 ${PACK - 30} 300 ${PACK - 4}L300 ${PACK + 14}H-10Z`, '#8EDCE6');
  s += path(`M-10 ${PACK - 40}C90 ${PACK - 44} 200 ${PACK - 30} 300 ${PACK - 4}`, 'none', stroke('#7FCBDC', 3.4));
  for (const [x, y, w, t] of [
    [30, PACK - 20, 34, -6],
    [92, PACK - 26, 24, 8],
    [150, PACK - 14, 30, -4],
    [214, PACK - 8, 22, 10],
    [262, PACK + 2, 18, -8],
  ] as const)
    s += chunk(x, y, w, t);
  return s;
}

/** A broken chunk of ice floating at (x, y) (waterline), w wide. */
function chunk(x: number, y: number, w: number, tilt = 0): string {
  const h = w * 0.5;
  const top = `M${-w / 2} 0L${-w * 0.38} ${-h * 0.8}L${w * 0.1} ${-h}L${w * 0.44} ${-h * 0.6}L${w / 2} 0Z`;
  let a = ellipse(0, 3, w * 0.62, 5, '#FFFFFF', { opacity: 0.5 });
  a += path(top, '#FFFFFF', stroke(PN.iceLine, 2.6));
  a += path(`M${w * 0.1} ${-h}L${w * 0.44} ${-h * 0.6}L${w / 2} 0H${w * 0.12}Z`, PN.iceShade, { opacity: 0.85 });
  a += path(top, 'none', stroke(PN.iceLine, 2.6));
  return place(a, x, y, 1, false, tilt);
}

/** Wooden bunting post planted in a little snow mound. */
function post(x: number, base: number, h: number): string {
  return snowDrift(x, base + 2, 44, 14, { sparkle: false }) + rect(x - 5, base - h, 10, h + 2, 4, PN.wood, stroke(PN.woodLine, 3)) + ellipse(x, base - h - 2, 8, 6, PN.lemon, stroke(PN.lemonDeep, 2.4));
}

/* ------------------------------------------------------------------ level */

const buntPt = (i: number): Point => {
  const t = (i + 0.5) / BUNT_COLORS.length;
  const [x0, y0] = [POST_L[0], POST_L[1] - POST_H + 4];
  const [x1, y1] = [POST_R[0], POST_R[1] - POST_H + 4];
  const cx = (x0 + x1) / 2;
  const cy = (y0 + y1) / 2 + BUNT_SAG * 2;
  const u = 1 - t;
  return [u * u * x0 + 2 * u * t * cx + t * t * x1, u * u * y0 + 2 * u * t * cy + t * t * y1];
};

const FUNNEL_PTS = (count: 1 | 2): Point[] => (count === 2 ? [-118, -84] : [-96]).map((fx) => sp(fx, -146));

export const level8: Level = {
  id: 'pp-8',
  title: 'Icebreaker Ship Day',
  findCount: 5,
  bigCount: 9,
  differences: [
    {
      id: 'kayak',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'rect', x: 30, y: 416, w: 168, h: 84 },
      label: 'Pink or yellow kayak?',
      say: 'A pink kayak… and a yellow kayak!',
    },
    {
      id: 'spout',
      kind: 'add',
      theme: 'nature',
      hit: { type: 'rect', x: 94, y: 262, w: 96, h: 92 },
      label: 'Spout or no spout?',
      say: 'Breeze blows a big whoosh of a spout!',
    },
    {
      id: 'crates',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 544, y: 484, w: 150, h: 84 },
      label: '3 crates and 4 crates',
      say: 'Three supply crates… and four!',
      count: { a: cratePoints(CRATES[0], CRATES[1], CRATES[2], 3), b: cratePoints(CRATES[0], CRATES[1], CRATES[2], 4) },
    },
    {
      id: 'funnels',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 290, y: 96, w: 104, h: 160 },
      label: '1 funnel and 2 funnels',
      say: 'One funnel… and two funnels!',
      count: { a: FUNNEL_PTS(1), b: FUNNEL_PTS(2) },
    },
    {
      id: 'goggles',
      kind: 'position',
      theme: 'position',
      hit: { type: 'rect', x: 222, y: 424, w: 92, h: 84 },
      label: 'Goggles up or down?',
      say: "Flip's goggles are up… and now they are down!",
    },
    // big-kid set
    {
      id: 'cap',
      kind: 'add',
      theme: 'matching',
      hit: { type: 'rect', x: 476, y: 404, w: 82, h: 60 },
      label: 'Cap or no cap?',
      say: 'Professor Pemberton put on his tweed cap!',
    },
    {
      id: 'lifeboat',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'rect', x: 424, y: 222, w: 82, h: 60 },
      label: 'Yellow or mint lifeboat?',
      say: 'The little lifeboat is yellow… and mint green!',
    },
    {
      id: 'windsock',
      kind: 'direction',
      theme: 'left-right',
      hit: { type: 'rect', x: 640, y: 350, w: 144, h: 124 },
      label: 'Wind blows left or right?',
      say: 'The windsock points left… and right! The wind changed.',
    },
    {
      id: 'bunting',
      kind: 'pattern',
      theme: 'patterns',
      hit: { type: 'rect', x: buntPt(SWAP[0])[0] - 34, y: 338, w: buntPt(SWAP[1])[0] - buntPt(SWAP[0])[0] + 68, h: 70 },
      label: 'Yellow and blue flags swap',
      say: 'Pink, yellow, blue… two flags swapped places!',
    },
  ],
  draw(c) {
    let s = defs(polarDefs());

    /* sunny sky */
    s += polarSky(HZ + 6);
    s += sun(84, 72, 32, { mood: 'happy' });
    s += streakCloud(260, 60, 220) + streakCloud(600, 96, 170, { opacity: 0.85 }) + streakCloud(700, 40, 120, { opacity: 0.7 });
    s += skua(200, 116, 0.5, { wingsUp: true }) + skua(236, 132, 0.44, { wingsUp: false });

    /* the far shelf, the sea and the pack ice the ship has broken through */
    s += bay(HZ, { wavelets: 0 });
    s += iceShelf(-30, 190, 140, HZ + 2, { seed: 4 });
    s += farBergs(HZ, { seed: 9, count: 3 });
    s += packIce();
    for (let i = 0; i < 9; i++) {
      const [x, y] = [24 + i * 92 + ((i * 37) % 30), 282 + ((i * 53) % 4) * 18 + (i % 2) * 6];
      s += path(`M${x - 16} ${y}q16 -6 32 0`, 'none', { ...stroke('#FFFFFF', 3), opacity: 0.75 });
    }
    s += iceFloe(46, 300, 60, { lumps: 0, seed: 5 });
    s += emperor(742, 250, 0.36) + emperor(762, 252, 0.34, { flip: true, flippers: 'up' }) + emperor(700, 246, 0.32, { flip: true });

    /* Breeze's mum surfaces on the right for a look at the ship */
    s += breeze(MUM[0], MUM[1], { s: MUM[2], pose: 'swim', flip: true, mood: 'happy', look: 1, color: '#8496D0', freckles: 4 });

    /* the icebreaker, dressed with signal pennants */
    const mast = sp(-20, -238);
    s += icebreaker(SX, SW, SS, {
      funnels: c.pick('funnels', 1, 2),
      smoke: 2,
      pennant: PN.brights[0],
      lifeboat: c.pick('lifeboat', PN.lemon, PN.mint),
      band: PN.blue,
      portholes: 7,
    });
    s += bunting(...sp(-186, -62), mast[0] - 2, mast[1] + 4, 8, ['#FF8FA6', '#FFE08A', '#7CC8FF', '#A9E9CC', '#FF8FA6', '#FFE08A'], 12);
    s += bunting(mast[0] + 2, mast[1] + 4, ...sp(196, -76), 10, ['#7CC8FF', '#A9E9CC', '#FF8FA6', '#FFE08A', '#7CC8FF', '#A9E9CC', '#FF8FA6'], 12);
    // tumbling chunks of ice at the bow and a little splash
    s += chunk(...sp(232, 4), 34, -8) + chunk(...sp(266, 10), 26, 10) + chunk(...sp(178, 16), 30, 4) + chunk(...sp(250, 26), 22, -12);
    s += ripples(...sp(210, 20), 40, { rings: 2, opacity: 0.7 });
    s += ripples(SX - 60, SW + 22, 150, { rings: 1, opacity: 0.6 });

    /* Breeze pops up to watch */
    s += breeze(BREEZE[0], BREEZE[1], { s: BREEZE[2], pose: 'wave', mood: 'happy', look: 1, spout: c.on('spout'), freckles: 3 });

    /* the snowy shore */
    s += snowGround(SHORE, { seed: 12, wave: 10 });

    /* bunting posts with the string of flags */
    s += post(POST_L[0], POST_L[1], POST_H) + post(POST_R[0], POST_R[1], POST_H);
    const colors = BUNT_COLORS.slice();
    if (c.on('bunting')) [colors[SWAP[0]], colors[SWAP[1]]] = [colors[SWAP[1]], colors[SWAP[0]]];
    s += bunting(POST_L[0], POST_L[1] - POST_H + 4, POST_R[0], POST_R[1] - POST_H + 4, BUNT_SAG, colors, BUNT_SIZE);

    /* kayaks waiting on the snow */
    s += pshadow(KAYAK_A[0], KAYAK_A[1] + 10, 70, 7) + pshadow(KAYAK_B[0], KAYAK_B[1] + 10, 66, 7);
    s += kayak(KAYAK_A[0], KAYAK_A[1], KAYAK_A[2], { color: c.pick('kayak', PN.brights[0], PN.lemon), stripe: '#FFFFFF' });
    s += kayak(KAYAK_B[0], KAYAK_B[1], KAYAK_B[2], { color: PN.brights[2], stripe: PN.lemon, paddle: PN.brights[1] });

    /* supplies and the windsock on the right */
    s += drums(766, 540, 0.5, { count: 2, colors: [PN.mint, PN.blue] });
    s += sledge(712, 596, 0.6, { load: 2, loadColors: [PN.brights[3], PN.brights[1]], flip: true });
    s += fishBucket(180, 598, 0.62, { fish: 3, color: PN.brights[2] });
    s += crates(CRATES[0], CRATES[1], CRATES[2], { count: c.pick('crates', 3, 4), colors: [PN.wood, PN.mint, PN.blue, PN.lemon] });
    s += windsock(SOCK[0], SOCK[1], SOCK[2], { dir: c.pick('windsock', 'right', 'left'), color: PN.hut, bands: 5 });

    /* the welcome party */
    s += squish(SQUISH[0], SQUISH[1], { s: SQUISH[2], pose: 'wave', mood: 'joy', bow: PN.brights[1], flip: true });
    s += flip(FLIP[0], FLIP[1], { s: FLIP[2], pose: 'wave', mood: 'joy', goggles: c.pick('goggles', 'up', 'down'), goggleColor: PN.hut, backpack: PN.lemon, look: 0.8 });
    s += puddle(PUD[0], PUD[1], { s: PUD[2], pose: 'cheer', mood: 'joy', bow: PN.pink, mittens: PN.brights[2] });
    s += pemberton(PEM[0], PEM[1], { s: PEM[2], pose: 'wave', mood: 'joy', cap: c.on('cap') ? '#C9A27C' : false, clipboard: false, scarf: PN.blue, scarfStripe: PN.lemon });

    /* twinkles on the snow and sea */
    s += sparkle(330, 470, 7) + sparkle(450, 452, 5) + sparkle(600, 600 - 24, 6) + sparkle(30, 380, 6) + sparkle(560, 300, 6);
    s += g(range(3).map((i) => sparkle(620 + i * 40, 250 - (i % 2) * 10, 4)).join(''), { opacity: 0.9 });
    return s;
  },
  sticker: {
    id: 'st-pp-8',
    name: 'Brave Little Icebreaker',
    draw: () =>
      polarSheet() +
      ellipse(100, 146, 94, 16, '#A6E2EC', { opacity: 0.6 }) +
      icebreaker(90, 146, 0.42, { funnels: 2, smoke: 2, pennant: PN.brights[0], lifeboat: PN.lemon }) +
      chunk(178, 150, 22, -8) +
      chunk(188, 158, 16, 10) +
      sparkle(28, 50, 9) +
      sparkle(172, 40, 7),
  },
};
