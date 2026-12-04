/**
 * Venice Canals — world definition.
 *
 * A famous-place mini-world in Europe: green-teal canals between tall pastel palazzi with
 * pointed windows, shutters and flower boxes, stepped footbridges, spiral-striped mooring poles
 * and sleek gondolas, a campo full of carnival masks and confetti, and a lantern-boat festival on
 * the lagoon under fireworks, with a soft domed skyline far away. Gilda the gondolier cat rows
 * her gondola with a long oar, and the Storybook Castle Town friends (Waddles, Biscotti, Flora,
 * Tock and Ember) come to visit. Three pictures (ids ve-1 … ve-3), from a quiet morning canal to
 * a sunny carnival square and a festive night on the lagoon.
 */
import type { World } from '../../core/types.ts';
import { level1 } from './level-1.ts';
import { level2 } from './level-2.ts';
import { level3 } from './level-3.ts';
import { badge, cover, mapArt } from './cover.ts';

const world: World = {
  id: 'venice',
  name: 'Venice Canals',
  tagline: 'Boats, bridges & carnival colours',
  theme: { sky: ['#D3F1EC', '#FFE4D4'], accent: '#EF7F8E', deep: '#38336E', path: '#FFFFFF' },
  music: 'castle',
  cover,
  mapArt,
  levels: [level1, level2, level3],
  badge,
};

export default world;
