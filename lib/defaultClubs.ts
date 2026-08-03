import type { Club } from './types';

export const DEFAULT_CLUB_NAMES = [
  'Driver',
  '3 Wood',
  '5 Wood',
  '4 Hybrid',
  '5 Iron',
  '6 Iron',
  '7 Iron',
  '8 Iron',
  '9 Iron',
  'Pitching Wedge',
  'Gap Wedge',
  'Sand Wedge',
  'Lob Wedge',
  'Putter',
];

export function createDefaultClubs(): Club[] {
  return DEFAULT_CLUB_NAMES.map((name, index) => ({
    id: `default-${index}`,
    name,
    average: null,
    personalBest: null,
    sortOrder: index,
  }));
}
