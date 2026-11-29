/**
 * Tiny translation layer.
 *
 *  - `t('key', { name: 'Jett' })` looks a string up in the current language, falling back to English.
 *  - Screens and modules register their own strings with `addStrings({ en: {...}, es: {...} })`,
 *    so features never fight over one big dictionary file.
 *  - `LANGS` lists every language with its flag; adding a language is one entry here plus strings.
 *
 * Level captions and spoken lines (`Difference.label` / `say`) are English for now; when a
 * language has no translation for them, they are spoken with an English voice.
 */

export type Lang = 'en' | 'es';

export interface LangInfo {
  id: Lang;
  /** The language's own name, e.g. "Español". */
  name: string;
  /** BCP-47 tag used to pick a speech voice. */
  speech: string;
  /** Flag artwork, SVG markup for viewBox 0 0 60 40. */
  flag: string;
}

/** United States flag, simplified for small sizes. */
const usFlag = (): string => {
  let s = '<rect width="60" height="40" rx="6" fill="#FFFFFF"/>';
  for (let i = 0; i < 7; i++) s += `<rect y="${(i * 40) / 6.5}" width="60" height="${40 / 13}" fill="#E0475F"/>`;
  s += '<rect width="27" height="21.5" fill="#3C4A9E"/>';
  for (let r = 0; r < 4; r++) for (let c = 0; c < 5; c++) s += `<circle cx="${3.4 + c * 5 + (r % 2) * 2.5}" cy="${3.2 + r * 5}" r="1.15" fill="#FFFFFF"/>`;
  // Every flag carries the same clip definition, so duplicate ids are harmless.
  return `<defs><clipPath id="lw-flag-clip"><rect width="60" height="40" rx="6"/></clipPath></defs><g clip-path="url(#lw-flag-clip)">${s}</g><rect x="1" y="1" width="58" height="38" rx="5.5" fill="none" stroke="#3D2C52" stroke-opacity=".18" stroke-width="2"/>`;
};

/** Spain civil flag (red–yellow–red), simplified. */
const esFlag = (): string =>
  '<rect width="60" height="40" rx="6" fill="#E0475F"/><rect y="10" width="60" height="20" fill="#FFCD3C"/>' +
  '<rect x="1" y="1" width="58" height="38" rx="5.5" fill="none" stroke="#3D2C52" stroke-opacity=".18" stroke-width="2"/>';

export const LANGS: LangInfo[] = [
  { id: 'en', name: 'English', speech: 'en-US', flag: usFlag() },
  { id: 'es', name: 'Español', speech: 'es-ES', flag: esFlag() },
];

export const langInfo = (id: string): LangInfo => LANGS.find((l) => l.id === id) ?? LANGS[0];
export const isLang = (v: unknown): v is Lang => LANGS.some((l) => l.id === v);

type Dict = Record<string, string>;
const dicts: Record<Lang, Dict> = { en: {}, es: {} };
let current: Lang = 'en';
const listeners = new Set<(l: Lang) => void>();

/** Read-only view of the dictionaries (used by tests to check every string is translated). */
export const __dicts: Readonly<Record<Lang, Readonly<Dict>>> = dicts;

/** Register strings for one or more languages (later calls override earlier keys). */
export function addStrings(s: Partial<Record<Lang, Dict>>): void {
  for (const [lang, d] of Object.entries(s) as [Lang, Dict][]) Object.assign(dicts[lang], d);
}

export function setLang(l: Lang): void {
  if (l === current) return;
  current = l;
  if (typeof document !== 'undefined') document.documentElement.lang = l;
  listeners.forEach((fn) => fn(l));
}

export const getLang = (): Lang => current;

export function onLangChange(fn: (l: Lang) => void): () => void {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

/** Translate `key`, filling `{name}`-style placeholders. Falls back to English, then to the key. */
export function t(key: string, vars: Record<string, string | number> = {}): string {
  const raw = dicts[current][key] ?? dicts.en[key] ?? key;
  return raw.replace(/\{(\w+)\}/g, (_, k: string) => (k in vars ? String(vars[k]) : `{${k}}`));
}

/** Plural helper: picks `${key}.one` or `${key}.other`. */
export const tn = (key: string, n: number, vars: Record<string, string | number> = {}): string => t(`${key}.${n === 1 ? 'one' : 'other'}`, { n, ...vars });

/* ------------------------------------------------------------------ shared UI strings */

addStrings({
  en: {
    'app.tagline': 'A World of Tiny Discoveries',
    'home.who': 'Who’s playing?',
    'home.playAs': 'Play as {name}',
    'home.hi': 'Hi {name}! Let’s explore!',
    'home.settings': 'Grown-ups: settings',
    'home.language': 'Language',
    'lang.changed': 'Let’s play in English!',

    'nav.changePlayer': 'Change player',
    'nav.stickers': 'My stickers',
    'nav.backWorlds': 'Back to worlds',
    'nav.backMap': 'Back to the map',
    'nav.globe': 'Travel the world',

    'worlds.title': 'Where shall we explore?',
    'worlds.done': '{done} of {total} done',

    'map.locked': 'Level {n} (locked)',
    'map.level': 'Level {n}: {title}',
    'map.levelDone': 'Level {n}: {title} (done)',
    'map.secret': 'This one is still a secret! Try the glowing one first.',
    'map.welcome': 'Welcome to {world}! Tap the glowing picture to start.',
    'map.allDone': 'You finished every picture in {world}! Play any one again.',

    'stickers.title': 'My Stickers',
    'stickers.notYet': 'Not found yet',
    'stickers.more': 'Finish more pictures to find this sticker!',
    'stickers.count.one': 'You have {n} sticker!',
    'stickers.count.other': 'You have {n} stickers!',
    'stickers.none': 'Finish a picture to get your first sticker!',

    'play.found': '{n} of {total} found',
    'play.hintFrom': 'Hint from {name}',
    'play.askHint': 'Ask {name} for a hint',
    'play.zoomOut': 'Zoom out',
    'play.firstPic': 'First picture',
    'play.secondPic': 'Second picture',
    'play.tipFind': 'Find what is different!',
    'play.tipTap': 'Tap it in either picture',
    'play.intro': 'Hi {name}! Look at the two pictures. Can you find {n} things that are different? Tap them!',
    'play.find1': 'Can you find {n} differences?',
    'play.find2': 'Find {n} differences!',
    'play.find3': '{n} little differences are hiding!',
    'play.welcomeBack': 'Welcome back! {n} more to find!',
    'play.hint1': 'Look over here!',
    'play.hint2': 'Try looking here!',
    'play.hint3': 'Something is different here!',
    'play.hint4': 'Look closely around here!',

    'cel.great1': 'Amazing!',
    'cel.great2': 'You did it!',
    'cel.great3': 'Super spotting!',
    'cel.newSticker': 'New sticker!',
    'cel.next': 'Next',
    'cel.map': 'Map',
    'cel.replay': 'Play again',

    'settings.title': 'Grown-ups',
    'settings.close': 'Close',
    'settings.sounds': 'Sounds',
    'settings.music': 'Music',
    'settings.voice': 'Voice',
    'settings.language': 'Language',
    'settings.players': 'Players',
    'settings.addPlayer': 'Add a player',
    'settings.playerName': 'Player name',
    'settings.buddy': 'Buddy',
    'settings.reset': 'Reset progress',
    'settings.resetConfirm': 'Tap again to reset',
    'settings.remove': 'Remove',
    'settings.removeConfirm': 'Tap again to remove',
    'settings.fine': 'Little Wonder · No ads, no accounts. Progress is saved on this device only.',
    'settings.friend': 'Friend',
  },
  es: {
    'app.tagline': 'Un mundo de pequeños descubrimientos',
    'home.who': '¿Quién juega?',
    'home.playAs': 'Jugar como {name}',
    'home.hi': '¡Hola, {name}! ¡Vamos a explorar!',
    'home.settings': 'Adultos: ajustes',
    'home.language': 'Idioma',
    'lang.changed': '¡Vamos a jugar en español!',

    'nav.changePlayer': 'Cambiar de jugador',
    'nav.stickers': 'Mis pegatinas',
    'nav.backWorlds': 'Volver a los mundos',
    'nav.backMap': 'Volver al mapa',
    'nav.globe': 'Viajar por el mundo',

    'worlds.title': '¿Dónde exploramos?',
    'worlds.done': '{done} de {total} hechos',

    'map.locked': 'Nivel {n} (cerrado)',
    'map.level': 'Nivel {n}: {title}',
    'map.levelDone': 'Nivel {n}: {title} (hecho)',
    'map.secret': '¡Este todavía es un secreto! Prueba primero el que brilla.',
    'map.welcome': '¡Bienvenido a {world}! Toca el dibujo que brilla para empezar.',
    'map.allDone': '¡Terminaste todos los dibujos de {world}! Juega otra vez el que quieras.',

    'stickers.title': 'Mis pegatinas',
    'stickers.notYet': 'Todavía no',
    'stickers.more': '¡Termina más dibujos para encontrar esta pegatina!',
    'stickers.count.one': '¡Tienes {n} pegatina!',
    'stickers.count.other': '¡Tienes {n} pegatinas!',
    'stickers.none': '¡Termina un dibujo para conseguir tu primera pegatina!',

    'play.found': '{n} de {total} encontradas',
    'play.hintFrom': 'Pista de {name}',
    'play.askHint': 'Pedir una pista a {name}',
    'play.zoomOut': 'Alejar',
    'play.firstPic': 'Primer dibujo',
    'play.secondPic': 'Segundo dibujo',
    'play.tipFind': '¡Encuentra lo que es diferente!',
    'play.tipTap': 'Tócalo en cualquiera de los dos dibujos',
    'play.intro': '¡Hola, {name}! Mira los dos dibujos. ¿Puedes encontrar {n} cosas diferentes? ¡Tócalas!',
    'play.find1': '¿Puedes encontrar {n} diferencias?',
    'play.find2': '¡Encuentra {n} diferencias!',
    'play.find3': '¡Hay {n} diferencias escondidas!',
    'play.welcomeBack': '¡Hola otra vez! ¡Faltan {n}!',
    'play.hint1': '¡Mira por aquí!',
    'play.hint2': '¡Busca por aquí!',
    'play.hint3': '¡Aquí hay algo diferente!',
    'play.hint4': '¡Mira con atención por aquí!',

    'cel.great1': '¡Increíble!',
    'cel.great2': '¡Lo lograste!',
    'cel.great3': '¡Qué buena vista!',
    'cel.newSticker': '¡Pegatina nueva!',
    'cel.next': 'Siguiente',
    'cel.map': 'Mapa',
    'cel.replay': 'Otra vez',

    'settings.title': 'Adultos',
    'settings.close': 'Cerrar',
    'settings.sounds': 'Sonidos',
    'settings.music': 'Música',
    'settings.voice': 'Voz',
    'settings.language': 'Idioma',
    'settings.players': 'Jugadores',
    'settings.addPlayer': 'Añadir jugador',
    'settings.playerName': 'Nombre del jugador',
    'settings.buddy': 'Compañero',
    'settings.reset': 'Borrar progreso',
    'settings.resetConfirm': 'Toca otra vez para borrar',
    'settings.remove': 'Quitar',
    'settings.removeConfirm': 'Toca otra vez para quitar',
    'settings.fine': 'Little Wonder · Sin anuncios ni cuentas. El progreso se guarda solo en este dispositivo.',
    'settings.friend': 'Amigo',
  },
});
