/**
 * Iceland’s Northern Lights — world definition.
 *
 * A pastel Iceland (on the travel globe, near Storybook Castle Town's continent): green sea cliffs
 * full of puffins and waterfalls, steaming geysers and hot pools, turf-roofed houses, fluffy-maned
 * little horses, black-sand shores, an ice lagoon with drifting icebergs and the dancing northern
 * lights. Lundi the puffin shows the visiting Castle Town friends around, all bundled up in
 * woolly hats and scarves.
 *
 * Three pictures, level-1.ts … level-3.ts (ids ic-1 … ic-3): a puffin-cliff morning, a geyser
 * valley at sunset and the northern lights by night. Props live in `props.ts`, Lundi and the
 * puffins in `characters.ts`.
 */
import type { World } from '../../core/types.ts';
import { level1 } from './level-1.ts';
import { level2 } from './level-2.ts';
import { level3 } from './level-3.ts';
import { badge, cover, mapArt } from './cover.ts';

const world: World = {
  id: 'iceland',
  name: 'Iceland’s Northern Lights',
  tagline: 'Puffins, geysers & dancing lights',
  theme: { sky: ['#D6E6FF', '#E8DDF8'], accent: '#FF8F6B', deep: '#2E3A6B', path: '#7FB6E8' },
  music: 'frost',
  cover,
  mapArt,
  levels: [level1, level2, level3],
  badge,
};

export default world;
