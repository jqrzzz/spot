/**
 * Hawaii’s Volcanoes — world definition.
 *
 * A famous-place trip to the volcano islands of Hawaii (North America on the travel globe, next
 * door to Sunset Canyon). Kiki the nēnē gosling shows the visiting canyon friends — Bramble,
 * Dusty, Juno, Hoot and Sage, all in their beach sun hats — around her home: broad shield
 * volcanoes, a safe glowing lava lake, a gentle lava flow steaming into the sea, black-sand
 * beaches with resting sea turtles, palms, giant tree ferns and rainbow waterfalls. Shelby the sea
 * turtle pops over from Coral Cove too. Three pictures at three times of day: sunrise at the
 * crater lookout, a sunny turtle beach and a starry cocoa party on the summit.
 */
import type { World } from '../../core/types.ts';
import { level1 } from './level-1.ts';
import { level2 } from './level-2.ts';
import { level3 } from './level-3.ts';
import { badge, cover, mapArt } from './cover.ts';

const world: World = {
  id: 'hawaii',
  name: 'Hawaii’s Volcanoes',
  tagline: 'Glowing lava, beaches & sea turtles',
  theme: { sky: ['#FFE0EA', '#FFF0DC'], accent: '#FF7F6B', deep: '#4A2F5C', path: '#FFFFFF' },
  music: 'reef',
  cover,
  mapArt,
  levels: [level1, level2, level3],
  badge,
};

export default world;
