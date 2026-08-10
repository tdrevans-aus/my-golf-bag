import { convertDistance, unitLabel, unitName } from '../units';

describe('convertDistance', () => {
  it('returns same value when units match', () => {
    expect(convertDistance(150, 'metres', 'metres')).toBe(150);
    expect(convertDistance(200, 'yards', 'yards')).toBe(200);
  });

  it('converts metres to yards (rounded)', () => {
    expect(convertDistance(190, 'metres', 'yards')).toBe(208);
    expect(convertDistance(200, 'metres', 'yards')).toBe(219);
    expect(convertDistance(155, 'metres', 'yards')).toBe(170);
  });

  it('converts yards to metres (rounded)', () => {
    expect(convertDistance(208, 'yards', 'metres')).toBe(190);
    expect(convertDistance(219, 'yards', 'metres')).toBe(200);
    expect(convertDistance(170, 'yards', 'metres')).toBe(155);
  });

  it('round-trips metres → yards → metres', () => {
    const original = 190;
    const yards = convertDistance(original, 'metres', 'yards');
    const back = convertDistance(yards, 'yards', 'metres');
    expect(back).toBe(original);
  });
});

describe('unitLabel', () => {
  it('returns correct suffix', () => {
    expect(unitLabel('yards')).toBe('yd');
    expect(unitLabel('metres')).toBe('m');
  });
});

describe('unitName', () => {
  it('returns display name', () => {
    expect(unitName('yards')).toBe('Yards');
    expect(unitName('metres')).toBe('Metres');
  });
});
