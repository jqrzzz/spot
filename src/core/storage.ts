/**
 * Local-only persistence. Everything lives in localStorage on this device; if storage is
 * unavailable (private mode, quota) the game keeps working in memory.
 */
import type { BuddyId } from '../identity/buddies.ts';
import { BUDDIES } from '../identity/buddies.ts';
import { isLang, type Lang } from './i18n.ts';

export interface Profile {
  id: string;
  name: string;
  buddy: BuddyId;
  /** Challenge mode (for older kids): 3 strikes, one extra difference, one hint, star scores. */
  challenge?: boolean;
}

export interface LevelRecord {
  plays: number;
  firstAt: number;
  lastAt: number;
  /** Best challenge score (1–3 stars), if ever completed in challenge mode. */
  best?: number;
}

/** A level that was started but not finished, so a reload can resume it. */
export interface InProgress {
  levelId: string;
  play: number;
  seed: number;
  found: string[];
  /** Challenge mode: strikes used so far in this run. */
  strikes?: number;
}

export interface ProfileProgress {
  levels: Record<string, LevelRecord>;
  /** Sticker and badge ids earned. */
  stickers: string[];
  current: InProgress | null;
  /** Region id where this player's buddy is on the travel globe. */
  location?: string;
}

export interface Settings {
  sfx: boolean;
  music: boolean;
  voice: boolean;
  lang: Lang;
  /** How the two pictures are arranged: automatic, side by side, or one on top of the other. */
  layout: PictureLayout;
}

export type PictureLayout = 'auto' | 'side' | 'stack';
const LAYOUTS: PictureLayout[] = ['auto', 'side', 'stack'];

export interface SaveData {
  v: 1;
  /** Default players already introduced on this device (so a removed one is never re-added). */
  seeded: string[];
  profiles: Profile[];
  progress: Record<string, ProfileProgress>;
  settings: Settings;
}

const KEY = 'little-wonder/v1';
const BUDDY_IDS = new Set<string>(BUDDIES.map((b) => b.id));

const emptyProgress = (): ProfileProgress => ({ levels: {}, stickers: [], current: null });

/** The players a fresh install starts with. New names added here appear once on existing devices too. */
const DEFAULT_PROFILES: Profile[] = [
  { id: 'jett', name: 'Jett', buddy: 'zing' },
  { id: 'june', name: 'June', buddy: 'puff' },
  { id: 'isabella', name: 'Isabella', buddy: 'holly', challenge: true },
];
/** Saves written before `seeded` existed had already introduced these players. */
const LEGACY_SEEDED = ['jett', 'june'];

function defaults(): SaveData {
  return {
    v: 1,
    seeded: DEFAULT_PROFILES.map((p) => p.id),
    profiles: DEFAULT_PROFILES.map((p) => ({ ...p })),
    progress: Object.fromEntries(DEFAULT_PROFILES.map((p) => [p.id, emptyProgress()])),
    settings: { sfx: true, music: true, voice: true, lang: 'en', layout: 'auto' },
  };
}

const isObj = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v);

/** Defensive parse: anything malformed falls back to sensible defaults instead of crashing. */
export function sanitize(raw: unknown): SaveData {
  const base = defaults();
  if (!isObj(raw) || raw.v !== 1) return base;
  const profiles: Profile[] = Array.isArray(raw.profiles)
    ? raw.profiles
        .filter(isObj)
        .map((p) => ({
          id: String(p.id ?? '').slice(0, 40),
          name: String(p.name ?? '').slice(0, 24) || 'Friend',
          buddy: (BUDDY_IDS.has(String(p.buddy)) ? String(p.buddy) : 'puff') as BuddyId,
          // Isabella's profile predates the switch on some devices: she starts in challenge mode.
          challenge: typeof p.challenge === 'boolean' ? p.challenge : String(p.id) === 'isabella',
        }))
        .filter((p) => p.id)
    : [];
  const progress: Record<string, ProfileProgress> = {};
  const rawProgress = isObj(raw.progress) ? raw.progress : {};
  for (const p of profiles) {
    const r = rawProgress[p.id];
    if (!isObj(r)) {
      progress[p.id] = emptyProgress();
      continue;
    }
    const levels: Record<string, LevelRecord> = {};
    if (isObj(r.levels))
      for (const [k, v] of Object.entries(r.levels))
        if (isObj(v)) {
          levels[k] = { plays: Math.max(1, Number(v.plays) || 1), firstAt: Number(v.firstAt) || 0, lastAt: Number(v.lastAt) || 0 };
          const best = Number(v.best);
          if (best >= 1 && best <= 3) levels[k].best = Math.round(best);
        }
    const cur = isObj(r.current) && typeof r.current.levelId === 'string'
      ? {
          levelId: r.current.levelId,
          play: Number(r.current.play) || 0,
          seed: Number(r.current.seed) || 1,
          found: Array.isArray(r.current.found) ? r.current.found.map(String) : [],
          strikes: Math.max(0, Math.min(2, Math.round(Number(r.current.strikes) || 0))),
        }
      : null;
    progress[p.id] = { levels, stickers: Array.isArray(r.stickers) ? [...new Set(r.stickers.map(String))] : [], current: cur };
    if (typeof r.location === 'string' && r.location) progress[p.id].location = r.location.slice(0, 40);
  }
  if (!profiles.length) return { ...base, settings: settingsOf(raw) };
  // Introduce default players this device has never seen (e.g. Isabella on a Jett & June save).
  const seeded = new Set(Array.isArray(raw.seeded) ? raw.seeded.map(String) : LEGACY_SEEDED);
  for (const d of DEFAULT_PROFILES) {
    if (seeded.has(d.id)) continue;
    seeded.add(d.id);
    if (profiles.some((p) => p.id === d.id)) continue;
    profiles.push({ ...d });
    progress[d.id] = emptyProgress();
  }
  return {
    v: 1,
    seeded: [...seeded],
    profiles,
    progress,
    settings: settingsOf(raw),
  };
}

function settingsOf(raw: Record<string, unknown>): Settings {
  const s = isObj(raw.settings) ? raw.settings : {};
  return { sfx: s.sfx !== false, music: s.music !== false, voice: s.voice !== false, lang: isLang(s.lang) ? s.lang : 'en', layout: LAYOUTS.includes(s.layout as PictureLayout) ? (s.layout as PictureLayout) : 'auto' };
}

function read(): SaveData {
  try {
    const txt = localStorage.getItem(KEY);
    return txt ? sanitize(JSON.parse(txt)) : defaults();
  } catch {
    return defaults();
  }
}

let data = read();
let timer = 0;

function persist(now = false): void {
  const write = () => {
    timer = 0;
    try {
      localStorage.setItem(KEY, JSON.stringify(data));
    } catch {
      /* storage unavailable: keep playing in memory */
    }
  };
  if (now) {
    if (timer) clearTimeout(timer);
    write();
    return;
  }
  if (!timer) timer = Number(setTimeout(write, 120));
}

// Make sure nothing is lost when the tab is hidden or closed.
if (typeof window !== 'undefined') {
  window.addEventListener('pagehide', () => persist(true));
  document.addEventListener('visibilitychange', () => document.visibilityState === 'hidden' && persist(true));
}

export const store = {
  get profiles(): Profile[] {
    return data.profiles;
  },
  profile(id: string): Profile | undefined {
    return data.profiles.find((p) => p.id === id);
  },
  progress(id: string): ProfileProgress {
    return (data.progress[id] ??= emptyProgress());
  },
  get settings(): Settings {
    return data.settings;
  },
  setSetting<K extends keyof Settings>(key: K, value: Settings[K]): void {
    data.settings[key] = value;
    persist();
  },
  isDone(pid: string, levelId: string): boolean {
    return !!this.progress(pid).levels[levelId];
  },
  plays(pid: string, levelId: string): number {
    return this.progress(pid).levels[levelId]?.plays ?? 0;
  },
  hasSticker(pid: string, stickerId: string): boolean {
    return this.progress(pid).stickers.includes(stickerId);
  },
  /** Records a completed level (with a 1–3 star score in challenge mode). Returns true when the sticker is new. */
  completeLevel(pid: string, levelId: string, stickerId: string, stars?: number): boolean {
    const pr = this.progress(pid);
    const now = Date.now();
    const rec = pr.levels[levelId];
    pr.levels[levelId] = rec ? { ...rec, plays: rec.plays + 1, lastAt: now } : { plays: 1, firstAt: now, lastAt: now };
    if (stars) pr.levels[levelId].best = Math.max(pr.levels[levelId].best ?? 0, stars);
    pr.current = null;
    const isNew = !pr.stickers.includes(stickerId);
    if (isNew) pr.stickers.push(stickerId);
    persist(true);
    return isNew;
  },
  /** Awards a badge once. Returns true when newly earned. */
  award(pid: string, badgeId: string): boolean {
    const pr = this.progress(pid);
    if (pr.stickers.includes(badgeId)) return false;
    pr.stickers.push(badgeId);
    persist(true);
    return true;
  },
  setCurrent(pid: string, cur: InProgress | null): void {
    this.progress(pid).current = cur;
    persist();
  },
  addProfile(name: string, buddy: BuddyId): Profile {
    const base = name.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'friend';
    let id = base;
    for (let i = 2; data.profiles.some((p) => p.id === id); i++) id = `${base}-${i}`;
    const p: Profile = { id, name: name.trim().slice(0, 24) || 'Friend', buddy };
    data.profiles.push(p);
    data.progress[id] = emptyProgress();
    persist(true);
    return p;
  },
  best(pid: string, levelId: string): number {
    return this.progress(pid).levels[levelId]?.best ?? 0;
  },
  /** Where the player's buddy is on the travel globe. */
  location(pid: string): string | undefined {
    return this.progress(pid).location;
  },
  setLocation(pid: string, regionId: string): void {
    this.progress(pid).location = regionId;
    persist();
  },
  updateProfile(id: string, patch: Partial<Pick<Profile, 'name' | 'buddy' | 'challenge'>>): void {
    const p = this.profile(id);
    if (!p) return;
    if (patch.name !== undefined) p.name = patch.name.trim().slice(0, 24) || p.name;
    if (patch.buddy) p.buddy = patch.buddy;
    if (patch.challenge !== undefined) {
      p.challenge = patch.challenge;
      // Switching modes mid-picture would change the rules of that round: start it fresh.
      this.progress(id).current = null;
    }
    persist(true);
  },
  removeProfile(id: string): void {
    if (data.profiles.length <= 1) return;
    data.profiles = data.profiles.filter((p) => p.id !== id);
    delete data.progress[id];
    persist(true);
  },
  resetProgress(id: string): void {
    data.progress[id] = emptyProgress();
    persist(true);
  },
};
