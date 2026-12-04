/**
 * Niagara Falls — world definition.
 *
 * A famous place on the North American continent: the wide horseshoe-shaped falls thundering
 * into a misty gorge, with rainbows in the spray, a little viewing boat, green parkland with a
 * giant flower clock, gulls, and a tall viewing tower in soft silhouette. Chip the beaver kit
 * shows the Sunset Canyon friends (Bramble, Dusty, Juno, Hoot and Sage) around on their trip.
 *
 * Three pictures, level-1.ts … level-3.ts (ids nf-1 … nf-3), use the props in `props.ts`, Chip
 * and the gulls in `characters.ts`, and the visiting cast from `../sunset-canyon/characters.ts`.
 */
import type { World } from '../../core/types.ts';
import { level1 } from './level-1.ts';
import { level2 } from './level-2.ts';
import { level3 } from './level-3.ts';
import { badge, cover, mapArt } from './cover.ts';

const world: World = {
  id: 'niagara-falls',
  name: 'Niagara Falls',
  tagline: 'Roaring water, mist & rainbows',
  theme: { sky: ['#C9ECFB', '#E6F8F1'], accent: '#3FB8C9', deep: '#24466E', path: '#5BBFD6' },
  music: 'canyon',
  cover,
  mapArt,
  levels: [level1, level2, level3],
  badge,
};

export default world;
