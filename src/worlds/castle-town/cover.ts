/** Storybook Castle Town — cover, map backdrop and world medal. */
import type { Sticker } from '../../core/types.ts';
import { P, circle, darken, defs, ellipse, linear, path, polar, radial, range, rect, sparkle, stroke, url } from '../../art/kit.ts';
import { biscotti, ducklingLine, ember, flora, pigeonFlock, swanGroup, tock, waddles } from './characters.ts';
import {
  T,
  alps,
  bakery,
  bridge,
  canal,
  castle,
  castleTownDefs,
  clockTower,
  cloud,
  cobbleRoad,
  cobbles,
  flowerPot,
  fountain,
  gableHouse,
  garland,
  gondola,
  hill,
  hills,
  hotAirBalloon,
  marketStall,
  meadow,
  sun,
  streetLamp,
  timberHouse,
  townTree,
  tulipField,
  tulipRow,
  windmill,
  bush,
  cafeTable,
  cafeChair,
  bicycle,
  carousel,
} from './props.ts';

/* ------------------------------------------------------------------ cover (800×600) */

export function cover(): string {
  let s = defs(
    castleTownDefs(),
    radial('ccvSpot', [
      [0, '#FFFFFF', 0.55],
      [0.6, '#FFF8F0', 0.2],
      [1, '#FFF8F0', 0],
    ]),
  );
  s += rect(0, 0, 800, 600, 0, url('ctSky'));
  s += sun(712, 70, 30, 'happy');
  s += cloud(210, 62, 0.46) + cloud(520, 40, 0.34, { opacity: 0.9 });
  // far away: alps, rolling hills, a windmill
  s += alps(292, { seed: 3, height: 170, peaks: [[90, 150, 150], [300, 128, 150], [530, 112, 170], [740, 146, 150]] });
  s += hills(300, { seed: 4, trees: 6, amp: 24 });
  s += windmill(118, 318, 0.34, { sails: 4, angle: 12, body: '#FFE3D6', roof: T.roofs[1] });
  s += windmill(690, 318, 0.3, { sails: 4, angle: 40, body: T.walls[3], roof: T.roofs[0] });
  // the castle on its hill, with the lane down to the bridge
  s += hill(408, 352, 420, 104, { flowers: true, seed: 5 });
  s += cobbleRoad(408, 356, 410, 258, { w0: 62, w1: 22, bend: 46 });
  s += castle(410, 262, 0.5, { gate: 'open', banner: T.brights[0], bannerEmblem: 'heart' });
  s += townTree(272, 330, 56, { shape: 'round' }) + townTree(552, 326, 62, { shape: 'poplar' }) + townTree(580, 334, 46, { shape: 'round', fruit: '#FF7F86', fruits: 4 });
  // hot-air balloons
  s += hotAirBalloon(126, 150, 0.52, { colors: [T.brights[0], '#FFFFFF', T.brights[1]], gores: 6, sandbags: 2 });
  s += hotAirBalloon(640, 168, 0.4, { colors: [T.brights[4], '#FFFFFF'], pattern: 'hearts', flag: T.flags[0] });
  s += hotAirBalloon(764, 236, 0.26, { colors: [T.brights[3], '#FFF4C8'], pattern: 'zigzag' });
  // the canal with its bridge, a gondola and swans
  s += canal(366, 408, { wallH: 16, seed: 3 });
  s += swanGroup(300, 400, 2, { s: 0.34, gap: 90 });
  s += gondola(536, 398, 0.36, { hull: '#7E86D6', cushion: T.brights[0], lantern: true, prow: 'curl' });
  s += bridge(410, 404, 0.56, { flowers: [T.brights[0], T.brights[1]], lamps: 2 });
  // houses framing the square
  s += gableHouse(190, 432, 0.5, { gable: 'step', wall: T.walls[1], shutters: false, boxes: [T.brights[0], '#FFFFFF'] });
  s += timberHouse(78, 448, 0.6, { wall: T.plaster, roof: T.roofs[0], boxes: [T.brights[0], '#FFFFFF', T.brights[1]], shutters: T.shutters[0] });
  s += gableHouse(612, 432, 0.48, { gable: 'bell', wall: T.walls[3], shutters: T.shutters[4], boxes: [T.brights[3], '#FFFFFF'] });
  s += bakery(724, 452, 0.56, { awningA: T.brights[0] });
  // the market square
  s += cobbles(436, { seed: 6 });
  s += ellipse(400, 520, 330, 90, url('ccvSpot'));
  s += garland(118, 300, 300, 356, 16, [T.flags[0], T.flags[1], T.flags[2], T.flags[3], T.flags[4]], { size: 16 });
  s += garland(512, 356, 690, 304, 16, [T.flags[4], T.flags[3], T.flags[2], T.flags[1], T.flags[0]], { size: 16 });
  s += fountain(300, 468, 0.48, { tiers: 2, top: 'flower', topColor: T.brights[0], coins: 2 });
  s += marketStall(572, 474, 0.5, { goods: 'bread', canopyA: T.brights[1], count: 5 });
  s += pigeonFlock(660, 508, 3, { s: 0.42, seed: 5 });
  s += flowerPot(186, 466, 0.5, { kind: 'tulip', flowers: [T.tulips[0], T.tulips[1], T.tulips[3]] }) + flowerPot(486, 470, 0.5, { kind: 'round', flowers: [T.brights[3], '#FFFFFF'] });
  // the friends
  s += tock(96, 578, { s: 0.8, pose: 'wave', mood: 'joy', carry: 'none' });
  s += biscotti(232, 582, { s: 0.8, carry: 'tray', mood: 'happy' });
  s += flora(562, 578, { s: 0.86, mood: 'joy', hat: '#F5D3A8' });
  s += ember(708, 578, { s: 0.7, pose: 'wave', mood: 'joy', breath: 'hearts', crown: true });
  s += waddles(402, 584, { s: 1.04, pose: 'cheer', mood: 'joy', carry: 'banner', cape: T.brights[0] });
  s += ducklingLine(338, 598, 3, { s: 0.42, gap: 40 });
  s += sparkle(470, 330, 8) + sparkle(352, 310, 6) + sparkle(300, 118, 7, '#FFF3C8');
  return s;
}

/* ------------------------------------------------------------------ map backdrop (1200×800) */

export function mapArt(): string {
  let s = defs(castleTownDefs());
  s += rect(0, 0, 1200, 800, 0, url('ctSky'));
  s += sun(1120, 60, 28, 'happy');
  s += cloud(420, 54, 0.42) + cloud(760, 40, 0.34, { opacity: 0.9 });
  s += alps(250, { w: 1200, seed: 8, height: 150 });
  s += hills(262, { w: 1200, seed: 9, amp: 22, trees: 8 });
  // calm meadow in the middle
  s += meadow(290, { w: 1200, h: 800, seed: 4, wave: 12, flowers: [T.brights[0], '#FFFFFF', T.brights[1]] });
  s += path('M330 380Q460 350 590 380M660 520Q800 490 930 520M300 640Q440 610 580 640', 'none', { ...stroke('#FFFFFF', 4), opacity: 0.35 });
  // top-left: the castle on its hill, Ember flying
  s += hill(190, 330, 380, 120, { flowers: true, seed: 2 });
  s += cobbleRoad(220, 338, 196, 218, { w0: 54, w1: 18, bend: -50 });
  s += castle(196, 222, 0.42, { gate: 'open', banner: T.brights[0], bannerEmblem: 'heart' });
  s += ember(372, 150, { pose: 'fly', s: 0.5, mood: 'joy', breath: 'hearts' });
  s += hotAirBalloon(560, 140, 0.36, { colors: [T.brights[0], '#FFFFFF', T.brights[1]] });
  // top-right: windmills and tulip fields, a balloon
  s += tulipField(840, 290, 370, 76, { seed: 3, slant: 60 });
  s += windmill(1080, 330, 0.5, { sails: 4, angle: 18 }) + windmill(930, 300, 0.32, { sails: 4, angle: 50, body: T.walls[3], roof: T.roofs[0] });
  s += hotAirBalloon(860, 150, 0.44, { colors: [T.brights[4], '#FFFFFF'], pattern: 'hearts', sandbags: 2 });
  s += hotAirBalloon(1010, 200, 0.28, { colors: [T.brights[3], '#FFF4C8'], pattern: 'zigzag' });
  // left edge: the old town
  s += timberHouse(70, 560, 0.62, { wall: T.plaster, boxes: [T.brights[0], '#FFFFFF'], roof: T.roofs[0] });
  s += gableHouse(58, 800, 0.62, { gable: 'step', wall: T.walls[1], boxes: [T.brights[0], '#FFFFFF'] });
  s += bakery(200, 790, 0.56, { awningA: T.brights[0] });
  s += cobbles(760, { w: 420, h: 800, seed: 5 });
  s += streetLamp(130, 772, 120, { basket: [T.brights[0], '#FFFFFF', T.brights[3]] });
  s += fountain(330, 786, 0.42, { tiers: 2, top: 'flower' });
  s += biscotti(230, 800, { s: 0.62, carry: 'baguette', pose: 'wave', mood: 'joy' });
  s += waddles(410, 800, { s: 0.72, pose: 'wave', mood: 'joy', carry: 'banner' });
  s += pigeonFlock(80, 610, 3, { s: 0.42, seed: 2 });
  s += clockTower(178, 560, 0.42, { roofShape: 'cone', hour: 10, minute: 10 });
  // right edge: the canal, bridge, boats and friends
  s += canal(690, 800, { x: 820, w: 400, wallH: 18, seed: 6 });
  s += bridge(1010, 744, 0.6, { flowers: [T.brights[0], T.brights[1]], lamps: 1 });
  s += gondola(1100, 790, 0.42, { cushion: T.brights[0], lantern: true });
  s += swanGroup(900, 784, 2, { s: 0.36, gap: 70, flip: true });
  s += gableHouse(1150, 690, 0.56, { gable: 'bell', wall: T.walls[3], shutters: T.shutters[4], boxes: [T.brights[3]] });
  s += carousel(1112, 560, 0.4, { a: T.brights[0], b: '#FFFFFF' });
  s += cafeTable(940, 600, 0.5, { parasol: [T.brights[2], '#FFFFFF'] }) + cafeChair(900, 600, 0.5, { cushion: T.brights[0] }) + cafeChair(980, 600, 0.5, { flip: true, cushion: T.brights[1] });
  s += flora(860, 680, { s: 0.6, mood: 'happy' });
  s += tock(1000, 680, { s: 0.56, pose: 'wave', mood: 'joy' });
  s += bicycle(780, 680, 0.42, { basket: 'flowers', frame: T.brights[2] });
  // bottom: tulips and ducklings
  s += tulipRow(470, 760, 790, 9, { s: 0.6 });
  s += ducklingLine(640, 740, 4, { s: 0.42, gap: 36 });
  s += bush(560, 700, 90, 50, { flowers: [T.brights[0], '#FFFFFF'] });
  s += sparkle(610, 230, 7) + sparkle(700, 420, 6, '#FFF3C8') + sparkle(480, 560, 6);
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
      castleTownDefs(),
      linear('ctbFace', [
        [0, '#BFE3FF'],
        [0.65, '#E6F4FF'],
        [1, '#FFF0E6'],
      ]),
    ) +
    rib(-1, T.brights[0]) +
    rib(1, '#8CC4FF') +
    scallops +
    circle(100, 92, 72, P.gold) +
    fill +
    circle(100, 92, 64, '#FFE89A', stroke(P.goldDeep, 4)) +
    circle(100, 92, 55, url('ctbFace'), stroke('#8FA6D9', 3.5)) +
    path('M54 96Q66 74 84 80Q100 66 116 80Q134 74 146 96Z', '#E3E8FF') +
    path('M50 126Q60 104 100 102Q140 104 150 126Q140 142 100 146Q60 142 50 126Z', '#AEE5A2') +
    castle(100, 108, 0.17, { banner: T.brights[0], bannerEmblem: 'heart' }) +
    hotAirBalloon(146, 62, 0.16, { colors: [T.brights[0], '#FFFFFF', T.brights[1]] }) +
    waddles(70, 140, { s: 0.3, pose: 'cheer', mood: 'joy', shadow: false, shield: false }) +
    ember(134, 140, { s: 0.22, pose: 'wave', mood: 'joy', shadow: false }) +
    sparkle(36, 40, 8, '#FFF3C8') +
    sparkle(170, 128, 7) +
    sparkle(28, 122, 6) +
    ellipse(70, 52, 14, 7, '#FFFFFF', { opacity: 0.55, transform: 'rotate(-30 70 52)' })
  );
}

export const badge: Sticker = { id: 'badge-ct', name: 'Castle Town Knight Medal', draw: badgeArt };
