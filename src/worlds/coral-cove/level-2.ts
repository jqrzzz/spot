/**
 * Level 2 — The Sunken Treasure.
 * An old shipwreck rests on the reef floor. Its treasure chest has burst open, spilling coins and
 * gems onto the sand, and Pinch the crab stands guard with his claws up high. Shelby peeks over a
 * rock to see, Inky juggles pearls on a brain coral, a message in a bottle drifts down and an old
 * diver's helmet has become a home for a little sea plant.
 * Practises counting (gems, pearls) and colours.
 */
import type { Level, Point } from '../../core/types.ts';
import { circle, darken, defs, ellipse, g, lighten, n, path, sparkle, stroke } from '../../art/kit.ts';
import { coralFish, fishSchool, inky, pinch, shelby, tinyFish } from './characters.ts';
import {
  R,
  anchor,
  anemone,
  bottle,
  brainCoral,
  bubble,
  bubbleTrail,
  bubbles,
  branchCoral,
  chest,
  coin,
  diverHelmet,
  fanCoral,
  farReef,
  gem,
  kelp,
  oyster,
  pearl,
  reefDefs,
  reefRock,
  sand,
  scallop,
  seaGrass,
  spiralShell,
  starfish,
  tubeCoral,
  water,
} from './props.ts';

/* ------------------------------------------------------------------ layout */

/** Treasure chest: x, base, scale. */
const CH: [number, number, number] = [420, 494, 1.7];
const chestPt = (lx: number, ly: number): Point => [CH[0] + lx * CH[2], CH[1] + ly * CH[2]];
/** Gems on the coin mound (local chest coords). The fourth only appears in the changed picture. */
const GEMS: Array<[number, number, string]> = [
  [-30, -67, R.brights[0]],
  [2, -73, R.brights[2]],
  [33, -66, R.brights[4]],
];
const GEM_EXTRA: [number, number, string] = [-14, -93, R.brights[3]];

/** Inky's juggling arc. */
const JUG: [number, number, number] = [715, 340, 64];
const jugglePts = (count: number): Point[] => {
  const angs = count === 3 ? [-150, -90, -30] : [-150, -110, -70, -30];
  return angs.map((a) => [JUG[0] + Math.cos((a * Math.PI) / 180) * JUG[2], JUG[1] + Math.sin((a * Math.PI) / 180) * JUG[2]] as Point);
};

/* ------------------------------------------------------------------ the shipwreck */

/** The old sunken ship: a tilted wooden hull with portholes and a broken mast (sits behind the sand). */
function wreck(): string {
  const wood = '#E3BC9C';
  const deep = '#C99A7C';
  const ln = '#A0705A';
  const hull = 'M-20 448L-20 262Q40 250 120 252Q200 250 262 222Q300 204 328 174Q334 250 304 330Q284 392 270 448Z';
  let s = '';
  // broken mast + tattered flag (behind the hull)
  s += path('M118 256L196 70', 'none', stroke(ln, 16)) + path('M118 256L196 70', 'none', stroke(deep, 9));
  s += path('M150 150L210 176M164 120L188 128', 'none', stroke(ln, 9)) + path('M150 150L210 176M164 120L188 128', 'none', stroke(deep, 4));
  s += path('M192 84L246 98L232 110L250 122L186 106Z', '#F7B9CF', stroke(darken('#F7B9CF', 0.3), 3));
  s += circle(196, 66, 8, R.brass, stroke(R.brassDeep, 3));
  // hull body
  s += path(hull, wood, stroke(ln, 4));
  for (let k = 1; k <= 5; k++) {
    const yL = 262 + k * 32;
    const yR = 222 + k * 36;
    const xR = 326 - (yR - 174) * 0.22;
    s += path(`M-20 ${yL}Q120 ${yL - 4} ${n(xR)} ${yR}`, 'none', { ...stroke(ln, 2.6), opacity: 0.55 });
  }
  // deck rail
  s += path('M-20 262Q40 250 120 252Q200 250 262 222Q300 204 328 174', 'none', stroke(ln, 10)) + path('M-20 262Q40 250 120 252Q200 250 262 222Q300 204 328 174', 'none', stroke(lighten(wood, 0.25), 4));
  for (const [px, py] of [
    [10, 256],
    [60, 251],
    [176, 246],
    [236, 232],
  ])
    s += path(`M${px} ${py}V${py - 20}`, 'none', stroke(ln, 5));
  s += path('M4 238Q90 226 176 228Q220 224 240 214', 'none', stroke(ln, 4));
  // portholes
  for (const [px, py] of [
    [52, 306],
    [122, 304],
    [196, 292],
  ])
    s += circle(px, py, 15, R.brass, stroke(R.brassDeep, 3.5)) + circle(px, py, 9.5, '#86B9D6', stroke(R.brassDeep, 2)) + circle(px - 3, py - 3, 3, '#FFFFFF', { opacity: 0.7 });
  // a broken hole in the planks
  s += path('M92 380L110 360L124 372L140 352L158 370L170 362L176 398Q140 410 98 404Z', '#8E79B8', stroke(ln, 3));
  // draped seaweed
  s += path('M262 224Q270 252 258 276Q252 290 262 306', 'none', stroke(R.kelpLine, 7)) + path('M262 224Q270 252 258 276Q252 290 262 306', 'none', stroke(R.kelp, 3.5));
  s += path('M30 254Q40 276 28 296', 'none', stroke(R.kelpLine, 6)) + path('M30 254Q40 276 28 296', 'none', stroke(R.kelp, 3));
  // barnacles
  for (const [bx, by] of [
    [230, 330],
    [244, 344],
    [66, 360],
  ])
    s += circle(bx, by, 4, '#F4EEFF', stroke('#B0A3D6', 2));
  s += path('M10 300Q30 280 80 286', 'none', { ...stroke('#FFFFFF', 4), opacity: 0.35 });
  // underwater haze so the wreck sits back in the water
  s += path(hull, '#A6E3E6', { opacity: 0.22 });
  return g(s, { opacity: 0.94 });
}

/** A little coin pile on the sand. */
function coinPile(x: number, y: number): string {
  return ellipse(x, y + 4, 24, 5, '#5E6FB8', { opacity: 0.14 }) + coin(x - 12, y, 8) + coin(x + 10, y + 1, 8) + coin(x - 1, y - 7, 8);
}

/* ------------------------------------------------------------------ level */

export const level2: Level = {
  id: 'cc-2',
  title: 'The Sunken Treasure',
  findCount: 4,
  differences: [
    {
      id: 'anchor',
      kind: 'remove',
      theme: 'memory',
      hit: { type: 'rect', x: 24, y: 384, w: 156, h: 178 },
      label: 'Anchor and no anchor',
      say: 'Look by the old ship. A big anchor!',
    },
    {
      id: 'claws',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'rect', x: 514, y: 430, w: 182, h: 68 },
      label: 'Pink claws and blue claws',
      say: "Pinch's claws are pink… and blue!",
    },
    {
      id: 'gems',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 340, y: 304, w: 160, h: 102 },
      label: '3 gems and 4 gems',
      say: 'Three shiny gems… and four shiny gems!',
      count: {
        a: GEMS.map(([x, y]) => chestPt(x, y)),
        b: [GEM_EXTRA, ...GEMS].map(([x, y]) => chestPt(x, y)),
      },
    },
    {
      id: 'pearls',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 636, y: 250, w: 148, h: 78 },
      label: '3 pearls and 4 pearls',
      say: 'Inky juggles three pearls… and four pearls!',
      count: { a: jugglePts(3), b: jugglePts(4) },
    },
    // replay extras
    {
      id: 'bottle',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'circle', cx: 555, cy: 196, r: 72 },
      label: 'Green bottle and pink bottle',
      say: 'A message in a bottle! Green… and pink!',
    },
    {
      id: 'helmet-glass',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'circle', cx: 250, cy: 507, r: 56 },
      label: 'Blue glass and yellow glass',
      say: 'The old helmet has blue windows… and yellow ones!',
    },
  ],
  draw(c) {
    let s = defs(reefDefs());
    s += water({ seed: 12, rays: 5 });
    s += farReef(392, { color: '#A6D9E4', seed: 7, height: 66 });
    s += farReef(410, { color: '#9CD0DE', seed: 3, height: 34 });

    // the shipwreck, half buried
    s += wreck();
    s += sand(436, { seed: 14, wave: 12 });

    // edge gardens
    s += kelp(18, 560, 330, { seed: 4 });
    s += kelp(784, 560, 380, { seed: 9 }) + kelp(746, 470, 200, { seed: 2, color: R.mint });
    s += fanCoral(612, 440, 0.78, R.lilac, { flip: true });
    s += tubeCoral(560, 444, 0.55, R.coral, { tubes: 4 });
    s += branchCoral(345, 440, 0.6, '#9FD3FF');

    // Shelby peeks over a rock
    s += shelby(250, 446, { s: 1.0, pose: 'wave', mood: 'joy', look: 1, shadow: false, scarf: R.brights[2] });
    s += reefRock(244, 448, 190, 78, { moss: R.mint, holes: true });
    s += seaGrass(170, 448, 0.6, R.mint, 4);

    // treasure glow, the chest and its gems
    s += chest(CH[0], CH[1], CH[2], { open: true, gems: [], necklace: R.pearl });
    const gems = c.on('gems') ? [GEM_EXTRA, ...GEMS] : GEMS;
    for (const [gx, gy, col] of gems) {
      const [x, y] = chestPt(gx, gy);
      s += gem(x, y, (col === GEM_EXTRA[2] ? 13.5 : 11) * CH[2], col);
    }
    if (c.on('gems')) s += sparkle(chestPt(GEM_EXTRA[0], GEM_EXTRA[1])[0] + 30, chestPt(GEM_EXTRA[0], GEM_EXTRA[1])[1] - 14, 9);
    s += sparkle(334, 300, 8) + sparkle(512, 312, 6);

    // spilled treasure on the sand
    s += coinPile(352, 534) + coin(388, 516, 8) + coin(462, 522, 8) + coin(492, 508, 7);
    s += gem(424, 528, 10, R.brights[1]) + pearl(320, 512, 6) + pearl(332, 518, 5);
    s += oyster(470, 572, 0.55, { pearls: 1 });

    // Inky juggles on a brain coral
    s += brainCoral(722, 492, 1.18, R.peach);
    s += path(`M${JUG[0] - 66} ${JUG[1] - 18}Q${JUG[0]} ${JUG[1] - 104} ${JUG[0] + 66} ${JUG[1] - 18}`, 'none', { ...stroke('#FFFFFF', 3), opacity: 0.6, 'stroke-dasharray': '2 9', 'stroke-linecap': 'round' });
    s += inky(715, 426, { s: 0.82, pose: 'cheer', mood: 'joy', look: 0, bow: R.brights[0] });
    for (const [px, py] of jugglePts(c.pick('pearls', 3, 4))) s += pearl(px, py, 11);

    // the old diving helmet with a plant growing in it
    s += diverHelmet(250, 578, 1.08, { glass: c.pick('helmet-glass', '#9ED8F5', '#FFD54A'), plant: R.kelp });
    s += circle(286, 418, 7, R.kelp, stroke(R.kelpLine, 2.4)) + circle(264, 434, 6, R.mint, stroke(R.mintDeep, 2.4));

    // the anchor leans by the wreck
    if (!c.on('anchor')) s += anchor(95, 548, 1, { rot: -10, color: '#B4BCE8' });

    // Pinch guards the treasure, claws up proudly
    s += pinch(605, 560, { s: 0.9, pose: 'cheer', mood: 'joy', claw: c.pick('claws', '#FF8FAE', '#7FC2FF') });

    // front sand bits
    s += starfish(560, 584, 15, R.lemon, { rot: 14 }) + scallop(160, 586, 0.6, R.coral, { rot: -10 }) + spiralShell(372, 584, 0.6, R.lilac);
    s += seaGrass(318, 594, 0.6, R.mint, 4) + anemone(774, 600, 0.6, R.coral);

    // a message in a bottle drifts down
    s += bottle(555, 196, 1.5, { glass: c.pick('bottle', '#9EE6C4', '#FFB1CE'), rot: -18 });
    s += bubble(506, 150, 5) + bubble(520, 132, 3.5);

    // swimmers
    s += fishSchool(380, 132, { count: 4, color: R.lemon, s: 0.85, seed: 5, flip: true });
    s += coralFish(420, 262, { s: 0.55, mood: 'happy', flip: false });
    s += tinyFish(700, 140, 0.9, '#FFB3D1', { flip: true });

    // bubbles rising
    s += bubbleTrail(330, 286, 4, 0.9, 3) + bubbleTrail(64, 230, 3, 0.9, 6);
    s += bubbles(31, 7, { x: 600, y: 70, w: 180, h: 120 }, { min: 3, max: 7 });
    s += bubbles(17, 5, { x: 250, y: 160, w: 120, h: 100 }, { min: 3, max: 6 });
    return s;
  },
  sticker: {
    id: 'st-cc-2',
    name: 'Glitter Treasure Chest',
    draw: () =>
      defs(reefDefs()) +
      chest(100, 172, 1.32, { open: true, gems: [R.brights[0], R.brights[2], R.brights[4], R.brights[1]], necklace: R.pearl }) +
      coin(30, 172, 9) +
      coin(170, 170, 9) +
      coin(156, 182, 7) +
      gem(46, 182, 9, R.brights[3]) +
      pearl(178, 158, 7) +
      sparkle(34, 56, 9) +
      sparkle(170, 60, 8) +
      sparkle(100, 26, 6),
  },
};
