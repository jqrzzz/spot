/**
 * Rainforest Canopy — world definition.
 *
 * A lush pastel rainforest in South America on the travel globe: misty mountains and waterfalls,
 * a layered canopy of giant leaves and vines, treehouses joined by rope bridges, a misty river
 * with a little wooden boat, giant lily pads, orchids, tropical fruit, rain showers, rainbows and
 * fireflies at night. Mango the toucan, Snooze the sloth, Pepper the tree frog, Bongo the
 * capybara, Luna the jaguar cub and Zip the hummingbird live here. Learning themes: jungle
 * colours, patterns (wings, spots, beaks, weaving) and animals (nature).
 *
 * Levels (ra-1 … ra-11) are added later; this file only wires up the foundation.
 */
import type { World } from '../../core/types.ts';
import { level1 } from './level-1.ts';
import { level2 } from './level-2.ts';
import { level3 } from './level-3.ts';
import { level4 } from './level-4.ts';
import { level5 } from './level-5.ts';
import { level6 } from './level-6.ts';
import { level7 } from './level-7.ts';
import { level8 } from './level-8.ts';
import { level9 } from './level-9.ts';
import { level10 } from './level-10.ts';
import { level11 } from './level-11.ts';
import { badge, cover, mapArt } from './cover.ts';

const world: World = {
  id: 'rainforest-canopy',
  name: 'Rainforest Canopy',
  tagline: 'Jungle colours, patterns & animals',
  theme: { sky: ['#D2F5E2', '#FFF0D0'], accent: '#EE8158', deep: '#1E5847', path: '#FFFFFF' },
  music: 'jungle',
  cover,
  mapArt,
  levels: [level1, level2, level3, level4, level5, level6, level7, level8, level9, level10, level11],
  badge,
};

export default world;
