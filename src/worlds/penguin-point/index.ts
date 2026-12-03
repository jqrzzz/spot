/**
 * Penguin Point — world definition.
 *
 * The ocean edge of a polar continent (Antarctica on the travel globe) in crisp pastels: a
 * turquoise iceberg bay with arched icebergs, ice floes and caves, an emperor penguin colony and
 * a cosy research station with porthole huts, antennas, a weather vane, a snow tractor, solar
 * panels and a greenhouse dome. Flip the emperor chick explorer, his little sister Puddle,
 * Professor Pemberton the albatross, Squish the elephant seal pup and Breeze the humpback calf
 * live here under the midnight sun and the southern lights.
 *
 * Eleven pictures, level-1.ts … level-11.ts (ids pp-1 … pp-11), use the props in
 * `props.ts` and the cast in `characters.ts`.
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
  id: 'penguin-point',
  name: 'Penguin Point',
  tagline: 'Icebergs, science & silly penguins',
  theme: { sky: ['#CDF1F7', '#FFE6DC'], accent: '#F7826F', deep: '#22456B', path: '#4FB3CF' },
  music: 'penguin',
  cover,
  mapArt,
  levels: [level1, level2, level3, level4, level5, level6, level7, level8, level9, level10, level11],
  badge,
};

export default world;
