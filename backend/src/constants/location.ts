export interface LocationConfig {
  label: string;
  lat: number;
  lng: number;
  timezone: string;
}

export const LOCATIONS: Record<string, LocationConfig> = {
  stockholm: { label: 'Stockholm', lat: 59.3293, lng: 18.0686, timezone: 'Europe/Stockholm' },
  hyderabad: { label: 'Hyderabad', lat: 17.385, lng: 78.4867, timezone: 'Asia/Kolkata' },
  gothenburg: { label: 'Gothenburg', lat: 57.7089, lng: 11.9746, timezone: 'Europe/Stockholm' },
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

function distance(lat1: number, lng1: number, lat2: number, lng2: number): number {
  return Math.sqrt((lat1 - lat2) ** 2 + (lng1 - lng2) ** 2);
}

export function getTimezoneForCoords(lat: number, lng: number): string {
  const cities = Object.values(LOCATIONS);
  return cities.reduce((closest, city) =>
    distance(lat, lng, city.lat, city.lng) < distance(lat, lng, closest.lat, closest.lng)
      ? city
      : closest
  ).timezone;
}