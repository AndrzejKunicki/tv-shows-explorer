import { findScreening } from './findScreening.ts';

const now = Date.UTC(2030, 0, 1, 12, 0);

it('finds the cinema and its upcoming showtime', () => {
  const result = findScreening('luna', '2030-01-01T19:30', now);

  expect(result).toMatchObject({ ok: true, cinema: { id: 'luna' }, showtime: { id: '2030-01-01T19:30' } });
});

it('refuses an unknown cinema, a showtime already started and one never planned', () => {
  expect(findScreening('nowhere', '2030-01-01T19:30', now)).toEqual({ ok: false, error: 'unknown-cinema' });
  expect(findScreening('luna', '2030-01-01T11:00', now)).toEqual({ ok: false, error: 'unknown-showtime' });
  expect(findScreening('luna', '2030-01-01T12:34', now)).toEqual({ ok: false, error: 'unknown-showtime' });
});
