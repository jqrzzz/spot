/**
 * Level 7 — Dragon-Boat Race.
 * Race day on the valley river. Two friendly dragon boats pull for the finish: the mint boat out
 * in front, its crew paddling hard to Ren's drum beat (Suki rows right behind him), and the pink
 * boat close behind. Neighbours cheer from the arched bridge and the far bank, Dumpling and Kumo
 * whoop on the near bank, a duck family paddles out of the way and Goldie leaps up to see who wins.
 * Practises counting (rowers, ducklings), colours, feelings, left & right, sizes, shapes and
 * patterns.
 */
import type { Level, Point } from '../../core/types.ts';
import type { Mood } from '../../art/kit.ts';
import { circle, darken, defs, ellipse, heart, lighten, mix, n, path, shine, sparkle, stroke } from '../../art/kit.ts';
import { ducklingLine, ducklingPoints, dumpling, goldie, kumo, ren, sparrow, suki } from './characters.ts';
import {
  V,
  archBridge,
  bamboo,
  blossomTree,
  bridgeDeckPoint,
  dragonBoat,
  grassTuft,
  house,
  kite,
  lanternPole,
  lanternString,
  lilyPad,
  meadow,
  mistyMountains,
  mooncake,
  place,
  reeds,
  river,
  sun,
  swirlCloud,
  teacup,
  teapot,
  valleyDefs,
  valleySky,
} from './props.ts';
import type { LanternOpts } from './props.ts';

/* ------------------------------------------------------------------ layout */

/** River centre line and width (top ≈ 263, bottom ≈ 499). */
const RIVER_Y = 381;
const RIVER_W = 236;

type Boat = [x: number, y: number, s: number];
/** The leading (mint) boat: waterline x, y, scale. */
const FRONT: Boat = [380, 462, 0.78];
/** The chasing (pink) boat. */
const BACK: Boat = [330, 350, 0.58];

/** Crew seats along each boat (boat-local x; the bow is +x). The fifth front rower is the difference. */
const FRONT_ROWERS = [36, -6, -48, -90, -132];
const BACK_ROWERS = [30, -26, -82];
/** Drummer and drum, near the bow. */
const DRUMMER_X = 96;
const DRUM_X = 68;

/** Character scale inside each boat. */
const FRONT_CS = 0.3;
const BACK_CS = 0.23;
/** Crew stand this far (boat-local) below the gunwale so only their top halves show. */
const CREW_DEPTH = 6;

/** Scene point of a boat-local point. */
const onBoat = (b: Boat, lx: number, ly: number): Point => [n(b[0] + lx * b[2]), n(b[1] + ly * b[2])];

/** Rower head centres for counting badges (front boat). */
const rowerPts = (count: number): Point[] =>
  FRONT_ROWERS.slice(0, count).map((lx) => {
    const [x, y] = onBoat(FRONT, lx, -34 + CREW_DEPTH);
    return [x, n(y - 120 * FRONT_CS)] as Point;
  });

/** Bridge over the far-bank inlet. */
const BRIDGE: Boat = [652, 276, 0.6];

/** Duck family paddling out of the way under the bridge (mama's waterline point; they swim right). */
const DUCKS: [number, number, number] = [756, 336, 0.64];
const DUCK_GAP = 28;
const duckPts = (count: number): Point[] => ducklingPoints(DUCKS[0], DUCKS[1] - 12, count, { s: DUCKS[2], mama: true, gap: DUCK_GAP });

/** Festival lantern rope across the top. */
const ROPE: [number, number, number, number, number] = [150, -4, 812, 14, 24];
const ROPE_S = 0.48;
const ROPE_LANTERNS: LanternOpts[] =
  [V.lanterns[0], V.lanterns[2], V.lanterns[4], V.lanterns[3], V.lanterns[1], V.lanterns[6]].map((color, i) => ({
    color,
    lit: true,
    glow: false,
    shape: (['round', 'oval', 'round', 'round', 'oval', 'round'] as const)[i],
    pattern: (['none', 'flower', 'waves', 'dots', 'none', 'zigzag'] as const)[i],
  }));

/** Characters on the near bank, the flying crane, the kite, Goldie and the far-bank tree. */
const DUMPLING: [number, number, number] = [98, 592, 0.74];
const KUMO: [number, number, number] = [716, 594, 0.6];
const FLYER: [number, number, number] = [196, 156, 0.4];
const KITE: [number, number, number] = [598, 136, 0.48];
const GOLDIE: [number, number, number] = [112, 336, 0.48];
const TREE: [number, number] = [356, 254];
/** The picnic mat on the near bank (centre). */
const MAT: [number, number] = [336, 552];

/* ------------------------------------------------------------------ local helpers */

/** Paddle in boat-local coords: grip near the rower's paws, blade dipping in behind. */
function paddle(lx: number): string {
  const d = `M${n(lx + 16)} -60L${n(lx - 14)} 12`;
  return path(d, 'none', stroke(V.woodLine, 7)) + path(d, 'none', stroke(V.wood, 3.6)) + ellipse(lx - 16, 16, 6, 12, V.wood, { ...stroke(V.woodLine, 2.4), transform: `rotate(22 ${n(lx - 16)} 16)` });
}

/** White splash where a paddle bites the water (boat-local). */
const splashAt = (lx: number): string => circle(lx - 28, 6, 4, '#FFFFFF') + circle(lx - 6, 4, 3, '#FFFFFF');

/** The water band hiding the bottom of a hull and the paddle blades (boat-local). */
function waterBand(color: string): string {
  const d = 'M-210 6Q-180 0 -150 6T-90 6T-30 6T30 6T90 6T150 6T210 6T270 6';
  return path(`${d}V36H-210Z`, color) + path(d, 'none', stroke('#FFFFFF', 3));
}

/** Barrel drum facing us on the deck, centred on (x, y) (scene). */
function drum(x: number, y: number, r: number, color: string): string {
  const ln = darken(color, 0.38);
  return (
    circle(x + r * 0.2, y + r * 0.06, r, darken(color, 0.14), stroke(ln, 2.2)) +
    circle(x, y, r, color, stroke(ln, 2.2)) +
    circle(x, y, r * 0.84, 'none', { stroke: V.gold, 'stroke-width': n(r * 0.14), 'stroke-dasharray': `0 ${n(r * 0.5)}`, 'stroke-linecap': 'round' }) +
    circle(x, y, r * 0.66, '#FFF4E0', stroke(darken('#FFF4E0', 0.25), 1.6)) +
    circle(x, y, r * 0.22, lighten(color, 0.3)) +
    shine(x - r * 0.35, y - r * 0.4, r * 0.22, r * 0.12)
  );
}

/** Two drumsticks raised in a drummer's paws (character-local, 'cheer' pose). */
function sticks(): string {
  const d = 'M-68 -116L-84 -150M68 -116L84 -150';
  return path(d, 'none', stroke(V.woodLine, 8)) + path(d, 'none', stroke(V.wood, 4.4)) + circle(-85, -152, 6.5, V.red, stroke(V.redDeep, 2)) + circle(85, -152, 6.5, V.red, stroke(V.redDeep, 2));
}

type Kind = 'panda' | 'red' | 'monkey';
interface CrewOpts {
  kind: Kind;
  scarf?: string;
  fur?: string;
  mood?: Mood;
  pose?: 'hold' | 'cheer' | 'wave';
  flip?: boolean;
  holding?: string;
}

/** One villager (panda cub, red panda or snow monkey) standing at scene (x, ground). */
function villager(x: number, ground: number, s: number, o: CrewOpts): string {
  const base = { s, pose: o.pose ?? 'hold', mood: o.mood ?? 'joy', scarf: o.scarf ?? false, shadow: false, flip: o.flip, holding: o.holding } as const;
  if (o.kind === 'panda') return dumpling(x, ground, { ...base, patch: o.fur });
  if (o.kind === 'red') return ren(x, ground, { ...base, fur: o.fur });
  return suki(x, ground, { ...base, fur: o.fur });
}

/**
 * A racing boat: crew (behind the hull), the boat, paddles + splashes, then the water band.
 * `crew` lists [boat-local x, villager]; the drummer stands at the bow behind the drum.
 */
function racingBoat(b: Boat, cs: number, o: { color: string; accent: string; water: string; crew: Array<[number, CrewOpts]>; drummer: CrewOpts; drumColor: string }): string {
  const [bx, by, bs] = b;
  const ground = (lx: number) => onBoat(b, lx, -34 + CREW_DEPTH);
  const [dx, dy] = ground(DRUMMER_X);
  let crew = villager(dx, dy, cs, { ...o.drummer, pose: 'cheer', holding: sticks() });
  for (const [lx, co] of [...o.crew].reverse()) {
    const [cx, cy] = ground(lx);
    crew += villager(cx, cy, cs, co);
  }
  const [tx, ty] = onBoat(b, DRUM_X, -50);
  crew += drum(tx, ty, 17 * bs, o.drumColor);
  let paddles = '';
  for (const [lx] of o.crew) paddles += paddle(lx) + splashAt(lx);
  return dragonBoat(bx, by, bs, { color: o.color, accent: o.accent, paddles: 0, water: false, crew, splash: true, mood: 'joy' }) + place(paddles + waterBand(o.water), bx, by, bs);
}

/** Picnic mat on the near bank (checked, or spotty when `spots`) with tea and mooncakes. */
function picnic(x: number, y: number, spots: boolean): string {
  const mat = '#FFAFC6';
  const outline = `M${x - 104} ${y + 20}L${x - 86} ${y - 20}H${x + 86}L${x + 104} ${y + 20}Z`;
  let a = path(outline, mat, stroke('#D98FA8', 3));
  if (spots) {
    for (const [fy, k, w] of [
      [-12, 5, 150],
      [0, 6, 172],
      [12, 6, 190],
    ] as const)
      for (let i = 0; i < k; i++) a += ellipse(x - w / 2 + (w * (i + 0.5)) / k, y + fy, 7, 4.4, '#FFFFFF', { opacity: 0.95 });
  } else {
    a += path(`M${x - 58} ${y - 20}L${x - 70} ${y + 20}M${x - 20} ${y - 20}L${x - 24} ${y + 20}M${x + 20} ${y - 20}L${x + 24} ${y + 20}M${x + 58} ${y - 20}L${x + 70} ${y + 20}M${x - 92} ${y - 7}H${x + 92}M${x - 98} ${y + 8}H${x + 98}`, 'none', { ...stroke('#FFFFFF', 4.4), opacity: 0.9 });
  }
  a += path(outline, 'none', stroke('#D98FA8', 3));
  a += mooncake(x - 64, y - 2, 12) + mooncake(x - 38, y + 2, 10, { pattern: 'petals', color: '#F7CE95' });
  a += teapot(x + 40, y - 2, 0.34, { color: '#9FD3C0', pattern: 'dots' }) + teacup(x + 74, y + 4, 0.56, { color: '#FFE0EC' });
  return a;
}

/* ------------------------------------------------------------------ level */

export const level7: Level = {
  id: 'lv-7',
  title: 'Dragon-Boat Race',
  findCount: 5,
  bigCount: 8,
  differences: [
    {
      id: 'goldie',
      kind: 'add',
      theme: 'nature',
      hit: { type: 'rect', x: 42, y: 284, w: 142, h: 104 },
      label: 'Goldie jumping or hiding?',
      say: 'The river is calm… and Goldie jumps up to watch!',
    },
    {
      id: 'kite',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'rect', x: 526, y: 106, w: 126, h: 60 },
      label: 'Pink kite or blue kite?',
      say: 'A pink fish kite… and a blue fish kite!',
    },
    {
      id: 'dumpling',
      kind: 'expression',
      theme: 'emotions',
      hit: { type: 'rect', x: 40, y: 418, w: 118, h: 100 },
      label: 'Cheering or heart eyes?',
      say: 'Dumpling is cheering… and full of love for the race!',
    },
    {
      id: 'flyer',
      kind: 'direction',
      theme: 'left-right',
      hit: { type: 'rect', x: 136, y: 118, w: 120, h: 62 },
      label: 'Crane flies left or right?',
      say: 'The crane flies this way… and that way!',
    },
    {
      id: 'rowers',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 248, y: 380, w: 166, h: 94 },
      label: '4 rowers and 5 rowers',
      say: 'Four rowers… and five rowers paddling hard!',
      count: { a: rowerPts(4), b: rowerPts(5) },
    },
    // big-kid set
    {
      id: 'ducklings',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 560, y: 294, w: 160, h: 58 },
      label: '3 ducklings and 5 ducklings',
      say: 'Three ducklings… and five ducklings swimming after Mama!',
      count: { a: duckPts(3), b: duckPts(5) },
    },
    {
      id: 'tree',
      kind: 'size',
      theme: 'size',
      hit: { type: 'rect', x: 282, y: 126, w: 148, h: 132 },
      label: 'Big tree or little tree?',
      say: 'A little blossom tree… and a big blossom tree!',
    },
    {
      id: 'mat',
      kind: 'pattern',
      theme: 'patterns',
      hit: { type: 'rect', x: MAT[0] - 110, y: MAT[1] - 26, w: 220, h: 56 },
      label: 'Checks or spots?',
      say: 'A checked picnic mat… and a spotty one!',
    },
    // replay extra
    {
      id: 'pole',
      kind: 'shape',
      theme: 'shapes',
      hit: { type: 'rect', x: 470, y: 500, w: 84, h: 76 },
      label: 'Round or tall lantern?',
      say: 'A round lantern… and a tall lantern!',
    },
  ],
  draw(c) {
    let s = defs(valleyDefs());

    /* sky and mountains */
    s += valleySky({ time: 'day' });
    s += sun(70, 66, 32, 'happy');
    s += swirlCloud(410, 70, 0.5, { opacity: 0.95 }) + swirlCloud(736, 118, 0.42, { flip: true, opacity: 0.9 });
    s += mistyMountains(222, { seed: 3, height: 0.6 });

    /* far bank: the village, a blossom tree, bamboo and cheering neighbours */
    s += meadow(214, { seed: 4, wave: 8, flowers: 0 });
    s += bamboo(18, 262, 150, { stalks: 2, seed: 3 });
    s += house(96, 252, 0.38, { storeys: 2 });
    s += house(232, 248, 0.32, { roof: '#79C2A8' });
    s += blossomTree(TREE[0], TREE[1], c.pick('tree', 0.4, 0.54), { flowers: 0, falling: 0, shadow: false });
    s += house(486, 248, 0.3, { roof: '#B9A2FF', windows: 'square' });
    s += bamboo(788, 264, 140, { stalks: 1, seed: 7, flip: true });
    s += villager(538, 262, 0.2, { kind: 'monkey', pose: 'wave', flip: true });

    /* the river, and the bridge over the inlet with its crowd */
    s += river(RIVER_Y, { width: RIVER_W, seed: 6, ripples: false });
    s += archBridge(BRIDGE[0], BRIDGE[1], BRIDGE[2], { lanterns: [V.lanterns[2], V.lanterns[0], V.lanterns[4]] });
    const [blx, bly] = bridgeDeckPoint(BRIDGE[0], BRIDGE[1], BRIDGE[2], 0.36);
    const [brx, bry] = bridgeDeckPoint(BRIDGE[0], BRIDGE[1], BRIDGE[2], 0.64);
    s += villager(blx, bly + 2, 0.24, { kind: 'panda', scarf: '#86DDB0', pose: 'cheer' });
    s += villager(brx, bry + 2, 0.24, { kind: 'red', scarf: '#FFD66B', pose: 'wave', flip: true, fur: '#F0B48C' });
    s += sparrow(748, 238, 0.42, { flip: true });
    for (const [x, y, w] of [
      [700, 410, 16],
      [150, 478, 14],
      [560, 330, 14],
      [604, 472, 18],
      [764, 344, 14],
      [478, 298, 12],
    ] as const)
      s += path(`M${x - w} ${y}q${w / 2} -6 ${w} 0t${w} 0`, 'none', { ...stroke('#FFFFFF', 2.6), opacity: 0.75 });

    s += lilyPad(628, 452, 0.62, { flower: '#FFC4D8', rot: 20 }) + lilyPad(724, 476, 0.5, { rot: 60 }) + lilyPad(166, 430, 0.5, { rot: 40 });

    /* the chasing pink boat */
    s += racingBoat(BACK, BACK_CS, {
      color: '#FFA9BE',
      accent: '#FFD66B',
      water: mix('#CFF5F3', '#A6E3EC', 0.8),
      drumColor: '#8EC8FF',
      drummer: { kind: 'panda', fur: '#6E6290' },
      crew: [
        [BACK_ROWERS[0], { kind: 'red', fur: '#F0B48C' }],
        [BACK_ROWERS[1], { kind: 'monkey', fur: '#D8C2B6' }],
        [BACK_ROWERS[2], { kind: 'panda' }],
      ],
    });

    /* the duck family paddles out of the way */
    s += ducklingLine(DUCKS[0], DUCKS[1], { count: c.pick('ducklings', 3, 5), s: DUCKS[2], mama: true, swim: true, gap: DUCK_GAP });

    /* Goldie leaps up to see who is winning */
    s += path(`M${GOLDIE[0] - 66} ${GOLDIE[1] + 46}q16 -8 32 0t32 0M${GOLDIE[0] - 6} ${GOLDIE[1] + 54}q12 -6 24 0t24 0`, 'none', { ...stroke('#FFFFFF', 3), opacity: 0.85 });
    if (c.on('goldie')) s += goldie(GOLDIE[0], GOLDIE[1], { s: GOLDIE[2], pose: 'jump', mood: 'joy', spots: 3 });

    /* the leading mint boat: Ren drums, Suki rows right behind him */
    const rowers: Array<[number, CrewOpts]> = [
      [FRONT_ROWERS[0], { kind: 'monkey', scarf: '#FF9EC4' }],
      [FRONT_ROWERS[1], { kind: 'panda', fur: '#7A6C96', scarf: '#FFD66B' }],
      [FRONT_ROWERS[2], { kind: 'red', fur: '#F0B48C', scarf: '#8EC8FF' }],
      [FRONT_ROWERS[3], { kind: 'panda', scarf: '#B9A2FF' }],
      [FRONT_ROWERS[4], { kind: 'monkey', fur: '#D8C2B6', scarf: '#FFAE6B' }],
    ];
    s += racingBoat(FRONT, FRONT_CS, {
      color: '#7FD3B0',
      accent: '#FFD66B',
      water: mix('#A6E3EC', '#88CFE4', 0.66),
      drumColor: V.red,
      drummer: { kind: 'red', scarf: '#86DDB0' },
      crew: rowers.slice(0, c.pick('rowers', 4, 5)),
    });

    /* the near bank */
    s += meadow(500, { seed: 11, wave: 6, flowers: 4 });
    s += reeds(206, 516, 0.5, { count: 4 }) + reeds(588, 518, 0.46, { count: 4, flip: true });
    s += picnic(MAT[0], MAT[1], c.on('mat'));
    s += lanternPole(484, 596, 92, { color: V.lanterns[0], lit: true, glow: false, shape: c.pick('pole', 'round', 'tall'), pattern: 'flower', s: 0.6 });
    s += grassTuft(176, 598, 0.9) + grassTuft(622, 596, 0.9) + grassTuft(784, 598, 0.8);
    s += kumo(KUMO[0], KUMO[1], { s: KUMO[2], pose: 'cheer', mood: 'joy', scarf: '#FF9EC4' });
    s += dumpling(DUMPLING[0], DUMPLING[1], { s: DUMPLING[2], pose: 'cheer', mood: c.pick('dumpling', 'joy', 'love'), scarf: V.red });
    if (c.on('dumpling')) s += heart(62, 452, 12, '#FF7F9E', stroke('#C2506E', 2.6)) + heart(98, 438, 14, '#FF9DB4', stroke('#C2506E', 2.6)) + heart(134, 452, 12, '#FF7F9E', stroke('#C2506E', 2.6));

    /* the sky: lanterns, the kite (held from the bridge) and a crane flying over */
    s += lanternString(...ROPE, ROPE_LANTERNS, { s: ROPE_S });
    s += kite(KITE[0], KITE[1], KITE[2], { shape: 'fish', color: c.pick('kite', '#FF9EC4', '#8EC8FF'), accent: '#FFFFFF', mood: 'joy', line: [brx - 16, bry - 24] });
    s += kumo(FLYER[0], FLYER[1], { s: FLYER[2], pose: 'fly', mood: 'joy', flip: c.on('flyer'), cap: '#FFAE6B' });
    s += sparkle(520, 214, 6, '#FFFFFF') + sparkle(290, 200, 5, '#FFFFFF');
    return s;
  },
  sticker: {
    id: 'st-lv-7',
    name: 'Drummer Ren',
    draw: () =>
      defs(valleyDefs()) +
      circle(100, 104, 84, '#DFF5EC', { opacity: 0.9 }) +
      ren(88, 184, { s: 0.8, pose: 'cheer', mood: 'joy', scarf: '#86DDB0', holding: sticks() }) +
      drum(152, 156, 28, V.red) +
      sparkle(30, 60, 8) +
      sparkle(172, 48, 7) +
      sparkle(26, 150, 6),
  },
};
