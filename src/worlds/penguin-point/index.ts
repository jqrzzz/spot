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
 * Pictures are added later as level-1.ts … level-11.ts (ids pp-1 … pp-11) using the props in
 * `props.ts` and the cast in `characters.ts`.
 */
import type { World } from '../../core/types.ts';
import { badge, cover, mapArt } from './cover.ts';

const world: World = {
  id: 'penguin-point',
  name: 'Penguin Point',
  tagline: 'Icebergs, science & silly penguins',
  theme: { sky: ['#CDF1F7', '#FFE6DC'], accent: '#F7826F', deep: '#22456B', path: '#4FB3CF' },
  music: 'penguin',
  cover,
  mapArt,
  levels: [],
  badge,
};

export default world;
