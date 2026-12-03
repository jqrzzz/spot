/**
 * Level 1 — Hello from the Treetops.
 * The Rainforest Canopy's first and gentlest picture. High up in the treetops, above a misty sea
 * of rolling green canopy, Mango the toucan waves hello from the lookout deck of his treehouse.
 * Snooze the sloth dangles from a mossy branch, Zip the hummingbird zooms over to say hi and a
 * little flock of parrots sails across the sunny sky, shining through the big hanging leaves.
 * Practises counting (parrots), feelings, shapes, colours and left & right.
 */
import type { Level, Point } from '../../core/types.ts';
import { circle, cloud, darken, defs, ellipse, heart, linear, n, path, sparkle, stroke, url } from '../../art/kit.ts';
import { butterfly, mango, parrotFlock, parrotPoints, snooze, zip } from './characters.ts';
import {
  J,
  bananaBunch,
  bigLeaf,
  blossom,
  branch,
  branchPoint,
  bromeliad,
  deck,
  farCanopy,
  jungleDefs,
  jungleSky,
  jungleTree,
  leafCanopy,
  leafFan,
  liana,
  mist,
  mountains,
  nest,
  sun,
  treehouse,
  vine,
} from './props.ts';

/* ------------------------------------------------------------------ layout */

/** The treehouse on the left trunk: deck centre x, deck floor y, scale. */
const TH: [number, number, number] = [158, 372, 0.95];
/** Mango's lookout deck joined to the treehouse: centre x, floor y, width. */
const LOOK: [number, number, number] = [328, 372, 140];
/** Mango (ground point on the lookout deck), scale. */
const MANGO: [number, number, number] = [334, 372, 0.95];
/** Snooze's branch, from the right trunk (thick end) out to the left. */
const BR = { x0: 790, y0: 214, x1: 556, y1: 232, thick: 26 };
const SNOOZE_T = 0.36;
const SNOOZE_S = 1;
/** Zip hovering between Mango and Snooze (body centre), scale. */
const ZIP: [number, number, number] = [518, 300, 0.95];
/** The sun and the cloud that may be heart shaped. */
const SUN: [number, number, number] = [676, 108, 32];
const CLOUD: [number, number] = [372, 104];
/** The parrot flock (leader's centre), flying right. */
const FLOCK: [number, number] = [566, 150];
const FLOCK_S = 1;
const flockPts = (count: number): Point[] => parrotPoints(FLOCK[0], FLOCK[1], count, { s: FLOCK_S }).map(([x, y]) => [x + 4, y - 4] as Point);

/* ------------------------------------------------------------------ local helpers */

/** A tall canopy-tree trunk rising out of the picture, centre x, half-width hw at the bottom. */
function trunk(x: number, hw: number, top = -10, bottom = 610): string {
  const tw = hw * 0.78;
  const d = `M${n(x - hw)} ${bottom}C${n(x - hw * 0.9)} ${n(bottom - 140)} ${n(x - tw)} ${n(top + 200)} ${n(x - tw)} ${top}H${n(x + tw)}C${n(x + tw)} ${n(top + 200)} ${n(x + hw * 0.9)} ${n(bottom - 140)} ${n(x + hw)} ${bottom}Z`;
  let s = path(d, url('rnBark'), stroke(J.barkLine, 4));
  let bark = '';
  for (let i = 0; i < 7; i++) {
    const by = top + 60 + i * ((bottom - top - 80) / 7);
    const bx = x + (i % 2 ? hw * 0.25 : -hw * 0.3);
    bark += `M${n(bx)} ${n(by)}q-4 14 0 28`;
  }
  s += path(bark, 'none', { ...stroke(J.barkLine, 2.6), opacity: 0.5 });
  s += path(`M${n(x - tw * 0.55)} ${top + 20}V${bottom - 30}`, 'none', { ...stroke('#FFFFFF', 5), opacity: 0.25 });
  return s;
}

/** A clump of moss with a few leaves clinging to a trunk at (x, y). */
function mossClump(x: number, y: number, w: number): string {
  const d = `M${n(x - w / 2)} ${n(y + 4)}q${n(w * 0.12)} -12 ${n(w * 0.3)} -6q${n(w * 0.12)} -10 ${n(w * 0.3)} -2q${n(w * 0.14)} -8 ${n(w * 0.4)} 4q${n(-w * 0.5)} 10 ${n(-w)} 4Z`;
  return path(d, J.moss, stroke(J.mossDeep, 2.6));
}

/** Three sleepy "z" squiggles drifting up and to the left from (x, y). */
function sleepyZ(x: number, y: number): string {
  const z = (cx: number, cy: number, r: number): string => {
    const d = `M${n(cx - r)} ${n(cy - r)}H${n(cx + r)}L${n(cx - r)} ${n(cy + r)}H${n(cx + r)}`;
    return path(d, 'none', stroke(darken(J.lilac, 0.36), r * 0.7 + 2.4)) + path(d, 'none', stroke(J.lilac, r * 0.36 + 1.2));
  };
  return z(x, y, 9) + z(x - 10, y - 22, 7.5) + z(x - 14, y - 41, 6);
}

/** A heart-shaped cloud centred on (x, y), about as big as cloud(x, y, 0.62). */
function heartCloud(x: number, y: number): string {
  return (
    heart(x + 2, y + 8, 40, '#E4ECFF') +
    heart(x, y + 2, 40, '#FFFFFF') +
    ellipse(x - 18, y - 16, 10, 5, '#FFFFFF', { opacity: 0.9, transform: `rotate(-30 ${n(x - 18)} ${n(y - 16)})` }) +
    ellipse(x + 20, y - 2, 6, 4, '#E4ECFF', { opacity: 0.8 })
  );
}

/** Soft slanting beams of sunshine falling through the leaves. */
function sunBeams(): string {
  let s = '';
  for (const [x, w, op] of [
    [430, 70, 0.22],
    [560, 46, 0.18],
    [250, 40, 0.14],
  ] as Array<[number, number, number]>)
    s += path(`M${x} 40L${x + w} 40L${x + w + 250} 610L${x + 250 - w * 0.4} 610Z`, url('l1Beam'), { opacity: op });
  return s;
}

/* ------------------------------------------------------------------ level */

export const level1: Level = {
  id: 'ra-1',
  title: 'Hello from the Treetops',
  findCount: 3,
  bigCount: 5,
  differences: [
    {
      id: 'hat',
      kind: 'add',
      theme: 'memory',
      hit: { type: 'circle', cx: 340, cy: 226, r: 58 },
      label: 'Sun hat or no hat?',
      say: 'Mango has his sun hat… and no hat at all!',
    },
    {
      id: 'parrots',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 448, y: 92, w: 168, h: 122 },
      label: '2 parrots and 3 parrots',
      say: 'Two parrots… and three parrots!',
      count: { a: flockPts(2), b: flockPts(3) },
    },
    {
      id: 'snooze',
      kind: 'expression',
      theme: 'emotions',
      hit: { type: 'rect', x: 620, y: 226, w: 142, h: 100 },
      label: 'Sleepy or wide awake?',
      say: 'Snooze is fast asleep… and wide awake!',
    },
    {
      id: 'cloud',
      kind: 'shape',
      theme: 'shapes',
      hit: { type: 'circle', cx: CLOUD[0], cy: CLOUD[1], r: 52 },
      label: 'Puffy cloud or heart cloud?',
      say: 'A round puffy cloud… and a cloud shaped like a heart!',
    },
    {
      id: 'door',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'circle', cx: 158, cy: 344, r: 42 },
      label: 'Pink door or blue door?',
      say: 'The treehouse door is pink… and blue!',
    },
    // replay extra
    {
      id: 'zip',
      kind: 'direction',
      theme: 'left-right',
      hit: { type: 'ellipse', cx: ZIP[0], cy: ZIP[1] - 4, rx: 84, ry: 58 },
      label: 'Zip flies left or right?',
      say: 'Zip is flying this way… and that way!',
    },
  ],
  draw(c) {
    let s = defs(
      jungleDefs(),
      linear('l1Beam', [
        [0, '#FFFDE8', 0.9],
        [1, '#FFFDE8', 0],
      ]),
    );

    /* sky, sun, cloud and the misty canopy far below */
    s += jungleSky();
    s += sun(SUN[0], SUN[1], SUN[2], 'happy');
    s += cloud(236, 236, 0.36);
    s += c.on('cloud') ? heartCloud(CLOUD[0], CLOUD[1]) : cloud(CLOUD[0], CLOUD[1], 0.62);
    s += mountains(318, { peaks: 4, height: 120, falls: 1, seed: 5 });
    s += mist(318, { h: 60 });
    s += farCanopy(372, { depth: 0, height: 40, emergents: 3, seed: 7 });
    s += mist(384, { h: 46, opacity: 0.8, seed: 4 });
    s += farCanopy(450, { depth: 1, height: 44, size: 46, emergents: 2, seed: 12 });
    s += mist(470, { h: 40, opacity: 0.7, seed: 6 });
    s += sunBeams();

    /* the parrots sailing across the sky */
    s += parrotFlock(FLOCK[0], FLOCK[1], { count: c.pick('parrots', 2, 3), s: FLOCK_S });

    /* a flowering treetop just below us, with a nest */
    s += jungleTree(470, 830, 440, { w: 330, vines: 0, flowers: J.orchid, seed: 6, leaf: '#79CF92' });
    s += nest(566, 452, 0.8, { eggs: 3, egg: '#FFF1C9' });
    s += butterfly(372, 430, 0.62, { color: J.lemon, pattern: 'spots', rot: -14 });
    s += butterfly(640, 540, 0.56, { color: J.lilac, pattern: 'eyes', rot: 18 });

    /* the two great trunks, a liana swooping between them */
    s += trunk(158, 52);
    s += trunk(784, 50);
    s += liana(196, 478, 762, 462, { sag: 58, leaves: 7, flowers: J.orchid });
    s += mossClump(150, 476, 70) + mossClump(780, 300, 60) + mossClump(790, 540, 54);

    /* the treehouse and Mango's lookout deck */
    const [tx, ty, ts] = TH;
    s += treehouse(tx, ty, ts, { windows: 2, ladder: true, door: c.pick('door', J.coral, '#8FC7FF'), bunting: [J.coral, J.lemon, J.teal, J.lilac, J.orchid], flag: J.lemon, flowerBox: J.orchid });
    s += deck(LOOK[0], LOOK[1], 1, { w: LOOK[2] });
    s += bromeliad(186, 474, 0.42, { flower: J.lemon });

    /* Snooze's branch on the right trunk */
    s += branch(BR.x0, BR.y0, BR.x1, BR.y1, { thick: BR.thick, leaves: 5, flowers: J.lemon });
    const [gx, gy] = branchPoint(BR.x0, BR.y0, BR.x1, BR.y1, SNOOZE_T, { thick: BR.thick });
    s += snooze(gx, gy + 1, { s: SNOOZE_S, mood: c.pick('snooze', 'sleepy', 'joy') });
    if (!c.on('snooze')) s += sleepyZ(gx - 58, gy + 80);
    s += bromeliad(756, BR.y0 - 6, 0.42, { flower: J.orchid });

    /* bananas on a little branch low on the right trunk */
    s += branch(770, 432, 664, 444, { thick: 18, leaves: 4, moss: false });
    s += bananaBunch(712, 450, 0.5, { count: 5 });

    /* a hanging vine between the cloud and the parrots */
    s += vine(432, -6, 150, { seed: 7, leaves: 4, flowers: J.lemon });

    /* Mango waves hello */
    s += mango(MANGO[0], MANGO[1], { s: MANGO[2], pose: 'wave', mood: 'joy', hat: c.on('hat') ? false : '#FFEFC4', look: 0.3 });

    /* Zip zooms over */
    s += zip(ZIP[0], ZIP[1], { s: ZIP[2], pose: 'hover', flip: !c.on('zip') });

    /* leafy frame */
    s += leafCanopy({ depth: 84, seed: 9, vines: 0 });
    s += leafFan(-8, 612, 0.72, { from: 10, to: 78, count: 4, seed: 3 });
    s += leafFan(808, 612, 0.72, { from: -78, to: -10, count: 4, seed: 6 });
    s += sparkle(470, 236, 7) + sparkle(626, 372, 6) + sparkle(256, 160, 6) + sparkle(300, 520, 5);
    return s;
  },
  sticker: {
    id: 'st-ra-1',
    name: 'Hello Mango',
    draw: () =>
      defs(jungleDefs()) +
      circle(100, 102, 86, '#D6F4F2', { opacity: 0.85 }) +
      cloud(150, 52, 0.26) +
      bigLeaf(46, 184, 0.78, { kind: 'monstera', color: J.leafDeep, rot: -40 }) +
      bigLeaf(156, 184, 0.74, { kind: 'heart', color: J.teal, rot: 40 }) +
      mango(80, 182, { s: 0.8, pose: 'wave', mood: 'joy', hat: '#FFEFC4', shadow: false }) +
      blossom(150, 152, 10, J.orchid) +
      blossom(170, 166, 7, J.lemon) +
      sparkle(36, 40, 8, '#FFF3C8') +
      sparkle(182, 118, 7) +
      sparkle(22, 112, 6),
  },
};
