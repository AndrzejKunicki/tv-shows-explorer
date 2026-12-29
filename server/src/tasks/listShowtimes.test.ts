import { listShowtimes } from './listShowtimes.ts';

it('gives the upcoming showtimes of the cinema, the soonest first', () => {
  const now = Date.UTC(2030, 0, 1, 12, 0);
  const result = listShowtimes('luna', now);

  expect(result.ok).toBe(true);
  const showtimes = result.ok ? result.showtimes : [];
  expect(showtimes[0]).toMatchObject({ id: '2030-01-01T15:00', time: '15:00' });
  expect(showtimes.every((showtime, index) => index === 0 || showtime.startsAt > showtimes[index - 1].startsAt)).toBe(
    true,
  );
});

it('refuses a cinema that is not in the catalog', () => {
  expect(listShowtimes('nowhere')).toEqual({ ok: false, error: 'unknown-cinema' });
});
