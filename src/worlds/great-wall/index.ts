/**
 * Great Wall of China — the long stone wall snaking over green mountain ridges, with crenellated
 * walkways and square watchtowers, drawn cute and pastel. Jinjin the golden pheasant chick shows
 * the friends from Lantern Festival Valley around: a morning walk and picnic on the wall, dragon
 * kites at sunset and an autumn full-moon festival with lanterns and mooncakes.
 */
import type { World } from '../../core/types.ts';
import { badge, cover, mapArt } from './cover.ts';
import { level1 } from './level-1.ts';
import { level2 } from './level-2.ts';
import { level3 } from './level-3.ts';

const world: World = {
  id: 'great-wall',
  name: 'Great Wall of China',
  tagline: 'Long walls, kites & mountain views',
  theme: { sky: ['#DDF1FF', '#F2FBE6'], accent: '#E8667B', deep: '#3F3A66', path: '#FFFFFF' },
  music: 'lantern',
  levels: [level1, level2, level3],
  cover,
  mapArt,
  badge,
};

export default world;
