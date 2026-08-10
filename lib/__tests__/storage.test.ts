import AsyncStorage from '@react-native-async-storage/async-storage';

import type { BagData, Club } from '../types';
import {
  convertClubsUnit,
  defaultBagData,
  loadBagData,
  resetBagData,
  saveBagData,
} from '../storage';

const STORAGE_KEY = '@my-golf-bag/data';

function makeClub(overrides: Partial<Club> = {}): Club {
  return {
    id: 'club-1',
    name: 'Rescue 4',
    average: 190,
    personalBest: 200,
    sortOrder: 0,
    ...overrides,
  };
}

describe('defaultBagData', () => {
  it('returns 13 default clubs in metres', () => {
    const data = defaultBagData();
    expect(data.clubs).toHaveLength(13);
    expect(data.clubs[0].name).toBe('Driver');
    expect(data.clubs[12].name).toBe('Lob Wedge');
    expect(data.settings.unit).toBe('metres');
    expect(data.clubs.every((c) => c.average === null)).toBe(true);
  });
});

describe('saveBagData / loadBagData', () => {
  beforeEach(async () => {
    await AsyncStorage.clear();
  });

  it('returns defaults when storage is empty', async () => {
    const data = await loadBagData();
    expect(data.clubs).toHaveLength(13);
    expect(data.settings.unit).toBe('metres');
  });

  it('persists and reloads saved data (TC-06 persistence)', async () => {
    const custom: BagData = {
      clubs: [
        makeClub({ id: 'r4', name: 'Rescue 4', sortOrder: 0 }),
        makeClub({
          id: 'w52',
          name: '52° Wedge',
          average: 95,
          personalBest: 105,
          sortOrder: 1,
        }),
      ],
      settings: { unit: 'yards' },
    };

    await saveBagData(custom);
    const loaded = await loadBagData();

    expect(loaded.clubs).toHaveLength(2);
    expect(loaded.clubs[0].name).toBe('Rescue 4');
    expect(loaded.clubs[1].average).toBe(95);
    expect(loaded.settings.unit).toBe('yards');
  });

  it('sorts clubs by sortOrder on load', async () => {
    const unsorted: BagData = {
      clubs: [
        makeClub({ id: 'b', name: 'B', sortOrder: 2 }),
        makeClub({ id: 'a', name: 'A', sortOrder: 0 }),
        makeClub({ id: 'c', name: 'C', sortOrder: 1 }),
      ],
      settings: { unit: 'metres' },
    };

    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(unsorted));
    const loaded = await loadBagData();

    expect(loaded.clubs.map((c) => c.name)).toEqual(['A', 'C', 'B']);
  });

  it('returns defaults for corrupt JSON', async () => {
    await AsyncStorage.setItem(STORAGE_KEY, 'not-json{{{');
    const data = await loadBagData();
    expect(data.clubs).toHaveLength(13);
  });

  it('returns defaults for invalid structure', async () => {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify({ clubs: 'bad' }));
    const data = await loadBagData();
    expect(data.clubs).toHaveLength(13);
  });
});

describe('resetBagData', () => {
  beforeEach(async () => {
    await AsyncStorage.clear();
  });

  it('writes default bag to storage', async () => {
    await saveBagData({
      clubs: [makeClub()],
      settings: { unit: 'yards' },
    });

    const reset = await resetBagData();
    expect(reset.clubs).toHaveLength(13);
    expect(reset.settings.unit).toBe('metres');

    const loaded = await loadBagData();
    expect(loaded.clubs).toHaveLength(13);
  });
});

describe('convertClubsUnit (TC-04)', () => {
  const clubs: Club[] = [
    makeClub({ average: 190, personalBest: 200 }),
    makeClub({
      id: '7i',
      name: '7 Iron',
      average: 140,
      personalBest: 155,
      sortOrder: 1,
    }),
    makeClub({
      id: 'chip',
      name: 'Chipper',
      average: null,
      personalBest: null,
      sortOrder: 2,
    }),
  ];

  it('converts all club distances metres → yards', () => {
    const converted = convertClubsUnit(clubs, 'metres', 'yards');
    expect(converted[0].average).toBe(208);
    expect(converted[0].personalBest).toBe(219);
    expect(converted[1].personalBest).toBe(170);
    expect(converted[2].average).toBeNull();
    expect(converted[2].personalBest).toBeNull();
  });

  it('round-trips metres → yards → metres', () => {
    const yards = convertClubsUnit(clubs, 'metres', 'yards');
    const back = convertClubsUnit(yards, 'yards', 'metres');
    expect(back[0].average).toBe(190);
    expect(back[0].personalBest).toBe(200);
    expect(back[1].personalBest).toBe(155);
  });

  it('returns same array when units match', () => {
    const same = convertClubsUnit(clubs, 'metres', 'metres');
    expect(same).toBe(clubs);
  });
});
