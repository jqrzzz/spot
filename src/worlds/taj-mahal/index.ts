/**
 * Taj Mahal — "Gardens, peacocks & pink sunrises".
 *
 * A Lantern Valley trip to the white marble building with its big onion dome, four slim towers,
 * the long reflecting pool, fountains and rows of cypress trees, drawn cute and pastel.
 * Local mascot: Mira, a young peacock whose eye-spotted tail fan opens and closes.
 * Visiting friends: Dumpling, Ren, Kumo, Suki and Goldie (who lives in the long pool).
 *
 *  1. Peacock Garden Morning — a pink sunrise over the pool, fountains and flower beds.
 *  2. Kites over the River   — a breezy kite and marigold day on the terrace across the river.
 *  3. Moonlit Garden Party   — the finale: lanterns, fireworks, fireflies and the glowing dome.
 *
 * Art lives in props.ts (landmark, garden, river and festival props, tajDefs()) and
 * characters.ts (Mira and the parakeets).
 */
import type { World } from '../../core/types.ts';
import { level1 } from './level-1.ts';
import { level2 } from './level-2.ts';
import { level3 } from './level-3.ts';
import { badge, cover, mapArt } from './cover.ts';

const world: World = {
  id: 'taj-mahal',
  name: 'Taj Mahal',
  tagline: 'Gardens, peacocks & pink sunrises',
  theme: { sky: ['#FFDDEA', '#E4F1FF'], accent: '#E8738F', deep: '#3E3266', path: '#FFFFFF' },
  music: 'lantern',
  cover,
  mapArt,
  levels: [level1, level2, level3],
  badge,
};

export default world;
