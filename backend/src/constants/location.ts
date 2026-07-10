export interface LocationConfig {
  label: string;
  lat: number;
  lng: number;
}

export const LOCATIONS: Record<string, LocationConfig> = {
  stockholm: { label: 'Stockholm', lat: 59.3293, lng: 18.0686 },
  hyderabad: { label: 'Hyderabad', lat: 17.385, lng: 78.4867 },
  gothenburg: { label: 'Gothenburg', lat: 57.7089, lng: 11.9746 },
};

const DEFAULT_LOCATION = LOCATIONS.stockholm as LocationConfig;

export function getLocationCenter(locationKey?: string): LocationConfig {
  const key = locationKey?.toLowerCase();
  const match = key ? LOCATIONS[key] : undefined;
  return match ?? DEFAULT_LOCATION;
}

export function isValidLocationKey(key: string): boolean {
  return key.toLowerCase() in LOCATIONS;
}