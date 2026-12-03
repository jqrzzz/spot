/** Rainforest Canopy — cover, map backdrop and world medal. */
import type { Sticker } from '../../core/types.ts';
import { P, circle, darken, defs, ellipse, linear, path, polar, radial, range, sparkle, stroke, url } from '../../art/kit.ts';
import { bongo, butterflies, butterfly, luna, mango, parrotFlock, pepper, snooze, zip, fishGroup } from './characters.ts';
import {
  J,
  bigLeaf,
  blossom,
  branch,
  branchPoint,
  bromeliad,
  deck,
  farCanopy,
  fern,
  forestFloor,
  fruitBasket,
  grassTuft,
  heliconia,
  jungleDefs,
  jungleSky,
  jungleTree,
  leafFan,
  leafCanopy,
  lilyPad,
  mist,
  monstera,
  mountains,
  orchid,
  rainbow,
  river,
  riverBoat,
  rock,
  ropeBridge,
  stoneSteps,
  sun,
  treehouse,
  waterfall,
} from './props.ts';

/* ------------------------------------------------------------------ cover (800×600) */

export function cover(): string {
  let s = defs(
    jungleDefs(),
    radial('rnCoverSpot', [
      [0, '#FFFFFF', 0.55],
      [0.5, '#FFFDE8', 0.22],
      [1, '#FFFFFF', 0],
    ]),
  );
  s += jungleSky();
  s += sun(400, 62, 30, 'happy');
  s += rainbow(520, 300, 190, 13, P.rainbow, 0.55);
  // misty distance: mountains, far canopy, waterfall
  s += mountains(262, { peaks: 4, height: 150, falls: 2, seed: 7 });
  s += mist(258, { h: 60 });
  s += farCanopy(300, { depth: 0, height: 46, emergents: 3, seed: 3 });
  s += mist(318, { h: 50, opacity: 0.8 });
  s += farCanopy(346, { depth: 1, height: 36, size: 34, seed: 9 });
  s += waterfall(520, 374, 54, 92, { plants: true });
  s += river(366, 84, { seed: 6 });
  s += lilyPad(330, 412, 34, { flower: J.orchid }) + lilyPad(640, 432, 40, { rim: true }) + lilyPad(452, 438, 24, {});
  s += fishGroup(250, 398, { count: 2, s: 0.5, flip: true });
  s += riverBoat(186, 420, 0.46, { cargo: 'fruit', flag: J.coral, lantern: 'unlit' });

  // the two big canopy trees, a treehouse, a rope bridge and Snooze hanging from a branch
  s += jungleTree(62, 470, 540, { w: 300, vines: 2, seed: 5, flowers: J.orchid });
  s += jungleTree(742, 470, 520, { w: 290, vines: 2, seed: 8, leaf: '#6CC995', fruit: J.mango, fruits: 3 });
  s += ropeBridge(150, 204, 652, 196, { planks: 13, sag: 26 });
  s += deck(686, 198, 0.62, { w: 140 });
  s += treehouse(96, 204, 0.62, { windows: 2, bunting: [J.coral, J.lemon, J.teal, J.lilac, J.orchid], flag: J.coral });
  s += branch(796, 250, 604, 262, { thick: 22, leaves: 5 });
  s += snooze(650, branchPoint(796, 250, 604, 262, 0.76, { thick: 22 })[1] + 1, { s: 0.52, mood: 'sleepy', zzz: true });
  s += parrotFlock(300, 150, { count: 3, s: 0.62 });

  // a sunny forest floor stage
  s += forestFloor(450, { seed: 4, wave: 12 });
  s += ellipse(400, 520, 330, 110, url('rnCoverSpot'));
  s += fern(20, 470, 0.7, {}) + bromeliad(250, 462, 0.5, { flower: J.orchid }) + fern(560, 466, 0.5, { color: J.teal }) + fern(724, 470, 0.55, { color: J.leafDeep });
  s += rock(130, 480, 60, 34, { flowers: J.lemon });

  // the friends
  s += luna(200, 568, { s: 0.82, pose: 'wave', mood: 'joy', bow: J.orchid });
  s += pepper(308, 594, { s: 0.6, pose: 'cheer', mood: 'joy', spots: 5 });
  s += mango(410, 590, { s: 1.12, pose: 'wave', mood: 'joy', hat: '#FFEFC4' });
  s += bongo(606, 590, { s: 0.84, onHead: 'fruit', mood: 'calm' });
  s += fruitBasket(516, 596, 0.48, {});

  // framing leaves and flowers
  s += leafFan(-6, 604, 0.7, { from: 8, to: 80, count: 4, seed: 2 });
  s += leafFan(806, 604, 0.7, { from: -80, to: -8, count: 4, seed: 5 });
  s += heliconia(768, 604, 0.66, { bracts: 5, leaves: false });
  s += orchid(60, 600, 0.6, { blooms: 3 }) + monstera(108, 602, 0.36, { leaves: 3 });
  s += zip(704, 474, { s: 0.64, pose: 'sip' });
  s += butterflies(4, 4, { x: 230, y: 230, w: 360, h: 110 }, { s: 0.7 });
  s += butterfly(90, 380, 0.7, { color: J.orchid, pattern: 'eyes', rot: -16 });
  s += grassTuft(470, 600, 0.7) + grassTuft(350, 602, 0.6, { flip: true });
  s += sparkle(272, 452, 8) + sparkle(548, 532, 6) + sparkle(706, 548, 5);
  return s;
}

/* ------------------------------------------------------------------ map backdrop (1200×800) */

export function mapArt(): string {
  let s = defs(
    jungleDefs(),
    radial('rnMapClear', [
      [0, '#FFFFFF', 0.55],
      [0.6, '#FFFFF0', 0.25],
      [1, '#FFFFFF', 0],
    ]),
  );
  s += jungleSky({ w: 1200, h: 800 });
  s += sun(612, 112, 30, 'happy');
  s += rainbow(300, 270, 170, 12, P.rainbow, 0.45);
  s += mountains(250, { w: 1200, peaks: 6, height: 150, falls: 3, seed: 3 });
  s += mist(244, { w: 1200, h: 60 });
  s += farCanopy(286, { w: 1200, depth: 0, height: 44, emergents: 4, seed: 11 });
  s += mist(300, { w: 1200, h: 44, opacity: 0.8 });
  s += farCanopy(330, { w: 1200, depth: 1, height: 34, size: 34, seed: 4 });
  // a wide, calm sunny clearing in the middle (the level path goes here)
  s += forestFloor(372, { w: 1200, h: 800, seed: 12, wave: 14, tufts: true });
  s += ellipse(600, 560, 470, 230, url('rnMapClear'));
  s += path('M330 470Q450 446 570 470M640 610Q760 586 880 610M380 690Q500 666 620 690', 'none', { ...stroke('#FFFFFF', 4), opacity: 0.3 });
  // a gentle river along the bottom edge
  s += river(744, 80, { w: 1200, seed: 3 });

  // left edge: big tree with a treehouse, Snooze on a branch, Luna and plants
  s += jungleTree(70, 740, 760, { w: 330, vines: 3, seed: 2, flowers: J.orchid });
  s += treehouse(110, 300, 0.7, { windows: 2, ladder: true, flag: J.coral, bunting: [J.coral, J.lemon, J.teal, J.lilac] });
  s += branch(150, 420, 330, 430, { thick: 22, leaves: 5, flowers: J.orchid });
  s += snooze(280, branchPoint(150, 420, 330, 430, 0.72, { thick: 22 })[1] + 1, { s: 0.55, mood: 'calm' });
  s += monstera(250, 760, 0.55, { leaves: 5 }) + fern(40, 700, 0.8) + bromeliad(170, 700, 0.6, { flower: J.orchid });
  s += luna(130, 680, { s: 0.72, pose: 'wave', mood: 'joy' });
  s += orchid(330, 690, 0.6, { blooms: 3, color: J.lilac });
  // right edge: waterfall cliff, tree, Bongo bathing, Zip, Mango flying in
  s += waterfall(1080, 420, 70, 150, { rainbow: true });
  s += jungleTree(1160, 760, 700, { w: 300, vines: 2, seed: 6, leaf: '#6CC995', fruit: J.mango, fruits: 4 });
  s += heliconia(980, 700, 0.6, { bracts: 6 }) + bromeliad(1050, 690, 0.6, {}) + fern(1150, 700, 0.7, { color: J.teal });
  s += pepper(900, 702, { s: 0.55, pose: 'wave', mood: 'joy' });
  s += zip(960, 560, { s: 0.6, pose: 'hover', flip: true, trail: true });
  s += mango(880, 240, { s: 0.62, pose: 'fly', mood: 'joy', flip: true });
  s += bongo(1040, 786, { pose: 'swim', s: 0.62, onHead: 'bird' });
  // bottom: lily pads, a little boat, leafy corners
  s += lilyPad(420, 782, 40, { flower: J.orchid }) + lilyPad(760, 790, 46, { rim: true }) + lilyPad(560, 776, 26, {});
  s += riverBoat(640, 790, 0.5, { cargo: 'flowers', flag: J.lemon });
  s += fruitBasket(370, 744, 0.5, { handle: true });
  s += leafFan(-10, 808, 0.85, { from: 10, to: 80, count: 4, seed: 4 });
  s += leafFan(1210, 808, 0.85, { from: -80, to: -10, count: 4, seed: 7 });
  // stone steps up to the waterfall
  s += stoneSteps(960, 540, 0.6, { steps: 4, flowers: J.orchid });
  // top: a fringe of hanging leaves and vines, parrots
  s += leafCanopy({ w: 1200, depth: 80, seed: 4, vines: 4 });
  s += parrotFlock(360, 190, { count: 3, s: 0.7 });
  s += butterflies(9, 6, { x: 260, y: 360, w: 680, h: 300 }, { s: 0.65 });
  s += rock(860, 740, 70, 40, { flowers: J.lemon }) + grassTuft(330, 760, 0.8) + grassTuft(900, 760, 0.7);
  return s;
}

/* ------------------------------------------------------------------ medal */

function badgeArt(): string {
  const rib = (side: 1 | -1, col: string) =>
    path(`M${100 + side * 12} 140L${100 + side * 44} 192L${100 + side * 30} 186L${100 + side * 22} 198L${100 + side * 2} 148Z`, col, stroke(darken(col, 0.3), 3.5));
  const scallops = range(18)
    .map((i) => {
      const [x, y] = polar(100, 92, 74, i * 20);
      return circle(x, y, 12, P.gold, stroke(P.goldDeep, 4));
    })
    .join('');
  const fill = range(18)
    .map((i) => {
      const [x, y] = polar(100, 92, 74, i * 20);
      return circle(x, y, 10, P.gold);
    })
    .join('');
  return (
    defs(
      jungleDefs(),
      linear('rnBadgeFace', [
        [0, '#E4FBEF'],
        [0.6, '#B6EBCB'],
        [1, '#8FD6B4'],
      ]),
    ) +
    rib(-1, J.coral) +
    rib(1, J.leafDeep) +
    scallops +
    circle(100, 92, 72, P.gold) +
    fill +
    circle(100, 92, 64, '#FFE89A', stroke(P.goldDeep, 4)) +
    circle(100, 92, 55, url('rnBadgeFace'), stroke('#4FAE86', 3.5)) +
    bigLeaf(58, 140, 0.5, { kind: 'monstera', color: J.leafDeep, rot: -38 }) +
    bigLeaf(144, 140, 0.48, { kind: 'heart', color: J.teal, rot: 40 }) +
    bigLeaf(100, 146, 0.4, { kind: 'long', color: J.leaf, rot: 4 }) +
    mango(88, 138, { s: 0.42, pose: 'wave', mood: 'joy', shadow: false }) +
    blossom(140, 74, 8, J.orchid) +
    blossom(150, 92, 6, J.lemon) +
    ellipse(70, 52, 14, 7, '#FFFFFF', { opacity: 0.55, transform: 'rotate(-30 70 52)' }) +
    sparkle(34, 40, 8, '#FFF3C8') +
    sparkle(170, 128, 7) +
    sparkle(28, 122, 6)
  );
}

export const badge: Sticker = { id: 'badge-ra', name: 'Rainforest Canopy Leaf Medal', draw: badgeArt };
