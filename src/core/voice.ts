/**
 * Friendly spoken words for children who are just learning to read (Web Speech API, on-device).
 * Silently does nothing where speech isn't available.
 */
import { getLang, langInfo, type Lang } from './i18n.ts';

const PREFERRED_ES = ['Mónica', 'Monica', 'Paulina', 'Google español', 'Microsoft Helena', 'Microsoft Sabina', 'Microsoft Elvira'];
const PREFERRED = ['Samantha', 'Ava', 'Allison', 'Karen', 'Moira', 'Tessa', 'Serena', 'Google US English', 'Google UK English Female', 'Microsoft Aria', 'Microsoft Jenny', 'Microsoft Zira'];

class Voice {
  enabled = true;
  private voices: Partial<Record<Lang, SpeechSynthesisVoice>> = {};
  private supported = typeof window !== 'undefined' && 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;

  constructor() {
    if (!this.supported) return;
    const pick = () => {
      const all = speechSynthesis.getVoices();
      const en = all.filter((v) => /^en(-|_|$)/i.test(v.lang));
      if (en.length)
        this.voices.en =
          PREFERRED.map((name) => en.find((v) => v.name.includes(name))).find(Boolean) ?? en.find((v) => v.localService && /en-(US|GB|AU)/i.test(v.lang)) ?? en[0];
      const es = all.filter((v) => /^es(-|_|$)/i.test(v.lang));
      if (es.length) this.voices.es = PREFERRED_ES.map((name) => es.find((v) => v.name.includes(name))).find(Boolean) ?? es.find((v) => v.localService) ?? es[0];
    };
    pick();
    speechSynthesis.addEventListener?.('voiceschanged', pick);
  }

  /** Speak `text`. `lang` defaults to the game's language; pass 'en' for not-yet-translated content. */
  private rate = 0.92;
  private pitch = 1.12;

  /** Big-kid persona talks a bit quicker and less sing-song. */
  setPersona(p: 'little' | 'big'): void {
    this.rate = p === 'big' ? 1.06 : 0.92;
    this.pitch = p === 'big' ? 1.0 : 1.12;
  }

  say(text: string, opts: { interrupt?: boolean; rate?: number; pitch?: number; lang?: Lang } = {}): void {
    if (!this.enabled || !this.supported || !text) return;
    try {
      if (opts.interrupt !== false) speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text.replace(/…/g, ', '));
      const lang = opts.lang ?? getLang();
      const v = this.voices[lang];
      if (v) u.voice = v;
      u.lang = v?.lang ?? langInfo(lang).speech;
      u.rate = opts.rate ?? this.rate;
      u.pitch = opts.pitch ?? this.pitch;
      u.volume = 1;
      speechSynthesis.speak(u);
    } catch {
      /* ignore */
    }
  }

  stop(): void {
    if (!this.supported) return;
    try {
      speechSynthesis.cancel();
    } catch {
      /* ignore */
    }
  }
}

export const voice = new Voice();
