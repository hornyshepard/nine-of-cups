// A day starts at 04:00 local time, not at midnight (Dumitru, 14 Nov 2026).
// A reading at 01:30 on 15 Nov counts for 14 Nov.

export const DAY_STARTS_AT_HOUR = 4;

export function isValidTimezone(tz) {
  try {
    new Intl.DateTimeFormat('en-US', { timeZone: tz });
    return true;
  } catch {
    return false;
  }
}

function localParts(ms, tz) {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', hourCycle: 'h23',
  }).formatToParts(new Date(ms));
  const get = (type) => parts.find((p) => p.type === type).value;
  return { date: `${get('year')}-${get('month')}-${get('day')}`, hour: Number(get('hour')) };
}

// The wall clock in the person's zone: "HH:MM", the calendar date, the weekday
// (0 = Sunday). Used by the notification scheduler.
export function localClock(ms, tz) {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23', weekday: 'short',
  }).formatToParts(new Date(ms));
  const get = (type) => parts.find((p) => p.type === type).value;
  return {
    date: `${get('year')}-${get('month')}-${get('day')}`,
    time: `${get('hour')}:${get('minute')}`,
    weekday: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday')),
  };
}

// The local hour on the wall clock (0-23), used for The Night Owl.
export function localHour(ms, tz) {
  return localParts(ms, tz).hour;
}

// The app day ("YYYY-MM-DD") that the instant `ms` belongs to. Read from the wall clock, so the day
// starts at 04:00 on daylight-saving days too (audit 25 Nov 2026: taking 4 hours off the instant
// made it start at 03:00 or 05:00 on those days).
export function appDay(ms, tz) {
  const { date, hour } = localParts(ms, tz);
  return hour < DAY_STARTS_AT_HOUR ? addDays(date, -1) : date;
}

export function addDays(day, n) {
  const d = new Date(`${day}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}

export function daysBetween(from, to) {
  return Math.round((Date.parse(`${to}T00:00:00Z`) - Date.parse(`${from}T00:00:00Z`)) / 86400_000);
}
