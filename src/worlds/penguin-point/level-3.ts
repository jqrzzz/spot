/**
 * Level 3 — Research Station Lab.
 * Professor Pemberton's research station on a sunny polar morning. A weather balloon sails up
 * into the sky while the Professor points the way and Flip, clipboard in flipper, notes down the
 * readings: the big outdoor thermometer, the weather vane, the striped windsock and the solar
 * panels humming in the sun beside the coral porthole hut and the lemon pod hut.
 * Practises colours, counting, shapes, weather, left & right and size.
 */
import type { Level, Point } from '../../core/types.ts';
import { defs, sparkle } from '../../art/kit.ts';
import { flip, pemberton } from './characters.ts';
import {
  PN,
  antennaMast,
  bay,
  clipboard,
  cloud,
  crates,
  drums,
  farBergs,
  farRange,
  footprints,
  greenhouse,
  podHut,
  polarDefs,
  polarSky,
  researchHut,
  researchHutPortholes,
  skis,
  snowDrift,
  snowGround,
  solarPanelPoints,
  solarPanels,
  streakCloud,
  sun,
  thermometer,
  weatherBalloon,
  weatherVane,
  windsock,
} from './props.ts';

/* ------------------------------------------------------------------ layout */

const HZ = 196;
const GROUND = 246;

/** The weather balloon going up (balloon centre, scale). */
const BALLOON: [number, number, number] = [440, 86, 0.9];
/** Main research hut (x, base, scale) and its porthole windows. */
const HUT: [number, number, number] = [254, 376, 0.94];
const portPts = (count: number): Point[] => researchHutPortholes(HUT[0], HUT[1], HUT[2], count).map(([x, y]) => [x, y] as Point);
/** Weather vane, windsock, pod hut. */
const VANE: [number, number, number] = [542, 336, 1];
const SOCK: [number, number, number] = [758, 352, 0.9];
const POD: [number, number, number] = [624, 322, 0.62];
/** Solar panels (x, base, scale). */
const PANELS: [number, number, number] = [652, 460, 0.74];
const panelPts = (count: number): Point[] => solarPanelPoints(PANELS[0], PANELS[1], PANELS[2], count).map(([x, y]) => [x, y] as Point);
/** The big outdoor thermometer (x, base, scale). */
const THERMO: [number, number, number] = [78, 564, 1.2];
/** Flip and the Professor (ground point, scale). */
const FLIP: [number, number, number] = [236, 584, 1.15];
const PROF: [number, number, number] = [404, 592, 0.92];

/* ------------------------------------------------------------------ level */

export const level3: Level = {
  id: 'pp-3',
  title: 'Research Station Lab',
  findCount: 4,
  bigCount: 6,
  differences: [
    {
      id: 'balloon',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'circle', cx: BALLOON[0], cy: BALLOON[1], r: 52 },
      label: 'Pink or yellow balloon?',
      say: 'The weather balloon is pink… and yellow!',
    },
    {
      id: 'panels',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 540, y: 392, w: 224, h: 74 },
      label: '3 panels and 4 panels',
      say: 'Three solar panels… and four solar panels!',
      count: { a: panelPts(3), b: panelPts(4) },
    },
    {
      id: 'windsock',
      kind: 'shape',
      theme: 'weather',
      hit: { type: 'rect', x: 674, y: 220, w: 102, h: 100 },
      label: 'Windy or floppy windsock?',
      say: 'The windsock flies in the wind… and now it flops down!',
    },
    {
      id: 'goggles',
      kind: 'position',
      theme: 'position',
      hit: { type: 'circle', cx: FLIP[0], cy: 454, r: 52 },
      label: 'Goggles up or goggles down?',
      say: "Flip's goggles are up… and down over his eyes!",
    },
    {
      id: 'vane',
      kind: 'direction',
      theme: 'left-right',
      hit: { type: 'rect', x: 456, y: 150, w: 172, h: 84 },
      label: 'Vane points left or right?',
      say: 'The weather vane points this way… and that way!',
    },
    {
      id: 'thermo',
      kind: 'size',
      theme: 'weather',
      hit: { type: 'rect', x: 46, y: 382, w: 62, h: 148 },
      label: 'Thermometer low or high?',
      say: 'The thermometer is low… and high! Brrr… and warmer!',
    },
    // replay extra
    {
      id: 'portholes',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 178, y: 262, w: 186, h: 64 },
      label: '3 portholes and 4 portholes',
      say: 'Three round windows… and four round windows!',
      count: { a: portPts(3), b: portPts(4) },
    },
  ],
  draw(c) {
    let s = defs(polarDefs());

    /* sky, far mountains and a strip of the bay */
    s += polarSky(HZ);
    s += streakCloud(250, 40, 200, { opacity: 0.85 }) + streakCloud(640, 76, 260) + cloud(700, 30, 0.34) + cloud(300, 118, 0.3, { opacity: 0.85 });
    s += sun(84, 70, 30, { mood: 'joy' });
    s += farRange(HZ, { seed: 12, height: 70 });
    s += bay(HZ + 4, { wavelets: 4, seed: 6 });
    s += farBergs(HZ + 4, { seed: 9, count: 4 });

    /* the weather balloon sails up */
    s += weatherBalloon(BALLOON[0], BALLOON[1], BALLOON[2], { color: c.pick('balloon', '#FFB5CF', '#FFE08A'), string: 52, box: PN.blue, mood: 'joy' });

    /* the station ground */
    s += snowGround(GROUND, { seed: 14, wave: 10, foam: true });
    s += antennaMast(42, 336, 214, { stripes: 4, dishColor: PN.lemon });
    s += greenhouse(436, 298, 0.36, { plants: [PN.brights[0], PN.brights[1], PN.brights[3]] });
    s += podHut(POD[0], POD[1], POD[2], { color: PN.lemon, windows: 2, door: PN.hut });
    s += weatherVane(VANE[0], VANE[1], VANE[2], { dir: c.on('vane') ? 'left' : 'right', figure: 'penguin', cupColor: PN.brights[2] });
    s += windsock(SOCK[0], SOCK[1], SOCK[2], { dir: 'left', droop: c.pick('windsock', 0, 0.92), bands: 5 });

    /* the main porthole hut */
    s += researchHut(HUT[0], HUT[1], HUT[2], { portholes: c.pick('portholes', 3, 4), chimney: 3, sign: 'snowflake', signColor: PN.blue, lamp: 'on', dish: true, icicles: 5 });
    s += skis(392, 382, 0.56, { color: PN.brights[4] });

    /* solar panels, supplies and footprints */
    s += solarPanels(PANELS[0], PANELS[1], PANELS[2], { panels: c.pick('panels', 3, 4) });
    s += footprints(300, 410, 470, 520, 6, {});
    s += snowDrift(520, 520, 90, 24);
    s += crates(588, 590, 0.56, { count: 3 });
    s += drums(730, 588, 0.6, { count: 2, colors: [PN.blue, PN.mint] });

    /* the big thermometer */
    s += thermometer(THERMO[0], THERMO[1], THERMO[2], { level: c.pick('thermo', 0.22, 0.78), mood: 'happy' });

    /* the scientists */
    s += pemberton(PROF[0], PROF[1], { s: PROF[2], pose: 'wave', mood: 'joy', look: 0.4, cap: PN.mint, bowTie: PN.hut, marks: 2 });
    s += flip(FLIP[0], FLIP[1], { s: FLIP[2], pose: 'hold', mood: 'happy', look: 1, goggles: c.pick('goggles', 'up', 'down'), holding: clipboard(0, -42, 0.95, { color: PN.wood, marks: 2, rot: 6 }) });

    s += sparkle(500, 270, 7) + sparkle(150, 420, 6) + sparkle(470, 440, 6) + sparkle(720, 520, 6) + sparkle(330, 140, 6);
    return s;
  },
  sticker: {
    id: 'st-pp-3',
    name: 'Up-Up Balloon',
    draw: () =>
      defs(polarDefs()) +
      weatherBalloon(126, 60, 0.98, { color: '#FFB5CF', string: 34, box: PN.blue, mood: 'joy' }) +
      snowDrift(78, 192, 130, 26, { sparkle: false }) +
      flip(70, 190, { s: 0.6, pose: 'wave', mood: 'joy', shadow: false, holding: clipboard(0, -42, 0.95, { marks: 2, rot: 6 }) }) +
      sparkle(40, 36, 9, '#FFF3C8') +
      sparkle(182, 120, 7) +
      sparkle(26, 106, 6),
  },
};
