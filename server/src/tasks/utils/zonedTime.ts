const pad = (value: number) => String(value).padStart(2, '0');

/** The date and time a moment shows on the clocks of `timeZone`. */
const readClock = (utcMs: number, timeZone: string) => {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone,
    hourCycle: 'h23',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  }).formatToParts(utcMs);
  const get = (type: string) => Number(parts.find((part) => part.type === type)?.value);
  const clock = { year: get('year'), month: get('month'), day: get('day'), hour: get('hour'), minute: get('minute') };

  return clock;
};

/** Today's date (`YYYY-MM-DD`) on the clocks of `timeZone`. */
export const getZonedDate = (utcMs: number, timeZone: string) => {
  const { year, month, day } = readClock(utcMs, timeZone);

  return `${year}-${pad(month)}-${pad(day)}`;
};

/** The date `days` after `date` (`YYYY-MM-DD`). */
export const addDays = (date: string, days: number) => {
  const [year, month, day] = date.split('-').map(Number);
  const next = new Date(Date.UTC(year, month - 1, day + days)).toISOString().slice(0, 10);

  return next;
};

/** The moment (ms since epoch) when the clocks of `timeZone` show `date` (`YYYY-MM-DD`) and `time` (`HH:mm`). */
export const toUtcTime = (date: string, time: string, timeZone: string) => {
  const [year, month, day] = date.split('-').map(Number);
  const [hour, minute] = time.split(':').map(Number);
  const asIfUtc = Date.UTC(year, month - 1, day, hour, minute);
  const clock = readClock(asIfUtc, timeZone);
  const offset = Date.UTC(clock.year, clock.month - 1, clock.day, clock.hour, clock.minute) - asIfUtc;
  const utcMs = asIfUtc - offset;

  return utcMs;
};
