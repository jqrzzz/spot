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

const world: World = {
  id: 'jingle-bell',
  name: 'Jingle Bell Village',
  tagline: 'Christmas counting, gifts & patterns',
  theme: { sky: ['#FFE1E6', '#E3F6EA'], accent: '#E8667B', deep: '#4A2F4F', path: '#FFFFFF' },
  music: 'jingle',
  cover,
  mapArt,
  levels: [],
  badge,
};

export default world;
