import { CHAMBERS } from '../contracts/catalog';
import type { AudioSettings, ChamberId, QualityTier, SaveData, ThemeId } from '../contracts/types';

const STORAGE_KEY = 'newton_black_save_v1';
const GYRO_STORAGE_KEY = 'newton_black_gyro_v1';

export function loadGyroEnabled(): boolean {
  try {
    return window.localStorage.getItem(GYRO_STORAGE_KEY) === '1';
  } catch {
    return false;
  }
}

export function persistGyroEnabled(enabled: boolean): void {
  try {
    window.localStorage.setItem(GYRO_STORAGE_KEY, enabled ? '1' : '0');
  } catch {
    // Ignore storage errors in restricted webviews
  }
}

/**
 * Unlocks the opening showcase chamber (chamberInAct === 1) of all 5 Worlds on a fresh save
 * while keeping chambers 2-5 and Bosses earned sequentially inside each Act!
 */
export function isChamberUnlocked(
  save: SaveData,
  chamber: { id: ChamberId; index: number; chamberInAct: number }
): boolean {
  if (chamber.chamberInAct === 1) return true;
  if (chamber.index <= save.highestUnlockedIndex) return true;
  if (save.chambers[chamber.id]?.cleared) return true;
  const prevChamber = CHAMBERS[chamber.index - 2];
  if (prevChamber && save.chambers[prevChamber.id]?.cleared) return true;
  return false;
}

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

export function getDailyBestScore(save: SaveData, dateKey: string): number {
  return Math.max(0, Math.round(save.dailyRecords[dateKey] ?? 0));
}

export function recordDailyScore(
  save: SaveData,
  dateKey: string,
  rawScore: number
): { save: SaveData; bestScore: number; isNewBest: boolean } {
  const score = Math.max(0, Math.round(rawScore));
  const prevBest = getDailyBestScore(save, dateKey);
  const isNewBest = score > prevBest;
  const bestScore = Math.max(prevBest, score);
  const next: SaveData = {
    ...save,
    dailyRecords: {
      ...save.dailyRecords,
      [dateKey]: bestScore,
    },
  };
  persistSaveData(next);
  return { save: next, bestScore, isNewBest };
}
