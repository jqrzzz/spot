import type { World } from '../core/types.ts';
import rainbowValley from './rainbow-valley/index.ts';
import monsterPop from './monster-pop/index.ts';
import frostlight from './frostlight/index.ts';
import jingleBell from './jingle-bell/index.ts';
import coralCove from './coral-cove/index.ts';
import penguinPoint from './penguin-point/index.ts';
import lanternValley from './lantern-valley/index.ts';
import savannaSafari from './savanna-safari/index.ts';
import castleTown from './castle-town/index.ts';
import rainforestCanopy from './rainforest-canopy/index.ts';
import sunsetCanyon from './sunset-canyon/index.ts';
import sydneyHarbour from './sydney-harbour/index.ts';
import niagaraFalls from './niagara-falls/index.ts';
import machuPicchu from './machu-picchu/index.ts';
import grandCanyon from './grand-canyon/index.ts';
import tajMahal from './taj-mahal/index.ts';
import iceland from './iceland/index.ts';
import mountFuji from './mount-fuji/index.ts';
import giza from './giza/index.ts';
import galapagos from './galapagos/index.ts';
import eiffelTower from './eiffel-tower/index.ts';
import hawaii from './hawaii/index.ts';
import greatWall from './great-wall/index.ts';
import venice from './venice/index.ts';
import kilimanjaro from './kilimanjaro/index.ts';

/** The worlds shown in the game, in display order. */
export const WORLDS: World[] = [
  rainbowValley, monsterPop, frostlight, jingleBell, coralCove, sunsetCanyon, rainforestCanopy, castleTown, savannaSafari, lanternValley, penguinPoint,
  // famous places (src/atlas/places.ts)
  giza, kilimanjaro, eiffelTower, venice, iceland, mountFuji, greatWall, tajMahal, machuPicchu, galapagos, grandCanyon, niagaraFalls, hawaii, sydneyHarbour,
];

export function findWorld(id: string): World | undefined {
  return WORLDS.find((w) => w.id === id);
}

export function findLevel(levelId: string): { world: World; index: number } | undefined {
  for (const world of WORLDS) {
    const index = world.levels.findIndex((l) => l.id === levelId);
    if (index >= 0) return { world, index };
  }
  return undefined;
}
