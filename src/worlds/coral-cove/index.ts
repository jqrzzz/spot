/**
 * Coral Cove — world definition.
 *
 * A sunny, magical reef off a little tropical lighthouse island (Oceania on the travel globe).
 * Shelby the sea turtle, Inky the octopus, Coral the reef fish, Pinch the crab, Marina the
 * seahorse and Splash the dolphin live here among pastel coral, kelp, shells and sunken
 * treasure. Learning themes: ocean colours, counting (arms, stripes, pearls, bubbles) and
 * sea creatures (nature).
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
  id: 'coral-cove',
  name: 'Coral Cove',
  tagline: 'Ocean colours, counting & sea creatures',
  theme: { sky: ['#C6F3EE', '#FFE4D8'], accent: '#F07A95', deep: '#22506A', path: '#FFFFFF' },
  // placeholder until a reef track is added
  music: 'reef',
  cover,
  mapArt,
  levels: [level1, level2, level3, level4, level5, level6, level7, level8, level9, level10, level11],
  badge,
};

export default world;
