export const CUISINE_TYPES: Record<string, string> = {
  indian: 'indian_restaurant',
  italian: 'italian_restaurant',
  chinese: 'chinese_restaurant',
  japanese: 'japanese_restaurant',
  mexican: 'mexican_restaurant',
  cafe: 'cafe',
  bar: 'bar',
};

export function getCuisineType(cuisineKey?: string): string | undefined {
  if (!cuisineKey) return undefined;
  return CUISINE_TYPES[cuisineKey.toLowerCase()];
}