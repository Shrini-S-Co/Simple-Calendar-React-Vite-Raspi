const APP_TIMEZONE = 'Europe/Amsterdam';

const timeFormatter = new Intl.DateTimeFormat('nl-NL', {
  timeZone: APP_TIMEZONE,
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
  hour12: false,
});

const eventTimeFormatter = new Intl.DateTimeFormat('nl-NL', {
  timeZone: APP_TIMEZONE,
  hour: '2-digit',
  minute: '2-digit',
  hour12: false,
});

const weekdayShortFormatter = new Intl.DateTimeFormat('en-GB', {
  timeZone: APP_TIMEZONE,
  weekday: 'short',
});

const monthDayFormatter = new Intl.DateTimeFormat('en-GB', {
  timeZone: APP_TIMEZONE,
  day: '2-digit',
  month: 'long',
});

export function formatClockTime(now: Date): string {
  return timeFormatter.format(now);
}

function ordinalSuffix(day: number): string {
  if (day % 100 >= 11 && day % 100 <= 13) return 'th';
  switch (day % 10) {
    case 1:
      return 'st';
    case 2:
      return 'nd';
    case 3:
      return 'rd';
    default:
      return 'th';
  }
}

/** e.g. "Sat, 12th December" and "Wed, 1st April" */
export function formatDayDateLine(now: Date): string {
  const weekdayShort = weekdayShortFormatter.format(now);
  const mdParts = monthDayFormatter.formatToParts(now);
  const monthName = mdParts.find((p) => p.type === 'month')?.value ?? '';
  const day = Number(mdParts.find((p) => p.type === 'day')?.value ?? '0');
  return `${weekdayShort}, ${day}${ordinalSuffix(day)} ${monthName}`;
}

export function formatEventTime(isoStr: string): string {
  return eventTimeFormatter.format(new Date(isoStr));
}
