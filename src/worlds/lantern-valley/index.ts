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
import { badge, cover, mapArt } from './cover.ts';

const world: World = {
  id: 'lantern-valley',
  name: 'Lantern Festival Valley',
  tagline: 'Lights, patterns & mountain magic',
  theme: { sky: ['#FFE2EA', '#E2F1FF'], accent: '#E8667B', deep: '#4A2C52', path: '#FFFFFF' },
  music: 'lantern',
  cover,
  mapArt,
  levels: [],
  badge,
};

export default world;
