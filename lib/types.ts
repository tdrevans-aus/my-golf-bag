export type DistanceUnit = 'yards' | 'metres';

export type Club = {
  id: string;
  name: string;
  average: number | null;
  personalBest: number | null;
  sortOrder: number;
};

export type AppSettings = {
  unit: DistanceUnit;
};

export type BagData = {
  clubs: Club[];
  settings: AppSettings;
};
