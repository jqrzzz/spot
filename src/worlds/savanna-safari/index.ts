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
 * Eleven pictures: `sa-1` … `sa-11`, drawn from the props and characters in this folder.
 */
import type { World } from '../../core/types.ts';
import { level1 } from './level-1.ts';
import { level2 } from './level-2.ts';
import { level3 } from './level-3.ts';
import { level4 } from './level-4.ts';
import { level5 } from './level-5.ts';
import { level6 } from './level-6.ts';
import { level7 } from './level-7.ts';
import { level8 } from './level-8.ts';
import { level9 } from './level-9.ts';
import { level10 } from './level-10.ts';
import { level11 } from './level-11.ts';
import { badge, cover, mapArt } from './cover.ts';

const world: World = {
  id: 'savanna-safari',
  name: 'Savanna Safari',
  tagline: 'Big animals, counting & sunsets',
  theme: { sky: ['#FFEBC9', '#FFD6C6'], accent: '#EF8456', deep: '#5B3346', path: '#FFFFFF' },
  music: 'safari',
  cover,
  mapArt,
  levels: [level1, level2, level3, level4, level5, level6, level7, level8, level9, level10, level11],
  badge,
};

export default world;
