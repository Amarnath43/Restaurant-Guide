export const CUISINES = [
  { key: 'indian', googleType: 'indian_restaurant', label: 'Indian' },
  { key: 'italian', googleType: 'italian_restaurant', label: 'Italian' },
  { key: 'chinese', googleType: 'chinese_restaurant', label: 'Chinese' },
  { key: 'japanese', googleType: 'japanese_restaurant', label: 'Japanese' },
  { key: 'mexican', googleType: 'mexican_restaurant', label: 'Mexican' },
  { key: 'cafe', googleType: 'cafe', label: 'Café' },
  { key: 'bar', googleType: 'bar', label: 'Bar' },
] as const;

// key -> label, for the FilterBar cuisine dropdown
export const CUISINE_FILTER_OPTIONS: Record<string, string> = Object.fromEntries(
  CUISINES.map((c) => [c.key, c.label])
);

// Google primaryType -> label, for the cuisine badge on RestaurantCard
export const CUISINE_TYPE_LABELS: Record<string, string> = Object.fromEntries(
  CUISINES.map((c) => [c.googleType, c.label])
);
