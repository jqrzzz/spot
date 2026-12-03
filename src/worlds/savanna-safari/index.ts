/**
 * Savanna Safari — world definition.
 *
 * A warm, pastel East-African-style savanna (Africa on the travel globe): golden grassland,
 * flat-topped acacias, a giant baobab with a little treehouse, a watering hole, a pink
 * flamingo lake, kopje rocks, termite mounds, a cosy lodge with woven baskets and patterned
 * textiles, a bright safari jeep and hot-air balloons, under big orange sunrises and sunsets
 * and starry nights. Kito the elephant calf, Zuri the giraffe, Jabari the lion cub, Ziggy the
 * zebra foal and Kiko the meerkat live here. Learning themes: counting herds and flocks,
 * big-and-small animals, patterns and the times of day.
 *
 * Levels `sa-1` … `sa-11` are drawn later from the props and characters in this folder.
 */
import type { World } from '../../core/types.ts';
import { badge, cover, mapArt } from './cover.ts';

const world: World = {
  id: 'savanna-safari',
  name: 'Savanna Safari',
  tagline: 'Big animals, counting & sunsets',
  theme: { sky: ['#FFEBC9', '#FFD6C6'], accent: '#EF8456', deep: '#5B3346', path: '#FFFFFF' },
  music: 'safari',
  cover,
  mapArt,
  levels: [],
  badge,
};

export default world;
