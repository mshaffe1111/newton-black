import type { AudioSettings, QualityTier, SaveData, ThemeId } from '../contracts/types';

const STORAGE_KEY = 'newton_black_save_v1';

export function createDefaultSave(): SaveData {
  return {
    version: 1,
    highestUnlockedIndex: 1,
    essences: 0,
    chambers: {},
    unlockedThemes: ['theme_copper_atelier'],
    activeTheme: 'theme_copper_atelier',
    endlessBestScore: 0,
    endlessBestWave: 0,
    dailyRecords: {},
    qualityPreference: 'auto',
    audio: {
      masterVolume: 0.85,
      musicVolume: 0.72,
      sfxVolume: 0.9,
      voVolume: 0.85,
      muted: false,
    },
    onboardingCompleted: false,
    hapticsEnabled: true,
  };
}

export function loadSaveData(): SaveData {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultSave();
    const parsed = JSON.parse(raw) as Partial<SaveData>;
    const def = createDefaultSave();
    return {
      ...def,
      ...parsed,
      audio: { ...def.audio, ...(parsed.audio ?? {}) },
      chambers: { ...(parsed.chambers ?? {}) },
      unlockedThemes: Array.isArray(parsed.unlockedThemes) && parsed.unlockedThemes.length > 0
        ? (parsed.unlockedThemes as ThemeId[])
        : def.unlockedThemes,
      dailyRecords: { ...(parsed.dailyRecords ?? {}) },
    };
  } catch {
    return createDefaultSave();
  }
}

export function persistSaveData(save: SaveData): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(save));
  } catch {
    // Ignore storage quota errors in restricted webviews
  }
}

export function mergeAudioSettings(save: SaveData, partial: Partial<AudioSettings>): SaveData {
  const next: SaveData = {
    ...save,
    audio: { ...save.audio, ...partial },
  };
  persistSaveData(next);
  return next;
}

export function setSaveQualityPreference(save: SaveData, pref: 'auto' | QualityTier): SaveData {
  const next: SaveData = { ...save, qualityPreference: pref };
  persistSaveData(next);
  return next;
}
