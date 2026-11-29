/**
 * Persona: how the game sounds and talks to the current player.
 *
 *  - 'little' (default): gentle music-box sounds, warm slow voice, encouraging lines.
 *  - 'big' (big-kid / challenge mode, 10+): punchy modern sounds, a drum beat under the music,
 *    a quicker voice and short, witty lines.
 *
 * `line(kidKey, bigKey)` returns the right spoken line; big lines come in numbered variants
 * (`big.found.1`, `big.found.2`, …) and one is picked at random so it never gets repetitive.
 */
import type { Profile } from './storage.ts';
import { sound } from './audio.ts';
import { voice } from './voice.ts';
import { __dicts, addStrings, getLang, t } from './i18n.ts';

export type Persona = 'little' | 'big';
let current: Persona = 'little';

export const persona = (): Persona => current;
export const isBig = (): boolean => current === 'big';

export function setPersona(p: Persona): void {
  current = p;
  sound.setStyle(p);
  voice.setPersona(p);
}

export const personaOf = (profile: Profile | undefined | null): Persona => (profile?.challenge ? 'big' : 'little');

const lastPick = new Map<string, number>();

/** A random numbered variant of `key` (`key.1`, `key.2`…), never the same one twice in a row. */
export function quip(key: string, vars: Record<string, string | number> = {}): string {
  const d = __dicts[getLang()];
  const en = __dicts.en;
  let n = 0;
  while (`${key}.${n + 1}` in d || `${key}.${n + 1}` in en) n++;
  if (!n) return t(key, vars);
  let i = Math.floor(Math.random() * n) + 1;
  if (n > 1 && i === lastPick.get(key)) i = (i % n) + 1;
  lastPick.set(key, i);
  return t(`${key}.${i}`, vars);
}

/** The kid line or a big-kid quip, depending on the current persona. */
export const line = (kidKey: string, bigKey: string, vars: Record<string, string | number> = {}): string => (isBig() ? quip(bigKey, vars) : t(kidKey, vars));

addStrings({
  en: {
    'big.hi.1': 'Let’s go, {name}.',
    'big.hi.2': '{name} has entered the game.',
    'big.hi.3': 'Welcome back, {name}. Let’s do this.',

    'big.intro.1': '{n} differences. Three strikes. Go.',
    'big.intro.2': 'Find {n}. Miss three and you’re out. No pressure.',
    'big.intro.3': '{n} differences are hiding. Show them who’s boss.',
    'big.intro.4': 'Okay, {n} this time. Eyes up.',

    'big.found.1': 'Nailed it.',
    'big.found.2': 'Eagle eyes!',
    'big.found.3': 'Too easy.',
    'big.found.4': 'Okay, show-off.',
    'big.found.5': 'Boom. Got it.',
    'big.found.6': 'Sharp!',
    'big.found.7': 'Called it.',
    'big.found.8': 'Spotted. Next.',

    'big.last.1': 'One left. Bring it home.',
    'big.last.2': 'Last one. Don’t blink.',

    'big.strike1.1': 'Strike one!',
    'big.strike1.2': 'Nope! Strike one.',
    'big.strike1.3': 'Swing and a miss!',
    'big.strike2.1': 'Strike two. Careful now.',
    'big.strike2.2': 'Strike two! One more and you’re out.',
    'big.strike2.3': 'Yikes. Strike two.',

    'big.out.1': 'Strike three, you’re out! New differences incoming. Run it back.',
    'big.out.2': 'Three strikes! The picture got reshuffled. Rematch?',

    'big.hint.1': 'Fine, here’s a hint.',
    'big.hint.2': 'Psst. Look around here.',
    'big.noHint.1': 'Out of hints. You’ve got this.',
    'big.noHint.2': 'No more hints. Trust your eyes.',

    'big.win3.1': 'Flawless. Honestly impressive.',
    'big.win3.2': 'Zero strikes? Legendary.',
    'big.win3.3': 'Perfect run. Three stars!',
    'big.win2.1': 'Two stars. Solid.',
    'big.win2.2': 'Nice! Two stars.',
    'big.win1.1': 'Made it! One star. Go again for three?',
    'big.win1.2': 'Close call! One star.',

    'big.map.1': '{world}. Let’s see what you’ve got.',
    'big.map.2': 'Next stop: {world}.',
    'big.back.1': 'Welcome back. {n} more to find.',
  },
  es: {
    'big.hi.1': 'Vamos, {name}.',
    'big.hi.2': '{name} entró al juego.',
    'big.hi.3': 'Hola otra vez, {name}. ¡A por ello!',

    'big.intro.1': '{n} diferencias. Tres strikes. ¡Ya!',
    'big.intro.2': 'Encuentra {n}. Si fallas tres, quedas fuera. Sin presión.',
    'big.intro.3': 'Hay {n} diferencias escondidas. Demuestra quién manda.',
    'big.intro.4': 'Vale, {n} esta vez. Ojos atentos.',

    'big.found.1': '¡Clavado!',
    'big.found.2': '¡Ojo de águila!',
    'big.found.3': 'Demasiado fácil.',
    'big.found.4': 'Vale, presumida.',
    'big.found.5': '¡Bum! Encontrado.',
    'big.found.6': '¡Qué vista!',
    'big.found.7': 'Lo sabía.',
    'big.found.8': 'Visto. Siguiente.',

    'big.last.1': 'Queda una. ¡Remata!',
    'big.last.2': 'La última. No parpadees.',

    'big.strike1.1': '¡Strike uno!',
    'big.strike1.2': '¡Nop! Strike uno.',
    'big.strike1.3': '¡Fallaste el tiro!',
    'big.strike2.1': 'Strike dos. Con cuidado.',
    'big.strike2.2': '¡Strike dos! Uno más y quedas fuera.',
    'big.strike2.3': 'Uy. Strike dos.',

    'big.out.1': '¡Tres strikes, fuera! Vienen diferencias nuevas. ¡Otra vez!',
    'big.out.2': '¡Tres strikes! El dibujo cambió. ¿Revancha?',

    'big.hint.1': 'Vale, aquí tienes una pista.',
    'big.hint.2': 'Psst. Mira por aquí.',
    'big.noHint.1': 'No quedan pistas. Tú puedes.',
    'big.noHint.2': 'No hay más pistas. Confía en tus ojos.',

    'big.win3.1': 'Impecable. De verdad impresionante.',
    'big.win3.2': '¿Cero strikes? Legendario.',
    'big.win3.3': '¡Ronda perfecta! ¡Tres estrellas!',
    'big.win2.1': 'Dos estrellas. Muy bien.',
    'big.win2.2': '¡Genial! Dos estrellas.',
    'big.win1.1': '¡Lo lograste! Una estrella. ¿Otra vez por tres?',
    'big.win1.2': '¡Por poco! Una estrella.',

    'big.map.1': '{world}. A ver qué sabes hacer.',
    'big.map.2': 'Próxima parada: {world}.',
    'big.back.1': 'Hola otra vez. Faltan {n}.',
  },
});
