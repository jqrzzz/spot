/**
 * Storybook Castle Town — world definition.
 *
 * A pastel storybook old town (the Europe region on the travel globe), loosely inspired by many
 * places without copying real landmarks: a hilltop castle with pennants, cobbled streets,
 * half-timbered houses with flower boxes, a market square with a fountain and stalls, a bakery,
 * a clock tower, windmills among tulip fields, canals with arched bridges and little boats,
 * café tables, a carousel, hot-air balloons and snowy alps far away. Waddles the duckling knight,
 * Biscotti the baker mouse, Flora the hedgehog flower seller, Tock the clockmaker owl and Ember the
 * tiny castle dragon live here. Learning themes: patterns (stripes, shutters, flags), shapes
 * (gables, windows, signs) and counting (flowers, flags, ducklings, loaves).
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
  id: 'castle-town',
  name: 'Storybook Castle Town',
  tagline: 'Patterns, shapes & storybook streets',
  theme: { sky: ['#DCEBFF', '#FFE6EE'], accent: '#E9799B', deep: '#3E3470', path: '#FFFFFF' },
  music: 'castle',
  cover,
  mapArt,
  levels: [level1, level2, level3, level4, level5, level6, level7, level8, level9, level10, level11],
  badge,
};

export default world;
