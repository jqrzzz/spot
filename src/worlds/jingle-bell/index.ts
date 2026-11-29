/**
 * Jingle Bell Village — world definition (made for Isabella).
 *
 * A snowy Christmas village of twinkle lights, gingerbread and wrapped presents. Santa, Sprout
 * the elf, Comet the reindeer fawn and Ginger the gingerbread kid live here, and the Frostlight
 * friends come to visit. Learning themes: counting, colours, patterns, shapes, matching and
 * kindness (giving and sharing).
 */
import type { World } from '../../core/types.ts';
import { badge, cover, mapArt } from './cover.ts';
import { level1 } from './level-1.ts';
import { level2 } from './level-2.ts';
import { level3 } from './level-3.ts';
import { level4 } from './level-4.ts';
import { level5 } from './level-5.ts';
import { level6 } from './level-6.ts';

const world: World = {
  id: 'jingle-bell',
  name: 'Jingle Bell Village',
  tagline: 'Christmas counting, gifts & patterns',
  theme: { sky: ['#FFE1E6', '#E3F6EA'], accent: '#E8667B', deep: '#4A2F4F', path: '#FFFFFF' },
  music: 'jingle',
  cover,
  mapArt,
  levels: [level1, level2, level3, level4, level5, level6],
  badge,
};

export default world;
