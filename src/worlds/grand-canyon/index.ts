/**
 * Grand Canyon — the vast canyon of the Sunset Canyon continent, with Ringo the ringtail.
 * Three pictures from dawn to dusk: a condor lookout on the rim at sunrise, the mule trail
 * switchbacks at noon, and the turquoise-falls fiesta deep in a side canyon at golden evening.
 */
import type { World } from '../../core/types.ts';
import { level1 } from './level-1.ts';
import { level2 } from './level-2.ts';
import { level3 } from './level-3.ts';
import { badge, cover, mapArt } from './cover.ts';

const world: World = {
  id: 'grand-canyon',
  name: 'Grand Canyon',
  tagline: 'Giant views, mule trails & condors',
  theme: { sky: ['#D6EEFB', '#FFE3D2'], accent: '#E8765F', deep: '#5A2F48', path: '#FFFFFF' },
  music: 'canyon',
  cover,
  mapArt,
  levels: [level1, level2, level3],
  badge,
};

export default world;
