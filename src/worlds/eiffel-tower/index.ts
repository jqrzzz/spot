/**
 * Eiffel Tower — world definition.
 *
 * A pastel picture-book visit to the iron lattice tower by the river: a picnic on the long park
 * lawn with a carousel and party balloons, a sunset boat ride under arched stone bridges past the
 * riverside book stalls, and a twinkly night at a café among the painters' easels with fireworks
 * over the tower. Coco the fluffy poodle pup, who loves painting, shows the friends from Castle
 * Town around: Waddles, Biscotti, Flora, Tock and Ember. Learning themes: counting, colours,
 * patterns, size and left & right.
 */
import type { World } from '../../core/types.ts';
import { level1 } from './level-1.ts';
import { level2 } from './level-2.ts';
import { level3 } from './level-3.ts';
import { badge, cover, mapArt } from './cover.ts';

const world: World = {
  id: 'eiffel-tower',
  name: 'Eiffel Tower',
  tagline: 'Picnics, paintings & twinkly lights',
  theme: {
    sky: ['#E4DEFF', '#FFE8F1'],
    accent: '#A886E8',
    deep: '#3A2E6E',
    path: '#FFFFFF',
  },
  music: 'castle',
  cover,
  mapArt,
  levels: [level1, level2, level3],
  badge,
};

export default world;
