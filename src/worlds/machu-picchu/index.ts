/**
 * Machu Picchu — the stone city on a green mountain saddle, high above the clouds, on the same
 * continent as the Rainforest Canopy. Lulu the fluffy baby llama welcomes the jungle friends
 * (Mango, Snooze, Pepper, Bongo, Luna and Zip) for three pictures: a sunny morning with the llamas
 * on the terraces, a golden-afternoon weaving market and a sunrise music party above the clouds.
 */
import type { World } from '../../core/types.ts';
import { badge, cover, mapArt } from './cover.ts';
import { level1 } from './level-1.ts';
import { level2 } from './level-2.ts';
import { level3 } from './level-3.ts';

const world: World = {
  id: 'machu-picchu',
  name: 'Machu Picchu',
  tagline: 'Llamas, stone steps & cloudy peaks',
  theme: { sky: ['#D6EEFF', '#F2FFF4'], accent: '#F0838F', deep: '#2E5A4A', path: '#FFFFFF' },
  music: 'jungle',
  levels: [level1, level2, level3],
  cover,
  mapArt,
  badge,
};

export default world;
