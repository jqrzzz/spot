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
  levels: [],
  badge,
};

export default world;
