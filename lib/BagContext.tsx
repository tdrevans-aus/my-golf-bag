import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

import { convertClubsUnit, loadBagData, resetBagData, saveBagData } from './storage';
import type { BagData, Club, DistanceUnit } from './types';

type BagContextValue = {
  clubs: Club[];
  unit: DistanceUnit;
  isLoading: boolean;
  saveClub: (club: Club) => Promise<void>;
  deleteClub: (id: string) => Promise<void>;
  reorderClubs: (orderedClubs: Club[]) => Promise<void>;
  resetToDefaults: () => Promise<void>;
  setUnit: (unit: DistanceUnit) => Promise<void>;
};

const BagContext = createContext<BagContextValue | null>(null);

export function BagProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<BagData | null>(null);

  useEffect(() => {
    loadBagData().then(setData);
  }, []);

  const persist = useCallback(async (next: BagData) => {
    setData(next);
    await saveBagData(next);
  }, []);

  const saveClub = useCallback(
    async (club: Club) => {
      if (!data) {
        return;
      }

      const exists = data.clubs.some((item) => item.id === club.id);
      const clubs = exists
        ? data.clubs.map((item) => (item.id === club.id ? club : item))
        : [...data.clubs, club];

      await persist({ ...data, clubs });
    },
    [data, persist],
  );

  const deleteClub = useCallback(
    async (id: string) => {
      if (!data) {
        return;
      }

      await persist({
        ...data,
        clubs: data.clubs.filter((club) => club.id !== id),
      });
    },
    [data, persist],
  );

  const reorderClubs = useCallback(
    async (orderedClubs: Club[]) => {
      if (!data) {
        return;
      }

      const clubs = orderedClubs.map((club, index) => ({
        ...club,
        sortOrder: index,
      }));

      await persist({ ...data, clubs });
    },
    [data, persist],
  );

  const setUnit = useCallback(
    async (unit: DistanceUnit) => {
      if (!data || data.settings.unit === unit) {
        return;
      }

      await persist({
        settings: { unit },
        clubs: convertClubsUnit(data.clubs, data.settings.unit, unit),
      });
    },
    [data, persist],
  );

  const resetToDefaults = useCallback(async () => {
    const defaults = await resetBagData();
    setData(defaults);
  }, []);

  const value = useMemo<BagContextValue>(
    () => ({
      clubs: data?.clubs ?? [],
      unit: data?.settings.unit ?? 'metres',
      isLoading: data === null,
      saveClub,
      deleteClub,
      reorderClubs,
      resetToDefaults,
      setUnit,
    }),
    [data, saveClub, deleteClub, reorderClubs, resetToDefaults, setUnit],
  );

  return <BagContext.Provider value={value}>{children}</BagContext.Provider>;
}

export function useBag() {
  const context = useContext(BagContext);
  if (!context) {
    throw new Error('useBag must be used within BagProvider');
  }
  return context;
}
