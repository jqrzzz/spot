/**
 * Sydney Harbour — world definition.
 *
 * A famous-place mini-world (Oceania on the travel globe): a sunny harbour city with the big
 * steel arch bridge, the white sail roofs of the concert house on its point, green-and-cream
 * ferries, sailboats, a harbour beach with rock pools, and New Year fireworks. Hopper the
 * kangaroo joey shows the reef friends from Coral Cove around: Shelby the sea turtle, Inky the
 * octopus, Coral the reef fish, Pinch the crab and Splash the dolphin.
 *
 * Three pictures, level-1.ts … level-3.ts (ids sy-1 … sy-3), use the props in `props.ts` and
 * Hopper (plus pelicans and a kookaburra) in `characters.ts`.
 */
import type { World } from '../../core/types.ts';
import { level1 } from './level-1.ts';
import { level2 } from './level-2.ts';
import { level3 } from './level-3.ts';
import { badge, cover, mapArt } from './cover.ts';

const world: World = {
  id: 'sydney-harbour',
  name: 'Sydney Harbour',
  tagline: 'Ferries, beaches & fireworks',
  theme: { sky: ['#CBEBFF', '#FFE6D8'], accent: '#F27FA0', deep: '#24466E', path: '#FFFFFF' },
  music: 'reef',
  cover,
  mapArt,
  levels: [level1, level2, level3],
  badge,
};

export default world;
