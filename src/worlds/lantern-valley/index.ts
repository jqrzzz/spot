/**
 * Lantern Festival Valley — world definition (Asia on the travel globe).
 *
 * A gentle pastel valley of misty mountains, bamboo groves, cherry blossoms, tea terraces and a
 * koi pond with a red arched bridge, where the village celebrates with paper lanterns, kites,
 * dumplings, dragon boats and fireworks under the full moon. Dumpling the panda cub, Ren the red
 * panda, Kumo the crane, Suki the snow monkey and Goldie the koi live here. Learning themes:
 * patterns (lanterns, kites), colours, counting (petals, koi, ducklings, dumplings) and nature.
 * Pictures `lv-1` … `lv-11` are added to `levels` as they are drawn.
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
  id: 'lantern-valley',
  name: 'Lantern Festival Valley',
  tagline: 'Lights, patterns & mountain magic',
  theme: { sky: ['#FFE2EA', '#E2F1FF'], accent: '#E8667B', deep: '#4A2C52', path: '#FFFFFF' },
  music: 'lantern',
  cover,
  mapArt,
  levels: [level1, level2, level3, level4, level5, level6, level7, level8, level9, level10, level11],
  badge,
};

export default world;
