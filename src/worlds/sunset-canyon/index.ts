/**
 * Sunset Canyon — world definition.
 *
 * A warm pastel desert-canyon national park (North America on the travel globe): red-rock mesas,
 * arches and hoodoos glowing at sunrise and sunset, saguaros and prickly pears, a winding river for
 * rafting, geysers and rainbow hot springs, pine woods and a log cabin at the rim, hot-air balloons
 * and starry desert nights. Bramble the bison calf, Dusty the prairie dog, Juno the kit fox, Hoot
 * the burrowing owl and Sage the gecko live here with quail families, butterflies and jackrabbits.
 * Learning themes: desert colours, counting (cactus arms, pads, quail chicks, balloon stripes) and
 * critters (nature).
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
  id: 'sunset-canyon',
  name: 'Sunset Canyon',
  tagline: 'Desert colours, counting & critters',
  theme: { sky: ['#FFE6CF', '#FFD3DA'], accent: '#EE7F6A', deep: '#5A3550', path: '#FFFFFF' },
  music: 'canyon',
  cover,
  mapArt,
  levels: [level1, level2, level3, level4, level5, level6, level7, level8, level9, level10, level11],
  badge,
};

export default world;
