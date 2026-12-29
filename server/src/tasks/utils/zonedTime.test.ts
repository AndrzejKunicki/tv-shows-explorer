import { addDays, getZonedDate, toUtcTime } from './zonedTime.ts';

it('reads the date on the clocks of a time zone', () => {
  const lateEvening = Date.UTC(2030, 0, 1, 23, 30);

  expect(getZonedDate(lateEvening, 'UTC')).toBe('2030-01-01');
  expect(getZonedDate(lateEvening, 'Europe/Warsaw')).toBe('2030-01-02');
});

it('adds days across months and years', () => {
  expect(addDays('2030-12-30', 3)).toBe('2031-01-02');
  expect(addDays('2030-02-28', 1)).toBe('2030-03-01');
});

it('turns the cinema clock time into a moment, in winter and in summer time', () => {
  expect(toUtcTime('2030-01-15', '20:00', 'Europe/Warsaw')).toBe(Date.UTC(2030, 0, 15, 19, 0));
  expect(toUtcTime('2030-07-15', '20:00', 'Europe/Warsaw')).toBe(Date.UTC(2030, 6, 15, 18, 0));
  expect(toUtcTime('2030-07-15', '20:00', 'UTC')).toBe(Date.UTC(2030, 6, 15, 20, 0));
});
