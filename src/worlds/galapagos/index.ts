/**
 * Galápagos Islands — world definition.
 *
 * A famous-place mini-world on the travel globe (South America): volcanic islands with misty
 * green highlands and cloud caps, dark lava shores, tree cacti, white beaches and turquoise
 * bays full of sea lions, marine iguanas, bright red crabs, frigatebirds with red throat
 * pouches and dancing blue-footed boobies. Tito the gentle giant tortoise lives here and
 * welcomes the Rainforest Canopy friends (Mango, Snooze, Pepper, Bongo, Luna and Zip).
 *
 * Three pictures, level-1.ts … level-3.ts (ids ga-1 … ga-3), use the props in `props.ts`,
 * Tito and the island wildlife in `characters.ts`, the visitors from
 * `../rainforest-canopy/characters.ts` and a few sea creatures from `../coral-cove/characters.ts`.
 */
import type { World } from '../../core/types.ts';
import { level1 } from './level-1.ts';
import { level2 } from './level-2.ts';
import { level3 } from './level-3.ts';
import { badge, cover, mapArt } from './cover.ts';

const world: World = {
  id: 'galapagos',
  name: 'Galápagos Islands',
  tagline: 'Giant tortoises & blue-footed birds',
  theme: { sky: ['#CDF3EE', '#FFF0D8'], accent: '#3FA2E8', deep: '#1D4B5A', path: '#FFFFFF' },
  music: 'reef',
  cover,
  mapArt,
  levels: [level1, level2, level3],
  badge,
};

export default world;
