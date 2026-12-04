/**
 * Mount Fuji — a famous-place world (Asia on the travel globe).
 *
 * Stepping into the Mount Fuji postcard: the perfect snowy cone mirrored in a calm lake, cherry
 * blossoms and rowing boats, stripy pink flower fields with a sleek fast train gliding past, a
 * five-storey pagoda-style tower in soft silhouette, and a summer fireworks festival on the lake
 * shore. Pon the tanuki pup lives here; Dumpling, Ren, Kumo, Suki and Goldie visit from Lantern
 * Valley. Three pictures: `mf-1` … `mf-3`.
 */
import type { World } from '../../core/types.ts';
import { level1 } from './level-1.ts';
import { level2 } from './level-2.ts';
import { level3 } from './level-3.ts';
import { badge, cover, mapArt } from './cover.ts';

const world: World = {
  id: 'mount-fuji',
  name: 'Mount Fuji',
  tagline: 'Blossoms, lakes & a snowy mountain',
  theme: { sky: ['#D3ECFF', '#FFEAF3'], accent: '#EE7DB6', deep: '#33407A', path: '#FFFFFF' },
  music: 'lantern',
  cover,
  mapArt,
  levels: [level1, level2, level3],
  badge,
};

export default world;
