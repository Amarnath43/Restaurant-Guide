const CITY_TIMEZONES = [
  { lat: 59.3293, lng: 18.0686, timezone: 'Europe/Stockholm' },
  { lat: 17.385, lng: 78.4867, timezone: 'Asia/Kolkata' },
  { lat: 57.7089, lng: 11.9746, timezone: 'Europe/Stockholm' },
];

function distance(lat1: number, lng1: number, lat2: number, lng2: number): number {
  return Math.sqrt((lat1 - lat2) ** 2 + (lng1 - lng2) ** 2);
}

export function getTimezoneForCoords(lat: number, lng: number): string {
  return CITY_TIMEZONES.reduce((closest, city) =>
    distance(lat, lng, city.lat, city.lng) < distance(lat, lng, closest.lat, closest.lng)
      ? city
      : closest
  ).timezone;
}

export function isToday(dayName: string, timezone: string): boolean {
  const today = new Date().toLocaleDateString('en-US', { weekday: 'long', timeZone: timezone });
  return dayName === today;
}