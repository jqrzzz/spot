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
import { badge, cover, mapArt } from './cover.ts';

const world: World = {
  id: 'rainforest-canopy',
  name: 'Rainforest Canopy',
  tagline: 'Jungle colours, patterns & animals',
  theme: { sky: ['#D2F5E2', '#FFF0D0'], accent: '#EE8158', deep: '#1E5847', path: '#FFFFFF' },
  music: 'jungle',
  cover,
  mapArt,
  levels: [],
  badge,
};

export default world;
