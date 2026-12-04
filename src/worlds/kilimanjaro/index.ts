/**
 * Mount Kilimanjaro — world definition.
 *
 * A small famous-place world on the travel globe (Africa): three pictures that climb Africa's
 * tallest mountain, from a bright morning at the trailhead on the golden plains, through a misty
 * cloud forest full of colobus monkeys at sunset, to a sunrise party on the snowy summit among
 * glaciers and giant groundsels. Kibo the colobus monkey is the local guide; Kito, Zuri, Jabari,
 * Ziggy and Kiko visit from Savanna Safari.
 *
 * Pictures: level-1.ts … level-3.ts (ids ki-1 … ki-3), using `props.ts` and `characters.ts`.
 */
import type { World } from '../../core/types.ts';
import { level1 } from './level-1.ts';
import { level2 } from './level-2.ts';
import { level3 } from './level-3.ts';
import { badge, cover, mapArt } from './cover.ts';

const world: World = {
  id: 'kilimanjaro',
  name: 'Mount Kilimanjaro',
  tagline: 'Mountain trails, monkeys & snowy peaks',
  theme: { sky: ['#CFEAFF', '#FFE8D6'], accent: '#F2876E', deep: '#3B3874', path: '#8E80D8' },
  music: 'safari',
  cover,
  mapArt,
  levels: [level1, level2, level3],
  badge,
};

export default world;
