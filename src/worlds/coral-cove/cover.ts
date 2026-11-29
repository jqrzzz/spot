/** Coral Cove — cover, map backdrop and world medal. */
import type { Sticker } from '../../core/types.ts';
import { P, circle, cloud, darken, defs, ellipse, linear, n, path, polar, radial, range, rect, sparkle, stroke, url } from '../../art/kit.ts';
import { coralFish, fishSchool, inky, marina, pinch, shelby, splash } from './characters.ts';
import {
  R,
  anemone,
  bubble,
  bubbleTrail,
  bubbles,
  branchCoral,
  brainCoral,
  chest,
  fanCoral,
  farReef,
  jellyfish,
  kelp,
  lightRays,
  lighthouseIsland,
  oyster,
  reefDefs,
  reefRock,
  sailboat,
  sand,
  scallop,
  seaGrass,
  spiralShell,
  starfish,
  sun,
  tubeCoral,
  urchin,
} from './props.ts';

/** Sky band, the sea surface line seen from the side, and the water below it. */
function splitSea(w: number, h: number, line: number, seed: number): string {
  let s = rect(0, 0, w, line + 20, 0, url('rfSky'));
  const k = Math.round(w / 50);
  let d = `M-10 ${line}`;
  for (let i = 0; i < k; i++) d += `q${n((w + 20) / k / 2)} ${i % 2 ? 7 : -7} ${n((w + 20) / k)} 0`;
  s += path(`${d}V${h + 10}H-10Z`, url('rfWater'));
  s += path(`M-10 ${line - 2}H${w + 10}V${line + 14}H-10Z`, '#E6FFFB', { opacity: 0.55 });
  s += path(d, 'none', stroke('#FFFFFF', 5));
  s += lightRays(seed, Math.round(w / 150), { w, h: h * 0.75, top: line + 4, opacity: 0.8 });
  return s;
}

/* ------------------------------------------------------------------ cover (800×600) */

export function cover(): string {
  let s = defs(
    reefDefs(),
    radial('ccSpot', [
      [0, '#FFFFFF', 0.6],
      [0.5, '#F2FFFB', 0.25],
      [1, '#E8FFFA', 0],
    ]),
  );
  s += splitSea(800, 600, 128, 4);
  // above the water: sun, clouds, island and a little boat
  s += sun(84, 54, 30, 'happy');
  s += cloud(300, 52, 0.5) + cloud(470, 34, 0.38, { opacity: 0.9 });
  s += lighthouseIsland(650, 132, 0.5, { palms: 2 });
  s += sailboat(196, 130, 0.42, { flag: R.gold, stripe: R.coral });
  // depth: far reef and a soft spotlight on the stage
  s += farReef(420, { color: '#A3D8E3', seed: 2, height: 70 });
  s += ellipse(400, 420, 330, 210, url('ccSpot'));
  s += sand(468, { seed: 4, wave: 14 });

  // left reef garden
  s += kelp(34, 520, 330, { seed: 3 }) + kelp(82, 500, 250, { seed: 6, color: R.mint });
  s += reefRock(120, 520, 190, 110, { moss: R.mint });
  s += fanCoral(70, 430, 0.9, R.lilac) + branchCoral(150, 420, 0.82, R.coral) + tubeCoral(200, 428, 0.6, R.lemon, { tubes: 4 });
  s += anemone(36, 560, 0.85, R.peach) + seaGrass(250, 520, 0.8, R.mint, 5);
  // right reef garden
  s += kelp(770, 520, 320, { seed: 8 }) + kelp(724, 500, 240, { seed: 1, color: R.mint });
  s += reefRock(690, 520, 200, 104, { fill: url('rfRock'), moss: '#C9F2DC', holes: true });
  s += brainCoral(640, 426, 0.72, R.lilac) + branchCoral(742, 420, 0.8, '#9FD3FF', { flip: true }) + tubeCoral(700, 418, 0.62, R.coral, { tubes: 5 });
  s += anemone(770, 566, 0.85, R.coral) + urchin(512, 520, 0.5, R.lilacDeep);

  // treasure on the sand
  s += chest(548, 500, 0.66, { open: true, gems: [R.brights[0], R.brights[2], R.brights[4], R.brights[1]], necklace: R.pearl });
  s += oyster(492, 580, 0.5, { pearls: 1 });

  // swimmers
  s += splash(592, 230, { s: 0.62, pose: 'jump', mood: 'joy' });
  s += fishSchool(400, 214, { count: 5, color: '#9FD3FF', s: 0.9 });
  s += fishSchool(230, 300, { count: 3, color: R.lemon, flip: true, s: 0.8, seed: 3 });
  s += coralFish(150, 236, { s: 0.75, flip: false, mood: 'happy' });
  s += jellyfish(720, 214, 0.55, '#FFB8D6', { spots: true });
  s += marina(300, 474, { s: 0.66, mood: 'joy', flower: R.brights[0] });

  // the friends on the sand
  s += inky(226, 590, { s: 0.92, pose: 'cheer', mood: 'joy', bow: R.brights[0] });
  s += shelby(400, 586, { s: 1.12, pose: 'wave', mood: 'joy', hat: R.lemon });
  s += pinch(590, 590, { s: 0.74, pose: 'wave', mood: 'happy' });
  s += starfish(690, 566, 24, R.coral, { rot: 12 }) + starfish(720, 584, 16, R.lemon, { arms: 5, rot: -20 });
  s += scallop(330, 584, 0.7, R.peach, { rot: -12 }) + spiralShell(112, 590, 0.6, R.lilac) + scallop(150, 584, 0.6, P.pink, { rot: 10 });

  s += bubbleTrail(470, 470, 4, 1.1, 2) + bubbleTrail(300, 440, 3, 0.9, 5);
  s += bubbles(9, 12, { x: 20, y: 160, w: 760, h: 240 }, { min: 3, max: 8, opacity: 0.85 });
  s += sparkle(560, 400, 9) + sparkle(612, 430, 6) + sparkle(520, 438, 5);
  return s;
}

/* ------------------------------------------------------------------ map backdrop (1200×800) */

export function mapArt(): string {
  let s = defs(
    reefDefs(),
    linear('cmFloor', [
      [0, '#FFF1DA'],
      [1, '#FFE2BC'],
    ]),
  );
  s += splitSea(1200, 800, 96, 8);
  // above the water
  s += sun(1110, 46, 26, 'happy');
  s += cloud(210, 40, 0.44) + cloud(820, 30, 0.34, { opacity: 0.9 });
  s += lighthouseIsland(960, 100, 0.42, { palms: 1 });
  s += sailboat(330, 98, 0.34, { flag: R.coral });
  // a calm middle: faint far reef and a soft sandy rise, with a few ripples
  s += farReef(650, { w: 1200, color: '#A9DCE6', seed: 6, height: 60 });
  s += sand(680, { w: 1200, h: 800, seed: 12, wave: 18 });
  s += path('M330 330Q450 300 570 330M650 470Q770 440 890 470M380 560Q500 530 620 560', 'none', { ...stroke('#FFFFFF', 4), opacity: 0.35 });

  // left edge garden
  s += kelp(30, 760, 520, { seed: 2 }) + kelp(96, 740, 380, { seed: 5, color: R.mint }) + kelp(160, 700, 240, { seed: 9 });
  s += reefRock(150, 760, 240, 120, { moss: R.mint });
  s += fanCoral(90, 652, 1, R.lilac) + branchCoral(190, 646, 0.9, R.coral) + tubeCoral(250, 660, 0.7, R.lemon, { tubes: 5 });
  s += brainCoral(300, 760, 0.8, R.peach) + seaGrass(360, 770, 0.9, R.mint);
  s += shelby(100, 400, { pose: 'swim', s: 0.62, mood: 'happy' });
  s += marina(250, 560, { s: 0.62, mood: 'happy' });
  s += fishSchool(240, 250, { count: 5, color: '#9FD3FF', s: 0.9, seed: 4 });
  s += starfish(410, 740, 22, R.coral, { rot: 10 }) + scallop(470, 770, 0.7, R.peach);

  // right edge garden
  s += kelp(1170, 760, 520, { seed: 7 }) + kelp(1106, 740, 360, { seed: 4, color: R.mint }) + kelp(1040, 700, 230, { seed: 11 });
  s += reefRock(1050, 760, 250, 120, { holes: true, moss: '#C9F2DC' });
  s += brainCoral(980, 656, 0.8, R.lilac) + branchCoral(1110, 648, 0.9, '#9FD3FF', { flip: true }) + tubeCoral(1040, 650, 0.66, R.coral);
  s += anemone(890, 770, 0.9, R.coral) + urchin(820, 770, 0.6);
  s += chest(950, 780, 0.6, { open: true, glow: true });
  s += splash(1030, 300, { s: 0.55, pose: 'jump', mood: 'joy', flip: true });
  s += coralFish(1080, 480, { s: 0.66, flip: true });
  s += jellyfish(880, 220, 0.5, '#FFB8D6', { spots: true });
  s += fishSchool(940, 400, { count: 3, color: R.lemon, flip: true, seed: 2, s: 0.8 });
  s += pinch(760, 790, { s: 0.6, pose: 'wave' }) + inky(560, 796, { s: 0.6, pose: 'wave', mood: 'joy' });
  s += oyster(680, 788, 0.55, { pearls: 2 });

  s += bubbles(21, 18, { x: 20, y: 140, w: 1160, h: 520 }, { min: 3, max: 9, opacity: 0.75 });
  s += bubble(600, 200, 7, 0.8) + bubble(620, 170, 5, 0.8);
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
      reefDefs(),
      linear('cbFace', [
        [0, '#DFFBF6'],
        [0.6, '#A9E9E6'],
        [1, '#8ED6E2'],
      ]),
    ) +
    rib(-1, R.coral) +
    rib(1, '#7FD3D8') +
    scallops +
    circle(100, 92, 72, P.gold) +
    fill +
    circle(100, 92, 64, '#FFE89A', stroke(P.goldDeep, 4)) +
    circle(100, 92, 55, url('cbFace'), stroke('#5FB3C4', 3.5)) +
    path('M50 124Q100 112 150 124Q140 142 100 146Q60 142 50 124Z', '#FFE7C2') +
    branchCoral(66, 134, 0.36, R.coral) +
    tubeCoral(136, 134, 0.32, R.lilac, { tubes: 3 }) +
    shelby(102, 92, { pose: 'swim', s: 0.36, mood: 'joy', shadow: false }) +
    starfish(100, 132, 11, R.lemon, { dots: false }) +
    bubble(140, 62, 6) +
    bubble(150, 46, 4) +
    sparkle(36, 40, 8, '#FFF3C8') +
    sparkle(170, 128, 7) +
    sparkle(28, 122, 6) +
    ellipse(70, 52, 14, 7, '#FFFFFF', { opacity: 0.55, transform: 'rotate(-30 70 52)' })
  );
}

export const badge: Sticker = { id: 'badge-cc', name: 'Coral Cove Shell Medal', draw: badgeArt };
