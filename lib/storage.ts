import AsyncStorage from '@react-native-async-storage/async-storage';

import { createDefaultClubs } from './defaultClubs';
import type { BagData, Club, DistanceUnit } from './types';

const STORAGE_KEY = '@my-golf-bag/data';

export const defaultBagData = (): BagData => ({
  clubs: createDefaultClubs(),
  settings: { unit: 'metres' },
});

export async function loadBagData(): Promise<BagData> {
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return defaultBagData();
    }

    const parsed = JSON.parse(raw) as BagData;
    if (!Array.isArray(parsed.clubs) || !parsed.settings?.unit) {
      return defaultBagData();
    }

    return {
      clubs: parsed.clubs.sort((a, b) => a.sortOrder - b.sortOrder),
      settings: parsed.settings,
    };
  } catch {
    return defaultBagData();
  }
}

export async function saveBagData(data: BagData): Promise<void> {
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export async function resetBagData(): Promise<BagData> {
  const defaults = defaultBagData();
  await saveBagData(defaults);
  return defaults;
}

export function convertClubsUnit(
  clubs: Club[],
  from: DistanceUnit,
  to: DistanceUnit,
): Club[] {
  if (from === to) {
    return clubs;
  }

  const factor = from === 'yards' ? 0.9144 : 1 / 0.9144;
  const convert = (value: number | null) =>
    value === null ? null : Math.round(value * factor);

  return clubs.map((club) => ({
    ...club,
    average: convert(club.average),
    personalBest: convert(club.personalBest),
  }));
}
