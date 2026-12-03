/**
 * Travel regions on the globe.
 *
 * Each region sits at a latitude/longitude and lists the worlds you can play there. A region
 * with no worlds yet shows a friendly "coming soon" postcard, so new adventures can be added
 * later by giving a region a world id (and nothing else has to change).
 *
 * Famous real places (the Eiffel Tower, Mount Fuji…) live inside regions: see places.ts. They
 * share the Destination shape, so `findRegion` and the region route treat them alike.
 */
import { addStrings, t } from '../core/i18n.ts';
import { PLACES, isPlace } from './places.ts';

export interface Region {
  id: string;
  /** Pin position on the globe, in degrees. */
  lat: number;
  lon: number;
  /** Ids of worlds that live here (see src/worlds/registry.ts). Empty = coming soon. */
  worlds: string[];
  /** Pin / card colour. */
  color: string;
  /** Short emoji-free picture hint for the coming-soon card (drawn by the globe screen). */
  motif: 'snow' | 'island' | 'canyon' | 'rainforest' | 'castle' | 'savanna' | 'lantern' | 'reef' | 'penguin';
}

export const REGIONS: Region[] = [
  { id: 'north-pole', lat: 84, lon: -20, worlds: ['frostlight', 'jingle-bell'], color: '#8EC5FF', motif: 'snow' },
  { id: 'wonder-isles', lat: -6, lon: -150, worlds: ['rainbow-valley', 'monster-pop'], color: '#FF9DC9', motif: 'island' },
  { id: 'north-america', lat: 42, lon: -102, worlds: ['sunset-canyon'], color: '#FFB37A', motif: 'canyon' },
  { id: 'south-america', lat: -12, lon: -60, worlds: ['rainforest-canopy'], color: '#7ACFA0', motif: 'rainforest' },
  { id: 'europe', lat: 49, lon: 12, worlds: ['castle-town'], color: '#B79BFF', motif: 'castle' },
  { id: 'africa', lat: 4, lon: 21, worlds: ['savanna-safari'], color: '#FFD66B', motif: 'savanna' },
  { id: 'asia', lat: 34, lon: 100, worlds: ['lantern-valley'], color: '#F47C8C', motif: 'lantern' },
  { id: 'oceania', lat: -25, lon: 134, worlds: ['coral-cove'], color: '#6FD6C8', motif: 'reef' },
  { id: 'antarctica', lat: -80, lon: 40, worlds: ['penguin-point'], color: '#C9D6FF', motif: 'penguin' },
];

/** Anything the balloon can fly to: a continent region, or a famous place inside one. */
export type Destination = Pick<Region, 'id' | 'lat' | 'lon' | 'worlds' | 'color'>;

/** Where a world lives: a place, else a region (worlds not placed anywhere fall back to the Wonder Isles). */
export function regionOfWorld(worldId: string): Destination {
  return PLACES.find((p) => p.worlds.includes(worldId)) ?? REGIONS.find((r) => r.worlds.includes(worldId)) ?? REGIONS[1];
}

/** A region by id — or a place, since a place with worlds opens just like a region does. */
export const findRegion = (id: string): Destination | undefined => REGIONS.find((r) => r.id === id) ?? PLACES.find((p) => p.id === id);
export const regionName = (r: Destination): string => t(isPlace(r) ? `place.${r.id}` : `region.${r.id}`);

addStrings({
  en: {
    'region.north-pole': 'North Pole',
    'region.wonder-isles': 'Wonder Isles',
    'region.north-america': 'North America',
    'region.south-america': 'South America',
    'region.europe': 'Europe',
    'region.africa': 'Africa',
    'region.asia': 'Asia',
    'region.oceania': 'Oceania',
    'region.antarctica': 'Antarctica',
    'globe.title': 'Where shall we travel?',
    'globe.comingSoon': 'Coming soon!',
    'globe.soonSay': '{region} is getting ready for you. Adventures are coming soon!',
    'globe.go': 'Let’s go!',
    'globe.flyTo': 'Fly to {region}',
    'globe.spin': 'Spin the globe and tap a place!',
    'region.worlds': 'Places to explore in {region}',
  },
  es: {
    'region.north-pole': 'Polo Norte',
    'region.wonder-isles': 'Islas Maravilla',
    'region.north-america': 'América del Norte',
    'region.south-america': 'América del Sur',
    'region.europe': 'Europa',
    'region.africa': 'África',
    'region.asia': 'Asia',
    'region.oceania': 'Oceanía',
    'region.antarctica': 'Antártida',
    'globe.title': '¿A dónde viajamos?',
    'globe.comingSoon': '¡Muy pronto!',
    'globe.soonSay': '{region} se está preparando para ti. ¡Pronto habrá aventuras!',
    'globe.go': '¡Vamos!',
    'globe.flyTo': 'Volar a {region}',
    'globe.spin': '¡Gira el mundo y toca un lugar!',
    'region.worlds': 'Lugares para explorar en {region}',
  },
});
