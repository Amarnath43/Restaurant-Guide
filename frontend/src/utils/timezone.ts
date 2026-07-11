export function isToday(dayName: string, timezone: string): boolean {
  const today = new Date().toLocaleDateString('en-US', { weekday: 'long', timeZone: timezone });
  return dayName === today;
}