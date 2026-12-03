/**
 * Level 4 — Whale Watching.
 * A bright polar morning on the turquoise bay. Breeze leaps clean out of the water with a happy
 * splash while her mum glides by blowing a misty spout and her dad waves his tail far out by the
 * icebergs. Flip watches through his binoculars from a little kayak, Professor Pemberton points
 * from an ice floe, and Puddle peeks through the big telescope on the snowy shore.
 * Practises shapes, colours, position, counting, left & right and size.
 */
import type { Level, Point } from '../../core/types.ts';
import { circle, defs, ellipse, g, path, sparkle, stroke, url } from '../../art/kit.ts';
import { breeze, colonyChick, flip, krill, pemberton, puddle, skuaFlock } from './characters.ts';
import {
  PN,
  binoculars,
  bay,
  cloud,
  farBergs,
  farRange,
  iceFloe,
  iceberg,
  icebreaker,
  kayak,
  pebbles,
  place,
  polarDefs,
  polarSky,
  ripples,
  snowDrift,
  snowFlag,
  streakCloud,
  sun,
  telescope,
  whaleTail,
  wavyEdge,
} from './props.ts';

/* ------------------------------------------------------------------ layout */

const HZ = 200;

/** Far-off dad whale's tail (waterline point) and its two sizes. */
const TAIL: [number, number] = [262, 236];
/** The near iceberg (arch or pointy). */
const BERG: [number, number, number] = [100, 334, 0.58];
/** Mum whale at the surface, facing left towards Breeze. */
const MUM: [number, number, number] = [648, 328, 0.98];
/** Breeze's breach (splash point on the waterline). */
const BREEZE: [number, number, number] = [404, 392, 0.74];

/** Little pink krill at the surface (the fifth only swims up in the changed picture). */
const KRILL: Array<[number, number, number]> = [
  [500, 398, -10],
  [544, 386, 8],
  [584, 404, 14],
  [520, 432, -4],
  [562, 436, 10],
];
const KRILL_S = 1.56;

/** The shore: telescope, Puddle and the snow flag. */
const SCOPE: [number, number, number] = [214, 578, 1.15];
const FLAG: [number, number, number] = [46, 548, 0.9];
const PUDDLE: [number, number, number] = [140, 586, 0.76];

/** Flip's kayak and Pemberton's ice floe. */
const KAYAK: [number, number, number] = [430, 524, 1.3];
const FLOE: [number, number, number] = [682, 520, 226];

const krillPts = (count: number): Point[] => KRILL.slice(0, count).map(([x, y]) => [x, y] as Point);

/* ------------------------------------------------------------------ local helpers */

/** The snowy shore along the bottom-left, with a foam line where it meets the bay. */
function shore(): string {
  const edge = 'M-10 436C60 428 150 432 214 452C262 468 300 500 312 540C318 566 316 590 320 610';
  const body = `${edge}H-10Z`;
  let s = path(edge, 'none', { ...stroke('#FFFFFF', 12), opacity: 0.55, transform: 'translate(4 -4)' });
  s += path(body, url('ppSnow'));
  s += path('M40 486q50 -10 100 0M180 520q30 -8 60 4M30 560q40 -8 80 2', 'none', { ...stroke('#D3E7F5', 4), opacity: 0.7 });
  s += path(edge, 'none', stroke(PN.snowLine, 4));
  return s;
}

/**
 * Binoculars held up to Flip's eyes (Flip-local coordinates: head centre at 0,-100), with the
 * tips of his flippers holding them from below.
 */
function binocularsAtEyes(): string {
  const ln = '#3E4370';
  const fl = '#7A82AE';
  let a = '';
  // flipper tips gripping the barrels
  for (const sx of [-1, 1]) a += ellipse(sx * 30, -84, 9, 14, '#D6DCEC', { ...stroke(fl, 3.4), transform: `rotate(${sx * -30} ${sx * 30} -84)` });
  a += path('M-6 -106H6V-96H-6Z', PN.slate, stroke(ln, 2.6));
  for (const sx of [-1, 1]) {
    const cx = sx * 16;
    a += circle(cx, -100, 15, PN.slate, stroke(ln, 3));
    a += circle(cx, -100, 10, PN.glass, stroke(ln, 2.4));
    a += path(`M${cx - 6} -103Q${cx - 4} -108 ${cx + 1} -108`, 'none', { ...stroke('#FFFFFF', 2.6), opacity: 0.9 });
  }
  return a;
}

/** The same binoculars lowered onto Flip's chest on their strap (Flip-local coordinates). */
const binocularsOnChest = (): string => path('M-22 -66Q-24 -52 -12 -48M22 -66Q24 -52 12 -48', 'none', stroke(PN.metalLine, 3)) + binoculars(0, -50, 0.86, { color: PN.slate });

/** Binoculars on a strap, hung around Pemberton's neck (Pemberton-local coordinates). */
const pembertonBinoculars = (): string => path('M-20 -138Q-26 -110 -10 -100M20 -138Q26 -110 10 -100', 'none', stroke(PN.metalLine, 2.6)) + binoculars(0, -92, 0.9, { color: PN.lilacDeep });

/* ------------------------------------------------------------------ level */

export const level4: Level = {
  id: 'pp-4',
  title: 'Whale Watching',
  findCount: 4,
  bigCount: 7,
  differences: [
    {
      id: 'spout',
      kind: 'add',
      theme: 'nature',
      hit: { type: 'rect', x: 548, y: 180, w: 118, h: 112 },
      label: 'Whale spout or no spout?',
      say: 'Mummy whale blows a big misty spout… and now she does not!',
    },
    {
      id: 'berg',
      kind: 'shape',
      theme: 'shapes',
      hit: { type: 'rect', x: 16, y: 226, w: 174, h: 160 },
      label: 'Arch or pointy iceberg?',
      say: 'An iceberg with a hole like a bridge… and a tall pointy iceberg!',
    },
    {
      id: 'flag',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'rect', x: 36, y: 424, w: 88, h: 66 },
      label: 'Pink flag or blue flag?',
      say: 'The snow flag is pink… and blue!',
    },
    {
      id: 'binoculars',
      kind: 'position',
      theme: 'position',
      hit: { type: 'rect', x: 390, y: 396, w: 80, h: 112 },
      label: 'Binoculars up or down?',
      say: 'Flip looks through his binoculars… and now he puts them down!',
    },
    // big-kid extras
    {
      id: 'krill',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 480, y: 362, w: 144, h: 92 },
      label: '4 krill and 5 krill',
      say: 'Four little pink krill… and five!',
      count: { a: krillPts(4), b: krillPts(5) },
    },
    {
      id: 'telescope',
      kind: 'direction',
      theme: 'left-right',
      hit: { type: 'rect', x: 140, y: 444, w: 148, h: 140 },
      label: 'Telescope left or right?',
      say: 'The telescope points this way… and that way!',
    },
    {
      id: 'tail',
      kind: 'size',
      theme: 'size',
      hit: { type: 'rect', x: 208, y: 162, w: 108, h: 90 },
      label: 'Big tail or small tail?',
      say: "Daddy whale's tail is little… and big!",
    },
  ],
  draw(c) {
    let s = defs(polarDefs());

    /* ---------------- sky */
    s += polarSky(HZ);
    s += sun(86, 74, 30, { mood: 'happy' });
    s += streakCloud(312, 62, 230) + streakCloud(610, 112, 170, { opacity: 0.85 }) + cloud(724, 54, 0.36);
    s += skuaFlock(470, 112, { count: 3, s: 0.46, seed: 4 });

    /* ---------------- far shore and the open bay */
    s += farRange(HZ, { seed: 9, height: 70 });
    s += bay(HZ, { wavelets: 13, seed: 5 });
    s += farBergs(HZ, { seed: 6, count: 2 });
    s += iceberg(734, 232, 0.36, { shape: 'table', glint: false });
    s += icebreaker(446, 212, 0.22, { smoke: 2, pennant: PN.brights[0] });

    /* dad's tail far out */
    s += whaleTail(TAIL[0], TAIL[1], c.pick('tail', 0.36, 0.5), { drops: 2, color: '#7F93CF' });

    /* the near iceberg */
    s += iceberg(BERG[0], BERG[1], BERG[2], { shape: c.pick('berg', 'arch', 'peak') });

    /* mum glides by and blows a spout */
    s += ripples(MUM[0] - 10, MUM[1] + 4, 120, { rings: 2, opacity: 0.5 });
    s += breeze(MUM[0], MUM[1], { s: MUM[2], pose: 'swim', flip: true, color: '#7F93CF', belly: '#EDF0FF', mood: 'calm', freckles: 4, spout: !c.on('spout') });

    /* Breeze leaps for joy */
    s += breeze(BREEZE[0], BREEZE[1], { s: BREEZE[2], pose: 'breach', mood: 'joy', freckles: 3 });

    /* little chunks of floating ice */
    s += iceberg(258, 414, 0.3, { shape: 'dome', glint: false }) + iceberg(318, 452, 0.2, { shape: 'table', glint: false, under: false }) + iceberg(356, 566, 0.24, { shape: 'dome', glint: false });

    /* krill at the surface */
    KRILL.slice(0, c.pick('krill', 4, 5)).forEach(([x, y, rot], i) => (s += krill(x, y, KRILL_S, { rot, flip: i % 2 === 1, color: i % 2 ? '#FFAFC0' : '#FF9FB2' })));

    /* ---------------- the shore: flag, Puddle and the telescope */
    s += shore();
    s += snowDrift(250, 548, 70, 18) + pebbles(26, 596, 0.6, { count: 4 });
    s += snowFlag(FLAG[0], FLAG[1], FLAG[2], { pattern: 'fish', color: c.pick('flag', PN.brights[0], PN.brights[2]) });
    s += puddle(PUDDLE[0], PUDDLE[1], { s: PUDDLE[2], mood: 'wink', flip: true, look: -1, mittens: PN.brights[1] });
    s += telescope(SCOPE[0], SCOPE[1], SCOPE[2], { color: PN.lilac, angle: 30, flip: c.on('telescope') });

    /* ---------------- Pemberton points from his ice floe */
    s += iceFloe(FLOE[0], FLOE[1], FLOE[2], { lumps: 1, seed: 4 });
    s += colonyChick(FLOE[0] + 70, FLOE[1] + 6, 1.05, { mood: 'joy', flip: true });
    s += pemberton(FLOE[0] - 10, FLOE[1] + 2, { s: 0.6, pose: 'point', flip: true, mood: 'joy', holding: pembertonBinoculars(), cap: PN.peach, scarf: PN.blue, scarfStripe: PN.lemon });

    /* ---------------- Flip in his kayak */
    const up = !c.on('binoculars');
    const rider = flip(0, 0, { s: 0.64, shadow: false, pose: 'hold', mood: up ? 'happy' : 'joy', look: -1 }) + place(up ? binocularsAtEyes() : binocularsOnChest(), 0, 0, 0.64);
    s += kayak(KAYAK[0], KAYAK[1], KAYAK[2], { color: PN.brights[1], paddle: PN.brights[2], rider, paddleUp: false });
    s += ripples(KAYAK[0], KAYAK[1] + 24, 110, { rings: 1, opacity: 0.5 });

    /* glints on the water */
    s += sparkle(520, 250, 7) + sparkle(470, 300, 5) + sparkle(160, 410, 6) + sparkle(214, 440, 6) + sparkle(740, 380, 7) + sparkle(380, 182, 5);
    s += g(path(wavyEdge(330, 430, 586, 6, 3, 3), 'none', stroke('#FFFFFF', 3)), { opacity: 0.6 });
    return s;
  },
  sticker: {
    id: 'st-pp-4',
    name: 'Leaping Breeze',
    draw: () =>
      defs(polarDefs()) +
      circle(100, 104, 84, '#D8F4F8', { opacity: 0.9 }) +
      ellipse(100, 172, 84, 16, '#9FE0EA', { opacity: 0.8 }) +
      breeze(98, 176, { s: 0.66, pose: 'breach', mood: 'joy', freckles: 3, spout: false }) +
      sparkle(36, 52, 9) +
      sparkle(170, 140, 7) +
      sparkle(160, 36, 6),
  },
};
