import type { DistanceUnit } from './types';

const YARDS_TO_METRES = 0.9144;

export function convertDistance(
  value: number,
  from: DistanceUnit,
  to: DistanceUnit,
): number {
  if (from === to) {
    return value;
  }

  const converted =
    from === 'yards' ? value * YARDS_TO_METRES : value / YARDS_TO_METRES;

  return Math.round(converted);
}

export function unitLabel(unit: DistanceUnit): string {
  return unit === 'yards' ? 'yd' : 'm';
}

export function unitName(unit: DistanceUnit): string {
  return unit === 'yards' ? 'Yards' : 'Metres';
}
