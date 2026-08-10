/**
 * Integration-style tests mirroring QA test cases TC-01 through TC-05.
 * Exercises BagData mutations the same way BagContext would persist them.
 */
import AsyncStorage from '@react-native-async-storage/async-storage';

import type { BagData, Club } from '../types';
import {
  convertClubsUnit,
  defaultBagData,
  loadBagData,
  saveBagData,
} from '../storage';

function addClub(data: BagData, club: Omit<Club, 'sortOrder'> & { sortOrder?: number }): BagData {
  const sortOrder =
    club.sortOrder ??
    (data.clubs.length > 0 ? Math.max(...data.clubs.map((c) => c.sortOrder)) + 1 : 0);

  return {
    ...data,
    clubs: [...data.clubs, { ...club, sortOrder } as Club],
  };
}

function updateClub(data: BagData, updated: Club): BagData {
  return {
    ...data,
    clubs: data.clubs.map((c) => (c.id === updated.id ? updated : c)),
  };
}

function deleteClub(data: BagData, id: string): BagData {
  return {
    ...data,
    clubs: data.clubs.filter((c) => c.id !== id),
  };
}

function reorderClubs(data: BagData, ordered: Club[]): BagData {
  return {
    ...data,
    clubs: ordered.map((club, index) => ({ ...club, sortOrder: index })),
  };
}

function setUnit(data: BagData, unit: 'yards' | 'metres'): BagData {
  if (data.settings.unit === unit) {
    return data;
  }
  return {
    settings: { unit },
    clubs: convertClubsUnit(data.clubs, data.settings.unit, unit),
  };
}

function isDuplicateName(data: BagData, name: string, excludeId?: string): boolean {
  const normalized = name.trim().toLowerCase();
  return data.clubs.some(
    (c) => c.id !== excludeId && c.name.trim().toLowerCase() === normalized,
  );
}

describe('TC-01 — Add clubs', () => {
  let data: BagData;

  beforeEach(() => {
    data = defaultBagData();
  });

  it('adds Rescue 4 with Avg 190 and PB 200', () => {
    data = addClub(data, {
      id: 'rescue-4',
      name: 'Rescue 4',
      average: 190,
      personalBest: 200,
    });

    const rescue = data.clubs.find((c) => c.name === 'Rescue 4');
    expect(rescue).toBeDefined();
    expect(rescue!.average).toBe(190);
    expect(rescue!.personalBest).toBe(200);
    expect(data.clubs).toHaveLength(14);
  });

  it('adds 52° Wedge and Chipper with optional distances', () => {
    data = addClub(data, {
      id: 'rescue-4',
      name: 'Rescue 4',
      average: 190,
      personalBest: 200,
    });
    data = addClub(data, {
      id: 'w52',
      name: '52° Wedge',
      average: 95,
      personalBest: 105,
    });
    data = addClub(data, {
      id: 'chipper',
      name: 'Chipper',
      average: null,
      personalBest: null,
    });

    expect(data.clubs).toHaveLength(16);
    expect(data.clubs.find((c) => c.name === 'Chipper')!.average).toBeNull();
  });

  it('rejects duplicate club names (case-insensitive)', () => {
    data = addClub(data, {
      id: 'rescue-4',
      name: 'Rescue 4',
      average: 190,
      personalBest: 200,
    });

    expect(isDuplicateName(data, 'rescue 4')).toBe(true);
    expect(isDuplicateName(data, 'RESCUE 4')).toBe(true);
    expect(isDuplicateName(data, 'Driver')).toBe(true);
    expect(isDuplicateName(data, 'New Club')).toBe(false);
  });
});

describe('TC-02 — Edit club', () => {
  it('updates Rescue 4 average from 190 to 190', () => {
    let data = defaultBagData();
    data = addClub(data, {
      id: 'rescue-4',
      name: 'Rescue 4',
      average: 185,
      personalBest: 200,
    });

    const rescue = data.clubs.find((c) => c.id === 'rescue-4')!;
    data = updateClub(data, { ...rescue, average: 190 });

    expect(data.clubs.find((c) => c.id === 'rescue-4')!.average).toBe(190);
    expect(data.clubs.find((c) => c.id === 'rescue-4')!.personalBest).toBe(200);
  });

  it('updates 7 Iron personal best', () => {
    let data = defaultBagData();
    const sevenIron = data.clubs.find((c) => c.name === '7 Iron')!;
    data = updateClub(data, { ...sevenIron, personalBest: 155 });

    expect(data.clubs.find((c) => c.name === '7 Iron')!.personalBest).toBe(155);
  });
});

describe('TC-03 — Delete club', () => {
  it('removes Chipper from bag', () => {
    let data = defaultBagData();
    data = addClub(data, {
      id: 'chipper',
      name: 'Chipper',
      average: null,
      personalBest: null,
    });

    expect(data.clubs.some((c) => c.name === 'Chipper')).toBe(true);
    data = deleteClub(data, 'chipper');
    expect(data.clubs.some((c) => c.name === 'Chipper')).toBe(false);
    expect(data.clubs).toHaveLength(13);
  });
});

describe('TC-04 — Unit conversion via Settings', () => {
  it('converts all clubs when switching metres → yards → metres', () => {
    let data = defaultBagData();
    data = addClub(data, {
      id: 'rescue-4',
      name: 'Rescue 4',
      average: 190,
      personalBest: 200,
    });
    const sevenIron = data.clubs.find((c) => c.name === '7 Iron')!;
    data = updateClub(data, { ...sevenIron, personalBest: 155 });

    data = setUnit(data, 'yards');
    expect(data.settings.unit).toBe('yards');
    expect(data.clubs.find((c) => c.id === 'rescue-4')!.average).toBe(208);
    expect(data.clubs.find((c) => c.id === 'rescue-4')!.personalBest).toBe(219);
    expect(data.clubs.find((c) => c.name === '7 Iron')!.personalBest).toBe(170);

    data = setUnit(data, 'metres');
    expect(data.clubs.find((c) => c.id === 'rescue-4')!.average).toBe(190);
    expect(data.clubs.find((c) => c.id === 'rescue-4')!.personalBest).toBe(200);
  });
});

describe('TC-05 — Reorder clubs', () => {
  it('moves Rescue 4 before 7 Iron', () => {
    let data = defaultBagData();
    data = addClub(data, {
      id: 'rescue-4',
      name: 'Rescue 4',
      average: 190,
      personalBest: 200,
    });

    const names = () => data.clubs.map((c) => c.name);
    const rescueIdx = data.clubs.findIndex((c) => c.id === 'rescue-4');
    const sevenIdx = data.clubs.findIndex((c) => c.name === '7 Iron');
    expect(rescueIdx).toBeGreaterThan(sevenIdx);

    const rescue = data.clubs[rescueIdx];
    const withoutRescue = data.clubs.filter((c) => c.id !== 'rescue-4');
    const insertAt = withoutRescue.findIndex((c) => c.name === '7 Iron');
    const reordered = [
      ...withoutRescue.slice(0, insertAt),
      rescue,
      ...withoutRescue.slice(insertAt),
    ];

    data = reorderClubs(data, reordered);

    const newRescueIdx = data.clubs.findIndex((c) => c.id === 'rescue-4');
    const newSevenIdx = data.clubs.findIndex((c) => c.name === '7 Iron');
    expect(newRescueIdx).toBeLessThan(newSevenIdx);
    expect(data.clubs[newRescueIdx].sortOrder).toBe(newRescueIdx);
  });
});

describe('TC-06 — Persistence after force-quit (simulated)', () => {
  beforeEach(async () => {
    await AsyncStorage.clear();
  });

  it('survives save → load cycle with full session state', async () => {
    let data = defaultBagData();
    data = addClub(data, {
      id: 'rescue-4',
      name: 'Rescue 4',
      average: 190,
      personalBest: 200,
    });
    data = addClub(data, {
      id: 'w52',
      name: '52° Wedge',
      average: 95,
      personalBest: 105,
    });
    data = deleteClub(data, 'default-0'); // remove Driver for variety

    const sevenIron = data.clubs.find((c) => c.name === '7 Iron')!;
    data = updateClub(data, { ...sevenIron, personalBest: 155 });

    // Reorder: Rescue 4 before 7 Iron
    const rescue = data.clubs.find((c) => c.id === 'rescue-4')!;
    const withoutRescue = data.clubs.filter((c) => c.id !== 'rescue-4');
    const insertAt = withoutRescue.findIndex((c) => c.name === '7 Iron');
    data = reorderClubs(data, [
      ...withoutRescue.slice(0, insertAt),
      rescue,
      ...withoutRescue.slice(insertAt),
    ]);

    data = setUnit(data, 'yards');
    await saveBagData(data);

    // Simulate force-quit + relaunch
    const reloaded = await loadBagData();

    expect(reloaded.settings.unit).toBe('yards');
    expect(reloaded.clubs.find((c) => c.id === 'rescue-4')!.average).toBe(208);
    expect(reloaded.clubs.find((c) => c.name === '7 Iron')!.personalBest).toBe(170);
    expect(reloaded.clubs.some((c) => c.name === 'Driver')).toBe(false);
    expect(reloaded.clubs.some((c) => c.name === '52° Wedge')).toBe(true);

    const rescueIdx = reloaded.clubs.findIndex((c) => c.id === 'rescue-4');
    const sevenIdx = reloaded.clubs.findIndex((c) => c.name === '7 Iron');
    expect(rescueIdx).toBeLessThan(sevenIdx);
  });
});
