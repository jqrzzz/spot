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
import { badge, cover, mapArt } from './cover.ts';

const world: World = {
  id: 'castle-town',
  name: 'Storybook Castle Town',
  tagline: 'Patterns, shapes & storybook streets',
  theme: { sky: ['#DCEBFF', '#FFE6EE'], accent: '#E9799B', deep: '#3E3470', path: '#FFFFFF' },
  music: 'castle',
  cover,
  mapArt,
  levels: [],
  badge,
};

export default world;
