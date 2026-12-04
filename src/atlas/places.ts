/**
 * Famous real-world places on the globe.
 *
 * A place is a small "postcard" pin inside a continent region. It has the same shape as a region
 * (lat/lon, `worlds`, colour), so it can grow into a real destination later: give it a world id
 * in `worlds` and its postcard shows that world and a "Let's go!" button, the balloon flies there
 * and `#/p/<pid>/r/<placeId>` lists its worlds — exactly like a region. Nothing else has to change.
 *
 * Postcard pictures and pin glyphs are drawn in src/atlas/postcards.ts.
 */
import { addStrings, t } from '../core/i18n.ts';
import type { Destination } from './regions.ts';

export interface Place extends Destination {
  /** The continent region this place belongs to (an id in REGIONS). */
  region: string;
}

export const PLACES: Place[] = [
  { id: 'giza', region: 'africa', lat: 29.98, lon: 31.13, worlds: ['giza'], color: '#FFCF70' },
  { id: 'kilimanjaro', region: 'africa', lat: -3.07, lon: 37.35, worlds: ['kilimanjaro'], color: '#FFB98E' },
  { id: 'eiffel-tower', region: 'europe', lat: 48.86, lon: 2.29, worlds: ['eiffel-tower'], color: '#C9B2FF' },
  { id: 'venice', region: 'europe', lat: 45.44, lon: 12.33, worlds: ['venice'], color: '#8FD3F5' },
  { id: 'iceland', region: 'europe', lat: 64.9, lon: -18.6, worlds: ['iceland'], color: '#9FA9FF' },
  { id: 'mount-fuji', region: 'asia', lat: 35.36, lon: 138.73, worlds: ['mount-fuji'], color: '#FFA8C5' },
  { id: 'great-wall', region: 'asia', lat: 40.43, lon: 116.57, worlds: ['great-wall'], color: '#FFC08A' },
  { id: 'taj-mahal', region: 'asia', lat: 27.17, lon: 78.04, worlds: ['taj-mahal'], color: '#F7B5E0' },
  { id: 'machu-picchu', region: 'south-america', lat: -13.16, lon: -72.55, worlds: ['machu-picchu'], color: '#94DDA6' },
  { id: 'galapagos', region: 'south-america', lat: -0.8, lon: -91.1, worlds: ['galapagos'], color: '#7FDCC0' },
  { id: 'grand-canyon', region: 'north-america', lat: 36.1, lon: -112.1, worlds: ['grand-canyon'], color: '#FFA98A' },
  { id: 'niagara-falls', region: 'north-america', lat: 43.08, lon: -79.07, worlds: ['niagara-falls'], color: '#9CC9FF' },
  { id: 'hawaii', region: 'north-america', lat: 19.4, lon: -155.3, worlds: ['hawaii'], color: '#FF9F9F' },
  { id: 'sydney-harbour', region: 'oceania', lat: -33.86, lon: 151.21, worlds: ['sydney-harbour'], color: '#7FDDD2' },
];

export const findPlace = (id: string): Place | undefined => PLACES.find((p) => p.id === id);
export const isPlace = (d: Destination): d is Place => 'region' in d;
export const placesIn = (regionId: string): Place[] => PLACES.filter((p) => p.region === regionId);
export const placeName = (p: Place): string => t(`place.${p.id}`);
/** A short line the voice reads when the postcard opens. */
export const placeTeaser = (p: Place): string => t(`place.${p.id}.say`);

addStrings({
  en: {
    'place.giza': 'Pyramids of Giza',
    'place.giza.say': 'Long, long ago, people built these giant pyramids in the desert sand of Egypt!',
    'place.kilimanjaro': 'Mount Kilimanjaro',
    'place.kilimanjaro.say': 'Mount Kilimanjaro is the tallest mountain in Africa, and it has snow on top!',
    'place.eiffel-tower': 'Eiffel Tower',
    'place.eiffel-tower.say': 'The Eiffel Tower in Paris twinkles with sparkly lights at night!',
    'place.venice': 'Venice Canals',
    'place.venice.say': 'In Venice the streets are made of water, so everybody rides in boats!',
    'place.iceland': 'Iceland’s Northern Lights',
    'place.iceland.say': 'In Iceland, green and purple lights dance across the night sky!',
    'place.mount-fuji': 'Mount Fuji',
    'place.mount-fuji.say': 'Mount Fuji wears a snowy hat! It is the tallest mountain in Japan.',
    'place.great-wall': 'Great Wall of China',
    'place.great-wall.say': 'The Great Wall of China is so long, it wiggles over mountain after mountain!',
    'place.taj-mahal': 'Taj Mahal',
    'place.taj-mahal.say': 'The Taj Mahal in India is made of white stone that glows pink at sunrise!',
    'place.machu-picchu': 'Machu Picchu',
    'place.machu-picchu.say': 'Machu Picchu is a stone city way up in the clouds, and llamas live there too!',
    'place.galapagos': 'Galápagos Islands',
    'place.galapagos.say': 'Giant tortoises and birds with bright blue feet live on the Galápagos Islands!',
    'place.grand-canyon': 'Grand Canyon',
    'place.grand-canyon.say': 'A river took millions of years to carve the giant Grand Canyon!',
    'place.niagara-falls': 'Niagara Falls',
    'place.niagara-falls.say': 'Niagara Falls roars and splashes, and makes rainbows in the mist!',
    'place.hawaii': 'Hawaii’s Volcanoes',
    'place.hawaii.say': 'In Hawaii, volcanoes make brand new land out of glowing lava!',
    'place.sydney-harbour': 'Sydney Harbour',
    'place.sydney-harbour.say': 'Boats sail under a great big bridge in sunny Sydney Harbour!',
    'place.soon': '{place}, coming soon',
    'place.soonSay': 'An adventure here is coming soon!',
    'place.postcard': 'A postcard from {place}',
    'place.listen': 'Listen again',
  },
  es: {
    'place.giza': 'Pirámides de Guiza',
    'place.giza.say': '¡Hace muchísimo tiempo, construyeron estas pirámides gigantes en la arena del desierto de Egipto!',
    'place.kilimanjaro': 'Monte Kilimanjaro',
    'place.kilimanjaro.say': '¡El Kilimanjaro es la montaña más alta de África y tiene nieve en la cima!',
    'place.eiffel-tower': 'Torre Eiffel',
    'place.eiffel-tower.say': '¡La Torre Eiffel de París brilla con lucecitas por la noche!',
    'place.venice': 'Canales de Venecia',
    'place.venice.say': '¡En Venecia las calles son de agua, así que todos van en barca!',
    'place.iceland': 'Auroras de Islandia',
    'place.iceland.say': '¡En Islandia, luces verdes y moradas bailan en el cielo de noche!',
    'place.mount-fuji': 'Monte Fuji',
    'place.mount-fuji.say': '¡El monte Fuji lleva un gorro de nieve! Es la montaña más alta de Japón.',
    'place.great-wall': 'Gran Muralla China',
    'place.great-wall.say': '¡La Gran Muralla China es tan larga que sube y baja por montañas y más montañas!',
    'place.taj-mahal': 'Taj Mahal',
    'place.taj-mahal.say': '¡El Taj Mahal, en la India, es de piedra blanca y se pone rosa al amanecer!',
    'place.machu-picchu': 'Machu Picchu',
    'place.machu-picchu.say': '¡Machu Picchu es una ciudad de piedra entre las nubes, y allí viven llamas!',
    'place.galapagos': 'Islas Galápagos',
    'place.galapagos.say': '¡En las islas Galápagos viven tortugas gigantes y pájaros con patas azules!',
    'place.grand-canyon': 'Gran Cañón',
    'place.grand-canyon.say': '¡Un río tardó millones de años en tallar el enorme Gran Cañón!',
    'place.niagara-falls': 'Cataratas del Niágara',
    'place.niagara-falls.say': '¡Las cataratas del Niágara rugen, salpican y hacen arcoíris en la bruma!',
    'place.hawaii': 'Volcanes de Hawái',
    'place.hawaii.say': '¡En Hawái, los volcanes crean tierra nueva con lava brillante!',
    'place.sydney-harbour': 'Bahía de Sídney',
    'place.sydney-harbour.say': '¡Los barcos navegan bajo un puente enorme en la soleada bahía de Sídney!',
    'place.soon': '{place}, muy pronto',
    'place.soonSay': '¡Pronto habrá una aventura aquí!',
    'place.postcard': 'Una postal de {place}',
    'place.listen': 'Escuchar otra vez',
  },
});
